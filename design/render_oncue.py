"""Renders design/oncue.html and checks every text: size >= 15px and WCAG AA contrast against the real pixels behind it."""
import io,sys
from PIL import Image
from playwright.sync_api import sync_playwright
def lum(c):
    v=[x/255 for x in c[:3]]; v=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in v]; return .2126*v[0]+.7152*v[1]+.0722*v[2]
def cr(a,b):
    a,b=sorted((lum(a),lum(b)),reverse=True); return (a+.05)/(b+.05)
JS="""()=>{const o=[];const w=document.createTreeWalker(document.body,4);while(w.nextNode()){const n=w.currentNode;if(!n.data.trim()||n.parentElement.closest('script,style'))continue;const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(!b.width)continue;const c=getComputedStyle(n.parentElement);const p=n.parentElement.closest('.ph');const q=p&&p.getBoundingClientRect();const bar=p&&p.querySelector('.tab');const br=bar&&bar.getBoundingClientRect();if(q&&b.top>q.bottom)continue;if(br&&!bar.contains(n)&&b.bottom>br.top)continue;o.push({t:n.data.trim(),x:b.x,y:b.y,w:b.width,h:b.height,s:parseFloat(c.fontSize),g:+c.fontWeight,c:c.color.match(/[0-9.]+/g).map(Number)})}return o}"""
import os
OUT=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','work','oncue')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'); pg=b.new_page(viewport={'width':2400,'height':6000},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('file://'+os.path.join(os.path.dirname(os.path.abspath(__file__)),'oncue.html')); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(400)
    for i in ('cover','calendar','alert','system','future'): pg.query_selector(f'#{i} > div').screenshot(path=f'{OUT}/{i}.png' if i!='future' else f'{OUT}/future-en.png')
    q=b.new_page(viewport={'width':2400,'height':6000},device_scale_factor=2); q.goto(pg.url+'?lang=es'); q.evaluate('document.fonts.ready'); q.wait_for_timeout(400); q.query_selector('#future > div').screenshot(path=f'{OUT}/future-es.png')
    bad=0; mn=(99,''); T=[]
    ids=pg.evaluate("[...document.querySelectorAll('section')].map(e=>e.id)")
    for sid in ids:  # one block at a time, so the capture never exceeds the browser's size limit
        pg.evaluate("i=>document.querySelectorAll('section').forEach(e=>e.style.display=e.id==i?'':'none')",sid)
        t0=pg.evaluate(JS); tag=pg.add_style_tag(content='*{color:transparent!important;-webkit-text-fill-color:transparent!important}.ic{opacity:0}')
        im=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB'); tag.evaluate('e=>e.remove()')
        for t in t0:
            x0,y0,x1,y1=[int(v*2) for v in (t['x'],t['y'],t['x']+t['w'],t['y']+t['h'])]
            px=list(im.crop((x0,y0,max(x1,x0+2),max(y1,y0+2))).resize((24,8)).getdata()); k=min(cr(t['c'],q) for q in px)
            need=3 if t['s']>=24 or (t['s']>=18.66 and t['g']>=700) else 4.5
            if k<mn[0]: mn=(round(k,2),t['t'])
            if k<need or t['s']<15: bad+=1; print('FAIL',sid,t['t'][:30],t['s'],round(k,2))
        T+=t0
    pg.evaluate("document.querySelectorAll('section').forEach(e=>e.style.display='')")
    # Design-system audit: only the agreed type styles, radii and button heights (status bar, clock and captions are outside the app)
    A=pg.evaluate("""()=>{const o={type:{},radius:{},button:{}},add=(k,v)=>o[k][v]=(o[k][v]||0)+1;document.querySelectorAll('.ph *').forEach(e=>{if(e.closest('svg,.sb'))return;const c=getComputedStyle(e);if(c.borderRadius!='0px')add('radius',c.borderRadius);if([...e.childNodes].some(n=>n.nodeType==3&&n.data.trim()))add('type',[c.fontSize,c.lineHeight,c.fontWeight].join('/').replaceAll('px',''));if(e.classList.contains('btn'))add('button',c.height)});return o}""")
    OK={'type':{'48/52/700','34/40/700','20/28/700','17/24/650','16/24/650','16/23/450','15/21/500','84/92/650'},'radius':{'12px','16px','20px','99px'},'button':{'52px','44px'}}
    for k in OK: print(k,len(A[k]),'used; outside the system:',sorted(set(A[k])-OK[k]))
    print(len(T),'texts, fails:',bad,'lowest:',mn,'min size:',min(t['s'] for t in T)); b.close()
