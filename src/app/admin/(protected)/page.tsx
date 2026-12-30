import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLogout } from "@/components/admin/admin-logout";
import { auth } from "@/lib/auth";

export default async function AdminPage() {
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

  return (
    <main className="admin-shell">
      <section className="admin-window" aria-labelledby="admin-title">
        <header className="admin-window__bar">
          <span aria-hidden="true" className="admin-window__dots">
            <span />
            <span />
            <span />
          </span>
          <h1 id="admin-title">admin / ringkasan</h1>
        </header>

        <div className="admin-window__body">
          <p className="admin-eyebrow">sesi pemilik</p>
          <h2>{session?.user.name ?? "Ade Fikri A.A"}</h2>
          <p className="admin-email">{session?.user.email}</p>

          <nav className="admin-actions" aria-label="Tindakan admin">
            <Link className="admin-link" href="/journal">
              Buka Koleksi
            </Link>
            <Link className="admin-link" href="/archive">
              Buka Arsip
            </Link>
            <AdminLogout />
          </nav>
        </div>

        <footer className="admin-status" aria-label="Status admin">
          <span>akun terautentikasi</span>
          <span>1 pemilik</span>
        </footer>
      </section>
    </main>
  );
}
