import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { auth } from "@/lib/auth";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const ownerEmail = process.env.JOURNAL_OWNER_EMAIL?.trim().toLowerCase();

  if (
    !session?.user ||
    !ownerEmail ||
    session.user.email.trim().toLowerCase() !== ownerEmail
  ) {
    redirect("/admin/login");
  }

  return children;
}
