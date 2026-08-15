import { lazy, Suspense, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { LAYER_LABELS, type LayerId } from "@/components/model/dims";
import type { CameraPreset, LayerMap } from "@/components/model/wall-canvas";
import { useDetailStore, type SillGap } from "@/lib/store";

const WallCanvas = lazy(() =>
  import("@/components/model/wall-canvas").then((m) => ({ default: m.WallCanvas })),
);

const FIELD_LAYERS: LayerMap = {
  framing: true,
  awb: true,
  window: true,
  flashing: false,
  iso: false,
  girt: false,
  cladding: false,
  brick: false,
};

const DESIGN_LAYERS: LayerMap = {
  framing: true,
  awb: true,
  window: true,
  flashing: true,
  iso: true,
  girt: true,
  cladding: true,
  brick: true,
};

const PRESET_BTNS: { id: CameraPreset; label: string }[] = [
  { id: "field", label: "Field" },
  { id: "overall", label: "Cutaway" },
  { id: "sill", label: "Sill" },
  { id: "jamb", label: "Jamb" },
  { id: "head", label: "Head" },
];

export function ModelView() {
  const cladding = useDetailStore((s) => s.cladding);
  const sillGap = useDetailStore((s) => s.sillGap);
  const setSillGap = useDetailStore((s) => s.setSillGap);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<"field" | "design">("design");
  const [preset, setPreset] = useState<CameraPreset>("overall");
  const [explode, setExplode] = useState(0);
  const [cut, setCut] = useState(0.42);
  const [labels, setLabels] = useState(true);
  const [labelSize, setLabelSize] = useState(0.65);
  const [zoomSignal, setZoomSignal] = useState(0);
  const [layers, setLayers] = useState<LayerMap>(DESIGN_LAYERS);

  useEffect(() => {
    setReady(true);
  }, []);

  function toggle(id: LayerId) {
    setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function applyStage(next: "field" | "design") {
    setStage(next);
    if (next === "field") {
      setLayers(FIELD_LAYERS);
      setCut(0);
      setExplode(0);
      setPreset("field");
    } else {
      setLayers(DESIGN_LAYERS);
      setCut(0.42);
      setExplode(0);
      setPreset("overall");
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-subtle">3D CUTAWAY</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight text-ink">Wall model</h1>
        <p className="mt-3 text-base text-muted">
          Drag to orbit. <span className="text-ink">Design stack</span> is the full wall — brick, Knight 150, flashings. <span className="text-ink">Field now</span> is the SuperShield + window as it sits on site today.
        </p>
      </header>

      <div className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="overflow-hidden rounded-lg border border-border bg-[#cfc6b4] shadow-sheet">
          <div className="relative h-[min(62vh,680px)] min-h-[360px] w-full touch-none">
            {ready ? (
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-mono text-sm text-muted">
                    Building the model
                  </div>
                }
              >
                <WallCanvas
                  cladding={cladding}
                  layers={layers}
                  explode={explode}
                  cut={cut}
                  labels={labels}
                  labelSize={labelSize}
                  preset={preset}
                  sillGap={sillGap}
                  zoomSignal={zoomSignal}
                />
              </Suspense>
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-sm text-muted">
                Building the model
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => setLabels((v) => !v)}
                className={cn(
                  "pointer-events-auto rounded-md px-3 py-1.5 text-sm shadow-sheet",
                  labels ? "bg-accent text-accent-fg" : "bg-paper/95 text-muted",
                )}
              >
                {labels ? "Labels on" : "Labels off"}
              </button>
              <div className="pointer-events-auto flex gap-1">
                <button
                  type="button"
                  onClick={() => setZoomSignal((n) => n - 1)}
                  className="rounded-md bg-paper/95 px-3 py-1.5 text-sm text-ink shadow-sheet"
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoomSignal((n) => n + 1)}
                  className="rounded-md bg-paper/95 px-3 py-1.5 text-sm text-ink shadow-sheet"
                  aria-label="Zoom out"
                >
                  −
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-4 rounded-lg border border-border bg-paper p-4">
          <div>
            <p className="font-mono text-xs tracking-wide text-subtle">STAGE</p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => applyStage("field")}
                className={cn(
                  "rounded-md px-3 py-2 text-sm",
                  stage === "field" ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                )}
              >
                Field now
              </button>
              <button
                type="button"
                onClick={() => applyStage("design")}
                className={cn(
                  "rounded-md px-3 py-2 text-sm",
                  stage === "design" ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                )}
              >
                Design stack
              </button>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wide text-subtle">CAMERA</p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {PRESET_BTNS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setPreset(b.id)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm",
                    preset === b.id ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                  )}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wide text-subtle">ROWLOCK GAP</p>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {(
                [
                  [1.5, "1½"],
                  [2.25, "2¼"],
                  [3, "3"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSillGap(v as SillGap)}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-sm",
                    sillGap === v ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-2">
            <span className="flex justify-between font-mono text-xs tracking-wide text-subtle">
              Cutaway
              <span>{Math.round(cut * 100)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={cut}
              onChange={(e) => setCut(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="flex justify-between font-mono text-xs tracking-wide text-subtle">
              Explode
              <span>{Math.round(explode)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={8}
              step={0.1}
              value={explode}
              onChange={(e) => setExplode(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </label>

          <div>
            <p className="font-mono text-xs tracking-wide text-subtle">LABELS</p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setLabels(true)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm",
                  labels ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                )}
              >
                On
              </button>
              <button
                type="button"
                onClick={() => setLabels(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm",
                  !labels ? "bg-accent text-accent-fg" : "bg-surface text-muted hover:text-ink",
                )}
              >
                Off
              </button>
            </div>
            <label className="mt-3 flex flex-col gap-2">
              <span className="flex justify-between font-mono text-xs tracking-wide text-subtle">
                Type size
                <span>{Math.round(labelSize * 100)}</span>
              </span>
              <input
                type="range"
                min={0.4}
                max={1.8}
                step={0.05}
                value={labelSize}
                onChange={(e) => setLabelSize(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </label>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wide text-subtle">LAYERS</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {LAYER_LABELS.map((l) => (
                <li key={l.id}>
                  <label className="flex cursor-pointer items-center justify-between gap-3 text-sm">
                    <span className={layers[l.id] ? "text-ink" : "text-subtle"}>{l.label}</span>
                    <input
                      type="checkbox"
                      checked={layers[l.id]}
                      onChange={() => toggle(l.id)}
                      className="size-4 accent-accent"
                    />
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
