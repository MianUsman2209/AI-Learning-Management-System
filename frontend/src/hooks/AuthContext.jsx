import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lms_user") || "null"); }
    catch { return null; }
  });

  useEffect(() => {
    const clearSession = () => {
      localStorage.removeItem("lms_token");
      localStorage.removeItem("lms_user");
      setUser(null);
    };
    window.addEventListener("lms:unauthorized", clearSession);
    return () => window.removeEventListener("lms:unauthorized", clearSession);
  }, []);

  const saveSession = (session) => {
    localStorage.setItem("lms_token", session.access_token);
    localStorage.setItem("lms_user", JSON.stringify(session.user));
    setUser(session.user);
  };

  const login = async (email, password) => {
    const body = new URLSearchParams({ username: email, password });
    const { data } = await api.post("/auth/login", body);
    saveSession(data);
  };

  const register = async (fullName, email, password) => {
    const { data } = await api.post("/auth/register", {
      full_name: fullName,
      email,
      password,
    });
    saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
    setUser(null);
  };

  const updateUser = (nextUser) => {
    localStorage.setItem("lms_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const value = useMemo(
    () => ({ user, login, register, logout, updateUser }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
