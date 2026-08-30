import type { ErrorComponentProps } from "@tanstack/react-router";

/** Quiet unavailable page. Accepts router error props so it can be the default error view. */
export function ParkedPage(_props?: Partial<ErrorComponentProps>) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-20">
      <p className="font-display text-4xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-5xl">
        Grael
      </p>
      <p className="mt-8 max-w-sm text-center text-[var(--color-fg-muted)]">This site is unavailable.</p>
      <p className="mt-3 max-w-sm text-center text-sm text-[var(--color-fg-subtle)]">
        Research materials are not currently offered for sale on this site.
      </p>
    </main>
  );
}
