"""임시 화면 사진: 📘 Method 우두머리 공략 (던전 「보스」 칸·공략 칸 단추·레이드 우두머리 공략) — 폰 390·PC 1280"""
# 12/20 직업별로 칸 꼬리표 「Method」 → 「공략」 (다른 공략에서 보충한 직업 줄도 있어서)
import os, json
from playwright.sync_api import sync_playwright

URL = 'https://misfits980.github.io/WOWF-helper-/'  # 12/20 올린 뒤 실제 사이트 확인
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
CH = {'priest': ('gnome', 'holy'), 'rogue': ('gnome', 'combat'), 'warrior': ('human', 'protection')}
DG = 'deadmines'; BI = 7  # 12/20 전부 넓힌 판: 에드윈 밴클리프
RK = 'barrow-deeps'; RI = 0  # 한기포효
log = []


def db(cls):
    r, sp = CH[cls]
    return {'cur': 'q', 'list': [{'id': 'q', 'name': 'QA', 'race': r, 'cls': cls, 'spec': sp, 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}]}


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    def page(w, h, cls):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        log.append('VER ' + str(pg.evaluate("()=>[...document.scripts].map(s=>s.src).filter(x=>/app-code/.test(x)).join(',')")))
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", db(cls))
        pg.reload(); pg.wait_for_timeout(3000)
        return pg

    def fire(pg, a, k, t=600):
        pg.evaluate("([a,k])=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.k=k;document.body.appendChild(b);b.click();b.remove()}", [a, k])
        pg.wait_for_timeout(t)

    def top(pg, sel, off=70):
        pg.evaluate("([s,o])=>{const e=document.querySelector(s);if(e)window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-o)}", [sel, off])
        pg.wait_for_timeout(500)

    def shot(pg, name):
        pg.screenshot(path=OUT + name)
        log.append('shot ' + name)

    def boss_tab(pg):
        pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(1200)
        fire(pg, 'dgo', DG, 1200)
        fire(pg, 'dtab', 'boss', 1500)
        pg.wait_for_selector('details.mbx', timeout=20000)

    def open_card(pg, sel):
        pg.click(sel + ' > summary'); pg.wait_for_timeout(1200)

    # 12/20 자세한 판: 우두머리 카드 한 장씩 통째로 (흐름·기술·역할·직업별)
    def card(pg, sel, name):
        pg.evaluate("()=>document.querySelectorAll('body *').forEach(e=>{const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden'})")
        pg.locator(sel).screenshot(path=OUT + name)
        pg.evaluate("()=>document.querySelectorAll('body *').forEach(e=>{if(e.style.visibility==='hidden')e.style.visibility=''})")
        log.append('shot ' + name)
    for cls, nm in (('priest', 'healer-priest'), ('rogue', 'dps-rogue'), ('warrior', 'tank-warrior')):
        pg = page(390, 844, cls)
        boss_tab(pg)
        open_card(pg, '#mb-%s-%d' % (DG, BI))
        card(pg, '#mb-%s-%d' % (DG, BI), 'phone-dungeon-card-%s.png' % nm)
        log.append('TEXT %s ' % nm + pg.inner_text('#mb-%s-%d' % (DG, BI))[:2500].replace('\n', ' / '))
        if cls != 'warrior':
            pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(600)
            pg.click('.mbrd > details > summary'); pg.wait_for_timeout(1500)
            fire(pg, 'mbr', RK, 1500)
            sel = '#mbr-%s-%d' % (RK, RI)
            pg.wait_for_selector(sel, timeout=20000)
            open_card(pg, sel)
            card(pg, sel, 'phone-raid-card-%s.png' % nm)
        pg.close()
    pg = page(1280, 1100, 'priest')
    boss_tab(pg)
    open_card(pg, '#mb-%s-%d' % (DG, BI))
    card(pg, '#mb-%s-%d' % (DG, BI), 'pc-dungeon-card-healer-priest.png')
    pg.close()
    b.close()

with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
