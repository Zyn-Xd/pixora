#!/usr/bin/env bash
# Builds a single self-contained preview/dist/index.html (needs: npm i --no-save esbuild @tailwindcss/cli)
set -e
cd "$(dirname "$0")/.."
mkdir -p preview/dist
npx esbuild preview/main.jsx --bundle --minify --jsx=automatic --alias:@=. --define:process.env.NODE_ENV='"production"' --outfile=preview/dist/app.js --log-level=error
npx @tailwindcss/cli -i app/globals.css -o preview/dist/app.css --minify 2>/dev/null
python3 - <<'PY'
css=open('preview/dist/app.css').read(); js=open('preview/dist/app.js').read().replace('</script>','<\\/script>')
open('preview/dist/index.html','w').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pixora — A design studio with a spark</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap">
<style>:root{{--font-inter-tight:"Inter Tight";--font-instrument-serif:"Instrument Serif";--font-jetbrains-mono:"JetBrains Mono"}}</style>
<style>{css}</style></head>
<body class="min-h-screen"><div id="root"></div><script>{js}</script></body></html>''')
PY
echo built
