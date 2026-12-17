#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh

set -euo pipefail

changeset version

scripts/release/format-changelog.js
scripts/release/synchronize-versions.js
scripts/release/update-comment.js

oz-docs update-version
