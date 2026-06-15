import { useState, useEffect } from "react";

import ArrayBar from "./components/ArrayBar";
import ComplexityPanel from "./components/ComplexityPanel";
import GraphVisualizer from "./components/GraphVisualizer";

import { generateArray } from "./utils/generateArray";

import { bubbleSortFrames } from "./algorithms/bubbleSort";
import { mergeSortFrames } from "./algorithms/mergeSort";
import { quickSortFrames } from "./algorithms/quickSort";

import type { Frame } from "./types/Frame";

function App() {
  const [mode, setMode] = useState<"sorting" | "graph">(
    "sorting"
  );

  const [array, setArray] = useState<number[]>(
    generateArray(20)
  );

  const [arraySize, setArraySize] = useState(20);

  const [frames, setFrames] = useState<Frame[]>([]);

  const [currentFrame, setCurrentFrame] = useState(0);

  const [speed, setSpeed] = useState(50);

  const [selectedAlgorithm, setSelectedAlgorithm] =
    useState<
      "Bubble Sort" |
      "Merge Sort" |
      "Quick Sort"
    >("Bubble Sort");

  const handleGenerateArray = () => {
    const newArray = generateArray(arraySize);

    setArray(newArray);
    setFrames([]);
    setCurrentFrame(0);
  };

  const handleBubbleSort = () => {
    setSelectedAlgorithm("Bubble Sort");

    const generatedFrames =
      bubbleSortFrames(array);

    setFrames(generatedFrames);
    setCurrentFrame(0);
  };

  const handleMergeSort = () => {
    setSelectedAlgorithm("Merge Sort");

    const generatedFrames =
      mergeSortFrames(array);

    setFrames(generatedFrames);
    setCurrentFrame(0);
  };

  const handleQuickSort = () => {
    setSelectedAlgorithm("Quick Sort");

    const generatedFrames =
      quickSortFrames(array);

    setFrames(generatedFrames);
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

  const displayedArray =
    frames.length > 0
      ? frames[currentFrame]?.array ?? array
      : array;

  const activeIndices =
    frames.length > 0
      ? frames[currentFrame]?.activeIndices ?? []
      : [];

  const complexityInfo = {
    "Bubble Sort": {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
      space: "O(1)",
    },

    "Merge Sort": {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
      space: "O(n)",
    },

    "Quick Sort": {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
      space: "O(log n)",
    },
  } as const;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Algorithm Visualizer
      </h1>

      {/* Mode Switch */}
      <div className="mb-8 flex gap-4">

        <button
          onClick={() => setMode("sorting")}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Sorting
        </button>

        <button
          onClick={() => setMode("graph")}
          className="bg-green-600 px-4 py-2 rounded"
        >
          Graph
        </button>

      </div>

      {/* Sorting Visualizer */}
      {mode === "sorting" && (
        <>
          <div className="mb-6 flex gap-4">

            <button
              onClick={handleGenerateArray}
              className="bg-blue-600 px-4 py-2 rounded"
            >
              Generate Array
            </button>

            <button
              onClick={handleBubbleSort}
              className="bg-green-600 px-4 py-2 rounded"
            >
              Bubble Sort
            </button>

            <button
              onClick={handleMergeSort}
              className="bg-purple-600 px-4 py-2 rounded"
            >
              Merge Sort
            </button>

            <button
              onClick={handleQuickSort}
              className="bg-orange-600 px-4 py-2 rounded"
            >
              Quick Sort
            </button>

          </div>

          <div className="mb-6">
            <p className="mb-2">
              Array Size: {arraySize}
            </p>

            <input
              type="range"
              min="10"
              max="100"
              value={arraySize}
              onChange={(e) =>
                setArraySize(Number(e.target.value))
              }
            />
          </div>

          <ComplexityPanel
            algorithm={selectedAlgorithm}
            info={complexityInfo[selectedAlgorithm]}
          />

          <div className="mb-6">
            <p className="mb-2">
              Animation Speed: {speed} ms
            </p>

            <input
              type="range"
              min="5"
              max="200"
              value={speed}
              onChange={(e) =>
                setSpeed(Number(e.target.value))
              }
            />
          </div>

          <div
            className="
              h-96
              flex
              items-end
              gap-1
              border
              border-gray-700
              p-4
            "
          >
            {displayedArray.map((value, index) => (
              <ArrayBar
                key={index}
                value={value}
                active={activeIndices.includes(index)}
              />
            ))}
          </div>
        </>
      )}

      {/* Graph Visualizer */}
      {mode === "graph" && (
        <GraphVisualizer />
      )}

    </div>
  );
}

export default App;