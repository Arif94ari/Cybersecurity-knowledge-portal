#!/usr/bin/env bash
# Copy narration MP3s into public/audio/ from a folder you provide.
# Usage: ./scripts/copy-audio.sh /path/to/audio-folder
set -euo pipefail
SRC="${1:?Usage: ./scripts/copy-audio.sh /path/to/audio-folder}"
mkdir -p public/audio
cp "$SRC"/*.mp3 public/audio/
echo "Copied $(ls public/audio/*.mp3 | wc -l) MP3 files into public/audio/"
