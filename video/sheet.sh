#!/bin/zsh
# A contact sheet of a scene: ./sheet.sh <scene>
cd "${0:A:h}"; rm -f .work/scenes/$1/peek-*.jpg(N); node render.mjs $1 all || exit 1
n=(.work/scenes/$1/peek-*.jpg); ffmpeg -loglevel error -y -pattern_type glob -i ".work/scenes/$1/peek-*.jpg" -vf "scale=480:-1,tile=4x$(( ($#n+3)/4 ))" -frames:v 1 .work/sheet$1.jpg
