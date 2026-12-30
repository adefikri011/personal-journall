export default function LoadingArticles() {
  return (
    <main className="admin-articles-page" aria-busy="true">
      <p className="admin-loading" role="status">
        Memuat tulisan...
      </p>
    </main>
  );
}
