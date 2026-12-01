// Single source of truth for booking logic lives in utils.ts.
// This module re-exports it so tests and other callers can import from './booking'.
export { checkAvailability, validateInterval } from './utils';
