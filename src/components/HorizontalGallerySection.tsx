import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FULL_ACHIEVEMENTS_GALLERY,
  GALLERY_CATEGORIES,
  type AchievementGalleryItem,
  type GalleryCategory,
} from '../data/achievementsData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_COLORS: Record<Exclude<GalleryCategory, 'All'>, string> = {
  Hackathons: '#f97028',
  Awards: '#f3a20f',
  Events: '#f489a3',
  Leadership: '#2ec4b6',
  Business: '#a3f0e7',
  Certifications: '#fce977',
  Work: '#ffeed6',
  Milestones: '#f489a3',
};

export const HorizontalGallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [viewMode, setViewMode] = useState<'reel' | 'grid'>('reel');
  const [scrollPct, setScrollPct] = useState(0);
  const [selectedItem, setSelectedItem] = useState<AchievementGalleryItem | null>(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? FULL_ACHIEVEMENTS_GALLERY
        : FULL_ACHIEVEMENTS_GALLERY.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      All: FULL_ACHIEVEMENTS_GALLERY.length,
      Events: 0,
      Awards: 0,
      Hackathons: 0,
      Leadership: 0,
      Business: 0,
      Work: 0,
      Certifications: 0,
      Milestones: 0,
    };
    for (const item of FULL_ACHIEVEMENTS_GALLERY) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  // Reset horizontal track scroll when category changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: 'smooth' });
    setScrollPct(0);
  }, [activeCategory]);

  // Entrance animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hg-header', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((x) => x.id === selectedItem.id);
        if (idx >= 0) {
          setSelectedItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((x) => x.id === selectedItem.id);
        if (idx >= 0) {
          setSelectedItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, filteredItems]);

  const syncProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = Math.max(1, track.scrollWidth - track.clientWidth);
    const pct = Math.min(100, Math.max(0, (track.scrollLeft / max) * 100));
    setScrollPct(Math.round(pct));
  }, []);

  const scrollByStep = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const delta = Math.max(340, Math.round(track.clientWidth * 0.75)) * dir;
    track.scrollBy({ left: delta, behavior: 'smooth' });
  };

  // Natural vertical-wheel to horizontal-scroll conversion
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || viewMode === 'grid') return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;

    const movingRight = e.deltaY > 0;
    const canScroll = movingRight ? track.scrollLeft < max - 2 : track.scrollLeft > 2;
    if (!canScroll) return;

    e.preventDefault();
    track.scrollLeft += e.deltaY * 1.15;
    syncProgress();
  };

  // Fluid mouse drag
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || viewMode === 'grid') return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.pageX - track.offsetLeft;
    dragScrollLeftRef.current = track.scrollLeft;
    track.classList.add('is--dragging');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !isDraggingRef.current || viewMode === 'grid') return;
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.35;
    if (Math.abs(walk) > 6) {
      dragMovedRef.current = true;
    }
    track.scrollLeft = dragScrollLeftRef.current - walk;
    syncProgress();
  };

  const endDrag = () => {
    isDraggingRef.current = false;
    trackRef.current?.classList.remove('is--dragging');
  };

  const activeIdx = Math.min(
    filteredItems.length,
    Math.max(1, Math.round((scrollPct / 100) * Math.max(1, filteredItems.length - 1)) + 1)
  );

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((i) => i.id === selectedItem.id)
    : -1;

  return (
    <section
      id="achievements-gallery"
      ref={sectionRef}
      className="hg-section"
      aria-label="Achievements and Certifications Archive"
    >
      <div className="hg-container">
        {/* Header Block */}
        <div className="hg-header">
          <div className="hg-title-block">
            <span className="hg-eyebrow">
              04 // HORIZONTAL ARCHIVE · ALL {FULL_ACHIEVEMENTS_GALLERY.length} VERIFIED CREDENTIALS
            </span>
            <h2 className="hg-h2">
              Achievement <span className="hg-h2__box">Vault</span>
            </h2>
            <p className="hg-sub">
              Drag horizontally or toggle grid view to explore 49 hackathon trophies, YouTube awards,
              speaking keynotes, and original certificates.
            </p>
          </div>

          <div className="hg-controls-bar">
            {/* View Mode Switcher: Reel vs Grid */}
            <div className="hg-mode-toggle" role="group" aria-label="Gallery view mode">
              <button
                type="button"
                className={`hg-mode-btn${viewMode === 'reel' ? ' is--active' : ''}`}
                onClick={() => setViewMode('reel')}
                title="Continuous horizontal stream"
              >
                ↔ Reel Stream
              </button>
              <button
                type="button"
                className={`hg-mode-btn${viewMode === 'grid' ? ' is--active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="View all cards in a grid"
              >
                ⊞ Grid Vault
              </button>
            </div>

            {/* Counter Badge with integrated visual progress line */}
            {viewMode === 'reel' && (
              <div className="hg-counter" title="Scroll progress through archive">
                <span className="hg-counter__nums">
                  {String(activeIdx).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="hg-counter__bar-track" aria-hidden="true">
                  <span
                    className="hg-counter__bar-fill"
                    style={{ width: `${Math.max(6, scrollPct)}%` }}
                  />
                </span>
              </div>
            )}

            {/* Tactile Circular Navigation Buttons */}
            {viewMode === 'reel' && (
              <div className="hg-btn-group">
                <button
                  type="button"
                  className="hg-circle-nav-btn"
                  onClick={() => scrollByStep(-1)}
                  aria-label="Scroll left"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="hg-circle-nav-btn"
                  onClick={() => scrollByStep(1)}
                  aria-label="Scroll right"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="hg-filters" role="tablist" aria-label="Filter achievements by category">
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hg-filter-pill${isActive ? ' is--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
                <span className="hg-filter-count">{categoryCounts[cat]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area: Horizontal Reel or Grid Vault */}
      {viewMode === 'reel' ? (
        <div
          ref={trackRef}
          className="hg-track"
          onScroll={syncProgress}
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
        >
          {filteredItems.map((item, idx) => {
            const accent = CATEGORY_COLORS[item.category] || '#f3a20f';
            return (
              <article
                key={item.id}
                className={`hg-card${item.highlight ? ' is--highlight' : ''}`}
                style={{ '--hg-accent': accent } as React.CSSProperties}
              >
                <div className="hg-card__top">
                  <span className="hg-card__cat" style={{ backgroundColor: accent }}>
                    {item.category}
                  </span>
                  <span className="hg-card__meta">
                    {item.year}
                    {item.location ? ` · ${item.location}` : ''}
                  </span>
                </div>

                <button
                  type="button"
                  className="hg-card__media-btn"
                  onClick={() => {
                    if (!dragMovedRef.current) {
                      setSelectedItem(item);
                    }
                  }}
                  aria-label={`Inspect ${item.title} in full resolution`}
                >
                  <div className="hg-card__media">
                    <img
                      src={item.previewImage}
                      alt={`${item.title} — ${item.category}`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className={item.isDocument ? 'hg-card__img is--doc' : 'hg-card__img'}
                    />
                    {item.type === 'pdf' && <span className="hg-card__pdf-pill">PDF CERT</span>}
                    {item.highlight && <span className="hg-card__star-pill">★ FEATURED</span>}
                  </div>
                </button>

                <div className="hg-card__body">
                  <div className="hg-card__idx">#{String(idx + 1).padStart(2, '0')}</div>
                  <h3 className="hg-card__title">{item.title}</h3>
                  <p className="hg-card__desc">{item.description}</p>
                </div>

                <div className="hg-card__foot">
                  <button
                    type="button"
                    className="hg-card__inspect"
                    onClick={() => setSelectedItem(item)}
                  >
                    Inspect Full View ⤢
                  </button>
                  {item.type === 'pdf' && (
                    <a
                      href={item.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hg-card__pdf-link"
                    >
                      Open PDF ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="hg-container">
          <div className="hg-grid">
            {filteredItems.map((item, idx) => {
              const accent = CATEGORY_COLORS[item.category] || '#f3a20f';
              return (
                <article
                  key={item.id}
                  className={`hg-card is--in-grid${item.highlight ? ' is--highlight' : ''}`}
                  style={{ '--hg-accent': accent } as React.CSSProperties}
                >
                  <div className="hg-card__top">
                    <span className="hg-card__cat" style={{ backgroundColor: accent }}>
                      {item.category}
                    </span>
                    <span className="hg-card__meta">
                      {item.year}
                      {item.location ? ` · ${item.location}` : ''}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="hg-card__media-btn"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.title}`}
                  >
                    <div className="hg-card__media">
                      <img
                        src={item.previewImage}
                        alt={`${item.title} — ${item.category}`}
                        loading="lazy"
                        decoding="async"
                        className={item.isDocument ? 'hg-card__img is--doc' : 'hg-card__img'}
                      />
                      {item.type === 'pdf' && <span className="hg-card__pdf-pill">PDF CERT</span>}
                      {item.highlight && <span className="hg-card__star-pill">★ FEATURED</span>}
                    </div>
                  </button>

                  <div className="hg-card__body">
                    <div className="hg-card__idx">#{String(idx + 1).padStart(2, '0')}</div>
                    <h3 className="hg-card__title">{item.title}</h3>
                    <p className="hg-card__desc">{item.description}</p>
                  </div>

                  <div className="hg-card__foot">
                    <button
                      type="button"
                      className="hg-card__inspect"
                      onClick={() => setSelectedItem(item)}
                    >
                      Inspect Full View ⤢
                    </button>
                    {item.type === 'pdf' && (
                      <a
                        href={item.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hg-card__pdf-link"
                      >
                        Open PDF ↗
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Resolution Lightbox Modal */}
      {selectedItem && (
        <div
          className="hg-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div className="hg-lightbox__bg" onClick={() => setSelectedItem(null)} />
          <div className="hg-lightbox__dialog">
            <div className="hg-lightbox__img-pane">
              <img
                src={selectedItem.previewImage}
                alt={selectedItem.title}
                className="hg-lightbox__img"
              />
            </div>

            <div className="hg-lightbox__info-pane">
              <div className="hg-lightbox__badges">
                <span
                  className="hg-card__cat"
                  style={{ backgroundColor: CATEGORY_COLORS[selectedItem.category] || '#f3a20f' }}
                >
                  {selectedItem.category}
                </span>
                <span className="hg-card__meta">
                  {selectedItem.year}
                  {selectedItem.location ? ` · ${selectedItem.location}` : ''}
                </span>
                <span className="hg-lightbox__verify-badge">✦ VERIFIED RECORD</span>
              </div>

              <h3 className="hg-lightbox__title">{selectedItem.title}</h3>
              <p className="hg-lightbox__desc">{selectedItem.description}</p>

              <div className="hg-lightbox__actions">
                {selectedItem.type === 'pdf' ? (
                  <a
                    href={selectedItem.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ff-btn is--cards-btn"
                  >
                    <span className="ff-btn__span">Open Original PDF Certificate ↗</span>
                  </a>
                ) : (
                  <a
                    href={selectedItem.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ff-btn"
                  >
                    <span className="ff-btn__span">Open Full Image in Tab ↗</span>
                  </a>
                )}
              </div>

              <div className="hg-lightbox__nav">
                <button
                  type="button"
                  className="hg-circle-nav-btn"
                  onClick={() => {
                    if (selectedIndex >= 0) {
                      setSelectedItem(
                        filteredItems[(selectedIndex - 1 + filteredItems.length) % filteredItems.length]
                      );
                    }
                  }}
                  aria-label="Previous card"
                >
                  ←
                </button>
                <span className="hg-counter">
                  <span className="hg-counter__nums">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                  </span>
                </span>
                <button
                  type="button"
                  className="hg-circle-nav-btn"
                  onClick={() => {
                    if (selectedIndex >= 0) {
                      setSelectedItem(filteredItems[(selectedIndex + 1) % filteredItems.length]);
                    }
                  }}
                  aria-label="Next card"
                >
                  →
                </button>
              </div>
            </div>

            <button
              type="button"
              className="hg-lightbox__close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close achievement preview"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
