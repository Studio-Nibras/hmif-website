import { Link } from "react-router-dom";

const statusLabels = {
  planned: "Direncanakan",
  ongoing: "Sedang Berjalan",
  completed: "Selesai",
};

export default function RelatedProgramCard({ program }) {
  return (
    <Link
      to={`/program-kerja/${encodeURIComponent(program.slug)}`}
      className="group flex gap-3 rounded-xl transition hover:bg-slate-50"
    >
      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-hmif-surface">
        {program.cover_image ? (
          <img
            src={program.cover_image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-hmif-teal to-hmif-navy">
            <span className="font-heading text-xl font-extrabold text-white/80">
              H
            </span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 py-1">
        <h3 className="line-clamp-2 text-sm font-bold leading-5 text-hmif-navy transition group-hover:text-hmif-teal">
          {program.name}
        </h3>

        <p className="mt-1 text-xs font-medium text-slate-400">
          {statusLabels[program.status] || program.status || program.period}
        </p>
      </div>
    </Link>
  );
}
