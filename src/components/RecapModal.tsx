import React, { useEffect } from 'react';

interface RecapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const YOUTUBE_CHANNELS = [
  {
    name: 'Titanium Legends',
    category: 'Gaming · Walkthroughs',
    subs: '370K+ Subs',
    desc: 'Flagship channel, 5K+ Discord community & YouTube Silver Play Button.',
    url: 'https://www.youtube.com/@TitaniumLegends',
    accent: '#2ec4b6',
  },
  {
    name: 'Titanium Ji Technical',
    category: 'Tech & Coding Tutorials',
    subs: '30K+ Subs',
    desc: 'Developer guides, AI/ML experiments, Full-Stack & Prompt Engineering.',
    url: 'https://www.youtube.com/@titaniumjitechnical',
    accent: '#f3a20f',
  },
  {
    name: 'Titanium OP',
    category: 'Shorts & Comedy',
    subs: '15K+ Subs',
    desc: 'Short-form viral storytelling alongside ₹31K prize-winning reel craft.',
    url: 'https://www.youtube.com/@titaniumop',
    accent: '#f489a3',
  },
  {
    name: 'Fact It',
    category: 'Facts & Curiosity',
    subs: '5K+ Subs',
    desc: 'Bite-sized knowledge sharing, trivia, and curiosity exploration.',
    url: 'https://www.youtube.com/@Factit2',
    accent: '#f97028',
  },
];

export const RecapModal: React.FC<RecapModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className="ff-modal"
      data-yt-modal-status={isOpen ? 'active' : 'not-active'}
      role="dialog"
      aria-modal={isOpen}
      aria-label="Akash Kumar Singh — YouTube Empire & Resume Hub"
      aria-hidden={!isOpen}
    >
      <div
        data-yt-modal-toggle="close"
        className="ff-modal__bg"
        onClick={onClose}
      />
      <div className="ff-modal__wrap">
        <div
          className="ff-modal__card"
          style={{
            background: '#f3ecd2',
            border: '2px solid #160000',
            borderRadius: '1rem',
            boxShadow: '10px 10px 0 0 #160000',
            padding: '1.75rem',
            color: '#160000',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', borderBottom: '2px solid #160000', paddingBottom: '0.85rem' }}>
            <div>
              <div style={{ font: '700 11px / 1.2 var(--font-family-fraktion)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                400K+ Subscribers · 13.7M+ Views · YouTube Partner (4 Years)
              </div>
              <h3 style={{ margin: '0.35rem 0 0', font: '700 1.65rem / 1.15 var(--font-family-editorial)' }}>
                Akash Kumar Singh — Creator &amp; Tech Hub
              </h3>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <a
                href="/akash_kumar_singh_cv_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ff-btn is--cards-btn"
              >
                <span className="ff-btn__span">Download CV (PDF) ↗</span>
              </a>
              <a
                href="/webllm-chatbot/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="ff-btn"
              >
                <span className="ff-btn__span">WebLLM AI Chat ↗</span>
              </a>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.85rem',
            }}
          >
            {YOUTUBE_CHANNELS.map((ch) => (
              <a
                key={ch.name}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.45rem',
                  padding: '0.95rem 1rem',
                  background: '#fffefb',
                  border: '2px solid #160000',
                  borderRadius: '0.7rem',
                  boxShadow: `4px 4px 0 0 ${ch.accent}, 4px 4px 0 2px #160000`,
                  textDecoration: 'none',
                  color: '#160000',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.22rem 0.55rem',
                      background: ch.accent,
                      border: '1.5px solid #160000',
                      borderRadius: '999rem',
                      font: '700 10px / 1 var(--font-family-fraktion)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                    }}
                  >
                    {ch.subs}
                  </span>
                  <div style={{ marginTop: '0.55rem', font: '700 1.05rem / 1.2 var(--font-family-editorial)' }}>
                    {ch.name} ↗
                  </div>
                  <div style={{ marginTop: '0.15rem', font: '700 10px / 1.2 var(--font-family-fraktion)', opacity: 0.72, textTransform: 'uppercase' }}>
                    {ch.category}
                  </div>
                </div>
                <p style={{ margin: 0, font: '400 0.85rem / 1.4 var(--font-family-quicksand, sans-serif)' }}>
                  {ch.desc}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        data-yt-modal-toggle="close"
        className="ff-btn ff-btn--close"
        aria-label="Close creator and resume hub"
        onClick={onClose}
      >
        <div className="ff-btn__bar" />
        <div className="ff-btn__bar is--duplicate" />
      </button>
    </div>
  );
};
