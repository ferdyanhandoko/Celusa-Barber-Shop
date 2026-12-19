import React, { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { getOpenStatus } from '../lib/utils.js';

export function LiveStatus({ business, className = '', short = false }) {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const update = () => setStatus(getOpenStatus(business, new Date()));
    update();
    const id = window.setInterval(update, 60000);
    return () => window.clearInterval(id);
  }, [business]);
  const cls = status ? (status.isOpen ? (status.closingSoon ? 'is-closing' : 'is-open') : 'is-closed') : 'is-idle';
  return (
    <span className={`live-status live-status--${cls} ${className}`.trim()}>
      <span className="live-status__dot" aria-hidden="true" />
      <span>{status ? (short ? status.shortLabel : status.label) : 'By appointment · Marylebone'}</span>
    </span>
  );
}

export function Brand({ className = '' }) {
  return (
    <a href="/" className={`brand ${className}`.trim()} aria-label="Celusa — home" data-cursor="Home">
      <span className="brand__word">CELUSA</span>
      <span className="brand__dot" aria-hidden="true">✦</span>
    </a>
  );
}

export default function Header({ business, onOpenMenu, variant = 'home', onOpenSittings, sittingsCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (variant !== 'home') return undefined;
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 48);
        if (y > 220 && y > lastY + 6) setHidden(true);
        else if (y < lastY - 6 || y < 220) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  if (variant === 'booking') {
    return (
      <header className="site-header site-header--booking">
        <div className="container site-header__inner">
          <Brand />
          <div className="site-header__booking-actions">
            <a className="header-text-link" href="/" aria-label="Back to the house" data-cursor="Back"><Icon name="arrowLeft" size={17} /><span>Back to the house</span></a>
            <button type="button" className="sittings-pill" onClick={onOpenSittings} aria-label={`My sittings (${sittingsCount})`} data-cursor="View">
              <Icon name="calendar" size={17} />
              <span>My sittings</span>
              <span className="sittings-pill__count" aria-hidden="true">{sittingsCount}</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`site-header site-header--home ${scrolled ? 'is-solid' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="container site-header__inner">
        <Brand />
        <nav className="site-header__nav" aria-label="Primary">
          <a href="#ledger" data-cursor="View">The Ledger</a>
          <a href="#craft" data-cursor="View">The Craft</a>
          <a href="#lookbook" data-cursor="View">Lookbook</a>
          <a href="#barbers" data-cursor="View">The House</a>
        </nav>
        <div className="site-header__actions">
          <LiveStatus business={business} className="site-header__status" short />
          <a href="/book/" className="header-cta" data-cursor="Book">
            <span className="header-cta__long">Reserve a chair</span>
            <span className="header-cta__short">Book</span>
            <span className="header-cta__coin" aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
          </a>
          <button type="button" className="menu-trigger" onClick={onOpenMenu} aria-label="Open menu" aria-haspopup="dialog" data-cursor="Open">
            <span className="menu-trigger__text">Menu</span>
            <span className="menu-trigger__lines" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
