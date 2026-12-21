"""임시 화면 사진(12/21 다섯째, 실제 사이트 확인): 🎲 레이드 드랍 확률·드랍 테이블 + 새 레이드 템 한글 이름 — 올리기 전 이 브랜치 판"""
import os
from playwright.sync_api import sync_playwright
URL = 'https://misfits980.github.io/WOWF-helper-/'
WANT = 'bde5e34e'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
P0 = {'id': 'q', 'name': '개추', 'race': 'gnome', 'cls': 'priest', 'spec': 'holy', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}
EQ = {'back': 280205, 'chest': 278299, 'wrist': 278505, 'hands': 278508, 'waist': 279491, 'legs': 278448, 'feet': 278501, 'ring1': 278498, 'ring2': 278519, 'main': 278551}
P1 = dict(P0, id='g', name='개추', eq=EQ)


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    def fire(pg, a, k, t=1500):
        pg.evaluate("([a,k])=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.k=k;document.body.appendChild(b);b.click();b.remove()}", [a, k])
        pg.wait_for_timeout(t)

    def at(pg, sel, off, i=0):
        pg.evaluate("([s,o,i])=>{const e=document.querySelectorAll(s)[i];window.scrollTo(0,e?e.getBoundingClientRect().top+window.scrollY-o:0)}", [sel, off, i]); pg.wait_for_timeout(700)

    def open_dt(pg, i):
        pg.evaluate("i=>{const d=document.querySelectorAll('details[data-k^=\"rddr:\"]')[i];if(d)d.open=true}", i); pg.wait_for_timeout(700)

    def start(w, h, db):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        for _ in range(20):
            pg.goto(URL + '?t=' + str(_)); pg.wait_for_timeout(1500)
            if WANT in pg.content(): break
            pg.wait_for_timeout(15000)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", db)
        pg.reload(); pg.wait_for_timeout(3000)
        log.append('VER ' + str(pg.evaluate("[...document.scripts].map(s=>s.src).filter(s=>/app-code/.test(s)).join(' ')")))
        return pg

    for w, h, nm in ((390, 844, 'phone'), (1280, 900, 'pc')):
        pg = start(w, h, {'cur': 'q', 'list': [P0]})
        pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(1500)
        pg.click('.dchip.rchip[data-k="hyjal-summit"]'); pg.wait_for_timeout(2500)
        fire(pg, 'rtab', 'loot', 2500)
        at(pg, '.bs2', 120)
        pg.screenshot(path=OUT + nm + '-1-loot-badges.png'); log.append('shot ' + nm + '-1')
        open_dt(pg, 0)
        at(pg, 'details[data-k^="rddr:"]', 270, 0)
        pg.screenshot(path=OUT + nm + '-2-droptable-bandalar.png'); log.append('shot ' + nm + '-2')
        if nm == 'phone':
            open_dt(pg, 3)
            at(pg, 'details[data-k^="rddr:"]', 270, 3)
            pg.screenshot(path=OUT + nm + '-3-droptable-kathris.png'); log.append('shot ' + nm + '-3')
            fire(pg, 'rlf', 'all', 2000)
            at(pg, '.bs2', 120, 10)
            pg.screenshot(path=OUT + nm + '-4-loot-all-council.png'); log.append('shot ' + nm + '-4')
        pg.close()
        pg = start(w, h, {'cur': 'g', 'list': [P1]})
        pg.click('[data-a=tab][data-k=gear]'); pg.wait_for_timeout(2500)
        at(pg, 'body', 0)
        pg.screenshot(path=OUT + nm + '-5-gear-top.png'); log.append('shot ' + nm + '-5')
        if nm == 'phone':
            pg.evaluate("window.scrollBy(0,700)"); pg.wait_for_timeout(700)
            pg.screenshot(path=OUT + nm + '-6-gear-more.png'); log.append('shot ' + nm + '-6')
            pg.evaluate("window.scrollBy(0,700)"); pg.wait_for_timeout(700)
            pg.screenshot(path=OUT + nm + '-7-gear-more2.png'); log.append('shot ' + nm + '-7')
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
