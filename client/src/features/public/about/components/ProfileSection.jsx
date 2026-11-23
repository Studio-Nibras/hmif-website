export default function ProfileSection({ settings }) {
  const title = settings?.profile_title || "Mengenal HMIF UNIBA Surakarta";

  const description =
    settings?.profile_description ||
    "HMIF UNIBA Surakarta merupakan ruang bagi mahasiswa Informatika untuk saling belajar, bertukar gagasan, dan mengembangkan potensi.";

  return (
    <section className="bg-hmif-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
            Profil Organisasi
          </p>

          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-hmif-navy sm:text-4xl">
            {title}
          </h2>
        </div>

        <div>
          <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
