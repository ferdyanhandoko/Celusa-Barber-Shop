import React, { useId } from 'react';

/** The Celusa Ribbon — a lacquered, twisting ribbon in the brand palette. */
export default function Ribbon({ className = '', variant = 'hero' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const grad = `ribbon-grad-${uid}`;
  const sheen = `ribbon-sheen-${uid}`;
  const soft = `ribbon-soft-${uid}`;
  return (
    <svg
      className={`ribbon ribbon--${variant} ${className}`.trim()}
      viewBox="0 0 640 920"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={grad} x1="80" y1="900" x2="560" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5C0E1C" />
          <stop offset="0.2" stopColor="#7A1426" />
          <stop offset="0.38" stopColor="#E65A3F" />
          <stop offset="0.55" stopColor="#E9A93B" />
          <stop offset="0.72" stopColor="#0B4438" />
          <stop offset="0.88" stopColor="#146656" />
          <stop offset="1" stopColor="#223CA3" />
        </linearGradient>
        <linearGradient id={sheen} x1="120" y1="860" x2="520" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFDF8" stopOpacity="0" />
          <stop offset="0.3" stopColor="#FFFDF8" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#FFFDF8" stopOpacity="0.05" />
          <stop offset="0.78" stopColor="#FFFDF8" stopOpacity="0.32" />
          <stop offset="1" stopColor="#FFFDF8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={soft} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(330 480) rotate(90) scale(420 250)">
          <stop stopColor="#000" stopOpacity="0.4" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="330" cy="500" rx="250" ry="390" fill={`url(#${soft})`} />
      <g className="ribbon__body">
        <path
          d="M92 892C470 842 618 742 540 630C470 530 215 565 135 438C50 304 250 198 520 138"
          stroke={`url(#${grad})`}
          strokeWidth="104"
          strokeLinecap="round"
        />
        <path
          d="M92 892C470 842 618 742 540 630C470 530 215 565 135 438C50 304 250 198 520 138"
          stroke={`url(#${sheen})`}
          strokeWidth="28"
          strokeLinecap="round"
          transform="translate(-15 -20)"
        />
        <path
          d="M540 630C640 586 666 506 604 438C560 392 472 380 420 440C380 488 408 560 470 574C520 584 566 558 580 526"
          stroke={`url(#${grad})`}
          strokeWidth="64"
          strokeLinecap="round"
          opacity="0.96"
        />
        <path
          d="M540 630C640 586 666 506 604 438C560 392 472 380 420 440C380 488 408 560 470 574"
          stroke={`url(#${sheen})`}
          strokeWidth="16"
          strokeLinecap="round"
          transform="translate(-8 -12)"
          opacity="0.85"
        />
        <path
          d="M92 892C470 842 618 742 540 630"
          stroke="#0C0811"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
