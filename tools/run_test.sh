#!/bin/sh
# Runs tools/test.html in headless Chrome and prints the results block.
DIR="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"
PROFILE=$(mktemp -d)
URL="file:///$(echo "$DIR" | sed 's/ /%20/g')/tools/test.html"
timeout 180 "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --user-data-dir="$PROFILE" \
  --allow-file-access-from-files --virtual-time-budget=180000 --dump-dom "$URL" 2>/dev/null |
  python -c "import sys,re,html;d=sys.stdin.read();m=re.search(r'<pre id=\"out\">(.*?)</pre>',d,re.S);print(html.unescape(m.group(1)) if m else d[:3000])"
rm -rf "$PROFILE"
