import React, { useEffect, useMemo, useState } from "react";
import { TrendingUp, Users, Eye, RotateCcw } from "lucide-react";
import type {
  DailyLogEntry,
  ProjectAssignment,
  TargetKpiItem,
  UserProfile,
} from "../../types/tracker";

interface AnnualKpiChartProps {
  subDivisiFilter: "ALL" | "SDT" | "STC";
}

interface PersonnelProgressChartProps {
  users: UserProfile[];
  projects: ProjectAssignment[];
  dailyLogs: DailyLogEntry[];
  targetsKpi: TargetKpiItem[];
  subDivisiFilter: "ALL" | "SDT" | "STC";
}

type MetricKey = "all" | "ops" | "sales" | "diklat";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const BASE_SERIES: Record<
  "ALL" | "SDT" | "STC",
  { ops: number[]; sales: number[]; diklat: number[] }
> = {
  ALL: {
    ops: [78, 82, 85, 81, 88, 90, 84, 87, 89, 91, 86, 82],
    sales: [74, 79, 83, 80, 85, 87, 82, 84, 88, 90, 85, 80],
    diklat: [76, 80, 84, 83, 86, 92, 85, 88, 90, 93, 89, 86],
  },
  SDT: {
    ops: [80, 84, 87, 83, 89, 91, 86, 88, 90, 92, 87, 83],
    sales: [70, 74, 78, 76, 80, 82, 78, 81, 83, 85, 81, 77],
    diklat: [75, 79, 83, 82, 85, 90, 84, 87, 89, 91, 88, 85],
  },
  STC: {
    ops: [75, 79, 82, 79, 85, 88, 82, 85, 87, 89, 84, 80],
    sales: [77, 82, 86, 83, 88, 90, 85, 87, 91, 93, 88, 83],
    diklat: [78, 82, 86, 85, 88, 94, 87, 89, 92, 95, 91, 88],
  },
};

export const AnnualKpiPerformanceChart: React.FC<AnnualKpiChartProps> = ({
  subDivisiFilter,
}) => {
  const series = BASE_SERIES[subDivisiFilter] || BASE_SERIES.ALL;
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("all");
  const [activeMonthIdx, setActiveMonthIdx] = useState<number | null>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setAnimated(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  const svgW = 760;
  const svgH = 240;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getX = (idx: number) =>
    padL + (idx / Math.max(1, MONTHS.length - 1)) * plotW;

  const getY = (val: number) => {
    const clamped = Math.max(40, Math.min(110, val));
    return padT + (1 - (clamped - 40) / 70) * plotH;
  };

  const toPoints = (vals: number[]) =>
    vals
      .map((v, idx) => {
        const displayVal = animated ? v : 45;
        return `${getX(idx).toFixed(1)},${getY(displayVal).toFixed(1)}`;
      })
      .join(" ");

  const target100Y = getY(100);
  const focusedIdx = activeMonthIdx ?? MONTHS.length - 1;
  const focusedX = getX(focusedIdx);

  const showOps = selectedMetric === "all" || selectedMetric === "ops";
  const showSales = selectedMetric === "all" || selectedMetric === "sales";
  const showDiklat = selectedMetric === "all" || selectedMetric === "diklat";

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sky-600 shrink-0" />
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Performance Pencapaian Tahunan KPI Utama (Jan–Des 2026)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Arahkan kursor atau klik bulan pada grafik untuk melihat detail
            capaian.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all", label: "Semua" },
              { key: "ops", label: "Patrol & Call Site" },
              { key: "sales", label: "Tele Sales" },
              { key: "diklat", label: "Diklat & BNSP" },
            ] as { key: MetricKey; label: string }[]
          ).map((btn) => {
            const active = selectedMetric === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => setSelectedMetric(btn.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  active
                    ? "bg-[#0D2B6B] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Card Bulan Aktif */}
      <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-[#0D2B6B]">
          Periode {MONTHS[focusedIdx]} 2026
        </span>
        <div className="flex flex-wrap items-center gap-3 font-semibold">
          {showOps && (
            <span className="inline-flex items-center gap-1.5 text-[#0D2B6B]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D2B6B]" />
              Patrol & Call Site: <strong>{series.ops[focusedIdx]}%</strong>
            </span>
          )}
          {showSales && (
            <span className="inline-flex items-center gap-1.5 text-sky-700">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
              Tele Sales: <strong>{series.sales[focusedIdx]}%</strong>
            </span>
          )}
          {showDiklat && (
            <span className="inline-flex items-center gap-1.5 text-teal-700">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
              Diklat & BNSP: <strong>{series.diklat[focusedIdx]}%</strong>
            </span>
          )}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          onMouseLeave={() => setActiveMonthIdx(null)}
          className="w-full min-w-[540px] h-auto select-none"
          role="img"
          aria-label="Grafik Performance Pencapaian Tahunan KPI Utama"
        >
          {[50, 70, 90, 110].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={svgW - padR}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          <line
            x1={padL}
            y1={target100Y}
            x2={svgW - padR}
            y2={target100Y}
            stroke="#DC2626"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <text
            x={svgW - padR}
            y={target100Y - 4}
            textAnchor="end"
            fontSize="9.5"
            fontWeight="bold"
            fill="#DC2626"
          >
            Target 100%
          </text>

          {/* Garis Penunjuk Vertikal Interaktif */}
          <line
            x1={focusedX}
            y1={padT}
            x2={focusedX}
            y2={padT + plotH}
            stroke="#0284C7"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            className="transition-all duration-300 ease-out"
          />

          {showOps && (
            <polyline
              fill="none"
              stroke="#0D2B6B"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={toPoints(series.ops)}
              className="transition-all duration-700 ease-out"
            />
          )}
          {showSales && (
            <polyline
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={toPoints(series.sales)}
              className="transition-all duration-700 ease-out"
            />
          )}
          {showDiklat && (
            <polyline
              fill="none"
              stroke="#0F766E"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={toPoints(series.diklat)}
              className="transition-all duration-700 ease-out"
            />
          )}

          {MONTHS.map((m, idx) => {
            const x = getX(idx);
            const isFocus = idx === focusedIdx;
            const yOps = getY(animated ? series.ops[idx] : 45);
            const ySales = getY(animated ? series.sales[idx] : 45);
            const yDiklat = getY(animated ? series.diklat[idx] : 45);
            const colWidth = plotW / MONTHS.length;

            return (
              <g key={m}>
                {/* Area sentuh/hover transparan per bulan */}
                <rect
                  x={x - colWidth / 2}
                  y={padT}
                  width={colWidth}
                  height={plotH + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveMonthIdx(idx)}
                  onClick={() => setActiveMonthIdx(idx)}
                />

                {showOps && (
                  <circle
                    cx={x}
                    cy={yOps}
                    r={isFocus ? 5.5 : 3.5}
                    fill="#0D2B6B"
                    stroke="#FFFFFF"
                    strokeWidth={isFocus ? 1.8 : 0}
                    className="transition-all duration-300 ease-out pointer-events-none"
                  />
                )}
                {showSales && (
                  <circle
                    cx={x}
                    cy={ySales}
                    r={isFocus ? 5.5 : 3.5}
                    fill="#0284C7"
                    stroke="#FFFFFF"
                    strokeWidth={isFocus ? 1.8 : 0}
                    className="transition-all duration-300 ease-out pointer-events-none"
                  />
                )}
                {showDiklat && (
                  <circle
                    cx={x}
                    cy={yDiklat}
                    r={isFocus ? 5.5 : 3.5}
                    fill="#0F766E"
                    stroke="#FFFFFF"
                    strokeWidth={isFocus ? 1.8 : 0}
                    className="transition-all duration-300 ease-out pointer-events-none"
                  />
                )}

                <text
                  x={x}
                  y={svgH - 10}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight={isFocus ? "800" : "600"}
                  fill={isFocus ? "#0D2B6B" : "#334155"}
                  className="pointer-events-none"
                >
                  {m}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const ManagerPersonnelProgressChart: React.FC<
  PersonnelProgressChartProps
> = ({ users, projects, dailyLogs, targetsKpi, subDivisiFilter }) => {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [barsReady, setBarsReady] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setBarsReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  const rows = useMemo(() => {
    const activeUsers = users.filter((u) => {
      if (!u.is_active) return false;
      if (subDivisiFilter === "ALL") return true;
      return u.sub_divisi === subDivisiFilter || u.sub_divisi === "ALL";
    });

    return activeUsers
      .map((u) => {
        const uProj = projects.filter((p) => p.pic_user_id === u.user_id);
        const uLogs = dailyLogs.filter((l) => l.user_id === u.user_id);
        const uKpi = targetsKpi.filter((t) => t.user_id === u.user_id);

        const projAvg =
          uProj.length > 0
            ? Number(
                (
                  uProj.reduce(
                    (acc, item) => acc + Number(item.progress_persen || 0),
                    0,
                  ) / uProj.length
                ).toFixed(1),
              )
            : null;

        const logDonePct =
          uLogs.length > 0
            ? Number(
                (
                  (uLogs.filter((l) => l.status === "Done").length /
                    uLogs.length) *
                  100
                ).toFixed(1),
              )
            : null;

        const kpiAvg =
          uKpi.length > 0
            ? Number(
                (
                  uKpi.reduce((acc, item) => {
                    const cap =
                      item.target_angka > 0
                        ? (item.realisasi_angka / item.target_angka) * 100
                        : item.capaian_persen || 0;
                    return acc + cap;
                  }, 0) / uKpi.length
                ).toFixed(1),
              )
            : null;

        const available = [projAvg, logDonePct, kpiAvg].filter(
          (v): v is number => v !== null,
        );
        const overall =
          available.length > 0
            ? Number(
                (
                  available.reduce((a, b) => a + b, 0) / available.length
                ).toFixed(1),
              )
            : 65.0;

        return {
          user_id: u.user_id,
          nama: u.nama,
          jabatan: u.jabatan,
          sub_divisi: u.sub_divisi,
          projAvg,
          logDonePct,
          kpiAvg,
          overall,
        };
      })
      .sort((a, b) => b.overall - a.overall);
  }, [users, projects, dailyLogs, targetsKpi, subDivisiFilter]);

  const activeRow =
    rows.find((r) => r.user_id === selectedUserId) || rows[0] || null;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0D2B6B] shrink-0" />
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Grafik Progres Keseluruhan per Personil (Khusus Manager)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Klik atau arahkan ke nama personil untuk melihat rincian progres
            projek, log harian, dan KPI.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[11px] font-bold bg-[#0A1931] text-sky-300 px-3 py-1 rounded-full">
            {rows.length} Personil
          </span>
          <button
            type="button"
            onClick={() => {
              setBarsReady(false);
              requestAnimationFrame(() => setBarsReady(true));
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer"
            title="Putar ulang animasi bar"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Animasi</span>
          </button>
        </div>
      </div>

      {/* Panel Detail Personil Terpilih */}
      {activeRow && (
        <div className="rounded-xl bg-[#F8FAFC] border border-sky-200/80 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[#0D2B6B] font-extrabold">
              <Eye className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="truncate">{activeRow.nama}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-sky-100 text-[#0D2B6B]">
                {activeRow.sub_divisi}
              </span>
            </div>
            <p className="text-slate-500 truncate mt-0.5">
              {activeRow.jabatan}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
            <div className="bg-white rounded-lg border border-slate-200/70 px-2.5 py-1.5">
              <span className="text-[10px] text-slate-500 block">
                Projek PIC
              </span>
              <strong className="text-slate-900">
                {activeRow.projAvg !== null ? `${activeRow.projAvg}%` : "-"}
              </strong>
            </div>
            <div className="bg-white rounded-lg border border-slate-200/70 px-2.5 py-1.5">
              <span className="text-[10px] text-slate-500 block">Log Done</span>
              <strong className="text-slate-900">
                {activeRow.logDonePct !== null
                  ? `${activeRow.logDonePct}%`
                  : "-"}
              </strong>
            </div>
            <div className="bg-white rounded-lg border border-slate-200/70 px-2.5 py-1.5">
              <span className="text-[10px] text-slate-500 block">
                Capaian KPI
              </span>
              <strong className="text-slate-900">
                {activeRow.kpiAvg !== null ? `${activeRow.kpiAvg}%` : "-"}
              </strong>
            </div>
            <div className="bg-[#0D2B6B] text-white rounded-lg px-2.5 py-1.5">
              <span className="text-[10px] text-sky-200 block">Total</span>
              <strong>{activeRow.overall.toFixed(1)}%</strong>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {rows.map((r) => {
          const isSelected = activeRow?.user_id === r.user_id;
          const targetWidth = barsReady
            ? Math.max(0, Math.min(100, r.overall))
            : 0;
          const barColor =
            r.overall >= 80
              ? "bg-[#0D2B6B]"
              : r.overall >= 65
                ? "bg-sky-600"
                : "bg-amber-500";

          return (
            <div
              key={r.user_id}
              onMouseEnter={() => setSelectedUserId(r.user_id)}
              onClick={() => setSelectedUserId(r.user_id)}
              className={`p-2 rounded-xl transition cursor-pointer ${
                isSelected
                  ? "bg-sky-50/80 ring-1 ring-sky-200"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between text-xs gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`font-bold truncate ${
                      isSelected ? "text-[#0D2B6B]" : "text-slate-800"
                    }`}
                  >
                    {r.nama}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                    {r.sub_divisi}
                  </span>
                </div>
                <span className="font-extrabold text-[#0D2B6B] shrink-0">
                  {r.overall.toFixed(1)}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                <div
                  className={`h-full ${barColor} rounded-full transition-all duration-700 ease-out`}
                  style={{ width: `${targetWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
