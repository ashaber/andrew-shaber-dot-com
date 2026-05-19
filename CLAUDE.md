# andrewshaber.com — Personal Marketing Site

## Goal

A personal marketing website that serves as a dynamic resume for Andrew Shaber.
The primary CTA is the RAG chat interface, which lets visitors ask natural-language
questions about Andrew's professional background, skills, and experience — demonstrating
digital-native engineering capability rather than a static CV.

## Status (2026-05-18)

### Done
- [x] All four site sections render correctly with real content: Hero, Experience, Skills/Projects, Contact
- [x] Frontend builds cleanly (Next.js 16, React 19, TypeScript, Tailwind)
- [x] FastAPI backend scaffolded: `/health`, `/chat/stream` (SSE), structured logging, CORS, Dockerfile
- [x] RAG pipeline coded: Voyage AI embed → pgvector search → Claude claude-sonnet-4-6 stream
- [x] Data seeding pipeline: chunk CV markdown → embed → upsert to pgvector (`data/seed.py`)
- [x] pgvector schema and IVFFlat index defined (`data/schema.sql`)
- [x] CV knowledge base populated (`data/cv/*.md` — bio, experience, skills, projects, education)
- [x] Integration tests written (`backend/tests/test_api.py`)
- [x] Local dev stack: `docker-compose.yml` with pgvector postgres + backend
- [x] Cloud Run deploy script (`infra/cloud-run-deploy.sh`)

### Remaining
- [ ] Provision Cloud SQL instance; apply `data/schema.sql`
- [ ] Run `data/seed.py` against real database
- [ ] Deploy backend to GCP Cloud Run (`./infra/cloud-run-deploy.sh`)
- [ ] Run `backend/tests/` against deployed backend and confirm all pass
- [ ] Connect GitHub repo to Vercel; set `NEXT_PUBLIC_BACKEND_URL`; confirm deploy
- [ ] Point domain andrewshaber.com to Vercel deployment
- [ ] Visual design pass (Claude Design session pending)

## Definition of Done

- [x] All site sections render correctly: Hero/About, Experience, Skills/Projects, Contact
- [ ] RAG chat streams responses token-by-token (Claude claude-sonnet-4-6 + Voyage AI + pgvector)
- [ ] FastAPI backend passes health check and all tests in `backend/tests/`
- [ ] Frontend deployed to Vercel; backend deployed to GCP Cloud Run
- [ ] Domain andrewshaber.com resolves to the Vercel deployment
- [x] No secrets in source; all configuration via environment variables

## Architecture

```
Browser
  └── Next.js 16 (App Router, TypeScript, Tailwind) → Vercel
        ├── Static/SSR: Hero, Experience, Skills, Contact
        └── RagChat component → SSE stream directly to FastAPI

FastAPI (Python 3.12) → GCP Cloud Run
  ├── POST /chat/stream  — SSE streaming RAG endpoint
  └── GET  /health

Cloud SQL (PostgreSQL + pgvector) → GCP
  └── documents table (id, content, metadata JSONB, embedding vector(1024))
      Seeded from data/cv/*.md via data/seed.py
```

**Key decisions:**
- Browser calls FastAPI directly (no Next.js proxy) — SSE streaming is cleaner without a hop
- CORS on FastAPI locked to `ALLOWED_ORIGIN` env var
- Voyage AI `voyage-3` embeddings (1024-dim) — Anthropic's recommended RAG partner
- Separate Cloud SQL instance from open-brain — public-facing CV data only

## Environment Variables

### Frontend (set in Vercel dashboard)
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | Cloud Run service URL (no trailing slash) |

### Backend (set in Cloud Run, `.env` locally)
| Variable | Description |
|---|---|
| `DATABASE_URL` | Cloud SQL connection string (postgresql+asyncpg://...) |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `VOYAGE_API_KEY` | Voyage AI API key |
| `ALLOWED_ORIGIN` | CORS allowed origin (e.g. https://andrewshaber.com) |
| `PORT` | Default 8000 |

## Repo Structure

```
andrewshaber/
├── CLAUDE.md
├── .env.example
├── .gitignore
├── frontend/          # Next.js app
│   ├── app/
│   ├── components/
│   └── package.json
├── backend/           # FastAPI RAG service
│   ├── main.py
│   ├── rag.py
│   ├── db.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── tests/
├── data/
│   ├── cv/            # Source markdown — edit these to update the knowledge base
│   │   ├── bio.md
│   │   ├── experience.md
│   │   ├── skills.md
│   │   ├── projects.md
│   │   └── education.md
│   ├── schema.sql     # pgvector table schema
│   └── seed.py        # Chunk → embed → upsert pipeline
└── infra/
    └── cloud-run-deploy.sh
```

## Branch Strategy

- Feature branches named descriptively: `feat/rag-streaming`, `feat/hero-section`
- Do not merge to main until definition of done is fully checked
- Commit messages: imperative, lowercase

## Do Not

- Commit `.env` files
- Log secrets, API keys, or PII
- Use CommonJS in the frontend (ES modules only)
- Skip tests before declaring done
- Add features beyond the scope of this definition of done
