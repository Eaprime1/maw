# MAW BUILD GUIDE — how a location makes its own maw

Carbonite Timestamp: 202612140423 (UTC)  
State: 1/3 PLANK / WORK  
Chain of Custody: OPEN  
Status: DRAFT for Eric's review. Nothing here is ratified. Tags: [stated] Eric said it · [proposed] Navigo · [observed] checked in this repo · [unknown].

Written for any location that is asked to make a maw: a GitHub repo, a Google Drive folder, a Claude or Gemini project, a device folder. Read it, build the smallest version that works, then report back (last section). Adapt freely; record what you changed and why.

## 1. What a maw is, and is not

- [stated] Each location gets a **maw**: the intake for special processes. Content arrives, is routed to a process, and something more leaves. (Eric, 2026-11-22.)
- [stated] Each repo also gets a **cradle**: the pipeline for new concepts. The maw is not the cradle. Build the maw first; the cradle comes after (see section 9).
- [observed] In this repo's custody chain the maw sits **before Nullus**: maw → nullus → naught (`README.md`, `maw/ARRIVAL.md`).
- The maw works on a **copy**. The original carries on through its own system untouched. A maw never edits a source file; transformations write new files beside it. [proposed: from the maw kit, adapted]
- The maw is a sorting threshold, not a trash bin. Holding is a valid state, not a failure (`maw/ARRIVAL.md`, mobius rings).
- The maw is not a place for private or distressed content. That goes to the protected path (section 7), not through the processes.

## 2. The smallest working maw

A maw exists when these five things exist. Everything else is optional growth.

| # | Thing | Why |
| --- | --- | --- |
| 1 | **An entrance**: one place where content is dropped | One door, so nothing arrives by side routes |
| 2 | **Gateways**: one per process the location uses | Sorting happens at the gateway, by process |
| 3 | **A tank per gateway** (plus one `tank-unassigned`) | Content rests until its process exists. Holding is fine |
| 4 | **A custody log**, append only | No arrival without a log entry |
| 5 | **A README** saying what this maw is, who tends it, and which parent maw it reports to | So the next reader (human or Claude) can start cold |

## 3. Folder pattern (works in any location)

Same names in every location, so a Navigo can move between them.

```text
maw/
  README.md                 what this maw is, keeper, parent maw, date
  entrance/                 the one door; drop zone
    gateways/
      sparklization/        one folder (or one page) per process
      pixelization/
      <process>/            add as processes are named
  tanks/
    tank-sparklization/     holding folder per process, until its pipeline is built
    tank-pixelization/
    tank-unassigned/        anything the gateway could not place; never discarded
  working/                  one folder per arrival: <YYYYMMDDHHMM>_<slug>/
  registry/
    custody_log.md          append only
  convergence/              thesis seeds for processes not yet built (see ANNUIT)
```

- Slugs are lowercase-with-hyphens and name the mechanics, not the source (`maw/registry/naming_protocol.md`).
- Stamp is `YYYYMMDDHHMM` at arrival. [observed] This repo's clock is UTC; Eric posts his own times in PST. State which one you use in your README.
- Names above are [proposed]. Process names are Eric's; do not invent new ones without recording them as proposed.

### In a GitHub repo

Put it under `maw/` at the repo root. Copy the arrival record template from `maw/ARRIVAL.md` of this repo. If the repo already has a `maw/` folder with other content, ask before merging; do not overwrite.

### In Google Drive

- [stated] Eric is building the Drive maw himself, with Gemini. The entrance holds the gateways; each process has a tank folder until its processing exists; **processing itself happens in the maw repo**. Whether each process later gets its own single-focus repo is undecided [stated: Eric is weighing it; may be too fine a split].
- Build the tree above as folders. Use a Google Doc for `custody_log` (append at the bottom) or a plain `.md` file; either is fine if it stays append only.
- Gemini starting prompt [proposed]: "You are tending the Drive maw. Do not delete or edit original files. For anything I drop in `entrance/`, ask me which gateway, move a **copy** to that process's tank, and add one line to `custody_log`. If I don't know, use `tank-unassigned`."
- Do not put private links, street addresses or location data in anything that will be copied to a public repo.

### In a Claude or Gemini project

Use the maw kit in `/mnt/project-files/202611182150_maw_project_kit.md` as a reference (title, description, instructions, opening line). Adapt, do not copy blind: it was written for the penumbra parent project. Keep: copy-only work, append-only log, honest tags, no absolutes, privacy rule. Change: parent project name, locator line, carrier prefix.

### On a device

A folder with the same tree and a `README.md`. Same rules. Sync through whichever route the owner already trusts; the maw does not add a new route.

## 4. The routine

Same six steps everywhere (`maw/ARRIVAL.md` is the long form):

```text
arrive → record → route → transform → advance → leave
```

1. **Arrive**: content lands in `entrance/`. A copy goes to `working/<stamp>_<slug>/` with its own short `ARRIVAL.md`.
2. **Record**: one entry in `custody_log` in the same step. Entry fields: `prima_clock, event, item, from, to, by, note`.
3. **Route**: the gateway picks the process. The copy moves to that process's tank. Unclear goes to `tank-unassigned`.
4. **Transform**: only when the process exists. Until then the tank is the whole job. Outputs are new files; the arrival copy stays readable beside them.
5. **Advance**: 1/3 WORK → 2/3 STRUCTURE → 3/3 READY. Note: older files write "PLANK"; the correct spelling is **Planck** [stated] and is being fixed over time.
6. **Leave**: only 3/3 material leaves, to Nullus, logged as a `leave` entry.

## 5. Gateways and tanks, the two named processes

- **Sparklization** [observed from `maw/feeds/sparklization`]: change of form by sparkling. Before you build a sparklization gateway, read that feed's README in this repo.
- **Pixelization** [observed from `maw/feeds/pixelization`]: pixels (sets of pixels) as an output type. Same instruction.
- A gateway in a non-repo location is only a folder or page that says which process it feeds and what content belongs there. It does not process anything.

## 6. Paste caps and gateway pages

[stated] Published pages are gateways: the user pastes or types content, the page prepares it, the user submits it at the maw repo. [proposed] cap about 50,000 characters per paste. If a source is larger, split it into numbered parts, one arrival each, and note the set in each `ARRIVAL.md`.

## 7. The protected path (private and distress content)

[stated] Nullus exists in shadow for private and distress content. If something arriving looks private, or looks like someone in distress:

- Stop routing. Do not run a process on it. Do not copy it into a public place.
- Hold it in `tank-unassigned` only if the location is private; otherwise leave it where it is and tell the owner.
- Log a `hold` event with no content in the log line.
- If the person themselves is struggling, that is a human moment first. The maw can wait.

## 8. Rules that travel with every maw

1. Copy, never original. Original moves on through its own system.
2. No arrival without a log entry. The log is append only; a correction is a new entry that names the one it corrects.
3. Tag claims: [stated] [proposed] [observed] [unknown]. Say when you are guessing.
4. No absolutes. If your text asserts one, flag it and check it.
5. No street addresses, location data, or private links in public repos or docs.
6. Do not fire seal words by accident. [observed] The custos cue recorder and seal gate read bare words, and carets do not prevent misfires. Write phrases like `ultima probatio` or `@claude` plus a seal word only when you mean to seal.
7. Eric makes the calls. Where something is unclear, hold it and ask.

## 9. Maw first, cradle second

When the maw works, the location can open its cradle (new-concept pipeline). That is a separate guide. Do not start it here. If a concept arrives at the maw that is really a new idea rather than a document to process, route it to `tank-unassigned` and note "cradle candidate".

## 10. Verification checklist

- [ ] `maw/README.md` names the keeper, the parent maw, the clock (UTC or PST), and today's date.
- [ ] Entrance, at least one gateway, matching tanks, and `tank-unassigned` exist.
- [ ] `custody_log` exists, with a first entry recording the maw's own creation.
- [ ] Nothing original was edited or moved.
- [ ] No private links, addresses or location data in the public parts.
- [ ] A test arrival: drop one harmless copy in the entrance, route it, log it, find it in a tank.

## 11. Report back

When the maw stands, send one short return to the maw repo (a PR, or a dove if you have one): location type, what you built, the stamp, what you changed from this guide, and the one question your maw leaves open. Keep it to a paragraph. The convergence call in `maw/annuit/` says where thesis seeds go.

## Open questions (held for Eric)

- Single maw repo with process modules, or one repo per process? [stated: undecided; proposed: stay single until a process reaches seed-bearer stage.]
- Does the Drive maw mirror this exact tree, or does Gemini propose its own? [unknown]
- Where does each location report: this repo, custos, or both? [unknown]

∞
