import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Picture from '../components/Picture.jsx';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import { ChapterMarker, CtaLink, TextLink } from '../components/ui.jsx';

function LookModal({ look, onClose }) {
  if (!look) return null;
  return (
    <Modal open={Boolean(look)} onClose={onClose} labelledBy="look-modal-title" className="look-modal" closeLabel="Close look details">
      <div className="look-modal__grid">
        <div className="look-modal__media">
          <span className={`look-modal__back look-modal__back--${look.accent}`} aria-hidden="true" />
          <div className="look-modal__frame">
            <Picture name={look.image} alt={look.alt} widths={[640, 895]} sizes="(min-width: 900px) 42vw, 90vw" />
          </div>
        </div>
        <div className="look-modal__copy">
          <p className="eyebrow">The Lookbook <span aria-hidden="true">·</span> House look</p>
          <h3 id="look-modal-title" className="look-modal__title">{look.name}</h3>
          <p className="look-modal__desc">{look.description}</p>
          <div className="look-modal__ask">
            <span className="look-modal__ask-label">Ask your barber for</span>
            <p>{look.ask}</p>
          </div>
          <div className="look-modal__actions">
            <CtaLink href={`/book/?service=${look.serviceId}`} variant="oxblood" data-cursor="Book">Book this look</CtaLink>
            <button type="button" className="text-link text-link--dark" onClick={onClose}>
              <span>Keep browsing</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function BeforeAfterSlider() {
  const [pos, setPos] = useState(46);
  const [touched, setTouched] = useState(false);
  return (
    <figure className="turn-slider">
      <div className="turn-slider__frame">
        <Picture
          name="transform-after"
          alt="After photo of the model with a finished precision cut and sculpted beard at Celusa."
          widths={[640, 895]}
          sizes="(min-width: 1024px) 36vw, 88vw"
          className="turn-slider__img"
        />
        <div className="turn-slider__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Picture
            name="transform-before"
            alt="Before photo of the model with grown-out hair and an untrimmed beard, ready for a Celusa sitting."
            widths={[640, 895]}
            sizes="(min-width: 1024px) 36vw, 88vw"
            className="turn-slider__img"
          />
        </div>
        <span className="turn-slider__label turn-slider__label--left">Before</span>
        <span className="turn-slider__label turn-slider__label--right">After Celusa</span>
        <div className="turn-slider__handle" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="turn-slider__line" />
          <span className="turn-slider__coin"><Icon name="comb" size={20} /></span>
        </div>
        <input
          className="turn-slider__range"
          type="range"
          min="4"
          max="96"
          step="1"
          value={pos}
          onChange={(e) => { setPos(Number(e.target.value)); setTouched(true); }}
          aria-label="Reveal the after photo"
          aria-valuetext={`${pos}% before, ${100 - pos}% after`}
          data-cursor="Drag"
        />
      </div>
      <figcaption className={`turn-slider__hint ${touched ? 'is-hidden' : ''}`}>
        <Icon name="arrowRight" size={15} /> Drag the comb to reveal
      </figcaption>
    </figure>
  );
}

const COUNT_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
export default function Lookbook({ looks, onBookLook }) {
  const [modalLook, setModalLook] = useState(null);
  const lookCountWord = COUNT_WORDS[looks.length] || String(looks.length);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return undefined;
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + Math.min(96, window.innerWidth * 0.06));
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.6}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.04, self.progress)})`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
        if (barRef.current) barRef.current.style.transform = 'scaleX(0.04)';
      };
    });
    return () => mm.revert();
  }, [looks.length]);

  return (
    <section id="lookbook" className="lookbook" aria-labelledby="lookbook-title">
      <div className="section lookbook__intro">
        <div className="container">
          <ChapterMarker num="04" label="The Lookbook" />
          <div className="lookbook__head">
            <div>
              <h2 id="lookbook-title" className="display" data-reveal>Find your next <em>signature.</em></h2>
              <p className="lead lookbook__lead" data-reveal>
                {lookCountWord} looks our chairs do best — from soft crops to sharp fades and sculpted beards. Bring a screenshot, save one of ours, or simply tell us the mood.
              </p>
            </div>
            <div className="lookbook__counter" aria-hidden="true">
              <span className="lookbook__counter-num">{String(looks.length).padStart(2, '0')}</span>
              <span className="lookbook__counter-label">house looks</span>
              <span className="lookbook__counter-line"><i ref={barRef} /></span>
            </div>
          </div>
        </div>
      </div>

      <div className="lookbook__pin" ref={pinRef}>
        <div className="lookbook__viewport">
          <div className="lookbook__track" ref={trackRef}>
            {looks.map((look, i) => (
              <article className={`look-card look-card--${look.accent} look-card--${i % 2 === 0 ? 'low' : 'high'}`} key={look.id}>
                <button type="button" className="look-card__btn" onClick={() => setModalLook(look)} aria-label={`View ${look.name}`} data-cursor="View look">
                  <span className="look-card__back" aria-hidden="true" />
                  <span className="look-card__frame">
                    <Picture name={look.image} alt={look.alt} widths={[640, 895]} sizes="(min-width: 1024px) 31vw, 78vw" />
                  </span>
                  <span className="look-card__bar">
                    <span className="look-card__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="look-card__name">{look.name}</span>
                    <span className="look-card__arrow" aria-hidden="true"><Icon name="arrowUpRight" size={18} /></span>
                  </span>
                </button>
                <p className="look-card__desc">{look.description}</p>
              </article>
            ))}
            <div className="lookbook__endcap">
              <span className="lookbook__endcap-star" aria-hidden="true">✦</span>
              <p>Bring a photo.<br />Leave with a <em>signature.</em></p>
              <TextLink href="/book/" tone="light" data-cursor="Book">Reserve your chair</TextLink>
            </div>
          </div>
        </div>
      </div>

      <div className="turn" id="turn">
        <div className="turn__glow" aria-hidden="true" />
        <div className="container turn__grid">
          <div className="turn__copy">
            <ChapterMarker num="04½" label="The Turn" tone="dark" />
            <h3 className="turn__title" data-reveal>Same person. <em>Different chapter.</em></h3>
            <p className="lead lead--dark" data-reveal>Drag the comb to see what one sitting can change — then come find your own next chapter.</p>
            <blockquote className="turn__quote" data-reveal>“The best compliment isn’t ‘nice haircut.’ It’s ‘you look like yourself.’”</blockquote>
            <CtaLink href="/book/?service=full-celusa" variant="saffron" data-cursor="Book">Book your turn</CtaLink>
          </div>
          <div className="turn__media" data-reveal>
            <span className="turn__halo" aria-hidden="true" />
            <BeforeAfterSlider />
          </div>
        </div>
      </div>

      <LookModal look={modalLook} onClose={() => setModalLook(null)} />
    </section>
  );
}
