import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getPublicPrograms } from "../../programs/programsService";

export default function ProgramsSection({ homepage = false }) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getPublicPrograms(1, 3, homepage)
      .then((result) => {
        if (!active) return;
        setPrograms(result.programs || []);
      })
      .catch(() => {
        if (active) {
          setError("Program kerja belum dapat dimuat.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [homepage]);

  return (
    <section
      id="program"
      className="scroll-mt-10 bg-white px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-[1fr_0.8fr] sm:items-end sm:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Program Kerja
              </p>
            </div>

            <h2 className="mt-5 max-w-xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl">
              Bergerak lewat ide dan aksi.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500 sm:justify-self-end sm:text-base">
            Kenali berbagai program kerja HMIF UNIBA Surakarta yang telah
            dipublikasikan secara resmi.
          </p>
        </div>

        <div className="mt-12 border-t border-slate-200">
          {loading ? (
            <div className="py-14 text-center text-sm text-slate-500">
              Memuat program kerja...
            </div>
          ) : error ? (
            <div
              role="alert"
              className="py-14 text-center text-sm text-red-600"
            >
              {error}
            </div>
          ) : programs.length === 0 ? (
            <div className="py-14 text-center">
              <h3 className="font-heading text-lg font-bold text-hmif-navy">
                Belum ada program kerja
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Program kerja yang telah dipublikasikan akan tampil di sini.
              </p>
            </div>
          ) : (
            programs.map((program, index) => (
              <Link
                key={program.id}
                to={`/program-kerja/${program.slug}`}
                className="group grid gap-4 border-b border-slate-200 px-3 py-7 transition duration-300 hover:bg-hmif-surface/80 sm:grid-cols-[64px_1fr_1fr_44px] sm:items-center sm:gap-6 sm:px-5 sm:py-8"
              >
                <span className="font-heading text-sm font-extrabold tracking-wider text-hmif-teal/60 transition group-hover:text-hmif-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-heading text-lg font-extrabold text-hmif-navy transition group-hover:text-hmif-teal sm:text-xl">
                    {program.name}
                  </h3>

                  {program.period && (
                    <p className="mt-2 text-xs font-bold tracking-wide text-hmif-teal/80">
                      {program.period}
                    </p>
                  )}
                </div>

                <p className="max-w-md text-sm leading-7 text-slate-500">
                  {program.description || "Informasi program kerja HMIF."}
                </p>

                <span className="grid size-10 place-items-center rounded-full border border-slate-200 text-hmif-teal transition-colors duration-200 group-hover:border-hmif-teal group-hover:bg-hmif-teal group-hover:text-white sm:justify-self-end">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.75}
                  />
                </span>
              </Link>
            ))
          )}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            to="/program-kerja"
            className="group inline-flex items-center gap-3 rounded-xl  px-5 py-3 text-sm font-extrabold text-hmif-teal transition hover:text-hmif-teal-dark"
          >
            Lihat semua program kerja
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
