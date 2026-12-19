import {
  addDaysToKey,
  dateKeyFromParts,
  dateKeyFromDate,
  dateFromKey,
  getHoursForWeekday,
  minutesToLabel,
  nowInTimeZone,
  parseTimeToMinutes,
  weekdayFromKey,
} from './utils.js';

export { addDaysToKey, dateKeyFromDate, dateFromKey, weekdayFromKey };

export function dateKeyOf(date) {
  return dateKeyFromDate(date);
}

export function timeToMinutes(hhmm) {
  return parseTimeToMinutes(hhmm);
}

export function totalDuration(services, addons) {
  return services.reduce((sum, s) => sum + s.durationMin, 0) + addons.reduce((sum, a) => sum + a.durationMin, 0);
}

export function totalPrice(services, addons) {
  return services.reduce((sum, s) => sum + s.price, 0) + addons.reduce((sum, a) => sum + a.price, 0);
}

export function barberCanDoServices(barber, services) {
  return services.every((service) => (service.barberIds || []).includes(barber.id));
}

export function barberWorksOn(barber, weekday, business) {
  const day = getHoursForWeekday(business, weekday);
  if (day.closed) return false;
  return (barber.worksDays || []).includes(weekday);
}

function bookingInterval(booking) {
  const start = parseTimeToMinutes(booking.time);
  return {
    barberId: booking.assignedBarberId || booking.barberId,
    date: booking.date,
    start,
    end: start + (booking.durationMin || 0),
  };
}

function overlaps(aStart, aEnd, bStart, bEnd, buffer) {
  return aStart < bEnd + buffer && aEnd + buffer > bStart;
}

/**
 * Pure availability generator.
 * @param {object} args
 * @param {object} args.business
 * @param {string} args.dateKey YYYY-MM-DD
 * @param {string} args.barberId barber id or 'any'
 * @param {object[]} args.services
 * @param {object[]} args.addons
 * @param {object[]} args.barbers
 * @param {object[]} args.bookings
 * @param {{dateKey:string, minutes:number}} args.now
 * @returns {{time:string, minutes:number, assignedBarberId:string}[]}
 */
export function generateSlots({ business, dateKey, barberId, services, addons = [], barbers, bookings = [], now }) {
  if (!services || services.length === 0) return [];
  const weekday = weekdayFromKey(dateKey);
  const day = getHoursForWeekday(business, weekday);
  if (day.closed) return [];

  const duration = totalDuration(services, addons);
  const open = parseTimeToMinutes(day.open);
  const close = parseTimeToMinutes(day.close);
  const latestStart = close - (business.booking?.lastBookingBeforeCloseMin ?? 60);
  if (latestStart < open) return [];

  const eligible = barbers.filter((barber) => {
    if (barberId !== 'any' && barber.id !== barberId) return false;
    return barberWorksOn(barber, weekday, business) && barberCanDoServices(barber, services);
  });
  if (eligible.length === 0) return [];

  const buffer = business.booking?.bufferMin ?? 0;
  const interval = business.booking?.slotIntervalMin ?? 30;
  const minLead = business.booking?.minLeadTimeMin ?? 0;
  const existing = bookings
    .filter((b) => b.status === 'saved' && b.date === dateKey)
    .map(bookingInterval);

  const slots = [];
  for (let start = open; start <= latestStart; start += interval) {
    if (now && dateKey === now.dateKey && start < now.minutes + minLead) continue;
    const end = start + duration;
    const freeBarbers = eligible.filter((barber) => {
      const own = existing.filter((b) => b.barberId === barber.id || b.barberId === 'any');
      return !own.some((b) => overlaps(start, end, b.start, b.end, buffer));
    });
    if (freeBarbers.length > 0) {
      const chosen = barberId === 'any' ? freeBarbers[0] : freeBarbers[0];
      slots.push({ time: minutesToLabel(start), minutes: start, assignedBarberId: chosen.id });
    }
  }
  return slots;
}

export function getNow(business, now = new Date()) {
  return nowInTimeZone(now, business.timezone);
}

export function bookingWindowKeys(business, now = new Date()) {
  const zoned = nowInTimeZone(now, business.timezone);
  const count = business.booking?.bookingWindowDays ?? 60;
  const keys = [];
  for (let i = 0; i < count; i += 1) keys.push(addDaysToKey(zoned.dateKey, i));
  return { keys, zoned };
}

/** Map of dateKey -> available slot count, used to paint the calendar. */
export function availabilityMap({ business, barberId, services, addons, barbers, bookings, now = new Date() }) {
  const { keys, zoned } = bookingWindowKeys(business, now);
  const map = {};
  for (const key of keys) {
    const slots = generateSlots({ business, dateKey: key, barberId, services, addons, barbers, bookings, now: zoned });
    map[key] = slots.length;
  }
  return map;
}

export function findNextAvailable({ business, barberId = 'any', services, addons = [], barbers, bookings = [], now = new Date() }) {
  const { keys, zoned } = bookingWindowKeys(business, now);
  for (const dateKey of keys) {
    const slots = generateSlots({ business, dateKey, barberId, services, addons, barbers, bookings, now: zoned });
    if (slots.length > 0) return { dateKey, time: slots[0].time, assignedBarberId: slots[0].assignedBarberId };
  }
  return null;
}

export function describeDate(dateKey) {
  return dateFromKey(dateKey);
}

export function makeDateKey(year, month, day) {
  return dateKeyFromParts(year, month, day);
}
