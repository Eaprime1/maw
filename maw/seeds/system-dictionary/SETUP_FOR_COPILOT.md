# setup for Copilot: glossarium repo (draft)

Carbonite Timestamp: 202612140430 (system stamp, UTC)
State: 1/3 PLANK / WORK · Chain of Custody: OPEN
Tags: [stated] Eric · [proposed] Navigo · [unknown]

Nothing here is created. Eric presses create, or says go. [stated]

## 1. Name and rules

- Repo name: **glossarium** [stated 2026-12-19]. Public. Eric presses create; nothing is created yet.
- Key rule: the English word is the key; the Latin form is a `latin:` field [stated 2026-12-19].
- One line: "Every word the system uses has one place where its meaning is kept, and that place says where the word is used."
- Visibility: public, no personal data. Terms only; no private Drive or chat links.
- Spelling: **Planck**, not "plank".

## 2. Folder tree

```
README.md  GLOSSARY.md
entries/        one file per term
concordance/    one file per term: where it appears
studies/        word studies (stubs only for now)
templates/entry.md
.github/copilot-instructions.md  ISSUE_TEMPLATE/new-term.md  labels.yml
```

## 3. First commit

Copy this folder's `README.md`, `entries/`, `concordance/`, `templates/` as-is. Keep the maw copy as the witness; record differences if the repo copy changes.

## 4. `.github/copilot-instructions.md` (draft)

- Every definition carries a tag: [stated], [proposed], [observed], [unknown]. Never invent a definition; write `[unknown]`.
- One file per term; `status` is active, locked or resting. Never edit a `locked` entry in place.
- Do not rename, merge or delete entries. Propose it in an issue.
- Latin lexeme content is kept in the lexeme master; link to it, do not copy it.
- Commit style: `<type>: <term> <what changed>` (`add: planck`, `fix: carbonite wording`).

## 5. Issue template and labels

New-term issue: term, kind, one-line use, source, who stated it, consent to publish (yes/no). Labels: `new-term`, `locked-review`, `resting`, `concordance`, `word-study`.

## 6. Verification gate

Every entry has the six front-matter keys (term, kind, latin, status, source, tags); every definition line has a tag; no `plank` spelling in new text; no private links (`grep -r "drive.google\|chatgpt.com" .` is empty).
