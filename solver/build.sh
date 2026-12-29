#!/bin/sh
# Rebuilds exact.wasm and table.bin. Needs gcc, clang, wasm-ld and Node. Run research/solver/build.sh first for the table.
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -msimd128 -mbulk-memory -O3 -nostdlib -Wl,--no-entry -Wl,--export-dynamic -Wl,--export=__heap_base -Wl,--initial-memory=79691776 -fvisibility=hidden exact.c -o exact.wasm
if [ "$1" = table ]; then node pack.mjs; fi
