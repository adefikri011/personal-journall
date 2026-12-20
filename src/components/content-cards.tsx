import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Folder, Trophy } from "lucide-react";
import { categories, posts } from "@/lib/data/mock-data";
import type { JournalCategory, JournalPost, Milestone } from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";

export function PostCard({ post }: { post: JournalPost }) {
  const category = categories.find((item) => item.slug === post.categorySlug);

  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-ink-tertiary motion-reduce:transition-none">
      <Link
        aria-label={`Baca tulisan: ${post.title}`}
        className="block text-ink no-underline"
        href={`/journal/${post.slug}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
          <Image
            alt={post.coverImageAlt}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            src={post.coverImage}
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-small text-ink-secondary">
            <span>{category?.name ?? "Jurnal"}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </div>
          <h3 className="mt-3 font-editorial text-h3 font-bold leading-tight tracking-tight text-ink group-hover:underline group-hover:decoration-brand-accent group-hover:decoration-2 group-hover:underline-offset-4">
            {post.title}.
          </h3>
          <p className="mt-3 line-clamp-3 text-body text-ink-secondary">
            {post.excerpt}
          </p>
          <p className="mt-5 font-mono text-small text-ink-tertiary">
            {post.readTime} menit baca
          </p>
        </div>
      </Link>
    </article>
  );
}

export function FeaturedPostCard({ post }: { post: JournalPost }) {
  const category = categories.find((item) => item.slug === post.categorySlug);

  return (
    <article className="grid overflow-hidden rounded-xl border border-line bg-surface md:grid-cols-12">
      <Link
        aria-label={`Baca tulisan pilihan: ${post.title}`}
        className="relative block min-h-64 bg-surface-muted md:col-span-7 md:min-h-[420px]"
        href={`/journal/${post.slug}`}
      >
        <Image
          alt={post.coverImageAlt}
          className="object-cover"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 58vw"
          src={post.coverImage}
        />
      </Link>
      <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-5 md:p-10">
        <p className="font-mono text-small font-semibold text-ink-secondary">
          {post.chapter}
        </p>
        <p className="mt-4 inline-flex w-fit rounded-sm bg-brand-accent px-2 py-1 text-eyebrow font-bold uppercase tracking-wide text-ink">
          {category?.name ?? "Jurnal"}
        </p>
        <h2 className="mt-4 font-editorial text-h2 font-bold leading-tight tracking-tight text-ink">
          <Link
            className="text-ink no-underline hover:underline hover:decoration-brand-accent hover:decoration-2 hover:underline-offset-4"
            href={`/journal/${post.slug}`}
          >
            {post.title}.
          </Link>
        </h2>
        <p className="mt-4 text-body text-ink-secondary">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-small text-ink-secondary">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readTime} menit baca</span>
        </div>
        <Link
          className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2"
          href={`/journal/${post.slug}`}
        >
          Baca tulisan
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}

export function CategoryFolderCard({
  category,
  count,
}: {
  category: JournalCategory;
  count: number;
}) {
  return (
    <article className="group flex min-h-52 flex-col rounded-xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-ink-tertiary motion-reduce:transition-none sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <Folder
          aria-hidden="true"
          className="size-7 text-brand-accent-hover"
          strokeWidth={1.6}
        />
        <span className="font-mono text-small text-ink-secondary">
          {count} tulisan
        </span>
      </div>
      <h2 className="mt-6 font-editorial text-h3 font-bold tracking-tight text-ink">
        {category.name}.
      </h2>
      <p className="mt-2 text-ui text-ink-secondary">{category.description}</p>
      <Link
        className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-ui font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2"
        href={`/categories/${category.slug}`}
      >
        Buka folder
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
      </Link>
    </article>
  );
}

export function MilestoneCard({ milestone }: { milestone: Milestone }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-[16/10] bg-surface-muted">
        <Image
          alt={milestone.imageAlt}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          src={milestone.image}
        />
        <span className="absolute left-4 top-4 inline-flex min-h-8 items-center rounded-sm bg-brand-accent px-2.5 font-mono text-small font-bold text-ink">
          {milestone.badge}
        </span>
      </div>
      <div className="p-5">
        <p className="font-mono text-small text-ink-secondary">
          {milestone.category} · {formatDate(milestone.date)}
        </p>
        <h2 className="mt-3 font-editorial text-h3 font-bold tracking-tight text-ink">
          {milestone.title}.
        </h2>
        <p className="mt-3 inline-flex items-center gap-2 text-small font-medium text-ink-secondary">
          <Trophy aria-hidden="true" className="size-4" />
          Contoh milestone
        </p>
      </div>
    </article>
  );
}

export function categoryPostCount(categorySlug: string) {
  return posts.filter((post) => post.categorySlug === categorySlug).length;
}
