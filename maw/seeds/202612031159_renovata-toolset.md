# Renovata toolset · penumbra sacred seed

Carbonite Timestamp: 202612031159  
State: 1/3 Planck / WORK  
Chain of Custody: OPEN  
Type: penumbra sacred seed (named for this repo: `renovata-toolset`)  
Tags: [stated] Eric · [proposed] Claude · [observed] read in a source · [unknown]

Made from the carbonized Renovata v2 plan
(`../legacy/holding/202612031045_renovata-plan-v2/RENOVATA_PLAN.md`). The plan
stays as the master; this seed only says what could grow from it.

## 1. What this is [stated, Eric 202612031159]
- The Renovata tools do not exist yet. The plan promised them in a
  `renovata/` folder that was never written.
- A toolset can grow from the maw as a seed of the penumbra sacred seed type.

## 2. What the plan asked for [observed in RENOVATA_PLAN.md]
| Tool | What the plan says it does |
| --- | --- |
| `structure_gate.py` | `plan` / `approve` / `apply` (dry run) / `apply --go` over `structure.json`, where each node is `proposed`, `approved` or `declined`, and `firm` or `guess`. Creates only approved folders. Stdlib only. |
| `ledger_mv.py SRC DEST` | Dry run, then `--apply`. Appends one line per file to `99_MANIFESTS/ledger.jsonl`: old and new path, inode before and after, sha256, size, mtime, optional `drive_id`. The ledger makes a reversal possible. |
| duplicates report | Same sha256 at different paths. Extras move to `95_DUPLICATES/` with a `KEPT_AT.txt` pointer; nothing is removed. |
| read-only inventory | Repos, large folders, document counts, files mentioning THE vocabulary, Claude Code state. |
| Drive sidecar | `<name>.drivemeta.json` at export: fileId, name, modifiedTime, webViewLink, revision list. Check one document first. |

The plan's working agreements carry over unchanged: dry run first, duplicates
gathered not removed, repos stay whole, Eric classifies.

## 3. What could grow [proposed]
- Build the first two (`structure_gate`, `ledger_mv`) as one small stdlib-only
  script set; the ledger is the part every other tool relies on.
- Keep the custody log in this repo as the Maw-side record and `ledger.jsonl`
  as the file-move record; they answer different questions.
- Grow it as a seed in this repo first, then plant it where the tools are
  used.

## 4. Open [unknown]
1. Where the toolset lives once grown: this repo, custos, or a repo of its own.
2. The Oct 31 device seats plan in custos replaced the v2 plan. Does the
   toolset follow the new plan's shape, or the v2 one?
3. The plan's Part C (lowpower on/off script) and Part D (terminal) are not
   tools; whether they belong in this seed is undecided.
4. The full meaning of "penumbra sacred seed" as a type: not read here.
