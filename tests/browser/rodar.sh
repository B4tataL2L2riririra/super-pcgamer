#!/bin/sh
# Roda os testes de navegador numa cópia com o catálogo de teste (tests/fixtures), não o real.
set -e
tmp=$(mktemp -d)
cp -r . "$tmp/app"
cd "$tmp/app"
cp tests/fixtures/catalogo.json data/catalogo.json
node scripts/build-static.js
for t in tests/browser/*.py; do echo "== $t"; python3 "$t"; done
