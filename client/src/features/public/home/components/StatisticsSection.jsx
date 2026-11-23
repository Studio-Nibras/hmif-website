import CountUp from "./CountUp";

export default function StatisticsSection({
  memberCount,
  programCount,
  articleCount,
  articleLoading,
}) {
  const stats = [
    {
      target: memberCount,
      label: "Anggota Aktif",
      caption: "Bagian dari komunitas HMIF.",
    },
    {
      target: programCount,
      label: "Program Kerja",
      caption: "Inisiatif dan kegiatan HMIF.",
    },
    {
      target: articleCount,
      label: "Artikel Terpublikasi",
      caption: "Informasi dan cerita terbaru.",
      loading: articleLoading,
    },
  ];

  return (
    <section className="relative z-20 -mt-16 px-5 pb-16 sm:-mt-20 sm:px-8 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid min-h-[250px] gap-9 rounded-3xl border border-sky-200/70 bg-[#a9d2f4] px-6 py-9 shadow-xl shadow-hmif-navy/10 sm:px-9 sm:py-10 lg:grid-cols-[0.9fr_1.7fr] lg:items-center lg:gap-12 lg:px-12">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-hmif-teal">
              HMIF dalam angka
            </p>

            <h2 className="mt-3 max-w-sm font-heading text-2xl font-extrabold leading-snug text-hmif-navy sm:text-3xl">
              Ruang tumbuh untuk generasi digital.
            </h2>

            <p className="mt-3 max-w-sm text-xs leading-6 text-hmif-navy/70 sm:text-sm">
              Mengenal perkembangan HMIF UNIBA Surakarta melalui anggota,
              program kerja, dan berbagai publikasi.
            </p>
          </div>

          <div className="grid grid-cols-3">
            {stats.map((stat, index) => {
              const loading = stat.loading || false;
              const hasValue = typeof stat.target === "number";

              return (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center px-2 text-center sm:px-4 ${
                    index > 0 ? "border-l border-hmif-navy/15" : ""
                  }`}
                >
                  <p className="font-heading text-3xl font-extrabold tracking-tight text-hmif-navy sm:text-4xl lg:text-5xl">
                    {loading || !hasValue ? (
                      "—"
                    ) : (
                      <CountUp target={stat.target} />
                    )}
                  </p>

                  <h3 className="mt-3 text-[10px] font-extrabold leading-5 text-hmif-navy sm:text-xs">
                    {stat.label}
                  </h3>

                  <p className="mt-1 max-w-32 text-[9px] leading-4 text-hmif-navy/60 sm:text-[10px] sm:leading-5">
                    {stat.caption}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
