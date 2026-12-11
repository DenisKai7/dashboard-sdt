import React, { useState } from "react";
import { X, PlusCircle } from "lucide-react";
import type { PriorityLevel, UserProfile } from "../../types/tracker";

interface AssignPicModalProps {
  open: boolean;
  onClose: () => void;
  employees: UserProfile[];
  onSubmit: (payload: {
    judul_projek: string;
    deskripsi: string;
    sub_divisi: "SDT" | "STC";
    pic_user_id: string;
    prioritas: PriorityLevel;
    start_date: string;
    deadline: string;
    catatan_manager: string;
  }) => Promise<void>;
}

export const AssignPicModal: React.FC<AssignPicModalProps> = ({
  open,
  onClose,
  employees,
  onSubmit,
}) => {
  const today = new Date().toISOString().slice(0, 10);
  const [judulProjek, setJudulProjek] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [subDivisi, setSubDivisi] = useState<"SDT" | "STC">("SDT");
  const [picUserId, setPicUserId] = useState(employees[0]?.user_id || "");
  const [prioritas, setPrioritas] = useState<PriorityLevel>("High");
  const [startDate, setStartDate] = useState(today);
  const [deadline, setDeadline] = useState(today);
  const [catatanManager, setCatatanManager] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judulProjek.trim() || !picUserId) return;
    setSubmitting(true);
    try {
      await onSubmit({
        judul_projek: judulProjek.trim(),
        deskripsi: deskripsi.trim(),
        sub_divisi: subDivisi,
        pic_user_id: picUserId,
        prioritas,
        start_date: startDate,
        deadline,
        catatan_manager: catatanManager.trim(),
      });
      setJudulProjek("");
      setDeskripsi("");
      setCatatanManager("");
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-slate-900">
              Buat Projek & Tunjuk PIC
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-4 text-sm">
          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Judul Projek / Penugasan *
            </label>
            <input
              type="text"
              required
              value={judulProjek}
              onChange={(e) => setJudulProjek(e.target.value)}
              placeholder="Contoh: Penyusunan Modul Pelatihan K3 Umum"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Sub-Divisi *
              </label>
              <select
                value={subDivisi}
                onChange={(e) => setSubDivisi(e.target.value as "SDT" | "STC")}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
              >
                <option value="SDT">SDT (Development Training)</option>
                <option value="STC">STC (Training Center)</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">
                PIC Utama *
              </label>
              <select
                value={picUserId}
                onChange={(e) => setPicUserId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
              >
                {employees.map((emp) => (
                  <option key={emp.user_id} value={emp.user_id}>
                    {emp.nama} ({emp.sub_divisi})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Prioritas
              </label>
              <select
                value={prioritas}
                onChange={(e) => setPrioritas(e.target.value as PriorityLevel)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Mulai
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Deadline *
              </label>
              <input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Deskripsi & Ekspektasi Output
            </label>
            <textarea
              rows={2}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Detail target output yang diharapkan..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Catatan Manager
            </label>
            <input
              type="text"
              value={catatanManager}
              onChange={(e) => setCatatanManager(e.target.value)}
              placeholder="Arahan tambahan atau acuan standar..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : "Simpan & Tugaskan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
