import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authApi } from "../api/authApi.js";
import { setFallbackToken } from "../api/client.js";

const AuthContext = createContext(null);

export const ROLE_HOME_ROUTE = {
  admin: "/admin-dashboard",
  staff: "/staff-dashboard",
  user: "/user-dashboard",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const currentUser = await authApi.me();
      setUser(currentUser);
    } catch {
      setFallbackToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const loginUser = async (credentials) => {
    const loggedInUser = await authApi.loginUser(credentials);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const loginAdminOrStaff = async (credentials) => {
    const loggedInUser = await authApi.loginAdminOrStaff(credentials);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginUser,
        loginAdminOrStaff,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }
  return ctx;
}
