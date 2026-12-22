import { RefreshCw } from "lucide-react";

export default function Topbar({ title, subtitle }) {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-9 py-3">
      <div>
        <h2 className="text-lg font-extrabold">{title}</h2>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>
      <button onClick={() => window.location.reload()} className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
        <RefreshCw size={14} /> Sync Courses
      </button>
    </header>
  );
}