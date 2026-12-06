import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-b-2xl bg-hmif-teal-dark text-white sm:rounded-b-[28px] lg:rounded-b-[36px]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(72,214,232,0.16),transparent_40%),linear-gradient(125deg,#003b4d_0%,#07536a_52%,#17364f_100%)]" />

      <div className="pointer-events-none absolute -right-32 top-0 -z-10 size-[420px] rounded-full border border-white/[0.07] sm:size-[560px]" />

      <div className="pointer-events-none absolute -right-12 top-20 -z-10 size-[320px] rounded-full border border-white/[0.07] sm:size-[440px]" />

      <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 size-80 rounded-full bg-hmif-cyan/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-center justify-center px-5 py-24 sm:min-h-[520px] sm:px-8 sm:py-28 lg:min-h-[560px]">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-hmif-cyan/25 bg-white/[0.06] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-cyan sm:text-xs">
            <span className="size-2 rounded-full bg-hmif-cyan" />
            Mengenal HMIF UNIBA
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:mt-7 sm:text-5xl lg:text-[60px]">
            Lebih dari sekadar belajar teknologi.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-sky-100/75 sm:mt-6 sm:text-base sm:leading-8">
            Mengenal lebih dekat Himpunan Mahasiswa Informatika Universitas
            Islam Batik Surakarta, ruang untuk bertumbuh, berkolaborasi, dan
            berinovasi.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8">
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

          <div className="mt-8 flex items-center justify-center gap-3 text-xs text-sky-100/60 sm:mt-10">
            <span className="h-px w-9 bg-hmif-cyan" />
            Belajar bersama. Berkarya bersama.
          </div>
        </div>
      </div>
    </section>
  );
}
