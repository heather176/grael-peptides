import { GraelWordmark } from "@/components/grael-wordmark";

export function ParkedPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16">
      <div className="flex max-w-md flex-col items-center text-center">
        <GraelWordmark withMark size="lg" />
        <p className="mt-10 text-[15px] text-[var(--color-fg-muted)]">This site is unavailable.</p>
        <p className="mt-3 text-[13px] leading-relaxed text-[var(--color-fg-subtle)]">
          Research materials are not currently offered for sale on this site.
        </p>
      </div>
    </main>
  );
}
