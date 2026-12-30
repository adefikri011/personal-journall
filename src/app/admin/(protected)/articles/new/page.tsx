import Link from "next/link";
import { ArticleForm } from "@/components/admin/article-form";
import { getCategories } from "@/lib/data/queries";

export default async function NewArticlePage() {
  const categories = await getCategories();

  return (
    <main
      aria-labelledby="admin-article-new-title"
      className="admin-articles-page"
    >
      <header className="admin-page-heading admin-article-page-heading">
        <div>
          <p className="admin-eyebrow">admin / tulisan / baru</p>
          <h1 id="admin-article-new-title">Tulis jurnal</h1>
          <p>Mulai dengan isi, lalu simpan sebagai draf atau terbitkan.</p>
        </div>
        <Link className="admin-link" href="/admin/articles">
          Kembali ke tulisan
        </Link>
      </header>
      <ArticleForm categories={categories} />
    </main>
  );
}
