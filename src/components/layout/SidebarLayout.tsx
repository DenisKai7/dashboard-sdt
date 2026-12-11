import React from "react";
import {
  LayoutDashboard,
  FolderKanban,
  ClipboardCheck,
  Target,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export type NavTab = "dashboard" | "projects" | "logs" | "targets";

interface SidebarLayoutProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  onChangeSubDivisi: (val: "ALL" | "SDT" | "STC") => void;
  children: React.ReactNode;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  activeTab,
  onSelectTab,
  subDivisiFilter,
  onChangeSubDivisi,
  children,
}) => {
  const { user, logout } = useAuth();
  const isManager = user?.role === "manager";

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "projects",
      label: isManager ? "Projek & PIC" : "Projek Saya",
      icon: <FolderKanban className="w-4 h-4" />,
    },
    {
      id: "logs",
      label: "Daily Jobdesc Log",
      icon: <ClipboardCheck className="w-4 h-4" />,
    },
    {
      id: "targets",
      label: "Target & KPI",
      icon: <Target className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-5 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Shelter Division</span>
            </div>
            <h1 className="text-base font-bold mt-1 leading-snug">
              SDT & STC Jobdesc Tracker
            </h1>
          </div>

          {/* Filter Sub-Divisi untuk Manager */}
          {isManager && (
            <div className="px-4 pt-4">
              <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                Filter Sub-Divisi
              </label>
              <div className="grid grid-cols-3 gap-1 bg-slate-800 p-1 rounded-lg text-xs">
                {(["ALL", "SDT", "STC"] as const).map((div) => (
                  <button
                    key={div}
                    onClick={() => onChangeSubDivisi(div)}
                    className={`py-1 rounded-md font-medium transition ${
                      subDivisiFilter === div
                        ? "bg-amber-500 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {div}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Menu */}
          <nav className="p-3 space-y-1 mt-2">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    active
                      ? "bg-slate-800 text-amber-400"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-amber-400">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user?.nama}</p>
              <p className="text-xs text-slate-400 truncate">
                {isManager ? "Manager" : `Karyawan • ${user?.sub_divisi}`}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium bg-slate-800 hover:bg-red-600/90 text-slate-200 hover:text-white transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-7 overflow-x-hidden">{children}</main>
    </div>
  );
};
