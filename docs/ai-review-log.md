# AI-agent review log (Task #07)

- **AI tool / model:** ChatGPT GPT-6.1 Sol
- **Mode:** read-only — AI only received the PR diff as text (`gh pr diff`); it had no access to the repository and made no changes.
- **PR:** #3 — branch `fix/duration-feedback`

## Prompt used

```text
You are reviewing a pull request in READ-ONLY mode. Do not rewrite the code; only report findings.
Project: Smart Campus Room Availability Checker (React + TypeScript, Vitest). Fictional data.
Acceptance criteria: AC1 start in the future; AC2 duration > 0 and <= 120 minutes; AC3 overlaps unavailable;
AC4 blocked room unavailable; AC5 result clear, bookings unchanged; AC6 invalid inputs show understandable feedback.

Review the diff from three separate perspectives:
1. Security reviewer: secrets, unsafe input handling, permissions.
2. Performance reviewer: unnecessary work, regressions.
3. Test reviewer: missing cases, weak assertions.

For EACH finding give: perspective, file and line from the diff, the claim, severity (high/medium/low/info),
and how a human could verify it. If a perspective has no real findings, say "no findings" — do not invent issues.

DIFF:
<output of `gh pr diff 3`>
```

## AI response (summary)

- **Security:** no findings.
- **Performance:** no findings.
- **Tests:** `src/duration.test.ts:63–65` — the AC5 immutability test passes `isBlocked = false` in every call,
  so it would not detect bookings being mutated in the blocked-room branch. Severity: low.
  Suggested verification: temporarily introduce a mutation in the blocked branch and run the AC5 test.
- **Scope note:** reviewed only the diff; could not verify that the tests' `./booking` import uses the modified `src/utils.ts`.

## Findings

Status values: **confirmed** (verified in code or by a test), **unverified** (plausible, not checked yet),
**unsupported** (checked and it is wrong / not present in the code).

| # | Perspective | File:line | Finding (AI claim) | Severity | Status | How it was verified |
|---|-------------|-----------|--------------------|----------|--------|---------------------|
| 1 | Security | — | No findings | — | — | Diff only changes a message string and tests; no new input handling, secrets or permissions. |
| 2 | Performance | — | No findings | — | — | Only one extra `const` and a template string; no loops or additional work added. |
| 3 | Tests | `src/duration.test.ts:63–65` | AC5 immutability test never checks a blocked room, so a mutation in the blocked branch would go unnoticed. | low | **confirmed** | On a local copy, injected `bookings.pop()` into the blocked-room branch of `checkAvailability`: the AC5 test still **passed** (gap confirmed). Added a blocked-room call (`r3`, `isBlocked = true`): the test **failed** on the mutated code and **13/13 passed** on the real code. Fixed in commit `289acb5`. |
| 4 | Scope note | `src/booking.ts` | AI could not verify that `./booking` uses the modified `utils.ts`. | info | **unsupported** (not an issue) | `src/booking.ts` re-exports `checkAvailability` from `./utils`. The 121-minute test failed before the fix and passed after it, which proves the tests exercise the modified code. |

## Decision

- Finding 3 accepted and fixed in `289acb5` — `test: cover blocked room in AC5 immutability test (#2)`.
- Findings 1–2: no issues reported; agreed after reading the diff.
- Item 4 checked manually — not a problem.
