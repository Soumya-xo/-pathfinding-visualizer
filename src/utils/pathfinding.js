import { getNeighbors, heuristic, keyOf, reconstructPath } from "./grid";

function finish(visitedOrder, frontierOrder, cameFrom, endNode, found) {
  return {
    visitedOrder,
    frontierOrder,
    path: found ? reconstructPath(cameFrom, endNode) : [],
    found,
  };
}

export function breadthFirstSearch(grid, startNode, endNode) {
  const queue = [startNode];
  const seen = new Set([keyOf(startNode.row, startNode.col)]);
  const cameFrom = new Map();
  const visitedOrder = [];
  const frontierOrder = [];

  while (queue.length) {
    const current = queue.shift();
    visitedOrder.push(current);

    if (current.row === endNode.row && current.col === endNode.col) {
      return finish(visitedOrder, frontierOrder, cameFrom, endNode, true);
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const key = keyOf(neighbor.row, neighbor.col);
      if (seen.has(key)) continue;
      seen.add(key);
      cameFrom.set(key, keyOf(current.row, current.col));
      queue.push(neighbor);
      frontierOrder.push(neighbor);
    }
  }

  return finish(visitedOrder, frontierOrder, cameFrom, endNode, false);
}

export function depthFirstSearch(grid, startNode, endNode) {
  const stack = [startNode];
  const seen = new Set([keyOf(startNode.row, startNode.col)]);
  const cameFrom = new Map();
  const visitedOrder = [];
  const frontierOrder = [];

  while (stack.length) {
    const current = stack.pop();
    visitedOrder.push(current);

    if (current.row === endNode.row && current.col === endNode.col) {
      return finish(visitedOrder, frontierOrder, cameFrom, endNode, true);
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const key = keyOf(neighbor.row, neighbor.col);
      if (seen.has(key)) continue;
      seen.add(key);
      cameFrom.set(key, keyOf(current.row, current.col));
      stack.push(neighbor);
      frontierOrder.push(neighbor);
    }
  }

  return finish(visitedOrder, frontierOrder, cameFrom, endNode, false);
}

export function dijkstra(grid, startNode, endNode) {
  const distances = new Map();
  const cameFrom = new Map();
  const visitedOrder = [];
  const frontierOrder = [];
  const open = [];

  for (const row of grid) {
    for (const node of row) distances.set(keyOf(node.row, node.col), Infinity);
  }

  distances.set(keyOf(startNode.row, startNode.col), 0);
  open.push(startNode);

  while (open.length) {
    open.sort((a, b) => distances.get(keyOf(a.row, a.col)) - distances.get(keyOf(b.row, b.col)));
    const current = open.shift();
    const currentKey = keyOf(current.row, current.col);
    if (current.isWall || current.__settled) continue;

    current.__settled = true;
    visitedOrder.push(current);

    if (current.row === endNode.row && current.col === endNode.col) {
      return finish(visitedOrder, frontierOrder, cameFrom, endNode, true);
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const nextKey = keyOf(neighbor.row, neighbor.col);
      const nextDistance = distances.get(currentKey) + 1;
      if (nextDistance < distances.get(nextKey)) {
        distances.set(nextKey, nextDistance);
        cameFrom.set(nextKey, currentKey);
        open.push(neighbor);
        frontierOrder.push(neighbor);
      }
    }
  }

  return finish(visitedOrder, frontierOrder, cameFrom, endNode, false);
}

export function aStar(grid, startNode, endNode) {
  return bestFirstCore(grid, startNode, endNode, ({ g, h }) => g + h);
}

export function greedyBestFirst(grid, startNode, endNode) {
  return bestFirstCore(grid, startNode, endNode, ({ h }) => h);
}

function bestFirstCore(grid, startNode, endNode, score) {
  const open = [startNode];
  const seen = new Set();
  const gScore = new Map([[keyOf(startNode.row, startNode.col), 0]]);
  const cameFrom = new Map();
  const visitedOrder = [];
  const frontierOrder = [];

  while (open.length) {
    open.sort((a, b) => {
      const aKey = keyOf(a.row, a.col);
      const bKey = keyOf(b.row, b.col);
      return (
        score({ g: gScore.get(aKey) ?? Infinity, h: heuristic(a, endNode) }) -
        score({ g: gScore.get(bKey) ?? Infinity, h: heuristic(b, endNode) })
      );
    });

    const current = open.shift();
    const currentKey = keyOf(current.row, current.col);
    if (seen.has(currentKey)) continue;
    seen.add(currentKey);
    visitedOrder.push(current);

    if (current.row === endNode.row && current.col === endNode.col) {
      return finish(visitedOrder, frontierOrder, cameFrom, endNode, true);
    }

    for (const neighbor of getNeighbors(current, grid)) {
      const nextKey = keyOf(neighbor.row, neighbor.col);
      const nextG = (gScore.get(currentKey) ?? Infinity) + 1;
      if (seen.has(nextKey)) continue;
      if (nextG < (gScore.get(nextKey) ?? Infinity)) {
        cameFrom.set(nextKey, currentKey);
        gScore.set(nextKey, nextG);
        open.push(neighbor);
        frontierOrder.push(neighbor);
      }
    }
  }

  return finish(visitedOrder, frontierOrder, cameFrom, endNode, false);
}

export function runPathfinding(name, grid, startNode, endNode) {
  const gridCopy = grid.map((row) => row.map((node) => ({ ...node })));
  const start = gridCopy[startNode.row][startNode.col];
  const end = gridCopy[endNode.row][endNode.col];

  if (name === "Depth First Search") return depthFirstSearch(gridCopy, start, end);
  if (name === "Dijkstra Algorithm") return dijkstra(gridCopy, start, end);
  if (name === "A* Search") return aStar(gridCopy, start, end);
  if (name === "Greedy Best First Search") return greedyBestFirst(gridCopy, start, end);
  return breadthFirstSearch(gridCopy, start, end);
}
