import {
  Badge,
  Button,
  Card,
  Loading,
  Select,
} from "../../../../components/ui";
import useActivityLog from "../hooks/useActivityLog";

function formatDate(date) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function formatAction(action) {
  const labels = {
    "settings.update": "Memperbarui pengaturan",
    "auth.login": "Login",
    "auth.logout": "Logout",
  };

  return labels[action] || action?.replaceAll(".", " ") || "Aktivitas";
}

function formatEntity(entityType) {
  const labels = {
    website_settings: "Pengaturan Website",
    admin: "Administrator",
  };

  return labels[entityType] || entityType || "-";
}

function getMetadataSummary(metadata) {
  if (!metadata) return "-";

  const data =
    typeof metadata === "string"
      ? (() => {
          try {
            return JSON.parse(metadata);
          } catch {
            return null;
          }
        })()
      : metadata;

  if (!data || typeof data !== "object") return "-";

  const labels = {
    email: "Email",
    groups: "Bagian",
  };

  return (
    Object.entries(data)
      .slice(0, 3)
      .map(([key, value]) => {
        const label = labels[key] || key;
        const formattedValue = Array.isArray(value)
          ? value.join(", ")
          : typeof value === "object" && value !== null
            ? JSON.stringify(value)
            : String(value);

        return `${label}: ${formattedValue}`;
      })
      .join(" • ") || "-"
  );
}

export default function ActivityLogPage() {
  const {
    activities,
    pagination,
    action,
    setAction,
    entityType,
    setEntityType,
    loading,
    error,
    setError,
    changePage,
    refresh,
  } = useActivityLog();

  return (
    <section>
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-hmif-teal">
            System Management
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-hmif-navy">
            Activity Log
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Pantau riwayat aktivitas administrator pada website HMIF UNIBA.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={refresh}
          disabled={loading}
        >
          ↻ Refresh
        </Button>
      </div>

      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <Card className="rounded-2xl p-5">
          <p className="text-sm text-slate-500">Total aktivitas</p>
          <p className="mt-2 text-2xl font-extrabold text-hmif-navy">
            {pagination.total}
          </p>
        </Card>

        <Card className="rounded-2xl p-5">
          <p className="text-sm text-slate-500">Halaman saat ini</p>
          <p className="mt-2 text-2xl font-extrabold text-hmif-navy">
            {pagination.totalPages ? pagination.page : 0}
            <span className="text-base font-semibold text-slate-400">
              {" "}
              / {pagination.totalPages}
            </span>
          </p>
        </Card>
      </div>

      <Card className="rounded-2xl p-5 sm:p-6">
        <div className="mb-5 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <Select
            value={action}
            onChange={(event) => setAction(event.target.value)}
            aria-label="Filter aktivitas"
            placeholder="Semua aktivitas"
            options={[
              { value: "auth.login", label: "Login" },
              { value: "auth.logout", label: "Logout" },
              {
                value: "settings.update",
                label: "Memperbarui pengaturan",
              },
            ]}
          />

          <Select
            value={entityType}
            onChange={(event) => setEntityType(event.target.value)}
            aria-label="Filter entitas"
            placeholder="Semua entitas"
            options={[
              { value: "admin", label: "Administrator" },
              {
                value: "website_settings",
                label: "Pengaturan Website",
              },
            ]}
          />

          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setAction("");
              setEntityType("");
            }}
            className="text-slate-500"
          >
            Reset Filter
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <span>{error}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setError("")}
              aria-label="Tutup pesan"
            >
              ×
            </Button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                <th className="px-3 py-4 font-bold">Administrator</th>
                <th className="px-3 py-4 font-bold">Aktivitas</th>
                <th className="px-3 py-4 font-bold">Entitas</th>
                <th className="px-3 py-4 font-bold">Detail</th>
                <th className="px-3 py-4 font-bold">Waktu</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-3 py-14 text-center">
                    <Loading
                      size="sm"
                      label="Memuat aktivitas..."
                      className="justify-center py-0"
                    />
                  </td>
                </tr>
              ) : activities.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-3 py-14 text-center">
                    <p className="font-bold text-hmif-navy">
                      Belum ada aktivitas
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Riwayat aktivitas administrator akan muncul di sini.
                    </p>
                  </td>
                </tr>
              ) : (
                activities.map((activity) => (
                  <tr
                    key={activity.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="px-3 py-4">
                      <p className="text-sm font-bold text-hmif-navy">
                        {activity.admin_name || "Administrator"}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        ID: {activity.admin_id ?? "-"}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      <Badge variant="primary">
                        {formatAction(activity.action)}
                      </Badge>
                    </td>

                    <td className="px-3 py-4 text-sm text-slate-600">
                      <p>{formatEntity(activity.entity_type)}</p>
                      {activity.entity_id && (
                        <p className="mt-1 text-xs text-slate-400">
                          ID: {activity.entity_id}
                        </p>
                      )}
                    </td>

                    <td className="max-w-xs px-3 py-4 text-xs leading-5 text-slate-500">
                      <p className="break-words">
                        {getMetadataSummary(activity.metadata)}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                      {formatDate(activity.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Menampilkan {activities.length} dari {pagination.total} aktivitas
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              disabled={pagination.page <= 1 || loading}
              onClick={() => changePage(pagination.page - 1)}
              variant="secondary"
              size="sm"
              className="rounded-lg text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </Button>

            <span className="px-2 text-sm text-slate-500">
              {pagination.page} / {Math.max(1, pagination.totalPages)}
            </span>

            <Button
              type="button"
              disabled={pagination.page >= pagination.totalPages || loading}
              onClick={() => changePage(pagination.page + 1)}
              variant="secondary"
              size="sm"
              className="rounded-lg text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
