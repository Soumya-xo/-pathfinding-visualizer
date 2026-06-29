🚀 Pathfinding Visualizer

An interactive Pathfinding Visualizer built with React, Vite, and Tailwind CSS that demonstrates how popular graph traversal and shortest path algorithms work through smooth animations and real-time visualization.

🌐 Live Demo: https://pathfinding-visualizer-pink-delta.vercel.app

⸻

📸 Preview

Add a screenshot or GIF of your application here.

⸻

✨ Features

* 🎯 Interactive 51 × 51 grid
* 🌙 Modern dark UI inspired by developer tools
* 🖱️ Drag & drop Start and Target nodes
* 🧱 Draw or erase walls using the mouse
* ⚡ Smooth animated pathfinding visualization
* 🌀 Animated maze generation
* 📊 Real-time statistics panel
* 🧹 Clear path and reset board functionality
* ⚙️ Multiple animation speed options

⸻

🧠 Pathfinding Algorithms

* Breadth First Search (BFS)
* Depth First Search (DFS)
* Dijkstra’s Algorithm
* A* Search
* Greedy Best First Search

⸻

🏗️ Maze Generation Algorithms

* Recursive Backtracker
* Recursive Division
* Prim’s Algorithm
* Random Maze Generator

⸻

🛠️ Tech Stack

* React
* JavaScript (ES6+)
* Tailwind CSS
* Framer Motion
* Vite
* Lucide React

⸻

📁 Project Structure

src/
├── components/
│   ├── Cell.jsx
│   ├── ControlBar.jsx
│   ├── GridBoard.jsx
│   └── StatsPanel.jsx
├── hooks/
│   └── usePathfindingGrid.js
├── utils/
│   ├── grid.js
│   ├── maze.js
│   ├── pathfinding.js
│   └── timing.js
├── constants.js
├── App.jsx
├── index.css
└── main.jsx

⸻

🚀 Getting Started

Clone the repository

git clone https://github.com/Soumya-xo/-pathfinding-visualizer.git
cd -pathfinding-visualizer

Install dependencies

npm install

Start the development server

npm run dev

Open:

http://localhost:5173

⸻

📦 Production Build

Build the project:

npm run build

Preview the production build:

npm run preview

⸻

🎮 How to Use

1. Select a maze generation algorithm.
2. Generate a maze.
3. Choose a pathfinding algorithm.
4. Select animation speed.
5. Click Visualize.
6. Drag the Start or Target node.
7. Draw walls by dragging the mouse.
8. Observe the explored nodes and shortest path.

⸻

💡 Future Improvements

* Weighted nodes
* Bidirectional Search
* Jump Point Search
* Hexagonal grid support
* Diagonal movement
* Mobile-friendly controls
* Performance comparison dashboard

⸻

👨‍💻 Author

Soumya Nayak

If you enjoyed this project, consider giving it a ⭐ on GitHub.