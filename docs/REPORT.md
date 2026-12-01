# Practice #13 — Team workflow, issue tracking and code review

- **Student:** _full name, ID_
- **Teammate / reviewer:** _full name_ — GitHub `aururaru`
- **Class time and day:** _fill in_
- **AI tools:** Bolt.new (original prototype), ChatGPT GPT-6.1 Sol (read-only PR review, Task #07),
  Claude Code (help with baseline repair, step-by-step instructions and verification)
- **Repository:** https://github.com/z3sker/smart-campus
- **Live demo:** _link_

## 1. Repository and baseline

| Item | Value |
|------|-------|
| Repository | `z3sker/smart-campus` (public) |
| Baseline commit | `002b68c` — chore: baseline Smart Campus checker with README, .gitignore, CI and working tests |
| Final commit on `main` after the feature PR | `908bd64` — Merge pull request #3 from z3sker/fix/duration-feedback |

The project exported from Bolt did not have a working test baseline: all 4 existing tests failed
(`src/booking.ts` had no imports → `validateInterval is not defined`; tests called the function with an object
instead of positional arguments; `vitest` was not installed; `package.json` had two `scripts` blocks).
Before the baseline commit these were fixed without changing booking logic or data; README, `.gitignore`
(secrets, build output, course PDF excluded) and a GitHub Actions workflow (`typecheck`, `lint`, `test`) were added.
Branch protection on `main`: pull request required, 1 approving review, rule enforced for admins, no force-push or deletion.

Screenshots: [git check-ignore](screenshots/git%20check-ignore.png), [branch protection](screenshots/Branch%20protection.png).

## 2. Issues

| Issue | Title | Owner | Labels | Status |
|-------|-------|-------|--------|--------|
| [#1](https://github.com/z3sker/smart-campus/issues/1) | Improve feedback for invalid duration > 120 minutes | `z3sker` | bug | Closed by PR #3 |
| [#2](https://github.com/z3sker/smart-campus/issues/2) | Add regression test for a 121-minute booking (related to #1) | `aururaru` | test | Closed by PR #3 |

Both issues state current behavior, expected behavior and acceptance criteria.
Screenshots: [issues](screenshots/issues.png), [closed issues](screenshots/Closed%20issues.png), board: _add screenshot_.

## 3. Traceability (evidence matrix)

| Issue | Branch | Commits | PR | Reviewer | Test result | Merge status |
|-------|--------|---------|----|----------|-------------|--------------|
| #1 | `fix/duration-feedback` | `2a8c2bd` (message), `270a57e` (wording after review) | [#3](https://github.com/z3sker/smart-campus/pull/3) | `aururaru` — Approved | 13/13 passed, CI `test` = success | Merged → `908bd64` |
| #2 | `fix/duration-feedback` | `f56c81d` (regression tests), `289acb5` (blocked-room case after AI review) | [#3](https://github.com/z3sker/smart-campus/pull/3) | `aururaru` — Approved | 13/13 passed, CI `test` = success | Merged → `908bd64` |

Timeline (UTC, 2026-12-01): review comments 12:53–12:55 → **Changes requested** 13:00 → author replies and fix `270a57e`
→ **Approved** 13:05 (on `270a57e`) → AI-review fix `289acb5` 13:14 → CI passed → merged 13:23.

Screenshots: [PR](screenshots/PR.png), [merged](screenshots/Merged.png), [git log --graph](screenshots/git%20log%20graph.png).

## 4. Test table

Command: `npm test` (Vitest). "Before" = new tests run against the old code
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
| 1 | `src/utils.ts` (message) | "Please choose an earlier end time" — what if the user wants to move the start? Suggests "Please shorten your booking". | Agreed | Fixed in `270a57e` |
| 2 | `src/utils.ts:2` (`MAX_BOOKING_MINUTES`) | The limit is not shown in the UI — in this issue or a separate one? | Out of scope of this issue | No change |
| 3 | `src/duration.test.ts:18` (0 minutes) | Does "Start time must be before end time." satisfy AC6, or is a duration-specific message needed? | It satisfies AC6 | No change |

Decision: **Request changes** (13:00) → after the fix **Approve** (13:05). The approval was submitted without a written summary.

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
- [ ] Gate gap: commit `289acb5` (test-only, from the AI review) was pushed **after** the approval and merged
  without a second human review, because the branch protection does not dismiss stale approvals.
  Next time: enable "Dismiss stale pull request approvals when new commits are pushed".

**Decision: MERGE** — all required gates passed; the gap above is documented.

## 9. Reflection

_Draft — edit in your own words:_

The workflow exposed that the exported baseline was not actually tested: every existing test failed, which would have
gone unnoticed without running the suite before the first commit. Writing the regression test first proved the
121-minute case really changed (red before, green after). The human review improved the user-facing wording, and the
AI review found a real gap in the AC5 test — but only after it was verified by a deliberate mutation, not taken on trust.
Branch protection prevented direct pushes to `main`; the one weakness we found is that new commits after an approval
were not re-reviewed, which a stricter protection rule would catch.
