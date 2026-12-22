#!/usr/bin/env python3
"""게임 툴팁이 없는 템의 능력치를 wowsims 포에버 자료로 → data/guides/item-stats-ws.txt  「번호|능력치 전체」

왜: 애드온이 게임에서 읽은 툴팁(items-addon.jsonl)이 없는 템 865개는 wowf.io·옛 고전 자료 값이 남아, T1 레이드 조각이 1~2씩 낮고 붉은 학자의 모자는 체력 17(게임 21)·치명타 없음이었음 (2026-12-22).
근거: 게임 툴팁이 있는 템 9천 개로 견주면 wowsims 값이 거의 다 같음(적중 261/261 · 회피 83/83 · 정신력 1333/1344). 다른 건 주로 「최고급」 PvP 템(1씩) → 게임 툴팁이 있는 템은 건드리지 않음.
      예외: 게임 툴팁에 방어도만 있는 「장인 등급」 제작템은 넣음.
쓰기: python3 -I tools/item-stats-ws.py <db.json>   (app-data.js 를 읽으므로 build.py 를 한 번 돌린 뒤)
"""
import json, re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
MP = {'0': ('str', 1), '1': ('agi', 1), '2': ('sta', 1), '3': ('int', 1), '13': ('spi', 1), '4': ('heal', 1), '5': ('sp', 1), '6': ('arcane', 1), '7': ('fire', 1), '8': ('frost', 1),
      '9': ('holy', 1), '10': ('nature', 1), '11': ('shadow', 1), '12': ('spen', 1), '14': ('ap', 1), '16': ('fap', 1), '17': ('hit', 10), '18': ('crit', 14), '21': ('exp', 10), '22': ('def', 1),
      '23': ('blockp', 5), '24': ('block', 1), '25': ('dodge', 12), '26': ('parry', 15), '28': ('armor', 1), '31': ('mp5', 1), '39': ('hpr', 1)}  # 등급 → % : 적중 10 · 치명타 14 · 숙련 10 · 방패 막기 5 · 회피 12 · 무기 막기 15
MY = {v[0] for v in MP.values()} | {'rap', 'scrit', 'shit', 'bar', 'bare'}
ws = {i['id']: i for i in json.load(open(sys.argv[1], encoding='utf-8'))['items']}
AD = {}; GP = set()  # GP: 게임이 주 능력치를 알려 준 템
for l in (R / 'data/qdb/items-addon.jsonl').read_text(encoding='utf-8').splitlines():
    o = json.loads(l); AD[o['id']] = o.get('lines') or []
    if any((o.get('gs') or {}).get(k) for k in ('STRENGTH', 'AGILITY', 'STAMINA', 'INTELLECT', 'SPIRIT')):
        GP.add(o['id'])
# 레이드 새 템은 Wowhead 값(data/qdb/items-raid-wh.txt)이 먼저: 주 능력치는 wowsims와 286/289 같고, 「특정 지역에서만」 붙는 효과(설원질주자 주문력 21)를 늘 붙는 것으로 세지 않음
WH = {}
for l in (R / 'data/qdb/items-raid-wh.txt').read_text(encoding='utf-8').splitlines():
    if l and l[0] != '#':
        g = l.split('|'); WH[int(g[0])] = g[5]
src = (R / 'app-data.js').read_text(encoding='utf-8')
i0 = src.index('const D_ITEMS=')
num = lambda s: {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', s)}
out = []; same = 0
for l in src[i0:].split('\\n'):
    f = l.split('|'); m = re.search(r'(\d+)$', f[0])
    if not m or len(f) < 13:
        continue
    i = int(m.group(1)); w = ws.get(i)
    if not w or w.get('randomSuffixOptions') or list(w.get('scalingOptions', {})) != ['0']:
        continue
    if AD.get(i) and not any('장인 등급' in x for x in AD[i]):
        continue
    cur = num(f[5]); s = w['scalingOptions']['0'].get('stats', {})
    if i in GP:
        continue
    if WH.get(i):
        out.append((i, WH[i], f[-2])); same += num(WH[i]) == cur; continue
    new = {k: v for k, v in cur.items() if k not in MY or v < 0}  # 깎이는 능력치(체력 -20)는 wowsims에 없어 그대로
    for k, v in s.items():
        if k in MP and MP[k][0] not in new:
            new[MP[k][0]] = round(v / MP[k][1], 2)
    if s.get('15', 0) > s.get('14', 0):
        new['rap'] = s['15'] - s.get('14', 0)
    if s.get('27'):
        if f[3] == '4.6':
            new['armor'] = s['27']
        elif f[3] in ('4.1', '4.2', '4.3', '4.4') or f[2] == 'ba':
            new['bar'] = s['27']
    elif 'bar' in cur or 'bare' in cur:
        new.update({k: cur[k] for k in ('bar', 'bare') if k in cur})
    same += {k: v for k, v in new.items() if v} == {k: v for k, v in cur.items() if v}
    out.append((i, ' '.join('%s%g' % kv for kv in new.items()), f[-2]))
out.sort()
(R / 'data/guides/item-stats-ws.txt').write_text('# 번호|능력치|이름 — tools/item-stats-ws.py · wowsims/forever(MIT) · 게임 툴팁이 없는 템만\n' + ''.join('|'.join(map(str, x)) + '\n' for x in out), encoding='utf-8')
print('템', len(out), '· 앱과 이미 같음', same)
