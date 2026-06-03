export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <header className="mb-10 border-b border-[var(--color-line)] pb-6">
        <p className="mb-2 text-xs uppercase tracking-widest text-[var(--color-muted)]">
          Novel Machine — v3 scaffold
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          A novel-writing machine, looking for its world.
        </h1>
      </header>

      <section className="space-y-4 text-base leading-relaxed">
        <p>
          This is a clean web-first scaffold. The skill library, theme packs, and
          collaboration doctrine are carried over from v2 and live under{" "}
          <code className="rounded bg-[var(--color-line)] px-1 py-0.5 text-sm">
            .claude/
          </code>{" "}
          and{" "}
          <code className="rounded bg-[var(--color-line)] px-1 py-0.5 text-sm">
            themes/
          </code>
          .
        </p>
        <p>
          The application layer is intentionally empty. The next steps are to
          port the Python ledger scripts to TypeScript under{" "}
          <code className="rounded bg-[var(--color-line)] px-1 py-0.5 text-sm">
            src/lib/ledger/
          </code>
          , wire the Anthropic SDK behind an API route, and build the orchestrator
          surface against the existing skill contracts.
        </p>
        <p className="text-[var(--color-muted)]">
          See <code className="text-sm">CLAUDE.md</code>,{" "}
          <code className="text-sm">docs/collaboration-operating-doctrine.md</code>,
          and <code className="text-sm">docs/themes/placeholder-spec.md</code> for
          the architecture.
        </p>
      </section>

      <footer className="mt-16 border-t border-[var(--color-line)] pt-4 text-xs text-[var(--color-muted)]">
        Scaffold only — agent integration not wired.
      </footer>
    </main>
  );
}
