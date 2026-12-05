import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge, Card, Loading } from "../../../components/ui";
import { getPublicNewsBySlug } from "./publicNewsService";
import NewsSidebar from "./components/NewsSidebar";

function formatDate(value) {
  if (!value) return "Tanggal tidak tersedia";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Tanggal tidak tersedia";
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function PublicNewsDetailPage() {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [loadedSlug, setLoadedSlug] = useState(null);
  const [error, setError] = useState("");

  const loading = loadedSlug !== slug;

  useEffect(() => {
    let active = true;

    getPublicNewsBySlug(slug)
      .then((result) => {
        if (!active) return;

        setArticle(result.article);
        setError("");
        setLoadedSlug(slug);
      })
      .catch((err) => {
        if (!active) return;

        setArticle(null);
        setError(
          err.status === 404
            ? "Berita tidak ditemukan atau belum dipublikasikan."
            : "Berita gagal dimuat. Periksa koneksi lalu coba lagi.",
        );
        setLoadedSlug(slug);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <main className="min-h-screen bg-hmif-surface">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        {loading ? (
          <Card className="grid min-h-80 place-items-center rounded-3xl">
            <Loading label="Memuat artikel..." />
          </Card>
        ) : error ? (
          <Card className="rounded-3xl px-6 py-16 text-center">
            <h1 className="font-heading text-2xl font-extrabold text-hmif-navy">
              Artikel tidak tersedia
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">{error}</p>

            <Link
              to="/berita"
              className="mt-6 inline-flex rounded-xl bg-hmif-teal px-5 py-3 text-sm font-bold text-white transition hover:bg-hmif-teal-dark"
            >
              Kembali ke berita
            </Link>
          </Card>
        ) : article ? (
          <>
            <div className="mb-7">
              <Link
                to="/berita"
                className="inline-flex items-center gap-2 text-sm font-bold text-hmif-teal transition hover:text-hmif-teal-dark"
              >
                <span aria-hidden="true">←</span>
                Kembali ke berita
              </Link>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
              {/* Main article */}
              <article className="min-w-0">
                <div className="mb-6">
                  <nav
                    aria-label="Breadcrumb"
                    className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
                  >
                    <Link to="/" className="transition hover:text-hmif-teal">
                      Beranda
                    </Link>

                    <span>/</span>

                    <Link
                      to="/berita"
                      className="transition hover:text-hmif-teal"
                    >
                      Berita
                    </Link>

                    <span>/</span>

                    <span className="font-bold text-hmif-navy">
                      {article.category_name}
                    </span>
                  </nav>

                  <div className="flex flex-wrap items-center gap-3">
                    <Badge className="bg-hmif-teal/10 font-extrabold text-hmif-teal">
                      {article.category_name}
                    </Badge>

                    <span className="text-xs font-medium text-slate-400">
                      {formatDate(article.published_at)}
                    </span>
                  </div>

                  <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-hmif-navy sm:text-4xl lg:text-[2.75rem]">
                    {article.title}
                  </h1>

                  {article.excerpt && (
                    <p className="mt-5 text-base leading-8 text-slate-500 sm:text-lg">
                      {article.excerpt}
                    </p>
                  )}

                  {article.author_name && (
                    <div className="mt-6 flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-hmif-teal/10 font-heading font-extrabold text-hmif-teal">
                        {article.author_name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">Ditulis oleh</p>

                        <p className="text-sm font-bold text-hmif-navy">
                          {article.author_name}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cover image stays in the left column */}
                {article.cover_image && (
                  <div className="mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-hmif-surface shadow-sm sm:rounded-3xl">
                    <img
                      src={article.cover_image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* Article content */}
                <Card
                  as="section"
                  className="rounded-2xl border-slate-200/80 p-6 sm:rounded-3xl sm:p-9"
                >
                  <div className="whitespace-pre-wrap break-words text-sm leading-8 text-slate-600 sm:text-base sm:leading-9">
                    {article.content || "Konten artikel belum tersedia."}
                  </div>

                  <div className="mt-9 border-t border-slate-100 pt-6">
                    <Link
                      to="/berita"
                      className="inline-flex items-center gap-2 text-sm font-bold text-hmif-teal transition hover:text-hmif-teal-dark"
                    >
                      ← Jelajahi berita lainnya
                    </Link>
                  </div>
                </Card>
              </article>

              {/* Right sidebar */}
              <NewsSidebar article={article} />
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
