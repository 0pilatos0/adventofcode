export function part2(input: string): string {
  const lines = input.trim().split("\n").filter(line => line.trim());
  const redTiles: [number, number][] = lines.map(line => {
    const [x, y] = line.split(",").map(Number);
    return [x, y] as [number, number];
  });

  const n = redTiles.length;

  // Pre-build edges
  const edges = redTiles.map((_, i) => {
    const [x1, y1] = redTiles[i];
    const [x2, y2] = redTiles[(i + 1) % n];
    return { x1, y1, x2, y2, dx: x2 - x1, dy: y2 - y1 };
  });

  // Point on segment
  function onSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): boolean {
    const cross = (py - y1) * (x2 - x1) - (px - x1) * (y2 - y1);
    if (cross !== 0) return false;
    const dot = (px - x1) * (x2 - x1) + (py - y1) * (y2 - y1);
    return dot >= 0 && dot <= (x2 - x1) ** 2 + (y2 - y1) ** 2;
  }

  // Proper segment intersection (not just touching)
  function properIntersect(
    ax1: number, ay1: number, ax2: number, ay2: number,
    bx1: number, by1: number, bx2: number, by2: number
  ): boolean {
    const d1 = (ax1 - bx1) * (by2 - by1) - (ay1 - by1) * (bx2 - bx1);
    const d2 = (ax2 - bx1) * (by2 - by1) - (ay2 - by1) * (bx2 - bx1);
    const d3 = (bx1 - ax1) * (ay2 - ay1) - (by1 - ay1) * (ax2 - ax1);
    const d4 = (bx2 - ax1) * (ay2 - ay1) - (by2 - ay1) * (ax2 - ax1);
    return (d1 > 0 && d2 < 0 || d1 < 0 && d2 > 0) &&
           (d3 > 0 && d4 < 0 || d3 < 0 && d4 > 0);
  }

  // Ray casting with caching
  const cache = new Map<string, boolean>();
  
  function isInside(x: number, y: number): boolean {
    const key = `${x},${y}`;
    const c = cache.get(key);
    if (c !== undefined) return c;
    
    // Boundary check
    for (const e of edges) {
      if (onSegment(x, y, e.x1, e.y1, e.x2, e.y2)) {
        cache.set(key, true);
        return true;
      }
    }
    
    // Ray casting
    let inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const ei = edges[i];
      const ej = edges[j];
      
      const intersect = ((ei.y1 > y) !== (ej.y1 > y)) &&
        (x < (ej.x1 - ei.x1) * (y - ei.y1) / (ej.y1 - ei.y1) + ei.x1);
      
      if (intersect) inside = !inside;
    }
    
    cache.set(key, inside);
    return inside;
  }

  // Check if rectangle edges intersect any polygon edge
  function edgesIntersectPolygon(leftX: number, rightX: number, topY: number, bottomY: number): boolean {
    const rectEdges = [
      [leftX, topY, rightX, topY],
      [leftX, bottomY, rightX, bottomY],
      [leftX, topY, leftX, bottomY],
      [rightX, topY, rightX, bottomY]
    ];

    for (const e of edges) {
      // Skip if polygon edge shares a corner with rectangle
      const sharesCorner = 
        (e.x1 === leftX && e.y1 === topY) || (e.x1 === rightX && e.y1 === topY) ||
        (e.x1 === leftX && e.y1 === bottomY) || (e.x1 === rightX && e.y1 === bottomY) ||
        (e.x2 === leftX && e.y2 === topY) || (e.x2 === rightX && e.y2 === topY) ||
        (e.x2 === leftX && e.y2 === bottomY) || (e.x2 === rightX && e.y2 === bottomY);
      if (sharesCorner) continue;

      for (const [rx1, ry1, rx2, ry2] of rectEdges) {
        if (properIntersect(rx1, ry1, rx2, ry2, e.x1, e.y1, e.x2, e.y2)) {
          return true;
        }
      }
    }
    return false;
  }

  // Check if rectangle is inside
  function isRectangleInside(x1: number, y1: number, x2: number, y2: number): boolean {
    const leftX = Math.min(x1, x2);
    const rightX = Math.max(x1, x2);
    const topY = Math.min(y1, y2);
    const bottomY = Math.max(y1, y2);

    // Check 4 corners
    if (!isInside(leftX, topY) || !isInside(rightX, topY) ||
        !isInside(leftX, bottomY) || !isInside(rightX, bottomY)) {
      return false;
    }

    // Check edge intersections
    if (edgesIntersectPolygon(leftX, rightX, topY, bottomY)) {
      return false;
    }

    return true;
  }

  let maxArea = 0;

  for (let i = 0; i < redTiles.length; i++) {
    const [x1, y1] = redTiles[i];
    
    for (let j = i + 1; j < redTiles.length; j++) {
      const [x2, y2] = redTiles[j];
      
      if (x1 === x2 || y1 === y2) continue;
      
      const w = Math.abs(x2 - x1) + 1;
      const h = Math.abs(y2 - y1) + 1;
      const area = w * h;
      
      if (area <= maxArea) continue;
      
      if (isRectangleInside(x1, y1, x2, y2) && area > maxArea) {
        maxArea = area;
      }
    }
  }

  return maxArea.toString();
}
