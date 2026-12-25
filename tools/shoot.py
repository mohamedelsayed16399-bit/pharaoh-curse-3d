import sys, json
from playwright.sync_api import sync_playwright
# usage: shoot.py <base_url> <prefix>
base, prefix = sys.argv[1].rstrip('/'), sys.argv[2]
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1,
                    is_mobile=True, has_touch=True,
                    user_agent="Mozilla/5.0 (Linux; Android 14; SM-A165F) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36")
    pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
    pg.on("response", lambda r: errs.append(f"http{r.status}: {r.url}") if r.status >= 400 else None)
    pg.on("requestfailed", lambda r: errs.append(f"reqfail: {r.url}"))
    # menu
    pg.goto(base + "/index.html?test=1", wait_until="load", timeout=60000)
    pg.wait_for_function("typeof window.__sim === 'function'", timeout=60000)
    pg.wait_for_timeout(800)
    pg.screenshot(path=f"{prefix}-menu.png", timeout=90000)
    print("menu play visible:", pg.evaluate("!!document.getElementById('play') && document.getElementById('menu').classList.contains('on')"))
    # gameplay: sim 25s auto then render a few real frames
    r = pg.evaluate("window.__sim ? window.__sim(25) : 'no __sim (boot failed?)'")
    print("sim25:", json.dumps(r, ensure_ascii=False)[:400])
    pg.wait_for_timeout(1200)
    pg.screenshot(path=f"{prefix}-game.png", timeout=90000)
    # gallery closeup of all enemy types + player
    pg.goto(base + "/index.html?test=1&gallery=1&god=1", wait_until="load", timeout=60000)
    pg.wait_for_function("typeof window.__sim === 'function'", timeout=60000)
    pg.evaluate("document.getElementById('play').click()")
    pg.wait_for_timeout(900)
    pg.screenshot(path=f"{prefix}-closeup.png", timeout=90000)
    b.close()
print("ERRORS:", json.dumps(errs, ensure_ascii=False))
