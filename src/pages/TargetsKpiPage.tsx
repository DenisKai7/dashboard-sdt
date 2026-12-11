import React, { useState } from "react";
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

  const visibleTargets = targets.filter((t) => {
    const owner = usersMap[t.user_id];
    return subDivisiFilter === "ALL"
      ? true
      : owner?.sub_divisi === subDivisiFilter;
  });

  const handleAddTarget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!indikator.trim() || !userId || targetAngka <= 0) return;
    await onCreateTarget({
      periode,
      user_id: userId,
      indikator_kpi: indikator.trim(),
      target_angka: Number(targetAngka),
      realisasi_angka: 0,
      satuan: satuan.trim(),
    });
    setIndikator("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Target & KPI Tracking
        </h2>
        <p className="text-sm text-slate-500">
          Pantau target bulanan dan update realisasi capaian performa.
        </p>
      </div>

      {isManager && (
        <form
          onSubmit={handleAddTarget}
          className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs grid grid-cols-1 sm:grid-cols-5 gap-3 text-sm items-end"
        >
          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Periode
            </label>
            <input
              type="month"
              value={periode}
              onChange={(e) => setPeriode(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Karyawan
            </label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
            >
              {employees.map((emp) => (
                <option key={emp.user_id} value={emp.user_id}>
                  {emp.nama}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block font-medium text-slate-700 mb-1">
              Indikator KPI
            </label>
            <input
              type="text"
              required
              value={indikator}
              onChange={(e) => setIndikator(e.target.value)}
              placeholder="Contoh: Penyelesaian Modul Pelatihan"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              min={1}
              required
              value={targetAngka}
              onChange={(e) => setTargetAngka(Number(e.target.value))}
              className="w-20 rounded-lg border border-slate-300 px-2 py-2"
            />
            <input
              type="text"
              value={satuan}
              onChange={(e) => setSatuan(e.target.value)}
              placeholder="Satuan"
              className="w-24 rounded-lg border border-slate-300 px-2 py-2"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800"
            >
              +
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
              <th className="py-3 px-4">Periode</th>
              <th className="py-3 px-4">Karyawan</th>
              <th className="py-3 px-4">Indikator KPI</th>
              <th className="py-3 px-4">Target</th>
              <th className="py-3 px-4">Realisasi</th>
              <th className="py-3 px-4">Capaian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleTargets.map((t) => (
              <tr key={t.target_id} className="hover:bg-slate-50/70">
                <td className="py-3 px-4 text-xs">{t.periode}</td>
                <td className="py-3 px-4 text-xs font-medium">
                  {usersMap[t.user_id]?.nama || t.user_id}
                </td>
                <td className="py-3 px-4 text-xs font-semibold text-slate-900">
                  {t.indikator_kpi}
                </td>
                <td className="py-3 px-4 text-xs">
                  {t.target_angka} {t.satuan}
                </td>
                <td className="py-3 px-4 text-xs">
                  <input
                    type="number"
                    min={0}
                    defaultValue={t.realisasi_angka}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (val !== t.realisasi_angka) {
                        onUpdateRealization(t.target_id, val);
                      }
                    }}
                    className="w-20 border border-slate-300 rounded px-2 py-1 text-xs"
                  />{" "}
                  <span className="text-slate-500">{t.satuan}</span>
                </td>
                <td className="py-3 px-4 text-xs font-bold text-slate-900">
                  {t.capaian_persen}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
