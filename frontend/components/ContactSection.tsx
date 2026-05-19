const links = [
  {
    label: "Email",
    href: "mailto:andrewshaber@gmail.com",
    display: "andrewshaber@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/andrewshaber",
    display: "linkedin.com/in/andrewshaber",
  },
  {
    label: "GitHub",
    href: "https://github.com/ashaber",
    display: "github.com/ashaber",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="bg-zinc-50 px-6 py-24 dark:bg-zinc-900">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
        <p className="mt-4 max-w-lg text-zinc-600 dark:text-zinc-400">
          Open to conversations about AI architecture, federal/compliance AI, and consulting.
          Not open to roles that are mostly maintenance.
          Reach out directly or ask the chat above.
        </p>
        <ul className="mt-8 space-y-4">
          {links.map((l) => (
            <li key={l.label} className="flex items-center gap-3">
              <span className="w-16 text-sm font-semibold text-zinc-500">{l.label}</span>
              <a
                href={l.href}
                target={l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-sm text-zinc-900 underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-400"
              >
                {l.display}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
