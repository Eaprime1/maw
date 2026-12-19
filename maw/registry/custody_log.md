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
prima_clock: 202612120825
event:       arrive
item:        maw/working/202612120025_taylinor-location-ledger/ (ARRIVAL.md, ledger.md, markers.md)
from:        Drive portaque/now (Gemini notebook pass, 2026-12-11) via Navigo
to:          1/3 PLANK / WORK (working)
by:          Navigo (wrote the ledger on Eric's ask, 202612120004 PT)
note:        Navigo-written ledger and marker report only; the 25 Drive files stay in Drive until Eric rules on the open questions in markers.md. Personal and account details left out because the repo is public. Draft PR, not sealed.
```

```yaml
prima_clock: 202612190734
event:       seal
item:        PR #13 as a package: maw/working/202612120025_taylinor-location-ledger/ and its arrive entry (202612120825)
from:        1/3 PLANK / WORK (working)
to:          1/3 PLANK / WORK (working) (no plank change)
by:          eaprime1 (owner; asked in the project chat, "unless there are issues 13 and 7 can be sealed .. so they are ready to merge", 202612190728 UTC; said yes to this entry 202612190733 UTC), Navigo (recorded)
note:        "seals the PR package for merge only. Supersedes the 'Draft PR, not sealed' line of the 202612120825 arrive entry, which stays as written (append only). The 25 Drive files stay in Drive; the Tree name (markers.md question 2) stays open. Seal cue posted on the PR as ^^^sigillum, which triggers nothing yet."
```

### Legacy exception — the founding docs

The founding docs arrived before this routine existed, so they have no
`working/` arrival folder. Their manifest is fixed by commit: the files under
`maw/` at `f49467b` (the PR #1 merge). List them with:

```bash
git ls-tree -r --name-only f49467b maw/
```

Files added to `maw/` after that commit are not part of this arrival.
