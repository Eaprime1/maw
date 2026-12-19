# satop · saturation tracker for the maw

Club of Aces (working copy) · 1/3 PLANK · prima-clock 202612140037

A read-only reading of how saturated the maw's words get, like htop for the project's language. It reads a git clone and prints a readout; it never edits, pushes or deletes anything.

Gauges (from the Simple(x) desaturation plan, Dec 4): D lexeme density per 1,000 words (pass at or under 0.5), F pair fusion (pass at or under 0.5), T Tier 2 load per 1,000 words (early layer 14.7), P exact-looking figures for a person to check. Theme meter: uses per 1,000 words times the share of files, banded cool, warm, hot, SATURATED.

Under Eric's Dec 6 rule, saturated words become dated markers. The tracker flags; it never suggests rewriting.

Run from the repo root:

    git fetch -q --depth=300 origin '+refs/pull/*/head:refs/remotes/pr/*' '+refs/heads/*:refs/remotes/origin/*'
    python3 -I tools/satop/satop.py . --out-dir /tmp/satop --stamp YYYYMMDDHHMM --prev tools/satop/baseline/202612140037_satop_maw_snapshot.json

`baseline/` holds the reading the weekly run compares against. A new baseline comes in by its own PR, on Eric's yes.

Limit: git alone can't tell an open PR from a closed one, so every PR head not in main is read.
