import { HeadSection } from "@/components/drawings/head-section";
import { JambSection } from "@/components/drawings/jamb-section";
import { SillSection } from "@/components/drawings/sill-section";
import { NoteList } from "@/components/note-list";
import { HEAD_NOTES, JAMB_NOTES, SILL_NOTES, type ViewId } from "@/lib/details-data";
import { useDetailStore, type SillGap } from "@/lib/store";
import { cn } from "@/lib/cn";

const COPY: Record<
  "sill" | "jamb" | "head",
  { plate: string; title: string; lede: string }
> = {
  sill: {
    plate: "WDW-1",
    title: "Sill",
    lede: "One shop piece — 4 in upstand, 6 in run at 15°, hemmed drip — with 2 in soldered end dams. Same brake as the siding-to-masonry line. After it is set, embed it in Rollershield: wet coat, SuperiorShield tape from the DensGlass WRB onto the metal, top coat.",
  },
  jamb: {
    plate: "WDW-2",
    title: "Jambs",
    lede: "F-JAMB is the 4 × 5.5 + ½ kick. Inner leg behind the 5/4 × 4 FC. Web covers the CI and Knight 150. Bottom dies into the F-SILL end dam.",
  },
  head: {
    plate: "WDW-3",
    title: "Head",
    lede: "F-HEAD is the 3 × 5 + ½ hem. It sits on the 4 in fiber-cement head, under the siding, and laps both F-JAMB legs.",
  },
};

const GAPS: { id: SillGap; label: string }[] = [
  { id: 1.5, label: "1½ in" },
  { id: 2.25, label: "2¼ in" },
  { id: 3, label: "3 in" },
];

export function DetailPlate({ id }: { id: Extract<ViewId, "sill" | "jamb" | "head"> }) {
  const cladding = useDetailStore((s) => s.cladding);
  const active = useDetailStore((s) => s.activeNote);
  const setActive = useDetailStore((s) => s.setActiveNote);
  const sillGap = useDetailStore((s) => s.sillGap);
  const setSillGap = useDetailStore((s) => s.setSillGap);
  const meta = COPY[id];
  const notes = id === "sill" ? SILL_NOTES : id === "jamb" ? JAMB_NOTES : HEAD_NOTES;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">{meta.plate}</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight text-ink">{meta.title}</h1>
        <p className="mt-3 max-w-2xl text-base text-muted">{meta.lede}</p>
        {id === "sill" ? (
          <div className="mt-4">
            <p className="font-mono text-xs tracking-wide text-subtle">ROWLOCK GAP</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {GAPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSillGap(g.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm",
                    sillGap === g.id ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.9fr)]">
        <figure className="rounded-lg border border-border bg-paper shadow-sheet">
          {id === "sill" && (
            <SillSection cladding={cladding} sillGap={sillGap} active={active} onSelect={setActive} />
          )}
          {id === "jamb" && <JambSection cladding={cladding} active={active} onSelect={setActive} />}
          {id === "head" && <HeadSection cladding={cladding} active={active} onSelect={setActive} />}
        </figure>
        <NoteList notes={notes} active={active} onSelect={setActive} />
      </div>
    </div>
  );
}
