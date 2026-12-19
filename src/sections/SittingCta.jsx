import React from 'react';
import Picture from '../components/Picture.jsx';
import Ribbon from '../components/Ribbon.jsx';
import Seal from '../components/Seal.jsx';
import Icon from '../components/Icon.jsx';
import { ChapterMarker, CtaLink, TextLink } from '../components/ui.jsx';
import { formatDuration, formatPrice } from '../lib/utils.js';

export default function SittingCta({ business, featured }) {
  const price = featured ? formatPrice(featured.price, business) : '£110';
  const duration = featured ? formatDuration(featured.durationMin) : '105 min';
  return (
    <section id="sitting" className="sitting-cta" aria-labelledby="sitting-title">
      <div className="sitting-cta__ghost" aria-hidden="true">CELUSA</div>
      <div className="container sitting-cta__grid">
        <div className="sitting-cta__copy">
          <ChapterMarker num="07" label="The Sitting" tone="dark-on-saffron" />
          <h2 id="sitting-title" className="display sitting-cta__title" data-reveal>Your chair is <em>waiting.</em></h2>
          <p className="lead sitting-cta__lead" data-reveal>
            Choose your ritual, your barber and your hour in four short acts. It takes less time than a shampoo.
          </p>
          <div className="sitting-cta__actions" data-reveal>
            <CtaLink href="/book/" variant="oxblood" data-cursor="Book">Reserve your chair</CtaLink>
            <TextLink href="#ledger" tone="dark">See the Service Ledger</TextLink>
          </div>
          <p className="sitting-cta__micro">Saved on this device <span aria-hidden="true">·</span> No account needed <span aria-hidden="true">·</span> About 90 seconds</p>
        </div>

        <div className="sitting-cta__art" aria-hidden="true">
          <span className="sitting-cta__circle" />
          <span className="sitting-cta__dots" />
          <div className="sitting-cta__arch">
            <Picture name="craft-finish" alt="" widths={[640, 895]} sizes="(min-width: 1024px) 28vw, 70vw" />
          </div>
          <div className="mini-ticket">
            <div className="mini-ticket__top"><span>The Sitting</span><span>07 / 10</span></div>
            <div className="mini-ticket__main">
              <span className="mini-ticket__label">House favourite</span>
              <span className="mini-ticket__name">{featured ? featured.name : 'The Full Celusa'}</span>
              <span className="mini-ticket__meta">{duration} · {price} · one seamless ceremony</span>
            </div>
            <div className="mini-ticket__perf" />
            <div className="mini-ticket__bottom">
              <span className="mini-ticket__ref">REF · CELUSA</span>
              <span className="mini-ticket__spark"><Icon name="sparkle" size={16} /></span>
            </div>
          </div>
          <Ribbon className="sitting-cta__ribbon" />
          <div className="sitting-cta__seal"><Seal /></div>
        </div>
      </div>
    </section>
  );
}
