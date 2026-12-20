import Link from "next/link";
import type { JournalCategory, JournalPost } from "@/lib/data/types";
import { getChapterNumber } from "@/lib/editorial";

type CategoryIndexProps = {
  categories: JournalCategory[];
  posts: JournalPost[];
};

export function CategoryIndex({ categories, posts }: CategoryIndexProps) {
  return (
    <ol className="category-index">
      {categories.map((category) => {
        const count = posts.filter(
          (post) => post.categorySlug === category.slug,
        ).length;

        return (
          <li key={category.slug}>
            <Link
              className="category-index__link"
              href={`/categories/${category.slug}`}
            >
              <span className="category-index__number numeric">
                {getChapterNumber(category.slug)}
              </span>
              <span className="category-index__main">
                <span className="category-index__title">{category.name}</span>
                <span className="category-index__description">
                  {category.description}
                </span>
              </span>
              <span className="category-index__count numeric">
                {count} tulisan
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
