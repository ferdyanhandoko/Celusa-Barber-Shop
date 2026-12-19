export const BOOKINGS_KEY = 'celusa:bookings:v1';
export const INTRO_KEY = 'celusa:intro-seen';
const SCHEMA_VERSION = 1;

function hasWindow() {
  return typeof window !== 'undefined';
}

export function isStorageAvailable() {
  if (!hasWindow()) return false;
  try {
    const probe = '__celusa_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function sanitizeBooking(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const required = ['id', 'reference', 'date', 'time', 'name', 'email'];
  if (!required.every((k) => typeof raw[k] === 'string' && raw[k].length > 0)) return null;
  return {
    id: raw.id,
    reference: raw.reference,
    serviceIds: Array.isArray(raw.serviceIds) ? raw.serviceIds.filter((x) => typeof x === 'string') : [],
    addonIds: Array.isArray(raw.addonIds) ? raw.addonIds.filter((x) => typeof x === 'string') : [],
    barberId: typeof raw.barberId === 'string' ? raw.barberId : 'any',
    assignedBarberId: typeof raw.assignedBarberId === 'string' ? raw.assignedBarberId : null,
    date: raw.date,
    time: raw.time,
    durationMin: Number(raw.durationMin) || 0,
    total: Number(raw.total) || 0,
    name: raw.name,
    email: raw.email,
    phone: typeof raw.phone === 'string' ? raw.phone : '',
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    status: 'saved',
    createdAtISO: typeof raw.createdAtISO === 'string' ? raw.createdAtISO : new Date().toISOString(),
  };
}

/** Returns { bookings, recovered, available } */
export function loadBookings() {
  if (!hasWindow()) return { bookings: [], recovered: false, available: false };
  let available = true;
  try {
    const probe = '__celusa_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch {
    available = false;
    return { bookings: [], recovered: false, available };
  }
  let recovered = false;
  try {
    const raw = window.localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return { bookings: [], recovered: false, available };
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.bookings)) {
      recovered = true;
      window.localStorage.removeItem(BOOKINGS_KEY);
      return { bookings: [], recovered, available };
    }
    const bookings = parsed.bookings.map(sanitizeBooking).filter(Boolean);
    if (bookings.length !== parsed.bookings.length) recovered = true;
    return { bookings, recovered, available };
  } catch {
    try { window.localStorage.removeItem(BOOKINGS_KEY); } catch { /* ignore */ }
    return { bookings: [], recovered: true, available };
  }
}

export function persistBookings(bookings) {
  if (!hasWindow()) return { ok: false, error: 'unavailable' };
  try {
    window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify({ version: SCHEMA_VERSION, bookings }));
    return { ok: true, error: null };
  } catch (err) {
    return { ok: false, error: err?.name === 'QuotaExceededError' ? 'quota' : 'unavailable' };
  }
}

export function makeBookingReference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(arr);
  else for (let i = 0; i < 6; i += 1) arr[i] = Math.floor(Math.random() * 1e9);
  for (let i = 0; i < 6; i += 1) out += alphabet[arr[i] % alphabet.length];
  return `CLS-${out}`;
}

export function makeBookingId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `bk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function readIntroSeen() {
  if (!hasWindow()) return true;
  try { return window.sessionStorage.getItem(INTRO_KEY) === '1'; } catch { return true; }
}

export function writeIntroSeen() {
  if (!hasWindow()) return;
  try { window.sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* ignore */ }
}
