import { DrawingFrame, TitleBlock } from "./svg-shared";

const BLUE = "#1d4ed8";
const DIM = "#b42318";

function DimH({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M${x1} ${y - 4} V${y + 4} M${x1} ${y} H${x2} M${x2} ${y - 4} V${y + 4}`} stroke={DIM} strokeWidth="0.9" fill="none" />
      <text x={mid} y={y - 6} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill={DIM}>
        {label}
      </text>
    </g>
  );
}

function DimV({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <path d={`M${x - 4} ${y1} H${x + 4} M${x} ${y1} V${y2} M${x - 4} ${y2} H${x + 4}`} stroke={DIM} strokeWidth="0.9" fill="none" />
      <text x={x + 8} y={mid + 4} fontFamily="var(--font-mono)" fontSize="11" fill={DIM}>
        {label}
      </text>
    </g>
  );
}

/** One brake: 4" upstand, 6" run at 15°, hemmed drip. */
function LineProfile({ x, y, s = 16 }: { x: number; y: number; s?: number }) {
  const drop = 6 * Math.tan((15 * Math.PI) / 180) * s;
  const x0 = x;
  const yTop = y;
  const yBend = y + 4 * s;
  const xEnd = x + 6 * s;
  const yEnd = yBend + drop;
  return (
    <path
      d={`M ${x0} ${yTop} V ${yBend} L ${xEnd} ${yEnd} L ${xEnd - 0.55 * s} ${yEnd - 0.08 * s} L ${xEnd - 0.55 * s} ${yEnd + 0.18 * s}`}
      fill="none"
      stroke={BLUE}
      strokeWidth="3.2"
      strokeLinejoin="miter"
      strokeLinecap="square"
    />
  );
}

export function ProfilesSection() {
  const S = 16;
  const drop = 6 * Math.tan((15 * Math.PI) / 180) * S;

  return (
    <DrawingFrame>
      <text x="36" y="34" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-subtle)">
        SHOP BRAKES · VA HOME FLASHING · REGAL WHITE 0.032 ALUM. · ROWLOCK 15°
      </text>

      <g transform="translate(48, 52)">
        <text x="0" y="0" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
          F-JAMB · EACH JAMB
        </text>
        <text x="0" y="14" fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
          4″ behind 5/4×4 FC · 5.5″ over CI + Knight · ½″ kick
        </text>
        <path
          d={`M 16 ${28 + 4 * S} V 28 H ${16 + 5.5 * S} L ${16 + 5.5 * S + 0.45 * S} ${28 + 0.35 * S}`}
          fill="none"
          stroke={BLUE}
          strokeWidth="3.2"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <DimH x1={16} x2={16 + 5.5 * S} y={28 + 4 * S + 20} label={'5.5"'} />
        <DimV x={16 + 5.5 * S + 26} y1={28} y2={28 + 4 * S} label={'4"'} />
        <DimH x1={16 + 5.5 * S} x2={16 + 6.05 * S} y={18} label={'.5"'} />
      </g>

      <g transform="translate(470, 52)">
        <text x="0" y="0" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
          F-HEAD · OVER 4″ FC HEAD
        </text>
        <text x="0" y="14" fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
          3″ under siding · 5″ drop · ½″ hem · 4 pcs @ 10′
        </text>
        <path
          d={`M 16 36 H ${16 + 3 * S} V ${36 + 5 * S} L ${16 + 3 * S + 0.15 * S} ${36 + 5.35 * S}`}
          fill="none"
          stroke={BLUE}
          strokeWidth="3.2"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <DimH x1={16} x2={16 + 3 * S} y={26} label={'3"'} />
        <DimV x={16 + 3 * S + 20} y1={36} y2={36 + 5 * S} label={'5"'} />
        <DimH x1={16 + 3 * S} x2={16 + 3.55 * S} y={36 + 5 * S + 20} label={'.5"'} />
      </g>

      {/* Unified line — used at window AND at siding/masonry */}
      <g transform="translate(48, 230)">
        <text x="0" y="0" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
          F-LINE · ONE BRAKE, TWO JOBS
        </text>
        <text x="0" y="14" fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
          4″ upstand · 6″ run at 15° · hemmed drip. Same piece at the window (F-SILL) and at siding-to-masonry (F-TRANS).
        </text>
        <LineProfile x={24} y={36} s={S} />
        <DimV x={10} y1={36} y2={36 + 4 * S} label={'4"'} />
        <DimH x1={24} x2={24 + 6 * S} y={36 + 4 * S + drop + 22} label={'6"'} />
        <text x={24 + 6 * S + 10} y={36 + 4 * S + drop - 4} fontFamily="var(--font-mono)" fontSize="10" fill={DIM}>
          15°
        </text>
      </g>

      <g transform="translate(470, 230)">
        <text x="0" y="0" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
          F-SILL = F-LINE + 2″ END DAMS
        </text>
        <text x="0" y="14" fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
          Cut to window width. Shop-solder 2″ dams at each jamb. One piece — no apron.
        </text>
        <LineProfile x={28} y={40} s={12} />
        {/* end dam plates in elevation */}
        <path
          d={`M 28 40 V ${40 + 4 * 12 + 12} H 20 V 32 L 28 40`}
          fill="none"
          stroke={BLUE}
          strokeWidth="2"
        />
        <text x="8" y="88" fontFamily="var(--font-mono)" fontSize="10" fill={DIM}>
          2″ DAM
        </text>
        <text x="28" y={40 + 4 * 12 + 48} fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
          F-TRANS is the same brake, no dams, run continuous beside the window.
        </text>
      </g>

      <g transform="translate(48, 430)">
        <text x="0" y="0" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
          HOW THEY READ AS ONE LINE
        </text>
        <text x="0" y="18" fontFamily="var(--font-sans)" fontSize="12" fill="var(--color-muted)">
          Rowlock is 15°. F-LINE sits on that slope. At the window, F-SILL is that same 4×6 brake with 2″ end dams soldered on.
        </text>
        <text x="0" y="36" fontFamily="var(--font-sans)" fontSize="12" fill="var(--color-muted)">
          Beside the window, F-TRANS is the identical brake with no dams. Align the hems so the drip is one line across the elevation.
        </text>
        <text x="0" y="54" fontFamily="var(--font-sans)" fontSize="12" fill="var(--color-muted)">
          Screw F-SILL to the sill buck only. F-JAMB notches into the 2″ dam. F-TRANS laps or butts the dam outboard so water stays on the metal.
        </text>
        <text x="0" y="72" fontFamily="var(--font-sans)" fontSize="12" fill="var(--color-muted)">
          4″ upstand covers a 1½–3″ frame-to-rowlock gap. Fasten through the upstand into the buck — never through the 15° pan, never into brick.
        </text>
        <text x="0" y="90" fontFamily="var(--font-sans)" fontSize="12" fill="var(--color-muted)">
          WRB tie (Master Wall RSLAB): wet Rollershield on SuperShield → embed SuperiorShield tape from DensGlass through the iso joint onto the metal (1″ min on metal, 2″ on field) → Rollershield top coat.
        </text>
      </g>

      <TitleBlock plate="WDW-4" title="Shop brakes — one sill/transition line, 15° rowlock" scale="NTS" />
    </DrawingFrame>
  );
}
