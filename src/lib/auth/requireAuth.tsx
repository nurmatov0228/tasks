import type { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/auth.store";

export function RequireAuth({ children }: { children: JSX.Element }) {
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);

  if (!hydrated) return null;
  if (!token) return <Navigate to="/login" replace />;

  return children;
}
