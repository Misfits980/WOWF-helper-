import re,json
from playwright.sync_api import sync_playwright
from PIL import Image
import io
_im=Image.new('RGB',(56,56),(92,78,52));_b=io.BytesIO();_im.save(_b,'PNG');TILE=_b.getvalue()
URL='http://localhost:8765/'
def ctx(p,w=390,h=844,mobile=None,dpr=1):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    m=w<700 if mobile is None else mobile
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=m,is_mobile=m,device_scale_factor=dpr)
    def rt(r):
        u=r.request.url
        if u.startswith(URL): return r.continue_()
        if re.search(r'\.(jpg|png|webp|gif)',u): return r.fulfill(status=200,content_type='image/png',body=TILE)
        return r.abort()
    c.route('**/*',rt)
    return b,c
def ch(cls,spec,lv,race=None,**k):
    RC={'warrior':'human','paladin':'dwarf','hunter':'nightelf','rogue':'gnome','priest':'gnome','shaman':'dwarf','mage':'skyborne','warlock':'human','druid':'nightelf'}
    d={'id':'qa1','name':'시험','race':race or RC[cls],'cls':cls,'spec':spec,'lv':lv,'eq':{},'fq':{},'dq':{}};d.update(k);return d
def load(pg,c,q='?qa'):
    if 'localhost' not in pg.url: pg.goto(URL+q);pg.wait_for_timeout(700)
    pg.evaluate("d=>localStorage.setItem('wowf2_qa',JSON.stringify(d))",{'cur':'qa1','list':[c]} if c else {'cur':None,'list':[]})
    pg.goto(URL+q);pg.wait_for_timeout(1200)
def fire(pg,a,k='',w=250):
    pg.evaluate("([a,k])=>{let e=[...document.querySelectorAll('[data-a=\"'+a+'\"]')].find(x=>(x.dataset.k||'')===k);if(!e){e=document.createElement('button');e.dataset.a=a;e.dataset.k=k;document.getElementById('app').appendChild(e);e.click();e.remove()}else e.click()}",[a,k]);pg.wait_for_timeout(w)
import os
def ahroute(c):
    def h(r):
        n=r.request.url.split('/ah-data/')[1].split('?')[0];f='/tmp/au/ah/'+n
        if os.path.exists(f): r.fulfill(status=200,body=open(f,'rb').read(),headers={'access-control-allow-origin':'*','content-type':'text/plain'})
        else: r.fulfill(status=404,body='',headers={'access-control-allow-origin':'*'})
    c.route('**/raw.githubusercontent.com/**',h)
from PIL import Image as _I
def sheet(files,out,colh=1500,maxc=6):
    cols=[]
    for n in files:
        im=_I.open(n).convert('RGB')
        for y in range(0,im.height,colh):
            if im.height-y<140 and y>0: continue
            cols.append(im.crop((0,y,im.width,min(im.height,y+colh))))
    cols=cols[:maxc];W=sum(c.width+8 for c in cols);S=_I.new('RGB',(W,colh),(60,0,60));x=0
    for c in cols:S.paste(c,(x,0));x+=c.width+8
    S.save(out);print(out,S.size)
def snap(pg,n,full=True):
    pg.evaluate("()=>{const t=document.querySelector('.tabs');if(t)t.style.position='static'}")
    f='/tmp/au/t_%s.png'%n;pg.screenshot(path=f,full_page=full);return f
