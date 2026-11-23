import { Link } from "react-router-dom";
import { Badge, Card, Loading } from "../../../../components/ui";

function NewsPlaceholder() {
  return (
    <div className="relative grid h-full place-items-center overflow-hidden bg-gradient-to-br from-hmif-teal-dark via-hmif-teal to-hmif-navy">
      <div className="absolute -right-12 -top-16 size-64 rounded-full border border-white/10" />
      <div className="absolute -right-2 -top-6 size-44 rounded-full border border-white/10" />
      <div className="absolute -bottom-24 -left-12 size-56 rounded-full bg-hmif-cyan/10 blur-2xl" />

      <div className="relative grid size-24 place-items-center rounded-3xl border border-white/15 bg-white/[0.07] shadow-2xl backdrop-blur-sm">
        <span className="font-heading text-5xl font-extrabold tracking-tighter text-white">
          H
        </span>
      </div>

      <div className="absolute bottom-5 left-6 flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-hmif-cyan" />
        <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-white/60">
          HMIF UNIBA SURAKARTA
        </span>
      </div>
    </div>
  );
}

export default function NewsSection({ articles, loading, error }) {
  return (
    <section
      id="berita"
      className="scroll-mt-10 bg-hmif-surface px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Kabar Terbaru
              </p>
            </div>

            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-hmif-navy sm:text-4xl lg:text-5xl">
              Cerita dari HMIF.
            </h2>
          </div>

          <Link
            to="/berita"
            className="group inline-flex items-center gap-2 text-sm font-extrabold text-hmif-teal transition hover:text-hmif-teal-dark"
          >
            Semua berita
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {loading ? (
          <div className="mt-10">
            <Loading label="Memuat berita terbaru..." />
          </div>
        ) : error ? (
          <p role="alert" className="py-12 text-sm text-red-600">
            {error}
          </p>
        ) : articles.length === 0 ? (
          <Card className="mt-10 rounded-2xl border-dashed border-slate-300 bg-white px-8 py-10 text-sm text-slate-500">
            Berita yang telah dipublikasikan akan tampil di sini.
          </Card>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <Card
                key={article.id}
                as="article"
                padding="none"
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-xl hover:shadow-hmif-navy/10"
              >
                <Link
                  to={`/berita/${encodeURIComponent(article.slug)}`}
                  className="block h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    {article.cover_image ? (
                      <img
                        src={article.cover_image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <NewsPlaceholder />
                    )}
                  </div>

                  <div className="p-6">
                    <Badge className="bg-hmif-surface px-3 py-1 text-[10px] font-extrabold tracking-wide text-hmif-teal">
                      {article.category_name}
                    </Badge>

                    <h3 className="mt-4 line-clamp-2 font-heading text-lg font-extrabold leading-snug text-hmif-navy transition-colors group-hover:text-hmif-teal sm:text-xl">
                      {article.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                      {article.excerpt}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs font-extrabold text-hmif-teal">
                      Baca selengkapnya
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
