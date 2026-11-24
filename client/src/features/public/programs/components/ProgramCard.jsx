import { Link } from "react-router-dom";
import { Badge, Card } from "../../../../components/ui";

const statusLabels = {
  planned: "Direncanakan",
  ongoing: "Sedang Berjalan",
  completed: "Selesai",
};

const statusStyles = {
  planned: "bg-white/95 text-amber-700",
  ongoing: "bg-white/95 text-sky-700",
  completed: "bg-white/95 text-emerald-700",
};

export default function ProgramCard({ program }) {
  const statusLabel = statusLabels[program.status] || program.status;

  return (
    <Card
      as="article"
      padding="none"
      className="group overflow-hidden rounded-2xl border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/10"
    >
      <Link
        to={`/program-kerja/${encodeURIComponent(program.slug)}`}
        className="block"
        aria-label={`Lihat program ${program.name}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-hmif-navy">
          {program.cover_image ? (
            <img
              src={program.cover_image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="relative grid h-full place-items-center overflow-hidden bg-gradient-to-br from-hmif-teal to-hmif-navy">
              <div className="absolute -right-10 -top-16 size-64 rounded-full border-[35px] border-white/[0.05]" />
              <div className="absolute -bottom-20 -left-12 size-56 rounded-full border border-hmif-cyan/20" />
              <span className="relative font-heading text-7xl font-extrabold text-white/80">
                H
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-hmif-navy/65 via-transparent to-hmif-navy/10" />

          <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
            <Badge
              className={`border-0 px-3 py-1.5 font-bold shadow-sm backdrop-blur-sm ${
                statusStyles[program.status] || "bg-white/95 text-hmif-teal"
              }`}
            >
              {statusLabel}
            </Badge>

            {program.period && (
              <span className="rounded-full border border-white/20 bg-hmif-navy/35 px-3 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-md">
                {program.period}
              </span>
            )}
          </div>

          <div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs font-bold text-white/85">
            <span className="size-1.5 rounded-full bg-hmif-cyan" />
            HMIF UNIBA Surakarta
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex min-h-5 items-center justify-between gap-3">
            {program.division_name ? (
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-hmif-teal">
                {program.division_name}
              </span>
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Program Kerja
              </span>
            )}

            <span className="text-[10px] font-semibold text-slate-400">
              Detail program
            </span>
          </div>

          <h2 className="mt-4 line-clamp-2 font-heading text-xl font-extrabold leading-snug text-hmif-navy transition group-hover:text-hmif-teal sm:text-2xl">
            {program.name}
          </h2>

          <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-7 text-slate-500">
            {program.description || "Informasi program kerja HMIF."}
          </p>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <span className="text-xs font-semibold text-slate-400">
              Selengkapnya
            </span>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-hmif-surface px-4 py-2.5 text-xs font-extrabold text-hmif-teal transition duration-300 group-hover:bg-hmif-teal group-hover:text-white">
              Lihat detail
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
}
