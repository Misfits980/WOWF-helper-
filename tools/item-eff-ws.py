#!/usr/bin/env python3
"""효과 있는 템의 발동 확률 → data/guides/item-eff-ws.txt  「번호|종류|값|확실함|안쿨(초)」 (12/23 용현 「남은것지금해」 — 장신구 효과를 점수에)

종류 p = 1분에 몇 번(ppm) · c = 한 번에 몇 % · 0 = 효과가 없는 템(앱 자료엔 「효과 있음」으로 잘못 표시된 것)
확실함 1·2 = 심스가 잰 값 · 3~5 = 심스도 어림한 값 → 앱에서 「어림」
자료: wowsims 포에버(MIT) assets/database/db.json 의 procRate · itemEffects. 심스 코드는 돌리지 않음(자료만 읽음).
쓰기: python3 -I tools/item-eff-ws.py <db.json>
"""
import json, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
D = json.load(open(sys.argv[1], encoding='utf-8'))['items']
out = []
for i in sorted(D, key=lambda x: x['id']):
    p = i.get('procRate')
    if p and p.get('rate'):
        out.append('%d|%s|%g|%d|%g' % (i['id'], 'p' if p.get('kind') == 1 else 'c', p['rate'], p.get('status') or 5, (p.get('icdMs') or 0) / 1000))
    elif not i.get('itemEffects'):
        out.append('%d|0' % i['id'])
(R / 'data/guides/item-eff-ws.txt').write_text('# 번호|p=1분에 몇 번 c=몇 % 0=효과 없음|값|확실함(1·2 잰 값, 3~5 어림)|안쿨 초 — wowsims 포에버(MIT), tools/item-eff-ws.py\n' + '\n'.join(out) + '\n', encoding='utf-8')
print(len(out), sum(1 for x in out if not x.endswith('|0')))
