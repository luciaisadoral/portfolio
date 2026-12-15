import asyncio, sys, os
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(HERE,'..','src','assets','work','banking')
only=sys.argv[1:] 
async def main():
    os.makedirs(OUT,exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
        for lang in ['en','es']:
            pg=await b.new_page(viewport={'width':3000,'height':1200},device_scale_factor=2)
            await pg.goto(f'file://{HERE}/screens.html?lang={lang}')
            await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
            ids=await pg.evaluate("[...document.querySelectorAll('section')].map(s=>s.id)")
            for i in ids:
                if only and i not in only: continue
                el=await pg.query_selector(f'#{i} > .comp')
                await el.screenshot(path=os.path.join(OUT,f'{i}-{lang}.png'))
            await pg.close()
        await b.close()
asyncio.run(main())
