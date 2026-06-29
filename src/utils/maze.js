import { COLS, END_NODE, ROWS, START_NODE } from "../constants";
import { keyOf } from "./grid";

const directions = [
  [-2, 0],
  [0, 2],
  [2, 0],
  [0, -2],
];

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function allWalls() {
  const walls = [];
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if (!isEndpoint(row, col)) walls.push([row, col]);
    }
  }
  return walls;
}

function isEndpoint(row, col) {
  return (
    (row === START_NODE.row && col === START_NODE.col) ||
    (row === END_NODE.row && col === END_NODE.col)
  );
}

function inInnerBounds(row, col) {
  return row > 0 && row < ROWS - 1 && col > 0 && col < COLS - 1;
}

export function recursiveBacktracker() {
  const wallSet = new Set(allWalls().map(([row, col]) => keyOf(row, col)));
  const order = [];
  const visited = new Set();

  function carve(row, col) {
    visited.add(keyOf(row, col));
    wallSet.delete(keyOf(row, col));
    order.push([row, col, false]);

    for (const [dr, dc] of shuffle(directions)) {
      const nextRow = row + dr;
      const nextCol = col + dc;
      if (!inInnerBounds(nextRow, nextCol) || visited.has(keyOf(nextRow, nextCol))) continue;

      const wallRow = row + dr / 2;
      const wallCol = col + dc / 2;
      wallSet.delete(keyOf(wallRow, wallCol));
      wallSet.delete(keyOf(nextRow, nextCol));
      order.push([wallRow, wallCol, false], [nextRow, nextCol, false]);
      carve(nextRow, nextCol);
    }
  }

  carve(START_NODE.row, START_NODE.col);
  wallSet.delete(keyOf(END_NODE.row, END_NODE.col));
  wallSet.delete(keyOf(END_NODE.row - 1, END_NODE.col));
  wallSet.delete(keyOf(END_NODE.row, END_NODE.col - 1));

  return {
    walls: [...wallSet].map((key) => key.split("-").map(Number)),
    animation: order,
    startsWithFullWalls: true,
  };
}

export function recursiveDivision() {
  const walls = new Set();
  const animation = [];

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if ((row === 0 || col === 0 || row === ROWS - 1 || col === COLS - 1) && !isEndpoint(row, col)) {
        walls.add(keyOf(row, col));
        animation.push([row, col, true]);
      }
    }
  }

  function divide(rowStart, rowEnd, colStart, colEnd, horizontal) {
    if (rowEnd - rowStart < 2 || colEnd - colStart < 2) return;

    if (horizontal) {
      const possibleRows = [];
      for (let row = rowStart + 1; row < rowEnd; row += 2) possibleRows.push(row);
      const wallRow = possibleRows[Math.floor(Math.random() * possibleRows.length)];
      const gapCol = colStart + Math.floor(Math.random() * ((colEnd - colStart) / 2 + 1)) * 2;

      for (let col = colStart; col <= colEnd; col += 1) {
        if (col === gapCol || isEndpoint(wallRow, col)) continue;
        walls.add(keyOf(wallRow, col));
        animation.push([wallRow, col, true]);
      }

      divide(rowStart, wallRow - 1, colStart, colEnd, false);
      divide(wallRow + 1, rowEnd, colStart, colEnd, false);
    } else {
      const possibleCols = [];
      for (let col = colStart + 1; col < colEnd; col += 2) possibleCols.push(col);
      const wallCol = possibleCols[Math.floor(Math.random() * possibleCols.length)];
      const gapRow = rowStart + Math.floor(Math.random() * ((rowEnd - rowStart) / 2 + 1)) * 2;

      for (let row = rowStart; row <= rowEnd; row += 1) {
        if (row === gapRow || isEndpoint(row, wallCol)) continue;
        walls.add(keyOf(row, wallCol));
        animation.push([row, wallCol, true]);
      }

      divide(rowStart, rowEnd, colStart, wallCol - 1, true);
      divide(rowStart, rowEnd, wallCol + 1, colEnd, true);
    }
  }

  divide(1, ROWS - 2, 1, COLS - 2, COLS > ROWS);
  return { walls: [...walls].map((key) => key.split("-").map(Number)), animation };
}

export function randomMaze() {
  const walls = [];
  const animation = [];

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const border = row === 0 || col === 0 || row === ROWS - 1 || col === COLS - 1;
      const randomWall = Math.random() < 0.28;
      if (!isEndpoint(row, col) && (border || randomWall)) {
        walls.push([row, col]);
        animation.push([row, col, true]);
      }
    }
  }

  return { walls, animation };
}

export function primMaze() {
  const wallSet = new Set(allWalls().map(([row, col]) => keyOf(row, col)));
  const animation = [];
  const visited = new Set();
  const frontier = [];

  function addFrontier(row, col) {
    for (const [dr, dc] of directions) {
      const nextRow = row + dr;
      const nextCol = col + dc;
      if (inInnerBounds(nextRow, nextCol) && !visited.has(keyOf(nextRow, nextCol))) {
        frontier.push([nextRow, nextCol, row + dr / 2, col + dc / 2]);
      }
    }
  }

  visited.add(keyOf(START_NODE.row, START_NODE.col));
  wallSet.delete(keyOf(START_NODE.row, START_NODE.col));
  animation.push([START_NODE.row, START_NODE.col, false]);
  addFrontier(START_NODE.row, START_NODE.col);

  while (frontier.length) {
    const index = Math.floor(Math.random() * frontier.length);
    const [row, col, wallRow, wallCol] = frontier.splice(index, 1)[0];
    if (visited.has(keyOf(row, col))) continue;

    visited.add(keyOf(row, col));
    wallSet.delete(keyOf(wallRow, wallCol));
    wallSet.delete(keyOf(row, col));
    animation.push([wallRow, wallCol, false], [row, col, false]);
    addFrontier(row, col);
  }

  wallSet.delete(keyOf(END_NODE.row, END_NODE.col));
  wallSet.delete(keyOf(END_NODE.row - 1, END_NODE.col));
  wallSet.delete(keyOf(END_NODE.row, END_NODE.col - 1));

  return {
    walls: [...wallSet].map((key) => key.split("-").map(Number)),
    animation,
    startsWithFullWalls: true,
  };
}

export function generateMaze(name) {
  if (name === "Recursive Division") return recursiveDivision();
  if (name === "Random Maze") return randomMaze();
  if (name === "Prim's Maze Algorithm") return primMaze();
  return recursiveBacktracker();
}
