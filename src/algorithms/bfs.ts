import type { GraphFrame } from "../types/GraphFrame";

export function bfsFrames(
    graph: number[][],
    start: number
): GraphFrame[] {
    
    const frames: GraphFrame[] = [];
    const visited = new Array(graph.length).fill(false);
    const queue: number[] = [];
    queue.push(start);
    visited[start] = true;
    while(queue.length > 0){
        const node = queue.shift()!;
        frames.push({
            visitedNodes: visited
            .map((v, i) => v ? i : -1)
            .filter(i => i !== -1),
            activeNode: node,
        });

        for(const neighbor of graph[node]){
            if(!visited[neighbor]){
                visited[neighbor] = true;
                queue.push(neighbor);
            }
        }

    }
    return frames;

}