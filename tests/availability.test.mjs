import { test } from 'node:test';
import assert from 'node:assert/strict';
import business from '../src/data/business.json' with { type: 'json' };
import barbers from '../src/data/barbers.json' with { type: 'json' };
import servicesData from '../src/data/services.json' with { type: 'json' };
import addons from '../src/data/addons.json' with { type: 'json' };
import {
  availabilityMap,
  findNextAvailable,
  generateSlots,
  totalDuration,
  totalPrice,
} from '../src/lib/availability.js';
import { getOpenStatus, buildIcs, formatPrice, formatDuration } from '../src/lib/utils.js';

const services = servicesData.services;
const cut = services.find((s) => s.id === 'signature-cut');
const colour = services.find((s) => s.id === 'statement-colour');
const sienna = barbers.find((b) => b.id === 'sienna');

const NOW = new Date('2026-12-21T09:00:00Z'); // Monday 21 Dec 2026, 09:00 London (closed Mondays)

test('Monday is closed — no slots', () => {
  const slots = generateSlots({
    business, dateKey: '2026-12-21', barberId: 'any', services: [cut], addons: [],
    barbers, bookings: [], now: { dateKey: '2026-12-21', minutes: 9 * 60 },
  });
  assert.equal(slots.length, 0);
});

test('Tuesday generates slots from opening and respects last-booking cutoff', () => {
  const slots = generateSlots({
    business, dateKey: '2026-12-22', barberId: 'any', services: [cut], addons: [],
    barbers, bookings: [], now: { dateKey: '2026-12-21', minutes: 9 * 60 },
  });
  assert.ok(slots.length > 0);
  assert.equal(slots[0].time, '10:00');
  // 60-minute cut + 60-minute last booking cutoff -> last start 19:00
  assert.equal(slots[slots.length - 1].time, '19:00');
  assert.ok(slots.every((s) => barbers.some((b) => b.id === s.assignedBarberId)));
});

test('Sienna is the only eligible barber for statement colour', () => {
  const slots = generateSlots({
    business, dateKey: '2026-12-23', barberId: 'any', services: [colour], addons: [],
    barbers, bookings: [], now: { dateKey: '2026-12-21', minutes: 9 * 60 },
  });
  assert.ok(slots.length > 0);
  assert.ok(slots.every((s) => s.assignedBarberId === sienna.id));
  const otherBarber = generateSlots({
    business, dateKey: '2026-12-23', barberId: 'amara', services: [colour], addons: [],
    barbers, bookings: [], now: { dateKey: '2026-12-21', minutes: 9 * 60 },
  });
  assert.equal(otherBarber.length, 0);
});

test('Past slots are excluded for today with lead time', () => {
  const slots = generateSlots({
    business, dateKey: '2026-12-22', barberId: 'any', services: [cut], addons: [],
    barbers, bookings: [], now: { dateKey: '2026-12-22', minutes: 13 * 60 + 10 },
  });
  // min lead 60 -> earliest start 14:10 -> slot grid 14:30
  assert.equal(slots[0].time, '14:30');
});

test('Existing local booking blocks the same barber with buffer', () => {
  const baseBooking = {
    id: 'b1', reference: 'CLS-TEST01', serviceIds: [cut.id], addonIds: [],
    barberId: 'ren', assignedBarberId: 'ren', date: '2026-12-23', time: '11:00',
    durationMin: 60, total: cut.price, name: 'Test', email: 't@example.com', status: 'saved',
  };
  const slots = generateSlots({
    business, dateKey: '2026-12-23', barberId: 'ren', services: [cut], addons: [],
    barbers, bookings: [baseBooking], now: { dateKey: '2026-12-21', minutes: 9 * 60 },
  });
  // with 15 min buffer, 60 min cut: blocked starts within 10:00..12:15 -> 10:00, 10:30, 11:00, 12:00 blocked
  assert.ok(!slots.some((s) => s.time === '11:00'));
  assert.ok(!slots.some((s) => s.time === '12:00'));
  assert.ok(slots.some((s) => s.time === '12:30'));
});

test('Add-ons extend duration and price', () => {
  const dur = totalDuration([cut], [addons[0]]);
  const price = totalPrice([cut], [addons[0]]);
  assert.equal(dur, cut.durationMin + addons[0].durationMin);
  assert.equal(price, cut.price + addons[0].price);
});

test('findNextAvailable skips closed Monday to Tuesday', () => {
  const zonedNow = { dateKey: '2026-12-21', minutes: 9 * 60 };
  // emulate Monday by using availabilityMap's internal now; since helper takes a Date, use Monday 09:00 UTC
  const next = findNextAvailable({
    business, barberId: 'any', services: [cut], addons: [], barbers, bookings: [], now: new Date('2026-12-21T09:00:00Z'),
  });
  assert.ok(next);
  assert.equal(next.dateKey, '2026-12-22');
  assert.equal(next.time, '10:00');
  assert.ok(zonedNow.dateKey);
});

test('availabilityMap covers the 60-day booking window and only opens valid days', () => {
  const map = availabilityMap({
    business, barberId: 'any', services: [cut], addons: [], barbers, bookings: [], now: NOW,
  });
  const keys = Object.keys(map);
  assert.equal(keys.length, 60);
  assert.equal(map['2026-12-21'], 0); // Monday
  assert.ok(map['2026-12-22'] > 0);
});

test('open status reports closed Monday and opens Tuesday', () => {
  const status = getOpenStatus(business, new Date('2026-12-21T12:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.match(status.label, /Closed/);
  assert.match(status.label, /(tomorrow|Tuesday).*10:00/);
  const open = getOpenStatus(business, new Date('2026-12-22T12:00:00Z'));
  assert.equal(open.isOpen, true);
  assert.match(open.label, /Open/);
});

test('formatters and ICS builder produce valid output', () => {
  assert.equal(formatPrice(68, business), '£68');
  assert.equal(formatDuration(105), '1h 45m');
  assert.equal(formatDuration(45), '45 min');
  const booking = {
    id: 'bk-1', reference: 'CLS-ABC234', serviceIds: [cut.id], addonIds: [],
    barberId: 'ren', assignedBarberId: 'ren', date: '2026-12-23', time: '11:00',
    durationMin: 60, total: 68, name: 'Test Guest', email: 't@example.com',
  };
  const ics = buildIcs({ booking, business, serviceNames: [cut.name] });
  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /UID:bk-1@celusa\.studio/);
  assert.match(ics, /DTSTART:20261223T110000Z/); // London is UTC in December
  assert.match(ics, /SUMMARY:Celusa — The Celusa Cut/);
  assert.match(ics, /END:VCALENDAR/);
});
