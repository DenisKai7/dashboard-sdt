import React, { useEffect, useState } from "react";
import type { TargetKPI, UserProfile } from "../types/tracker";

interface TargetsKpiPageProps {
  currentUser: UserProfile;
  targets: TargetKPI[];
  employees: UserProfile[];
  usersMap: Record<string, UserProfile>;
  subDivisiFilter: "ALL" | "SDT" | "STC";
  onCreateTarget: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateRealization: (
    target_id: string,
    realisasi_angka: number,
  ) => Promise<void>;
}

export const TargetsKpiPage: React.FC<TargetsKpiPageProps> = ({
  currentUser,
  targets,
  employees,
  usersMap,
  subDivisiFilter,
  onCreateTarget,
  onUpdateRealization,
}) => {
  const isManager = currentUser.role === "manager";
  const [periode, setPeriode] = useState("2026-12");
  const [userId, setUserId] = useState(employees[0]?.user_id || "");
  const [indikator, setIndikator] = useState("");
  const [targetAngka, setTargetAngka] = useState<number>(1);
  const [satuan, setSatuan] = useState("Modul");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!userId && employees.length > 0) {
      setUserId(employees[0].user_id);
    }
  }, [employees, userId]);

  const visibleTargets = targets.filter((t) => {
    const owner = usersMap[t.user_id];
    return subDivisiFilter === "ALL"
      ? true
      : owner?.sub_divisi === subDivisiFilter;
  });

  const handleAddTarget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!indikator.trim() || !userId || targetAngka <= 0 || submitting) return;
    setSubmitting(true);
    try {
      await onCreateTarget({
        periode,
        user_id: userId,
        indikator_kpi: indikator.trim(),
        target_angka: Number(targetAngka),
        realisasi_angka: 0,
        satuan: satuan.trim() || "Item",
      });
      setIndikator("");
      setTargetAngka(1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0D2B6B]">
          Target & KPI Tracking
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Pantau target bulanan dan update realisasi capaian performa.
        </p>
      </div>

      {isManager && (
        <form
          onSubmit={handleAddTarget}
          className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3.5 text-sm items-end"
        >
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">
              Periode
            </label>
            <input
              type="month"
              value={periode}
              onChange={(e) => setPeriode(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block font-semibold text-slate-700 mb-1">
              Karyawan
            </label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {employees.map((emp) => (
                <option key={emp.user_id} value={emp.user_id}>
                  {emp.nama} ({emp.sub_divisi})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block font-semibold text-slate-700 mb-1">
              Indikator KPI
            </label>
            <input
              type="text"
              required
              value={indikator}
              onChange={(e) => setIndikator(e.target.value)}
              placeholder="Contoh: Penyelesaian Modul Pelatihan"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="md:col-span-4 flex items-end gap-2">
            <div className="w-20 shrink-0">
              <label className="block font-semibold text-slate-700 mb-1">
                Target
              </label>
              <input
                type="number"
                min={1}
                required
                value={targetAngka}
                onChange={(e) => setTargetAngka(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="flex-1 min-w-0">
              <label className="block font-semibold text-slate-700 mb-1">
                Satuan
              </label>
              <input
                type="text"
                value={satuan}
                onChange={(e) => setSatuan(e.target.value)}
                placeholder="Modul"
                className="w-full rounded-xl border border-slate-300 px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-[#0D2B6B] text-white font-bold hover:bg-[#0A1931] disabled:opacity-50 transition cursor-pointer shrink-0"
              title="Tambah Target KPI"
            >
              {submitting ? "..." : "+"}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[640px]">
            <thead>
              <tr className="bg-[#0A1931] text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4">Periode</th>
                <th className="py-3.5 px-4">Karyawan</th>
                <th className="py-3.5 px-4">Indikator KPI</th>
                <th className="py-3.5 px-4">Target</th>
                <th className="py-3.5 px-4">Realisasi</th>
                <th className="py-3.5 px-4">Capaian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleTargets.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    Belum ada data target KPI untuk filter ini.
                  </td>
                </tr>
              ) : (
                visibleTargets.map((t) => (
                  <tr
                    key={t.target_id}
                    className="hover:bg-sky-50/40 transition"
                  >
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {t.periode}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold">
                      {usersMap[t.user_id]?.nama || t.user_id}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-slate-900">
                      {t.indikator_kpi}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {t.target_angka} {t.satuan}
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      <input
                        type="number"
                        min={0}
                        defaultValue={t.realisasi_angka}
                        onBlur={(e) => {
                          const val = Math.max(0, Number(e.target.value));
                          if (val !== t.realisasi_angka) {
                            onUpdateRealization(t.target_id, val);
                          }
                        }}
                        className="w-20 border border-slate-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />{" "}
                      <span className="text-slate-500">{t.satuan}</span>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-extrabold text-[#0D2B6B] whitespace-nowrap">
                      {t.capaian_persen}%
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

export default TargetsKpiPage;
