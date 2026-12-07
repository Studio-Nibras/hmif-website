import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function AboutSection({ settings, shortProfile }) {
  const title =
    settings?.profile_title || "Lebih dari sekadar belajar teknologi.";

  const description =
    settings?.profile_description ||
    shortProfile ||
    "HMIF UNIBA Surakarta merupakan ruang bagi mahasiswa Informatika untuk saling belajar, bertukar gagasan, dan mengembangkan potensi.";

  const vision = settings?.vision?.trim() || "";
  const mission = settings?.mission?.trim() || "";

  const organizationInfo = [
    {
      number: "01",
      label: "Visi",
      content: vision,
      style: "bg-white border-slate-200/80",
    },
    {
      number: "02",
      label: "Misi",
      content: mission,
      style: "bg-[#e3f1fb] border-sky-200/70",
    },
  ].filter((item) => item.content);

  return (
    <section
      id="tentang"
      className="relative scroll-mt-10 overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Tentang Kami
              </p>
            </div>

            <h2 className="mt-6 max-w-2xl font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl lg:text-[58px]">
              {title}
            </h2>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-1.5 w-14 rounded-full bg-hmif-teal" />
              <span className="h-1.5 w-5 rounded-full bg-hmif-cyan" />
              <span className="h-1.5 w-2 rounded-full bg-sky-200" />
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 top-1 h-full w-1 rounded-full bg-gradient-to-b from-hmif-cyan to-transparent" />

            <p className="whitespace-pre-line text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
              {description}
            </p>

            <Link
              to="/tentang"
              className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-hmif-teal-dark px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-hmif-teal/15 transition hover:-translate-y-1 hover:bg-hmif-teal"
            >
              Kenali HMIF lebih lanjut
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>

        {organizationInfo.length > 0 && (
          <div className="mt-16 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-start lg:mt-20">
            {organizationInfo.map((item) => (
              <article
                key={item.number}
                className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/5 sm:p-9 ${
                  organizationInfo.length > 1 && item.number === "02"
                    ? "md:mt-10"
                    : ""
                } ${item.style}`}
              >
                <span className="pointer-events-none absolute -right-5 -top-10 font-heading text-[150px] font-extrabold leading-none text-hmif-teal/[0.045] transition duration-500 group-hover:scale-110">
                  {item.number}
                </span>

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.18em] text-hmif-teal">
                      <span className="grid size-10 place-items-center rounded-xl bg-hmif-teal-dark text-sm text-white">
                        {item.number}
                      </span>
                      {item.label}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-hmif-teal/50"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="my-7 h-px w-full bg-hmif-teal/10" />

                  <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
                    {item.content}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
