const COLORS = "roygbv";

export function part1(input: string): number {
  let position = 0;
  let distance = 0;
  for (const color of input.trim()) {
    const step = ((COLORS.indexOf(color) - position - 1 + 12) % 6) + 1;
    distance += step;
    position = (position + step) % 6;
  }
  return distance;
}
