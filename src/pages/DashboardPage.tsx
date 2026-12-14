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
    <div className="w-full space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full mb-2">
            {isManager
              ? "Executive Monitoring"
              : `Sub-Divisi ${currentUser.sub_divisi}`}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2B6B]">
            {isManager
              ? "Executive & Team Performance Dashboard"
              : `Dashboard Performa — ${currentUser.nama}`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Ringkasan jobdesc harian, progres projek, dan capaian target KPI
            terintegrasi.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#0D2B6B] bg-[#EFF6FF] px-3.5 py-2 rounded-xl border border-sky-200/80 self-start sm:self-center shrink-0">
          <span>Periode Aktif:</span>
          <span className="font-extrabold">Desember 2026</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:border-sky-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Rata-Rata Capaian KPI
            </span>
            <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center text-[#0D2B6B]">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0D2B6B] mt-3 tabular-nums">
            {avgKpi}%
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Akumulasi indikator periode berjalan
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:border-sky-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Projek Aktif
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-sky-600">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tabular-nums">
            {activeProjectsCount}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Penugasan berjalan & menunggu review
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:border-red-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Projek Blocked
            </span>
            <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-red-600 mt-3 tabular-nums">
            {blockedCount}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Membutuhkan tindak lanjut segera
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs hover:border-emerald-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Daily Log
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tabular-nums">
            {filteredLogs.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Aktivitas kerja harian tercatat
          </p>
        </div>
      </div>

      {isManager && (
        <BottleneckAlert alerts={data.alerts} usersMap={usersMap} />
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Capaian Target KPI (%)
            </h3>
            <span className="text-xs text-slate-500">Skala 0% – 100%</span>
          </div>
          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e2e8f0"
                  vertical={false}
                />
                <XAxis
                  dataKey="nama"
                  tick={{ fontSize: 12, fill: "#334155", fontWeight: 600 }}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="capaian"
                  fill="#0D2B6B"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0D2B6B] text-base">
              {isManager
                ? "Daftar Projek & PIC Terbaru"
                : "Projek yang Anda Tangani (PIC)"}
            </h3>
            <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full">
              {filteredProjects.length} Projek
            </span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {filteredProjects.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                Belum ada data projek.
              </p>
            ) : (
              filteredProjects.map((p) => (
                <div
                  key={p.project_id}
                  className="p-3.5 rounded-xl border border-slate-200/70 bg-[#F8FAFC] hover:bg-sky-50/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {p.judul_projek}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      PIC:{" "}
                      <span className="font-semibold text-[#0D2B6B]">
                        {usersMap[p.pic_user_id]?.nama || p.pic_user_id}
                      </span>{" "}
                      • <span className="font-semibold">{p.sub_divisi}</span> •
                      Deadline <span className="font-medium">{p.deadline}</span>
                    </p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                    <StatusBadge status={p.status_projek} />
                    <span className="text-xs font-extrabold text-[#0D2B6B] tabular-nums">
                      {p.progress_persen}%
                    </span>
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
