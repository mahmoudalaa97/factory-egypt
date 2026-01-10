"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { adminApi } from "../lib/api";

interface User {
  id: string;
  email: string;
  name: string;
  role: "ADMIN" | "SUPER_ADMIN";
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Check if user is authenticated on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await adminApi.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error("Auth check failed:", error);
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await adminApi.login(email, password);
      
      // Handle both response formats: {data: {accessToken, user}} and {accessToken, user}
      const responseData = response.data || response;
      const { accessToken, user: userData } = responseData;

      if (!accessToken) {
        throw new Error("No access token received from server");
      }

      // Store token in both localStorage and as a cookie for middleware compatibility
      if (typeof window !== "undefined") {
        localStorage.setItem("token", accessToken);
        // Set cookie for middleware (7 days expiry)
        const isProduction = process.env.NODE_ENV === "production";
        document.cookie = `token=${accessToken}; path=/; max-age=604800; SameSite=Lax${isProduction ? "; Secure" : ""}`;
      }
      
      setUser(userData);
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Login error:", error);
      throw new Error(error.response?.data?.message || error.message || "Login failed");
    }
  };

  const logout = async () => {
    try {
      await adminApi.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear token from both localStorage and cookie
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        // Clear the cookie
        document.cookie = "token=; path=/; max-age=0";
      }
      setUser(null);
      router.push("/login");
    }
  };

  const refreshUser = async () => {
    try {
      const response = await adminApi.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error("Failed to refresh user:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
