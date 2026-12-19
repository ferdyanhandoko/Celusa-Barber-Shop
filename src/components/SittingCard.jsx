import React from 'react';
import Icon from './Icon.jsx';
import { formatDateLong, formatDuration, formatPrice } from '../lib/utils.js';

export default function SittingCard({ booking, services, addons, barbers, business, variant = 'full', preview = false }) {
  if (!booking) return null;
  const serviceNames = booking.serviceIds.map((id) => services.find((s) => s.id === id)?.name).filter(Boolean);
  const addonNames = (booking.addonIds || []).map((id) => addons.find((a) => a.id === id)?.name).filter(Boolean);
  const chosenBarber = booking.barberId && booking.barberId !== 'any' ? barbers.find((b) => b.id === booking.barberId) : null;
  const assigned = booking.assignedBarberId ? barbers.find((b) => b.id === booking.assignedBarberId) : null;
  const artist = booking.barberId === 'any'
    ? (assigned ? `First available · ${assigned.name}` : 'First available')
    : (chosenBarber?.name || '—');
  const bars = [3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2];

  return (
    <article className={`ticket ticket--${variant} ${preview ? 'ticket--preview' : ''}`}>
      <div className="ticket__band">
        <span className="ticket__brand">CELUSA</span>
        <span className="ticket__label">The Sitting</span>
        <span className="ticket__ref">{preview ? 'New sitting' : booking.reference}</span>
      </div>
      <div className="ticket__body">
        <p className="ticket__kicker">{preview ? 'Your sitting' : 'Your chair awaits'}</p>
        <h4 className="ticket__service">{serviceNames.join(' + ') || 'Your ritual'}</h4>
        {addonNames.length > 0 ? <p className="ticket__addons">+ {addonNames.join(' · ')}</p> : null}
        <dl className="ticket__grid">
          <div><dt>Guest</dt><dd>{booking.name || 'Your name'}</dd></div>
          <div><dt>Artist</dt><dd>{artist}</dd></div>
          <div><dt>Date</dt><dd>{booking.date ? formatDateLong(booking.date) : '—'}</dd></div>
          <div><dt>Hour</dt><dd>{booking.time || '—'} · {formatDuration(booking.durationMin)}</dd></div>
          <div><dt>Total</dt><dd>{formatPrice(booking.total, business)}</dd></div>
          <div><dt>Where</dt><dd>{business.neighborhood}, {business.city}</dd></div>
        </dl>
      </div>
      <div className="ticket__perf" aria-hidden="true" />
      <div className="ticket__foot">
        <span className="ticket__foot-note"><Icon name="check" size={14} /> Saved to this device only</span>
        <span className="ticket__bars" aria-hidden="true">
          {bars.map((w, i) => <i key={i} style={{ width: `${w * 2}px` }} />)}
        </span>
      </div>
    </article>
  );
}
