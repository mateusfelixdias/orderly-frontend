import { create } from 'zustand';

type SidebarState = {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
};

export const useSidebarStore = create<SidebarState>()((set) => ({
  isOpen: false,
  toggle: () => set((sidebarState) => ({ isOpen: !sidebarState.isOpen })),
  close: () => set({ isOpen: false }),
}));
