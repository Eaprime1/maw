# legacy — the maw of legacy

State: 1/3 Planck / WORK (draft concept)
Chain of Custody: OPEN

A maw inside the Maw. Retired documents do not vanish and do not go to
Nullus; they pass into the maw of legacy, and this folder is **our side** of
the legacy system: the holding area where they wait, intact, until the legacy
system and its exchange are ready to take them.

Direction from eaprime1, session 202612030245 Pacific: the legacy system
needs our exchange system, so the Maw holds what is bound for it.

## Not a routing pool

`legacy/` is an out-of-band store. It is not one of the pools in
`../ARRIVAL.md` (`working/`, `sacred_pools/`, `mobius_rings/`, `feeds/`), and
the arrival routine and `prima.yaml` do not list it yet. Registering it there
is eaprime1's decision; until then each container carries its own
`ARRIVAL.md`, and the check is the same one the routine uses:

```bash
for d in maw/legacy/holding/*/; do
  [ -f "${d}ARRIVAL.md" ] || echo "missing: ${d}ARRIVAL.md"
done
```

## The holding tank

A holding tank is a **portable container**: one folder that can be lifted and
moved as a unit without losing what it says about itself.

```text
maw/legacy/holding/<prima-clock>_<slug>/
  ARRIVAL.md     carbonite header, master and carbonites, differences, decisions
  <master>       the master carbon, exactly as it was kept (witness copy)
```

Rules, inherited from the Renovata working agreements:

- **Nothing is deleted.** Retired means held, not removed.
- **Duplicates are gathered.** Every copy is recorded as a carbonite under one
  master; differences are recorded against the master.
- **Dry run first.** A retirement is shown to eaprime1 before anything is
  written.
- **eaprime1 decides suit and Planck state.** The agent proposes; it does not
  classify.
- Entry is logged in `../registry/custody_log.md` in the same commit.

## Open questions — held for eaprime1

- **The exchange.** What the legacy system receives from us: the container
  as-is, a manifest only, or a carrier record. Not defined yet.
- **Where the legacy system lives.** A repo, a Drive area, or a project.
- **Leave.** Whether leaving the legacy holding tank is a `leave` entry like
  the Nullus one, or its own event.

## Holding now

| Container | Master | Suit | Planck |
| --- | --- | --- | --- |
| `holding/202612031045_renovata-plan-v2/` | RENOVATA_PLAN.md (.md, Drive) | ♦️ Seed, origin at the ankh | 1/3 |
