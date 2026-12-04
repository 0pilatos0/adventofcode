import { fitsPeriod } from "./part1";

export function part2(input: string): number {
  const barcode = input.replace(/\s/g, "");
  let period = 1;
  while (!fitsPeriod(barcode, period)) period++;
  return period;
}
