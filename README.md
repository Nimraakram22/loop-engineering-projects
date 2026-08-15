# Loop Engineering — Practice Projects

Eight hands-on projects from *The AI Agent Factory* — Loop Engineering crash course. Each project builds on one of the four heartbeats (in-session, conditional, scheduled, event-driven) and the supporting concepts (spine/memory, maker-checker, worktrees, budgets).

Built and tested with **Claude Code** on Windows (Git Bash / MINGW64).

---

## Project 1: A Watch Loop
**Folder:** `project-1/` · **Difficulty:** Easy · **Concept:** In-session loop (`/loop`)

Watches a long-running task and reports the moment it finishes, without sitting and staring at the terminal.

- Ran `claude` directly in `project-1/` and gave the one-line prompt: `/loop show me the location of the ISS every minute`. No repo clone or local files were needed — Claude fetches the live ISS position via a web API call on each beat, so this project has no code deliverable, only the running session and its output.
- **Heartbeat:** in-session — dies the moment the terminal closes.
- **Key issue hit:** `/loop` requires Claude Code v2.1.72+; a leftover npm-global install was shadowing the native install and had to be removed (`npm -g uninstall @anthropic-ai/claude-code`).
- **Status:** ✅ Complete — loop fired on schedule, fetched live ISS coordinates, cancelled cleanly. (Folder contains only `.claude/` session state and screenshots as evidence — that's expected.)

---

## Project 2: Make the Tests Pass, Then Stop
**Folder:** `project-2/` · **Difficulty:** Easy–Medium · **Concept:** Conditional loop (`/goal`), maker-checker

A loop that keeps working until a **command** (not the agent) confirms the goal is met.

- 3 deliberately broken math functions (`add`, `subtract`, `multiply`) with a matching Jest test suite.
- `/goal` was given: fix `math.js` until `npm test` passes, capped at 6 tries.
- A separate checker model verifies "done" from the transcript — the agent that wrote the fix never grades its own work.
- **Status:** ✅ Complete.

---

## Project 3: The Morning Brief with a Memory
**Folder:** `project-3/` · **Difficulty:** Medium · **Concept:** Scheduled loop + the spine (memory between runs)

Proves that a second run can read what the first run already did, instead of starting from scratch.

- `src/app.js` seeded with 3 TODO comments; `progress.md` as the spine.
- `/loop 1m` reads `progress.md`, checks for new TODOs, and updates the file — never repeating what's already recorded.
- **Result:** 2nd and 3rd runs correctly reported "no new TODOs found," proving the spine worked.
- **Status:** ✅ Complete.

---

## Project 4: A Fix Loop with a Real Checker
**Folder:** `project-4/` · **Difficulty:** Medium–Hard · **Concept:** Worktrees, skills, maker-checker

An implementer drafts a fix in an isolated git worktree; a separate reviewer subagent grades it PASS/FAIL; a PR opens only on PASS.

- Custom `fix-bug` skill written to `.claude/skills/fix-bug/SKILL.md`.
- Real bugs planted in `calculator.js` (divide-by-zero, off-by-one in `average()`).
- Tested both directions: a genuine fix should get PASS + PR; a deliberately bad fix should get FAIL with reasons.
- **Status:** In progress / background run — worktree and reviewer flow triggered successfully.

---

## Project 5: Codify the Body
**Folder:** `project-5/` · **Difficulty:** Medium–Hard · **Concept:** Dynamic workflows vs. loops

Turns Project 4's manual orchestration into a single reusable command — then proves it's an **engine**, not a **loop**.

- Folder, calculator with 3 bugs, and the `fix-bug` skill were set up in a dedicated `project-5/` folder, ready to run the same plain-language instruction as Project 4 (parallel worktrees, reviewer grading, saved as a `/command`).
- **The core lesson to prove:** run the command once, then start a fresh session and ask "what did the last workflow run do?" — it should remember nothing, because a workflow has no heartbeat and no spine of its own.
- **Status:** Setup guided — execution and the "no memory" proof step not yet run/confirmed.

---

## Project 6: The Doorbell Loop
**Folder:** `project-6/` · **Difficulty:** Medium · **Concept:** Event-driven heartbeat

A loop that reacts the instant a PR opens — no timer, no schedule, no prompt typed.

- The official course path (a GitHub Action / Routine) needed either a Claude Pro/Max token or a billing `ANTHROPIC_API_KEY` — neither available on this setup, so the doorbell was rebuilt as a **local webhook simulation** instead:
  - `src/utils.js` — planted bugs (off-by-one in `calculateAverage`, missing null check in `includes`)
  - `simulate-review.js` — runs an automated review against the code
  - `webhook-simulator.js` — an HTTP server that sits idle until a "PR event" arrives
  - `test-webhook.js` — fires a fake `pull_request.opened` event
- **Result:** server sat idle, received the event, and triggered the review automatically — flagging the planted bug with zero manual intervention.
- **Status:** ✅ Complete.

---

## Project 7: Break It On Purpose
**Folder:** `project-7/` · **Difficulty:** Medium · **Concept:** Observability, cost, diagnosing from the spine alone

Deliberately sabotage a working loop, then diagnose the failure using only what it left behind.

- Reused the Project 3 pattern with a success condition that can never be satisfied (unresolved TODOs).
- After 2–3 runs, `progress.md` alone was enough to answer: what failed, where, and why — with an explicit "not yet met" status instead of silent failure.
- **Status:** ✅ Complete — spine gave a full diagnosis with no need to replay the run.

---

## Project 8: Your Own Daily Loop (Capstone)
**Folder:** `project-8/` · **Difficulty:** Capstone · **Concept:** All six parts combined

The full loop — heartbeat, worktree, skill, maker-checker, connector, spine — on a real recurring chore, run unattended for a week.

- Chore: a **lint sweep** over `src/messy.js`.
- `.claude/skills/lint-fix/SKILL.md` — defines the sweep, fix, review, and PR logic with explicit budget guards (max $0.50/day, 10 min/run).
- A local test run via `claude -p "use the lint-fix skill"` correctly identified all planted lint issues (`no-var`, `comma-spacing`, `space-infix-ops`, `no-unused-vars`) but stalled on permission prompts, since `-p` (non-interactive mode) can't show approval dialogs.
- **Fix identified:** re-run with `--dangerously-skip-permissions` (safe here since it's a throwaway repo) so the skill can actually write fixes and open the worktree.
- **Status:** Skill and structure complete — the unattended run with permissions resolved has not yet been confirmed or observed over its one-week window.

---

## Common issues & fixes encountered

| Issue | Fix |
|---|---|
| `Unknown skill: loop` | Claude Code was outdated (v2.1.20); updated the **native** install, not npm |
| `Multiple installations found` warning | Removed the leftover npm-global copy: `npm -g uninstall @anthropic-ai/claude-code` |
| `npm test` → "Error: no test specified" | `package.json`'s `test` script wasn't set; fixed with `npm pkg set scripts.test="jest"` |
| `Cannot find module '../math'` | The source file hadn't actually been created yet — only the test file existed |
| `/loop` task disappeared from `CronList` | Session-scoped tasks can clear unexpectedly; re-created the loop and stayed idle so it could fire |
| ISS API returning identical cached readings | Widened the polling interval from 1m to 5m |
| No billing API key for GitHub Actions (free Claude plan) | Replaced the GitHub Actions / Routine approach with a local Node.js webhook simulation for Project 6 |

---

## What all 8 projects prove together

- **In-session, conditional, scheduled, and event-driven** — all four heartbeats fired and were observed directly (Projects 1, 2, 3, 6).
- **The spine** is what separates a one-off run from a real loop (Projects 3, 7).
- **Maker-checker** keeps an agent from grading its own work (Projects 2, 4).
- **A workflow is not a loop** — it has a body but no heartbeat and no memory of its own (Project 5).
- **A green run is not a correct run** — real loops need budgets, clear failure notes, and a human reading the transcripts (Projects 7, 8).
