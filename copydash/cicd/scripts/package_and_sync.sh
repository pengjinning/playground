#!/usr/bin/env bash
set -euo pipefail

# Absolute path to this script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}" )" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
TARGET_REPO_PATH="/Users/ningjinpeng/Desktop/git/github/admin-clone"
ZIP_BASENAME="admin-clone"
ZIP_LATEST_NAME="${ZIP_BASENAME}.zip"
ZIP_OUTPUT_DIR="${PROJECT_ROOT}/cicd/output"
ZIP_LATEST_PATH="${ZIP_OUTPUT_DIR}/${ZIP_LATEST_NAME}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
COMMIT_MESSAGE="chore: update admin-clone dist"

mkdir -p "${ZIP_OUTPUT_DIR}"

pushd "${PROJECT_ROOT}" >/dev/null

echo "[1/5] Installing dependencies (if needed)..."
npm install >/dev/null

echo "[2/5] Running build..."
npm run build

if [[ ! -d "${PROJECT_ROOT}/dist" ]]; then
  echo "Build succeeded but dist/ folder not found" >&2
  exit 1
fi

echo "[3/5] Creating archive ${ZIP_LATEST_PATH}..."
if [[ -f "${ZIP_LATEST_PATH}" ]]; then
  mv "${ZIP_LATEST_PATH}" "${ZIP_OUTPUT_DIR}/${ZIP_BASENAME}-${TIMESTAMP}.zip"
fi
(cd "${PROJECT_ROOT}" && zip -r "${ZIP_LATEST_PATH}" dist >/dev/null)

echo "[4/5] Copying archive to ${TARGET_REPO_PATH}..."
mkdir -p "${TARGET_REPO_PATH}"
TARGET_ZIP="${TARGET_REPO_PATH}/${ZIP_LATEST_NAME}"
if [[ -f "${TARGET_ZIP}" ]]; then
  mv "${TARGET_ZIP}" "${TARGET_REPO_PATH}/${ZIP_BASENAME}-${TIMESTAMP}.zip"
fi
cp "${ZIP_LATEST_PATH}" "${TARGET_REPO_PATH}/"

ARCHIVE_IN_TARGET="${TARGET_REPO_PATH}/${ZIP_LATEST_NAME}"

if [[ -d "${PROJECT_ROOT}/dist" ]]; then
  rsync -a --delete "${PROJECT_ROOT}/dist/" "${TARGET_REPO_PATH}/dist/"
fi

echo "[5/5] Committing changes inside ${TARGET_REPO_PATH}..."
pushd "${TARGET_REPO_PATH}" >/dev/null

git add "dist" "${ZIP_LATEST_NAME}" || true
if git diff --cached --quiet; then
  echo "No changes to commit."
else
  git commit -m "${COMMIT_MESSAGE}"
fi

popd >/dev/null
popd >/dev/null

echo "Done. Archive stored at ${ARCHIVE_IN_TARGET}."
