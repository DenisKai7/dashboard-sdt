import React from "react";

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const styles: Record<string, string> = {
    Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Done: "bg-emerald-100 text-emerald-800 border-emerald-200",
    "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
    "Waiting Review": "bg-amber-100 text-amber-800 border-amber-200",
    Revision: "bg-orange-100 text-orange-800 border-orange-200",
    Open: "bg-slate-100 text-slate-700 border-slate-200",
    Blocked: "bg-red-100 text-red-800 border-red-200",
  };

  const cls = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}
    >
      {status}
    </span>
  );
};
