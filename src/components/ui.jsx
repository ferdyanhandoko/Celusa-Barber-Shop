import React from 'react';
import Icon from './Icon.jsx';

export function ChapterMarker({ num, label, tone = 'light', className = '' }) {
  return (
    <div className={`chapter-marker chapter-marker--${tone} ${className}`.trim()}>
      <span className="comb-rule" aria-hidden="true" />
      <span className="chapter-marker__text">({num}) — {label}</span>
    </div>
  );
}

export function CombRule({ className = '' }) {
  return <span className={`comb-rule ${className}`.trim()} aria-hidden="true" />;
}

export function CtaLink({ href, children, variant = 'saffron', icon = 'arrowUpRight', className = '', cursor = 'Book', ...rest }) {
  return (
    <a href={href} className={`btn btn--${variant} ${className}`.trim()} data-cursor={cursor} {...rest}>
      <span className="btn__label">{children}</span>
      <span className="btn__coin" aria-hidden="true"><Icon name={icon} size={18} /></span>
    </a>
  );
}

export function CtaButton({ children, variant = 'saffron', icon = 'arrowRight', className = '', cursor = 'Book', type = 'button', ...rest }) {
  return (
    <button type={type} className={`btn btn--${variant} ${className}`.trim()} data-cursor={cursor} {...rest}>
      <span className="btn__label">{children}</span>
      <span className="btn__coin" aria-hidden="true"><Icon name={icon} size={18} /></span>
    </button>
  );
}

export function TextLink({ href, children, tone = 'light', className = '', ...rest }) {
  return (
    <a href={href} className={`text-link text-link--${tone} ${className}`.trim()} {...rest}>
      <span>{children}</span>
      <Icon name="arrowUpRight" size={17} />
    </a>
  );
}
