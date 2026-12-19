#!/usr/bin/env python3
"""satop · saturation tracker (htop for the project's words)

prima-clock 202612082218 · Club of Aces (working copy) · 1/3 PLANK
READ ONLY. It reads a git clone and writes a readout + a snapshot.
It never edits, moves, pushes or deletes anything in the repo.

Gauges (from Simple(x) saturation/desaturation-plan-review-202612041358.md):
  D  distressed lexeme density, uses per 1,000 words (external pass: <= 0.5)
  F  pair fusion = together / min(countA, countB) (fused above 0.5)
  T  Tier 2 load, per 1,000 words (early-layer level per word is the bar)
  P  invented precision CANDIDATES (exact-looking figures; a person checks them)
Theme meter (new here, first draft, tune after a few readings):
  SAT = density per 1,000 words x share of files that use the theme
  bands: cool < 1 · warm 1-3 · hot 3-6 · saturated > 6

Usage:
  python3 -I satop.py REPO_DIR --out-dir DIR --stamp YYYYMMDDHHMM [--prev SNAPSHOT.json]
REPO_DIR must be a git clone with origin/main and, for PRs, refs/remotes/pr/N
(fetch with: git fetch origin '+refs/pull/*/head:refs/remotes/pr/*').
"""
import argparse, collections, json, os, re, subprocess, sys, zipfile, io

TEXT_EXT = {'.md', '.txt', '.yaml', '.yml', '.toml', '.html', '.docx', '.prime', '.json'}
# The tracker's own folder holds its word lists and snapshots; reading them
# would count the gauges' vocabulary as the repo's own words.
SKIP_PREFIXES = ("tools/satop/",)

def counted(path):
    return os.path.splitext(path)[1].lower() in TEXT_EXT and not path.startswith(SKIP_PREFIXES)

# --- word lists ------------------------------------------------------------
LEXEME = re.compile(r"\bconscious\w*", re.I)          # D (the distressed lexeme)
PAIRS = [("consciousness", "collaboration"), ("pattern", "recognition"),
         ("collaboration", "enhancement"), ("substrate", "ecosystem"),
         ("framework", "integration")]
# Tier 2 with the early-layer (2023-24) level per 1,000 words where the scan gave one
TIER2 = {
    "framework":   (r"\bframeworks?\b", 4.1),
    "enhance":     (r"\benhanc\w*", 0.8),
    "integration": (r"\bintegrat\w*", 2.3),
    "validation":  (r"\bvalidat\w*", 0.9),
    "protocol":    (r"\bprotocols?\b", 0.8),
    "pattern":     (r"\bpatterns?\b", 3.0),
    "optimize":    (r"\boptimi[sz]\w*", 0.3),
    "universal":   (r"\buniversal\w*|\bcosmic\b", 1.3),
    "evolution":   (r"\bevolv\w*|\bevolution\w*", 1.2),
    "substrate":   (r"\bsubstrates?\b", 0.0),
}
# Themes the project itself saturates. Era = 22nd-iteration register;
# drift = the AI summary layer (Dec 8 gauge read); own = project vocabulary.
THEMES = {
  "era":   {"quantum/runic": r"\bquantum\w*|\brunic\w*|\brunes?\b",
            "sacred": r"\bsacred\w*|\bholy\b",
            "resonance/harmonic": r"\bresonan\w*|\bharmoni\w*",
            "crystal/halide": r"\bcrystal\w*|\bhalide\w*",
            "triad": r"\btriad\w*|\btriadic\b",
            "aether": r"\baether\w*|\bether(eal)?\b",
            "living system": r"\bliving (system|document|entit)\w*|\bthe system (knows|asks|notices|grows|believes|wants)",
            "fractal": r"\bfractal\w*",
            "pinnacle/primoris": r"\bpinnacle\w*|\bprimoris\b",
            "sovran/sovereign": r"\bsovran\b|\bsovereign\w*",
            "mythic": r"\bmyth\w*|\blegend\w*|\bprophec\w*"},
  "drift": {"boundary": r"\bboundar\w*",
            "signal": r"\bsignals?\b",
            "governance": r"\bgovern\w*",
            "strategic": r"\bstrateg\w*",
            "triage": r"\btriag\w*",
            "journey": r"\bjourney\w*",
            "ritual/ceremony": r"\britual\w*|\bceremon\w*",
            "witness": r"\bwitness\w*"},
  "superlative": {"superlatives": r"\brevolutionar\w*|\bbreakthrough\w*|\bunprecedented\b|\bepic\b|\btransformative\b|\bprofound\w*"},
  "ai-filler": {"filler": r"\bdelv\w*|\binterplay\b|\bmultifaceted\b|\bintricate\w*|\bfascinat\w*|\btapestr\w*|\bseamless\w*|\bholistic\w*"},
  "own":   {"seed": r"\bseed\w*",
            "carbonite": r"\bcarbonit\w*|\bcarboniz\w*",
            "custody": r"\bcustod\w*",
            "maw": r"\bmaw\b",
            "navigo": r"\bnavigo\w*",
            "penumbra": r"\bpenumbra\w*",
            "iteration": r"\biteration\w*",
            "plank": r"\bplanks?\b",
            "card/suit": r"\bsuits?\b|\bspade\w*|\bdiamond\w*|\bclub of\b|\bheart of\b",
            "sparklization": r"\bsparkliz\w*",
            "domus": r"\bdomus\b",
            "arrival": r"\barriv\w*",
            "stream": r"\bstreams?\b",
            "origin/radix": r"\borigin\w*|\bradix\b",
            "neurodivergent (watched, never cut)": r"\bneurodivergen\w*"},
}
P_PATTERNS = re.compile(
    r"\b\d{1,3}(?:\.\d+)?\s?%"                         # 97%
    r"|\b\d[\d,.]*\s?€|€\s?\d[\d,.]*"                    # 97€ (counted; € economy is fine if labelled)
    r"|\b(?:score|alignment|coherence|strength|confidence|resonance|accuracy)\b[^\n\d]{0,20}\d{1,3}(?:\.\d+)?\b",
    re.I)
STOP = set("""the a an and or of to in on for is are be it this that with as by at from was were not no
but if then so we you i our your they their its can will would should could may might into out up
all any each every more most some such than too very just also only own same other about over under
again further once here there when where why how what which who whom these those am has have had do does
did doing been being both few nor off very s t don now he she him her his hers them me my mine ours
yours via per vs etc one two three use used uses using make made new file files see like get got go
yes still need needs line lines md yaml txt html json http https www com github org main branch pr
first before after name list work when then each what this that
""".split())

# Dated records: under the Dec 6 marker rule the record itself is the marker,
# so their lexeme counts are reported apart from working text (same idea as the
# Dec 8 marker re-sort rules).
DATED = re.compile(r"journey|chronicle|/feeds/|/legacy/|/holding/|ARRIVAL|/turns?/|_aar|preturn|return|\b20\d{10}_", re.I)

URL = re.compile(r"https?://\S+|\b[\w.-]+\.(?:com|org|io|dev|net)\S*")
FENCE = re.compile(r"```.*?```", re.S)
TAG = re.compile(r"<[^>]+>")
WORD = re.compile(r"[A-Za-z][A-Za-z'-]+")

def git(repo, *args, binary=False):
    r = subprocess.run(["git", "-C", repo, *args], capture_output=True)
    return r.stdout if binary else r.stdout.decode("utf-8", "replace")

def to_text(path, blob):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".docx":
        try:
            x = zipfile.ZipFile(io.BytesIO(blob)).read("word/document.xml").decode("utf-8", "replace")
            return TAG.sub(" ", x.replace("</w:p>", "\n"))
        except Exception:
            return ""
    t = blob.decode("utf-8", "replace")
    if ext == ".html":
        t = TAG.sub(" ", re.sub(r"<(script|style)\b.*?</\1>", " ", t, flags=re.S | re.I))
    return t

def clean(t):
    return TAG.sub(" ", URL.sub(" ", FENCE.sub(" ", t)))

def measure(text):
    t = clean(text)
    words = WORD.findall(t)
    n = len(words)
    low = t.lower()
    m = {"words": n, "lexeme": len(LEXEME.findall(t))}
    m["tier2"] = {k: len(re.findall(p, t, re.I)) for k, (p, _) in TIER2.items()}
    m["pairs"] = {}
    for a, b in PAIRS:
        ca = len(re.findall(r"\b%s\w*" % a[:-1], low)); cb = len(re.findall(r"\b%s\w*" % b[:-1], low))
        tog = len(re.findall(r"\b%s\w*[\s-]+%s\w*" % (a[:-1], b[:-1]), low))
        m["pairs"][f"{a}+{b}"] = (tog, ca, cb)
    m["themes"] = {k: len(re.findall(p, t, re.I)) for g in THEMES.values() for k, p in g.items()}
    m["p_hits"] = [x.group(0) for x in P_PATTERNS.finditer(t)]
    m["vocab"] = collections.Counter(w.lower() for w in words if len(w) > 3 and w.lower() not in STOP)
    return m

def per_k(c, n): return 0.0 if n == 0 else 1000.0 * c / n

def gauges(ms):
    """Roll file measures up to one D/F/T/P line."""
    n = sum(m["words"] for m in ms)
    D = per_k(sum(m["lexeme"] for m in ms), n)
    t2 = collections.Counter()
    for m in ms: t2.update(m["tier2"])
    T = per_k(sum(t2.values()), n)
    over = [(k, round(per_k(v, n), 2), TIER2[k][1]) for k, v in t2.items() if per_k(v, n) > TIER2[k][1] and v >= 3]
    F = 0.0; Fpair = "-"
    agg = collections.defaultdict(lambda: [0, 0, 0])
    for m in ms:
        for k, (tg, a, b) in m["pairs"].items():
            agg[k][0] += tg; agg[k][1] += a; agg[k][2] += b
    for k, (tg, a, b) in agg.items():
        if min(a, b) >= 3:
            f = tg / min(a, b)
            if f > F: F, Fpair = f, k
    P = sum(len(m["p_hits"]) for m in ms)
    return {"words": n, "D": round(D, 2), "F": round(F, 2), "F_pair": Fpair, "T": round(T, 2),
            "T_over": over, "P": P}

def themes(ms):
    n = sum(m["words"] for m in ms); files = len([m for m in ms if m["words"] >= 50]) or 1
    out = {}
    for g, d in THEMES.items():
        for k in d:
            c = sum(m["themes"][k] for m in ms)
            spread = len([m for m in ms if m["words"] >= 50 and m["themes"][k] > 0]) / files
            dens = per_k(c, n)
            out[k] = {"group": g, "count": c, "per_k": round(dens, 2), "spread": round(spread, 2),
                      "sat": round(dens * spread, 2)}
    return out

def band(s): return "cool" if s < 1 else "warm" if s < 3 else "hot" if s < 6 else "SATURATED"
def bar(v, full, width=20):
    k = max(0, min(width, int(round(width * v / full)))) if full else 0
    return "[" + "|" * k + " " * (width - k) + "]"

def tree_files(repo, ref):
    out = []
    for line in git(repo, "ls-tree", "-r", "--name-only", ref).splitlines():
        if counted(line):
            out.append(line)
    return out

def pr_text(repo, ref):
    """Text a PR brings: whole file when added, added lines when modified."""
    base = git(repo, "merge-base", "origin/main", ref).strip()
    if not base:  # no shared history within the fetched depth
        return {}, ""
    res = {}
    for row in git(repo, "diff", "--name-status", base, ref).splitlines():
        parts = row.split("\t")
        if len(parts) < 2:
            continue
        st, path = parts[0], parts[-1]
        if not counted(path) or st.startswith("D"):
            continue
        if st.startswith("A") or path.endswith(".docx"):
            res[path] = to_text(path, git(repo, "show", f"{ref}:{path}", binary=True))
        else:
            d = git(repo, "diff", base, ref, "--", path)
            res[path] = "\n".join(l[1:] for l in d.splitlines() if l.startswith("+") and not l.startswith("+++"))
    return res, base

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("repo"); ap.add_argument("--out-dir", required=True); ap.add_argument("--stamp", required=True)
    ap.add_argument("--prev"); ap.add_argument("--name", default="maw")
    a = ap.parse_args()
    repo = a.repo
    prev = None
    if a.prev and os.path.exists(a.prev):
        with open(a.prev, encoding="utf-8") as f:
            prev = json.load(f)

    # 1. main tree
    files = {}
    for p in tree_files(repo, "origin/main"):
        files[p] = measure(to_text(p, git(repo, "show", f"origin/main:{p}", binary=True)))
    allm = list(files.values())
    G = gauges(allm); TH = themes(allm)
    G["D_working"] = gauges([m for p, m in files.items() if not DATED.search(p)] or [measure("")])["D"]
    G["D_records"] = gauges([m for p, m in files.items() if DATED.search(p)] or [measure("")])["D"]

    # 2. folders (top two levels)
    fold = collections.defaultdict(list)
    for p, m in files.items():
        parts = p.split("/")
        fold["/".join(parts[:2]) if len(parts) > 2 else (parts[0] if len(parts) > 1 else "(root)")].append(m)
    FG = {k: gauges(v) for k, v in fold.items()}

    # 3. PRs not yet in main
    mainlog = git(repo, "log", "--format=%s", "origin/main")
    prs = {}
    for ref in sorted(git(repo, "for-each-ref", "--format=%(refname:short)", "refs/remotes/pr").split(),
                      key=lambda r: int(r.split("/")[-1]) if r.split("/")[-1].isdigit() else 10**9):
        num = ref.split("/")[-1]
        if subprocess.run(["git", "-C", repo, "merge-base", "--is-ancestor", ref, "origin/main"],
                          capture_output=True).returncode == 0 \
           or f"(#{num})" in mainlog:
            continue
        texts, _ = pr_text(repo, ref)
        ms = [measure(t) for t in texts.values()]
        title = git(repo, "log", "-1", "--format=%cs %s", ref).strip()
        prs[f"PR {num}"] = {"title": title, "files": len(texts), **(gauges(ms) if ms else {"words": 0}),
                           "themes": {k: v for k, v in themes(ms).items() if v["count"]} if ms else {},
                           "flags": [p for p, m in zip(texts, ms) if m["lexeme"] or len(m["p_hits"]) >= 3]}

    # 4. emerging words: dense, spread, not in any list
    known = set(STOP)
    vocab = collections.Counter(); spread = collections.Counter()
    for m in allm:
        vocab.update(m["vocab"]); spread.update(set(m["vocab"]))
    nfiles = len([m for m in allm if m["words"] >= 50]) or 1
    listed = re.compile("|".join([LEXEME.pattern] + [p for p, _ in TIER2.values()] +
                                 [p for g in THEMES.values() for p in g.values()]), re.I)
    emerging = []
    for w, c in vocab.most_common(400):
        if w in known or listed.fullmatch(w) or c < 8: continue
        emerging.append((w, c, round(per_k(c, G["words"]), 2), round(spread[w] / nfiles, 2)))
    emerging.sort(key=lambda x: -x[2] * x[3]); emerging = emerging[:15]

    # 5. flagged files
    flag = []
    for p, m in files.items():
        if m["words"] < 50: continue
        g = gauges([m])
        reasons = []
        if g["D"] > 0.5: reasons.append(f"D {g['D']}")
        if g["F"] > 0.5: reasons.append(f"F {g['F']} {g['F_pair']}")
        if g["T"] > 14.7: reasons.append(f"T {g['T']}")
        if g["P"] >= 3: reasons.append(f"P? {g['P']}")
        hot = [k for k, v in themes([m]).items() if v["per_k"] >= 12 and v["group"] in ("era", "drift", "superlative", "ai-filler")]
        if hot: reasons.append("theme " + ", ".join(hot))
        if reasons: flag.append((p, m["words"], reasons))
    flag.sort(key=lambda x: -len(x[2]))

    snap = {"stamp": a.stamp, "name": a.name, "main": G, "themes": TH, "folders": FG, "prs": prs,
            "emerging": emerging, "flags": flag, "files": len(files)}

    def trend(key, val):
        if not prev: return "  new"
        old = prev["themes"].get(key, {}).get("sat")
        if old is None: return "  new"
        d = val - old
        return " ^%.1f" % d if d > 0.05 else " v%.1f" % -d if d < -0.05 else "  =  "

    L = []
    L.append(f"satop · {a.name} · {a.stamp} · Club 1/3 · read only")
    L.append(f"files {len(files)} text · words {G['words']:,} · open PRs read {len(prs)} · trend vs {prev['stamp'] if prev else '(first reading)'}")
    L.append("")
    L.append(f"  D lexeme  {bar(G['D'], 2)} {G['D']:>6} /1k   pass <= 0.5   (working text {G['D_working']} · dated records {G['D_records']})")
    L.append(f"  F fusion  {bar(G['F'], 1)} {G['F']:>6}       pass <= 0.5   ({G['F_pair']})")
    L.append(f"  T tier 2  {bar(G['T'], 30)} {G['T']:>6} /1k   early layer 14.7")
    L.append(f"  P figures {bar(G['P'], 60)} {G['P']:>6}       candidates, a person checks")
    if G["T_over"]:
        L.append("  T over early level: " + "; ".join(f"{k} {v} vs {b}" for k, v, b in G["T_over"]))
    L.append("")
    L.append("  THEME                         GROUP        COUNT   /1k  SPREAD  SAT   METER                 BAND       TREND")
    for k, v in sorted(TH.items(), key=lambda kv: -kv[1]["sat"]):
        if v["count"] == 0: continue
        L.append(f"  {k[:29]:<29} {v['group']:<11} {v['count']:>6} {v['per_k']:>6} {v['spread']:>6} {v['sat']:>5}  {bar(v['sat'], 10)} {band(v['sat']):<10}{trend(k, v['sat'])}")
    L.append("")
    L.append("  EMERGING (dense + spread, on no list yet)")
    L.append("  " + " · ".join(f"{w} {d}/1k@{int(s*100)}%" for w, c, d, s in emerging))
    L.append("")
    L.append("  FOLDER                           WORDS     D      T     P")
    for k, g in sorted(FG.items(), key=lambda kv: -kv[1]["words"]):
        if g["words"] < 100: continue
        L.append(f"  {k[:30]:<30} {g['words']:>8} {g['D']:>5} {g['T']:>6} {g['P']:>5}")
    L.append("")
    L.append("  OPEN WORK (PR text not yet in main)   WORDS     D      T     P  top themes")
    for k, v in prs.items():
        top = sorted(v.get("themes", {}).items(), key=lambda kv: -kv[1]["per_k"])[:3]
        L.append(f"  {k:<6} {v['title'][11:42]:<31} {v.get('words',0):>6} {v.get('D',0):>5} {v.get('T',0):>6} {v.get('P',0):>5}  " +
                 ", ".join(f"{t} {d['per_k']}" for t, d in top))
    L.append("")
    L.append("  FLAGGED FILES (main)")
    for p, n, r in flag[:20]:
        L.append(f"  {p[:58]:<58} {n:>6}w  " + " | ".join(r))
    if len(flag) > 20: L.append(f"  … {len(flag)-20} more in the snapshot")
    os.makedirs(a.out_dir, exist_ok=True)
    base = os.path.join(a.out_dir, f"{a.stamp}_satop_{a.name}")
    with open(base + "_readout_club-1-3.txt", "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")
    with open(base + "_snapshot_club-1-3.json", "w", encoding="utf-8") as f:
        json.dump(snap, f, indent=1, default=list)
    print("\n".join(L))

if __name__ == "__main__":
    main()
