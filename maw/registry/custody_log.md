# custody_log 🍥

Chain of custody for everything that enters the Maw. Append only: new entries
go at the bottom; past entries are never edited. A correction is a new entry
that names the one it corrects.

Routine: `../ARRIVAL.md`.

## Entry format

One fenced block per entry:

```yaml
prima_clock: YYYYMMDDHHMM
event:       arrive | route | fracture | advance | flush | leave | pinnacle | correction | redact | seal
item:        <arrival folder, e.g. working/202609230702_example>
from:        <source, or prior pool for a route>
to:          <pool or planck reached>
by:          <who — e.g. eaprime1, nav1>
note:        <one line>
```

Two events were added after the first entries, and both are already in use
below:

- `redact`: text in an arrival was replaced with visible markers (for example
  because the repo is public). Originals stay in the carrier's pack.
- `seal`: the owner's seal of a PR as a package, for merge only. It changes no
  plank.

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

```yaml
prima_clock: 202612190800
event:       correction
item:        spelling of "PLANK" in maw/ live docs (README.md, maw/README.md, maw/ARRIVAL.md, maw/working/README.md, maw/doves/, prima.yaml, docs/planck.md) and in the template line of this log; corrects the entries dated 202605191645, 202612031035, 202612091130, 202612091135, 202612120825 and 202612190734, which carry "PLANK" and stay as written
from:        PLANK (misspelling, long-running)
to:          PLANCK
by:          eaprime1 (asked, project chat 202612030358 UTC), Navigo (recorded)
note:        spelling corrected to Planck in PR #8. This entry replaces an earlier draft of the same correction that sat mid-log (stamped 202612031135) and was moved here to keep the log append-only. Entries logged after this one use Planck.
```

```yaml
prima_clock: 202612080150
event:       arrive
item:        working/202612080150_23rd-iteration-seed
from:        eaprime1 chat messages 202612080047 and follow-up (via navigo, Claude)
to:          1/3 PLANCK / WORK
by:          eaprime1, Claude
note:        zero-point home for the 23rd Iteration seed (the tree); branch 23rd-iteration-seed is master, Linear and Jira hold pointers
```

```yaml
prima_clock: 202612090432
event:       correction
item:        working/202612080150_23rd-iteration-seed
from:        corrects the arrive entry at 202612080150
to:          1/3 PLANCK / WORK (unchanged)
by:          Claude
note:        sources are three messages (202612080047, follow-up ~0148, 202612080204); the seed is a derived summary, one personal line left out
```

```yaml
prima_clock: 202612121116
event:       arrive
item:        maw/working/202612121116_wishing-well/
from:        project files (design draft 202612082219, Pacific)
to:          1/3 PLANCK / WORK
by:          eaprime1 (picked the maw branch, noted as public, 2026-12-12), Navigo (carried)
note:        wishing-well seed intake design, public carbonite. Drive folder inventory left out of this copy. For testing with Eric's own seeds only while the repo is public. Placed at the end of the log on 202612190825 when main was merged in, since the log is append only.
```

```yaml
prima_clock: 202610172135
event:       arrive
item:        maw/working/202610172135_origin-shadow-seed/
from:        device primehaven, old eaprime1/radix clones (~/radix, ~/mandelbrot/repo/radix), via ~/primehaven/vetting/radix/
to:          1/3 PLANCK / WORK, pool working
by:          eaprime1, nav1 (Claude)
note:        radix seed material needing upgrade; 7 source files + 1 witness copy. First carried in PR #3; recorded here with the clean restart at 202612111745.
```

```yaml
prima_clock: 202612111745
event:       redact
item:        maw/working/202610172135_origin-shadow-seed/
from:        public arrival (PR #3, closed for a clean restart)
to:          1/3 PLANCK / WORK (no planck change)
by:          eaprime1 (chose the clean restart), nav1 (Claude, made the edit)
note:        the NotebookLM page-save held account details and no notes; ORIGIN - NotebookLM.carbonite.md stands in for it. The txt Works Cited Drive link and a session link are withheld. Masters kept in private custody. Nothing deleted.
```

```yaml
prima_clock: 202612120812
event:       arrive
item:        maw/working/202612120812_jira-nexus-kan-custody/
from:        Jira primalshadow.atlassian.net, projects NEXUS and KAN (read-only export via the Atlassian connector)
to:          1/3 PLANCK / WORK
by:          eaprime1 (asked, 2026-12-12 08:10 UTC), Navigo (exported and recorded)
note:        NEXUS 33 issues and KAN 22 issues as markdown plus JSON, counts checked against Jira. One home network prefix redacted at export; attachments by name only. iteration-index.md is a proposed 21st/22nd/23rd sort, not ruled. Appended at the end of the log when main moved under PR #12 (append only).
```

```yaml
prima_clock: 202612261031
event:       arrive
item:        maw/working/202612261031_remembering-table-copilot-pack/
from:        remembering-table channel (Claude), pack 202612252320 Pacific
to:          1/3 PLANCK / WORK
by:          eaprime1 (asked: "put it in maw"), navigo (Claude, drafted and carried)
note:        Copilot setup pack for the Remembering Table (Mensa Quercea), Phase 0. Names marked proposed are not ruled. No keys, addresses or private content. Nothing deleted.
```
