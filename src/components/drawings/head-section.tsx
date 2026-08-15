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
  trim: 258,
};

type Props = {
  cladding: Cladding;
  active?: number | null;
  onSelect?: (n: number) => void;
};

export function HeadSection({ cladding, active, onSelect }: Props) {
  const flashY = 236;
  const winTop = 278;
  const trimH = 64; // 4"

  return (
    <DrawingFrame>
      <text x="36" y="42" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-subtle)">
        VERTICAL SECTION · HEAD — C + DRIP OVER 5/4 × 4 FC
      </text>

      <rect x={X.int} y={48} width={X.gyp - X.int} height={480} fill="url(#hatch-gyp)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp} y={48} width={X.stud - X.gyp} height={480} fill="#ddd4c4" stroke="var(--color-ink)" strokeWidth="0.6" />
      <rect x={X.gyp} y={48} width={8} height={480} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.stud - 8} y={48} width={8} height={480} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp} y={flashY - 20} width={X.stud - X.gyp} height={20} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp + 12} y={winTop + 14} width={18} height={64} fill="var(--color-mat-foam)" stroke="#6d7f68" strokeWidth="0.5" />
      <rect x={X.stud} y={48} width={X.dens - X.stud} height={480} fill="var(--color-mat-dens)" stroke="var(--color-ink)" strokeWidth="0.8" />

      <path
        d={`M${X.awb} 48 V${winTop + 2} H${X.gyp + 6}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <rect x={X.awb} y={48} width={X.iso - X.awb} height={flashY - 18 - 48} fill="url(#hatch-iso)" stroke="var(--color-ink)" strokeWidth="0.7" />
      <rect x={X.awb} y={winTop + 8} width={X.iso - X.awb} height={522 - (winTop + 8)} fill="url(#hatch-iso)" stroke="var(--color-ink)" strokeWidth="0.7" />

      <path
        d={`M${X.stud - 6} ${winTop} H${X.dens + 18} V${winTop + 92} H${X.stud - 6} Z`}
        fill="var(--color-mat-window)"
        stroke="var(--color-ink)"
        strokeWidth="1.1"
      />
      <rect x={X.stud + 6} y={winTop + 16} width={36} height={68} fill="#9ec5d4" stroke="#1a2228" strokeWidth="1.4" />
      <rect x={X.dens - 2} y={winTop - 3} width={20} height="3.4" fill="#b8bdc2" />
      <rect x={X.dens + 2} y={winTop - 8} width={14} height="3" rx="1" fill="var(--color-mat-seal)" />

      <path
        d={`M${X.stud + 2} ${winTop - 6} H${X.iso - 2}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <rect x={X.iso} y={48} width={X.girt - X.iso} height={flashY - 26 - 48} fill="var(--color-mat-girt)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.iso + 5} y={58} width={X.girt - X.iso - 10} height={flashY - 48 - 48} fill="none" stroke="#2d3944" strokeWidth="0.6" />
      <circle cx={(X.iso + X.girt) / 2} cy={100} r="3.2" fill="#1b1814" />
      <circle cx={(X.iso + X.girt) / 2} cy={100} r="5.5" fill="none" stroke="#c45c26" strokeWidth="1.2" />

      {cladding === "lap" ? (
        [0, 1, 2, 3, 4, 5].map((i) => {
          const y = 54 + i * 28;
          if (y + 22 > flashY - 20) return null;
          return (
            <path
              key={i}
              d={`M${X.girt} ${y} H${X.trim + 16} L${X.trim + 8} ${y + 20} H${X.girt} Z`}
              fill="var(--color-mat-siding)"
              stroke="#4a3828"
              strokeWidth="0.7"
            />
          );
        })
      ) : (
        <>
          <rect x={X.girt} y={48} width={18} height={flashY - 28 - 48} fill="var(--color-mat-siding)" stroke="#4a3828" strokeWidth="0.7" />
          <rect x={X.girt + 14} y={62} width={6} height={flashY - 54 - 48} fill="#5c4834" />
        </>
      )}

      {/* Head C + drip covering CI + Knight, past 5/4x4 */}
      <path
        d={`M${X.awb + 1} ${flashY - 14}
            H${X.awb + 5}
            V${flashY}
            L${X.trim + 18} ${flashY + 12}
            L${X.trim + 28} ${flashY + 18}
            L${X.trim + 22} ${flashY + 21}
            L${X.trim + 14} ${flashY + 16}
            L${X.awb + 5} ${flashY + 6}
            H${X.awb + 1} Z`}
        fill="var(--color-mat-flash)"
        stroke="#3d4d5c"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* 5/4 x 4 FC head */}
      <rect x={X.girt} y={flashY + 14} width={20} height={trimH} fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <text x={X.girt + 24} y={flashY + 48} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-subtle)">
        5/4 × 4 FC
      </text>
      <circle cx={X.dens + 12} cy={winTop + 6} r="3" fill="var(--color-mat-seal)" />

      <Dim x1={X.awb} x2={X.iso} y={540} label={'3 in CI'} />
      <Dim x1={X.iso} x2={X.girt} y={540} label={'1.5 in'} />
      <Dim x1={X.girt} x2={X.girt + 20} y={540} label={'5/4'} />

      <Leader x1={X.awb} y1={flashY - 4} x2={340} y2={78} x3={368} />
      <NoteBubble n={1} x={380} y={78} active={active === 1} onSelect={onSelect} />

      <Leader x1={X.dens + 8} y1={winTop - 6} x2={340} y2={122} x3={368} />
      <NoteBubble n={2} x={380} y={122} active={active === 2} onSelect={onSelect} />

      <Leader x1={X.iso - 6} y1={winTop - 6} x2={340} y2={166} x3={368} />
      <NoteBubble n={3} x={380} y={166} active={active === 3} onSelect={onSelect} />

      <Leader x1={X.trim + 24} y1={flashY + 16} x2={520} y2={200} x3={548} />
      <NoteBubble n={4} x={560} y={200} active={active === 4} onSelect={onSelect} />

      <Leader x1={(X.iso + X.girt) / 2} y1={100} x2={520} y2={100} x3={548} />
      <NoteBubble n={5} x={560} y={100} active={active === 5} onSelect={onSelect} />

      <Leader x1={X.girt + 10} y1={flashY + 40} x2={520} y2={268} x3={548} />
      <NoteBubble n={6} x={560} y={268} active={active === 6} onSelect={onSelect} />

      <text x={X.int - 10} y={260} transform={`rotate(-90 ${X.int - 10} 260)`} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        INTERIOR
      </text>
      <text x={X.trim + 30} y={90} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        {cladding === "lap" ? "SIDING LAPS FLASHING" : "PANEL ABOVE Z-FLASH"}
      </text>

      <TitleBlock plate="WDW-3" title="Head — C + drip over 5/4 × 4 fiber cement" scale={'3" = 1 ft'} />
    </DrawingFrame>
  );
}
