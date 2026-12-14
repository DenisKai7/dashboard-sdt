import React from "react";

interface StatusBadgeProps {
  status: string;
}

const STYLE_MAP: Record<string, string> = {
  Open: "bg-slate-100 text-slate-700 border-slate-300",
  "In Progress": "bg-sky-100 text-sky-800 border-sky-300",
  Blocked: "bg-red-100 text-red-700 border-red-300",
  "Waiting Review": "bg-amber-100 text-amber-800 border-amber-300",
  Revision: "bg-orange-100 text-orange-800 border-orange-300",
  Completed: "bg-emerald-100 text-emerald-700 border-emerald-300",
  Done: "bg-emerald-100 text-emerald-700 border-emerald-300",
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const cls =
    STYLE_MAP[status] || "bg-slate-100 text-slate-700 border-slate-300";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap ${cls}`}
    >
      {status}
    </span>
  );
};
