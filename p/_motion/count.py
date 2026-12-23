#!/usr/bin/env python3
"""Cookieless page totals for /p/ mock-ups: one GoatCounter pixel request, no third-party script.
Off until p/_motion/goatcounter.txt holds the site code. Never touches client sites.
Usage: python3 p/_motion/count.py   (adds it to every mock-up, safe to re-run)"""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {"dorquip", "freshspot", "majornoors", "7ei8ht6", "7ei8ht6-properties", "_motion"}
NOTE = "Page views here are counted without cookies. No personal details are stored."


def add(path) -> bool:
    path = pathlib.Path(path).resolve()
    conf = ROOT / "_motion" / "goatcounter.txt"
    slug = path.relative_to(ROOT).parts[0]
    if slug in SKIP or path.name != "index.html" or not conf.exists():
        return False
    s = path.read_text(encoding="utf-8")
    if "td-count" in s or "</body>" not in s:
        return False
    page = "/" + path.parent.relative_to(ROOT.parent).as_posix() + "/"
    url = f"https://{conf.read_text().strip()}.goatcounter.com/count?p={page}"
    # skips file:// previews and our own ?v= checks, so they do not count as opens
    tag = (f'<p style="margin:0;padding:8px 22px 96px;font:12px/1.5 system-ui,sans-serif;text-align:center;opacity:.6">{NOTE}</p>\n'
           '<script>if(location.protocol!=="file:"&&!/[?&]v=/.test(location.search)){var i=new Image();i.referrerPolicy="no-referrer";'
           f'i.src="{url}&rnd="+Math.random()' '}</script><!--td-count-->\n')
    i = s.rfind("</body>")
    path.write_text(s[:i] + tag + s[i:], encoding="utf-8")
    return True


if __name__ == "__main__":
    if not (ROOT / "_motion" / "goatcounter.txt").exists():
        sys.exit("off: p/_motion/goatcounter.txt missing")
    print(sum(add(f) for f in sorted(ROOT.glob("*/index.html"))), "pages updated")
