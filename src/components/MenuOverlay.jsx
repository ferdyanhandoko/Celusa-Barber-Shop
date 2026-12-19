import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Picture from './Picture.jsx';
import Seal from './Seal.jsx';
import { LiveStatus } from './Header.jsx';

const LINKS = [
  { n: '01', label: 'The Invitation', href: '#invitation', img: 'interior-detail' },
  { n: '02', label: 'The Service Ledger', href: '#ledger', img: 'craft-cut' },
  { n: '03', label: 'The Craft', href: '#craft', img: 'craft-finish' },
  { n: '04', label: 'The Lookbook', href: '#lookbook', img: 'look-crop' },
  { n: '05', label: 'Masters of the Chair', href: '#barbers', img: 'barber-02' },
  { n: '06', label: 'The Voices', href: '#voices', img: 'craft-consult' },
  { n: '07', label: 'Reserve your chair', href: '/book/', img: 'hero-poster-mobile', reserve: true },
  { n: '08', label: 'The Grooming Edit', href: '#edit', img: 'tools-flatlay' },
  { n: '09', label: 'Good to know', href: '#faq', img: 'interior-detail' },
  { n: '10', label: 'Find the house', href: '#visit', img: 'barber-03' },
];

export default function MenuOverlay({ open, onClose, business }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__celusaSetScrollLocked?.(true);
    const t = window.setTimeout(() => closeRef.current?.focus(), 80);
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      const items = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      window.__celusaSetScrollLocked?.(false);
    };
  }, [open, onClose]);

  if (!open) return null;
  const activeLink = LINKS[active] || LINKS[0];

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" ref={panelRef}>
      <div className="menu-overlay__panels" aria-hidden="true">
        <span className="menu-overlay__panel menu-overlay__panel--oxblood" />
        <span className="menu-overlay__panel menu-overlay__panel--emerald" />
        <span className="menu-overlay__panel menu-overlay__panel--cobalt" />
      </div>
      <div className="menu-overlay__bar container">
        <a href="/" className="brand brand--light" onClick={onClose} aria-label="Celusa — home">
          <span className="brand__word">CELUSA</span><span className="brand__dot" aria-hidden="true">✦</span>
        </a>
        <button ref={closeRef} type="button" className="menu-close" onClick={onClose} aria-label="Close menu" data-cursor="Close">
          <span>Close</span><Icon name="close" size={20} />
        </button>
      </div>
      <div className="menu-overlay__content container">
        <nav className="menu-overlay__nav" aria-label="Chapters">
          <ol>
            {LINKS.map((link, i) => (
              <li key={link.n} style={{ '--i': i }}>
                <a
                  href={link.href}
                  className={`menu-link ${link.reserve ? 'menu-link--reserve' : ''} ${i === active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={onClose}
                  data-cursor={link.reserve ? 'Book' : 'Go'}
                >
                  <span className="menu-link__n">{link.n}</span>
                  <span className="menu-link__label">{link.label}</span>
                  <Icon name="arrowUpRight" size={22} className="menu-link__arrow" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-overlay__preview" aria-hidden="true">
          <div className="menu-overlay__arch" key={activeLink.img}>
            <Picture name={activeLink.img} alt="" widths={activeLink.img === 'tools-flatlay' || activeLink.img === 'hero-poster-mobile' ? undefined : [640, 895]} sizes="24vw" />
          </div>
          <span className="menu-overlay__preview-label">{activeLink.label}</span>
          <Seal className="menu-overlay__seal" />
        </div>
        <aside className="menu-overlay__aside">
          <div>
            <p className="eyebrow">The house</p>
            <p className="menu-overlay__address">{business.addressLines.join(', ')}<br />{business.neighborhood}, {business.city}<br />{business.postcode}</p>
            <a className="text-link text-link--light" href={business.map.directions} target="_blank" rel="noreferrer">Get directions <Icon name="arrowUpRight" size={16} /></a>
          </div>
          <div>
            <p className="eyebrow">Hours today</p>
            <LiveStatus business={business} />
            <dl className="menu-overlay__hours">
              {business.hours.map((h) => (
                <div key={h.day}><dt>{h.short}</dt><dd>{h.closed ? 'Closed' : `${h.open}–${h.close}`}</dd></div>
              ))}
            </dl>
          </div>
          <div className="menu-overlay__contact">
            <a href={`tel:${business.phoneHref}`}>{business.phone}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <div className="menu-overlay__socials">
              {business.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
