import { useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, TOKEN_KEY } from "../api/client";
import { toAppUser } from "../utils/user";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    bio: string;
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    const ctrl = new AbortController();
    apiFetch("/auth/me", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((user: { id: string; username: string; displayName: string; bio: string }) =>
        dispatch({ type: "login", user: toAppUser(user) }),
      )
      .catch((err: Error) => {
        if (err.name === "AbortError") return;
        localStorage.removeItem(TOKEN_KEY);
        dispatch({ type: "logout" });
      });
    return () => ctrl.abort();
  }, []);

  useEffect(() => {
    function onForcedLogout() {
      queryClient.clear();
      dispatch({ type: "logout" });
    }
    window.addEventListener("chirpy:logout", onForcedLogout);
    return () => window.removeEventListener("chirpy:logout", onForcedLogout);
  }, [queryClient]);

  async function authenticate(path: string, body: object) {
    localStorage.removeItem(TOKEN_KEY);
    const res = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
    const { token, user } = (await res.json()) as AuthResponse;
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user: toAppUser(user) });
  }

  async function login(username: string, password: string) {
    await authenticate("/auth/login", { username, password });
  }

  async function register(username: string, password: string, displayName: string) {
    await authenticate("/auth/register", { username, password, displayName });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }

  const user = state.status === "authed" ? state.user : null;

  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}