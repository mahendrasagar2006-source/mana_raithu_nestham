import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();
  const name =
    session.profile.full_name || session.email || "Community admin";

  return (
    <AdminShell
      name={name}
      email={session.email}
      role={session.profile.role}
    >
      {children}
    </AdminShell>
  );
}
