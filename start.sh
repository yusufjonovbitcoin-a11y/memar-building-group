#!/usr/bin/env bash
cd "$(dirname "$0")"
echo "=========================================================="
echo " APEX CONSTRUCTION — 2025 Luxury Architecture Website"
echo "=========================================================="
echo "Ishga tushirilmoqda..."

# Check if python3 is available to serve local media with proper MIME types
if command -v python3 >/dev/null 2>&1; then
    echo "Lokal server 8080-portda yoqilmoqda: http://localhost:8080"
    (sleep 1.2 && (xdg-open "http://localhost:8080" || google-chrome "http://localhost:8080" || x-www-browser "http://localhost:8080") >/dev/null 2>&1) &
    python3 -m http.server 8080
else
    echo "Brauzerda ochilmoqda..."
    xdg-open "index.html" || google-chrome "index.html" || x-www-browser "index.html"
fi
