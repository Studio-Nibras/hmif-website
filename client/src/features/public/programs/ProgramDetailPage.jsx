import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge, Card, Loading } from "../../../components/ui";
import { getPublicProgramBySlug } from "./programsService";

const statusLabels = {
  planned: "Direncanakan",
  ongoing: "Sedang Berjalan",
  completed: "Selesai",
};

const statusStyles = {
  planned: "border-amber-200 bg-amber-50 text-amber-700",
  ongoing: "border-sky-200 bg-sky-50 text-sky-700",
  completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function ProgramMetaItem({ label, children }) {
  return (
    <div className="py-3 first:pt-0 last:pb-0">
      <dt className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </dt>
      <dd className="mt-1.5 text-sm font-semibold leading-6 text-hmif-navy">
        {children}
      </dd>
    </div>
  );
}

function RelatedNewsItem({ article }) {
  return (
    <Link
      to={`/berita/${encodeURIComponent(article.slug)}`}
      className="group flex items-start gap-3"
      aria-label={`Baca berita ${article.title}`}
    >
      {article.cover_image ? (
        <img
          src={article.cover_image}
          alt=""
          loading="lazy"
          className="size-16 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-hmif-teal to-hmif-navy font-heading text-2xl font-extrabold text-white/80">
          H
        </span>
      )}

      <span className="min-w-0">
        {article.category_name && (
          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-hmif-teal">
            {article.category_name}
          </span>
        )}
        <span className="mt-1 line-clamp-2 block font-heading text-sm font-extrabold leading-5 text-hmif-navy transition-colors group-hover:text-hmif-teal">
          {article.title}
        </span>
        <span className="mt-2 inline-flex text-xs font-bold text-slate-400 transition-colors group-hover:text-hmif-teal">
          Baca berita →
        </span>
      </span>
    </Link>
  );
}

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const [program, setProgram] = useState(null);
  const [loadedSlug, setLoadedSlug] = useState(null);
  const [error, setError] = useState("");

  const loading = loadedSlug !== slug;

  useEffect(() => {
    let active = true;

    getPublicProgramBySlug(slug)
      .then((result) => {
        if (!active) return;

        setProgram(result.program);
        setError("");
        setLoadedSlug(slug);
      })
      .catch((err) => {
        if (!active) return;

        setProgram(null);
        setError(
          err.status === 404
            ? "Program kerja tidak ditemukan atau belum dipublikasikan."
            : "Program kerja gagal dimuat. Periksa koneksi lalu coba lagi.",
        );
        setLoadedSlug(slug);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-hmif-surface px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        <Card className="mx-auto grid min-h-80 max-w-7xl place-items-center rounded-3xl border-slate-200/70 shadow-sm">
          <Loading label="Memuat detail program..." />
        </Card>
      </main>
    );
  }

  if (error || !program) {
    return (
      <main className="min-h-screen bg-hmif-surface px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
        <Card className="mx-auto max-w-7xl rounded-3xl border-slate-200/70 px-6 py-16 text-center shadow-sm">
          <h1 className="font-heading text-2xl font-extrabold text-hmif-navy">
            Program tidak tersedia
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {error || "Program kerja tidak ditemukan."}
          </p>

          <Link
            to="/program-kerja"
            className="mt-6 inline-flex rounded-xl bg-hmif-teal px-5 py-3 text-sm font-bold text-white transition hover:bg-hmif-teal-dark"
          >
            Lihat program kerja lainnya
          </Link>
        </Card>
      </main>
    );
  }

  const relatedNews = program.related_news || [];
  const startDate = formatDate(program.start_date);
  const endDate = formatDate(program.end_date);
  const statusLabel = statusLabels[program.status] || program.status;

  return (
    <main className="min-h-screen bg-hmif-surface">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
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
                  to="/program-kerja"
                  className="transition hover:text-hmif-teal"
                >
                  Program Kerja
                </Link>
                <span>/</span>
                <span className="font-bold text-hmif-navy">{program.name}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  className={`rounded-full border px-3 py-1 text-[11px] font-extrabold ${
                    statusStyles[program.status] ||
                    "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  {statusLabel}
                </Badge>

                {program.division_name && (
                  <span className="text-xs font-semibold text-slate-400">
                    {program.division_name}
                  </span>
                )}
              </div>

              <h1 className="mt-5 max-w-4xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight text-hmif-navy sm:text-4xl lg:text-5xl">
                {program.name}
              </h1>

              {program.period && (
                <p className="mt-4 text-sm font-medium text-slate-500">
                  Periode {program.period}
                </p>
              )}
            </header>

            {program.cover_image && (
              <div className="mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-900/5 sm:rounded-3xl">
                <img
                  src={program.cover_image}
                  alt={program.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <Card
              as="section"
              className="rounded-2xl border-slate-200/70 bg-white p-6 shadow-sm shadow-slate-900/[0.02] sm:rounded-3xl sm:p-9 lg:p-10"
            >
              <h2 className="font-heading text-xl font-extrabold text-hmif-navy">
                Tentang Program
              </h2>

              <div className="mt-5 whitespace-pre-wrap break-words text-[15px] leading-8 text-slate-600 sm:text-base sm:leading-9">
                {program.description || "Belum ada deskripsi program."}
              </div>

              <div className="mt-10 border-t border-slate-100 pt-6">
                <Link
                  to="/program-kerja"
                  className="inline-flex items-center gap-2 text-sm font-bold text-hmif-teal transition-colors hover:text-hmif-teal-dark"
                >
                  ← Jelajahi program kerja lainnya
                </Link>
              </div>
            </Card>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Card className="rounded-2xl border-slate-200/70 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-teal">
                Ringkasan
              </p>
              <h2 className="mt-2 font-heading text-lg font-extrabold text-hmif-navy">
                Informasi program
              </h2>

              <dl className="mt-5 divide-y divide-slate-100">
                <ProgramMetaItem label="Status">
                  {statusLabel}
                </ProgramMetaItem>

                {program.pic_name && (
                  <ProgramMetaItem label="Penanggung jawab">
                    {program.pic_name}
                  </ProgramMetaItem>
                )}

                {program.period && (
                  <ProgramMetaItem label="Periode">
                    {program.period}
                  </ProgramMetaItem>
                )}

                {startDate && (
                  <ProgramMetaItem label="Tanggal mulai">
                    {startDate}
                  </ProgramMetaItem>
                )}

                {endDate && (
                  <ProgramMetaItem label="Tanggal selesai">
                    {endDate}
                  </ProgramMetaItem>
                )}
              </dl>
            </Card>

            <Card className="rounded-2xl border-slate-200/70 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-teal">
                    Dokumentasi & publikasi
                  </p>
                  <h2 className="mt-2 font-heading text-base font-extrabold text-hmif-navy">
                    Berita terkait
                  </h2>
                </div>

                {relatedNews.length > 0 && (
                  <span className="text-xs font-semibold text-slate-400">
                    {relatedNews.length}
                  </span>
                )}
              </div>

              {relatedNews.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {relatedNews.map((article) => (
                    <div
                      key={article.id}
                      className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0"
                    >
                      <RelatedNewsItem article={article} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-6 text-slate-500">
                  Belum ada berita terkait program ini.
                </p>
              )}
            </Card>
          </aside>
        </div>
      </div>
    </main>
  );
}
