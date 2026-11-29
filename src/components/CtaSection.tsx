import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  buildCtaGridPoints,
  stepCtaWaveGrid,
  type CtaGridPoint,
} from '../utils/motionMath';
import { sunFaceSvg, sunSmallSvg } from '../data/flowfestSvgs';
import { SvgMarkup } from './SvgMarkup';

const STAR_PATH =
  'm24.5 0 3.3 21.2L49 24.5l-21.2 3.3L24.5 49l-3.3-21.2L0 24.5l21.2-3.3L24.5 0z';

const TOP_CHARS: Array<{ char: string; sup?: string }> = [
  { char: 'L' },
  { char: 'e' },
  { char: 't', sup: "'" },
  { char: 's' },
];

const BOTTOM_CHARS: Array<{ char: string }> = [
  { char: 'R' },
  { char: 'o' },
  { char: 'c' },
  { char: 'k' },
];

interface CtaSectionProps {
  onOpenRecap?: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenRecap }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hoverRef = useRef<HTMLDivElement | null>(null);
  const buttonTextRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const gridSvgRef = useRef<SVGSVGElement | null>(null);
  const gridPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const container = containerRef.current;
    const hoverEl = hoverRef.current;
    const buttonText = buttonTextRef.current;
    const ctaEl = ctaRef.current;
    const gridEl = gridRef.current;
    const gridSvg = gridSvgRef.current;
    const gridPath = gridPathRef.current;

    if (!el || !container || !hoverEl || !buttonText || !ctaEl || !gridEl || !gridSvg || !gridPath) {
      return;
    }

    let ctaMaxSize = 600;
    let gridWidth = 1;
    let gridHeight = 1;
    let gapX = 100;
    let gapY = 100;
    let hLines = 8;
    let points: CtaGridPoint[][] = [];

    const wave = {
      progress: 0,
      op: 0,
      speed: window.innerWidth > 767 ? 15 : 10,
      strength: window.innerWidth > 767 ? 1 : 0.35,
      state: 'paused' as 'paused' | 'pulse' | 'shock',
      timeout: 0,
    };

    let buttonIsHovered = false;
    let isPaused = true;
    let rafId = 0;

    const setSize = () => {
      const gridRect = gridEl.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      gridWidth = Math.max(1, gridRect.width);
      gridHeight = Math.max(1, gridRect.height);
      ctaMaxSize = Math.max(160, Math.min(containerRect.width, containerRect.height) - 32);
      ctaEl.style.setProperty('--size', `${ctaMaxSize}px`);

      gridSvg.style.width = `${gridWidth}px`;
      gridSvg.style.height = `${gridHeight}px`;

      const built = buildCtaGridPoints(
        gridWidth,
        gridHeight,
        containerRect.height,
        window.innerWidth > 767
      );
      points = built.points;
      gapX = built.gapX;
      gapY = built.gapY;
      hLines = built.hLines;
      drawLines();
    };

    const drawLines = () => {
      let d = '';
      for (let col = 0; col < points.length; col++) {
        const column = points[col];
        for (let row = 0; row < column.length; row++) {
          const pt = column[row];
          const x = pt.x + pt.mx + pt.ox * wave.op;
          const y = pt.y + pt.my + pt.oy * wave.op;
          d += row === 0 ? `M ${x} ${y} ` : `L ${x} ${y} `;
        }
      }
      for (let row = 0; row < hLines; row++) {
        for (let col = 0; col < points.length; col++) {
          const pt = points[col][row];
          if (!pt) continue;
          const x = pt.x + pt.mx + pt.ox * wave.op;
          const y = pt.y + pt.my + pt.oy * wave.op;
          d += col === 0 ? `M ${x} ${y} ` : `L ${x} ${y} `;
        }
      }
      gridPath.setAttribute('d', d);
    };

    const wavePulse = () => {
      if (buttonIsHovered) return;
      wave.progress = 0;
      wave.state = 'pulse';
      wave.speed = window.innerWidth > 767 ? 15 : 10;
      wave.strength = window.innerWidth > 767 ? 1 : 0.35;
    };

    const waveShock = () => {
      if (!buttonIsHovered || wave.state === 'shock') return;
      wave.progress = 0;
      wave.state = 'shock';
      wave.speed = 30;
      wave.strength = 5;
    };

    const pulseTl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
    pulseTl.call(() => {
      wave.state = 'pulse';
    });
    pulseTl.fromTo(
      buttonText,
      { scale: 0.85 },
      { scale: 1.05, duration: 2.7, ease: 'power2.in' }
    );
    pulseTl.call(wavePulse);
    pulseTl.to(buttonText, { scale: 0.85, duration: 0.15, ease: 'power4.out' });

    const onHover = (e: Event) => {
      if (buttonIsHovered) return;
      buttonIsHovered = true;
      hoverEl.classList.add('is-active');
      pulseTl.pause();
      window.clearTimeout(wave.timeout);
      wave.timeout = window.setTimeout(() => {
        waveShock();
      }, 600);
      gsap.to(wave, {
        op: 1,
        delay: 0.3,
        duration: 1.2,
        ease: 'expo.inOut',
        overwrite: true,
      });
      e.stopPropagation();
    };

    const onOut = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'A') {
        return;
      }
      if (!buttonIsHovered) return;
      window.clearTimeout(wave.timeout);
      buttonIsHovered = false;
      hoverEl.classList.remove('is-active');
      pulseTl.play(0);
      gsap.to(wave, {
        op: 0,
        duration: 0.7,
        ease: 'expo.inOut',
        overwrite: true,
      });
    };

    const onButtonClick = (e: MouseEvent) => {
      if (!buttonIsHovered) {
        onHover(e);
      } else {
        window.location.href = 'mailto:meakash22dotin@gmail.com';
      }
    };

    const tick = () => {
      if (isPaused) return;
      if (wave.progress < gridHeight && wave.state !== 'paused') {
        wave.progress += wave.speed;
      }
      stepCtaWaveGrid(
        points,
        gapX,
        gapY,
        ctaMaxSize,
        window.innerWidth,
        window.innerHeight,
        wave.progress,
        wave.strength
      );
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

    setSize();
    observer.observe(el);

    const btnEl = hoverEl.querySelector<HTMLButtonElement>('.js-button');
    const btnInner = btnEl?.querySelector<HTMLElement>('.s__button__inner') ?? null;
    const setBtnX = btnInner ? gsap.quickTo(btnInner, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
    const setBtnY = btnInner ? gsap.quickTo(btnInner, 'y', { duration: 0.35, ease: 'power3.out' }) : null;

    const onContainerMouseMove = (e: MouseEvent) => {
      if (!btnEl || !setBtnX || !setBtnY || buttonIsHovered) return;
      const rect = btnEl.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width * 0.5);
      const dy = e.clientY - (rect.top + rect.height * 0.5);
      const dist = Math.hypot(dx, dy);
      if (dist < 180) {
        const factor = (1 - dist / 180) * 0.14;
        setBtnX(dx * factor);
        setBtnY(dy * factor);
      } else {
        setBtnX(0);
        setBtnY(0);
      }
    };

    const onContainerMouseLeave = () => {
      setBtnX?.(0);
      setBtnY?.(0);
    };

    hoverEl.addEventListener('mouseenter', onHover);
    hoverEl.addEventListener('touchstart', onHover, { passive: true });
    hoverEl.addEventListener('mouseleave', onOut, { passive: true });
    el.addEventListener('touchstart', onOut, { passive: true });
    btnEl?.addEventListener('click', onButtonClick);
    container.addEventListener('mousemove', onContainerMouseMove, { passive: true });
    container.addEventListener('mouseleave', onContainerMouseLeave, { passive: true });
    window.addEventListener('resize', setSize, { passive: true });
    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(wave.timeout);
      pulseTl.kill();
      gsap.killTweensOf(wave);
      observer.disconnect();
      resizeObserver.disconnect();
      hoverEl.removeEventListener('mouseenter', onHover);
      hoverEl.removeEventListener('touchstart', onHover);
      hoverEl.removeEventListener('mouseleave', onOut);
      el.removeEventListener('touchstart', onOut);
      btnEl?.removeEventListener('click', onButtonClick);
      container.removeEventListener('mousemove', onContainerMouseMove);
      container.removeEventListener('mouseleave', onContainerMouseLeave);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="s-cta">
      <div id="contact" ref={containerRef} className="s__inner js-container">
        <div ref={hoverRef} className="s__hover js-hover" data-hover-sun-happy="">
          <button
            type="button"
            className="s__button js-button"
            aria-label="Open contact call to action"
          >
            <div className="s__button__inner">
              <div ref={buttonTextRef} className="s__button__text js-button-text">
                GO
              </div>
            </div>
          </button>

          <div ref={ctaRef} className="s__cta js-cta">
            <div className="s__cta__sunny" aria-hidden="true">
              <SvgMarkup markup={sunSmallSvg} />
              <SvgMarkup markup={sunFaceSvg} />
            </div>

            <div className="s__cta__line s__cta__line--top">
              <div className="s__cta__text">
                {TOP_CHARS.map((item, idx) => (
                  <span key={idx} className="s__cta__char">
                    {[0, 1, 2, 3].map((slice) => (
                      <span key={slice} className="s__cta__char__slice">
                        {item.char}
                        {item.sup && <span className="sup">{item.sup}</span>}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>

            <div className="s__cta__line s__cta__line--bottom">
              <div className="s__cta__text">
                {BOTTOM_CHARS.map((item, idx) => (
                  <span key={idx} className="s__cta__char">
                    {[0, 1, 2, 3].map((slice) => (
                      <span key={slice} className="s__cta__char__slice">
                        {item.char}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="mailto:meakash22dotin@gmail.com"
              className="s__cta__link"
            >
              meakash22dotin@gmail.com
            </a>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.5rem',
                marginTop: '0.4rem',
                font: '700 11px / 1.3 var(--font-family-fraktion)',
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
              }}
            >
              <a
                href="tel:+917255003131"
                style={{ color: 'inherit', textDecoration: 'underline' }}
              >
                +91 7255003131
              </a>
              <span>·</span>
              <span>Ranchi, India 🇮🇳</span>
              <span>·</span>
              <a
                href="/akash_kumar_singh_cv_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'underline' }}
              >
                2026 CV (PDF) ↗
              </a>
            </div>

            {onOpenRecap && (
              <button
                type="button"
                className="s__cta__recap-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenRecap();
                }}
              >
                ☀ 400K+ Channels &amp; AI Hub
              </button>
            )}

            <div className="s__cta__stars" aria-hidden="true">
              {[0, 1, 2, 3].map((idx) => (
                <svg
                  key={idx}
                  className="s__cta__star"
                  width="49"
                  height="49"
                  viewBox="0 0 49 49"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d={STAR_PATH} />
                </svg>
              ))}
            </div>

            <div className="a-dots" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div ref={gridRef} className="s__grid js-grid" aria-hidden="true">
        <svg ref={gridSvgRef} className="s__grid__svg js-grid-svg">
          <path ref={gridPathRef} className="s__grid__path js-grid-path" d="" />
        </svg>
      </div>
    </section>
  );
};
