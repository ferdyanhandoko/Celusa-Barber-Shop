import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './components/Header.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import Cursor from './components/Cursor.jsx';
import Overture from './components/Overture.jsx';
import MobileBookBar from './components/MobileBookBar.jsx';
import Hero from './sections/Hero.jsx';
import Ticker from './sections/Ticker.jsx';
import Invitation from './sections/Invitation.jsx';
import ServiceLedger from './sections/ServiceLedger.jsx';
import Craft from './sections/Craft.jsx';
import Lookbook from './sections/Lookbook.jsx';
import Team from './sections/Team.jsx';
import Voices from './sections/Voices.jsx';
import SittingCta from './sections/SittingCta.jsx';
import Notes from './sections/Notes.jsx';
import Faq from './sections/Faq.jsx';
import Footer from './sections/Footer.jsx';
import { siteData } from './data/index.js';

export default function HomePage() {
  const { business, categories, services, addons, barbers, looks, testimonials, faqs, notes } = siteData;
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis = null;
    let tickerFn = null;
    if (!reduce && fine) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.15 });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
      window.__celusaSetScrollLocked = (locked) => {
        if (!lenis) return;
        if (locked) lenis.stop(); else lenis.start();
      };
    }

    const ctx = gsap.context(() => {
      if (reduce) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.08 });
      tl.from('[data-hero="eyebrow"]', { y: 18, opacity: 0, duration: 0.8 })
        .from('.hero__title-line > span', { yPercent: 112, duration: 1.15, stagger: 0.11 }, '-=0.55')
        .from('[data-hero="fade"]', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.75')
        .from('.quickbook', { y: 28, opacity: 0, duration: 0.8 }, '-=0.55')
        .from('.hero__ribbon', { opacity: 0, duration: 1.4, ease: 'power2.out' }, 0.2);

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.95,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        gsap.to(el, {
          y: () => -el.offsetHeight * speed,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const rafId = window.requestAnimationFrame(refresh);
    const timer = window.setTimeout(refresh, 700);
    window.addEventListener('load', refresh);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
      ctx.revert();
      delete window.__celusaSetScrollLocked;
      if (lenis) {
        if (tickerFn) gsap.ticker.remove(tickerFn);
        lenis.destroy();
      }
    };
  }, []);

  const featured = services.find((s) => s.id === 'full-celusa');

  return (
    <div className="site" ref={rootRef}>
      <Overture />
      <Cursor />
      <Header business={business} onOpenMenu={openMenu} />
      <MenuOverlay open={menuOpen} onClose={closeMenu} business={business} />
      <main id="main">
        <Hero business={business} services={services} barbers={barbers} />
        <Ticker />
        <Invitation />
        <ServiceLedger categories={categories} services={services} business={business} />
        <Craft />
        <Lookbook looks={looks} />
        <Team barbers={barbers} business={business} />
        <Voices testimonials={testimonials} />
        <SittingCta business={business} featured={featured} />
        <Notes notes={notes} />
        <Faq faqs={faqs} business={business} />
      </main>
      <Footer business={business} />
      <MobileBookBar business={business} services={services} barbers={barbers} />
    </div>
  );
}
