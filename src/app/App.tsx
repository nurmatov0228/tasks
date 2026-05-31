import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { router } from "./router";
import { useAuthStore } from "../features/auth/store/auth.store";
import { queryClient } from "../lib/react-query/queryClient";
import { useThemeStore } from "../store/theme.store";

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const hydrated = useAuthStore((s) => s.hydrated);

  const hydrateTheme = useThemeStore((s) => s.hydrateTheme);

  useEffect(() => {
    hydrateTheme();
    hydrate();
  }, [hydrateTheme, hydrate]);

  if (!hydrated) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
