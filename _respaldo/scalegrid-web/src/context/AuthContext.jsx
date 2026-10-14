/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { adminLogin, adminLogout, adminMe, getToken } from "../lib/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Ready immediately when there's no token to validate.
  const [ready, setReady] = useState(() => !getToken());

  // On mount, validate an existing token (async — no synchronous setState here).
  useEffect(() => {
    if (!getToken()) return;
    let alive = true;
    adminMe()
      .then((d) => { if (alive) setUser(d?.user ?? null); })
      .catch(() => { if (alive) setUser(null); })
      .finally(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await adminLogin(email, password);
    setUser(data?.user ?? null);
    return data;
  }, []);

  const logout = useCallback(async () => {
    await adminLogout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, ready, isAuthed: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
