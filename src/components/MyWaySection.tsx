import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { buildMyWayRadialLines } from '../utils/motionMath';

interface FlyingObjectState {
  el: HTMLElement;
  index: number;
  isFrame: boolean;
  tiltPhase: number;
  vanishStart: number;
  vanishDelay: number;
  s: number;
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  vx: number;
  vy: number;
  vz: number;
  vrx: number;
  vry: number;
  isWaiting: boolean;
  isDragging: boolean;
  isHovered: boolean;
  isVanishing: boolean;
}

const STAR_COUNT = 10;

export const MyWaySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const objectsRef = useRef<HTMLDivElement | null>(null);
  const rulerRef = useRef<HTMLDivElement | null>(null);
  const smileyRef = useRef<SVGSVGElement | null>(null);
  const manualBurstRef = useRef<(() => void) | null>(null);
  const [burstRings, setBurstRings] = useState<number[]>([]);
  const burstRingIdRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    const svg = svgRef.current;
    const circularPath = pathRef.current;
    const objectsWrapper = objectsRef.current;
    const ruler = rulerRef.current;
    const smileyEl = smileyRef.current;
    if (!el || !svg || !circularPath || !objectsWrapper || !ruler || !smileyEl) return;

    const objectEls = Array.from(
      objectsWrapper.querySelectorAll<HTMLElement>('.a-object')
    );

    const pool: FlyingObjectState[] = objectEls.map((objEl, idx) => ({
      el: objEl,
      index: idx,
      isFrame: objEl.classList.contains('a-object--frame'),
      tiltPhase: idx * 1.15,
      vanishStart: 0,
      vanishDelay: 1000,
      s: 0,
      x: 0,
      y: 0,
      z: -20000,
      rx: 0,
      ry: 0,
      rz: 0,
      vx: 0,
      vy: 0,
      vz: 45,
      vrx: 0.5,
      vry: 0.5,
      isWaiting: true,
      isDragging: false,
      isHovered: false,
      isVanishing: false,
    }));

    const thrown: FlyingObjectState[] = [];
    let dragged: FlyingObjectState | null = null;
    let canThrow = false;
    let isPaused = true;
    let lastThrow = 0;
    let throwDelay = 2000;
    let lastTouch = 0;
    let rafId = 0;

    let bounding = { left: 0, top: 0, width: 1, height: 1 };
    const smileyRel = { x: 0, y: 0 };
    const scrollState = { start: 0, end: 1, p: 0, sp: 0 };
    const mouse = { x: 0, y: 0, oy: 0, sx: 0, sy: 0, set: false };
    const lastRayOffset = { x: 0, y: 0 };

    const initObject = (
      obj: FlyingObjectState,
      fromStart = true,
      seedSlot = 0,
      seedTotal = 1,
      explicitAngle?: number
    ) => {
      obj.el.style.setProperty('--size', String(obj.isFrame ? 0.62 + Math.random() * 0.28 : 0.48 + Math.random() * 0.4));
      const angle =
        typeof explicitAngle === 'number'
          ? explicitAngle
          : fromStart
            ? ((obj.index * 137.5 + (Math.random() - 0.5) * 24) % 360) * (Math.PI / 180)
            : ((seedSlot * (360 / Math.max(1, seedTotal)) + 28) % 360) * (Math.PI / 180);
      const speedMag = 1.85 + Math.random() * 1.15;
      obj.vx = Math.cos(angle) * Math.max(2.35, window.innerWidth * 0.0021 * speedMag);
      obj.vy = Math.sin(angle) * Math.max(1.75, window.innerHeight * 0.00195 * speedMag);
      obj.vz = 19 + Math.random() * 9;
      obj.vrx = obj.isFrame ? 0.018 : 0.45 + Math.random() * 0.7;
      obj.vry = obj.isFrame ? 0.022 : 0.45 + Math.random() * 0.7;
      obj.isWaiting = false;
      obj.isDragging = false;
      obj.isHovered = false;
      obj.isVanishing = false;
      obj.vanishStart = 0;
      obj.vanishDelay = 1000;
      obj.el.classList.remove('is-waiting', 'is-dragging', 'is-vanishing');

      // Keep radial spawn outside protected central smiley & headline halo
      const haloX = Math.cos(angle) * (window.innerWidth > 767 ? 210 : 120);
      const haloY = Math.sin(angle) * (window.innerHeight > 700 ? 155 : 95);

      if (fromStart) {
        obj.s = 0.05;
        obj.z = -3600;
        obj.x = haloX + obj.vx * 18;
        obj.y = haloY + obj.vy * 18;
        obj.rx = obj.isFrame ? Math.sin(obj.tiltPhase) * 14 : (Math.random() - 0.5) * 45;
        obj.ry = obj.isFrame ? Math.cos(obj.tiltPhase) * 18 : (Math.random() - 0.5) * 45;
        obj.rz = obj.isFrame ? Math.sin(obj.tiltPhase * 0.7) * 9 : 0;
      } else {
        const t = (seedSlot + 0.35) / Math.max(1, seedTotal);
        const targetZ = -2400 + t * 2150;
        const steps = (targetZ + 3600) / obj.vz;
        obj.z = targetZ;
        obj.s = Math.min(1, Math.max(0.25, (obj.z + 3600) / 1400));
        obj.x = haloX + obj.vx * (18 + steps * 0.85);
        obj.y = haloY + obj.vy * (18 + steps * 0.85);
        obj.rx = obj.isFrame ? Math.sin(obj.tiltPhase) * 15 : (Math.random() - 0.5) * 50;
        obj.ry = obj.isFrame ? Math.cos(obj.tiltPhase) * 20 : (Math.random() - 0.5) * 50;
        obj.rz = obj.isFrame ? Math.sin(obj.tiltPhase * 0.7) * 10 : 0;
      }

      obj.el.style.setProperty('--s', String(obj.s));
      obj.el.style.setProperty('--x', `${obj.x}px`);
      obj.el.style.setProperty('--y', `${obj.y}px`);
      obj.el.style.setProperty('--z', `${obj.z}px`);
      obj.el.style.setProperty('--rx', String(obj.rx));
      obj.el.style.setProperty('--ry', String(obj.ry));
      obj.el.style.setProperty('--rz', String(obj.rz));
    };

    const throwObject = () => {
      if (thrown.length < 7 && pool.length > 0) {
        const picked = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        initObject(picked, true);
        thrown.push(picked);
      }
      lastThrow = performance.now();
      const mult = window.innerWidth > 767 ? 1 : 1.5;
      throwDelay = (480 + Math.random() * 440) * mult;
    };

    manualBurstRef.current = () => {
      const burstAngles = [-0.45, Math.PI - 0.45];
      for (let k = 0; k < 2; k++) {
        if (thrown.length < 9 && pool.length > 0) {
          const preferFlowIdx = k === 0 ? pool.findIndex((p) => p.el.classList.contains('a-object--flowfest')) : -1;
          const pickIdx = preferFlowIdx >= 0 ? preferFlowIdx : Math.floor(Math.random() * pool.length);
          const picked = pool.splice(pickIdx, 1)[0];
          initObject(picked, true, k, 2, burstAngles[k]);
          picked.z = -1800;
          picked.s = 0.72;
          picked.el.style.setProperty('--op', '1');
          picked.el.style.setProperty('--z', `${picked.z}px`);
          picked.el.style.setProperty('--s', String(picked.s));
          thrown.push(picked);
        }
      }
      lastThrow = performance.now();
    };

    const seedFirstObjects = () => {
      const count = Math.max(Math.min(Math.round(window.innerWidth * 0.008), 7), 4);
      for (let i = 0; i < count && pool.length > 0; i++) {
        let pickIdx = -1;
        if (i < 3) {
          pickIdx = pool.findIndex((p) => p.el.classList.contains('a-object--flowfest'));
        } else if (i < 5) {
          pickIdx = pool.findIndex((p) => p.isFrame);
        }
        if (pickIdx < 0) {
          pickIdx = Math.floor(Math.random() * pool.length);
        }
        const picked = pool.splice(pickIdx, 1)[0];
        initObject(picked, false, i, count);
        thrown.push(picked);
      }
      pool.forEach((p) => {
        p.isWaiting = true;
        p.el.classList.add('is-waiting');
      });
    };

    const updateScrollTarget = () => {
      const y = window.scrollY + window.innerHeight;
      if (y < scrollState.start) {
        scrollState.p = 0;
      } else if (y > scrollState.end) {
        scrollState.p = 1;
      } else {
        scrollState.p = (y - scrollState.start) / Math.max(1, scrollState.end - scrollState.start);
      }
    };

    const setSize = () => {
      const rect = el.getBoundingClientRect();
      bounding = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
      svg.style.width = `${bounding.width}px`;
      svg.style.height = `${bounding.height}px`;

      const smileyRect = smileyEl.getBoundingClientRect();
      smileyRel.x = smileyRect.left - bounding.left + smileyRect.width / 2;
      smileyRel.y = smileyRect.top - bounding.top + smileyRect.height / 2;
      mouse.oy = bounding.top + window.scrollY;

      const rulerH = ruler.clientHeight;
      objectsWrapper.style.perspectiveOrigin = `50% ${rulerH}px`;

      scrollState.start = bounding.top + window.scrollY;
      scrollState.end = bounding.top + window.scrollY + bounding.height + window.innerHeight;
      updateScrollTarget();
      scrollState.sp = scrollState.p;

      const { path, distortion } = buildMyWayRadialLines(
        bounding.width,
        bounding.height,
        smileyRel.x,
        smileyRel.y,
        window.innerWidth > 767
      );
      circularPath.setAttribute('d', path);
      el.style.setProperty('--distortion', String(distortion));
    };

    const updateMousePosition = (clientX: number, clientY: number) => {
      mouse.x = clientX - bounding.left;
      mouse.y = clientY - mouse.oy + window.scrollY;
      if (!mouse.set) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
        mouse.set = true;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      updateMousePosition(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (dragged) {
        e.preventDefault();
      }
      if (performance.now() - lastTouch < 16) return;
      const touch = e.touches[0];
      if (!touch) return;
      updateMousePosition(touch.clientX, touch.clientY);
      lastTouch = performance.now();
    };

    const onObjectDragStart = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      lastTouch = performance.now();
      if (!(e instanceof MouseEvent) && e.touches[0]) {
        updateMousePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
      const target = e.currentTarget as HTMLElement;
      const obj = thrown.find((item) => item.el === target);
      if (!obj || obj.isDragging || obj.isVanishing) return;
      dragged = obj;
      obj.isDragging = true;
      target.classList.add('is-dragging');
    };

    const onObjectDragEnd = () => {
      if (!dragged) return;
      const obj = dragged;
      dragged = null;
      obj.isDragging = false;
      obj.el.classList.remove('is-dragging');
      obj.isVanishing = true;
      obj.el.classList.add('is-vanishing');
      obj.vanishStart = performance.now();
    };

    const recycleObject = (obj: FlyingObjectState) => {
      const idx = thrown.indexOf(obj);
      if (idx !== -1) {
        thrown.splice(idx, 1);
        pool.push(obj);
      }
    };

    const tick = (now: number) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.1;
      mouse.sy += (mouse.y - mouse.sy) * 0.1;
      scrollState.sp += (scrollState.p - scrollState.sp) * 0.1;
      el.style.setProperty('--scroll-progress', String(scrollState.sp));

      if (!isPaused && mouse.set && bounding.width > 100) {
        const nx = Math.max(-1, Math.min(1, (mouse.sx - smileyRel.x) / (bounding.width * 0.5)));
        const ny = Math.max(-1, Math.min(1, (mouse.sy - smileyRel.y) / (window.innerHeight * 0.5)));
        const shiftX = nx * 16;
        const shiftY = ny * 10;
        if (Math.hypot(shiftX - lastRayOffset.x, shiftY - lastRayOffset.y) > 0.4) {
          lastRayOffset.x = shiftX;
          lastRayOffset.y = shiftY;
          const { path } = buildMyWayRadialLines(
            bounding.width,
            bounding.height,
            smileyRel.x + shiftX,
            smileyRel.y + shiftY,
            window.innerWidth > 767
          );
          circularPath.setAttribute('d', path);
          if (coreRef.current) {
            coreRef.current.style.setProperty('--mx', `${(shiftX * 0.38).toFixed(1)}px`);
            coreRef.current.style.setProperty('--my', `${(shiftY * 0.38).toFixed(1)}px`);
          }
        }
      }

      for (let i = thrown.length - 1; i >= 0; i--) {
        const obj = thrown[i];
        if (obj.isWaiting) continue;

        if (obj.isDragging) {
          const tx = mouse.x - smileyRel.x;
          const ty = mouse.y - smileyRel.y * 1.5;
          obj.vx += (tx - obj.x) * 0.075;
          obj.vy += (ty - obj.y) * 0.075;
          obj.vz += (0 - obj.z) * 0.3;
          obj.ry = obj.vx * 0.15;
          obj.rx = obj.vy * -0.15;
          obj.rz = obj.ry + obj.rx;
          obj.vx *= 0.9;
          obj.vy *= 0.9;
          obj.vz *= 0.75;
          obj.x += obj.vx * 0.5;
          obj.y += obj.vy * 0.5;
          obj.z = Math.min(obj.z + obj.vz * 0.25, 500);
          obj.s += (1 - obj.s) * 0.5;
        } else if (obj.isVanishing) {
          obj.vy += 0.5;
          obj.x += obj.vx;
          obj.y += obj.vy;
          obj.rx += obj.vrx;
          obj.ry += obj.vry;
          if (now - obj.vanishStart > obj.vanishDelay) {
            obj.isWaiting = true;
            obj.el.classList.add('is-waiting');
            recycleObject(obj);
            continue;
          }
        } else if (obj.z > 820) {
          obj.isWaiting = true;
          obj.el.classList.add('is-waiting');
          recycleObject(obj);
          continue;
        } else if (!isPaused) {
          const hoverSlow = obj.isHovered ? 0.22 : 1;
          obj.z += obj.vz * hoverSlow;
          obj.s = Math.min(1, Math.max(0.05, (obj.z + 3600) / 1400));
          obj.x += obj.vx * hoverSlow;
          obj.y += obj.vy * hoverSlow;
          if (obj.isFrame) {
            obj.tiltPhase += 0.018 * hoverSlow;
            obj.rx = Math.sin(obj.tiltPhase) * 16;
            obj.ry = Math.cos(obj.tiltPhase * 0.85) * 20;
            obj.rz = Math.sin(obj.tiltPhase * 0.6) * 8;
          } else {
            obj.rx += obj.vrx;
            obj.ry += obj.vry;
          }
        }

        obj.el.style.setProperty('--x', `${obj.x}px`);
        obj.el.style.setProperty('--y', `${obj.y}px`);
        obj.el.style.setProperty('--z', `${obj.z}px`);
        obj.el.style.setProperty('--rx', String(obj.rx));
        obj.el.style.setProperty('--ry', String(obj.ry));
        obj.el.style.setProperty('--rz', String(obj.rz));
        obj.el.style.setProperty('--s', String(obj.s));
      }

      if (!isPaused && canThrow && now - lastThrow > throwDelay) {
        throwObject();
      }

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isPaused = !entry.isIntersecting;
        canThrow = entry.isIntersecting;
        if (!isPaused) {
          thrown.forEach((obj) => {
            obj.isWaiting = false;
          });
        }
      },
      { threshold: 0 }
    );

    setSize();
    seedFirstObjects();
    observer.observe(el);
    rafId = requestAnimationFrame(tick);

    const dragCleanups: Array<() => void> = [];
    objectEls.forEach((objEl) => {
      const stateObj = pool.find((p) => p.el === objEl) || thrown.find((p) => p.el === objEl);
      const onEnter = () => {
        if (stateObj) stateObj.isHovered = true;
      };
      const onLeave = () => {
        if (stateObj) stateObj.isHovered = false;
      };
      objEl.addEventListener('mouseenter', onEnter, { passive: true });
      objEl.addEventListener('mouseleave', onLeave, { passive: true });
      objEl.addEventListener('mousedown', onObjectDragStart);
      objEl.addEventListener('touchstart', onObjectDragStart, { passive: false });
      dragCleanups.push(() => {
        objEl.removeEventListener('mouseenter', onEnter);
        objEl.removeEventListener('mouseleave', onLeave);
        objEl.removeEventListener('mousedown', onObjectDragStart);
        objEl.removeEventListener('touchstart', onObjectDragStart);
      });
    });

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseup', onObjectDragEnd);
    window.addEventListener('touchend', onObjectDragEnd);
    objectsWrapper.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('resize', setSize, { passive: true });
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(el);

    return () => {
      manualBurstRef.current = null;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      dragCleanups.forEach((fn) => fn());
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onObjectDragEnd);
      window.removeEventListener('touchend', onObjectDragEnd);
      objectsWrapper.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', setSize);
      window.removeEventListener('scroll', updateScrollTarget);
    };
  }, []);

  const triggerSmileyBurst = () => {
    manualBurstRef.current?.();
    const id = ++burstRingIdRef.current;
    setBurstRings((prev) => [...prev.slice(-3), id]);
    window.setTimeout(() => {
      setBurstRings((prev) => prev.filter((item) => item !== id));
    }, 780);
    if (smileyRef.current) {
      gsap.fromTo(
        smileyRef.current,
        { scaleX: 1.2, scaleY: 0.82 },
        { scaleX: 1, scaleY: 1, duration: 0.55, ease: 'elastic.out(1, 0.45)', clearProps: 'transform' }
      );
    }
  };

  return (
    <section id="my-way" ref={sectionRef} className="s-my-way">
      <div
        ref={coreRef}
        className="s__vortex-core"
        onClick={triggerSmileyBurst}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerSmileyBurst();
          }
        }}
        aria-label="Spawn more 3D vortex memory frames"
      >
        {burstRings.map((ringId) => (
          <span key={ringId} className="s__burst-ring" aria-hidden="true" />
        ))}
        <span className="s__smiley-orbit" aria-hidden="true" />
        <svg
          ref={smileyRef}
          className="s__smiley js-smiley"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 77.8 77.8"
          aria-hidden="true"
        >
          <circle cx="38.9" cy="38.9" r="38.9" />
          <path d="M38.9 77.8c-2 0-4.1-.2-6.2-.5C11.6 73.9-2.9 53.9.5 32.8 2.1 22.5 7.7 13.5 16.1 7.4c8.4-6.1 18.7-8.5 29-6.9 10.3 1.6 19.3 7.2 25.4 15.6 6.1 8.4 8.5 18.7 6.9 29-3.1 19.1-19.7 32.7-38.5 32.7zM38.8 1c-7.9 0-15.6 2.5-22.1 7.2C8.5 14.1 3.1 22.9 1.5 32.9-1.8 53.5 12.3 73 32.9 76.3 53.5 79.6 73 65.5 76.3 44.9l.5.1-.5-.1c1.6-10-.8-20-6.7-28.2S54.9 3.1 44.9 1.5c-2-.3-4.1-.5-6.1-.5zM25.5 23.1c-1.9 0-3.5 2-4.1 5.1l-.1.3 3 2.2-2.9 2.2.1.3c.6 2.5 1.5 5.1 4.1 5.1 2.4 0 4.2-3.3 4.2-7.6s-2.4-7.6-4.3-7.6zm26.6 0c-1.9 0-3.5 2-4.1 5.1v.3l3 2.2-3 2.2.1.3c.6 2.5 1.5 5.1 4.1 5.1 2.4 0 4.2-3.3 4.2-7.6s-2.3-7.6-4.3-7.6zM62 39c0-.3-.2-.5-.5-.5s-.5.2-.5.5c0 12.2-9.9 22.1-22.1 22.1-12.2 0-22.1-9.9-22.1-22.1 0-.3-.2-.5-.5-.5s-.5.2-.5.5c0 12.7 10.4 23.1 23.1 23.1S62 51.7 62 39z" />
        </svg>
        <span className="s__vortex-hint">Click Core · Grab Frames ✦</span>
      </div>

      <div ref={objectsRef} className="s__objects js-objects">
        {GALLERY_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`a-object a-object--frame${item.theme === 'flowfest' ? ' a-object--flowfest' : ''}`}
          >
            <figure className="a__inner">
              <img
                src={item.src}
                alt={item.alt}
                className="a__img"
                width={item.width}
                height={item.height}
                loading="eager"
                decoding="async"
                draggable={false}
              />
              <figcaption className="a__caption">
                {item.captionStrike ? (
                  <>
                    {item.captionPrefix}
                    <s>{item.captionStrike}</s>
                    {item.captionSuffix}
                  </>
                ) : (
                  item.caption
                )}
              </figcaption>
            </figure>
            <div className="a__side a__side--vertical" />
            <div className="a__side a__side--horizontal" />
          </div>
        ))}

        {Array.from({ length: STAR_COUNT }).map((_, idx) => (
          <div key={`star-${idx}`} className="a-object a-object--star" aria-hidden="true">
            <div className="a__side a__side--top-left" />
            <div className="a__side a__side--top-right" />
            <div className="a__side a__side--bottom-left" />
            <div className="a__side a__side--bottom-right" />
          </div>
        ))}

        <div ref={rulerRef} className="s__ruler js-ruler" />
      </div>

      <div className="s__catcher">
        <div className="s__catcher__distorted-wrapper">
          <div className="s__catcher__distorted">
            <div className="s__catcher__text s__catcher__text--distorted">
              Building <br />
              my way <br />
              since <br />
              2020
            </div>
          </div>
        </div>
        <div className="s__catcher__normal-wrapper">
          <div className="s__catcher__normal">
            <div className="s__catcher__text s__catcher__text--normal">
              Building <br />
              my way <br />
              since <br />
              2020
            </div>
          </div>
        </div>
      </div>

      <svg ref={svgRef} className="s__svg js-svg" aria-hidden="true">
        <path ref={pathRef} className="s__svg__circular-path js-lines-circular-path" d="" />
      </svg>
    </section>
  );
};
