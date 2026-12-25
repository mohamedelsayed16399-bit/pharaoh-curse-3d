import sys, json
from playwright.sync_api import sync_playwright
base, out = sys.argv[1].rstrip('/'), sys.argv[2]
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
    pg.on("requestfailed", lambda r: errs.append(f"reqfail: {r.url}"))
    pg.goto(base + "/index.html?test=1&gallery=1&god=1&pets=1", wait_until="load", timeout=60000)
    pg.wait_for_function("typeof window.__sim === 'function'", timeout=60000)
    pg.evaluate("document.getElementById('play').click()")
    pg.wait_for_timeout(1600)
    pg.screenshot(path=out, timeout=90000)
    b.close()
print("ERRORS:", json.dumps(errs, ensure_ascii=False))
