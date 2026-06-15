export function generateArray(
  size: number
): number[] {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * 100) + 10
  );
}