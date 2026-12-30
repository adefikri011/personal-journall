import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireOwnerSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireOwnerSession();

  return (
    <div className="admin-workspace">
      <AdminSidebar
        userEmail={user.email}
        userName={user.name || user.email}
      />
      <div className="admin-workspace__content">{children}</div>
    </div>
  );
}
