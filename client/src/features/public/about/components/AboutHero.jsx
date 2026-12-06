import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Lightbulb,
  UsersRound,
} from "lucide-react";

const values = [
  { icon: BookOpen, label: "Belajar bersama" },
  { icon: UsersRound, label: "Berkolaborasi" },
  { icon: Lightbulb, label: "Berinovasi" },
];

export default function AboutHero() {
  return (
    <section className="relative isolate min-h-[690px] overflow-hidden rounded-b-2xl bg-hmif-teal-dark text-white sm:rounded-b-[28px] lg:min-h-[730px] lg:rounded-b-[36px]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(72,214,232,0.16),transparent_40%),linear-gradient(125deg,#003b4d_0%,#07536a_52%,#17364f_100%)]" />

      <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[420px] rounded-full border border-white/[0.07] sm:size-[560px]" />

      <div className="pointer-events-none absolute -right-12 -top-12 -z-10 size-[320px] rounded-full border border-white/[0.07] sm:size-[440px]" />

      <div className="pointer-events-none absolute -bottom-36 left-1/2 -z-10 size-[420px] -translate-x-1/2 rounded-full bg-hmif-cyan/10 blur-3xl" />
      {/*
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[12%] -z-10 -translate-x-1/2 font-heading text-[220px] font-black leading-none tracking-tighter text-white/[0.025] sm:text-[320px] lg:text-[380px]"
      >
        HMIF
      </div> */}

      <div className="mx-auto flex min-h-[690px] max-w-7xl flex-col items-center justify-center px-5 pb-14 pt-22 text-center sm:px-8 lg:min-h-[730px] lg:pb-16 lg:pt-28">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-hmif-cyan/25 bg-white/[0.06] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-cyan sm:text-xs">
            <span className="size-2 rounded-full bg-hmif-cyan" />
            Mengenal HMIF UNIBA
          </div>

          <h1 className="mx-auto mt-7 max-w-4xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
            Lebih dari sekadar belajar{" "}
            <span className="text-hmif-cyan">teknologi.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
            Mengenal lebih dekat Himpunan Mahasiswa Informatika Universitas
            Islam Batik Surakarta, ruang untuk bertumbuh, berkolaborasi, dan
            berinovasi.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/#tentang"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-hmif-cyan px-5 py-3.5 text-sm font-extrabold text-hmif-teal-dark transition-colors hover:bg-white"
            >
              Kenali HMIF
              <ArrowRight
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.75}
              />
            </Link>

            <a
              href="#struktur-organisasi"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Struktur Organisasi
              <ArrowDown
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-3">
          {values.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs font-bold text-sky-100/80"
            >
              <Icon aria-hidden="true" className="size-4 text-hmif-cyan" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
