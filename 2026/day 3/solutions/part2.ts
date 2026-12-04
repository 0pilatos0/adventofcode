export function part2(input: string): number {
  const grid = input.trim().split("\n");
  const isTree = (row: number, col: number) => grid[row]?.[col] === "#";

  const trees: [number, number][] = [];
  grid.forEach((line, row) => [...line].forEach((cell, col) => cell === "#" && trees.push([row, col])));

  // Each square has exactly one edge vector (dCol > 0, dRow >= 0) among its four rotations,
  // so counting only that orientation counts every square once.
  let squares = 0;
  for (const [row, col] of trees) {
    for (const [otherRow, otherCol] of trees) {
      const dCol = otherCol - col;
      const dRow = otherRow - row;
      if (dCol <= 0 || dRow < 0) continue;
      if (isTree(otherRow + dCol, otherCol - dRow) && isTree(row + dCol, col - dRow)) squares++;
    }
  }
  return squares;
}
