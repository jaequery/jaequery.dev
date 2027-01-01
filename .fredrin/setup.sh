#!/usr/bin/env bash
# Prepares a fresh checkout: installs the locked dependencies.
# The site needs no .env file, database or other service.
set -euo pipefail
cd "$(dirname "$0")/.."

export CI=true # never stop to ask a question
export COREPACK_ENABLE_DOWNLOAD_PROMPT=0
if command -v corepack >/dev/null 2>&1; then
  corepack pnpm install --frozen-lockfile # uses packageManager's version
else
  npx --yes "$(node -p 'require("./package.json").packageManager')" install --frozen-lockfile
fi
