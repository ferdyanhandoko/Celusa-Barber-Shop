export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function parseTimeToMinutes(hhmm) {
  if (!hhmm) return 0;
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToLabel(total) {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${pad2(h)}:${pad2(m)}`;
}

export function dateKeyFromParts(year, month, day) {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function dateFromKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function dateKeyFromDate(date) {
  return dateKeyFromParts(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function weekdayFromKey(dateKey) {
  return dateFromKey(dateKey).getDay();
}

export function addDaysToKey(dateKey, delta) {
  const d = dateFromKey(dateKey);
  d.setDate(d.getDate() + delta);
  return dateKeyFromDate(d);
}

export function daysBetweenKeys(startKey, endKey) {
  const a = dateFromKey(startKey).getTime();
  const b = dateFromKey(endKey).getTime();
  return Math.round((b - a) / 86400000);
}

/** Returns the current date/time parts in a specific IANA timezone. */
export function nowInTimeZone(now, timeZone) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    weekday: 'short',
  });
  const parts = {};
  for (const p of fmt.formatToParts(now)) {
    if (p.type !== 'literal') parts[p.type] = p.value;
  }
  const shortMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(parts.hour) % 24;
  return {
    dateKey: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: hour * 60 + Number(parts.minute),
    weekday: shortMap[parts.weekday] ?? new Date(now).getUTCDay(),
  };
}

export function formatPrice(amount, business, options = {}) {
  const formatted = new Intl.NumberFormat(business.locale || 'en-GB', {
    style: 'currency',
    currency: business.currency || 'GBP',
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    minimumFractionDigits: 0,
    ...options,
  }).format(amount);
  return formatted;
}

export function formatDuration(totalMin) {
  if (!totalMin) return '0 min';
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h && m) return `${h}h ${m}m`;
  if (h) return `${h}h`;
  return `${m} min`;
}

export function formatDateLong(dateKey, opts = {}) {
  const d = dateFromKey(dateKey);
  const weekday = opts.weekday !== false;
  const month = opts.month !== false;
  const year = opts.year ? 'numeric' : undefined;
  const date = d.toLocaleDateString('en-GB', { weekday: weekday ? 'long' : undefined, day: 'numeric', month: month ? 'long' : undefined, year });
  return date;
}

export function formatDateShort(dateKey) {
  const d = dateFromKey(dateKey);
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function getHoursForWeekday(business, weekday) {
  const dayName = DAY_NAMES[weekday];
  return business.hours.find((h) => h.day === dayName) || { closed: true };
}

export function getOpenStatus(business, now = new Date()) {
  const zoned = nowInTimeZone(now, business.timezone);
  const today = getHoursForWeekday(business, zoned.weekday);
  if (!today.closed) {
    const open = parseTimeToMinutes(today.open);
    const close = parseTimeToMinutes(today.close);
    if (zoned.minutes >= open && zoned.minutes < close) {
      const closingSoon = close - zoned.minutes <= 60;
      return {
        isOpen: true,
        closingSoon,
        label: closingSoon ? `Open · closes ${today.close}` : `Open now · until ${today.close}`,
        shortLabel: `Open until ${today.close}`,
        today,
      };
    }
    if (zoned.minutes < open) {
      return {
        isOpen: false,
        closingSoon: false,
        label: `Closed · Opens today at ${today.open}`,
        shortLabel: `Opens today at ${today.open}`,
        today,
      };
    }
  }
  for (let i = 1; i <= 7; i += 1) {
    const wd = (zoned.weekday + i) % 7;
    const h = getHoursForWeekday(business, wd);
    if (!h.closed) {
      const label = i === 1 ? `Opens tomorrow at ${h.open}` : `Opens ${DAY_NAMES[wd]} at ${h.open}`;
      return { isOpen: false, closingSoon: false, label: `Closed · ${label}`, shortLabel: label, today };
    }
  }
  return { isOpen: false, closingSoon: false, label: 'Closed', shortLabel: 'Closed', today };
}

export function escapeIcsText(str = '') {
  return String(str).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function foldIcsLine(line) {
  if (line.length <= 73) return line;
  const chunks = [];
  let rest = line;
  chunks.push(rest.slice(0, 73));
  rest = rest.slice(73);
  while (rest.length > 72) {
    chunks.push(' ' + rest.slice(0, 72));
    rest = rest.slice(72);
  }
  if (rest.length) chunks.push(' ' + rest);
  return chunks.join('\r\n');
}

/** Convert a local wall-clock time in an IANA zone to UTC Date. */
export function zonedWallTimeToUtc(dateKey, time, timeZone) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const target = Date.UTC(y, m - 1, d, hh, mm, 0);
  let guess = new Date(target);
  for (let i = 0; i < 2; i += 1) {
    const parts = {};
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    });
    for (const p of fmt.formatToParts(guess)) if (p.type !== 'literal') parts[p.type] = p.value;
    const asUtc = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour) % 24, Number(parts.minute), Number(parts.second));
    const offset = asUtc - guess.getTime();
    guess = new Date(target - offset);
  }
  return guess;
}

function formatUtcIcs(date) {
  return [
    date.getUTCFullYear(),
    pad2(date.getUTCMonth() + 1),
    pad2(date.getUTCDate()),
    'T',
    pad2(date.getUTCHours()),
    pad2(date.getUTCMinutes()),
    pad2(date.getUTCSeconds()),
    'Z',
  ].join('');
}

export function buildIcs({ booking, business, serviceNames }) {
  const start = zonedWallTimeToUtc(booking.date, booking.time, business.timezone);
  const end = new Date(start.getTime() + booking.durationMin * 60000);
  const now = new Date();
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Celusa//Grooming Atelier//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${booking.id}@celusa.studio`,
    `DTSTAMP:${formatUtcIcs(now)}`,
    `DTSTART:${formatUtcIcs(start)}`,
    `DTEND:${formatUtcIcs(end)}`,
    foldIcsLine(`SUMMARY:${escapeIcsText(`Celusa — ${serviceNames.join(' + ')}`)}`),
    foldIcsLine(`LOCATION:${escapeIcsText(business.fullAddress)}`),
    foldIcsLine(`DESCRIPTION:${escapeIcsText(`Reference ${booking.reference}. Saved on this device via the Celusa portfolio booking demo — not transmitted to the salon.`)}`),
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n') + '\r\n';
}

export function downloadTextFile(filename, content, mime = 'text/calendar;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
