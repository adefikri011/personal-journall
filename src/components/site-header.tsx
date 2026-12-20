import Link from "next/link";
import { JournalNavigation } from "@/components/site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="site-container site-header__inner">
        <Link aria-label="Journal, beranda" className="site-wordmark" href="/">
          journal.
        </Link>
        <JournalNavigation />
      </div>
    </header>
  );
}
