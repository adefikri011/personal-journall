import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { AboutPageContent } from "@/components/desk/about-content";
import { getCollectionCatalog, getCurrentFocus } from "@/lib/data/queries";
import { aboutContent } from "@/content/about";
import { serializeJsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/site-config";

const portraitFileName = aboutContent.portrait.candidates.find((candidate) =>
  existsSync(join(process.cwd(), "public", "about", candidate)),
);
const portraitSrc = portraitFileName
  ? `/about/${portraitFileName}`
  : null;
const portraitUrl = portraitSrc
  ? new URL(portraitSrc, SITE_URL).toString()
  : undefined;
const pageTitle = "Tentang Ade Fikri | Journal";
const pageDescription = aboutContent.introduction;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: new URL("/about", SITE_URL),
  },
  openGraph: {
    type: "website",
    title: pageTitle,
    description: pageDescription,
    url: new URL("/about", SITE_URL),
    images: portraitUrl
      ? [
          {
            url: portraitUrl,
            width: aboutContent.portrait.width,
            height: aboutContent.portrait.height,
            alt: aboutContent.portrait.alt,
          },
        ]
      : [],
  },
  twitter: {
    card: portraitUrl ? "summary_large_image" : "summary",
    title: pageTitle,
    description: pageDescription,
    images: portraitUrl ? [portraitUrl] : [],
  },
};

const personJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: aboutContent.name,
  alternateName: aboutContent.handle,
  url: aboutContent.links.website.href,
  jobTitle: "Fullstack Web Developer",
  sameAs: [
    aboutContent.links.instagram.href,
    aboutContent.links.linkedin.href,
    aboutContent.links.github.href,
    aboutContent.links.x.href,
  ],
  ...(portraitUrl ? { image: portraitUrl } : {}),
};

export default function AboutPage() {
  const portraitFilename =
    portraitFileName ?? aboutContent.portrait.candidates[0];
  const catalogPromise = getCollectionCatalog();
  const focusPromise = getCurrentFocus();

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
        type="application/ld+json"
      />
      <AboutPageContent
        catalogPromise={catalogPromise}
        focusPromise={focusPromise}
        portraitFilename={portraitFilename}
        portraitSrc={portraitSrc}
      />
    </>
  );
}
