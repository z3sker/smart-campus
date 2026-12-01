import { Room, Booking } from './types';

export const ROOMS: Room[] = [
  { id: 'r1', name: 'Aurora Hall 101', building: 'North Wing', capacity: 30, blocked: false },
  { id: 'r2', name: 'Beacon Lab 204', building: 'Science Block', capacity: 24, blocked: false },
  { id: 'r3', name: 'Cedar Study Lounge', building: 'Library', capacity: 12, blocked: true },
  { id: 'r4', name: 'Dawn Seminar Room', building: 'East Wing', capacity: 18, blocked: false },
  { id: 'r5', name: 'Eliot Auditorium', building: 'Main Building', capacity: 120, blocked: false },
];

export const BOOKINGS: Booking[] = [
  { id: 'b1', roomId: 'r1', start: 9 * 60, end: 10 * 60, bookedBy: 'CS 101 Lecture' },
  { id: 'b2', roomId: 'r1', start: 13 * 60, end: 14 * 60 + 30, bookedBy: 'Faculty Meeting' },
  { id: 'b3', roomId: 'r2', start: 11 * 60, end: 11 * 60 + 45, bookedBy: 'Physics Lab' },
  { id: 'b4', roomId: 'r2', start: 15 * 60, end: 16 * 60, bookedBy: 'Research Group' },
  { id: 'b5', roomId: 'r4', start: 9 * 60 + 30, end: 10 * 60 + 30, bookedBy: 'Seminar: AI Ethics' },
  { id: 'b6', roomId: 'r5', start: 14 * 60, end: 16 * 60, bookedBy: 'Guest Lecture' },
];
