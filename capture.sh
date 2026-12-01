#!/usr/bin/env bash
# Capture the running preview at CAPTURE_URL into CAPTURE_DIR.
# Capture evidence is deliberately kept outside the source tree.
set -euo pipefail
cd "$(dirname "$0")"

PROJECT_DIR="$(pwd -P)"
: "${CAPTURE_URL:?Set CAPTURE_URL to the running preview URL.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to a directory outside the project.}"
RUNTIME_DIR="${RUNTIME_DIR:-${OMGITHUB_RUNTIME_DIR:-}}"
export RUNTIME_DIR

case "$CAPTURE_DIR" in
  "$PROJECT_DIR"|"$PROJECT_DIR"/*)
    echo "CAPTURE_DIR must be outside the source tree: $PROJECT_DIR" >&2
    exit 1
    ;;
esac

run() {
  local label="$1"
  shift
  printf '[timing] %s\n' "$label"
  /usr/bin/time -p "$@"
}

run 'prepare capture directory' mkdir -p "$CAPTURE_DIR"
printf '[capture] url=%s dir=%s\n' "$CAPTURE_URL" "$CAPTURE_DIR"
run 'capture desktop and mobile views' node scripts/capture.mjs
