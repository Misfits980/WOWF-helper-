import sys;sys.path.insert(0,'/tmp/au')
from lib import *
import gzip
# 홈(첫 화면)에서 쓰는 함수 모으기: 직업·레벨·상태를 바꿔 가며
S={'warrior':['arms','fury','protection'],'paladin':['holy','protection','retribution'],'hunter':['beast-mastery','survival'],'rogue':['combat'],'priest':['discipline','holy','shadow-magic'],'shaman':['enhancement','restoration'],'mage':['frost'],'warlock':['affliction'],'druid':['feral-cat','feral-bear','restoration']}
src=open('/home/claude/wowf-helper-/app-code.js',encoding='utf8').read()
used=set()
with sync_playwright() as p:
    b,c=ctx(p);ahroute(c)
    def visit(chars,w=390,qs='?qa',act=None):
        pg=c.new_page();pg.set_viewport_size({'width':w,'height':844});cd=c.new_cdp_session(pg);pg.goto(URL+'?qa');pg.evaluate("d=>{localStorage.setItem('wowf2_qa',JSON.stringify(d));sessionStorage.clear()}",{'cur':chars[0]['id'] if chars else None,'list':chars})
        cd.send('Profiler.enable');cd.send('Profiler.startPreciseCoverage',{'callCount':False,'detailed':False})
        pg.goto(URL+qs);pg.wait_for_timeout(2300)
        if act:act(pg)
        r=cd.send('Profiler.takePreciseCoverage')['result']
        for s in r:
            if 'app-code.js' in s['url']:
                for f in s['functions']:
                    R=f['ranges'][0]
                    if f['functionName'] and R['count']>0:used.add((f['functionName'],R['startOffset'],R['endOffset']))
        pg.close()
    n=0
    for cl,ss in S.items():
        for i,s in enumerate(ss):
            for lv in((1,12,34) if i==0 else (45,60) if i==1 else (60,)):
                visit([ch(cl,s,lv)],1280 if n%5==4 else 390);n+=1
    visit([])
    eq=json.load(open('/tmp/au/eqs.json')) if os.path.exists('/tmp/au/eqs.json') else None
    b.close()
json.dump(sorted({u[0] for u in used}),open('/tmp/au/used.json','w'),ensure_ascii=False)
print(n,'쓴 함수',len({u[0] for u in used}))
