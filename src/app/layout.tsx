import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { DemoNotice } from "@/components/demo-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  IS_DEMO_MODE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-journal-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-journal-editorial",
  subsets: ["latin"],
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
      className={`${inter.variable} ${newsreader.variable} min-h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <SiteHeader />
        {IS_DEMO_MODE ? <DemoNotice /> : null}
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
