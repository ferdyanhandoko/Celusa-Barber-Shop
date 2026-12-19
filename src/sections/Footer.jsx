import React, { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import Seal from '../components/Seal.jsx';
import Ribbon from '../components/Ribbon.jsx';
import { ChapterMarker, CtaLink } from '../components/ui.jsx';
import { LiveStatus } from '../components/Header.jsx';
import { nowInTimeZone } from '../lib/utils.js';

const WORDMARK = ['C', 'E', 'L', 'U', 'S', 'A'];

export default function Footer({ business }) {
  const [modal, setModal] = useState(null);
  const [todayIdx, setTodayIdx] = useState(null);

  useEffect(() => {
    setTodayIdx(nowInTimeZone(new Date(), business.timezone).weekday);
  }, [business.timezone]);

  const year = new Date().getFullYear();
  const modalOpen = modal !== null;
  const closeModal = () => setModal(null);

  return (
    <footer id="visit" className="footer" aria-labelledby="visit-title">
      <div className="footer__strip" aria-hidden="true"><span /><span /><span /></div>
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__inner">
        <ChapterMarker num="10" label="Find the House" tone="dark" />
        <div className="footer__top">
          <div className="footer__intro">
            <h2 id="visit-title" className="display display--light footer__title" data-reveal>Find the <em>house.</em></h2>
            <p className="footer__tagline">The art of arriving.</p>
          </div>
          <div className="footer__cta-wrap">
            <p>Walk-ins are welcome when a chair is free. A reservation is the only way to guarantee your hour.</p>
            <CtaLink href="/book/" variant="saffron" data-cursor="Book">Reserve your chair</CtaLink>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__col footer__col--address">
            <p className="eyebrow">The address</p>
            <address className="footer__address">
              {business.addressLines.map((line) => <span key={line}>{line}</span>)}
              <span>{business.neighborhood}, {business.city}</span>
              <span>{business.postcode}</span>
            </address>
            <a className="text-link text-link--saffron" href={business.map.directions} target="_blank" rel="noreferrer" data-cursor="Map">
              <span>Get directions</span><Icon name="arrowUpRight" size={17} />
            </a>
            <div className="footer__map">
              <iframe
                src={business.map.embed}
                title={`Map showing the Celusa atelier in ${business.neighborhood}, ${business.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="footer__map-pin" aria-hidden="true"><Icon name="pin" size={18} /></span>
              <span className="footer__map-tint" aria-hidden="true" />
            </div>
            <p className="footer__map-note">{business.map.note}</p>
          </div>

          <div className="footer__col footer__col--hours">
            <p className="eyebrow">Hours</p>
            <LiveStatus business={business} className="footer__status" />
            <dl className="footer__hours">
              {business.hours.map((h, i) => (
                <div key={h.day} className={todayIdx === (i + 1) % 7 ? 'is-today' : ''}>
                  <dt>{h.day}</dt>
                  <dd>{h.closed ? 'Closed' : `${h.open} – ${h.close}`}</dd>
                </div>
              ))}
            </dl>
            <p className="footer__hours-note">Last sitting begins 60 minutes before closing.</p>
          </div>

          <div className="footer__col footer__col--contact">
            <p className="eyebrow">Contact</p>
            <ul className="footer__contact-list">
              <li><a href={`tel:${business.phoneHref}`}>{business.phone}</a></li>
              <li><a href={`mailto:${business.email}`}>{business.email}</a></li>
            </ul>
            <p className="eyebrow footer__follow-label">Follow</p>
            <ul className="footer__socials">
              {business.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" data-cursor="Open">
                    <span>{s.label}</span><span className="footer__social-handle">{s.handle}</span><Icon name="arrowUpRight" size={15} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="footer__seal-wrap"><Seal className="footer__seal" /></div>
          </div>
        </div>

        <div className="footer__wordmark-wrap">
          <Ribbon className="footer__ribbon" />
          <a href="#top" className="footer__wordmark" aria-label="Celusa — back to top" data-cursor="Top">
            {WORDMARK.map((letter, i) => <span key={`${letter}-${i}`} style={{ '--i': i }}>{letter}</span>)}
          </a>
        </div>

        <div className="footer__bottom">
          <p>© {year} Celusa. All rights reserved. <span className="footer__concept">Portfolio concept.</span></p>
          <div className="footer__legal">
            <button type="button" onClick={() => setModal('privacy')} data-cursor="Read">Privacy</button>
            <button type="button" onClick={() => setModal('terms')} data-cursor="Read">Terms</button>
            <a href="#top" data-cursor="Top">Back to top <Icon name="arrowUp" size={15} /></a>
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={closeModal} labelledBy="footer-modal-title" className="info-modal">
        {modal === 'privacy' ? (
          <div>
            <p className="eyebrow">Celusa · Privacy</p>
            <h2 id="footer-modal-title" className="info-modal__title">Your data stays <em>in this browser.</em></h2>
            <p>Celusa is a portfolio concept experience. Your sittings and the details you enter are stored only in this browser using local storage (<code>celusa:bookings:v1</code>). They are never sent to Celusa or any third party, and no accounts, cookies or analytics trackers are used.</p>
            <p>Clearing your browser data or selecting “Clear all local data” on the booking page removes them permanently from this device.</p>
            <p>Questions? Contact <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
          </div>
        ) : (
          <div>
            <p className="eyebrow">Celusa · Terms</p>
            <h2 id="footer-modal-title" className="info-modal__title">A carefully made <em>demonstration.</em></h2>
            <p>This website is a portfolio demonstration of the Celusa booking experience. Celusa, its team profiles, services, prices, availability and reviews are illustrative concept content. Sittings saved here are local reservations held on your device and are not transmitted to or confirmed by any salon.</p>
            <p>Prices and availability may change, and nothing on this site constitutes a real-world booking contract. Imagery is concept-brand photography generated for this portfolio. For a live salon deployment, replace concept content, reviews and generated team/client imagery with real details, photography and consents.</p>
            <p>Questions? Contact <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
          </div>
        )}
      </Modal>
    </footer>
  );
}
