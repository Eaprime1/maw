# time_stamps

How the Maw stamps time. Draft, 202612031222 UTC.
Carbonite state: 1/3 PLANK / WORK · Chain of Custody: OPEN

Everything is stored in UTC and computed from one instant. Eric posts in
America/Los_Angeles; that stays his own stamp (see Operator stamp), and the
system converts it. The tool is `tools/stamp.sh`; its checks are
`tools/test_stamp.sh`.

Tags: **[stated]** Eric said it. **[proposed]** Navigo's suggestion, not yet
ruled. **[open]** needs Eric. **[unverified]** comes from a document nobody has
confirmed.

## The stamps

| Stamp | Form | Example | Status |
| --- | --- | --- | --- |
| Witness | `∰ YYYYMMDDHHMMSSmmm`, 17 digits, UTC | `∰ 20261203104713123` | [stated] existing hodie format (defined in the hodie repo's `scripts/footer_witness.py`, which is not part of this repo) |
| Turn key | witness + 3 digits of microseconds + `-{source}-{counter}` | `20261203104713123456-nav1-0007` | [proposed] |
| Centesimal unit | `floor(seconds into the UTC day / 86400 × 10000)`, `0000`–`9999`, 8.64 s each | `4494` | [proposed] display only |
| Stardate | `{iteration}.c{cycle}.{day of cycle, 3 digits}.{unit}` plus optional `/ {sector}` | `22.c1.012.4494` | [stated] fields, cycle tag kept |

- **Why microseconds and no finer.** Clocks on phones, runners and laptops
  disagree by roughly 10 to 100 ms. Finer digits would only be real on one
  machine. Order comes from the counter and the `after:` field below, not from
  more digits.
- **`after:`** (turn log entries): the turn key of the entry this one follows.
  That gives a true order even when clocks disagree.
- **Source tag:** 1 to 12 lowercase letters or digits (`nav1`, `drive`,
  `chatgpt`). The counter is per source.
- **Planck.** No stored field. The Planck interval is not measurable, so it
  stays descriptive. [proposed]

## Stardate rules

- **Rollover at UTC midnight.** [stated]
- **Epoch:** 2026-11-22 10:06:00 UTC, from Eric's send stamp `202611220206
  America/Los_Angeles` (his message reached the system at 10:06:09 UTC).
  [stated] That day is cycle 1, day 1. Day 1 is a partial day: unit 4208 is the
  moment of the epoch. The tool does not shift day boundaries to the epoch
  time, so units stay compatible with hodie's centesimal clock. [proposed]
- **Day of cycle:** days since the cycle start, 1 to 364. Lunation and
  day-of-lunation are derived (`(day-1) ÷ 28 + 1` and `(day-1) mod 28 + 1`),
  never stored. Today, 3 Dec 2026, is `c1.012`: lunation 1, day 12.
- **Cycle:** starts each 22 Nov (UTC). Cycle 1 runs 22 Nov 2026 to 21 Nov
  2027. The tag is kept. [stated]
- **Days after 364 are Nullus days.** Day 365 is the Nullus day; in a cycle
  that contains 29 Feb, day 366 is a second one. Cycle 2 (22 Nov 2027 to 21 Nov
  2028) is the first such cycle. [open] Eric has not ruled on the leap rule;
  the tool follows this default.
- **Work side uses the Gregorian calendar** (date and day of the year);
  **system side uses the cycle.** [stated] `stamp.sh --all` prints both. The
  civil new year falls inside the cycle: 31 Dec 2026 is `c1.040` (lunation 2,
  day 12) and 1 Jan 2027 is `c1.041`. Iteration does not change at year end; it
  advances only by a Structured Collapse.
- **Sector** (`N0`, `E90`, `S180`, `W270`) is a label the author chooses, never
  computed from time. Optional. [open]
- The 28-day months are a calendar count. They do not follow real moon phases
  (29.53 days).

## Operator stamp

Eric's own stamps (`202611212230`) are minute-level and local. Record them with
the zone written out, `202611212230 America/Los_Angeles`, as `inception`; the
system's turn key is the `arrival`. The gap between them is the dwell.
Mixing zones is how a stamp becomes ambiguous: the intake documents of 22 Nov
2026 carry unlabeled markers that only fit Pacific time, while an older RFC
carries `UTC` in its marker.

## Zero point

```yaml
epoch:        2026-11-22T10:06:00Z
operator:     202611220206 America/Los_Angeles
arrived:      2026-11-22T10:06:09Z      # when the message reached the system
stardate:     22.c1.001.4208
by:           eaprime1
```

## Sources and what is verified

| Claim | Source | Status |
| --- | --- | --- |
| 17-digit UTC witness stamp | `scripts/footer_witness.py` in the hodie repo (outside this repo; read there on 2026-11-22, not included here) | verified in hodie only; `stamp.sh` produces the same 17 digits but nothing in this repo validates them |
| 10,000 centesimal units per day, 8.64 s each | hodie code and the chronomantic spec; arithmetic checked | verified |
| 13 × 28-day lunations plus a Nullus day | `stardate-protocols-and-chronomantic-briefing.md` (radix notebook) | [unverified], adopted by Eric's rulings above |
| Sector meanings, Iteration advances by Structured Collapse | same document | [unverified] |
| "Canonical" status and "confirmed" lists in those documents | the documents themselves | [unverified]; nothing is ratified until Eric says so |
| `RFC-0000` and its siblings | project files from `navigo_gemini-notebook_radix` | not present in custos; an older `RFC-0000` docx exists |

Open: the Planck concept (5/3, the spelling) is handled in its own thread and
is not part of this file.

## Use

```bash
bash tools/stamp.sh                    # everything, now
bash tools/stamp.sh --key nav1 7       # a turn key
bash tools/stamp.sh --stardate         # 22.c1.012.4494
bash tools/test_stamp.sh               # offline checks
```

Log entries in `registry/custody_log.md` keep their existing `YYYYMMDDHHMM`
`prima_clock` field. Adding a seconds field or a turn key to new entries is a
separate decision.
