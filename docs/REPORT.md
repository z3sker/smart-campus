# Practice #13 — Team workflow, issue tracking and code review

- **Student:** _full name, ID_
- **Teammate / reviewer:** _full name, GitHub login_
- **Class time and day:** _fill in_
- **AI tool, version, model:** _fill in_
- **Repository:** _https://github.com/<login>/smart-campus_
- **Live demo:** _link_

## 1. Repository and baseline

| Item | Value |
|------|-------|
| Baseline commit | `_sha_` |
| Final commit on `main` | `_sha_` |

Baseline changes made before the practice: fixed a broken `src/booking.ts` (missing imports),
fixed the existing tests (wrong call signature), added `vitest`, merged duplicated `scripts`
in `package.json`, added README and extended `.gitignore`.

## 2. Issues

| Issue | Title | Owner | Labels | Status |
|-------|-------|-------|--------|--------|
| #1 | Improve feedback for invalid duration > 120 | | bug | |
| #2 | Add regression test for 121 minutes | | test | |

## 3. Traceability (evidence matrix)

| Issue | Branch | Commits | PR | Reviewer | Test result | Merge status |
|-------|--------|---------|----|----------|-------------|--------------|
| #1, #2 | `fix/duration-feedback` | `_sha_`, `_sha_` | #3 | | 13/13 passed | |

## 4. Test table

Command: `npm test`

| # | Case | Input (start → end, now = 8:00 AM) | Expected | Observed before | Observed after |
|---|------|------------------------------------|----------|-----------------|----------------|
| 1 | Duration 0 | 17:00 → 17:00 | Unavailable, "Start time must be before end time." | | |
| 2 | Duration 120 | 17:00 → 19:00 | Available | | |
| 3 | Duration 121 | 17:00 → 19:01 | Unavailable, message names 121 and max 120 | | |
| 4 | Overlap | 9:30 → 10:30 vs 9:00–10:00 | Unavailable, overlap | | |
| 5 | Blocked room | 17:00 → 18:00, blocked | Unavailable, blocked | | |
| 6 | Adjacent (ends at existing start) | 8:30 → 9:00 | Available | | |
| 7 | Adjacent (starts at existing end) | 10:00 → 11:00 | Available | | |
| 8 | Bookings unchanged | several checks on `BOOKINGS` | Data identical | | |

## 5. Human code review

- Reviewer comments (at least two) and author responses: _screenshot / links_
- Decision: _Approve / Request changes / Reject_ — justification: _..._

## 6. AI review

See [ai-review-log.md](ai-review-log.md).

## 7. Background-agent safeguards

See [agent-task-issue-2.md](agent-task-issue-2.md).

## 8. Review decision checklist

- [ ] Issue is clear and linked to the PR
- [ ] Diff is focused; no secrets or unrelated changes
- [ ] Required tests pass and evidence is visible
- [ ] Reviewer questions are answered
- [ ] Human reviewer approved before merge
- [ ] If any gate failed: NO MERGE documented with next steps

## 9. Reflection

_3–5 sentences: what the issue → branch → PR → review flow prevented or improved._
