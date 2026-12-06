import { Check, LayoutDashboard } from "lucide-react";

export default function WelcomeSection({ admin }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-9">
      <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-hmif-cyan/[0.09] blur-3xl" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-hmif-cyan via-hmif-teal to-hmif-teal-dark" />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-emerald-700">
            <span className="grid size-4 place-items-center rounded-full bg-emerald-100">
              <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            </span>
            Sesi administrator aktif
          </span>

          <h2 className="mt-5 font-heading text-2xl font-extrabold leading-tight tracking-tight text-hmif-navy sm:text-3xl lg:text-[34px]">
            Selamat datang,{" "}
            <span className="text-hmif-teal">{admin?.name || "Admin"}.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Kelola berita, program kerja, dan informasi organisasi HMIF UNIBA
            Surakarta melalui satu dashboard.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm">
          <LayoutDashboard
            aria-hidden="true"
            className="size-4 text-hmif-teal"
          />
          Admin workspace
        </span>
      </div>
    </section>
  );
}
