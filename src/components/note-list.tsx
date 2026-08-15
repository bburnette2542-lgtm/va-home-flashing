import { cn } from "@/lib/cn";
import type { Note } from "@/lib/details-data";

export function NoteList({
  notes,
  active,
  onSelect,
}: {
  notes: Note[];
  active: number | null;
  onSelect: (n: number | null) => void;
}) {
  return (
    <ol className="flex flex-col gap-2">
      {notes.map((note) => {
        const isOn = active === note.n;
        return (
          <li key={note.n}>
            <button
              type="button"
              onClick={() => onSelect(isOn ? null : note.n)}
              className={cn(
                "flex w-full gap-3 rounded-md border px-3 py-3 text-left transition-colors duration-150",
                isOn
                  ? "border-mark/40 bg-mark/8"
                  : "border-border bg-paper hover:border-border-strong",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium",
                  isOn ? "bg-mark text-paper" : "bg-surface text-ink",
                )}
              >
                {note.n}
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">{note.title}</span>
                <span className="mt-1 block text-sm leading-snug text-muted">{note.body}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
