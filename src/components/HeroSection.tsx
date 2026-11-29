import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { DO_THINGS_WORDS, HERO_TOP_WORDS } from '../data/portfolioData';
import { HERO_STACKED_CARDS } from '../data/flowfestData';
import {
  chatCloudPointSvg,
  sunFaceSvg,
  sunSmallSvg,
} from '../data/flowfestSvgs';
import { computeSunnyFaceOffset } from '../utils/flowfestLogic';
import { BinarySeparator } from './BinarySeparator';
import { WavesCanvas, type WavesCanvasHandle } from './WavesCanvas';
import { SvgMarkup } from './SvgMarkup';

gsap.registerPlugin(Draggable);

interface HeroSectionProps {
  introTriggered: boolean;
  skipIntro: boolean;
  onNavigate?: (selector: string) => void;
  onOpenRecap?: () => void;
}

const DIRECTIONS = ['to-bottom', 'to-left', 'to-top', 'to-right'] as const;

const HERO_QUIPS = [
  'Dilwado.com · AICTE & MSME',
  '400K+ Subs · 13.7M+ Views',
  'BIT Mesra Web3 · 2nd Prize',
  'Chai, code, create, clutch ✦',
];

const HERO_FAN_CARDS = HERO_STACKED_CARDS.slice(0, 4).map((card, idx) => ({
  ...card,
  tag: ['Silver Button', 'BIT Mesra 2nd', 'Hackathon Win', 'Key Speaker'][idx] ?? `Frame 0${idx + 1}`,
}));

const HERO_IDENTITY_PAIRS = [
  { left: 'Engineer', right: 'Creator', label: 'Engineer ✦ Creator' },
  { left: 'Builder', right: 'Founder', label: 'Builder ✦ Founder' },
  { left: 'Code', right: 'Impact', label: 'Code ✦ Impact' },
];

const renderSplitWord = (word: string, onCharHover: (e: React.MouseEvent<HTMLSpanElement>) => void) =>
  word.split('').map((ch, idx) => (
    <span
      key={`${word}-${idx}`}
      className={`char char--${ch}`}
      onMouseEnter={onCharHover}
    >
      <span className="char__inner" data-letter={ch.toUpperCase()}>
        {ch}
      </span>
    </span>
  ));

export const HeroSection: React.FC<HeroSectionProps> = ({
  introTriggered,
  skipIntro,
  onNavigate,
  onOpenRecap,
}) => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const borderRef = useRef<HTMLDivElement | null>(null);
  const starRef = useRef<HTMLSpanElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fanDeckRef = useRef<HTMLDivElement | null>(null);
  const wavesRef = useRef<WavesCanvasHandle | null>(null);
  const isWaitingRef = useRef(true);
  const fanHoveredRef = useRef(false);

  const [quipIndex, setQuipIndex] = useState(0);
  const [fanIndex, setFanIndex] = useState(0);
  const [identityIndex, setIdentityIndex] = useState(0);
  const currentIdentity = HERO_IDENTITY_PAIRS[identityIndex];

  const cycleIdentity = () => {
    setIdentityIndex((idx) => (idx + 1) % HERO_IDENTITY_PAIRS.length);
    triggerCenterCascade();
  };
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const sparkIdRef = useRef(0);

  const triggerCharRoll = (charEl: HTMLElement) => {
    if (
      charEl.classList.contains('to-top') ||
      charEl.classList.contains('to-right') ||
      charEl.classList.contains('to-bottom') ||
      charEl.classList.contains('to-left')
    ) {
      return;
    }
    const dir = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
    charEl.classList.add(dir);
    window.setTimeout(() => {
      charEl.classList.remove(dir);
    }, 2000);
  };

  const triggerCenterCascade = () => {
    const heroEl = heroRef.current;
    const starEl = starRef.current;
    if (!heroEl || isWaitingRef.current) return;

    if (starEl) {
      gsap.fromTo(
        starEl,
        { rotation: 0, scale: 1 },
        { rotation: 180, scale: 1.25, duration: 0.45, ease: 'back.out(2)', yoyo: true, repeat: 1, clearProps: 'transform' }
      );
      const sRect = starEl.getBoundingClientRect();
      wavesRef.current?.triggerPulse(sRect.left + sRect.width * 0.5, sRect.top + sRect.height * 0.25, 1.35);
    }

    const chars = Array.from(heroEl.querySelectorAll<HTMLElement>('.char'));
    const mid = Math.floor(chars.length / 2);
    chars.forEach((ch, idx) => {
      const dist = Math.abs(idx - mid);
      window.setTimeout(() => triggerCharRoll(ch), dist * 42);
    });
  };

  const handleCharHover = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (isWaitingRef.current) return;
    triggerCharRoll(e.currentTarget);
  };

  // Intro choreography
  useEffect(() => {
    const heroEl = heroRef.current;
    const contentEl = contentRef.current;
    const borderEl = borderRef.current;
    const starEl = starRef.current;
    const stageEl = stageRef.current;
    const wavesHandle = wavesRef.current;

    if (!heroEl || !contentEl || !borderEl || !starEl || !introTriggered) return;

    const wavesEl = wavesHandle?.getRootElement();
    const lines = wavesHandle?.getLinePaths() ?? [];
    const charInners = contentEl.querySelectorAll<HTMLElement>('.char__inner');
    const separators = contentEl.querySelectorAll<HTMLElement>('.js-separator');

    if (skipIntro) {
      gsap.set(heroEl, { opacity: 1 });
      gsap.set(contentEl, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });
      gsap.set(borderEl, { scaleY: 1, y: 0 });
      gsap.set(charInners, { y: '0%' });
      if (stageEl) gsap.set(stageEl, { opacity: 1, y: 0 });
      wavesHandle?.enableInteraction();
      isWaitingRef.current = false;
      return;
    }

    const lengths = lines.map((line) => {
      const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 600;
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
      return len;
    });

    const tl = gsap.timeline();
    tl.set(heroEl, { opacity: 1 }, 0);

    if (lines.length > 0) {
      tl.to(
        lines,
        {
          strokeDashoffset: 0,
          duration: 3,
          ease: 'expo.out',
          stagger: { amount: 0.5, from: 'edges', ease: 'power3.inOut' },
          onComplete: () => {
            lines.forEach((line, idx) => {
              if (lengths[idx] > 0) {
                line.style.strokeDasharray = '';
                line.style.strokeDashoffset = '';
              }
            });
          },
        },
        0.5
      );
      tl.call(
        () => {
          wavesHandle?.enableInteraction();
        },
        undefined,
        '-=1'
      );
    } else {
      wavesHandle?.enableInteraction();
    }

    tl.to(
      borderEl,
      { scaleY: 0.025, y: -contentEl.clientHeight, duration: 1, ease: 'expo.inOut' },
      0
    );
    if (wavesEl) {
      tl.from(wavesEl, { y: '100%', duration: 1.35, ease: 'expo.out' }, 0);
    }
    tl.fromTo(
      contentEl,
      { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
      { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1, ease: 'expo.inOut' },
      1
    );
    tl.to(borderEl, { scaleY: 1, y: 0, duration: 1, ease: 'expo.inOut' }, 1);
    tl.from(starEl, { rotate: 90, duration: 2, ease: 'expo.out' }, 1.5);
    if (stageEl) {
      const edItems = stageEl.querySelectorAll<HTMLElement>('.s-hero__editorial > *');
      const fanEl = stageEl.querySelector<HTMLElement>('.s-hero__fan');
      tl.set(stageEl, { opacity: 1, y: 0 }, 1.25);
      if (edItems.length > 0) {
        tl.from(
          edItems,
          {
            y: 22,
            opacity: 0,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          1.3
        );
      }
      if (fanEl) {
        tl.from(
          fanEl,
          {
            y: 28,
            rotation: 4,
            opacity: 0,
            duration: 1.05,
            ease: 'elastic.out(1, 0.78)',
            clearProps: 'transform,opacity',
          },
          1.45
        );
      }
    }
    tl.fromTo(
      charInners,
      { y: '-100%' },
      { y: '0%', clearProps: 'transform', duration: 2, ease: 'expo.inOut', stagger: 0.02 },
      0.45
    );
    tl.from(
      separators,
      {
        y: (index: number) => (index % 2 === 0 ? '-100%' : '100%'),
        duration: 1.5,
        ease: 'expo.inOut',
      },
      0.75
    );
    tl.call(() => {
      isWaitingRef.current = false;
    });

    return () => {
      tl.kill();
    };
  }, [introTriggered, skipIntro]);

  // Ambient random kinetic 4-direction letter rolls + Hero Sunny pointer tracking + Hero Fan 3D tilt
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const faceEl = heroEl.querySelector<HTMLElement>('.s-hero__stage [data-sunny-face]');
    const fanDeckEl = heroEl.querySelector<HTMLElement>('.s-hero__fan-deck');
    const setX = faceEl ? gsap.quickTo(faceEl, 'xPercent', { duration: 0.4, ease: 'power3' }) : null;
    const setY = faceEl ? gsap.quickTo(faceEl, 'yPercent', { duration: 0.4, ease: 'power3' }) : null;
    const setTiltX = fanDeckEl ? gsap.quickTo(fanDeckEl, 'rotationY', { duration: 0.5, ease: 'power3' }) : null;
    const setTiltY = fanDeckEl ? gsap.quickTo(fanDeckEl, 'rotationX', { duration: 0.5, ease: 'power3' }) : null;

    const onMouseMove = (e: MouseEvent) => {
      if (faceEl && setX && setY) {
        const rect = faceEl.getBoundingClientRect();
        if (rect.width > 0) {
          const offset = computeSunnyFaceOffset({ x: e.clientX, y: e.clientY }, rect, 66);
          setX(offset.x);
          setY(offset.y);
        }
      }
      if (fanDeckEl && setTiltX && setTiltY) {
        const fRect = fanDeckEl.getBoundingClientRect();
        if (fRect.width > 0 && e.clientY < window.innerHeight) {
          const nx = Math.max(-1, Math.min(1, (e.clientX - (fRect.left + fRect.width * 0.5)) / 360));
          const ny = Math.max(-1, Math.min(1, (e.clientY - (fRect.top + fRect.height * 0.5)) / 360));
          setTiltX(nx * 7);
          setTiltY(-ny * 6);
        }
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const chars = Array.from(heroEl.querySelectorAll<HTMLElement>('.char'));
    if (chars.length === 0) {
      return () => window.removeEventListener('mousemove', onMouseMove);
    }

    let isVisible = true;
    let rafId = 0;

    const tick = () => {
      if (!isVisible) return;
      if (!isWaitingRef.current && Math.random() <= 0.01) {
        const activeChars = heroEl.querySelectorAll<HTMLElement>('.char');
        if (activeChars.length > 0) {
          const picked = activeChars[Math.floor(Math.random() * activeChars.length)];
          if (picked) {
            triggerCharRoll(picked);
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(tick);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );

    observer.observe(heroEl);
    rafId = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const cycleFan = (e?: React.MouseEvent | React.KeyboardEvent, direction: 1 | -1 = 1) => {
    const deck = fanDeckRef.current;
    const fRect = deck?.getBoundingClientRect();
    const px = e && 'clientX' in e && e.clientX ? e.clientX : fRect ? fRect.left + fRect.width * 0.5 : undefined;
    const py = e && 'clientY' in e && e.clientY ? e.clientY : fRect ? fRect.top + fRect.height * 0.5 : undefined;
    wavesRef.current?.triggerPulse(px, py, 1.05);

    const frontCard = deck?.querySelector<HTMLElement>('.s-hero__fan-card.is--front');
    if (frontCard) {
      gsap.fromTo(
        frontCard,
        { x: 0, rotation: 0 },
        {
          x: direction * 46,
          rotation: direction * 8,
          duration: 0.14,
          ease: 'power2.out',
          onComplete: () => {
            setFanIndex((idx) => (idx + direction + HERO_FAN_CARDS.length) % HERO_FAN_CARDS.length);
            gsap.set(frontCard, { clearProps: 'x,rotation' });
            if (deck) {
              gsap.fromTo(deck, { scale: 0.96 }, { scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.52)' });
            }
          },
        }
      );
      return;
    }
    setFanIndex((idx) => (idx + direction + HERO_FAN_CARDS.length) % HERO_FAN_CARDS.length);
  };
  const currentFanCard = HERO_FAN_CARDS[fanIndex];

  // Hero photo deck drag-flick physics + gentle ambient auto-cycle when idle
  useEffect(() => {
    const deck = fanDeckRef.current;
    if (!deck) return;

    const drag = Draggable.create(deck, {
      type: 'x',
      dragClickables: true,
      onDrag() {
        gsap.set(deck, { rotation: this.x * 0.08 });
      },
      onDragEnd() {
        const dx = this.x;
        gsap.to(deck, { x: 0, rotation: 0, duration: 0.55, ease: 'elastic.out(1, 0.6)' });
        if (Math.abs(dx) > 42) {
          cycleFan(undefined, dx > 0 ? 1 : -1);
        }
      },
    })[0];

    const autoTimer = window.setInterval(() => {
      if (!fanHoveredRef.current && !isWaitingRef.current && Math.abs(Number(gsap.getProperty(deck, 'x')) || 0) < 2) {
        cycleFan(undefined, 1);
      }
    }, 4800);

    return () => {
      drag?.kill();
      window.clearInterval(autoTimer);
    };
  }, []);

  const handleWaveCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('button, a, [role="button"]')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    wavesRef.current?.triggerPulse(e.clientX, e.clientY, 1.35);

    const id = ++sparkIdRef.current;
    setSparks((prev) => [...prev.slice(-6), { id, x, y }]);
    window.setTimeout(() => {
      setSparks((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  };

  return (
    <div ref={heroRef} id="hero" className="s-hero">
      <div className="s-hero__wave-viewport" onClick={handleWaveCanvasClick}>
        <WavesCanvas ref={wavesRef} className="s__waves" />

        <div className="s-hero__wave-hint" aria-hidden="true">
          <span className="s-hero__wave-hint-dot" />
          <span>Click waves to pulse ✦</span>
        </div>

        {sparks.map((spark) => (
          <span
            key={spark.id}
            className="s-hero__click-spark"
            style={{ left: `${spark.x}px`, top: `${spark.y}px` }}
            aria-hidden="true"
          />
        ))}

        <div ref={stageRef} className="s-hero__stage">
          {/* Vector Bezier Spline linking brutalist type & festival photo stack */}
          <svg
            className="s-hero__bezier-bridge"
            viewBox="0 0 260 110"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 10 86 C 85 18, 175 96, 248 26"
              className="s-hero__bezier-line"
            />
            <line x1="10" y1="86" x2="85" y2="18" className="s-hero__bezier-tangent" />
            <circle cx="85" cy="18" r="4" className="s-hero__bezier-handle-dot" />
            <rect x="6" y="82" width="8" height="8" className="s-hero__bezier-anchor" />
            <rect x="244" y="22" width="8" height="8" className="s-hero__bezier-anchor" />
          </svg>

          {/* Left: Unboxed Editorial Lockup + Eye-Tracking Sunny */}
          <div className="s-hero__editorial">
            <button
              type="button"
              data-hover-sun-happy=""
              className="s-hero__sunny-btn"
              onClick={(e) => {
                setQuipIndex((i) => (i + 1) % HERO_QUIPS.length);
                wavesRef.current?.triggerPulse(e.clientX, e.clientY, 1.15);
                const cloud = heroRef.current?.querySelector('.s-hero__sunny-cloud');
                if (cloud) {
                  gsap.fromTo(
                    cloud,
                    { scale: 0.9, y: 3 },
                    { scale: 1, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.55)', clearProps: 'transform' }
                  );
                }
              }}
              aria-label="Cycle Sunny mascot message"
            >
              <span className="s-hero__sunny-sun" aria-hidden="true">
                <SvgMarkup markup={sunSmallSvg} />
                <SvgMarkup markup={sunFaceSvg} />
              </span>
              <span className="s-hero__sunny-cloud">
                <SvgMarkup markup={chatCloudPointSvg} />
                <span>{HERO_QUIPS[quipIndex]}</span>
              </span>
            </button>

            <h2 className="s-hero__mix-headline">
              Engineering{' '}
              <em
                className="s-hero__kinetic-italic"
                onMouseEnter={(e) => wavesRef.current?.triggerPulse(e.clientX, e.clientY, 0.9)}
              >
                AI/ML &amp; EdTech
                <svg
                  className="s-hero__motion-underline"
                  viewBox="0 0 240 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 11 Q 62 2, 122 9 T 238 6"
                    stroke="#f3a20f"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
              <br />
              for{' '}
              <button
                type="button"
                data-hover-sun-happy=""
                className="s-hero__mix-boxed"
                onClick={(e) => {
                  wavesRef.current?.triggerPulse(e.clientX, e.clientY, 1.25);
                  onNavigate?.('#flowfest');
                }}
              >
                <span className="s-hero__select-handle is--tl" aria-hidden="true" />
                <span className="s-hero__select-handle is--tr" aria-hidden="true" />
                <span className="s-hero__select-handle is--bl" aria-hidden="true" />
                <span className="s-hero__select-handle is--br" aria-hidden="true" />
                10K+ Students
              </button>
            </h2>

            <p className="s-hero__mix-meta">
              AKASH KUMAR SINGH (MEAKASHU) · FOUNDER @ DILWADO.COM · 400K+ YOUTUBE CREATOR
            </p>

            <div className="s-hero__mix-actions">
              <button
                type="button"
                data-hover-sun-happy=""
                className="s-hero__cta-primary"
                onClick={() => onNavigate?.('#work')}
              >
                Explore Work (27) ↓
              </button>
              <button
                type="button"
                data-hover-sun-happy=""
                className="s-hero__cta-secondary"
                onClick={() => onNavigate?.('#achievements-gallery')}
              >
                Achievements Gallery (49) ↓
              </button>
              <button
                type="button"
                data-hover-sun-happy=""
                className="s-hero__cta-link"
                onClick={() => onNavigate?.('#flowfest-experience')}
              >
                Experience &amp; Stack →
              </button>
            </div>
          </div>

          {/* Right: Open Floating Draggable & Auto-Riffling Photo Stack + Orbiting Starburst */}
          <div
            className="s-hero__fan"
            onMouseEnter={() => {
              fanHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              fanHoveredRef.current = false;
            }}
          >
            <div className="s-hero__fan-aura" aria-hidden="true" />
            <img
              src="/images/asset-star.svg"
              alt=""
              width={24}
              height={24}
              className="s-hero__fan-star"
              aria-hidden="true"
            />
            <span className="s-hero__fan-sticker" aria-hidden="true">
              Drag or Click ✦
            </span>

            <div
              ref={fanDeckRef}
              data-hover-sun-happy=""
              className="s-hero__fan-deck"
              onClick={(e) => cycleFan(e, 1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  cycleFan(e, 1);
                }
              }}
              aria-label={`Cycle Akash milestone photo (${currentFanCard.tag})`}
            >
              <div className="s-hero__fan-backing" aria-hidden="true" />
              {HERO_FAN_CARDS.map((card, idx) => {
                const offset = (idx - fanIndex + HERO_FAN_CARDS.length) % HERO_FAN_CARDS.length;
                const isFront = offset === 0;
                const rot = isFront ? -2 : offset === 1 ? 5 : offset === 2 ? -6 : 7;
                const tx = offset * 7;
                const ty = offset * 4;
                const sc = Math.max(0.88, 1 - offset * 0.045);
                return (
                  <div
                    key={card.id}
                    className={`s-hero__fan-card${isFront ? ' is--front' : ''}`}
                    style={{
                      zIndex: HERO_FAN_CARDS.length - offset,
                      transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`,
                      opacity: offset === 3 ? 0.5 : 1,
                    }}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      width={420}
                      height={490}
                      className={card.fit === 'contain' ? 'is--contain' : undefined}
                      draggable={false}
                    />
                    {isFront && (
                      <span className="s-hero__fan-loc" aria-hidden="true">
                        Ranchi · India 🇮🇳
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="s-hero__fan-pill-row">
              <button type="button" className="s-hero__fan-cycle" onClick={(e) => cycleFan(e, 1)}>
                <span>↻ {String(fanIndex + 1).padStart(2, '0')}/{String(HERO_FAN_CARDS.length).padStart(2, '0')}</span>
                <span>· {currentFanCard.tag}</span>
              </button>
              <button
                type="button"
                data-hover-sun-happy=""
                className="s-hero__fan-down"
                onClick={() => onNavigate?.('#achievements-gallery')}
                aria-label="Jump to full horizontal Achievements Gallery"
                title="Horizontal Gallery ↓"
              >
                ↓
              </button>
            </div>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="s__content js-content">
        <BinarySeparator
          words={HERO_TOP_WORDS}
          variant="secondary"
          className="s__separator js-separator"
        />

        <span className="s-hero__paper-shape is--left" aria-hidden="true" />
        <span className="s-hero__paper-shape is--right" aria-hidden="true" />

        <h1 className={`s__title${introTriggered ? ' is-breathe' : ''}`} aria-label={currentIdentity.label}>
          <span className="s__title__word js-word" aria-hidden="true">
            {renderSplitWord(currentIdentity.left, handleCharHover)}
          </span>
          <button
            type="button"
            data-hover-sun-happy=""
            className="s-hero__star-emblem"
            onMouseEnter={triggerCenterCascade}
            onClick={cycleIdentity}
            title={`Click to cycle role (current: ${currentIdentity.label})`}
            aria-label={`Cycle identity role. Currently ${currentIdentity.label}`}
          >
            <span className="s-hero__star-seal" aria-hidden="true" />
            <span
              ref={starRef}
              className="s__title__asset js-star"
              aria-hidden="true"
            />
          </button>
          <span className="s__title__word js-word" aria-hidden="true">
            {renderSplitWord(currentIdentity.right, handleCharHover)}
          </span>
        </h1>

        <BinarySeparator
          words={DO_THINGS_WORDS}
          variant="secondary"
          className="s__separator js-separator"
        />
      </div>

      <div ref={borderRef} className="s__border js-border" aria-hidden="true" />
    </div>
  );
};
