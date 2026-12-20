"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";

type NavigationItem = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  navigation: NavigationItem[];
};

export default function SiteHeader({ navigation }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function handleEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex min-h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-5 md:h-[72px] md:px-8 lg:px-12">
        <Link
          aria-label="Journal, beranda"
          className="font-editorial text-2xl font-semibold tracking-tight text-ink no-underline"
          href="/"
        >
          journal.
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="inline-flex min-h-11 items-center text-ui font-medium text-ink-secondary no-underline transition-colors duration-150 hover:text-ink motion-reduce:transition-none"
                  href={href}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Tutup navigasi" : "Buka navigasi"}
          className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-offset-2 motion-reduce:transition-none md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          onKeyDown={handleEscape}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={20} strokeWidth={1.5} />
          ) : (
            <Menu aria-hidden="true" size={20} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div
        className={`border-t border-line md:hidden ${isMenuOpen ? "block" : "hidden"}`}
        id="mobile-navigation"
      >
        <nav
          aria-label="Navigasi utama seluler"
          className="mx-auto w-full max-w-[1200px] px-4 sm:px-5 md:px-8 lg:px-12"
          onKeyDown={handleEscape}
        >
          <ul className="divide-y divide-line">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="flex min-h-12 items-center text-ui font-medium text-ink-secondary no-underline hover:text-ink"
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
