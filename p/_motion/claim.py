#!/usr/bin/env python3
"""Owner "I want this page" block on /p/ mock-up pages (idempotent, 25 Dec 2026).
Usage: python3 p/_motion/claim.py <slug> "<Business name>"
One tap opens an email to hello@ with the business name already in it, so the reply watch picks it up.
Price matches send_auto.PRICE. The free Google fix line removes itself after 31 Jan 2027. Never on client sites."""
import html, pathlib, re, sys, urllib.parse

SKIP = {"dorquip", "freshspot", "majornoors", "7ei8ht6", "7ei8ht6-properties", "_motion"}
TO = "hello@thetenderdesk.co.uk"
MARK = "<!--td-claim-->"


def mailto(name):
    q = urllib.parse.urlencode({"subject": f"Yes please: {name}",
                                "body": f"Hi Yusuf,\n\nI'd like the page you made for {name}.\n\nAnything I want changed:\n\n"},
                               quote_via=urllib.parse.quote)
    return html.escape(f"mailto:{TO}?{q}", quote=True)


def blocks(name):
    n, m = html.escape(name), mailto(name)
    top = (f'{MARK}<style>.tdc-top{{display:block;text-align:center;padding:10px 16px;background:#111;color:#fff;'
           'font:600 14px/1.4 system-ui,sans-serif;text-decoration:none}.tdc-top u{text-underline-offset:3px;white-space:nowrap}'
           '.tdc{max-width:1180px;margin:56px auto 0;padding:0 22px}.tdc>div{background:#fff;color:#141414;border:2px solid #141414;'
           'border-radius:22px;padding:30px 22px;font:16px/1.55 system-ui,sans-serif}.tdc b{display:block;font-size:24px;line-height:1.2;margin-bottom:10px}'
           '.tdc p{margin:0 0 12px}.tdc a{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:999px;'
           'background:#141414;color:#fff;font-weight:700;text-decoration:none;max-width:380px;margin-top:18px}.tdc small{display:block;margin-top:12px;color:#555}</style>'
           f'<a class="tdc-top" href="#keep">Made for {n}. Yours? <u>Keep this page</u></a>{MARK}')
    end = (f'{MARK}<div class="tdc" id="keep"><div><b>Is this your business?</b>'
           f'<p>This page can be yours. I\'ll swap in your own photos and wording and put it live on your domain.</p>'
           '<p><strong>£25 for the first 6 months, hosting included, then £75 a year.</strong></p>'
           '<p data-tdc-offer>Until 31 Jan I\'ll also fix your Google listing free (normally £49).</p>'
           f'<a href="{m}">Yes, I want this page</a><small>Or email {TO}. No payment on this page.</small></div></div>'
           '<script>if(Date.now()>Date.parse("2027-02-01T00:00:00Z"))document.querySelectorAll("[data-tdc-offer]").forEach(function(e){e.remove()})</script>'
           f'{MARK}')
    return top, end


def add(path, name):
    path = pathlib.Path(path)
    if path.parent.name in SKIP:
        return "skip"
    s = path.read_text(encoding="utf-8")
    s = re.sub(f"(?s){MARK}.*?{MARK}\n?", "", s)  # rebuild cleanly
    top, end = blocks(name)
    s, a = re.subn(r"(<body[^>]*>)", lambda m: m.group(1) + top, s, count=1)
    i = s.find("<footer")
    if i < 0:
        i = s.rfind("</body>")
    if not a or i < 0:
        return "no body"
    path.write_text(s[:i] + end + "\n" + s[i:], encoding="utf-8")
    return "added"


if __name__ == "__main__":
    root = pathlib.Path(__file__).resolve().parent.parent
    print(add(root / sys.argv[1] / "index.html", sys.argv[2]))
