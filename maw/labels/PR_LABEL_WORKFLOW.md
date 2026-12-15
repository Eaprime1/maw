# Maw PR label workflow (design proposal)

**Status:** DRAFT proposal for Eric. Nothing in this document is installed. No labels, workflows or
settings were created on GitHub. Every label below is a proposal until Eric approves it.
**Stamp:** 202612150659 UTC (revision 3; Eric's answers folded in)
**Raised by:** Eric, 2026-12-15 (fielding ideas, not final).
**Rule of the house:** the maw is sovereign. It reads custos and the lexicon to learn what exists,
and copies neither.

## 1. What this is for

Right now every PR in the maw is Eric's and Claude's own work, so the heavy custos intake (navigo
check-ins, oversight observers, cue recording) is more than the maw needs. The maw does want the same
*kinds* of marks that custos has: a witness, an observation, review, a seal. This proposal builds
those marks from the maw's side: **labels carry the state, documents carry the evidence, and
nothing has to read free text.** Once this is merged it lives in git history and only needs to stay
in the repo as long as it keeps making sense.

## 2. Design rules

1. **Labels are the only trigger.** A workflow may react to a label being applied or a PR leaving
   draft. It does not need to read a comment. This answers the known custos misfires, where the cue
   recorder and the seal gate read bare words and `@claude` plus `ultima probatio` anywhere can fire the
   final seal. A label cannot be typed by accident in prose, quoted, or posted by a bot reply.
   A consequence Eric wants: a *probatio* call reads the labels to learn which kind it is (soft, middle
   or final), so nobody has to name a seat in every comment. That means less typing, less clutter and less
   saturation.
2. **One stream, one label.** Labels belong to a stream. Inside an exclusive stream exactly one label is
   present at a time, and a single reconciler (later) removes the others. Outside the exclusive streams
   labels stack. Streams are the custos idea of labels as path markers, with maw streams added (section 3).
3. **Labels state, documents prove.** A label never counts as the evidence. A seal label with no
   document behind it is a failed check, not a seal.
4. **A label never merges.** Merge stays Eric's word (the custos *coniunctio* rule, kept). One addition
   Eric asked for: a *request* label that says "all reviews are green, ready for the merge word". It is a
   need signal from the PR to Eric. It merges nothing. Its Latin word is open (section 7).
5. **Same login, no actor test.** Claude sessions act under the `Eaprime1` login, so a workflow cannot tell
   Eric's click from a session's. Eric also misclicks, as anyone does. So no label may do anything
   destructive or irreversible. The worst case of a wrong label is a wrong badge that a check flags.
6. **Native drafts are the draft state.** Leaving draft is the GitHub `ready_for_review` event, not a label.
   That event is also the natural point where the witness stream moves on (section 3, stream C).
7. **Latin only after a lexicon check.** Working names are plain English. Latin names are proposals
   and go to `Eaprime1/lexicon` as proposals first (section 7). This PR's table is the first batch for the
   lexicon to review, since the lexicon has not decided these words yet. Later, the bobbles
   (Robert's-Rules style) are meant to catch such proposals; until they exist this is done by hand.

## 3. The label set

Colours are by stream so a PR list reads at a glance. Names are working names. Eric's ruling: plain names
with stream colours; colours can be changed later when that helps.

**Core set for the hand trial (15):** streams A to E below, written in bold. Streams F to H are named so
the design leaves room, but they are not part of the first trial.

### Stream A: stage (exclusive)

Eric's ruling: the alpha and omega spectrum is the Planck thirds. `prima` is 1/3, the middle is 2/3, `ultima` is 3/3.

| Label | Third | Meaning | Applied |
|---|---|---|---|
| `prima` | 1/3 | First stage. Pre-flight before leaving draft: get ready, subscribe, witness. Then the first review of the documents. | Opening a PR. A `prima` label already exists in the repo, so this reuses it. |
| `underway` (working name) | 2/3 | The middle: the place where stuff is happening. Serious play, existence in progress. | When the PR is past pre-flight and the work is under way. Replaces `prima`. |
| `ultima` | 3/3 | Finishing stage. No new scope. Close loose ends, final review, seal, then the merge word. | By Eric when it is time to finish. Replaces `underway`. |

The middle's name is open (`underway` is mine, chosen because `in-progress` is already a custos mission label;
Latin candidates are in section 7). Stream B (activity) is separate: stage says where the PR is in its life,
activity says what is going on with it right now.

Lexicon check: `prima` and `ultima` are live modifiers in `lexemes.json` (orient only / final stage, no new
scope, not itself a merge). The label meanings match them, no conflict.

### Stream B: activity (exclusive, at most one)

The engine metaphor. *Engaged* is clutch out, *idling* is clutch in, *holding* is held.

| Label | Meaning | Moves to |
|---|---|---|
| `engaged` | Actively working. Many changes, or work that will take a while. The PR may change under you. | `idling`, `holding` |
| `idling` | Clutch in. Nothing running, can re-engage at will or as needed. The resting default. | `engaged`, `holding` |
| `holding` | Held, in the sense of protected, not of sitting and hoping. It always has a known reason or purpose, written in the PR body (what it is waiting on or being kept safe for). A hold with no known purpose is how things get forgotten, so it is not allowed. | `idling`, `engaged` |

No activity label means "not stated", which reads as idling. At most one is present; none is also fine.

### Stream C: witness to observation (exclusive chain)

Eric's chain, one step at a time, moving forward as the PR matures:

| Label | Meaning | In Eric's vector terms |
|---|---|---|
| `witness` | The witness is owed or open: the pre-flight list. Set at the start. Comes off when `witnessed` goes on. | The empty vector: the space where something could happen. The monarch seed makes the room. |
| `witnessed` | Witnessing is done, with its record (below). Set when the PR leaves draft; `witness` comes off at the same time. | The witness turns potential into probability: the quanta can gather. |
| `observation` | The observation is being worked on (reviewing the documents and files). | The anti-vector: all the possibilities finding their probabilities. |
| `observed` | The observation is complete and on record. This is the point where *probatio* can begin. | The turn from anti-vector to vector. |

Witness record: anyone working on the PR may add a witness, and the contributors who can should do so in
their first message, comment or interaction, or soon after. One witness per contributor. If someone
witnesses more than once it is logged but counts as dilution, not as another witness. For now we only
track this in a short block in the PR body (name, stamp), and decide what to do with it once there is data.

### Stream D: reviews (stack)

| Label | Meaning |
|---|---|
| `in-review` | At least one review is running. Present if and only if some `<kind>-review` label is present. |
| `ethica-review`, `oversight-review` | That review is running. A separate label for ethica, as Eric asked. Open list; add kinds as needed. |
| `renovata-review` (later) | Flag raised when a push lands after a seal: refresh the review (the lexicon's *renovata*). |

### Stream E: kind seals (stack, permanent)

Eric's seal series. When a review of one kind completes, `<kind>-review` is removed and the matching seal is added.

| Label | Meaning |
|---|---|
| `ethica-sealed` | Ethica review complete, document on file, head commit recorded. |
| `oversight-sealed` | Oversight review complete, same. |

Name note: the maw custody log already has a `seal` entry that means something different from the custos
seal. Naming the seal labels `<kind>-sealed` keeps them apart from both. The custos word *sigillum* is
the owner's final seal there and is not reused for these.

### Later streams (named, not built)

- **Stream F: Planck beyond thirds.** Stream A already carries the thirds (1/3, 2/3, 3/3). The Planck label
  system has grown past thirds (5/3, 6/3, 7/3, which is stream G), and custos has several label streams
  already, so there may be more streams worth borrowing for the maw. A look at the custos streams for this
  is still to do; we start with thirds.
- **Stream G: the fifth third.** `probatio` (5/3), `sigillum` (6/3) and `coniunctio` (7/3), as the PR's overall
  soft, final and merge steps. Development happens in the standard Planck model; this stream belongs to the
  5th suit and runs as a separate Planck process, an inversion point, rather like the line between enlisted
  and officer. *Probatio* needs no labels of its own for its level: if possible it checks the stage label.
  Probatio at `prima`, at `underway` and at `ultima` are three kinds of probatio; they are not all needed,
  and the one at `ultima` is enough in most cases. The merge-request label of rule 4 lives here.
- **Stream I: the idle adventurer.** Eric's idea: while `idling` is on a PR, an idle adventure character
  (the idle explorer) is triggered, and launches again from time to time while the label stays, so an idling
  PR does not go stale. A schedule that reads only the label state still fits rule 1, but it is a new kind
  of trigger and needs its own design. Its output should go in one place that is updated (not a new comment
  each time), so it adds no clutter. See the idle explorer protocol in the project files.
- **Stream H: destination processes.** Some content will go on to other processes (sparklization,
  gamification, pixelization and others). The files move through those; the whole PR may too. Labels for
  the process a PR is bound for could be set by hand to start. Not needed yet.

## 4. Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft: open PR, labels prima + witness
    Draft --> Draft: engaged / idling / holding
    Draft --> ReadyForReview: leave draft (native event), witness becomes witnessed
    ReadyForReview --> Observation: observation label on
    Observation --> Review: observed, then review labels on
    Review --> Review: a kind finishes, review label off, sealed label on
    Review --> Finishing: all kinds sealed, stage becomes ultima (3/3)
    Finishing --> Merged: Eric's merge word (no label does this)
    Merged --> [*]
```

The activity stream runs through every box and is independent of the stage. A PR can be
`prima` + `engaged`, `prima` + `holding` or `ultima` + `idling`.

## 5. What each label triggers

**Phase 0 (start here, Eric's ruling): nothing. Labels only, applied by hand, and checklist boxes
ticked by hand.** Run the next two or three PRs this way and see whether the set fits before building anything.

If Phase 0 holds, the later phases are small and each needs its own approval:

| Phase | Adds | Triggered by | Does |
|---|---|---|---|
| 1 | Reconciler (one workflow) | `labeled` event | Keeps exclusive streams exclusive (one stage label, at most one activity label, one step of the witness chain). Keeps `in-review` present if and only if some `<kind>-review` label is present. Removes `<kind>-review` when `<kind>-sealed` is added. Ignores its own events. |
| 2 | Seal check (a status check, not a trigger) | PR updated | Fails when a `*-sealed` label has no matching document, or when the document records a head commit older than the PR head ("seal predates the latest push"). Reads label state each run, not just the event that fired. |
| 3 | PR body checklist | `labeled` / `ready_for_review` | Posts or refreshes a stage checklist in the PR body: pre-flight, files, review list, finishing list. |
| 4 (optional) | Document help for a seal | `<kind>-sealed` or `<kind>-review` added | See options below. |

**A seal and its document (Eric's idea).** Direct auto-commit to the PR branch has three
problems: it loops on pushes, it conflicts with whoever is working, and with the shared login it hides who
wrote what. Options:

- (a) **Check, not create.** The label requires the document; the Phase 2 check fails until it exists. The
  author writes the document from a template. The template does not exist yet. It would be added to the repo
  in the PR that builds Phase 2 (for example under `maw/labels/templates/`); this PR adds none. Eric's
  addition: the label may also post one short comment asking the contributor to create the document
  from the template and add the label when done.
- (b) **Stub as comment.** The label posts a ready-to-paste template. Eric's concern: more clutter, because
  instructions and guidance then live in comments. Not recommended.
- (c) **Auto-create.** A workflow commits an empty stub. The three problems above apply. Eric's thought: it
  could be an option on the post for basic PRs, which need little. Possible later as an opt-in, not the default.

Recommendation: (a) with the one-line request, and (c) only as an opt-in for basic PRs.

**After a seal, a push.** Flag, never remove: the seal check shows "predates the latest push", and
`renovata-review` can be raised so the review is refreshed. Eric's idea; this is consistent with it.

### Observation and the file checklist

The prima observation is split by who reads best. Claude takes the dense data: code, JSON, YAML, structured
documents. Eric takes the readable documents. Both of us review everything in the shepherd-style review that
custos has; the maw gets its own version. The checkbox list works well. Where Eric is secondary, Claude or the
reviewer ticks the box, and Eric ticks the ones he read or that got missed. Eric views every file himself.

Can this tie to GitHub's per-file **Viewed** box in the Files tab? Not directly. This is from my knowledge of
the GitHub GraphQL API and is **unverified** here, because this session cannot call GraphQL:

- Each changed file has `viewerViewedState` (viewed, unviewed, dismissed), set with `markFileAsViewed` and
  `unmarkFileAsViewed`. It is per signed-in viewer. A workflow cannot read Eric's marks, and sessions on
  the shared login cannot keep a separate one.
- A push that changes a file resets that file's mark.
- Bridge: the PR body holds a per-file checklist (task-list boxes can be read by workflows). Eric uses
  Viewed for his own reading and ticks the matching boxes by hand. Each line says who ticked it. A helper
  script run with Eric's own token could copy his Viewed marks into the body later. Not for Phase 0.

## 6. Ideas from outside (researched)

GitHub label state machines are common. What the public examples agree on:

- **Prefix or stream, exclusive within it.** Status labels with a shared prefix are standard, for example
  [Nebari's conventions](https://nebari.dev/community/maintainers/github-conventions/).
  Eric decided on plain names with stream colours instead of prefixes.
- **One writer.** One script owns the status labels so the label never contradicts the real state
  ([gc-toolkit PR 805](https://github.com/zookanalytics/gc-toolkit/pull/805)). Here: the Phase 1 reconciler.
  Eric asks whether to use an existing label-manager GitHub app, build our own, or combine them (one module
  that adds labels, one that removes, one that verifies, or one manager per stream such as the Planck stream
  and the stage stream). That is not decided; it can wait for Phase 1. The "one writer per stream" shape
  fits the research.
- **Reconcile on current state, not on the last event.** A reconciler that only runs on `labeled` lets a
  later push slip past it, so the merge gate also checks the label state itself
  ([arthexis/gway PR 1198](https://github.com/arthexis/gway/pull/1198)). Here: the Phase 2 check.
- **Remove all, then set.** A transition function removes the old state labels before applying the new one, so an
  interrupted run leaves no stale label ([Phoenix](https://arxiv.org/html/2606.20243)). Same source: ignore
  label events from the bot's own identity to avoid loops.
- **GitHub's own guard (from my knowledge, not from those pages; verify before relying on it).** Events caused
  by the default `GITHUB_TOKEN` generally do not start other workflows, which helps avoid label loops but also
  means one workflow's label change will not wake another. Plan the reconciler as one workflow.

Mine, beyond the research: keep words out of the trigger path entirely (rule 1) and make the seal a
*check* rather than an action (rule 3). Those two remove the misfire class that custos has. Eric adds that a
runic code lexeme system could one day serve as triggers, and would be very unlikely to misfire.

### Where does content originate?

Eric asked for my read. The PR is a kind of "-ization" step, the isolation transformer (sphincter) where
files meet and are packaged to join main, but it is only part of the current process, not all of it. My
suggestion, unconfirmed: content *made inside* the PR has its origin in the PR; content *attached* to it keeps
the attached file as its origin version from the repo's point of view. That is a custody question to settle
with the custody log, and it is not decided here.

## 7. Latin names: proposals

Checked against `Eaprime1/lexicon` `lexemes.json` (48 entries) and `custos/docs/latin-workflow-glossary.md`.
Some of these words already exist as lexemes; the "Existing lexeme" column says which. The "New proposal"
column holds words that are in neither place. These are proposals for the lexicon's `proposals/` route; the
maw uses plain English until the owner accepts a word.

| Working name | Existing lexeme | New proposal | Note |
|---|---|---|---|
| `prima`, `ultima` | both live, same meaning | none | no change needed |
| `holding` | **`sustine`** (hold back) is a live reserved action that sets nothing yet | reuse as the label | Eric wants the sense of being held and protected, not waiting around; adopting the word for a label is a lexicon decision |
| `engaged` | none | `agens` (doing) or `operans` (at work) | proposal only, unconfirmed |
| `idling` | none | `quiescens` (resting) or `otiosus` (at leisure) | proposal only, unconfirmed |
| `witness`, `witnessed` | none; custos has a `witnessed` label and a witness workflow | none | the maw witness is its own thing, keep the name |
| `observation`, `observed` | `observatio` is a words-only lexeme (the record) | maybe `observatum` | an earlier draft word from Eric's notes; unconfirmed |
| the middle (2/3) | none | `media` (suggested by a reviewer bot) or another; working name `underway` | Eric: the place where stuff is happening, serious play; name open, question 1 |
| ready-for-merge label | `coniunctio` is the merge call and stays the owner's | a "ready for" form with *coniunctio*, to find | Eric: "request" blurs with merge, "ready for" is closer; open, question 2 |
| `<kind>-sealed` | `sigillum` is the custos seal word | none | deliberately not reused |

Latin glosses above are my own reading, not checked with a Latin source. Labels can be renamed later on
GitHub and PRs keep them, so starting in English costs nothing.

## 8. Decided, and open questions

**Decided by Eric (2026-12-15):**
- Plain names with stream colours (the prefix question is closed).
- This lives in the maw (`maw/labels/`), not in the lexicon, for now.
- Phase 0 first, by hand; checklist boxes ticked by hand, no helper script yet.
- `holding` always has a known purpose.
- Review and ethica are separate labels.
- Post-seal push flags the review (`renovata-review`); it does not remove the seal.
- Witness chain: `witness` comes off and `witnessed` goes on when the PR leaves draft.
- Seal document: option (a) with one request comment, and (c) as an opt-in for basic PRs.
- Stage spectrum: the Planck thirds, `prima` 1/3, a middle 2/3, `ultima` 3/3.
- Probatio kinds follow the stage label (prima, middle, ultima); the one at `ultima` is usually enough.
- Label manager: decide at Phase 1 (existing app, our own, or a mix).
- Origin documents carry the ankh symbol: it marks our system's origin, not necessarily the original.

**Open:**
1. **The middle stage's name** (2/3). `underway` is a working name; Latin candidate `media`. Eric's description:
   the place where stuff is happening, serious play, existence in progress.
2. **The ready-for-merge label's name.** "Ready for" is closer than "request". A plain name such as
   `ready-for-merge`, and a Latin form with *coniunctio*.
3. **Ankh in practice.** Where does the ankh go: on the first document in a PR that carries the content, in its
   header or in the custody entry? And my section 6 suggestion (content made in the PR originates in the PR;
   attached files keep their own origin) is still unanswered on its own.
4. **The idle adventurer.** Stream I: first as a hand-run idea, and which character to start with? The idle
   explorer protocol exists in the project files (Liminal Dwell State, Idle Explorers); I read it only in part,
   so "idling" here follows the clutch wording and may need reconciling with it.

## 9. Not done

- No labels created, no workflow added, no setting changed. The existing repo labels were not touched.
- The custos workflows were read, not run.
- The idle-explorer protocol in the project files was only skimmed (its opening), not studied.
- The GitHub Viewed behaviour in section 5 is from memory and was not tested.
