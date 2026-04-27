#!/usr/bin/env bash
set -euo pipefail

# Load local env files into process before Next starts.
if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

if [[ -f .env.local ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env.local
  set +a
fi

# Ensure proxy is available before Node process starts.
export NODE_USE_ENV_PROXY=1
export HTTP_PROXY="http://127.0.0.1:6984"
export HTTPS_PROXY="http://127.0.0.1:6984"

exec next dev
