import { create } from "zustand";

type Theme = "light" | "dark";

type ThemeState = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  hydrateTheme: () => void;
};

const applyThemeToDOM = (t: Theme) => {
  document.documentElement.classList.toggle("dark", t === "dark");
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "light", // ✅ default light (xohlasangiz "dark" qiling)

  setTheme: (t) => {
    localStorage.setItem("theme", t);
    applyThemeToDOM(t);
    set({ theme: t });
  },

  toggleTheme: () => {
    const next: Theme = get().theme === "dark" ? "light" : "dark";
    get().setTheme(next);
  },

  hydrateTheme: () => {
    const saved = (localStorage.getItem("theme") as Theme) || "light";
    applyThemeToDOM(saved);
    set({ theme: saved });
  },
}));
