import { motion } from "framer-motion";
import { COLS, ROWS } from "../constants";
import { Cell } from "./Cell";

export function GridBoard({ grid, handlers }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.18 }}
      className="mx-auto w-[min(92vw,47.5rem)] select-none"
      onMouseLeave={handlers.handlePointerUp}
      onMouseUp={handlers.handlePointerUp}
      onTouchEnd={handlers.handlePointerUp}
      style={{ touchAction: "none" }}
    >
      <div
        className="grid-board grid aspect-square overflow-hidden border border-gridline/80 bg-gridline shadow-glow"
        style={{ "--rows": ROWS, "--cols": COLS }}
      >
        {grid.map((row) =>
          row.map((node) => (
            <Cell
              key={`${node.row}-${node.col}`}
              node={node}
              onPointerDown={() => handlers.handlePointerDown(node.row, node.col)}
              onPointerEnter={() => handlers.handlePointerEnter(node.row, node.col)}
            />
          )),
        )}
      </div>
    </motion.div>
  );
}
