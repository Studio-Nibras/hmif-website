const items = [
  { number: "01", label: "Ide", description: "Gagasan dan perencanaan" },
  {
    number: "02",
    label: "Kolaborasi",
    description: "Bersama mengembangkan potensi",
  },
  { number: "03", label: "Aksi", description: "Mewujudkan program kerja" },
];

export default function ProgramHeroVisual() {
  return (
    <div className="relative mt-11 w-full max-w-3xl sm:mt-14">
      <div
        aria-hidden="true"
        className="absolute left-[16.7%] right-[16.7%] top-5 h-px bg-gradient-to-r from-hmif-cyan/20 via-hmif-cyan/60 to-hmif-cyan/20"
      />

      <ol
        aria-label="Tahapan program kerja"
        className="relative grid grid-cols-3 gap-3 sm:gap-6"
      >
        {items.map((item) => (
          <li
            key={item.number}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <span className="grid size-10 place-items-center rounded-full border border-hmif-cyan/30 bg-hmif-teal-dark text-[10px] font-extrabold text-hmif-cyan shadow-[0_0_20px_rgba(34,211,238,0.08)]">
              {item.number}
            </span>
            <span className="mt-3 font-heading text-sm font-extrabold text-white sm:text-base">
              {item.label}
            </span>
            <span className="mt-1 hidden text-xs leading-5 text-sky-100/55 sm:block">
              {item.description}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
