# Navigo cadence: manual trial (draft, 1/3 Planck)

Eric's answers (2026-12-19): keep the lunar phase names; the first trial runs
7 days; participants are the main-channel Claude and the Gemini notebook only;
phase dates come from a plain almanac. The sections below reflect that.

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

## The first trial (decided)

Length: 7 days, one pass through all eight phase names. That is a compressed
lunation, about 21 hours per phase. A Navigo may merge two neighbouring phases
into one day (seven days, seven steps) and must say so on its sheet.
Participants: the main-channel Claude and the Gemini notebook. No other
Navigo yet.
Phase dates: a plain almanac, not the stardate lunation calendar.

The full 29.5-day lunation (about 3.7 days per phase) stays as the later,
longer cycle. Change any of this on your sheet; the record is the result.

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

Rest is a real phase. Skipping it is the common failure. In a 7-day trial it
may be as short as a few hours; it still has to happen.

## How to run one trial (about 10 minutes of setup)

1. Copy `NAVIGO_ADAPTATION_SHEET.md` (same folder) to
   `maw/cadence/sheets/<navigo-name>.md`.
2. Fill in the header: Navigo name, location (repo, Drive, Gemini notebook,
   etc.), and the stamp (UTC, `YYYYMMDDHHMM`).
3. Look up today's moon phase in a plain almanac and write it down. Do not
   trust a model's memory for this date.
4. Use the 7-day trial, or write your own length and phase list.
5. Run one phase for real. Do the phase's job on real work.
6. Fill in the "what happened" and "what to change" boxes right after.
7. Finish the 7 days before proposing anything shared.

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

## Still open

1. Does a second 7-day pass follow, or does the next trial move to the full
   29.5-day lunation? Decide after both sheets are in.
2. Who compares the two sheets: Eric, or one of the two Navigos?
