import { describe, it, expect } from 'vitest';
import { checkAvailability } from './booking';
import type { Booking } from './types';

// Fictional test data only. Times are minutes from midnight.
const NOW = 8 * 60; // 8:00 AM
const bookings: Booking[] = [
  { id: 't1', roomId: 'room-1', start: 9 * 60, end: 10 * 60, bookedBy: 'Test Lecture' },
];

describe('checkAvailability (baseline)', () => {
  it('allows a free slot', () => {
    const r = checkAvailability('room-1', 10 * 60, 11 * 60, NOW, bookings, false);
    expect(r.available).toBe(true);
  });

  it('rejects bookings longer than 2 hours', () => {
    const r = checkAvailability('room-1', 11 * 60, 11 * 60 + 130, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toBe(
      'Booking is too long: you requested 130 minutes, but the maximum is 120 minutes (2 hours). Please choose an earlier end time.'
    );
  });

  it('rejects a blocked room', () => {
    const r = checkAvailability('room-1', 11 * 60, 12 * 60, NOW, bookings, true);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('This room is currently blocked and cannot be booked.');
  });

  it('detects an overlap with an existing booking', () => {
    const r = checkAvailability('room-1', 9 * 60 + 30, 10 * 60 + 30, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('This time overlaps an existing booking.');
    expect(r.conflictsWith?.bookedBy).toBe('Test Lecture');
  });

  it('rejects a start time in the past', () => {
    const r = checkAvailability('room-1', 7 * 60, 7 * 60 + 30, NOW, bookings, false);
    expect(r.available).toBe(false);
    expect(r.reason).toBe('Start time must be after the current time.');
  });
});
