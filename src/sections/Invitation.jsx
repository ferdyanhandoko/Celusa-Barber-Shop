import React from 'react';
import Picture from '../components/Picture.jsx';
import Seal from '../components/Seal.jsx';
import { ChapterMarker, CombRule, TextLink } from '../components/ui.jsx';

const PRINCIPLES = [
  { n: '01', title: 'Listen first.', copy: 'We shape the cut around you, not the other way around.', accent: 'oxblood' },
  { n: '02', title: 'Cut with intention.', copy: 'Every line has a reason. Every finish has a standard.', accent: 'emerald' },
  { n: '03', title: 'Finish like it’s opening night.', copy: 'You should leave ready for whatever the evening asks of you.', accent: 'cobalt' },
];

export default function Invitation() {
  return (
    <section id="invitation" className="section invitation" aria-labelledby="invitation-title">
      <div className="container">
        <ChapterMarker num="01" label="The Invitation" />
        <div className="invitation__grid">
          <div className="invitation__copy">
            <h2 id="invitation-title" className="display invitation__title" data-reveal>
              Not just a haircut. <em>A small ceremony.</em>
            </h2>
            <p className="lead invitation__lead" data-reveal>
              Celusa is a rebellion against the ordinary: a grooming house with the soul of a private club and the eye of a fashion magazine.
            </p>
            <p className="body invitation__body drop-cap" data-reveal>
              We believe the best grooming never shouts. It’s the line of a fade that follows your head, the beard that finally behaves, the colour that looks like it was always yours. Every sitting begins with a conversation and ends with a version of you that feels unmistakably like yourself — only sharper.
            </p>
            <p className="body invitation__body" data-reveal>
              Come for the craft. Stay for the feeling of walking out into the night a little more certain.
            </p>
            <ol className="principles" aria-label="House principles">
              {PRINCIPLES.map((p) => (
                <li className={`principles__item principles__item--${p.accent}`} key={p.n} data-reveal>
                  <span className="principles__n">{p.n}</span>
                  <div>
                    <h3 className="principles__title">{p.title}</h3>
                    <p className="principles__copy">{p.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="invitation__art" aria-label="Details from inside the Celusa atelier">
            <div className="invitation__arch" data-parallax="0.06">
              <span className="invitation__arch-back" aria-hidden="true" />
              <Picture
                name="interior-detail"
                alt="Close-up still life of a leather chair, brass lamp and amber tonic bottle on a stone vanity inside the Celusa atelier."
                widths={[640, 895]}
                sizes="(min-width: 1024px) 34vw, 82vw"
                className="invitation__arch-pic"
              />
            </div>
            <div className="invitation__flatlay" data-parallax="0.12">
              <span className="invitation__flatlay-back" aria-hidden="true" />
              <Picture
                name="tools-flatlay"
                alt="Overhead still life of barber shears, comb, clippers and amber tonic bottles arranged on oxblood marble in the Celusa atelier."
                widths={[800, 1248]}
                sizes="(min-width: 1024px) 28vw, 72vw"
                className="invitation__flatlay-pic"
              />
            </div>
            <div className="invitation__seal-wrap">
              <Seal className="invitation__seal" />
            </div>
            <span className="invitation__tab">The house <span aria-hidden="true">·</span> Marylebone</span>
            <span className="invitation__dot" aria-hidden="true" />
            <span className="invitation__bar" aria-hidden="true" />
            <CombRule className="invitation__rule" />
          </div>
        </div>
        <div className="invitation__foot" data-reveal>
          <p>Curious what a sitting feels like?</p>
          <TextLink href="#craft" tone="dark">Walk through The Craft</TextLink>
        </div>
      </div>
    </section>
  );
}
