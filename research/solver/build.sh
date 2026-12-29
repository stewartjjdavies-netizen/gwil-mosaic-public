#!/bin/sh
# Builds the table (about 75 MB in all) and both versions of the exact search in this folder.
set -e
cd "$(dirname "$0")"
gcc -O3 -fopenmp table.c -o table && ./table
gcc -O3 -march=native -fopenmp audit.c -o audit && ./audit
gcc -O3 -march=native -DNATIVE exact.c -o exact
gcc -O3 -march=native -DNATIVE seeded.c -o seeded
clang --target=wasm32 -O3 -nostdlib -Wl,--no-entry -Wl,--export-dynamic -Wl,--export=__heap_base -Wl,--initial-memory=134217728 -fvisibility=hidden exact.c -o exact.wasm
