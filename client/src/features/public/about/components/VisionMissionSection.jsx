export default function VisionMissionSection({ settings }) {
  const vision = settings?.vision?.trim() || "";
  const mission = settings?.mission?.trim() || "";

  if (!vision && !mission) return null;

  const items = [
    { title: "Visi", content: vision },
    { title: "Misi", content: mission },
  ].filter((item) => item.content);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
            Arah Organisasi
          </p>

          <h2 className="mt-3 font-heading text-3xl font-extrabold text-hmif-navy sm:text-4xl">
            Visi dan Misi
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Landasan dan tujuan yang menjadi arah gerak organisasi HMIF.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-hmif-surface p-6 sm:p-8"
            >
              <span className="inline-flex rounded-lg bg-hmif-teal/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-hmif-teal">
                {item.title}
              </span>

              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-slate-600">
                {item.content}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
