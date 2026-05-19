export default function HeroSection() {
  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center"
    >
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Andrew Shaber
      </h1>
      <p className="mt-4 text-lg font-medium text-zinc-500 dark:text-zinc-400">
        Principal Architect — FedRAMP AI Solutions · Boise, Idaho
      </p>
      <p className="mt-6 max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
        I build AI that works inside FedRAMP and DOD environments where external APIs are
        prohibited. Twenty-seven years at HP — platforms at 250M users/month, $150M+ federal
        deals, systems managing 15M assets. AI amplifies that foundation.
      </p>
      <a
        href="#chat"
        className="mt-10 inline-block rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Ask me anything →
      </a>
      <div className="mt-6 flex gap-4 text-sm text-zinc-400">
        <a href="#experience" className="hover:text-zinc-600 dark:hover:text-zinc-300">Experience</a>
        <span>·</span>
        <a href="#skills" className="hover:text-zinc-600 dark:hover:text-zinc-300">Skills</a>
        <span>·</span>
        <a href="#contact" className="hover:text-zinc-600 dark:hover:text-zinc-300">Contact</a>
      </div>
    </section>
  );
}
