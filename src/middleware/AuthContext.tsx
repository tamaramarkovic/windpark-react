"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

interface AuthContextType {
  userRole: string | null;
  authLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/auth/login") {
      setAuthLoading(false);
      return;
    }

    const userAddition = localStorage.getItem("userAddition");
    
    if (userAddition) {
      const { role } = JSON.parse(userAddition);
      setUserRole(role);
      setAuthLoading(false);
    } else {
      router.push("/auth/login");
    }
  }, [pathname, router]);

  return (
    <AuthContext.Provider value={{ userRole, authLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}