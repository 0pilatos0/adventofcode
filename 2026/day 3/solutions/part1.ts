export function part1(input: string): number {
  const grid = input.trim().split("\n");
  const isTree = (row: number, col: number) => grid[row]?.[col] === "#";

  let squares = 0;
  for (let row = 0; row < grid.length; row++) {
    const trees = [...grid[row]].flatMap((cell, col) => (cell === "#" ? [col] : []));
    for (let i = 0; i < trees.length; i++) {
      for (let j = i + 1; j < trees.length; j++) {
        const size = trees[j] - trees[i];
        if (isTree(row + size, trees[i]) && isTree(row + size, trees[j])) squares++;
      }
    }
  }
  return squares;
}
