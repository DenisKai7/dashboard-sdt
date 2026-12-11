import React, { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { api } from "./api/gasClient";
import type { DashboardPayload, UserProfile } from "./types/tracker";
import { LoginPage } from "./pages/LoginPage";
import { SidebarLayout, type NavTab } from "./components/layout/SidebarLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { DailyLogsPage } from "./pages/DailyLogsPage";
import { TargetsKpiPage } from "./pages/TargetsKpiPage";

const EMPTY_DATA: DashboardPayload = {
  users: [],
  allEmployees: [],
  projects: [],
  logs: [],
  targets: [],
  alerts: {
    overdueProjects: [],
    blockedProjects: [],
    blockedLogs: [],
    idleEmployees: [],
  },
};

const TrackerAppContent: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<NavTab>("dashboard");
  const [subDivisiFilter, setSubDivisiFilter] = useState<"ALL" | "SDT" | "STC">(
    "ALL",
  );
  const [data, setData] = useState<DashboardPayload>(EMPTY_DATA);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const fetchAll = useCallback(async () => {
    if (!token) return;
    setLoadingData(true);
    try {
      const res = await api.getDashboardData(token);
      if (!res.ok) {
        if (res.message?.toLowerCase().includes("sesi")) {
          logout();
          return;
        }
        showToast(res.message || "Gagal memuat data.");
        return;
      }
      if (res.data) {
        setData(res.data);
      }
    } finally {
      setLoadingData(false);
    }
  }, [token, logout]);

  useEffect(() => {
    if (token) {
      fetchAll();
    }
  }, [token, fetchAll]);

  const usersMap = useMemo(() => {
    const map: Record<string, UserProfile> = {};
    [...data.allEmployees, ...data.users].forEach((u) => {
      map[u.user_id] = u;
    });
    if (user) {
      map[user.user_id] = user;
    }
    return map;
  }, [data.allEmployees, data.users, user]);

  if (!user || !token) {
    return <LoginPage />;
  }

  const handleCreateProject = async (payload: Record<string, unknown>) => {
    const res = await api.createProject(token, payload);
    if (res.ok) {
      showToast("Projek baru berhasil dibuat & PIC ditugaskan.");
      await fetchAll();
    } else {
      showToast(res.message || "Gagal membuat projek.");
    }
  };

  const handleUpdateProject = async (payload: Record<string, unknown>) => {
    const res = await api.updateProject(token, payload);
    if (res.ok) {
      showToast("Status projek diperbarui.");
      await fetchAll();
    } else {
      showToast(res.message || "Gagal memperbarui projek.");
    }
  };

  const handleCreateLog = async (payload: Record<string, unknown>) => {
    const res = await api.createLog(token, payload);
    if (res.ok) {
      showToast("Daily jobdesc log tersimpan.");
      await fetchAll();
    } else {
      showToast(res.message || "Gagal menyimpan log.");
    }
  };

  const handleCreateTarget = async (payload: Record<string, unknown>) => {
    const res = await api.createTarget(token, payload);
    if (res.ok) {
      showToast("Target KPI berhasil ditambahkan.");
      await fetchAll();
    } else {
      showToast(res.message || "Gagal menambahkan target.");
    }
  };

  const handleUpdateRealization = async (
    target_id: string,
    realisasi_angka: number,
  ) => {
    const res = await api.updateTargetRealization(token, {
      target_id,
      realisasi_angka,
    });
    if (res.ok) {
      showToast("Realisasi KPI diperbarui.");
      await fetchAll();
    } else {
      showToast(res.message || "Gagal memperbarui realisasi.");
    }
  };

  return (
    <SidebarLayout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      subDivisiFilter={subDivisiFilter}
      onChangeSubDivisi={setSubDivisiFilter}
    >
      <div className="flex items-center justify-end mb-4 gap-3">
        {toast && (
          <div className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-amber-300 text-xs font-medium shadow">
            {toast}
          </div>
        )}
        <button
          onClick={fetchAll}
          disabled={loadingData}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`}
          />
          <span>{loadingData ? "Sinkronisasi..." : "Refresh Data"}</span>
        </button>
      </div>

      {activeTab === "dashboard" && (
        <DashboardPage
          currentUser={user}
          data={data}
          subDivisiFilter={subDivisiFilter}
          usersMap={usersMap}
        />
      )}

      {activeTab === "projects" && (
        <ProjectsPage
          currentUser={user}
          projects={data.projects}
          employees={data.allEmployees}
          usersMap={usersMap}
          subDivisiFilter={subDivisiFilter}
          onCreateProject={handleCreateProject}
          onUpdateProject={handleUpdateProject}
        />
      )}

      {activeTab === "logs" && (
        <DailyLogsPage
          currentUser={user}
          logs={data.logs}
          projects={data.projects}
          usersMap={usersMap}
          subDivisiFilter={subDivisiFilter}
          onCreateLog={handleCreateLog}
        />
      )}

      {activeTab === "targets" && (
        <TargetsKpiPage
          currentUser={user}
          targets={data.targets}
          employees={data.allEmployees}
          usersMap={usersMap}
          subDivisiFilter={subDivisiFilter}
          onCreateTarget={handleCreateTarget}
          onUpdateRealization={handleUpdateRealization}
        />
      )}
    </SidebarLayout>
  );
};

export function App() {
  return (
    <AuthProvider>
      <TrackerAppContent />
    </AuthProvider>
  );
}

export default App;
