# the flock: birds, markers and the roost

Carbonite Timestamp: 202612030525 (system stamp, UTC)
State: 1/3 PLANCK / WORK · Chain of Custody: OPEN
Tags: [stated] Eric · [proposed] Navigo · [unknown]
Everything here grows from Eric's note of 2026-12-03; nothing is ruled.

## Birds

Different birds do different jobs and have different temperaments (never
"angry": temperament is how a bird flies, not a threat). A flight sheet names
its bird in the `bird` field and its work in the `job` field.

| Bird | Job | Temperament [proposed] | Status |
| --- | --- | --- | --- |
| **dove** 🕊 [stated; badge reading assumed 2026-12-12] | not a bird: the badge a hand-carry mission wears, whichever bird flies it (the Columba packet's reading, and Eric's "dove icon marker" on accepting). Eric hand-carries under it | n/a | badge only; first flight briefed |
| **crow** [stated] | simple one-shot gather: asks for the content that fills its seed | quick, curious, takes what is offered | not flown |
| **raven** [stated] | full wiki page development from a seed it brings | patient, thorough, long memory | not flown |
| **psittacus** 🦜 [stated 2026-12-03 as "a bird with an icon"; species chosen by Navigo] | carries a seed document and keeps it exact; the lexeme repo bird | wayfinder: takes the route that serves the document, not the shortest, and re-plans when conditions change | PSITTACUS-001 created, bound |
| **woodstock** [stated, "possibly"] | Eric's tracker: "where is Woodstock" finds the other birds and where they are | small, always somewhere unexpected | idea |

The crow and raven can work as a pair: the crow gathers content into a seed,
the raven develops the seed into a page [proposed from Eric's note]. The
older **fetch / fill / build / wiki** kinds in `README.md` are *jobs*; a bird
is who flies them. Any bird can be given any job, but each bird has a home job.

Neither crow nor raven has a wiki development page of its own yet [stated].
The first raven flight should write the raven's page, and the first crow
flight the crow's.

### Bound birds and release at the maw [stated 2026-12-03]

A bird may be **bound** to a document: it stays with the document, perched,
until the document goes through a maw. **The maw releases the bird as the
process starts** (this is the start of its flight, unlike the sprig release
below, which ends one). Between release and return the bird chooses its own
route: intentional, not the shortest path, the most efficient for the
document, and able to adapt when conditions change [stated]. Each leg it
actually takes goes in its roost record, so the route is a record, not a
promise.

Why a parrot [proposed]: the lexeme repo exists to prevent drift, and a
parrot repeats words exactly. Rename it, or choose another bird, if that does
not fit.

## Markers (historical marks) [stated, details proposed]

```text
worker conversation ──bird + leaf──▶ Eric                 Eric accepts   → bird marker, with the 🕊 dove badge on a hand-carry mission, for Eric
Eric ──bird + sprig (myrtle = complete)──▶ worker         worker accepts → sprig marker for the worker
worker accepting the sprig ──releases the bird──▶ the roost
```

- A **bird marker** records that someone accepted that bird with that leaf.
- A **sprig marker** records that someone accepted a sprig of that type.
- Markers accumulate. They sit in a ledger, `roost/markers.md`, one line each: stamp, who, bird or sprig, flight.
- A sprig belongs to its giver: Eric's myrtle is his myrtle, another contributor's is theirs. The working conversation that did the wiki development proposes which sprig type goes back on the leaf (`branches.md`); Eric's own returning sprig is myrtle for "complete".
- Icon [stated]: one sprig icon covers every sprig type. Eric's own is the myrtle sprig, marked **gνb**: g, the Greek letter nu, b [stated 2026-12-09: the "&" already has many jobs, so the mark drops it and uses the Greek nu instead]. What g and b stand for is still [unknown]. The packet's `myrtle-gnb` is the same mark in plain letters and stays as received.
- Open [unknown]: does Eric's myrtle replace the working conversation's proposed sprig on the leaf, or ride beside it? Navigo's lean: beside it, so both are kept.

If the probatio and sigillum words from Eric's seed document are later ruled,
accepting a bird maps naturally to a **probatio** (the check) and releasing it
with a sprig to a **sigillum** (the seal). Not assumed yet.

## The roost [proposed]

The doves' home. One file per bird in `roost/`, named by bird and stamp
(`psittacus-001.md`; id and kind first). Minimum a bird records [stated]: where it went.
It can grow:

```text
bird:        psittacus
flights:     one line per flight: stamp | mission | where it flew | leaf | sprig
experience:  a count of flights, plus notes on what it got good at (grows)
temperament: how it flies
```

Birds are normally created when their first flight returns. Exception [stated 2026-12-03]: PSITTACUS-001 was created at Eric's request while still bound to its document, so its flights table starts empty.

This is a fledgling version [stated]: the steps are manual and step by step while the process is built, and it is expected to become automated or semi-automated. First flight into the unknown.

## Eric as the ad hoc server [stated]

While no automated system carries birds between conversations, Eric carries
them: he attaches or pastes the leaf, and he is the one who accepts and
returns. That role gets its own character so it can be documented and grown
[stated]. Name candidates, Latin, checked only against a shallow custos clone
[unknown beyond that]: **nuntius** (messenger), **tabellarius** (letter
carrier). Eric chooses, or names it differently.

## Aethereal [stated question]

The project spelling for the Heart of Aces copies is "aethereal". Eric
asked about a shorter form. The Latin word is **aether** (adjective
*aetherius*), so "aether" is the short form and is real Latin, not just a
shortening [proposed]. His rule stays: the origin remains at the source, the
download is a carbonite, the attachment is the aethereal copy.
