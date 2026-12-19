import React, { useEffect, useState } from 'react';
import Seal from './Seal.jsx';
import { readIntroSeen, writeIntroSeen } from '../lib/storage.js';

/** Opening Overture — once per browser session, skipped under reduced motion. */
export default function Overture() {
  const [phase, setPhase] = useState('hidden');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || readIntroSeen()) return undefined;
    writeIntroSeen();
    setPhase('playing');
    const t1 = window.setTimeout(() => setPhase('leaving'), 920);
    const t2 = window.setTimeout(() => setPhase('hidden'), 1560);
    const skip = () => { setPhase('leaving'); window.setTimeout(() => setPhase('hidden'), 320); };
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, []);

  if (phase === 'hidden') return null;
  return (
    <div className={`overture overture--${phase}`} aria-hidden="true">
      <div className="overture__panel overture__panel--l" />
      <div className="overture__panel overture__panel--r" />
      <div className="overture__center">
        <Seal className="overture__seal" />
        <div className="overture__word">CELUSA</div>
        <div className="overture__rule"><span /></div>
      </div>
    </div>
  );
}
