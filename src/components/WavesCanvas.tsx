import React, { useEffect, useImperativeHandle, useRef } from 'react';
import {
  PerlinNoise,
  createWaveGrid,
  getDisplacedWavePoint,
  type WavePoint,
} from '../utils/perlin';

export interface WavesCanvasHandle {
  getRootElement: () => HTMLDivElement | null;
  getLinePaths: () => SVGPathElement[];
  enableInteraction: () => void;
  triggerPulse: (clientX?: number, clientY?: number, strength?: number) => void;
}

interface WavesCanvasProps {
  className?: string;
}

export const WavesCanvas = React.forwardRef<WavesCanvasHandle, WavesCanvasProps>(
  ({ className = '' }, ref) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const svgRef = useRef<SVGSVGElement | null>(null);
    const pathsRef = useRef<SVGPathElement[]>([]);
    const isInteractiveRef = useRef(false);
    const triggerPulseFnRef = useRef<((clientX?: number, clientY?: number, strength?: number) => void) | null>(null);

    useImperativeHandle(ref, () => ({
      getRootElement: () => rootRef.current,
      getLinePaths: () => pathsRef.current,
      enableInteraction: () => {
        isInteractiveRef.current = true;
      },
      triggerPulse: (clientX?: number, clientY?: number, strength = 1) => {
        triggerPulseFnRef.current?.(clientX, clientY, strength);
      },
    }));

    useEffect(() => {
      const root = rootRef.current;
      const svg = svgRef.current;
      if (!root || !svg) return;

      const noise = new PerlinNoise(Math.random());
      let lines: WavePoint[][] = [];
      let bounding = { left: 0, top: 0, width: 1, height: 1 };
      let isPaused = false;
      let rafId = 0;

      const mouse = {
        x: -10,
        y: 0,
        lx: 0,
        ly: 0,
        sx: 0,
        sy: 0,
        v: 0,
        vs: 0,
        a: 0,
        set: false,
      };

      const pulse = {
        active: false,
        x: 0,
        y: 0,
        radius: 0,
        maxRadius: 900,
        strength: 1,
      };

      triggerPulseFnRef.current = (clientX?: number, clientY?: number, strength = 1) => {
        const rect = root.getBoundingClientRect();
        pulse.x =
          typeof clientX === 'number'
            ? clientX - rect.left
            : bounding.width * 0.5;
        pulse.y =
          typeof clientY === 'number'
            ? clientY - rect.top
            : bounding.height * 0.5;
        pulse.radius = 20;
        pulse.maxRadius = Math.hypot(bounding.width, bounding.height) * 0.95;
        pulse.strength = strength;
        pulse.active = true;
      };

      const drawLines = () => {
        const paths = pathsRef.current;
        for (let i = 0; i < lines.length; i++) {
          const pts = lines[i];
          const path = paths[i];
          if (!path || pts.length === 0) continue;

          const start = getDisplacedWavePoint(pts[0], false);
          let d = `M ${start.x} ${start.y}`;
          for (let j = 0; j < pts.length; j++) {
            const isLast = j === pts.length - 1;
            const p = getDisplacedWavePoint(pts[j], !isLast);
            d += ` L ${p.x} ${p.y}`;
          }
          path.setAttribute('d', d);
        }
      };

      const setSizeAndLines = () => {
        const rect = root.getBoundingClientRect();
        svg.style.width = '';
        svg.style.height = '';
        bounding = {
          left: rect.left,
          top: rect.top + window.scrollY,
          width: Math.max(1, root.clientWidth),
          height: Math.max(1, root.clientHeight),
        };
        svg.style.width = `${bounding.width}px`;
        svg.style.height = `${bounding.height}px`;

        lines = createWaveGrid(bounding.width, bounding.height, 10, 32);

        while (svg.firstChild) {
          svg.removeChild(svg.firstChild);
        }
        const nextPaths: SVGPathElement[] = [];
        for (let i = 0; i < lines.length; i++) {
          const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          pathEl.classList.add('a__line', 'js-line');
          svg.appendChild(pathEl);
          nextPaths.push(pathEl);
        }
        pathsRef.current = nextPaths;
        drawLines();
      };

      const updateMouse = (clientX: number, clientY: number) => {
        mouse.x = clientX - bounding.left;
        mouse.y = clientY - bounding.top + window.scrollY;
        if (!mouse.set) {
          mouse.sx = mouse.x;
          mouse.sy = mouse.y;
          mouse.lx = mouse.x;
          mouse.ly = mouse.y;
          mouse.set = true;
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        updateMouse(e.clientX, e.clientY);
      };

      const onTouchMove = (e: TouchEvent) => {
        const touch = e.touches[0];
        if (!touch) return;
        updateMouse(touch.clientX, touch.clientY);
      };

      const movePoints = (time: number) => {
        const interactive = isInteractiveRef.current;
        for (let i = 0; i < lines.length; i++) {
          const pts = lines[i];
          for (let j = 0; j < pts.length; j++) {
            const pt = pts[j];
            const move =
              noise.perlin2((pt.x + time * 0.0125) * 0.002, (pt.y + time * 0.005) * 0.0015) * 12;
            pt.wave.x = Math.cos(move) * 32;
            pt.wave.y = Math.sin(move) * 16;

            if (interactive) {
              const dx = pt.x - mouse.sx;
              const dy = pt.y - mouse.sy;
              const d = Math.hypot(dx, dy);
              const l = Math.max(175, mouse.vs);
              if (d < l) {
                const s = 1 - d / l;
                const f = Math.cos(d * 0.001) * s;
                pt.cursor.vx += Math.cos(mouse.a) * f * l * mouse.vs * 0.00065;
                pt.cursor.vy += Math.sin(mouse.a) * f * l * mouse.vs * 0.00065;
              }
              if (pulse.active) {
                const px = pt.x - pulse.x;
                const py = pt.y - pulse.y;
                const pd = Math.hypot(px, py) || 1;
                const band = 140;
                const distFromWave = Math.abs(pd - pulse.radius);
                if (distFromWave < band) {
                  const waveForce = (1 - distFromWave / band) * 3.4 * pulse.strength;
                  pt.cursor.vx += (px / pd) * waveForce;
                  pt.cursor.vy += (py / pd) * waveForce;
                }
              }
              pt.cursor.vx += (0 - pt.cursor.x) * 0.005;
              pt.cursor.vy += (0 - pt.cursor.y) * 0.005;
              pt.cursor.vx *= 0.925;
              pt.cursor.vy *= 0.925;
              pt.cursor.x = Math.min(100, Math.max(-100, pt.cursor.x + pt.cursor.vx * 2));
              pt.cursor.y = Math.min(100, Math.max(-100, pt.cursor.y + pt.cursor.vy * 2));
            }
          }
        }
        if (pulse.active) {
          pulse.radius += 26;
          if (pulse.radius > pulse.maxRadius) {
            pulse.active = false;
          }
        }
      };

      const tick = (time: number) => {
        if (isPaused) return;
        mouse.sx += (mouse.x - mouse.sx) * 0.1;
        mouse.sy += (mouse.y - mouse.sy) * 0.1;
        const dx = mouse.x - mouse.lx;
        const dy = mouse.y - mouse.ly;
        const d = Math.hypot(dx, dy);
        mouse.v = d;
        mouse.vs = Math.min(100, mouse.vs + (d - mouse.vs) * 0.1);
        mouse.lx = mouse.x;
        mouse.ly = mouse.y;
        mouse.a = Math.atan2(dy, dx);

        root.style.setProperty('--x', `${mouse.sx}px`);
        root.style.setProperty('--y', `${mouse.sy}px`);

        movePoints(time);
        drawLines();
        rafId = requestAnimationFrame(tick);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const nextPaused = !entry.isIntersecting;
          if (isPaused && !nextPaused) {
            isPaused = false;
            rafId = requestAnimationFrame(tick);
          } else if (!isPaused && nextPaused) {
            isPaused = true;
            cancelAnimationFrame(rafId);
          }
        },
        { threshold: 0 }
      );

      setSizeAndLines();
      observer.observe(root);
      rafId = requestAnimationFrame(tick);

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      root.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('resize', setSizeAndLines, { passive: true });
      const resizeObserver = new ResizeObserver(() => {
        if (root.clientWidth !== bounding.width || root.clientHeight !== bounding.height) {
          setSizeAndLines();
        }
      });
      resizeObserver.observe(root);

      return () => {
        triggerPulseFnRef.current = null;
        cancelAnimationFrame(rafId);
        observer.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener('mousemove', onMouseMove);
        root.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('resize', setSizeAndLines);
      };
    }, []);

    return (
      <div
        ref={rootRef}
        className={`a-waves ${className}`.trim()}
        aria-hidden="true"
      >
        <svg ref={svgRef} className="js-svg" />
      </div>
    );
  }
);

WavesCanvas.displayName = 'WavesCanvas';
