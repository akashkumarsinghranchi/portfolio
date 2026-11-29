import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DO_THINGS_WORDS, FLOWFEST_BANNER_WORDS } from './data/portfolioData';
import { SiteIntro } from './components/SiteIntro';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BinarySeparator } from './components/BinarySeparator';
import { FlowFestShowcaseTop } from './components/FlowFestShowcaseTop';
import { WorkSection } from './components/WorkSection';
import { HorizontalGallerySection } from './components/HorizontalGallerySection';
import { FlowFestSection } from './components/FlowFestSection';
import { MyWaySection } from './components/MyWaySection';
import { CtaSection } from './components/CtaSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteScrollbar } from './components/SiteScrollbar';
import { RecapModal } from './components/RecapModal';
import { SunnyFixed } from './components/SunnyFixed';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const skipIntro = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  }, []);

  const [introTriggered, setIntroTriggered] = useState(skipIntro);
  const [introCompleted, setIntroCompleted] = useState(skipIntro);
  const [isContrasted, setIsContrasted] = useState(false);
  const [isRecapOpen, setIsRecapOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contrastMaskRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const contrastAnimatingRef = useRef(false);

  // Initialize Lenis smooth scroll synced with GSAP ticker & ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Keep ScrollTrigger synced whenever dynamic sections resize (Work height, FAQ accordion, image loads)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let timer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 140);
    };

    const observer = new ResizeObserver(scheduleRefresh);
    observer.observe(wrapper);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Show outer dark border mount once intro completes
  useEffect(() => {
    if (introCompleted && mountRef.current) {
      mountRef.current.style.opacity = '1';
      ScrollTrigger.refresh();
    }
  }, [introCompleted]);

  const handleIntroTrigger = useCallback(() => {
    setIntroTriggered(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroCompleted(true);
  }, []);

  const handleOpenRecap = useCallback(() => {
    setIsRecapOpen(true);
    lenisRef.current?.stop();
  }, []);

  const handleCloseRecap = useCallback(() => {
    setIsRecapOpen(false);
    lenisRef.current?.start();
  }, []);

  const handleNavigate = useCallback((selector: string) => {
    const lenis = lenisRef.current;
    const quintEase = (t: number) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * --t * t * t * t * t;

    if (selector === '#top') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.5, easing: quintEase });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { duration: 1.5, easing: quintEase });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleScrollToY = useCallback((targetY: number) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(targetY, { immediate: true });
    } else {
      window.scrollTo(0, targetY);
    }
  }, []);

  const handleToggleContrast = useCallback(() => {
    if (contrastAnimatingRef.current) return;
    const maskEl = contrastMaskRef.current;
    const currentlyContrasted = document.documentElement.classList.contains('theme-contrasted');

    if (!maskEl) {
      document.documentElement.classList.toggle('theme-contrasted', !currentlyContrasted);
      setIsContrasted(!currentlyContrasted);
      return;
    }

    contrastAnimatingRef.current = true;
    const fromX = currentlyContrasted ? '-100%' : '0%';
    const toX = currentlyContrasted ? '0%' : '-100%';

    if (!currentlyContrasted) {
      document.documentElement.classList.add('theme-contrasted');
      setIsContrasted(true);
    }

    gsap.fromTo(
      maskEl,
      { x: fromX },
      {
        x: toX,
        duration: 1,
        ease: 'expo.inOut',
        onComplete: () => {
          maskEl.style.transform = '';
          if (currentlyContrasted) {
            document.documentElement.classList.remove('theme-contrasted');
            setIsContrasted(false);
          } else {
            document.documentElement.classList.add('theme-contrasted');
            setIsContrasted(true);
          }
          contrastAnimatingRef.current = false;
        },
      }
    );
  }, []);

  return (
    <>
      <div ref={wrapperRef} className="site-wrapper js-site-wrapper">
        <SiteHeader
          introTriggered={introTriggered}
          skipIntro={skipIntro}
          onNavigate={handleNavigate}
          onToggleContrast={handleToggleContrast}
          isContrasted={isContrasted}
        />

        <main>
          <HeroSection
            introTriggered={introTriggered}
            skipIntro={skipIntro}
            onNavigate={handleNavigate}
            onOpenRecap={handleOpenRecap}
          />
          <AboutSection onNavigate={handleNavigate} onOpenRecap={handleOpenRecap} />
          <BinarySeparator words={FLOWFEST_BANNER_WORDS} variant="secondary" accent="flowfest" />
          <FlowFestShowcaseTop
            onOpenRecap={handleOpenRecap}
            onNavigate={handleNavigate}
          />
          <BinarySeparator words={DO_THINGS_WORDS} variant="secondary" />
          <WorkSection isContrasted={isContrasted} onNavigate={handleNavigate} />
          <HorizontalGallerySection />
          <BinarySeparator words={['400K', 'Subs', '49', 'Wins']} variant="secondary" accent="flowfest" />
          <FlowFestSection onOpenRecap={handleOpenRecap} />
          <BinarySeparator words={DO_THINGS_WORDS} variant="secondary" />
          <MyWaySection />
          <CtaSection onOpenRecap={handleOpenRecap} />
        </main>

        <SiteFooter
          onScrollToTop={() => handleNavigate('#top')}
          onNavigate={handleNavigate}
        />
      </div>

      {!introCompleted && (
        <SiteIntro
          skipIntro={skipIntro}
          onIntroTrigger={handleIntroTrigger}
          onIntroComplete={handleIntroComplete}
        />
      )}

      <SunnyFixed onNavigate={handleNavigate} />
      <RecapModal isOpen={isRecapOpen} onClose={handleCloseRecap} />

      <div ref={mountRef} className="site-mount js-mount" aria-hidden="true" />
      <div ref={contrastMaskRef} className="site-contrast-mask js-contrast-mask" aria-hidden="true" />
      <SiteScrollbar onScrollTo={handleScrollToY} />
    </>
  );
}
