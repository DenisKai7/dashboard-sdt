import React, { useMemo } from "react";
import { TrendingUp, Users } from "lucide-react";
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

const BASE_SERIES = {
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

  const svgW = 760;
  const svgH = 250;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const toPoints = (vals: number[]) =>
    vals
      .map((v, idx) => {
        const x = padL + (idx / Math.max(1, MONTHS.length - 1)) * plotW;
        const clamped = Math.max(40, Math.min(110, v));
        const y = padT + (1 - (clamped - 40) / 70) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  const target100Y = padT + (1 - (100 - 40) / 70) * plotH;

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sky-600 shrink-0" />
            <h3 className="font-bold text-[#0D2B6B] text-base">
              Performance Pencapaian Tahunan KPI Utama (Jan–Des 2026)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Persentase ketercapaian bulanan metrik utama divisi (Target acuan
            100%).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#0D2B6B]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D2B6B]" />
            Patrol & Call Site
          </span>
          <span className="inline-flex items-center gap-1.5 text-sky-700">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
            Tele Sales & Follow-Up
          </span>
          <span className="inline-flex items-center gap-1.5 text-teal-700">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
            Diklat & BNSP
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full min-w-[540px] h-auto select-none"
          role="img"
          aria-label="Grafik Performance Pencapaian Tahunan KPI Utama"
        >
          {[50, 70, 90, 110].map((tick) => {
            const y = padT + (1 - (tick - 40) / 70) * plotH;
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

          <polyline
            fill="none"
            stroke="#0D2B6B"
            strokeWidth="2.5"
            points={toPoints(series.ops)}
          />
          <polyline
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.5"
            points={toPoints(series.sales)}
          />
          <polyline
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.5"
            points={toPoints(series.diklat)}
          />

          {MONTHS.map((m, idx) => {
            const x = padL + (idx / Math.max(1, MONTHS.length - 1)) * plotW;
            const yOps =
              padT +
              (1 - (Math.max(40, Math.min(110, series.ops[idx])) - 40) / 70) *
                plotH;
            const ySales =
              padT +
              (1 - (Math.max(40, Math.min(110, series.sales[idx])) - 40) / 70) *
                plotH;
            const yDiklat =
              padT +
              (1 -
                (Math.max(40, Math.min(110, series.diklat[idx])) - 40) / 70) *
                plotH;

            return (
              <g key={m}>
                <circle cx={x} cy={yOps} r="3.5" fill="#0D2B6B" />
                <circle cx={x} cy={ySales} r="3.5" fill="#0284C7" />
                <circle cx={x} cy={yDiklat} r="3.5" fill="#0F766E" />
                <text
                  x={x}
                  y={svgH - 10}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="#334155"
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
            ? uProj.reduce(
                (acc, item) => acc + Number(item.progress_persen || 0),
                0,
              ) / uProj.length
            : null;

        const logDonePct =
          uLogs.length > 0
            ? (uLogs.filter((l) => l.status === "Done").length / uLogs.length) *
              100
            : null;

        const kpiAvg =
          uKpi.length > 0
            ? uKpi.reduce((acc, item) => {
                const cap =
                  item.target_angka > 0
                    ? (item.realisasi_angka / item.target_angka) * 100
                    : item.capaian_persen || 0;
                return acc + cap;
              }, 0) / uKpi.length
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
          sub_divisi: u.sub_divisi,
          overall,
        };
      })
      .sort((a, b) => b.overall - a.overall);
  }, [users, projects, dailyLogs, targetsKpi, subDivisiFilter]);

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
            Gabungan rata-rata progres projek PIC, rasio log harian Done, dan
            capaian KPI bulanan.
          </p>
        </div>
        <span className="text-[11px] font-bold bg-[#0A1931] text-sky-300 px-3 py-1 rounded-full self-start sm:self-auto">
          {rows.length} Personil
        </span>
      </div>

      <div className="space-y-3">
        {rows.map((r) => {
          const widthPct = Math.max(0, Math.min(100, r.overall));
          const barColor =
            r.overall >= 80
              ? "bg-[#0D2B6B]"
              : r.overall >= 65
                ? "bg-sky-600"
                : "bg-amber-500";

          return (
            <div key={r.user_id} className="space-y-1">
              <div className="flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-bold text-slate-900 truncate">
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
                  className={`h-full ${barColor} rounded-full transition-all duration-300`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
