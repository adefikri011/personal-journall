"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Archive,
  BookOpen,
  Footprints,
  Home,
  Menu,
  MoreHorizontal,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { href: "/", label: "Beranda", Icon: Home },
  { href: "/journal", label: "Koleksi", Icon: BookOpen },
  { href: "/jejak", label: "Jejak", Icon: Footprints },
  { href: "/about", label: "Tentang", Icon: UserRound },
  { href: "/archive", label: "Arsip", Icon: Archive },

];

const compactNavigation = navigation.slice(0, 4);
const moreNavigation = navigation.slice(4);
const dockNavigation = [
  navigation.find(({ href }) => href === "/journal"),
  navigation.find(({ href }) => href === "/archive"),
  navigation.find(({ href }) => href === "/jejak"),
].filter((item): item is (typeof navigation)[number] => item !== undefined);
const menuOnlyNavigation = navigation.filter(
  ({ href }) =>
    href !== "/" && !dockNavigation.some((item) => item.href === href),
);

function isCurrentRoute(pathname: string, href: string) {
  if (href === "/journal") {
    return (
      pathname === href ||
      pathname.startsWith("/journal/") ||
      pathname.startsWith("/categories/")
    );
  }

  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function JournalNavigation() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const moreDetailsRef = useRef<HTMLDetailsElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setIsOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  function openMenu() {
    dialogRef.current?.showModal();
    setIsOpen(true);
    closeButtonRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    if (moreDetailsRef.current) {
      moreDetailsRef.current.open = false;
    }
  }, [pathname]);

  return (
    <>
      <nav aria-label="Navigasi utama" className="desktop-navigation">
        <ul className="desktop-navigation__list desktop-navigation__full">
          {navigation.map(({ href, label }) => {
            const active = isCurrentRoute(pathname, href);
            return (
              <li key={href}>
                <Link
                  aria-current={active ? "page" : undefined}
                  className="desktop-navigation__link"
                  href={href}
                >
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <ul className="desktop-navigation__list desktop-navigation__compact">
          {compactNavigation.map(({ href, label }) => {
            const active = isCurrentRoute(pathname, href);
            return (
              <li key={href}>
                <Link
                  aria-current={active ? "page" : undefined}
                  className="desktop-navigation__link"
                  href={href}
                >
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <details
              className="desktop-navigation__more"
              onKeyDown={(event) => {
                if (event.key === "Escape" && moreDetailsRef.current?.open) {
                  event.preventDefault();
                  moreDetailsRef.current.open = false;
                  moreDetailsRef.current
                    .querySelector("summary")
                    ?.focus();
                }
              }}
              ref={moreDetailsRef}
            >
              <summary
                aria-label="Buka tautan lainnya"
              >
                Lainnya <MoreHorizontal aria-hidden="true" size={16} />
              </summary>
              <ul>
                {moreNavigation.map(({ href, label }) => {
                  const active = isCurrentRoute(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        aria-current={active ? "page" : undefined}
                        href={href}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        </ul>
      </nav>

      <nav aria-label="Navigasi cepat" className="mobile-dock">
        {dockNavigation.map(({ href, label, Icon }) => {
          const active = isCurrentRoute(pathname, href);
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className="mobile-dock__item"
              href={href}
              key={href}
            >
              <span className="mobile-dock__item-content">
                <Icon aria-hidden="true" size={18} strokeWidth={1.7} />
                <span>{label}</span>
              </span>
            </Link>
          );
        })}
        <button
          aria-current={
            menuOnlyNavigation.some(({ href }) =>
              isCurrentRoute(pathname, href),
            )
              ? "page"
              : undefined
          }
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          className="mobile-dock__item mobile-dock__menu"
          onClick={openMenu}
          ref={menuButtonRef}
          type="button"
        >
          <span className="mobile-dock__item-content">
            <Menu aria-hidden="true" size={18} strokeWidth={1.7} />
            <span>Menu</span>
          </span>
        </button>
      </nav>

      <dialog
        aria-label="Menu Journal"
        className="mobile-menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
          }
        }}
        onClose={() => {
          setIsOpen(false);
          menuButtonRef.current?.focus();
        }}
        ref={dialogRef}
      >
        <header className="mobile-menu__bar">
          <div className="mobile-menu__identity">
            <span aria-hidden="true" className="desk-window__dots">
              <span />
              <span />
              <span />
            </span>
            <span>menu</span>
          </div>
          <button
            aria-label="Tutup menu"
            className="mobile-menu__close"
            onClick={closeMenu}
            ref={closeButtonRef}
            type="button"
          >
            <X aria-hidden="true" size={20} strokeWidth={1.7} />
            <span>Tutup</span>
          </button>
        </header>
        <nav aria-label="Semua halaman">
          <ul className="mobile-menu__list">
            {navigation.map(({ href, label }) => {
              const active = isCurrentRoute(pathname, href);
              return (
                <li key={href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className="mobile-menu__link"
                    href={href}
                    onClick={closeMenu}
                  >
                    <span>{label}</span>
                    {active ? (
                      <span className="mobile-menu__current">Aktif</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
