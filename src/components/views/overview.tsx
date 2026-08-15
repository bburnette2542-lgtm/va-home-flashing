import { AssemblyStacks } from "@/components/drawings/assembly-stacks";
import { WindowElevation } from "@/components/drawings/elevation";
import { PRINCIPLES } from "@/lib/details-data";
import { useDetailStore } from "@/lib/store";

export function Overview() {
  const cladding = useDetailStore((s) => s.cladding);
  const setView = useDetailStore((s) => s.setView);

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">ENVELOPE DETAILS · A-00</p>
        <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight text-ink md:text-5xl">
          Pella nail-fin flashing at a mixed-cladding wall
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          The window sits in the Knight 150 rainscreen. The Pella nail fin is fastened through SuperShield into the DensGlass — not into the CI. Brick is a wainscot below. The sill is the hard joint: window drainage and the aluminum kickout must shed over the rowlock, never into the masonry cavity.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <AssemblyStacks />
        <figure className="rounded-lg border border-border bg-paper shadow-sheet">
          <WindowElevation cladding={cladding} />
        </figure>
      </div>

      <section>
        <h2 className="font-display text-2xl text-ink">Control-layer rules</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <article key={p.title} className="rounded-md border border-border bg-paper p-5">
              <h3 className="font-medium text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-border bg-surface p-5 md:p-6">
        <h2 className="font-display text-2xl text-ink">How to read the plates</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          WDW-1 is the money detail. WDW-2 changes with cladding (vertical girts for lap siding, horizontal girts for 48×120 panels). WDW-3 is the head. Use the cladding toggle to switch the two siding types. Numbered notes on the drawings match the spec text — tap a bubble or a note to highlight it.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setView("model")}
            className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            Open 3D model
          </button>
          {(
            [
              ["sill", "Sill · WDW-1"],
              ["jamb", "Jambs · WDW-2"],
              ["head", "Head · WDW-3"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className="rounded-md border border-border bg-paper px-4 py-2.5 text-sm font-medium text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
