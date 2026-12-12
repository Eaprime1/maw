# Desaturation prep: plan before guests arrive

Carbonite Timestamp: 202612121115 (UTC; Eric's local 202612120315)  
State: ♣️ Club, 1/3 PLANCK / WORK · Chain of Custody: OPEN  
Status: **draft plan, for Eric's approval.** Nothing in the repo, its branches, its PRs or the Drive folder has been changed, moved, deleted or re-shared. Every action below is Eric's to approve.

Tags: [observed] checked this session · [proposed] Navigo's lean · [unknown] could not be checked · [stated] Eric said it

This repo is public, so this file is public too. It names *where* things are and *what kind* of thing they are. It does not repeat any private value (email, account id, token, link).

## 1. What a guest can see today

| Surface | What a guest reaches | Exposure |
| --- | --- | --- |
| `main` of this repo | ~100 files, template residue plus the Maw's own material | public [observed] |
| Open PRs #3 (closed), #7 to #13 | every file in each PR, including drafts | public [observed] |
| 14 branches and `refs/pull/N/head` | full history, including text later removed from `main` | public [observed] |
| Commit history | author name and email on 6 commits | public [observed] |
| Drive folder `maw` | 4 files | **anyone with the link can read** [observed] |
| Drive files linked from public git history | 3 files | **anyone with the link can edit** [observed] |

## 2. Findings, ranked

### H1. Three Drive files are editable by anyone with the link, and their ids are in public git history  (high)

- Two text files in a Drive folder named `chatgpt_conv` were linked from the Columba packet. PR #6 stripped the links from `main` (Eric's option a, 2026-12-09), but the PR's head branch `claude/project-thread-0yhdv6` (12 commits) and `refs/pull/6/head` still hold the original links. Both files are shared "anyone with the link: **editor**" [observed]. Anyone reading the branch can open and edit them.
- One of the two is a personal-narrative text file (an early ChatGPT reply). Eric to judge whether it belongs in shadow (Nullus) rather than in any shared place [proposed].
- A third file, the Google Doc "The First Sparklization Journey", is linked from a comment inside `maw/feeds/sparklization/The First Sparklization Journey.docx`, which **is on `main`**. It is also "anyone with the link: editor" [observed].

| Option | What it does | Cost |
| --- | --- | --- |
| A. Restrict sharing on the 3 files to named people | Closes the hole at the source. Reversible in one click | The links stop working for anyone not named |
| B. A, plus delete branch `claude/project-thread-0yhdv6` | Removes the easy path to the ids. `refs/pull/6/head` stays | Loses the 12-commit trail (the squash keeps the content) |
| C. Rewrite the branch history | Cleaner on paper | `refs/pull/6/head` still keeps the old commits, so only a GitHub Support purge truly removes them. Not worth it if A is done |

[proposed] **A now, B after Eric has looked at the branch.** The links in git are harmless once the files are not open to anyone.

### H2. PR #3 still carries the NotebookLM page save  (high, known)

- Branch `arrival/202610172135-origin-shadow-seed` and `refs/pull/3/head` still serve `ORIGIN - NotebookLM.html` (306 KB). It holds Eric's name, a Gmail address, the Google account id and session and XSRF tokens. Public since 2026-10-18 [observed again 2026-12-12]. Review notes from 2026-11-22: "hold for now".
- The clean restart is open as **PR #11** (carbonite stand-in, sha256 recorded, master kept private). PR #11 itself looked clean on a keyword and metadata scan; I did not read the xlsx cells or the docx text line by line [unknown].

| Option | What it does | Cost |
| --- | --- | --- |
| A. Sign out of that Google session everywhere and rotate (Google account, "Sign out of all devices") | Kills the tokens. The only step that makes the leak harmless | One re-login per device |
| B. A, then merge #11, then delete the #3 branch | Removes the branch path. `refs/pull/3/head` stays | PR #3 remains a closed PR with files visible |
| C. B, plus a GitHub Support request to purge cached views and `refs/pull/3/head` | The only true removal | Support turnaround; name and email stay known |
| D. Hold again | Nothing changes | Leak stays live for every guest |

[proposed] **A today, B when #11 is merged, C as a courtesy request.** Treat the name and email as already public; the tokens are what matter.

### M1. The Drive folder is link-shared and holds more than a guest needs  (medium)

All four files inherit "anyone with the link: reader" [observed]. Checked against what a guest would find:

| File | What it holds | Lean |
| --- | --- | --- |
| `…_penumbra_portal.json` (34 KB) | claude.ai chat, project and share URLs; three Google Photos share links (unmapped, contents not opened by me); device and domus names; one corner-landmark line under `streams.next`; Eric's name | Redact into a guest copy (see below); keep the full file in a private folder |
| `…_maw_project_kit.md` | Paste-ready Project setup, signed with Eric's name | Fine to share as is [proposed] |
| `…_maw_of_penumbra_seed.md` | The seed: explains the maw. No private values | Fine to share; this is the best guest door |
| `Closing Summary — 202612030424 (navigo_gemini …)` | A session close: rest note, device workspace names, a planned device survey | Move out of the guest folder; it is a private journal entry |

Options for the folder: **A.** make two folders, `maw` (guest-facing: seed and kit only, plus a redacted portal) and `maw-private` (the rest), shared separately. **B.** keep one folder, restrict it to named people. **C.** leave as is. [proposed] A.

The Photos links in the portal are `mapped_to: null`: nobody has said what they show. Eric to say which, or they are dropped from the guest copy [unknown].

### M2. Seven open PRs are public content today  (medium)

A guest sees every open PR, draft or not.

| PR | What | Concern | Lean |
| --- | --- | --- | --- |
| #12 Jira NEXUS and KAN custody (draft, ~5,000 lines) | Full export of two private Jira projects | Names the private Jira site; oversight discussion, device and work detail. One home network address was already redacted | **Do not merge into the public repo.** Keep the PR as a draft or move the custody copy to a private home; leave a pointer |
| #13 Taylinor location ledger | Witness rendering of a sheet; third-party and security items left out already | Mentions a security hold on a raw chunk and a Drive path; fine in substance | Merge after Eric's yes; confirm the wording of the "security hold" line |
| #11 Origin seed, clean restart | See H2 | Two PNGs (~18 MB) return to git | Merge, but ask whether previews plus a Drive link are better than 18 MB in git |
| #10 23rd Iteration seed | A seed | None found | Merge on Eric's yes |
| #7 Renovata v2 into legacy | Retired plan | None found | Merge on Eric's yes |
| #8 PLANK to PLANCK | Spelling fix | Touches 15 files, including the custody log, so it is likely to conflict with the other open PRs | Merge first, then rebase the others [proposed] |
| #9 Stamp tool | Script, spec and a test script | None found; not run by me [unknown] | Merge on Eric's yes |

[proposed] merge order: #8, #9, #7, #10, #13, #11. Hold #12.

### M3. Name, handle and email  (low to medium, a decision)

- Commit history carries an author name and a Gmail address on 6 commits. They cannot be removed without rewriting history, and the address is already public through H2. Going forward, GitHub's "keep my email private" setting stops new commits from carrying it [proposed].
- "Eric Pace" appears in `turns/log.md` and `intake/chambers/the-the/README.md`. Elsewhere the repo uses the handle `eaprime1`.

Options: **A.** keep the name (Eric signs his work "Respectfully Eric Pace"). **B.** swap to the handle in those two files. **C.** do A for authorship and B for anything biographical. This is a naming choice, so it is Eric's.

### L1. Nothing in the repo reads as private distress material  (observed, with limits)

I searched `main` and the open PR files for personal-distress wording. The only hits are the lexicon term "distressed lexeme" (a vocabulary pattern, not a person's state) and the scanner that looks for it. I did not see Eric's chat history, the Nullus and Naught repos or the Drive items below, so this is "none found", not "none exist" [unknown].

`maw/doves/PENDING.md` narrates that Eric is resting, with a stamp. It is mild, but it is a personal state in a public file [proposed: reword to "Eric is away" or move to the private notes].

## 3. Clutter and confusing things

| # | Item | Why a guest trips | Options |
| --- | --- | --- | --- |
| C1 | `SECURITY.md` still says `security@example.com` and `OWNER/REPO` | A guest who follows it reaches nothing. This is also a real reporting gap | Fill in (Eric picks the contact) or point to GitHub private reporting |
| C2 | `CHANGELOG.md` lists only the template's first docs | Reads as an abandoned repo | Rewrite from the custody log, or state "see `maw/registry/custody_log.md`" |
| C3 | `.claude/`, `.codex/`, `.agents/`, `.prime`, `.github/workflows/minimize-ecc-comments.yml` | Tool residue from the template and an automation (`ecc-tools`) that names a different repo and the language "typescript" | Leave (they are hidden folders), or archive under `docs/origin/`. Do not touch the workflow without Eric: it runs on PR comments |
| C4 | `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` are generic | They say "fork and open a PR", but guests arrive through `maw/ARRIVAL.md` | Add a short guest door (C8) and link it from both |
| C5 | 14 branches | Merged or stale branches look like live work | Safe candidates once Eric agrees: `claude/project-thread-etqnos` (0 ahead, merged), `claude/project-thread-vzn8rd` (Nov 22), `claude/trusting-faraday-kdoq87` (Sept, 4 unmerged commits on the ECC workflow: look first). `inscribe-after-pass-form` and `wishing-well` are new today and belong to work in progress. Not inspected further [unknown] |
| C6 | `maw/feeds/sparklization/` holds a 3 MB docx and a 1.1 MB jpg | Heavy, and the docx embeds the editable-link comment from H1 | After H1, leave; or replace by a preview and a Drive link |
| C7 | Drive: `.md` names on Google Docs; copies of the same files also sit in the Claude project folder | A guest cannot tell which copy is the master | Add a one-page `README` doc to the guest folder naming the master of each file |
| C8 | No guest door | README says "Start here" for people who already know the terms | Add `docs/guests.md`: what the Maw is in 5 lines, what to read, how to bring something in, what never to paste (keys, addresses, other people's data) |

## 4. Proposed order (each step waits for Eric's yes)

1. **Today, no regrets (Eric, in Google):** restrict the 3 editable files (H1-A); sign out of all Google sessions (H2-A).
2. **Decide:** M1 folder split, M3 name choice, C1 security contact, #12 home.
3. **Merge in order:** #8, #9, #7, #10, #13, #11. Delete the PR #3 branch, then the PR #6 branch. File the GitHub Support request.
4. **Tidy:** C1 to C5, then write C8. One small PR each, so any can be undone.
5. **Guest-view check:** open the repo and the Drive folder in a private window, signed out, and read as a guest. Re-run the scan in Appendix A. Record the result in the custody log.

## 5. Not checked [unknown]

- Drive items the connector cannot see: the Google Photos albums, the `portaque/now` folder, the doc "The Resonant World: Echoes of the Deep Realm", and any sub-folders.
- Whether the Drive "open with" link that pointed to a third-party site (noted 2026-11-22) is still connected. Review Drive's "Manage apps".
- The Nullus, Naught and Custos repos.
- Cell and text contents of the xlsx and docx files in PR #11; the full text of every doc under `maw/doves/`.
- GitHub-side caches and forks. The repo shows 0 forks.

## Appendix A: repeatable guest-view scan

```bash
# from a fresh clone, also run it on each open PR head (git fetch origin pull/N/head)
git grep -nIE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' | grep -v example.com
git grep -nIE 'docs\.google\.com|drive\.google\.com|photos\.app\.goo\.gl|claude\.ai/(chat|share)|chatgpt-conversation://'
git grep -nIiE 'xsrf|session|token|password|api[_-]?key'
git log --format='%an <%ae>' | sort | uniq -c
```

## What door does this open?

Which of the two sharing models does Eric want for guests: a small public front (seed, kit, guest door) with the working material kept private, or the whole Maw open and only the tokens and links cleaned?
