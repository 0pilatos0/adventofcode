const COLORS = "roygbv";

export function part2(input: string): number {
  const remaining = Array(6).fill(0);
  for (const color of input.trim()) remaining[COLORS.indexOf(color)]++;

  let position = 0;
  let distance = 0;
  let left = input.trim().length;
  while (left-- > 0) {
    for (let step = 6; step >= 1; step--) {
      const target = (position + step) % 6;
      if (remaining[target] > 0) {
        remaining[target]--;
        distance += step;
        position = target;
        break;
      }
    }
  }
  return distance;
}
