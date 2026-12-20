"""임시 화면 사진: 📘 Method 우두머리 공략 (던전 「보스」 칸·공략 칸 단추·레이드 우두머리 공략) — 폰 390·PC 1280"""
import os, json
from playwright.sync_api import sync_playwright

URL = 'http://localhost:8765/'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
CH = {'priest': ('gnome', 'holy'), 'rogue': ('gnome', 'combat'), 'warrior': ('human', 'protection')}
DG = 'city-of-dalaran'; BI = 3  # 비전 수수께끼(Arcanic Enigma): 끊기 + 마법 해제가 같이 있는 우두머리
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

    # 1·2 폰 · 신성 사제: 보스 칸 처음 모습 → 우두머리 카드 펼친 모습
    pg = page(390, 844, 'priest')
    boss_tab(pg)
    top(pg, '.tabs3', 120)
    shot(pg, 'phone-1-boss-tab.png')
    open_card(pg, '#mb-%s-%d' % (DG, BI))
    top(pg, '#mb-%s-%d' % (DG, BI), 120)
    shot(pg, 'phone-2-card-healer.png')
    log.append('TEXT healer ' + pg.inner_text('#mb-%s-%d' % (DG, BI))[:1500].replace('\n', ' / '))
    # 3 폰 · 공략 칸 보스 펼침의 「📘 Method 공략 보기」
    fire(pg, 'dtab', 'route', 1800)
    n = pg.evaluate("()=>{const g=DGG&&DGG['%s'];const s=g&&g.steps.find(x=>/Enigma/i.test(x.en||''));return s?s.n:0}" % DG)
    log.append('step n %s' % n)
    if n:
        fire(pg, 'stp', str(n), 1200)
        top(pg, '#stp-%d' % n, 120)
        pg.evaluate("()=>{const e=document.querySelector('.rmb');if(e)e.scrollIntoView({block:'end'})}"); pg.wait_for_timeout(400)
        shot(pg, 'phone-3-route-button.png')
    # 4·5 폰 · 레이드 우두머리 공략 (하이잘 정상 · 반달라)
    fire(pg, 'dtab', 'boss', 800)
    pg.click('.mbrd > details > summary'); pg.wait_for_timeout(1500)
    pg.wait_for_selector('.mbrd details.mbx', timeout=20000)
    top(pg, '.mbrd', 90)
    shot(pg, 'phone-4-raid-list.png')
    open_card(pg, '#mbr-hyjal-summit-0')
    top(pg, '#mbr-hyjal-summit-0', 110)
    shot(pg, 'phone-5-raid-card.png')
    pg.evaluate("()=>window.scrollBy(0,700)"); pg.wait_for_timeout(400)
    shot(pg, 'phone-6-raid-card-more.png')
    pg.close()
    # 7 폰 · 전투 도적: 같은 우두머리 카드 (역할·직업에 따라 달라지는 부분)
    pg = page(390, 844, 'rogue')
    boss_tab(pg)
    open_card(pg, '#mb-%s-%d' % (DG, BI))
    top(pg, '#mb-%s-%d' % (DG, BI), 120)
    shot(pg, 'phone-7-card-dps.png')
    log.append('TEXT dps ' + pg.inner_text('#mb-%s-%d' % (DG, BI))[:1500].replace('\n', ' / '))
    pg.close()
    # 8 폰 · 방어 전사
    pg = page(390, 844, 'warrior')
    boss_tab(pg)
    open_card(pg, '#mb-%s-%d' % (DG, BI))
    top(pg, '#mb-%s-%d' % (DG, BI), 120)
    shot(pg, 'phone-8-card-tank.png')
    pg.close()
    # 9·10 PC · 신성 사제
    pg = page(1280, 900, 'priest')
    boss_tab(pg)
    open_card(pg, '#mb-%s-%d' % (DG, BI))
    top(pg, '.tabs3', 90)
    shot(pg, 'pc-1-boss-tab.png')
    pg.click('[data-a=tab][data-k=dungeon]'); pg.wait_for_timeout(600)
    pg.click('.mbrd > details > summary'); pg.wait_for_timeout(1500)
    fire(pg, 'mbr', 'barrow-deeps', 1200)
    pg.wait_for_selector('#mbr-barrow-deeps-7', timeout=20000)
    open_card(pg, '#mbr-barrow-deeps-7')
    top(pg, '#mbr-barrow-deeps-7', 140)
    shot(pg, 'pc-2-raid-card.png')
    pg.close()
    b.close()

with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
