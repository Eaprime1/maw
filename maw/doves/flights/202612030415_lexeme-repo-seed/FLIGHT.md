# FLIGHT: lexeme-repo-seed (first flight)

prima-clock: 202612030415 (system stamp, UTC)
state: briefed
Tags: [stated] Eric · [proposed] Navigo · [observed] verified · [unknown]

Goal [stated]: stand up a small one-concept repo whose master holds the Latin
lexeme system, to be plain-cloned into other repos (avoids drift, leaves room
for creative additions). Three legs, three doves.

## Leg 1: fetch dove (fill in on return)

- bird: PSITTACUS-001 (bound to the seed document) · badge: dove (Eric hand-carries) · job: fetch
- Mission: bring the lexeme repo plan into the open.
- Source: the Claude Duet carbonite Eric has in his downloads (the repo plan / repo guide). Eric attaches or pastes it into the launching conversation. [stated]
- Expected leaf: `maw/working/<prima-clock>_lexeme-repo-plan/` as an arrival: the plan unedited, plus a witness `.md` copy if the source is not Markdown, an `ARRIVAL.md` record, and one append-only entry in `maw/registry/custody_log.md` in the same commit (`maw/ARRIVAL.md`).
- Launch: the conversation where Eric attaches the file.
- Open [unknown]: the file's name and whether the content has changed since the Gemini copy.

Note [observed]: the lexeme *content* already exists in custos
(`docs/latin-lexemes.txt` quick reference, `docs/latin-workflow-v2.md`, skill
`latin-workflow`). The repo plan decides what moves into the new master.

## Leg 2: fill dove

- bird: PSITTACUS-001 · badge: dove (in-browser Navigo; Eric presses create) · job: fill
- Mission: in-browser Navigo uses the repo guide to fill the new-repo request page.
- Source: the leg 1 leaf (the repo guide) and the brief below.
- Expected leaf: a filled request (screenshot or pasted text) *not yet submitted*. Eric presses create. Nothing is created without Eric's go. [stated]

Draft request values [proposed]; Eric overrides any of them:

| Field | Draft |
| --- | --- |
| Name | **left to Copilot** [stated 2026-12-03]: it names and creates the repo during the build, and Eric adapts it if that does not work. `verba`, `glossarium` and `vocabularium` are names for the *seed document*, not the repo title. Eric approved **verbum** on 2026-12-09 [stated]; Navigo reads it as the seed document's word, so the repo name is still Copilot's unless Eric says otherwise |
| One line | The master of the Latin lexeme system: plain-cloned into other repos, never forked apart. |
| Visibility | public (custos already is); no personal data in it |
| Template | plain, or the `repo_template_prima` skill's template if the guide says so [unknown] |
| Seed files | whatever leg 1 returns, plus `docs/latin-lexemes.txt` and `docs/latin-workflow-v2.md` copied from custos as witness copies |
| Clone rule | clones track the master; local additions go in a marked `local/` folder so the master can be re-pulled without conflict |
| Drift check | one script that diffs a clone against the master and lists differences (the "differences recorded" rule for returning carbonites) |

## Leg 3: build dove (GitHub Copilot)

- bird: PSITTACUS-001 · badge: none (Copilot builds) · job: build
- Mission: Copilot builds the repo from the filled request, including the entrance page.
- Expected leaf: the repo with a `domus` entrance page published (GitHub Pages).

A working **draft** of this page is in `domus-draft/index.html` (static, no external files, phone-safe). It is a starting point for Copilot, which may replace it. Approved by Eric as that starting point on 2026-12-09 [stated].

### Entrance page brief: "latin lexeme, new home, a type of domus" [proposed]

- One static page (`index.html`), no build step, readable on a phone.
- Reads as a **house**: a threshold ("limen"), then rooms. Rooms = the lexeme system's parts: the words (reference sheet), how to call them (workflow), how to add a word (the wiki dove path), and where clones live.
- A single image at the top: a doorway with a lit window and a dove on the lintel, so the home and the dove mission are visibly one family. Eric can supply an image; otherwise Copilot makes a simple SVG.
- A **gateway** box (published pages are gateways [stated 2026-11-30]): the visitor types or pastes a candidate word or note (generous cap, about 50,000 characters), the page formats it into the lexeme-note shape, and the visitor submits it as an issue at the maw repo. The page stores nothing itself.
- A line that says the word list is a master and copies should be cloned, not edited in place.

## Observed 2026-12-12: the lexicon repo already exists

Read-only look at `Eaprime1/lexicon` (public) at commit `67ac5c7` [observed]:

- Commits are by Eric Pace. One merged pull request (#2, `seed/custos-origin`).
- `README.md` is two lines: "lexicon" and "lexeme domus".
- `seed/custos/` holds read-only copies from custos `main` at `9be35f4` (the lexeme quick reference, the glossary, the v2 workflow, the conversation seed, `cue-parser.js`, the `latin-workflow` skill and the Signum material). Its `SOURCE.md` is stamped 202612090427 Pacific.
- `.github/copilot-instructions.md` is a draft carbonite (202612090411 Pacific). It names the repo "the single master" of the Latin workflow vocabulary, names **verba** as its keeper archetype, and plans a `lexemes.json` master, a schema, `docs/`, `proposals/` and `scripts/`.
- **Not there yet:** `lexemes.json`, the schema, `docs/`, `proposals/`, `scripts/`, and any domus entrance page.

What this means for the legs [proposed reading, unconfirmed]:

- The repo name is `lexicon`; leg 3's "Copilot names it" turned out to be Eric's own choice or a result I cannot see. I do not know whether the Claude Duet repo plan file (leg 1) was used.
- The `domus-draft/` page in this flight is unused so far. It could go into lexicon as a single `index.html` with GitHub Pages; that is a change in Eric's repo and is left for him or Copilot.
- The flight's `state:` stays `briefed`; moving it is Eric's call.

## Bird and drop-off [stated 2026-12-03]

- **Bird:** PSITTACUS-001 (🦜), bound to the lexeme repo seed document. See `../../flock.md` and `../../roost/psittacus-001.md`.
- **Drop-off:** the Latin lexeme expert channel in Claude Duet. Eric drops the seed document there and works on it later. A way to park the flight, not an end.
- **Who creates the repo:** GitHub Copilot, as part of leg 3. Navigo creates nothing.

## Source note: Probatio et Sigillum

Eric attached a seed document (Probatio et Sigillum: The Sealed Package Flow,
2 Dec 2026) as an aethereal copy; the origin stays at its source. It supplies
repo-name candidates, a Copilot instructions draft, and a first mission for the
new repo: a terminal quick reference (`lex`) read straight from a master word
file, in four PRs [observed]. That is a natural leg 4 after the repo exists
(a **build** dove, or a raven). The seal words are Eric's to rule, so nothing
here depends on them yet.

## Dove 0 (the first test): wiki dove [proposed]

**On hold** [stated 2026-12-09]: Eric noted to hold this until the content has reached custos. Nothing here is sent until he says.

While leg 1 waits on Eric's file, send a small **wiki** dove right now as the
proving run: write one lexeme development page for *columba* (the dove
itself) using a Wikipedia source, in the custos lexeme-note shape. It needs
nothing from Eric but a yes, returns one file, and tests the evaluate-and-branch
step end to end. Likely branch: olive.

## Needs Eric

1. The repo plan file (attach or paste) for leg 1.
2. Yes or no to the wiki dove (dove 0) as the proving run.
3. Which branch names stay (see `../../branches.md`).
4. Nothing about the repo name now: Copilot proposes it in the build.
