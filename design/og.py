"""Renders public/og-en.png and og-es.png (1200x630) from the home statement in src/i18n/ui.ts.
Run after changing the name, role or statement: python3 design/og.py"""
import re, base64, pathlib, asyncio
from playwright.async_api import async_playwright
R = pathlib.Path(__file__).resolve().parent.parent
ui = (R/'src/i18n/ui.ts').read_text()
stm = re.findall(r"introStatement: '((?:[^'\\]|\\.)*)'", ui)
role = {'en': 'Senior Product Designer · Barcelona', 'es': 'Senior Product Designer · Barcelona'}
NAME = 'Lucía Lemos Badenas'
b64 = lambda p: base64.b64encode((R/p).read_bytes()).decode()
inter = b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
inter_x = b64('node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2')
news = b64('node_modules/@fontsource/newsreader/files/newsreader-latin-400-normal.woff2')
photo = b64('public/photo-portrait.jpg')
def page(statement, r):
    return f'''<html><head><style>
@font-face{{font-family:I;src:url(data:font/woff2;base64,{inter}) format('woff2');font-weight:100 900}}
@font-face{{font-family:I;src:url(data:font/woff2;base64,{inter_x}) format('woff2');font-weight:100 900;unicode-range:U+0100-024F}}
@font-face{{font-family:N;src:url(data:font/woff2;base64,{news}) format('woff2')}}
html,body{{margin:0;width:1200px;height:630px;background:#fff;color:#17171a}}
.w{{padding:96px 96px 0}} img{{width:120px;height:120px;border-radius:12px;object-fit:cover;display:block}}
.n{{font:500 28px/1.3 I;margin-top:52px;letter-spacing:-.01em}} .r{{font:400 24px/1.3 I;color:#76767a;margin-top:6px}}
.s{{font:400 46px/1.38 N;letter-spacing:-.01em;margin-top:40px;max-width:1010px}}
</style></head><body><div class="w"><img src="data:image/jpeg;base64,{photo}"><div class="n">{NAME}</div><div class="r">{r}</div><div class="s">{statement}</div></div></body></html>'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome')
        pg = await b.new_page(viewport={'width': 1200, 'height': 630})
        for lang, s in zip(('en', 'es'), stm):
            await pg.set_content(page(s.replace("\\'", "’"), role[lang])); await pg.wait_for_timeout(400)
            await pg.screenshot(path=str(R/f'public/og-{lang}.png'))
        await b.close()
asyncio.run(main())
