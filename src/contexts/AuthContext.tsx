"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

export interface User {
  id: string;
  role: "ADMIN" | "STUDENT";
  name: string;
  email: string;
  rollNumber?: string | null;
  department?: string | null;
  college?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  score: number;
  rating: number;
  rank?: number | null;
  status: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Initialize from local storage
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Route protection logic
    if (!isLoading) {
      const isAuthRoute = pathname?.startsWith("/login") || pathname?.startsWith("/signup");
      const isAdminRoute = pathname?.includes("(admin)") || pathname?.startsWith("/students") || pathname?.startsWith("/analytics");
      
      // If not logged in and trying to access protected route
      if (!user && !isAuthRoute && pathname !== "/") {
        // Redirect to appropriate login
        // Let's assume everyone goes to /login for now, or you can have separate logics
        router.push("/login");
      }
      
      // If logged in as STUDENT and trying to access ADMIN routes
      if (user?.role === "STUDENT" && isAdminRoute) {
        router.push("/");
      }
    }
  }, [user, isLoading, pathname, router]);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    
    if (newUser.role === "ADMIN") {
      router.push("/analytics"); // Go to admin dashboard
    } else {
      router.push("/"); // Go to student dashboard
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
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
