#!/usr/bin/env bash
set -euo pipefail

# Default direct download link from Google Drive
AUDIO_URL="${1:-https://drive.google.com/uc?export=download&id=1_0vp7LZkFthvUbq7-etJt4fCyx4Eo5ll}"
OUTPUT_PATH="${2:-public/voiceover.mp3}"
META_OUT="${3:-out/audio-meta.json}"

mkdir -p "$(dirname "$OUTPUT_PATH")"
mkdir -p "$(dirname "$META_OUT")"

COOKIE_JAR="$(mktemp)"
TMP_BODY="$(mktemp)"
cleanup() {
  rm -f "$COOKIE_JAR" "$TMP_BODY"
}
trap cleanup EXIT

extract_drive_id() {
  local url="$1"
  if [[ "$url" =~ id=([a-zA-Z0-9_-]+) ]]; then
    echo "${BASH_REMATCH[1]}"
  elif [[ "$url" =~ /file/d/([a-zA-Z0-9_-]+) ]]; then
    echo "${BASH_REMATCH[1]}"
  elif [[ "$url" =~ /d/([a-zA-Z0-9_-]+) ]]; then
    echo "${BASH_REMATCH[1]}"
  else
    echo ""
  fi
}

echo "Downloading audio from: $AUDIO_URL"

DRIVE_ID="$(extract_drive_id "$AUDIO_URL")"
if [[ -n "$DRIVE_ID" ]]; then
  echo "Detected Google Drive file ID: $DRIVE_ID"
  FIRST_URL="https://drive.usercontent.google.com/download?id=${DRIVE_ID}&export=download"
  FINAL_URL="$(curl -sSL -c "$COOKIE_JAR" -b "$COOKIE_JAR" \
    -w '%{url_effective}' -o "$TMP_BODY" \
    "$FIRST_URL")"

  # Check if Google Drive returned a virus-scan confirmation HTML page for large files
  if grep -qiE "confirm=|uuid=" "$TMP_BODY" 2>/dev/null && head -c 512 "$TMP_BODY" | grep -qiE "<!doctype html|<html"; then
    CONFIRM="$(grep -oE 'name="confirm" value="[^"]+"' "$TMP_BODY" | head -n1 | sed -E 's/.*value="([^"]+)"/\1/' || true)"
    UUID="$(grep -oE 'name="uuid" value="[^"]+"' "$TMP_BODY" | head -n1 | sed -E 's/.*value="([^"]+)"/\1/' || true)"
    if [[ -n "$CONFIRM" || -n "$UUID" ]]; then
      echo "Handling Google Drive confirmation token..."
      RETRY_URL="https://drive.usercontent.google.com/download?id=${DRIVE_ID}&export=download&confirm=${CONFIRM:-t}"
      [[ -n "$UUID" ]] && RETRY_URL="${RETRY_URL}&uuid=${UUID}"
      FINAL_URL="$(curl -sSL -c "$COOKIE_JAR" -b "$COOKIE_JAR" \
        -w '%{url_effective}' -o "$TMP_BODY" \
        "$RETRY_URL")"
    fi
  fi
else
  FINAL_URL="$(curl -sSL -w '%{url_effective}' -o "$TMP_BODY" "$AUDIO_URL")"
fi

FILE_SIZE="$(wc -c < "$TMP_BODY" | tr -d ' ')"
echo "Downloaded bytes: $FILE_SIZE (final URL host: $(echo "$FINAL_URL" | sed -E 's#https?://([^/]+).*#\1#'))"

# Reject HTML sign-in / error pages clearly
if [[ "$FILE_SIZE" -lt 1024 ]]; then
  echo "ERROR: Downloaded file is too small (${FILE_SIZE} bytes). It is likely not a valid MP3." >&2
  exit 1
fi

if head -c 512 "$TMP_BODY" | grep -qiE "<!doctype html|<html|accounts\.google\.com|ServiceLogin"; then
  echo "=================================================================" >&2
  echo "ERROR: Google Drive returned an HTML login/error page, NOT an MP3!" >&2
  echo "السبب: ملف Google Drive خاص (مقيّد) أو يتطلب تسجيل دخول." >&2
  echo "الحل:" >&2
  echo "  1) افتح الملف على Google Drive -> المشاركة (Share)" >&2
  echo "  2) غيّر الوصول إلى: أي شخص لديه الرابط (Anyone with the link) - مشاهد (Viewer)" >&2
  echo "  3) أعد تشغيل GitHub Actions." >&2
  echo "بديل: يمكنك رفع ملف الصوت مباشرة داخل المستودع باسم public/voiceover.mp3" >&2
  echo "=================================================================" >&2
  exit 1
fi

if command -v file >/dev/null 2>&1; then
  DETECTED_TYPE="$(file -b "$TMP_BODY")"
  echo "Detected file type: $DETECTED_TYPE"
  if echo "$DETECTED_TYPE" | grep -qiE "HTML|ASCII text|UTF-8 Unicode text|JSON"; then
    echo "ERROR: Downloaded content looks like text/HTML, not audio: $DETECTED_TYPE" >&2
    exit 1
  fi
fi

mv "$TMP_BODY" "$OUTPUT_PATH"
echo "Saved audio to: $OUTPUT_PATH"

DURATION_SEC=""
if command -v ffprobe >/dev/null 2>&1; then
  DURATION_SEC="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$OUTPUT_PATH" 2>/dev/null | head -n1 || true)"
  if [[ -n "$DURATION_SEC" ]]; then
    echo "Detected MP3 duration (ffprobe): ${DURATION_SEC}s"
  else
    echo "WARNING: ffprobe could not read duration. Verifying stream integrity..." >&2
    ffprobe -v error "$OUTPUT_PATH" || exit 1
  fi
fi

if [[ -n "$DURATION_SEC" ]]; then
  cat > "$META_OUT" <<EOF
{
  "audioAvailable": true,
  "durationSeconds": ${DURATION_SEC},
  "sizeBytes": ${FILE_SIZE}
}
EOF
else
  cat > "$META_OUT" <<EOF
{
  "audioAvailable": true,
  "durationSeconds": null,
  "sizeBytes": ${FILE_SIZE}
}
EOF
fi

cat "$META_OUT"
