import React, { useEffect, useMemo, useState } from "react";
import { TrendingUp, Users, Eye, Play, Pause } from "lucide-react";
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
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(0);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [userPaused, setUserPaused] = useState<boolean>(false);

  useEffect(() => {
    if (!isLooping || userPaused) return;
    const interval = setInterval(() => {
      setActiveMonthIdx((prev) => (prev + 1) % MONTHS.length);
    }, 950);
    return () => clearInterval(interval);
  }, [isLooping, userPaused]);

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
      .map((v, idx) => `${getX(idx).toFixed(1)},${getY(v).toFixed(1)}`)
      .join(" ");

  const target100Y = getY(100);
  const focusedX = getX(activeMonthIdx);

  const showOps = selectedMetric === "all" || selectedMetric === "ops";
  const showSales = selectedMetric === "all" || selectedMetric === "sales";
  const showDiklat = selectedMetric === "all" || selectedMetric === "diklat";

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      <style>{`
        @keyframes kpiSweepLeftToRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes pulseRing {
          0% { r: 4; opacity: 0.75; }
          100% { r: 11; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .kpi-sweep-bar, .kpi-pulse-ring { animation: none !important; }
        }
      `}</style>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sky-600 shrink-0" />
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Performance Pencapaian Tahunan KPI Utama (Jan–Des 2026)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Penunjuk berjalan otomatis kiri ke kanan; arahkan kursor atau klik
            bulan untuk menjeda.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setUserPaused(false);
              setIsLooping((v) => !v);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              isLooping && !userPaused
                ? "bg-sky-600 text-white hover:bg-sky-700"
                : "bg-slate-200 text-slate-800 hover:bg-slate-300"
            }`}
          >
            {isLooping && !userPaused ? (
              <>
                <Pause className="w-3 h-3" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>Jalan</span>
              </>
            )}
          </button>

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
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isLooping && !userPaused
                ? "bg-emerald-500 animate-ping"
                : "bg-amber-500"
            }`}
          />
          <span className="font-extrabold text-[#0D2B6B]">
            Periode {MONTHS[activeMonthIdx]} 2026
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-semibold">
          {showOps && (
            <span className="inline-flex items-center gap-1.5 text-[#0D2B6B]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0D2B6B]" />
              Patrol & Call Site: <strong>{series.ops[activeMonthIdx]}%</strong>
            </span>
          )}
          {showSales && (
            <span className="inline-flex items-center gap-1.5 text-sky-700">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
              Tele Sales: <strong>{series.sales[activeMonthIdx]}%</strong>
            </span>
          )}
          {showDiklat && (
            <span className="inline-flex items-center gap-1.5 text-teal-700">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
              Diklat & BNSP: <strong>{series.diklat[activeMonthIdx]}%</strong>
            </span>
          )}
        </div>
      </div>

      <div className="relative w-full overflow-x-auto rounded-xl">
        {/* Efek Kilau Berjalan Kiri ke Kanan di Atas Area Plot */}
        {isLooping && !userPaused && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-11 right-5 overflow-hidden z-10"
          >
            <div
              className="kpi-sweep-bar w-1/3 h-full bg-gradient-to-r from-transparent via-sky-300/15 to-transparent"
              style={{ animation: "kpiSweepLeftToRight 3.6s linear infinite" }}
            />
          </div>
        )}

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          onMouseLeave={() => setUserPaused(false)}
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

          {/* Garis Penunjuk Vertikal Berjalan */}
          <line
            x1={focusedX}
            y1={padT}
            x2={focusedX}
            y2={padT + plotH}
            stroke="#0284C7"
            strokeWidth="1.6"
            strokeDasharray="4 3"
            className="transition-all duration-500 ease-out"
          />

          {showOps && (
            <polyline
              fill="none"
              stroke="#0D2B6B"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={toPoints(series.ops)}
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
            />
          )}

          {MONTHS.map((m, idx) => {
            const x = getX(idx);
            const isFocus = idx === activeMonthIdx;
            const yOps = getY(series.ops[idx]);
            const ySales = getY(series.sales[idx]);
            const yDiklat = getY(series.diklat[idx]);
            const colWidth = plotW / MONTHS.length;

            return (
              <g key={m}>
                <rect
                  x={x - colWidth / 2}
                  y={padT}
                  width={colWidth}
                  height={plotH + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    setUserPaused(true);
                    setActiveMonthIdx(idx);
                  }}
                  onClick={() => {
                    setUserPaused(true);
                    setActiveMonthIdx(idx);
                  }}
                />

                {showOps && (
                  <>
                    {isFocus && (
                      <circle
                        cx={x}
                        cy={yOps}
                        fill="none"
                        stroke="#0D2B6B"
                        strokeWidth="1.5"
                        className="kpi-pulse-ring pointer-events-none"
                        style={{
                          animation: "pulseRing 1.2s ease-out infinite",
                        }}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={yOps}
                      r={isFocus ? 5.5 : 3.5}
                      fill="#0D2B6B"
                      stroke="#FFFFFF"
                      strokeWidth={isFocus ? 1.8 : 0}
                      className="transition-all duration-300 pointer-events-none"
                    />
                  </>
                )}

                {showSales && (
                  <>
                    {isFocus && (
                      <circle
                        cx={x}
                        cy={ySales}
                        fill="none"
                        stroke="#0284C7"
                        strokeWidth="1.5"
                        className="kpi-pulse-ring pointer-events-none"
                        style={{
                          animation: "pulseRing 1.2s ease-out infinite",
                        }}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={ySales}
                      r={isFocus ? 5.5 : 3.5}
                      fill="#0284C7"
                      stroke="#FFFFFF"
                      strokeWidth={isFocus ? 1.8 : 0}
                      className="transition-all duration-300 pointer-events-none"
                    />
                  </>
                )}

                {showDiklat && (
                  <>
                    {isFocus && (
                      <circle
                        cx={x}
                        cy={yDiklat}
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="1.5"
                        className="kpi-pulse-ring pointer-events-none"
                        style={{
                          animation: "pulseRing 1.2s ease-out infinite",
                        }}
                      />
                    )}
                    <circle
                      cx={x}
                      cy={yDiklat}
                      r={isFocus ? 5.5 : 3.5}
                      fill="#0F766E"
                      stroke="#FFFFFF"
                      strokeWidth={isFocus ? 1.8 : 0}
                      className="transition-all duration-300 pointer-events-none"
                    />
                  </>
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
  const [cursorIdx, setCursorIdx] = useState<number>(0);
  const [isLooping, setIsLooping] = useState<boolean>(true);
  const [userPaused, setUserPaused] = useState<boolean>(false);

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

  useEffect(() => {
    if (!isLooping || userPaused || rows.length === 0) return;
    const interval = setInterval(() => {
      setCursorIdx((prev) => (prev + 1) % rows.length);
    }, 1100);
    return () => clearInterval(interval);
  }, [isLooping, userPaused, rows.length]);

  const safeIdx = rows.length > 0 ? cursorIdx % rows.length : 0;
  const activeRow = rows[safeIdx] || null;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      <style>{`
        @keyframes barShimmerLeftToRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(250%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .bar-shimmer-track { animation: none !important; }
        }
      `}</style>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#0D2B6B] shrink-0" />
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Grafik Progres Keseluruhan per Personil (Khusus Manager)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Sorotan berjalan otomatis per personil; arahkan kursor atau klik
            baris untuk menjeda.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setUserPaused(false);
              setIsLooping((v) => !v);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              isLooping && !userPaused
                ? "bg-sky-600 text-white hover:bg-sky-700"
                : "bg-slate-200 text-slate-800 hover:bg-slate-300"
            }`}
          >
            {isLooping && !userPaused ? (
              <>
                <Pause className="w-3 h-3" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                <span>Jalan</span>
              </>
            )}
          </button>

          <span className="text-[11px] font-bold bg-[#0A1931] text-sky-300 px-3 py-1 rounded-full">
            {rows.length} Personil
          </span>
        </div>
      </div>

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

      <div onMouseLeave={() => setUserPaused(false)} className="space-y-2">
        {rows.map((r, idx) => {
          const isSelected = idx === safeIdx;
          const widthPct = Math.max(0, Math.min(100, r.overall));
          const barColor =
            r.overall >= 80
              ? "bg-[#0D2B6B]"
              : r.overall >= 65
                ? "bg-sky-600"
                : "bg-amber-500";

          return (
            <div
              key={r.user_id}
              onMouseEnter={() => {
                setUserPaused(true);
                setCursorIdx(idx);
              }}
              onClick={() => {
                setUserPaused(true);
                setCursorIdx(idx);
              }}
              className={`p-2 rounded-xl transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-sky-50/90 ring-1 ring-sky-300 translate-x-1"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between text-xs gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                      isSelected ? "bg-sky-600 opacity-100" : "opacity-0"
                    }`}
                  />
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

              <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                <div
                  className={`relative h-full ${barColor} rounded-full overflow-hidden transition-all duration-500 ease-out`}
                  style={{ width: `${widthPct}%` }}
                >
                  {isLooping && !userPaused && (
                    <div
                      aria-hidden="true"
                      className="bar-shimmer-track w-1/2 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      style={{
                        animation: "barShimmerLeftToRight 2.4s linear infinite",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
