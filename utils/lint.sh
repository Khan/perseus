#!/bin/bash

set -eo pipefail

# Reads a list of files from standard input and checks formatting and lint in
# each one. Given `--fix`, fixes lint/formatting.

files="$(cat)"

if [ "$1" == "--fix" ]; then
    lint_opts="--fix"
    oxfmt_opts=""
else
    lint_opts=""
    oxfmt_opts="--check"
fi

# We use `tr` and `xargs -0` to operate on null-separated filenames. This
# ensures that xargs won't misinterpret filenames with spaces as multiple
# files.

# Run oxfmt first since it's faster and less likely to fail (it pretty much
# only fails on syntax errors, in which case oxlint would fail too).
echo "$files" \
    | tr '\n' '\0' \
    | xargs -r -0 pnpm oxfmt --no-error-on-unmatched-pattern $oxfmt_opts

# The `|| true` is needed to allow this command to exit 0 when grep doesn't
# find any JavaScript files.
echo "$files" \
    | ( grep -E "\.(js|jsx|cjs|mjs|ts|tsx|cts|mts)$" || true ) \
    | tr '\n' '\0' \
    | xargs -r -0 pnpm oxlint --no-error-on-unmatched-pattern $lint_opts

# Checks for adjacent text nodes, which oxlint can't do (see .eslintrc.js).
echo "$files" \
    | ( grep -E "\.(ts|tsx|mts)$" || true ) \
    | tr '\n' '\0' \
    | xargs -r -0 pnpm eslint --no-inline-config
