export type AboutLinkKey =
  | "website"
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "email";

type AboutLink = {
  label: string;
  href: string;
  display: string;
  description: string;
  opensInNewTab: boolean;
};

export const aboutLinkGroups = [
  { id: "karya", label: "Karya", links: ["website", "github"] },
  { id: "jejaring", label: "Jejaring", links: ["linkedin", "instagram", "x"] },
  { id: "surat", label: "Surat", links: ["email"] },
] as const satisfies readonly {
  id: string;
  label: string;
  links: readonly AboutLinkKey[];
}[];

export const aboutContent = {
  name: "Ade Fikri A.A",
  handle: "ficckryy",
  city: "Ciamis, Indonesia",
  field: "Fullstack web developer",
  introduction:
    "Saya Ade Fikri, fullstack web developer yang berbasis di Ciamis.",
  portrait: {
    candidates: ["ade-fikri.jpg", "ade-fikri.png"],
    alt: "Potret Ade Fikri",
    width: 1200,
    height: 1500,
  },
  // Draf, silakan sunting.
  story: [
    "Sehari-hari saya membangun aplikasi web: arsitektur backend, database relasional, RESTful API, dan autentikasi yang aman.",
    "Journal mengumpulkan tulisan personal, catatan pembelajaran, dokumentasi kegiatan, dan pengalaman mengerjakan proyek. Ini bukan portofolio; karya dan kode saya ada di tempat lain, tautannya ada di bawah.",
  ],
  closing:
    "Saya percaya perangkat lunak yang baik bukan sekadar berjalan benar, tetapi juga bisa dipelihara dan berkembang.",
  links: {
    website: {
      label: "Website",
      href: "https://www.fiksyar.biz.id",
      display: "fiksyar.biz.id",
      description: "Portofolio dan proyek web",
      opensInNewTab: true,
    },
    github: {
      label: "GitHub",
      href: "https://github.com/adefikri011",
      display: "adefikri011",
      description: "Repositori dan kode",
      opensInNewTab: true,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/adefikriamsyarr",
      display: "adefikriamsyarr",
      description: "Jaringan profesional",
      opensInNewTab: true,
    },
    instagram: {
      label: "Instagram",
      href: "https://instagram.com/ficckryy",
      display: "@ficckryy",
      description: "Aktivitas dan insight",
      opensInNewTab: true,
    },
    x: {
      label: "X",
      href: "https://x.com/ficckryy",
      display: "@ficckryy",
      description: "Opini dan update teknologi",
      opensInNewTab: true,
    },
    email: {
      label: "Email",
      href: "mailto:fikriade257@gmail.com",
      display: "fikriade257@gmail.com",
      description: "Kolaborasi dan pertanyaan",
      opensInNewTab: false,
    },
  } satisfies Record<AboutLinkKey, AboutLink>,
  colophon:
    "Dibangun dengan Next.js, React, TypeScript, Tailwind CSS, dan Tiptap. Huruf: Bricolage Grotesque, JetBrains Mono, dan Newsreader.",
} as const;
