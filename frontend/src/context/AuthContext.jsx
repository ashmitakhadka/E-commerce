import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    () => localStorage.getItem("token") || sessionStorage.getItem("token") || null,
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const activeToken =
        localStorage.getItem("token") || sessionStorage.getItem("token");

      if (!activeToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/user");
        const fetchedUser = response.data.user ?? response.data;
        setUser(fetchedUser);
        localStorage.setItem("userRole", fetchedUser.role || "user");
      } catch (error) {
        if (error.response?.status === 401) {
          setToken(null);
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const login = (authToken, userData, remember = true) => {
    if (remember) {
      localStorage.setItem("token", authToken);
      sessionStorage.removeItem("token");
    } else {
      sessionStorage.setItem("token", authToken);
      localStorage.removeItem("token");
    }

    if (userData?.role) {
      localStorage.setItem("userRole", userData.role);
    }

    setToken(authToken);
    setUser(userData);
  };

  const logout = async () => {
    const activeToken =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (activeToken) {
      try {
        await api.post("/logout");
      } catch (error) {
        console.error("Logout error:", error);
      }
    }

    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
    if (updatedUser?.role) {
      localStorage.setItem("userRole", updatedUser.role);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token),
        isAdmin:
          user?.role === "admin" || localStorage.getItem("userRole") === "admin",
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
