export function part2(input: string): number {
  const counts = new Map<number, number>();
  for (const line of input.trim().split("\n")) {
    const id = Number(line);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [id]) => product * id, 1);
}
