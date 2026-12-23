# maw workflow set: draft

Stamp 202612220055 (Pacific) · Club (working) · 1/3 plank · for Eaprime1/maw
Spec: ../202612090050_maw-workflows_review_club-1-3.md (Eric's picks). Patterns carried from custos `.github/scripts/cue-parser.js` and `probatio-label.yml`.
Nothing here is on GitHub. No branch, push, label, workflow or PR was made.

## Files (paths mirror the repo)

| File | What it does |
|---|---|
| `.github/maw-labels.yml` | The one label list: 5 `process:*` + intake, process:unsorted, dry-run, processed, held, needs-eric |
| `.github/workflows/labels-sync.yml` | Reads only maw-labels.yml. Push = dry run report. Manual run with apply=true (owner) creates/updates. Never deletes |
| `.github/ISSUE_TEMPLATE/intake.yml` | Intake form: content, source, optional process note. Sets intake + process:unsorted |
| `.github/workflows/intake-receive.yml` | PR adding files in `intake/`: stamp comment + labels. Owner's intake issue: copies text to `intake/<stamp>_issue-<n>.md` on a new branch, opens a draft PR. Key-looking text gets `needs-eric` (issue text is then not copied) |
| `.github/workflows/process-route.yml` | Adding a `process:*` label by hand = dry run: copies built in the runner, uploaded as an artifact, `dry-run` label. Real run only after the seal: one commit of copies to `carbonite/<stamp>_<process>/` on the PR branch, `processed` label. Never deletes, never overwrites, sources stay in intake/ |
| `.github/workflows/latin-cue.yml` | `^^^probatio` soft seal on the head commit; `^^^sigillum` seal (needs probatio on same head, no `held`), then asks process-route for the real run; `^^^renovata` new dry run; `^^^sustine` as a review comment on a file line holds that file until the thread is resolved. One living record comment. Never merges |
| `.github/workflows/checks.yml` | YAML/JSON parse, actionlint, script tests |
| `.github/scripts/*.js` | All logic (small yml, testable scripts). `maw-cue.js` = parser |
| `.github/scripts/tests/maw.test.js` | 19 tests |
| `carbonite/README.md` | Folder stub (intake/ already exists; its README.md and dotfiles are not routed) |

Cue grammar: `^^^` + trigger, no space, start of a line; optional plain name last (`^^^probatio claude`), no @. Owner only, no bots, no Claude Code footer, nothing inside code or `>` quotes. Anything else is refused with a reason in the record.

## Checked here
- 19/19 script tests pass (`node --test .github/scripts/tests/*.test.js`, Node 22)
- All YAML parses; all scripts pass `node --check`
- actionlint 1.7.7: no findings

## Untested (needs the repo)
- Anything that calls GitHub: labels, comments, workflow_dispatch from the workflow token, GraphQL review-thread lookup, push to the PR branch, artifact upload
- `yq` on the runner (preinstalled on ubuntu-latest, not checked)
- Issue intake needs the repo setting "Allow GitHub Actions to create and approve pull requests"
- Commits and PRs made by the workflow token do not start other workflows (checks won't rerun on the carbonite commit)
- Process modules are placeholders: each copies the file unchanged and writes a `.carbonite.json` note

## Open for Eric
1. Branch name (suggest `maw/workflows-v1` or `maw/workflows-202612220055`)
2. ~~Stamp zone~~: UTC (Eric's pick 202612230653 UTC), same as tools/stamp.sh
3. Seal needs a `^^^probatio` on the same head first: keep?
4. `process:unsorted` stays on when a process label is added: or should it come off?
5. `^^^sustine` as a review line comment, lifted by resolving the thread: fits?
6. Direct pushes to main in `intake/` are not handled (drops come by branch + PR)
7. The existing `minimize-ecc-comments.yml` in maw is left alone
