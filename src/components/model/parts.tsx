import { createContext, useContext, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { Edges, Html } from "@react-three/drei";
import * as THREE from "three";
import { C, D, RO, WIN, X, mid, span, type LayerId } from "./dims";
import type { Cladding } from "@/lib/details-data";

type Show = Record<LayerId, boolean>;

export type LabelSettings = { on: boolean; size: number };
export const LabelSettingsCtx = createContext<LabelSettings>({ on: true, size: 0.65 });

function Tag({ at, children }: { at: [number, number, number]; children: string }) {
  const { on, size } = useContext(LabelSettingsCtx);
  if (!on) return null;
  const px = Math.max(6, Math.round(7 * size));
  const df = 170 / Math.max(0.35, size);
  return (
    <Html position={at} center distanceFactor={df} style={{ pointerEvents: "none" }}>
      <span
        className="whitespace-nowrap rounded-sm bg-paper/90 px-1.5 py-0.5 font-mono text-ink shadow-sheet"
        style={{ fontSize: px, lineHeight: 1.15 }}
      >
        {children}
      </span>
    </Html>
  );
}

export function Box({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  color,
  metal = 0,
  rough = 0.85,
  edges = false,
  opacity = 1,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  color: string;
  metal?: number;
  rough?: number;
  edges?: boolean;
  opacity?: number;
}) {
  const sx = span(x0, x1);
  const sy = span(y0, y1);
  const sz = span(z0, z1);
  if (sx < 0.05 || sy < 0.05 || sz < 0.05) return null;
  return (
    <mesh position={[mid(x0, x1), mid(y0, y1), mid(z0, z1)]} castShadow receiveShadow>
      <boxGeometry args={[sx, sy, sz]} />
      <meshStandardMaterial
        color={color}
        metalness={metal}
        roughness={rough}
        transparent={opacity < 1}
        opacity={opacity}
      />
      {edges ? <Edges threshold={20} color="#2a241c" /> : null}
    </mesh>
  );
}

function FlashingRibbon({
  path,
  depth,
  z,
  color,
  thick = 0.1,
}: {
  path: [number, number][];
  depth: number;
  z: number;
  color: string;
  thick?: number;
}) {
  const geom = useMemo(() => {
    const shape = new THREE.Shape();
    const left: [number, number][] = [];
    const right: [number, number][] = [];
    for (let i = 0; i < path.length; i++) {
      const prev = path[Math.max(0, i - 1)];
      const next = path[Math.min(path.length - 1, i + 1)];
      const dx = next[0] - prev[0];
      const dy = next[1] - prev[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * (thick / 2);
      const ny = (dx / len) * (thick / 2);
      left.push([path[i][0] + nx, path[i][1] + ny]);
      right.push([path[i][0] - nx, path[i][1] - ny]);
    }
    const outline = [...left, ...right.reverse()];
    shape.moveTo(outline[0][0], outline[0][1]);
    for (const p of outline.slice(1)) shape.lineTo(p[0], p[1]);
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1 });
    g.translate(0, 0, -depth / 2);
    return g;
  }, [path, depth, thick]);

  return (
    <mesh geometry={geom} position={[0, 0, z]} castShadow>
      <meshStandardMaterial color={color} metalness={0.72} roughness={0.32} />
      <Edges threshold={15} color="#3d4d5c" />
    </mesh>
  );
}

export function Framing({ show }: { show: Show }) {
  if (!show.framing) return null;
  const zA = -D.wallHalf;
  const zB = D.wallHalf;
  const yA = D.wallBot;
  const yB = D.wallTop;

  return (
    <group>
      <Box x0={X.int} x1={X.gyp} y0={yA} y1={RO.y0} z0={zA} z1={zB} color={C.gyp} />
      <Box x0={X.int} x1={X.gyp} y0={RO.y1} y1={yB} z0={zA} z1={zB} color={C.gyp} />
      <Box x0={X.int} x1={X.gyp} y0={RO.y0} y1={RO.y1} z0={zA} z1={RO.z0} color={C.gyp} />
      <Box x0={X.int} x1={X.gyp} y0={RO.y0} y1={RO.y1} z0={RO.z1} z1={zB} color={C.gyp} />

      <Box x0={X.gyp} x1={X.stud} y0={yA} y1={RO.y0} z0={zA} z1={zB} color={C.stud} />
      <Box x0={X.gyp} x1={X.stud} y0={RO.y1} y1={yB} z0={zA} z1={zB} color={C.stud} />
      <Box x0={X.gyp} x1={X.stud} y0={RO.y0} y1={RO.y1} z0={zA} z1={RO.z0} color={C.stud} />
      <Box x0={X.gyp} x1={X.stud} y0={RO.y0} y1={RO.y1} z0={RO.z1} z1={zB} color={C.stud} />
      <Box x0={X.gyp} x1={X.stud} y0={RO.y0} y1={RO.y1} z0={RO.z0 - 1.6} z1={RO.z0} color="#b7a07e" />
      <Box x0={X.gyp} x1={X.stud} y0={RO.y0} y1={RO.y1} z0={RO.z1} z1={RO.z1 + 1.6} color="#b7a07e" />

      <Box x0={X.stud} x1={X.dens} y0={yA} y1={RO.y0} z0={zA} z1={zB} color={C.dens} />
      <Box x0={X.stud} x1={X.dens} y0={RO.y1} y1={yB} z0={zA} z1={zB} color={C.dens} />
      <Box x0={X.stud} x1={X.dens} y0={RO.y0} y1={RO.y1} z0={zA} z1={RO.z0} color={C.dens} />
      <Box x0={X.stud} x1={X.dens} y0={RO.y0} y1={RO.y1} z0={RO.z1} z1={zB} color={C.dens} />
    </group>
  );
}

export function Awb({ show }: { show: Show; labels?: boolean }) {
  if (!show.awb) return null;
  const zA = -D.wallHalf;
  const zB = D.wallHalf;
  const band = 6;
  return (
    <group>
      <Box x0={X.dens} x1={X.awb} y0={D.wallBot} y1={RO.y0} z0={zA} z1={zB} color={C.awb} rough={0.95} />
      <Box x0={X.dens} x1={X.awb} y0={RO.y1} y1={D.wallTop} z0={zA} z1={zB} color={C.awb} rough={0.95} />
      <Box x0={X.dens} x1={X.awb} y0={RO.y0} y1={RO.y1} z0={zA} z1={RO.z0} color={C.awb} rough={0.95} />
      <Box x0={X.dens} x1={X.awb} y0={RO.y0} y1={RO.y1} z0={RO.z1} z1={zB} color={C.awb} rough={0.95} />

      <Box x0={X.dens + 0.01} x1={X.awb + 0.04} y0={RO.y0} y1={RO.y0 + band} z0={RO.z0 - band} z1={RO.z1 + band} color={C.awbFlash} rough={0.8} />
      <Box x0={X.dens + 0.01} x1={X.awb + 0.04} y0={RO.y1 - band} y1={RO.y1} z0={RO.z0 - band} z1={RO.z1 + band} color={C.awbFlash} rough={0.8} />
      <Box x0={X.dens + 0.01} x1={X.awb + 0.04} y0={RO.y0 + band} y1={RO.y1 - band} z0={RO.z0 - band} z1={RO.z0} color={C.awbFlash} rough={0.8} />
      <Box x0={X.dens + 0.01} x1={X.awb + 0.04} y0={RO.y0 + band} y1={RO.y1 - band} z0={RO.z1} z1={RO.z1 + band} color={C.awbFlash} rough={0.8} />

      <Box x0={X.gyp + 0.12} x1={X.awb} y0={RO.y0} y1={RO.y0 + 0.18} z0={RO.z0} z1={RO.z1} color={C.awbFlash} />
      <Box x0={X.gyp + 0.12} x1={X.gyp + 0.3} y0={RO.y0} y1={RO.y0 + 0.75} z0={RO.z0} z1={RO.z1} color={C.awbFlash} />
      <Box x0={X.gyp + 0.12} x1={X.stud + 0.35} y0={RO.y0} y1={RO.y1} z0={RO.z0} z1={RO.z0 + 0.18} color={C.awbFlash} />
      <Box x0={X.gyp + 0.12} x1={X.stud + 0.35} y0={RO.y0} y1={RO.y1} z0={RO.z1 - 0.18} z1={RO.z1} color={C.awbFlash} />
      <Box x0={X.gyp + 0.12} x1={X.awb} y0={RO.y1 - 0.18} y1={RO.y1} z0={RO.z0} z1={RO.z1} color={C.awbFlash} />

      <Tag at={[X.awb + 2.4, RO.y1 + 8, RO.z1 + 4]}>SuperiorShield on DensGlass</Tag>
    </group>
  );
}

export function WindowUnit({ show }: { show: Show; labels?: boolean }) {
  if (!show.window) return null;
  const x0 = X.gyp + 0.2;
  const x1 = X.awb + 0.85;
  const finX0 = X.dens - 0.02;
  const finX1 = X.awb + 1.28;
  const finMid = mid(finX0, finX1);

  const screws: ReactNode[] = [];
  for (let y = WIN.y0 + 7; y < WIN.y1 - 1; y += 10) {
    screws.push(<Screw key={`l${y}`} x={finMid} y={y} z={WIN.z0 - 0.14} />);
    screws.push(<Screw key={`r${y}`} x={finMid} y={y} z={WIN.z1 + 0.14} />);
  }
  for (let z = WIN.z0 + 6; z < WIN.z1 - 4; z += 10) {
    screws.push(<Screw key={`h${z}`} x={finMid} y={WIN.y1 + 0.55} z={z} />);
  }

  return (
    <group>
      <Box x0={x0} x1={x1} y0={WIN.y0} y1={WIN.innerY0} z0={WIN.z0} z1={WIN.z1} color={C.window} metal={0.08} rough={0.42} edges />
      <Box x0={x0} x1={x1} y0={WIN.innerY1} y1={WIN.y1} z0={WIN.z0} z1={WIN.z1} color={C.window} metal={0.08} rough={0.42} edges />
      <Box x0={x0} x1={x1} y0={WIN.innerY0} y1={WIN.innerY1} z0={WIN.z0} z1={WIN.innerZ0} color={C.window} metal={0.08} rough={0.42} edges />
      <Box x0={x0} x1={x1} y0={WIN.innerY0} y1={WIN.innerY1} z0={WIN.innerZ1} z1={WIN.z1} color={C.window} metal={0.08} rough={0.42} edges />
      <Box
        x0={x0 + 0.25}
        x1={x1 - 0.15}
        y0={mid(WIN.innerY0, WIN.innerY1) - 0.4}
        y1={mid(WIN.innerY0, WIN.innerY1) + 0.4}
        z0={WIN.innerZ0}
        z1={WIN.innerZ1}
        color={C.windowDark}
      />
      <Box x0={x0 + 0.25} x1={x1 - 0.15} y0={WIN.innerY0} y1={WIN.innerY1} z0={-0.32} z1={0.32} color={C.windowDark} />
      <Box
        x0={mid(x0, x1) - 0.07}
        x1={mid(x0, x1) + 0.07}
        y0={WIN.innerY0 + 0.15}
        y1={WIN.innerY1 - 0.15}
        z0={WIN.innerZ0 + 0.15}
        z1={WIN.innerZ1 - 0.15}
        color={C.glass}
        metal={0.1}
        rough={0.12}
        opacity={0.5}
      />

      <Box x0={finX0} x1={finX1} y0={WIN.y1} y1={WIN.y1 + 1.25} z0={WIN.z0} z1={WIN.z1} color={C.windowDark} metal={0.18} rough={0.4} />
      <Box x0={finX0} x1={finX1} y0={WIN.innerY0} y1={WIN.y1} z0={WIN.z0 - 1.25} z1={WIN.z0} color={C.windowDark} metal={0.18} rough={0.4} />
      <Box x0={finX0} x1={finX1} y0={WIN.innerY0} y1={WIN.y1} z0={WIN.z1} z1={WIN.z1 + 1.25} color={C.windowDark} metal={0.18} rough={0.4} />
      <Box x0={finX0} x1={finX1} y0={WIN.y0 - 1.15} y1={WIN.y0} z0={WIN.z0 + 4} z1={WIN.z0 + 8} color={C.windowDark} />
      <Box x0={finX0} x1={finX1} y0={WIN.y0 - 1.15} y1={WIN.y0} z0={WIN.z1 - 8} z1={WIN.z1 - 4} color={C.windowDark} />

      <Box x0={X.awb} x1={finX1 - 0.15} y0={WIN.y1 - 0.12} y1={WIN.y1} z0={WIN.z0} z1={WIN.z1} color={C.seal} />
      <Box x0={X.awb} x1={finX1 - 0.15} y0={WIN.innerY0} y1={WIN.y1} z0={WIN.z0} z1={WIN.z0 + 0.12} color={C.seal} />
      <Box x0={X.awb} x1={finX1 - 0.15} y0={WIN.innerY0} y1={WIN.y1} z0={WIN.z1 - 0.12} z1={WIN.z1} color={C.seal} />

      {screws}

      <Tag at={[x1 + 3.2, mid(WIN.y0, WIN.y1) + 2, WIN.z1 + 3]}>Pella — fin screwed to DensGlass</Tag>
      <Tag at={[finX1 + 2.4, WIN.y1 + 4, 0]}>Opening treated w/ SuperShield</Tag>
    </group>
  );
}

function Screw({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <mesh position={[x, y, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.14, 0.14, 0.22, 8]} />
      <meshStandardMaterial color="#6d7378" metalness={0.55} roughness={0.38} />
    </mesh>
  );
}

export function Flashings({ show, sillGap }: { show: Show; labels?: boolean; sillGap: number }) {
  if (!show.flashing) return null;
  const z0 = WIN.z0 - 2;
  const z1 = WIN.z1 + 2;
  const depth = z1 - z0;
  const zc = mid(z0, z1);
  const deg = 15 * (Math.PI / 180);
  const run = 6;
  const drop = run * Math.tan(deg);
  const bendX = X.iso;
  const bendY = D.sill - sillGap + 0.1;
  const hemX = bendX + run;
  const hemY = bendY - drop;
  const upTop = bendY + 4;

  const line: [number, number][] = [
    [bendX, upTop],
    [bendX, bendY],
    [hemX, hemY],
    [hemX + 0.55, hemY - 0.18],
  ];
  const head: [number, number][] = [
    [X.awb + 0.05, WIN.y1 + 2.6],
    [X.awb + 0.05, WIN.y1 + 1.2],
    [X.trim + 1.15, WIN.y1 + 0.55],
    [X.trim + 1.75, WIN.y1 + 0.05],
  ];
  const cProfile: [number, number][] = [
    [X.awb + 0.04, WIN.y1 + 2.1],
    [X.awb + 0.04, D.sill - 0.05],
    [X.girt + 0.12, D.sill - 0.18],
  ];

  return (
    <group>
      <Box x0={X.awb} x1={X.iso} y0={D.sill - 0.85} y1={D.sill + 0.55} z0={z0} z1={z1} color="#8a7354" rough={0.85} edges />

      <FlashingRibbon path={line} depth={depth} z={zc} color={C.flash} thick={0.12} />
      <FlashingRibbon path={line} depth={22} z={WIN.z0 - 14} color={C.flash} thick={0.12} />
      <FlashingRibbon path={line} depth={22} z={WIN.z1 + 14} color={C.flash} thick={0.12} />
      <FlashingRibbon
        path={[
          [X.dens, D.sill + 0.5],
          [X.awb, D.sill + 0.15],
          [bendX + 1.4, bendY + 0.35],
        ]}
        depth={depth + 1.2}
        z={zc}
        color={C.awbFlash}
        thick={0.2}
      />
      <FlashingRibbon path={head} depth={depth + 2} z={zc} color={C.flash} thick={0.11} />

      <FlashingRibbon path={cProfile} depth={1.35} z={WIN.z0 - 0.55} color={C.flash} thick={0.1} />
      <FlashingRibbon path={cProfile} depth={1.35} z={WIN.z1 + 0.55} color={C.flash} thick={0.1} />
      <Box x0={X.awb} x1={X.girt + 0.12} y0={D.sill - 0.15} y1={WIN.y1 + 2.05} z0={WIN.z0 - 0.12} z1={WIN.z0 + 0.05} color={C.flash} metal={0.7} rough={0.3} />
      <Box x0={X.awb} x1={X.girt + 0.12} y0={D.sill - 0.15} y1={WIN.y1 + 2.05} z0={WIN.z1 - 0.05} z1={WIN.z1 + 0.12} color={C.flash} metal={0.7} rough={0.3} />
      <Box x0={X.girt} x1={X.girt + 0.12} y0={D.sill - 0.15} y1={WIN.y1 + 2.05} z0={WIN.z0 - 1.15} z1={WIN.z0 + 0.05} color={C.flash} metal={0.7} rough={0.3} />
      <Box x0={X.girt} x1={X.girt + 0.12} y0={D.sill - 0.15} y1={WIN.y1 + 2.05} z0={WIN.z1 - 0.05} z1={WIN.z1 + 1.15} color={C.flash} metal={0.7} rough={0.3} />

      <Box x0={bendX - 0.05} x1={hemX - 0.4} y0={hemY - 0.1} y1={upTop - 0.4} z0={z0 - 0.08} z1={z0 + 0.08} color={C.flash} metal={0.7} rough={0.3} edges />
      <Box x0={bendX - 0.05} x1={hemX - 0.4} y0={hemY - 0.1} y1={upTop - 0.4} z0={z1 - 0.08} z1={z1 + 0.08} color={C.flash} metal={0.7} rough={0.3} edges />
      <Box x0={X.awb} x1={X.trim + 1.4} y0={WIN.y1 + 0.2} y1={WIN.y1 + 2.2} z0={z0 - 1.05} z1={z0 - 0.9} color={C.flash} metal={0.7} rough={0.3} />
      <Box x0={X.awb} x1={X.trim + 1.4} y0={WIN.y1 + 0.2} y1={WIN.y1 + 2.2} z0={z1 + 0.9} z1={z1 + 1.05} color={C.flash} metal={0.7} rough={0.3} />

      <Tag at={[hemX + 2.2, hemY - 0.4, 6]}>F-SILL / F-TRANS 4×6 @ 15°</Tag>
      <Tag at={[X.iso + 1.2, D.sill + 1.6, 8]}>WRB tie — Rollershield embed</Tag>
      <Tag at={[X.girt + 3.2, mid(D.sill, WIN.y1), WIN.z1 + 4]}>F-JAMB into 2" dam</Tag>
      <Tag at={[X.trim + 5.2, WIN.y1 + 3.2, 6]}>F-HEAD 3×5</Tag>
    </group>
  );
}

export function Polyiso({ show, cutZ }: { show: Show; cutZ: number }) {
  if (!show.iso) return null;
  const zA = Math.max(-D.wallHalf, cutZ);
  const zB = D.wallHalf;
  return (
    <group>
      <Box x0={X.awb} x1={X.iso} y0={D.wallBot} y1={RO.y0 - 0.4} z0={zA} z1={zB} color={C.iso} />
      <Box x0={X.awb} x1={X.iso} y0={RO.y1 + 0.35} y1={D.wallTop} z0={zA} z1={zB} color={C.iso} />
      <Box x0={X.awb} x1={X.iso} y0={RO.y0 + 0.2} y1={RO.y1} z0={zA} z1={RO.z0} color={C.iso} />
      <Box x0={X.awb} x1={X.iso} y0={RO.y0 + 0.2} y1={RO.y1} z0={RO.z1} z1={zB} color={C.iso} />
    </group>
  );
}

export function Girts({ show, cutZ, cladding }: { show: Show; cutZ: number; cladding: Cladding }) {
  if (!show.girt) return null;
  const zA = Math.max(-D.wallHalf, cutZ);
  const items: ReactNode[] = [];
  if (cladding === "lap") {
    for (let z = -32; z <= 32; z += 16) {
      if (z < zA) continue;
      const inOpening = z > RO.z0 + 2 && z < RO.z1 - 2;
      items.push(
        <Box
          key={`v${z}`}
          x0={X.iso}
          x1={X.girt}
          y0={inOpening ? WIN.y1 + 2.6 : D.sill + 1.2}
          y1={D.wallTop}
          z0={z - 0.75}
          z1={z + 0.75}
          color={C.girt}
          metal={0.45}
          rough={0.4}
        />,
      );
      if (inOpening) {
        items.push(
          <Box
            key={`vlow${z}`}
            x0={X.iso}
            x1={X.girt}
            y0={D.sill + 1.2}
            y1={WIN.y0 - 0.4}
            z0={z - 0.75}
            z1={z + 0.75}
            color={C.girt}
            metal={0.45}
            rough={0.4}
          />,
        );
      }
    }
  } else {
    for (let y = 8; y <= 72; y += 16) {
      if (y > WIN.y0 - 1 && y < WIN.y1 + 2.4) continue;
      items.push(
        <Box
          key={`h${y}`}
          x0={X.iso}
          x1={X.girt}
          y0={y - 0.75}
          y1={y + 0.75}
          z0={zA}
          z1={D.wallHalf}
          color={C.girt}
          metal={0.45}
          rough={0.4}
        />,
      );
    }
  }
  return <group>{items}</group>;
}

export function Cladding({
  show,
  cutZ,
  cladding,
}: {
  show: Show;
  cutZ: number;
  cladding: Cladding;
}) {
  if (!show.cladding) return null;
  const zA = Math.max(-D.wallHalf, cutZ);
  const zB = D.wallHalf;

  return (
    <group>
      <Box
        x0={X.girt}
        x1={X.trim}
        y0={WIN.y1 + 0.15}
        y1={WIN.y1 + 0.15 + D.trimFace}
        z0={Math.max(zA, WIN.z0 - D.trimFace)}
        z1={WIN.z1 + D.trimFace}
        color={C.trim}
      />
      <Box
        x0={X.girt}
        x1={X.trim}
        y0={WIN.y0 + 0.2}
        y1={WIN.y1 + 0.15}
        z0={Math.max(zA, WIN.z0 - D.trimFace)}
        z1={WIN.z0 - 0.12}
        color={C.trim}
      />
      <Box
        x0={X.girt}
        x1={X.trim}
        y0={WIN.y0 + 0.2}
        y1={WIN.y1 + 0.15}
        z0={WIN.z1 + 0.12}
        z1={WIN.z1 + D.trimFace}
        color={C.trim}
      />

      {cladding === "lap" ? <LapSiding zA={zA} zB={zB} /> : <PanelSiding zA={zA} zB={zB} />}
    </group>
  );
}

function LapSiding({ zA, zB }: { zA: number; zB: number }) {
  const boards: ReactNode[] = [];
  let i = 0;
  for (let y = D.sill + 1.8; y < D.wallTop - 2; y += 6) {
    if (y > WIN.y0 - 0.5 && y < WIN.y1 + 2.6) {
      boards.push(
        <Box key={`l${i}a`} x0={X.trim} x1={X.clad} y0={y} y1={y + 7.1} z0={zA} z1={WIN.z0 - 2.5} color={C.siding} />,
      );
      boards.push(
        <Box key={`l${i}b`} x0={X.trim} x1={X.clad} y0={y} y1={y + 7.1} z0={WIN.z1 + 2.5} z1={zB} color={C.siding} />,
      );
    } else {
      boards.push(<Box key={`l${i}`} x0={X.trim} x1={X.clad} y0={y} y1={y + 7.1} z0={zA} z1={zB} color={C.siding} />);
    }
    i += 1;
  }
  return <group>{boards}</group>;
}

function PanelSiding({ zA, zB }: { zA: number; zB: number }) {
  const panels: ReactNode[] = [];
  const seams = [-24, 0, 24];
  let i = 0;
  for (let z = -36; z < 36; z += 24) {
    const a = Math.max(zA, z);
    const b = Math.min(zB, z + 24);
    if (b - a < 1) continue;
    panels.push(
      <Box
        key={`p${i}`}
        x0={X.trim}
        x1={X.clad}
        y0={WIN.y1 + 0.2 + D.trimFace}
        y1={D.wallTop}
        z0={a}
        z1={b}
        color={i % 2 === 0 ? C.siding : C.sidingDark}
      />,
    );
    i += 1;
  }
  return (
    <group>
      {panels}
      {seams.map((z) =>
        z >= zA ? (
          <Box
            key={`bat${z}`}
            x0={X.clad - 0.05}
            x1={X.clad + 0.45}
            y0={WIN.y1 + 0.3 + D.trimFace}
            y1={D.wallTop - 0.4}
            z0={z - 0.45}
            z1={z + 0.45}
            color={C.sidingDark}
          />
        ) : null,
      )}
    </group>
  );
}

export function BrickWork({ show, cutZ, sillGap }: { show: Show; cutZ: number; sillGap: number }) {
  if (!show.brick) return null;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const zA = Math.max(-D.wallHalf, cutZ);
  const brickL = 7.625;
  const brickH = 2.25;
  const brickD = D.brick;

  const { count, dummy } = useMemo(() => {
    return { count: 400, dummy: new THREE.Object3D() };
  }, []);

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    let n = 0;
    let row = 0;
    for (let y = D.wallBot + 0.4; y < D.sill - sillGap - 2.4; y += brickH + 0.375) {
      const off = row % 2 === 0 ? 0 : brickL / 2;
      for (let z = zA + 0.2; z < D.wallHalf - 0.4; z += brickL + 0.375) {
        dummy.position.set(mid(X.air, X.brick), y + brickH / 2, z + off + brickL / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        m.setMatrixAt(n, dummy.matrix);
        n += 1;
        if (n >= count) break;
      }
      row += 1;
      if (n >= count) break;
    }
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
  }, [count, dummy, zA, sillGap]);

  return (
    <group>
      <Box x0={X.iso} x1={X.air} y0={D.wallBot} y1={D.sill - sillGap - 2.2} z0={zA} z1={D.wallHalf} color="#efe6d6" />
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} castShadow receiveShadow>
        <boxGeometry args={[brickD, brickH, brickL]} />
        <meshStandardMaterial color={C.brick} roughness={0.9} />
      </instancedMesh>
      <mesh
        position={[mid(X.air, X.brick + 0.15), D.sill - sillGap - 1.15, mid(zA, D.wallHalf)]}
        rotation={[0, 0, (-15 * Math.PI) / 180]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[D.brick + 0.4, 2.4, Math.max(0.2, D.wallHalf - zA)]} />
        <meshStandardMaterial color={C.brick} roughness={0.9} />
      </mesh>
      {[-20, -4, 12, 28].map((z) =>
        z >= zA ? (
          <group key={z}>
            <Box x0={X.gyp + 0.2} x1={X.air + 0.8} y0={-16.15} y1={-15.85} z0={z - 0.08} z1={z + 0.08} color="#2a3036" metal={0.6} rough={0.35} />
            <mesh position={[X.air + 1.1, -16, z]} rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[0.35, 1.1, 6]} />
              <meshStandardMaterial color="#2a3036" metalness={0.6} roughness={0.35} />
            </mesh>
          </group>
        ) : null,
      )}
    </group>
  );
}
