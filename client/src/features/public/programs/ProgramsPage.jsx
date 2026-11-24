import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Loading } from "../../../components/ui";
import usePublicSettings from "../settings/usePublicSettings";
import ProgramCard from "./components/ProgramCard";
import {
  getPublicProgramDocumentation,
  getPublicProgramPageContent,
  getPublicPrograms,
} from "./programsService";

function formatDate(value) {
  if (!value) return "Tanggal tidak tersedia";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  titleClassName = "",
}) {
  return (
    <div className={className}>
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
        {eyebrow}
      </p>

      <div className="mt-3 h-1 w-10 rounded-full bg-hmif-cyan" />

      <h2
        className={`mt-4 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-4xl ${titleClassName}`}
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function DocumentationCard({ article }) {
  return (
    <Card
      as="article"
      padding="none"
      className="group overflow-hidden rounded-2xl border-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/5"
    >
      <Link
        to={`/berita/${encodeURIComponent(article.slug)}`}
        className="block"
        aria-label={`Baca dokumentasi ${article.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-hmif-surface">
          {article.cover_image ? (
            <img
              src={article.cover_image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-hmif-teal to-hmif-navy">
              <span className="font-heading text-5xl font-extrabold text-white/80">
                H
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-hmif-navy/20 via-transparent to-transparent" />
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-hmif-surface px-3 py-1.5 font-bold text-hmif-teal">
              {article.category_name}
            </span>

            <span className="text-slate-400">
              {formatDate(article.published_at)}
            </span>
          </div>

          <h3 className="mt-4 line-clamp-2 font-heading text-lg font-extrabold leading-snug text-hmif-navy transition group-hover:text-hmif-teal">
            {article.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
            {article.excerpt ||
              "Lihat informasi selengkapnya mengenai kegiatan ini."}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-hmif-teal transition group-hover:gap-3">
            Lihat dokumentasi
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Card>
  );
}

function ProgramHeroVisual() {
  const items = [
    { number: "01", label: "Ide", description: "Gagasan dan perencanaan" },
    {
      number: "02",
      label: "Kolaborasi",
      description: "Bersama mengembangkan potensi",
    },
    { number: "03", label: "Aksi", description: "Mewujudkan program kerja" },
  ];

  return (
    <div className="relative hidden min-h-[360px] items-center justify-center lg:flex">
      <div className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />
      <div className="absolute left-1/2 top-1/2 size-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-hmif-cyan/15" />
      <div className="absolute left-1/2 top-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[28px] border-white/[0.025]" />

      <div className="absolute right-10 top-8 size-3 rounded-full bg-hmif-cyan shadow-[0_0_28px_rgba(34,211,238,0.65)]" />
      <div className="absolute bottom-8 left-10 size-2.5 rounded-full bg-orange-400" />

      <div className="relative w-full max-w-[390px] rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl shadow-black/10 backdrop-blur-md sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-hmif-cyan">
              HMIF UNIBA
            </p>
            <p className="mt-2 font-heading text-xl font-extrabold text-white">
              Dari ide menjadi aksi.
            </p>
          </div>

          <div className="grid size-10 place-items-center rounded-xl border border-hmif-cyan/20 bg-hmif-cyan/10 text-lg font-extrabold text-hmif-cyan">
            H
          </div>
        </div>

        <div className="relative mt-6 space-y-5">
          <div className="absolute bottom-5 left-[17px] top-5 w-px bg-gradient-to-b from-hmif-cyan/70 via-white/20 to-orange-300/70" />

          {items.map((item, index) => (
            <div key={item.number} className="relative flex items-center gap-4">
              <div
                className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full border ${
                  index === 0
                    ? "border-hmif-cyan/60 bg-hmif-cyan text-hmif-navy"
                    : "border-white/20 bg-hmif-navy text-white"
                }`}
              >
                <span className="text-[10px] font-extrabold">
                  {item.number}
                </span>
              </div>

              <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3 transition hover:border-hmif-cyan/30 hover:bg-white/[0.08]">
                <p className="font-heading text-sm font-extrabold text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-sky-100/55">
                  {item.description}
                </p>
              </div>

              {index === 2 && (
                <span className="absolute -right-2 -top-2 size-2 rounded-full bg-orange-400" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100/50">
            Program Kerja HMIF
          </span>
          <span className="text-xl text-hmif-cyan">↗</span>
        </div>
      </div>
    </div>
  );
}

export default function ProgramsPage() {
  const { settings } = usePublicSettings();
  const programSettings = settings?.programs || {};

  const introTitle =
    programSettings.intro_title || "Ide yang diwujudkan menjadi aksi.";

  const introDescription =
    programSettings.intro_description ||
    "Kenali berbagai program kerja Himpunan Mahasiswa Informatika UNIBA Surakarta beserta tujuan dan pelaksanaannya.";

  const listTitle = programSettings.list_title || "Daftar program kerja";

  const listDescription =
    programSettings.list_description ||
    "Informasi program kerja yang telah dipublikasikan secara resmi oleh HMIF UNIBA Surakarta.";

  const [programs, setPrograms] = useState([]);
  const [steps, setSteps] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [documentation, setDocumentation] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loadedPage, setLoadedPage] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [documentationRetry, setDocumentationRetry] = useState(0);
  const [documentationLoading, setDocumentationLoading] = useState(true);
  const [documentationError, setDocumentationError] = useState("");
  const [error, setError] = useState("");

  const loading = loadedPage !== page;

  useEffect(() => {
    let active = true;

    getPublicPrograms(page)
      .then((result) => {
        if (!active) return;

        setPrograms(result.programs || []);
        setPagination(result.pagination || null);
        setError("");
        setLoadedPage(page);
      })
      .catch(() => {
        if (!active) return;

        setError("Program kerja belum dapat dimuat. Silakan coba lagi.");
        setLoadedPage(page);
      });

    return () => {
      active = false;
    };
  }, [page, retryCount]);

  useEffect(() => {
    let active = true;

    getPublicProgramPageContent()
      .then((result) => {
        if (!active) return;

        setSteps(result.steps || []);
        setFaqs(result.faqs || []);
      })
      .catch((error) => {
        console.error("Gagal memuat konten halaman program kerja:", error);

        if (active) {
          setSteps([]);
          setFaqs([]);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    getPublicProgramDocumentation(6)
      .then((result) => {
        if (!active) return;

        setDocumentation(result.articles || []);
        setDocumentationError("");
      })
      .catch(() => {
        if (!active) return;

        setDocumentation([]);
        setDocumentationError(
          "Dokumentasi kegiatan belum dapat dimuat. Silakan coba lagi.",
        );
      })
      .finally(() => {
        if (active) {
          setDocumentationLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [documentationRetry]);

  return (
    <main className="min-h-screen bg-hmif-surface">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-hmif-teal-dark via-hmif-teal to-hmif-navy px-5 py-20 text-white sm:px-8 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute -right-36 -top-44 size-[34rem] rounded-full border-[5rem] border-white/[0.035]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 size-[32rem] rounded-full bg-hmif-cyan/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 top-1/3 size-64 rounded-full border border-white/[0.05]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-hmif-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.23em] text-sky-100/80">
                Program Kerja HMIF
              </p>
            </div>

            <h1 className="mt-7 max-w-3xl font-heading text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {introTitle}
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
              {introDescription}
            </p>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-hmif-cyan" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-100/60">
                HMIF UNIBA Surakarta
              </span>
            </div>
          </div>

          <ProgramHeroVisual />
        </div>
      </section>

      {/* Daftar Program Kerja */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">
          <SectionHeading
            eyebrow="Kegiatan dan pengembangan"
            title={listTitle}
          />

          <p className="max-w-lg text-sm leading-7 text-slate-500 md:justify-self-end">
            {listDescription}
          </p>
        </div>

        {loading ? (
          <Card className="grid min-h-64 place-items-center rounded-2xl">
            <Loading label="Memuat program kerja..." />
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
              onClick={() => {
                setLoadedPage(null);
                setRetryCount((current) => current + 1);
              }}
              className="ml-2 text-red-700 underline"
            >
              Coba lagi
            </Button>
          </Card>
        ) : programs.length === 0 ? (
          <Card className="rounded-2xl border-dashed border-slate-300 px-6 py-20 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-white text-2xl font-extrabold text-hmif-teal shadow-sm">
              H
            </div>

            <h3 className="mt-5 font-heading text-xl font-extrabold text-hmif-navy">
              Belum ada program kerja
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
              Program kerja yang telah dipublikasikan akan tampil di halaman
              ini.
            </p>
          </Card>
        ) : (
          <>
            <div className="grid gap-7 md:grid-cols-2 lg:gap-8">
              {programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>

            {pagination && pagination.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <Button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  variant="secondary"
                  className="text-hmif-teal disabled:opacity-40"
                >
                  ← Sebelumnya
                </Button>

                <span className="text-sm font-semibold tabular-nums text-slate-500">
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

      {/* Dokumentasi Kegiatan */}
      <section className="relative isolate overflow-hidden border-t border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-32 top-0 -z-10 size-80 rounded-full bg-hmif-surface/80 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              className="max-w-2xl"
              eyebrow="Rekam jejak kegiatan"
              title="Dokumentasi Kegiatan"
              description="Lihat cerita dan dokumentasi kegiatan yang berkaitan dengan program kerja HMIF UNIBA Surakarta."
            />

            <Link
              to="/berita"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-hmif-teal transition hover:gap-3 hover:text-hmif-teal-dark"
            >
              Lihat semua berita <span aria-hidden="true">→</span>
            </Link>
          </div>

          {documentationLoading ? (
            <Card className="grid min-h-56 place-items-center rounded-2xl">
              <Loading label="Memuat dokumentasi kegiatan..." />
            </Card>
          ) : documentationError ? (
            <Card
              role="alert"
              className="rounded-2xl border-red-200 p-8 text-center text-sm text-red-700"
            >
              {documentationError}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setDocumentationRetry((current) => current + 1)}
                className="ml-2 text-red-700 underline"
              >
                Coba lagi
              </Button>
            </Card>
          ) : documentation.length === 0 ? (
            <Card className="rounded-2xl border-dashed border-slate-300 px-6 py-16 text-center">
              <h3 className="font-heading text-lg font-extrabold text-hmif-navy">
                Belum ada dokumentasi kegiatan
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                Dokumentasi kegiatan yang telah dipublikasikan dan dihubungkan
                dengan program kerja akan tampil di bagian ini.
              </p>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {documentation.map((article) => (
                <DocumentationCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Tahapan Program Kerja */}
      {steps.length > 0 && (
        <section className="border-t border-slate-200 bg-hmif-surface px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              className="max-w-2xl"
              eyebrow="Proses dan pelaksanaan"
              title="Tahapan Program Kerja"
              description="Setiap program kerja melalui tahapan yang dikelola secara terarah untuk mendukung pelaksanaannya."
            />

            <div className="relative mt-14">
              <div className="absolute bottom-8 left-[19px] top-8 w-px bg-hmif-teal/15 sm:left-[23px]" />

              <div className="space-y-8">
                {steps.map((step, index) => (
                  <article
                    key={step.id}
                    className="relative flex gap-5 sm:gap-8"
                  >
                    <div className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-4 border-hmif-surface bg-hmif-teal text-sm font-extrabold text-white shadow-md shadow-hmif-teal/15 sm:size-12">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-hmif-teal/25 hover:shadow-lg hover:shadow-hmif-navy/5 sm:p-7">
                      <div className="mb-4 h-1 w-10 rounded-full bg-hmif-cyan" />

                      <h3 className="font-heading text-lg font-extrabold text-hmif-navy sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Program Kerja */}
      {faqs.length > 0 && (
        <section className="relative isolate overflow-hidden border-t border-slate-200 bg-hmif-surface px-5 py-20 sm:px-8 sm:py-24">
          <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 size-96 rounded-full bg-white/70 blur-3xl" />

          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="relative">
              <div className="pointer-events-none absolute -left-5 -top-7 size-20 rounded-full border border-hmif-teal/10" />

              <SectionHeading
                eyebrow="Pertanyaan umum"
                title="Hal yang sering ditanyakan."
                description="Temukan jawaban atas beberapa pertanyaan mengenai program kerja HMIF UNIBA Surakarta."
              />

              <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-hmif-teal/10 bg-white/70 px-4 py-3">
                <span className="grid size-8 place-items-center rounded-lg bg-hmif-teal text-sm font-extrabold text-white">
                  ?
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Informasi seputar program kerja HMIF
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.id}
                  className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 open:border-hmif-teal/30 open:shadow-md open:shadow-hmif-navy/5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                    <div className="flex min-w-0 items-start gap-4">
                      <span className="mt-0.5 text-xs font-extrabold tabular-nums text-hmif-cyan">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-heading text-base font-bold leading-7 text-hmif-navy sm:text-lg">
                        {faq.question}
                      </span>
                    </div>

                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-hmif-surface text-lg font-semibold text-hmif-teal transition duration-300 group-open:rotate-45 group-open:bg-hmif-teal group-open:text-white">
                      +
                    </span>
                  </summary>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <div className="ml-7 border-t border-slate-100 pt-4">
                      <p className="text-sm leading-7 text-slate-500">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
