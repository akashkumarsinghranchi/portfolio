import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SlowMo } from 'gsap/EasePack';
import { WORK_ITEMS } from '../data/portfolioData';
import { DETAILED_PROJECTS, type ProjectCategory } from '../data/achievementsData';
import { buildWorkMaskPaths } from '../utils/motionMath';

gsap.registerPlugin(ScrollTrigger, SlowMo);

interface WorkSectionProps {
  isContrasted: boolean;
  onNavigate?: (selector: string) => void;
}

interface LetterGhost {
  el: HTMLSpanElement;
  x: number;
  y: number;
  z: number;
  i: number;
  p: number;
  ap: number;
}

interface LetterGroup {
  sourceEl: HTMLSpanElement;
  char: string;
  width: number;
  height: number;
  top: number;
  left: number;
  freq: number;
  total: number;
  ghosts: LetterGhost[];
}

interface DotPoint {
  x: number;
  y: number;
  dx: number;
  dy: number;
  flowX: number;
  bucket: 0 | 1 | 2 | 3;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Machine Learning',
  'Web Applications',
  'Mobile Apps',
  'Tools & Education',
  'Certifications',
];

export const WorkSection: React.FC<WorkSectionProps> = ({ isContrasted, onNavigate }) => {
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [projCategory, setProjCategory] = useState<ProjectCategory>('All');
  const filteredProjects = useMemo(
    () =>
      projCategory === 'All'
        ? DETAILED_PROJECTS
        : DETAILED_PROJECTS.filter((p) => p.category === projCategory),
    [projCategory]
  );

  useEffect(() => {
    if (!isSpecsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSpecsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSpecsOpen]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  const maskSvgRef = useRef<SVGSVGElement | null>(null);
  const pathOuterRef = useRef<SVGPathElement | null>(null);
  const pathInnerRef = useRef<SVGPathElement | null>(null);
  const pathLinesRef = useRef<SVGPathElement | null>(null);
  const rulerRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const hudPctRef = useRef<HTMLSpanElement | null>(null);
  const hudTitleRef = useRef<HTMLSpanElement | null>(null);

  // Sync canvas dot stroke color whenever contrast theme changes
  useEffect(() => {
    const el = sectionRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    requestAnimationFrame(() => {
      const ink = getComputedStyle(el).getPropertyValue('--color-secondary').trim() || '#160000';
      ctx.strokeStyle = ink;
    });
  }, [isContrasted]);

  useEffect(() => {
    const el = sectionRef.current;
    const stickyEl = stickyRef.current;
    const container = containerRef.current;
    const scene = sceneRef.current;
    const titleEl = titleRef.current;
    const canvas = canvasRef.current;
    const maskEl = maskRef.current;
    const maskSvg = maskSvgRef.current;
    const pathOuter = pathOuterRef.current;
    const pathInner = pathInnerRef.current;
    const pathLines = pathLinesRef.current;
    const ruler = rulerRef.current;

    if (
      !el ||
      !stickyEl ||
      !container ||
      !scene ||
      !titleEl ||
      !canvas ||
      !maskEl ||
      !maskSvg ||
      !pathOuter ||
      !pathInner ||
      !pathLines ||
      !ruler
    ) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const workEls = Array.from(scene.querySelectorAll<HTMLElement>('.js-work'));
    const videoEls = Array.from(scene.querySelectorAll<HTMLVideoElement>('.js-video'));
    const sourceLetters = Array.from(titleEl.querySelectorAll<HTMLSpanElement>('.js-letter'));

    const letterGroups: LetterGroup[] = sourceLetters.map((sourceEl) => ({
      sourceEl,
      char: sourceEl.textContent?.trim() || '',
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      freq: 1.3,
      total: 0,
      ghosts: [],
    }));

    const animState = {
      state: 0,
      pointsProgress: 0,
      animationProgress: 0,
    };

    const lastRendered = {
      pointsProgress: -1,
      animationProgress: -1,
    };

    let bounding = { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    let speed = Math.hypot(window.innerWidth, window.innerHeight) * 4;
    let maxScale = 6;
    let points: DotPoint[] = [];
    let timeline: gsap.core.Timeline | null = null;
    let isPaused = true;
    let loadIsStarted = false;
    let rafId = 0;

    // Deterministic seeded variation so layout is consistent across reloads
    workEls.forEach((workEl, idx) => {
      const seed1 = ((idx * 37 + 13) % 100) / 100;
      const seed2 = ((idx * 53 + 29) % 100) / 100;
      workEl.style.setProperty('--size', String(0.6 + seed1 * 0.4));
      workEl.style.setProperty('--y', String((0.45 + seed2 * 0.5) * (idx % 2 ? -1 : 1)));
    });

    // Sync each work card visibility & video playback based on its --progress value
    const playingState = new WeakMap<HTMLElement, boolean>();
    const updateWorkCardProgress = (workEl: HTMLElement, val: number) => {
      workEl.style.setProperty('--progress', String(val));
      const isOut = val >= 0.999 || val <= -0.999;
      const isPlaying = playingState.get(workEl) === true;
      const video = workEl.querySelector<HTMLVideoElement>('.js-video');

      if (isOut && isPlaying) {
        playingState.set(workEl, false);
        workEl.classList.remove('is-inview');
        video?.pause();
      } else if (!isOut && !isPlaying) {
        playingState.set(workEl, true);
        workEl.classList.add('is-inview');
        if (video) {
          if (!video.getAttribute('src') && video.dataset.src) {
            video.setAttribute('src', video.dataset.src);
            video.load();
          }
          video.play().catch(() => {
            // Autoplay might be blocked before interaction in headless environments
          });
        }
      }
    };

    // Sequential lazy video loader matching reference behavior
    const loadNextVideo = () => {
      const next = videoEls.find((v) => !v.classList.contains('is-loaded'));
      if (!next) return;
      if (next.readyState >= 3) {
        next.classList.add('is-loaded');
        loadNextVideo();
      } else {
        const onReady = () => {
          next.classList.add('is-loaded');
          loadNextVideo();
        };
        next.addEventListener('canplaythrough', onReady, { once: true });
        next.addEventListener('error', onReady, { once: true });
        if (!next.getAttribute('src') && next.dataset.src) {
          next.setAttribute('src', next.dataset.src);
          next.load();
        }
      }
    };

    const setCtxStyle = () => {
      const primary = getComputedStyle(el).getPropertyValue('--color-primary').trim() || '#2ec4b6';
      ctx.strokeStyle = primary;
      lastRendered.pointsProgress = -1;
    };

    const setSize = () => {
      el.style.setProperty('--height', `${workEls.length * 18}lvh`);
      const rect = container.getBoundingClientRect();
      bounding = {
        left: rect.left,
        top: rect.top,
        width: Math.max(1, container.clientWidth || window.innerWidth),
        height: Math.max(1, container.clientHeight || window.innerHeight),
      };
      canvas.width = bounding.width;
      canvas.height = bounding.height;
      speed = Math.hypot(bounding.width, bounding.height) * 4;
      setCtxStyle();
    };

    const setMask = () => {
      const maskWidth = Math.max(1, maskEl.clientWidth);
      const maskHeight = Math.max(1, maskEl.clientHeight);
      maskSvg.style.width = `${maskWidth}px`;
      maskSvg.style.height = `${maskHeight}px`;

      const stickyRect = stickyEl.getBoundingClientRect();
      const rulerRect = ruler.getBoundingClientRect();
      const geom = buildWorkMaskPaths(
        maskWidth,
        maskHeight,
        rulerRect.left - stickyRect.left,
        rulerRect.top - stickyRect.top,
        rulerRect.width,
        rulerRect.height,
        window.innerWidth
      );
      maxScale = geom.maxScale;
      pathOuter.setAttribute('d', geom.outerPath);
      pathInner.setAttribute('d', geom.innerPath);
      pathLines.setAttribute('d', geom.linesPath);
      pathLines.style.clipPath = geom.clipPathValue;
    };

    const setPoints = () => {
      points = [];
      const gap = 24;
      const cols = Math.ceil((bounding.width * 1.2) / gap);
      const rows = Math.ceil((bounding.height * 1.2) / gap);
      const offsetX = (bounding.width - cols * gap) * 0.5;
      const offsetY = (bounding.height - rows * gap) * 0.5;
      const cx = bounding.width * 0.5;
      const cy = bounding.height * 0.5;

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const x = col * gap + offsetX;
          const y = row * gap + offsetY;
          points.push({
            x,
            y,
            dx: cx - x,
            dy: cy - y,
            flowX: 0,
            bucket: ((col + row) % 4) as 0 | 1 | 2 | 3,
          });
        }
      }
      lastRendered.pointsProgress = -1;
    };

    const setLetters = () => {
      const containerRect = container.getBoundingClientRect();
      letterGroups.forEach((group, groupIdx) => {
        group.ghosts.forEach((g) => g.el.remove());
        group.ghosts = [];

        const rect = group.sourceEl.getBoundingClientRect();
        group.width = Math.max(20, rect.width);
        group.height = rect.height;
        group.top = rect.top - containerRect.top;
        group.left = rect.left - containerRect.left;
        group.freq = 1 + ((groupIdx * 0.37 + 0.21) % 1);

        const density = window.innerWidth > 767 ? 0.75 : 0.5;
        group.total = Math.max(3, Math.round((bounding.width / group.width) * density) + 2);

        for (let o = 0; o < group.total; o++) {
          const span = document.createElement('span');
          span.className = 's__scene__letter js-letter';
          span.textContent = group.char;
          span.dataset.letter = group.char;
          span.dataset.tone = String((groupIdx + o) % 4);
          span.dataset.tone = String((groupIdx + o) % 4);
          span.setAttribute('aria-hidden', 'true');
          scene.appendChild(span);

          const ghost: LetterGhost = {
            el: span,
            x: group.left,
            y: group.top,
            z: Math.random() * 100,
            i: o - group.total * 0.5,
            p: (o / group.total - 0.5) * 2,
            ap: Math.abs(o / group.total - 0.5) * 2,
          };

          span.style.top = `${ghost.y}px`;
          span.style.left = `${ghost.x}px`;
          span.style.zIndex = String(
            groupIdx !== 1 && groupIdx !== 2 && (groupIdx + letterGroups.length + o) % 5 === 0
              ? 3
              : 1
          );
          span.style.setProperty('--ix', String(ghost.i));
          span.style.setProperty(
            '--iy',
            String(((groupIdx + 1) / (letterGroups.length + 1) - 0.5) * 2)
          );
          span.style.setProperty('--ap', String(ghost.ap));
          span.style.setProperty('--p', String(ghost.p));
          span.style.setProperty('--progress', '0.5');

          group.ghosts.push(ghost);
        }
      });
    };

    const setTimeline = () => {
      if (timeline) {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      }

      const workProgressProxies = workEls.map((workEl, idx) => ({
        el: workEl,
        title: WORK_ITEMS[idx]?.title || '37 Builds',
        progress: 1,
      }));

      // Reset initial values
      workEls.forEach((workEl) => updateWorkCardProgress(workEl, 1));

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 25%',
          end: 'bottom 75%',
          scrub: 1,
        },
        onUpdate: () => {
          scene.style.setProperty('--state', String(animState.state));
          let activeTitle = '37 Builds';
          let bestDist = Infinity;
          for (let i = 0; i < workProgressProxies.length; i++) {
            const item = workProgressProxies[i];
            updateWorkCardProgress(item.el, item.progress);
            const dist = Math.abs(item.progress);
            if (dist < 0.85 && dist < bestDist) {
              bestDist = dist;
              activeTitle = item.title;
            }
          }
          if (hudTitleRef.current && hudTitleRef.current.textContent !== activeTitle) {
            hudTitleRef.current.textContent = activeTitle;
          }
        },
      });

      timeline.fromTo(
        maskEl,
        { scale: 1 },
        { scale: maxScale, duration: 0.75, ease: 'power4.in' },
        0
      );
      timeline.fromTo(scene, { scale: 0.75 }, { scale: 1, duration: 0.75, ease: 'power3.in' }, 0);
      timeline.fromTo(
        container,
        { clipPath: 'inset(0 1rem)' },
        { clipPath: 'inset(0 0rem)', duration: 0.75, ease: 'power3.in' },
        0
      );
      timeline.fromTo(
        animState,
        { pointsProgress: 0 },
        { pointsProgress: 1, duration: 1, ease: 'power4.inOut' },
        0
      );
      timeline.fromTo(
        animState,
        { state: 0 },
        { state: 1, duration: 0.75, ease: 'power4.in' },
        0
      );
      timeline.fromTo(
        workProgressProxies,
        { progress: 1 },
        {
          progress: -1,
          duration: 1,
          ease: 'slow(0.15, 0.6)',
          stagger: 0.25,
        },
        0.75
      );
      timeline.fromTo(
        animState,
        { animationProgress: 0 },
        { animationProgress: 10000, duration: timeline.totalDuration(), ease: 'power1.out' },
        0.75
      );
      timeline.fromTo(
        animState,
        { state: 1 },
        { state: 0, duration: 0.75, ease: 'power4.inOut', immediateRender: false },
        '-=1'
      );
      timeline.fromTo(
        maskEl,
        { scale: maxScale },
        { scale: 1, duration: 0.75, ease: 'power4.inOut', immediateRender: false },
        '-=1'
      );
      timeline.fromTo(
        scene,
        { scale: 1 },
        { scale: 0.75, duration: 0.75, ease: 'power3.inOut', immediateRender: false },
        '-=1'
      );
      timeline.fromTo(
        container,
        { clipPath: 'inset(0 0rem)' },
        { clipPath: 'inset(0 1rem)', duration: 0.75, ease: 'power3.inOut', immediateRender: false },
        '-=1'
      );
      timeline.fromTo(
        animState,
        { pointsProgress: 1 },
        { pointsProgress: 0, duration: 1, ease: 'power4.inOut' },
        '-=1'
      );
    };

    const DOT_PALETTE = ['rgba(22, 0, 0, 0.22)', 'rgba(15, 77, 71, 0.36)', 'rgba(249, 112, 40, 0.34)', 'rgba(224, 82, 122, 0.32)'] as const;

    const drawPoints = (force = false) => {
      const ap = Math.round(animState.animationProgress * 100) / 100;
      const pp = Math.round(animState.pointsProgress * 100) / 100;
      if (!force && pp === lastRendered.pointsProgress && ap === lastRendered.animationProgress) {
        return;
      }
      ctx.clearRect(0, 0, bounding.width, bounding.height);
      const flowX = (animState.animationProgress * -0.05) % 24;
      const spread = (1 - animState.pointsProgress) * 0.2;
      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = DOT_PALETTE[b];
        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
          const pt = points[i];
          if (pt.bucket !== b) continue;
          const x = pt.x + pt.dx * spread + flowX;
          const y = pt.y + pt.dy * spread;
          ctx.rect(x, y, 1.5, 1.5);
        }
        ctx.fill();
      }
      lastRendered.pointsProgress = pp;
      lastRendered.animationProgress = ap;
    };

    const moveLetters = () => {
      const progress = animState.animationProgress;
      for (let i = 0; i < letterGroups.length; i++) {
        const group = letterGroups[i];
        const cycle = speed * group.freq;
        for (let j = 0; j < group.ghosts.length; j++) {
          const ghost = group.ghosts[j];
          const p = ((((progress % cycle) / cycle + j / group.total) % 1) / 0.7) - 0.15;
          ghost.el.style.setProperty('--progress', String(p));
        }
      }
    };

    const tick = () => {
      if (isPaused) return;
      const topPos = Math.max(Math.min(1, ScrollTrigger.positionInViewport(el, 'top')), 0);
      const bottomPos = Math.max(Math.min(1, ScrollTrigger.positionInViewport(el, 'bottom')), 0);
      const scrollProgress = topPos * -1 + (1 - bottomPos);
      el.style.setProperty('--scroll-progress', String(scrollProgress));

      const rect = el.getBoundingClientRect();
      const totalTravel = Math.max(1, el.offsetHeight - window.innerHeight);
      const traversed = Math.min(totalTravel, Math.max(0, -rect.top));
      const pct = Math.round((traversed / totalTravel) * 100);
      if (hudPctRef.current) {
        hudPctRef.current.textContent = `${String(pct).padStart(3, '0')}%`;
      }
      if (hudRef.current) {
        hudRef.current.style.setProperty('--work-pct', `${pct}%`);
      }

      moveLetters();
      drawPoints();
      rafId = requestAnimationFrame(tick);
    };

    const setupAll = () => {
      setSize();
      setMask();
      setPoints();
      setLetters();
      setTimeline();
      moveLetters();
      drawPoints(true);
      ScrollTrigger.refresh();
    };

    const onStickyMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty('--work-mx', `${px.toFixed(1)}%`);
      container.style.setProperty('--work-my', `${py.toFixed(1)}%`);
    };

    const onStickyMouseLeave = () => {
      container.style.setProperty('--work-mx', '50%');
      container.style.setProperty('--work-my', '50%');
    };

    stickyEl.addEventListener('mousemove', onStickyMouseMove, { passive: true });
    stickyEl.addEventListener('mouseleave', onStickyMouseLeave, { passive: true });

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
        if (entry.isIntersecting && !loadIsStarted) {
          loadIsStarted = true;
          loadNextVideo();
        }
      },
      { threshold: 0 }
    );

    setupAll();
    observer.observe(el);

    // Refresh letters once webfonts finish loading so bounding rects match Bigger Display metrics
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        setLetters();
        moveLetters();
      });
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setupAll();
      }, 150);
    };

    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(rafId);
      observer.disconnect();
      stickyEl.removeEventListener('mousemove', onStickyMouseMove);
      stickyEl.removeEventListener('mouseleave', onStickyMouseLeave);
      window.removeEventListener('resize', onResize);
      if (timeline) {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      }
      letterGroups.forEach((group) => {
        group.ghosts.forEach((g) => g.el.remove());
        group.ghosts = [];
      });
    };
  }, []);

  const handleCardLinkClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === '#') {
      e.preventDefault();
      return;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      onNavigate?.(href);
    }
  };

  return (
    <section id="work" ref={sectionRef} className="s-work">
      <div className="s__outer">
        <div ref={stickyRef} className="s__sticky">
          <div ref={containerRef} className="s__inner js-container">
            <div className="s-work__lanes" aria-hidden="true">
              <div className="s-work__lane s-work__lane--w">
                <span className="s-work__lane-tag">01 // AI &amp; ML Systems</span>
                <span className="s-work__lane-tag">PINN · CV · Gemini</span>
              </div>
              <div className="s-work__lane s-work__lane--o">
                <span className="s-work__lane-tag">02 // Full-Stack Web</span>
                <span className="s-work__lane-tag">Next.js · Node · SEO</span>
              </div>
              <div className="s-work__lane s-work__lane--r">
                <span className="s-work__lane-tag">03 // Android &amp; Mobile</span>
                <span className="s-work__lane-tag">Kotlin · Play Store</span>
              </div>
              <div className="s-work__lane s-work__lane--k">
                <span className="s-work__lane-tag">04 // Open Source &amp; Impact</span>
                <span className="s-work__lane-tag">{WORK_ITEMS.length} Builds</span>
              </div>
            </div>

            <svg
              className="s-work__backdrop-svg"
              viewBox="0 0 800 800"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="400"
                cy="400"
                r="342"
                stroke="#160000"
                strokeOpacity="0.18"
                strokeWidth="1.2"
                strokeDasharray="5 9"
              />
              <rect
                x="206"
                y="206"
                width="388"
                height="388"
                transform="rotate(45 400 400)"
                stroke="#2ec4b6"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <circle
                cx="400"
                cy="400"
                r="164"
                stroke="#f97028"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <path d="M400 44 L402.5 51.5 L410 54 L402.5 56.5 L400 64 L397.5 56.5 L390 54 L397.5 51.5 Z" fill="#2ec4b6" />
              <path d="M746 390 L748.5 397.5 L756 400 L748.5 402.5 L746 410 L743.5 402.5 L736 400 L743.5 397.5 Z" fill="#f3a20f" />
              <path d="M400 736 L402.5 743.5 L410 746 L402.5 748.5 L400 756 L397.5 748.5 L390 746 L397.5 743.5 Z" fill="#f489a3" />
              <path d="M54 390 L56.5 397.5 L64 400 L56.5 402.5 L54 410 L51.5 402.5 L44 400 L51.5 397.5 Z" fill="#f97028" />
            </svg>

            <h2 className="s__title" aria-label="Work">
              <span ref={titleRef} className="s__title__inner js-title" aria-hidden="true">
                <span className="s__title__letter js-letter">W</span>
                <span className="s__title__letter js-letter">O</span>
                <span className="s__title__letter js-letter">R</span>
                <span className="s__title__letter js-letter">K</span>
              </span>
            </h2>

            <div ref={sceneRef} className="s__scene js-scene">
              {WORK_ITEMS.map((item) => {
                const isFeature = item.kind === 'feature';
                const isAnchor = item.href.startsWith('#');
                return (
                  <article
                    key={item.id}
                    className={`a-work s__scene__work ${isFeature ? 'a-work--flowfest' : 's__scene__work--video'} js-work`}
                  >
                    <div className="a__inner">
                      <a
                        href={item.href}
                        target={isAnchor ? undefined : '_blank'}
                        rel={isAnchor ? undefined : 'noopener noreferrer'}
                        onClick={handleCardLinkClick(item.href)}
                        data-hover-sun-happy={isFeature ? '' : undefined}
                      >
                        {isFeature && item.image ? (
                          <div className="a__feature-wrap">
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              decoding="async"
                              className="a__video a__image"
                              width={1082}
                              height={636}
                            />
                            {item.badge && <span className="a__feature-badge">{item.badge}</span>}
                          </div>
                        ) : (
                          <video
                            data-src={item.video}
                            className="a__video js-video"
                            loop
                            muted
                            playsInline
                            width={1082}
                            height={636}
                          />
                        )}
                        <div className="a__caption">
                          <div className="a__caption__text">{item.title}</div>
                          <div className="a__caption__key">{item.key}</div>
                        </div>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <canvas ref={canvasRef} className="s__canvas js-canvas" aria-hidden="true" />
          </div>

          <div className="s__mask-outer" aria-hidden="true">
            <div ref={maskRef} className="s__mask js-mask">
              <svg ref={maskSvgRef} className="s__mask__svg js-mask-svg">
                <path ref={pathInnerRef} className="s__mask__path-inner js-mask-path-inner" d="" />
                <path ref={pathOuterRef} className="s__mask__path-outer js-mask-path-outer" d="" />
                <path ref={pathLinesRef} className="s__mask__path-lines js-mask-path-lines" d="" />
              </svg>
            </div>
          </div>

          <div ref={rulerRef} className="s__ruler js-ruler" aria-hidden="true" />

          <div ref={hudRef} className="s-work__hud">
            <span className="s-work__hud-tag">
              <span className="s-work__hud-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>
                <span ref={hudPctRef}>000%</span> ·{' '}
                <span ref={hudTitleRef} className="s-work__hud-title">{WORK_ITEMS.length} Builds</span>
              </span>
              <span className="s-work__hud-bar" aria-hidden="true" />
            </span>
            <button
              type="button"
              className="s-work__hud-skip"
              onClick={() => setIsSpecsOpen(true)}
            >
              All {DETAILED_PROJECTS.length} Specs &amp; Filter ⤢
            </button>
            <button
              type="button"
              className="s-work__hud-skip"
              onClick={() => onNavigate?.('#achievements-gallery')}
            >
              Gallery (49) ↓
            </button>
          </div>
        </div>
      </div>

      {isSpecsOpen && (
        <div
          className="hg-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="All Projects & Technical Specifications"
        >
          <div className="hg-lightbox__bg" onClick={() => setIsSpecsOpen(false)} />
          <div className="hg-lightbox__dialog is--work-modal">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="pd-seo-banner" style={{ marginBottom: 0 }}>
                <div className="pd-seo-banner__badge">SEO SPECIALIST &amp; AI IDENTITY</div>
                <div className="pd-seo-banner__body">
                  <strong>“I didn’t just optimize a website. I optimized my identity.”</strong> —
                  Verified across Google Search, Gemini, Copilot, Perplexity, Grok &amp; Meta AI.
                </div>
              </div>

              <div className="hg-filters" style={{ marginBottom: 0 }}>
                {PROJECT_CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? DETAILED_PROJECTS.length
                      : DETAILED_PROJECTS.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`hg-filter-pill${projCategory === cat ? ' is--active' : ''}`}
                      onClick={() => setProjCategory(cat)}
                    >
                      <span>{cat}</span>
                      <span className="hg-filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pd-projects-grid">
                {filteredProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className={`pd-proj-card${proj.highlight ? ' is--highlight' : ''}`}
                    style={{ '--pd-accent': proj.accent } as React.CSSProperties}
                  >
                    <div className="pd-proj-card__top">
                      <span className="hg-card__cat" style={{ backgroundColor: proj.accent }}>
                        {proj.category}
                      </span>
                      <span className="pd-status-pill">{proj.status.toUpperCase()}</span>
                    </div>
                    <h3 className="pd-proj-card__title">{proj.title}</h3>
                    <div className="pd-proj-card__sub">{proj.subtitle}</div>
                    <p className="pd-proj-card__desc">{proj.description}</p>
                    <ul className="pd-proj-card__features">
                      {proj.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <div className="pd-proj-card__tech">{proj.tech}</div>
                    <div className="pd-proj-card__links">
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noopener noreferrer" className="pd-link-btn">
                          GitHub ↗
                        </a>
                      )}
                      {proj.live && (
                        <a href={proj.live} target="_blank" rel="noopener noreferrer" className="pd-link-btn is--primary">
                          Live App ↗
                        </a>
                      )}
                      {proj.playstore && (
                        <a href={proj.playstore} target="_blank" rel="noopener noreferrer" className="pd-link-btn is--primary">
                          Google Play ↗
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="hg-lightbox__close"
              onClick={() => setIsSpecsOpen(false)}
              aria-label="Close projects index"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
