# Pathfinding Visualizer

A React-based pathfinding and maze visualization tool with a dark developer-tool interface, animated grid exploration, draggable start/end nodes, wall drawing, maze generation, and live algorithm statistics.

## Features

- 51 x 51 grid-based visualizer
- Dark theme inspired by developer tooling
- Animated maze generation
- Animated node-by-node pathfinding
- Drag the green start node
- Drag the red destination node
- Draw and erase walls with the mouse
- Clear path, clear board, and reset controls
- Live statistics panel

## Algorithms

### Maze Generation

- Recursive Backtracker
- Recursive Division
- Random Maze
- Prim's Maze Algorithm

### Pathfinding

- Breadth First Search
- Depth First Search
- Dijkstra Algorithm
- A* Search
- Greedy Best First Search

## Tech Stack

- React
- JavaScript
- Tailwind CSS
- Framer Motion
- Vite
- Lucide React icons

## Project Structure

```text
src/
  components/
    Cell.jsx
    ControlBar.jsx
    GridBoard.jsx
    StatsPanel.jsx
  hooks/
    usePathfindingGrid.js
  utils/
    grid.js
    maze.js
    pathfinding.js
    timing.js
  App.jsx
  constants.js
  index.css
  main.jsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://127.0.0.1:5173/
```

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Usage

1. Choose a maze algorithm.
2. Click the maze button to generate a new maze.
3. Choose a pathfinding algorithm.
4. Choose the animation speed.
5. Click the green play button to visualize the search.
6. Drag the start or destination node to reposition them.
7. Click and drag across cells to draw or remove walls.

## Notes

Open the app through the Vite development server, not by double-clicking `index.html`. The direct file URL will not run the React app correctly.
