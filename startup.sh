#!/bin/sh
# Idempotent preview startup. Exit fast if the dev server is already healthy.
if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
  exit 0
fi
cd /workspace
nohup npm run dev > /tmp/gate-dev.log 2>&1 &
exit 0
