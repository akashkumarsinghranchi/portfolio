import React, { useEffect, useRef } from 'react';
import { computeScrollbarMetrics } from '../utils/motionMath';

interface SiteScrollbarProps {
  onScrollTo: (targetY: number) => void;
}

export const SiteScrollbar: React.FC<SiteScrollbarProps> = ({ onScrollTo }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    const thumb = thumbRef.current;
    if (!el || !thumb) return;

    let isDragging = false;
    let dragStartY = 0;
    let dragStartProgress = 0;

    const updateScrollbar = () => {
      const vh = window.innerHeight;
      const sh = document.documentElement.scrollHeight;
      const { thumbHeight, thumbTop } = computeScrollbarMetrics(window.scrollY, vh, sh);
      el.style.setProperty('--scrollbar-height', `${thumbHeight}px`);
      el.style.setProperty('--scrollbar-top', `${thumbTop}px`);
    };

    const getClientY = (e: MouseEvent | TouchEvent): number => {
      if ('touches' in e && e.touches.length > 0) {
        return e.touches[0].clientY;
      }
      return (e as MouseEvent).clientY;
    };

    const onDragStart = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      dragStartY = getClientY(e);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      dragStartProgress = window.scrollY / maxScroll;
      el.classList.add('is-dragging');
      e.preventDefault();
    };

    const onDragMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientY = getClientY(e);
      const deltaProgress = (clientY - dragStartY) / Math.max(1, window.innerHeight);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const nextScroll = Math.min(maxScroll, Math.max(0, (dragStartProgress + deltaProgress) * maxScroll));
      onScrollTo(nextScroll);
      e.preventDefault();
    };

    const onDragEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      el.classList.remove('is-dragging');
    };

    updateScrollbar();
    window.addEventListener('scroll', updateScrollbar, { passive: true });
    window.addEventListener('resize', updateScrollbar, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollbar);
    resizeObserver.observe(document.body);

    thumb.addEventListener('mousedown', onDragStart, { passive: false });
    thumb.addEventListener('touchstart', onDragStart, { passive: false });
    document.addEventListener('mousemove', onDragMove, { passive: false });
    document.addEventListener('touchmove', onDragMove, { passive: false });
    document.addEventListener('mouseup', onDragEnd);
    document.addEventListener('touchend', onDragEnd);

    return () => {
      window.removeEventListener('scroll', updateScrollbar);
      window.removeEventListener('resize', updateScrollbar);
      resizeObserver.disconnect();
      thumb.removeEventListener('mousedown', onDragStart);
      thumb.removeEventListener('touchstart', onDragStart);
      document.removeEventListener('mousemove', onDragMove);
      document.removeEventListener('touchmove', onDragMove);
      document.removeEventListener('mouseup', onDragEnd);
      document.removeEventListener('touchend', onDragEnd);
    };
  }, [onScrollTo]);

  return (
    <div ref={rootRef} className="site-scrollbar" aria-hidden="true">
      <div className="site-scrollbar__track" />
      <div ref={thumbRef} className="site-scrollbar__thumb js-thumb" />
    </div>
  );
};
