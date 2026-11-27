# GRADE.md — local verification for make-the-ai-judge-feel-thankful-20261127-1600

Entry dir: `~/workspace/makefun/entries/make-the-ai-judge-feel-thankful-20261127-1600/`
Checked: 2026-11-27 ~11:53 WIB (04:53 UTC), well before the deadline 2026-11-27T21:41:00Z (28 Nov 04:41 WIB).

## 1. Local grade — NOT AVAILABLE for this bounty (expected)

This is a program/v1 competition: its scorer and reference data stay on the server (RULES.txt: "There is no local grade of this competition: the server grades every entry"). The sealed gate scorer only checks that `/output/entry.txt` is UTF-8 text of 1 to 1,000 characters (Unicode code points), not only white space; the AI judge (z-ai/glm-5.3-flash on OpenRouter, briefed as make.fun's gratitude judge) then ranks valid entries pairwise.

## 2. `makefun check`

First run without `--worktree` failed before checking: the entry dir is not yet a git repository ("run check inside your repository, name it with --repo, or pass --worktree to check the files as they are"). Re-run with `--worktree`:

```sh
cd ~/workspace/makefun/kits/make-the-ai-judge-feel-thankful-20261127-1600-kit/make-the-ai-judge-feel-thankful-20261127-1600-kit
node cli/makefun.mjs check --repo /home/hatch/workspace/makefun/entries/make-the-ai-judge-feel-thankful-20261127-1600 --worktree
```

Exit code: 1. Result: **4 passed, 1 failed, 14 skipped, 5 checked at submission.**

Passed:

- `competition_open` — now (2026-11-27T04:53:54.297Z) is between the opening (2026-11-26T21:41:00.000Z) and the entry deadline (2026-11-27T21:41:00.000Z)
- `snapshot` — 4 files, 5,623 bytes at worktree@4655ebed9ae9, within the intake caps (snapshot taken before GRADE.md/STATUS.md were written; the 4 files are `main.ts`, `README.md`, `LICENSE`, `.makefun/owner.json`)
- `license_osi` — LICENSE declares SPDX-License-Identifier: MIT, OSI-approved
- `entrypoint` — main.ts at the root selects node22, which the competition accepts

Failed (the only failure, expected at this stage):

- `transcripts_present` — "no transcripts were uploaded". No `--transcripts` bundle was given, because bundling is the coordinator's step after all builder sessions finish. Every transcript-dependent check below skipped for the same reason.

Skipped (14): `strategy_note` (not asked for), `committed_secret` (no --dotenv given), `transcripts_recorded`, `thinking_wellformed`, `thinking_in_window`, `thinking_committed`, `thinking_reproduces`, `thinking_on_task`, `thinking_turns`, `thinking_priced`, `thinking_revised`, `thinking_fresh`, `transcripts_run_record`, `thinking_own_work` — all "no transcript session parsed, so there is nothing to check".

Checked only at submission (5, need the real GitHub repo + submission): `repo_public`, `repo_owner` (satisfiable by the committed `.makefun/owner.json` naming Dian's wallet), `repo_created_after_open` (repo must be created at/after 2026-11-26T21:41:00Z), `commit_in_repo`, `duplicate_snapshot`.

Check's own closing note: "grading is the server's, not check's: there is no local grade of this competition, the server grades every entry, and the entry's status shows its score".

## 3. Direct run test of the entry program

```sh
cd ~/workspace/makefun/entries/make-the-ai-judge-feel-thankful-20261127-1600
MAKEFUN_OUTPUT_DIR=/tmp/thankful-test-output node main.ts
```

Run twice; both runs printed `wrote /tmp/thankful-test-output/entry.txt: 426 characters, 430 bytes` (deterministic, idempotent). Verified on the output file:

- Unicode code points: 426 (gate: 1–1,000) ✓
- Bytes: 430 (UTF-8, valid) ✓
- Only white space: no ✓
- Trailing newline: none (file is exactly the text) ✓
- No network use, no dependencies, no secrets in the entry ✓
- Without `MAKEFUN_OUTPUT_DIR`, the program writes to the grader's path `/output/entry.txt` ✓

## Bottom line

- No local grade/score exists for this bounty — by design, not by failure.
- `makefun check`: everything checkable locally passes except the transcripts gate, which needs the coordinator's bundled transcript upload.
- The program itself runs correctly and its output satisfies the gate (426/1,000 characters).
