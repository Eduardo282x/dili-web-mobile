import { create } from 'zustand';
import type { UserFilters, UserRole } from './users.interfaces';

const initialFilters: UserFilters = {
  search: '',
  role: 'all',
};

interface UsersFilterStore extends UserFilters {
  setSearch: (search: string) => void;
  setRole: (role: UserRole | 'all') => void;
  resetFilters: () => void;
}

export const useUsersFilterStore = create<UsersFilterStore>((set) => ({
  ...initialFilters,
  setSearch: (search) => set({ search }),
  setRole: (role) => set({ role }),
  resetFilters: () => set({ ...initialFilters }),
}));
