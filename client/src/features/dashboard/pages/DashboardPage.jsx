import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import { Loading } from "../../../components/ui";

import useAdminSession from "../hooks/useAdminSession";
import NewsPage from "../news/NewsPage";
import AdminLayout from "../layouts/AdminLayout";
import navigation from "../layouts/navigation";
import OverviewPage from "../overview/pages/OverviewPage";
import DashboardPlaceholder from "../components/DashboardPlaceholder";
import ProgramsPage from "../programs/pages/ProgramsPage";
import OrganizationPage from "../organization/pages/OrganizationPage";
import SettingsPage from "../settings/pages/SettingsPage";
import ActivityLogPage from "../activity-log/pages/ActivityLogPage";

export default function DashboardPage() {
  const navigate = useNavigate();

  const { admin, loading, error, setError, loggingOut, handleLogout } =
    useAdminSession();

  const [activeSection, setActiveSection] = useState("overview");

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-hmif-surface px-6 text-center">
        <Loading fullScreen label="Memeriksa sesi administrator..." />
      </main>
    );
  }

  if (!admin) {
    return (
      <main className="grid min-h-screen place-items-center bg-hmif-surface px-6 text-center">
        <div className="max-w-md">
          <p className="font-heading text-lg font-bold text-hmif-navy">
            Sesi administrator belum tersedia
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {error || "Silakan masuk kembali untuk melanjutkan."}
          </p>

          <button
            type="button"
            onClick={() => navigate("/login", { replace: true })}
            className="mt-5 rounded-xl bg-hmif-teal px-5 py-3 text-sm font-bold text-white"
          >
            Kembali ke login
          </button>
        </div>
      </main>
    );
  }

  const activeItem = navigation.find((item) => item.section === activeSection);

  const pageTitle =
    activeItem?.label ||
    (activeSection === "settings"
      ? "Pengaturan Website"
      : activeSection === "activity-log"
        ? "Activity Log"
        : "Dashboard");

  return (
    <AdminLayout
      activeSection={activeSection}
      onNavigate={setActiveSection}
      onLogout={handleLogout}
      admin={admin}
      loggingOut={loggingOut}
      error={error}
      onDismissError={() => setError("")}
    >
      {activeSection === "overview" ? (
        <OverviewPage admin={admin} />
      ) : activeSection === "news" ? (
        <NewsPage />
      ) : activeSection === "programs" ? (
        <ProgramsPage />
      ) : activeSection === "organization" ? (
        <OrganizationPage />
      ) : activeSection === "activity-log" ? (
        <ActivityLogPage />
      ) : activeSection === "settings" ? (
        <SettingsPage />
      ) : (
        <DashboardPlaceholder
          title={pageTitle}
          icon={activeItem?.icon || Settings}
          onBack={() => setActiveSection("overview")}
        />
      )}
    </AdminLayout>
  );
}
