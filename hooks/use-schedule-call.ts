import { create } from "zustand";

interface ScheduleCallStore {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openScheduleCall: () => void;
}

export const useScheduleCall = create<ScheduleCallStore>((set) => ({
  isOpen: false,
  setIsOpen: (open) => set({ isOpen: open }),
  openScheduleCall: () => set({ isOpen: true }),
}));