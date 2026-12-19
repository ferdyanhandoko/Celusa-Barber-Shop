import React, { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { ChapterMarker } from '../components/ui.jsx';

export default function Faq({ faqs, business }) {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__aside">
          <div className="faq__sticky">
            <ChapterMarker num="09" label="Good to know" />
            <h2 id="faq-title" className="display faq__title" data-reveal>Questions, <em>answered.</em></h2>
            <p className="lead faq__lead" data-reveal>
              Everything you need before your first sitting — from booking and timing to what happens in the chair.
            </p>
            <div className="faq__contact" data-reveal>
              <span className="faq__contact-glow" aria-hidden="true" />
              <p className="eyebrow">Still curious?</p>
              <h3>Talk to the house.</h3>
              <p className="faq__contact-copy">Call us or send a note and a real person will answer between sittings.</p>
              <div className="faq__contact-links">
                <a href={`tel:${business.phoneHref}`} data-cursor="Call"><Icon name="clock" size={17} /><span>{business.phone}</span></a>
                <a href={`mailto:${business.email}`} data-cursor="Email"><Icon name="arrowUpRight" size={17} /><span>{business.email}</span></a>
              </div>
              <span className="faq__contact-mark" aria-hidden="true">✦</span>
            </div>
          </div>
        </div>

        <div className="faq__list" data-reveal>
          {faqs.map((item, i) => {
            const open = openId === item.id;
            const accent = ['oxblood', 'emerald', 'cobalt'][i % 3];
            return (
              <div className={`faq__item faq__item--${accent} ${open ? 'is-open' : ''}`} key={item.id}>
                <h3 className="faq__q-wrap">
                  <button
                    type="button"
                    className="faq__trigger"
                    id={`faq-trigger-${item.id}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    data-cursor={open ? 'Close' : 'Open'}
                  >
                    <span className="faq__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq__q">{item.question}</span>
                    <span className="faq__icon" aria-hidden="true"><Icon name={open ? 'minus' : 'plus'} size={19} /></span>
                  </button>
                </h3>
                <div
                  className={`faq__answer ${open ? 'is-open' : ''}`}
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  aria-hidden={open ? undefined : 'true'}
                >
                  <div className="faq__answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
