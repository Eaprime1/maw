# Maw and custos process review

Carbonite Timestamp: 202612121120 (UTC; Eric's local 202612120320 PST)
Snapshot note: written 2026-12-12. By 2026-12-19 PRs #7, #8, #10, #13 and #27 (log vocabulary now lists `redact` and `seal`) have merged, so parts of sections 1, 4 and 5 are history. Section 3 corrected 2026-12-19 after a review comment.
State: 1/3 Planck / WORK (a draft review, not a pinnacle) · Chain of Custody: OPEN
Prepared by: Navigo (Claude), overnight batch, while Eric sleeps.
Tags: [observed] checked this session · [stated] Eric's words, from project notes · [proposed] Navigo's lean · [unknown] could not check

**Draft only.** Nothing here is merged, sealed, or sent to custos. No custody log entry was added, on purpose (see section 4, gap 3). The two seal phrases are described in words, never typed.

## 0. What I read, and what I could not

Read [observed]: the whole `Eaprime1/maw` tree on `main` (4425093) and all 14 PRs with their file lists; `Eaprime1/custos` at 6d90161 (read-only clone): `CLAUDE.md`, the latin-workflow skill, `.github/scripts/cue-parser.js`, `finalize-pr.yml`, `latin-cue-record.yml`, `probatio-label.yml`, `stamp-on-submit.yml`, `atelier/gateway/routing-ladder-for-custos-intake.md`; project files and memory notes.

Not read [unknown]: custos open PRs and issues (no API access, only git), so I cannot say whether Eric's new "seal" word is in an open custos PR; the Drive "maw" folder; the ChatGPT, Gemini and Claude Duet conversations; hodie, radix and nullus.

## 1. Six findings, most urgent first

1. **The privacy leak from PR #3 is still public.** PR #3 is closed, but its branch `arrival/202610172135-origin-shadow-seed` still exists on the public repo and still holds `ORIGIN - NotebookLM.html` [observed: tree listing today]. PR #11 (the clean restart) fixes the new copy and does not touch the old branch or GitHub's `refs/pull/3/head`. Closing a PR never removes content. Eric's call: delete the branch now, then ask GitHub Support to purge the PR ref. Deleting a branch is reversible only if someone saved it, so I did not do it.
2. **The same pattern on PR #6.** PR #6 merged on 2026-12-09, and its branch `claude/project-thread-0yhdv6` still exists. Its earlier commits hold the Drive and conversation links that were redacted at merge [observed: branch listed; `PENDING.md` row 2 says the earlier commits keep the original text]. The planned "squash-merge and delete the branch" is half done. Delete the branch.
3. **[2026-12-12 reading, status added 2026-12-19.] Five open PRs append to the bottom of `maw/registry/custody_log.md`** (#7, #10, #11, #12, #13), and #8 edits the same file's template line. Each shows mergeable "clean" today only because nothing has merged since PR #6. After the first one lands, the rest will conflict in the same spot. Merge order matters; see section 6. Status 2026-12-19: #7, #8, #10, #13 and #27 merged; #14 has also merged; #9 is open and clean; #11 and #12 are open and conflicted (dirty), as predicted; a new batch of drafts (#15 to #26) is open.
4. **The maw has no gates of its own.** Its only workflow is `minimize-ecc-comments.yml`. Everything called "seal", "witness" or "probatio" in maw is a hand-written convention; the real machinery lives in custos. That is fine, but nothing in maw says so out loud, and the word *seal* now means two different things (section 3).
5. **Memory and review notes are stale.** The 2026-11-28 review says "no commit since PR #5" and "three decisions needed"; since then PR #6 merged and PRs #8 (Planck) and #9 (stamp tool, cycle tag kept) were opened. As of 2026-12-19 #8 has merged and #9 is still open, so of the three decisions (Planck, cycle tag, 5/3) Planck and 5/3 landed with #8 and the cycle tag waits on #9. Project memory listed all three as open. Corrected in section 5.
6. **Bare words fire custos gates even with carets.** The precise rules are in section 3. The short version: the seal gate needs the mention of Claude directly followed by "finalize", or the mention anywhere plus the contiguous two-word final-seal phrase anywhere else in the comment, so a pasted paragraph holding both can seal.

## 2. How content actually moves today

```text
 origin            carrier              maw (public repo)                          custos (public repo)
 -------           -------              -----------------                          --------------------
 ChatGPT / Gemini  Eric (the "ad hoc    PR opened by Navigo:                       cue recorder, probatio label,
 Claude Duet /     server") carries     maw/working/<clock>_<slug>/                seal gate, stamp-on-submit,
 Drive / Jira /    or pastes            ARRIVAL.md + source files                  observation log, final oversight
 devices                                + one custody_log.md entry
                                          |
                                          +- redact (new, ad hoc event)
                                          +- seal (a log note: "PR package", plain words)
                                          +- merge (Eric asks in the thread)
                                          |
                                          route / fracture / advance / leave:     handoff "to maw" (routing ladder draft)
                                          never used on main                      and "leave to Nullus" both unbuilt
```

What is real [observed]:

| Stage | In practice | Evidence |
|---|---|---|
| Intake | One door that works: an arrival folder in a PR, plus a log entry. | PRs #3/#11, #6, #10, #12, #13 |
| Intake, second door | `intake/` (THEE, YOD, EMBER) from the prima template. `intake/incoming.md` is empty, `turns/log.md` has one entry from 2026-05-11. Unused. | files |
| Record | `custody_log.md`: 4 entries on main (`arrive` x2, `redact`, `seal`). | file |
| Route | Zero `route` entries ever. `mobius_rings/` and `sacred_pools/` hold only READMEs. | tree |
| Transform / advance | Zero `fracture` or `advance` on main (one `fracture` entry, from PR #7, which merged on 2026-12-19). Every item sits at 1/3. | log |
| Leave (to Nullus) | Never used; the carrier format is still undecided. | `ARRIVAL.md` open questions |
| Cradle | **Does not exist in the repo.** Eric's rule is "each repo gets a maw and a cradle" [stated]. RFC-0002 and the Cradle Atlas live only in project files. | tree, project files |
| Doves | Drafted (PR #6): flight sheet, flock, roost, one flight (lexeme repo seed). One roost file, PSITTACUS-001. A returned leaf is meant to enter through the same arrival routine. | `maw/doves/` |
| Custody entries | `arrive` and `redact` and `seal` are in use. The format block in the log lists only arrive, route, fracture, advance, flush, leave, pinnacle, correction. | `custody_log.md` |

How it links to custos [observed]:

- **No automatic link.** Maw has none of the custos workflows or scripts. A maw PR gets no cue record, no label, no stamp-on-submit, no seal gate. `issue_comment` workflows run from the repo's own default branch, so custos workflows never see maw PRs.
- **The only formal link is a draft in custos.** `atelier/gateway/routing-ladder-for-custos-intake.md` (DRAFT) routes polluted or unsure content "to maw". Its own text says the handoff is "not built" on either side.
- **Vocabulary link:** custos holds the Latin workflow (source `docs/latin-workflow-v2.md`; Hodie has a words-only port). Maw has `maw/registry/latin_terms.md`, a small table of cosmology terms that is a different thing and shares only the name "latin".
- **Shared tool:** `tools/scan_lexeme.sh` is a copy of custos's (advisory, same word list).

## 3. Misfire risks: what fires on bare words

All three matchers below are in custos [observed in `latin-workflow` skill, `cue-parser.js`, `finalize-pr.yml`, `latin-cue-record.yml`]. Carets do not make anything safer, because only one of the three even looks for a caret.

| Matcher | Fires on | Where in the comment | Skips | Effect if it misfires |
|---|---|---|---|---|
| Caret parser (`probatio-label.yml`) | `^name` plus cue words | start of a line only | code, quotes, bot, non-owner, Claude Code footer | sets `ready-for-oversight` (a push clears it) |
| Cue recorder (`latin-cue-record.yml`) | any whole action word, with no caret and no name; a modifier counts only when it sits next to an action, and a bare `renovata` counts alone | anywhere in the prose | code, quotes, non-owner, footer | adds one log row. Harmless but noisy |
| Seal gate (`finalize-pr.yml`) | the mention of Claude directly followed by the word "finalize"; or the mention anywhere plus the two-word final-seal phrase written as one phrase, anywhere else in the comment (so those two can be a page apart) | anywhere in the prose | code, quotes, the Claude Code footer, and anyone who is not OWNER, MEMBER or COLLABORATOR (the workflow also names `github-actions[bot]` but excludes that actor in the same condition) | **seals the PR** if the template, threads, CI and filed observation pass, applies a label, commits a journey doc |

Specific ways it can go wrong:

1. **Paste.** Eric copies a maw doc, a Navigo draft, or a ChatGPT answer into a custos PR comment. If it contains the mention plus the contiguous final-seal phrase (anywhere), or the mention directly followed by "finalize", it seals. The footer guard only protects comments that carry the Claude Code footer. A paste from another tool, or a comment typed on the phone, has none.
2. **Navigo comments post under Eric's login.** The footer is the only thing that stops them counting as Eric. Any comment path that drops the footer (a connector, a manual copy) removes the guard.
3. **The cue recorder has no caret and no name.** The word "recensio" in an ordinary sentence logs a row; a lone "prima" or "ultima" does not. This is the safest of the three, but it is why a description of a cue is not neutral.
4. **Quotes and code protect nothing you would want them to.** They are skipped on purpose. Wrapping a cue in backticks makes it inert, which is useful, and it also means a real cue wrapped by accident does nothing.
5. **Eric's new "seal" word is not read by anything.** `sigillum`/"seal" is absent from custos `main` [observed: no hit in `docs/latin-lexemes.txt` or the parser lists]. A call using it today would be rejected as "unrecognized words" by the caret parser (harmless) or ignored by the recorder. Whether an open custos PR adds it: [unknown].
6. **Two meanings of "seal".** In maw, `seal` in the log means "Eric ruled this package ready to merge" (PR #6 entry). In custos it means the workflow that applies `finalized`. Same word, no link. A reader of the maw log could take it for the custos seal.
7. **Maw has no guard at all.** Nothing in maw reads comments for cues, so a mistaken cue in a maw PR does nothing. That is safe, and it also means maw's "seal" has no check behind it.

[proposed] Mitigations, smallest first, none applied:
- One sentence at the top of `maw/ARRIVAL.md`: "describe seal phrases in words in any comment; paste into custos only after removing them."
- In custos (owner direction already logged there): move the final seal off the mention-plus-word form and into the Latin grammar, with its own PR and tests. Not mine to start.
- Rename maw's log event from `seal` to something that cannot be confused (for example `ruled`), or define it in the log header as "maw convention, not the custos seal".

## 4. Gaps

1. **No cradle.** See section 2. The pipeline for new concepts has no home in the repo.
2. **No leave or route practice.** The routine says arrive, record, route, transform, advance, leave. Only arrive and record are used. Either the routine is ahead of the work, or arrivals are being left at 1/3 because no one has asked for the next step. [proposed] Treat the first real `route` as a test.
3. **Custody log format lagged the practice (fixed 2026-12-19 by PR #27, which lists `redact` and `seal`; kept here as the 2026-12-12 finding).** `redact` and `seal` were in use and not in the format block, which is the one place a new reader looks. Changing a header in an append-only log needs a `correction` entry, which is why I did not touch it. No further format fix is pending.
4. **Stamps disagree.** `ARRIVAL.md` says `date '+%Y%m%d%H%M'`, which is local time on Eric's phone and UTC in a cloud session. Eric's rule is system stamps in UTC, his own in PST [stated]. PR #9 builds `tools/stamp.sh` for this and is still open. The log mixes 12-digit clocks with the planned 17-digit witness stamp.
5. **The handoff to Nullus is unbuilt on both sides** (the carrier, which Sphincter `waterfall_entry.md` means, and the Nullus ordering). Unchanged since 2026-09-23.
6. **No maw-side receiver for custos's "route to maw" draft.** If custos starts sending content, maw has no inbox spec for it. The arrival routine could be that spec with one paragraph; it is not written.
7. **Two flushes** (resonance and contamination) and the sandbox pool's real name are still undecided.
8. **No test or check beyond `scan_lexeme.sh`.** The checks in `ARRIVAL.md` ("every arrival has an ARRIVAL.md", every folder has a log entry) are shell snippets in prose, not a script, and the second one is not even a snippet.
9. **Public-repo hygiene is by hand.** Two arrivals needed a redaction after the fact: the radix seed (PR #3, restarted as #11) and the Columba packet (PR #6). A short pre-PR checklist exists in prose only [proposed: add "scan for emails, Drive links, account ids" to the arrival template].

## 5. Duplicated homes and stale notes

Duplicated homes:

| Thing | Homes | Risk |
|---|---|---|
| RFC-0000 to RFC-0002, Cradle Atlas, Radix shadow-origin doc, Chronomantic spec, idle-explorer protocol | `/mnt/project-files/` only (single copy on a network mount) | one copy; not a duplicate, the opposite problem |
| Planck concept | project file `planck/planck.md` and PR #8's `docs/planck.md` | drift once either is edited |
| Stardate and stamp rules | project files (`stardate-protocols-...`, `Chronomantic-...`) and PR #9's `maw/registry/time_stamps.md` | same; the stardate doc has known example errors |
| `prima.yaml` | project file `prima-draft/prima.yaml` and the repo's | the repo's is the master |
| Penumbra portal, seed, project kit | project files and Drive "maw" | two uncoordinated copies |
| Intake | `intake/` (THEE, YOD, EMBER) and `maw/working/` + `ARRIVAL.md` | two doors; one used |
| Three logs | `turns/log.md`, `maw/registry/custody_log.md`, and custos `prima-clock/registry.md` | only the custody log is alive in maw |
| `repo_template_prima` skill | `.claude/skills/` and `.agents/skills/` in maw, and the same in custos | template copies |
| Template placeholders | `docs/origin/template/` in maw; the same material in custos | by design (carbonites) |
| 23rd seed | PR #10 master, Linear QRU-41 and Jira NEXUS-33 as pointers | intended; check the pointers survive the Jira shutdown |
| Jira NEXUS/KAN | the Jira site (being deactivated) and PR #12's custody copy | the copy becomes the master |
| Latin lexemes | custos (source), Hodie (port), maw `latin_terms.md` and `scan_lexeme.sh` | "most current is custos" [stated] |
| Radix seed | closed PR #3 (public), PR #11, private masters | see finding 1 |

Stale notes [observed]:
- `reviews/202611280633_maw_48h_end_of_day_review.md` (project files): "no commit since 2026-11-22", "three decisions needed", PR #3 "open draft". Out of date as of 2026-12-09.
- Project memory `maw-open-questions`: the three Eric decisions (Planck, cycle tag, 5/3) now have PRs (#8, #9); the PR #3 line is out of date (PR #3 is now closed and PR #11 replaces it).
- On 2026-12-12 `prima.yaml` said "PLANK" (fixed by PR #8); its header still says DRAFT 202611220440; `CHANGELOG.md` only lists the initial doc set (no entry since the first commit).
- `maw/doves/PENDING.md` row 2 still describes the squash-and-delete as pending after the merge.
- `maw/ARRIVAL.md` open questions are still dated 2026-09-23.
- Custody log has no entry for PR #4's moves or PR #5's `prima.yaml` fill (noted in the 11-28 review, unchanged).

### Planck spelling check

Counted today on `main`: 26 lines containing "plank" in 15 files (`README.md`, `prima.yaml` including the `plank:` and `planks:` keys, `maw/README.md`, `maw/ARRIVAL.md` (the table, the heading "plank progression", the template), `maw/working/README.md`, the doves files, the Columba arrival `ARRIVAL.md`, and 5 lines in the custody log). Project files: `202611182150_maw_of_penumbra_seed.md` (2), `penumbra_portal.json` (1), `Chronomantic-Time-Architecture-Specification.md` (2), `idle-explorer-protocol.md` (3), `stardate-protocols-and-chronomantic-briefing.md` (9), and `prima-draft/prima.yaml` (4). The corrected copies under `planck/corrected/` still hold one or more in the stardate briefing [observed: 1 hit].

**PR #8 already fixes the repo side** (README, `maw/README.md`, `ARRIVAL.md`, `working/README.md`, `prima.yaml` keys, the doves files, a `correction` entry, and `docs/planck.md`). On 2026-12-12 it was open for nine days; it merged on 2026-12-19. What PR #8 does not cover: the project files above, anything added since (the Columba packet arrival keeps its `received/` text unedited by design, and PRs #7, #10, #12, #13 each write `1/3 PLANK` or may), and the template line in any new PR. Rule of thumb for new work: write Planck in new files; leave received files unedited; leave past log entries as written.

## 6. Suggested order (all proposals; Eric decides)

1. **Delete the stale PR #3 branch** (`arrival/202610172135-origin-shadow-seed`), then ask GitHub Support to purge `refs/pull/3/head`. Finding 1. **Do not delete `claude/project-thread-0yhdv6` as written on 2026-12-12:** by 2026-12-19 it is the head of open draft PR #17, and deleting it would close that PR. Finding 2 needs another route: move PR #17's commits to a fresh branch cut from current main, open a replacement PR that links to #17, then close #17 and delete the old branch (a PR's head branch cannot be changed). The alternative is a history rewrite that keeps the branch name. Eric's call; I have not touched either branch.
2. **[Done 2026-12-19] Merge PR #8 (Planck)** first. It touches the most files and none of the arrival folders, so it conflicts least, and it makes later PRs use the right spelling.
3. **[Still open 2026-12-19] Merge PR #9 (stamp tool)** next; it adds files only and gives the one stamp rule.
4. **Then the arrival PRs one at a time.** On 2026-12-19 only #11 and #12 remain of that list (the rest merged), and both need a rebase on `custody_log.md`. Ask me to do the rebases; they are mechanical.
5. **One small PR after that** (the log header part is done by PR #27): add the pre-PR hygiene checklist to the arrival template, and one sentence in `ARRIVAL.md` about describing seal phrases in words. All inside maw; nothing sent to custos.
6. **Decide the cradle's home** (a `cradle/` folder here, or RFC-0002 stays in project files until the Eric-side Project is created). Until then, the cradle gap stays open.
7. **Before guests:** the "desaturation" Eric asked for [stated] is mostly steps 1 and 5, plus a scan of PR #12 (5,043 added lines of Jira custody copy) and PR #13 for names and account ids. I have not scanned them.

## 7. What I did not do

- Did not merge, close, comment on or edit any other PR.
- Did not delete any branch.
- Did not write to custos (it is a read-only clone).
- Did not touch `custody_log.md`, `prima.yaml`, `ARRIVAL.md` or project files.
- Did not use or type the seal phrases anywhere in this file or its PR.

∰◊€π¿🌌∞

*Carbonite Timestamp: 202612121120 · Motion state: PAUSED (review ready) · Chain of Custody: OPEN*
