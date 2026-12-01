# Smart Campus — Room Availability Checker

A small React + TypeScript (Vite) prototype that checks whether a campus room can be booked
for a given time interval. It **only checks** availability — it never saves or changes bookings.
All rooms and bookings in `src/data.ts` are fictional.

## Acceptance criteria

| ID  | Rule |
|-----|------|
| AC1 | Start time is in the future (after "current time"). |
| AC2 | Duration is > 0 and ≤ 120 minutes. |
| AC3 | Overlapping bookings are unavailable (adjacent intervals are allowed). |
| AC4 | A blocked room is unavailable. |
| AC5 | The result is clear; existing bookings remain unchanged. |
| AC6 | Invalid inputs show understandable feedback. |

## Requirements

- Node.js 18+ (tested with Node 24) and npm

## Setup

```bash
npm install
```

## Run the app

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Times are entered as
**minutes from midnight** (e.g. `600` = 10:00 AM, `721` = 12:01 PM).

## Run the tests

```bash
npm test
```

Other checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Project structure

| Path | Purpose |
|------|---------|
| `src/utils.ts` | Validation and availability logic (`validateInterval`, `checkAvailability`). |
| `src/booking.ts` | Re-exports the booking logic for tests and other callers. |
| `src/data.ts` | Fictional rooms and bookings. |
| `src/App.tsx` | User interface. |
| `src/*.test.ts` | Vitest unit tests. |
| `docs/` | Practice #13 materials: agent task, AI review log, report. |

## Team workflow

1. Create an issue with current behavior, expected behavior and acceptance criteria.
2. Create a branch from `main` (e.g. `fix/duration-feedback`). Never push directly to `main`.
3. Commit with a message that references the issue (e.g. `(#1)`).
4. Open a pull request, link the issues, attach test evidence and screenshots.
5. A teammate reviews; merge only after human approval and passing tests.
