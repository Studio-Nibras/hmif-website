export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-hmif-teal-dark via-hmif-teal to-hmif-navy px-5 py-20 text-white sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border-[50px] border-white/[0.05]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-hmif-cyan/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-hmif-cyan">
          Tentang HMIF
        </p>

        <h1 className="mt-5 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Mengenal lebih dekat keluarga Informatika.
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-sky-100/75 sm:text-base sm:leading-8">
          Himpunan Mahasiswa Informatika Universitas Islam Batik Surakarta.
          Kenali profil, nilai, dan struktur organisasi HMIF.
        </p>
      </div>
    </section>
  );
}
