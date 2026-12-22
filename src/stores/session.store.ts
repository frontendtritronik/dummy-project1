import { create } from 'zustand';

export interface SessionState {
  currentUser: string;
  selectedRoleId: string | null;
  isSidebarCompact: boolean;
  selectRole: (roleId: string | null) => void;
  toggleSidebar: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  currentUser: 'Admin Operator',
  selectedRoleId: null,
  isSidebarCompact: false,
  selectRole: (roleId) => set({ selectedRoleId: roleId }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarCompact: !state.isSidebarCompact })),
}));
