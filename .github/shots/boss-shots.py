"""임시 화면 사진(12/21 일곱째): 🧪 레이드 준비물 체크 + 경매장 시세 — 올리기 전 이 브랜치 판 (60레벨 신성 사제)"""
import os
from playwright.sync_api import sync_playwright
URL = 'http://localhost:8765/'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
P0 = {'id': 'q', 'name': '개추', 'race': 'gnome', 'cls': 'priest', 'spec': 'holy', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}, 'rprep': {'hyjal-summit': {'13511': 1, '13446': 1}}}


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    def fire(pg, a, k, t=1500):
        pg.evaluate("([a,k])=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.k=k;document.body.appendChild(b);b.click();b.remove()}", [a, k])
        pg.wait_for_timeout(t)

    def at(pg, sel, off, i=0):
        pg.evaluate("([s,o,i])=>{const e=document.querySelectorAll(s)[i];window.scrollTo(0,e?e.getBoundingClientRect().top+window.scrollY-o:0)}", [sel, off, i]); pg.wait_for_timeout(700)

    for w, h, nm in ((390, 844, 'phone'), (1280, 900, 'pc')):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", {'cur': 'q', 'list': [P0]})
        pg.reload(); pg.wait_for_timeout(4000)
        pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(1500)
        pg.click('.dchip.rchip[data-k="hyjal-summit"]'); pg.wait_for_timeout(4000)
        log.append('AH ' + str(pg.evaluate("document.querySelectorAll('.rprep button.rpp').length+' prices, '+document.querySelectorAll('.rprep span.rpp').length+' none/wait'")))
        at(pg, '.rprep', 130)
        pg.screenshot(path=OUT + nm + '-1-prep-heal.png'); log.append('shot ' + nm + '-1')
        if nm == 'phone':
            pg.evaluate("window.scrollBy(0,650)"); pg.wait_for_timeout(700)
            pg.screenshot(path=OUT + nm + '-2-prep-heal-more.png'); log.append('shot ' + nm + '-2')
            fire(pg, 'rprole', 'str', 1500)
            at(pg, '.rprep', 130)
            pg.screenshot(path=OUT + nm + '-3-prep-str.png'); log.append('shot ' + nm + '-3')
            fire(pg, 'rprole', 'heal', 800)
            pg.click('.dchip.rchip[data-k="onyxias-lair"]'); pg.wait_for_timeout(2500)
            at(pg, '.rprep', 130)
            pg.screenshot(path=OUT + nm + '-4-prep-onyxia.png'); log.append('shot ' + nm + '-4')
            pg.evaluate("window.scrollBy(0,650)"); pg.wait_for_timeout(700)
            pg.screenshot(path=OUT + nm + '-5-prep-onyxia-res.png'); log.append('shot ' + nm + '-5')
            btn = pg.query_selector('.rprep button.rpp')
            if btn:
                btn.click(); pg.wait_for_timeout(3000)
                pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(600)
                pg.screenshot(path=OUT + nm + '-6-to-ah.png'); log.append('shot ' + nm + '-6')
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
