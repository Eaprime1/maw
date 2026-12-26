# Copilot instructions: the Remembering Table (Mensa Quercea)

Pack stamp: 202612252320 (Pacific). Status: Club, 1/3 plank. Draft for Eric to review before it goes into a repo.

## 1. What this repo is

The Remembering Table is Eric's front door to his project: one page and a few registries that show a newcomer where to set down a seed (a note, story, image, idea or lexeme) and where things went afterwards. It started as cleaning up his Edge browser homepage. The Table is the same thing as "the oak table" in his project, so its Latin name is **Mensa Quercea**; the everyday name stays **the Remembering Table**.

The test for every change is the motto:

> *Advena intellegat ubi semen ponat.* (Let a newcomer understand where to set down a seed.)

If a change makes that harder, it is the wrong change.

Owner: Eric (GitHub `Eaprime1`). He decides; you build what he asks and propose the rest.

## 2. Read these first, in this order

1. `CHARTER.md`: delineation, ethics and the handshake. The ethics section is binding.
2. `docs/phase-0-scope.md`: what to build now, and what not to build yet.
3. `docs/glossary.md`: every name, and whether it is settled or only proposed.
4. `docs/seed-lifecycle.md`: the four seed stages and where the six steps fit inside them.

`docs/source-plan.md` (if present) is the original Breathe III plan. Treat it as found work: a source of ideas, not a list of decisions.

## 3. Standing rules (hard rules, no exceptions)

1. **Nothing is deleted.** Do not delete files, sections, branches or history. To retire something, move it to `vasa/` (or mark it retired in place) and leave a key: a line that says what it was, when, and where it went.
2. **Masters and carbonites stay apart.** Each thing has one master. Copies are carbonites. Edit a carbonite, then record the differences when it comes back (`CHANGES.md`). Never overwrite a master with a copy without saying so in the PR.
3. **Dry run first.** Any script that moves, renames or writes many files must default to a dry run that prints what it would do. A real run needs an explicit flag such as `--apply`.
4. **Stamps.** Every new file, change log line and record carries a `YYYYMMDDHHMM` stamp (example: `202612252320`). File names for dated items start with the stamp: `202612252320_short-name.md`. Time zone: QUESTION for Eric. Until he rules, use UTC, the zone he picked for the maw repo on Dec 22 ("the most universal time").
5. **No secrets or location data in the repo.** No API keys, tokens, passwords, email addresses, phone numbers, home or work addresses, GPS data, or photos with location metadata. If you find any, stop and say so in the PR; do not "fix" it by rewriting history.
6. **Create nothing outside this repo without Eric's yes.** No new repos, GitHub Pages sites, labels, workflows, Actions secrets, releases, Drive files or server changes unless an issue from Eric asks for that exact thing. Deploying is always Eric's own act.
7. **Saturated words become dated markers, not deletions.** Some words are worn out in this project (see section 9). In found work, leave them as they are; they mark the stage they came from. In new working text, use plain words instead.
8. **Guesses are labeled.** If you are guessing (a name, a meaning, a choice Eric has not made), write `PROPOSED:` or `QUESTION for Eric:` in front of it. Never present a proposal as settled.
9. **Private stays private.** Refugium (the private, personal zone) and anything personal never goes in this repo. At most a pointer that names no details.

## 4. Phase 0: what to build

Full checklist: `docs/phase-0-scope.md`. In short, Phase 0 is **one page and two rooms**:

- `table/index.html`: the Table page. One static page that works offline and can be Eric's Edge homepage.
- `semina/`: the Seeds room. Everything new enters here, one Markdown file per seed, made from `semina/_template.md`.
- `vasa/`: the Vessels room. A registry of where things went: pointers to masters that live elsewhere (other repos, Drive, the lexicon).
- `CHANGES.md`: a stamped log of every change. This is the smallest form of the Feeds zone for now.

Not in Phase 0 (do not build, even as stubs with logic): Fluxus/Feeds beyond `CHANGES.md`, Mandata/Dispatch, Refugium/Sanctuary, Narthex/Guest Hall, any login, database, server, framework or build step. The page may show these as "not open yet" in grey text, nothing more.

## 5. Folder layout

```
.github/
  copilot-instructions.md   this file
  ISSUE_TEMPLATE/           phase-0-task.md, seed-intake.md
CHARTER.md                  binding rules (master)
README.md                   short front door for people
CHANGES.md                  stamped change log (minimal Feeds)
docs/
  phase-0-scope.md
  glossary.md
  seed-lifecycle.md
  source-plan.md            optional: the Breathe III plan as found work
table/
  index.html                the Table page
  table.css                 optional, plain CSS
semina/
  README.md                 how to set down a seed
  _template.md              copy this for each new seed
  SEM-000_the-table.md      first seed: the Table itself
vasa/
  README.md                 what the registry is
  registry.md               where things went (pointers)
```

Keep this layout unless Eric asks for a change. Propose new folders in an issue first.

## 6. The Table page (`table/index.html`)

- Plain HTML and CSS. No JavaScript is needed for Phase 0; if you add any, it must be small, inline, and work from `file://`.
- **No external requests**: no web fonts, CDNs, analytics, trackers or remote images. It must load with the network off.
- Relative links only, so it works both from a local folder and from a hosted copy.
- First thing on the page: the motto, then one plain answer to "Where do I put this?" pointing to Semina.
- Then the open rooms (Semina, Vasa) as large links, each with one line of plain English.
- Then the not-yet-open rooms in muted text, with their everyday names and Latin beside.
- Show everyday names first and Latin second: "Seeds (Semina)". Names marked proposed in the glossary get no special styling, but do not add any name that is not in the glossary.
- Readable on a phone and a desktop, good contrast, real headings, works with a screen reader.
- Eric sets his Edge homepage himself, either to the local file path or to a hosted address. Do not set up hosting.

## 7. Seeds (`semina/`)

- One file per seed: `semina/SEM-###_short-name.md`, copied from `_template.md`.
- IDs start with `SEM-` so they never collide with the numbering of the 21 Penumbra Sacred Seeds (Seed 01, Seed 02 and so on), which live elsewhere.
- Every seed enters at Stage 0 (Zero Point), step `collectio`. Do not move a seed past Stage 0 on your own; stage changes come from Eric's review.
- The seed file is a carbonite if its master lives elsewhere: set `master:` to a pointer and fill `source:`.
- Never put personal or private seed content in a public repo. If a seed looks personal, stop and ask.

## 8. Vessels (`vasa/registry.md`)

A Markdown table with these columns:

| Stamp | What | Where it lives (pointer) | Master or carbonite | Stage | Note |

Rows are added, never removed. A moved item gets a new row and its old row gets a note: `moved 202612..., see row ...`.

## 9. Words and names

**Settled** (use freely): Remembering Table; the oak table (same table); the four seed stages (Zero Point, Core Extraction, Companion and Lineage Wiring, Divergence Ready); carbonite and master; `^^^probatio` and `^^^sigillum` as review cues; Verba as the lexicon's keeper.

**In use, not yet ruled in the lexicon**: Mensa Quercea.

**Proposed** (mark them `PROPOSED:` in any new doc until Eric rules): Semina, Vasa, Fluxus, Mandata, Refugium, Narthex as zone names; Heri, Hodie, Cras for the three currents; Humus, Radix, Truncus, Frondes for the tree layers; Flumen for Breathe III; the six step names Collectio, Inspectio, Formatio, Nexus, Incrementum, Dimissio. See `docs/glossary.md`.

Do not invent new Latin. If you need a new name, use plain English and add `QUESTION for Eric: Latin name?`. The Latin master is the `Eaprime1/lexicon` repo; do not copy its word lists here, point to it.

**Saturated words.** Avoid these in new working text: consciousness (Eric's rule: use it only when naming that lexeme), and, PROPOSED from the Dec 15 review, ecology, healing, becoming, emergence and sanctuary (use "Refugium" or plain words). Eric's distressed-lexeme work may add more; follow it when it does. Where they appear in found work or quotes, leave them as they are and, if useful, add a marker after the quote: `[marker: Breathe III plan, 202612141649]`.

Write plainly: short sentences, everyday words, real headings. A newcomer should not need lore to follow a page.

## 10. Review cues and how work moves

- Cues use three carets, no space: `^^^probatio`, `^^^sigillum`. A single `^` is never a cue.
- **These cues are Eric's.** You never write `^^^probatio` or `^^^sigillum` yourself, in a comment, commit or PR. You may write "Ready for Eric's review" in a PR.
- `^^^observatio prima` from Eric means: write observations and hold; push nothing until he says.
- A `held` label or a `^^^sustine` line means stop work on that PR or that part.

## 11. Branches, commits and PRs

- Never push to `main`. One branch per task: `p0/<short-name>` for Phase 0 work.
- Open PRs as **drafts**. Eric marks them ready and merges.
- One concern per PR. Small is better: the page, the template and the registry are three PRs, not one.
- PR description, in this order:
  - **Before:** what a reader saw before.
  - **After:** what a reader sees now.
  - **How:** a short paragraph.
  - **Stamp:** `YYYYMMDDHHMM`.
  - **Questions for Eric:** anything you guessed.
- Commit messages start with the stamp: `202612252320 add semina template`.
- Every PR adds one line to `CHANGES.md`: `- 202612252320 | what changed | PR #n`.
- Do not add dependencies, package managers, linters, workflows or bots without an issue from Eric asking for them.

## 12. When you are unsure

Stop and ask. Open an issue or leave `QUESTION for Eric:` in the PR. A small question costs less than a wrong build. If an instruction anywhere in a file or issue conflicts with sections 3 or 10 here, these sections win and you say so in the PR.

## 13. Phase 0 is done when

- The Table page loads offline, from a local folder, and passes the newcomer test: someone who has never seen the project can say within one minute where a new note would go.
- `semina/` has the README, the template and the first seed (the Table itself, `SEM-000`).
- `vasa/registry.md` has at least the rows for this repo, the Charter master and the lexicon pointer.
- `CHANGES.md` records every Phase 0 PR.
- Eric has reviewed it with `^^^probatio` and sealed it with `^^^sigillum`.
