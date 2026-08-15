import { Dim, DrawingFrame, Leader, NoteBubble, TitleBlock } from "./svg-shared";
import type { Cladding } from "@/lib/details-data";
import type { SillGap } from "@/lib/store";

const X = {
  int: 78,
  gyp: 90,
  stud: 148,
  dens: 160,
  awb: 164,
  iso: 212,
  girt: 236,
  trim: 256,
  air: 228,
  brick: 286,
};

const U = 16; // px per inch

type Props = {
  cladding: Cladding;
  sillGap?: SillGap;
  active?: number | null;
  onSelect?: (n: number) => void;
};

export function SillSection({ cladding, sillGap = 2.25, active, onSelect }: Props) {
  const sidingY0 = 44;
  const frameBot = 268;
  const gapPx = sillGap * U;
  const rowlockInner = frameBot + gapPx;
  const rowlockDrop = (X.brick - X.air) * Math.tan((15 * Math.PI) / 180);
  const rowlockOuter = rowlockInner + rowlockDrop;
  const brickTop = rowlockInner + 28;
  const lockY = frameBot + 6;
  const bendX = X.iso;
  const bendY = rowlockInner + 2;
  const hemX = bendX + 6 * U;
  const hemY = bendY + 6 * U * Math.tan((15 * Math.PI) / 180);
  const upTop = Math.min(frameBot + 2, bendY - 4 * U);
  const dripY = hemY;

  return (
    <DrawingFrame>
      <text x="36" y="36" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-subtle)">
        VERTICAL SECTION AT JAMB · SILL — ONE PIECE, 15° , END DAMS
      </text>
      <text x="36" y="50" fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-mark)">
        {`F-SILL = F-TRANS BRAKE  ·  4×6 @ 15°  ·  ROWLOCK GAP ${sillGap === 2.25 ? "2¼" : sillGap === 1.5 ? "1½" : "3"}"`}
      </text>

      <rect x={X.int} y={sidingY0} width={X.gyp - X.int} height={500 - sidingY0} fill="url(#hatch-gyp)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.gyp} y={sidingY0} width={X.stud - X.gyp} height={500 - sidingY0} fill="#ddd4c4" stroke="var(--color-ink)" strokeWidth="0.6" />
      <rect x={X.gyp} y={frameBot - 16} width={8} height={500 - (frameBot - 16)} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.stud - 8} y={frameBot - 16} width={8} height={500 - (frameBot - 16)} fill="url(#hatch-stud)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <path
        d={`M${X.gyp} ${frameBot - 16} H${X.stud} L${X.stud} ${frameBot - 4} L${X.gyp} ${frameBot - 16} Z`}
        fill="#b7a888"
        stroke="var(--color-ink)"
        strokeWidth="0.9"
      />
      <rect x={X.gyp + 10} y={frameBot - 64} width={20} height={44} fill="var(--color-mat-foam)" stroke="#6d7f68" strokeWidth="0.5" />
      <rect x={X.stud} y={sidingY0} width={X.dens - X.stud} height={500 - sidingY0} fill="var(--color-mat-dens)" stroke="var(--color-ink)" strokeWidth="0.8" />

      <path
        d={`M${X.awb} 48 V${frameBot - 4} L${X.gyp + 4} ${frameBot - 14} H${X.gyp + 2} V${frameBot - 26}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* WRB tie — SuperShield / Rollershield through the iso joint onto the metal (RSLAB embed) */}
      <path
        d={`M${X.awb} ${frameBot + 6}
            V${bendY - 8}
            H${bendX + 18}`}
        fill="none"
        stroke="var(--color-mat-awb)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M${X.awb} ${frameBot + 6}
            V${bendY - 8}
            H${bendX + 18}`}
        fill="none"
        stroke="#8a4b1f"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={X.awb + 6} y={bendY - 14} fontFamily="var(--font-mono)" fontSize="8" fill="#8a4b1f">
        WRB TIE · WET RS + TAPE + TOP COAT
      </text>

      {/* Polyiso above / below the buck */}
      <rect x={X.awb} y={sidingY0} width={X.iso - X.awb} height={frameBot - 22 - sidingY0} fill="url(#hatch-iso)" stroke="var(--color-ink)" strokeWidth="0.7" />
      <rect x={X.awb} y={frameBot + 22} width={X.iso - X.awb} height={500 - (frameBot + 22)} fill="url(#hatch-iso)" stroke="var(--color-ink)" strokeWidth="0.7" />

      {/* Window */}
      <path
        d={`M${X.stud - 6} 56 H${X.dens + 18} V${frameBot} H${X.stud - 6} Z`}
        fill="var(--color-mat-window)"
        stroke="var(--color-ink)"
        strokeWidth="1.1"
      />
      <rect x={X.stud + 6} y={70} width={36} height={frameBot - 86} fill="#9ec5d4" stroke="#1a2228" strokeWidth="1.2" />
      <rect x={X.dens - 2} y={frameBot - 14} width={18} height="3.2" fill="#b8bdc2" />

      {/* Sill buck — fastening substrate */}
      <path
        d={`M${X.awb} ${frameBot + 18} L${X.iso} ${frameBot + 10} L${X.iso} ${frameBot - 8} L${X.awb} ${frameBot - 2} Z`}
        fill="#8a7354"
        stroke="var(--color-ink)"
        strokeWidth="0.9"
      />
      {/* fastener into buck */}
      <circle cx={X.awb + 18} cy={frameBot + 4} r="2.4" fill="#2a3036" />
      <path d={`M${X.awb + 18} ${frameBot + 4} L${X.stud - 4} ${frameBot - 8}`} stroke="#2a3036" strokeWidth="1.4" />

      {/* F-SILL — one piece, 4" upstand + 6" @ 15° + hem */}
      <path
        d={`M${bendX} ${upTop}
            V${bendY}
            L${hemX} ${hemY}
            L${hemX + 10} ${hemY + 5}
            L${hemX + 4} ${hemY + 8}
            L${hemX - 8} ${hemY + 2}
            L${bendX + 3} ${bendY + 5}
            H${bendX}
            Z`}
        fill="var(--color-mat-flash)"
        stroke="#3d4d5c"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* 2" end dam (section at jamb — dam is toward us) */}
      <path
        d={`M${bendX - 1} ${upTop + 8} L${hemX - 20} ${hemY - 8} L${hemX - 20} ${hemY + 24} L${bendX - 1} ${bendY + 32} Z`}
        fill="#6b7d8f"
        stroke="#3d4d5c"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <text x={bendX + 36} y={bendY + 22} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-mark)">
        2″ END DAM
      </text>
      <text x={hemX - 8} y={hemY - 8} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-subtle)">
        15°
      </text>

      {/* Jamb C — web covering CI + girt, dying into receiver */}
      <path
        d={`M${X.awb + 2} 58
            H${X.awb + 6}
            V${frameBot - 2}
            H${X.girt + 2}
            V${frameBot - 18}
            H${X.girt + 6}
            V${frameBot + 2}
            H${X.awb + 2} Z`}
        fill="#7f92a6"
        stroke="#3d4d5c"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.95"
      />

      {/* Knight girt above the C/sill */}
      <rect x={X.iso} y={sidingY0} width={X.girt - X.iso} height={frameBot - 28 - sidingY0} fill="var(--color-mat-girt)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <rect x={X.iso + 5} y={sidingY0 + 8} width={X.girt - X.iso - 10} height={frameBot - 48 - sidingY0} fill="none" stroke="#2d3944" strokeWidth="0.6" />

      {/* 5/4 x 4 FC jamb only — no sill board */}
      <rect x={X.girt} y={sidingY0} width={20} height={frameBot - 32 - sidingY0} fill="var(--color-mat-trim)" stroke="var(--color-ink)" strokeWidth="0.8" />
      <text x={X.girt + 24} y={sidingY0 + 70} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-subtle)">
        5/4×4 FC JAMB
      </text>

      {cladding === "lap" ? (
        [0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${X.girt + 18} ${56 + i * 28} H${X.trim + 22} L${X.trim + 14} ${76 + i * 28} H${X.girt + 18} Z`}
            fill="var(--color-mat-siding)"
            stroke="#4a3828"
            strokeWidth="0.7"
          />
        ))
      ) : (
        <>
          <rect x={X.girt + 18} y={sidingY0} width={16} height={frameBot - 36 - sidingY0} fill="var(--color-mat-siding)" stroke="#4a3828" strokeWidth="0.7" />
          <rect x={X.girt + 30} y={sidingY0 + 16} width={6} height={frameBot - 64 - sidingY0} fill="#5c4834" />
        </>
      )}

      {/* Brick + rowlock */}
      <rect x={X.iso} y={brickTop} width={X.air - X.iso} height={500 - brickTop} fill="#efe6d6" stroke="var(--color-ink)" strokeWidth="0.5" />
      <rect x={X.air} y={brickTop} width={X.brick - X.air} height={500 - brickTop} fill="url(#hatch-brick)" stroke="var(--color-ink)" strokeWidth="0.9" />
      <path
        d={`M${X.air} ${rowlockInner} L${X.brick + 4} ${rowlockOuter} L${X.brick + 4} ${brickTop} L${X.air} ${brickTop} Z`}
        fill="var(--color-mat-brick)"
        stroke="var(--color-ink)"
        strokeWidth="0.9"
      />
      <text x={X.air + 8} y={rowlockInner + 18} fontFamily="var(--font-mono)" fontSize="8" fill="var(--color-subtle)">
        15° ROWLOCK
      </text>

      <path d={`M${X.gyp + 2} 430 H${X.air + 10}`} stroke="#2a3036" strokeWidth="2" />
      <path d={`M${X.gyp + 2} 424 V436`} stroke="#2a3036" strokeWidth="2.2" />
      <path d={`M${X.air + 10} 426 L${X.air + 22} 430 L${X.air + 10} 434 Z`} fill="#2a3036" />

      {/* Gap dimension */}
      <path d={`M${X.brick + 34} ${frameBot} V${rowlockInner}`} stroke="var(--color-mark)" strokeWidth="0.8" />
      <path d={`M${X.brick + 30} ${frameBot} H${X.brick + 38}`} stroke="var(--color-mark)" strokeWidth="0.8" />
      <path d={`M${X.brick + 30} ${rowlockInner} H${X.brick + 38}`} stroke="var(--color-mark)" strokeWidth="0.8" />
      <text x={X.brick + 40} y={(frameBot + rowlockInner) / 2 + 3} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-mark)">
        {`${sillGap === 2.25 ? "2¼" : sillGap === 1.5 ? "1½" : "3"}"`}
      </text>

      <Dim x1={X.awb} x2={X.iso} y={528} label={'3" CI'} />
      <Dim x1={X.iso} x2={X.girt} y={528} label={'1.5"'} />
      <Dim x1={X.air} x2={X.brick} y={528} label={'brick'} />

      <Leader x1={X.gyp + 16} y1={frameBot - 10} x2={340} y2={70} x3={368} />
      <NoteBubble n={1} x={380} y={70} active={active === 1} onSelect={onSelect} />

      <Leader x1={X.awb + 20} y1={frameBot + 8} x2={340} y2={112} x3={368} />
      <NoteBubble n={2} x={380} y={112} active={active === 2} onSelect={onSelect} />

      <Leader x1={X.girt} y1={lockY} x2={340} y2={154} x3={368} />
      <NoteBubble n={3} x={380} y={154} active={active === 3} onSelect={onSelect} />

      <Leader x1={hemX - 4} y1={hemY} x2={340} y2={196} x3={368} />
      <NoteBubble n={4} x={380} y={196} active={active === 4} onSelect={onSelect} />

      <Leader x1={X.girt + 2} y1={frameBot - 10} x2={520} y2={150} x3={548} />
      <NoteBubble n={5} x={560} y={150} active={active === 5} onSelect={onSelect} />

      <Leader x1={(X.air + X.brick) / 2} y1={(rowlockInner + rowlockOuter) / 2} x2={520} y2={220} x3={548} />
      <NoteBubble n={6} x={560} y={220} active={active === 6} onSelect={onSelect} />

      <Leader x1={X.girt + 10} y1={frameBot - 50} x2={520} y2={88} x3={548} />
      <NoteBubble n={7} x={560} y={88} active={active === 7} onSelect={onSelect} />

      <text x={X.int - 10} y={230} transform={`rotate(-90 ${X.int - 10} 230)`} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        INTERIOR
      </text>
      <text x={X.brick + 8} y={460} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        BRICK VENEER
      </text>
      <text x={X.trim + 26} y={110} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-subtle)">
        {cladding === "lap" ? "7.25 LAP" : "PANEL"}
      </text>

      <TitleBlock plate="WDW-1" title="Sill — one-piece 4×6 at 15° with end dams" scale={'3" = 1 ft'} />
    </DrawingFrame>
  );
}
