interface Role {
  title: string;
  company: string;
  period: string;
  highlights: string[];
  technologies?: string[];
}

const roles: Role[] = [
  {
    title: "Principal Solution Architect",
    company: "HP Inc. — Managed Services Delivery & PSA",
    period: "2023 – Present",
    highlights: [
      "Architect of record for FedRAMP Moderate certification — led AO, 3PAO, and Coalfire engagement through full compliance lifecycle",
      "Architected onboarding of HP's first FedRAMP customer ($150M TCV) — data obfuscation, Service Bridge B2B integration, order automation eliminating manual spreadsheet processes for 15,000 devices",
      "Independently recommended MCP as enterprise AI integration fabric before mainstream adoption; filed invention disclosure for process mining agent architecture",
      "Built working agents on local models (Qwen2.5/NVIDIA, Qwen3/AMD ROCm) — solving the FedRAMP constraint prohibiting external LLM API calls",
    ],
    technologies: ["ServiceNow", "AWS", "MCP", "Anthropic Claude API", "Ollama", "Python", "FedRAMP", "CMMC"],
  },
  {
    title: "Master Architect",
    company: "HP Inc. — Managed Services Contracts & Billing Automation",
    period: "2020 – 2023",
    highlights: [
      "Defined architecture for migrating 700+ DaaS contracts to SAP BRIM — data transformation, workflow merging, and multi-org boundary bridging",
      "ARB voting member — architectural governance across all ServiceNow tenant organizations",
      "Delivered architectures for FedLLC federal entity separation, DaaS invoicing, and B2B integration patterns",
    ],
    technologies: ["ServiceNow", "SAP BRIM", "SAP S4/HANA", "REST APIs"],
  },
  {
    title: "Technical Lead, Systems/Software",
    company: "HP Inc. — Managed Services Systems & Infrastructure",
    period: "2016 – 2020",
    highlights: [
      "Led design and development of Services ITSM on ServiceNow — full security design, CI/CD pipeline, and L4 support model",
      "Designed and delivered custom CPQ platform — 5 on-time releases across 3 years; trained 12+ engineers",
      "Managed ~10-person offshore development team alongside onshore system integrator",
      "Speaker: \"Building Real Value for Partners — An HP Case Study,\" Liferay Symposium 2017",
    ],
    technologies: ["ServiceNow", "Liferay", "Java", "REST APIs", "CI/CD"],
  },
  {
    title: "Lead Architect & Developer",
    company: "HP Inc. — support.hp.com Web Publishing Platform",
    period: "2004 – 2016",
    highlights: [
      "Architected platform serving 250M users/month across 75 countries and 25 languages — 160 req/sec, sub-second SLA, 20+ system integrations",
      "Overturned Deloitte's recommended architecture — designed MongoDB + WebSphere eXtreme Scale solution that handled full production load with headroom where theirs could not",
      "Trained international engineering teams in Costa Rica and Guadalajara",
    ],
    technologies: ["Java", "Tomcat", "MongoDB", "WebSphere eXtreme Scale", "REST APIs"],
  },
  {
    title: "Software Engineer",
    company: "HP Inc. — Web Diagnostics / Personal LaserJet Division",
    period: "1998 – 2004",
    highlights: [
      "Developed chat support tools with telemetry capabilities — early real-time customer support tooling",
      "Technical project management for print driver replacement program — coordinated with Microsoft for WHQL certification",
    ],
    technologies: ["Java", "JavaScript"],
  },
  {
    title: "Head Coach & Founder",
    company: "Boise Braves MTB Team, NICA · National Trainer (Contracted), NICA",
    period: "2016 – Present",
    highlights: [
      "Founded Boise's first NICA high school mountain bike team from zero — grew to 135 student athletes, 50+ coaches, 501(c)3 nonprofit status",
      "Contracted NICA National Trainer — certifies coach skills instructors for state leagues nationwide",
      "Built full organizational IT infrastructure from scratch; executed leadership succession — program grew to 165+ athletes after handoff",
    ],
  },
  {
    title: "Tank Commander (Sergeant E-5) · Construction Mechanic",
    company: "U.S. Army National Guard (M1-A1 Abrams) · U.S. Navy Seabees",
    period: "1993 – 2001",
    highlights: [
      "Commanded M1-A1 Abrams main battle tank; led 4-person crew through live-fire combat training",
      "Heavy equipment mechanic, Naval Mobile Construction Battalion — promoted to E-5 before transitioning to Army",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
      <div className="mt-12 space-y-12">
        {roles.map((role, i) => (
          <div key={i} className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-zinc-900 dark:bg-white" />
              {i < roles.length - 1 && (
                <div className="mt-2 w-px flex-1 bg-zinc-200 dark:bg-zinc-700" />
              )}
            </div>
            <div className="pb-8">
              <p className="text-sm text-zinc-500">{role.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{role.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{role.company}</p>
              <ul className="mt-3 space-y-1.5">
                {role.highlights.map((h, j) => (
                  <li key={j} className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    · {h}
                  </li>
                ))}
              </ul>
              {role.technologies && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {role.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
