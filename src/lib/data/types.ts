export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  quote?: string;
  bullets?: string[];
};

export type JournalImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type JournalVideoAsset = {
  type: "video";
  src?: string;
  poster?: JournalImageAsset;
  width: number;
  height: number;
  durationSeconds?: number;
  caption: string;
  captions?: {
    src: string;
    srcLang: string;
    label: string;
  };
};

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  publishedAt: string;
  readTime: number;
  chapter: string;
  coverImage: string;
  coverImageAlt: string;
  imageCaption: string;
  tags: string[];
  featured: boolean;
  sections: ArticleSection[];
  gallery?: JournalImageAsset[];
  video?: JournalVideoAsset;
};

export type JournalCategory = {
  slug: string;
  name: string;
  description?: string;
};

export type Milestone = {
  id: string;
  title: string;
  badge: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
  caption: string;
};

export type JournalMoment = {
  id: string;
  title: string;
  caption: string;
  fileName: string;
  date: string;
  image: string;
  imageAlt: string;
};

export type CurrentFocus = {
  title: string;
  description: string;
  fileName: string;
  updatedAt: string;
};
