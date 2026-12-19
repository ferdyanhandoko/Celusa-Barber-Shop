import React from 'react';

const paths = {
  scissors: (
    <>
      <circle cx="6" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M8.2 7.8 20 19M8.2 16.2 20 5M14 12l1.5 1.5" />
    </>
  ),
  comb: (
    <>
      <path d="M4 6h16v5H4z" />
      <path d="M6 11v7M9 11v5M12 11v7M15 11v5M18 11v7" />
    </>
  ),
  razor: (
    <>
      <path d="M4 20 20 4M14 4h6v6M4 20l3-1 1-3-3 1z" />
    </>
  ),
  clipper: (
    <>
      <rect x="7" y="7" width="10" height="14" rx="2" />
      <path d="M9 7V4h6v3M9 11h6M10 17h4" />
    </>
  ),
  towel: (
    <>
      <path d="M4 8c5-2 11-2 16 0v10c-5-2-11-2-16 0z" />
      <path d="M8 9v8M12 8.5v9M16 9v8" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3z" />
      <path d="M8 13h8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
  arrowRight: <path d="M4 12h16M14 6l6 6-6 6" />,
  arrowLeft: <path d="M20 12H4M10 6l-6 6 6 6" />,
  arrowUp: <path d="M12 20V4M6 10l6-6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m4.5 12.5 5 5L20 6.5" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M8 5v14M16 5v14" />,
  menu: <path d="M4 8h16M4 16h16" />,
  sparkle: (
    <>
      <path d="M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 4c.6 2.8 2.4 4.4 5 4.6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.5z" />
      <path d="M9 9.5c.3 2.6 2.4 4.7 5 5l1-1.5-2-1-.8.8c-1-.5-1.5-1-2-2l.8-.8-1-2z" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 3.6-6 8-6s7.2 2 8 6" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C10 4 5 9 5 16c0 2 1 4 1 4s6-1 10-5c3-3 4-7 4-11z" />
      <path d="M4 20c3-5 7-8 12-10" />
    </>
  ),
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.5, title }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className}`.trim()}
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths[name] || paths.sparkle}
    </svg>
  );
}
