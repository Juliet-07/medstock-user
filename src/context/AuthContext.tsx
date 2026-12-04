import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "pharmacy_auth";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { user: parsed.user ?? null, token: parsed.token ?? null };
    }
  } catch {
    // corrupted data — ignore
  }
  return { user: null, token: null };
}

/**
 * Keeps the signed-in user and token. The subscription itself is not stored here: the app
 * reads it from GET /subscription/me (see useSubscription), so it is always current.
 * The third argument of login() is accepted so callers can pass the login response's
 * subscription summary, but nothing depends on it.
 */
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadFromStorage);

  const login = useCallback((token, user, _subscription?) => {
    const next = { token, user };
    setAuth(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const logout = useCallback(() => {
    setAuth({ user: null, token: null });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{ ...auth, login, logout, isAuthenticated: !!auth.token }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
