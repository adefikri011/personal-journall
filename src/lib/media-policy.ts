export const MAX_MEDIA_BATCH = 20;
export const MAX_MEDIA_PER_ARTICLE = 30;
export const MAX_MEDIA_DIMENSION = 8192;

const mebibyte = 1024 * 1024;

export const MEDIA_FILE_RULES = {
  "image/jpeg": {
    kind: "image",
    extensions: [".jpg", ".jpeg"],
    maxBytes: 15 * mebibyte,
  },
  "image/png": {
    kind: "image",
    extensions: [".png"],
    maxBytes: 15 * mebibyte,
  },
  "image/webp": {
    kind: "image",
    extensions: [".webp"],
    maxBytes: 15 * mebibyte,
  },
  "image/gif": {
    kind: "image",
    extensions: [".gif"],
    maxBytes: 15 * mebibyte,
  },
  "video/mp4": {
    kind: "video",
    extensions: [".mp4"],
    maxBytes: 100 * mebibyte,
  },
  "video/webm": {
    kind: "video",
    extensions: [".webm"],
    maxBytes: 100 * mebibyte,
  },
} as const;

export type MediaMimeType = keyof typeof MEDIA_FILE_RULES;
export type MediaKind = (typeof MEDIA_FILE_RULES)[MediaMimeType]["kind"];

export function isMediaMimeType(value: string): value is MediaMimeType {
  return Object.hasOwn(MEDIA_FILE_RULES, value);
}

export function getMediaFileRule(fileName: string, mimeType: string) {
  if (!isMediaMimeType(mimeType)) return undefined;

  const rule = MEDIA_FILE_RULES[mimeType];
  const extension = fileName.slice(fileName.lastIndexOf(".")).toLowerCase();
  return rule.extensions.some((allowed) => allowed === extension)
    ? rule
    : undefined;
}

export function sanitizeMediaFileName(value: string) {
  return value
    .replace(/[\\/]/g, "_")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 200);
}

export function hasValidMediaSignature(
  mimeType: MediaMimeType,
  bytes: Uint8Array,
) {
  const startsWith = (...signature: number[]) =>
    signature.every((byte, index) => bytes[index] === byte);
  const ascii = (start: number, end: number) =>
    String.fromCharCode(...bytes.slice(start, end));

  switch (mimeType) {
    case "image/jpeg":
      return startsWith(0xff, 0xd8, 0xff);
    case "image/png":
      return startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
    case "image/webp":
      return startsWith(0x52, 0x49, 0x46, 0x46) && ascii(8, 12) === "WEBP";
    case "image/gif":
      return ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a";
    case "video/mp4":
      return ascii(4, 8) === "ftyp";
    case "video/webm":
      return startsWith(0x1a, 0x45, 0xdf, 0xa3);
  }
}
