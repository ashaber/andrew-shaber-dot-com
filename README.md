# andrewshaber.com

Personal marketing site and dynamic resume for Andrew Shaber. The primary feature is a streaming RAG chat interface — visitors ask natural-language questions about Andrew's background, skills, and experience, and get answers grounded in a curated professional knowledge base. The chat is the point: it demonstrates digital-native engineering rather than a static PDF.

## Architecture

```
Browser
  └── Next.js 16 (App Router, TypeScript, Tailwind CSS) → Vercel
        ├── Server-rendered pages: Hero, Experience, Skills, Projects, Contact
        └── RagChat component ('use client') → SSE stream → FastAPI

FastAPI (Python 3.12) → GCP Cloud Run
  ├── POST /chat/stream   streaming SSE RAG response
  └── GET  /health        Kubernetes/Cloud Run liveness probe

Cloud SQL (PostgreSQL 16 + pgvector) → GCP
  └── documents table: id, content, metadata JSONB, embedding vector(1024)
      populated by data/seed.py from data/cv/*.md
```

**RAG pipeline (per chat request):**
1. Embed user query via Voyage AI `voyage-3` (1024-dim)
2. Cosine similarity search in pgvector → top 5 chunks
3. Build system prompt with retrieved context
4. Stream response from Claude `claude-sonnet-4-6` via Anthropic SDK
5. SSE events (`data: {"token": "..."}`) flow directly to browser

**Why these choices:**
- **Browser → FastAPI directly** (no Next.js proxy) — SSE streaming is cleaner without an extra hop; CORS locked to `ALLOWED_ORIGIN`
- **Voyage AI `voyage-3`** — Anthropic's recommended embedding partner; 1024-dim, API-based (no GPU)
- **Cloud Run** — consistent with existing GCP Docker infrastructure; scales to zero
- **Separate Cloud SQL instance** — not shared with open-brain; contains only curated public-facing data

## Repo Structure

```
andrewshaber/
├── README.md
├── CLAUDE.md                  # project goal, definition of done, architecture decisions
├── .env.example               # all required vars documented
├── docker-compose.yml         # local dev: pgvector postgres + backend
│
├── frontend/                  # Next.js 16 app (deployed to Vercel)
│   ├── app/
│   │   ├── layout.tsx         # metadata, fonts, root layout
│   │   └── page.tsx           # page composition
│   └── components/
│       ├── HeroSection.tsx    # name, tagline, CTA
│       ├── ExperienceTimeline.tsx
│       ├── SkillsProjects.tsx
│       ├── ContactSection.tsx
│       └── RagChat.tsx        # streaming SSE chat UI ('use client')
│
├── backend/                   # FastAPI RAG service (deployed to Cloud Run)
│   ├── main.py                # app, /health, /chat/stream, logging, CORS
│   ├── rag.py                 # embed → pgvector search → Claude stream
│   ├── db.py                  # asyncpg connection pool + pgvector
│   ├── requirements.txt
│   ├── Dockerfile             # python:3.12-slim, non-root user
│   └── tests/
│       └── test_api.py        # integration tests (requests, UUID run tags)
│
├── data/
│   ├── cv/                    # knowledge base source — edit to update RAG answers
│   │   ├── bio.md
│   │   ├── experience.md
│   │   ├── skills.md
│   │   ├── projects.md
│   │   └── education.md
│   ├── schema.sql             # pgvector table + IVFFlat index DDL
│   └── seed.py                # chunk → embed via Voyage AI → upsert to pgvector
│
└── infra/
    └── cloud-run-deploy.sh    # gcloud builds + run deploy
```

## Local Development

### Frontend only (no backend required)

```bash
cd frontend
npm run dev
# → http://localhost:3000
```

All static sections render. Chat UI appears but requests fail until the backend is running.

### Full stack

**Prerequisites:** Docker, Python 3.12, a Voyage AI key (`pa-...`), an Anthropic API key

```bash
# 1. Configure backend env
cp backend/.env.example backend/.env
# edit backend/.env with your API keys and:
# DATABASE_URL=postgresql+asyncpg://andrewshaber:localdev@localhost:5432/andrewshaber
# ALLOWED_ORIGIN=http://localhost:3000

# 2. Start pgvector postgres (schema applied automatically on first boot)
docker compose up -d db

# 3. Seed the knowledge base (re-run whenever data/cv/ changes)
cd data
DATABASE_URL=postgresql+asyncpg://andrewshaber:localdev@localhost:5432/andrewshaber \
VOYAGE_API_KEY=pa-... \
python seed.py
cd ..

# 4. Start the backend
docker compose up -d backend
# or natively with hot-reload:
# cd backend && pip install -r requirements.txt && uvicorn main:app --reload

# 5. Start the frontend
cd frontend && npm run dev
```

Chat is now live at `http://localhost:3000`.

### Run backend tests

```bash
cd backend
pip install -r requirements.txt
pytest tests/ -v
```

Tests require the backend to be running at `http://localhost:8000` (or `TEST_BACKEND_URL`).

## Updating the Knowledge Base

Edit the markdown files in `data/cv/`, then re-run the seed script. The seed truncates and rebuilds the `documents` table from scratch each run.

```
data/cv/bio.md          who Andrew is, current focus, how he works
data/cv/experience.md   full work history with role details
data/cv/skills.md       technical and domain skills
data/cv/projects.md     notable projects with outcomes
data/cv/education.md    education and certifications
```

## Deployment

### Backend → GCP Cloud Run

```bash
export GCP_PROJECT_ID=your-project
export DATABASE_URL=postgresql+asyncpg://...
export ANTHROPIC_API_KEY=sk-ant-...
export VOYAGE_API_KEY=pa-...
export ALLOWED_ORIGIN=https://andrewshaber.com

./infra/cloud-run-deploy.sh
```

### Frontend → Vercel

1. Connect this GitHub repo to Vercel
2. Set root directory to `frontend/`
3. Add env var: `NEXT_PUBLIC_BACKEND_URL=<Cloud Run service URL>`
4. Vercel auto-deploys on push to `main`

## Environment Variables

### Frontend (Vercel)
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | Cloud Run service URL, no trailing slash |

### Backend (Cloud Run / `.env` locally)
| Variable | Description |
|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://user:pass@host:5432/db` |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `VOYAGE_API_KEY` | Voyage AI API key |
| `ALLOWED_ORIGIN` | CORS allowed origin (e.g. `https://andrewshaber.com`) |
| `PORT` | Default `8000` |
