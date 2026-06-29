import { Activity, Gauge, GitBranch, Route, Timer } from "lucide-react";

const items = [
  { key: "algorithm", label: "Algorithm", icon: GitBranch },
  { key: "nodesVisited", label: "Visited", icon: Activity },
  { key: "pathLength", label: "Path Length", icon: Route },
  { key: "executionTime", label: "Time", icon: Timer },
  { key: "status", label: "Status", icon: Gauge },
];

export function StatsPanel({ stats }) {
  return (
    <section className="mx-auto grid w-[min(92vw,47.5rem)] grid-cols-2 gap-2 pt-3 text-xs text-slate-200 sm:grid-cols-5">
      {items.map(({ key, label, icon: Icon }) => {
        const value = key === "executionTime" ? `${stats.executionTime.toFixed(2)} ms` : stats[key];
        return (
          <div key={key} className="flex min-h-14 items-center gap-2 rounded-md border border-slate-700/65 bg-slate-950/68 px-3">
            <Icon size={16} className="shrink-0 text-sky-300" />
            <div className="min-w-0">
              <p className="text-[0.62rem] font-bold uppercase text-slate-500">{label}</p>
              <p className="truncate text-sm font-extrabold text-slate-100">{value}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
