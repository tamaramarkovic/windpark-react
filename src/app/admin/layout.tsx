import { RoleGuard } from "@/components/security/RoleGuard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard requiredRole="Admin">
      {children}
    </RoleGuard>
  );
}