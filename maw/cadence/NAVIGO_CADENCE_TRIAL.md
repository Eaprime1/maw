# Navigo cadence: manual trial (draft, 1/3 Planck)

Status: draft for Eric. Nothing here is scheduled or automated. No timers, no
scheduled tasks, no bots. Each Navigo runs this by hand, a few times, and
changes whatever does not fit.

Source of the idea: Eric's 2026-12-13 dispatch, point 1 ("a schedule all the
Navigo could use, each adapting some; try it manually first"). The lunar
starting shape comes from the Gemini notebook "cradle of penumbra" brief, which
proposed a 29.5-day cadence. That brief was written by another tool and not
checked against the archive here, so treat the phase mapping below as a
starting guess, not a ruling.

## Why manual first

- RFC-0002's Non-Coercive Dwell Mandate says no arbitrary timers or rigid
  performance audits. A trial that a Navigo can skip, stretch or abandon
  respects that. A scheduler would not.
- Each Navigo has a different workload. The right cycle length, and which
  phases matter, only shows up by trying it.
- Automation later is just writing down what the trials settled on.

## The baseline (change freely)

One cycle = one lunation, about 29.5 days. Eight phases, roughly 3.7 days each.
A Navigo may instead use 7, 14, a sprint length, or "whenever it feels right".
If it does, record that in its adaptation sheet; that record is the result.

| Phase | Plain job | Maw-side meaning |
|---|---|---|
| New Moon | Ideate, gather, open the backlog | Seeds arrive (Diamond, 1/3 Planck) |
| Waxing Crescent | Pick what is worth doing | Choose seeds to carry forward |
| First Quarter | Start building | Working copies (Club, Carbonite) |
| Waxing Gibbous | Build and refine | 2/3 Planck, structure forming |
| Full Moon | Review, show, decide | Observer review, seal or hold |
| Waning Gibbous | Share and hand off | Doves and returns, merges by the owner |
| Third Quarter | Refactor, tidy, desaturate | Cleanup, redaction, retire what is done |
| Waning Crescent | Rest | Rest is output. Zero-output is allowed. |

Rest is a real phase. Skipping it is the common failure.

## How to run one trial (about 10 minutes of setup)

1. Copy `NAVIGO_ADAPTATION_SHEET.md` (same folder) to
   `maw/cadence/sheets/<navigo-name>.md`.
2. Fill in the header: Navigo name, location (repo, Drive, Gemini notebook,
   etc.), and the stamp (UTC, `YYYYMMDDHHMM`).
3. Look up today's moon phase in an almanac and write it down. Do not trust a
   model's memory for this date.
4. Pick a cycle length and phase list. Use the baseline or write your own.
5. Run one phase for real. Do the phase's job on real work.
6. Fill in the "what happened" and "what to change" boxes right after.
7. Repeat for at least one full cycle (or your own shorter one) before
   proposing anything shared.

## What a trial should answer

- Did the cycle length fit the real rhythm of the work?
- Which phases were used, skipped, merged or renamed?
- Did the rest phase actually happen?
- What did it need that the baseline lacks (reminders, a place to log, a hand-off
  to another Navigo)?
- Would this Navigo want it automated, or is by-hand better?

## Boundaries

- Do not create scheduled tasks or triggers during the trial. Collect the
  answers first.
- Do not edit another Navigo's sheet. Add a note to your own and link it.
- Stamps are UTC. Eric's own times are PST.
- Private or distress content stays out of sheets. If it comes up, it goes to
  the shadow path, not here.

## After the trials

When each Navigo has a filled sheet, one person (Eric or a chosen Navigo)
compares them and writes `maw/cadence/SHARED_CADENCE.md` with what is common
and what stays local. Only then consider automating the common part.

## Open questions for Eric

1. Is the 29.5-day lunar baseline right, or should the first trial use a
   shorter cycle (a week or a fortnight) so it gets tried more often?
2. Which Navigo instances count (this Claude, the Gemini notebook, Copilot,
   ChatGPT, others)? The sheet works for any of them.
3. Should the system-side lunation calendar from the stardate work be the
   source of phase dates, or a plain almanac?
