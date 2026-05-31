import { create } from "zustand";

type AuthState = {
  token: string | null;
  hydrated: boolean;
  login: (token: string) => void;
  logout: () => void;
  hydrate: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  hydrated: false,

  login: (token) => {
    localStorage.setItem("access_token", token);
    set({ token });
  },

  logout: () => {
    localStorage.removeItem("access_token");
    set({ token: null });
  },

  hydrate: () => {
    const token = localStorage.getItem("access_token");
    set({ token: token ?? null, hydrated: true });
  },
}));
