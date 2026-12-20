const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteUrl = new URL(configuredSiteUrl);

if (siteUrl.protocol !== "http:" && siteUrl.protocol !== "https:") {
  throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
}

if (siteUrl.username || siteUrl.password) {
  throw new Error("NEXT_PUBLIC_SITE_URL must not contain credentials.");
}

const configuredContactEmail = process.env.JOURNAL_CONTACT_EMAIL?.trim();

if (
  configuredContactEmail &&
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredContactEmail)
) {
  throw new Error("JOURNAL_CONTACT_EMAIL must be a valid email address.");
}

export const SITE_URL = siteUrl.origin;
export const IS_DEMO_MODE = process.env.JOURNAL_DEMO_MODE !== "false";
export const CONTACT_EMAIL = configuredContactEmail || undefined;
export const SITE_NAME = "Journal";
export const SITE_DESCRIPTION =
  "Ruang untuk menulis, mendokumentasikan pengalaman, dan menyimpan gagasan untuk dibaca kembali.";
