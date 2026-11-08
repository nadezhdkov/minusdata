#!/bin/sh
# usage: javap-all.sh <tag>  (runs inside the container: /w is the scratchpad)
set -e
tag=$1
rm -rf /out/$tag /tmp/x$tag && mkdir -p /out/$tag /tmp/x$tag && cd /tmp/x$tag && jar xf /w/inner$tag.jar
cd /tmp/x$tag
find net/minecraft/network net/minecraft/core -name '*.class' | sed 's/\.class$//; s#/#.#g' > /tmp/cl$tag.txt
wc -l /tmp/cl$tag.txt
while read c; do
  f=$(echo "$c" | tr '$' '_')
  javap -p -c -constants -classpath /tmp/x$tag "$c" 2>/dev/null | sed -E 's/^ *Compiled from.*//; /LineNumberTable/d' > "/out/$tag/$f.txt" || true
done < /tmp/cl$tag.txt
ls /out/$tag | wc -l
