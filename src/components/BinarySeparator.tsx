import React, { useEffect, useMemo, useRef } from 'react';
import { encodeWordsToBinaryBlocks } from '../utils/motionMath';

interface BinarySeparatorProps {
  words: string[];
  variant?: 'primary' | 'secondary';
  accent?: 'default' | 'flowfest';
  className?: string;
}

export const BinarySeparator: React.FC<BinarySeparatorProps> = ({
  words,
  variant = 'primary',
  accent = 'default',
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const blocks = useMemo(() => encodeWordsToBinaryBlocks(words), [words]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const chars = Array.from(
      el.querySelectorAll<HTMLSpanElement>('.js-char:not(.a__char--blank)')
    );
    if (chars.length === 0) return;

    let isVisible = false;
    let rafId = 0;

    const tick = () => {
      if (!isVisible) return;
      for (let i = 0; i < chars.length; i++) {
        if (Math.random() < 0.05) {
          const ch = chars[i];
          const isOne = Math.random() > 0.5;
          ch.classList.toggle('a__char--1', isOne);
          ch.classList.toggle('a__char--0', !isOne);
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

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [blocks]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const chars = el.querySelectorAll<HTMLSpanElement>('.js-char:not(.a__char--blank)');
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const rect = ch.getBoundingClientRect();
      if (rect.width === 0) continue;
      const dist = Math.abs(e.clientX - (rect.left + rect.width * 0.5));
      if (dist < 75 && Math.random() < 0.35) {
        const isOne = Math.random() > 0.5;
        ch.classList.toggle('a__char--1', isOne);
        ch.classList.toggle('a__char--0', !isOne);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={`a-separator style--${variant}${accent === 'flowfest' ? ' style--flowfest' : ''} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      aria-hidden="true"
    >
      <span className="a__triangle" />
      <span className="a__binaries">
        {blocks.map((tokens, blockIndex) => (
          <React.Fragment key={blockIndex}>
            <span className="a__code js-code">
              {tokens.map((token, tokenIndex) => (
                <span
                  key={tokenIndex}
                  className={`a__char a__char--${token} js-char`}
                >
                  {token === 'blank' ? '\u00A0' : token}
                </span>
              ))}
            </span>
            <span className="a__stripes" />
          </React.Fragment>
        ))}
      </span>
      <span className="a__triangle" />
    </div>
  );
};
