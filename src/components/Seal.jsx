import React, { useId } from 'react';

export default function Seal({ className = '', spin = true, label }) {
  const rawId = useId();
  const id = `seal-path-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <div className={`seal ${spin ? 'seal--spin' : ''} ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 200 200" role="presentation" focusable="false">
        <defs>
          <path id={id} d="M 100,100 m -77,0 a 77,77 0 1,1 154,0 a 77,77 0 1,1 -154,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <circle cx="100" cy="100" r="63" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <text className="seal__ring" fill="currentColor">
          <textPath href={`#${id}`} startOffset="0">
            CELUSA · GROOMING ATELIER · CUT · COLOUR · CHARACTER ·
          </textPath>
        </text>
        <text x="100" y="119" textAnchor="middle" className="seal__monogram" fill="currentColor">C</text>
        <path d="M100 55l3.2 6.8L110 65l-6.8 3.2L100 75l-3.2-6.8L90 65l6.8-3.2z" fill="currentColor" opacity="0.9" />
        {label ? <title>{label}</title> : null}
      </svg>
    </div>
  );
}
