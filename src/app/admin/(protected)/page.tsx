import Link from "next/link";
import { requireOwnerSession } from "@/lib/admin-auth";

export default async function AdminPage() {
  const user = await requireOwnerSession();

  return (
    <main className="admin-overview" aria-labelledby="admin-title">
      <header className="admin-page-heading">
        <p className="admin-eyebrow">admin / ringkasan</p>
        <h1 id="admin-title">Ringkasan</h1>
        <p>Ruang kerja pemilik untuk mengakses Journal.</p>
      </header>

      <section
        aria-labelledby="admin-account-title"
        className="admin-account-summary"
      >
        <div>
          <p className="admin-eyebrow">akun pemilik</p>
          <h2 id="admin-account-title">
            {user.name || user.email}
          </h2>
          <p className="admin-email">{user.email}</p>
        </div>
        <p className="admin-account-summary__status">Sesi terautentikasi</p>
      </section>

      <section
        aria-labelledby="admin-public-links-title"
        className="admin-public-links"
      >
        <header className="admin-section-heading">
          <h2 id="admin-public-links-title">Situs publik</h2>
          <p>Pintasan ke halaman yang dapat dibuka pengunjung.</p>
        </header>
        <nav aria-label="Pintasan situs publik">
          <ul>
            <li>
              <Link className="admin-destination" href="/">
                <span>Beranda</span>
                <span className="admin-destination__path">/</span>
              </Link>
            </li>
            <li>
              <Link className="admin-destination" href="/journal">
                <span>Koleksi</span>
                <span className="admin-destination__path">/journal</span>
              </Link>
            </li>
            <li>
              <Link className="admin-destination" href="/archive">
                <span>Arsip</span>
                <span className="admin-destination__path">/archive</span>
              </Link>
            </li>
          </ul>
        </nav>
      </section>

      <section
        aria-labelledby="admin-writing-title"
        className="admin-writing-entry"
      >
        <div>
          <p className="admin-eyebrow">ruang kerja</p>
          <h2 id="admin-writing-title">Tulisan</h2>
          <p>Kelola draf dan tulisan yang sudah diterbitkan.</p>
        </div>
        <Link className="admin-submit admin-writing-entry__link" href="/admin/articles">
          Kelola tulisan
        </Link>
      </section>
    </main>
  );
}
