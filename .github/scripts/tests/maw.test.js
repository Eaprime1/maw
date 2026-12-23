// Tests for the maw scripts. Run: node --test .github/scripts/tests/*.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { parseComment } = require('../maw-cue.js');
const C = require('../maw-common.js');
const { decide, renderRecord } = require('../latin-cue.js');
const { plan, build, summary } = require('../maw-process.js');
const { diff, flatten } = require('../labels-sync.js');
const { labelsToAdd, slugPath } = require('../maw-intake.js');

const OWNER = { association: 'OWNER', authorType: 'User' };

test('cue: bare trigger is a cue for omnes', () => {
  const r = parseComment('^^^probatio', OWNER);
  assert.deepStrictEqual(r.cues, [{ line: 1, trigger: 'probatio', name: 'omnes' }]);
});

test('cue: name last assigns the work, case-insensitive', () => {
  const r = parseComment('^^^Sigillum Claude.', OWNER);
  assert.deepStrictEqual(r.cues[0], { line: 1, trigger: 'sigillum', name: 'claude' });
});

test('cue: one, two or four carets are not cues', () => {
  for (const b of ['^probatio', '^^probatio', '^^^^probatio', '^^^ probatio']) {
    assert.strictEqual(parseComment(b, OWNER).cues.length, 0, b);
  }
});

test('cue: cues in code, inline code, quotes, indented code are ignored', () => {
  const body = '```\n^^^probatio\n```\n`^^^sigillum`\n> ^^^renovata\n    ^^^sustine';
  const r = parseComment(body, OWNER);
  assert.strictEqual(r.cues.length, 0);
});

test('cue: owner only, no bots, no footer, fails closed without association', () => {
  assert.strictEqual(parseComment('^^^probatio', { association: 'COLLABORATOR' }).skipped, 'not owner');
  assert.strictEqual(parseComment('^^^probatio', {}).skipped, 'not owner');
  assert.strictEqual(parseComment('^^^probatio', { association: 'OWNER', authorType: 'Bot' }).skipped, 'bot');
  assert.strictEqual(parseComment('^^^probatio\n\nGenerated with [Claude Code](x)', OWNER).skipped, 'footer');
});

test('cue: unknown trigger, @name, extra words are rejected with a reason', () => {
  const r = parseComment('^^^recensio\n^^^probatio @claude\n^^^probatio prima claude', OWNER);
  assert.strictEqual(r.cues.length, 0);
  assert.deepStrictEqual(r.rejected.map((x) => x.reason), [
    'not a maw trigger word', 'unrecognized word: @claude', 'too many words: prima claude']);
});

test('stamp: YYYYMMDDHHMM, UTC by default', () => {
  const d = new Date('2026-12-22T08:55:00Z');
  assert.strictEqual(C.stamp(d), '202612220855');
  assert.strictEqual(C.stamp(d, 'America/Los_Angeles'), '202612220055');
  assert.strictEqual(C.stamp(d, 'UTC'), '202612220855');
});

test('keys: named, never echoed', () => {
  assert.deepStrictEqual(C.keyHits('x AKIAABCDEFGHIJKLMNOP y'), ['aws access key']);
  assert.deepStrictEqual(C.keyHits('plain notes about the oak table'), []);
});

const ctx = (over) => ({ stamp: 's', headSha: 'abc', labels: [], state: { entries: [] }, ...over });

test('decide: sigillum needs probatio on this head', () => {
  const r = decide({ trigger: 'sigillum', name: 'omnes' }, ctx({ labels: [{ name: 'process:carbonization' }] }));
  assert.strictEqual(r.entry.result, 'refused');
  const ok = decide({ trigger: 'sigillum', name: 'omnes' }, ctx({
    labels: [{ name: 'process:carbonization' }],
    state: { entries: [{ trigger: 'probatio', result: 'ok', sha: 'abc' }] },
  }));
  assert.strictEqual(ok.entry.result, 'ok');
  assert.deepStrictEqual(ok.dispatch, { mode: 'real' });
});

test('decide: probatio on an older head does not count', () => {
  const r = decide({ trigger: 'sigillum', name: 'omnes' }, ctx({ state: { entries: [{ trigger: 'probatio', result: 'ok', sha: 'old' }] } }));
  assert.strictEqual(r.entry.result, 'refused');
});

test('decide: held label stops the seal', () => {
  const r = decide({ trigger: 'sigillum', name: 'omnes' }, ctx({
    labels: [{ name: 'held' }], state: { entries: [{ trigger: 'probatio', result: 'ok', sha: 'abc' }] } }));
  assert.strictEqual(r.entry.result, 'refused');
  assert.match(r.entry.note, /held/);
});

test('decide: sustine needs a review line comment', () => {
  assert.strictEqual(decide({ trigger: 'sustine', name: 'omnes' }, ctx()).entry.result, 'refused');
  assert.strictEqual(decide({ trigger: 'sustine', name: 'omnes' }, ctx({ reviewPath: 'intake/a.md', reviewLine: 3 })).entry.result, 'ok');
});

test('record: state survives a round trip, even with -- in a note', () => {
  const state = { entries: [{ stamp: 's', trigger: 'probatio', name: 'omnes', sha: 'abc', result: 'ok', note: 'a -- b -->' }] };
  const body = renderRecord(state);
  assert.ok(!body.split('maw-cue-state: ')[1].slice(0, -4).includes('--'));
  const back = C.readState([{ user: { login: 'github-actions[bot]' }, body }]);
  assert.deepStrictEqual(back.state, state);
});

test('record: a lookalike comment by someone else is ignored', () => {
  const body = renderRecord({ entries: [{ trigger: 'sigillum', result: 'ok', sha: 'abc' }] });
  const back = C.readState([{ user: { login: 'someone' }, body }]);
  assert.strictEqual(back.comment, null);
  assert.strictEqual(C.onHead(back.state, 'sigillum', 'abc'), false);
});

test('plan: copies per process, skips held, dotfiles and README.md, notes unknown modules', () => {
  const files = [
    { filename: 'intake/a.md', status: 'added' },
    { filename: 'intake/b.md', status: 'added' },
    { filename: 'intake/.gitkeep', status: 'added' },
    { filename: 'intake/README.md', status: 'modified' },
    { filename: 'intake/old.md', status: 'removed' },
    { filename: 'README.md', status: 'modified' },
  ];
  const p = plan({ files, processes: ['carbonization', 'zeta'], stamp: '202612220055', heldPaths: ['intake/b.md'] });
  assert.deepStrictEqual(p.items, [{ source: 'intake/a.md', process: 'carbonization', target: 'carbonite/202612220055_carbonization/a.md' }]);
  assert.deepStrictEqual(p.skipped, [{ file: 'intake/b.md', why: 'held by ^^^sustine' }]);
  assert.deepStrictEqual(p.unknown, ['zeta']);
});

test('build: writes copy + note, keeps source, refuses to overwrite', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'maw-'));
  fs.mkdirSync(path.join(dir, 'intake'));
  fs.writeFileSync(path.join(dir, 'intake/a.md'), 'hello');
  const p = { mode: 'dry', stamp: '202612220055', headSha: 'abc1234', pr: 1, skipped: [], unknown: [],
    items: [{ source: 'intake/a.md', process: 'carbonization', target: 'carbonite/202612220055_carbonization/a.md' }] };
  const pf = path.join(dir, 'plan.json');
  fs.writeFileSync(pf, JSON.stringify(p));
  build(pf, dir);
  assert.strictEqual(fs.readFileSync(path.join(dir, 'carbonite/202612220055_carbonization/a.md'), 'utf8'), 'hello');
  assert.strictEqual(fs.readFileSync(path.join(dir, 'intake/a.md'), 'utf8'), 'hello');
  const note = JSON.parse(fs.readFileSync(path.join(dir, 'carbonite/202612220055_carbonization/a.md.carbonite.json'), 'utf8'));
  assert.strictEqual(note.source, 'intake/a.md');
  assert.throws(() => build(pf, dir), /refusing to overwrite/);
  assert.match(summary(p), /Dry run/);
});

test('labels: diff creates, updates, never deletes', () => {
  const wanted = flatten({ process: [{ name: 'process:a', color: 'ffffff', description: 'x' }], flow: [{ name: 'held', color: 'b60205', description: 'h' }] });
  const d = diff(wanted, [
    { name: 'held', color: 'B60205', description: 'old' },
    { name: 'bug', color: 'ff0000', description: '' },
  ]);
  assert.deepStrictEqual(d.create.map((l) => l.name), ['process:a']);
  assert.deepStrictEqual(d.update.map((l) => l.name), ['held']);
  assert.deepStrictEqual(d.notInFile, ['bug']);
});

test('labels: the real maw-labels.yml has the agreed set', () => {
  // Parsed by the YAML check; here a light read of names only.
  const text = fs.readFileSync(path.join(__dirname, '../../maw-labels.yml'), 'utf8');
  const names = [...text.matchAll(/name: "([^"]+)"/g)].map((m) => m[1]);
  assert.deepStrictEqual(names, ['process:sparklization', 'process:fractalization', 'process:carbonization',
    'process:nullification', 'process:pixelization', 'intake', 'process:unsorted', 'dry-run', 'processed', 'held', 'needs-eric']);
});

test('intake: labels and file name', () => {
  assert.deepStrictEqual(labelsToAdd([]), ['intake', 'process:unsorted']);
  assert.deepStrictEqual(labelsToAdd([{ name: 'process:pixelization' }]), ['intake']);
  assert.strictEqual(slugPath('202612220055', 7), 'intake/202612220055_issue-7.md');
});
