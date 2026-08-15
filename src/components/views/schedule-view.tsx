import { MATERIALS } from "@/lib/details-data";

export function ScheduleView() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">WDW-6</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight text-ink">Materials & notes</h1>
        <p className="mt-3 text-base text-muted">
          Design-intent set based on Pella fluid-applied nail-fin guidance, Master Wall Rollershield / SuperiorFlash, H&B X-Seal, and Knight Wall 150. Field conditions, the AHJ, and manufacturer warranties govern.
        </p>
      </header>

      <div className="overflow-hidden rounded-lg border border-border bg-paper shadow-sheet">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface font-mono text-xs tracking-wide text-subtle">
            <tr>
              <th className="px-4 py-3 font-medium">Mark</th>
              <th className="px-4 py-3 font-medium">Item</th>
              <th className="px-4 py-3 font-medium">Specification</th>
            </tr>
          </thead>
          <tbody>
            {MATERIALS.map((m) => (
              <tr key={m.mark} className="border-b border-border last:border-0">
                <td className="px-4 py-3 align-top font-mono text-xs text-subtle">{m.mark}</td>
                <td className="px-4 py-3 align-top font-medium text-ink">{m.item}</td>
                <td className="px-4 py-3 align-top text-muted">{m.spec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className="rounded-md border border-border bg-surface p-5">
        <h2 className="font-medium text-ink">Coordination</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
          <li>Confirm the Pella series — flange width and accessory kits vary (Lifestyle, Impervia, 250, etc.).</li>
          <li>Isolate aluminum from mortar; stainless is preferred where the flashing sits in the rowlock bed.</li>
          <li>Have Knight Wall locate a girt at each jamb and restart rails above/below metal flashings.</li>
          <li>Sealant: field-test adhesion to Rollershield, SuperiorFlash, the Pella frame, and the trim finish.</li>
          <li>These plates are not stamped engineering and do not replace the window or AWB installation instructions.</li>
        </ul>
      </aside>
    </div>
  );
}
