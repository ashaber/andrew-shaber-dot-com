import os
import json
from collections.abc import AsyncGenerator

import anthropic
import voyageai

from db import search_documents

_voyage: voyageai.AsyncClient | None = None
_anthropic: anthropic.AsyncAnthropic | None = None

SYSTEM_PROMPT = """You are a professional assistant representing Andrew Shaber. \
Answer questions about Andrew's background, skills, and experience using only the \
context provided below. Be conversational, confident, and concise. \
If the context does not contain the answer, say so honestly rather than guessing.

Context:
{context}"""


def _get_voyage() -> voyageai.AsyncClient:
    global _voyage
    if _voyage is None:
        _voyage = voyageai.AsyncClient(api_key=os.environ["VOYAGE_API_KEY"])
    return _voyage


def _get_anthropic() -> anthropic.AsyncAnthropic:
    global _anthropic
    if _anthropic is None:
        _anthropic = anthropic.AsyncAnthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
    return _anthropic


async def _embed(text: str) -> list[float]:
    result = await _get_voyage().embed([text], model="voyage-3", input_type="query")
    return result.embeddings[0]


async def stream_rag_response(message: str) -> AsyncGenerator[str, None]:
    embedding = await _embed(message)
    chunks = await search_documents(embedding, limit=5)

    context = "\n\n---\n\n".join(
        f"[{c['metadata'].get('source', 'cv')}]\n{c['content']}" for c in chunks
    )
    system = SYSTEM_PROMPT.format(context=context)

    async with _get_anthropic().messages.stream(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        system=system,
        messages=[{"role": "user", "content": message}],
    ) as stream:
        async for text in stream.text_stream:
            yield f"data: {json.dumps({'token': text})}\n\n"

    yield "data: [DONE]\n\n"
