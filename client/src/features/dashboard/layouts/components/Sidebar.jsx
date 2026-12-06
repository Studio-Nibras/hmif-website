import { useState } from "react";
import {
  Activity,
  ChevronRight,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../../../assets/hmif-logo.webp";
import { Button } from "../../../../components/ui";
import navigation from "../navigation";

const systemNavigation = [
  { label: "Activity Log", icon: Activity, section: "activity-log" },
  { label: "Pengaturan Website", icon: Settings, section: "settings" },
];

export function InitialAvatar({ name }) {
  const initials = (name || "Admin")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-xl bg-hmif-teal/10 text-sm font-extrabold text-hmif-teal ring-1 ring-hmif-teal/10"
    >
      {initials}
    </div>
  );
}

export default function Sidebar({
  activeSection,
  onNavigate,
  onLogout,
  admin,
  loggingOut,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderNavigationItem = (item) => {
    const active = activeSection === item.section;
    const Icon = item.icon;

    return (
      <Button
        key={item.section}
        type="button"
        onClick={() => {
          onNavigate(item.section);
          setMobileOpen(false);
        }}
        aria-current={active ? "page" : undefined}
        variant="ghost"
        className={`group flex w-full items-center justify-start gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition-colors ${
          active
            ? "bg-hmif-teal/10 text-hmif-teal hover:bg-hmif-teal/10"
            : "text-slate-500 hover:bg-slate-50 hover:text-hmif-navy"
        }`}
      >
        <Icon
          aria-hidden="true"
          className={`size-[18px] shrink-0 ${
            active ? "text-hmif-teal" : "text-slate-400 group-hover:text-hmif-teal"
          }`}
          strokeWidth={active ? 2.2 : 1.8}
        />
        <span className="whitespace-nowrap">{item.label}</span>
        {active && (
          <ChevronRight
            aria-hidden="true"
            className="ml-auto hidden size-4 text-hmif-teal/65 lg:block"
          />
        )}
      </Button>
    );
  };

  return (
    <aside className="relative z-30 w-full shrink-0 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[272px] lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:py-7">
        <Link
          to="/"
          aria-label="HMIF UNIBA beranda"
          className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hmif-cyan"
        >
          <img
            src={logo}
            alt=""
            className="size-11 shrink-0 object-contain"
          />
          <span className="min-w-0">
            <span className="block font-heading text-sm font-extrabold tracking-tight text-hmif-navy">
              HMIF UNIBA
            </span>
            <span className="mt-1 block text-xs text-slate-500">
              Admin workspace
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="admin-sidebar-menu"
          aria-label={mobileOpen ? "Tutup menu sidebar" : "Buka menu sidebar"}
          className="grid size-10 shrink-0 place-items-center rounded-xl text-hmif-navy transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hmif-teal lg:hidden"
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <div
        id="admin-sidebar-menu"
        className={`${mobileOpen ? "block" : "hidden"} border-t border-slate-100 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:border-0`}
      >
        <p className="hidden px-6 pb-2 pt-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400 lg:block">
          Menu utama
        </p>

        <nav
          aria-label="Navigasi dashboard"
          className="flex flex-col gap-1 overflow-y-auto px-3 py-3 lg:min-h-0 lg:flex-1 lg:py-0"
        >
          {navigation.map(renderNavigationItem)}

          <p className="px-3 pb-1 pt-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400 lg:pt-7">
            Sistem
          </p>

          {systemNavigation.map(renderNavigationItem)}
        </nav>

        <div className="px-3 pb-3 lg:px-4 lg:pb-4">
          <Button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onLogout();
            }}
            disabled={loggingOut}
            loading={loggingOut}
            variant="ghost"
            fullWidth
            className="justify-start gap-3 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-bold text-red-700 hover:bg-red-100 hover:text-red-800"
          >
            {!loggingOut && <LogOut aria-hidden="true" className="size-[18px]" />}
            Keluar
          </Button>
        </div>

        <div className="border-t border-slate-100 p-3 sm:px-5 sm:py-4 lg:p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50/80 p-2.5 lg:p-3">
            <InitialAvatar name={admin?.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-hmif-navy">
                {admin?.name || "Administrator"}
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
