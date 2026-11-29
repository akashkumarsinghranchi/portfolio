import React from 'react';

interface SvgMarkupProps {
  markup: string;
}

/**
 * Renders trusted, static bundled FlowFest SVG artwork without inserting an extra layout wrapper
 * (uses display: contents so CSS child/sibling selectors match the original DOM 1:1).
 */
export const SvgMarkup: React.FC<SvgMarkupProps> = ({ markup }) => {
  return <span className="svg-holder" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup }} />;
};
