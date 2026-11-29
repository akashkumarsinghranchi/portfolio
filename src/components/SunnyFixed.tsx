import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { chatCloudPointSvg, sunFaceSvg, sunSmallSvg } from '../data/flowfestSvgs';
import { computeSunnyFaceOffset } from '../utils/flowfestLogic';
import { SvgMarkup } from './SvgMarkup';

interface SunnyFixedProps {
  onNavigate: (selector: string) => void;
}

const SECTION_LABELS: Array<{ id: string; text: string }> = [
  { id: 'about', text: '10K+ Students & Awards!' },
  { id: 'flowfest', text: 'Dilwado · 400K+ YouTube!' },
  { id: 'work', text: '27 Builds in 3D Tunnel!' },
  { id: 'achievements-gallery', text: '49 Achievements ← Scroll →' },
  { id: 'flowfest-experience', text: 'Channels, Stack & FAQ!' },
  { id: 'my-way', text: 'Grab a 3D Career Memory!' },
  { id: 'contact', text: 'meakash22dotin@gmail.com →' },
];

export const SunnyFixed: React.FC<SunnyFixedProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const faceRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeLabel, setActiveLabel] = useState('Dilwado · 400K+ YouTube!');

  // Track pointer eyes across the whole site
  useEffect(() => {
    const faceHost = faceRef.current;
    if (!faceHost) return;
    const faceSvg = faceHost.querySelector<HTMLElement>('[data-sunny-face]');
    if (!faceSvg) return;

    const setX = gsap.quickTo(faceSvg, 'xPercent', { duration: 0.4, ease: 'power3' });
    const setY = gsap.quickTo(faceSvg, 'yPercent', { duration: 0.4, ease: 'power3' });

    const onMouseMove = (e: MouseEvent) => {
      const rect = faceSvg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const offset = computeSunnyFaceOffset({ x: e.clientX, y: e.clientY }, rect, 66);
      setX(offset.x);
      setY(offset.y);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Show Sunny once past the Hero and dynamically switch speech bubble per section
  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.55;
      setIsVisible(window.scrollY > threshold);

      const midY = window.innerHeight * 0.45;
      for (const item of SECTION_LABELS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          setActiveLabel(item.text);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={rootRef}
      className={`sunny-companion${isVisible ? ' is-visible' : ''}${isHovered ? ' is-hovered' : ''}`}
      aria-hidden={!isVisible}
    >
      <button
        type="button"
        className="sunny-companion__btn"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onNavigate('#flowfest')}
        aria-label="Jump to Akash Ecosystem Showcase"
      >
        <div ref={faceRef} className="sunny-companion__sun">
          <SvgMarkup markup={sunSmallSvg} />
          <SvgMarkup markup={sunFaceSvg} />
        </div>
        <div className="sunny-companion__cloud">
          <SvgMarkup markup={chatCloudPointSvg} />
          <span className="sunny-companion__text">{activeLabel}</span>
        </div>
      </button>
    </div>
  );
};
