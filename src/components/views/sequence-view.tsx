import { SEQUENCE } from "@/lib/details-data";

export function SequenceView() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">WDW-5</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight text-ink">Sequence of work</h1>
        <p className="mt-3 text-base text-muted">
          Brick and Piece A go in before the window. Flange flash is jambs then head. Girts never punch the metal drain lines.
        </p>
      </header>

      <ol className="relative flex flex-col gap-0 border-l border-border-strong ml-3">
        {SEQUENCE.map((s) => (
          <li key={s.step} className="relative py-5 pl-8">
            <span className="absolute -left-3 top-6 flex size-6 items-center justify-center rounded-full bg-accent font-mono text-xs text-accent-fg">
              {s.step}
            </span>
            <h2 className="font-medium text-ink">{s.title}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{s.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
