"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

const navigation = [
  { href: "/", label: "Beranda" },
  { href: "/journal", label: "Jurnal" },
  { href: "/categories", label: "Kategori" },
  { href: "/archive", label: "Arsip" },
  { href: "/milestones", label: "Milestones" },
  { href: "/moments", label: "Moments" },
  { href: "/about", label: "Tentang" },
];

function isCurrentRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openMenu() {
    setIsMenuOpen(true);
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-canvas"
      id="top"
    >
      <div className="site-container flex min-h-16 items-center justify-between gap-4 xl:min-h-[72px]">
        <Link
          aria-label="Journal, beranda"
          className="shrink-0 font-editorial text-2xl font-bold tracking-tight text-ink no-underline"
          href="/"
        >
          journal.
        </Link>

        <nav aria-label="Navigasi utama" className="hidden xl:block">
          <ul className="flex items-center gap-4 2xl:gap-5">
            {navigation.map(({ href, label }) => {
              const active = isCurrentRoute(pathname, href);
              return (
                <li key={href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center border-b-2 px-1 text-ui font-medium no-underline transition-colors motion-reduce:transition-none ${
                      active
                        ? "border-brand-accent text-ink"
                        : "border-transparent text-ink-secondary hover:text-ink"
                    }`}
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          className="hidden min-h-11 items-center justify-center rounded-md bg-brand-accent px-4 text-ui font-semibold text-ink no-underline transition-colors hover:bg-brand-accent/80 focus-visible:outline-offset-2 motion-reduce:transition-none xl:inline-flex"
          href="/about#contact"
        >
          Hubungi saya
        </Link>

        <button
          aria-expanded={isMenuOpen}
          aria-haspopup="dialog"
          aria-label={isMenuOpen ? "Tutup navigasi" : "Buka navigasi"}
          className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-surface text-ink hover:border-ink-tertiary focus-visible:outline-offset-2 xl:hidden"
          onClick={() => (isMenuOpen ? closeMenu() : openMenu())}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={20} strokeWidth={1.7} />
          ) : (
            <Menu aria-hidden="true" size={20} strokeWidth={1.7} />
          )}
        </button>
      </div>

      <dialog
        aria-label="Navigasi Journal"
        className="fixed inset-y-0 right-0 m-0 h-dvh max-h-none w-[min(88vw,420px)] max-w-none overflow-y-auto border-l border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/35"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu();
          }
        }}
        onClose={() => setIsMenuOpen(false)}
        ref={dialogRef}
      >
        <div className="flex min-h-16 items-center justify-between border-b border-line px-5">
          <span className="font-editorial text-xl font-bold">journal.</span>
          <button
            aria-label="Tutup navigasi"
            className="inline-flex size-11 items-center justify-center rounded-md border border-line hover:bg-surface-muted focus-visible:outline-offset-2"
            onClick={closeMenu}
            type="button"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <nav aria-label="Navigasi utama seluler" className="px-5 py-4">
          <ul className="divide-y divide-line">
            {navigation.map(({ href, label }) => {
              const active = isCurrentRoute(pathname, href);
              return (
                <li key={href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between py-2 text-base font-medium no-underline ${
                      active ? "text-ink" : "text-ink-secondary"
                    }`}
                    href={href}
                    onClick={closeMenu}
                  >
                    {label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-brand-accent"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            className="mt-5 flex min-h-12 items-center justify-center rounded-md bg-brand-accent px-4 font-semibold text-ink no-underline"
            href="/about#contact"
            onClick={closeMenu}
          >
            Hubungi saya
          </Link>
        </nav>
      </dialog>
    </header>
  );
}
