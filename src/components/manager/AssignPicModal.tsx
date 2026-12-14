import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!picUserId && employees.length > 0) {
      setPicUserId(employees[0].user_id);
    }
  }, [employees, picUserId]);

  if (!open) return null;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judulProjek.trim() || !picUserId || submitting) return;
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
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden my-auto">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0A1931] text-white">
          <div className="flex items-center gap-2 min-w-0">
            <PlusCircle className="w-5 h-5 text-sky-400 shrink-0" />
            <h3 className="font-bold text-sm sm:text-base truncate">
              Buat Projek & Tunjuk PIC
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-lg cursor-pointer"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="p-5 sm:p-6 space-y-4 text-sm"
        >
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Judul Projek / Penugasan *
            </label>
            <input
              type="text"
              required
              value={judulProjek}
              onChange={(e) => setJudulProjek(e.target.value)}
              placeholder="Contoh: Penyusunan Modul Pelatihan K3 Umum"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Sub-Divisi *
              </label>
              <select
                value={subDivisi}
                onChange={(e) => setSubDivisi(e.target.value as "SDT" | "STC")}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="SDT">SDT (Development Training)</option>
                <option value="STC">STC (Training Center)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                PIC Utama *
              </label>
              <select
                value={picUserId}
                onChange={(e) => setPicUserId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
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
              <label className="block font-semibold text-slate-700 mb-1">
                Prioritas
              </label>
              <select
                value={prioritas}
                onChange={(e) => setPrioritas(e.target.value as PriorityLevel)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Mulai
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Deadline *
              </label>
              <input
                type="date"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Deskripsi & Ekspektasi Output
            </label>
            <textarea
              rows={2}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Detail target output yang diharapkan..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Catatan Manager
            </label>
            <input
              type="text"
              value={catatanManager}
              onChange={(e) => setCatatanManager(e.target.value)}
              placeholder="Arahan tambahan atau acuan standar..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-[#0D2B6B] text-white font-semibold hover:bg-[#0A1931] disabled:opacity-50 transition cursor-pointer"
            >
              {submitting ? "Menyimpan..." : "Simpan & Tugaskan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
