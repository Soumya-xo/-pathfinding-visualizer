import { useCallback, useRef, useState } from "react";
import { END_NODE, SPEEDS, START_NODE } from "../constants";
import { applyWalls, clearPathStates, clearWallsAndPath, createGrid, keyOf } from "../utils/grid";
import { generateMaze } from "../utils/maze";
import { runPathfinding } from "../utils/pathfinding";
import { sleep } from "../utils/timing";

const initialStats = {
  algorithm: "Breadth First Search",
  nodesVisited: 0,
  pathLength: 0,
  executionTime: 0,
  status: "Ready",
};

export function usePathfindingGrid() {
  const [startNode, setStartNode] = useState(START_NODE);
  const [endNode, setEndNode] = useState(END_NODE);
  const [grid, setGrid] = useState(() => {
    const initialMaze = generateMaze("Recursive Backtracker");
    return applyWalls(createGrid(), initialMaze.walls);
  });
  const [stats, setStats] = useState(initialStats);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragMode, setDragMode] = useState(null);
  const mouseDownRef = useRef(false);
  const actionRef = useRef("wall");

  const updateNode = useCallback((row, col, patch) => {
    setGrid((current) => {
      const next = current.map((line) => line.map((node) => ({ ...node })));
      next[row][col] = { ...next[row][col], ...patch };
      return next;
    });
  }, []);

  const clearPath = useCallback(() => {
    setGrid((current) => clearPathStates(current));
    setStats((current) => ({ ...current, nodesVisited: 0, pathLength: 0, executionTime: 0, status: "Ready" }));
  }, []);

  const clearBoard = useCallback(() => {
    setGrid((current) => clearWallsAndPath(current));
    setStats(initialStats);
  }, []);

  const resetBoard = useCallback(() => {
    setStartNode(START_NODE);
    setEndNode(END_NODE);
    setGrid(createGrid());
    setStats(initialStats);
  }, []);

  const moveEndpoint = useCallback(
    (type, row, col) => {
      if (grid[row][col].isWall) return;
      const setter = type === "start" ? setStartNode : setEndNode;
      const other = type === "start" ? endNode : startNode;
      if (row === other.row && col === other.col) return;

      setter({ row, col });
      setGrid((current) =>
        current.map((line) =>
          line.map((node) => {
            const isMovingNode = type === "start" ? node.isStart : node.isEnd;
            const next = { ...node };
            if (isMovingNode) {
              next.isStart = false;
              next.isEnd = false;
            }
            if (node.row === row && node.col === col) {
              next.isStart = type === "start";
              next.isEnd = type === "end";
              next.isWall = false;
              next.isVisited = false;
              next.isFrontier = false;
              next.isPath = false;
            }
            return next;
          }),
        ),
      );
    },
    [endNode, grid, startNode],
  );

  const paintWall = useCallback(
    (row, col) => {
      const node = grid[row][col];
      if (node.isStart || node.isEnd) return;
      const shouldWall = actionRef.current === "wall";
      updateNode(row, col, {
        isWall: shouldWall,
        isVisited: false,
        isFrontier: false,
        isPath: false,
      });
    },
    [grid, updateNode],
  );

  const handlePointerDown = useCallback(
    (row, col) => {
      if (isAnimating) return;
      const node = grid[row][col];
      mouseDownRef.current = true;
      clearPath();

      if (node.isStart) {
        setDragMode("start");
        return;
      }

      if (node.isEnd) {
        setDragMode("end");
        return;
      }

      actionRef.current = node.isWall ? "erase" : "wall";
      setDragMode("wall");
      paintWall(row, col);
    },
    [clearPath, grid, isAnimating, paintWall],
  );

  const handlePointerEnter = useCallback(
    (row, col) => {
      if (!mouseDownRef.current || isAnimating) return;
      if (dragMode === "start" || dragMode === "end") {
        moveEndpoint(dragMode, row, col);
        return;
      }
      if (dragMode === "wall") paintWall(row, col);
    },
    [dragMode, isAnimating, moveEndpoint, paintWall],
  );

  const handlePointerUp = useCallback(() => {
    mouseDownRef.current = false;
    setDragMode(null);
  }, []);

  const animateMaze = useCallback(
    async (mazeName, speedName) => {
      if (isAnimating) return;
      setIsAnimating(true);
      const maze = generateMaze(mazeName);

      if (maze.startsWithFullWalls) {
        setGrid((current) => {
          const walls = [];
          for (let row = 0; row < current.length; row += 1) {
            for (let col = 0; col < current[0].length; col += 1) {
              if (!current[row][col].isStart && !current[row][col].isEnd) walls.push([row, col]);
            }
          }
          return applyWalls(current, walls);
        });
      } else {
        setGrid((current) => clearWallsAndPath(current));
      }

      for (let i = 0; i < maze.animation.length; i += 1) {
        const [row, col, isWall] = maze.animation[i];
        if (keyOf(row, col) === keyOf(startNode.row, startNode.col) || keyOf(row, col) === keyOf(endNode.row, endNode.col)) continue;
        updateNode(row, col, { isWall, isVisited: false, isFrontier: false, isPath: false });
        if (i % 16 === 0) await sleep(SPEEDS[speedName].maze);
      }

      setGrid((current) => applyWalls(current, maze.walls));
      setStats((current) => ({ ...current, status: "Maze Ready" }));
      setIsAnimating(false);
    },
    [endNode, isAnimating, startNode, updateNode],
  );

  const visualizePath = useCallback(
    async (algorithmName, speedName) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setGrid((current) => clearPathStates(current));
      await sleep(20);

      const startedAt = performance.now();
      const result = runPathfinding(algorithmName, grid, startNode, endNode);
      const executionTime = performance.now() - startedAt;

      for (let i = 0; i < result.visitedOrder.length; i += 1) {
        const node = result.visitedOrder[i];
        if (!node.isStart && !node.isEnd) updateNode(node.row, node.col, { isVisited: true, isFrontier: false });
        const frontier = result.frontierOrder[i];
        if (frontier && !frontier.isStart && !frontier.isEnd) {
          updateNode(frontier.row, frontier.col, { isFrontier: true });
        }
        if (i % 6 === 0) await sleep(SPEEDS[speedName].visit);
      }

      for (let i = 0; i < result.path.length; i += 1) {
        const node = result.path[i];
        if (keyOf(node.row, node.col) !== keyOf(startNode.row, startNode.col) && keyOf(node.row, node.col) !== keyOf(endNode.row, endNode.col)) {
          updateNode(node.row, node.col, { isPath: true, isVisited: false, isFrontier: false });
        }
        await sleep(SPEEDS[speedName].path);
      }

      setStats({
        algorithm: algorithmName,
        nodesVisited: result.visitedOrder.length,
        pathLength: result.path.length,
        executionTime,
        status: result.found ? "Path Found" : "Not Found",
      });
      setIsAnimating(false);
    },
    [endNode, grid, isAnimating, startNode, updateNode],
  );

  return {
    grid,
    stats,
    isAnimating,
    handlers: {
      handlePointerDown,
      handlePointerEnter,
      handlePointerUp,
    },
    actions: {
      clearPath,
      clearBoard,
      resetBoard,
      animateMaze,
      visualizePath,
    },
  };
}
