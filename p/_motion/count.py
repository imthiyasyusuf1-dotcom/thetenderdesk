#!/usr/bin/env python3
"""Cookieless page totals for /p/ mock-ups via Cloudflare Web Analytics (free, no cookies).
Dashboard: dash.cloudflare.com > Web Analytics > thetenderdesk.co.uk (login in Keychain: cloudflare-dashboard).
Never touches client sites. Usage: python3 p/_motion/count.py  (adds it to every mock-up, safe to re-run)"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOKEN = "9dc2ba9c32d444a988f5b9820c9dea84"  # public: it ships in the page
SKIP = {"dorquip", "freshspot", "majornoors", "7ei8ht6", "7ei8ht6-properties", "_motion"}
NOTE = "Page views here are counted without cookies. No personal details are stored."
# not loaded for file:// previews or our own ?v= checks, so they do not count as opens
TAG = (f'<p style="margin:0;padding:8px 22px 96px;font:12px/1.5 system-ui,sans-serif;text-align:center;opacity:.6">{NOTE}</p>\n'
       '<script>if(location.protocol!=="file:"&&!/[?&]v=/.test(location.search)){var c=document.createElement("script");'
       'c.type="module";c.src="https://static.cloudflareinsights.com/beacon.min.js";'
       f'c.setAttribute("data-cf-beacon",\'{{"token":"{TOKEN}"}}\');document.body.appendChild(c)}}</script><!--td-count-->\n')


def add(path) -> bool:
    path = pathlib.Path(path).resolve()
    if path.relative_to(ROOT).parts[0] in SKIP or path.name != "index.html":
        return False
    s = path.read_text(encoding="utf-8")
    if "td-count" in s or "</body>" not in s:
        return False
    i = s.rfind("</body>")
    path.write_text(s[:i] + TAG + s[i:], encoding="utf-8")
    return True


if __name__ == "__main__":
    print(sum(add(f) for f in sorted(ROOT.glob("*/index.html"))), "pages updated")
