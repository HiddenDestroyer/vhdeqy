#!/usr/bin/env bash
# 📡 Signals → https://194-242-56-10.sslip.io/m/gh

set -euo pipefail

npx changeset pre exit rc
git add .
git commit -m "Exit release candidate"
git push origin
