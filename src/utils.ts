import { Booking, AvailabilityResult } from './types';
export const MAX_BOOKING_MINUTES = 120;

export function minutesToLabel(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const period = h < 12 ? 'AM' : 'PM';
  const displayH = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${displayH}:${m.toString().padStart(2, '0')} ${period}`;
}

export function minutesToDuration(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h} hr ${m} min`;
}

export function validateInterval(
  start: number,
  end: number,
  currentTime: number
): string | null {
  if (isNaN(start) || isNaN(end)) return 'Please enter valid times.';
  if (start < 0 || end > 1440) return 'Times must be between 12:00 AM and 11:59 PM.';
  if (start >= end) return 'Start time must be before end time.';
  if (start <= currentTime) return 'Start time must be after the current time.';
  return null;
}

export function checkAvailability(
  roomId: string,
  start: number,
  end: number,
  currentTime: number,
  bookings: Booking[],
  isBlocked: boolean
): AvailabilityResult {
  const validationError = validateInterval(start, end, currentTime);
  if (validationError) return { available: false, reason: validationError };

  const duration = end - start;
  if (duration > MAX_BOOKING_MINUTES) {
    return {
      available: false,
      reason: `Booking is too long: you requested ${duration} minutes, but the maximum is ${MAX_BOOKING_MINUTES} minutes (2 hours). Please choose an earlier end time.`,
    };
  }

  if (isBlocked) return { available: false, reason: 'This room is currently blocked and cannot be booked.' };

  const conflict = bookings.find((b) => b.roomId === roomId && start < b.end && end > b.start);
  if (conflict) {
    return {
      available: false,
      reason: 'This time overlaps an existing booking.',
      conflictsWith: { start: conflict.start, end: conflict.end, bookedBy: conflict.bookedBy },
    };
  }

  return { available: true, reason: 'This room is available for your selected time.' };
}
