import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { CheckCircle2, FolderKanban, AlertOctagon, Target } from "lucide-react";
import type { DashboardPayload, UserProfile } from "../types/tracker";
import { BottleneckAlert } from "../components/manager/BottleneckAlert";
import { StatusBadge } from "../components/common/StatusBadge";

interface DashboardPageProps {
  currentUser: UserProfile;
  data: DashboardPayload;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  usersMap: Record<string, UserProfile>;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentUser,
  data,
  subDivisiFilter,
  usersMap,
}) => {
  const isManager = currentUser.role === "manager";

  const filteredProjects = data.projects.filter((p) =>
    subDivisiFilter === "ALL" ? true : p.sub_divisi === subDivisiFilter,
  );

  const filteredLogs = data.logs.filter((l) => {
    if (subDivisiFilter === "ALL") return true;
    const owner = usersMap[l.user_id];
    return owner?.sub_divisi === subDivisiFilter;
  });

  const filteredTargets = data.targets.filter((t) => {
    if (subDivisiFilter === "ALL") return true;
    const owner = usersMap[t.user_id];
    return owner?.sub_divisi === subDivisiFilter;
  });

  const avgKpi =
    filteredTargets.length > 0
      ? (
          filteredTargets.reduce(
            (acc, t) => acc + Number(t.capaian_persen || 0),
            0,
          ) / filteredTargets.length
        ).toFixed(1)
      : "0.0";

  const activeProjectsCount = filteredProjects.filter(
    (p) => p.status_projek !== "Completed",
  ).length;
  const blockedCount = filteredProjects.filter(
    (p) => p.status_projek === "Blocked",
  ).length;

  // Data grafik capaian KPI per karyawan
  const chartData = data.allEmployees
    .filter((emp) =>
      subDivisiFilter === "ALL" ? true : emp.sub_divisi === subDivisiFilter,
    )
    .filter((emp) => (isManager ? true : emp.user_id === currentUser.user_id))
    .map((emp) => {
      const empTargets = data.targets.filter((t) => t.user_id === emp.user_id);
      const avg =
        empTargets.length > 0
          ? Number(
              (
                empTargets.reduce(
                  (sum, item) => sum + Number(item.capaian_persen || 0),
                  0,
                ) / empTargets.length
              ).toFixed(1),
            )
          : 0;
      return {
        nama: emp.nama.split(" ")[0],
        capaian: avg,
      };
    });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          {isManager
            ? "Executive & Team Performance Dashboard"
            : `Dashboard Performa — ${currentUser.nama}`}
        </h2>
        <p className="text-sm text-slate-500">
          Ringkasan jobdesc harian, progres projek, dan capaian target KPI.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Rata-Rata Capaian KPI</span>
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">{avgKpi}%</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Projek Aktif</span>
            <FolderKanban className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            {activeProjectsCount}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Projek Blocked</span>
            <AlertOctagon className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-red-600 mt-2">{blockedCount}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Daily Log</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            {filteredLogs.length}
          </p>
        </div>
      </div>

      {/* Bottleneck Panel khusus Manager */}
      {isManager && (
        <BottleneckAlert alerts={data.alerts} usersMap={usersMap} />
      )}

      {/* Chart & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-bold text-slate-900 mb-4 text-sm">
            Capaian Target KPI (%)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="nama" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="capaian" fill="#0f172a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="font-bold text-slate-900 mb-4 text-sm">
            {isManager
              ? "Daftar Projek & PIC Terbaru"
              : "Projek yang Anda Tangani (PIC)"}
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {filteredProjects.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada data projek.</p>
            ) : (
              filteredProjects.map((p) => (
                <div
                  key={p.project_id}
                  className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {p.judul_projek}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      PIC:{" "}
                      <span className="font-medium text-slate-700">
                        {usersMap[p.pic_user_id]?.nama || p.pic_user_id}
                      </span>{" "}
                      • {p.sub_divisi} • Deadline {p.deadline}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <StatusBadge status={p.status_projek} />
                    <p className="text-xs font-semibold text-slate-700 mt-1">
                      {p.progress_persen}%
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
