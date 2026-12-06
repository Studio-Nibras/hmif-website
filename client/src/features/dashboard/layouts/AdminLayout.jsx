import { Button, Card } from "../../../components/ui";
import Sidebar from "./components/Sidebar";

export default function AdminLayout({
  activeSection,
  onNavigate,
  onLogout,
  admin,
  loggingOut,
  error,
  onDismissError,
  children,
}) {
  return (
    <main className="min-h-screen bg-[#f6f9fb] lg:flex">
      <Sidebar
        activeSection={activeSection}
        onNavigate={onNavigate}
        onLogout={onLogout}
        admin={admin}
        loggingOut={loggingOut}
      />

      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1560px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {error && (
            <Card
              padding="sm"
              role="alert"
              className="mb-6 flex items-start justify-between gap-4 rounded-xl border-red-200 bg-red-50 text-sm text-red-700"
            >
              <p>{error}</p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onDismissError}
                aria-label="Tutup pesan"
                className="font-bold"
              >
                ×
              </Button>
            </Card>
          )}

          {children}
        </div>
      </div>
    </main>
  );
}
