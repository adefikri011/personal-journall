import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Newsreader,
} from "next/font/google";
import { DemoNotice } from "@/components/demo-notice";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  IS_DEMO_MODE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-journal-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-journal-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-journal-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Journal — Catatan personal",
    template: "%s | Journal",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    title: "Journal — Catatan personal",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: "/images/demo/peta-proyek.svg",
        width: 1200,
        height: 760,
        alt: "Ilustrasi folder dokumentasi Journal.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal — Catatan personal",
    description: SITE_DESCRIPTION,
    images: ["/images/demo/peta-proyek.svg"],
  },
  robots: IS_DEMO_MODE
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${jetBrainsMono.variable} ${newsreader.variable} min-h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="public-body min-h-full bg-background font-sans text-foreground">
        <ScrollProgress />
        {IS_DEMO_MODE ? <DemoNotice /> : null}
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
