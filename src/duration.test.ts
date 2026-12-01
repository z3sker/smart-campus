import { describe, it, expect } from 'vitest';
import { checkAvailability } from './booking';
import { BOOKINGS, ROOMS } from './data';
import type { Booking } from './types';

// Regression tests for Issue #2 (duration boundaries: 0 / 120 / 121 minutes).
// Fictional data only. Times are minutes from midnight.
const NOW = 8 * 60; // 8:00 AM
const START = 17 * 60; // 5:00 PM — a free slot in room r1
const bookings: Booking[] = [
  { id: 't1', roomId: 'room-1', start: 9 * 60, end: 10 * 60, bookedBy: 'Test Lecture' },
];

describe('duration validation (Issue #1 / #2)', () => {
  it('0 minutes is rejected with a clear message', () => {
    const r = checkAvailability('room-1', START, START, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('Start time must be before end time.');
  });

  it('120 minutes (upper boundary) is allowed', () => {
    const r = checkAvailability('room-1', START, START + 120, NOW, bookings, false);
    expect(r.available).toBe(true);
  });

  it('121 minutes is rejected and the message names the requested and maximum duration', () => {
    const r = checkAvailability('room-1', START, START + 121, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toContain('121 minutes');
    expect(r.reason).toContain('maximum is 120 minutes');
    expect(r.conflictsWith).toBeUndefined();
  });
});

describe('existing rules still hold (retest)', () => {
  it('overlap is unavailable', () => {
    const r = checkAvailability('room-1', 9 * 60 + 30, 10 * 60 + 30, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('This time overlaps an existing booking.');
  });

  it('blocked room is unavailable', () => {
    const r = checkAvailability('room-1', START, START + 60, NOW, bookings, true);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('This room is currently blocked and cannot be booked.');
  });

  it('adjacent interval ending exactly at an existing start is available', () => {
    const r = checkAvailability('room-1', 8 * 60 + 30, 9 * 60, NOW, bookings, false);
    expect(r.available).toBe(true);
  });

  it('adjacent interval starting exactly at an existing end is available', () => {
    const r = checkAvailability('room-1', 10 * 60, 11 * 60, NOW, bookings, false);
    expect(r.available).toBe(true);
  });
});

describe('bookings remain unchanged (AC5)', () => {
  it('checking availability does not modify the booking data', () => {
    const before = JSON.stringify(BOOKINGS);
    const roomsBefore = JSON.stringify(ROOMS);
    checkAvailability('r1', START, START + 121, NOW, BOOKINGS, false);
    checkAvailability('r1', 9 * 60 + 30, 10 * 60, NOW, BOOKINGS, false);
    checkAvailability('r1', START, START + 60, NOW, BOOKINGS, false);
    checkAvailability('r3', START, START + 60, NOW, BOOKINGS, true); // blocked room (r3)
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(JSON.stringify(ROOMS)).toBe(roomsBefore);
  });
});