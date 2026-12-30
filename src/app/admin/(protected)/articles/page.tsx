import Link from "next/link";
import { getOwnerArticles } from "@/lib/data/admin-articles";
import { categories } from "@/lib/data/content";
import { formatDate } from "@/lib/formatters";

export default async function AdminArticlesPage() {
  const articles = await getOwnerArticles();

  return (
    <main
      aria-labelledby="admin-articles-title"
      className="admin-articles-page"
    >
      <header className="admin-page-heading admin-articles-heading">
        <div>
          <p className="admin-eyebrow">admin / tulisan</p>
          <h1 id="admin-articles-title">Tulisan</h1>
          <p>Kelola draf dan tulisan yang sudah diterbitkan.</p>
        </div>
        <Link className="admin-submit admin-articles-new" href="/admin/articles/new">
          Tulis jurnal
        </Link>
      </header>

      {articles.length > 0 ? (
        <ol className="admin-article-list">
          {articles.map((article) => {
            const categoryName =
              categories.find(
                (category) => category.slug === article.categorySlug,
              )?.name ?? "Kategori tidak ditemukan";

            return (
              <li key={article.id}>
                <Link
                  className="admin-article-row"
                  href={`/admin/articles/${article.id}/edit`}
                >
                  <span className="admin-article-row__copy">
                    <strong>{article.title}</strong>
                    <span className="admin-article-row__slug">
                      /journal/{article.slug}
                    </span>
                  </span>
                  <span className="admin-article-row__category">
                    {categoryName}
                  </span>
                  <span
                    className="admin-article-row__status"
                    data-status={article.status}
                  >
                    {article.status === "published" ? "Terbit" : "Draf"}
                  </span>
                  <time
                    className="admin-article-row__date"
                    dateTime={article.updatedAt}
                  >
                    Diperbarui {formatDate(article.updatedAt)}
                  </time>
                </Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <section aria-labelledby="admin-articles-empty-title" className="admin-articles-empty">
          <p className="admin-eyebrow">belum ada tulisan</p>
          <h2 id="admin-articles-empty-title">Mulai dari tulisan pertama.</h2>
          <p>
            Simpan sebagai draf untuk melanjutkan nanti, atau terbitkan agar
            tulisan terlihat di situs publik.
          </p>
          <Link className="admin-submit" href="/admin/articles/new">
            Tulis jurnal pertama
          </Link>
        </section>
      )}
    </main>
  );
}
