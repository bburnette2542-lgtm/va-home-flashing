import { ModelView } from "@/components/views/model-view";
import { DetailPlate } from "@/components/views/detail-plate";
import { Overview } from "@/components/views/overview";
import { ScheduleView } from "@/components/views/schedule-view";
import { SequenceView } from "@/components/views/sequence-view";
import { ProfilesView } from "@/components/views/profiles-view";
import { cn } from "@/lib/cn";
import { VIEWS } from "@/lib/details-data";
import { useDetailStore } from "@/lib/store";

export function AppShell() {
  const view = useDetailStore((s) => s.view);
  const setView = useDetailStore((s) => s.setView);
  const cladding = useDetailStore((s) => s.cladding);
  const setCladding = useDetailStore((s) => s.setCladding);

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="no-print sticky top-0 z-20 border-b border-border bg-bg/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-display text-lg tracking-tight">
              Envelope set
              <span className="ml-2 hidden font-sans text-sm text-subtle sm:inline">
                Pella · Rollershield · Knight 150
              </span>
            </p>
          </div>

          <nav className="flex gap-1 overflow-x-auto pb-1 md:pb-0" aria-label="Plates">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                className={cn(
                  "shrink-0 rounded-md px-3 py-2 text-sm transition-colors duration-150",
                  view === v.id ? "bg-accent text-accent-fg" : "text-muted hover:bg-surface hover:text-ink",
                )}
              >
                {v.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1 rounded-md border border-border bg-paper p-1">
            <CladBtn
              on={() => cladding === "lap"}
              onClick={() => setCladding("lap")}
              label="7.25 lap"
            />
            <CladBtn
              on={() => cladding === "panel"}
              onClick={() => setCladding("panel")}
              label="48×120 panel"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        {view === "model" && <ModelView />}
        {view === "overview" && <Overview />}
        {(view === "sill" || view === "jamb" || view === "head") && <DetailPlate id={view} />}
        {view === "profiles" && <ProfilesView />}
        {view === "sequence" && <SequenceView />}
        {view === "schedule" && <ScheduleView />}
      </main>

      <footer className="no-print border-t border-border px-4 py-6 text-center font-mono text-xs text-subtle md:px-6">
        Design-intent flashing set · not for construction without design-team review
        <span className="mx-2">·</span>
        <a
          href="https://github.com/bburnette2542-lgtm/va-home-flashing"
          className="text-ink underline-offset-2 hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          GitHub for the crew
        </a>
      </footer>
    </div>
  );
}

function CladBtn({
  on,
  onClick,
  label,
}: {
  on: () => boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-150",
        on() ? "bg-accent text-accent-fg" : "text-muted hover:text-ink",
      )}
    >
      {label}
    </button>
  );
}

