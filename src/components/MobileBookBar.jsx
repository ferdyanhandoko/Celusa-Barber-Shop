import React, { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { findNextAvailable } from '../lib/availability.js';
import { loadBookings } from '../lib/storage.js';
import { formatDateShort } from '../lib/utils.js';

export default function MobileBookBar({ business, services, barbers }) {
  const [visible, setVisible] = useState(false);
  const [next, setNext] = useState(null);

  useEffect(() => {
    const { bookings } = loadBookings();
    const service = services.find((s) => s.id === 'signature-cut') || services[0];
    setNext(findNextAvailable({ business, services: [service], addons: [], barbers, bookings, now: new Date() }));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > window.innerHeight * 0.82);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [business, services, barbers]);

  return (
    <div className={`mobile-book-bar ${visible ? 'is-visible' : ''}`} aria-hidden={!visible ? 'true' : undefined}>
      <div className="mobile-book-bar__info">
        <span className="mobile-book-bar__label">The next available chair</span>
        <span className="mobile-book-bar__value">
          {next ? `${formatDateShort(next.dateKey)} · ${next.time}` : 'By appointment · Marylebone'}
        </span>
      </div>
      <a href="/book/" className="mobile-book-bar__btn" tabIndex={visible ? 0 : -1} data-cursor="Book">
        <span>Reserve</span>
        <span className="mobile-book-bar__coin" aria-hidden="true"><Icon name="arrowUpRight" size={16} /></span>
      </a>
    </div>
  );
}
