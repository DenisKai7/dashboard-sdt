import React, { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  ClipboardList,
  Target,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import type { SubDivisi, UserProfile } from "../../types/tracker";

export type NavTab = "dashboard" | "projects" | "daily-logs" | "kpi";

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  currentUser: UserProfile;
  onLogout: () => void;
  subDivisiFilter: SubDivisi;
  onChangeSubDivisi: (div: SubDivisi) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  currentUser,
  onLogout,
  subDivisiFilter,
  onChangeSubDivisi,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "dashboard",
      label: "Dashboard KPI",
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: "projects",
      label: "Projek & PIC",
      icon: <FolderKanban className="w-4 h-4 shrink-0" />,
    },
    {
      id: "daily-logs",
      label: "Log Harian & Jobdesc",
      icon: <ClipboardList className="w-4 h-4 shrink-0" />,
    },
    {
      id: "kpi",
      label: "Target & Realisasi KPI",
      icon: <Target className="w-4 h-4 shrink-0" />,
    },
  ];

  const handleNav = (id: NavTab) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F1F5F9] text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 h-16 bg-[#0A1931] text-white border-b border-white/10 px-4 lg:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-extrabold tracking-wide truncate">
              MONITORING SDT & STC — 2026
            </p>
            <p className="text-[11px] text-sky-300 truncate">
              {currentUser.nama} • {currentUser.role.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            value={subDivisiFilter}
            onChange={(e) => onChangeSubDivisi(e.target.value as SubDivisi)}
            className="text-xs font-bold bg-[#0D2B6B] text-white border border-sky-400/40 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="ALL">Semua (SDT & STC)</option>
            <option value="SDT">SDT</option>
            <option value="STC">STC</option>
          </select>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-red-600 text-white px-3 py-1.5 rounded-xl transition cursor-pointer"
            title="Keluar"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      <div className="flex-1 w-full max-w-[1440px] mx-auto flex min-w-0">
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 p-4 space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? "bg-[#0D2B6B] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </aside>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 w-64 max-w-[80vw] bg-white h-full p-4 space-y-1.5 shadow-xl border-r border-slate-200">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      active
                        ? "bg-[#0D2B6B] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </aside>
          </div>
        )}

        <main className="flex-1 min-w-0 p-4 sm:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};
