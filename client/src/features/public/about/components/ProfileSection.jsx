export default function ProfileSection({ settings }) {
  const title = settings?.profile_title || "Mengenal HMIF UNIBA Surakarta";

  const description =
    settings?.profile_description ||
    "HMIF UNIBA Surakarta merupakan ruang bagi mahasiswa Informatika untuk saling belajar, bertukar gagasan, dan mengembangkan potensi.";

  return (
    <section className="bg-hmif-surface px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Heading */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
              Profil Organisasi
            </p>
          </div>

          <h2 className="mt-5 max-w-xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl">
            {title}
          </h2>
        </div>

        {/* Description */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl bg-hmif-teal-dark p-7 shadow-xl shadow-hmif-teal/10 sm:p-9 lg:p-10">
            {/* Subtle Decoration */}
            <div className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full border border-white/[0.08]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-cyan">
                  Tentang HMIF
                </span>

                <span className="font-heading text-4xl font-extrabold text-white/10">
                  01
                </span>
              </div>

              <div className="mt-7 h-1 w-9 rounded-full bg-hmif-cyan" />

              <p className="mt-6 whitespace-pre-line text-sm leading-8 text-sky-50/85 sm:text-base sm:leading-9">
                {description}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="size-2 shrink-0 rounded-full bg-hmif-cyan" />

                <span className="text-xs font-bold uppercase tracking-wider text-sky-100/60">
                  Himpunan Mahasiswa Informatika
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-2 -left-2 -z-10 h-16 w-24 rounded-2xl bg-hmif-cyan/15" />
        </div>
      </div>
    </section>
  );
}
