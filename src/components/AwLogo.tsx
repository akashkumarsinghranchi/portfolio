import React from 'react';

interface AwLogoProps {
  className?: string;
}

/* Bauhaus architectural monogram ("AK" — Akash Kumar Singh) */
export const AwLogo: React.FC<AwLogoProps> = ({ className = '' }) => (
  <svg
    className={className}
    width="280"
    height="280"
    viewBox="0 0 280 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Left 'A' architectural twin-pillar arch */}
    <path
      d="M0 0v280h39.755V166H88.245V280H128V0H0Zm39.755 39.755H88.245V126.245H39.755V39.755Z"
      fill="currentColor"
    />
    {/* Right 'K' geometric slab + angular arms */}
    <path
      d="M152 0v280h39.755V159.5L241.5 280H280L226 140 280 0h-38.5l-49.745 120.5V0H152Z"
      fill="currentColor"
    />
  </svg>
);
