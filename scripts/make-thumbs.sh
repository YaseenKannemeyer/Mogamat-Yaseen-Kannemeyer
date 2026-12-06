#!/usr/bin/env bash
# Makes the 160w and 600w list-thumbnail variants that ExpandableCard's srcset
# expects, next to each project image's full-size .webp and .avif.
#
#   scripts/make-thumbs.sh                          # every project image
#   scripts/make-thumbs.sh my-new-project           # just one (base name, no extension)
#
# Needs macOS sips plus `brew install webp libavif` (cwebp, avifenc).
# Each variant is made from its own format's original so the crop matches.
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)/public/assets/projectimages"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

for tool in sips cwebp avifenc; do
  command -v "$tool" >/dev/null || { echo "missing: $tool" >&2; exit 1; }
done

if [ $# -gt 0 ]; then
  bases=("$@")
else
  bases=()
  for f in "$DIR"/*.webp; do
    b="$(basename "$f" .webp)"
    [[ "$b" =~ -(160|600)w$ ]] || bases+=("$b")
  done
fi

for b in "${bases[@]}"; do
  for w in 160 600; do
    if [ -f "$DIR/$b.webp" ]; then
      sips -s format png --resampleWidth "$w" "$DIR/$b.webp" --out "$TMP/w.png" >/dev/null
      cwebp -quiet -q 80 -m 6 "$TMP/w.png" -o "$DIR/$b-${w}w.webp"
    fi
    if [ -f "$DIR/$b.avif" ]; then
      sips -s format png --resampleWidth "$w" "$DIR/$b.avif" --out "$TMP/a.png" >/dev/null
      avifenc -q 60 -s 4 "$TMP/a.png" "$DIR/$b-${w}w.avif" >/dev/null
    fi
  done
  echo "thumbs: $b"
done
