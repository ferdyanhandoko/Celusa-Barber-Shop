import React, { useEffect, useRef, useState } from 'react';

/** Desktop-only enhanced cursor. Native cursor stays visible on touch, keyboard and reduced-motion. */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    document.documentElement.classList.add('has-custom-cursor');
    let raf = 0;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let currentLabel = '';
    let currentActive = false;

    const render = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target instanceof Element ? e.target.closest('[data-cursor], a, button, [role="button"], summary, label, input, textarea, select') : null;
      const isTextInput = target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      let nextLabel = '';
      let nextActive = false;
      if (target && !isTextInput) {
        const explicit = target.getAttribute('data-cursor');
        if (explicit) nextLabel = explicit;
        else if (target.matches('a, button, [role="button"], summary')) nextActive = true;
      }
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextActive !== currentActive) {
        currentActive = nextActive;
        setActive(nextActive);
      }
    };
    const onLeave = () => { pos.x = -100; pos.y = -100; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <span ref={dotRef} className="cursor__dot" />
      <span ref={ringRef} className={`cursor__ring ${active || label ? 'is-active' : ''} ${label ? 'has-label' : ''}`}>
        <span className="cursor__label">{label}</span>
      </span>
    </div>
  );
}
