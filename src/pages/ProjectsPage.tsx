import React, { useMemo, useState } from "react";
import { Plus, Search, Calendar, UserCheck } from "lucide-react";
import type {
  ProjectAssignment,
  ProjectStatus,
  UserProfile,
} from "../types/tracker";
import { StatusBadge } from "../components/common/StatusBadge";
import { AssignPicModal } from "../components/manager/AssignPicModal";

interface ProjectsPageProps {
  currentUser: UserProfile;
  projects: ProjectAssignment[];
  employees: UserProfile[];
  usersMap: Record<string, UserProfile>;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  onCreateProject: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateProject: (payload: Record<string, unknown>) => Promise<void>;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  currentUser,
  projects,
  employees,
  usersMap,
  subDivisiFilter,
  onCreateProject,
  onUpdateProject,
}) => {
  const isManager = currentUser.role === "manager";
  const [modalOpen, setModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"ALL" | ProjectStatus>(
    "ALL",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const todayIso = new Date().toISOString().slice(0, 10);

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchDiv =
        subDivisiFilter === "ALL" ? true : p.sub_divisi === subDivisiFilter;
      const matchStatus =
        statusFilter === "ALL" ? true : p.status_projek === statusFilter;
      const picName = (
        usersMap[p.pic_user_id]?.nama || p.pic_user_id
      ).toLowerCase();
      const matchQuery =
        !q ||
        p.judul_projek.toLowerCase().includes(q) ||
        p.deskripsi.toLowerCase().includes(q) ||
        picName.includes(q);

      return matchDiv && matchStatus && matchQuery;
    });
  }, [projects, subDivisiFilter, statusFilter, searchQuery, usersMap]);

  const handleQuickStatus = async (
    project: ProjectAssignment,
    nextStatus: ProjectStatus,
  ) => {
    setUpdatingId(project.project_id);
    try {
      const nextProgress =
        nextStatus === "Completed" ? 100 : project.progress_persen;
      await onUpdateProject({
        project_id: project.project_id,
        status_projek: nextStatus,
        progress_persen: nextProgress,
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleProgressCommit = async (
    project: ProjectAssignment,
    rawVal: number,
  ) => {
    const clamped = Math.max(
      0,
      Math.min(100, Number.isNaN(rawVal) ? 0 : rawVal),
    );
    if (clamped === project.progress_persen) return;
    setUpdatingId(project.project_id);
    try {
      await onUpdateProject({
        project_id: project.project_id,
        progress_persen: clamped,
        status_projek:
          clamped === 100 && isManager ? "Completed" : project.status_projek,
      });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full mb-2">
            {isManager ? "Penugasan & PIC" : "Penugasan Aktif"}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2B6B]">
            {isManager
              ? "Manajemen Projek & Penunjukan PIC"
              : "Daftar Projek & Tugas Saya"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Pantau progres, deadline, dan status penyelesaian tugas divisi SDT &
            STC.
          </p>
        </div>

        {isManager && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D2B6B] text-white text-sm font-semibold hover:bg-[#0A1931] transition cursor-pointer shrink-0 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Projek & Tunjuk PIC</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center justify-between md:justify-start gap-3">
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Daftar Projek ({visibleProjects.length})
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari projek atau nama PIC..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "ALL" | ProjectStatus)
              }
              className="text-xs border border-slate-300 rounded-xl px-3 py-1.5 bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="ALL">Semua Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Blocked">Blocked</option>
              <option value="Waiting Review">Waiting Review</option>
              <option value="Revision">Revision</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Mobile View (< 640px): Card List */}
        <div className="sm:hidden space-y-3">
          {visibleProjects.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              Tidak ada projek yang ditampilkan.
            </p>
          ) : (
            visibleProjects.map((p) => {
              const isOverdue =
                p.status_projek !== "Completed" &&
                p.deadline &&
                p.deadline < todayIso;
              return (
                <div
                  key={p.project_id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-100 text-[#0D2B6B] mr-1.5">
                        {p.sub_divisi}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Prioritas: {p.prioritas}
                      </span>
                      <p className="text-sm font-bold text-slate-900 mt-1">
                        {p.judul_projek}
                      </p>
                    </div>
                    <StatusBadge status={p.status_projek} />
                  </div>

                  {p.deskripsi && (
                    <p className="text-xs text-slate-600">{p.deskripsi}</p>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs bg-white p-2.5 rounded-lg border border-slate-200/70">
                    <div className="flex items-center gap-1.5 text-slate-700 min-w-0">
                      <UserCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span className="truncate font-semibold">
                        {usersMap[p.pic_user_id]?.nama || p.pic_user_id}
                      </span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 justify-end font-semibold ${
                        isOverdue ? "text-red-600" : "text-slate-700"
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>{p.deadline}</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">
                        Progres
                      </span>
                      <span className="font-extrabold text-[#0D2B6B]">
                        {p.progress_persen}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D2B6B] rounded-full transition-all"
                        style={{
                          width: `${Math.max(0, Math.min(100, p.progress_persen))}%`,
                        }}
                      />
                    </div>
                  </div>

                  {p.catatan_manager && (
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2.5 py-1.5">
                      Catatan: {p.catatan_manager}
                    </p>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-slate-600">
                      Status:
                    </label>
                    <select
                      disabled={updatingId === p.project_id}
                      value={p.status_projek}
                      onChange={(e) =>
                        handleQuickStatus(p, e.target.value as ProjectStatus)
                      }
                      className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-semibold text-slate-900"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Blocked">Blocked</option>
                      <option value="Waiting Review">Waiting Review</option>
                      {isManager && <option value="Revision">Revision</option>}
                      {isManager && (
                        <option value="Completed">Completed</option>
                      )}
                    </select>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Tablet & Desktop View (>= 640px): Responsive Table */}
        <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left border-collapse text-sm min-w-[740px]">
            <thead>
              <tr className="bg-[#0A1931] text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4">Projek</th>
                <th className="py-3.5 px-4">Divisi</th>
                <th className="py-3.5 px-4">PIC</th>
                <th className="py-3.5 px-4">Deadline</th>
                <th className="py-3.5 px-4">Progres</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleProjects.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-xs text-slate-500"
                  >
                    Tidak ada projek yang ditampilkan.
                  </td>
                </tr>
              ) : (
                visibleProjects.map((p) => {
                  const isOverdue =
                    p.status_projek !== "Completed" &&
                    p.deadline &&
                    p.deadline < todayIso;
                  return (
                    <tr
                      key={p.project_id}
                      className="hover:bg-sky-50/40 transition align-top"
                    >
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="font-bold text-slate-900">
                          {p.judul_projek}
                        </p>
                        {p.deskripsi && (
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                            {p.deskripsi}
                          </p>
                        )}
                        {p.catatan_manager && (
                          <p className="text-xs text-amber-800 mt-1 font-medium">
                            Catatan: {p.catatan_manager}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-bold text-[#0D2B6B] whitespace-nowrap">
                        {p.sub_divisi}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-semibold text-slate-800 whitespace-nowrap">
                        {usersMap[p.pic_user_id]?.nama || p.pic_user_id}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-xs whitespace-nowrap font-semibold ${
                          isOverdue ? "text-red-600" : "text-slate-700"
                        }`}
                      >
                        {p.deadline}
                      </td>
                      <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            disabled={updatingId === p.project_id}
                            defaultValue={p.progress_persen}
                            onBlur={(e) =>
                              handleProgressCommit(p, Number(e.target.value))
                            }
                            className="w-16 border border-slate-300 rounded-lg px-2 py-1 text-xs font-bold text-[#0D2B6B] focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                          <span className="font-extrabold text-[#0D2B6B]">
                            %
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={p.status_projek} />
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <select
                          disabled={updatingId === p.project_id}
                          value={p.status_projek}
                          onChange={(e) =>
                            handleQuickStatus(
                              p,
                              e.target.value as ProjectStatus,
                            )
                          }
                          className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Blocked">Blocked</option>
                          <option value="Waiting Review">Waiting Review</option>
                          {isManager && (
                            <option value="Revision">Revision</option>
                          )}
                          {isManager && (
                            <option value="Completed">Completed</option>
                          )}
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AssignPicModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        employees={employees}
        onSubmit={async (payload) => {
          await onCreateProject(payload);
        }}
      />
    </div>
  );
};

export default ProjectsPage;
