import React, { useMemo, useState } from "react";
import { ClipboardCheck, Plus, Search } from "lucide-react";
import type {
  DailyLogEntry,
  DailyLogStatus,
  JobdescCategory,
  ProjectAssignment,
  UserProfile,
} from "../types/tracker";
import { StatusBadge } from "../components/common/StatusBadge";

interface DailyLogsPageProps {
  currentUser: UserProfile;
  logs: DailyLogEntry[];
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
  const today = new Date().toISOString().slice(0, 10);
  const [tanggal, setTanggal] = useState(today);
  const [projectId, setProjectId] = useState("");
  const [kategori, setKategori] = useState<JobdescCategory>("Rutinitas Divisi");
  const [aktivitas, setAktivitas] = useState("");
  const [outputHasil, setOutputHasil] = useState("");
  const [status, setStatus] = useState<DailyLogStatus>("Done");
  const [kendala, setKendala] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((l) => {
      const u = usersMap[l.user_id];
      const matchDiv =
        subDivisiFilter === "ALL" ? true : u?.sub_divisi === subDivisiFilter;
      const matchSearch =
        !q ||
        l.aktivitas.toLowerCase().includes(q) ||
        l.output_hasil.toLowerCase().includes(q) ||
        (u?.nama || l.user_id).toLowerCase().includes(q);
      return matchDiv && matchSearch;
    });
  }, [logs, usersMap, subDivisiFilter, search]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aktivitas.trim() || submitting) return;
    setSubmitting(true);
    try {
      await onCreateLog({
        tanggal,
        user_id: currentUser.user_id,
        project_id: projectId,
        kategori_jobdesc: kategori,
        aktivitas: aktivitas.trim(),
        output_hasil: outputHasil.trim(),
        status,
        kendala: kendala.trim(),
      });
      setAktivitas("");
      setOutputHasil("");
      setKendala("");
      setProjectId("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-w-0 space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full mb-2">
            Log Harian & Jobdesc
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2B6B]">
            Catatan Aktivitas Harian SDT & STC
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Input aktivitas harian, keterkaitan projek, output, dan kendala
            lapangan.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-[#0D2B6B] bg-sky-50 border border-sky-200 px-3.5 py-2 rounded-xl shrink-0">
          <ClipboardCheck className="w-4 h-4 text-sky-600" />
          <span>{filteredLogs.length} Catatan Log</span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4 text-sm"
      >
        <h3 className="font-bold text-[#0D2B6B] text-base">
          Input Log Aktivitas Baru
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Tanggal *
            </label>
            <input
              type="date"
              required
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Kategori Jobdesc *
            </label>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value as JobdescCategory)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="Rutinitas Divisi">Rutinitas Divisi</option>
              <option value="Projek Penugasan">Projek Penugasan</option>
              <option value="Administrasi & KTA">Administrasi & KTA</option>
              <option value="Koordinasi">Koordinasi</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Terkait Projek (Opsional)
            </label>
            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="">-- Non-Projek / Rutin --</option>
              {projects.map((p) => (
                <option key={p.project_id} value={p.project_id}>
                  {p.project_id} - {p.judul_projek}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Status *
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as DailyLogStatus)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="Done">Done</option>
              <option value="In Progress">In Progress</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Aktivitas / Kegiatan *
            </label>
            <input
              type="text"
              required
              value={aktivitas}
              onChange={(e) => setAktivitas(e.target.value)}
              placeholder="Uraian singkat aktivitas yang dikerjakan..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Output / Capaian Hasil
            </label>
            <input
              type="text"
              value={outputHasil}
              onChange={(e) => setOutputHasil(e.target.value)}
              placeholder="Hasil terukur / dokumen / jumlah tindak lanjut..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5">
          <div className="flex-1">
            <label className="block font-semibold text-slate-700 mb-1">
              Kendala / Catatan Hambatannya (Jika Ada)
            </label>
            <input
              type="text"
              value={kendala}
              onChange={(e) => setKendala(e.target.value)}
              placeholder="Tuliskan kendala bila status Blocked atau tertunda..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D2B6B] text-white font-semibold hover:bg-[#0A1931] disabled:opacity-50 transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{submitting ? "Menyimpan..." : "Simpan Log"}</span>
          </button>
        </div>
      </form>

      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-[#0D2B6B] text-base">
            Riwayat Log Aktivitas
          </h3>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari personil, aktivitas, output..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200/80">
          <table className="w-full text-left border-collapse text-sm min-w-[780px]">
            <thead>
              <tr className="bg-[#0A1931] text-white text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Personil</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Aktivitas</th>
                <th className="py-3 px-4">Output</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Kendala</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-xs text-slate-500"
                  >
                    Belum ada data log aktivitas yang cocok.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((l) => (
                  <tr key={l.log_id} className="hover:bg-sky-50/40 align-top">
                    <td className="py-3 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                      {l.tanggal}
                    </td>
                    <td className="py-3 px-4 text-xs font-bold text-[#0D2B6B] whitespace-nowrap">
                      {usersMap[l.user_id]?.nama || l.user_id}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                      {l.kategori_jobdesc}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-900 font-medium max-w-xs">
                      {l.aktivitas}
                      {l.project_id && (
                        <span className="block text-[11px] text-sky-700 font-semibold mt-0.5">
                          Projek: {l.project_id}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700 max-w-xs">
                      {l.output_hasil || "-"}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusBadge status={l.status} />
                    </td>
                    <td className="py-3 px-4 text-xs text-red-700 max-w-xs">
                      {l.kendala || "-"}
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
