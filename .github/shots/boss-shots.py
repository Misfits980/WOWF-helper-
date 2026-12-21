"""임시 화면 사진(12/21 둘째): ⚔ 레이드 공략·템 칸 보강 + 레이드도 던전처럼 — 칩 줄의 레이드 칩, 레이드 머리·보스·템 칸 (폰 390·PC 1280, 60레벨 신성 사제), 올리기 전 이 브랜치 판"""
import os
from playwright.sync_api import sync_playwright
URL = 'https://misfits980.github.io/WOWF-helper-/'  # 12/21 올린 뒤 실제 사이트
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
DB = {'cur': 'q', 'list': [{'id': 'q', 'name': '개추', 'race': 'gnome', 'cls': 'priest', 'spec': 'holy', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}]}


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])

    def fire(pg, a, k, t=1500):
        pg.evaluate("([a,k])=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.k=k;document.body.appendChild(b);b.click();b.remove()}", [a, k])
        pg.wait_for_timeout(t)

    def at(pg, sel, off):
        pg.evaluate("([s,o])=>{const e=document.querySelector(s);window.scrollTo(0,e?e.getBoundingClientRect().top+window.scrollY-o:0)}", [sel, off]); pg.wait_for_timeout(600)

    for w, h, nm in ((390, 844, 'phone'), (1280, 900, 'pc')):
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", DB)
        pg.reload(); pg.wait_for_timeout(3000)
        log.append('VER ' + str(pg.evaluate("()=>[...document.scripts].map(s=>s.src).filter(x=>/app-code/.test(x)).join(',')")))
        pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(1500)
        at(pg, 'body', 0)
        pg.screenshot(path=OUT + nm + '-1-chips.png'); log.append('shot ' + nm + '-1')
        pg.click('.dchip.rchip[data-k="hyjal-summit"]'); pg.wait_for_timeout(2500)
        at(pg, 'body', 0)
        pg.screenshot(path=OUT + nm + '-2-raid-top.png'); log.append('shot ' + nm + '-2')
        if nm == 'phone':
            at(pg, '.tabs3', 150)
            pg.screenshot(path=OUT + nm + '-3-guide.png'); log.append('shot ' + nm + '-3')
            at(pg, '.rdw', 120)
            pg.screenshot(path=OUT + nm + '-4-order.png'); log.append('shot ' + nm + '-4')
            at(pg, '.rdk', 160)
            pg.screenshot(path=OUT + nm + '-5-prep.png'); log.append('shot ' + nm + '-5')
            fire(pg, 'rtab', 'loot', 2000)
            at(pg, '.tabs3', 150)
            pg.screenshot(path=OUT + nm + '-6-loot.png'); log.append('shot ' + nm + '-6')
            at(pg, '.bs2', 130)
            pg.screenshot(path=OUT + nm + '-7-loot-boss.png'); log.append('shot ' + nm + '-7')
            fire(pg, 'rtab', 'boss', 2000)
            at(pg, '.tabs3', 150)
            pg.screenshot(path=OUT + nm + '-8-boss.png'); log.append('shot ' + nm + '-8')
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
