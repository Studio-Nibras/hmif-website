import { useMemo, useState } from "react";

function MemberCard({ member, divisionName }) {
  const [imageError, setImageError] = useState(false);

  const initials = member.name
    ?.split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const period =
    member.term_start && member.term_end
      ? `${member.term_start} – ${member.term_end}`
      : member.term_start || member.term_end || "";

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-hmif-cyan/40 hover:shadow-xl hover:shadow-hmif-teal/10">
      {/* Photo */}
      <div className="relative aspect-square overflow-hidden bg-hmif-teal-dark">
        {member.photo_url && !imageError ? (
          <img
            src={member.photo_url}
            alt={member.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[center_28%] transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-white/10 font-heading text-2xl font-extrabold text-white">
              {initials || "HM"}
            </span>
          </div>
        )}

        {/* Photo Decoration */}
        <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-125" />
        <div className="pointer-events-none absolute right-4 top-4 size-3 rounded-full bg-hmif-cyan shadow-[0_0_15px_rgba(34,211,238,0.6)]" />

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#082f40] via-[#082f40]/65 to-transparent" />

        {/* Member Information */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <span className="mb-2 block h-1 w-8 rounded-full bg-hmif-cyan" />

          <h3 className="line-clamp-2 font-heading text-sm font-extrabold leading-snug text-white sm:text-base">
            {member.name}
          </h3>

          {member.position && (
            <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-sky-100/80">
              {member.position}
            </p>
          )}
        </div>
      </div>

      {/* Additional Information */}
      <div className="space-y-2.5 p-3.5 sm:p-4">
        {divisionName && (
          <div className="flex items-start gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-hmif-cyan" />
            <p className="text-xs font-bold leading-5 text-hmif-teal">
              {divisionName}
            </p>
          </div>
        )}

        {period && (
          <div className="flex items-center gap-2 border-t border-slate-100 pt-2.5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="size-3.5 shrink-0 text-slate-400"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path strokeLinecap="round" d="M16 3v4M8 3v4M3 10h18" />
            </svg>

            <p className="text-[10px] font-medium text-slate-500 sm:text-xs">
              {period}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

function EmptyDivision({ divisionName }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-hmif-surface/70 px-5 py-8 text-center">
      <div className="flex size-10 items-center justify-center rounded-xl bg-hmif-teal/10">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="size-5 text-hmif-teal"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M14 3.13a4 4 0 0 1 0 7.75M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
          />
        </svg>
      </div>

      <p className="mt-3 text-sm font-bold text-hmif-navy">Belum ada anggota</p>
      <p className="mt-1 text-xs text-slate-500">
        Belum ada anggota yang ditampilkan di {divisionName}.
      </p>
    </div>
  );
}

function MemberSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white">
      <div className="aspect-square animate-pulse bg-slate-100" />
      <div className="space-y-2 p-4">
        <div className="h-3 w-3/4 animate-pulse rounded bg-slate-100" />
        <div className="h-2.5 w-1/2 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}

export default function OrganizationStructure({
  divisions = [],
  members = [],
  loading,
  error,
}) {
  const [activeDivision, setActiveDivision] = useState("all");

  const divisionMap = useMemo(
    () => new Map(divisions.map((division) => [String(division.id), division])),
    [divisions],
  );

  const sortedMembers = useMemo(() => {
    const divisionOrder = new Map(
      divisions.map((division, index) => [String(division.id), index]),
    );

    return [...members].sort((a, b) => {
      const divisionA =
        divisionOrder.get(String(a.division_id)) ?? Number.MAX_SAFE_INTEGER;
      const divisionB =
        divisionOrder.get(String(b.division_id)) ?? Number.MAX_SAFE_INTEGER;

      if (divisionA !== divisionB) return divisionA - divisionB;

      return (a.display_order ?? 0) - (b.display_order ?? 0);
    });
  }, [divisions, members]);

  const memberCountByDivision = useMemo(() => {
    const counts = new Map();

    members.forEach((member) => {
      const divisionId = String(member.division_id);
      counts.set(divisionId, (counts.get(divisionId) || 0) + 1);
    });

    return counts;
  }, [members]);

  const visibleMembers =
    activeDivision === "all"
      ? sortedMembers
      : sortedMembers.filter(
          (member) => String(member.division_id) === String(activeDivision),
        );

  const selectedDivision = divisions.find(
    (division) => String(division.id) === String(activeDivision),
  );

  return (
    <section
      id="struktur-organisasi"
      className="bg-hmif-surface px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-9 rounded-full bg-hmif-cyan" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
                Kepengurusan
              </p>
            </div>

            <h2 className="mt-5 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl">
              Orang-orang di balik HMIF.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500 sm:text-base">
            Mengenal jajaran pengurus dan anggota yang bersama-sama
            mengembangkan Himpunan Mahasiswa Informatika UNIBA Surakarta.
          </p>
        </div>

        {/* Division Tabs */}
        <div className="mb-7">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter anggota berdasarkan divisi"
          >
            <button
              type="button"
              onClick={() => setActiveDivision("all")}
              aria-pressed={activeDivision === "all"}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                activeDivision === "all"
                  ? "bg-hmif-teal text-white shadow-lg shadow-hmif-teal/15"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-hmif-teal hover:text-hmif-teal"
              }`}
            >
              Semua
            </button>

            {divisions.map((division) => (
              <button
                key={division.id}
                type="button"
                onClick={() => setActiveDivision(String(division.id))}
                aria-pressed={activeDivision === String(division.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  activeDivision === String(division.id)
                    ? "bg-hmif-teal text-white shadow-lg shadow-hmif-teal/15"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-hmif-teal hover:text-hmif-teal"
                }`}
              >
                {division.name}
                <span className="ml-2 text-xs opacity-70">
                  {memberCountByDivision.get(String(division.id)) || 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Division Heading */}
        <div className="mb-5">
          <div>
            <h3 className="font-heading text-lg font-extrabold text-hmif-navy sm:text-xl">
              {selectedDivision ? selectedDivision.name : "Semua Anggota"}
            </h3>

            <div className="mt-2 h-1 w-9 rounded-full bg-hmif-cyan" />
          </div>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <MemberSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-5 py-8 text-center">
            <p className="text-sm font-semibold text-red-600">
              Gagal memuat struktur organisasi.
            </p>
            <p className="mt-1 text-xs text-red-500">
              Silakan coba kembali beberapa saat lagi.
            </p>
          </div>
        )}

        {/* Members */}
        {!loading && !error && visibleMembers.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {visibleMembers.map((member) => {
              const division = divisionMap.get(String(member.division_id));

              return (
                <MemberCard
                  key={member.id}
                  member={member}
                  divisionName={division?.name || member.division_name}
                />
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && visibleMembers.length === 0 && (
          <EmptyDivision
            divisionName={selectedDivision?.name || "organisasi"}
          />
        )}
      </div>
    </section>
  );
}
