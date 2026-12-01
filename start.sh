#!/usr/bin/env bash
# Build and serve the Red Corridor static build for the preview controller.
# Source and build output stay inside PROJECT_DIR; worker metadata stays in
# OPENCODE_WEB_DIR.
set -euo pipefail
cd "$(dirname "$0")"

PROJECT_DIR="$(pwd -P)"
DIST_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DEPLOY_FILE="$WEB_DIR/deployment-output.json"

run() {
  local label="$1"
  shift
  printf '[timing] %s\n' "$label"
  /usr/bin/time -p "$@"
}

printf '[start] project=%s port=%s\n' "$PROJECT_DIR" "$PORT"

# ---- dependencies -------------------------------------------------------
if [[ ! -x node_modules/.bin/vite ]] || { [[ -f package-lock.json ]] && [[ package-lock.json -nt node_modules/.package-lock.json ]]; }; then
  if [[ -f package-lock.json ]]; then
    run 'install dependencies' npm ci --no-audit --no-fund
  else
    run 'install dependencies' npm install --no-audit --no-fund
  fi
fi
[[ -x node_modules/.bin/vite ]] || { echo '[start] vite is not installed' >&2; exit 1; }

# ---- build when the static output is missing or stale -------------------
needs_build=false
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  needs_build=true
else
  for file in index.html package.json package-lock.json vite.config.js vite.config.mjs vite.config.ts vite.config.cjs; do
    if [[ -f "$file" && "$file" -nt "$DIST_DIR/index.html" ]]; then
      needs_build=true
      break
    fi
  done
  if [[ "$needs_build" == false ]]; then
    for dir in src public; do
      if [[ -d "$dir" && -n "$(find "$dir" -type f -newer "$DIST_DIR/index.html" -print -quit)" ]]; then
        needs_build=true
        break
      fi
    done
  fi
  if [[ "$needs_build" == false && ! -d "$DIST_DIR/assets" ]]; then
    needs_build=true
  fi
fi

if [[ "$needs_build" == true ]]; then
  run 'build static site' node node_modules/vite/bin/vite.js build --base ./
else
  printf '[timing] build skipped (dist is current)\n'
fi
[[ -f "$DIST_DIR/index.html" ]] || { echo "[start] missing $DIST_DIR/index.html" >&2; exit 1; }

# ---- deployment metadata -----------------------------------------------
run 'prepare worker metadata directory' mkdir -p "$WEB_DIR"
run 'write deployment-output.json' env \
  PROJECT_DIR="$PROJECT_DIR" \
  DIST_DIR="$DIST_DIR" \
  DEPLOY_FILE="$DEPLOY_FILE" \
  node -e 'const fs = require("node:fs"); fs.writeFileSync(process.env.DEPLOY_FILE, JSON.stringify({ project: process.env.PROJECT_DIR, directory: process.env.DIST_DIR }) + "\n");'
printf '[start] deployment output: %s\n' "$(cat "$DEPLOY_FILE")"

# Vite preview rejects tunnel hostnames unless they are explicitly allowed.
PUBLIC_URL="${APP_URL:-}"
if [[ -z "$PUBLIC_URL" && -f "$WEB_DIR/app-url" ]]; then
  PUBLIC_URL="$(cat "$WEB_DIR/app-url")"
fi
if [[ -n "$PUBLIC_URL" ]]; then
  PUBLIC_HOST="$(node -e 'try { console.log(new URL(process.argv[1]).hostname) } catch {}' "$PUBLIC_URL")"
  if [[ -n "$PUBLIC_HOST" ]]; then
    export __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS="$PUBLIC_HOST"
    printf '[start] allowing preview host %s\n' "$PUBLIC_HOST"
  fi
fi

# ---- serve in the foreground -------------------------------------------
printf '[start] serving %s on 0.0.0.0:%s\n' "$DIST_DIR" "$PORT"
run 'serve static site' node node_modules/vite/bin/vite.js preview --host 0.0.0.0 --port "$PORT" --strictPort
