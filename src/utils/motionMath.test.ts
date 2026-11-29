import test from 'node:test';
import assert from 'node:assert/strict';
import { PerlinNoise, createWaveGrid, getDisplacedWavePoint } from './perlin';
import {
  encodeWordsToBinaryBlocks,
  buildAboutPerspectiveGrid,
  buildWorkMaskPaths,
  buildMyWayRadialLines,
  buildCtaGridPoints,
  stepCtaWaveGrid,
  computeScrollbarMetrics,
  buildSmoothSplinePath,
} from './motionMath';

test('PerlinNoise produces deterministic bounded values for same seed', () => {
  const n1 = new PerlinNoise(42);
  const n2 = new PerlinNoise(42);
  const v1 = n1.perlin2(1.23, 4.56);
  const v2 = n2.perlin2(1.23, 4.56);
  assert.equal(v1, v2);
  assert.ok(v1 >= -1 && v1 <= 1, `Expected perlin2 in [-1, 1], got ${v1}`);
});

test('createWaveGrid and getDisplacedWavePoint compute expected layout and rounding', () => {
  const grid = createWaveGrid(100, 64, 50, 32);
  assert.ok(grid.length > 0);
  assert.ok(grid[0].length > 0);

  const pt = grid[0][0];
  pt.wave.x = 12.34;
  pt.wave.y = -5.67;
  pt.cursor.x = 4.21;
  pt.cursor.y = 2.11;

  const withCursor = getDisplacedWavePoint(pt, true);
  const withoutCursor = getDisplacedWavePoint(pt, false);
  assert.notEqual(withCursor.x, withoutCursor.x);
  assert.equal(Math.round(withCursor.x * 10) / 10, withCursor.x);
});

test('encodeWordsToBinaryBlocks encodes ASCII words into 7-bit binary with blanks', () => {
  const blocks = encodeWordsToBinaryBlocks(['Do', 'Way']);
  assert.equal(blocks.length, 2);
  // 'D' = 68 = 1000100, blank, 'o' = 111 = 1101111 => 7 + 1 + 7 = 15 tokens
  assert.equal(blocks[0].length, 15);
  assert.equal(blocks[0][7], 'blank');
  assert.equal(blocks[0].slice(0, 7).join(''), '1000100');
  assert.equal(blocks[0].slice(8).join(''), '1101111');
});

test('buildAboutPerspectiveGrid generates desktop and mobile perspective segments', () => {
  const desktop = buildAboutPerspectiveGrid(1408, 2800, 628, 2200, 100, true);
  const mobile = buildAboutPerspectiveGrid(374, 2400, 300, 1900, 50, false);
  assert.ok(desktop.length > mobile.length);
  assert.ok(desktop.every(([a, b]) => Number.isFinite(a.x) && Number.isFinite(b.y)));
});

test('buildWorkMaskPaths constructs evenodd stadium paths and positive maxScale', () => {
  const mask = buildWorkMaskPaths(1408, 900, 560, 90, 288, 720, 1440);
  assert.ok(mask.outerPath.includes('A 144 144'));
  assert.ok(mask.innerPath.includes('A 128 128'));
  assert.ok(mask.linesPath.startsWith('M '));
  assert.equal(mask.maxScale, 1440 / 144);
});

test('buildMyWayRadialLines converges rays to smiley center and returns distortion', () => {
  const { path, distortion } = buildMyWayRadialLines(1408, 1200, 704, 480, true);
  assert.ok(path.includes('L 704 480'));
  assert.ok(distortion > 100);
});

test('CTA grid shockwave perturbs points at wave radius cleanly', () => {
  const { points, gapX, gapY } = buildCtaGridPoints(1408, 1400, 770, true);
  const sample = points[6][4];
  const initialDist = sample.dist;
  stepCtaWaveGrid(points, gapX, gapY, 738, 1440, 900, initialDist, 5);
  assert.ok(Math.abs(sample.vx) > 0 || Math.abs(sample.vy) > 0);
});

test('computeScrollbarMetrics clamps scroll progress and computes thumb position', () => {
  const top = computeScrollbarMetrics(0, 900, 22000);
  assert.equal(top.progress, 0);
  assert.equal(top.thumbTop, 0);
  assert.ok(top.thumbHeight > 0);

  const bottom = computeScrollbarMetrics(25000, 900, 22000);
  assert.equal(bottom.progress, 1);
  assert.ok(Math.abs(bottom.thumbTop + bottom.thumbHeight - 900) < 0.001);
});

test('buildSmoothSplinePath generates valid cubic bezier spline SVG path', () => {
  const points = [
    { x: 100, y: 100 },
    { x: 300, y: 250 },
    { x: 150, y: 500 },
    { x: 400, y: 750 },
  ];
  const path = buildSmoothSplinePath(points);
  assert.ok(path.startsWith('M 100.0 100.0'));
  assert.ok(path.includes(' C '));
  // 4 points have 3 cubic bezier segments
  const bezierSegments = path.split(' C ').length - 1;
  assert.equal(bezierSegments, 3);
  assert.ok(path.endsWith('400.0 750.0'));

  // Edge cases
  assert.equal(buildSmoothSplinePath([]), '');
  assert.equal(buildSmoothSplinePath([{ x: 50, y: 60 }]), 'M 50.0 60.0');
  assert.equal(buildSmoothSplinePath([{ x: 10, y: 20 }, { x: 30, y: 40 }]), 'M 10.0 20.0 L 30.0 40.0');
});

