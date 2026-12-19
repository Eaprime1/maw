# custody_log 🍥

Chain of custody for everything that enters the Maw. Append only: new entries
go at the bottom; past entries are never edited. A correction is a new entry
that names the one it corrects.

Routine: `../ARRIVAL.md`.

## Entry format

One fenced block per entry:

```yaml
prima_clock: YYYYMMDDHHMM
event:       arrive | route | fracture | advance | flush | leave | pinnacle | correction
item:        <arrival folder, e.g. working/202609230702_example>
from:        <source, or prior pool for a route>
to:          <pool or plank reached>
by:          <who — e.g. eaprime1, nav1>
note:        <one line>
```

## Entries

```yaml
prima_clock: 202605191645
event:       arrive
item:        maw/ at commit f49467b (legacy exception, see below)
from:        Eaprime1/maw PR #1 (copilot/blackjack-iteration-21)
to:          1/3 PLANK / WORK
by:          eaprime1, Copilot
note:        founding Maw docs; recorded retroactively at 202609230702
```

### Legacy exception — the founding docs

The founding docs arrived before this routine existed, so they have no
`working/` arrival folder. Their manifest is fixed by commit: the files under
`maw/` at `f49467b` (the PR #1 merge). List them with:

```bash
git ls-tree -r --name-only f49467b maw/
```

Files added to `maw/` after that commit are not part of this arrival.

```yaml
prima_clock: 202612031045
event:       arrive
item:        legacy/holding/202612031045_renovata-plan-v2
from:        "Drive: RENOVATA_PLAN.md (.md master 1ReuIbzk…; Google Doc carbonite 1fBtZRUl…)"
to:          1/3 PLANCK / legacy holding (maw of legacy)
by:          eaprime1, Claude
note:        "retired Renovata v2 plan carbonized: master picked, one carbonite, nothing deleted; suit and Planck are eaprime1's"
```

```yaml
prima_clock: 202612031159
event:       fracture
item:        seeds/202612031159_renovata-toolset.md
from:        legacy/holding/202612031045_renovata-plan-v2
to:          1/3 PLANCK / seed (penumbra sacred seed type)
by:          eaprime1, Claude
note:        "Renovata tools do not exist yet; seed written from the plan at eaprime1's request (PR #7 review); source untouched"
```

```yaml
prima_clock: 202612190734
event:       seal
item:        "PR #7 as a package: maw/legacy/, the Renovata v2 arrival (202612031045), maw/seeds/ and the renovata-toolset seed (202612031159)"
from:        1/3 PLANCK / legacy holding (maw of legacy)
to:          1/3 PLANCK / legacy holding (no plank change)
by:          "eaprime1 (owner; asked in the project chat, 'unless there are issues 13 and 7 can be sealed .. so they are ready to merge', 202612190728 UTC; said yes to this entry 202612190733 UTC), Navigo (recorded)"
note:        "seals the PR package for merge only. Adding legacy/ as a pool in prima.yaml and maw/ARRIVAL.md stays eaprime1's call; legacy/README.md marks it out-of-band for now. Seal cue posted on the PR as ^^^sigillum, which triggers nothing yet."
```
