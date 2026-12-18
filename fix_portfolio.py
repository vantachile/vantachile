#!/usr/bin/env python3
from pathlib import Path
files = [Path("src/pages/components/about/styles/about.module.scss"), Path("src/components/dom/ScrollChristmasTreeScene.jsx")]
missing = [str(p) for p in files if not p.is_file()]
if missing:
    raise SystemExit("Run from project root; missing: " + ", ".join(missing))
print("Patch files are present. Run: npm ci && npm run build")
