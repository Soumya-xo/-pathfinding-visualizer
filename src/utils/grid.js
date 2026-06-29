import { COLS, END_NODE, ROWS, START_NODE } from "../constants";

export const keyOf = (row, col) => `${row}-${col}`;

export function createNode(row, col, start = START_NODE, end = END_NODE) {
  return {
    row,
    col,
    isStart: row === start.row && col === start.col,
    isEnd: row === end.row && col === end.col,
    isWall: false,
    isVisited: false,
    isFrontier: false,
    isPath: false,
  };
}

export function createGrid(start = START_NODE, end = END_NODE) {
  return Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col) => createNode(row, col, start, end)),
  );
}

export function cloneGrid(grid) {
  return grid.map((row) => row.map((node) => ({ ...node })));
}

export function clearPathStates(grid) {
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isVisited: false,
      isFrontier: false,
      isPath: false,
    })),
  );
}

export function clearWallsAndPath(grid) {
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isWall: false,
      isVisited: false,
      isFrontier: false,
      isPath: false,
    })),
  );
}

export function applyWalls(grid, walls) {
  const wallSet = new Set(walls.map(([row, col]) => keyOf(row, col)));
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isWall: !node.isStart && !node.isEnd && wallSet.has(keyOf(node.row, node.col)),
      isVisited: false,
      isFrontier: false,
      isPath: false,
    })),
  );
}

export function getNeighbors(node, grid) {
  const dirs = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];
  const neighbors = [];

  for (const [dr, dc] of dirs) {
    const row = node.row + dr;
    const col = node.col + dc;
    if (row >= 0 && row < grid.length && col >= 0 && col < grid[0].length) {
      const next = grid[row][col];
      if (!next.isWall) neighbors.push(next);
    }
  }

  return neighbors;
}

export function reconstructPath(cameFrom, endNode) {
  const path = [];
  let current = keyOf(endNode.row, endNode.col);

  while (cameFrom.has(current)) {
    const [row, col] = current.split("-").map(Number);
    path.unshift({ row, col });
    current = cameFrom.get(current);
  }

  return path;
}

export function heuristic(a, b) {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}
