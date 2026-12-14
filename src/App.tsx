import React, { useEffect, useMemo, useState } from "react";
import { AppShell, type NavTab } from "./components/layout/AppShell";
import { LoginPage } from "./pages/LoginPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { DailyLogsPage } from "./pages/DailyLogsPage";
import { StatusBadge } from "./components/common/StatusBadge";
import {
  AnnualKpiPerformanceChart,
  ManagerPersonnelProgressChart,
} from "./components/charts/KpiPerformanceCharts";
import {
  createDailyLogApi,
  createProjectApi,
  FALLBACK_USERS,
  fetchDashboardData,
  loginUserApi,
  updateProjectApi,
} from "./services/trackerApi";
import type {
  DailyLogEntry,
  ProjectAssignment,
  SubDivisi,
  TargetKpiItem,
  UserProfile,
} from "./types/tracker";

const SESSION_STORAGE_KEY = "sdt_stc_auth_user_2026";

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState<NavTab>("dashboard");
  const [subDivisiFilter, setSubDivisiFilter] = useState<SubDivisi>("ALL");
  const [users, setUsers] = useState<UserProfile[]>(FALLBACK_USERS);
  const [projects, setProjects] = useState<ProjectAssignment[]>([]);
  const [dailyLogs, setDailyLogs] = useState<DailyLogEntry[]>([]);
  const [targetsKpi, setTargetsKpi] = useState<TargetKpiItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    let mounted = true;
    setLoading(true);
    (async () => {
      try {
        const data = await fetchDashboardData();
        if (!mounted) return;
        if (data.users?.length) setUsers(data.users);
        setProjects(data.projects || []);
        setDailyLogs(data.dailyLogs || []);
        setTargetsKpi(data.targetsKpi || []);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [currentUser]);

  const usersMap = useMemo(() => {
    const map: Record<string, UserProfile> = {};
    for (const u of users) map[u.user_id] = u;
    return map;
  }, [users]);

  const employees = useMemo(
    () => users.filter((u) => u.is_active && u.role === "karyawan"),
    [users],
  );

  const filteredProjects = useMemo(
    () =>
      subDivisiFilter === "ALL"
        ? projects
        : projects.filter((p) => p.sub_divisi === subDivisiFilter),
    [projects, subDivisiFilter],
  );

  const filteredLogs = useMemo(
    () =>
      dailyLogs.filter((l) => {
        if (subDivisiFilter === "ALL") return true;
        return usersMap[l.user_id]?.sub_divisi === subDivisiFilter;
      }),
    [dailyLogs, usersMap, subDivisiFilter],
  );

  const filteredKpi = useMemo(
    () =>
      targetsKpi.filter((t) => {
        if (subDivisiFilter === "ALL") return true;
        return usersMap[t.user_id]?.sub_divisi === subDivisiFilter;
      }),
    [targetsKpi, usersMap, subDivisiFilter],
  );

  const handleLogin = async (email: string, password: string) => {
    const loggedInUser = await loginUserApi(email, password);
    setCurrentUser(loggedInUser);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const handleCreateProject = async (payload: Record<string, unknown>) => {
    const created = await createProjectApi({
      ...payload,
      assigned_by: currentUser.user_id,
    });
    setProjects((prev) => [created, ...prev]);
  };

  const handleUpdateProject = async (payload: Record<string, unknown>) => {
    const targetId = String(payload.project_id || "");
    const existing = projects.find((p) => p.project_id === targetId);
    const merged = existing ? { ...existing, ...payload } : payload;
    const updated = await updateProjectApi(merged);
    setProjects((prev) =>
      prev.map((p) => (p.project_id === targetId ? { ...p, ...updated } : p)),
    );
  };

  const handleCreateLog = async (payload: Record<string, unknown>) => {
    const created = await createDailyLogApi(payload);
    setDailyLogs((prev) => [created, ...prev]);
  };

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      currentUser={currentUser}
      onLogout={handleLogout}
      subDivisiFilter={subDivisiFilter}
      onChangeSubDivisi={setSubDivisiFilter}
    >
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          Memuat data monitoring SDT & STC...
        </div>
      ) : activeTab === "projects" ? (
        <ProjectsPage
          currentUser={currentUser}
          projects={projects}
          employees={employees}
          usersMap={usersMap}
          subDivisiFilter={subDivisiFilter}
          onCreateProject={handleCreateProject}
          onUpdateProject={handleUpdateProject}
        />
      ) : activeTab === "daily-logs" ? (
        <DailyLogsPage
          currentUser={currentUser}
          logs={dailyLogs}
          projects={projects}
          usersMap={usersMap}
          subDivisiFilter={subDivisiFilter}
          onCreateLog={handleCreateLog}
        />
      ) : activeTab === "kpi" ? (
        <div className="w-full min-w-0 space-y-6">
          <AnnualKpiPerformanceChart subDivisiFilter={subDivisiFilter} />

          {currentUser.role === "manager" && (
            <ManagerPersonnelProgressChart
              users={users}
              projects={projects}
              dailyLogs={dailyLogs}
              targetsKpi={targetsKpi}
              subDivisiFilter={subDivisiFilter}
            />
          )}

          <div className="w-full min-w-0 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0D2B6B]">
                Target & Realisasi KPI Bulanan
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Sinkron dengan tab <code>Targets_KPI</code> pada database
                spreadsheet.
              </p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200/80">
              <table className="w-full text-left border-collapse text-sm min-w-[700px]">
                <thead>
                  <tr className="bg-[#0A1931] text-white text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Periode</th>
                    <th className="py-3 px-4">Personil</th>
                    <th className="py-3 px-4">Indikator KPI</th>
                    <th className="py-3 px-4">Target</th>
                    <th className="py-3 px-4">Realisasi</th>
                    <th className="py-3 px-4">Capaian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredKpi.map((item) => {
                    const computedCapaian =
                      item.target_angka > 0
                        ? (item.realisasi_angka / item.target_angka) * 100
                        : item.capaian_persen;
                    return (
                      <tr key={item.target_id} className="hover:bg-sky-50/40">
                        <td className="py-3 px-4 text-xs font-semibold">
                          {item.periode}
                        </td>
                        <td className="py-3 px-4 text-xs font-bold text-[#0D2B6B]">
                          {usersMap[item.user_id]?.nama || item.user_id}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-800">
                          {item.indikator_kpi}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold">
                          {item.target_angka.toLocaleString("id-ID")}{" "}
                          {item.satuan}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold">
                          {item.realisasi_angka.toLocaleString("id-ID")}{" "}
                          {item.satuan}
                        </td>
                        <td className="py-3 px-4 text-xs font-extrabold text-[#0D2B6B]">
                          {computedCapaian.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full min-w-0 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500 font-semibold">
                Total Projek
              </p>
              <p className="text-2xl font-extrabold text-[#0D2B6B] mt-1">
                {filteredProjects.length}
              </p>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500 font-semibold">
                Projek Blocked
              </p>
              <p className="text-2xl font-extrabold text-red-600 mt-1">
                {
                  filteredProjects.filter((p) => p.status_projek === "Blocked")
                    .length
                }
              </p>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500 font-semibold">
                Projek Selesai
              </p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                {
                  filteredProjects.filter(
                    (p) => p.status_projek === "Completed",
                  ).length
                }
              </p>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
              <p className="text-xs text-slate-500 font-semibold">
                Total Log Harian
              </p>
              <p className="text-2xl font-extrabold text-sky-700 mt-1">
                {filteredLogs.length}
              </p>
            </div>
          </div>

          <AnnualKpiPerformanceChart subDivisiFilter={subDivisiFilter} />

          {currentUser.role === "manager" && (
            <ManagerPersonnelProgressChart
              users={users}
              projects={projects}
              dailyLogs={dailyLogs}
              targetsKpi={targetsKpi}
              subDivisiFilter={subDivisiFilter}
            />
          )}

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-3">
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Ringkasan Projek Terkini
            </h3>
            <div className="divide-y divide-slate-100">
              {filteredProjects.slice(0, 5).map((p) => (
                <div
                  key={p.project_id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {p.judul_projek}
                    </p>
                    <p className="text-xs text-slate-500">
                      PIC: {usersMap[p.pic_user_id]?.nama || p.pic_user_id} •
                      Deadline: {p.deadline} • Progres: {p.progress_persen}%
                    </p>
                  </div>
                  <StatusBadge status={p.status_projek} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};

export default App;
