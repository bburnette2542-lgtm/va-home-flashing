import { cn } from "@/lib/cn";

export function DrawingDefs() {
  return (
    <defs>
      <pattern id="hatch-iso" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="var(--color-mat-iso)" />
        <path d="M0 0 V7" stroke="#8a6a14" strokeWidth="0.7" opacity="0.45" />
      </pattern>
      <pattern id="hatch-gyp" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="var(--color-mat-gyp)" />
        <circle cx="1" cy="1" r="0.35" fill="#b7ae9c" />
      </pattern>
      <pattern id="hatch-brick" width="28" height="10" patternUnits="userSpaceOnUse">
        <rect width="28" height="10" fill="var(--color-mat-brick)" />
        <path d="M0 10 H28 M14 0 V10" stroke="var(--color-mat-mortar)" strokeWidth="1.1" />
      </pattern>
      <pattern id="hatch-stud" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="var(--color-mat-stud)" />
        <path d="M0 6 L6 0" stroke="#9a8b72" strokeWidth="0.5" />
      </pattern>
      <pattern id="hatch-siding" width="10" height="8" patternUnits="userSpaceOnUse">
        <rect width="10" height="8" fill="var(--color-mat-siding)" />
        <path d="M0 8 H10" stroke="#5c4834" strokeWidth="0.8" />
      </pattern>
      <filter id="paper-shadow" x="-8%" y="-8%" width="116%" height="120%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="#1b1814" floodOpacity="0.12" />
      </filter>
    </defs>
  );
}

export function NoteBubble({
  n,
  x,
  y,
  active,
  onSelect,
}: {
  n: number;
  x: number;
  y: number;
  active?: boolean;
  onSelect?: (n: number) => void;
}) {
  return (
    <g
      className="cursor-pointer"
      onClick={() => onSelect?.(n)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onSelect?.(n);
      }}
      role="button"
      tabIndex={0}
      aria-label={`Note ${n}`}
    >
      <circle
        cx={x}
        cy={y}
        r={10}
        fill={active ? "var(--color-mark)" : "var(--color-paper)"}
        stroke={active ? "var(--color-mark)" : "var(--color-ink)"}
        strokeWidth={1.4}
      />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fontWeight="500"
        fill={active ? "var(--color-paper)" : "var(--color-ink)"}
      >
        {n}
      </text>
    </g>
  );
}

export function Leader({
  x1,
  y1,
  x2,
  y2,
  x3,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  x3?: number;
}) {
  return (
    <path
      d={`M${x1} ${y1} L${x2} ${y2}${x3 != null ? ` H${x3}` : ""}`}
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="0.7"
    />
  );
}

export function Dim({
  x1,
  x2,
  y,
  label,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
}) {
  const mid = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M${x1} ${y - 4} V${y + 4} M${x1} ${y} H${x2} M${x2} ${y - 4} V${y + 4}`} stroke="var(--color-muted)" strokeWidth="0.7" fill="none" />
      <text x={mid} y={y - 6} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-muted)">
        {label}
      </text>
    </g>
  );
}

export function TitleBlock({
  plate,
  title,
  scale,
}: {
  plate: string;
  title: string;
  scale: string;
}) {
  return (
    <g>
      <rect x="24" y="552" width="852" height="56" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.2" />
      <line x1="120" y1="552" x2="120" y2="608" stroke="var(--color-ink)" strokeWidth="1" />
      <line x1="680" y1="552" x2="680" y2="608" stroke="var(--color-ink)" strokeWidth="1" />
      <line x1="780" y1="552" x2="780" y2="608" stroke="var(--color-ink)" strokeWidth="1" />
      <text x="72" y="586" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="500" fill="var(--color-ink)">
        {plate}
      </text>
      <text x="136" y="574" fontFamily="var(--font-display)" fontSize="15" fontWeight="500" fill="var(--color-ink)">
        {title}
      </text>
      <text x="136" y="594" fontFamily="var(--font-sans)" fontSize="11" fill="var(--color-muted)">
        Pella nail-fin on DensGlass · SuperShield openings · 3" polyiso · mixed cladding
      </text>
      <text x="730" y="574" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-muted)">
        SCALE
      </text>
      <text x="730" y="592" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
        {scale}
      </text>
      <text x="828" y="574" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-muted)">
        INT ← → EXT
      </text>
      <text x="828" y="592" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-ink)">
        SECTION
      </text>
    </g>
  );
}

export function DrawingFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 900 640"
      className={cn("h-auto w-full bg-paper text-ink", className)}
      role="img"
    >
      <DrawingDefs />
      <rect x="12" y="12" width="876" height="616" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.6" />
      <rect x="18" y="18" width="864" height="604" fill="none" stroke="var(--color-border-strong)" strokeWidth="0.6" />
      {children}
    </svg>
  );
}
