"use client";

import { createContext, useContext, useState, useEffect } from "react";

interface User {
  cust_id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signup = async (name: string, email: string, password: string) => {
    const res = await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
      throw new Error("Signup failed");
    }
  };

  const login = async (email: string, password: string) => {
    const res = await fetch("/api/customers");
    const customers = await res.json();

    const customer = customers.find(
      (c: any) => c.email === email && c.password === password
    );

    if (!customer) {
      throw new Error("Invalid email or password");
    }

    setUser({
      cust_id: customer.cust_id,
      name: customer.name,
      email: customer.email,
    });

    localStorage.setItem(
      "user",
      JSON.stringify({
        cust_id: customer.cust_id,
        name: customer.name,
        email: customer.email,
      })
    );
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
