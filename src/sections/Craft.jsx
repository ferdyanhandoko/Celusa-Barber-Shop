import React, { useEffect, useRef, useState } from 'react';
import Picture from '../components/Picture.jsx';
import Ribbon from '../components/Ribbon.jsx';
import Seal from '../components/Seal.jsx';
import { ChapterMarker } from '../components/ui.jsx';

const ACTS = [
  {
    num: '01',
    title: 'The Consultation',
    body: 'Before a blade moves, we talk. Your hair’s behaviour, your morning routine, the version of you you’re after. We agree on the shape before we start.',
    meta: 'First 5–10 minutes · Included with every sitting',
    tags: ['Listen', 'Map the shape', 'Agree the finish'],
    image: 'craft-consult',
    ground: '#7A1426',
    ink: '#F4EBDD',
    accent: '#E9A93B',
    ghost: 'LISTEN',
    alt: 'A Celusa barber lifting a strand of a seated client’s hair during a consultation in front of an arched mirror.',
  },
  {
    num: '02',
    title: 'The Cut',
    body: 'Scissor over comb, clipper work, freehand detail — the method follows the hair, never the other way around. Precision you can feel in the way it falls.',
    meta: '30–60 minutes · Tailored to your ritual',
    tags: ['Structure', 'Movement', 'Clean edges'],
    image: 'craft-cut',
    ground: '#0B4438',
    ink: '#F4EBDD',
    accent: '#E9A93B',
    ghost: 'CUT',
    alt: 'Close-up of a barber’s hands cutting a clean section of hair with scissors and a comb, with hair detail in sharp focus.',
  },
  {
    num: '03',
    title: 'The Detail',
    body: 'The neckline, the brow, the beard line. The small decisions most people never see are the ones that make the whole thing look effortless.',
    meta: '10–25 minutes · Where good becomes unmistakable',
    tags: ['Line-up', 'Beard shape', 'Finishing touches'],
    image: 'craft-detail',
    ground: '#223CA3',
    ink: '#F4EBDD',
    accent: '#F2BC5A',
    ghost: 'DETAIL',
    alt: 'A barber carefully shaping a client’s beard line with a straight razor during a grooming detail service.',
  },
  {
    num: '04',
    title: 'The Finish',
    body: 'A wash, a tonic, a hot towel, a final style with product you can actually recreate at home. Then the mirror turn — and the walk out into the night.',
    meta: 'Final 10–15 minutes · Styled to leave the house',
    tags: ['Rinse', 'Tonic', 'Mirror moment'],
    image: 'craft-finish',
    ground: '#E9A93B',
    ink: '#0C0811',
    accent: '#7A1426',
    ghost: 'FINISH',
    alt: 'A Celusa barber applying the final styling touch as the client smiles at their finished look in the mirror.',
  },
];

export default function Craft() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mq.matches) { setActive(0); return; }
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(0.9999, Math.max(0, -rect.top / total));
      const next = Math.min(ACTS.length - 1, Math.floor(progress * ACTS.length));
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const onChange = () => update();
    mq.addEventListener?.('change', onChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener?.('change', onChange);
    };
  }, []);

  const act = ACTS[active];

  return (
    <section id="craft" className="craft" aria-labelledby="craft-title" ref={sectionRef}>
      {/* Desktop pinned stage */}
      <div
        className={`craft__desktop ${act.num === '04' ? 'is-light' : ''}`}
        style={{ '--ground': act.ground, '--ink': act.ink, '--accent': act.accent }}
      >
        <div className="craft__sticky">
          <div className="craft__glow" aria-hidden="true" />
          <div className="craft__ghost" aria-hidden="true">{act.ghost}</div>
          <Ribbon className="craft__ribbon" />
          <div className="container craft__inner">
            <div className="craft__top">
              <ChapterMarker num="03" label="The Craft" tone="dark" className="craft__marker" />
              <h2 id="craft-title" className="craft__heading">Four acts. One <em>transformation.</em></h2>
              <p className="craft__intro">A Celusa sitting is choreographed, not rushed. Here is what happens between the door and the mirror.</p>
            </div>
            <div className="craft__stage">
              <div className="craft__copy" key={act.num}>
                <div className="craft__num" aria-hidden="true">{act.num}</div>
                <h3 className="craft__title">{act.title}</h3>
                <p className="craft__body">{act.body}</p>
                <p className="craft__meta">{act.meta}</p>
                <ul className="craft__tags" aria-label="Act details">
                  {act.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              <div className="craft__media">
                <span className="craft__media-back" aria-hidden="true" />
                {ACTS.map((a, i) => (
                  <div className={`craft__frame ${i === active ? 'is-active' : ''}`} key={a.num} aria-hidden={i !== active ? 'true' : undefined}>
                    <Picture name={a.image} alt={i === active ? a.alt : ''} widths={[640, 895]} sizes="(min-width: 1024px) 38vw, 1px" loading={i === 0 ? 'eager' : 'lazy'} />
                  </div>
                ))}
                <Seal className="craft__seal" />
                <span className="craft__frame-line" aria-hidden="true" />
              </div>
            </div>
            <div className="craft__progress" aria-live="polite">
              <span className="craft__progress-count">0{active + 1} <i>/ 04</i></span>
              <div className="craft__ticks" aria-hidden="true">
                {ACTS.map((a, i) => <span key={a.num} className={`craft__tick ${i <= active ? 'is-filled' : ''}`} />)}
              </div>
              <span className="craft__progress-title">{act.title}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / reduced-motion stacked version */}
      <div className="craft__mobile">
        <div className="craft__mobile-intro" style={{ background: '#7A1426', color: '#F4EBDD' }}>
          <div className="container">
            <ChapterMarker num="03" label="The Craft" tone="dark" />
            <h2 className="display display--light craft__mobile-title">Four acts. One <em>transformation.</em></h2>
            <p className="lead lead--dark">A Celusa sitting is choreographed, not rushed. Here is what happens between the door and the mirror.</p>
          </div>
        </div>
        {ACTS.map((a) => (
          <article className="craft-act" key={a.num} style={{ '--ground': a.ground, '--ink': a.ink, '--accent': a.accent }}>
            <div className="craft-act__glow" aria-hidden="true" />
            <div className="container craft-act__inner">
              <div className="craft-act__head">
                <span className="craft-act__num">{a.num}</span>
                <h3 className="craft-act__title">{a.title}</h3>
              </div>
              <div className="craft-act__media">
                <span className="craft-act__back" aria-hidden="true" />
                <Picture name={a.image} alt={a.alt} widths={[640, 895]} sizes="(min-width: 768px) 50vw, 90vw" />
                <Seal className="craft-act__seal" />
              </div>
              <div className="craft-act__copy">
                <p className="craft-act__body">{a.body}</p>
                <p className="craft-act__meta">{a.meta}</p>
                <ul className="craft-act__tags">{a.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
