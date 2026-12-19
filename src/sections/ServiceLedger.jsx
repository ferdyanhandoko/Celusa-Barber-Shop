import React, { useMemo, useRef, useState } from 'react';
import Picture from '../components/Picture.jsx';
import Icon from '../components/Icon.jsx';
import { ChapterMarker, CtaLink } from '../components/ui.jsx';
import { formatDuration, formatPrice } from '../lib/utils.js';

export default function ServiceLedger({ categories, services, business }) {
  const [activeCat, setActiveCat] = useState(categories[0].id);
  const [activeId, setActiveId] = useState(() => services.find((s) => s.category === categories[0].id)?.id || null);
  const [previewImage, setPreviewImage] = useState(null);
  const previewRef = useRef(null);

  const cat = categories.find((c) => c.id === activeCat) || categories[0];
  const list = useMemo(() => services.filter((s) => s.category === activeCat), [services, activeCat]);
  const catIndex = categories.findIndex((c) => c.id === activeCat);
  const count = (catId) => services.filter((s) => s.category === catId).length;

  const switchCategory = (id) => {
    if (id === activeCat) return;
    setActiveCat(id);
    const first = services.find((s) => s.category === id);
    setActiveId(first ? first.id : null);
  };

  const onTabKeyDown = (e) => {
    const idx = categories.findIndex((c) => c.id === activeCat);
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % categories.length;
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + categories.length) % categories.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = categories.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const id = categories[nextIdx].id;
      switchCategory(id);
      window.setTimeout(() => document.getElementById(`ledger-tab-${id}`)?.focus(), 0);
    }
  };

  const handleMove = (e) => {
    const el = previewRef.current;
    if (!el) return;
    const x = Math.min(e.clientX + 28, window.innerWidth - 300);
    const y = Math.max(16, Math.min(e.clientY - 130, window.innerHeight - 360));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <section id="ledger" className={`section ledger ledger--${cat.accent}`} aria-labelledby="ledger-title">
      <div className="ledger__glow" aria-hidden="true" />
      <div className="container">
        <ChapterMarker num="02" label="The Service Ledger" tone="dark" />
        <div className="ledger__head">
          <h2 id="ledger-title" className="display display--light" data-reveal>Choose your <em>ritual.</em></h2>
          <p className="lead lead--dark ledger__lead" data-reveal>
            From a sharp tidy to the full Celusa ceremony, every service is tailored in the chair and finished so you leave the house with confidence.
          </p>
        </div>

        <div className="ledger__tabs" role="tablist" aria-label="Service categories" onKeyDown={onTabKeyDown}>
          {categories.map((c) => (
            <button
              key={c.id}
              id={`ledger-tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={activeCat === c.id}
              aria-controls="ledger-panel"
              tabIndex={activeCat === c.id ? 0 : -1}
              className={`ledger__tab ledger__tab--${c.accent} ${activeCat === c.id ? 'is-active' : ''}`}
              onClick={() => switchCategory(c.id)}
            >
              <span className="ledger__tab-dot" aria-hidden="true" />
              <span>{c.name}</span>
              <span className="ledger__tab-count" aria-hidden="true">{String(count(c.id)).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div className="ledger__grid">
          <aside className="ledger__aside" aria-live="polite">
            <div className="ledger__aside-inner" key={cat.id}>
              <span className="ledger__cat-num">0{catIndex + 1}</span>
              <h3 className="ledger__cat-title">{cat.name}</h3>
              <p className="ledger__cat-desc">{cat.description}</p>
              <div className={`ledger__tile ledger__tile--${cat.accent}`} aria-hidden="true">
                <span className="ledger__tile-ring" />
                <Icon name={cat.id === 'hair' ? 'scissors' : cat.id === 'beard' ? 'razor' : cat.id === 'colour' ? 'bottle' : 'sparkle'} size={78} strokeWidth={1} />
                <span className="ledger__tile-word">{cat.name}</span>
              </div>
              <p className="ledger__note">
                Not sure what you need? <a href="/book/?service=signature-cut" data-cursor="Book">Book a consultation</a> and we’ll map it out together.
              </p>
            </div>
          </aside>

          <div
            id="ledger-panel"
            role="tabpanel"
            aria-labelledby={`ledger-tab-${cat.id}`}
            className="ledger__list"
            onMouseMove={handleMove}
            onMouseLeave={() => setPreviewImage(null)}
          >
            <div className="ledger__rows" key={cat.id}>
              {list.map((service, i) => {
                const open = activeId === service.id;
                const priceLabel = service.priceType === 'from' ? `from ${formatPrice(service.price, business)}` : formatPrice(service.price, business);
                return (
                  <article key={service.id} className={`service-row ${open ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="service-row__head"
                      aria-expanded={open}
                      aria-controls={`service-body-${service.id}`}
                      id={`service-head-${service.id}`}
                      onClick={() => setActiveId(open ? null : service.id)}
                      onMouseEnter={() => setPreviewImage(service.previewImage)}
                      onFocus={() => setPreviewImage(service.previewImage)}
                      onBlur={() => setPreviewImage(null)}
                      data-cursor={open ? 'Close' : 'Open'}
                    >
                      <span className="service-row__index">{String(i + 1).padStart(2, '0')}</span>
                      <span className="service-row__main">
                        <span className="service-row__name">{service.name}</span>
                        <span className="service-row__short">{service.short}</span>
                      </span>
                      <span className="service-row__meta">
                        <span>{formatDuration(service.durationMin)}</span>
                        <span>{priceLabel}</span>
                      </span>
                      <span className="service-row__icon" aria-hidden="true">{open ? <Icon name="minus" size={20} /> : <Icon name="plus" size={20} />}</span>
                    </button>
                    {open ? (
                      <div className="service-row__body" id={`service-body-${service.id}`} role="region" aria-labelledby={`service-head-${service.id}`}>
                        <div className="service-row__body-copy">
                          <div className="service-row__mobile-pic">
                            <Picture name={service.previewImage} alt={`${service.name} at Celusa`} widths={service.previewImage === 'tools-flatlay' ? [800, 1248] : [640, 895]} sizes="90vw" />
                          </div>
                          <p className="service-row__desc">{service.description}</p>
                          <ul className="service-row__includes">
                            {service.includes.map((inc) => <li key={inc}><Icon name="check" size={15} />{inc}</li>)}
                          </ul>
                        </div>
                        <div className="service-row__body-side">
                          <div className="service-row__price">
                            <span className="service-row__price-label">Your sitting</span>
                            <span className="service-row__price-value">{priceLabel}</span>
                            <span className="service-row__price-meta">{formatDuration(service.durationMin)} in the chair</span>
                          </div>
                          {service.priceNote ? <p className="service-row__price-note">{service.priceNote}</p> : null}
                          <CtaLink href={`/book/?service=${service.id}`} variant="saffron" className="btn--small">Book this ritual</CtaLink>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="ledger__foot">
          <p>Every ritual begins with a consultation.</p>
          <a href="/book/" className="text-link text-link--saffron" data-cursor="Book">Reserve your chair <Icon name="arrowRight" size={18} /></a>
        </div>
      </div>

      <div ref={previewRef} className={`ledger-preview ${previewImage ? 'is-visible' : ''}`} aria-hidden="true">
        {previewImage ? (
          <div className="ledger-preview__frame">
            <Picture name={previewImage} alt="" widths={previewImage === 'tools-flatlay' ? [800, 1248] : [640, 895]} sizes="280px" />
            <span className="ledger-preview__tag">The Ledger</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
