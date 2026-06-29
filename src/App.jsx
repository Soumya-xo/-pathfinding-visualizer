import { useState } from "react";
import { motion } from "framer-motion";
import { ControlBar } from "./components/ControlBar";
import { GridBoard } from "./components/GridBoard";
import { StatsPanel } from "./components/StatsPanel";
import { usePathfindingGrid } from "./hooks/usePathfindingGrid";

export default function App() {
  const [mazeAlgorithm, setMazeAlgorithm] = useState("Recursive Backtracker");
  const [pathAlgorithm, setPathAlgorithm] = useState("Breadth First Search");
  const [speed, setSpeed] = useState("Fast");
  const { grid, stats, isAnimating, handlers, actions } = usePathfindingGrid();

  return (
    <main className="min-h-screen bg-ink px-3 py-7 text-white sm:px-6 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="pixel-title text-center font-display text-[clamp(1.55rem,4vw,2.8rem)] font-black uppercase leading-none"
        >
          PATHFINDING VISUALIZER
        </motion.h1>

        <ControlBar
          mazeAlgorithm={mazeAlgorithm}
          pathAlgorithm={pathAlgorithm}
          speed={speed}
          onMazeChange={setMazeAlgorithm}
          onPathChange={setPathAlgorithm}
          onSpeedChange={setSpeed}
          onStart={() => actions.visualizePath(pathAlgorithm, speed)}
          onGenerateMaze={() => actions.animateMaze(mazeAlgorithm, speed)}
          onReset={actions.resetBoard}
          onClearPath={actions.clearPath}
          onClearBoard={actions.clearBoard}
          disabled={isAnimating}
        />

        <div className="w-full space-y-2">
          <GridBoard grid={grid} handlers={handlers} />
          <StatsPanel stats={stats} />
        </div>
      </div>
    </main>
  );
}
