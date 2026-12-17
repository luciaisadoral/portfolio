"""Renders design/access-to-justice.html to src/assets/work/access-to-justice/{name}-{lang}.png"""
import os
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(H,'..','src','assets','work','access-to-justice')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
    for lang in ('en','es'):
        pg=b.new_page(viewport={'width':1400,'height':1000},device_scale_factor=2)
        pg.goto(f'file://{H}/access-to-justice.html?lang={lang}'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        for i in pg.evaluate("[...document.querySelectorAll('section')].map(s=>s.id)"):
            pg.query_selector(f'#{i} > .comp').screenshot(path=os.path.join(OUT,f"{i.replace('sh-','')}-{lang}.png"))
    b.close()
