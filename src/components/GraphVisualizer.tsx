import { useEffect, useState } from "react";
import GraphNode from "./GraphNode";
import type { GraphFrame } from "../types/GraphFrame";
import { bfsFrames } from "../algorithms/bfs";
import { dfsFrames } from "../algorithms/dfs";
import { dijkstraFrames } from "../algorithms/dijkstra";

function GraphVisualizer() {

  const graph = [
    [1, 2],
    [0, 3],
    [0, 3],
    [1, 2],
  ];

  const weightedGraph = [
  [
    [1, 4],
    [2, 2],
  ],

  [
    [0, 4],
    [3, 5],
  ],

  [
    [0, 2],
    [3, 1],
  ],

  [
    [1, 5],
    [2, 1],
  ],
];

const edges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
];

  const positions = [
    { x: 100, y: 100 },
    { x: 300, y: 100 },
    { x: 100, y: 300 },
    { x: 300, y: 300 },
  ];

  const [frames, setFrames] =
    useState<GraphFrame[]>([]);

  const [currentFrame, setCurrentFrame] =
    useState(0);

  const [speed, setSpeed] =
  useState(300);

  const [selectedAlgorithm, setSelectedAlgorithm] =
  useState<"BFS" | "DFS" | "Dijkstra">("BFS");

const graphDescriptions = {
  BFS: "Breadth First Search explores nodes level by level using a queue.",
  DFS: "Depth First Search explores as deep as possible before backtracking.",
  Dijkstra:
    "Dijkstra finds shortest paths from a source node using distance relaxation.",
};

  const handleBFS = () => {

    const generatedFrames =
      bfsFrames(graph, 0);

    setFrames(generatedFrames);
    setSelectedAlgorithm("BFS");

    setCurrentFrame(0);
  };

  const handleDFS = () => {

  const generatedFrames =
    dfsFrames(graph, 0);

  setFrames(generatedFrames);
  setSelectedAlgorithm("DFS");

  setCurrentFrame(0);
};

    const handleDijkstra = () => {

  const generatedFrames =
    dijkstraFrames(
      weightedGraph,
      0
    );

  setFrames(generatedFrames);
  setSelectedAlgorithm("Dijkstra");

  setCurrentFrame(0);
};

  useEffect(() => {

    if (frames.length === 0) return;

    const interval = setInterval(() => {

      setCurrentFrame((prev) => {

        if (prev >= frames.length - 1) {

          clearInterval(interval);

          return prev;
        }

        return prev + 1;
      });

    }, speed);

    return () => clearInterval(interval);

  }, [frames, speed]);

  const activeNode =
    frames[currentFrame]?.activeNode;

  const visitedNodes =
    frames[currentFrame]?.visitedNodes ?? [];

    const distances = frames[currentFrame]?.distances ?? [];

  return (
    <div className="p-8 max-w-5xl mx-auto">

      <button
        onClick={handleBFS}
        className="bg-green-600 px-4 py-2 rounded mb-4"
      >
        BFS
      </button>

      <button
        onClick={handleDFS}
        className="bg-purple-600 px-4 py-2 rounded mb-4 ml-4"
      >
        DFS
      </button> 

      <button
        onClick={handleDijkstra}
        className="bg-orange-600 px-4 py-2 rounded mb-4 ml-4"
    >
        Dijkstra
    </button>
    <div className="mb-4">
  <p>Speed: {speed} ms</p>

  <input
    type="range"
    min="50"
    max="1000"
    value={speed}
    onChange={(e) =>
      setSpeed(Number(e.target.value))
    }
  />
</div>
<div className="border border-gray-700 rounded p-4 mb-4">
  <h2 className="text-xl font-bold mb-2">
    {selectedAlgorithm}
  </h2>

  <p>
    {
      graphDescriptions[
        selectedAlgorithm as keyof typeof graphDescriptions
      ]
    }
  </p>
</div>
      <div
        className="relative border h-[500px]"
      >
        <svg className="absolute inset-0 w-full h-full">
  {edges.map(([a, b], index) => (
    <line
      key={index}
      x1={positions[a].x + 24}
      y1={positions[a].y + 24}
      x2={positions[b].x + 24}
      y2={positions[b].y + 24}
      stroke="white"
      strokeWidth="2"
    />
  ))}
</svg>

        {positions.map((pos, index) => (

          <GraphNode
            key={index}
            id={index}
            x={pos.x}
            y={pos.y}
            visited={
              visitedNodes.includes(index)
            }
            active={
              activeNode === index
            }
            distance={distances[index]}
          />

        ))}

      </div>

    </div>
  );
}

export default GraphVisualizer;