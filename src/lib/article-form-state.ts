export type ArticleFormField =
  | "title"
  | "slug"
  | "excerpt"
  | "categorySlug"
  | "tags"
  | "content"
  | "seoTitle"
  | "seoDescription";

export type ArticleFormState = {
  message?: string;
  fieldErrors?: Partial<Record<ArticleFormField, string>>;
};
