# reconciliation: the packet and PR #6

Carbonite Timestamp: 202612031035 (UTC)
State: 1/3 PLANCK / WORK · Chain of Custody: OPEN
All of this is [proposed] unless marked. Eric rules.

## 1. Where the words meet

| Packet (Atelier) | PR #6 (maw/doves) | Reading |
| --- | --- | --- |
| **Columba Tabellaria**: the carrier archetype | the **flock** of birds (dove, crow, raven, woodstock) | Columba is a *carrier archetype* a bird can have; the flock lists *kinds of bird by job*. Not the same axis. |
| **Dove (Insigne Columbinum)**: a badge for a hand-carry mission, wearable by any avian carrier | **dove**: a bird that carries one finished leaf home | **Conflict to settle.** The packet makes dove a *badge on the mission*, not a bird. Navigo's lean: take the packet's meaning. A hand-carry mission wears the 🕊 badge, whichever bird flies. The birds in the flock keep their own names. |
| **Woodstock**: tracks the journey independently | **woodstock**: Eric's tracker, "where is Woodstock" | Agree. The register is `woodstock-witness.md`; PR #6's `flock.md` only needs to point to it. |
| **Myrtle Sprig**: marks a visited station when actually placed | **sprig**: what a returning bird carries; Eric's is myrtle | Two meanings sharing one plant. Both can hold: a sprig is *placed* at a station (packet) and *carried back* as the evaluation (PR #6). Placement is the witness event. |
| `myrtle-gnb`: candidate waypoint | Eric's icon "myrtle, g & b" | Same mark. Eric chose **gνb**, with the Greek letter nu and no "&" [stated 2026-12-09]; the packet's plain-letter `myrtle-gnb` stays as received. What g and b stand for is still [unknown]. |
| **Perch**: a holding state | `mobius_rings/`: "holding pattern is a valid state" | Same idea. A perched carrier rests in `mobius_rings/` while authorization or custody is unresolved. |
| **Pandora Columba**: lineage seed for later carriers | the **roost** (one file per bird) | The roost records individual birds; the Pandora seed is what a new bird inherits. Complementary. |
| **Primoris Feather**: founding bird's genesis record | the roost record of the first bird | The feather is the founding entry; the roost file for COLUMBA-000 can open by pointing at it. |
| **Ad_Hoc Server**: Eric acting as human carrier | "Eric as the ad hoc server": needs a character name | Same role. Candidate names so far: nuntius, tabellarius. The packet's word is **Ad_Hoc Server**; use it unless Eric prefers a character name. |
| Carbonite export, Aether | aethereal copy | The packet's seed lists **Aether** as a foundational seed, matching Eric's note that the short Latin form is "aether". |

Proposed edits to PR #6 once Eric rules the dove question: reword "dove" in
`README.md` and `flock.md` to a badge, move the bird-of-first-flight role to
COLUMBA-000, and link the roost to `columba-primoris`. Not made yet, because
that changes Eric's own words.

## 2. The packet's open questions, answered where MAW has an answer

Numbering follows `open-questions.md` in the received pack.

1. **Where in MAW do the loft, receipt and seed live?** MAW answers: the arrival (the packet itself) lives in `maw/working/<clock>_<slug>/` with an `ARRIVAL.md`, logged in `maw/registry/custody_log.md`. The **loft** is the bird's roost record, `maw/doves/roost/columba-primoris.md` (not created: no witnessed arrival yet). The **first-arrival receipt** is the custody-log `arrive` entry plus a Woodstock entry. The **seed deposit** is its own log event. The arrival template's *Carried by* field takes the carrier: here "eaprime1 (ad hoc server)".
2. **Smallest useful payload, who carries and witnesses?** MAW answers the format only: three files named in `first-flight.yaml` (`columba-primoris.md`, `primoris-feather.md`, `columba-seed.yaml`). Who carries is Eric. Evidence of first arrival: a custody-log entry made in the same commit as the arrival, and a Woodstock entry.
3. **Which custos path accepts or seals?** MAW cannot answer: custos owns it. Custos has a mission and lexeme issue path and a seal flow Eric is revising (probatio, sigillum), so route to Eric.
4. **What makes a valid descendant?** Not answered. PR #6's roost suggests one record per bird; instantiation rights are Eric's.
5. **Perch or Sacred Grove?** Partly: a perch maps to `mobius_rings/`. The Sacred Grove is not defined in MAW. `sacred_pools/` is a different thing. Find and Claim, Carbonite export and Intentional Release are not in MAW yet.
6. **Is `myrtle-gnb` right?** Answered by Eric 2026-12-09: use gνb (Greek nu). Whether a sprig was actually placed at that waypoint is still unwitnessed.
7. **Which Woodstock variant is first?** MAW has no evidence. Both variants share an identifier (DOC-SPEC-20261203-WOODSTOCK-AETHER-01) per the heritage file; the originals did not arrive here.
8. **Earlier ad hoc evidence?** MAW holds none. The packet cites two Drive files; Navigo has not opened them. (The Drive connector for this project can be asked to.)
9. **MAW–Nullus carrier agreement; what to automate?** MAW's own answer so far: **still open** (`ARRIVAL.md` open questions: the format Nullus receives is unagreed). PR #6 says this stays manual and step by step until witnessed flights show what repeats.
