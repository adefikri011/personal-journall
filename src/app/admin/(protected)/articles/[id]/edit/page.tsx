import { notFound } from "next/navigation";
import Link from "next/link";
import { ArticleForm } from "@/components/admin/article-form";
import { getOwnerArticleById } from "@/lib/data/admin-articles";
import { getCategories } from "@/lib/data/queries";

export default async function EditArticlePage({
  params,
}: PageProps<"/admin/articles/[id]/edit">) {
  const { id } = await params;
  const [article, categories] = await Promise.all([
    getOwnerArticleById(id),
    getCategories(),
  ]);
  if (!article) notFound();

  return (
    <main
      aria-labelledby="admin-article-edit-title"
      className="admin-articles-page"
    >
      <header className="admin-page-heading admin-article-page-heading">
        <div>
          <p className="admin-eyebrow">admin / tulisan / sunting</p>
          <h1 id="admin-article-edit-title">Sunting tulisan</h1>
          <p>{article.title}</p>
        </div>
        <Link className="admin-link" href="/admin/articles">
          Kembali ke tulisan
        </Link>
      </header>
      <ArticleForm article={article} categories={categories} />
    </main>
  );
}
