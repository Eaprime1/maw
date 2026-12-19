# Building a maw at any location

Carbonite Timestamp: 202612140430
State: 1/3 PLANCK / WORK
Chain of Custody: OPEN

Every location eventually needs its own maw: a Drive folder, a repo, a device
folder, a notebook. This guide is the reference a location uses when it builds
one. It is adapted from the maw of penumbra project kit
(`202611182150_maw_project_kit.md`) and from `maw/ARRIVAL.md`. It describes a
pattern, not a product. Each location adapts it. Tags used below:
[stated] Eric said it, [proposed] a suggestion, [unknown] not decided.

## What a maw is, in one paragraph

A maw is where a special process happens to a copy of something. Content
arrives, is recorded, is routed to the right process, is transformed, and
something more leaves. The original keeps travelling through the legacy system
untouched. [stated] The maw comes before nullus; nullus exists in shadow for
private or distressed content. A maw is a threshold that sorts, not a trash
bin.

## The five parts every maw has

| Part | Job | Minimum form |
|---|---|---|
| Entrance | Where content first lands. Nothing needs to be finished or understood to arrive. | One folder or page named `entrance` |
| Gateways | One per process. Content is sorted to the right one. | One subfolder or section per process |
| Tanks | Holding area per process until that process is built. | One `tank-<process>` folder each, plus `tank-unassigned` |
| Custody log | Append-only record of every arrival and move. | One file; new entries at the bottom, never edited |
| Cradle link | Where new concepts found in the maw go next. | A pointer to the location's cradle, even if empty |

[stated] Each repo gets a maw (special-process intake) and a cradle
(new-concept pipeline). A location without a repo uses the same parts in its
own medium.

## The routine

```text
arrive -> record -> route -> transform -> advance -> leave
```

1. **Arrive.** Content lands in the entrance unedited. A copy goes forward; the
   original stays where it was.
2. **Record.** One custody entry. No arrival without an entry.
3. **Route.** Move the copy to one gateway. If unclear, it goes to
   `tank-unassigned` (the repo calls this `mobius_rings/`). Holding is a valid
   state, not a failure.
4. **Transform.** The process writes new files beside the source. It never
   rewrites the source.
5. **Advance.** Move the result to the next place its state calls for.
6. **Leave.** Log the exit, including where it went.

## Custody entry format

Same fields the repo uses (`maw/registry/custody_log.md`), so logs from
different locations can be merged later:

```yaml
prima_clock: YYYYMMDDHHMM        # UTC; see Stamps
event:       arrive | route | transform | advance | leave | correction
item:        <name or path at this location>
from:        <source or prior tank>
to:          <gateway, tank or state reached>
by:          <who or which Navigo>
note:        <one line>
```

A mistake is fixed by a new entry that names the one it corrects.

## Stamps

System stamps are UTC. A person may post local time; record which one a stamp
is. Use `YYYYMMDDHHMM` at minimum. Where turn order matters and several things
happen in one minute, extend to `YYYYMMDDHHMMSSMS`. [proposed] A finer stamp
(Planck/stardate) is planned but not built; do not invent one locally.

## Processes you can route to

Currently real in the repo as feeds: sparklization, pixelization,
fractalization. Concepts only, not built: nullification, rubegoldbergization,
discombobulation. Create the gateway and tank for any of them if wanted, and
leave the tank holding until the process exists. [stated] Do not build the
unbuilt processes yet; they are being gathered as thesis seeds.

## Local choices to make and record

Each location writes down, in its own README:

- Where the entrance is, and who may put things in it.
- Which gateways exist today.
- Who or which Navigo keeps the custody log.
- What is private and never enters the maw (see Privacy).
- Who sees the maw (see Sharing).

## Privacy and sharing

- Public repos and shared folders hold no street addresses, location data, or
  private material. Private or distress content belongs in shadow (nullus), not
  in a shared maw.
- Check the sharing setting on every folder before putting anything in it.
  "Anyone with the link" on a maw entrance is a leak waiting to happen.
- Write absolutes sparingly; an absolute statement is a flag to investigate.

## Adapting the project kit

The kit's title/description/instructions block can be reused at a new
location by swapping the parent, the location name, and the carrier prefix
(`MAW-Tnn` is the penumbra one; other locations choose their own). Keep:
the routine, the custody log, the honesty tags, copy-not-original, and the
privacy line. [unknown] Whether a location's kit should live in the maw repo
or in the location itself.

## Checklist for a new maw

- [ ] Entrance exists and sharing is checked.
- [ ] `tank-unassigned` exists.
- [ ] At least one gateway and tank per process you will route to.
- [ ] Custody log created, with a first entry recording the maw itself.
- [ ] README states the local choices above.
- [ ] Pointer to this location's cradle.
- [ ] Reported back so it can be listed as a maw location.

See also: `docs/guides/gdrive-maw-gemini-guide.md` for the Google Drive version.
