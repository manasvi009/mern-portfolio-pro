import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginAdmin, setAuthToken } from "../services/api.js";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("portfolio-admin-token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("portfolio-admin-user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  const value = useMemo(() => ({
    token,
    user,
    login: async (credentials) => {
      const response = await loginAdmin(credentials);
      setToken(response.token);
      setUser(response.user);
      localStorage.setItem("portfolio-admin-token", response.token);
      localStorage.setItem("portfolio-admin-user", JSON.stringify(response.user));
      setAuthToken(response.token);
      return response;
    },
    logout: () => {
      setToken("");
      setUser(null);
      localStorage.removeItem("portfolio-admin-token");
      localStorage.removeItem("portfolio-admin-user");
      setAuthToken(null);
    },
  }), [token, user]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export const useAdminAuth = () => useContext(AdminAuthContext);
