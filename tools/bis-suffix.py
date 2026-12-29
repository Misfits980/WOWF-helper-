#!/usr/bin/env python3
"""뒤에 능력치가 무작위로 붙는 템(지배자 장화 등)을 비스 표가 추천할 때 「무엇이 붙은 것을 구해야 하나」 → data/guides/bis-suffix.json
2026-12-29 용현 「그냥 글들만 나오는것들은 다시 만들어줘야해」 — 이런 템은 능력치 칸이 비어 이름만 나왔음

쓰기: python3 -I tools/bis-suffix.py <wowsims/forever 폴더>   (assets/database/db.json 만 읽음)
모양: {il:{레이드 템 번호: 템 레벨}, r:[무작위 능력치 템 번호…], s:{직업/특성:{번호:[글, 영어 이름, 1=표가 콕 집은 것 | 0=이 특성에 맞는 것, {앱 능력치: 값}]}}}
수치 = 능력치 몫 × 템의 점수(randPropPoints) ÷ 10000, 반올림 (와우심스 계산과 같음)
"""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent; G = R / 'data/guides'
D = json.loads((pathlib.Path(sys.argv[1]) / 'assets/database/db.json').read_text(encoding='utf-8'))
J = lambda p: json.loads(p.read_text(encoding='utf-8'))
IT = {y['id']: y for y in D['items'] if y.get('randomSuffixOptions')}; SF = {s['id']: s for s in D['randomSuffixes']}
KO = {0: '힘', 1: '민첩', 2: '체력', 3: '지능', 4: '치유', 5: '주문력', 6: '비전 주문력', 7: '화염 주문력', 8: '냉기 주문력', 9: '신성 주문력', 10: '자연 주문력', 11: '암흑 주문력', 13: '정신력', 14: '전투력'}
KEY = {0: 'str', 1: 'agi', 2: 'sta', 3: 'int', 4: 'heal', 5: 'sp', 6: 'arcane', 7: 'fire', 8: 'frost', 9: 'holy', 10: 'nature', 11: 'shadow', 13: 'spi', 14: 'ap'}   # 앱 능력치 이름
low = lambda s: re.sub('[^a-z]+', '_', s.lower().replace("'", '')).strip('_')


def txt(i, en):
    """(글, 영어 이름) 또는 None"""
    y = IT.get(i)
    for s in (y or {}).get('randomSuffixOptions') or []:
        x = SF.get(s)
        if not x or low(x['name']) != en: continue
        p = y['scalingOptions']['0'].get('randPropPoints') or 0
        v = {k: int(a * p / 10000 + .5) for k, a in enumerate(x['unitStats']['stats']) if a and k in KO}
        st = {KEY[k]: n for k, n in v.items() if n}
        if v.get(4) and v.get(4) == v.get(5): t = ['주문력·치유 +%d' % v[4]]; v.pop(4); v.pop(5)
        else: t = []
        return [' · '.join(t + ['%s +%d' % (KO[k], n) for k, n in v.items() if n]), x['name'], st]
    return None


M, W, S = J(G / 'method.json')['bis']['s'], J(G / 'wh-bis.json')['s'], J(G / 'sim-sets.json')['s']
use, sure = {}, {}
for k, v in M.items():
    for t in ('r', 'rb'):
        for r in v.get(t) or []:
            use.setdefault(k, set()).add(r[1])
            m = re.search(r'\b(of .+)$', r[2] or '', re.I)
            if r[1] in IT and m: sure.setdefault(k, {})[r[1]] = low(m.group(1))
for k, v in W.items(): use.setdefault(k, set()).update(r[1] for t in ('pre', 'raid') for r in v.get(t) or [])
for k, L in S.items():
    for x in L:
        use.setdefault(k, set()).update(e[1] for e in x['e']); sure.setdefault(k, {}).update({int(i): s for i, s in (x.get('sx') or {}).items()})
rnd = {i for s in use.values() for i in s if i in IT}
for x in J(R / 'data/wcl-top.json').get('specs', {}).values(): rnd.update(i for z in (x.get('gear') or {}).values() for i, _ in z[1] if i in IT)
# 표가 능력치를 안 적은 조각: 이 특성이 쓰는 능력치가 붙었을 때의 수치
PREF = {'priest/shadow-magic': 'of_shadow_wrath', 'warlock/affliction': 'of_shadow_wrath', 'warlock/demonology': 'of_shadow_wrath', 'warlock/destruction': 'of_shadow_wrath', 'priest/holy': 'of_healing', 'priest/discipline': 'of_healing'}
out = {}
for k, ids in use.items():
    for i in sorted(x for x in ids if x in IT):
        s = sure.get(k, {}).get(i); t = txt(i, s or PREF.get(k, ''))
        if t: out.setdefault(k, {})[str(i)] = [t[0], t[1], 1 if s else 0, t[2]]
        else: print('능력치를 모르는 것', k, i, IT[i]['name'], s)
# 레이드 템 레벨: 와우헤드 툴팁을 아직 못 받은 새 전리품만 build.py 가 채워 씀
RD = {str(x[0]) for r in (J(G / 'method.json').get('raid') or {}).get('r') or [] for b in r.get('b') or [] for x in b.get('i') or []} | {str(x[0]) for L in J(G / 'raid-fill.json')['b'].values() for x in L} | {'266153'}
IL = {str(y['id']): y['scalingOptions']['0'].get('ilvl') for y in D['items'] if str(y['id']) in RD and (y.get('scalingOptions') or {}).get('0')}
(G / 'bis-suffix.json').write_text(json.dumps({'_': '무작위 능력치 템 · 레이드 템 레벨 — tools/bis-suffix.py · wowsims/forever(MIT)', 'r': sorted(IT), 's': out, 'il': {k: v for k, v in IL.items() if v}}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('무작위 능력치 템', len(rnd), '· 붙을 능력치를 적은 것', {k: len(v) for k, v in out.items()})
