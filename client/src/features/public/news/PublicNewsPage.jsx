import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, Card, Loading } from "../../../components/ui";
import {
  getFeaturedNews,
  getPublicNews,
  getPublicNewsCategories,
} from "./publicNewsService";

function formatDate(value) {
  if (!value) return "Tanggal tidak tersedia";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function NewsImage({ article, className = "" }) {
  return (
    <div className={`overflow-hidden bg-hmif-surface ${className}`}>
      {article.cover_image ? (
        <img
          src={article.cover_image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="grid h-full place-items-center bg-gradient-to-br from-hmif-teal to-hmif-navy">
          <span className="font-heading text-5xl font-extrabold text-white/80">
            H
          </span>
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ article }) {
  return (
    <Card
      as="article"
      padding="none"
      className="group overflow-hidden rounded-2xl border-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/5 lg:col-span-2"
    >
      <Link
        to={`/berita/${encodeURIComponent(article.slug)}`}
        className="block"
        aria-label={`Baca berita ${article.title}`}
      >
        <div className="relative">
          <NewsImage article={article} className="aspect-[16/10] lg:aspect-[16/8]" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-hmif-navy/90 via-hmif-navy/15 to-transparent lg:block" />

          <div className="absolute inset-x-0 bottom-0 hidden p-5 sm:p-7 lg:block">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge className="bg-hmif-cyan font-bold text-hmif-navy">
                {article.category_name}
              </Badge>
              <span className="text-white/75">
                {formatDate(article.published_at)}
              </span>
            </div>

            <h3 className="mt-3 line-clamp-2 max-w-2xl font-heading text-2xl font-extrabold leading-tight text-white transition group-hover:text-hmif-cyan sm:text-3xl">
              {article.title}
            </h3>

            <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-6 text-white/75">
              {article.excerpt ||
                "Baca informasi selengkapnya dalam artikel ini."}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-hmif-cyan">
              Baca selengkapnya <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 lg:hidden">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge className="bg-hmif-surface font-bold text-hmif-teal">
              {article.category_name}
            </Badge>
            <span className="text-slate-400">
              {formatDate(article.published_at)}
            </span>
          </div>

          <h3 className="mt-4 line-clamp-2 font-heading text-lg font-extrabold leading-snug text-hmif-navy transition group-hover:text-hmif-teal">
            {article.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
            {article.excerpt ||
              "Baca informasi selengkapnya dalam artikel ini."}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-hmif-teal">
            Baca selengkapnya <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Card>
  );
}

function NewsCard({ article }) {
  return (
    <Card
      as="article"
      padding="none"
      className="group overflow-hidden rounded-2xl border-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/5"
    >
      <Link
        to={`/berita/${encodeURIComponent(article.slug)}`}
        className="block"
        aria-label={`Baca berita ${article.title}`}
      >
        <NewsImage article={article} className="aspect-[16/10]" />

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge className="bg-hmif-surface font-bold text-hmif-teal">
              {article.category_name}
            </Badge>
            <span className="text-slate-400">
              {formatDate(article.published_at)}
            </span>
          </div>

          <h3 className="mt-4 line-clamp-2 font-heading text-lg font-extrabold leading-snug text-hmif-navy transition group-hover:text-hmif-teal">
            {article.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
            {article.excerpt ||
              "Baca informasi selengkapnya dalam artikel ini."}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-hmif-teal">
            Baca selengkapnya <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Card>
  );
}

function EmptyNews() {
  return (
    <Card className="rounded-2xl border-dashed border-slate-300 px-6 py-16 text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-hmif-surface text-2xl text-hmif-teal">
        <span aria-hidden="true">✦</span>
      </div>
      <h3 className="mt-5 font-heading text-lg font-extrabold text-hmif-navy">
        Belum ada berita
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        Berita yang telah dipublikasikan dalam kategori ini akan tampil di sini.
      </p>
    </Card>
  );
}

export default function PublicNewsPage() {
  const [articles, setArticles] = useState([]);
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([getPublicNewsCategories(), getFeaturedNews()])
      .then(([categoryResult, featuredResult]) => {
        if (!active) return;

        setCategories(categoryResult.categories || []);
        setFeaturedArticles(featuredResult.articles || []);
      })
      .catch(() => {
        if (!active) return;

        setCategories([]);
        setFeaturedArticles([]);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    getPublicNews(page, 9, selectedCategory || null, !selectedCategory)
      .then((result) => {
        if (!active) return;

        setArticles(result.articles || []);
        setPagination(result.pagination || null);
        setError("");
      })
      .catch(() => {
        if (!active) return;

        setError("Berita belum dapat dimuat. Silakan coba lagi.");
        setArticles([]);
        setPagination(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, selectedCategory, retryCount]);

  function handleCategoryChange(category) {
    setLoading(true);
    setError("");
    setSelectedCategory(category);
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-hmif-surface">
      {/* <section className="relative overflow-hidden bg-gradient-to-br from-hmif-teal-dark via-hmif-teal to-hmif-navy px-5 py-16 text-white sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border-[50px] border-white/[0.05]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-hmif-cyan/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-hmif-cyan">
            Informasi & Publikasi
          </p>

          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Cerita, kegiatan, dan kabar terbaru HMIF.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-sky-100/75 sm:text-base">
            Ikuti informasi kegiatan, prestasi, pengumuman, dan perkembangan
            Himpunan Mahasiswa Informatika UNIBA Surakarta.
          </p>

          <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/60">
            <span className="h-px w-10 bg-hmif-cyan" />
            HMIF UNIBA SURAKARTA
          </div>
        </div>
      </section> */}

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        {featuredArticles.length > 0 && !selectedCategory && (
          <div className="mb-14">
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                  Pilihan redaksi
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-hmif-navy sm:text-3xl">
                  Sorotan berita
                </h2>
              </div>

              <p className="text-sm text-slate-500">
                Kabar pilihan terbaru dari HMIF
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {featuredArticles.map((article, index) =>
                index === 0 ? (
                  <FeaturedCard key={article.id} article={article} />
                ) : (
                  <NewsCard key={article.id} article={article} />
                ),
              )}
            </div>
          </div>
        )}

        <div className="mb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Dari HMIF untuk kamu
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-hmif-navy sm:text-3xl">
                {selectedCategory
                  ? `Berita ${categories.find((item) => item.slug === selectedCategory)?.name || ""}`
                  : "Berita terbaru"}
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              Informasi resmi HMIF UNIBA Surakarta
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange("")}
              aria-pressed={!selectedCategory}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                !selectedCategory
                  ? "bg-hmif-teal text-white shadow-lg shadow-hmif-teal/15"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-hmif-teal hover:text-hmif-teal"
              }`}
            >
              Semua
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.slug)}
                aria-pressed={selectedCategory === category.slug}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  selectedCategory === category.slug
                    ? "bg-hmif-teal text-white shadow-lg shadow-hmif-teal/15"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-hmif-teal hover:text-hmif-teal"
                }`}
              >
                {category.name}
                <span className="ml-2 text-xs opacity-70">
                  {category.article_count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Card className="grid min-h-52 place-items-center rounded-2xl">
            <Loading label="Memuat berita..." />
          </Card>
        ) : error ? (
          <Card
            role="alert"
            className="rounded-2xl border-red-200 p-8 text-center text-sm text-red-700"
          >
            {error}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setRetryCount((current) => current + 1)}
              className="ml-2 text-red-700 underline"
            >
              Coba lagi
            </Button>
          </Card>
        ) : articles.length === 0 ? (
          <EmptyNews />
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>

            {pagination && pagination.totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  variant="secondary"
                  className="text-hmif-teal disabled:opacity-40"
                >
                  ← Sebelumnya
                </Button>

                <span className="text-sm font-semibold text-slate-500">
                  {page} / {pagination.totalPages}
                </span>

                <Button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  variant="secondary"
                  className="text-hmif-teal disabled:opacity-40"
                >
                  Berikutnya →
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
