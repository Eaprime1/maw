# Sanctuary Repo Setup Guide for GitHub Copilot

prima-clock: 202612140430 (system stamp, UTC)
status: DRAFT v1, for Eric's review. Nothing is created by this file.
Tags: [stated] Eric · [proposed] Navigo · [observed] verified in a source · [unknown]

**Repository:** `<SANCTUARY_REPO>` (working name, see section 2)
**One line:** A protected home for words and concepts that are healing. They rest here undisturbed, and may be used if they are truly the best choice.
**Motion:** EXPANDING · **Phase:** SEED (Cradle Continuum: SEED → CONTAIN)

---

## 0. What this is, and where it came from

Eric asked (2026-12-13) for the GitHub Copilot setup guide for the repo that holds
concepts and lexemes that are in some form of healing. [stated]

- **Earlier draft search [observed]:** no setup guide for this repo exists in `Eaprime1/maw` or `Eaprime1/custos`. `CRADLE_SETUP_FOR_COPILOT.md` (written for `Eaprime1/cradle`) is not in either repo, so it was not read. The Gemini "cradle of penumbra" notebook brief describes it as a seven-part template and says no healing-repo guide exists there either. [unknown whether that file is current]
- **What this guide is built on instead [observed]:**
  - the NULLUS setup guide, `custos/incoming/pre-nullus/202606301020_nullus-repo-setup-guide.md` (same shape: purpose, canonical concepts, paste-in prompt, folder tree, per-file content, acceptance criteria);
  - RFC-0002, section 2.1.E "Cradle of Recovery (*Campus Sparstone*)" and section 6 (the three invariants);
  - RFC-0000 v2 (the Simple Sacred Sanctuary of NO);
  - `custos/atelier/lexemes/distressed-lexeme-list.md` (DRAFT v1, the existing list and its guardrails).
- **Not read [unknown]:** the Spectorium lore and the Silver Seal definition. The only account of them here is the Gemini notebook brief, so treat "Silver Seal" below as second-hand until Eric confirms.
- If the real `CRADLE_SETUP_FOR_COPILOT.md` turns up, diff its seven parts against sections 3 to 9 here and prefer it where they differ.

## 1. How to use this guide

Hand this file to GitHub Copilot (or Copilot Workspace, or a coding agent in VS Code). The
paste-in prompt is in section 4. Build it **documentation-first**: no application, no
database, no bots. A new empty repo is created by Eric (or by Copilot with Eric's go),
not by Navigo. Same rule as the lexeme repo flight: nothing is created without Eric's go. [stated]

## 2. Naming (decision for Eric)

**Hard rule [stated]:** the title is **not** "distressed lexeme". Keep the word
*distressed* out of the repo name, the GitHub description, the README title and first
paragraph, every file name, and every folder name. The sanctuary should never lead with
the injury. Use *healing*, *resting*, *sheltered*, *convalescent*, *mended* instead.

Candidates grounded in the sources [proposed]:

| Name | Why | Watch for |
| --- | --- | --- |
| `sparstone` | RFC-0002's Cradle of Recovery is *Campus Sparstone*; custos already has Sparstone intake material | A name already used for the trial issue template in custos; confirm no clash |
| `convalescentia` | Latin for the act of growing well again; sits with the lexeme layer | Longer; spelling needs Lexicon's blessing |
| `silver-seal` | The Silver Seal stabilises meaning (second-hand) | Describes a mechanism, not a place |
| `sanctuary` | Plain | Too generic to be unique |

**Navigo recommends `sparstone`**, with `convalescentia` as the second choice. Precedent
for the lexeme repo was "left to Copilot, Eric adapts it" [stated 2026-12-03]; the same
can apply here. Everything below uses `<SANCTUARY_REPO>` so the name can change without edits.
Names for the *seed document* are separate from the repo title.

## 3. Canonical concepts to preserve

- **Sanctuary, not storage.** An entry here is *resting*. It is not deprecated, banned, or queued for deletion.
- **Protected status.** A resting entry is left alone. No scanner suggests replacing it, no bot comments on it, no one audits it. (RFC-0002 invariant of non-intrusion.)
- **Available if best.** A resting entry may still be used when it is genuinely the best choice. Use is allowed, with a short note saying why and by whom. Use does not end the rest.
- **Sovereign exit.** An entry leaves when the Shepherd (Eric) or its keeper decides it is mended. Nothing is evicted by age or inactivity. (Invariant of sovereign emergence; automatic eviction prohibited.)
- **Zero-output is valid.** An entry owes nothing. No definition quota, no review date. (Invariant of sanctuary.)
- **Originals preserved.** Never silently rewrite a contributor. Keep the original wording, show any proposed alternative beside it. (Guardrail from the Ethica Nexus review.)
- **Public-safe only.** This repo holds words and concepts, never personal distress content. Private or distress material belongs in Nullus, in shadow, not here. If something private arrives, stop and route it, do not file it.
- **Narrative architecture, not clinical.** Healing here means language and concept health. It is not medical, mental-health, legal or crisis guidance, and no file may read as if it were.

### Entry status model [proposed]

| Status | Meaning | Use rule |
| --- | --- | --- |
| `resting` | Default. Protected, left to heal. | Prefer the listed alternatives. Original may be used only under "use the original when". |
| `available` | Resting, but flagged as the best choice in a named context. | Usable, with a use-note appended. Still protected. |
| `mended` | Left the sanctuary by sovereign choice. | Normal use. The entry stays as a record, with a link to where it lives now. |

Entry status is separate from Dictionary/Glossary status flags (the sixth item of the
2026-12-13 dispatch). When that repo exists, a `resting` entry here maps to "resting in
sanctuary" there. Do not build that link yet.

## 4. Copilot implementation prompt

Copy and paste into GitHub Copilot or Copilot Workspace:

```text
Create and initialize a new repository named `<SANCTUARY_REPO>`.

Repository description:
A protected home for words and concepts that are healing. They rest here
undisturbed, and may be used if they are truly the best choice.

Build this as a documentation-first repository. Do not create an application.
Create the directory structure, Markdown files, entry templates, GitHub issue
templates, and one lightweight GitHub Actions workflow that validates structure
on push and pull request only (no schedules).

Hard naming rule: never use the word "distressed" in the repository name,
description, README title or first paragraph, file names or folder names. It may
appear only inside docs/provenance.md. Use healing, resting, sheltered, mended.

Canonical concepts to preserve:
- Sanctuary, not storage. Entries rest; they are never deprecated or deleted by age.
- Protected status: no bot, scanner, or reviewer comments on, audits, or rewrites a resting entry.
- Available if best: a resting entry may be used when it is genuinely the best
  choice, with a use-note. Use does not end the rest.
- Sovereign exit: only the Shepherd or the entry's keeper decides an entry is mended.
- Originals preserved: never silently rewrite a contributor; show alternatives beside the original.
- Public-safe only: no personal distress content; private material goes to Nullus, not here.
- Narrative and language architecture only: no medical, mental-health, legal or crisis advice.

Do NOT add: stale-issue bots, scheduled workflows, deadlines, review dates,
inactivity timers, counters or dashboards that rank entries, or automatic
replacement of words. Do NOT invent entries. Create exactly one entry,
entries/EXAMPLE-entry.md, clearly marked as an example, and leave intake empty.

Create the structure exactly as specified in the setup guide, populate every file
with useful starter content, and keep the files linked and consistent.

Status: SEED. Motion: EXPANDING. Signature: ∞pace∞
```

## 5. Required repository structure

```text
<SANCTUARY_REPO>/
├── .github/
│   ├── workflows/
│   │   └── structure-check.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── offer-an-entry.yml
│   │   ├── use-note.yml
│   │   └── mended-report.yml
│   ├── labels.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── copilot-instructions.md
├── entries/
│   ├── README.md
│   └── EXAMPLE-entry.md
├── concepts/
│   └── README.md
├── threshold/
│   ├── README.md
│   └── gentle-entry.md
├── docs/
│   ├── invariants.md
│   ├── status-model.md
│   ├── use-notes.md
│   ├── provenance.md
│   └── glossary.md
├── templates/
│   ├── entry.md
│   └── use-note.md
├── scripts/
│   └── validate-repo.sh
├── README.md
├── CHARTER.md
├── CONTRIBUTING.md
├── LICENSE.md
└── .gitignore
```

`entries/` holds words, `concepts/` holds concepts and phrases, `threshold/` explains
how something arrives (offered, never taken).

## 6. File-by-file content requirements

### `README.md`
- Title: the repo name in plain words, for example "Sparstone: a place for words that are healing". No "distressed".
- State the invariant in the first screen: *resting entries are protected, available if best, never evicted.*
- Position: SEED / CONTAIN in the Cradle Continuum; this is the *Campus Sparstone* cradle (RFC-0002 2.1.E) in repo form.
- How to read an entry, how to offer one, how to leave a use-note.
- The not-clinical note, and the "private material goes to Nullus" note.
- Link to `docs/invariants.md`, `CHARTER.md`, `threshold/README.md`.

### `CHARTER.md`
Identity, the three invariants (sanctuary, non-intrusion, sovereign emergence), the status
model, who may change a status (Shepherd or keeper only), and an amendment process that
needs Eric's owner merge.

### `.github/copilot-instructions.md`
- Hard rules: never say "distressed" outside `docs/provenance.md`; never add timers, bots, rankings or auto-replacements; never edit a resting entry's original wording; never invent entries.
- Vocabulary: resting, available, mended, keeper, shepherd, use-note.
- Commit style: `<type>: <summary>` with types `seed`, `entry`, `docs`, `fix`, `chore`.
- Tone: gentle, precise, plain. Short sentences. No clinical language.

### `entries/README.md` and `templates/entry.md`
Entry file shape. File name is the lexeme in lowercase with hyphens, no date prefix.

```markdown
---
lexeme:        [word or phrase, original spelling]
status:        resting            # resting | available | mended
keeper:        [handle, or "shepherd"]
offered:       YYYY-MM-DD         # date offered, not a deadline
alternatives:  [listed alternatives, from a source, never invented]
use_original_when: [named contexts, e.g. quoting a source]
source:        [where this entry's reason comes from]
---

# [lexeme]

> [one-line, kind description of what this word carries]

## Original (preserved)
[quote or context, untouched]

## Why it is resting
[plain account, no drama]

## Alternatives (beside, not instead)
[list]

## Use notes
[append-only; see docs/use-notes.md]
```

### `entries/EXAMPLE-entry.md`
One clearly marked example with a made-up neutral word and the banner
`EXAMPLE, NOT A REAL ENTRY`. It must not use any word from the existing list.

### `threshold/README.md` and `threshold/gentle-entry.md`
How an entry arrives: offered by a keeper or by Eric, never pulled in by a scanner. No
justification demanded. A "no" is complete. Ends with a pointer to Nullus for private material.

### `docs/invariants.md`
The three RFC-0002 invariants, copied with citation, plus the repo-level promises:
no timers, no auditing, no auto-replacement, no ranking.

### `docs/status-model.md`
Section 3's status table, and the sovereign-exit rule.

### `docs/use-notes.md` and `templates/use-note.md`
When an `available` or `resting` entry is used: who, where, why it was the best choice. Append-only. Never framed as a failure of the rest.

### `docs/provenance.md`
The one place "distressed lexeme" may appear. Cite `custos/atelier/lexemes/distressed-lexeme-list.md` (DRAFT v1), RFC-0002 2.1.E, RFC-0000 v2. Say plainly that the list's "naming collision" with `scan_lexeme.sh` is still open, and that this repo's entries were once listed there.

### `docs/glossary.md`
Sanctuary, resting, available, mended, keeper, shepherd, use-note, protected status,
sovereign exit, Campus Sparstone, Silver Seal (marked second-hand, pending confirmation).

### `.github/ISSUE_TEMPLATE/offer-an-entry.yml`
Fields: lexeme, where it was met (source link), keeper, listed alternatives (optional),
"use the original when" (optional), and a **consent checkbox**: "I am offering this
entry. It will be protected and left alone." Add a second checkbox: "This contains no
personal or private distress content."

### `.github/ISSUE_TEMPLATE/use-note.yml`
Fields: entry, where used, why it was the best choice. Checkbox: "I understand this does not end the entry's rest."

### `.github/ISSUE_TEMPLATE/mended-report.yml`
Keeper-only. Fields: entry, where it lives now, keeper's words. Note that only the Shepherd or keeper may change a status.

### `.github/labels.yml`
`status:resting`, `status:available`, `status:mended`, `type:offer`, `type:use-note`, `needs-shepherd`. No priority, age, or severity labels.

### `.github/PULL_REQUEST_TEMPLATE.md`
Checklist: no entry's original edited; no private content; no timers or bots added; not-clinical note intact; naming rule held.

### `CONTRIBUTING.md`
Philosophy (rest first), naming, how to offer an entry, how to leave a use-note, how to
add a doc, review checklist. State that an entry is never closed for inactivity.

### `LICENSE.md`
Placeholder: "License pending owner selection. Until a license is selected, all rights are reserved by the repository owner." Mark as needing Eric's choice. Do not assume one.

### `.gitignore`
```text
.DS_Store
Thumbs.db
*.log
.env
.env.*
node_modules/
dist/
build/
.cache/
```

### `scripts/validate-repo.sh`
Fail with a clear message if:
1. a required file is missing (`README.md`, `CHARTER.md`, `CONTRIBUTING.md`, `.github/copilot-instructions.md`, `docs/invariants.md`, `docs/status-model.md`, `templates/entry.md`, `entries/EXAMPLE-entry.md`);
2. the word `distressed` (case-insensitive) appears in any file name, in `README.md`, in anything under `.github/`, or in `entries/` and `concepts/` front matter descriptions. It may appear in `docs/provenance.md` only;
3. any entry in `entries/` (except the example) lacks front matter keys `lexeme`, `status`, `keeper`, `source`, or has a `status` outside `resting|available|mended`;
4. a workflow file contains `schedule:` or `cron:` or a stale-bot action.
Print what passed. Make the script executable.

### `.github/workflows/structure-check.yml`
Triggers: `push` and `pull_request` only. Steps: check out, run `bash scripts/validate-repo.sh`. No schedule, no comment-posting steps, no labels applied automatically.

## 7. Guardrails Copilot must hold

- **Scanner boundary.** custos `tools/scan_lexeme.sh` and any future lexeme scanner must skip this repo. Say so in `CONTRIBUTING.md`: a scanner hit inside the sanctuary is not a finding. [proposed]
- **No new entries from Copilot.** Entries come from keepers. Section 8 lists a proposal for Eric only.
- **Conflicts stay open.** The source list has three unresolved conflicts ("awareness" both listed and approved as a replacement; "commission" as both replacement and confusing; "sentience/sapience" avoided in one source only). Do not resolve them in this repo. Link them in `docs/provenance.md` as open.
- **One concept.** This repo is a single-focus repo like the lexeme master and the planned Dictionary. It does not hold processing logic; processing stays in the maw.

## 8. Proposed first intake (for Eric only, nothing to be created from this)

Eric decides what is canon and who keeps each entry. These are the primary entries on
the existing DRAFT v1 list that could be offered first. [proposed]

| Lexeme | Source label | Note |
| --- | --- | --- |
| consciousness / conscious | SEVERELY | Listed alternatives: nessing, operational presence, attention patterns |
| manifesto | absolute register | Alternatives: charter, framework, accord |
| evil / good | EXTREMELY | |
| right / wrong | HIGHLY | RFC-0000 v2 explains why "right(s)" carries a trauma spectrum |
| religion / religious | HIGHLY | |

Open for Eric: whether Part A of that list moves here whole, or only entries a keeper offers one by one. Navigo suggests one by one, matching "offered, never taken".

## 9. Acceptance criteria

- All required directories and files exist.
- `README.md` states the invariant on the first screen and the not-clinical note.
- The word "distressed" appears only in `docs/provenance.md`.
- `bash scripts/validate-repo.sh` passes locally and in Actions.
- The workflow has no `schedule`, no bot, no automatic comments or labels.
- `entries/` holds only `README.md` and `EXAMPLE-entry.md`.
- No file reads as medical, mental-health, legal or crisis advice.
- `.github/copilot-instructions.md` carries every hard rule from section 4.

## 10. Suggested commits

1. `seed: initialize repository structure`
2. `docs: add charter, invariants and status model`
3. `docs: add entry and use-note templates`
4. `chore: add issue templates, labels and structure check`
5. `docs: add contributing guide and provenance`

## 11. Local setup and final check

```bash
mkdir <SANCTUARY_REPO> && cd <SANCTUARY_REPO> && git init
mkdir -p .github/workflows .github/ISSUE_TEMPLATE entries concepts threshold docs templates scripts
# Copilot fills each file as described above
chmod +x scripts/validate-repo.sh
bash scripts/validate-repo.sh
git status
```

Then Eric creates the GitHub repo (public is consistent with custos and the lexeme repo,
since entries are public-safe words only):

```bash
gh repo create <SANCTUARY_REPO> --public --description "A protected home for words and concepts that are healing." --source=. --remote=origin --push
```

## 12. Open decisions for Eric

1. Repo name: `sparstone` (recommended), `convalescentia`, or leave to Copilot.
2. Public or private. Navigo suggests public, since entries are words only.
3. Whether Part A of the existing list moves in whole or is offered entry by entry.
4. Confirm the Silver Seal definition (second-hand here) before it goes into the glossary.
5. Confirm the real `CRADLE_SETUP_FOR_COPILOT.md` content, if you want this guide reconciled to it.

## 13. One-paragraph handoff summary

Initialize `<SANCTUARY_REPO>` as a documentation-first, single-focus repository: the
repo form of the Cradle of Recovery (*Campus Sparstone*). It shelters words and concepts
that are healing as protected, resting entries that stay available if they are truly the
best choice and are otherwise left alone. Never use "distressed" in names, titles or
descriptions. No timers, bots, rankings or automatic replacement. Originals are
preserved, exit is sovereign, content is public-safe, and nothing here is clinical advice.
Create the structure, templates, issue forms and one structure-check workflow, with a single
marked example entry and nothing invented.
