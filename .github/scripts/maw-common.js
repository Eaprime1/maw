// Shared helpers for the maw workflows. Draft 202612220055 (Pacific).

const PROCESS_PREFIX = 'process:';
const UNSORTED = 'process:unsorted';
const RECORD_MARKER = '<!-- maw-cue-record -->';
const STATE_RE = /<!-- maw-cue-state: ([\s\S]*?) -->/;

// YYYYMMDDHHMM in the given time zone (Eric's stamp form). Default zone is set by the
// workflow env MAW_STAMP_TZ; UTC if unset (Eric's pick, same as tools/stamp.sh).
function stamp(date, tz) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz || 'UTC', hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).formatToParts(date || new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return `${get('year')}${get('month')}${get('day')}${get('hour')}${get('minute')}`;
}

// Process labels on a PR that pick a module (not process:unsorted).
const processNames = (labels) => labels
  .map((l) => (typeof l === 'string' ? l : l.name))
  .filter((n) => n.startsWith(PROCESS_PREFIX) && n !== UNSORTED)
  .map((n) => n.slice(PROCESS_PREFIX.length));

const hasLabel = (labels, name) => labels.some((l) => (typeof l === 'string' ? l : l.name) === name);

// Names only, never the matched text: a hit means "look before this goes anywhere".
const KEY_PATTERNS = [
  ['aws access key', /AKIA[0-9A-Z]{16}/],
  ['github token', /gh[pousr]_[A-Za-z0-9]{30,}/],
  ['google api key', /AIza[0-9A-Za-z_-]{35}/],
  ['private key block', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['openai-style key', /\bsk-[A-Za-z0-9_-]{20,}/],
  ['slack token', /xox[abprs]-[A-Za-z0-9-]{10,}/],
];
const keyHits = (text) => KEY_PATTERNS.filter(([, re]) => re.test(String(text))).map(([n]) => n);

// The record comment: one living comment per PR, written only by github-actions[bot].
function readState(comments) {
  const mine = comments.find((c) => c.user && c.user.login === 'github-actions[bot]'
    && String(c.body).includes(RECORD_MARKER));
  if (!mine) return { comment: null, state: { entries: [] } };
  const m = String(mine.body).match(STATE_RE);
  let state = { entries: [] };
  try { if (m) state = JSON.parse(m[1]); } catch (e) { state = { entries: [] }; }
  return { comment: mine, state };
}

// Latest probatio/sigillum on the given head commit.
const onHead = (state, trigger, sha) => state.entries
  .some((e) => e.trigger === trigger && e.result === 'ok' && e.sha === sha);

// Files Eric drops into intake/: not dotfiles (.gitkeep) and not README.md guides.
const isIntakeFile = (f) => {
  const base = f.filename.split('/').pop();
  return f.filename.startsWith('intake/') && f.status !== 'removed'
    && !base.startsWith('.') && base !== 'README.md';
};

module.exports = {
  isIntakeFile, PROCESS_PREFIX, UNSORTED, RECORD_MARKER, stamp, processNames, hasLabel, keyHits, readState, onHead,
};
