export default function ProgramHeroVisual() {
  const items = [
    { number: "01", label: "Ide", description: "Gagasan dan perencanaan" },
    {
      number: "02",
      label: "Kolaborasi",
      description: "Bersama mengembangkan potensi",
    },
    { number: "03", label: "Aksi", description: "Mewujudkan program kerja" },
  ];

  return (
    <div className="relative hidden min-h-[360px] items-center justify-center lg:flex">
      <div className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />
      <div className="absolute left-1/2 top-1/2 size-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-hmif-cyan/15" />
      <div className="absolute left-1/2 top-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[28px] border-white/[0.025]" />

      <div className="absolute right-10 top-8 size-3 rounded-full bg-hmif-cyan shadow-[0_0_28px_rgba(34,211,238,0.65)]" />
      <div className="absolute bottom-8 left-10 size-2.5 rounded-full bg-orange-400" />

      <div className="relative w-full max-w-[390px] rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl shadow-black/10 backdrop-blur-md sm:p-7">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-hmif-cyan">
              HMIF UNIBA
            </p>
            <p className="mt-2 font-heading text-xl font-extrabold text-white">
              Dari ide menjadi aksi.
            </p>
          </div>

          <div className="grid size-10 place-items-center rounded-xl border border-hmif-cyan/20 bg-hmif-cyan/10 text-lg font-extrabold text-hmif-cyan">
            H
          </div>
        </div>

        <div className="relative mt-6 space-y-5">
          <div className="absolute bottom-5 left-[17px] top-5 w-px bg-gradient-to-b from-hmif-cyan/70 via-white/20 to-orange-300/70" />

          {items.map((item, index) => (
            <div key={item.number} className="relative flex items-center gap-4">
              <div
                className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full border ${
                  index === 0
                    ? "border-hmif-cyan/60 bg-hmif-cyan text-hmif-navy"
                    : "border-white/20 bg-hmif-navy text-white"
                }`}
              >
                <span className="text-[10px] font-extrabold">
                  {item.number}
                </span>
              </div>

              <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3 transition hover:border-hmif-cyan/30 hover:bg-white/[0.08]">
                <p className="font-heading text-sm font-extrabold text-white">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-sky-100/55">
                  {item.description}
                </p>
              </div>

              {index === 2 && (
                <span className="absolute -right-2 -top-2 size-2 rounded-full bg-orange-400" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100/50">
            Program Kerja HMIF
          </span>
          <span className="text-xl text-hmif-cyan">↗</span>
        </div>
      </div>
    </div>
  );
}
