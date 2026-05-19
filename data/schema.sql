-- Run once against the Cloud SQL instance to set up pgvector
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    content  TEXT        NOT NULL,
    metadata JSONB,
    embedding vector(1024)  -- Voyage AI voyage-3 output dimension
);

-- IVFFlat index for approximate nearest-neighbour search
-- Rebuild after bulk inserts: REINDEX INDEX documents_embedding_idx;
CREATE INDEX IF NOT EXISTS documents_embedding_idx
    ON documents USING ivfflat (embedding vector_cosine_ops)
    WITH (lists = 100);
