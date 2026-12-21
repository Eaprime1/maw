# Latin lexeme system: proposal for review (refreshed)

**Status:** proposal, ♣ Club carbonite, 1/3 Planck (germ). Nothing here is live. No word moves into `lexemes.json` until Eric rules.
**Stamp:** 202612182252 PST (refresh of 202612150730 UTC)
**Tags:** [L] classical Latin, [N] project coinage or project sense, [P] proposal.

This is the Dec 18 refresh of the Dec 15 proposal, brought up to Eric's rulings of Dec 9 and Dec 12. It replaces the copy merged in maw PR 25. The Drive master is left as it is. Source: Claude Doc "Latin lexeme proposal, refreshed". Draft, waiting on Eric's seal.

## Refresh log

Eleven differences from the Dec 15 master (Doc wording kept; row 1 corrected here), each with the ruling or record it comes from. Stamps are Pacific.

| # | Where | Dec 15 master said | This copy says | Source |
| --- | --- | --- | --- | --- |
| 1 | Stamp and status | stamp 202612150730 UTC | stamp 202612182252 PST; Club carbonite; spelling stays Planck (the Doc draft said "plank", not carried over: Eric ruled Planck is correct) | Eric, PR 20 notes |
| 2 | Road | probatio owner-only; ultima probatio is the seal | probatio is the check every seat runs; sigillum is the seal; ultima probatio is a working alias of sigillum only | placet 202612120153 and 202612120155 |
| 3 | Working marker | not named | draft PR alone, no opus label | ruled 202612120251 |
| 4 | PR paperwork | not named | four tiers by prime (2, 3, 5, 7) | ruled 202612120403 |
| 5 | Big-PR words | not named | Tabula (presentation doc) and curator kept | ruled 202612120404 |
| 6 | Subscribe word | sequere / vigila / adsta undecided | vigila ruled: ^seat vigila is the curator’s call | ruled 202612120404 |
| 7 | Repo and keeper | lexicon named; keeper not named | Eaprime1/lexicon, keeper verba | settled 202612090408 |
| 8 | Home name | “Verba” offered for the Claude project | Verba is taken by the keeper; the project needs another name | follows from row 7 |
| 9 | Master state | lexemes.json v1.0.0-candidate | lexemes.json on main since PR 1 merged Dec 12; ruled words above not yet entered | lexicon channel, Dec 19 |
| 10 | Section 5 heading | a live action word | “Rulings needed”, so no bare call word sits in a heading | proposal’s own section 4 rule 3 |
| 11 | Glosses | all unconfirmed | each word carries the verdict from the Dec 19 check | Lexeme proposal check |

## 1. The idea in one paragraph

One Latin lexeme system, kept as three small single-focus repositories that stay separate on GitHub and are seen together in one Claude project. The **lexicon** (Eaprime1/lexicon, keeper verba) is the master of live words. A **sanctuary** repo holds words in recovery (public-safe only). A **system dictionary** holds the glossary and concordance of every term in the system, with Latin as a field or a key. New words are proposed in documents like this one, reviewed, ruled by Eric, then entered in lexemes.json.

## 2. What exists today (as of 2026-12-18)

| Item | Where | State |
| --- | --- | --- |
| Master vocabulary | lexicon main, lexemes.json | 48 entries, on main since PR 1 merged Dec 12. tabula, curator, vigila, verba and iter peractum are ruled but not entered yet. |
| Road in the master | lexemes.json road | still the old order: recensio, ultima recensio, probatio, inspectio, emenda, ultima probatio, coniunctio |
| Road as ruled (Dec 12) | Probatio et Sigillum | draft PR (working) > every seat runs probatio > flags go to emenda, then probatio again > owner calls sigillum > owner calls coniunctio. ultima probatio works as an alias of sigillum until every workflow reads the new word. |
| Call form | notation | `^^^<trigger> [modifiers] [name]`; triggers: probatio, renovata, sigillum, recensio, observatio. ^^^ means omnes; only trigger lexemes start a cue; a plain name at the end assigns. |
| PR paperwork | Probatio et Sigillum | tier 2 one-line journey (iter peractum), tier 3 three-line note, tier 5 adds a drift check and inspectio, tier 7 adds a Tabula and a curator |
| Lookup tool | lexicon draft PR 8 | lex PR 1 of 4, waiting for Eric’s look and seal; shows the old road until the master is updated |
| Origin records | lexicon seed/custos/, custos docs/latin-workflow-v2.md | read-only |
| Open proposals | lexicon proposals/ | incipe, nod-overlap, seat-sigil still open. subscribe-word is ruled (vigila) and can be kept as record, like probatio-sigillum. |
| Special group | lexicon PR 7 | proposal: entry/threshold and sanctuary/stasis words |
| Label words | maw PR 24, section 7 | proposal: stage, activity, witness chain, seals |
| Dove tags | maw maw/doves/PENDING.md | draft: dictum, propositum, observatum, ignotum |
| Sanctuary repo | maw PR 23 guide | not created; recommended name sparstone |
| System dictionary | maw PR 22 seed | not created; 15 starter entries |

## 3. The words to review

Tags: [L] classical Latin, [N] project coinage or project sense, [P] proposal. The Check column carries the Dec 19 verdict (confirmed, partly, hybrid); sources are in the Lexeme proposal check.

### A. Live words the maw wants to reuse as labels

| Word | Live meaning | Proposed new use | Check | Note |
| --- | --- | --- | --- | --- |
| prima, ultima | modifiers: orient only / final stage | stage labels 1/3 and 3/3 | confirmed Latin | Live call words. ultima also sits in the seal alias ultima probatio (section 4). |
| sustine | reserved action, hold back | the holding activity label | confirmed Latin | An imperative and a live action word; a command used as a status label. |
| observatio | words-only record of an observation | observation step of the witness chain | confirmed | Live trigger. |
| coniunctio | the owner’s merge call | stays the merge call | confirmed | No change. |

### B. New words proposed

| Need | Candidate | Gloss | Check | Note |
| --- | --- | --- | --- | --- |
| Stage 2/3 | media | the middle | partly | Fem. of medius; prima / media / ultima is a clean triad. Reads as English “media”. |
| Activity: engaged | agens | doing, acting | confirmed | Participle of ago; first participles in the system. |
| Activity: engaged (alt) | operans | working, toiling | confirmed | Participle of deponent operor; the stronger fit. |
| Activity: idling | quiescens | resting, becoming quiet | confirmed | Pairs cleanly with operans. |
| Activity: idling (alt) | otiosus | idle | partly | Dictionary leads with idle, lazy, unemployed; “at leisure” is stretched. |
| Ready for merge | paratum ad coniunctionem | ready for the joining | partly | Grammar holds; carries the live merge word inside a label. |
| Tag: stated | dictum | a thing said | confirmed | Also “command, maxim”; sounds authoritative in English. |
| Tag: proposed | propositum | plan, purpose | partly | Reads as intent more than “proposed”. |
| Tag: observed | observatum | a thing observed | partly | Rare as a noun; shares a stem with live observatio. |
| Tag: unknown | ignotum | the unknown | confirmed | Classical substantive (Tacitus, Agricola 30). |
| Seal label per kind | none; English `<kind>-sealed` |  | decided in PR 24 | sigillum stays the owner’s seal and is not reused. |

### C. Special group (lexicon PR 7), kept as asked

| Word | Gloss | Check |
| --- | --- | --- |
| adsum | I am present | confirmed |
| limen | threshold | confirmed |
| introitus | entrance | confirmed |
| Ante Primum Gradum | before the first step | confirmed |
| Umbra Singularis | a single, solitary shadow | confirmed |
| Status Naught / Recessus Zero | retreat zero | hybrid; “zero” is not classical Latin |
| Intervallum Halitus | interval of a breath | confirmed (halitus gen. has the same spelling) |
| Campus Sparstone | the Sparstone field | hybrid [N] |

Process names (sparklization, pixelization, fractalization, nullification, rubegoldbergization, discombobulation) are English coinages with no Latin form. None is coined here.

### D. Words noted and left alone

- **verbum:** word; approved as the seed document’s word. Near-duplicate of the keeper name verba.
- **incipe:** begin! (imperative of incipio). Its proposal in lexicon is still open.
- **placet / annuit / ratihabitio:** the nod trio, kept distinct. placet is the quick nod (non placet = no); ratihabitio is jurist’s Latin from the Digest.
- **vigila:** ruled Dec 12 as the curator’s call. sequere and adsta stay unused.
- **the ankh title mark:** not a word.

## 4. The misfire problem

The custos cue recorder and the seal gate read **bare words**. A caret does not prevent a misfire, and the final seal can fire from a seat name plus the final-seal phrase anywhere in a comment. While ultima probatio stays the working alias of sigillum, that risk stays live.

1. Each word should carry parser: true/false in the master, and new group words default to false.
2. Words used as **labels** must never also be live call words unless Eric rules it. sustine, prima, ultima and observatio are all live today, so any of them used as a label needs parser: false and must stay out of the cue path.
3. ultima is the sharpest case: a 3/3 label “ultima” written near probatio can build the seal phrase.
4. Labels built on a call word (a Latin ready-for-merge form beside coniunctio) carry the same risk.
5. Documents and instructions refer to call words by description or inside repo files, never as typed calls in chat, and never as bare headings.

## 5. Rulings needed, in order

1. **Name the home.** Verba is the keeper, so the Claude project needs another name. (Low stakes.)
2. **Special group shape** (lexicon PR 7): which layers first, and optional group property vs new kind. Recommendation: optional group, threshold and sanctuary first, group words parser: false.
3. **Labels as words.** Adopt sustine for holding? Recommendation: only with parser: false; otherwise keep the label English.
4. **Middle stage and activity words.** Recommendation: stay English until the lexicon reviews. If Latin, the cleanest sets are prima / media / ultima and operans / quiescens, and ultima as a label waits until ultima probatio retires as the seal alias.
5. **Tags.** Recommendation: accept dictum and ignotum; find a clearer word than propositum; decide observatum against observatio first.
6. **Ready-for-merge form.** Recommendation: keep English ready-for-merge; do not ship a Latin form that sits next to coniunctio.
7. **Third repo.** Is Latin the key of a dictionary entry, or a field? Recommendation: a field, so English remains the lookup.
8. **Sanctuary repo name.** Recommended sparstone; unanswered. The title must not be “distressed lexeme”.
9. **Bring the master current.** Enter the Dec 12 road and the ruled words (tabula, curator, vigila, verba, iter peractum) in lexemes.json, and mark subscribe-word ruled. That work belongs to the lexicon channel, as draft PRs under Eric’s seal.

## 6. Feedback wanted from the project

- Which Latin glosses in section 3 are wrong, weak, or already used differently in the lexicon?
- Which words collide with existing entries or with the parser?
- Which rulings are safe to make now, and which should wait for a second review?
- Is a three-repo split the right shape, or should the dictionary live inside the lexicon at first?

## 7. Not done

- No lexemes.json change, schema change, or parser change.
- The Drive master is untouched. maw PR 25 (the Dec 15 copy) is already merged; this refresh is a new draft PR for Eric to seal.
- Glosses were checked against fetched dictionary pages for 8 words; the rest rest on a reading, not a page.
- lexicon proposals/ files were seen by name only. Private repos and chats are unchecked.
- Sanctuary and dictionary repositories do not exist yet.
