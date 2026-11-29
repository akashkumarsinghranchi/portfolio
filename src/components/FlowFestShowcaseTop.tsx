import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import {
  chatCloudPointSvg,
  playIconSvg,
  rainbowLeftSvg,
  rainbowRightSvg,
  rainbowVerticalSvg,
  shuffleIconSvg,
  sunFaceSvg,
  sunSmallSvg,
} from '../data/flowfestSvgs';
import {
  EVENT_DATE_LOCATION,
  HERO_STACKED_CARDS,
  TICKETS_URL,
} from '../data/flowfestData';
import {
  classifyCardDrag,
  computeSunnyFaceOffset,
  resolveFlickDirection,
} from '../utils/flowfestLogic';
import { SvgMarkup } from './SvgMarkup';

gsap.registerPlugin(ScrollTrigger, Draggable, DrawSVGPlugin);

interface FlowFestShowcaseTopProps {
  onOpenRecap: () => void;
  onNavigate?: (selector: string) => void;
}

const HERO_WORDS = [
  { text: 'Code,', accent: '#2ec4b6', tilt: '-1.5deg' },
  { text: 'startups,', accent: '#f97028', tilt: '1deg' },
  { text: 'AI craft,', accent: '#f489a3', tilt: '-1deg' },
  { text: 'real impact.', accent: '#f3a20f', tilt: '1.2deg' },
];

const SUNNY_QUIPS = [
  EVENT_DATE_LOCATION,
  'Founder & CEO @ Dilwado.com!',
  'Drag or shuffle the milestones →',
  '13.7M+ Views · 400K+ Subs',
];

const MARQUEE_REPEATS = [0, 1];

const DECK_LABELS = [
  'YouTube Silver Button (400K+)',
  'BIT Mesra Web3 — 2nd Prize Win',
  'Post-Hackathon Victory Moment',
  'Key Speaker — From Idea to Impact',
  'SBU Academic Honor — Jan 26, ’26',
  'Dilwado.com — 10,000+ Visits',
];

const MARQUEE_ORGS = [
  { label: 'Dilwado.com · AICTE', href: 'https://dilwado.com' },
  { label: 'Ministry of MSME', href: 'https://msme.gov.in' },
  { label: 'YouTube 400K+ Partner', href: 'https://www.youtube.com/@TitaniumLegends' },
  { label: 'Google Student Ambassador', href: 'https://developers.google.com/community/dsc' },
  { label: 'Sarala Birla University', href: '#ff-faq' },
  { label: 'Prabhat Khabar SEO', href: '#ff-activities' },
  { label: 'Aakashdeep Foundation', href: 'https://aakashdeepfoundation.netlify.app/' },
  { label: 'Team Airavat · SIH ’25', href: '#ff-community' },
];

export const FlowFestShowcaseTop: React.FC<FlowFestShowcaseTopProps> = ({
  onOpenRecap,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const stackListRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const flickFnRef = useRef<((dir?: 'left' | 'right') => void) | null>(null);

  const [activeCardId, setActiveCardId] = useState(HERO_STACKED_CARDS[0].id);
  const [quipIndex, setQuipIndex] = useState(0);

  const activeCardIndex = Math.max(
    0,
    HERO_STACKED_CARDS.findIndex((c) => c.id === activeCardId)
  );

  // Sunny pointer eye-tracking + DrawSVG rainbows
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const faceNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-sunny-face]'));
    const faces = faceNodes.map((el) => ({
      el,
      setX: gsap.quickTo(el, 'xPercent', { duration: 0.4, ease: 'power3' }),
      setY: gsap.quickTo(el, 'yPercent', { duration: 0.4, ease: 'power3' }),
    }));

    const onMouseMove = (e: MouseEvent) => {
      faces.forEach((face) => {
        const rect = face.el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
        const offset = computeSunnyFaceOffset({ x: e.clientX, y: e.clientY }, rect, 66);
        face.setX(offset.x);
        face.setY(offset.y);
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        const animateSectionRainbow = (
          selector: string,
          mode: 'fromStart' | 'fromEnd',
          count: number,
          triggerSelector: string
        ) => {
          const triggerNode = root.querySelector<HTMLElement>(triggerSelector);
          const paths = root.querySelectorAll<SVGPathElement>(`${selector} path`);
          if (!triggerNode || paths.length < count * 2) return;
          const draw = mode === 'fromStart' ? '0% 0%' : '100% 100%';
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: triggerNode,
              start: 'top 95%',
              end: 'top 30%',
              scrub: 0.5,
            },
          });
          for (let i = 0; i < count; i++) {
            tl.from(
              [paths[i], paths[i + count]],
              { drawSVG: draw, duration: 0.8, ease: 'power1.out' },
              i * 0.05
            );
          }
        };

        animateSectionRainbow('.rainbow-sides__right', 'fromStart', 4, '.ff-hero');
        animateSectionRainbow('.rainbow-sides__left', 'fromEnd', 4, '.ff-hero');
        animateSectionRainbow('.rainbow-vertical__1', 'fromStart', 9, '.ff-hero__deck');

        const heroWords = root.querySelectorAll<HTMLElement>('.welcome__h1 > span');
        const heroBox = root.querySelector<HTMLElement>('.welcome__h2-box');
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            y: 24,
            rotation: -3,
            duration: 0.65,
            ease: 'back.out(1.4)',
            stagger: 0.06,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-hero__copy') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }
        if (heroBox) {
          gsap.from(heroBox, {
            scale: 0.9,
            rotation: -6,
            duration: 0.65,
            delay: 0.15,
            ease: 'elastic.out(1, 0.6)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-hero__copy') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }
        const heroSubCopy = root.querySelectorAll<HTMLElement>(
          '.ff-hero__eyebrow, .ff-hero__lead, .ff-hero__actions'
        );
        if (heroSubCopy.length > 0) {
          gsap.from(heroSubCopy, {
            y: 20,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-hero__copy') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }
      }
    }, root);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      ctx.revert();
    };
  }, []);

  // Draggable & flickable stacked photo cards
  useEffect(() => {
    const container = stackContainerRef.current;
    const list = stackListRef.current;
    if (!container || !list) return;

    const easeBeforeRelease = { duration: 0.2, ease: 'power2.out' };
    const easeAfterRelease = { duration: 1, ease: 'elastic.out(1,0.75)' };
    let activeDeg = 3;
    let inactiveDeg = -3;

    let dragFirst: Draggable | undefined;
    let dragSecond: Draggable | undefined;
    let full = 460;

    const getItems = (): HTMLElement[] =>
      Array.from(list.querySelectorAll<HTMLElement>('[data-stacked-cards-item]'));

    const restack = () => {
      const items = getItems();
      items.forEach((el, idx) => {
        el.classList.remove('is--active', 'is--second');
        if (idx === 0) {
          el.style.zIndex = '3';
          el.style.transform = `rotate(${activeDeg}deg)`;
          el.style.pointerEvents = 'auto';
          el.classList.add('is--active');
          const id = el.getAttribute('data-card-id');
          if (id) setActiveCardId(id);
        } else if (idx === 1) {
          el.style.zIndex = '2';
          el.style.transform = `rotate(${inactiveDeg}deg)`;
          el.style.pointerEvents = 'none';
          el.classList.add('is--second');
        } else if (idx === 2) {
          el.style.zIndex = '1';
          el.style.transform = `rotate(${activeDeg}deg)`;
          el.style.pointerEvents = 'none';
        } else {
          el.style.zIndex = '0';
          el.style.transform = `rotate(${inactiveDeg}deg)`;
          el.style.pointerEvents = 'none';
        }
      });
    };

    const resetCycle = () => {
      list
        .querySelectorAll('[data-stacked-cards-card].is--dragging')
        .forEach((el) => el.classList.remove('is--dragging'));
      setupDraggables();
    };

    const flick = (dir?: 'left' | 'right', skipHome = false, releaseX = 0) => {
      const resolvedDir = dir ?? resolveFlickDirection(null, activeDeg);
      dragFirst?.disable();

      const items = getItems();
      const firstItem = items[0];
      if (!firstItem) return;
      const cardEl = firstItem.querySelector<HTMLElement>('[data-stacked-cards-card]');
      if (!cardEl) return;

      const exitX = resolvedDir === 'right' ? full : -full;

      if (skipHome) {
        const visualX = Number(gsap.getProperty(cardEl, 'x')) || 0;
        list.appendChild(firstItem);
        [activeDeg, inactiveDeg] = [inactiveDeg, activeDeg];
        restack();
        gsap.fromTo(
          cardEl,
          { x: visualX, rotation: 0 },
          { x: 0, rotation: 0, ...easeAfterRelease, onComplete: resetCycle }
        );
      } else {
        gsap.fromTo(
          cardEl,
          { x: releaseX, rotation: 0 },
          {
            x: exitX,
            ...easeBeforeRelease,
            onComplete() {
              gsap.set(cardEl, { x: 0, rotation: 0 });
              list.appendChild(firstItem);
              [activeDeg, inactiveDeg] = [inactiveDeg, activeDeg];
              resetCycle();
              gsap.fromTo(
                cardEl,
                { x: exitX },
                { x: 0, ...easeAfterRelease, onComplete: resetCycle }
              );
            },
          }
        );
      }
    };

    const setupDraggables = () => {
      restack();

      const items = getItems();
      const firstItem = items[0];
      const secondItem = items[1];
      const firstEl = firstItem?.querySelector<HTMLElement>('[data-stacked-cards-card]');
      const secondEl = secondItem?.querySelector<HTMLElement>('[data-stacked-cards-card]');

      if (!firstEl || !secondEl) return;

      const width = firstEl.offsetWidth || 380;
      full = width * 1.15;

      dragFirst?.kill();
      dragSecond?.kill();

      dragFirst = Draggable.create(firstEl, {
        type: 'x',
        cursor: 'inherit',
        activeCursor: 'inherit',
        onPress() {
          firstEl.classList.add('is--dragging');
        },
        onRelease() {
          firstEl.classList.remove('is--dragging');
        },
        onDrag() {
          let raw = this.x;
          if (Math.abs(raw) > full) {
            const over = Math.abs(raw) - full;
            raw = (raw > 0 ? 1 : -1) * (full + over * 0.1);
          }
          gsap.set(firstEl, { x: raw, rotation: raw * 0.045 });
          gsap.set(secondEl, { scale: 1 + Math.min(0.035, Math.abs(raw) / 1400) });
        },
        onDragEnd() {
          const x = this.x;
          const dir = resolveFlickDirection(x, activeDeg);

          this.disable();
          dragSecond?.enable();
          firstItem.style.pointerEvents = 'none';
          secondItem.style.pointerEvents = 'auto';
          gsap.to(secondEl, { scale: 1, duration: 0.3, ease: 'power2.out' });

          const outcome = classifyCardDrag(x, width);
          if (outcome === 'snap-back') {
            gsap.to(firstEl, {
              x: 0,
              rotation: 0,
              ...easeBeforeRelease,
              onComplete: resetCycle,
            });
          } else if (outcome === 'flick') {
            flick(dir, false, x);
          } else {
            flick(dir, true);
          }
        },
      })[0];

      dragSecond = Draggable.create(secondEl, {
        type: 'x',
        cursor: 'inherit',
        activeCursor: 'inherit',
        onPress() {
          secondEl.classList.add('is--dragging');
        },
        onRelease() {
          secondEl.classList.remove('is--dragging');
        },
        onDrag() {
          let raw = this.x;
          if (Math.abs(raw) > full) {
            const over = Math.abs(raw) - full;
            raw = (raw > 0 ? 1 : -1) * (full + over * 0.2);
          }
          gsap.set(secondEl, { x: raw, rotation: 0 });
        },
        onDragEnd() {
          gsap.to(secondEl, {
            x: 0,
            rotation: 0,
            ...easeBeforeRelease,
          });
        },
      })[0];

      dragFirst?.enable();
      dragSecond?.disable();
      firstItem.style.pointerEvents = 'auto';
      secondItem.style.pointerEvents = 'none';
    };

    setupDraggables();
    flickFnRef.current = () => flick();

    return () => {
      dragFirst?.kill();
      dragSecond?.kill();
      flickFnRef.current = null;
    };
  }, []);

  // Sponsor marquee speed & visibility pause
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const pixelsPerSecond = 75;
    const lists = marquee.querySelectorAll<HTMLElement>('[data-css-marquee-list]');

    const updateDurations = () => {
      lists.forEach((list) => {
        const width = list.offsetWidth || 1200;
        list.style.animationDuration = `${width / pixelsPerSecond}s`;
      });
    };

    updateDurations();
    window.addEventListener('resize', updateDurations);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          lists.forEach((list) => {
            list.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
          });
        });
      },
      { threshold: 0 }
    );

    observer.observe(marquee);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDurations);
    };
  }, []);

  const handleJump = (selector: string) => {
    if (onNavigate) {
      onNavigate(selector);
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="flowfest"
      ref={sectionRef}
      className="s-flowfest s-flowfest--top"
      aria-label="Akash Kumar Singh Ecosystem — Dilwado, YouTube & Milestones"
    >
      {/* Slim Architectural Case-Study Breadcrumb */}
      <div className="ff-topbar">
        <div className="ff-topbar__id">
          <span className="ff-topbar__dot" aria-hidden="true" />
          <span>02 // DILWADO · 400K+ YOUTUBE</span>
        </div>

        <nav className="ff-topbar__nav" aria-label="Ecosystem chapters">
          <button type="button" className="ff-topbar__link" onClick={() => handleJump('#work')}>
            Work (27) ↓
          </button>
          <button type="button" className="ff-topbar__link" onClick={() => handleJump('#achievements-gallery')}>
            Gallery (49) ↓
          </button>
          <button type="button" className="ff-topbar__link" onClick={() => handleJump('#ff-speakers')}>
            Channels (05) ↓
          </button>
          <button type="button" className="ff-topbar__link" onClick={() => handleJump('#ff-activities')}>
            Experience (05) ↓
          </button>
        </nav>

        <div className="ff-topbar__meta">{EVENT_DATE_LOCATION}</div>
      </div>

      {/* Hero Stage: Sunny + Word-Art Headline + Draggable Photo Stack */}
      <div id="ff-overview" className="ff-hero">
        <div className="ff-hero__rainbows" aria-hidden="true">
          <SvgMarkup markup={rainbowRightSvg} />
          <SvgMarkup markup={rainbowLeftSvg} />
        </div>

        <div className="ff-container">
          <div className="ff-hero__mascot-row">
            <div
              className="ff-brand-wordmark"
              aria-label="Akash Kumar Singh — Dilwado"
            >
              <span className="ff-brand-wordmark__dot" aria-hidden="true" />
              <span className="ff-brand-wordmark__text">AKASH · DILWADO</span>
            </div>

            <button
              type="button"
              className="sun-chat-combo ff-sunny-trigger"
              onClick={() => {
                setQuipIndex((i) => (i + 1) % SUNNY_QUIPS.length);
                const cloud = sectionRef.current?.querySelector('.ff-hero .chat-cloud');
                if (cloud) {
                  gsap.fromTo(
                    cloud,
                    { scale: 0.9, y: 4 },
                    { scale: 1, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.55)', clearProps: 'transform' }
                  );
                }
              }}
              aria-label="Interact with Sunny mascot"
            >
              <div className="sun" aria-hidden="true">
                <SvgMarkup markup={sunSmallSvg} />
                <SvgMarkup markup={sunFaceSvg} />
              </div>
              <div className="chat-cloud">
                <SvgMarkup markup={chatCloudPointSvg} />
                <p className="chat-cloud__p">{SUNNY_QUIPS[quipIndex]}</p>
              </div>
            </button>
          </div>

          <div className="ff-hero__grid">
            <div className="ff-hero__copy">
              <div className="ff-hero__eyebrow">
                <span className="ff-hero__eyebrow-dot" aria-hidden="true" />
                <span>Founder · Creator · AI/ML &amp; Full-Stack Engineer — Ranchi, IN</span>
              </div>

              <h2 className="welcome__h1 is--cursor-default">
                {HERO_WORDS.map((word) => (
                  <span
                    key={word.text}
                    className="welcome__sticker-word"
                    style={
                      {
                        '--word-accent': word.accent,
                        transform: `rotate(${word.tilt})`,
                      } as React.CSSProperties
                    }
                    onMouseEnter={(e) => {
                      gsap.fromTo(
                        e.currentTarget,
                        { rotation: -4, scale: 1.07, y: -3 },
                        {
                          rotation: parseFloat(word.tilt),
                          scale: 1,
                          y: 0,
                          duration: 0.55,
                          ease: 'elastic.out(1, 0.5)',
                        }
                      );
                    }}
                  >
                    <span className="sticker__sizer" aria-hidden="true">{word.text}</span>
                    <span className="sticker__layer is--shadow" aria-hidden="true">{word.text}</span>
                    <span className="sticker__layer is--ink-edge" aria-hidden="true">{word.text}</span>
                    <span className="sticker__layer is--white-rim" aria-hidden="true">{word.text}</span>
                    <span className="sticker__layer is--face">{word.text}</span>
                  </span>
                ))}
              </h2>

              <div className="welcome__h2-box-wrap">
                <div className="welcome__h2-box">
                  <span className="ff-h2-handle is--tl" aria-hidden="true" />
                  <span className="ff-h2-handle is--tr" aria-hidden="true" />
                  <span className="ff-h2-handle is--bl" aria-hidden="true" />
                  <span className="ff-h2-handle is--br" aria-hidden="true" />
                  <div className="welcome__h2">From Ranchi to 400K+.</div>
                </div>
                <span className="ff-h2-star" aria-hidden="true" />
              </div>

              <p className="ff-hero__lead">
                Founder &amp; CEO at <strong>Dilwado.com</strong> (AICTE-verified · Govt. MSME)
                serving{' '}
                <span className="ff-hero__hl is--teal">10,000+ students</span>,{' '}
                <span className="ff-hero__hl is--peach">400K+ YouTube creator (13.7M+ views)</span>,
                and{' '}
                <span className="ff-hero__hl is--rose">Google Ambassador (Top 3 Jharkhand)</span>.
              </p>

              <div className="ff-hero__actions">
                <button
                  type="button"
                  className="ff-btn is--cards-btn"
                  onClick={onOpenRecap}
                >
                  <SvgMarkup markup={playIconSvg} />
                  <span className="ff-btn__span">Channels &amp; CV Hub</span>
                </button>

                <a
                  data-hover-sun-happy=""
                  href={TICKETS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ff-btn"
                >
                  <span className="ff-btn__span">Visit Dilwado.com ↗</span>
                </a>
              </div>
            </div>

            <div className="ff-hero__deck">
              <span className="ff-deck-sticker" aria-hidden="true">
                Drag to Flick ✦
              </span>

              <div className="ff-deck-topbar">
                <span className="ff-deck-swatches" aria-hidden="true">
                  <i className="is--orange" />
                  <i className="is--gold" />
                  <i className="is--pink" />
                </span>
                <div className="ff-deck-pips" aria-hidden="true">
                  {HERO_STACKED_CARDS.map((c, idx) => (
                    <span
                      key={c.id}
                      className={`ff-deck-pip${idx === activeCardIndex ? ' is--active' : ''}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="ff-deck-next"
                  onClick={() => flickFnRef.current?.()}
                  aria-label="Flick next festival card"
                >
                  Next →
                </button>
              </div>

              <div className="rainbow-vertical__1" aria-hidden="true">
                <SvgMarkup markup={rainbowVerticalSvg} />
              </div>

              <div
                ref={stackContainerRef}
                data-stacked-cards=""
                data-active-card={activeCardId}
                className="stack-cards"
              >
                <div className="stacked-cards__collection">
                  <div className="stack-cards__before" />
                  <div ref={stackListRef} data-stacked-cards-list="" className="stack-cards__list">
                    {HERO_STACKED_CARDS.map((card) => (
                      <div
                        key={card.id}
                        data-stacked-cards-item=""
                        data-card-id={card.id}
                        className="stack-cards__item"
                      >
                        <div data-stacked-cards-card="" className="stack-cards__card">
                          <img
                            src={card.src}
                            alt={card.alt}
                            width={540}
                            className={`cover-image${card.fit === 'contain' ? ' is--contain' : ''}`}
                            referrerPolicy="no-referrer"
                            draggable={false}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="stacked-cards__controls">
                  <button
                    type="button"
                    data-stacked-cards="next"
                    className="ff-btn is--cards-btn"
                    onClick={() => flickFnRef.current?.()}
                  >
                    <SvgMarkup markup={shuffleIconSvg} />
                    <span className="ff-btn__span">Shuffle</span>
                  </button>
                  <div className="ff-deck-caption">
                    <span>{DECK_LABELS[activeCardIndex] ?? HERO_STACKED_CARDS[activeCardIndex]?.alt}</span>
                    <span className="ff-deck-caption__count">
                      {String(activeCardIndex + 1).padStart(2, '0')} /{' '}
                      {String(HERO_STACKED_CARDS.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sponsor Marquee */}
      <div
        className="logo-marquee"
        aria-label="FlowFest Sponsors"
        onMouseEnter={() => {
          marqueeRef.current
            ?.querySelectorAll<HTMLElement>('[data-css-marquee-list]')
            .forEach((el) => {
              el.style.animationPlayState = 'paused';
            });
        }}
        onMouseLeave={() => {
          marqueeRef.current
            ?.querySelectorAll<HTMLElement>('[data-css-marquee-list]')
            .forEach((el) => {
              el.style.animationPlayState = 'running';
            });
        }}
      >
        <div ref={marqueeRef} data-css-marquee="" className="marquee-css">
          {[0, 1].map((listIndex) => (
            <div
              key={listIndex}
              data-css-marquee-list=""
              className="marquee-css__list"
              aria-hidden={listIndex > 0 ? true : undefined}
            >
              {MARQUEE_REPEATS.map((i) => (
                <div key={i} className="marquee-css__item">
                  {MARQUEE_ORGS.map((org) => {
                    const isHash = org.href.startsWith('#');
                    return (
                      <React.Fragment key={`${i}-${org.label}`}>
                        <a
                          href={org.href}
                          target={isHash ? undefined : '_blank'}
                          rel={isHash ? undefined : 'noopener noreferrer'}
                          onClick={
                            isHash
                              ? (e) => {
                                e.preventDefault();
                                handleJump(org.href);
                              }
                              : undefined
                          }
                          className="marquee-css__a"
                          tabIndex={listIndex > 0 ? -1 : undefined}
                        >
                          <span className="marquee-css__pill">{org.label}</span>
                        </a>
                        <div className="marquee-css__dot" aria-hidden="true" />
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
