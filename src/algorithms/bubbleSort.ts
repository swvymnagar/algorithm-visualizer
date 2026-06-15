import type { Frame } from "../types/Frame";

export function bubbleSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = [];

  const a = [...arr];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      frames.push({
        array: [...a],
        activeIndices: [j, j + 1],
      });

      if (a[j] > a[j + 1]) {

        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        frames.push({
          array: [...a],
          activeIndices: [j, j + 1],
        });
      }
    }
  }

  return frames;
}