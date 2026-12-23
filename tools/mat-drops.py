#!/usr/bin/env python3
"""재료를 떨구는 몹과 확률 → data/qdb/mat-drops.txt
쓰는 법: python3 -I tools/mat-drops.py <loot.json> <QuestieDB 폴더> <Questie 폴더> <itsrc.json(tools/drop-src.py 와 같은 것)>
loot.json = CMaNGOS classic-db(GPL-3.0) 의 creature_loot_template·reference_loot_template·skinning_loot_template·creature_template 을 읽은 것(저장소에 안 넣음).
와우헤드 포에버 툴팁은 재료 대부분에 확률을 안 적어서, 클래식 공개 자료의 확률을 「참고값」으로만 씀.
몹이 포에버에 있고(QuestieDB 포에버 자리), 얼라·호드 편 NPC가 아니고, 자리가 있는 몹만. 이름·레벨·지역은 포에버 자료.
줄: 번호|몹번호~몹~레벨~지역~자리 수~확률~정예(1)·희귀(2)·우두머리(3)~가죽(s)^…
"""
import collections, json, os, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
LOOT, QDB, QZ, IS = sys.argv[1:5]
H = str(ROOT / 'tools/qdb'); sys.path.insert(0, H); sys.argv = ['import.py', QDB, QZ]
s = open(H + '/import.py', encoding='utf8').read(); G = {'__file__': H + '/import.py', '__name__': 'qdbload'}
exec(compile(s[:s.index('# 지역 이름: 영어 → 한국어')], 'import.py(자료 읽기)', 'exec'), G)
NPC, KN = G['NPC'], G['KN']
NOZ = {'화산 심장부', '검은날개 둥지', '줄구룹', '낙스라마스', '안퀴라즈', '안퀴라즈 폐허', '안퀴라즈 사원', '알터랙 계곡', '전쟁노래 협곡', '아라시 분지'}   # 포에버 1페이즈에 없는 레이드·전장
CAT = {l.split('|')[1]: l.rstrip('\n').split('|')[2] for l in open(ROOT / 'data/qdb/zone-ko.txt', encoding='utf8') if l.count('|') >= 2}
ZKO = {l.split('|')[0]: l.split('|')[1] for l in open(ROOT / 'data/qdb/zone-ko.txt', encoding='utf8') if '|' in l}
EN = {l.split('|')[0]: l.rstrip('\n').split('|')[1] for l in open(ROOT / 'data/qdb/npc-en-ko.txt', encoding='utf8') if '|' in l}
d = json.load(open(LOOT)); T, C = d['t'], d['c']
ct = {k: i for i, k in enumerate(C['creature_template'])}
mats = set()
for l in open(ROOT / 'data/ah-craft.txt', encoding='utf8'): mats.update(int(x) for x in re.findall(r'(\d+)\*\d+', l))
for fn in ('data/rcp.json', 'data/ench.json'):
    for v in json.load(open(ROOT / fn, encoding='utf8')).values():
        if isinstance(v, dict): mats.update(int(k) for k, x in v.items() if k.isdigit() and isinstance(x, list) and x and isinstance(x[0], str))
def table(name):
    g = collections.defaultdict(lambda: collections.defaultdict(list))
    for e, i, p, gr, mn, mx, *_ in T[name]: g[int(e)][int(gr)].append((int(i), abs(float(p)), float(p) < 0, int(mn), int(mx)))
    return g
CL, RL, SK = table('creature_loot_template'), table('reference_loot_template'), table('skinning_loot_template')
memo = {}
def roll(groups, depth=0):
    """한 번 뒤졌을 때 물건마다 나올 확률(0~1). 묶음 안에서는 하나만, 확률 0 = 남은 몫을 똑같이 나눔"""
    miss = collections.defaultdict(lambda: 1.0)
    for gr, L in groups.items():
        eq = [x for x in L if x[1] == 0]; rest = max(0, 100 - sum(x[1] for x in L)) if gr else 0
        for i, p, quest, mn, mx in L:
            q = (p if p else (rest / len(eq) if gr and eq else 0)) / 100
            if quest: continue
            if mn < 0:
                if depth > 4: continue
                k = -mn
                if k not in memo: memo[k] = roll(RL.get(k, {}), depth + 1)
                for j, r in memo[k].items(): miss[j] *= 1 - q * (1 - (1 - r) ** max(1, mx))
            else: miss[i] *= 1 - min(1, q)
    return {i: 1 - m for i, m in miss.items() if i in WANT}
PCT = {l.split('|')[0] for l in open(ROOT / 'data/qdb/drop-rate.txt', encoding='utf8') if l.count('|') == 3 and l.split('|')[1]}
gear = {r[0] for r in json.load(open(IS, encoding='utf8')) if any(x[0] == 0 for x in r[5]) and str(r[0]) not in PCT}   # 던전 장비인데 와우헤드에 확률이 없는 것
WANT = mats | gear
def num(x):
    x = x if isinstance(x, dict) else {}
    return {z: len(v) for z, v in x.items() if isinstance(v, dict)}
out = collections.defaultdict(list); used = collections.Counter()
for r in T['creature_template']:
    e = int(r[0]); n = NPC.get(e)
    if not n or n.get(13): continue            # 포에버에 없는 몹 · 얼라/호드 편 NPC
    sp = num(n.get(7)); tot = sum(sp.values())
    if not tot: continue
    z = max(sp, key=lambda k: sp[k]); zk = ZKO.get(str(z))
    if not zk or zk == '기타' or zk in NOZ or 14454 <= e <= 14464 or 15200 <= e <= 15310: continue   # 정령 침공·심연의 의회(행사) 몹 뺌
    dg = CAT.get(zk) == '던전'
    ko = (KN.get(e) or {}).get(1) or EN.get(n.get(1), ''); rk = int(n.get(6) or 0)
    if not ko: continue
    for col, tb, tag in (('LootId', CL, ''), ('SkinningLootId', SK, 's')):
        L = tb.get(int(r[ct[col]] or 0))
        if not L: continue
        for i, p in roll(L).items():
            if p >= .005: out[i].append((p, 0 if dg else tot, e, ko, n.get(4), n.get(5), zk, rk, tag))
def score(x):                                  # 잡기 쉬운 곳 먼저: 확률 × 자리 수(많아야 30까지), 희귀·우두머리는 뒤로
    return x[0] * min(x[1] or 14, 30) ** .5 * (.25 if x[7] in (2, 3, 4) else .7 if x[7] == 1 else 1)
gr = []
for i in sorted(set(out) & gear):
    b = {}
    for x in out[i]: b[x[3]] = max(b.get(x[3], 0), x[0])
    gr.append('%d|%s' % (i, '^'.join('%s~%.3g' % (k, v * 100) for k, v in sorted(b.items(), key=lambda z: -z[1])[:6])))
(ROOT / 'data/qdb/ref-drops.txt').write_text('# tools/mat-drops.py · 와우헤드에 확률이 없는 던전 장비 — 클래식 공개 자료(CMaNGOS) 참고값 · 번호|몹~확률^…\n' + '\n'.join(gr) + '\n', encoding='utf8')
print('던전 장비 참고값', len(gr), '/', len(gear))
rows = []
for i in sorted(set(out) & mats):
    seen = set(); L = []
    for x in sorted(out[i], key=score, reverse=True):
        if (x[3], x[6]) in seen: continue
        seen.add((x[3], x[6])); L.append(x)
        if len(L) == 6: break
    lv = lambda x: str(x[4]) if x[4] == x[5] else '%s-%s' % (x[4], x[5])
    rows.append('%d|%s' % (i, '^'.join('~'.join([str(x[2]), x[3], lv(x), x[6], str(x[1]), '%.3g' % (x[0] * 100), {1: '1', 2: '2', 3: '3', 4: '2'}.get(x[7], ''), x[8]]) for x in L)))
(ROOT / 'data/qdb/mat-drops.txt').write_text('# tools/mat-drops.py · 클래식 공개 자료(CMaNGOS) 참고값 · 번호|몹번호~몹~레벨~지역~자리 수~확률~등급~가죽^…\n' + '\n'.join(rows) + '\n', encoding='utf8')
print('재료', len(mats), '· 떨구는 몹 있음', len(rows))
