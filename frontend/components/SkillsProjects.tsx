interface Project {
  name: string;
  description: string;
  status: string;
  technologies: string[];
}

const skillGroups: Record<string, string[]> = {
  "AI & Agents": [
    "MCP — enterprise integration fabric",
    "Local models: Ollama, Lemonade, vLLM",
    "Qwen2.5/3, Phi3.5 (NVIDIA/AMD)",
    "RAG architecture & pgvector",
    "Agentic pipeline design",
    "Anthropic Claude API",
  ],
  "FedRAMP & Compliance": [
    "FedRAMP Moderate (architect of record)",
    "FedRAMP High & DOD IL4 gap analysis",
    "CMMC control analysis",
    "NIST 800-53r5",
    "SOX compliance architecture",
    "Data obfuscation architecture",
  ],
  "Cloud & Platforms": [
    "AWS: SNS/SQS, ECS, API Gateway",
    "ServiceNow (ITSM, ITOM, CSM, SPM)",
    "SAP BRIM / S4/HANA",
    "MuleSoft, Boomi, Service Bridge",
    "Docker, CI/CD, GitHub Actions",
  ],
  "Architecture": [
    "Enterprise cross-system design",
    "ARB governance & design",
    "Event-driven / pub-sub systems",
    "MongoDB, WebSphere eXtreme Scale",
    "OpenAPI 3, PlantUML, Mermaid",
    "Java, Python, Node.js, SQL",
  ],
};

const projects: Project[] = [
  {
    name: "Agentic Documentation Pipeline",
    description:
      "Two-tier pipeline where a single seed architecture spec drives LLM-assisted generation of system designs, OpenAPI specs, PlantUML sequence diagrams, Mermaid data flows, and user stories — then deterministically renders them to SVG, DOCX, HTML, and PPTX/PDF. Same pattern being productized commercially by Catio (Series A).",
    status: "Production at HP · GitHub template",
    technologies: ["Node.js", "Anthropic Claude API", "PlantUML", "Mermaid", "OpenAPI 3", "Marp", "Pandoc"],
  },
  {
    name: "Process Mining Agent (Invention Disclosure Filed)",
    description:
      "Python CLI that ingests unstructured enterprise documents and extracts structured, executable process definitions using a custom schema (APDL). Includes guided elicitation agent, executability validation, and multi-target rendering to PlantUML, BPMN 2.0, and ServiceNow formats. 47/47 unit tests passing.",
    status: "Active development · Invention disclosure filed April 2026",
    technologies: ["Python", "Pydantic v2", "Anthropic Claude API", "PlantUML", "BPMN 2.0", "ServiceNow"],
  },
  {
    name: "FedRAMP Compliance Annotation Tool",
    description:
      "Agentic pipeline that ingests NIST 800-53r5, stores FedRAMP High/Moderate and CMMC baselines as structured data, and annotates requirements documents inline with applicable controls. Supports IL4 overlay for DOD environments.",
    status: "Active use internally",
    technologies: ["Python", "Anthropic Claude API", "NIST 800-53r5", "Ollama", "Lemonade"],
  },
  {
    name: "Local AI Agents on AMD & NVIDIA Hardware",
    description:
      "Working agentic pipelines on Qwen2.5 (NVIDIA/CUDA), Qwen3 (AMD ROCm via Lemonade), and Phi3.5 (Ollama) — demonstrating structured extraction in FedRAMP environments where external APIs are prohibited. Overcomes local model constraints via windowed context feeding and constrained JSON generation.",
    status: "Operational",
    technologies: ["Ollama", "Lemonade (AMD ROCm)", "vLLM", "Python", "NVIDIA CUDA"],
  },
  {
    name: "support.hp.com — 250M Users/Month",
    description:
      "Lead architect for HP's global customer support platform serving 250M users/month across 75 countries. Overturned Deloitte's recommended architecture; designed MongoDB + WebSphere eXtreme Scale solution that handled full production load with headroom. In production for 12+ years.",
    status: "Delivered · 12+ years in production",
    technologies: ["Java", "Tomcat", "MongoDB", "WebSphere eXtreme Scale"],
  },
];

export default function SkillsProjects() {
  return (
    <>
      <section id="skills" className="bg-zinc-50 px-6 py-24 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
            {Object.entries(skillGroups).map(([group, skills]) => (
              <div key={group}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  {group}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {skills.map((s) => (
                    <li key={s} className="text-sm text-zinc-700 dark:text-zinc-300">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <div className="mt-10 space-y-6">
            {projects.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-700"
              >
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">{p.status}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
