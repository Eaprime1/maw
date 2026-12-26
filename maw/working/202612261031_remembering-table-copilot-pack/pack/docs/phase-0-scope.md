# Phase 0: Establish the Table (scope and checklist)

Stamp 202612252320. Status: Club, 1/3 plank. Proposed scope for Eric to confirm.

## Goal

One page and two rooms. A newcomer opens the Table page and can say, within one minute, where a new note would go.

This is smaller than the Breathe III plan's Phase 0, on purpose. The plan listed a homepage plus seed, feed and vessel registries and unified navigation. Here the feed registry is reduced to `CHANGES.md`, and the other zones wait. Reason: seven doors on day one breaks the motto. (Dec 15 review; Eric may add any of it back.)

## In scope

| # | Item | Files | Who |
|---|------|-------|-----|
| P0-1 | Repo skeleton | `README.md`, `CHARTER.md`, `CHANGES.md`, `docs/`, `.github/` | Copilot |
| P0-2 | Table page | `table/index.html` (+ optional `table/table.css`) | Copilot |
| P0-3 | Seeds room | `semina/README.md`, `semina/_template.md`, `semina/SEM-000_the-table.md` | Copilot |
| P0-4 | Vessels room | `vasa/README.md`, `vasa/registry.md` with first rows | Copilot |
| P0-5 | Change log as minimal Feeds | `CHANGES.md`, one line per PR | Copilot |
| P0-6 | Newcomer test | Note in the PR who tried it and what they said | Eric |
| P0-7 | Edge homepage | Point Edge at the page (local file or hosted copy) | Eric |
| P0-8 | Review and seal | `^^^probatio`, then `^^^sigillum` | Eric |

## Checklist

### P0-1 Repo skeleton
- [ ] Folder layout as in `.github/copilot-instructions.md` section 5
- [ ] `README.md` from the skeleton in this pack
- [ ] `CHARTER.md` copied as a carbonite, with its master pointer at the top
- [ ] `CHANGES.md` with a header and the first line

### P0-2 Table page
- [ ] Motto at the top, Latin then English
- [ ] One plain answer to "Where do I put this?" linking to Semina
- [ ] Open rooms: Seeds (Semina), Vessels (Vasa), each with one line
- [ ] Not-yet-open rooms in muted text: Feeds (Fluxus), Dispatch (Mandata), Lexicon (Verba, points to the lexicon repo), Guest Hall (Narthex). Refugium is not listed on a public page.
- [ ] Link to the Charter
- [ ] No external requests; loads with the network off
- [ ] Relative links only; works from `file://`
- [ ] Readable on phone and desktop; real headings; good contrast

### P0-3 Seeds room
- [ ] `semina/README.md`: how to set down a seed, in five plain steps (the handshake)
- [ ] `semina/_template.md`: the front matter in this pack
- [ ] `SEM-000_the-table.md`: the Table itself as the first seed, Stage 0

### P0-4 Vessels room
- [ ] `vasa/README.md`: what a vessel is and the add-only rule
- [ ] `vasa/registry.md` first rows: this repo, the Charter master (Claude Doc), the lexicon repo (Verba), sacred-seeds tracker (pointer only)

### P0-5 Change log
- [ ] Every PR adds a stamped line

## Out of scope for Phase 0

- Feeds beyond `CHANGES.md`, Dispatch, Refugium, Guest Hall
- Any build step, framework, package manager, database, login or server
- GitHub Pages, workflows, labels, bots (each needs Eric's yes)
- Moving or editing content in other repos or in Drive
- The six-step tracking inside stages (Phase 1)

## Later phases (from the Breathe III plan, not started)

1. Seed lifecycle tracking: steps inside the four stages, lineage fields used
2. Lexicon link: names ruled in `Eaprime1/lexicon`, pointers here
3. Vessel architecture: one vessel model for docs, sheets, audio, images, code
4. Guest readiness: desaturation, plain language, accessibility
5. Refugium: private, never in a public repo
6. Open to contributors

## Questions for Eric

- Which repo does this go in: a new repo (for example from the `prima` template), or an existing one?
- Public or private repo? (Refugium must be private either way.)
- Should Phase 0 include a Feeds page after all, or is `CHANGES.md` enough?
- Hosted copy for the homepage later, or local file only?
