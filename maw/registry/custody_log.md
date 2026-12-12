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

```yaml
prima_clock: 202612031035
event:       arrive
item:        maw/working/202612031035_columba-primoris-packet/
from:        ChatGPT Atelier (Columba Primoris packet, SUB-COLUMBA-000-PENUMBRA, proposed and unsealed)
to:          1/3 PLANK / WORK
by:          eaprime1 (carried), Navigo (recorded)
note:        ten files received as uploads, kept unedited under received/. radix-sources/ named in the packet README did not arrive. Drive and conversation links in the packet are pending an owner decision before merge.
```

```yaml
prima_clock: 202612091130
event:       redact
item:        maw/working/202612031035_columba-primoris-packet/received/ (3 files)
from:        itself
to:          1/3 PLANK / WORK
by:          eaprime1 (ruled option a), Navigo (made the edit)
note:        two Drive links, one conversation link and one conversation id replaced with visible markers because the repo is public. Originals stay in the carrier's pack. Earlier commits on the PR branch still hold the original text.
```

```yaml
prima_clock: 202612091135
event:       seal
item:        PR #6 as a package: maw/doves/, the Columba packet arrival and its redactions
from:        1/3 PLANK / WORK
to:          1/3 PLANK / WORK (no plank change)
by:          eaprime1 (owner; asked in the thread, "please seal and merge pr 6 when ready", 202612091134 UTC), Navigo (recorded)
note:        seals the PR package for merge only. The Columba Primoris submission stays Proposed / Unsealed and nothing is submitted to custos. "sigillum" as a word is a draft from Probatio et Sigillum, not yet ruled; this entry records the owner's seal in plain terms. Tier proposed 5; the pending questions in maw/doves/PENDING.md stay open.
```

```yaml
prima_clock: 202610172135
event:       arrive
item:        maw/working/202610172135_origin-shadow-seed/
from:        device primehaven, old eaprime1/radix clones (~/radix, ~/mandelbrot/repo/radix), via ~/primehaven/vetting/radix/
to:          1/3 PLANK / WORK, pool working
by:          eaprime1, nav1 (Claude)
note:        radix seed material needing upgrade; 7 source files + 1 witness copy. First carried in PR #3; recorded here with the clean restart at 202612111745.
```

```yaml
prima_clock: 202612111745
event:       redact
item:        maw/working/202610172135_origin-shadow-seed/
from:        public arrival (PR #3, closed for a clean restart)
to:          1/3 PLANK / WORK (no plank change)
by:          eaprime1 (chose the clean restart), nav1 (Claude, made the edit)
note:        the NotebookLM page-save held account details and no notes; ORIGIN - NotebookLM.carbonite.md stands in for it. The txt Works Cited Drive link and a session link are withheld. Masters kept in private custody. Nothing deleted.
```

### Legacy exception — the founding docs

The founding docs arrived before this routine existed, so they have no
`working/` arrival folder. Their manifest is fixed by commit: the files under
`maw/` at `f49467b` (the PR #1 merge). List them with:

```bash
git ls-tree -r --name-only f49467b maw/
```

Files added to `maw/` after that commit are not part of this arrival.
