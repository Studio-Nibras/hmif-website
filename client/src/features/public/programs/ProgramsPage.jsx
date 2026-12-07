import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Loading } from "../../../components/ui";
import usePublicSettings from "../settings/usePublicSettings";
import ProgramCard from "./components/ProgramCard";
import SectionHeading from "./components/SectionHeading";
import DocumentationCard from "./components/DocumentationCard";
import ProgramHeroVisual from "./components/ProgramHeroVisual";
import ProgramsContactSection from "./components/ProgramsContactSection";
import {
  getPublicProgramDocumentation,
  getPublicProgramPageContent,
  getPublicPrograms,
} from "./programsService";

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
      <section className="relative isolate overflow-hidden rounded-b-2xl bg-hmif-teal-dark text-white sm:rounded-b-[28px] lg:rounded-b-[36px]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(72,214,232,0.16),transparent_40%),linear-gradient(125deg,#003b4d_0%,#07536a_52%,#17364f_100%)]" />
        <div className="pointer-events-none absolute -right-32 -top-36 -z-10 size-[520px] rounded-full border border-white/[0.06] sm:size-[640px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 size-[420px] -translate-x-1/2 rounded-full bg-hmif-cyan/10 blur-3xl" />

        <div className="relative mx-auto flex min-h-[690px] max-w-7xl flex-col items-center justify-center px-5 pb-14 pt-22 text-center sm:px-8 lg:min-h-[730px] lg:pb-16 lg:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-hmif-cyan/25 bg-white/[0.06] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-hmif-cyan sm:text-xs">
            <span className="size-2 rounded-full bg-hmif-cyan" />
            Program Kerja HMIF
          </div>

          <h1 className="mt-7 max-w-4xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {introTitle}
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
            {introDescription}
          </p>

          <a
            href="#daftar-program-kerja"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-hmif-cyan px-5 py-3.5 text-sm font-extrabold text-hmif-teal-dark transition-colors hover:bg-white"
          >
            Lihat program kerja
            <span aria-hidden="true">↓</span>
          </a>

          <ProgramHeroVisual />
        </div>
      </section>

      {/* Daftar Program Kerja */}
      <section
        id="daftar-program-kerja"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
      >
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

      <ProgramsContactSection />
    </main>
  );
}
