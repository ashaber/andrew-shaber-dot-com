# Projects

## Agentic Architecture Documentation Pipeline

**Problem:** Enterprise architecture projects produce dozens of interdependent artifacts — system designs, OpenAPI specs, sequence diagrams, data models, user stories — that are typically authored manually, drift out of sync, and have no single source of truth.

**What I built:** A two-tier documentation pipeline where a single seed architecture spec drives LLM-assisted generation of all downstream artifacts. Tier 1 uses prompted reasoning to generate system designs, OpenAPI specs, call sequence diagrams (PlantUML), data flow diagrams (Mermaid), and user stories — each human-reviewed before commit. Tier 2 deterministically renders all artifacts to SVG, DOCX, HTML API reference, and PPTX/PDF slide decks via a Node.js build pipeline.

**My role:** Sole architect and developer. Built independently at HP for a complex enterprise project (ServiceNow Timecard Module integrating SAP, D3, and MuleSoft). Designed the pipeline as a reusable GitHub template.

**Technologies:** Node.js, GitHub Actions (CI), PlantUML, Mermaid/Kroki.io, OpenAPI 3/Redoc, Marp (PPTX/PDF), Pandoc (DOCX), Anthropic Claude API, GitHub Copilot

**Outcome:** Architecture artifacts for a complex multi-system integration deploying to production summer 2026. Same pattern being productized commercially by Catio (Series A-backed startup). Pipeline is reusable as a GitHub template across projects.

**Status:** Production use at HP. Template repo available.

---

## Process Mining Agent (Invention Disclosure Filed)

**Problem:** Enterprise process knowledge lives in unstructured form — Word docs, emails, people's heads. Converting it to structured, executable process definitions is a manual bottleneck no existing tool addresses. Process mining tools require structured event logs; BPMN editors require manual authoring; workflow platforms require pre-structured input.

**What I built:** A Python CLI tool that ingests unstructured enterprise documents (PDF, Word, plain text) and extracts structured, executable process definitions using an LLM extraction pipeline. Core innovations:

- **APDL (Agentic Process Definition Language):** A Pydantic v2 schema capturing actors (human/agent/system/external), steps (action/decision/subprocess/event), capabilities (tool calls, API calls, human tasks), and flows — with execution hints, HITL policies, retry/timeout/compensation policies, and ambiguity flags
- **Guided elicitation:** When source documents are ambiguous, an interview agent conducts a structured terminal session with the process owner, classifying responses semantically (not just transcribing) and detecting conveyance steps (waste)
- **Validation:** `validate_executability()` performs static checks before runtime — context key coverage, capability coverage, compensation on non-reversible steps, decision branch completeness, reachability, termination
- **Multi-target rendering:** PlantUML swimlane diagrams, BPMN 2.0, ServiceNow Playbook JSON (deterministic steps), ServiceNow AI Agent Studio prompts (judgment/HITL steps) — auto-routed per step quality

**My role:** Sole inventor and developer. Filed invention disclosure with HP April 2026. Developed under Aristos LLC as a potential product.

**Technologies:** Python 3.11+, Pydantic v2, Anthropic Claude API (claude-sonnet), pymupdf, python-docx, typer CLI, PlantUML, pytest

**Outcome:** Phase 1 complete — 47/47 unit tests passing. Document extraction pipeline, schema validation, interview agent, PlantUML renderer, ServiceNow renderer, BPMN renderer all operational. SVG renderer in development. Invention disclosure filed; additional disclosures planned for SIPOC auto-derivation and integration gap detection.

**Status:** Active development. Invention disclosure filed April 2026.

---

## FedRAMP Compliance Annotation Tool

**Problem:** FedRAMP and CMMC compliance review requires manually cross-referencing requirements documents against control baselines — a time-consuming process prone to gaps and inconsistency.

**What I built:** An agentic pipeline that ingests NIST 800-53r5 from the published JSON source, stores FedRAMP High, Moderate, and CMMC baselines as structured data, and uses an LLM agent to annotate requirements documents inline with applicable controls. Supports IL4 overlay for DOD environments.

**My role:** Sole architect and developer. Built to support HP's FedRAMP High upgrade path assessment and preparation for a FedRAMP High workshop.

**Technologies:** Python, Anthropic Claude API, NIST 800-53r5 JSON, local model inference (Ollama, Lemonade)

**Outcome:** Working tool in active use for FedRAMP High gap analysis. Enables faster, more consistent compliance review than manual cross-referencing. IL4 overlay in preparation.

**Status:** Active use internally.

---

## Local AI Agent — Enterprise Process Extraction on AMD & NVIDIA Hardware

**Problem:** FedRAMP and DOD environments cannot call external LLM APIs due to data sovereignty requirements. Enterprise AI must run entirely on-premise on approved hardware.

**What I built:** Working agentic pipelines running on local models across multiple hardware platforms — solving the context window constraints and output quality challenges of smaller local models through windowed context feeding, scaffolded extraction, and constrained JSON generation.

**Models and hardware:**
- Qwen2.5-Coder-7B on NVIDIA GPU (CUDA)
- Qwen3 on AMD Ryzen AI via Lemonade (ROCm)
- Phi3.5 via Ollama (CPU/GPU)

**My role:** Sole architect and developer.

**Technologies:** Ollama, Lemonade (AMD ROCm), vLLM, Python, constrained JSON generation, windowed context feeding, Anthropic Claude API (frontier comparison baseline)

**Outcome:** Demonstrated that local models can perform structured extraction tasks suitable for FedRAMP environments without external API calls. Foundation for positioning as a FedRAMP AI architecture specialist.

**Status:** Operational. Active development.

---

## support.hp.com — Global Support Platform (250M Users/Month)

**Problem:** HP's global customer support website needed to serve 250 million users per month across 75 countries and 25 languages at sub-second response time, replacing an ETL-based Perl system that did not scale.

**What I built:** As lead architect, designed and delivered the replacement platform — a Java/Tomcat web application with a layered architecture handling 160 requests per second at sub-second SLA. When Deloitte recommended a solution that could not handle production load, designed an alternative using MongoDB + WebSphere eXtreme Scale that handled full load with headroom.

**My role:** Lead architect. Overturned Deloitte's recommended solution. Trained international engineering teams in Costa Rica and Guadalajara.

**Technologies:** Java, Tomcat, MongoDB, WebSphere eXtreme Scale, 20+ system integrations

**Outcome:** Platform served 250M users/month across 75 countries. Overturned Deloitte recommendation with a more elegant and scalable architecture.

**Status:** Delivered. In production for 12+ years.

---

## HP Managed Services ServiceNow Platform

**Problem:** HP needed a multi-tenant ServiceNow SaaS platform to support managed services delivery across three lines of business — commercial DaaS, FedRAMP federal, and managed print — with a single platform serving thousands of users, tens of thousands of customer accounts, and millions of assets.

**What I built:** As architect of record, designed the full platform architecture including 17 integrations, multi-version B2B integrations, AWS microservices integration layer (SNS/SQS pub/sub, API Gateway, ECS/Docker), FedRAMP Moderate certification architecture, and MCP enterprise integration fabric.

**My role:** Architect of record across multiple phases spanning 7+ years.

**Technologies:** ServiceNow, AWS (SNS/SQS, API Gateway, ECS, Lambda, Docker), SAP BRIM, MuleSoft, Service Bridge, Boomi, REST APIs

**Outcome:** 4,100+ users, 29,000+ accounts, 15M assets, 17 integrations. FedRAMP Moderate certified. $150M TCV federal customer signed. $25M TCV defense contractor deal rescued.

**Status:** In production.