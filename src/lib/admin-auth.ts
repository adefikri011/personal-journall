import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getOwnerSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const ownerEmail = process.env.JOURNAL_OWNER_EMAIL?.trim().toLowerCase();

  if (
    !session?.user ||
    !ownerEmail ||
    session.user.email.trim().toLowerCase() !== ownerEmail
  ) {
    return null;
  }

  return session.user;
}

export async function requireOwnerSession() {
  const owner = await getOwnerSession();
  if (!owner) redirect("/admin/login");
  return owner;
}
