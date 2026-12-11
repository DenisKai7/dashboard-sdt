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
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <h3 className="font-bold text-slate-900">
            Deteksi Jobdesc & Projek Belum Ter-Handle
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-200">
          {totalIssues} Item Perlu Perhatian
        </span>
      </div>

      {totalIssues === 0 ? (
        <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          Semua projek dan log harian berjalan lancar. Tidak ada bottleneck atau
          keterlambatan.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {/* Blocked Projects */}
          <div className="border border-red-100 bg-red-50/40 rounded-lg p-3.5">
            <div className="flex items-center gap-1.5 font-semibold text-red-800 mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Projek Blocked ({alerts.blockedProjects.length})</span>
            </div>
            {alerts.blockedProjects.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada projek blocked.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {alerts.blockedProjects.map((p) => (
                  <li
                    key={p.project_id}
                    className="text-xs text-slate-800 bg-white p-2 rounded border border-red-100"
                  >
                    <span className="font-semibold">{p.judul_projek}</span>{" "}
                    <span className="text-slate-500">
                      (PIC: {usersMap[p.pic_user_id]?.nama || p.pic_user_id})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Overdue Projects */}
          <div className="border border-amber-100 bg-amber-50/40 rounded-lg p-3.5">
            <div className="flex items-center gap-1.5 font-semibold text-amber-800 mb-2">
              <Clock className="w-4 h-4" />
              <span>Projek Overdue ({alerts.overdueProjects.length})</span>
            </div>
            {alerts.overdueProjects.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada projek lewat deadline.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {alerts.overdueProjects.map((p) => (
                  <li
                    key={p.project_id}
                    className="text-xs text-slate-800 bg-white p-2 rounded border border-amber-100"
                  >
                    <span className="font-semibold">{p.judul_projek}</span>{" "}
                    <span className="text-red-600 font-medium">
                      • Deadline {p.deadline}
                    </span>{" "}
                    <span className="text-slate-500">
                      ({usersMap[p.pic_user_id]?.nama || p.pic_user_id})
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Blocked Logs */}
          <div className="border border-rose-100 bg-rose-50/30 rounded-lg p-3.5">
            <div className="flex items-center gap-1.5 font-semibold text-rose-800 mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Kendala pada Daily Log ({alerts.blockedLogs.length})</span>
            </div>
            {alerts.blockedLogs.length === 0 ? (
              <p className="text-xs text-slate-500">
                Tidak ada log berstatus Blocked.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {alerts.blockedLogs.map((l) => (
                  <li
                    key={l.log_id}
                    className="text-xs text-slate-800 bg-white p-2 rounded border border-rose-100"
                  >
                    <span className="font-semibold">
                      {usersMap[l.user_id]?.nama || l.user_id}:
                    </span>{" "}
                    <span>{l.kendala || l.aktivitas}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Idle Employees */}
          <div className="border border-slate-200 bg-slate-50 rounded-lg p-3.5">
            <div className="flex items-center gap-1.5 font-semibold text-slate-800 mb-2">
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
              <ul className="space-y-1.5">
                {alerts.idleEmployees.map((emp) => (
                  <li
                    key={emp.user_id}
                    className="text-xs text-slate-800 bg-white p-2 rounded border border-slate-200"
                  >
                    <span className="font-semibold">{emp.nama}</span>{" "}
                    <span className="text-slate-500">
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
