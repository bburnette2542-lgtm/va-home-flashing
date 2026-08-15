import { DrawingDefs } from "./svg-shared";
import type { Cladding } from "@/lib/details-data";

export function WindowElevation({ cladding }: { cladding: Cladding }) {
  return (
    <svg viewBox="0 0 420 540" className="h-auto w-full" role="img" aria-label="Window elevation at mixed cladding">
      <DrawingDefs />
      <defs>
        <clipPath id="elev-clip">
          <rect x="28" y="28" width="364" height="470" />
        </clipPath>
      </defs>
      <rect x="8" y="8" width="404" height="524" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.4" />

      <g clipPath="url(#elev-clip)">
        {cladding === "lap" ? (
          Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M28 ${28 + i * 22} H392 L384 ${46 + i * 22} H36 Z`}
              fill="var(--color-mat-siding)"
              stroke="#4a3828"
              strokeWidth="0.6"
            />
          ))
        ) : (
          <>
            <rect x="28" y="28" width="114" height="230" fill="var(--color-mat-siding)" stroke="#4a3828" />
            <rect x="148" y="28" width="124" height="230" fill="#6d573e" stroke="#4a3828" />
            <rect x="278" y="28" width="114" height="230" fill="var(--color-mat-siding)" stroke="#4a3828" />
            <rect x="142" y="36" width="10" height="214" fill="#4a3828" />
            <rect x="268" y="36" width="10" height="214" fill="#4a3828" />
          </>
        )}

        <rect x="96" y="86" width="228" height="18" fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />
        <rect x="96" y="104" width="18" height="196" fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />
        <rect x="306" y="104" width="18" height="196" fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />
        <rect x="96" y="300" width="228" height="16" fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />

        <path d="M88 84 H332" stroke="var(--color-mat-flash)" strokeWidth="3" strokeLinecap="square" />

        <rect x="114" y="104" width="192" height="196" fill="var(--color-mat-window)" />
        <rect x="126" y="116" width="168" height="172" fill="#8fb9c8" stroke="#1a2228" strokeWidth="1.2" />
        <line x1="210" y1="116" x2="210" y2="288" stroke="#1a2228" strokeWidth="3" />
        <line x1="126" y1="202" x2="294" y2="202" stroke="#1a2228" strokeWidth="2" />

        <path d="M80 318 H340 L348 326 H72 Z" fill="var(--color-mat-flash)" stroke="#3d4d5c" strokeWidth="0.8" />

        <rect x="28" y="328" width="364" height="22" fill="var(--color-mat-brick)" stroke="var(--color-ink)" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={28 + i * 45} y1="328" x2={50 + i * 45} y2="350" stroke="var(--color-mat-mortar)" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => {
            const x = 28 + (r % 2 === 0 ? 0 : 22) + c * 45;
            if (x > 360) return null;
            return (
              <rect
                key={`${r}-${c}`}
                x={x}
                y={352 + r * 22}
                width="43"
                height="20"
                fill="var(--color-mat-brick)"
                stroke="var(--color-mat-mortar)"
                strokeWidth="1.1"
              />
            );
          }),
        )}
      </g>

      <text x="210" y="44" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-paper)">
        {cladding === "lap" ? "7.25 LAP + 5/4×4 FC" : "48x120 PANEL + 5/4×4 FC"}
      </text>
      <text x="210" y="516" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-ink)">
        ELEVATION · BRICK WAINSCOT BELOW
      </text>
    </svg>
  );
}
