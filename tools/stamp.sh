#!/usr/bin/env bash
# stamp.sh — print Maw time stamps. Everything is computed from one UTC instant.
#
#   bash tools/stamp.sh                      # all fields, now
#   bash tools/stamp.sh --witness            # 17 digits, YYYYMMDDHHMMSSmmm
#   bash tools/stamp.sh --key nav1 7         # turn key: witness + microseconds, source, counter
#   bash tools/stamp.sh --unit               # centesimal unit of the UTC day, 0000-9999
#   bash tools/stamp.sh --stardate           # 22.c1.012.4494
#   bash tools/stamp.sh --stardate --sector W270
#   bash tools/stamp.sh --at 2026-12-03T10:47:13Z --all   # a fixed instant (tests)
#
# Spec: maw/registry/time_stamps.md. Needs GNU date (Linux, Termux).
set -euo pipefail

ITERATION="${STAMP_ITERATION:-22}"
EPOCH_DATE="2026-11-22"        # cycle 1, day 1 (Eric's send, 202611220206 America/Los_Angeles)
EPOCH_YEAR=2026

mode="all"; at=""; sector=""; src=""; seq=""

die() { echo "stamp.sh: $*" >&2; exit 2; }

while [ $# -gt 0 ]; do
  case "$1" in
    --all) mode="all" ;;
    --witness) mode="witness" ;;
    --unit) mode="unit" ;;
    --stardate) mode="stardate" ;;
    --key) mode="key"; [ $# -ge 3 ] || die "--key needs SOURCE and COUNTER"; src="$2"; seq="$3"; shift 2 ;;
    --at) [ $# -ge 2 ] || die "--at needs an instant"; at="$2"; shift ;;
    --sector) [ $# -ge 2 ] || die "--sector needs a value"; sector="$2"; shift ;;
    -h|--help) sed -n '2,13p' "$0"; exit 0 ;;
    *) die "unknown option: $1" ;;
  esac
  shift
done

if [ "$mode" = "key" ]; then
  [[ "$src" =~ ^[a-z0-9]{1,12}$ ]] || die "source must be 1-12 lowercase letters or digits"
  [[ "$seq" =~ ^[0-9]{1,6}$ ]] || die "counter must be 1-6 digits"
fi
if [ -n "$sector" ]; then
  [[ "$sector" =~ ^[NESW][0-9]{1,3}$ ]] || die "sector looks like W270"
fi

if [ -n "$at" ]; then
  now=$(date -u -d "$at" +%s.%N 2>/dev/null) || die "cannot read instant: $at"
else
  now=$(date -u +%s.%N)
fi
secs=${now%.*}
nanos=$((10#${now#*.}))

witness_base=$(date -u -d "@$secs" +%Y%m%d%H%M%S)
ms=$(printf '%03d' $((nanos / 1000000)))
us=$(printf '%03d' $(((nanos / 1000) % 1000)))
witness="${witness_base}${ms}"

# centesimal unit: 10,000 units per UTC day, 8.64 s each
sod=$((secs % 86400))
unit=$(printf '%04d' $(((sod * 1000 + 10#$ms) * 10000 / 86400000)))

# cycle and day of cycle. A cycle starts each 22 Nov (UTC).
today_midnight=$((secs - sod))
y=$(date -u -d "@$secs" +%Y)
md=$(date -u -d "@$secs" +%m%d)
if [ $((10#$md)) -ge 1122 ]; then start_year=$y; else start_year=$((y - 1)); fi
cycle=$((start_year - EPOCH_YEAR + 1))
[ "$cycle" -ge 1 ] || die "instant is before the epoch ($EPOCH_DATE)"
start_midnight=$(date -u -d "${start_year}-11-22" +%s)
day=$(((today_midnight - start_midnight) / 86400 + 1))
day3=$(printf '%03d' "$day")

if [ "$day" -le 364 ]; then
  lunation=$(((day - 1) / 28 + 1))
  lday=$(((day - 1) % 28 + 1))
  where="lunation $lunation, day $lday"
else
  where="Nullus day"
fi

stardate="${ITERATION}.c${cycle}.${day3}.${unit}"
[ -n "$sector" ] && stardate="${stardate} / ${sector}"

case "$mode" in
  witness)  echo "$witness" ;;
  unit)     echo "$unit" ;;
  stardate) echo "$stardate" ;;
  key)      echo "${witness}${us}-${src}-$(printf '%04d' "$((10#$seq))")" ;;
  all)
    echo "utc:       $(date -u -d "@$secs" +%Y-%m-%dT%H:%M:%S).${ms}Z"
    echo "witness:   ∰ ${witness}"
    echo "key:       ${witness}${us}-{source}-{counter}"
    echo "unit:      ${unit}"
    echo "stardate:  ${stardate}"
    echo "cycle:     c${cycle}, day ${day} (${where})"
    echo "gregorian: $(date -u -d "@$secs" +%Y-%m-%d), day $(date -u -d "@$secs" +%j) of the year"
    ;;
esac
