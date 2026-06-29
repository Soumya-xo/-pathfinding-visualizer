import { motion } from "framer-motion";
import { Play, RotateCcw, Sparkles, Trash2, XCircle } from "lucide-react";
import { MAZE_OPTIONS, PATH_OPTIONS } from "../constants";

function SelectField({ label, value, onChange, options, disabled, className = "w-44" }) {
  return (
    <label className={`flex flex-col gap-1.5 text-left text-xs font-bold text-zinc-300 ${className}`}>
      {label}
      <select
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-md border border-slate-400/45 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/35 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function IconButton({ children, label, onClick, disabled, variant = "dark" }) {
  const variants = {
    start: "h-12 w-12 rounded-full bg-[#58D26E] text-white shadow-green hover:bg-[#66dd7a]",
    dark: "h-11 rounded-md bg-slate-900 px-3 text-slate-100 ring-1 ring-slate-600/70 hover:bg-slate-800",
    clear: "h-11 rounded-md bg-red-500/90 px-3 text-white hover:bg-red-500",
  };

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`${variants[variant]} inline-flex items-center justify-center gap-2 text-sm font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}

export function ControlBar({
  mazeAlgorithm,
  pathAlgorithm,
  speed,
  onMazeChange,
  onPathChange,
  onSpeedChange,
  onStart,
  onGenerateMaze,
  onReset,
  onClearPath,
  onClearBoard,
  disabled,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="mx-auto flex w-full max-w-[64rem] flex-wrap items-end justify-center gap-3"
    >
      <SelectField label="Maze Algorithm" value={mazeAlgorithm} onChange={onMazeChange} options={MAZE_OPTIONS} disabled={disabled} className="w-44 sm:w-48" />
      <SelectField label="Pathfinding Algorithm" value={pathAlgorithm} onChange={onPathChange} options={PATH_OPTIONS} disabled={disabled} className="w-56 sm:w-60" />
      <SelectField label="Speed" value={speed} onChange={onSpeedChange} options={["Fast", "Medium", "Slow"]} disabled={disabled} className="w-28" />
      <IconButton label="Start" variant="start" onClick={onStart} disabled={disabled}>
        <Play size={20} fill="currentColor" />
      </IconButton>
      <IconButton label="Generate Maze" onClick={onGenerateMaze} disabled={disabled}>
        <Sparkles size={17} />
        <span className="hidden sm:inline">Maze</span>
      </IconButton>
      <IconButton label="Reset Board" onClick={onReset} disabled={disabled}>
        <RotateCcw size={17} />
      </IconButton>
      <IconButton label="Clear Path" onClick={onClearPath} disabled={disabled}>
        <XCircle size={17} />
      </IconButton>
      <IconButton label="Clear Board" variant="clear" onClick={onClearBoard} disabled={disabled}>
        <Trash2 size={17} />
      </IconButton>
    </motion.div>
  );
}
