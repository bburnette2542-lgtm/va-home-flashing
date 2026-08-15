export const D = {
  gyp: 0.625,
  stud: 3.625,
  dens: 0.625,
  awb: 0.2,
  iso: 3,
  girt: 1.5,
  trim: 1.25,
  trimFace: 4,
  siding: 0.7,
  air: 1,
  brick: 3.625,
  winW: 36,
  winH: 48,
  frame: 2.2,
  frameD: 3.5,
  wallHalf: 38,
  wallTop: 76,
  wallBot: -36,
  sill: 0,
};

export const X = {
  int: 0,
  gyp: D.gyp,
  stud: D.gyp + D.stud,
  dens: D.gyp + D.stud + D.dens,
  awb: D.gyp + D.stud + D.dens + D.awb,
  iso: D.gyp + D.stud + D.dens + D.awb + D.iso,
  girt: D.gyp + D.stud + D.dens + D.awb + D.iso + D.girt,
  trim: D.gyp + D.stud + D.dens + D.awb + D.iso + D.girt + D.trim,
  clad: D.gyp + D.stud + D.dens + D.awb + D.iso + D.girt + D.trim + D.siding,
  air: D.gyp + D.stud + D.dens + D.awb + D.iso + D.air,
  brick: D.gyp + D.stud + D.dens + D.awb + D.iso + D.air + D.brick,
};

export const RO = {
  z0: -(D.winW / 2 + D.frame + 0.5),
  z1: D.winW / 2 + D.frame + 0.5,
  y0: D.sill - 1.25,
  y1: D.sill + D.winH + D.frame + 0.75,
};

export const WIN = {
  z0: -D.winW / 2 - D.frame,
  z1: D.winW / 2 + D.frame,
  y0: D.sill,
  y1: D.sill + D.winH + D.frame,
  innerZ0: -D.winW / 2,
  innerZ1: D.winW / 2,
  innerY0: D.sill + D.frame * 0.35,
  innerY1: D.sill + D.winH,
};

export const C = {
  gyp: "#e7e0d2",
  stud: "#c9bba4",
  dens: "#b7a3c4",
  awb: "#d2a36a",
  awbFlash: "#b07a3e",
  iso: "#d9b84a",
  brick: "#a0563e",
  mortar: "#c4b49a",
  flash: "#8fa3b5",
  flashDark: "#6b7d8f",
  window: "#e6e8ea",
  windowDark: "#b8bdc2",
  glass: "#8fb9c8",
  siding: "#7a6248",
  sidingDark: "#5c4834",
  girt: "#4e5d6a",
  trim: "#d8c7a6",
  seal: "#b42318",
  foam: "#c9d6c4",
  paper: "#ebe4d6",
};

export function mid(a: number, b: number) {
  return (a + b) / 2;
}

export function span(a: number, b: number) {
  return Math.max(0.08, b - a);
}

export type LayerId =
  | "framing"
  | "awb"
  | "window"
  | "flashing"
  | "iso"
  | "girt"
  | "cladding"
  | "brick";

export const LAYER_LABELS: { id: LayerId; label: string }[] = [
  { id: "framing", label: "Framing / DensGlass" },
  { id: "awb", label: "SuperiorShield" },
  { id: "window", label: "Pella unit" },
  { id: "flashing", label: "Sheet metal" },
  { id: "iso", label: "3 in polyiso" },
  { id: "girt", label: "Knight 150" },
  { id: "cladding", label: "Trim + siding" },
  { id: "brick", label: "Brick + X-Seal" },
];
