#!/bin/bash
# name start dur fps cols
V=${1:?путь к ролику}
while read name st dur fps cols; do
  [ -z "$name" ] && continue
  n=$(python3 -c "import math;print(math.ceil($dur*$fps))"); rows=$(( (n+cols-1)/cols ))
  w=$(( 1920 / cols ))
  ffmpeg -nostdin -v error -y -ss $st -t $dur -i "$V" -vf "fps=$fps,scale=$w:-2,drawtext=fontfile=/System/Library/Fonts/Supplemental/Arial.ttf:text='%{pts\:flt\:$st}':x=6:y=6:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.7,tile=${cols}x${rows}:padding=4:color=white" -frames:v 1 -q:v 3 "$(dirname "$0")/$name.jpg" && echo "$name ok ($n кадров)"
done
