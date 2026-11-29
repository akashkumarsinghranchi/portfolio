import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AWARD_ITEMS } from '../data/portfolioData';
import { buildAboutPerspectiveGrid, segmentsToSvgPath } from '../utils/motionMath';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onNavigate?: (selector: string) => void;
  onOpenRecap?: () => void;
}

interface AchievementParticle {
  kind: 'diamond' | 'token' | 'ring' | 'ember';
  text?: string;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  vr: number;
  scale: number;
  alpha: number;
  decay: number;
  size: number;
}

const STAR_PATH =
  'm24.5 0 3.3 21.2L49 24.5l-21.2 3.3L24.5 49l-3.3-21.2L0 24.5l21.2-3.3L24.5 0z';

const GLOBE_PATH =
  'M80.05 107.398c-21.944 12.67-52.875.18-69.085-27.896m69.086 27.896c21.945-12.67 26.594-45.702 10.384-73.778M80.05 107.398c-19.686 11.366-48.786-2.181-64.996-30.258C-1.155 49.063 1.663 17.09 21.35 5.723m58.702 101.675c19.686-11.366 22.504-43.34 6.293-71.417C70.134 7.904 41.034-5.642 21.35 5.723m58.702 101.675c-10.973 6.335-33.009-11.29-49.219-39.367-16.21-28.077-20.456-55.973-9.483-62.308m58.702 101.675c10.972-6.335 6.726-34.231-9.484-62.308C54.357 17.013 32.322-.612 21.35 5.723m58.702 101.675c3.74-2.159-6.262-26.77-22.456-54.818S25.089 3.564 21.349 5.723m58.702 101.675c-3.74 2.159-20.053-18.808-36.246-46.856C27.61 32.493 17.609 7.882 21.349 5.723M10.965 79.502C-5.245 51.425-.596 18.393 21.349 5.723M10.965 79.502c11.366 19.686 38.37 25.373 60.314 12.703 21.946-12.67 30.522-38.9 19.156-58.585m-79.47 45.882C-.401 59.816 8.175 33.586 30.121 20.916c21.945-12.67 48.948-6.982 60.314 12.704m-79.47 45.882c6.335 10.972 29.26 9.596 51.206-3.074C84.115 63.758 96.77 44.592 90.434 33.62m-79.47 45.882C4.63 68.529 17.285 49.363 39.23 36.693c21.945-12.67 44.87-14.046 51.205-3.073M21.349 5.723c21.945-12.67 52.876-.18 69.086 27.897M54.749 63.573C32.778 76.258 13.192 83.358 11.033 79.618c-2.16-3.74 13.783-17.15 35.754-29.836 21.97-12.685 41.557-19.785 43.716-16.045 2.159 3.74-13.783 17.15-35.754 29.836Z';

const FLOWFEST_CONFETTI_COLORS = ['#f97028', '#f3a20f', '#f489a3', '#2ec4b6'];

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate, onOpenRecap }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const inner = innerRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const canvas = canvasRef.current;
    if (!el || !inner || !svg || !path || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: AchievementParticle[] = [];
    let bounding = {
      width: el.clientWidth,
      height: el.clientHeight,
      innerWidth: inner.clientWidth,
      innerHeight: inner.clientHeight,
      offsetY: 0,
    };
    let scrollState = { start: 0, end: 1, p: 0, sp: 0 };
    let isForced = true;
    let isPaused = false;
    let rafId = 0;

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
      bounding = {
        width: el.clientWidth,
        height: el.clientHeight,
        innerWidth: inner.clientWidth,
        innerHeight: inner.clientHeight,
        offsetY: bounding.offsetY,
      };
      svg.style.width = `${bounding.width}px`;
      svg.style.height = `${bounding.height}px`;
      canvas.width = bounding.width;
      canvas.height = bounding.height;

      const absTop = rect.top + window.scrollY;
      scrollState = {
        start: absTop,
        end: absTop + bounding.height + window.innerHeight,
        p: scrollState.p,
        sp: scrollState.sp,
      };
      updateScrollTarget();
      scrollState.sp = scrollState.p;
      const amplitude = window.innerWidth > 767 ? 180 : 90;
      bounding.offsetY = amplitude * (scrollState.sp * 2 - 1);
      el.style.setProperty('--offset-y', `${bounding.offsetY}px`);
      drawGrid();
      isForced = true;
    };

    const drawGrid = () => {
      const segments = buildAboutPerspectiveGrid(
        bounding.width,
        bounding.height,
        bounding.innerWidth,
        bounding.innerHeight,
        bounding.offsetY,
        window.innerWidth > 767
      );
      path.setAttribute('d', segmentsToSvgPath(segments));
    };

    const spawnParticles = (awardEl: HTMLElement, awardId?: string) => {
      const targetAward = AWARD_ITEMS.find((a) => a.id === awardId);
      const sectionRect = el.getBoundingClientRect();
      const awardRect = awardEl.getBoundingClientRect();
      const originX = awardRect.left + awardRect.width * 0.5 - sectionRect.left;
      const originY = awardRect.top + awardRect.height * 0.5 - sectionRect.top;
      const accent = targetAward?.accentColor || '#f3a20f';
      const glyphs = targetAward?.sparkGlyphs || ['★', '✦', '🏆'];
      const count = window.innerWidth > 767 ? 9 : 5;

      for (let i = 0; i < count; i++) {
        const mod = i % 4;
        if (mod === 0) {
          // Floating milestone token pill
          const text = glyphs[i % glyphs.length];
          particles.push({
            kind: 'token',
            text,
            color: accent,
            x: originX + (Math.random() * 2 - 1) * 24,
            y: originY + (Math.random() * 2 - 1) * 16,
            vx: (Math.random() * 2 - 1) * 2.8,
            vy: -4.5 - Math.random() * 4.5,
            r: (Math.random() * 2 - 1) * 8,
            vr: (Math.random() * 2 - 1) * 1.5,
            scale: 0.95 + Math.random() * 0.25,
            alpha: 1,
            decay: 0.018 + Math.random() * 0.008,
            size: 20,
          });
        } else if (mod === 1) {
          // 4-point diamond star
          particles.push({
            kind: 'diamond',
            color: i % 2 === 0 ? '#f3a20f' : accent,
            x: originX + (Math.random() * 2 - 1) * 30,
            y: originY + (Math.random() * 2 - 1) * 20,
            vx: (Math.random() * 2 - 1) * 3.6,
            vy: -5 - Math.random() * 5,
            r: Math.random() * 360,
            vr: (Math.random() * 2 - 1) * 6,
            scale: 0.8 + Math.random() * 0.5,
            alpha: 1,
            decay: 0.02 + Math.random() * 0.01,
            size: 14,
          });
        } else if (mod === 2) {
          // Delicate expanding laser ring
          particles.push({
            kind: 'ring',
            color: accent,
            x: originX,
            y: originY,
            vx: (Math.random() * 2 - 1) * 0.8,
            vy: -1.5 - Math.random() * 1.5,
            r: 0,
            vr: 0,
            scale: 0.4,
            alpha: 0.85,
            decay: 0.035,
            size: 26,
          });
        } else {
          // Glowing stardust ember
          particles.push({
            kind: 'ember',
            color: i % 2 === 0 ? '#ffffff' : accent,
            x: originX + (Math.random() * 2 - 1) * 15,
            y: originY + (Math.random() * 2 - 1) * 15,
            vx: (Math.random() * 2 - 1) * 4.5,
            vy: -6 - Math.random() * 5,
            r: 0,
            vr: 0,
            scale: 1,
            alpha: 1,
            decay: 0.025 + Math.random() * 0.012,
            size: 3.5,
          });
        }
      }
    };

    const awards = Array.from(el.querySelectorAll<HTMLLIElement>('.js-award'));
    const awardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            awardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    const awardCleanups: Array<() => void> = [];
    awards.forEach((awardEl) => {
      awardObserver.observe(awardEl);
      const awardId = awardEl.getAttribute('data-award-id') || undefined;

      const onMouseMove = (e: MouseEvent) => {
        const rect = awardEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
          const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
          awardEl.style.setProperty('--mouse-x', `${x}%`);
          awardEl.style.setProperty('--mouse-y', `${y}%`);
        }
      };

      const onInteract = () => {
        awardEl.classList.add('is-active');
        spawnParticles(awardEl, awardId);
        window.setTimeout(() => {
          awardEl.classList.remove('is-active');
        }, 120);
      };

      awardEl.addEventListener('mousemove', onMouseMove, { passive: true });
      awardEl.addEventListener('mouseenter', onInteract, { passive: true });
      awardEl.addEventListener('touchstart', onInteract, { passive: true });
      awardCleanups.push(() => {
        awardEl.removeEventListener('mousemove', onMouseMove);
        awardEl.removeEventListener('mouseenter', onInteract);
        awardEl.removeEventListener('touchstart', onInteract);
      });
    });

    const tick = () => {
      if (isPaused) return;
      if (
        bounding.width !== el.clientWidth ||
        bounding.height !== el.clientHeight ||
        bounding.innerWidth !== inner.clientWidth ||
        bounding.innerHeight !== inner.clientHeight
      ) {
        setSize();
      }
      scrollState.sp += (scrollState.p - scrollState.sp) * 0.2;
      const diff = Math.round((scrollState.p - scrollState.sp) * 1000) / 1000;
      const amplitude = window.innerWidth > 767 ? 180 : 90;
      bounding.offsetY = amplitude * (scrollState.sp * 2 - 1);
      el.style.setProperty('--offset-y', `${bounding.offsetY}px`);

      if (diff !== 0 || isForced) {
        drawGrid();
        isForced = false;
      }

      if (particles.length > 0) {
        ctx.clearRect(0, 0, bounding.width, bounding.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy += 0.09;
          p.r += p.vr;
          p.alpha -= p.decay;
          if (p.kind === 'ring') {
            p.scale += 0.065;
          }

          if (p.alpha <= 0 || p.y > bounding.height + 60) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.translate(p.x, p.y);
          ctx.rotate((p.r * Math.PI) / 180);

          if (p.kind === 'diamond') {
            const rOuter = p.size * p.scale;
            const rInner = rOuter * 0.24;
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
              const rad = k % 2 === 0 ? rOuter : rInner;
              const ang = (k * Math.PI) / 4;
              if (k === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
              else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            }
            ctx.closePath();
            ctx.fillStyle = p.color;
            ctx.fill();
            ctx.strokeStyle = '#160000';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          } else if (p.kind === 'token' && p.text) {
            ctx.font = '700 11px "Fraktion Mono", monospace, sans-serif';
            const tm = ctx.measureText(p.text);
            const pillW = Math.max(34, tm.width + 18);
            const pillH = 20;
            const radius = 10;
            ctx.beginPath();
            ctx.roundRect(-pillW / 2, -pillH / 2, pillW, pillH, radius);
            ctx.fillStyle = '#fffefb';
            ctx.fill();
            ctx.strokeStyle = '#160000';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Accent indicator dot
            ctx.beginPath();
            ctx.arc(-pillW / 2 + 7, 0, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            // Token text
            ctx.fillStyle = '#160000';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.text, 3, 0.5);
          } else if (p.kind === 'ring') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * p.scale, 0, Math.PI * 2);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          } else if (p.kind === 'ember') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * p.scale, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            ctx.strokeStyle = '#160000';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }

          ctx.restore();
        }
        if (particles.length === 0) {
          ctx.clearRect(0, 0, bounding.width, bounding.height);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nextPaused = !entry.isIntersecting;
        if (isPaused && !nextPaused) {
          isPaused = false;
          isForced = true;
          rafId = requestAnimationFrame(tick);
        } else if (!isPaused && nextPaused) {
          isPaused = true;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );

    setSize();
    drawGrid();
    sectionObserver.observe(el);
    rafId = requestAnimationFrame(tick);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gsapCtx = gsap.context(() => {
      if (reducedMotion) return;

      const contentParas = el.querySelectorAll<HTMLElement>('.s__block--about .s__content p, .s__fusion-chip');
      if (contentParas.length > 0) {
        gsap.from(contentParas, {
          y: 22,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el.querySelector('.s__block--about') || el,
            start: 'top 90%',
            once: true,
          },
        });
      }

      const counters = el.querySelectorAll<HTMLElement>('.s__award__counter');
      counters.forEach((counterEl) => {
        const raw = counterEl.textContent || '';
        const match = raw.match(/^(.*?)(\d+)(.*)$/);
        if (!match) return;
        const [, prefix, numStr, suffix] = match;
        const targetVal = Number(numStr);
        const state = { val: 0 };
        gsap.to(state, {
          val: targetVal,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterEl.closest('.s__award') || el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            counterEl.textContent = `${prefix}${Math.round(state.val)}${suffix}`;
          },
        });
      });
    }, el);

    window.addEventListener('resize', setSize, { passive: true });
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(el);

    return () => {
      gsapCtx.revert();
      cancelAnimationFrame(rafId);
      sectionObserver.disconnect();
      awardObserver.disconnect();
      resizeObserver.disconnect();
      awardCleanups.forEach((fn) => fn());
      window.removeEventListener('resize', setSize);
      window.removeEventListener('scroll', updateScrollTarget);
    };
  }, []);

  const handleJump = (selector: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.(selector);
  };

  return (
    <section id="about" ref={sectionRef} className="s-about">
      <div className="s-about__hallway-accents" aria-hidden="true">
        <span className="s-about__wing-shape is--left" />
        <span className="s-about__wing-shape is--right" />
      </div>

      <div ref={innerRef} className="s__inner js-inner">
        <div className="s__block s__block--about">
          <h2 className="s__title">About Akash Kumar Singh</h2>
          <div className="s__content">
            <p>
              I engineer AI/ML platforms, full-stack web apps, and EdTech ecosystems
              from Ranchi, India — scaling ideas from first commit to real-world
              impact.
            </p>
            <p>
              I launched{' '}
              <a href="https://dilwado.com" target="_blank" rel="noreferrer">
                Dilwado.com
              </a>{' '}
              during my 1st year of BCA at Sarala Birla University, growing it into
              an AICTE-verified EdTech platform in partnership with the Govt. of
              India Ministry of MSME serving{' '}
              <span className="s-about__stat is--gold">10,000+ students</span>{' '}
              across 8+ web apps. Alongside shipping{' '}
              <span className="s-about__stat is--teal">20+ projects</span> across
              federated healthcare AI, computer vision &amp; Kotlin Android apps, I
              scaled 4 YouTube channels to{' '}
              <a
                href="https://www.youtube.com/@TitaniumLegends"
                target="_blank"
                rel="noreferrer"
              >
                400K+ subscribers
              </a>{' '}
              (13.7M+ views), ranked Top 3 in Jharkhand as Google Student Ambassador,
              interned in Technical SEO at Prabhat Khabar (+20% growth), founded{' '}
              <a
                href="https://aakashdeepfoundation.netlify.app/"
                target="_blank"
                rel="noreferrer"
              >
                Aakashdeep Foundation
              </a>
              , and took 2nd Prize at BIT Mesra Web3 Hackathon while pursuing my{' '}
              <a href="#flowfest" onClick={handleJump('#flowfest')}>
                MCA (2024–2026)
              </a>
              .
            </p>

            <div className="s__fusion-strip" aria-label="Akash portfolio quick jumps and credentials">
              <button
                type="button"
                className="s__fusion-chip"
                onClick={() => onNavigate?.('#work')}
              >
                <span className="s__fusion-dot" aria-hidden="true" />
                <span>Work Tunnel (27)</span>
              </button>
              <button
                type="button"
                className="s__fusion-chip"
                onClick={() => onNavigate?.('#achievements-gallery')}
              >
                <span>Gallery (49) ←→</span>
              </button>
              <button
                type="button"
                className="s__fusion-chip"
                onClick={() => onNavigate?.('#ff-speakers')}
              >
                <span>YouTube 400K+ &amp; Dilwado</span>
              </button>
              <a
                href="/webllm-chatbot/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="s__fusion-chip"
              >
                <span>WebLLM AI Chat ↗</span>
              </a>
              <a
                href="/akash_kumar_singh_cv_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-hover-sun-happy=""
                className="s__fusion-chip is--accent"
              >
                <span>Resume CV (PDF) ↗</span>
              </a>
              {onOpenRecap && (
                <button
                  type="button"
                  data-hover-sun-happy=""
                  className="s__fusion-chip"
                  onClick={onOpenRecap}
                >
                  <span>▶ 400K+ Channels</span>
                </button>
              )}
            </div>

            <div className="s-about__credentials" aria-label="Education, stack and certifications summary">
              <div className="s-about__cred-row">
                <span className="s-about__cred-label">Education</span>
                <span className="s-about__cred-val">MCA (2024–2026) &amp; BCA Distinction · Sarala Birla University · Loyola Convent School</span>
              </div>
              <div className="s-about__cred-row">
                <span className="s-about__cred-label">Core Stack</span>
                <span className="s-about__cred-val">React · Next.js · TypeScript · Python · FastAPI · Kotlin · Gemini · PyTorch · OpenCV · PostgreSQL · K8s</span>
              </div>
              <div className="s-about__cred-row">
                <span className="s-about__cred-label">Verified Certs</span>
                <span className="s-about__cred-val">NPTEL IIT KGP Java (86% Elite) · Prompt Eng ’25 · Cyber &amp; Privacy · Cisco · AWS · Google Ads · HackerRank</span>
              </div>
            </div>
          </div>
        </div>

        <div className="s__block s__block--awards">
          <h2 className="s__title">Awards</h2>
          <ul className="s__awards">
            {AWARD_ITEMS.map((award) => (
              <li
                key={award.id}
                className={`s__award s__award--${award.variant} ${award.gridClass} js-award`}
                data-award-id={award.id}
              >
                {award.badge && (
                  <span className="s__award__pill" aria-hidden="true">
                    {award.badge}
                  </span>
                )}
                <span className="s__award__inner">
                  {award.variant === 'counter' ? (
                    <>
                      <span className="s__award__name">{award.name}</span>
                      {award.counters?.map((counter, idx) => (
                        <span key={idx} className="s__award__counter">
                          {counter}
                        </span>
                      ))}
                    </>
                  ) : (
                    <span className="s__award__text">
                      {award.lines?.map((line, idx) => (
                        <React.Fragment key={idx}>
                          {idx > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                    </span>
                  )}
                </span>
                <span className="s__award__mask" />
              </li>
            ))}

            <li className="s__award s__award--blank" aria-hidden="true">
              <svg
                width="101"
                height="113"
                viewBox="0 0 101 113"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d={GLOBE_PATH} />
              </svg>
              {[0, 1, 2, 3].map((idx) => (
                <svg
                  key={idx}
                  width="49"
                  height="49"
                  viewBox="0 0 49 49"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path fill="#160000" d={STAR_PATH} />
                </svg>
              ))}
            </li>
          </ul>
        </div>
      </div>

      <svg ref={svgRef} className="s__grid js-grid" aria-hidden="true">
        <path ref={pathRef} className="js-path" d="" />
      </svg>
      <canvas ref={canvasRef} className="s__canvas js-canvas" aria-hidden="true" />
    </section>
  );
};
