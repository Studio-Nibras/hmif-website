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
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        {loading ? (
          <Card className="grid min-h-80 place-items-center rounded-3xl border-slate-200/70 shadow-sm">
            <Loading label="Memuat artikel..." />
          </Card>
        ) : error ? (
          <Card className="rounded-3xl border-slate-200/70 px-6 py-16 text-center shadow-sm">
            <h1 className="font-heading text-2xl font-extrabold text-hmif-navy">
              Artikel tidak tersedia
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">{error}</p>

            <Link
              to="/berita"
              className="mt-6 inline-flex rounded-xl bg-hmif-teal px-5 py-3 text-sm font-bold text-white transition hover:bg-hmif-teal-dark"
            >
              Lihat berita lainnya
            </Link>
          </Card>
        ) : article ? (
          <>
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
              <article className="min-w-0">
                <header className="mb-8">
                  <nav
                    aria-label="Breadcrumb"
                    className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400"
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
                    <Badge className="rounded-full border border-hmif-teal/10 bg-hmif-teal/5 px-3 py-1 text-[11px] font-extrabold text-hmif-teal">
                      {article.category_name}
                    </Badge>

                    <time
                      dateTime={article.published_at}
                      className="text-xs font-medium text-slate-400"
                    >
                      {formatDate(article.published_at)}
                    </time>
                  </div>

                  <h1 className="mt-5 max-w-4xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight text-hmif-navy sm:text-4xl lg:text-5xl">
                    {article.title}
                  </h1>

                  {article.excerpt && (
                    <p className="mt-5 max-w-3xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
                      {article.excerpt}
                    </p>
                  )}

                  {article.author_name && (
                    <div className="mt-7 flex items-center gap-3 border-t border-slate-200/70 pt-5">
                      <div className="grid size-10 place-items-center rounded-full bg-hmif-teal/10 font-heading font-extrabold text-hmif-teal">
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
                </header>

                {article.cover_image && (
                  <div className="mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-900/5 sm:rounded-3xl">
                    <img
                      src={article.cover_image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <Card
                  as="section"
                  className="rounded-2xl border-slate-200/70 bg-white p-6 shadow-sm shadow-slate-900/[0.02] sm:rounded-3xl sm:p-9 lg:p-10"
                >
                  <div className="whitespace-pre-wrap break-words text-[15px] leading-8 text-slate-600 sm:text-base sm:leading-9">
                    {article.content || "Konten artikel belum tersedia."}
                  </div>

                  <div className="mt-10 border-t border-slate-100 pt-6">
                    <Link
                      to="/berita"
                      className="inline-flex items-center gap-2 text-sm font-bold text-hmif-teal transition-colors hover:text-hmif-teal-dark"
                    >
                      ← Jelajahi berita lainnya
                    </Link>
                  </div>
                </Card>
              </article>

              <NewsSidebar article={article} />
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
