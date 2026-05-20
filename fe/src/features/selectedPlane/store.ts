import { create } from "zustand";
import type { PlaneDetailed } from "@features/planes/types";

type SelectedPlaneState = {
  selectedPlane: PlaneDetailed | null;
  setSelectedPlane: (item: PlaneDetailed | null) => void;
  removeSelectedPlane: () => void;
};

export const useSelectedPlaneStore = create<SelectedPlaneState>((set) => ({
  selectedPlane: null,
  setSelectedPlane: (item: PlaneDetailed | null) => {
    set(() => ({
      selectedPlane: item,
    }));
  },

  removeSelectedPlane: () => {
    set(() => ({
      selectedPlane: null,
    }));
  },
}));