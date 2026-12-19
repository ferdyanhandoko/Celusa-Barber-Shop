import React, { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import Ribbon from '../components/Ribbon.jsx';
import { ChapterMarker } from '../components/ui.jsx';

export default function Voices({ testimonials }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const hoverRef = useRef(false);
  const inViewRef = useRef(true);
  const stageRef = useRef(null);
  const total = testimonials.length;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => { inViewRef.current = entry.isIntersecting; }, { threshold: 0.25 });
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused || total < 2) return undefined;
    const id = window.setInterval(() => {
      if (hoverRef.current || document.hidden || !inViewRef.current) return;
      setIdx((i) => (i + 1) % total);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const go = (dir) => setIdx((i) => (i + dir + total) % total);
  const current = testimonials[idx];

  return (
    <section id="voices" className="section voices" aria-labelledby="voices-title">
      <div className="voices__glow" aria-hidden="true" />
      <Ribbon className="voices__ribbon" />
      <div className="container voices__inner">
        <ChapterMarker num="06" label="The Voices" tone="dark" />
        <div className="voices__head">
          <h2 id="voices-title" className="display display--light" data-reveal>What leaves the <em>chair.</em></h2>
          <p className="voices__intro" data-reveal>Kind words from the people who trust us with their reflection.</p>
        </div>

        <div
          className="voices__stage"
          ref={stageRef}
          onMouseEnter={() => { hoverRef.current = true; }}
          onMouseLeave={() => { hoverRef.current = false; }}
          onFocusCapture={() => { hoverRef.current = true; }}
          onBlurCapture={() => { hoverRef.current = false; }}
        >
          <span className="voices__mark" aria-hidden="true">“</span>
          <span className="voices__ghost" aria-hidden="true">WORDS</span>
          <figure className="voices__slide" key={current.id}>
            <blockquote className="voices__quote">
              <p>“{current.quote}”</p>
            </blockquote>
            <figcaption className="voices__author">
              <span className={`voices__monogram voices__monogram--${current.accent}`} aria-hidden="true">{current.monogram}</span>
              <span className="voices__author-text">
                <span className="voices__name">{current.name}</span>
                <span className="voices__meta">{current.meta}</span>
              </span>
            </figcaption>
          </figure>

          <div className="voices__controls">
            <div className="voices__index" aria-hidden="true">
              <span className="voices__index-current">{String(idx + 1).padStart(2, '0')}</span>
              <span className="voices__index-sep">/</span>
              <span className="voices__index-total">{String(total).padStart(2, '0')}</span>
            </div>
            <div className="voices__ticks">
              {testimonials.map((t, i) => (
                <button
                  type="button"
                  key={t.id}
                  className={`voices__tick ${i === idx ? 'is-active' : ''}`}
                  onClick={() => setIdx(i)}
                  aria-label={`Show testimonial ${i + 1} of ${total}: ${t.name}`}
                  aria-current={i === idx ? 'true' : undefined}
                />
              ))}
            </div>
            <div className="voices__buttons">
              <button type="button" className="circle-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Resume automatic testimonials' : 'Pause automatic testimonials'} data-cursor={paused ? 'Play' : 'Pause'}>
                <Icon name={paused ? 'play' : 'pause'} size={16} />
              </button>
              <button type="button" className="circle-btn" onClick={() => go(-1)} aria-label="Previous testimonial" data-cursor="Prev">
                <Icon name="arrowLeft" size={18} />
              </button>
              <button type="button" className="circle-btn" onClick={() => go(1)} aria-label="Next testimonial" data-cursor="Next">
                <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
