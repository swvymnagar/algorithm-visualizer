# Algorithm Visualizer

An interactive Algorithm Visualizer built using React, TypeScript, and Tailwind CSS.

## Features

### Sorting Algorithms

* Bubble Sort
* Merge Sort
* Quick Sort

### Graph Algorithms

* Breadth First Search (BFS)
* Depth First Search (DFS)
* Dijkstra's Shortest Path Algorithm

## Features

* Step-by-step animation
* Adjustable animation speed
* Complexity analysis panel
* Graph traversal visualization
* Shortest path visualization
* Responsive UI

## Tech Stack

* React
* TypeScript
* Tailwind CSS
* Vite

## Project Architecture

Algorithms generate immutable animation frames which are rendered sequentially by the React UI.

```text
Algorithm
↓
Frame[]
↓
Animation Engine
↓
Visualization
```

This architecture separates algorithm logic from rendering logic, making it easy to add new algorithms.
