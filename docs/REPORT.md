# Practice #13 — Team workflow, issue tracking and code review

- **Student:** Askarkyzy Aray, 24B031657
- **Teammate:** Nurkhassimova Aruzhan, 24B031072, github: aururaru
- **Class time and day:** Tuesday 13:00-16:00
- **AI tools:** Bolt.new (original prototype), ChatGPT GPT-6.1 Sol (read-only PR review, Task #07)
- **Repository:** https://github.com/z3sker/smart-campus
- **Live demo:** https://smart-campus-room-av-ww8s.bolt.host

## 1. Repository and baseline

| Item | Value |
|------|-------|
| Repository | `z3sker/smart-campus` (public) |
| Baseline commit | `002b68c` — chore: baseline Smart Campus checker with README, .gitignore, CI and working tests |
| Final commit on `main` after the feature PR | `908bd64` — Merge pull request #3 from z3sker/fix/duration-feedback |

Branch protection on `main`: pull request required, 1 approving review, rule enforced for admins, no force-push or deletion.

Screenshots: [git check-ignore](screenshots/git%20check-ignore.png), [branch protection](screenshots/Branch%20protection.png).

## 2. Issues

| Issue | Title | Owner | Labels | Status |
|-------|-------|-------|--------|--------|
| [#1](https://github.com/z3sker/smart-campus/issues/1) | Improve feedback for invalid duration > 120 minutes | `z3sker` | bug | Closed by PR #3 |
| [#2](https://github.com/z3sker/smart-campus/issues/2) | Add regression test for a 121-minute booking (related to #1) | `aururaru` | test | Closed by PR #3 |

Both issues state current behavior, expected behavior and acceptance criteria.
Screenshots: [issues](screenshots/issues.png), [closed issues](screenshots/Closed%20issues.png), [board](screenshots/board%201.png).

## 3. Traceability (evidence matrix)

| Issue | Branch | Commits | PR | Reviewer | Test result | Merge status |
|-------|--------|---------|----|----------|-------------|--------------|
| #1 | `fix/duration-feedback` | `2a8c2bd` (message), `270a57e` (wording after review) | [#3](https://github.com/z3sker/smart-campus/pull/3) | `aururaru` — Approved | 13/13 passed, CI `test` = success | Merged → `908bd64` |
| #2 | `fix/duration-feedback` | `f56c81d` (regression tests), `289acb5` (blocked-room case after AI review) | [#3](https://github.com/z3sker/smart-campus/pull/3) | `aururaru` — Approved | 13/13 passed, CI `test` = success | Merged → `908bd64` |


Screenshots: [PR](screenshots/PR.png), [merged](screenshots/Merged.png), [git log --graph](screenshots/git%20log%20graph.png).

## 4. Test table

`npm test`
([test-before.txt](test-before.txt): **1 failed, 12 passed**); "after" = final code
([test-after.txt](test-after.txt) and CI: **13 passed**).

| # | Case | Input (start → end, now = 8:00 AM) | Expected | Observed before | Observed after |
|---|------|------------------------------------|----------|-----------------|----------------|
| 1 | Duration 0 | 17:00 → 17:00 | Unavailable, "Start time must be before end time." | ✅ as expected | ✅ as expected |
| 2 | Duration 120 | 17:00 → 19:00 | Available | ✅ as expected | ✅ as expected |
| 3 | Duration 121 | 17:00 → 19:01 | Unavailable, message names 121 and the 120-minute maximum | ❌ "Bookings cannot be longer than 2 hours." | ✅ "Booking is too long: you requested 121 minutes, but the maximum is 120 minutes (2 hours). Please shorten your booking." |
| 4 | Overlap | 9:30 → 10:30 vs 9:00–10:00 | Unavailable, overlap | ✅ | ✅ |
| 5 | Blocked room | 17:00 → 18:00, blocked | Unavailable, blocked | ✅ | ✅ |
| 6 | Adjacent (ends at existing start) | 8:30 → 9:00 | Available | ✅ | ✅ |
| 7 | Adjacent (starts at existing end) | 10:00 → 11:00 | Available | ✅ | ✅ |
| 8 | Bookings unchanged (AC5) | several checks on `BOOKINGS`, incl. a blocked room (added after AI review) | Data identical | ✅ | ✅ |

UI check (Aurora Hall 101, now = 540, start = 600, end = 721):
[before](screenshots/UI%20Before.png) / [after](screenshots/UI%20After.png).
Failing regression test before the fix: [screenshot](screenshots/Test%201%20failed.png).

## 5. Human code review

Reviewer `aururaru` left three inline comments:

| # | File | Comment | Author response | Outcome |
|---|------|---------|-----------------|---------|
| 1 | `src/utils.ts` (message) | "Please choose an earlier end time". what if the user wants to move the start? Suggests "Please shorten your booking". | Agreed | Fixed in `270a57e` |
| 2 | `src/utils.ts:2` (`MAX_BOOKING_MINUTES`) | The limit is not shown in the UI in this issue or a separate one? | Out of scope of this issue | No change |
| 3 | `src/duration.test.ts:18` (0 minutes) | Does "Start time must be before end time." satisfy AC6, or is a duration-specific message needed? | It satisfies AC6 | No change |

Screenshots: [comment 1](screenshots/Comment%201.png), [comment 2](screenshots/Comment%202.png),
[comment 3](screenshots/Comment%203.png), [approved](screenshots/Changes%20approved.png).

## 6. AI review

ChatGPT (GPT-6.1 Sol) reviewed the PR diff in read-only mode from security, performance and test perspectives.
One finding (AC5 test did not cover a blocked room) was **confirmed** by injecting a mutation and fixed in `289acb5`;
one scope note was checked and found **unsupported**. Full log: [ai-review-log.md](ai-review-log.md),
screenshot: [AI review](screenshots/AI%20review.png).

## 7. Background-agent safeguards

See [agent-task-issue-2.md](agent-task-issue-2.md): allowed files and commands, sandbox and time limits,
forbidden actions (secrets, production, deploy, direct `main` merge), required outputs (branch, diff, test logs, PR),
human approval gate and rollback.

## 8. Review decision checklist

- [x] Issue is clear and linked to the PR (`Closes #1`, `Closes #2`)
- [x] Diff is focused; no secrets or unrelated changes (`src/utils.ts`, `src/booking.test.ts`, `src/duration.test.ts`)
- [x] Required tests pass and evidence is visible (13/13, CI `test` = success)
- [x] Reviewer questions are answered (3/3)
- [x] Human reviewer approved before merge


## 9. Reflection

Writing the regression test first proved the 121-minute case really changed (red before, green after). The human review improved the user-facing wording, and the AI review found a real gap in the AC5 test. But only after it was verified by a deliberate mutation, not taken on trust.
Branch protection prevented direct pushes to `main`; the one weakness we found is that new commits after an approval were not re-reviewed, which a stricter protection rule would catch.
