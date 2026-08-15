import { Dim, DrawingFrame, Leader, NoteBubble, TitleBlock } from "./svg-shared";
import type { Cladding } from "@/lib/details-data";

const X = {
  int: 78,
  gyp: 90,
  stud: 148,
  dens: 160,
  awb: 164,
  iso: 212,
  girt: 236,
  trim: 256,
  clad: 278,
};

type Props = {
  cladding: Cladding;
  active?: number | null;
  onSelect?: (n: number) => void;
};

export function JambSection({ cladding, active, onSelect }: Props) {
  const winY = 168;
  const trimFace = 64; // 4" at 16 px/in

  return (
    <DrawingFrame>
      <text x="36" y="42" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-subtle)">
        HORIZONTAL SECTION · JAMB — C-FLASHING + 5/4 × 4 FC
      </text>

      <rect x={X.int} y={56} width={X.gyp - X.int} height={460} fill="url(#hatch-gyp)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp} y={56} width={X.stud - X.gyp} height={460} fill="#ddd4c4" stroke="var(--color-ink)" strokeWidth="0.6" />
      <rect x={X.gyp} y={56} width={8} height={460} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.stud - 8} y={56} width={8} height={460} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp} y={56} width={X.stud - X.gyp} height={14} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp + 12} y={200} width={18} height={80} fill="var(--color-mat-foam)" stroke="#6d7f68" strokeWidth="0.5" />
      <rect x={X.stud} y={56} width={X.dens - X.stud} height={460} fill="var(--color-mat-dens)" stroke="var(--color-ink)" strokeWidth="0.8" />

      <path
        d={`M${X.awb} 516 V${90} H${X.gyp + 6}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <rect x={X.awb} y={winY + 18} width={X.iso - X.awb} height={516 - (winY + 18)} fill="url(#hatch-iso)" stroke="var(--color-ink)" strokeWidth="0.7" />

      <path
        d={`M${X.stud - 8} 56 H${X.dens + 18} V${winY} H${X.stud - 8} Z`}
        fill="var(--color-mat-window)"
        stroke="var(--color-ink)"
        strokeWidth="1.1"
      />
      <rect x={X.stud + 4} y={70} width={38} height={86} fill="#9ec5d4" stroke="#1a2228" strokeWidth="1.4" />
      <rect x={X.dens - 1} y={winY - 2} width={20} height="3.4" fill="#b8bdc2" />
      <rect x={X.dens + 2} y={winY + 2} width={14} height="3" rx="1" fill="var(--color-mat-seal)" />

      <path
        d={`M${X.stud + 2} ${winY - 4} H${X.awb + 28}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* C-flashing: inner leg / web / outer return */}
      <path
        d={`M${X.awb + 1} ${winY + 2}
            H${X.girt + 8}
            V${winY + 18}
            H${X.girt + 3}
            V${winY + 7}
            H${X.awb + 5}
            V${winY + 18}
            H${X.awb + 1} Z`}
        fill="var(--color-mat-flash)"
        stroke="#3d4d5c"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Knight girt — starts past the C web */}
      <rect x={X.iso} y={winY + 20} width={X.girt - X.iso} height={516 - (winY + 20)} fill="var(--color-mat-girt)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.iso + 5} y={winY + 32} width={X.girt - X.iso - 10} height={492 - (winY + 32)} fill="none" stroke="#2d3944" strokeWidth="0.6" />
      <circle cx={(X.iso + X.girt) / 2} cy={330} r="3.2" fill="#1b1814" />
      <circle cx={(X.iso + X.girt) / 2} cy={330} r="5.5" fill="none" stroke="#c45c26" strokeWidth="1.2" />

      {/* 5/4 x 4 FC — 1.25" thick, 4" along the wall */}
      <rect
        x={X.girt}
        y={winY + 8}
        width={20}
        height={trimFace}
        fill="var(--color-mat-trim)"
        stroke="var(--color-ink)"
        strokeWidth="0.8"
      />
      <text x={X.girt + 24} y={winY + 42} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-subtle)">
        5/4 × 4 FC
      </text>

      {cladding === "lap" ? (
        <rect x={X.girt + 18} y={winY + 8 + trimFace} width={18} height={516 - (winY + 8 + trimFace)} fill="var(--color-mat-siding)" stroke="#4a3828" strokeWidth="0.8" />
      ) : (
        <>
          <rect x={X.girt + 18} y={winY + 8 + trimFace} width={20} height={516 - (winY + 8 + trimFace)} fill="var(--color-mat-siding)" stroke="#4a3828" strokeWidth="0.8" />
          <rect x={X.girt + 34} y={winY + 24 + trimFace} width={6} height={460 - (winY + trimFace)} fill="#5c4834" />
        </>
      )}

      <circle cx={X.dens + 12} cy={winY + 6} r="3.2" fill="var(--color-mat-seal)" />

      <Dim x1={X.awb} x2={X.iso} y={536} label={'3" polyiso'} />
      <Dim x1={X.iso} x2={X.girt} y={536} label={'150 girt'} />
      <Dim x1={X.girt} x2={X.girt + 20} y={536} label={'5/4'} />

      <Leader x1={X.awb} y1={100} x2={340} y2={80} x3={368} />
      <NoteBubble n={1} x={380} y={80} active={active === 1} onSelect={onSelect} />

      <Leader x1={X.dens + 8} y1={winY + 3} x2={340} y2={124} x3={368} />
      <NoteBubble n={2} x={380} y={124} active={active === 2} onSelect={onSelect} />

      <Leader x1={X.awb + 20} y1={winY - 4} x2={340} y2={168} x3={368} />
      <NoteBubble n={3} x={380} y={168} active={active === 3} onSelect={onSelect} />

      <Leader x1={X.iso + 10} y1={winY + 8} x2={340} y2={220} x3={368} />
      <NoteBubble n={4} x={380} y={220} active={active === 4} onSelect={onSelect} />

      <Leader x1={(X.iso + X.girt) / 2} y1={330} x2={520} y2={268} x3={548} />
      <NoteBubble n={5} x={560} y={268} active={active === 5} onSelect={onSelect} />

      <Leader x1={X.girt + 10} y1={winY + 30} x2={520} y2={188} x3={548} />
      <NoteBubble n={6} x={560} y={188} active={active === 6} onSelect={onSelect} />

      <Leader x1={X.gyp + 20} y1={240} x2={520} y2={348} x3={548} />
      <NoteBubble n={7} x={560} y={348} active={active === 7} onSelect={onSelect} />

      <text x={X.int - 10} y={280} transform={`rotate(-90 ${X.int - 10} 280)`} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        INTERIOR
      </text>
      <text x={X.clad + 4} y={360} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        {cladding === "lap" ? "LAP SIDING" : "PANEL + BATTEN"}
      </text>
      <text x={96} y={48} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        ← WINDOW
      </text>

      <TitleBlock
        plate="WDW-2"
        title={cladding === "lap" ? "Jamb — C-flash + 5/4×4 FC, lap on CI-GIRT" : "Jamb — C-flash + 5/4×4 FC, panel on HCI"}
        scale={'3" = 1 ft'}
      />
    </DrawingFrame>
  );
}
