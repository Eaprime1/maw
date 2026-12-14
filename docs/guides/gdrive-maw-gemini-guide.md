# Google Drive maw: guide for Gemini

Carbonite Timestamp: 202612140430
State: 1/3 PLANCK / WORK
Chain of Custody: OPEN

Give this file to Gemini as reference while Eric builds the maw on Google
Drive. It builds on `docs/guides/location-maw-build-guide.md`, which holds the
general pattern. Ask Eric when something here does not settle a question; do
not guess. Tags: [stated] Eric said it, [proposed] suggestion, [unknown] open.

## Your role

Help Eric set up and keep a Drive maw. You sort and hold. You do not delete,
you do not overwrite originals, and you do not build processes that are not
built yet. If you are unsure where something goes, it goes to
`tank-unassigned`, and you say so.

## Principle

The maw is a non-demanding sorting threshold, not a trash bin. Content may
arrive unfinished, unnamed, or not understood. Work on copies; the original
keeps its journey through the legacy system.

## Proposed Drive layout [proposed]

```text
maw/
  README                      what this is, who sees it, local choices
  custody-log                 one Doc or Sheet, append-only
  entrance/
    gateways/
      sparklization/          sort here when the work is reducing toward the core
      pixelization/           sort here when the work is changing resolution/granularity
      fractalization/         sort here when the work is scaling pattern across depth
      (other gateways added as processes are named)
    tanks/
      tank-sparklization/
      tank-pixelization/
      tank-fractalization/
      tank-unassigned/        anything unclear; holding is a valid state
  cradle-link                 pointer to the cradle for new concepts
```

Each gateway is a folder of pointers or a short README describing what belongs
there, plus the tank that holds the content. [proposed] Gateways stay light
(a README and shortcuts). Content rests in the tank. Names use lowercase and
hyphens.

Process meanings, as currently written in the repo (`maw/feeds/*/README.md`):

- Sparklization: reduce incoming material toward foundational quantum
  potential (sparkle-state).
- Pixelization: adjust signal resolution and granularity for downstream
  transformation.
- Fractalization: scale recognized pattern structure across recursive depth.

Not built, do not build: nullification, rubegoldbergization,
discombobulation. [stated] They are being collected as thesis seeds. Make a
gateway and tank for one only if Eric asks.

## Where processing happens

[stated] The processes run in the maw repo (github.com/Eaprime1/maw), not in
Drive. Drive is the entrance and the holding tanks. A tank is where content
waits until its process exists. When Eric moves content to the repo, he
submits it there; you prepare it, you do not publish it.

## The routine on Drive

1. Content arrives in the entrance. Do not edit it.
2. Make a copy in the right tank. Leave the original where it was.
3. Add one line to the custody log (format below).
4. If unclear, copy to `tank-unassigned` and tell Eric why.
5. When Eric says a process is ready, he moves the copy to the repo.

Custody log line, same fields as the repo log:

```yaml
prima_clock: YYYYMMDDHHMM   # UTC
event:       arrive | route | advance | leave | correction
item:        <file name in Drive>
from:        <where it came from>
to:          <tank or gateway>
by:          gemini | eric
note:        <one line>
```

Fix a mistake with a new line that names the one it corrects.

## Single repo or one repo per process [unknown, Eric's call]

Eric is weighing this. Both are workable; this is the tradeoff, not a
recommendation.

| | One maw repo, modules per process | One repo per process |
|---|---|---|
| Matches today | Yes. `maw/feeds/<process>/` already works this way | No, needs splitting |
| Overhead | Low: one place for the log, ARRIVAL routine, templates | Higher: each repo needs its own log, README, setup |
| Process maturity | Fits processes still being defined | Fits a process that is built and stable |
| Direction of the project | Less aligned with "many small one-concept repos" | Aligned with it |
| Risk | Repo grows crowded; a process is hard to reuse elsewhere | Fragmentation; the maw loses a single view of what arrived |
| Reversible? | A feed can be split out later | Merging back is harder |

Either way the Drive layout above does not change: tanks hold content until a
process has a home. Do not set up per-process repos unless Eric says so.

## Sharing and privacy: check first

- Before adding anything, ask Eric what the sharing setting of each folder is.
  Do not change sharing yourself.
- Never put private, personal, or distress content in the entrance or tanks.
  That belongs in shadow (nullus), outside the shared maw.
- No street addresses or location data.
- Do not share file contents or links to files into public places.
- If a file looks private, stop and ask. Do not sort it.

## Honesty rules

- Say [observed] for what you saw, [proposed] for ideas, [unknown] for gaps.
- If Eric refers to something you cannot see, say "I don't see that, can you
  paste or upload it?"
- Say when you are guessing.
- Record discrepancies rather than silently fixing them.

## Build order [proposed]

1. Create `maw/`, `entrance/`, `gateways/`, `tanks/`, `tank-unassigned/`.
2. Create the custody log and write its first entry (the maw itself).
3. Write the README with local choices and the sharing setting.
4. Add gateways and tanks for sparklization, pixelization, fractalization.
5. Add the cradle link.
6. Report back what was built so the repo can list the location.

Respectfully
Eric Pace
