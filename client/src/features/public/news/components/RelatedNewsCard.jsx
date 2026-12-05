import { Link } from "react-router-dom";

function formatDate(value) {
  if (!value) return "Tanggal tidak tersedia";

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default function RelatedNewsCard({ article }) {
  return (
    <Link
      to={`/berita/${encodeURIComponent(article.slug)}`}
      className="group flex gap-3 rounded-xl transition hover:bg-slate-50"
    >
      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-hmif-surface">
        {article.cover_image ? (
          <img
            src={article.cover_image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-hmif-teal to-hmif-navy">
            <span className="font-heading text-2xl font-extrabold text-white/80">
              H
            </span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 py-1">
        <p className="text-[11px] font-medium text-slate-400">
          {formatDate(article.published_at)}
        </p>

        <h3 className="mt-1 line-clamp-3 text-sm font-bold leading-5 text-hmif-navy transition group-hover:text-hmif-teal">
          {article.title}
        </h3>

        {article.category_name && (
          <p className="mt-1 text-xs font-semibold text-hmif-teal">
            {article.category_name}
          </p>
        )}
      </div>
    </Link>
  );
}
