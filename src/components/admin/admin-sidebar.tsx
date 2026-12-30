"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { AdminLogout } from "@/components/admin/admin-logout";

type AdminSidebarProps = {
  userEmail: string;
  userName: string;
};

const navigationGroups = [
  {
    label: "Administrasi",
    links: [
      { href: "/admin", label: "Ringkasan" },
      { href: "/admin/articles", label: "Tulisan" },
    ],
  },
  {
    label: "Situs publik",
    links: [
      { href: "/", label: "Beranda" },
      { href: "/journal", label: "Koleksi" },
      { href: "/archive", label: "Arsip" },
    ],
  },
] as const;

function SidebarContent({
  isMobile = false,
  onClose,
  onNavigate,
  userEmail,
  userName,
}: AdminSidebarProps & {
  isMobile?: boolean;
  onClose?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="admin-sidebar__content">
      {isMobile ? (
        <div className="admin-sidebar__mobile-heading">
          <p>menu admin</p>
          <button
            className="admin-sidebar__close"
            onClick={onClose}
            type="button"
          >
            Tutup
          </button>
        </div>
      ) : null}

      <Link
        className="admin-sidebar__brand"
        href="/"
        onClick={onNavigate}
        aria-label="Journal, buka situs publik"
      >
        <span>journal.</span>
        <span>admin</span>
      </Link>

      <nav aria-label="Navigasi admin" className="admin-sidebar__navigation">
        {navigationGroups.map((group) => (
          <div className="admin-sidebar__group" key={group.label}>
            <p className="admin-sidebar__group-label">{group.label}</p>
            <ul>
              {group.links.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/admin" && pathname.startsWith(`${link.href}/`));

                return (
                  <li key={link.href}>
                    <Link
                      aria-current={isActive ? "page" : undefined}
                      className="admin-sidebar__link"
                      href={link.href}
                      onClick={onNavigate}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <section
        aria-label="Akun pemilik"
        className="admin-sidebar__account"
      >
        <p className="admin-sidebar__group-label">Akun pemilik</p>
        <p className="admin-sidebar__user-name">{userName}</p>
        <p className="admin-sidebar__user-email">{userEmail}</p>
        <AdminLogout />
      </section>
    </div>
  );
}

export function AdminSidebar({ userEmail, userName }: AdminSidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      setMenuOpen(true);
    }
  }

  function closeMenu() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setMenuOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <aside
        aria-label="Sidebar admin"
        className="admin-sidebar admin-sidebar--desktop"
      >
        <SidebarContent userEmail={userEmail} userName={userName} />
      </aside>

      <header className="admin-mobile-bar">
        <Link
          aria-label="Journal, buka situs publik"
          className="admin-mobile-bar__brand"
          href="/"
        >
          journal.
        </Link>
        <button
          aria-controls="admin-mobile-navigation"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          className="admin-mobile-bar__trigger"
          onClick={openMenu}
          ref={triggerRef}
          type="button"
        >
          Menu
        </button>
      </header>

      <dialog
        aria-label="Navigasi admin"
        className="admin-mobile-dialog"
        id="admin-mobile-navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={() => setMenuOpen(false)}
        ref={dialogRef}
      >
        <aside
          aria-label="Navigasi admin"
          className="admin-sidebar admin-sidebar--mobile"
        >
          <SidebarContent
            isMobile
            onClose={closeMenu}
            onNavigate={closeMenu}
            userEmail={userEmail}
            userName={userName}
          />
        </aside>
      </dialog>
    </>
  );
}
