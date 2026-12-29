#!/usr/bin/env python3
"""앱에 없던 레이드 아이템·0.5티어 조각을 wowsims 포에버 자료(MIT)로 채움 → data/qdb/items-raid-ws.txt + data/guides/raid-fill.json

왜 (2026-12-23): 와우로그 상위 100명이 실제로 낀 장비를 앱과 견줬더니 고분 지하 마지막 우두머리 셋(Method 표가 거의 빔)의 드랍 등 60개쯤이 앱에 없었음
  → 게임에서 불러오면 그 칸이 비고, 레이드 비교에도 안 나옴
쓰기: python3 -I tools/raid-fill-ws.py <wowsims db.json> [data/wcl-top.json]   < 앱이 아는 템 {번호:[부위, 재질, 직업]} (화면에서 ITEMS 를 뽑은 것)
"""
import collections, json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
ws = {i['id']: i for i in json.load(open(sys.argv[1], encoding='utf-8'))['items']}
MP = {'0': ('str', 1), '1': ('agi', 1), '2': ('sta', 1), '3': ('int', 1), '13': ('spi', 1), '4': ('heal', 1), '5': ('sp', 1), '6': ('arcane', 1), '7': ('fire', 1), '8': ('frost', 1),
      '9': ('holy', 1), '10': ('nature', 1), '11': ('shadow', 1), '12': ('spen', 1), '14': ('ap', 1), '16': ('fap', 1), '17': ('hit', 10), '18': ('crit', 14), '21': ('exp', 10), '22': ('def', 1),
      '23': ('blockp', 5), '24': ('block', 1), '25': ('dodge', 12), '26': ('parry', 15), '28': ('armor', 1), '31': ('mp5', 1), '39': ('hpr', 1)}  # item-stats-ws.py 와 같은 표
CL = ['warrior', 'paladin', 'hunter', 'rogue', 'priest', 'shaman', 'mage', 'warlock', 'druid']
WC = {1: 'warrior', 2: 'paladin', 3: 'hunter', 4: 'rogue', 5: 'priest', 7: 'shaman', 8: 'mage', 9: 'warlock', 11: 'druid'}
fill = R / 'data/qdb/items-raid-ws.txt'
mine = {int(l.split('|')[0]) for l in fill.read_text(encoding='utf-8').splitlines() if l and l[0] != '#'} if fill.exists() else set()
IT = json.loads(sys.stdin.read())   # 앱이 지금 아는 템 {번호: [부위, 재질, 직업]}
IT = {int(k): v for k, v in IT.items()}
key = lambda y: (y.get('type'), y.get('weaponType'), y.get('handType'), y.get('armorType'), y.get('rangedWeaponType'))
V = collections.defaultdict(collections.Counter)
for i, y in ws.items():
    if i in IT:
        V[key(y)][tuple(IT[i][:3])] += 1
NPC = {259906: 'Ravus and Darlissa', 259913: 'Umbrinoth', 259911: "Del'lynar Songwood", "Del'lynar's Effects": "Del'lynar Songwood", 'Cache of the Warden': 'Sonya Darkhallow', 250074: 'Tracker Stillwind',
       'Council of Thorns': 'Council of Thorns', 250078: 'Nythus the Dreambound', 250079: 'The Wild King', 249787: 'Anara Chillwind', 253861: 'Elder Minderel', 'Trash': 'Raid Trash'}
ZN = {16597: 'hyjal-summit', 16871: 'barrow-deeps', 2159: 'onyxia'}
used = set()
if len(sys.argv) > 2:
    for x in json.load(open(sys.argv[2], encoding='utf-8'))['specs'].values():
        for i, (n, L) in x['gear'].items():
            if i not in ('3', '18'):
                used.update(a for a, _ in L)
HORDE = {12545, 12544, 19120, 19121}  # 호드 퀘스트 보상
out, boss, odd = [], collections.defaultdict(list), []
for i, y in sorted(ws.items()):
    if i in IT and i not in mine or i in HORDE or y.get('randomSuffixOptions') or '0' not in (y.get('scalingOptions') or {}):
        continue
    dr = [s.get('drop') or {} for s in y.get('sources') or []]
    z = next((d['zoneId'] for d in dr if d.get('zoneId') in ZN), None)
    if not (z or i in used or ((1667 <= (y.get("setId") or 0) <= 1681) or y.get("setId") == 1778) or 278200 <= i <= 279100 and y.get('quality', 0) >= 4):
        continue
    v = V[key(y)].most_common(1)
    if not v:
        odd.append((i, y['name'], key(y))); continue
    sl, cs, mk = v[0][0]
    o = y['scalingOptions']['0']; s = o.get('stats') or {}
    st = {}
    if o.get('unroundedDps'):
        st['dps'] = round(o['unroundedDps'], 2)
    if s.get('27'):
        st['armor' if cs == '4.6' else 'bar'] = s['27']
    for k, n in s.items():
        if k in MP:
            st[MP[k][0]] = round(n / MP[k][1], 2)
    if s.get('15', 0) > s.get('14', 0):
        st['rap'] = s['15'] - s.get('14', 0)
    al = [WC[c] for c in y.get('classAllowlist') or [] if c in WC]
    if al:
        mk = sum(1 << CL.index(c) for c in al)   # 직업 전용이면 그 직업만
    ph = ZN.get(z) or ('barrow-deeps' if 278200 <= i <= 279100 else 'dungeon')
    out.append('|'.join(map(str, [i, y.get('reqLvl') or (60 if ph != 'dungeon' else 58), sl, cs, 'e' if y.get('quality', 0) >= 4 else 'r', ' '.join('%s%g' % kv for kv in st.items()), 1 if y.get('itemEffects') else '', '', mk, ph if ph != 'dungeon' else '', ','.join(al), '', y['name'], y.get('icon') or '', 'live',
                              '%d-%d-%g' % (o['weaponDamageMin'], o['weaponDamageMax'], y['weaponSpeed']) if o.get('weaponDamageMin') and y.get('weaponSpeed') else ''])))
    if ph != 'dungeon':
        b = next((NPC[d.get('npcId') or d.get('otherName')] for d in dr if (d.get('npcId') or d.get('otherName')) in NPC), None)
        if b:
            boss[b].append([i, y['name'], ''])
fill.write_text('# 앱에 없던 레이드 템·0.5티어 조각 — tools/raid-fill-ws.py · wowsims/forever(MIT) · 칸은 items-raid-wh.txt 와 같고 끝에 무기 최소-최대-속도\n' + '\n'.join(out) + '\n', encoding='utf-8')
(R / 'data/guides/raid-fill.json').write_text(json.dumps({'_': '레이드 우두머리(영어 이름) → 더 넣을 전리품 [번호, 이름, 부위] — tools/raid-fill-ws.py', 'b': boss}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('채움', len(out), '· 우두머리 붙음', sum(map(len, boss.values())), {k: len(v) for k, v in boss.items()}, '· 모양 모름', odd[:5])

# 옛 고전 번호 → 영어 이름이 같은 포에버 번호 (Method 표가 옛 번호로 링크한 0.5티어 조각) — build.py 가 Method 표를 읽을 때 바꿈
N = {y['name'].lower(): i for i, y in ws.items() if 226700 <= i <= 227100}
old = {}
for l in (R / 'data/search-en.txt').read_text(encoding='utf-8').splitlines():
    f = l.split('|')
    if f[0] == 'i' and len(f) > 2 and f[1].isdigit() and 21990 <= int(f[1]) <= 22115 and f[2].lower() in N:
        old[f[1]] = N[f[2].lower()]
# 영어 이름 표에 없던 우레 세트 · 호드판으로 링크된 템(능력치가 같은 얼라이언스 짝) — 비스 표·로그에서 글만 나오던 것 (2026-12-29)
old.update({'22095': 227001, '22097': 227002, '22101': 227003, '22102': 227004, '22099': 227006, '22747': 22752, '7888': 7673, '20214': 20070, '19527': 19531, '12544': 12548, '12545': 12543,
            '272596': 272843, '272604': 272851, '272591': 272838})
(R / 'data/guides/old-ids.json').write_text(json.dumps(old, separators=(',', ':')), encoding='utf-8')
print('옛 번호 → 포에버 번호', len(old))
