"""임시 화면 사진(12/21): wowsims 가중치·Wowhead 도감 — 예전·새 가중치 비교 쪽(cmp.html)과 이 브랜치 판 앱 장비 탭. main 에 합치기 전에 지움
그림 아이콘(wow.zamimg.com)은 이 작업에서 안 받음 → 사진엔 아이콘 칸이 비어 보임"""
import os
from playwright.sync_api import sync_playwright
URL = 'http://localhost:8765/'
OUT = '.github/shots/out/'
os.makedirs(OUT, exist_ok=True)
log = []
CH = [('bear', {'id': 'b', 'name': '곰', 'race': 'nightelf', 'cls': 'druid', 'spec': 'feral-bear', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}),
      ('protwar', {'id': 'w', 'name': '방전', 'race': 'human', 'cls': 'warrior', 'spec': 'protection', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}}),
      ('hunter', {'id': 'h', 'name': '냥꾼', 'race': 'nightelf', 'cls': 'hunter', 'spec': 'beast-mastery', 'lv': 60, 'eq': {}, 'fq': {}, 'dq': {}})]


def main(p):
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 400, 'height': 900}, device_scale_factor=2)
    pg.goto(URL + '.github/shots/cmp.html'); pg.wait_for_timeout(800)
    for i in range(pg.locator('section').count()):
        pg.locator('section').nth(i).screenshot(path=OUT + 'cmp-%d.png' % (i + 1)); log.append('shot cmp-%d' % (i + 1))
    pg.close()
    for nm, ch in CH:
        pg = b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg.route('**/*zamimg*', lambda r: r.abort())
        pg.on('pageerror', lambda e: log.append('PAGEERR ' + str(e)[:200]))
        pg.goto(URL); pg.wait_for_timeout(1500)
        pg.evaluate("d=>localStorage.setItem('wowf2',JSON.stringify(d))", {'cur': ch['id'], 'list': [ch]})
        pg.reload(); pg.wait_for_timeout(3000)
        pg.click('[data-a=tab][data-k=gear]'); pg.wait_for_timeout(2500)
        pg.screenshot(path=OUT + nm + '-1-gear.png'); log.append('shot ' + nm + '-1')
        ok = pg.evaluate("()=>{const d=[...document.querySelectorAll('details')].find(x=>/점수는 어떻게/.test(x.querySelector('summary')?.textContent||''));if(!d)return false;d.open=true;let p=d.parentElement;while(p){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement}d.scrollIntoView();window.scrollBy(0,-70);return true}")
        pg.wait_for_timeout(900)
        log.append('score card ' + nm + ' ' + str(ok))
        if ok:
            pg.screenshot(path=OUT + nm + '-2-score.png'); log.append('shot ' + nm + '-2')
        log.append(nm + ' txt ' + pg.evaluate("()=>{const d=[...document.querySelectorAll('details')].find(x=>/점수는 어떻게/.test(x.querySelector('summary')?.textContent||''));return d?d.innerText.slice(0,600):''}").replace('\n', ' / '))
        pg.close()
    b.close()


with sync_playwright() as p:
    try:
        main(p)
    except Exception as e:
        log.append('ERR ' + str(e)[:300])
open(OUT + 'log.txt', 'w').write('\n'.join(log) + '\n')
print('\n'.join(log))
