import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const ownerEmail = process.env.JOURNAL_OWNER_EMAIL?.trim().toLowerCase();

  if (
    session?.user &&
    ownerEmail &&
    session.user.email.trim().toLowerCase() === ownerEmail
  ) {
    redirect("/admin");
  }

  return (
    <main className="admin-login">
      <section className="admin-login-window" aria-labelledby="login-title">
        <header className="admin-window__bar">
          <span aria-hidden="true" className="admin-window__dots">
            <span />
            <span />
            <span />
          </span>
          <h1 id="login-title">admin / masuk</h1>
        </header>

        <div className="admin-login-window__body">
          <p className="admin-eyebrow">akses pemilik</p>
          <h2>Masuk ke Journal.</h2>
          <AdminLoginForm />
        </div>
      </section>
    </main>
  );
}
