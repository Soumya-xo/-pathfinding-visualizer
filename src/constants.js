export const ROWS = 51;
export const COLS = 51;

export const START_NODE = { row: 1, col: 1 };
export const END_NODE = { row: ROWS - 2, col: COLS - 2 };

export const SPEEDS = {
  Slow: { visit: 18, path: 28, maze: 5 },
  Medium: { visit: 8, path: 18, maze: 2 },
  Fast: { visit: 2, path: 8, maze: 1 },
};

export const MAZE_OPTIONS = [
  "Recursive Backtracker",
  "Recursive Division",
  "Random Maze",
  "Prim's Maze Algorithm",
];

export const PATH_OPTIONS = [
  "Breadth First Search",
  "Depth First Search",
  "Dijkstra Algorithm",
  "A* Search",
  "Greedy Best First Search",
];
