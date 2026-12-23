// maw intake: content arrives two ways. Draft 202612220055 (Pacific).
//
// 1. A file dropped into intake/ on a branch, with a PR: onPullRequest() stamps it,
//    labels it `intake` + `process:unsorted` and keeps one intake comment.
// 2. The intake issue form: onIssue() copies the issue text to
//    intake/<stamp>_issue-<n>.md on a new branch and opens a draft PR for it.
//
// Both scan for things that look like keys and name what they found (never the text).
// A hit labels `needs-eric`; from an issue, the text is then not copied at all.
// Owner only. Never deletes.

const C = require('./maw-common.js');

const MARKER = '<!-- maw-intake -->';
const INTAKE = 'intake/';

async function upsertComment(github, owner, repo, number, body) {
  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: number, per_page: 100 });
  const mine = comments.find((c) => c.user?.login === 'github-actions[bot]' && String(c.body).includes(MARKER));
  if (mine) await github.rest.issues.updateComment({ owner, repo, comment_id: mine.id, body });
  else await github.rest.issues.createComment({ owner, repo, issue_number: number, body });
}

// Labels to add: intake always; process:unsorted only while no process is picked.
function labelsToAdd(current) {
  const add = [];
  if (!C.hasLabel(current, 'intake')) add.push('intake');
  if (!C.processNames(current).length && !C.hasLabel(current, C.UNSORTED)) add.push(C.UNSORTED);
  return add;
}

async function onPullRequest({ github, context, core }) {
  const { owner, repo } = context.repo;
  const pr = context.payload.pull_request;
  if (pr.head.repo?.full_name !== `${owner}/${repo}`) return core.notice('fork PR: not stamped');
  const files = (await github.paginate(github.rest.pulls.listFiles, { owner, repo, pull_number: pr.number, per_page: 100 }))
    .filter(C.isIntakeFile);
  if (!files.length) return core.info('no intake/ files');

  const hits = [];
  for (const f of files) {
    const { data } = await github.rest.repos.getContent({ owner, repo, path: f.filename, ref: pr.head.sha });
    const text = data.content ? Buffer.from(data.content, 'base64').toString('utf8') : '';
    const found = C.keyHits(text);
    if (found.length) hits.push(`\`${f.filename}\`: ${found.join(', ')}`);
  }

  const add = labelsToAdd(pr.labels);
  if (hits.length) add.push('needs-eric');
  if (add.length) await github.rest.issues.addLabels({ owner, repo, issue_number: pr.number, labels: add });

  const stamp = C.stamp(new Date(), process.env.MAW_STAMP_TZ);
  const body = [
    MARKER, `### maw intake · ${stamp}`, '',
    ...files.map((f) => `- \`${f.filename}\` (${f.status})`), '',
    hits.length ? `**Looks like a key or token, please check before anything else:**\n${hits.map((h) => `- ${h}`).join('\n')}\n` : '',
    '_Next: add a `process:*` label for a dry run._',
  ].join('\n');
  await upsertComment(github, owner, repo, pr.number, body);
}

const slugPath = (stamp, n) => `${INTAKE}${stamp}_issue-${n}.md`;

async function onIssue({ github, context, core }) {
  const { owner, repo } = context.repo;
  const issue = context.payload.issue;
  if (issue.author_association !== 'OWNER') return core.notice('not the owner: skipped');
  if (!C.hasLabel(issue.labels, 'intake')) return core.info('no intake label');

  const stamp = C.stamp(new Date(), process.env.MAW_STAMP_TZ);
  const hits = C.keyHits(`${issue.title}\n${issue.body || ''}`);
  if (hits.length) {
    await github.rest.issues.addLabels({ owner, repo, issue_number: issue.number, labels: ['needs-eric'] });
    await github.rest.issues.createComment({ owner, repo, issue_number: issue.number,
      body: `${MARKER}\nNot copied to intake/: this looks like it holds ${hits.join(', ')}. Edit it out, then reopen or relabel.` });
    return;
  }

  const { data: repoInfo } = await github.rest.repos.get({ owner, repo });
  const base = repoInfo.default_branch;
  const { data: ref } = await github.rest.git.getRef({ owner, repo, ref: `heads/${base}` });
  const branch = `intake/${stamp}-issue-${issue.number}`;
  await github.rest.git.createRef({ owner, repo, ref: `refs/heads/${branch}`, sha: ref.object.sha });

  const filePath = slugPath(stamp, issue.number);
  const content = [`# ${issue.title}`, '', `<!-- from issue #${issue.number}, stamp ${stamp} -->`, '', issue.body || '', ''].join('\n');
  await github.rest.repos.createOrUpdateFileContents({
    owner, repo, branch, path: filePath,
    message: `intake: issue #${issue.number} (${stamp})`,
    content: Buffer.from(content, 'utf8').toString('base64'),
  });

  // A PR opened by the workflow token does not start other workflows, so label it here.
  const { data: pr } = await github.rest.pulls.create({
    owner, repo, head: branch, base, draft: true,
    title: `Intake: ${issue.title}`, body: `From #${issue.number}. Stamp ${stamp}. Source issue stays open.`,
  });
  await github.rest.issues.addLabels({ owner, repo, issue_number: pr.number, labels: ['intake', C.UNSORTED] });
  await github.rest.issues.createComment({ owner, repo, issue_number: issue.number,
    body: `${MARKER}\nReceived · ${stamp} · copied to \`${filePath}\` in #${pr.number}.` });
}

module.exports = { onPullRequest, onIssue, labelsToAdd, slugPath };
