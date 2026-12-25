import sys, json
from playwright.sync_api import sync_playwright
base = sys.argv[1].rstrip('/')
errs, out = [], {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
    pg.on("response", lambda r: errs.append(f"http{r.status}: {r.url}") if r.status >= 400 else None)
    pg.on("requestfailed", lambda r: errs.append(f"reqfail: {r.url}"))
    # boot + full auto run past first boss (240s) toward final boss, god off
    pg.goto(base + "/index.html?test=1&pets=1", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2500)
    out['boot'] = pg.evaluate("({sim: typeof window.__sim, menu: document.getElementById('menu').classList.contains('on')})")
    out['run300'] = pg.evaluate("window.__sim(300)")
    # map 2 + curse 2, boss early via b1/b2 params
    pg.goto(base + "/index.html?test=1&map=2&curse=2&b1=20&b2=60&pets=1", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2500)
    out['map2boss'] = pg.evaluate("window.__sim(90)")
    # map 3 (Nile) + sobek boss variant
    pg.goto(base + "/index.html?test=1&map=3&b1=15&b2=9999&pets=1", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2500)
    out['map3boss'] = pg.evaluate("window.__sim(60)")
    # gallery: every model builds + animates a few real frames
    pg.goto(base + "/index.html?test=1&gallery=1&god=1&pets=1", wait_until="load", timeout=60000)
    pg.wait_for_timeout(2500)
    pg.evaluate("document.getElementById('play').click()")
    pg.wait_for_timeout(2500)
    out['gallery'] = pg.evaluate("({hud: document.getElementById('hud').classList.contains('on')})")
    out['saves'] = pg.evaluate("Object.keys(localStorage)")
    b.close()
print(json.dumps(out, ensure_ascii=False, indent=1)[:4000])
print("ERRORS:", json.dumps(errs, ensure_ascii=False))
assert not errs, errs
for k in ('run300', 'map2boss', 'map3boss'):
    assert out[k]['err'] is None, (k, out[k]['err'])
print("TEST PASS")
