import type { Frame } from "../types/Frame";

export function mergeSortFrames(arr: number[]): Frame[] {
  const frames: Frame[] = [];

  const a = [...arr];

  mergeSort(a, 0, a.length - 1, frames);

  return frames;
}

function mergeSort(
  arr: number[],
  left: number,
  right: number,
  frames: Frame[]
) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  mergeSort(arr, left, mid, frames);
  mergeSort(arr, mid + 1, right, frames);

  merge(arr, left, mid, right, frames);
}

function merge(
  arr: number[],
  left: number,
  mid: number,
  right: number,
  frames: Frame[]
) {
  const leftPart = arr.slice(left, mid + 1);
  const rightPart = arr.slice(mid + 1, right + 1);

  let i = 0;
  let j = 0;
  let k = left;

  while (
    i < leftPart.length &&
    j < rightPart.length
  ) {
    if (leftPart[i] <= rightPart[j]) {
      arr[k] = leftPart[i];
      i++;
    } else {
      arr[k] = rightPart[j];
      j++;
    }

    frames.push({
      array: [...arr],
      activeIndices: [k],
    });

    k++;
  }

  while (i < leftPart.length) {
    arr[k] = leftPart[i];

    frames.push({
      array: [...arr],
      activeIndices: [k],
    });

    i++;
    k++;
  }

  while (j < rightPart.length) {
    arr[k] = rightPart[j];

    frames.push({
      array: [...arr],
      activeIndices: [k],
    });

    j++;
    k++;
  }
}