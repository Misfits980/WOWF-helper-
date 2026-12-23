import sys;sys.path.insert(0,'/tmp/au')
from lib import *
import time
S={'warrior':['arms','fury','protection'],'paladin':['holy','protection','retribution'],'hunter':['beast-mastery','survival'],'rogue':['combat'],'priest':['discipline','holy','shadow-magic'],'shaman':['enhancement','restoration'],'mage':['frost'],'warlock':['affliction'],'druid':['feral-cat','feral-bear','restoration']}
norm="()=>document.getElementById('app').innerHTML.replace(/사이트 업데이트 [^<]*/,'').replace(/\\?v=\\w+/g,'').replace(/\\d+(초|분) 전/g,'')"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def mk(u,delay):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block',is_mobile=True,has_touch=True)
        def rt(r):
            x=r.request.url
            if 'app-more' in x and delay:time.sleep(delay)
            if x.startswith(u):return r.continue_()
            if re.search(r'\.(jpg|png|webp|gif)',x):return r.fulfill(status=200,content_type='image/png',body=TILE)
            return r.abort()
        c.route('**/*',rt);return c
    U=['http://localhost:8765/','http://localhost:8766/'];C=[mk(U[0],1.2),mk(U[1],0)];P=[c.new_page() for c in C];er=[]
    P[0].on('pageerror',lambda e:er.append(str(e)[:200]));n=bad=wait=0
    for cl,ss in S.items():
        for i,s in enumerate(ss):
            for lv in((3,12,34) if i==0 else (45,60) if i==1 else (60,)):
                d={'cur':'qa1','list':[ch(cl,s,lv)]};out=[]
                for k in(0,1):
                    pg=P[k]
                    if U[k] not in pg.url:pg.goto(U[k]+'?qa')
                    pg.evaluate("d=>{localStorage.setItem('wowf2_qa',JSON.stringify(d));sessionStorage.clear()}",d);pg.goto(U[k]+'?qa',wait_until='commit')
                    if k==0:
                        pg.wait_for_function("()=>typeof MORE!=='undefined'&&document.querySelector('#app .wrap,#app .boot')&&(document.querySelector('#app .wrap')||MOREW)",timeout=9000)
                        w=pg.evaluate("()=>[MORE,!!document.querySelector('#app>.boot')]");wait+=w[1]
                        if w[1]:print('기다림',cl,s,lv)
                    pg.wait_for_function("()=>typeof QDB!=='undefined'&&QDB&&QD_OK&&!RRT0()".replace('&&!RRT0()',''),timeout=15000);pg.wait_for_timeout(1300);out.append(pg.evaluate(norm))
                n+=1
                if out[0]!=out[1]:
                    bad+=1;x=next((j for j,(a,b_) in enumerate(zip(*out)) if a!=b_),-1);print('다름',cl,s,lv,len(out[0]),len(out[1]),out[0][max(0,x-60):x+80].replace('\n',' '),'||',out[1][max(0,x-60):x+80].replace('\n',' '))
    print(n,'다름',bad,'첫 그리기 기다림',wait,er[:5]);b.close()
