#!/bin/bash
# UMICAHI トップページ 完全コピー ローカルサーバー
cd "$(dirname "$0")" || exit 1
PORT="${1:-9234}"
echo "UMICAHI clone を配信します → http://127.0.0.1:${PORT}/"
echo "停止: Ctrl-C"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
