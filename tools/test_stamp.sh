#!/usr/bin/env bash
# Offline checks for tools/stamp.sh. Fixed instants, no network.
set -uo pipefail
cd "$(dirname "$0")/.."

fail=0
check() { # label expected actual
  if [ "$2" = "$3" ]; then echo "ok   $1"; else echo "FAIL $1: expected '$2', got '$3'"; fail=1; fi
}
s() { bash tools/stamp.sh "$@"; }

check "epoch moment unit"          "4208"                      "$(s --at 2026-11-22T10:06:00Z --unit)"
check "epoch moment stardate"      "22.c1.001.4208"            "$(s --at 2026-11-22T10:06:00Z --stardate)"
check "first day, midnight"        "22.c1.001.0000"            "$(s --at 2026-11-22T00:00:00Z --stardate)"
check "end of day"                 "22.c1.001.9999"            "$(s --at 2026-11-22T23:59:59.999Z --stardate)"
check "2026-12-03 10:47:13"        "22.c1.012.4494"            "$(s --at 2026-12-03T10:47:13Z --stardate)"
check "sector suffix"              "22.c1.012.4494 / W270"     "$(s --at 2026-12-03T10:47:13Z --stardate --sector W270)"
check "31 Dec 2026 is day 40"      "22.c1.040.0000"            "$(s --at 2026-12-31T00:00:00Z --stardate)"
check "1 Jan 2027 is day 41"       "22.c1.041.0000"            "$(s --at 2027-01-01T00:00:00Z --stardate)"
check "day 364 closes lunation 13" "22.c1.364.0000"            "$(s --at 2027-11-20T00:00:00Z --stardate)"
check "Nullus day"                 "22.c1.365.0000"            "$(s --at 2027-11-21T00:00:00Z --stardate)"
check "cycle 2 begins"             "22.c2.001.0000"            "$(s --at 2027-11-22T00:00:00Z --stardate)"
check "leap Nullus day 366"        "22.c2.366.0000"            "$(s --at 2028-11-21T00:00:00Z --stardate)"
check "cycle 3 begins"             "22.c3.001.0000"            "$(s --at 2028-11-22T00:00:00Z --stardate)"
check "witness is 17 digits"       "20261203104713123"         "$(s --at 2026-12-03T10:47:13.123456Z --witness)"
check "turn key is 20 digits + tag" "20261203104713123456-nav1-0007" "$(s --at 2026-12-03T10:47:13.123456Z --key nav1 7)"

check "counter with leading zero is decimal" "20261203104713123456-nav1-0008" "$(s --at 2026-12-03T10:47:13.123456Z --key nav1 08)"
check "counter 000009"             "20261203104713123456-nav1-0009" "$(s --at 2026-12-03T10:47:13.123456Z --key nav1 000009)"

if s --at 2026-11-21T23:59:59Z --stardate >/dev/null 2>&1; then
  echo "FAIL before-epoch instant should be refused"; fail=1
else
  echo "ok   before-epoch instant refused"
fi
if s --key Bad 1 >/dev/null 2>&1; then echo "FAIL bad source accepted"; fail=1; else echo "ok   bad source refused"; fi

exit $fail
