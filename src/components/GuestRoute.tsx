import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export function GuestRoute({ children }: { children: ReactNode }) {
  const { status } = useAuth();

  if (status === "loading") {
    return <main className="app-state" aria-live="polite">Vérification de la session…</main>;
  }
  if (status === "authed") {
    return <Navigate to="/feed" replace />;
  }
  return children;
}