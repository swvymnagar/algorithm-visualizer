import type { Frame } from "../types/Frame";

export function quickSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = [];

  const a = [...arr];

  quickSort(a, 0, a.length - 1, frames);

  return frames;
}

function quickSort(
  arr: number[],
  low: number,
  high: number,
  frames: Frame[]
) {
  if (low < high) {
    const pivotIndex = partition(
      arr,
      low,
      high,
      frames
    );

    quickSort(arr, low, pivotIndex - 1, frames);
    quickSort(arr, pivotIndex + 1, high, frames);
  }
}

function partition(
  arr: number[],
  low: number,
  high: number,
  frames: Frame[]
): number {
  const pivot = arr[high];

  let i = low - 1;

  for (let j = low; j < high; j++) {

    frames.push({
      array: [...arr],
      activeIndices: [j, high],
    });

    if (arr[j] < pivot) {
      i++;

      [arr[i], arr[j]] = [arr[j], arr[i]];

      frames.push({
        array: [...arr],
        activeIndices: [i, j],
      });
    }
  }

  [arr[i + 1], arr[high]] =
    [arr[high], arr[i + 1]];

  frames.push({
    array: [...arr],
    activeIndices: [i + 1, high],
  });

  return i + 1;
}