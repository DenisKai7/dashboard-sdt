import React, { useMemo, useState } from "react";
import type {
  DailyLog,
  LogCategory,
  LogStatus,
  ProjectAssignment,
  UserProfile,
} from "../types/tracker";
import { DailyLogForm } from "../components/karyawan/DailyLogForm";
import { StatusBadge } from "../components/common/StatusBadge";

interface DailyLogsPageProps {
  currentUser: UserProfile;
  logs: DailyLog[];
  projects: ProjectAssignment[];
  usersMap: Record<string, UserProfile>;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  onCreateLog: (payload: {
    tanggal: string;
    project_id: string;
    kategori_jobdesc: LogCategory;
    aktivitas: string;
    output_hasil: string;
    status: LogStatus;
    kendala: string;
  }) => Promise<void>;
}

export const DailyLogsPage: React.FC<DailyLogsPageProps> = ({
  currentUser,
  logs,
  projects,
  usersMap,
  subDivisiFilter,
  onCreateLog,
}) => {
  const isManager = currentUser.role === "manager";
  const [selectedUserId, setSelectedUserId] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | LogStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const projectsMap = useMemo(() => {
    const map: Record<string, ProjectAssignment> = {};
    projects.forEach((p) => {
      map[p.project_id] = p;
    });
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return logs.filter((l) => {
      const owner = usersMap[l.user_id];
      const matchDiv =
        subDivisiFilter === "ALL"
          ? true
          : owner?.sub_divisi === subDivisiFilter;
      const matchUser =
        selectedUserId === "ALL" ? true : l.user_id === selectedUserId;
      const matchStatus =
        statusFilter === "ALL" ? true : l.status === statusFilter;
      const matchQuery =
        !q ||
        l.aktivitas.toLowerCase().includes(q) ||
        l.output_hasil.toLowerCase().includes(q) ||
        l.kendala.toLowerCase().includes(q) ||
        l.kategori_jobdesc.toLowerCase().includes(q) ||
        (owner?.nama || "").toLowerCase().includes(q);

      return matchDiv && matchUser && matchStatus && matchQuery;
    });
  }, [
    logs,
    usersMap,
    subDivisiFilter,
    selectedUserId,
    statusFilter,
    searchQuery,
  ]);

  return (
    <div className="w-full space-y-6">
      {/* Header Halaman */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full mb-2">
            Aktivitas Harian
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2B6B]">
            Daily Jobdesc Log
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {isManager
              ? "Monitoring aktivitas kerja harian, output, dan kendala seluruh anggota tim."
              : "Catat aktivitas pekerjaan harian, output, dan kendala kamu."}
          </p>
        </div>

        <div className="text-xs font-semibold text-[#0D2B6B] bg-[#EFF6FF] border border-sky-200/80 px-3.5 py-2 rounded-xl self-start sm:self-center shrink-0">
          <span>Ditampilkan: </span>
          <span className="font-extrabold">{filtered.length}</span>
          <span> / {logs.length} Log</span>
        </div>
      </div>

      {/* Form Input Log untuk Karyawan */}
      {!isManager && (
        <DailyLogForm
          projects={projects}
          onSubmit={async (payload) => {
            await onCreateLog(payload);
          }}
        />
      )}

      {/* Riwayat Aktivitas Harian */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <h3 className="font-bold text-[#0D2B6B] text-base">
            Riwayat Aktivitas Harian
          </h3>

          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari aktivitas, output, kendala..."
              className="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 min-w-[200px]"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "ALL" | LogStatus)
              }
              className="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="ALL">Semua Status</option>
              <option value="Done">Done</option>
              <option value="In Progress">In Progress</option>
              <option value="Blocked">Blocked</option>
            </select>

            {isManager && (
              <select
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="ALL">Semua Karyawan</option>
                {Object.values(usersMap)
                  .filter((u) => u.role === "karyawan")
                  .map((u) => (
                    <option key={u.user_id} value={u.user_id}>
                      {u.nama} ({u.sub_divisi})
                    </option>
                  ))}
              </select>
            )}
          </div>
        </div>

        {/* Tampilan Kartu Ringkas untuk Mobile (< 640px) */}
        <div className="sm:hidden space-y-3">
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              Belum ada log aktivitas yang sesuai filter.
            </p>
          ) : (
            filtered.map((l) => {
              const linkedProject = l.project_id
                ? projectsMap[l.project_id]
                : undefined;
              return (
                <div
                  key={l.log_id}
                  className="p-3.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0D2B6B]">
                      {l.tanggal}
                    </span>
                    <StatusBadge status={l.status} />
                  </div>

                  {isManager && (
                    <p className="text-xs font-bold text-slate-800">
                      {usersMap[l.user_id]?.nama || l.user_id}{" "}
                      <span className="text-sky-700 font-semibold">
                        ({usersMap[l.user_id]?.sub_divisi || "-"})
                      </span>
                    </p>
                  )}

                  <p className="text-xs font-semibold text-slate-900">
                    {l.aktivitas}
                  </p>

                  <div className="text-[11px] text-slate-600 space-y-1 pt-1 border-t border-slate-200/60">
                    <p>
                      <span className="font-semibold text-slate-700">
                        Kategori:
                      </span>{" "}
                      {l.kategori_jobdesc}
                      {linkedProject
                        ? ` • Projek: ${linkedProject.judul_projek}`
                        : ""}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-700">
                        Output:
                      </span>{" "}
                      {l.output_hasil || "-"}
                    </p>
                    {l.kendala && (
                      <p className="text-red-700 font-semibold">
                        Kendala: {l.kendala}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Tampilan Tabel untuk Tablet & Desktop (>= 640px) */}
        <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200/70">
          <table className="w-full text-left border-collapse text-sm min-w-[720px]">
            <thead>
              <tr className="bg-[#0A1931] text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4">Tanggal</th>
                {isManager && <th className="py-3.5 px-4">Karyawan</th>}
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Aktivitas</th>
                <th className="py-3.5 px-4">Output</th>
                <th className="py-3.5 px-4">Kendala</th>
                <th className="py-3.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={isManager ? 7 : 6}
                    className="py-6 text-center text-xs text-slate-500"
                  >
                    Belum ada log aktivitas yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filtered.map((l) => {
                  const linkedProject = l.project_id
                    ? projectsMap[l.project_id]
                    : undefined;
                  return (
                    <tr
                      key={l.log_id}
                      className="hover:bg-sky-50/40 transition align-top"
                    >
                      <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium text-slate-700">
                        {l.tanggal}
                      </td>
                      {isManager && (
                        <td className="py-3.5 px-4 text-xs font-bold text-slate-900 whitespace-nowrap">
                          {usersMap[l.user_id]?.nama || l.user_id}
                          <span className="block text-[11px] font-semibold text-sky-700">
                            {usersMap[l.user_id]?.sub_divisi || ""}
                          </span>
                        </td>
                      )}
                      <td className="py-3.5 px-4 text-xs text-slate-700">
                        <span className="font-semibold block">
                          {l.kategori_jobdesc}
                        </span>
                        {linkedProject && (
                          <span className="text-[11px] text-sky-700">
                            {linkedProject.judul_projek}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-900 font-medium">
                        {l.aktivitas}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {l.output_hasil || "-"}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-red-700 font-semibold">
                        {l.kendala || "-"}
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusBadge status={l.status} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DailyLogsPage;
