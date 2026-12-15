# Maw PR label workflow (design proposal)

**Status:** DRAFT proposal for Eric. Nothing in this document is installed. No labels, workflows or
settings were created on GitHub. Every label below is a proposal until Eric approves it.
**Stamp:** 202612150229 UTC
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
   draft. It does not need to read a comment. This is the answer to the known custos misfires, where the cue
   recorder and the seal gate read bare words and `@claude` plus `ultima probatio` anywhere can fire the
   final seal. A label cannot be typed by accident in prose, quoted, or posted by a bot reply  

   ^^^eaprime1 note adapt my notes in .. they do not need to stay in the document unless there something significant  (once I finish this it will be in the .git i believe ..  so it only needs to stay if it makes sense and can be adapted as needed-  yes.   this means probatio .. would look to the label for the type of probatio.. soft vs final vs in the middle review.   and eliminates needing to assign someone every time.. in every comment.   this will reduce clutter, and saturation and less typing for me.   being buried in the .git is plenty.   
     
3. **One axis, one label.** Labels belong to an axis. Inside an exclusive axis exactly one label is
   present. A single reconciler (later) removes the others. Outside the exclusive axes labels stack.

   ^^^eaprime1 note - hmmm...look at the custos labels because there are several different different streams in the label system  for using the labels as the path markers kinda..  adding our Planck system concepts as stream set..  it has grown... to include 5/3, 6/3, 7/3 .   we can start with thirds   1/3, 2/3, 3/3  to start but the way it is setup is to help manage automated also.   the 5th is concept that contains all the suits beyond the first set.  the 5th third, 5th dimension, 5th suit,  possibly others
   and the other label systems we have built might have some other streams that would be useful for maw.
   
5. **Labels state, documents prove.** A label never counts as the evidence. A seal label with no
   document behind it is a failed check, not a seal.
6. **A label never merges.** Merge stays Eric's word (the custos *coniunctio* rule, kept).

^^^eaprime1 note - yes I agree.   though adding a label that is applied after all reviews and things are green ... ready to merge type...  or request label  and merge label...   request merge maybe?   From the PR perspective  it would be like a need signal...  latin that holds the request need appropriate expression of need.

7. **Same login, no actor test.** Claude sessions act under the `Eaprime1` login, so a workflow cannot tell
   Eric's click from a session's. So no label may do anything destructive or irreversible. Worst case
   of a wrong label is a wrong badge that a check flags.

   ^^^eaprime1 note...  I miss click stuff frequently  so I agree ...
   
8. **Native drafts are the draft state.** Leaving draft is the GitHub `ready_for_review` event, not a label.

^^^eaprime1 - note  I agree and this would would be a good point to mark the the change from witnessing (to witnessed) and move to observation label meaning it is being worked on ...  (to observed when it is time for probatio (5/3) and sigillum (6/3) and coniunctio (7/3)...5th third  becomes a separate planck process that happens ... so all the development happens in the standard planck model and the rest is in the 5th suit of the standard planck.  It happens within the planck process (this would inversion point..  a little bit like the difference between enlisted military vs officer ..  

9. **Latin only after a lexicon check.** Working names are plain English. Latin names are proposals
   and go to `Eaprime1/lexicon` as proposals first (section 7).

   ^^^eaprime1 note -  that is what the bobbles (based on roberts rules of order) will eventually catch.   we can create a proposal once setup with the plain english and the latin lexeme   we propose.   at this point lexicon has not decided on all of them... so this would the first on for the lexicon to review...   

## 3. The label set

Colours are by axis so a PR list reads at a glance. Names are working names.

### Axis A: stage (exclusive)

| Label | Meaning | Applied |
|---|---|---|
| `prima` | First stage. Pre-flight before leaving draft: get ready, subscribe, witness. Then Eric's first review of the documents. | Opening a PR. A `prima` label already exists in the repo, so this reuses it. |
| `ultima` | Finishing stage. No new scope. Close loose ends, final review, seal, then Eric's merge word. | By Eric when it is time to finish. Replaces `prima`. |

Lexicon check: `prima` and `ultima` are live modifiers in `lexemes.json` (orient only / final stage, no new
scope, not itself a merge). The label meanings match them, no conflict.

^^^eaprime1 note    we need something for the inbetween prima and ultima...   this lines up for the alpha and omega relationship spectrum.   prima, spectrum between, ultima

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

  ^^^good idea...  it might need to trigger a comment Loke please create.. this document using this template and mark or add label when done..  

  
- (b) **Stub as comment.** The label posts a ready-to-paste document template as a PR comment. Nothing is committed.

^^^eaprime1 this make things more cluttered feelling..  location of instruction and guidance and other...

- (c) **Auto-commit stub.** Workflow commits an empty stub to the branch. Works, but the three problems above apply.

  ^^^eaprime1  auto method might be a good option...  for basic PR's we don't need much...   so the post could have an option for auto create.. 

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

  ^^^eaprime1 note  we have label manager github app...  or we can get one??  or is better to make our own?   or likely a combo of both...hmmm..  one that adds labels, one that removes labels, one that verifies labels...(or one with different modules and perspectives...   hmmm  or a manager for each stream of labels... so as a planck stream of labele, stage stream,   and because some of our content is going to go to other processes... we need labels (possibly for the process they are destine to go through.. sparklization, gamification (fluid stiil),  pixelization and others..    we don't need it yet.. but we will. the files are what move the way we process each will vary some, most likely, and the entire PR  could be part of the process...  probably set this manually to start ...    hmmm..  or ummm...   what kinda of ization type process are we doing currently with our working PR's and branches...   we are in a manner getting the content ready github repo.. we are taking multiple different things like files and other and bringing them together.. into a package that will integrate or merge with the main...   once content is in the .git it is essentially a thing.   The file custody hmmm...  some content is created as part of process in a manner it is in the PR...  so the literal origin would be in the PR (your thoughts?),  some stuff is attached and that content the file we attached would be origin version (from our repo perspective)...the PR is the isolation transformer (sphincter)...  the PR process is a type of ization...  process.     However, I do not think it is what we are doing currently...  the PR is portion of our current process but not all of it.  

  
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

^^^eaprime1 note - yes. (I think creating later a runic code lexeme system..  that could be triggers and would be very unlikely to cause misfires)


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

   ^^^eaprime1 note - the witness relates the empty vector... the monarch seed creates the possibility or the space in which something could happen potential empty vector.   the witness changes the possibility or potential to a probability of the empty vector space that the quanta (sparkles and such) can gather..   the observation .. the sniff of runyatr creates the anti-vector (all the possibilities finding their probabilities)..   the transition to vector is part of anti vector (sniff of runyatr draws in and at the point the polar switch will happen from anti-vector to vector.      

   
   done; `observed` = review done. Another: `witness` stays on as a record.
2. **Is `in-review` needed** on top of the per-kind `-review` labels, or is `ethica-review` enough alone?

^^^eaprime1  review as label and ethica separate label.

3. **Seal and documents:** options (a), (b) or (c) in section 5? Recommendation (a).
4. **Does a push after a seal remove the seal,** or only flag it stale? Recommendation: flag stale, never remove.

   ^^^eaorime1 it could flag renovata review?
   
6. **Prefixes or plain names?** Plain names read like lexemes. Prefixes (`stage:`, `activity:`) make the axes
   obvious in the label picker. Recommendation: plain names with axis colours.

   ^^^eaprime1   that works the plain names and axis colors... changing colors might make some of our ideas better also..
   
8. **Does `holding` need a reason?** Recommendation: the PR body says what it waits on; the label does not.
^^^eaprime1  holding without known purpose would relate across to real issues..  being left on hold,  forgotten on hold..   being still momentum would require knowing what it is waiting for...  the latin should have holding in the aspect of protecting, like being held ..  not like sitting around waiting or hopping something happens

9. 
10. **Where does this live when it settles:** `maw/labels/` here, or `Eaprime1/lexicon` as the shared vocabulary
   with the maw only holding the workflow?   

   ^^^eaprimee1 the maw..  
   
11. **First trial:** run Phase 0 on the next two or three PRs by hand, then decide on Phase 1?

    ^^^eaprime1 yes

## 9. Not done

- No labels created, no workflow added, no setting changed. The existing repo labels were not touched.
- The custos workflows were read, not run.
- The idle-explorer protocol in the project files was not re-read for this; "idling" here follows Eric's
  clutch wording, and the two may need reconciling.
