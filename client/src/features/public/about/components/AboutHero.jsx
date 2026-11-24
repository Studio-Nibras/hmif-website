import { Link } from "react-router-dom";
import heroImage from "../../../../assets/hero.webp";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-b-2xl bg-hmif-teal-dark text-white sm:rounded-b-[28px] lg:rounded-b-[36px]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(72,214,232,0.16),transparent_40%),linear-gradient(125deg,#003b4d_0%,#07536a_52%,#17364f_100%)]" />

      <div className="pointer-events-none absolute -right-32 top-0 -z-10 size-[420px] rounded-full border border-white/[0.07] sm:size-[560px]" />

      <div className="pointer-events-none absolute -right-12 top-20 -z-10 size-[320px] rounded-full border border-white/[0.07] sm:size-[440px]" />

      <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 size-80 rounded-full bg-hmif-cyan/10 blur-3xl" />

      <div className="mx-auto grid min-h-[580px] max-w-7xl items-center gap-4 px-5 pb-10 pt-24 sm:px-8 sm:pt-28 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-0 lg:py-16">
        {/* Content */}
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-hmif-cyan/25 bg-white/[0.06] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-cyan sm:text-xs">
            <span className="size-2 rounded-full bg-hmif-cyan" />
            Mengenal HMIF UNIBA
          </div>

          <h1 className="mt-7 max-w-xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[60px]">
            Lebih dari sekadar belajar teknologi.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
            Mengenal lebih dekat Himpunan Mahasiswa Informatika Universitas
            Islam Batik Surakarta, ruang untuk bertumbuh, berkolaborasi, dan
            berinovasi.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/#tentang"
              className="rounded-xl bg-hmif-cyan px-5 py-3.5 text-sm font-extrabold text-hmif-teal-dark transition hover:-translate-y-0.5 hover:bg-white"
            >
              Kenali HMIF
              <span aria-hidden="true"> →</span>
            </Link>

            <a
              href="#struktur-organisasi"
              className="rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Struktur Organisasi
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-xs text-sky-100/60">
            <span className="h-px w-9 bg-hmif-cyan" />
            Belajar bersama. Berkarya bersama.
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto flex min-h-[350px] w-full max-w-xl items-end justify-center sm:min-h-[430px] lg:min-h-[540px]">
          <div className="pointer-events-none absolute bottom-5 left-1/2 size-64 -translate-x-1/2 rounded-full bg-hmif-cyan/15 blur-3xl sm:size-80" />

          <img
            src={heroImage}
            alt="Ilustrasi mahasiswa Informatika"
            className="relative z-10 max-h-[390px] w-auto max-w-full object-contain drop-shadow-2xl sm:max-h-[470px] lg:max-h-[540px]"
          />

          {/* Floating card */}
          <div className="absolute left-0 top-10 z-20 max-w-[175px] animate-[hero-float_5s_ease-in-out_infinite] rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-xl sm:left-2 sm:top-16 sm:max-w-[190px]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-sky-100/70">
              Tentang Kami
            </p>

            <p className="mt-2 font-heading text-sm font-extrabold text-white">
              Ruang bertumbuh dan berkolaborasi
            </p>

            <div className="mt-3 flex gap-1">
              <span className="h-1.5 w-8 rounded-full bg-hmif-cyan" />
              <span className="h-1.5 w-4 rounded-full bg-white/30" />
              <span className="h-1.5 w-4 rounded-full bg-white/30" />
            </div>
          </div>

          <div className="absolute bottom-10 right-0 z-20 w-[170px] animate-[hero-float_7s_ease-in-out_infinite] rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl backdrop-blur-xl sm:right-1 sm:w-[195px] lg:bottom-16">
            <p className="text-xs font-bold text-sky-100/80">HMIF UNIBA</p>

            <p className="mt-2 font-heading text-lg font-extrabold text-white">
              Bertumbuh bersama.
            </p>

            <p className="mt-1 text-[10px] leading-5 text-sky-100/60">
              Belajar, berkarya, dan berinovasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
