#!/usr/bin/env bash
set -euo pipefail

# Deploys the built static site to the remote server.
# Usage:
#   DEPLOY_USER=ubuntu ./cicd/scripts/deploy.sh
# Optional env vars:
#   DEPLOY_HOST   - defaults to 154.89.155.120
#   DEPLOY_PATH   - defaults to /var/www/html/adminclone
#   DEPLOY_USER   - defaults to root
#   DEPLOY_PORT   - defaults to 22
#   BUILD_CMD     - override build command (default runs pnpm install+build)

PROJECT_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DIST_DIR="$PROJECT_ROOT/dist"
REMOTE_HOST="${DEPLOY_HOST:-154.89.155.120}"
REMOTE_PATH="${DEPLOY_PATH:-/var/www/html/adminclone}"
REMOTE_USER="${DEPLOY_USER:-root}"
REMOTE_PORT="${DEPLOY_PORT:-22}"

DEFAULT_BUILD_CMD="pnpm install --frozen-lockfile && pnpm build"
if [ ! -f "$PROJECT_ROOT/pnpm-lock.yaml" ]; then
  DEFAULT_BUILD_CMD="pnpm install --no-frozen-lockfile && pnpm build"
fi
BUILD_CMD="${BUILD_CMD:-$DEFAULT_BUILD_CMD}"

cd "$PROJECT_ROOT"

echo "[deploy] Running build command: $BUILD_CMD"
# shellcheck disable=SC2086
bash -c "$BUILD_CMD"

if [ ! -d "$DIST_DIR" ]; then
  echo "[deploy] dist directory not found. Build may have failed." >&2
  exit 1
fi

echo "[deploy] Creating remote directory"
ssh -p "$REMOTE_PORT" "$REMOTE_USER@$REMOTE_HOST" "mkdir -p '$REMOTE_PATH'"

echo "[deploy] Uploading dist contents via rsync"
rsync -az --delete -e "ssh -p $REMOTE_PORT" "$DIST_DIR/" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/"

echo "[deploy] Done. Site available at $REMOTE_HOST:$REMOTE_PATH"
