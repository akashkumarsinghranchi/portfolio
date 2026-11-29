import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SiteIntroProps {
  skipIntro: boolean;
  onIntroTrigger: () => void;
  onIntroComplete: () => void;
}

export const SiteIntro: React.FC<SiteIntroProps> = ({
  skipIntro,
  onIntroTrigger,
  onIntroComplete,
}) => {
  const introRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skipIntro) {
      document.documentElement.classList.remove('is-scroll-blocked');
      onIntroTrigger();
      onIntroComplete();
      return;
    }

    const introEl = introRef.current;
    if (!introEl) return;

    document.documentElement.classList.add('is-scroll-blocked');

    const vLines = introEl.querySelectorAll('.js-logo-line-v');
    const hLines = introEl.querySelectorAll('.js-logo-line-h');
    const borderTop = introEl.querySelector('.js-border-top');
    const borderLeft = introEl.querySelector('.js-border-left');
    const borderRight = introEl.querySelector('.js-border-right');

    const tl = gsap.timeline();
    tl.set(introEl, { background: 'transparent' });
    tl.fromTo(
      vLines,
      { scaleY: 0 },
      { scaleY: 1, duration: 1, ease: 'power4.inOut', stagger: 0.15 },
      0
    );
    tl.fromTo(
      hLines,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.4, ease: 'power4.inOut', stagger: 0 },
      1
    );
    tl.set(vLines, { transformOrigin: '50% 0' });
    tl.fromTo(
      vLines,
      { scaleY: 1 },
      { scaleY: 0, duration: 1, ease: 'power4.in', immediateRender: false, stagger: 0.1 },
      2
    );
    tl.fromTo(
      hLines,
      { scaleY: 1 },
      { scaleY: 0, duration: 0.5, ease: 'power4.in', immediateRender: false, stagger: 0.1 },
      2.1
    );
    tl.from(borderTop, { scaleY: 0, duration: 3, ease: 'power3.inOut' }, 1);
    tl.from([borderLeft, borderRight], { scaleX: 0, duration: 3, ease: 'power3.inOut' }, 1);
    tl.call(
      () => {
        onIntroTrigger();
      },
      undefined,
      '-=1.85'
    );
    tl.call(
      () => {
        document.documentElement.classList.remove('is-scroll-blocked');
        onIntroComplete();
      },
      undefined,
      5
    );

    return () => {
      tl.kill();
    };
  }, [skipIntro, onIntroTrigger, onIntroComplete]);

  if (skipIntro) return null;

  return (
    <div ref={introRef} className="site-intro js-intro" aria-hidden="true">
      <div className="sb-logo js-logo">
        <div className="sb__path sb__path--v sb__path--v-1 js-logo-line-v" />
        <div className="sb__path sb__path--h sb__path--h-1 js-logo-line-h" />
        <div className="sb__path sb__path--v sb__path--v-2 js-logo-line-v" />
        <div className="sb__path sb__path--v sb__path--v-3 js-logo-line-v" />
        <div className="sb__path sb__path--h sb__path--h-2 js-logo-line-h" />
        <div className="sb__path sb__path--v sb__path--v-4 js-logo-line-v" />
        <div className="sb__path sb__path--h sb__path--h-3 js-logo-line-h" />
        <div className="sb__path sb__path--v sb__path--v-5 js-logo-line-v" />
      </div>
      <div className="site-intro__border site-intro__border--top js-border-top" />
      <div className="site-intro__border site-intro__border--left js-border-left" />
      <div className="site-intro__border site-intro__border--right js-border-right" />
    </div>
  );
};
