import { ProfilesSection } from "@/components/drawings/profiles-section";

export function ProfilesView() {
  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">WDW-4</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight text-ink">Shop brakes</h1>
        <p className="mt-3 text-base text-muted">
          Your F-JAMB and F-HEAD, plus one 4×6 @ 15° line that does both jobs: F-SILL at the window (with 2″ soldered end dams) and F-TRANS at siding-to-masonry (same brake, no dams). The finished drip is one line. Rowlock is 15°.
        </p>
      </header>
      <figure className="rounded-lg border border-border bg-paper shadow-sheet">
        <ProfilesSection />
      </figure>
    </div>
  );
}
