import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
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
  title: "Journal",
  description:
    "A considered space to publish writing, document experiences, and keep useful ideas accessible over time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} min-h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
