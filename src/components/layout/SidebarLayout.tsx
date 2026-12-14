import React, { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  ClipboardCheck,
  Target,
  LogOut,
  ShieldCheck,
  User,
  Menu,
  X,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export type NavTab = "dashboard" | "projects" | "logs" | "targets";

interface SidebarLayoutProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  onChangeSubDivisi: (val: "ALL" | "SDT" | "STC") => void;
  onRefresh: () => void;
  loadingData: boolean;
  toast: string | null;
  children: React.ReactNode;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  activeTab,
  onSelectTab,
  subDivisiFilter,
  onChangeSubDivisi,
  onRefresh,
  loadingData,
  toast,
  children,
}) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isManager = user?.role === "manager";

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: "projects",
      label: isManager ? "Projek & PIC" : "Projek Saya",
      icon: <FolderKanban className="w-4 h-4 shrink-0" />,
    },
    {
      id: "logs",
      label: "Daily Jobdesc Log",
      icon: <ClipboardCheck className="w-4 h-4 shrink-0" />,
    },
    {
      id: "targets",
      label: "Target & KPI",
      icon: <Target className="w-4 h-4 shrink-0" />,
    },
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const SidebarContent = () => (
    <div className="flex flex-col justify-between h-full bg-gradient-to-b from-[#0A1931] via-[#0C234B] to-[#0D2B6B] text-white">
      <div>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-sky-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
              <span>SHELTER INDONESIA</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <h1 className="text-lg font-extrabold tracking-tight text-white mt-2 leading-snug">
            SDT & STC Jobdesc Tracker
          </h1>
          <p className="text-[11px] text-sky-200/80 mt-0.5 italic">
            Where Human Capital & Technology Converged
          </p>
        </div>

        {isManager && (
          <div className="px-4 pt-4">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-sky-200/75 mb-1.5">
              Filter Sub-Divisi
            </label>
            <div className="grid grid-cols-3 gap-1 bg-[#071224]/70 p-1 rounded-xl border border-white/10 text-xs">
              {(["ALL", "SDT", "STC"] as const).map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => onChangeSubDivisi(div)}
                  className={`py-1.5 rounded-lg font-bold transition cursor-pointer ${
                    subDivisiFilter === div
                      ? "bg-sky-500 text-white shadow-xs"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>
          </div>
        )}

        <nav className="p-3 space-y-1 mt-3">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-white text-[#0D2B6B] shadow-sm"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className={active ? "text-sky-600" : "text-sky-300"}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10 bg-[#071224]/60">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">
              {user?.nama}
            </p>
            <p className="text-xs text-sky-200/80 truncate">
              {isManager
                ? "Manager SDT & STC"
                : `${user?.sub_divisi} • ${user?.jabatan || "Karyawan"}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-white/10 hover:bg-red-600 text-white transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh w-full flex flex-col lg:flex-row bg-[#F4F7FB] text-slate-900">
      <header className="lg:hidden sticky top-0 z-30 bg-[#0A1931] text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            aria-label="Buka menu navigasi"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
              SHELTER TRAINING CENTER
            </p>
            <p className="text-sm font-bold truncate">
              SDT & STC Jobdesc Tracker
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loadingData}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shrink-0"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`}
          />
          <span className="hidden sm:inline">
            {loadingData ? "Sync..." : "Refresh"}
          </span>
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[82vw] h-full z-10 shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      <aside className="hidden lg:block w-64 shrink-0 lg:h-dvh lg:sticky lg:top-0 shadow-lg z-20">
        <SidebarContent />
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="hidden lg:flex items-center justify-between px-8 py-3.5 bg-white border-b border-slate-200/80 sticky top-0 z-10">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
            <span>
              Divisi Shelter Development Training (SDT) & Shelter Training
              Center (STC)
            </span>
            {isManager && subDivisiFilter !== "ALL" && (
              <span className="ml-2 px-2 py-0.5 rounded-md bg-sky-50 text-[#0D2B6B] font-bold border border-sky-200">
                Filter: {subDivisiFilter}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <div className="px-3.5 py-1.5 rounded-xl bg-[#0A1931] text-sky-300 text-xs font-semibold shadow-sm">
                {toast}
              </div>
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-200 text-xs font-semibold text-[#0D2B6B] transition cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-sky-600 ${loadingData ? "animate-spin" : ""}`}
              />
              <span>{loadingData ? "Sinkronisasi..." : "Refresh Data"}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div className="lg:hidden mx-4 mt-3 px-3.5 py-2 rounded-xl bg-[#0A1931] text-sky-300 text-xs font-semibold shadow">
            {toast}
          </div>
        )}

        <main className="flex-1 w-full p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};
