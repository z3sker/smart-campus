export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
}

export interface Booking {
  id: string;
  roomId: string;
  start: number; // minutes from midnight
  end: number; // minutes from midnight
  bookedBy: string;
}

export interface AvailabilityResult {
  available: boolean;
  reason: string;
  conflictsWith?: { start: number; end: number; bookedBy: string };
}
