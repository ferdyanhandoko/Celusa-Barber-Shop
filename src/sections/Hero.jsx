import React, { useEffect, useRef, useState } from 'react';
import Picture from '../components/Picture.jsx';
import Icon from '../components/Icon.jsx';
import Ribbon from '../components/Ribbon.jsx';
import { CtaLink } from '../components/ui.jsx';
import { findNextAvailable } from '../lib/availability.js';
import { loadBookings } from '../lib/storage.js';
import { formatDateShort } from '../lib/utils.js';

export default function Hero({ business, services, barbers }) {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [canPlayFilm, setCanPlayFilm] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [next, setNext] = useState(null);

  useEffect(() => {
    const { bookings } = loadBookings();
    const service = services.find((s) => s.id === 'signature-cut') || services[0];
    setNext(findNextAvailable({ business, services: [service], addons: [], barbers, bookings, now: new Date() }));
  }, [business, services, barbers]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 1024px)').matches;
    const conn = navigator.connection;
    const slow = conn && (conn.saveData || ['slow-2g', '2g', '3g'].includes(conn.effectiveType));
    if (reduce || !desktop || slow) return undefined;
    setCanPlayFilm(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!canPlayFilm) return undefined;
    const v = videoRef.current;
    if (!v) return undefined;
    v.muted = true;
    const attempt = v.play();
    if (attempt?.catch) attempt.catch(() => setPlaying(false));
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) v.pause();
        else { const p = v.play(); if (p?.catch) p.catch(() => {}); }
      }, { threshold: 0.08 });
      io.observe(v);
    }
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      io?.disconnect();
    };
  }, [canPlayFilm]);

  const toggleFilm = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { const p = v.play(); if (p?.catch) p.catch(() => {}); }
    else v.pause();
  };

  const nextBarber = next?.assignedBarberId ? barbers.find((b) => b.id === next.assignedBarberId) : null;

  return (
    <section className="hero" id="top" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture
          name="hero-poster"
          alt="A barber in a dark apron precision-cutting a seated client’s hair with scissors and comb in the warmly lit Celusa atelier."
          widths={[1344, 1920]}
          sizes="100vw"
          className="hero__poster hero__poster--desktop"
          loading="eager"
          fetchPriority="high"
        />
        <Picture
          name="hero-poster-mobile"
          alt="A barber in a dark apron precision-cutting a seated client’s hair in the warmly lit Celusa atelier."
          widths={[640, 895]}
          sizes="100vw"
          className="hero__poster hero__poster--mobile"
          loading="eager"
          fetchPriority="high"
        />
        {canPlayFilm ? (
          <video
            ref={videoRef}
            className="hero__video"
            poster="/media/hero-poster-1344.webp"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/media/hero-film.webm" type="video/webm" />
            <source src="/media/hero-film.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="hero__wash" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
      </div>

      <div className="hero__ghost" aria-hidden="true">CELUSA</div>
      <Ribbon className="hero__ribbon" />

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow" data-hero="eyebrow">Celusa · Grooming atelier · London</p>
          <h1 className="hero__title" id="hero-title">
            <span className="sr-only">Celusa — </span>
            <span className="hero__title-line" data-hero="line"><span>The art of</span></span>
            <span className="hero__title-line hero__title-line--italic" data-hero="line"><span>arriving.</span></span>
          </h1>
          <p className="hero__lead" data-hero="fade">Precision cuts, sculpted beards, and colour with character — crafted in a room that feels like a well-kept secret.</p>
          <div className="hero__actions" data-hero="fade">
            <CtaLink href="/book/" variant="saffron">Reserve your chair</CtaLink>
            <a className="text-link text-link--light" href="#invitation" data-cursor="Enter">
              <span>Enter the house</span><Icon name="arrowRight" size={18} />
            </a>
          </div>
          <p className="hero__micro" data-hero="fade">By appointment <span aria-hidden="true">·</span> Marylebone, London</p>
        </div>
      </div>

      <div className="hero__side-label" aria-hidden="true">CUT <span>·</span> COLOUR <span>·</span> CHARACTER</div>

      <div className="hero__bottom container">
        <a href="#invitation" className="hero__scroll" data-cursor="Scroll">
          <span className="hero__scroll-label">Scroll to enter</span>
          <span className="hero__scroll-line" aria-hidden="true"><i /></span>
        </a>

        <aside className="quickbook" aria-label="Next available chair">
          <div className="quickbook__top">
            <span className="quickbook__label">The next available chair</span>
            <span className="quickbook__spark" aria-hidden="true"><Icon name="sparkle" size={15} /></span>
          </div>
          <p className="quickbook__value">
            {next ? (
              <><span>{formatDateShort(next.dateKey)}</span><span className="quickbook__dot" aria-hidden="true">·</span><span>{next.time}</span></>
            ) : (
              <span className="quickbook__value-idle">Tue–Sun · By appointment</span>
            )}
          </p>
          <p className="quickbook__helper">
            {next && nextBarber ? `With ${nextBarber.firstName} · a fresh chair, saved in seconds.` : 'A fresh chair, saved in seconds.'}
          </p>
          <a href="/book/" className="quickbook__btn" data-cursor="Book">
            <span>Choose a ritual</span>
            <span className="quickbook__btn-arrow" aria-hidden="true"><Icon name="arrowRight" size={16} /></span>
          </a>
        </aside>
      </div>

      {canPlayFilm ? (
        <button type="button" className="hero__film-toggle" onClick={toggleFilm} aria-label={playing ? 'Pause hero film' : 'Play hero film'} data-cursor={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'pause' : 'play'} size={16} />
          <span>{playing ? 'Pause film' : 'Play film'}</span>
        </button>
      ) : null}
      <div className="hero__vertical-line" aria-hidden="true" />
    </section>
  );
}
