# doves: small missions that fly out and bring something back

Carbonite Timestamp: 202612030415 (system stamp, UTC)
State: 1/3 PLANCK / WORK · Chain of Custody: OPEN
Tags: [stated] Eric · [proposed] Navigo · [observed] verified this session · [unknown]

A **dove** is a mission small enough to run inside one conversation (or two
short hops) and to return with **one usable thing**. The image is the ark's
dove: it goes out, and what matters is what it carries back (a leaf).

The 🕊 dove is also the badge a hand-carry mission wears, whichever bird flies it [assumed 2026-12-12 from the Columba packet and Eric's "dove icon marker"; see `flock.md` and `PENDING.md` row 1].

Doves are the first of a **flock**: other birds do other jobs (crow, raven,
woodstock; see `flock.md`). Doves are a *test mission type* [stated]. They are meant to be cheap to send,
easy to judge, and safe to lose. If a dove does not return, that is recorded
and nothing else is harmed.

## The five rules [proposed]

1. **One mission, one leaf.** A dove carries a single deliverable (a file, a
   page, a filled-in form). If it needs two, send two doves.
2. **Runs in conversation.** No new infrastructure to fly. A human pasting or
   attaching a document counts as part of the flight, not a blocker.
3. **Work on a copy.** A dove never edits an original. The source stays a
   carbonite; the leaf is a new file beside it.
4. **The leaf must stand alone.** Someone who never saw the flight can use it.
5. **Return is recorded.** A returned leaf enters through the normal arrival
   routine (`maw/ARRIVAL.md`) and gets a `custody_log.md` entry. A dove that
   does not return gets a line in its flight sheet, not a log entry.

## The flight [proposed]

```text
brief → launch → fly → return (leaf) → evaluate → accept → sprig → release → roost
```

| Step | What happens | Who |
| --- | --- | --- |
| brief | Fill the flight sheet (`templates/flight-sheet.md`): mission, source, expected leaf, destination | Navigo drafts, Eric confirms |
| launch | Send the dove: a conversation, a browser session or a Copilot task | Eric or Navigo |
| fly | The dove does the one thing | the dove |
| return | The leaf is pasted, attached or committed | the dove or Eric |
| evaluate | Run the check below | Navigo proposes, Eric decides |
| accept | The receiver accepts the bird and gets its marker (`flock.md`) | Eric |
| sprig | The bird goes back carrying a sprig: the type the leaf earned (`branches.md`) | the working conversation proposes, Eric decides |
| release | The sender accepts the sprig and gets its marker; the bird is released to the roost and logs the flight (`flock.md`) | the sender |
| grove | When enough sprigs of one type stand together, a grove appears (`branches.md`) | emerges; Eric names it |

### Evaluation check (all five are yes/no, plus a note)

- **Returned?** The leaf exists where the brief said it would.
- **Real?** Every claim in it can be traced to the source or marked as proposal. No invented history.
- **Standalone?** Usable without the dove's conversation.
- **Undrifted?** Where it copies a master, it matches the master (plain clone). Creative additions are marked as additions.
- **Clean?** No street addresses, location data, account IDs or personal details (public-repo rule).

A leaf that fails only "Clean?" or "Undrifted?" is not lost; it goes to
`mobius_rings/` until fixed (holding pattern is a valid state).

## Jobs [proposed]

These are jobs, not birds: any bird can fly any of them (`flock.md`). Latin names are candidates only and must be checked against chain of custody before use (see `branches.md`, vocabulary).

| Job | What it does | Example leaf |
| --- | --- | --- |
| fetch | Bring a document into the open from where it lives | the repo plan, pasted and saved as a witness copy |
| fill | Complete a form or brief from a guide | a new-repo request page, filled in |
| build | Turn a filled brief into a working thing | a repo created by Copilot from the request |
| wiki | Write a development page for a term, grounded in a citable source (Wikipedia preferred) | a lexeme note in the `atelier/lexemes/` shape used by custos |

Eric's refinement [stated 2026-12-03]: the **wiki** job splits between two
birds, a **crow** (simple one-shot gather: asks for content to fill a seed)
and a **raven** (develops a full wiki page from a seed it brings). See
`flock.md`.

The **wiki** dove reuses the lexeme-note shape that custos already runs
(`atelier/lexemes/README.md` in `Eaprime1/custos`): source, what the source
says, what it could mean here, open questions, sense check. Same shape, so
a leaf from either place can move between them without rewriting [observed:
shape read in custos at 202612030415].

## Where things live

```text
maw/doves/
  README.md              this file
  flock.md               birds, markers, the roost, the ad hoc server
  branches.md            sprig types, groves, vocabulary candidates
  roost/                 one record per bird (PSITTACUS-001 so far)
  PENDING.md             open questions waiting for Eric
  columba/               the MAW pack for the Columba Primoris packet
  templates/flight-sheet.md
  flights/<prima-clock>_<slug>/FLIGHT.md    one folder per mission
```

## What this is not

Not a replacement for the arrival routine, the custody log or Nullus. A dove
is a *way of making* an arrival; once the leaf returns, the usual rules apply.
Not canon: Eric decides what graduates.
