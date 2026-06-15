import type { GraphFrame } from "../types/GraphFrame";

export function dfsFrames(
  graph: number[][],
  start: number
): GraphFrame[] {

  const frames: GraphFrame[] = [];

  const visited =
    new Array(graph.length).fill(false);

  dfs(
    graph,
    start,
    visited,
    frames
  );

  return frames;
}

function dfs(
  graph: number[][],
  node: number,
  visited: boolean[],
  frames: GraphFrame[]
) {

  visited[node] = true;

  frames.push({
    visitedNodes: visited
      .map((v, i) => (v ? i : -1))
      .filter((i) => i !== -1),

    activeNode: node,
  });

  for (const neighbor of graph[node]) {

    if (!visited[neighbor]) {

      dfs(
        graph,
        neighbor,
        visited,
        frames
      );
    }
  }
}