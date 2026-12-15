# Latin lexeme system: proposal for review

**Status:** proposal, 1/3 Planck (germ). Nothing here is live. No word moves into `lexemes.json` until Eric rules.
**Stamp:** 202612150730 UTC
**Tags:** [L] classical Latin, [N] project coinage or project sense, [P] proposal. Words I coined or glossed are [P].
Every Latin gloss below is my own reading and is **unconfirmed** against a Latin source unless a source is named.

## 1. The idea in one paragraph

One Latin lexeme system, kept as three small single-focus repositories that stay separate on GitHub and are
seen together in one Claude project. The **lexicon** is the master of live words. A **sanctuary** repo holds
words in recovery (public-safe only). A **system dictionary** holds the glossary and concordance of every term
in the system, with Latin as a field or a key. New words are proposed in documents like this one, reviewed,
ruled by Eric, then entered in `lexemes.json`.

## 2. What exists today (observed 2026-12-15)

| Item | Where | State |
|---|---|---|
| Master vocabulary | `Eaprime1/lexicon` `lexemes.json`, v1.0.0-candidate | 48 entries: 15 actions, 8 names, 8 modifiers, 7 signa, 4 verbs, 3 nods, 2 check-ins, 1 seal phrase (`sigillum` is among the actions) |
| Road to merge | `lexemes.json` `road` | recensio, ultima recensio, probatio, inspectio, emenda, ultima probatio, coniunctio; owner-only: probatio, ultima probatio, coniunctio |
| Call form | `notation` | `^^^<trigger> [modifiers] [name]`; triggers: probatio, renovata, sigillum, recensio, observatio |
| Origin records | lexicon `seed/custos/`, custos `docs/latin-workflow-v2.md` | read-only |
| Open proposals | lexicon `proposals/` | incipe, nod-overlap, seat-sigil, subscribe-word; probatio-sigillum is ruled and kept as record |
| Special group | lexicon PR 7 | proposal: entry/threshold and sanctuary/stasis words |
| Label words | maw PR 24, section 7 | proposal: stage, activity, witness chain, seals |
| Dove tags | maw `maw/doves/PENDING.md` | draft: dictum, propositum, observatum, ignotum |
| Sanctuary repo | maw PR 23 guide | not created; recommended name `sparstone` |
| System dictionary | maw PR 22 seed | not created; 15 starter entries |

## 3. The words to review

### A. Words already live that the maw wants to reuse (no coinage)

| Word | Live meaning | Proposed new use | Tag |
|---|---|---|---|
| `prima`, `ultima` | modifiers: orient only / final stage, no new scope | stage labels 1/3 and 3/3 | [N], same sense, no conflict |
| `sustine` | reserved action, hold back, sets nothing yet | the `holding` activity label (held with a purpose) | [L] hold; [N] sense; lexicon decision |
| `observatio` | words-only record of an observation | the observation step of the witness chain | [N] |
| `coniunctio` | the owner's merge call | stays the merge call; only a "ready for" label would point at it | [N] |

### B. New words proposed

| Need | Candidate | Gloss (unconfirmed) | Collision check | Tag |
|---|---|---|---|---|
| Stage 2/3 (middle: serious play, work under way) | `media` | the middle (fem. sg. / neut. pl. forms; a reviewer bot suggested it) | none found in `lexemes.json`; plain *medium* also reads as "channel" in English | [P] |
| Activity: engaged | `agens` | doing, acting (participle of *agere*) | none | [P] |
| Activity: engaged (alt) | `operans` | at work | none | [P] |
| Activity: idling | `quiescens` | resting, becoming quiet | none | [P] |
| Activity: idling (alt) | `otiosus` | at leisure | adjective, not participle; style mismatch with `agens` | [P] |
| Ready for merge | `coniunctioni paratum` (alt `paratum ad coniunctionem`) | ready for the joining | built on live `coniunctio`; must never be callable as a merge | [P], my construction |
| Tag: stated | `dictum` | a thing said | none found in seven public repos (2026-12-12) | [P] |
| Tag: proposed | `propositum` | a thing set forth, a purpose | none | [P] |
| Tag: observed | `observatum` | a thing observed | overlaps live `observatio`; decide the split | [P] |
| Tag: unknown | `ignotum` | the unknown | none | [P] |
| Seal label per kind | none; keep English `<kind>-sealed` | | `sigillum` is the owner's seal and is deliberately not reused | decided in PR 24 |

### C. Special group (from lexicon PR 7), kept as asked

Layers named by Eric's dispatch: workflow (live), entry/threshold (`adsum`, `limen`, `introitus` [P]), sanctuary/stasis
(Ante Primum Gradum, Umbra Singularis, Status Naught / Recessus Zero, Intervallum Halitus, Campus Sparstone [N], Latin quality
unconfirmed). Process names (sparklization, pixelization, fractalization, nullification, rubegoldbergization,
discombobulation) are English coinages with no Latin form. I coin none here.

### D. Words noted and left alone

`verbum` (Eric approved it, read as the seed document's word; unconfirmed), `incipe` (no meaning supplied), the nod trio
`placet` / `annuit` / `ratihabitio` (keep distinct), `sequere` / `vigila` / `adsta` (subscription cue, undecided),
the ankh title mark (not a word).

## 4. The misfire problem (why this matters)

The custos cue recorder and the seal gate read **bare words**. A caret does not prevent a misfire, and the final seal
can fire from the seat name plus the final-seal phrase anywhere in a comment. Consequences for the lexeme system:

1. Each word should carry `parser: true/false` in the master, and new group words default to `false`.
2. Words used as **labels** must never also be live call words unless Eric rules it. That is why PR 24 keeps labels
   as the trigger and words out of the trigger path.
3. Documents and instructions refer to call words by description or inside repo files, never as typed calls in chat.

## 5. Judicium (what I need ruled, in order)

1. **Name the home.** Is the Claude project "Verba" or another name? (Low stakes.)
2. **Special group shape** (lexicon PR 7): which layers first, and optional `group` property vs new `kind`.
   Recommendation: optional `group`, threshold and sanctuary first, group words `parser: false`.
3. **Labels as words.** Adopt `sustine` for holding? Recommendation: yes, since it already means hold back; changing a
   reserved word's job is the owner's call.
4. **Middle stage and activity words.** Pick from `media`, `agens`/`operans`, `quiescens`/`otiosus`, or stay English.
   Recommendation: stay English until the lexicon reviews; Latin later costs nothing because labels can be renamed.
5. **Tags.** Accept `dictum`, `propositum`, `observatum`, `ignotum`? Recommendation: accept three, and decide
   `observatum` against `observatio` first.
6. **Ready-for-merge form.** Recommendation: keep English `ready-for-merge`; do not ship a Latin form that sits next to `coniunctio`.
7. **Third repo.** Is Latin the key of a dictionary entry, or a field? Recommendation: a field, so English remains the lookup.
8. **Sanctuary repo name.** Recommended `sparstone`; unanswered. Title must not be "distressed lexeme".

## 6. What feedback I want from the project

- Which Latin glosses in section 3 are wrong, weak, or already used differently in the lexicon?
- Which words collide with existing entries or with the parser?
- Which rulings are safe to make now, and which should wait for a second review?
- Is a three-repo split the right shape, or should the dictionary live inside the lexicon at first?

## 7. Not done

- No `lexemes.json` change, schema change, or parser change.
- Latin glosses were not checked against a dictionary.
- Only public repositories were read; private repos and chats are unchecked.
- Sanctuary and dictionary repositories do not exist yet.
