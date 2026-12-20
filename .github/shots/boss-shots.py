"""임시 화면 사진(12/21): 실제 사이트에서 ⚔ 레이드 우두머리 공략 카드가 던전 탭 맨 위에 있는지 — 폰 390·PC 1280, 60레벨 신성 사제"""
import os
from playwright.sync_api import sync_playwright
URL = 'https://misfits980.github.io/WOWF-helper-/'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
DB = {'cur': 'q', 'list': [{'id': 'q', 'name': '개추', 'race': 'gnome', 'cls': 'priest', 'spec': 'holy', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}]}


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for w, h, nm in ((390, 844, 'phone'), (1280, 900, 'pc')):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", DB)
        pg.reload(); pg.wait_for_timeout(3000)
        log.append('VER ' + str(pg.evaluate("()=>[...document.scripts].map(s=>s.src).filter(x=>/app-code/.test(x)).join(',')")))
        pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(1500)
        pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(400)
        pg.wait_for_selector('.mbrd', timeout=20000)
        log.append('ORDER mbrd-before-chips=' + str(pg.evaluate("()=>{const a=document.querySelector('.mbrd'),b=document.querySelector('.dcw');return !!(a&&b&&(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING))}")))
        pg.screenshot(path=OUT + nm + '-1-dungeon-top.png'); log.append('shot ' + nm + '-1')
        pg.click('.mbrd > details > summary'); pg.wait_for_timeout(1800)
        pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(400)
        pg.screenshot(path=OUT + nm + '-2-raid-open.png'); log.append('shot ' + nm + '-2')
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
