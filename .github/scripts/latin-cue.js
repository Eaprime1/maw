// maw Latin cues: acts on what maw-cue.js reads. Draft 202612220055 (Pacific).
//
//   ^^^probatio  soft seal: records that Eric looked at this head commit.
//   ^^^sigillum  seal: needs a probatio on the same head, no `held` label. Then asks
//                process-route for the real run if a process:* label is on the PR.
//   ^^^renovata  refresh: asks process-route for a new dry run and refreshes the record.
//   ^^^sustine   holds one specific thing: give it as a review comment on a file line.
//                The hold lifts when that review thread is resolved. For the whole PR,
//                use the `held` label instead.
//
// Never merges, never deletes, never pushes. Every cue, kept or refused, goes in one
// living record comment so the reason is visible.

const { parseComment } = require('./maw-cue.js');
const C = require('./maw-common.js');

// JSON inside an HTML comment: "--" must not appear, so escape it.
const safeJson = (o) => JSON.stringify(o).replace(/--/g, '-\\u002d');

function renderRecord(state) {
  const rows = state.entries.slice(-40).map((e) => `| ${e.stamp} | ^^^${e.trigger} | ${e.name} | \`${(e.sha || '').slice(0, 7)}\` | ${e.result} | ${e.note || ''} |`);
  return [
    C.RECORD_MARKER,
    '### maw cue record',
    '',
    '| stamp | cue | for | head | result | note |',
    '|---|---|---|---|---|---|',
    ...rows,
    '',
    '_Kept by latin-cue.yml. Records only: it never merges, deletes or pushes._',
    `<!-- maw-cue-state: ${safeJson(state)} -->`,
  ].join('\n');
}

// Decide one cue. Pure: takes what the API returned, returns an entry and an optional dispatch.
function decide(cue, ctx) {
  const base = { stamp: ctx.stamp, trigger: cue.trigger, name: cue.name, sha: ctx.headSha };
  const ok = (note, dispatch) => ({ entry: { ...base, result: 'ok', note }, dispatch });
  const no = (note) => ({ entry: { ...base, result: 'refused', note } });
  const procs = C.processNames(ctx.labels);

  switch (cue.trigger) {
    case 'probatio':
      return ok('soft seal on this head');
    case 'sigillum':
      if (C.hasLabel(ctx.labels, 'held')) return no('PR carries `held`');
      if (!C.onHead(ctx.state, 'probatio', ctx.headSha)) return no('no ^^^probatio on this head yet');
      if (!procs.length) return ok('sealed; no process label, nothing to run');
      return ok(`sealed; real run asked for ${procs.join(', ')}`, { mode: 'real' });
    case 'renovata':
      if (!procs.length) return ok('refreshed record; no process label, no dry run');
      return ok('fresh dry run asked', { mode: 'dry' });
    case 'sustine':
      if (!ctx.reviewPath) return no('give ^^^sustine as a review comment on a file line, or use the `held` label');
      return ok(`hold on ${ctx.reviewPath}${ctx.reviewLine ? `:${ctx.reviewLine}` : ''} until thread resolved`);
    default:
      return no('unknown');
  }
}

async function run({ github, context, core }) {
  const { owner, repo } = context.repo;
  const isReview = context.eventName === 'pull_request_review_comment';
  const comment = context.payload.comment;
  const prNumber = isReview ? context.payload.pull_request.number : context.payload.issue.number;

  const parsed = parseComment(comment.body, {
    association: comment.author_association, authorType: comment.user.type,
  });
  if (parsed.skipped || (!parsed.cues.length && !parsed.rejected.length)) {
    core.info(`nothing to do (${parsed.skipped || 'no cue'})`);
    return;
  }

  const { data: pr } = await github.rest.pulls.get({ owner, repo, pull_number: prNumber });
  const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: prNumber, per_page: 100 });
  const { comment: recordComment, state } = C.readState(comments);

  const ctx = {
    stamp: C.stamp(new Date(), process.env.MAW_STAMP_TZ),
    headSha: pr.head.sha, labels: pr.labels, state,
    reviewPath: isReview ? comment.path : null, reviewLine: isReview ? (comment.line || comment.original_line) : null,
  };

  const dispatches = [];
  for (const cue of parsed.cues) {
    const { entry, dispatch } = decide(cue, ctx);
    if (cue.trigger === 'sustine' && entry.result === 'ok') {
      entry.hold = { comment_id: comment.id, path: comment.path };
    }
    entry.url = comment.html_url;
    state.entries.push(entry);
    if (dispatch) dispatches.push(dispatch);
  }
  for (const r of parsed.rejected) {
    state.entries.push({ stamp: ctx.stamp, trigger: r.trigger, name: '-', sha: pr.head.sha, result: 'refused', note: r.reason, url: comment.html_url });
  }

  const body = renderRecord(state);
  if (recordComment) await github.rest.issues.updateComment({ owner, repo, comment_id: recordComment.id, body });
  else await github.rest.issues.createComment({ owner, repo, issue_number: prNumber, body });

  // workflow_dispatch is one of the few events the workflow token may start.
  // process-route re-checks the seal itself; this is a request, not a permission.
  const modes = [...new Set(dispatches.map((d) => d.mode))];
  for (const mode of modes) {
    await github.rest.actions.createWorkflowDispatch({
      owner, repo, workflow_id: 'process-route.yml', ref: pr.base.repo.default_branch,
      inputs: { pr: String(prNumber), mode },
    });
    core.info(`asked process-route for a ${mode} run on #${prNumber}`);
  }
}

module.exports = { run, decide, renderRecord, safeJson };
