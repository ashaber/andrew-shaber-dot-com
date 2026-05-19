import os
import asyncpg
from pgvector.asyncpg import register_vector

_pool: asyncpg.Pool | None = None


async def get_pool() -> asyncpg.Pool:
    global _pool
    if _pool is None:
        dsn = os.environ["DATABASE_URL"].replace("postgresql+asyncpg://", "postgresql://")
        _pool = await asyncpg.create_pool(dsn, init=_init_conn)
    return _pool


async def _init_conn(conn: asyncpg.Connection) -> None:
    await register_vector(conn)


async def close_pool() -> None:
    global _pool
    if _pool:
        await _pool.close()
        _pool = None


async def search_documents(embedding: list[float], limit: int = 5) -> list[dict]:
    pool = await get_pool()
    async with pool.acquire() as conn:
        rows = await conn.fetch(
            """
            SELECT content, metadata
            FROM documents
            ORDER BY embedding <=> $1
            LIMIT $2
            """,
            embedding,
            limit,
        )
    return [{"content": r["content"], "metadata": dict(r["metadata"] or {})} for r in rows]
