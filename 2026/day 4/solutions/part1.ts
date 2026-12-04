export function fitsPeriod(barcode: string, period: number): boolean {
  for (let start = 0; start < period; start++) {
    let color = "?";
    for (let i = start; i < barcode.length; i += period) {
      if (barcode[i] === "?") continue;
      if (color === "?") color = barcode[i];
      else if (color !== barcode[i]) return false;
    }
  }
  return true;
}

export function part1(input: string): number {
  let total = 0;
  for (const barcode of input.trim().split("\n")) {
    let period = 1;
    while (!fitsPeriod(barcode, period)) period++;
    total += period;
  }
  return total;
}
