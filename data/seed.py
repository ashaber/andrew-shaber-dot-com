"""
Seeding pipeline: chunk CV markdown → embed via Voyage AI → upsert to pgvector.

Usage:
    cd data/
    DATABASE_URL=... VOYAGE_API_KEY=... python seed.py

Run this whenever you update files in data/cv/.
The script truncates the documents table and rebuilds it from scratch.
"""
import asyncio
import json
import logging
import os
import re
import sys
import uuid
from datetime import datetime, timezone
from pathlib import Path

import asyncpg
import voyageai
from pgvector.asyncpg import register_vector

# --- structured JSON logging ---
logging.basicConfig(
    stream=sys.stdout,
    format="%(message)s",
    level=logging.INFO,
)
log = logging.getLogger("seed")


def _log(level: str, msg: str, **extra) -> None:
    print(json.dumps({
        "level": level,
        "msg": msg,
        "ts": datetime.now(timezone.utc).isoformat(),
        **extra,
    }))


CV_DIR = Path(__file__).parent / "cv"
CHUNK_OVERLAP = 100  # chars of overlap between adjacent chunks
MIN_CHUNK_CHARS = 150


def chunk_markdown(text: str, source: str) -> list[dict]:
    """Split on H2 headings (## ...). Each section becomes one or more chunks."""
    sections = re.split(r"(?m)^##\s+", text)
    chunks: list[dict] = []

    for section in sections:
        if not section.strip():
            continue
        lines = section.strip().splitlines()
        heading = lines[0].strip() if lines else "intro"
        body = "\n".join(lines[1:]).strip() if len(lines) > 1 else ""
        full_text = f"## {heading}\n\n{body}" if body else f"## {heading}"

        if len(full_text) <= 1500:
            if len(full_text) >= MIN_CHUNK_CHARS:
                chunks.append({"content": full_text, "source": source, "heading": heading})
        else:
            # split long sections into ~1000-char chunks with overlap
            start = 0
            while start < len(full_text):
                end = min(start + 1000, len(full_text))
                chunk_text = full_text[start:end]
                if len(chunk_text) >= MIN_CHUNK_CHARS:
                    chunks.append({"content": chunk_text, "source": source, "heading": heading})
                start = end - CHUNK_OVERLAP

    return chunks


async def embed_batch(client: voyageai.AsyncClient, texts: list[str]) -> list[list[float]]:
    result = await client.embed(texts, model="voyage-3", input_type="document")
    return result.embeddings


async def main() -> None:
    dsn = os.environ["DATABASE_URL"].replace("postgresql+asyncpg://", "postgresql://")
    voyage_key = os.environ["VOYAGE_API_KEY"]

    voyage = voyageai.AsyncClient(api_key=voyage_key)
    pool = await asyncpg.create_pool(dsn, init=lambda c: register_vector(c))

    _log("info", "loading CV markdown files", dir=str(CV_DIR))
    all_chunks: list[dict] = []
    for md_file in sorted(CV_DIR.glob("*.md")):
        text = md_file.read_text(encoding="utf-8")
        chunks = chunk_markdown(text, source=md_file.stem)
        all_chunks.extend(chunks)
        _log("info", "parsed file", file=md_file.name, chunks=len(chunks))

    if not all_chunks:
        _log("error", "no chunks produced — check data/cv/ directory")
        sys.exit(1)

    _log("info", "embedding chunks via Voyage AI", total=len(all_chunks))
    texts = [c["content"] for c in all_chunks]
    # Voyage AI batch limit is 128; chunk into batches
    BATCH = 64
    embeddings: list[list[float]] = []
    for i in range(0, len(texts), BATCH):
        batch_embeddings = await embed_batch(voyage, texts[i : i + BATCH])
        embeddings.extend(batch_embeddings)
        _log("info", "embedded batch", done=len(embeddings), total=len(texts))

    _log("info", "upserting to pgvector")
    async with pool.acquire() as conn:
        await conn.execute("TRUNCATE TABLE documents")
        rows = [
            (
                str(uuid.uuid4()),
                chunk["content"],
                json.dumps({"source": chunk["source"], "heading": chunk["heading"]}),
                emb,
            )
            for chunk, emb in zip(all_chunks, embeddings)
        ]
        await conn.executemany(
            "INSERT INTO documents (id, content, metadata, embedding) VALUES ($1, $2, $3, $4)",
            rows,
        )

    await pool.close()
    _log("info", "seeding complete", total_rows=len(all_chunks))


if __name__ == "__main__":
    asyncio.run(main())
