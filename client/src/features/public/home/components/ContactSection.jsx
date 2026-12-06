import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="kontak"
      className="scroll-mt-10 bg-hmif-surface px-5 pb-20 sm:px-8 sm:pb-28"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-hmif-teal-dark via-hmif-teal to-[#16465e] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <div className="pointer-events-none absolute -right-20 -top-36 size-[420px] rounded-full border border-white/[0.08] sm:size-[540px]" />
        <div className="pointer-events-none absolute -right-5 -top-20 size-[300px] rounded-full border border-white/[0.08] sm:size-[410px]" />
        <div className="pointer-events-none absolute -bottom-32 right-20 size-72 rounded-full bg-hmif-cyan/10 blur-3xl" />

        <div className="relative z-10 grid gap-9 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-cyan">
                Mari Terhubung
              </p>
            </div>

            <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
              Punya ide? Mari bertumbuh bersama.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
              Ikuti informasi dan publikasi terbaru dari HMIF UNIBA Surakarta.
              Mari menjadi bagian dari perjalanan dan perkembangan kami.
            </p>
          </div>

          <div className="sm:justify-self-end">
            <Link
              to="/berita"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-hmif-teal-dark shadow-xl shadow-black/10 transition-colors duration-200 hover:bg-hmif-cyan"
            >
              Jelajahi berita
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
