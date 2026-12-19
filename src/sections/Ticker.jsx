import React from 'react';

const BAND_A = ['Precision cuts', 'Sculpted beards', 'Colour with character', 'Hot-towel rituals', 'Your chair awaits'];
const BAND_B = ['Celusa Grooming Atelier', 'The art of arriving', 'Book your chair', 'Walk out different'];

function strip(items, keyPrefix) {
  return (
    <span className="ticker__strip">
      {[0, 1].map((dup) => (
        <span className="ticker__set" key={dup} aria-hidden={dup === 1 ? 'true' : undefined}>
          {items.map((item, i) => (
            <React.Fragment key={`${keyPrefix}-${dup}-${i}`}>
              <span className="ticker__item">{item}</span>
              <span className="ticker__star" aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function Ticker() {
  return (
    <section className="ticker" aria-label="Celusa at a glance">
      <div className="ticker__band ticker__band--a">
        <div className="ticker__track ticker__track--left">{strip(BAND_A, 'a')}</div>
      </div>
      <div className="ticker__band ticker__band--b">
        <div className="ticker__track ticker__track--right">{strip(BAND_B, 'b')}</div>
      </div>
    </section>
  );
}
