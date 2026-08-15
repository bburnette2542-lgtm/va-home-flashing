import { create } from "zustand";
import type { Cladding, ViewId } from "./details-data";

export type SillGap = 1.5 | 2.25 | 3;

type State = {
  view: ViewId;
  cladding: Cladding;
  activeNote: number | null;
  sillGap: SillGap;
  setView: (view: ViewId) => void;
  setCladding: (cladding: Cladding) => void;
  setActiveNote: (n: number | null) => void;
  setSillGap: (sillGap: SillGap) => void;
};

export const useDetailStore = create<State>((set) => ({
  view: "model",
  cladding: "lap",
  activeNote: null,
  sillGap: 2.25,
  setView: (view) => set({ view, activeNote: null }),
  setCladding: (cladding) => set({ cladding }),
  setActiveNote: (activeNote) => set({ activeNote }),
  setSillGap: (sillGap) => set({ sillGap }),
}));
