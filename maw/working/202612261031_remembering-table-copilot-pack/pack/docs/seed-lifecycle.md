# Seed lifecycle: four stages, six steps

Stamp 202612252320. Status: Club, 1/3 plank.

There is **one** seed lifecycle: the four stages of the Penumbra Sacred Seeds (Eric, Dec 2). The six stages in the Breathe III plan become **steps** inside those four, so there are never two lifecycles with the same name.

## Mapping

| Stage | What it means | Steps inside (Latin proposed) | Plan's word | Gate to move on |
|---|---|---|---|---|
| 0 Zero Point | It has arrived and been looked at | Collectio, Inspectio | Captured, Observed | Eric's `^^^probatio`, then `^^^sigillum` |
| 1 Core Extraction | Its core is pulled out and shaped | Formatio | Shaped | Eric's review |
| 2 Companion and Lineage Wiring | It is linked to companions and its lineage is recorded | Nexus | Linked | Eric's review |
| 3 Divergence Ready | It can grow on its own | Incrementum | Grown | Eric's review |
| (leaving) | It leaves the table; the record and its key stay | Dimissio | Released | Eric's word |

QUESTION for Eric: is Dimissio (released) the end of Stage 3, or a separate exit that can happen from any stage, as the Charter's handshake suggests?

## Rules

- Every seed enters at Stage 0, step Collectio.
- Only Eric moves a seed to a new stage. Copilot can say a seed is ready for review.
- Steps are notes inside a stage, not gates. Moving between steps needs no seal.
- A seed never loses its history. Its file keeps a `history:` list of stamped moves.
- Nothing is orphaned: every seed names its `source:` and, from Stage 2, its `lineage:`.

## Seed record (front matter)

```yaml
---
id: SEM-000                 # SEM- prefix; never the Sacred Seeds' numbers
title: The Remembering Table
stamp: 202612252320         # when it was set down
stage: 0                    # 0 Zero Point | 1 Core Extraction | 2 Companion and Lineage Wiring | 3 Divergence Ready
step: collectio             # collectio | inspectio | formatio | nexus | incrementum | dimissio (PROPOSED names)
source: "Eric's Edge homepage clean-up, Dec 14"   # where it came from
master: here                # here | pointer: <where the master lives>
carbonite_of: ""            # pointer to the master if this file is a copy
current: hodie              # heri | hodie | cras (PROPOSED)
companions: []              # other seed ids, from Stage 2
lineage: []                 # parents and sources, from Stage 2
history:
  - 202612252320 entered Stage 0, collectio
---
```
