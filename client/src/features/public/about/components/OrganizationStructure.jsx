function MemberCard({ member }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-hmif-navy/5">
      <div className="aspect-[4/3] overflow-hidden bg-hmif-surface">
        {member.photo_url ? (
          <img
            src={member.photo_url}
            alt={`Foto ${member.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-hmif-teal to-hmif-navy">
            <span className="font-heading text-5xl font-extrabold text-white">
              {member.name?.charAt(0)?.toUpperCase() || "?"}
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-heading text-base font-extrabold text-hmif-navy">
          {member.name}
        </h4>

        <p className="mt-1 text-sm font-semibold text-hmif-teal">
          {member.position}
        </p>

        {(member.term_start || member.term_end) && (
          <p className="mt-3 text-xs text-slate-400">
            Periode {member.term_start || "—"}–{member.term_end || "—"}
          </p>
        )}
      </div>
    </article>
  );
}

export default function OrganizationStructure({
  divisions,
  members,
  loading,
  error,
}) {
  return (
    <section className="bg-hmif-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
            Kepengurusan
          </p>

          <h2 className="mt-3 font-heading text-3xl font-extrabold text-hmif-navy sm:text-4xl">
            Struktur Organisasi
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Mengenal jajaran pengurus dan divisi yang membentuk organisasi HMIF
            UNIBA Surakarta.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500">
            Memuat struktur organisasi...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center text-sm text-red-700"
          >
            {error}
          </div>
        ) : divisions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="font-bold text-hmif-navy">
              Data struktur organisasi belum tersedia.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {divisions.map((division) => {
              const divisionMembers = members.filter(
                (member) => member.division_id === division.id,
              );

              return (
                <div key={division.id}>
                  <div className="mb-5 border-l-4 border-hmif-teal pl-4">
                    <h3 className="font-heading text-xl font-extrabold text-hmif-navy">
                      {division.name}
                    </h3>

                    {division.description && (
                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {division.description}
                      </p>
                    )}
                  </div>

                  {divisionMembers.length > 0 ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {divisionMembers.map((member) => (
                        <MemberCard key={member.id} member={member} />
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-6 text-sm text-slate-400">
                      Belum ada anggota aktif yang ditampilkan pada divisi ini.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
