import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  accordionBgDesktopSvg,
  accordionBgMobileSvg,
  accordionPlusSvg,
  cursorPointerSvg,
  playIconSvg,
  prefooterWaveSvg,
  sunFaceBigSvg,
  sunFooterSvg,
  wfSquareIconSvg,
} from '../data/flowfestSvgs';
import {
  ABOUT_LEFT_PHOTOS,
  ABOUT_RIGHT_PHOTOS,
  EXPECT_ACTIVITIES,
  FAQ_ITEMS,
  FLOWFEST_TWEETS,
  ORGANIZERS,
  SPEAKERS,
  TICKETS_URL,
} from '../data/flowfestData';
import {
  CERTIFICATIONS_RECORDS,
  DAILY_RHYTHM,
  EDUCATION_RECORDS,
  FEATURED_BLOGS,
  FULL_EXPERIENCES,
  FUN_FACTS,
  SKILL_GROUPS,
} from '../data/achievementsData';
import {
  computeSunnyFaceOffset,
  toggleAccordionIndex,
  validateNewsletterForm,
} from '../utils/flowfestLogic';
import { SvgMarkup } from './SvgMarkup';

gsap.registerPlugin(ScrollTrigger);

interface FlowFestSectionProps {
  onOpenRecap: () => void;
}

export const FlowFestSection: React.FC<FlowFestSectionProps> = ({ onOpenRecap }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const speakersGridRef = useRef<HTMLDivElement | null>(null);

  const [activeExpectId, setActiveExpectId] = useState<string | null>(null);
  const [activeTweetIdx, setActiveTweetIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<{
    image: string;
    title: string;
    subtitle?: string;
    caption?: string;
    fit?: 'cover' | 'contain';
  } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqTab, setFaqTab] = useState<'faq' | 'experience' | 'skills' | 'story'>('faq');

  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  // Body scroll lock and Escape key listener for lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxItem]);

  // ScrollTrigger rotating photo rings & rising footer sun parallax
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        root.querySelectorAll<HTMLElement>('.ff-about__tile').forEach((tile) => {
          const groups = tile.querySelectorAll<HTMLElement>('.rotate-circle__list');
          const images = tile.querySelectorAll<HTMLElement>('.rotate-circle__image');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: tile,
              start: '0% 100%',
              end: '100% 0%',
              scrub: 0,
            },
          });
          tl.fromTo(groups, { rotate: 15 }, { rotate: -15, ease: 'none' });
          tl.fromTo(images, { rotate: -15 }, { rotate: 15, ease: 'none' }, '<');
        });

        const finaleEl = root.querySelector<HTMLElement>('.ff-finale');
        const sunFooter = root.querySelector<HTMLElement>('.ff-finale .sun.is--footer');
        if (finaleEl && sunFooter) {
          gsap.fromTo(
            sunFooter,
            { yPercent: 18 },
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: finaleEl,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: true,
              },
            }
          );

          const crowdImgs = finaleEl.querySelectorAll<HTMLElement>(
            '.ff-finale__left-img, .ff-finale__right-img'
          );
          if (crowdImgs.length > 0) {
            gsap.fromTo(
              crowdImgs,
              { yPercent: 10 },
              {
                yPercent: -4,
                ease: 'none',
                scrollTrigger: {
                  trigger: finaleEl,
                  start: 'top bottom',
                  end: 'bottom bottom',
                  scrub: true,
                },
              }
            );
          }
        }

        const speakerCols = root.querySelectorAll<HTMLElement>('.speakers__col .speaker-card');
        if (speakerCols.length > 0) {
          gsap.from(speakerCols, {
            y: 36,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.speakers__row') || root,
              start: 'top 90%',
              once: true,
            },
          });
        }

        const speakersText = root.querySelector<HTMLElement>('.speakers__text');
        if (speakersText) {
          gsap.from(speakersText, {
            y: 24,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: speakersText,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const expectRows = root.querySelectorAll<HTMLElement>('.expect-item');
        if (expectRows.length > 0) {
          gsap.from(expectRows, {
            y: 22,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.expect__col-list') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const communityBlocks = root.querySelectorAll<HTMLElement>(
          '.ff-community__intro, .ff-tweets__panel'
        );
        if (communityBlocks.length > 0) {
          gsap.from(communityBlocks, {
            y: 24,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-community__grid') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const organizerCards = root.querySelectorAll<HTMLElement>('.community-card');
        if (organizerCards.length > 0) {
          gsap.from(organizerCards, {
            scale: 0.94,
            y: 22,
            duration: 0.55,
            ease: 'back.out(1.4)',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-organizers-grid') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const faqLeftBlocks = root.querySelectorAll<HTMLElement>(
          '.faq__h2, .ff-faq__photo, .ff-newsletter-card'
        );
        if (faqLeftBlocks.length > 0) {
          gsap.from(faqLeftBlocks, {
            y: 22,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.ff-faq__layout') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }

        const faqItems = root.querySelectorAll<HTMLElement>('.accordion-css__item');
        if (faqItems.length > 0) {
          gsap.from(faqItems, {
            y: 20,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: root.querySelector('.accordion-css__list') || root,
              start: 'top 92%',
              once: true,
            },
          });
        }
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Finale Sun eye-tracking & What-to-Expect pointer-responsive card tilt
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finaleFace = root.querySelector<HTMLElement>('.ff-finale [data-sunny-face]');
    const setFaceX = finaleFace ? gsap.quickTo(finaleFace, 'xPercent', { duration: 0.45, ease: 'power3' }) : null;
    const setFaceY = finaleFace ? gsap.quickTo(finaleFace, 'yPercent', { duration: 0.45, ease: 'power3' }) : null;

    const onWindowMouseMove = (e: MouseEvent) => {
      if (!finaleFace || !setFaceX || !setFaceY) return;
      const rect = finaleFace.getBoundingClientRect();
      if (rect.width === 0 || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
      const offset = computeSunnyFaceOffset({ x: e.clientX, y: e.clientY }, rect, 48);
      setFaceX(offset.x);
      setFaceY(offset.y);
    };
    window.addEventListener('mousemove', onWindowMouseMove, { passive: true });

    const expectCleanups: Array<() => void> = [];
    if (!isTouch && !reducedMotion) {
      root.querySelectorAll<HTMLElement>('.expect-item').forEach((rowEl) => {
        const cardEl = rowEl.querySelector<HTMLElement>('.expect-card');
        if (!cardEl) return;
        const baseRot = cardEl.classList.contains('is--even') ? 5 : -5;
        const setX = gsap.quickTo(cardEl, 'x', { duration: 0.35, ease: 'power3.out' });
        const setRot = gsap.quickTo(cardEl, 'rotation', { duration: 0.35, ease: 'power3.out' });

        const onMove = (e: MouseEvent) => {
          const r = rowEl.getBoundingClientRect();
          if (r.width === 0) return;
          const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
          setX(nx * 24);
          setRot(baseRot + nx * 4);
        };
        const onLeave = () => {
          setX(0);
          setRot(baseRot);
        };
        rowEl.addEventListener('mousemove', onMove, { passive: true });
        rowEl.addEventListener('mouseleave', onLeave, { passive: true });
        expectCleanups.push(() => {
          rowEl.removeEventListener('mousemove', onMove);
          rowEl.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      window.removeEventListener('mousemove', onWindowMouseMove);
      expectCleanups.forEach((fn) => fn());
    };
  }, []);

  // Sticky mouse-tracking speaker cursor badges
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const grid = speakersGridRef.current;
    if (!grid) return;

    const offsetXPct = 8;
    const offsetYPct = 40;

    interface StickyInstance {
      container: HTMLElement;
      target: HTMLElement;
      origX: number;
      origY: number;
      isInside: boolean;
      lastEvent: MouseEvent | null;
      cleanup: () => void;
    }

    const instances: StickyInstance[] = [];

    const animateInstance = (inst: StickyInstance, e: MouseEvent) => {
      const cR = inst.container.getBoundingClientRect();
      const relX = e.clientX - cR.left;
      const relY = e.clientY - cR.top;
      const tR = inst.target.getBoundingClientRect();
      const offsetXPx = (offsetXPct / 100) * tR.width;
      const offsetYPx = (offsetYPct / 100) * tR.height;

      gsap.to(inst.target, {
        x: relX - inst.origX + offsetXPx,
        y: relY - inst.origY + offsetYPx,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    grid.querySelectorAll<HTMLElement>('[data-sticky-cursor]').forEach((container) => {
      const target = container.querySelector<HTMLElement>('[data-sticky-cursor-target]');
      if (!target) return;

      gsap.set(target, { x: 0, y: 0 });
      const cR = container.getBoundingClientRect();
      const tR = target.getBoundingClientRect();

      const inst: StickyInstance = {
        container,
        target,
        origX: tR.left - cR.left,
        origY: tR.top - cR.top,
        isInside: false,
        lastEvent: null,
        cleanup: () => {},
      };

      const onEnter = (e: MouseEvent) => {
        inst.isInside = true;
        inst.lastEvent = e;
        if (gsap.getProperty(target, 'x') === 0 && gsap.getProperty(target, 'y') === 0) {
          const curC = container.getBoundingClientRect();
          const curT = target.getBoundingClientRect();
          inst.origX = curT.left - curC.left;
          inst.origY = curT.top - curC.top;
        }
        animateInstance(inst, e);
      };

      const onMove = (e: MouseEvent) => {
        inst.lastEvent = e;
        animateInstance(inst, e);
      };

      const onLeave = () => {
        inst.isInside = false;
        gsap.to(target, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      };

      container.addEventListener('mouseenter', onEnter);
      container.addEventListener('mousemove', onMove);
      container.addEventListener('mouseleave', onLeave);

      inst.cleanup = () => {
        container.removeEventListener('mouseenter', onEnter);
        container.removeEventListener('mousemove', onMove);
        container.removeEventListener('mouseleave', onLeave);
      };

      instances.push(inst);
    });

    const onScroll = () => {
      instances.forEach((inst) => {
        if (!inst.isInside || !inst.lastEvent) return;
        const rect = inst.container.getBoundingClientRect();
        const { clientX, clientY } = inst.lastEvent;
        const stillInside =
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom;
        if (!stillInside) {
          inst.isInside = false;
          gsap.to(inst.target, {
            x: 0,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto',
          });
          return;
        }
        animateInstance(inst, inst.lastEvent);
      });
    };

    const onResize = () => {
      instances.forEach((inst) => {
        const prevX = Number(gsap.getProperty(inst.target, 'x')) || 0;
        const prevY = Number(gsap.getProperty(inst.target, 'y')) || 0;
        const cR = inst.container.getBoundingClientRect();
        const tR = inst.target.getBoundingClientRect();
        inst.origX = tR.left - prevX - cR.left;
        inst.origY = tR.top - prevY - cR.top;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      instances.forEach((inst) => inst.cleanup());
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleFaqToggle = (index: number) => {
    setOpenFaqIndex((prev) => toggleAccordionIndex(prev, index, true));
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 380);
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateNewsletterForm(firstName, email);
    if (!validation.valid) {
      setFormStatus('error');
      setFormError(validation.error);
      return;
    }

    setFormStatus('submitting');
    setFormError(null);

    try {
      const existing = JSON.parse(localStorage.getItem('flowfest_subscribers') || '[]');
      existing.push({
        firstName: firstName.trim(),
        email: email.trim(),
        subscribedAt: new Date().toISOString(),
      });
      localStorage.setItem('flowfest_subscribers', JSON.stringify(existing));
    } catch {
      // Ignore storage quota restrictions
    }

    window.setTimeout(() => {
      setFormStatus('success');
      setFirstName('');
      setEmail('');
    }, 250);
  };

  return (
    <section
      id="flowfest-experience"
      ref={sectionRef}
      className="s-flowfest s-flowfest--experience"
      aria-label="Akash Kumar Singh — Content Empire, Experience, Leadership & FAQ"
    >
      {/* 1. What Is FlowFest? Rotating Dual Photo Rings */}
      <div className="ff-about">
        <div className="ff-container">
          <div className="ff-about__tile">
            <div className="rotate" aria-hidden="true">
              <div className="rotate-circle">
                <div className="rotate-circle__before" />
                <div className="rotate-circle__track" />
                <div className="rotate-circle__list">
                  {ABOUT_LEFT_PHOTOS.map((photo, idx) => (
                    <div key={idx} className="rotate-circle__item">
                      <div className="rotate-circle__image-wrap">
                        <div className="rotate-circle__image">
                          <div className="before__100" />
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            width={300}
                            className="rotate-circle__image-img"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rotate is--flipped" aria-hidden="true">
              <div className="rotate-circle">
                <div className="rotate-circle__before" />
                <div className="rotate-circle__track" />
                <div className="rotate-circle__list">
                  {ABOUT_RIGHT_PHOTOS.map((photo, idx) => (
                    <div key={idx} className="rotate-circle__item">
                      <div className="rotate-circle__image-wrap">
                        <div className="rotate-circle__image">
                          <div className="before__100" />
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            width={300}
                            className="rotate-circle__image-img"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ff-about__backdrop" aria-hidden="true">
              <span className="ff-about__ring is--outer" />
              <span className="ff-about__ring is--inner" />
            </div>

            <div className="about__tile-border" aria-hidden="true">
              <span className="about__wf-corner is--tl" />
              <span className="about__wf-corner is--tr" />
              <span className="about__wf-corner is--bl" />
              <span className="about__wf-corner is--br" />
            </div>
            <div className="about__wf-element" aria-hidden="true">
              <SvgMarkup markup={wfSquareIconSvg} />
              <span className="about__wf-element-span">What drives me?</span>
            </div>

            <div className="about__text">
              <span className="ff-about__eyebrow" aria-hidden="true">
                <i className="ff-about__eyebrow-dot" />
                Ranchi · Full-Stack &amp; Creator
              </span>
              <h3 className="about__text-h2">
                What Fuels the Code:
                <br />
                <span className="h2__boxed is--about">Build · Create · Impact</span>
              </h3>

              <div className="ff-about__pillars" aria-label="Core impact pillars">
                <div className="ff-about__pillar is--peach">
                  <span className="ff-about__pillar-num">10,000+</span>
                  <span className="ff-about__pillar-label">Students · Dilwado (AICTE)</span>
                </div>
                <div className="ff-about__pillar is--gold">
                  <span className="ff-about__pillar-num">400K+</span>
                  <span className="ff-about__pillar-label">Subs · 13.7M+ Views</span>
                </div>
                <div className="ff-about__pillar is--teal">
                  <span className="ff-about__pillar-num">300+</span>
                  <span className="ff-about__pillar-label">Mentored &amp; NGO Drives</span>
                </div>
              </div>

              <div className="about__text-small">
                <p>
                  Launched Dilwado.com during BCA 1st year, trained 200+ peers in cybersecurity,
                  and founded Aakashdeep Foundation on my birthday.
                </p>
              </div>

              <div className="ff-hero__actions">
                <button type="button" className="ff-btn is--cards-btn" onClick={onOpenRecap}>
                  <SvgMarkup markup={playIconSvg} />
                  <span className="ff-btn__span">Open Channels &amp; CV Hub</span>
                </button>
                <a
                  data-hover-sun-happy=""
                  href="/akash_kumar_singh_cv_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ff-btn"
                >
                  <span className="ff-btn__span">Download 2026 CV ↗</span>
                </a>
              </div>
            </div>

            <div className="ff-about__telemetry" aria-hidden="true">
              <span>DILWADO: AICTE &amp; MSME</span>
              <span className="ff-about__tel-sep">·</span>
              <span>VIEWS: 13.7M+</span>
              <span className="ff-about__tel-sep">·</span>
              <span>AKASH // MCA ’26</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Content Empire & Core Ventures Grid */}
      <div id="ff-speakers" className="ff-speakers">
        <div className="ff-container">
          <div ref={speakersGridRef} className="speakers__row">
            <div className="speakers__grid-lines" aria-hidden="true">
              <div className="speakers__grid-lines-group">
                <div className="speakers__grid-line" />
                <div className="speakers__grid-line" />
              </div>
              <div className="speakers__grid-lines-group is--2-col">
                <div className="speakers__grid-line" />
                <div className="speakers__grid-line" />
              </div>
              <div className="speakers__grid-lines-group is--3-col">
                <div className="speakers__grid-line" />
                <div className="speakers__grid-line" />
              </div>
            </div>

            <div className="speakers__col is--1-col">
              <div className="speakers__text">
                <h3 className="speakers__h2">
                  Channels &amp; <span className="h2__boxed is--top">Core</span>{' '}
                  <span className="h2__boxed is--bottom">Ventures</span>
                </h3>
                <p className="speakers__p">
                  Scaling <strong>Dilwado.com</strong> (AICTE &amp; MSME), <strong>4 monetized YouTube channels</strong> (400K+ subs · 13.7M+ views), and grassroots work at <strong>Aakashdeep Foundation</strong>.
                </p>
                <div className="btn__wrap">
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
            </div>

            {SPEAKERS.map((speaker) => (
              <div key={speaker.id} className={`speakers__col ${speaker.colClass}`.trim()}>
                <article data-sticky-cursor="" className="speaker-card" aria-label={speaker.name}>
                  <div className="speaker-card__tag">
                    <span className="speaker-card__tag-span">{speaker.category}</span>
                  </div>
                  <div className="speaker-card__image-wrap">
                    <div className="image-corner" aria-hidden="true" />
                    <div className="image-corner is--right-top" aria-hidden="true" />
                    <div className="image-corner is--left-bottom" aria-hidden="true" />
                    <div className="image-corner is--right-bottom" aria-hidden="true" />
                    <div className="speaker-card__image">
                      <div className="speaker-card__image-before" />
                      <img
                        src={speaker.image}
                        alt={`${speaker.name} — ${speaker.category}`}
                        loading="lazy"
                        className={`cover-image${speaker.fit === 'contain' ? ' is--contain' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="speaker-card__cursor-wrap">
                      <div data-sticky-cursor-target="" className="speakers-card__cursor">
                        <SvgMarkup markup={cursorPointerSvg} />
                        <span className="speakers-card__cursor-span">{speaker.name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="speaker-card__bio">
                    <p className="speaker-card__bio-p">
                      {speaker.bio.map((part, idx) =>
                        part.strong ? (
                          <strong key={idx}>{part.text}</strong>
                        ) : (
                          <React.Fragment key={idx}>{part.text}</React.Fragment>
                        )
                      )}
                    </p>
                    {speaker.url && (
                      <a
                        href={speaker.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="speaker-card__ext-link"
                      >
                        Open {speaker.name} ↗
                      </a>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Interactive Experience & Roles Bands */}
      <div id="ff-activities" className="ff-expect">
        <div className="ff-container">
          <div className="expect__row">
            <div className="expect__col-text">
              <span className="expect__spine-badge" aria-hidden="true">
                05 // ROLES
              </span>
              <h3 className="expect__h2">Experience</h3>
              <span className="expect__spine-star" aria-hidden="true" />
            </div>

            <div className="expect__col-list">
              {EXPECT_ACTIVITIES.map((item, idx) => {
                const isOpen = activeExpectId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-expanded={isOpen}
                    className={`expect-item${isOpen ? ' is--open' : ''}`}
                    onClick={() => setActiveExpectId((prev) => (prev === item.id ? null : item.id))}
                  >
                    <div className={`expect-item__bg ${item.bgClass}`} aria-hidden="true" />
                    <span className="expect-item__num" aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <p className="expect-item_p">{item.label}</p>
                    <span className="expect-item__plus" aria-hidden="true">
                      +
                    </span>
                    <div className={`expect-card${item.even ? ' is--even' : ''}`}>
                      <div className="expect-card__before" />
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        width={540}
                        className="cover-image is--contain"
                        referrerPolicy="no-referrer"
                      />
                      {item.roleMeta && (
                        <div className="expect-card__caption">{item.roleMeta}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Leadership Milestones + Press & Academic Proof */}
      <div id="ff-community" className="ff-community">
        <div className="ff-container">
          <div className="ff-community__grid">
            {/* Left Column: Leadership Journey */}
            <div className="ff-community__left">
              <div className="ff-community__intro">
                <h3 className="community__h2">
                  Leadership <span>Journey, </span>
                  <span className="h2__boxed is--community">School to SBU</span>
                </h3>
                <p className="ff-community__p">
                  From <strong>Class Monitor, House Prefect &amp; Deputy Head Boy</strong> at Loyola
                  Convent School to <strong>MCA Placement Coordinator</strong>, <strong>IIC Convener</strong>, and host of <strong>Tech Pragati 2026</strong>.
                </p>
              </div>

              <div className="ff-organizers-grid">
                {ORGANIZERS.map((organizer) => (
                  <div
                    key={organizer.id}
                    className="community-card"
                    onClick={() =>
                      setLightboxItem({
                        image: organizer.image,
                        title: organizer.name,
                        subtitle: organizer.institution || organizer.role,
                        caption: organizer.summary || organizer.role,
                        fit: organizer.fit || 'cover',
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxItem({
                          image: organizer.image,
                          title: organizer.name,
                          subtitle: organizer.institution || organizer.role,
                          caption: organizer.summary || organizer.role,
                          fit: organizer.fit || 'cover',
                        });
                      }
                    }}
                    aria-label={`View ${organizer.name}`}
                  >
                    <div className="community-card__photo-frame">
                      <img
                        src={organizer.image}
                        alt={`${organizer.name} — ${organizer.role || 'Akash Kumar Singh milestone'}`}
                        loading="lazy"
                        width={280}
                        className={`cover-image${organizer.fit === 'contain' ? ' is--contain' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      {organizer.year && (
                        <span className="community-card__year-stamp">’{organizer.year.slice(-2)}</span>
                      )}
                    </div>
                    <div className="community-tag">
                      <span className="community-tag__span">{organizer.name}</span>
                      {organizer.role && (
                        <span className="community-tag__role">{organizer.role}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Press & Honors Interactive Deck */}
            <div className="ff-tweets__panel">
              <div className="ff-tweets__header">
                <h3 className="ff-tweets__title">
                  Press &amp; <span className="h2__boxed is--tweets">Honors</span>
                </h3>
                <div className="ff-tweets__controls">
                  <button
                    type="button"
                    className="ff-flip-btn"
                    onClick={() => setActiveTweetIdx((i) => (i + 1) % FLOWFEST_TWEETS.length)}
                    aria-label="Flip to next press proof"
                  >
                    <span className="ff-flip-btn__text">FLIP CARD</span>
                    <span className="ff-flip-btn__icon" aria-hidden="true">↻</span>
                  </button>
                  <span className="ff-tweets__counter">
                    {String(activeTweetIdx + 1).padStart(2, '0')} / {String(FLOWFEST_TWEETS.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* 3D Stack of Press Proofs */}
              <div
                className="ff-tweets__stage"
                onClick={() => setActiveTweetIdx((i) => (i + 1) % FLOWFEST_TWEETS.length)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveTweetIdx((i) => (i + 1) % FLOWFEST_TWEETS.length);
                  }
                }}
                aria-label="Cycle press proof card"
              >
                {FLOWFEST_TWEETS.map((tweet, idx) => {
                  const offset = (idx - activeTweetIdx + FLOWFEST_TWEETS.length) % FLOWFEST_TWEETS.length;
                  const isActive = offset === 0;
                  return (
                    <div
                      key={tweet.id}
                      className={`ff-tweet-card${isActive ? ' is--active' : ''}`}
                      style={{
                        zIndex: FLOWFEST_TWEETS.length - offset,
                        transform: isActive
                          ? 'rotate(-2deg) scale(1)'
                          : `translateY(${offset * 9}px) translateX(${offset * 6}px) rotate(${offset % 2 === 0 ? 2.5 : -3}deg) scale(${Math.max(0.88, 1 - offset * 0.045)})`,
                        opacity: offset > 2 ? 0 : 1 - offset * 0.16,
                        pointerEvents: isActive ? 'auto' : 'none',
                      }}
                    >
                      <div className="tweet-card__stamp">
                        <span>{tweet.badge || '★ OFFICIAL PROOF'}</span>
                      </div>
                      <img
                        src={tweet.image}
                        alt={tweet.alt}
                        loading="lazy"
                        width={912}
                        className="cover-image is--contain"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        type="button"
                        className="tweet-card__zoom-pill"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxItem({
                            image: tweet.image,
                            title: tweet.headline || tweet.alt,
                            subtitle: tweet.publication,
                            caption: tweet.summary || tweet.alt,
                            fit: 'contain',
                          });
                        }}
                        aria-label="Enlarge document scan"
                      >
                        🔍 Inspect Scan
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Editorial Headline & Dateline Card */}
              {FLOWFEST_TWEETS[activeTweetIdx] && (
                <div className="ff-tweets__story-card">
                  <div className="ff-tweets__dateline">
                    <span className="ff-tweets__pub">
                      {FLOWFEST_TWEETS[activeTweetIdx].publication || 'Public Record'}
                    </span>
                    {FLOWFEST_TWEETS[activeTweetIdx].date && (
                      <span className="ff-tweets__date">
                        {FLOWFEST_TWEETS[activeTweetIdx].date}
                      </span>
                    )}
                  </div>
                  <h4 className="ff-tweets__headline">
                    {FLOWFEST_TWEETS[activeTweetIdx].headline || FLOWFEST_TWEETS[activeTweetIdx].alt}
                  </h4>
                  {FLOWFEST_TWEETS[activeTweetIdx].summary && (
                    <p className="ff-tweets__summary">
                      {FLOWFEST_TWEETS[activeTweetIdx].summary}
                    </p>
                  )}
                </div>
              )}

              {/* 5 Washi-Tape Selector Tabs */}
              <div className="ff-tweets__tabs" role="tablist" aria-label="Select press proof directly">
                {FLOWFEST_TWEETS.map((t, idx) => {
                  const isSelected = idx === activeTweetIdx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`ff-tweet-tab${isSelected ? ' is--selected' : ''}`}
                      onClick={() => setActiveTweetIdx(idx)}
                      aria-label={`Select ${t.headline || t.alt}`}
                    >
                      <span className="ff-tweet-tab__num">0{idx + 1}</span>
                      <span className="ff-tweet-tab__label">{t.badge || `Proof 0${idx + 1}`}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* High-Resolution Document & Photo Lightbox */}
        {lightboxItem && (
          <div
            className="ff-modal-overlay"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Document Viewer"
          >
            <div className="ff-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="ff-modal-topbar">
                <span className="ff-modal-badge">{lightboxItem.subtitle || 'Verified Proof'}</span>
                <button
                  type="button"
                  className="ff-modal-close-btn"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close dialog"
                >
                  ✕ Close (ESC)
                </button>
              </div>

              <div className="ff-modal-body">
                <div className="ff-modal-media">
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className={`ff-modal-img${lightboxItem.fit === 'contain' ? ' is--contain' : ''}`}
                  />
                </div>
                <div className="ff-modal-details">
                  <h3 className="ff-modal-title">{lightboxItem.title}</h3>
                  {lightboxItem.subtitle && (
                    <div className="ff-modal-subtitle">{lightboxItem.subtitle}</div>
                  )}
                  {lightboxItem.caption && (
                    <p className="ff-modal-caption">{lightboxItem.caption}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. FAQ Accordion & Newsletter Updates */}
      <div id="ff-faq" className="ff-faq">
        <div className="ff-container">
          <div className="ff-faq__layout">
            <div className="ff-faq__left">
              <h3 className="faq__h2">
                Stack, Education &amp; <span className="h2__boxed is--faq">Questions</span>
              </h3>

              <div className="ff-faq__photo">
                <div className="faq__image">
                  <div className="faq__image-before" />
                  <img
                    src="/assets/akash/sbu-key-speaker-2.png"
                    alt="Akash Kumar Singh speaking on startup entrepreneurship at Sarala Birla University"
                    loading="lazy"
                    width={540}
                    className="cover-image"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="ff-newsletter-card">
                <div className="ff-newsletter-card__title">Say Hello to Akash (+91 7255003131)</div>
                {formStatus === 'success' ? (
                  <div className="newsletter__message" role="status" aria-live="polite">
                    <div className="newsletter__message-p">
                      Thanks for reaching out! Email meakash22dotin@gmail.com directly or call +91 7255003131 anytime.
                    </div>
                  </div>
                ) : (
                  <form className="newsletter__form" onSubmit={handleNewsletterSubmit} noValidate>
                    <div className="newsletter__row-double">
                      <label htmlFor="ff-first-name" className="u-sr-only">
                        First Name
                      </label>
                      <input
                        id="ff-first-name"
                        className="newsletter__field"
                        maxLength={256}
                        name="name"
                        placeholder="First Name"
                        type="text"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          if (formStatus === 'error') {
                            setFormStatus('idle');
                            setFormError(null);
                          }
                        }}
                        required
                      />
                      <label htmlFor="ff-email" className="u-sr-only">
                        Email
                      </label>
                      <input
                        id="ff-email"
                        className="newsletter__field"
                        maxLength={256}
                        name="email"
                        placeholder="Email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formStatus === 'error') {
                            setFormStatus('idle');
                            setFormError(null);
                          }
                        }}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      data-hover-sun-happy=""
                      className="newsletter__submit"
                      disabled={formStatus === 'submitting'}
                    >
                      {formStatus === 'submitting' ? 'Please wait...' : 'Get updates'}
                    </button>
                  </form>
                )}

                {formStatus === 'error' && formError && (
                  <div className="newsletter__message is--error" role="alert">
                    <div className="newsletter__message-p is--error">{formError}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="ff-faq__right">
              <div className="pd-tabs" role="tablist" aria-label="Details and credentials tabs" style={{ marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={faqTab === 'faq'}
                  className={`pd-tab-btn${faqTab === 'faq' ? ' is--active' : ''}`}
                  onClick={() => setFaqTab('faq')}
                >
                  FAQ &amp; SEO (6)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={faqTab === 'experience'}
                  className={`pd-tab-btn${faqTab === 'experience' ? ' is--active' : ''}`}
                  onClick={() => setFaqTab('experience')}
                >
                  Experience ({FULL_EXPERIENCES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={faqTab === 'skills'}
                  className={`pd-tab-btn${faqTab === 'skills' ? ' is--active' : ''}`}
                  onClick={() => setFaqTab('skills')}
                >
                  Stack, Edu &amp; Certs
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={faqTab === 'story'}
                  className={`pd-tab-btn${faqTab === 'story' ? ' is--active' : ''}`}
                  onClick={() => setFaqTab('story')}
                >
                  NGO, Rhythm &amp; Blog
                </button>
              </div>

              {faqTab === 'faq' && (
                <div data-accordion-close-siblings="true" className="accordion-css">
                  <ul className="accordion-css__list">
                    {FAQ_ITEMS.map((item, idx) => {
                      const isActive = openFaqIndex === idx;
                      const panelId = `faq-panel-${item.id}`;
                      return (
                        <li
                          key={item.id}
                          data-accordion-status={isActive ? 'active' : 'not-active'}
                          className="accordion-css__item"
                        >
                          <div className="accordion-css__bg" aria-hidden="true">
                            <SvgMarkup markup={accordionBgDesktopSvg} />
                            <SvgMarkup markup={accordionBgMobileSvg} />
                          </div>

                          <div id={panelId} className="accordion-css__item-bottom">
                            <div className="accordion-css__item-bottom-wrap">
                              <div className="accordion-css__item-bottom-content">
                                <div className="accordion-css__card">
                                  {item.paragraphs.map((paragraph, pIdx) => (
                                    <p key={pIdx} className="accordion-css__item-p">
                                      {paragraph.map((part, sIdx) =>
                                        part.strong ? (
                                          <strong key={sIdx}>{part.text}</strong>
                                        ) : (
                                          <React.Fragment key={sIdx}>{part.text}</React.Fragment>
                                        )
                                      )}
                                    </p>
                                  ))}

                                  {item.hasTicketCta && (
                                    <div className="btn__wrap">
                                      <a
                                        data-hover-sun-happy=""
                                        href={TICKETS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="ff-btn"
                                      >
                                        <span className="ff-btn__span">Explore Dilwado.com ↗</span>
                                      </a>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            aria-expanded={isActive}
                            aria-controls={panelId}
                            className="accordion-css__item-top"
                            onClick={() => handleFaqToggle(idx)}
                          >
                            <h4 className="accordion-css__item-h3">
                              <strong>{item.question}</strong>
                            </h4>
                            <div className="accordion-css__item-icon" aria-hidden="true">
                              <SvgMarkup markup={accordionPlusSvg} />
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {faqTab === 'experience' && (
                <div className="pd-exp-grid is--single-col">
                  {FULL_EXPERIENCES.map((exp) => (
                    <article
                      key={exp.id}
                      className="pd-exp-card"
                      style={{ '--pd-accent': exp.accent } as React.CSSProperties}
                    >
                      <div className="pd-exp-card__media">
                        <img
                          src={exp.image}
                          alt={`${exp.title} — ${exp.company}`}
                          loading="lazy"
                          className="pd-exp-card__img"
                        />
                      </div>
                      <div className="pd-exp-card__content">
                        <div className="pd-exp-card__meta">
                          <span className="hg-card__cat" style={{ backgroundColor: exp.accent }}>
                            {exp.period}
                          </span>
                          <span className="hg-card__meta">{exp.location}</span>
                        </div>
                        <h4 className="pd-proj-card__title">{exp.title}</h4>
                        <div className="pd-proj-card__sub">{exp.company}</div>
                        <ul className="pd-proj-card__features">
                          {exp.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                        <div className="pd-tag-row">
                          {exp.tags.map((t) => (
                            <span key={t} className="pd-mini-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {faqTab === 'skills' && (
                <div className="pd-skills-edu">
                  <div className="pd-skill-cols is--compact">
                    {SKILL_GROUPS.map((grp) => (
                      <div
                        key={grp.group}
                        className="pd-skill-box"
                        style={{ '--pd-accent': grp.accent } as React.CSSProperties}
                      >
                        <div className="pd-skill-box__head" style={{ backgroundColor: grp.accent }}>
                          {grp.group}
                        </div>
                        <ul className="pd-skill-list">
                          {grp.items.map((sk) => (
                            <li key={sk.name}>
                              <span>{sk.name}</span>
                              <span className={`pd-level is--${sk.level.toLowerCase()}`}>{sk.level}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="pd-edu-certs-grid is--compact">
                    <div className="pd-box">
                      <h4 className="pd-box__title">Education Timeline</h4>
                      {EDUCATION_RECORDS.map((ed) => (
                        <div key={ed.degree} className="pd-edu-item">
                          <div className="pd-edu-item__head">
                            <strong>{ed.degree}</strong>
                            <span className="pd-status-pill">{ed.period}</span>
                          </div>
                          <div className="pd-edu-item__school">{ed.school}</div>
                          <p className="pd-edu-item__hl">{ed.highlight}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pd-box">
                      <h4 className="pd-box__title">Verified Certifications ({CERTIFICATIONS_RECORDS.length})</h4>
                      <ul className="pd-cert-list">
                        {CERTIFICATIONS_RECORDS.map((cert) => (
                          <li key={cert.title} className="pd-cert-item">
                            <div>
                              <strong>{cert.title}</strong>
                              <div className="pd-cert-issuer">{cert.issuer}</div>
                            </div>
                            <span className="pd-mini-tag">{cert.year}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {faqTab === 'story' && (
                <div className="pd-story-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="pd-box">
                    <h4 className="pd-box__title">Aakashdeep Foundation · “ज्ञान का प्रकाश हर दिशा में”</h4>
                    <p className="pd-proj-card__desc">
                      Registered non-profit launched on Akash’s birthday empowering rural communities
                      through <strong>Education</strong>, <strong>Health</strong> camps &amp;{' '}
                      <strong>Environment</strong> drives — <strong>2+ Pilot Projects · 10+ Volunteers</strong>.
                    </p>
                    <div className="pd-proj-card__links" style={{ marginTop: '0.6rem' }}>
                      <a href="https://aakashdeepfoundation.netlify.app/" target="_blank" rel="noopener noreferrer" className="pd-link-btn is--primary">
                        Visit NGO Site ↗
                      </a>
                      <a href="https://www.instagram.com/me.akashuu/" target="_blank" rel="noopener noreferrer" className="pd-link-btn">
                        Instagram (@me.akashuu) ↗
                      </a>
                      <a href="https://x.com/akatitanium" target="_blank" rel="noopener noreferrer" className="pd-link-btn">
                        X (@akatitanium) ↗
                      </a>
                    </div>
                  </div>

                  <div className="pd-box">
                    <h4 className="pd-box__title">Daily Rhythm &amp; Fun Facts</h4>
                    <div className="pd-rhythm-grid">
                      {DAILY_RHYTHM.map((r) => (
                        <div key={r.time} className="pd-rhythm-item">
                          <span className="pd-mini-tag">{r.time}</span>
                          <strong>{r.label}</strong>
                          <span>{r.detail}</span>
                        </div>
                      ))}
                    </div>
                    <ul className="pd-cert-list" style={{ marginTop: '0.85rem' }}>
                      {FUN_FACTS.map((f) => (
                        <li key={f.label} className="pd-cert-item">
                          <div>
                            <strong>{f.label}</strong>
                            <div className="pd-cert-issuer">{f.text}</div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pd-box">
                    <h4 className="pd-box__title">Selected Essays &amp; Blog Insights (45 Published)</h4>
                    <ul className="pd-blog-list">
                      {FEATURED_BLOGS.map((b) => (
                        <li key={b.title} className="pd-blog-item">
                          <div className="pd-blog-meta">
                            <span className="pd-mini-tag">{b.category}</span>
                            <span>{b.readTime}</span>
                          </div>
                          <strong>{b.title}</strong>
                          <p>{b.excerpt}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 6. Prefooter Wave Card + Rising Sun Finale */}
      <div className="ff-finale">
        <div className="ff-container">
          <div className="ff-prefooter__card">
            <div className="prefooter__wave-wrap" aria-hidden="true">
              <SvgMarkup markup={prefooterWaveSvg} />
            </div>
            <div className="prefooter__wave-wrap is--rotated" aria-hidden="true">
              <SvgMarkup markup={prefooterWaveSvg} />
            </div>

            <div className="prefooter__content">
              <span className="ff-finale__eyebrow">Daily Rhythm // 6AM Chai → Building → Valorant + Akashवाणी</span>
              <h3 className="prefooter__h2">
                “Technology that makes education accessible — one line of code at a time.”
              </h3>
              <p className="ff-finale__p">
                Open to Software Engineering, Full-Stack &amp; AI/ML roles, startup collaborations,
                and tech speaking invitations across Ranchi, India &amp; Remote Worldwide.
              </p>
              <div className="ff-hero__actions">
                <a
                  data-hover-sun-happy=""
                  href="/akash_kumar_singh_cv_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ff-btn is--cards-btn"
                >
                  <span className="ff-btn__span">Download 2026 CV (PDF) ↗</span>
                </a>
                <a
                  data-hover-sun-happy=""
                  href="/webllm-chatbot/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ff-btn"
                >
                  <span className="ff-btn__span">WebLLM AI Chat ↗</span>
                </a>
                <button type="button" className="ff-btn" onClick={onOpenRecap}>
                  <SvgMarkup markup={playIconSvg} />
                  <span className="ff-btn__span">400K+ Channels</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="ff-finale__stage">
          <img
            src="/assets/akash/tech-pragati-2026.jpg"
            alt="Hosting Tech Pragati 2026 with 1,000+ students at Sarala Birla University"
            loading="lazy"
            className="ff-finale__left-img"
            referrerPolicy="no-referrer"
          />
          <img
            src="/assets/akash/bit-hackathon-win.jpeg"
            alt="Winning 2nd Prize at BIT Mesra Web3 Hackathon"
            loading="lazy"
            className="ff-finale__right-img"
            referrerPolicy="no-referrer"
          />
          <div className="sun is--footer" aria-hidden="true">
            <SvgMarkup markup={sunFooterSvg} />
            <SvgMarkup markup={sunFaceBigSvg} />
          </div>
        </div>
      </div>
    </section>
  );
};
