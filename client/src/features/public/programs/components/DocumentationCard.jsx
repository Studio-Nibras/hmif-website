import { Link } from "react-router-dom";
import { Card } from "../../../../components/ui";
import formatDate from "../utils/formatDate";

export default function DocumentationCard({ article }) {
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
