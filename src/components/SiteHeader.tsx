import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CONSOLE_MESSAGES } from '../data/portfolioData';
import { AwLogo } from './AwLogo';

interface SiteHeaderProps {
  introTriggered: boolean;
  skipIntro: boolean;
  onNavigate: (selector: string) => void;
  onToggleContrast: () => void;
  isContrasted: boolean;
}

const GITHUB_PATH =
  "path('M10 0.3C4.64 0.3 0.3 4.64 0.3 10C0.3 14.3 3.08 17.94 6.93 19.22C7.41 19.31 7.59 19.01 7.59 18.75C7.59 18.52 7.58 17.75 7.58 16.93C5.15 17.38 4.52 16.34 4.32 15.79C4.21 15.51 3.74 14.64 3.33 14.41C2.99 14.23 2.51 13.78 3.32 13.77C4.08 13.76 4.63 14.47 4.81 14.76C5.68 16.22 7.07 15.81 7.63 15.55C7.72 14.92 7.97 14.49 8.25 14.25C6.09 14.01 3.83 13.17 3.83 9.46C3.83 8.4 4.21 7.53 4.83 6.85C4.73 6.6 4.39 5.59 4.93 4.23C4.93 4.23 5.75 3.97 7.61 5.23C8.39 5.01 9.22 4.9 10.05 4.9C10.88 4.9 11.71 5.01 12.49 5.23C14.35 3.96 15.17 4.23 15.17 4.23C15.71 5.59 15.37 6.6 15.27 6.85C15.89 7.53 16.27 8.4 16.27 9.46C16.27 13.18 14 14.01 11.83 14.25C12.18 14.55 12.49 15.13 12.49 16.03C12.49 17.32 12.48 18.36 12.48 18.75C12.48 19.01 12.66 19.32 13.15 19.22C16.99 17.94 19.77 14.29 19.77 10C19.77 4.64 15.43 0.3 10.07 0.3H10Z')";

const LINKEDIN_PATH =
  "path('M1.13025 14.9839H3.93671V4.6H1.13025V14.9839ZM2.53348 0.0161285C1.598 0.0161285 0.849609 0.764516 0.849609 1.7C0.849609 2.63548 1.598 3.38387 2.53348 3.38387C3.46896 3.38387 4.21735 2.63548 4.21735 1.7C4.21735 0.764516 3.46896 0.0161285 2.53348 0.0161285ZM8.70767 6.19032V4.6H5.90122V14.9839H8.70767V9.65161C8.70767 6.65806 12.5432 6.47097 12.5432 9.65161V14.9839H15.3496V8.62258C15.3496 3.57097 10.0174 3.75806 8.70767 6.19032Z')";

const CONTRAST_PATH =
  "path('M10.0996 20C8.71628 20 7.41628 19.7373 6.19961 19.212C4.98294 18.6867 3.92461 17.9743 3.02461 17.075C2.12461 16.1757 1.41228 15.1173 0.887611 13.9C0.362944 12.6827 0.100277 11.3827 0.0996106 10C0.098944 8.61733 0.361611 7.31733 0.887611 6.1C1.41361 4.88267 2.12594 3.82433 3.02461 2.925C3.92328 2.02567 4.98161 1.31333 6.19961 0.788C7.41761 0.262667 8.71761 0 10.0996 0C11.4816 0 12.7816 0.262667 13.9996 0.788C15.2176 1.31333 16.2759 2.02567 17.1746 2.925C18.0733 3.82433 18.7859 4.88267 19.3126 6.1C19.8393 7.31733 20.1016 8.61733 20.0996 10C20.0976 11.3827 19.8349 12.6827 19.3116 13.9C18.7883 15.1173 18.0759 16.1757 17.1746 17.075C16.2733 17.9743 15.2149 18.687 13.9996 19.213C12.7843 19.739 11.4843 20.0013 10.0996 20ZM11.0996 17.925C13.0829 17.675 14.7456 16.804 16.0876 15.312C17.4296 13.82 18.1003 12.0493 18.0996 10C18.0989 7.95067 17.4279 6.18 16.0866 4.688C14.7453 3.196 13.0829 2.325 11.0996 2.075V17.925Z')";

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#achievements-gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  introTriggered,
  skipIntro,
  onNavigate,
  onToggleContrast,
  isContrasted,
}) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const consoleRef = useRef<HTMLDivElement | null>(null);
  const canWriteRef = useRef(false);
  const [activeHref, setActiveHref] = React.useState<string>('#about');

  useEffect(() => {
    const updateActiveNav = () => {
      const midY = window.innerHeight * 0.45;
      let matched = '';
      for (const item of NAV_ITEMS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY) {
          matched = item.href;
        }
      }
      setActiveHref(matched || (window.scrollY > window.innerHeight * 0.6 ? '#about' : ''));
    };

    updateActiveNav();
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || !introTriggered) return;

    const qrCode = el.querySelector<HTMLElement>('.js-qr-code');

    if (skipIntro) {
      gsap.set(el, { opacity: 1, y: 0 });
      if (qrCode) {
        qrCode.style.setProperty('--bg-p', '100%');
      }
      canWriteRef.current = true;
      return;
    }

    const logo = el.querySelector('.js-logo');
    const menuItems = el.querySelectorAll('.js-menu-item');
    const targets = [logo, ...Array.from(menuItems)].filter(Boolean);

    const tl = gsap.timeline();
    tl.set(el, { opacity: 1 });
    tl.from(el, { y: '-100%', duration: 1.5, ease: 'expo.inOut' }, 1);
    tl.from(targets, { y: '-100%', duration: 1.5, ease: 'expo.out', stagger: 0.1 }, 1.5);
    if (qrCode) {
      tl.fromTo(qrCode, { '--bg-p': '0%' }, { '--bg-p': '100%', duration: 1.5, ease: 'expo.out' }, 1.75);
    }
    tl.call(
      () => {
        canWriteRef.current = true;
      },
      undefined,
      1.5
    );

    return () => {
      tl.kill();
    };
  }, [introTriggered, skipIntro]);

  useEffect(() => {
    const headerEl = headerRef.current;
    const consoleEl = consoleRef.current;
    if (!headerEl || !consoleEl) return;

    let message = '';
    let lastMessage = '';
    let messageLineBreak = false;
    let lastTypeTime = 0;
    let writeDelay = 0;
    let isVisible = true;
    let rafId = 0;

    const getRandomMessage = (): string => {
      let picked = CONSOLE_MESSAGES[Math.floor(Math.random() * CONSOLE_MESSAGES.length)];
      if (picked === lastMessage) {
        picked = CONSOLE_MESSAGES[(CONSOLE_MESSAGES.indexOf(picked) + 1) % CONSOLE_MESSAGES.length];
      }
      lastMessage = picked;
      return picked;
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      if (canWriteRef.current && now - lastTypeTime >= writeDelay) {
        if (message === '') {
          message = getRandomMessage();
          writeDelay = 2000;
        } else {
          if (message === lastMessage || messageLineBreak) {
            consoleEl.textContent = (consoleEl.textContent || '') + '\n';
          }
          const ch = message.charAt(0);
          message = message.substring(1);
          if (ch === ',' || ch === ' ') {
            writeDelay = 100;
          } else if (ch === '…' || ch === '.') {
            writeDelay = 400;
          } else {
            writeDelay = 20;
          }
          consoleEl.textContent = (consoleEl.textContent || '') + ch;
          messageLineBreak = ch === '…';
        }
        const lines = (consoleEl.textContent || '').split('\n').slice(-5);
        consoleEl.textContent = lines.join('\n');
        lastTypeTime = now;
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

    observer.observe(headerEl);
    rafId = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (selector: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(selector);
  };

  return (
    <header id="top" ref={headerRef} className="site-head">
      <div className="site-head__container">
        <div className="sb-logo">
          <a href="#top" onClick={handleNavClick('#top')} aria-label="Akash Kumar Singh — Home">
            <AwLogo className="js-logo" />
            <span className="u-sr-only">Akash Kumar Singh</span>
          </a>
        </div>

        <div className="sb-console" role="presentation">
          <div ref={consoleRef} className="sb-console__inner js-console" />
        </div>

        <nav className="sb-menu" aria-label="Main navigation">
          <ul className="sb__list">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.href}
                className={`sb__item js-menu-item${item.href === '#achievements-gallery' ? ' sb__item--fest' : ''}`}
              >
                <a
                  href={item.href}
                  className={`js-menu-link${activeHref === item.href ? ' is-active' : ''}`}
                  onClick={handleNavClick(item.href)}
                >
                  <span className="sb__text">
                    {item.href === '#achievements-gallery' && <span className="sb__sun-dot" aria-hidden="true" />}
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="sb-socials" aria-label="Social profiles">
          <li className="sb__item">
            <a
              href="https://github.com/akashkumarsinghranchi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Akash Kumar Singh on GitHub"
            >
              <span
                className="sb__icon sb__icon--codepen"
                style={{ '--path': GITHUB_PATH } as React.CSSProperties}
              />
              <span className="u-sr-only">Akash Kumar Singh on GitHub</span>
            </a>
          </li>
          <li className="sb__item">
            <a
              href="https://www.linkedin.com/in/akash-kumar-singh-883377273/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Akash Kumar Singh on LinkedIn"
            >
              <span
                className="sb__icon sb__icon--linkedin"
                style={{ '--path': LINKEDIN_PATH } as React.CSSProperties}
              />
              <span className="u-sr-only">Akash Kumar Singh on LinkedIn</span>
            </a>
          </li>
        </ul>

        <button
          className="sb-contrast js-contrast"
          type="button"
          onClick={onToggleContrast}
          aria-pressed={isContrasted}
          aria-label="Change contrast"
        >
          <span
            className="sb__icon"
            style={{ '--path': CONTRAST_PATH } as React.CSSProperties}
          />
          <span className="u-sr-only">Change contrast</span>
        </button>

        <aside className="sb-availability">
          <p>
            <span className="sb__line">
              <span className="sb__text">Coding from Ranchi, India.</span>
            </span>
            <span className="sb__line">
              <span className="sb__text">SWE · AI/ML · Dilwado → </span>
              <a
                href="/akash_kumar_singh_cv_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="sb__link"
              >
                2026 CV ↗
              </a>
            </span>
          </p>
        </aside>

        <a
          href="mailto:meakash22dotin@gmail.com"
          className="sb-qr-code js-qr-code"
          title="Contact Akash Kumar Singh — meakash22dotin@gmail.com"
          aria-label="Email Akash Kumar Singh"
        >
          <img
            src="/assets/akash/profile.jpg"
            alt="Akash Kumar Singh"
            width={72}
            height={72}
            style={{ objectFit: 'cover', borderRadius: '0.35rem' }}
          />
        </a>
      </div>

      <nav className="sb-mobile-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`sb-mobile-nav__link${activeHref === item.href ? ' is-active' : ''}`}
            onClick={handleNavClick(item.href)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
