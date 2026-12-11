import React, { useState } from "react";
import type {
  DailyLog,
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
  onCreateLog: (payload: Record<string, unknown>) => Promise<void>;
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

  const filtered = logs.filter((l) => {
    const owner = usersMap[l.user_id];
    const matchDiv =
      subDivisiFilter === "ALL" ? true : owner?.sub_divisi === subDivisiFilter;
    const matchUser =
      selectedUserId === "ALL" ? true : l.user_id === selectedUserId;
    return matchDiv && matchUser;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Daily Jobdesc Log</h2>
        <p className="text-sm text-slate-500">
          {isManager
            ? "Monitoring aktivitas kerja harian seluruh anggota tim."
            : "Catat aktivitas pekerjaan harian, output, dan kendala kamu."}
        </p>
      </div>

      {!isManager && (
        <DailyLogForm
          projects={projects}
          onSubmit={async (payload) => {
            await onCreateLog(payload);
          }}
        />
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-slate-900 text-sm">
            Riwayat Aktivitas Harian
          </h3>
          {isManager && (
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white"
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                <th className="py-2.5 px-3">Tanggal</th>
                {isManager && <th className="py-2.5 px-3">Karyawan</th>}
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Aktivitas</th>
                <th className="py-2.5 px-3">Output</th>
                <th className="py-2.5 px-3">Kendala</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={isManager ? 7 : 6}
                    className="py-6 text-center text-slate-500"
                  >
                    Belum ada log aktivitas.
                  </td>
                </tr>
              ) : (
                filtered.map((l) => (
                  <tr key={l.log_id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 text-xs whitespace-nowrap">
                      {l.tanggal}
                    </td>
                    {isManager && (
                      <td className="py-2.5 px-3 text-xs font-medium">
                        {usersMap[l.user_id]?.nama || l.user_id}
                      </td>
                    )}
                    <td className="py-2.5 px-3 text-xs">
                      {l.kategori_jobdesc}
                    </td>
                    <td className="py-2.5 px-3 text-xs">{l.aktivitas}</td>
                    <td className="py-2.5 px-3 text-xs text-slate-600">
                      {l.output_hasil || "-"}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-red-700">
                      {l.kendala || "-"}
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusBadge status={l.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
