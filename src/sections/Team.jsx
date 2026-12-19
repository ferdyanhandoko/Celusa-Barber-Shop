import React from 'react';
import Picture from '../components/Picture.jsx';
import Icon from '../components/Icon.jsx';
import { ChapterMarker } from '../components/ui.jsx';

export default function Team({ barbers, business }) {
  return (
    <section id="barbers" className="section team" aria-labelledby="team-title">
      <div className="team__glow" aria-hidden="true" />
      <div className="container">
        <ChapterMarker num="05" label="Masters of the Chair" tone="dark" />
        <div className="team__head">
          <h2 id="team-title" className="display display--light" data-reveal>The hands behind the <em>house.</em></h2>
          <p className="lead lead--dark team__lead" data-reveal>
            Every barber at Celusa is chosen for two things: an obsessive eye for detail and the ability to make you feel at home within five minutes.
          </p>
        </div>
        <div className="team__grid">
          {barbers.map((barber, i) => (
            <article className={`barber-card barber-card--${barber.accent}`} key={barber.id} data-reveal>
              <div className="barber-card__portrait">
                <span className="barber-card__back" aria-hidden="true" />
                <div className="barber-card__frame">
                  <Picture
                    name={barber.image}
                    alt={`Portrait of ${barber.name}, ${barber.shortRole} at Celusa, standing in the atelier in a dark apron.`}
                    widths={[640, 864]}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 44vw, 82vw"
                  />
                </div>
                <span className="barber-card__index" aria-hidden="true">0{i + 1}</span>
              </div>
              <div className="barber-card__info">
                <p className="barber-card__role">{barber.role}</p>
                <h3 className="barber-card__name">{barber.name}</h3>
                <p className="barber-card__bio">{barber.bio}</p>
                <ul className="barber-card__pills" aria-label={`${barber.firstName}’s specialties`}>
                  {barber.specialties.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <a href={`/book/?barber=${barber.id}`} className="barber-card__cta" data-cursor="Book">
                  <span>Sit with {barber.firstName}</span>
                  <span className="barber-card__cta-coin" aria-hidden="true"><Icon name="arrowUpRight" size={17} /></span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="team__motto" data-reveal>
          <span className="comb-rule" aria-hidden="true" />
          <p>No rushing. No upselling. <em>Just good work, done properly.</em></p>
          <span className="team__motto-loc">Marylebone · {business.city}</span>
        </div>
      </div>
    </section>
  );
}
