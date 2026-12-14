import React, { useState } from "react";
import { Send } from "lucide-react";
import type {
  LogCategory,
  LogStatus,
  ProjectAssignment,
} from "../../types/tracker";

interface DailyLogFormProps {
  projects: ProjectAssignment[];
  onSubmit: (payload: {
    tanggal: string;
    project_id: string;
    kategori_jobdesc: LogCategory;
    aktivitas: string;
    output_hasil: string;
    status: LogStatus;
    kendala: string;
  }) => Promise<void>;
}

export const DailyLogForm: React.FC<DailyLogFormProps> = ({
  projects,
  onSubmit,
}) => {
  const today = new Date().toISOString().slice(0, 10);
  const [tanggal, setTanggal] = useState(today);
  const [projectId, setProjectId] = useState("");
  const [kategori, setKategori] = useState<LogCategory>("Rutinitas Divisi");
  const [aktivitas, setAktivitas] = useState("");
  const [outputHasil, setOutputHasil] = useState("");
  const [status, setStatus] = useState<LogStatus>("Done");
  const [kendala, setKendala] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aktivitas.trim()) return;
    if (status === "Blocked" && !kendala.trim()) {
      alert("Harap isi keterangan kendala jika status Blocked.");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        tanggal,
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
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4 text-sm"
    >
      <h3 className="font-bold text-[#0D2B6B] text-base">
        Input Daily Jobdesc Log
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Tanggal
          </label>
          <input
            type="date"
            required
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Kategori Jobdesc
          </label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value as LogCategory)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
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
            className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="">-- Non-Projek / Rutin --</option>
            {projects.map((p) => (
              <option key={p.project_id} value={p.project_id}>
                {p.judul_projek}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block font-semibold text-slate-700 mb-1">
          Aktivitas yang Dikerjakan *
        </label>
        <textarea
          rows={2}
          required
          value={aktivitas}
          onChange={(e) => setAktivitas(e.target.value)}
          placeholder="Jelaskan pekerjaan atau progres jobdesc hari ini..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Output / Hasil
          </label>
          <input
            type="text"
            value={outputHasil}
            onChange={(e) => setOutputHasil(e.target.value)}
            placeholder="Contoh: 1 modul selesai, 20 peserta terdata"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-700 mb-1">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as LogStatus)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="Done">Done</option>
            <option value="In Progress">In Progress</option>
            <option value="Blocked">Blocked (Ada Kendala)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-semibold text-slate-700 mb-1">
          Kendala / Hambatan {status === "Blocked" ? "*" : "(Opsional)"}
        </label>
        <input
          type="text"
          required={status === "Blocked"}
          value={kendala}
          onChange={(e) => setKendala(e.target.value)}
          placeholder="Tuliskan kendala jika ada hambatan atau butuh arahan manager..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D2B6B] text-white font-semibold hover:bg-[#0A1931] disabled:opacity-50 transition cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{saving ? "Menyimpan..." : "Simpan Daily Log"}</span>
      </button>
    </form>
  );
};
