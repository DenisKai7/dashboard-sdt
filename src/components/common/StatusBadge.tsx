import React from "react";

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Done: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "In Progress": "bg-sky-50 text-sky-700 border-sky-200",
    "Waiting Review": "bg-amber-50 text-amber-800 border-amber-200",
    Revision: "bg-orange-50 text-orange-800 border-orange-200",
    Open: "bg-slate-100 text-slate-700 border-slate-200",
    Blocked: "bg-red-50 text-red-700 border-red-200",
  };

  const cls = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap ${cls}`}
    >
      {status}
    </span>
  );
};
