import { create } from 'zustand'

export type UserRole = 'EMPLOYEE' | 'FOUNDER'

interface AuthState {
  role: UserRole
  setRole: (role: UserRole) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  role: 'EMPLOYEE',
  setRole: (role) => set({ role }),
}))
