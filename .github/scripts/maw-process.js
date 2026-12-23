// maw process routing. Draft 202612220055 (Pacific).
//
// gate(): decides whether a run may go, which files and which modules. Runs in github-script.
// build(): writes the carbonite copies into a checked-out PR. Runs with plain node:
//   node maw-process.js build <plan.json> <workdir>
//
// Rules carried: nothing deleted, never overwrite, dry run first, real run only after
// Eric's ^^^sigillum on the current head, never while `held` is on, and never for a file
// held by an open ^^^sustine review thread. Sources in intake/ stay where they are:
// the carbonite folder gets copies.

const fs = require('fs');
const path = require('path');
const C = require('./maw-common.js');

const INTAKE = 'intake/';

// The modules are placeholders for now: each copies the file unchanged and writes a
// sidecar note. The real sparklization etc. go here when Eric defines them.
const placeholder = (name) => (buf) => ({ content: buf, module: `${name} (placeholder: copy unchanged)` });
const MODULES = {
  sparklization: placeholder('sparklization'),
  fractalization: placeholder('fractalization'),
  carbonization: placeholder('carbonization'),
  nullification: placeholder('nullification'),
  pixelization: placeholder('pixelization'),
};

// Pure: which files go where.
function plan({ files, processes, stamp, heldPaths }) {
  const held = new Set(heldPaths || []);
  const intake = files.filter(C.isIntakeFile);
  const items = [];
  const skipped = [];
  const unknown = processes.filter((p) => !MODULES[p]);
  for (const f of intake) {
    if (held.has(f.filename)) { skipped.push({ file: f.filename, why: 'held by ^^^sustine' }); continue; }
    for (const p of processes.filter((x) => MODULES[x])) {
      const rel = f.filename.slice(INTAKE.length);
      items.push({ source: f.filename, process: p, target: `carbonite/${stamp}_${p}/${rel}` });
    }
  }
  return { items, skipped, unknown };
}

// Paths held by open ^^^sustine threads. A hold lifts when its review thread is resolved.
async function heldPaths(github, owner, repo, number, state) {
  const holds = state.entries.filter((e) => e.trigger === 'sustine' && e.result === 'ok' && e.hold);
  if (!holds.length) return [];
  const q = `query($o:String!,$r:String!,$n:Int!){repository(owner:$o,name:$r){pullRequest(number:$n){
    reviewThreads(first:100){nodes{isResolved comments(first:50){nodes{databaseId}}}}}}}`;
  const res = await github.graphql(q, { o: owner, r: repo, n: number });
  const threads = res.repository.pullRequest.reviewThreads.nodes;
  const open = new Set();
  for (const h of holds) {
    const t = threads.find((th) => th.comments.nodes.some((c) => c.databaseId === h.hold.comment_id));
    if (!t || !t.isResolved) open.add(h.hold.path); // fail closed: thread not found = still held
  }
  return [...open];
}

async function gate({ github, context, core }) {
  const { owner, repo } = context.repo;
  const fromLabel = context.eventName === 'pull_request';
  const number = fromLabel ? context.payload.pull_request.number : Number(context.payload.inputs.pr);
  const mode = fromLabel ? 'dry' : context.payload.inputs.mode;
  const stop = (why) => { core.notice(`no run: ${why}`); core.setOutput('go', 'false'); };

  const { data: pr } = await github.rest.pulls.get({ owner, repo, pull_number: number });
  if (pr.head.repo?.full_name !== `${owner}/${repo}`) return stop('PR from a fork');
  if (pr.state !== 'open') return stop('PR not open');
  const processes = C.processNames(pr.labels);
  if (!processes.length) return stop('no process:* label');

  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: number, per_page: 100 });
  const { state } = C.readState(comments);
  if (mode === 'real') {
    if (C.hasLabel(pr.labels, 'held')) return stop('PR carries `held`');
    if (!C.onHead(state, 'sigillum', pr.head.sha)) return stop('no ^^^sigillum on the current head');
  } else if (mode !== 'dry') return stop(`unknown mode ${mode}`);

  const files = await github.paginate(github.rest.pulls.listFiles, { owner, repo, pull_number: number, per_page: 100 });
  const held = await heldPaths(github, owner, repo, number, state);
  const stamp = C.stamp(new Date(), process.env.MAW_STAMP_TZ);
  const p = plan({ files, processes, stamp, heldPaths: held });
  if (!p.items.length) return stop('no intake/ files to route');

  const out = { pr: number, mode, stamp, headRef: pr.head.ref, headSha: pr.head.sha, ...p };
  fs.writeFileSync(path.join(process.env.RUNNER_TEMP || '.', 'maw-plan.json'), JSON.stringify(out, null, 2));
  core.setOutput('go', 'true');
  core.setOutput('mode', mode);
  core.setOutput('pr', String(number));
  core.setOutput('head_ref', pr.head.ref);
  core.setOutput('head_sha', pr.head.sha);
  core.setOutput('stamp', stamp);
}

// Writes copies + sidecar notes. Refuses to overwrite anything.
function build(planFile, workdir) {
  const p = JSON.parse(fs.readFileSync(planFile, 'utf8'));
  const written = [];
  for (const it of p.items) {
    const src = path.join(workdir, it.source);
    const dst = path.join(workdir, it.target);
    const note = `${dst}.carbonite.json`;
    if (fs.existsSync(dst) || fs.existsSync(note)) throw new Error(`refusing to overwrite ${it.target}`);
    const r = MODULES[it.process](fs.readFileSync(src));
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.writeFileSync(dst, r.content);
    fs.writeFileSync(note, JSON.stringify({
      source: it.source, source_commit: p.headSha, process: it.process,
      module: r.module, stamp: p.stamp, mode: p.mode,
    }, null, 2) + '\n');
    written.push(it.target);
  }
  return written;
}

function summary(p) {
  const lines = [`**${p.mode === 'real' ? 'Real run' : 'Dry run'}** · stamp ${p.stamp} · head \`${p.headSha.slice(0, 7)}\``, ''];
  for (const it of p.items) lines.push(`- \`${it.source}\` → \`${it.target}\` (${it.process})`);
  for (const s of p.skipped) lines.push(`- skipped \`${s.file}\`: ${s.why}`);
  if (p.unknown.length) lines.push(`- no module yet for: ${p.unknown.join(', ')}`);
  lines.push('', p.mode === 'real' ? '_Copies committed to this branch. Sources in intake/ untouched._'
    : '_Nothing committed. The carbonite folder is in the run artifact. Seal with ^^^sigillum after ^^^probatio for the real run._');
  return lines.join('\n');
}

if (require.main === module) {
  const [cmd, planFile, workdir] = process.argv.slice(2);
  if (cmd !== 'build') { console.error('usage: maw-process.js build <plan.json> <workdir>'); process.exit(2); }
  build(planFile, workdir).forEach((t) => console.log(`wrote ${t}`));
}

module.exports = { plan, gate, build, summary, heldPaths, MODULES };
