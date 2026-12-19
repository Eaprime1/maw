#!/usr/bin/env bash
# Scan for unfinished markers — working-note words that signal a fragment needs attention.
#
# Name note (custos queue row H-6, custos #555): these are "unfinished markers".
# "Distressed lexemes" is kept for weight-carrying words; this script does not
# scan those. "REPLACE" was dropped: it is a word with weight, not a marker.
# Not a linter. A listening tool.
set -euo pipefail

ROOT="${1:-.}"

PATTERNS=(
  "TODO"
  "FIXME"
  "BROKEN"
  "placeholder"
  "fill this in"
  "TBD"
  "???"
  "UNKNOWN"
  "My Prima Terminal"
)

echo "Scanning for unfinished markers in: $ROOT"
echo ""

FOUND=0
for PATTERN in "${PATTERNS[@]}"; do
  MATCHES=$(grep -rFin -- "$PATTERN" "$ROOT" \
    --include="*.md" --include="*.sh" --include="*.yaml" --include="*.json" \
    --exclude-dir=".git" 2>/dev/null || true)
  if [[ -n "$MATCHES" ]]; then
    echo "  [$PATTERN]"
    echo "$MATCHES" | sed 's/^/    /'
    echo ""
    FOUND=1
  fi
done

if [[ $FOUND -eq 0 ]]; then
  echo "No unfinished markers found."
fi

echo "---"
echo "Scan complete. Unfinished markers are invitations, not failures."
