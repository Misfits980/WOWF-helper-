#!/usr/bin/env python3
"""와우헤드 포에버 툴팁의 「Dropped by」(data/qdb/drop-rate.txt)로 얻는 곳을 채우고 고침 → data/qdb/drop-src.txt
쓰는 법: python3 tools/drop-src.py <QuestieDB 폴더> <Questie 폴더> <itsrc.json: [번호,이름,등급,레벨,칸,[[종류,글,보스,던전,slug]…]]>
 - 출처가 「얻는 곳 미공개」·「월드 드랍」 자리표시인 템: 그 몹(지역)으로 채움. 확률 1% 밑이고 월드 드랍이면 둠(어느 몹이나 떨구는 물건)
 - 손으로 확인한 던전 우두머리 고침(FIX)
줄: 번호|출처 줄 · 번호|=출처 줄(= 있으면 원래 출처를 바꿈)
"""
import collections, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent; QDB, QZ, IS = sys.argv[1:4]
H = str(ROOT / 'tools/qdb'); sys.path.insert(0, H); sys.argv = ['import.py', QDB, QZ]
s = open(H + '/import.py', encoding='utf8').read(); G = {'__file__': H + '/import.py', '__name__': 'qdbload'}
exec(compile(s[:s.index('# 지역 이름: 영어 → 한국어')], 'import.py(자료 읽기)', 'exec'), G)
NPC, KN = G['NPC'], G['KN']
rows = lambda p: [l.rstrip('\n').split('|') for l in open(ROOT / 'data/qdb' / p, encoding='utf8') if l[0] != '#' and '|' in l]
ZKO = {f[0]: f[1] for f in rows('zone-ko.txt')}; CAT = {f[1]: f[2] for f in rows('zone-ko.txt') if len(f) > 2}
EN = {f[0]: f[1] for f in rows('npc-en-ko.txt') if len(f) > 1}
BY = collections.defaultdict(list)
for i, n in NPC.items(): BY[n.get(1)].append(i)
DGS = {'줄파락': 'zul-farrak', '검은바위 나락': 'blackrock-depths', '통곡의 동굴': 'wailing-caverns', '스칼로맨스': 'scholomance', '울다만': 'uldaman', '놈리건': 'gnomeregan', '마라우돈': 'maraudon', '가시덩굴 우리': 'razorfen-kraul', '가시덩굴 구릉': 'razorfen-downs', '검은심연 나락': 'blackfathom-deeps', '그림자송곳니 성채': 'shadowfang-keep'}
TMP = {"Den'dralass": '덴드랄라스', 'Deathless Marrow': '죽지 않는 골수', 'Kroog': '크루그', 'Fragmented Sentry': '부서진 보초병', 'Twilight Outrider': '황혼의 선봉기수', 'Sabella No-Eyes': '눈 없는 사벨라'}  # 게임 한글 이름이 아직 없는 몹(우리말로 옮김)
WB = {'Lord Kazzak', 'Azuregos', 'Emeriss', 'Ysondre', 'Taerar', 'Lethon'}  # 필드 우두머리 = 공격대 표시
FIX = {  # 번호: (던전, 우두머리, slug)
 10330: ('붉은십자군 수도원: 대성당', '붉은십자군 사령관 모그레인', 'sm-cathedral'), 22275: ('검은바위 나락', '헐레이 블랙브레스', 'blackrock-depths'),
 11815: ('검은바위 나락', '제왕 다그란 타우릿산', 'blackrock-depths'), 12553: ('검은바위 나락', '공주 모이라 브론즈비어드', 'blackrock-depths'), 11746: ('검은바위 나락', '마그무스', 'blackrock-depths'),
 16724: ('스트라솔름 (정문)', '잔혹한 티미', 'stratholme-live'), 6341: ('그림자송곳니 성채', '지옥마', 'shadowfang-keep'), 9479: ('줄파락', '루즐루', 'zul-farrak')}
W = {}
for f in rows('drop-rate.txt'):
    if len(f) == 4 and f[1]: W[int(f[0])] = (float(f[1]), f[2].replace('\\"', '"'))
out = {}; miss = collections.Counter(); noz = []
for i, nm, q, lv, sl, src in json.load(open(IS, encoding='utf8')):
    if i in FIX: out[i] = '=0~%s · %s~dg:%s' % FIX[i]; continue
    if i not in W: continue
    p, en = W[i]
    ph = [x for x in src if x[1].startswith('드랍 · 얻는 곳 미공개')]; wd = [x for x in src if x[0] == 2]
    if src and len(ph) + len(wd) < len(src): continue
    if wd and p < 1: continue
    L = [k for k in BY.get(en, []) if NPC[k].get(7)] or BY.get(en, [])
    ko = EN.get(en) or next(((KN.get(k) or {}).get(1) for k in L if (KN.get(k) or {}).get(1)), '')
    if not ko: miss[en] += 1; ko = TMP.get(en, en)
    L.sort(key=lambda k: abs(int(NPC[k].get(5) or 0) - lv)); z = ''; k = L[0] if L else 0
    if k:
        sp = {a: len(v) for a, v in (NPC[k].get(7) or {}).items() if isinstance(v, dict)}
        z = ZKO.get(str(max(sp, key=sp.get)), '') if sp else ZKO.get(str(NPC[k].get(9) or ''), '')
    if z in DGS: out[i] = '0~%s · %s~dg:%s' % (z, ko, DGS[z])
    else:
        if not z: noz.append((i, nm, en))
        out[i] = '3~드랍 · %s%s~%s' % (ko, ' (%s)' % z if z else '', 'wh:npc=%d' % k if k else '') + ('~r' if en in WB else '')
(ROOT / 'data/qdb/drop-src.txt').write_text('# tools/drop-src.py · 와우헤드 포에버 툴팁 「Dropped by」 · 번호|출처 줄 (= 는 바꿈)\n' + '\n'.join('%d|%s' % x for x in sorted(out.items())) + '\n', encoding='utf8')
print('채움', len(out), '· 한글 없는 몹', dict(miss), '· 지역 모름', len(noz), noz[:12]); print(collections.Counter(v[0] for v in out.values()))
