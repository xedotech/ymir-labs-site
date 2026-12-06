#!/usr/bin/env bash
# Downloads byte-identical copies of the Ymir Labs PNG brand assets from the previous site
# (https://ymir-labs.vercel.app) and verifies their SHA-256 hashes.
set -euo pipefail
cd "$(dirname "$0")"
BASE="https://ymir-labs.vercel.app"
curl -fsSL "$BASE/og.png" -o "og.png"
echo "eb37073dca905609767bf51aa9f5599d1551b7d35710cfaf5efdc6202a35910b  og.png" | sha256sum -c -
curl -fsSL "$BASE/wordmark.png" -o "wordmark.png"
echo "8820c67bf06aa286120f8545faf2f966e09ebfe1c9c7067c30588c6642cd2d96  wordmark.png" | sha256sum -c -
curl -fsSL "$BASE/wordmark-cream.png" -o "wordmark-cream.png"
echo "cc85af77e6c1e6a87d339b987de72065621d55565d4147a647d6a8d389c2143a  wordmark-cream.png" | sha256sum -c -
curl -fsSL "$BASE/apple-touch-icon.png" -o "apple-touch-icon.png"
echo "67d6bb89c375959601eb2d3e87d0503f6e6e0fe2cd28eb0ab89720910a7dd851  apple-touch-icon.png" | sha256sum -c -
echo "Brand PNGs ready."
