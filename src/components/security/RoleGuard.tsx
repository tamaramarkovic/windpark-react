"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/middleware/AuthContext";

interface RoleGuardProps {
  children: ReactNode;
  requiredRole?: string;
  fallback?: ReactNode;
}

export function RoleGuard({ 
  children, 
  requiredRole, 
  fallback = null 
}: RoleGuardProps) {
  const { userRole, authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && requiredRole && userRole !== requiredRole) {
      router.push("/");
    }
  }, [authLoading, requiredRole, userRole, router]);

  if (authLoading) return <>{fallback}</>;

  if (!userRole || (requiredRole && userRole !== requiredRole)) {
    return null;
  }

  return <>{children}</>;
}