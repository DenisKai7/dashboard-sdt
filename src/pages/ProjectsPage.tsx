import React, { useState } from "react";
import { Plus } from "lucide-react";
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

  const visibleProjects = projects.filter((p) =>
    subDivisiFilter === "ALL" ? true : p.sub_divisi === subDivisiFilter,
  );

  const handleQuickStatus = async (
    project: ProjectAssignment,
    nextStatus: ProjectStatus,
  ) => {
    const nextProgress =
      nextStatus === "Completed" ? 100 : project.progress_persen;
    await onUpdateProject({
      project_id: project.project_id,
      status_projek: nextStatus,
      progress_persen: nextProgress,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {isManager
              ? "Manajemen Projek & Penunjukan PIC"
              : "Daftar Projek & Tugas Saya"}
          </h2>
          <p className="text-sm text-slate-500">
            Pantau progres, deadline, dan status penyelesaian tugas divisi.
          </p>
        </div>

        {isManager && (
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Projek & Tunjuk PIC</span>
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                <th className="py-3 px-4">Projek</th>
                <th className="py-3 px-4">Divisi</th>
                <th className="py-3 px-4">PIC</th>
                <th className="py-3 px-4">Deadline</th>
                <th className="py-3 px-4">Progres</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-500">
                    Tidak ada projek yang ditampilkan.
                  </td>
                </tr>
              ) : (
                visibleProjects.map((p) => (
                  <tr key={p.project_id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900">
                        {p.judul_projek}
                      </p>
                      {p.catatan_manager && (
                        <p className="text-xs text-amber-700 mt-0.5">
                          Catatan: {p.catatan_manager}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      {p.sub_divisi}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {usersMap[p.pic_user_id]?.nama || p.pic_user_id}
                    </td>
                    <td className="py-3 px-4 text-xs">{p.deadline}</td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      {p.progress_persen}%
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={p.status_projek} />
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={p.status_projek}
                        onChange={(e) =>
                          handleQuickStatus(p, e.target.value as ProjectStatus)
                        }
                        className="text-xs border border-slate-300 rounded-md px-2 py-1.5 bg-white"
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
                ))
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
