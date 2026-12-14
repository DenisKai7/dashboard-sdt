import React from "react";
import { AlertTriangle, Clock, ShieldAlert, UserX } from "lucide-react";
import type { DashboardAlerts, UserProfile } from "../../types/tracker";

interface BottleneckAlertProps {
  alerts: DashboardAlerts;
  usersMap: Record<string, UserProfile>;
}

export const BottleneckAlert: React.FC<BottleneckAlertProps> = ({
  alerts,
  usersMap,
}) => {
  const totalIssues =
    alerts.blockedProjects.length +
    alerts.overdueProjects.length +
    alerts.blockedLogs.length +
    alerts.idleEmployees.length;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <h3 className="font-bold text-[#0D2B6B] text-base">
            Deteksi Jobdesc & Projek Belum Ter-Handle
          </h3>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 self-start sm:self-auto">
          {totalIssues} Item Perlu Perhatian
        </span>
      </div>

      {totalIssues === 0 ? (
        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
          Semua projek dan log harian berjalan lancar. Tidak ada bottleneck atau
          keterlambatan.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="border border-red-100 bg-red-50/40 rounded-xl p-4">
            <div className="flex items-center gap-1.5 font-bold text-red-800 mb-2.5">
              <ShieldAlert className="w-4 h-4" />
              <span>Projek Blocked ({alerts.blockedProjects.length})</span>
            </div>
            {alerts.blockedProjects.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada projek blocked.
              </p>
            ) : (
              <ul className="space-y-2">
                {alerts.blockedProjects.map((p) => (
                  <li
                    key={p.project_id}
                    className="text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-red-100 shadow-2xs"
                  >
                    <span className="font-bold text-slate-900">
                      {p.judul_projek}
                    </span>{" "}
                    <span className="text-slate-600">
                      (PIC: {usersMap[p.pic_user_id]?.nama || p.pic_user_id})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border border-amber-100 bg-amber-50/40 rounded-xl p-4">
            <div className="flex items-center gap-1.5 font-bold text-amber-800 mb-2.5">
              <Clock className="w-4 h-4" />
              <span>Projek Overdue ({alerts.overdueProjects.length})</span>
            </div>
            {alerts.overdueProjects.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada projek lewat deadline.
              </p>
            ) : (
              <ul className="space-y-2">
                {alerts.overdueProjects.map((p) => (
                  <li
                    key={p.project_id}
                    className="text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-amber-100 shadow-2xs"
                  >
                    <span className="font-bold text-slate-900">
                      {p.judul_projek}
                    </span>{" "}
                    <span className="text-red-600 font-bold">
                      • Deadline {p.deadline}
                    </span>{" "}
                    <span className="text-slate-600">
                      ({usersMap[p.pic_user_id]?.nama || p.pic_user_id})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border border-rose-100 bg-rose-50/30 rounded-xl p-4">
            <div className="flex items-center gap-1.5 font-bold text-rose-800 mb-2.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Kendala pada Daily Log ({alerts.blockedLogs.length})</span>
            </div>
            {alerts.blockedLogs.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada log berstatus Blocked.
              </p>
            ) : (
              <ul className="space-y-2">
                {alerts.blockedLogs.map((l) => (
                  <li
                    key={l.log_id}
                    className="text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-rose-100 shadow-2xs"
                  >
                    <span className="font-bold text-slate-900">
                      {usersMap[l.user_id]?.nama || l.user_id}:
                    </span>{" "}
                    <span>{l.kendala || l.aktivitas}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border border-slate-200 bg-slate-50 rounded-xl p-4">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-2.5">
              <UserX className="w-4 h-4" />
              <span>
                Belum Update Log ≥ 2 Hari ({alerts.idleEmployees.length})
              </span>
            </div>
            {alerts.idleEmployees.length === 0 ? (
              <p className="text-xs text-slate-500">
                Seluruh karyawan aktif mengisi log.
              </p>
            ) : (
              <ul className="space-y-2">
                {alerts.idleEmployees.map((emp) => (
                  <li
                    key={emp.user_id}
                    className="text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs"
                  >
                    <span className="font-bold text-slate-900">{emp.nama}</span>{" "}
                    <span className="text-slate-600">
                      ({emp.sub_divisi} - {emp.jabatan})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
