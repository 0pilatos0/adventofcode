export function part1(input: string): string {
  // Parse input into coordinates
  const lines = input.trim().split("\n").filter(line => line.trim());
  const redTiles: [number, number][] = lines.map(line => {
    const [x, y] = line.split(",").map(Number);
    return [x, y] as [number, number];
  });

  let maxArea = 0;

  // Check all pairs of red tiles as potential opposite corners
  for (let i = 0; i < redTiles.length; i++) {
    for (let j = i + 1; j < redTiles.length; j++) {
      const [x1, y1] = redTiles[i];
      const [x2, y2] = redTiles[j];

      // Skip if same row or column (can't form rectangle)
      if (x1 === x2 || y1 === y2) continue;

      // Calculate width and height with INCLUSIVE coordinates
      const width = Math.abs(x2 - x1) + 1;
      const height = Math.abs(y2 - y1) + 1;
      const area = width * height;

      if (area > maxArea) {
        maxArea = area;
      }
    }
  }

  return maxArea.toString();
}
