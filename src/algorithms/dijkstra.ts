import type { GraphFrame } from "../types/GraphFrame";

export function dijkstraFrames(
  graph: [number, number][][],
  start: number
): GraphFrame[] {

  const n = graph.length;

  const frames: GraphFrame[] = [];

  const visited =
    new Array(n).fill(false);

  const distances =
    new Array(n).fill(Infinity);

  distances[start] = 0;

  for (let count = 0; count < n; count++) {

    let current = -1;

    let minDistance = Infinity;

    for (let i = 0; i < n; i++) {

      if (
        !visited[i] &&
        distances[i] < minDistance
      ) {
        minDistance = distances[i];
        current = i;
      }
    }

    if (current === -1) break;

    visited[current] = true;

    frames.push({
      visitedNodes: visited
        .map((v, i) => (v ? i : -1))
        .filter((i) => i !== -1),

      activeNode: current,

      distances: [...distances],
    });

    for (const [neighbor, weight]
      of graph[current]) {

      if (
        distances[current] + weight <
        distances[neighbor]
      ) {

        distances[neighbor] =
          distances[current] + weight;

        frames.push({
          visitedNodes: visited
            .map((v, i) => (v ? i : -1))
            .filter((i) => i !== -1),

          activeNode: neighbor,

          distances: [...distances],
        });
      }
    }
  }

  return frames;
}