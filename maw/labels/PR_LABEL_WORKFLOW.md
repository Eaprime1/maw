# Maw PR label workflow (design proposal)

**Status:** DRAFT proposal for Eric. Nothing in this document is installed. No labels, workflows or
settings were created on GitHub. Every label below is a proposal until Eric approves it.
**Stamp:** 202612150240 UTC
**Raised by:** Eric, 2026-12-15 (fielding ideas, not final).
**Rule of the house:** the maw is sovereign. It reads custos and the lexicon to learn what exists,
and copies neither.

## 1. What this is for

Right now every PR in the maw is Eric's and Claude's own work, so the heavy custos intake (navigo
check-ins, oversight observers, cue recording) is more than the maw needs. The maw does want the same
*kinds* of marks that custos has: a witness, an observation, review, a seal. This proposal builds
those marks from the maw's side: **labels carry the state, documents carry the evidence, and
nothing reads free text.**

## 2. Design rules

1. **Labels are the only trigger.** A workflow may react to a label being applied or a PR leaving
   draft. It never reads a comment. This is the answer to the known custos misfires, where the cue
   recorder and the seal gate read bare words and `@claude` plus `ultima probatio` anywhere can fire the
   final seal. A label cannot be typed by accident in prose, quoted, or posted by a bot reply.
2. **One axis, one label.** Labels belong to an axis. Inside an exclusive axis exactly one label is
   present. A single reconciler (later) removes the others. Outside the exclusive axes labels stack.
3. **Labels state, documents prove.** A label never counts as the evidence. A seal label with no
   document behind it is a failed check, not a seal.
4. **A label never merges.** Merge stays Eric's word (the custos *coniunctio* rule, kept).
5. **Same login, no actor test.** Claude sessions act under the `Eaprime1` login, so a workflow cannot tell
   Eric's click from a session's. So no label may do anything destructive or irreversible. Worst case
   of a wrong label is a wrong badge that a check flags.
6. **Native drafts are the draft state.** Leaving draft is the GitHub `ready_for_review` event, not a label.
7. **Latin only after a lexicon check.** Working names are plain English. Latin names are proposals
   and go to `Eaprime1/lexicon` as proposals first (section 7).

## 3. The label set

Colours are by axis so a PR list reads at a glance. Names are working names.

### Axis A: stage (exclusive)

| Label | Meaning | Applied |
|---|---|---|
| `prima` | First stage. Pre-flight before leaving draft: get ready, subscribe, witness. Then Eric's first review of the documents. | Opening a PR. A `prima` label already exists in the repo, so this reuses it. |
| `ultima` | Finishing stage. No new scope. Close loose ends, final review, seal, then Eric's merge word. | By Eric when it is time to finish. Replaces `prima`. |

Lexicon check: `prima` and `ultima` are live modifiers in `lexemes.json` (orient only / final stage, no new
scope, not itself a merge). The label meanings match them, no conflict.

### Axis B: activity (exclusive)

Eric's idea: the engine metaphor. *Engaged* is clutch out, *idling* is clutch in, *holding* is waiting.

| Label | Meaning | Moves to |
|---|---|---|
| `engaged` | Actively working. Many changes, or work that will take a while. The PR may change under you. | `idling`, `holding` |
| `idling` | Clutch in. Nothing running, can re-engage at will or as needed. This is the resting default. | `engaged`, `holding` |
| `holding` | Waiting on something outside the PR: a decision, another PR, a dependency, Eric's answer. The label description says on what. | `idling`, `engaged` |

No activity label means "not stated", which reads as idling. Do not require one.

### Axis C: marks (stack, not exclusive)

| Label | Meaning |
|---|---|
| `witness` | The prima witness is owed or open: Eric's pre-flight list (see section 5). |
| `observed` | Eric has reviewed the documents and the observation is on record. |

See open question 1: whether `witness` means "to do" or "done".

### Axis D: reviews (stack)

One generic label plus one per review kind, so any number of reviews can be open together.

| Label | Meaning |
|---|---|
| `in-review` | At least one review is running. Removed when the last one finishes. |
| `ethica-review`, `oversight-review` | That review is running. Open list; add kinds as needed. |

### Axis E: seals (stack, permanent)

Eric's seal series. When a review of one kind completes, `<kind>-review` is removed and the matching seal is added.

| Label | Meaning |
|---|---|
| `ethica-sealed` | Ethica review complete, document on file, head commit recorded. |
| `oversight-sealed` | Oversight review complete, same. |

Name note: the maw custody log already has a `seal` entry that means something different from the custos
seal. Naming the seal labels `<kind>-sealed` keeps them apart from both. The custos word *sigillum* is
the owner's final seal there and is deliberately not reused.

**Total:** 2 + 3 + 2 + 3 + 2 = 12 labels to start, and each new review kind adds two.

## 4. Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft: open PR, label prima + witness
    Draft --> Draft: engaged / idling / holding
    Draft --> ReadyForReview: Eric leaves draft (native event)
    ReadyForReview --> Review: add ethica-review, oversight-review, in-review
    Review --> Review: kind finishes, review label off, sealed label on
    Review --> Finishing: all kinds sealed, Eric swaps prima to ultima
    Finishing --> Merged: Eric's merge word (no label does this)
    Merged --> [*]
```

The activity axis runs through every box and is independent of the stage. A PR can be
`prima` + `engaged`, `prima` + `holding` or `ultima` + `idling`.

## 5. What each label triggers

**Phase 0 (recommended start): nothing. Labels only, applied by hand.** Run a few PRs like this to see whether
the set fits before building anything.

If Phase 0 holds, the later phases are small and each needs its own approval:

| Phase | Adds | Triggered by | Does |
|---|---|---|---|
| 1 | Reconciler (one workflow) | `labeled` event | Keeps exclusive axes exclusive (`prima` off when `ultima` on, one activity label). Removes `<kind>-review` when `<kind>-sealed` is added, and `in-review` when none is left. Ignores its own events. |
| 2 | Seal check (a status check, not a trigger) | PR updated | Fails when a `*-sealed` label has no matching document, or when the document records a head commit older than the PR head ("seal predates the latest push"). Reads label state each run, not just the event that fired. |
| 3 | PR body checklist | `labeled` / `ready_for_review` | Posts or refreshes a stage checklist in the PR body: prima pre-flight, review list, finishing list. |
| 4 (optional) | Document stub for a seal | `<kind>-sealed` added | See options below. |

**The seal creating a document (Eric's idea).** Direct auto-commit to the PR branch has three
problems: it loops on pushes, it conflicts with whoever is working, and with the shared login it hides who
wrote what. Options, in order of preference:

- (a) **Check, not create.** The label requires the document; the Phase 2 check fails until it exists. No
  automation writes. The author writes the document from a template in `maw/labels/templates/`.
- (b) **Stub as comment.** The label posts a ready-to-paste document template as a PR comment. Nothing is committed.
- (c) **Auto-commit stub.** Workflow commits an empty stub to the branch. Works, but the three problems above apply.

Recommendation: (a), possibly with (b).

**Prima witness pre-flight.** Documented once in the PR body checklist, not as separate labels: get the
PR ready, subscribe to it, record who is witnessing. `observed` is added when Eric has reviewed the documents.

## 6. Ideas from outside (researched)

GitHub label state machines are common. What the public examples agree on:

- **Prefix or axis, exclusive within it.** Status labels with a shared prefix are standard, for example
  [Nebari's conventions](https://nebari.dev/community/maintainers/github-conventions/).
  Open question 5 asks whether the maw wants prefixes.
- **One writer.** One script owns the status labels so the label never contradicts the real state
  ([gc-toolkit PR 805](https://github.com/zookanalytics/gc-toolkit/pull/805)). Here: the Phase 1 reconciler.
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
*check* rather than an action (rule 3). Those two remove the misfire class that custos has.

## 7. Latin names: proposals

Checked against `Eaprime1/lexicon` `lexemes.json` (48 entries) and `custos/docs/latin-workflow-glossary.md`.
Nothing here is in the lexicon. These are proposals for the lexicon's `proposals/` route; the maw uses plain
English until the owner accepts a word.

| Working name | Existing lexeme to reuse | New proposal | Note |
|---|---|---|---|
| `prima`, `ultima` | both live, same meaning | none | no change needed |
| `holding` | **`sustine`** (hold back) is a live reserved action that sets nothing yet | reuse as the label | best fit; adopting it as a label is a lexicon decision |
| `engaged` | none | `agens` (doing) or `operans` (at work) | proposal only, unconfirmed |
| `idling` | none | `quiescens` (resting) or `otiosus` (at leisure) | proposal only, unconfirmed |
| `witness` | custos has `witnessed` label and a witness workflow; no lexeme | none | maw `witness` is a separate maw thing, keep the name |
| `observed` | `observatio` is a words-only lexeme (the record) | maybe `observatum` | Eric's own earlier draft word, per project notes; unconfirmed |
| `<kind>-sealed` | `sigillum` is the custos seal word | none | deliberately not reused |

Latin glosses above are my own reading, not checked with a Latin source. Labels can be renamed later on
GitHub and PRs keep them, so starting in English costs nothing.

## 8. Open questions for Eric

1. **`witness`: to do or done?** You add it at the start, which reads as "witness owed". Then does
   `observed` mean the witness is done, or only your document review? One option: `witness` = owed, remove when
   done; `observed` = review done. Another: `witness` stays on as a record.
2. **Is `in-review` needed** on top of the per-kind `-review` labels, or is `ethica-review` enough alone?
3. **Seal and documents:** options (a), (b) or (c) in section 5? Recommendation (a).
4. **Does a push after a seal remove the seal,** or only flag it stale? Recommendation: flag stale, never remove.
5. **Prefixes or plain names?** Plain names read like lexemes. Prefixes (`stage:`, `activity:`) make the axes
   obvious in the label picker. Recommendation: plain names with axis colours.
6. **Does `holding` need a reason?** Recommendation: the PR body says what it waits on; the label does not.
7. **Where does this live when it settles:** `maw/labels/` here, or `Eaprime1/lexicon` as the shared vocabulary
   with the maw only holding the workflow?
8. **First trial:** run Phase 0 on the next two or three PRs by hand, then decide on Phase 1?

## 9. Not done

- No labels created, no workflow added, no setting changed. The existing repo labels were not touched.
- The custos workflows were read, not run.
- The idle-explorer protocol in the project files was not re-read for this; "idling" here follows Eric's
  clutch wording, and the two may need reconciling.
