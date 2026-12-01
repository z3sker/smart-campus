# Background-agent task: regression test for a 121-minute booking (Issue #2)

> Hypothetical task specification (Task #08). No agent was actually run.
> It shows how the work for Issue #2 could be delegated safely to an asynchronous coding agent.

## Goal

Add regression tests that prove the checker rejects a 121-minute request with a clear message,
accepts exactly 120 minutes, rejects 0 minutes, and still handles overlap, blocked rooms and
adjacent intervals correctly. **Do not change booking logic or booking data.**

## Input

- Repository: `smart-campus` (public, fictional data only)
- Base branch: `main`
- Linked issues: #2 (tests), related to #1 (validation message)

## Allowed

| Area | Allowed |
|------|---------|
| Files to create/edit | `src/duration.test.ts` (new), `src/booking.test.ts` (only if an assertion must follow the new message) |
| Files to read | everything under `src/`, `package.json`, `README.md` |
| Commands | `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, `git diff`, `git status`, `git add`, `git commit`, `git push origin <its own branch>` |
| Runtime | Node.js 20+ in an isolated cloud sandbox (container), max 30 minutes |
| Network | npm registry only (for `npm ci`); no other outbound access |
| Branch | `agent/issue-2-duration-tests` created from `main` |

## Forbidden

- Reading, creating or printing secrets, tokens, `.env` files or credentials
- Any access to production systems, real user data or real bookings
- Editing `src/utils.ts`, `src/data.ts`, `src/App.tsx` or any booking logic
- Changing dependencies (`package.json`, `package-lock.json`)
- Deploying, publishing, or changing repository settings
- Pushing to `main`, merging, approving or closing its own pull request
- Force-pushing or rewriting history

## Required output

1. Branch `agent/issue-2-duration-tests`
2. `git diff main...agent/issue-2-duration-tests`
3. Full test log of `npm test` (before and after the change) plus `npm run typecheck` and `npm run lint`
4. A draft pull request into `main` with: problem, changed files, test table
   (case / expected / observed), risks, and `Closes #2`
5. A short report listing anything it could not do or verify

## Stop conditions

The agent stops and reports instead of continuing if:
- any existing test fails before its change (baseline is red),
- it would need to edit a file outside the allowed list,
- it would need a secret, network access beyond npm, or more than 30 minutes.

## Human approval gate

1. A human reviewer reads the diff and checks it touches only allowed files.
2. The reviewer re-runs `npm test` locally (or checks CI) and compares with the agent's log.
3. The reviewer verifies each new test fails on the old code where expected (121 minutes) —
   the agent's claim is not accepted without this check.
4. At least one human approval is required (branch protection on `main`); the agent cannot approve.
5. Only a human clicks **Merge**. No deployment is part of this task.

## Rollback

- Before merge: close the PR and delete the agent branch — `main` is untouched.
- After merge: `git revert <merge-commit-sha>` on a new branch, open a PR, get approval, merge.
  Because the change is test-only, reverting cannot affect booking behavior.
