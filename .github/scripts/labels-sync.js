// maw labels sync. Draft 202612220055 (Pacific).
// Reads the JSON that the workflow makes from .github/maw-labels.yml (yq), compares it with
// the repo's labels, and either reports (dry run, the default) or creates and updates.
// Never deletes: labels that are on GitHub but not in the file are only listed.

const fs = require('fs');

const norm = (c) => String(c || '').replace(/^#/, '').toLowerCase();

function flatten(file) {
  return Object.values(file).flat().filter(Boolean);
}

function diff(wanted, existing) {
  const byName = new Map(existing.map((l) => [l.name, l]));
  const out = { create: [], update: [], same: [], notInFile: [] };
  for (const w of wanted) {
    const e = byName.get(w.name);
    if (!e) out.create.push(w);
    else if (norm(e.color) !== norm(w.color) || (e.description || '') !== (w.description || '')) out.update.push(w);
    else out.same.push(w);
  }
  const names = new Set(wanted.map((w) => w.name));
  out.notInFile = existing.filter((e) => !names.has(e.name)).map((e) => e.name);
  return out;
}

async function run({ github, context, core }, jsonPath, apply) {
  const { owner, repo } = context.repo;
  const wanted = flatten(JSON.parse(fs.readFileSync(jsonPath, 'utf8')));
  const existing = await github.paginate(github.rest.issues.listLabelsForRepo, { owner, repo, per_page: 100 });
  const d = diff(wanted, existing);

  const lines = [`### maw labels ${apply ? '(applied)' : '(dry run)'}`, '',
    `create: ${d.create.map((l) => l.name).join(', ') || 'none'}`,
    `update: ${d.update.map((l) => l.name).join(', ') || 'none'}`,
    `unchanged: ${d.same.length}`,
    `on GitHub, not in file (left alone): ${d.notInFile.join(', ') || 'none'}`];
  await core.summary.addRaw(lines.join('\n\n')).write();
  if (!apply) return;

  for (const l of d.create) {
    await github.rest.issues.createLabel({ owner, repo, name: l.name, color: norm(l.color), description: l.description || '' });
  }
  for (const l of d.update) {
    await github.rest.issues.updateLabel({ owner, repo, name: l.name, color: norm(l.color), description: l.description || '' });
  }
}

module.exports = { run, diff, flatten };
