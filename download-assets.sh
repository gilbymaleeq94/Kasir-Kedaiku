#!/usr/bin/env bash
# Jalankan di komputer Anda (bukan di sandbox). URL Figma kedaluwarsa 7 hari setelah dibuat.
set -e
P="https://www.figma.com/api/mcp/asset/14d25674-5444-4a05-91f9-c341c643ebc4"
mkdir -p assets && cd assets
get(){ curl -fL -o "$1" "$P/$2"; }
get hero.png 5d36a.png
get card-1.png f7eb0.png
get card-2.png 5586d.png
get card-3.png dc382.png
get card-4.png e3492.png
get card-5.png 24cc3.png
get logo.png 09d11.png
get icon-tag.svg a4242.svg
get icon-ticket.svg e387f.svg
get icon-edit.svg cce76.svg
get icon-plus.svg 670ad.svg
get icon-tune.svg c0c82.svg
get icon-check.svg 4a77b.svg
get icon-circle.svg 742c2.svg
get icon-radio-on.svg 9ab25.svg
get icon-radio-off.svg 72c30.svg
get icon-minus.svg 26baf.svg
get icon-bag.svg 940ff.svg
get icon-search.svg 94c15.svg
get icon-bell.svg 7ee9e.svg
echo "Selesai."
