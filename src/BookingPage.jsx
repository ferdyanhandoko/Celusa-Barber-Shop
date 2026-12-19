import React, { useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Icon from './components/Icon.jsx';
import Picture from './components/Picture.jsx';
import Seal from './components/Seal.jsx';
import Ribbon from './components/Ribbon.jsx';
import Modal from './components/Modal.jsx';
import SittingCard from './components/SittingCard.jsx';
import { CtaButton } from './components/ui.jsx';
import { siteData } from './data/index.js';
import {
  availabilityMap,
  bookingWindowKeys,
  findNextAvailable,
  generateSlots,
  totalDuration,
  totalPrice,
} from './lib/availability.js';
import {
  BOOKINGS_KEY,
  loadBookings,
  makeBookingId,
  makeBookingReference,
  persistBookings,
} from './lib/storage.js';
import {
  DAY_SHORT,
  MONTH_NAMES,
  buildIcs,
  dateKeyFromParts,
  dateFromKey,
  downloadTextFile,
  formatDateLong,
  formatDateShort,
  formatDuration,
  formatPrice,
  nowInTimeZone,
  pad2,
} from './lib/utils.js';

const STEP_LABELS = ['Ritual', 'Artist', 'Hour', 'Details'];

function SummaryRows({ service, selectedAddons, barberLabel, barberSub, dateKey, time, total, duration, business }) {
  return (
    <div className="summary-rows">
      <div className="summary-rows__row">
        <span className="summary-rows__label">Ritual</span>
        <span className="summary-rows__value">{service ? service.name : 'Not chosen yet'}</span>
        {service ? <span className="summary-rows__meta">{formatDuration(duration)} · {formatPrice(total, business)}</span> : null}
      </div>
      {selectedAddons.length > 0 ? (
        <div className="summary-rows__row summary-rows__row--sub">
          <span className="summary-rows__label">Finishing touches</span>
          <span className="summary-rows__value summary-rows__value--small">{selectedAddons.map((a) => a.name).join(' · ')}</span>
        </div>
      ) : null}
      <div className="summary-rows__row">
        <span className="summary-rows__label">Artist</span>
        <span className="summary-rows__value">{barberLabel}</span>
        {barberSub ? <span className="summary-rows__meta">{barberSub}</span> : null}
      </div>
      <div className="summary-rows__row">
        <span className="summary-rows__label">When</span>
        <span className="summary-rows__value">{dateKey && time ? `${formatDateLong(dateKey)} · ${time}` : 'Not chosen yet'}</span>
      </div>
    </div>
  );
}

export default function BookingPage() {
  const { business, categories, services, addons, barbers } = siteData;

  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(null);
  const [addonIds, setAddonIds] = useState([]);
  const [barberId, setBarberId] = useState('any');
  const [dateKey, setDateKey] = useState(null);
  const [time, setTime] = useState(null);
  const [slotBarber, setSlotBarber] = useState(null);
  const [details, setDetails] = useState({ name: '', email: '', phone: '', notes: '', consent: false });
  const [errors, setErrors] = useState({});
  const [slotError, setSlotError] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [monthCursor, setMonthCursor] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [storageAvail, setStorageAvail] = useState(true);
  const [successBooking, setSuccessBooking] = useState(null);
  const [saving, setSaving] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(null);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [storageLoaded, setStorageLoaded] = useState(false);

  const stepHeadingRef = useRef(null);
  const successHeadingRef = useRef(null);
  const flowTopRef = useRef(null);
  const toastTimer = useRef(null);
  const stepFocusReady = useRef(false);

  const showToast = (message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 4200);
  };

  useEffect(() => () => { if (toastTimer.current) window.clearTimeout(toastTimer.current); }, []);

  // Load local sittings + deep-link params
  useEffect(() => {
    const res = loadBookings();
    setBookings(res.bookings);
    setStorageAvail(res.available);
    setStorageLoaded(true);
    if (res.recovered) showToast('We refreshed your local sittings.');
    const z = nowInTimeZone(new Date(), business.timezone);
    setMonthCursor({ y: Number(z.dateKey.slice(0, 4)), m: Number(z.dateKey.slice(5, 7)) - 1 });

    const params = new URLSearchParams(window.location.search);
    const s = params.get('service');
    if (s && services.some((x) => x.id === s)) setServiceId(s);
    const b = params.get('barber');
    if (b && (b === 'any' || barbers.some((x) => x.id === b))) setBarberId(b);

    const onStorage = (e) => {
      if (e.key === BOOKINGS_KEY || e.key === null) {
        const r = loadBookings();
        setBookings(r.bookings);
        setStorageAvail(r.available);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [business.timezone, services, barbers]);

  const service = useMemo(() => services.find((s) => s.id === serviceId) || null, [services, serviceId]);
  const addonKey = addonIds.join('|');
  const selectedAddons = useMemo(() => addons.filter((a) => addonIds.includes(a.id)), [addons, addonKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const duration = totalDuration(service ? [service] : [], selectedAddons);
  const total = totalPrice(service ? [service] : [], selectedAddons);

  const eligibleBarbers = useMemo(
    () => (service ? barbers.filter((b) => service.barberIds.includes(b.id)) : barbers),
    [barbers, service],
  );

  const chosenBarber = barberId && barberId !== 'any' ? barbers.find((b) => b.id === barberId) : null;
  const assignedBarber = slotBarber ? barbers.find((b) => b.id === slotBarber) : null;

  const barberLabel = barberId === 'any'
    ? 'First available'
    : (chosenBarber ? chosenBarber.name : 'Not chosen yet');
  const barberSub = barberId === 'any' && assignedBarber ? `Matched with ${assignedBarber.name}` : (chosenBarber ? chosenBarber.shortRole : '');

  // Keep selected artist valid for chosen service
  useEffect(() => {
    if (service && barberId && barberId !== 'any' && !service.barberIds.includes(barberId)) {
      setBarberId('any');
      setTime(null);
      setSlotBarber(null);
    }
  }, [service, barberId]);

  const availMap = useMemo(() => {
    if (!service) return null;
    return availabilityMap({
      business,
      barberId: barberId || 'any',
      services: [service],
      addons: selectedAddons,
      barbers,
      bookings,
      now: new Date(),
    });
  }, [business, service, barberId, addonKey, bookings, barbers, selectedAddons]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-select first available date whenever needed
  useEffect(() => {
    if (!service || !availMap) return;
    if (dateKey && (availMap[dateKey] || 0) > 0) return;
    const first = Object.keys(availMap).find((k) => availMap[k] > 0) || null;
    setDateKey(first);
    setTime(null);
    setSlotBarber(null);
  }, [service, availMap, dateKey]);

  // Keep calendar month aligned with the selected date
  useEffect(() => {
    if (!dateKey) return;
    const y = Number(dateKey.slice(0, 4));
    const m = Number(dateKey.slice(5, 7)) - 1;
    setMonthCursor((prev) => (prev && prev.y === y && prev.m === m ? prev : { y, m }));
  }, [dateKey]);

  const zonedNow = nowInTimeZone(new Date(), business.timezone);
  const todayKey = zonedNow.dateKey;

  const slots = useMemo(() => {
    if (!service || !dateKey) return [];
    return generateSlots({
      business,
      dateKey,
      barberId: barberId || 'any',
      services: [service],
      addons: selectedAddons,
      barbers,
      bookings,
      now: nowInTimeZone(new Date(), business.timezone),
    });
  }, [business, service, dateKey, barberId, addonKey, bookings, barbers, selectedAddons]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clear chosen time if it disappeared after a change
  useEffect(() => {
    if (time && !slots.some((s) => s.time === time)) {
      setTime(null);
      setSlotBarber(null);
    }
  }, [slots, time]);

  // Step focus management
  useEffect(() => {
    if (!stepFocusReady.current) { stepFocusReady.current = true; return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = step === 4 ? successHeadingRef.current : stepHeadingRef.current;
    window.requestAnimationFrame(() => target?.focus({ preventScroll: true }));
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }, [step]);

  const resetFlow = ({ closeDrawer = false } = {}) => {
    setStep(0);
    setServiceId(null);
    setAddonIds([]);
    setBarberId('any');
    setDateKey(null);
    setTime(null);
    setSlotBarber(null);
    setDetails({ name: '', email: '', phone: '', notes: '', consent: false });
    setErrors({});
    setSlotError('');
    setActiveCat('all');
    setSuccessBooking(null);
    setSaving(false);
    setSummaryOpen(false);
    if (closeDrawer) setDrawerOpen(false);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const chooseService = (s) => {
    setServiceId(s.id);
    setTime(null);
    setSlotBarber(null);
    setSlotError('');
    setErrors((e) => ({ ...e, service: undefined, time: undefined, form: undefined }));
    if (barberId && barberId !== 'any' && !s.barberIds.includes(barberId)) setBarberId('any');
  };

  const toggleAddon = (id) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setTime(null);
    setSlotBarber(null);
    setSlotError('');
  };

  const chooseBarber = (id) => {
    setBarberId(id);
    setTime(null);
    setSlotBarber(null);
    setSlotError('');
    setErrors((e) => ({ ...e, barber: undefined, time: undefined }));
  };

  const chooseDate = (dayKey) => {
    setDateKey(dayKey);
    setTime(null);
    setSlotBarber(null);
    setSlotError('');
    setErrors((e) => ({ ...e, time: undefined }));
  };

  const chooseTime = (slot) => {
    setTime(slot.time);
    setSlotBarber(slot.assignedBarberId);
    setSlotError('');
    setErrors((e) => ({ ...e, time: undefined }));
  };

  const updateDetail = (field) => (event) => {
    const value = field === 'consent' ? event.target.checked : event.target.value;
    setDetails((d) => ({ ...d, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validateDetails = () => {
    const errs = {};
    if (!details.name.trim()) errs.name = 'Please tell us your name so we know whose chair to warm.';
    if (!details.email.trim()) errs.email = 'Please add an email address for your local receipt.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) errs.email = 'That email address doesn’t look quite right — check for a missing dot or letter.';
    if (business.booking.phoneRequired && !details.phone.trim()) errs.phone = 'Please add a phone number so we can reach you.';
    if (!details.consent) errs.consent = 'Please confirm you’re happy for this sitting to be saved on this device.';
    return errs;
  };

  const confirmBooking = () => {
    if (!storageAvail) {
      setErrors({ form: 'This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.' });
      return;
    }
    const errs = validateDetails();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      window.requestAnimationFrame(() => {
        const first = ['name', 'email', 'phone', 'consent'].find((k) => errs[k]);
        if (first) document.getElementById(`bk-${first}`)?.focus();
      });
      return;
    }
    if (!service || !dateKey || !time) {
      setStep(2);
      setErrors({ time: 'Choose a day and time to continue.' });
      return;
    }
    setSaving(true);
    setErrors({});
    window.setTimeout(() => {
      const fresh = loadBookings();
      if (!fresh.available) {
        setSaving(false);
        setStorageAvail(false);
        setErrors({ form: 'This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.' });
        return;
      }
      const freshSlots = generateSlots({
        business,
        dateKey,
        barberId,
        services: [service],
        addons: selectedAddons,
        barbers,
        bookings: fresh.bookings,
        now: nowInTimeZone(new Date(), business.timezone),
      });
      const match = freshSlots.find((s) => s.time === time);
      if (!match) {
        setSaving(false);
        setBookings(fresh.bookings);
        setStep(2);
        setTime(null);
        setSlotBarber(null);
        setSlotError('That hour just filled on this device. Pick another time and we’ll keep the rest as it is.');
        return;
      }
      const booking = {
        id: makeBookingId(),
        reference: makeBookingReference(),
        serviceIds: [service.id],
        addonIds: selectedAddons.map((a) => a.id),
        barberId,
        assignedBarberId: match.assignedBarberId,
        date: dateKey,
        time,
        durationMin: duration,
        total,
        name: details.name.trim(),
        email: details.email.trim(),
        phone: details.phone.trim(),
        notes: details.notes.trim(),
        status: 'saved',
        createdAtISO: new Date().toISOString(),
      };
      const updated = [...fresh.bookings, booking];
      const saved = persistBookings(updated);
      setSaving(false);
      if (!saved.ok) {
        setStorageAvail(false);
        setErrors({ form: 'This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.' });
        return;
      }
      setBookings(updated);
      setSuccessBooking(booking);
      setSummaryOpen(false);
      setStep(4);
      setToast('Sitting saved to this device.');
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(''), 4200);
    }, 460);
  };

  const handleContinue = () => {
    setErrors({});
    setSlotError('');
    setSummaryOpen(false);
    if (step === 0) {
      if (!service) { setErrors({ service: 'Choose a ritual to continue.' }); return; }
      setStep(1);
      return;
    }
    if (step === 1) {
      if (!barberId) { setErrors({ barber: 'Choose an artist to continue.' }); return; }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!dateKey || !time) { setErrors({ time: 'Choose a day and time to continue.' }); return; }
      setStep(3);
      return;
    }
    if (step === 3) confirmBooking();
  };

  const handleBack = () => {
    setErrors({});
    setSlotError('');
    setSummaryOpen(false);
    setStep((s) => Math.max(0, s - 1));
  };

  const downloadCalendar = () => {
    if (!successBooking) return;
    const serviceNames = successBooking.serviceIds.map((id) => services.find((s) => s.id === id)?.name).filter(Boolean);
    const addonNames = (successBooking.addonIds || []).map((id) => addons.find((a) => a.id === id)?.name).filter(Boolean);
    const ics = buildIcs({ booking: successBooking, business, serviceNames: [...serviceNames, ...addonNames] });
    downloadTextFile(`celusa-${successBooking.reference.toLowerCase()}.ics`, ics);
    setToast('Calendar file downloaded.');
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 4200);
  };

  const releaseBooking = (id) => {
    const fresh = loadBookings();
    const updated = fresh.bookings.filter((b) => b.id !== id);
    const saved = persistBookings(updated);
    if (!saved.ok) {
      setStorageAvail(false);
      showToast('Local storage is unavailable in this browser.');
      return;
    }
    setBookings(updated);
    setConfirmCancel(null);
    showToast('Sitting released.');
    if (successBooking?.id === id) resetFlow({ closeDrawer: true });
  };

  const clearAllLocal = () => {
    const saved = persistBookings([]);
    if (!saved.ok) {
      setStorageAvail(false);
      showToast('Local storage is unavailable in this browser.');
      return;
    }
    setBookings([]);
    setClearConfirm(false);
    showToast('All local sittings cleared.');
    resetFlow({ closeDrawer: true });
  };

  const openDrawer = () => {
    setConfirmCancel(null);
    setClearConfirm(false);
    setDrawerOpen(true);
  };

  // Deep-link default barber hint etc.
  const featuredCategory = (id) => categories.find((c) => c.id === id);
  const filteredServices = activeCat === 'all' ? services : services.filter((s) => s.category === activeCat);

  // During the success state, the summary is locked to the saved booking so availability
  // revalidation (which may clear the live time selection) never alters the receipt view.
  const isSuccess = step === 4 && Boolean(successBooking);
  const successService = isSuccess ? services.find((s) => s.id === successBooking.serviceIds[0]) || null : null;
  const successAddons = isSuccess ? addons.filter((a) => successBooking.addonIds.includes(a.id)) : [];
  const successBarber = isSuccess && successBooking.barberId !== 'any' ? barbers.find((b) => b.id === successBooking.barberId) : null;
  const successAssigned = isSuccess && successBooking.assignedBarberId ? barbers.find((b) => b.id === successBooking.assignedBarberId) : null;
  const summaryService = isSuccess ? successService : service;
  const summaryAddons = isSuccess ? successAddons : selectedAddons;
  const summaryBarberLabel = isSuccess
    ? (successBooking.barberId === 'any' ? 'First available' : (successBarber?.name || '—'))
    : barberLabel;
  const summaryBarberSub = isSuccess
    ? (successBooking.barberId === 'any' && successAssigned ? `Matched with ${successAssigned.name}` : (successBarber?.shortRole || ''))
    : barberSub;
  const summaryDateKey = isSuccess ? successBooking.date : dateKey;
  const summaryTime = isSuccess ? successBooking.time : time;
  const summaryTotal = isSuccess ? successBooking.total : total;
  const summaryDuration = isSuccess ? successBooking.durationMin : duration;

  const previewBooking = {
    serviceIds: service ? [service.id] : [],
    addonIds: selectedAddons.map((a) => a.id),
    barberId: barberId || 'any',
    assignedBarberId: barberId === 'any' ? slotBarber : barberId,
    date: dateKey,
    time,
    durationMin: duration,
    total,
    name: details.name.trim() || 'Your name',
    reference: 'NEW',
  };

  const upcoming = bookings
    .filter((b) => b.date >= todayKey)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const earlier = bookings
    .filter((b) => b.date < todayKey)
    .sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`));

  // Calendar data
  let calendar = null;
  if (monthCursor && availMap) {
    const { y, m } = monthCursor;
    const firstDow = new Date(y, m, 1).getDay();
    const totalDays = new Date(y, m + 1, 0).getDate();
    const cells = [
      ...Array.from({ length: firstDow }, () => null),
      ...Array.from({ length: totalDays }, (_, i) => dateKeyFromParts(y, m + 1, i + 1)),
    ];
    const { keys } = bookingWindowKeys(business);
    const minKey = keys[0];
    const maxKey = keys[keys.length - 1];
    const monthStr = `${y}-${pad2(m + 1)}`;
    const canPrev = monthStr > minKey.slice(0, 7);
    const canNext = monthStr < maxKey.slice(0, 7);
    calendar = {
      y, m, cells, minKey, maxKey, canPrev, canNext,
      label: `${MONTH_NAMES[m]} ${y}`,
      prev: () => setMonthCursor((c) => (c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 })),
      next: () => setMonthCursor((c) => (c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 })),
    };
  }

  const slotGroups = [
    { label: 'Morning', items: slots.filter((s) => s.minutes < 12 * 60) },
    { label: 'Afternoon', items: slots.filter((s) => s.minutes >= 12 * 60 && s.minutes < 17 * 60) },
    { label: 'Evening', items: slots.filter((s) => s.minutes >= 17 * 60) },
  ].filter((g) => g.items.length > 0);

  const nextAvailableFor = (id) => (service
    ? findNextAvailable({ business, barberId: id, services: [service], addons: selectedAddons, barbers, bookings, now: new Date() })
    : null);

  const jumpToNextAvailable = () => {
    if (!service) return;
    const next = findNextAvailable({ business, barberId: barberId || 'any', services: [service], addons: selectedAddons, barbers, bookings, now: new Date() });
    if (next) {
      setDateKey(next.dateKey);
      setTime(null);
      setSlotBarber(null);
      setSlotError('');
    }
  };

  return (
    <div className="booking-page">
      <Header business={business} variant="booking" onOpenSittings={openDrawer} sittingsCount={bookings.length} />

      <div className="booking-mobile-summary">
        <button type="button" className="booking-mobile-summary__bar" aria-expanded={summaryOpen} aria-controls="booking-mobile-panel" onClick={() => setSummaryOpen((v) => !v)}>
          <span className="booking-mobile-summary__eyebrow">The Sitting</span>
          <span className="booking-mobile-summary__value">
            {service ? `${service.name} · ${formatPrice(total, business)}` : 'Choose your ritual'}
          </span>
          <Icon name={summaryOpen ? 'chevronDown' : 'chevronRight'} size={18} />
        </button>
        {summaryOpen ? (
          <div className="booking-mobile-summary__panel" id="booking-mobile-panel">
            <SummaryRows service={summaryService} selectedAddons={summaryAddons} barberLabel={summaryBarberLabel} barberSub={summaryBarberSub} dateKey={summaryDateKey} time={summaryTime} total={summaryTotal} duration={summaryDuration} business={business} />
            <p className="booking-summary__note">Saved on this device only. Nothing is sent to Celusa.</p>
          </div>
        ) : null}
      </div>

      <main id="main" className="booking-main">
        <div className="booking-layout">
          <aside className="booking-summary" aria-label="Your sitting summary">
            <div className="booking-summary__glow" aria-hidden="true" />
            <Ribbon className="booking-summary__ribbon" />
            <div className="booking-summary__inner">
              <div className="booking-summary__top">
                <span className="eyebrow">The Sitting</span>
                <Seal className="booking-summary__seal" spin={false} />
              </div>
              <h2 className="booking-summary__heading">Your sitting <em>so far.</em></h2>
              <ol className="booking-steps" aria-label="Booking progress">
                {STEP_LABELS.map((label, i) => {
                  const state = step === 4 || i < step ? 'done' : i === step ? 'current' : 'todo';
                  return (
                    <li key={label} className={`booking-steps__item is-${state}`} aria-current={i === step && step < 4 ? 'step' : undefined}>
                      <span className="booking-steps__n">0{i + 1}</span>
                      <span className="booking-steps__label">{label}</span>
                      <span className="booking-steps__dot" aria-hidden="true" />
                    </li>
                  );
                })}
              </ol>
              <SummaryRows service={summaryService} selectedAddons={summaryAddons} barberLabel={summaryBarberLabel} barberSub={summaryBarberSub} dateKey={summaryDateKey} time={summaryTime} total={summaryTotal} duration={summaryDuration} business={business} />
              <div className="booking-summary__total">
                <span className="booking-summary__total-label">Total</span>
                <strong className="booking-summary__total-value">{summaryService ? formatPrice(summaryTotal, business) : '—'}</strong>
                <span className="booking-summary__total-time">{summaryService ? formatDuration(summaryDuration) : ''}</span>
              </div>
              <p className="booking-summary__note"><Icon name="check" size={14} /> Saved on this device only. Nothing is sent to Celusa.</p>
            </div>
          </aside>

          <section className="booking-flow" aria-label="Reserve your chair" ref={flowTopRef}>
            {step < 4 ? (
              <>
                <header className="booking-flow__header">
                  <div className="booking-flow__meta">
                    <span className="eyebrow">Celusa · The Sitting</span>
                    <span className="booking-flow__act">Act {String(step + 1).padStart(2, '0')} / 04</span>
                  </div>
                  <h1 className="booking-flow__title">Reserve your <em>chair.</em></h1>
                  <p className="booking-flow__intro">Four short acts. One very good decision.</p>
                  <div className="booking-progress" aria-hidden="true">
                    {STEP_LABELS.map((label, i) => <span key={label} className={i <= step ? 'is-filled' : ''} />)}
                  </div>
                </header>

                {!storageAvail && storageLoaded ? (
                  <p className="storage-banner" role="alert">This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.</p>
                ) : null}

                {step === 0 ? (
                  <div className="booking-step">
                    <h2 className="booking-step__title" ref={stepHeadingRef} tabIndex={-1}>Choose your <em>ritual.</em></h2>
                    <p className="booking-step__lead">Start with what you came for. You can add a finishing touch once you’ve found your ritual.</p>
                    {errors.service ? <p className="form-error" role="alert">{errors.service}</p> : null}

                    <div className="booking-cats" role="group" aria-label="Filter rituals by category">
                      <button type="button" className={`pill ${activeCat === 'all' ? 'is-active' : ''}`} onClick={() => setActiveCat('all')} aria-pressed={activeCat === 'all'}>All <span>{services.length}</span></button>
                      {categories.map((c) => (
                        <button key={c.id} type="button" className={`pill pill--${c.accent} ${activeCat === c.id ? 'is-active' : ''}`} onClick={() => setActiveCat(c.id)} aria-pressed={activeCat === c.id}>
                          {c.name} <span>{services.filter((s) => s.category === c.id).length}</span>
                        </button>
                      ))}
                    </div>

                    <div className="booking-services">
                      {filteredServices.map((s) => {
                        const c = featuredCategory(s.category) || categories[0];
                        const selected = serviceId === s.id;
                        return (
                          <button
                            type="button"
                            key={s.id}
                            className={`service-option service-option--${c.accent} ${selected ? 'is-selected' : ''}`}
                            onClick={() => chooseService(s)}
                            aria-pressed={selected}
                            data-cursor={selected ? 'Selected' : 'Select'}
                          >
                            <span className="service-option__radio" aria-hidden="true"><span /></span>
                            <span className="service-option__body">
                              <span className="service-option__top">
                                <span className="service-option__cat">{c.name}</span>
                                {s.popular ? <span className="service-option__flag">House favourite</span> : null}
                              </span>
                              <span className="service-option__name">{s.name}</span>
                              <span className="service-option__short">{s.short}</span>
                              <span className="service-option__meta">
                                <span><Icon name="clock" size={14} /> {formatDuration(s.durationMin)}</span>
                                <span className="service-option__price">{s.priceType === 'from' ? 'from ' : ''}{formatPrice(s.price, business)}</span>
                              </span>
                              {selected && s.priceNote ? <span className="service-option__note">{s.priceNote}</span> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="booking-addons">
                      <div className="booking-addons__head">
                        <h3>Make it a full ritual</h3>
                        <p>Optional finishing touches, added to your sitting.</p>
                      </div>
                      <div className="booking-addons__grid">
                        {addons.map((a) => {
                          const checked = addonIds.includes(a.id);
                          return (
                            <label className={`addon ${checked ? 'is-checked' : ''}`} key={a.id}>
                              <input type="checkbox" checked={checked} onChange={() => toggleAddon(a.id)} />
                              <span className="addon__check" aria-hidden="true"><Icon name="check" size={14} /></span>
                              <span className="addon__body">
                                <span className="addon__name">{a.name}</span>
                                <span className="addon__desc">{a.description}</span>
                                <span className="addon__meta">+{formatDuration(a.durationMin)} · +{formatPrice(a.price, business)}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="booking-step">
                    <h2 className="booking-step__title" ref={stepHeadingRef} tabIndex={-1}>Choose your <em>artist.</em></h2>
                    <p className="booking-step__lead">Every chair has its own signature. Choose a barber, or let the house match you with the right hands.</p>
                    {errors.barber ? <p className="form-error" role="alert">{errors.barber}</p> : null}
                    {service && eligibleBarbers.length < barbers.length ? (
                      <p className="booking-hint">Showing the artists available for {service.name}.</p>
                    ) : null}
                    <div className="booking-barbers">
                      <button
                        type="button"
                        className={`barber-option barber-option--any ${barberId === 'any' ? 'is-selected' : ''}`}
                        onClick={() => chooseBarber('any')}
                        aria-pressed={barberId === 'any'}
                        data-cursor={barberId === 'any' ? 'Selected' : 'Select'}
                      >
                        <span className="barber-option__mono" aria-hidden="true"><Seal spin={false} /></span>
                        <span className="barber-option__info">
                          <span className="barber-option__role">The house</span>
                          <span className="barber-option__name">First available</span>
                          <span className="barber-option__bio">Trust the house. We’ll match you with the right hands for your ritual.</span>
                          {(() => {
                            const next = nextAvailableFor('any');
                            return next ? <span className="barber-option__next">Next: {formatDateShort(next.dateKey)} · {next.time}</span> : null;
                          })()}
                        </span>
                        <span className="barber-option__check" aria-hidden="true"><Icon name="check" size={15} /></span>
                      </button>

                      {eligibleBarbers.map((b) => {
                        const selected = barberId === b.id;
                        const next = nextAvailableFor(b.id);
                        return (
                          <button
                            type="button"
                            key={b.id}
                            className={`barber-option barber-option--${b.accent} ${selected ? 'is-selected' : ''}`}
                            onClick={() => chooseBarber(b.id)}
                            aria-pressed={selected}
                            data-cursor={selected ? 'Selected' : 'Select'}
                          >
                            <span className="barber-option__pic">
                              <Picture name={b.image} alt="" ariaHidden widths={[640, 864]} sizes="(min-width: 1024px) 170px, 130px" />
                            </span>
                            <span className="barber-option__info">
                              <span className="barber-option__role">{b.role}</span>
                              <span className="barber-option__name">{b.name}</span>
                              <span className="barber-option__pills">{b.specialties.map((sp) => <span key={sp}>{sp}</span>)}</span>
                              {next ? <span className="barber-option__next">Next: {formatDateShort(next.dateKey)} · {next.time}</span> : <span className="barber-option__next">No chairs in the next 60 days</span>}
                            </span>
                            <span className="barber-option__check" aria-hidden="true"><Icon name="check" size={15} /></span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="booking-step">
                    <h2 className="booking-step__title" ref={stepHeadingRef} tabIndex={-1}>Choose your <em>hour.</em></h2>
                    <p className="booking-step__lead">Choose the day and hour that suit you. Times shown are in {business.city} time ({business.timezone}).</p>
                    {(errors.time || slotError) ? <p className="form-error" role="alert">{slotError || errors.time}</p> : null}
                    {service && calendar ? (
                      <div className="booking-hours">
                        <div className="calendar">
                          <div className="calendar__head">
                            <button type="button" className="circle-btn circle-btn--small" onClick={calendar.prev} disabled={!calendar.canPrev} aria-label="Previous month"><Icon name="chevronLeft" size={18} /></button>
                            <h3 className="calendar__month" aria-live="polite">{calendar.label}</h3>
                            <button type="button" className="circle-btn circle-btn--small" onClick={calendar.next} disabled={!calendar.canNext} aria-label="Next month"><Icon name="chevronRight" size={18} /></button>
                          </div>
                          <div className="calendar__dow" aria-hidden="true">
                            {DAY_SHORT.map((d) => <span key={d}>{d}</span>)}
                          </div>
                          <div className="calendar__grid" role="grid" aria-label={`${calendar.label} availability`}>
                            {calendar.cells.map((dayKey, i) => {
                              if (!dayKey) return <span key={`empty-${i}`} className="calendar__empty" aria-hidden="true" />;
                              const inWindow = dayKey >= calendar.minKey && dayKey <= calendar.maxKey;
                              const count = inWindow ? (availMap[dayKey] || 0) : 0;
                              const disabled = !inWindow || count === 0;
                              const selected = dayKey === dateKey;
                              const isToday = dayKey === todayKey;
                              const labelDate = formatDateLong(dayKey, { year: true });
                              return (
                                <button
                                  key={dayKey}
                                  type="button"
                                  className={`calendar__day ${selected ? 'is-selected' : ''} ${isToday ? 'is-today' : ''} ${count > 0 ? 'has-slots' : ''}`}
                                  disabled={disabled}
                                  onClick={() => chooseDate(dayKey)}
                                  aria-pressed={selected}
                                  aria-label={disabled ? `${labelDate} — unavailable` : `${labelDate} — ${count} ${count === 1 ? 'sitting' : 'sittings'} available`}
                                  data-cursor={disabled ? undefined : 'Select'}
                                >
                                  <span className="calendar__day-num">{Number(dayKey.slice(8, 10))}</span>
                                  {count > 0 ? <span className="calendar__day-dot" aria-hidden="true" /> : null}
                                </button>
                              );
                            })}
                          </div>
                          <div className="calendar__legend" aria-hidden="true">
                            <span><i className="dot dot--available" /> Available</span>
                            <span><i className="dot dot--selected" /> Selected</span>
                            <span><i className="dot dot--off" /> Unavailable</span>
                          </div>
                        </div>

                        <div className="slots">
                          {dateKey ? (
                            <>
                              <div className="slots__head">
                                <h3 className="slots__date">{formatDateLong(dateKey)}</h3>
                                <p className="slots__barber">{barberId === 'any' ? 'First available artist' : `With ${chosenBarber?.name || 'your chosen artist'}`}</p>
                              </div>
                              {slots.length > 0 ? (
                                <div className="slots__groups">
                                  {slotGroups.map((group) => (
                                    <div className="slots__group" key={group.label}>
                                      <span className="slots__group-label">{group.label}</span>
                                      <div className="slots__list">
                                        {group.items.map((slot) => {
                                          const selected = time === slot.time;
                                          return (
                                            <button
                                              key={slot.time}
                                              type="button"
                                              className={`slot ${selected ? 'is-selected' : ''}`}
                                              onClick={() => chooseTime(slot)}
                                              aria-pressed={selected}
                                              aria-label={`${slot.time}${barberId === 'any' ? ` with ${barbers.find((b) => b.id === slot.assignedBarberId)?.firstName || 'first available'}` : ''}`}
                                              data-cursor="Select"
                                            >
                                              {slot.time}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="slots__empty">
                                  <p>No chairs left on this day.</p>
                                  <button type="button" className="btn btn--secondary-dark btn--small" onClick={jumpToNextAvailable}>
                                    <span className="btn__label">Show the next available day</span>
                                    <span className="btn__coin" aria-hidden="true"><Icon name="arrowRight" size={16} /></span>
                                  </button>
                                </div>
                              )}
                            </>
                          ) : (
                            <p className="slots__placeholder">Choose a date on the calendar to see available hours.</p>
                          )}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {step === 3 ? (
                  <div className="booking-step">
                    <h2 className="booking-step__title" ref={stepHeadingRef} tabIndex={-1}>Your <em>details.</em></h2>
                    <p className="booking-step__lead">So we know whose chair to warm.</p>
                    {errors.form ? <p className="form-error" role="alert">{errors.form}</p> : null}

                    <form className="booking-form" noValidate onSubmit={(e) => { e.preventDefault(); confirmBooking(); }}>
                      <div className="form-grid">
                        <div className={`field ${errors.name ? 'has-error' : ''}`}>
                          <label htmlFor="bk-name">Full name</label>
                          <input id="bk-name" name="name" type="text" autoComplete="name" value={details.name} onChange={updateDetail('name')} aria-invalid={errors.name ? 'true' : undefined} aria-describedby={errors.name ? 'bk-name-error' : undefined} required />
                          {errors.name ? <p className="field__error" id="bk-name-error">{errors.name}</p> : null}
                        </div>
                        <div className={`field ${errors.email ? 'has-error' : ''}`}>
                          <label htmlFor="bk-email">Email address</label>
                          <input id="bk-email" name="email" type="email" autoComplete="email" value={details.email} onChange={updateDetail('email')} aria-invalid={errors.email ? 'true' : undefined} aria-describedby={errors.email ? 'bk-email-error' : undefined} required />
                          {errors.email ? <p className="field__error" id="bk-email-error">{errors.email}</p> : null}
                        </div>
                        <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                          <label htmlFor="bk-phone">Phone number {business.booking.phoneRequired ? '' : <span className="field__optional">(optional)</span>}</label>
                          <input id="bk-phone" name="phone" type="tel" autoComplete="tel" value={details.phone} onChange={updateDetail('phone')} aria-invalid={errors.phone ? 'true' : undefined} aria-describedby={errors.phone ? 'bk-phone-error' : undefined} required={business.booking.phoneRequired} />
                          {errors.phone ? <p className="field__error" id="bk-phone-error">{errors.phone}</p> : null}
                        </div>
                        <div className="field field--full">
                          <label htmlFor="bk-notes">Anything your barber should know? <span className="field__optional">(optional)</span></label>
                          <textarea id="bk-notes" name="notes" rows="3" value={details.notes} onChange={updateDetail('notes')} aria-describedby="bk-notes-help" />
                          <p className="field__help" id="bk-notes-help">Hair history, sensitivities, or a photo you plan to show us.</p>
                        </div>
                      </div>
                      <label className={`consent ${errors.consent ? 'has-error' : ''}`}>
                        <input id="bk-consent" type="checkbox" checked={details.consent} onChange={updateDetail('consent')} aria-invalid={errors.consent ? 'true' : undefined} aria-describedby={errors.consent ? 'bk-consent-error' : undefined} />
                        <span className="consent__box" aria-hidden="true"><Icon name="check" size={14} /></span>
                        <span className="consent__text">Save this sitting on this device. I understand this is a portfolio experience and my details are not sent anywhere.</span>
                      </label>
                      {errors.consent ? <p className="field__error" id="bk-consent-error" role="alert">{errors.consent}</p> : null}
                    </form>

                    <div className="booking-review">
                      <div className="booking-review__head">
                        <h3>One last look.</h3>
                        <div className="booking-review__edit">
                          <button type="button" onClick={() => setStep(0)}>Edit ritual</button>
                          <button type="button" onClick={() => setStep(1)}>Edit artist</button>
                          <button type="button" onClick={() => setStep(2)}>Edit hour</button>
                        </div>
                      </div>
                      <SittingCard booking={previewBooking} services={services} addons={addons} barbers={barbers} business={business} variant="preview" preview />
                    </div>
                  </div>
                ) : null}

                <div className="booking-actions">
                  {step > 0 ? (
                    <button type="button" className="back-btn" onClick={handleBack} disabled={saving}>
                      <Icon name="arrowLeft" size={17} /><span>Back</span>
                    </button>
                  ) : <span className="booking-actions__spacer" aria-hidden="true" />}
                  <CtaButton type="button" variant={step === 3 ? 'oxblood' : 'oxblood'} onClick={handleContinue} disabled={saving} data-cursor={step === 3 ? 'Confirm' : 'Continue'}>
                    {saving ? 'Saving your sitting…' : step === 3 ? 'Confirm my sitting' : 'Continue'}
                  </CtaButton>
                </div>
              </>
            ) : (
              <div className="booking-success">
                <p className="eyebrow">The Sitting · Confirmed on this device</p>
                <h1 className="booking-flow__title booking-success__title" ref={successHeadingRef} tabIndex={-1}>Your chair <em>awaits.</em></h1>
                <p className="booking-success__lead">Your sitting is saved on this device. Keep your reference below — it lives in this browser only.</p>
                <p className="booking-success__note"><Icon name="check" size={15} /> Saved to this device · No data was sent to Celusa.</p>
                <div className="booking-success__ticket">
                  <SittingCard booking={successBooking} services={services} addons={addons} barbers={barbers} business={business} variant="full" />
                </div>
                <div className="booking-success__actions">
                  <CtaButton type="button" variant="oxblood" icon="calendar" onClick={downloadCalendar} data-cursor="Download">Add to calendar</CtaButton>
                  <CtaButton type="button" variant="secondary-dark" icon="arrowRight" onClick={() => resetFlow()} data-cursor="Book">Book another sitting</CtaButton>
                  <button type="button" className="text-link text-link--dark" onClick={openDrawer} data-cursor="View"><span>View my sittings</span><Icon name="arrowRight" size={17} /></button>
                </div>
                <p className="booking-success__small">Payment is taken at the house. Nothing is charged online.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Modal open={drawerOpen} onClose={() => setDrawerOpen(false)} labelledBy="sittings-title" className="sittings-drawer" closeLabel="Close my sittings">
        <div className="drawer">
          <p className="eyebrow">Saved in this browser only</p>
          <h2 id="sittings-title" className="drawer__title">My <em>sittings.</em></h2>
          <p className="drawer__lead">Your chair is kept on this device. Nothing here is sent to Celusa.</p>

          {bookings.length === 0 ? (
            <div className="drawer__empty">
              <Seal className="drawer__empty-seal" spin={false} />
              <h3>No sittings saved yet.</h3>
              <p>Your chair is still warm. Choose a ritual and we’ll keep it here for you.</p>
              <CtaButton type="button" variant="oxblood" onClick={() => resetFlow({ closeDrawer: true })} data-cursor="Book">Choose a ritual</CtaButton>
            </div>
          ) : (
            <div className="drawer__lists">
              {upcoming.length > 0 ? (
                <section aria-labelledby="drawer-upcoming">
                  <h3 className="drawer__section-title" id="drawer-upcoming">Upcoming</h3>
                  <div className="drawer__items">
                    {upcoming.map((b) => (
                      <div className="drawer__item" key={b.id}>
                        <SittingCard booking={b} services={services} addons={addons} barbers={barbers} business={business} variant="compact" />
                        {confirmCancel === b.id ? (
                          <div className="drawer__confirm" role="group" aria-label="Confirm releasing sitting">
                            <p><strong>Release this chair?</strong> This removes the sitting from this device. You can always book again.</p>
                            <div className="drawer__confirm-actions">
                              <button type="button" className="btn btn--tiny btn--ink" onClick={() => setConfirmCancel(null)}>Keep sitting</button>
                              <button type="button" className="btn btn--tiny btn--destructive" onClick={() => releaseBooking(b.id)}>Release chair</button>
                            </div>
                          </div>
                        ) : (
                          <button type="button" className="drawer__release" onClick={() => setConfirmCancel(b.id)}>Release chair</button>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {earlier.length > 0 ? (
                <section aria-labelledby="drawer-earlier">
                  <h3 className="drawer__section-title" id="drawer-earlier">Earlier</h3>
                  <div className="drawer__items drawer__items--earlier">
                    {earlier.map((b) => (
                      <div className="drawer__item drawer__item--past" key={b.id}>
                        <SittingCard booking={b} services={services} addons={addons} barbers={barbers} business={business} variant="compact" />
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          )}

          <div className="drawer__foot">
            {bookings.length > 0 ? (
              clearConfirm ? (
                <div className="drawer__confirm drawer__confirm--clear" role="group" aria-label="Confirm clearing local data">
                  <p><strong>Clear all local data?</strong> This removes every sitting saved in this browser.</p>
                  <div className="drawer__confirm-actions">
                    <button type="button" className="btn btn--tiny btn--ink" onClick={() => setClearConfirm(false)}>Keep my sittings</button>
                    <button type="button" className="btn btn--tiny btn--destructive" onClick={clearAllLocal}>Clear all local data</button>
                  </div>
                </div>
              ) : (
                <button type="button" className="drawer__clear" onClick={() => setClearConfirm(true)}>Clear all local data</button>
              )
            ) : null}
            <button type="button" className="btn btn--secondary-light btn--small drawer__done" onClick={() => setDrawerOpen(false)}><span className="btn__label">Done</span></button>
          </div>
        </div>
      </Modal>

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <Icon name="check" size={16} /><span>{toast}</span>
      </div>
    </div>
  );
}
