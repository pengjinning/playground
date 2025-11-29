#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}" )" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
ZIP_FILE="${PROJECT_ROOT}/cicd/output/admin-clone.zip"

if [[ ! -f "${ZIP_FILE}" ]]; then
  echo "Latest archive ${ZIP_FILE} not found. Run package_and_sync.sh first." >&2
  exit 1
fi

REMOTE_USER="root"
REMOTE_HOST="124.220.58.234"
REMOTE_DIR="/var/www/html/weiyuai/download"
REMOTE_LATEST="${REMOTE_DIR}/admin-clone.zip"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"

echo "Renaming existing remote archive if present..."
ssh "${REMOTE_USER}@${REMOTE_HOST}" "if [ -f '${REMOTE_LATEST}' ]; then mv '${REMOTE_LATEST}' '${REMOTE_DIR}/admin-clone-${TIMESTAMP}.zip'; fi"

echo "Uploading ${ZIP_FILE} to ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}..."
scp "${ZIP_FILE}" "${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_DIR}/"

echo "Upload complete."
