import type { SpectrumPoint } from '../../types/siteData';

export const STANDARD_CLEAR_OCA_ANCHORS: readonly SpectrumPoint[] = [
  { nm: 190, transmittance: 18.0 },
  { nm: 220, transmittance: 48.0 },
  { nm: 250, transmittance: 72.0 },
  { nm: 270, transmittance: 82.0 },
  { nm: 280, transmittance: 86.0 },
  { nm: 300, transmittance: 89.5 },
  { nm: 320, transmittance: 92.0 },
  { nm: 340, transmittance: 95.0 },
  { nm: 360, transmittance: 97.2 },
  { nm: 380, transmittance: 98.5 },
  { nm: 400, transmittance: 99.1 },
  { nm: 420, transmittance: 99.2 },
  { nm: 500, transmittance: 99.2 },
  { nm: 600, transmittance: 99.2 },
  { nm: 700, transmittance: 99.2 },
  { nm: 800, transmittance: 99.2 },
  { nm: 1000, transmittance: 99.2 },
];

export function interpolateClearOcaAt(nm: number): number {
  const anchors = STANDARD_CLEAR_OCA_ANCHORS;
  if (nm <= anchors[0].nm) return anchors[0].transmittance;
  const last = anchors[anchors.length - 1];
  if (nm >= last.nm) return last.transmittance;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (nm >= a.nm && nm <= b.nm) {
      const ratio = (nm - a.nm) / (b.nm - a.nm);
      return a.transmittance + ratio * (b.transmittance - a.transmittance);
    }
  }
  return last.transmittance;
}

export function buildReferenceCurvePoints(minNm: number, maxNm: number): { x: number; y: number }[] {
  const interior = STANDARD_CLEAR_OCA_ANCHORS.filter(
    (pt) => pt.nm > minNm && pt.nm < maxNm
  ).map((pt) => ({ x: pt.nm, y: pt.transmittance }));

  return [
    { x: minNm, y: interpolateClearOcaAt(minNm) },
    ...interior,
    { x: maxNm, y: interpolateClearOcaAt(maxNm) },
  ];
}

export function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(0, 180, 216, ${alpha})`;
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((v) => Number.isNaN(v))) {
    return `rgba(0, 180, 216, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function findNearestPoint(
  points: SpectrumPoint[],
  targetNm: number
): SpectrumPoint | null {
  if (!points.length) return null;
  let best = points[0];
  let bestDiff = Math.abs(best.nm - targetNm);
  for (let i = 1; i < points.length; i++) {
    const diff = Math.abs(points[i].nm - targetNm);
    if (diff < bestDiff) {
      best = points[i];
      bestDiff = diff;
    }
  }
  return best;
}

export function computeLambda50(sortedPoints: SpectrumPoint[]): number | null {
  for (let i = 0; i < sortedPoints.length - 1; i++) {
    const p1 = sortedPoints[i];
    const p2 = sortedPoints[i + 1];
    if (p2.nm < 300 || p1.nm > 450) continue;

    const d1 = p1.transmittance - 50;
    const d2 = p2.transmittance - 50;
    if (d1 === 0) return p1.nm;
    if ((d1 < 0 && d2 >= 0) || (d1 > 0 && d2 <= 0)) {
      const span = p2.transmittance - p1.transmittance;
      if (span === 0) continue;
      const nm50 = p1.nm + ((50 - p1.transmittance) / span) * (p2.nm - p1.nm);
      if (nm50 >= 300 && nm50 <= 450) {
        return nm50;
      }
    }
  }
  return null;
}
