export interface Point2D {
  x: number;
  y: number;
}

export type Segment2D = [Point2D, Point2D];

/**
 * Encodes an array of words into 7-bit binary token arrays separated by blanks,
 * matching the original wodniack.dev binary separator encoding.
 */
export function encodeWordsToBinaryBlocks(words: string[]): ('0' | '1' | 'blank')[][] {
  return words.map((word) => {
    const tokens: ('0' | '1' | 'blank')[] = [];
    for (let i = 0; i < word.length; i++) {
      if (i > 0) {
        tokens.push('blank');
      }
      const bits = word.charCodeAt(i).toString(2).padStart(7, '0');
      for (const bit of bits) {
        tokens.push(bit === '1' ? '1' : '0');
      }
    }
    return tokens;
  });
}

/**
 * Builds the 3D isometric perspective room SVG grid lines for the About section.
 */
export function buildAboutPerspectiveGrid(
  width: number,
  height: number,
  innerWidth: number,
  innerHeight: number,
  offsetY: number,
  isDesktop: boolean
): Segment2D[] {
  const lines: Segment2D[] = [];
  const left = (width - innerWidth) / 2;
  const top = (height - innerHeight) / 2 + offsetY;
  const divisions = isDesktop ? 12 : 8;
  const depthSteps = 4;

  const outerGapX = width / divisions;
  const outerGapY = height / divisions;
  const innerGapX = innerWidth / divisions;
  const innerGapY = innerHeight / divisions;
  const stepUnit = 1 / depthSteps;

  const outer = { x1: 0, x2: width, y1: 0, y2: height };
  const inner = { x1: left, x2: left + innerWidth, y1: top, y2: top + innerHeight };

  const corners: Segment2D[] = [
    [{ x: outer.x1, y: outer.y1 }, { x: inner.x1, y: inner.y1 }],
    [{ x: outer.x2, y: outer.y1 }, { x: inner.x2, y: inner.y1 }],
    [{ x: outer.x2, y: outer.y2 }, { x: inner.x2, y: inner.y2 }],
    [{ x: outer.x1, y: outer.y2 }, { x: inner.x1, y: inner.y2 }],
  ];

  // Top & bottom radial perspective lines
  for (let i = 1; i < divisions; i++) {
    lines.push([{ x: outerGapX * i, y: outer.y1 }, { x: left + innerGapX * i, y: inner.y1 }]);
    lines.push([{ x: outerGapX * i, y: outer.y2 }, { x: left + innerGapX * i, y: inner.y2 }]);
  }

  // Horizontal depth rings (top & bottom planes)
  for (let i = 1; i < depthSteps; i++) {
    const t = 1 - Math.pow(1 - stepUnit * i, 2);
    const tl = corners[0];
    const tr = corners[1];
    lines.push([
      { x: tl[0].x + (tl[1].x - tl[0].x) * t, y: tl[0].y + (tl[1].y - tl[0].y) * t },
      { x: tr[0].x + (tr[1].x - tr[0].x) * t, y: tr[0].y + (tr[1].y - tr[0].y) * t },
    ]);
  }
  for (let i = 1; i < depthSteps; i++) {
    const t = 1 - Math.pow(1 - stepUnit * i, 2);
    const bl = corners[3];
    const br = corners[2];
    lines.push([
      { x: bl[0].x + (bl[1].x - bl[0].x) * t, y: bl[0].y + (bl[1].y - bl[0].y) * t },
      { x: br[0].x + (br[1].x - br[0].x) * t, y: br[0].y + (br[1].y - br[0].y) * t },
    ]);
  }

  // Left & right radial perspective lines
  for (let i = 0; i <= divisions; i++) {
    lines.push([{ x: outer.x1, y: outerGapY * i }, { x: inner.x1, y: top + innerGapY * i }]);
    lines.push([{ x: outer.x2, y: outerGapY * i }, { x: inner.x2, y: top + innerGapY * i }]);
  }

  // Vertical depth rings (right & left walls)
  for (let i = 1; i < depthSteps; i++) {
    const t = 1 - Math.pow(1 - stepUnit * i, 2);
    const tr = corners[1];
    const br = corners[2];
    lines.push([
      { x: tr[0].x + (tr[1].x - tr[0].x) * t, y: tr[0].y + (tr[1].y - tr[0].y) * t },
      { x: br[0].x + (br[1].x - br[0].x) * t, y: br[0].y + (br[1].y - br[0].y) * t },
    ]);
  }
  for (let i = 1; i < depthSteps; i++) {
    const t = 1 - Math.pow(1 - stepUnit * i, 2);
    const tl = corners[0];
    const bl = corners[3];
    lines.push([
      { x: tl[0].x + (tl[1].x - tl[0].x) * t, y: tl[0].y + (tl[1].y - tl[0].y) * t },
      { x: bl[0].x + (bl[1].x - bl[0].x) * t, y: bl[0].y + (bl[1].y - bl[0].y) * t },
    ]);
  }

  return lines;
}

export function segmentsToSvgPath(segments: Segment2D[]): string {
  let d = '';
  for (const [p1, p2] of segments) {
    d += `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} `;
  }
  return d;
}

export interface WorkMaskGeometry {
  outerPath: string;
  innerPath: string;
  linesPath: string;
  clipPathValue: string;
  maxScale: number;
}

/**
 * Builds the stadium-pill cutout SVG mask and background grid lines for the Work section.
 */
export function buildWorkMaskPaths(
  maskWidth: number,
  maskHeight: number,
  rulerLeft: number,
  rulerTop: number,
  rulerWidth: number,
  rulerHeight: number,
  viewportWidth: number
): WorkMaskGeometry {
  const frame = `M -1 0 L ${maskWidth + 2} 0 L ${maskWidth + 2} ${maskHeight} L -1 ${maskHeight} Z`;

  const outerRadius = Math.max(1, rulerWidth / 2);
  const maxScale = Math.max(1, viewportWidth / outerRadius);

  const outerStadium = `M ${rulerLeft} ${rulerTop + outerRadius} A ${outerRadius} ${outerRadius} 0 0 1 ${rulerLeft + rulerWidth} ${rulerTop + outerRadius} L ${rulerLeft + rulerWidth} ${rulerTop + rulerHeight - outerRadius} A ${outerRadius} ${outerRadius} 0 0 1 ${rulerLeft} ${rulerTop + rulerHeight - outerRadius} Z`;
  const outerPath = `${frame} ${outerStadium}`;

  const inset = viewportWidth > 767 ? 16 : 8;
  const inLeft = rulerLeft + inset;
  const inTop = rulerTop + inset;
  const inRight = rulerLeft + rulerWidth - inset;
  const inBottom = rulerTop + rulerHeight - inset;
  const innerRadius = Math.max(1, (inRight - inLeft) / 2);

  const innerStadium = `M ${inLeft} ${inTop + innerRadius} A ${innerRadius} ${innerRadius} 0 0 1 ${inRight} ${inTop + innerRadius} L ${inRight} ${inBottom - innerRadius} A ${innerRadius} ${innerRadius} 0 0 1 ${inLeft} ${inBottom - innerRadius} Z`;
  const innerPath = `${frame} ${innerStadium}`;

  const vCount = viewportWidth > 767 ? 12 : 8;
  const gapX = maskWidth / vCount;
  const gapY = maskHeight * 0.1;
  const hCount = Math.ceil(maskHeight / gapY);

  let linesPath = '';
  for (let i = 1; i < vCount; i++) {
    const x = gapX * i;
    linesPath += `M ${x} 0 L ${x} ${maskHeight} `;
  }
  for (let i = 0; i < hCount; i++) {
    const y = gapY * i;
    linesPath += `M 0 ${y} L ${maskWidth} ${y} `;
  }

  return {
    outerPath,
    innerPath,
    linesPath,
    clipPathValue: `path(evenodd, '${outerPath}')`,
    maxScale,
  };
}

/**
 * Builds the radial perspective burst rays converging to the smiley center in the My Way section.
 */
export function buildMyWayRadialLines(
  width: number,
  height: number,
  centerX: number,
  centerY: number,
  isDesktop: boolean
): { path: string; distortion: number } {
  const divisions = isDesktop ? 12 : 8;
  const gapX = width / divisions;
  const gapY = height / divisions;
  const offsetY = (height - gapY * divisions) / 2;

  let path = `M 0 ${height} L ${width} ${height} `;

  for (let i = 0; i <= divisions; i++) {
    path += `M ${gapX * i} 0 L ${centerX} ${centerY} `;
    path += `M ${gapX * i} ${height} L ${centerX} ${centerY} `;
  }

  for (let i = 1; i < divisions; i++) {
    const y = offsetY + gapY * i;
    path += `M 0 ${y} L ${centerX} ${centerY} `;
    path += `M ${width} ${y} L ${centerX} ${centerY} `;
  }

  const distortion = Math.hypot(width, (height - centerY) / 2) * 0.14;
  return { path, distortion };
}

export interface CtaGridPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wx: number;
  wy: number;
  mx: number;
  my: number;
  ox: number;
  oy: number;
  dx: number;
  dy: number;
  dist: number;
}

export function ctaEaseOut(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function buildCtaGridPoints(
  gridWidth: number,
  gridHeight: number,
  containerHeight: number,
  isDesktop: boolean
): { points: CtaGridPoint[][]; vLines: number; hLines: number; gapX: number; gapY: number } {
  const vLines = isDesktop ? 12 : 8;
  const gapX = gridWidth / vLines;
  const gapY = Math.max(1, containerHeight / 8);
  const hLines = Math.max(1, Math.floor(gridHeight / gapY));
  const yOffset = gridHeight - gapY * hLines;
  const center = { x: gridWidth / 2, y: gridHeight - containerHeight / 2 };

  const points: CtaGridPoint[][] = [];
  for (let col = 0; col <= vLines; col++) {
    const column: CtaGridPoint[] = [];
    for (let row = 0; row <= hLines; row++) {
      const x = gapX * col;
      const y = gapY * row + (row !== 0 ? yOffset : 0);
      const relX = x - center.x;
      const relY = y - center.y;
      const angle = Math.atan2(relY, relX);
      const dist = Math.hypot(relX, relY);

      column.push({
        x,
        y,
        vx: 0,
        vy: 0,
        wx: 0,
        wy: 0,
        mx: 0,
        my: 0,
        ox: 0,
        oy: 0,
        dx: dist === 0 ? 0 : Math.cos(angle) * (gridWidth / 2 / dist) * 5,
        dy: dist === 0 ? 0 : Math.sin(angle) * (gridWidth / 2 / dist) * 5,
        dist,
      });
    }
    points.push(column);
  }

  return { points, vLines, hLines, gapX, gapY };
}

export function stepCtaWaveGrid(
  points: CtaGridPoint[][],
  gapX: number,
  gapY: number,
  ctaMaxSize: number,
  viewportWidth: number,
  viewportHeight: number,
  waveProgress: number,
  waveStrength: number
): void {
  const diag = Math.max(1, Math.hypot(viewportHeight, viewportWidth));
  const safeMax = Math.max(1, ctaMaxSize);

  for (const col of points) {
    for (let row = 0; row < col.length; row++) {
      const p = col[row];
      if (row === 0 || p.dist === 0) continue;

      const delta = Math.abs(p.dist - waveProgress);
      const radius = 30;
      if (delta < radius) {
        const factor = 1 - delta / radius;
        const angle = Math.atan2(p.dy, p.dx);
        const impulse = Math.cos(delta * 0.01) * factor;
        p.vx += Math.cos(angle) * impulse * radius * 0.5 * waveStrength;
        p.vy += Math.sin(angle) * impulse * radius * 0.5 * waveStrength;
      }

      p.vx += (0 - p.wx) * 0.001;
      p.vy += (0 - p.wy) * 0.001;
      p.vx *= 0.9;
      p.vy *= 0.9;
      p.wx += p.vx * 3;
      p.wy += p.vy * 3;
      p.wx *= 0.9;
      p.wy *= 0.9;
      p.mx = p.wx * 0.1;
      p.my = p.wy * 0.1;

      const normOx = ctaEaseOut(p.dx / diag);
      const normOy = ctaEaseOut(p.dy / diag);
      p.ox = normOx * gapX * 75 * (p.dist / safeMax);
      p.oy = normOy * gapY * 75 * (p.dist / safeMax);
    }
  }
}

export function computeScrollbarMetrics(
  scrollY: number,
  viewportHeight: number,
  scrollHeight: number
): { thumbHeight: number; thumbTop: number; progress: number } {
  const safeScrollHeight = Math.max(viewportHeight, scrollHeight);
  const maxScroll = Math.max(1, safeScrollHeight - viewportHeight);
  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
  const thumbHeight = (viewportHeight / safeScrollHeight) * viewportHeight;
  const thumbTop = progress * (viewportHeight - thumbHeight);
  return { thumbHeight, thumbTop, progress };
}

/**
 * Generates an SVG path string ('M ... C ...') for a smooth cubic Bezier spline
 * passing through an ordered series of 2D waypoints with continuous C1 velocity.
 */
export function buildSmoothSplinePath(points: Point2D[], tension = 0.25): string {
  if (points.length < 2) {
    if (points.length === 1) {
      return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    }
    return '';
  }

  if (points.length === 2) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const pPrev = i > 0 ? points[i - 1] : points[i];
    const pCurr = points[i];
    const pNext = points[i + 1];
    const pAfter = i + 2 < points.length ? points[i + 2] : pNext;

    const cp1x = pCurr.x + (pNext.x - pPrev.x) * tension;
    const cp1y = pCurr.y + (pNext.y - pPrev.y) * tension;
    const cp2x = pNext.x - (pAfter.x - pCurr.x) * tension;
    const cp2y = pNext.y - (pAfter.y - pCurr.y) * tension;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pNext.x.toFixed(1)} ${pNext.y.toFixed(1)}`;
  }

  return d;
}

