import { create } from "zustand";
import type { PlanesState } from "@features/planes/types";

export const usePlanesStore = create<PlanesState>((set) => ({
  planes: [],
  setPlanes: (planes) => {
    set({ planes })
  },
}));