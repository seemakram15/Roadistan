#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

# npm can inject a prefix that makes nvm refuse to switch versions.
unset npm_config_prefix

if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # Load nvm so we can use the repo-pinned Node version.
  . "$HOME/.nvm/nvm.sh"
elif [ -s "/opt/homebrew/opt/nvm/nvm.sh" ]; then
  . "/opt/homebrew/opt/nvm/nvm.sh"
fi

if command -v nvm >/dev/null 2>&1 && [ -f .nvmrc ]; then
  nvm use
fi

PORT="${PORT:-3003}"

if command -v lsof >/dev/null 2>&1; then
  PIDS="$(lsof -ti ":${PORT}" || true)"
  if [ -n "${PIDS}" ]; then
    kill ${PIDS} || true
  fi
fi

pkill -f "next dev --port ${PORT}" || true

exec npm run dev -- --port "${PORT}"
