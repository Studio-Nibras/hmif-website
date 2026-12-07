export default function VisionMissionSection({ settings }) {
  const vision = settings?.vision?.trim() || "";
  const mission = settings?.mission?.trim() || "";

  if (!vision && !mission) return null;

  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Arah Organisasi
              </p>
            </div>

            <h2 className="mt-5 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl">
              Visi dan Misi
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500 sm:text-base">
            Landasan dan tujuan yang menjadi arah gerak organisasi HMIF dalam
            membangun lingkungan yang kolaboratif dan inovatif.
          </p>
        </div>

        {/* Vision & Mission */}
        <div
          className={`grid gap-5 md:items-start ${
            vision && mission ? "md:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-1"
          }`}
        >
          {/* Vision */}
          {vision && (
            <article className="group relative isolate overflow-hidden rounded-2xl bg-hmif-teal-dark p-7 text-white shadow-xl shadow-hmif-teal/10 sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 -z-10 size-64 rounded-full border border-white/[0.08] transition-transform duration-700 group-hover:scale-110" />

              <div className="pointer-events-none absolute -right-8 -top-8 -z-10 size-40 rounded-full border border-white/[0.08]" />

              <div className="flex items-center justify-between">
                <span className="rounded-lg border border-hmif-cyan/20 bg-hmif-cyan/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-hmif-cyan">
                  Our Vision
                </span>

                <span className="font-heading text-4xl font-extrabold text-white/10 sm:text-5xl">
                  01
                </span>
              </div>

              <div className="mt-10 sm:mt-12">
                <h3 className="font-heading text-2xl font-extrabold sm:text-3xl">
                  Visi
                </h3>

                <div className="mt-4 h-1 w-9 rounded-full bg-hmif-cyan" />

                <p className="mt-7 whitespace-pre-line text-sm leading-8 text-sky-50/85 sm:text-base sm:leading-9">
                  {vision}
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-5 sm:mt-12">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-100/50">
                  Himpunan Mahasiswa Informatika
                </p>
              </div>
            </article>
          )}

          {/* Mission */}
          {mission && (
            <article
              className={`group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-hmif-surface p-7 transition-colors duration-300 hover:border-hmif-cyan/40 sm:p-9 lg:p-10 ${
                vision ? "md:mt-10" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-hmif-teal/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-hmif-teal">
                  Our Mission
                </span>

                <span className="font-heading text-4xl font-extrabold text-hmif-teal/10 sm:text-5xl">
                  02
                </span>
              </div>

              <div className="mt-10 sm:mt-12">
                <h3 className="font-heading text-2xl font-extrabold text-hmif-navy sm:text-3xl">
                  Misi
                </h3>

                <div className="mt-4 h-1 w-9 rounded-full bg-hmif-cyan" />

                <p className="mt-7 whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base sm:leading-9">
                  {mission}
                </p>
              </div>

              <div className="mt-10 border-t border-slate-200 pt-5 sm:mt-12">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Himpunan Mahasiswa Informatika
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
