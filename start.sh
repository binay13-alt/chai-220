#!/bin/sh
set -e
cd "$(dirname "$0")"
[ -f node_modules/.ok ] || { npm install; touch node_modules/.ok; }
[ -f .next/BUILD_ID ] || npm run build
echo "Open http://localhost:3000"
npm start
