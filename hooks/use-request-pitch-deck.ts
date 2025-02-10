import { create } from "zustand";

interface RequestPitchDeckStore {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openPitchDeck: () => void;
}

export const useRequestPitchDeck = create<RequestPitchDeckStore>((set) => ({
  isOpen: false,
  setIsOpen: (open) => set({ isOpen: open }),
  openPitchDeck: () => set({ isOpen: true }),
}));