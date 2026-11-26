"""Build dist/learning-quest.html for publishing as a claude.ai artifact.
The page body only (the host adds the doctype/head); CSS is inlined, scripts load from js/ and data/."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
css = open(os.path.join(ROOT, "css", "app.css"), encoding="utf-8").read()
scripts = re.findall(r'<script src="([^"]+)"></script>', idx)
out = ['<title>Learning Quest</title>',
       '<meta name="description" content="Adaptive FAST practice and teaching for Evie and Edison.">',
       '<style>\n' + css + '\n</style>',
       '<main id="app"><div class="center-screen"><div class="spinner"></div></div></main>']
out += [f'<script src="{s}"></script>' for s in scripts]
os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
open(os.path.join(ROOT, "dist", "learning-quest.html"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("scripts:", scripts)
