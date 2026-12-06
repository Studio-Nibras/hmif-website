import { useEffect, useState } from "react";
import {
  Activity,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Settings2,
  Trash2,
} from "lucide-react";
import { Button, Card, Loading } from "../../../../components/ui";
import { getActivityLogs } from "../../activity-log/services/activityLogService";

const actionLabels = {
  "auth.login": "Masuk ke dashboard",
  "auth.logout": "Keluar dari dashboard",
  "settings.update": "Memperbarui pengaturan website",
};

const actionIcons = {
  "auth.login": LogIn,
  "auth.logout": LogOut,
  "settings.update": Settings2,
};

const entityLabels = {
  admin: "Akun administrator",
  website_settings: "Pengaturan website",
  program_page_steps: "Tahapan program kerja",
  program_page_faqs: "FAQ program kerja",
  program_page_step: "Langkah program kerja",
  program_page_faq: "FAQ program kerja",
};

function getActivityLabel(action) {
  if (actionLabels[action]) return actionLabels[action];

  const [entity, operation] = action?.split(".") || [];
  const entityLabel =
    entityLabels[entity] || entity?.replaceAll("_", " ");
  const operationLabels = {
    create: "Menambahkan",
    update: "Memperbarui",
    delete: "Menghapus",
  };

  if (entityLabel && operationLabels[operation]) {
    return `${operationLabels[operation]} ${entityLabel}`;
  }

  return action?.replace(/[._]/g, " ") || "Aktivitas administrator";
}

function getActivityIcon(action) {
  if (actionIcons[action]) return actionIcons[action];
  if (action?.endsWith(".create")) return Plus;
  if (action?.endsWith(".update")) return Pencil;
  if (action?.endsWith(".delete")) return Trash2;
  return Activity;
}

function formatTimestamp(value) {
  const date = new Date(value);

  if (!value || Number.isNaN(date.getTime())) {
    return "Waktu tidak tersedia";
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function RecentAdminActivity() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadActivities() {
      setLoading(true);
      setError("");

      try {
        const result = await getActivityLogs({ page: 1, limit: 5 });

        if (active) {
          setActivities(result.data || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Gagal memuat aktivitas administrator.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadActivities();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  return (
    <Card
      as="section"
      className="rounded-3xl border-slate-200/80 p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-base font-extrabold text-hmif-navy">
            Aktivitas admin terbaru
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Perubahan terakhir yang tercatat di dashboard.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setRefreshKey((current) => current + 1)}
          disabled={loading}
          aria-label="Muat ulang aktivitas"
          title="Muat ulang aktivitas"
          className="size-9 shrink-0 rounded-xl px-0 text-slate-500"
        >
          <RefreshCw
            aria-hidden="true"
            className={`size-4 ${loading ? "animate-spin" : ""}`}
          />
        </Button>
      </div>

      {loading ? (
        <div className="flex min-h-48 items-center justify-center">
          <Loading label="Memuat aktivitas admin..." />
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-5 text-center"
        >
          <p className="text-sm text-red-700">{error}</p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => setRefreshKey((current) => current + 1)}
          >
            Coba lagi
          </Button>
        </div>
      ) : activities.length === 0 ? (
        <div className="mt-5 grid min-h-48 place-items-center rounded-2xl bg-slate-50 px-5 text-center">
          <p className="text-sm text-slate-500">
            Belum ada aktivitas administrator yang tercatat.
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {activities.map((item) => {
            const Icon = getActivityIcon(item.action);
            const entityLabel = item.entity_type
              ? entityLabels[item.entity_type] ||
                item.entity_type.replaceAll("_", " ")
              : "";

            return (
              <li
                key={item.id}
                className="flex flex-col gap-3 py-4 first:pt-2 last:pb-1 sm:flex-row sm:items-center"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-hmif-teal/5 text-hmif-teal">
                  <Icon aria-hidden="true" className="size-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-hmif-navy">
                    {getActivityLabel(item.action)}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {item.admin_name || "Administrator"}
                    {entityLabel && ` · ${entityLabel}`}
                  </p>
                </div>
                <time
                  dateTime={item.created_at || undefined}
                  className="text-xs text-slate-400 sm:shrink-0"
                >
                  {formatTimestamp(item.created_at)}
                </time>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
