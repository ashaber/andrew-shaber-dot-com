import json
import logging
import os
import sys
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, field_validator

load_dotenv()

# --- structured JSON logging ---
class _JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        return json.dumps({
            "level": record.levelname.lower(),
            "msg": record.getMessage(),
            "ts": datetime.now(timezone.utc).isoformat(),
            **(getattr(record, "extra", {})),
        })

_handler = logging.StreamHandler(sys.stdout)
_handler.setFormatter(_JsonFormatter())
log = logging.getLogger("app")
log.addHandler(_handler)
log.setLevel(logging.INFO)
log.propagate = False

# --- required env vars ---
for _var in ("DATABASE_URL", "ANTHROPIC_API_KEY", "VOYAGE_API_KEY", "ALLOWED_ORIGIN"):
    if not os.environ.get(_var):
        log.error("missing required env var", extra={"extra": {"var": _var}})
        sys.exit(1)


@asynccontextmanager
async def lifespan(app: FastAPI):
    from db import get_pool, close_pool
    log.info("service starting", extra={"extra": {
        "port": os.environ.get("PORT", 8000),
        "allowed_origin": os.environ["ALLOWED_ORIGIN"],
    }})
    await get_pool()
    yield
    await close_pool()
    log.info("service stopped")


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.environ["ALLOWED_ORIGIN"]],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def _log_requests(request: Request, call_next):
    import time
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = round((time.perf_counter() - start) * 1000)
    log.info("request", extra={"extra": {
        "method": request.method,
        "path": request.url.path,
        "status": response.status_code,
        "duration_ms": duration_ms,
    }})
    return response


@app.get("/health")
async def health():
    return {"status": "ok"}


class ChatRequest(BaseModel):
    message: str

    @field_validator("message")
    @classmethod
    def message_not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("message must not be empty")
        return v.strip()


@app.post("/chat/stream")
async def chat_stream(body: ChatRequest):
    from rag import stream_rag_response
    log.info("chat request", extra={"extra": {"message_len": len(body.message)}})
    return StreamingResponse(
        stream_rag_response(body.message),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )
