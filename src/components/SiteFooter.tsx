import React from 'react';
import { AwLogo } from './AwLogo';

interface SiteFooterProps {
  onScrollToTop: () => void;
  onNavigate?: (selector: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onScrollToTop, onNavigate }) => {
  const handleTopClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onScrollToTop();
  };

  const handleLinkClick = (selector: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate?.(selector);
  };

  return (
    <footer className="site-foot">
      <div className="site-foot__meta">
        <span>AKASH KUMAR SINGH</span>
        <span className="site-foot__sub">Dilwado.com · 400K+ YouTube · Ranchi, India</span>
      </div>

      <div className="site-foot__logo">
        <a href="#top" onClick={handleTopClick} aria-label="Back to top — Akash Kumar Singh">
          <AwLogo />
          <span className="u-sr-only">Akash Kumar Singh</span>
        </a>
      </div>

      <nav className="site-foot__links" aria-label="Footer navigation">
        <a href="#work" onClick={handleLinkClick('#work')}>Work</a>
        <a href="#achievements-gallery" onClick={handleLinkClick('#achievements-gallery')}>Gallery (49)</a>
        <a href="https://dilwado.com" target="_blank" rel="noopener noreferrer">Dilwado</a>
        <a href="https://github.com/akashkumarsinghranchi" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="/akash_kumar_singh_cv_2026.pdf" target="_blank" rel="noopener noreferrer">CV (PDF)</a>
        <a href="#top" onClick={handleTopClick}>Top ↑</a>
      </nav>
    </footer>
  );
};
