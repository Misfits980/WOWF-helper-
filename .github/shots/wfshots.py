"""임시 화면 사진(12/21 「더확인해봐」 점검): 곰·보호 기사 「바꿀 것」, 곰 T1 세트 카드, 세트로 맞추면 — main 에 합치기 전에 지움
그림 아이콘(wow.zamimg.com)은 이 작업에서 안 받음 → 사진엔 아이콘 칸이 비어 보임"""
import os
from playwright.sync_api import sync_playwright
URL = 'http://localhost:8765/'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
CH = [('bear', {'id': 'b', 'name': '곰', 'race': 'nightelf', 'cls': 'druid', 'spec': 'feral-bear', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}),
      ('protpal', {'id': 'p', 'name': '보기', 'race': 'dwarf', 'cls': 'paladin', 'spec': 'protection', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}})]
CLICK = "t=>{const b=[...document.querySelectorAll('button,summary,[role=tab]')].find(x=>(x.textContent||'').includes(t));if(!b)return false;b.click();return true}"


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for nm, ch in CH:
        pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg.route('**/*zamimg*', lambda r: r.abort())
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", {'cur': ch['id'], 'list': [ch]})
        pg.reload(); pg.wait_for_timeout(3000)
        pg.click('[data-a=tab][data-k=gear]'); pg.wait_for_timeout(2500)
        ok = pg.evaluate("()=>{const h=[...document.querySelectorAll('h3')].find(x=>/바꿀 것/.test(x.textContent));if(!h)return false;h.scrollIntoView();window.scrollBy(0,-70);return true}")
        pg.wait_for_timeout(700); log.append(nm + ' swap ' + str(ok))
        pg.screenshot(path=OUT + nm + '-1-swap.png')
        log.append(nm + ' back ' + pg.evaluate("()=>{const g=[...document.querySelectorAll('[aria-label],.row,div')].map(x=>x.getAttribute&&x.getAttribute('aria-label')||'').filter(t=>/^등 /.test(t));return g.slice(0,2).join(' / ')}"))
        if nm == 'bear':
            log.append('raid ' + str(pg.evaluate(CLICK, '레이드'))); pg.wait_for_timeout(1500)
            log.append('t1 ' + str(pg.evaluate(CLICK, 'T1 세트'))); pg.wait_for_timeout(1500)
            ok = pg.evaluate("()=>{const e=[...document.querySelectorAll('div')].find(x=>/^2세트/.test(x.textContent||'')&&x.children.length>=2);if(!e)return false;e.scrollIntoView();window.scrollBy(0,-170);return true}")
            pg.wait_for_timeout(800); log.append('t1 card ' + str(ok))
            pg.screenshot(path=OUT + nm + '-2-t1.png')
            log.append('t1 txt ' + pg.evaluate("()=>{const e=document.querySelector('.t1bn');return e?e.innerText.replace(/\\n/g,' / '):''}"))
            log.append('gear ' + str(pg.evaluate(CLICK, '바꿀 것'))); pg.wait_for_timeout(1200)
            ok = pg.evaluate("()=>{const s=[...document.querySelectorAll('summary')].find(x=>/세트로 맞추면/.test(x.textContent));if(!s)return false;s.click();return true}")
            pg.wait_for_timeout(2500)
            ok2 = pg.evaluate("()=>{const d=document.querySelector('details.setcmp');if(!d)return false;d.open=true;d.scrollIntoView();window.scrollBy(0,-70);return d.innerText.slice(0,500)}")
            pg.wait_for_timeout(800); log.append('setcmp ' + str(ok) + ' ' + str(ok2).replace('\n', ' / '))
            pg.screenshot(path=OUT + nm + '-3-setcmp.png')
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
