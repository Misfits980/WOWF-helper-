#!/usr/bin/env python3
"""앱에서 「월드 드랍 (경매장)」·「출처 정보 없음」으로 나오던 장비의 진짜 얻는 곳 + 2페이즈 템 번호 → data/qdb/src-ws.txt

왜 (2026-12-23, 직업별 장비 점검): ① 명예 계급·전장·제작·퀘스트·던전 우두머리 템 400여 개가 「월드 드랍 (경매장)」으로 나왔음(자료에 출처가 없으면 붙던 값)
    ② 아직 안 열린 2페이즈 템(줄구룹·화산 심장부 재료 제작, 세나리온 의회·은빛 여명회 뒤 단계, 총사령관·최고사령관 등급)이 60레벨 추천 1~3등에 섞임 — 상위권 중 낀 사람 0
자료: wowsims 포에버(MIT) db.json 의 sources·phase · 한글 이름은 앱 자료(quests.jsonl·npc-en-ko·zone-ko)에서, 없으면 안 씀
쓰기: python3 -I tools/src-ws.py <db.json> <앱이 아는 템 json [[번호,이름,등급,레벨,출처 글,페이즈],…]>
줄 모양: 번호|p2 (2페이즈) · 번호|h (호드 퀘스트 보상뿐) · 번호|출처^출처 (sources.txt 줄 모양)
"""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
d = json.load(open(sys.argv[1], encoding='utf-8'))
W = {y['id']: y for y in d['items']}; N = {n['id']: n['name'] for n in d['npcs']}; Z = {z['id']: z['name'] for z in d['zones']}
A = json.load(open(sys.argv[2], encoding='utf-8'))
rd = lambda p: (R / p).read_text(encoding='utf-8')
KO = {l.split('|')[0].lower(): l.split('|')[1].strip() for l in rd('data/qdb/npc-en-ko.txt').splitlines() if '|' in l}
ZK = {int(l.split('|')[0]): l.split('|')[1] for l in rd('data/qdb/zone-ko.txt').splitlines() if l and l[0].isdigit()}
Q = {o['id']: o['n'] for o in map(json.loads, filter(None, rd('data/qdb/quests.jsonl').splitlines()))}
HQ = {int(x) for x in rd('data/qdb/horde-quests.txt').split()}
ZK = {k: v.replace("Champions' Hall", '용사의 전당') for k, v in ZK.items()}
DG = {"The Temple of Atal'Hakkar": ('가라앉은 사원', 'temple-of-atal-hakkar'), "Zul'Farrak": ('줄파락', 'zul-farrak'), 'Uldaman': ('울다만', 'uldaman'), 'Maraudon': ('마라우돈', 'maraudon'),
      'Blackmaw Hold': ('검은아귀 요새', 'blackmaw-hold'), 'Blackrock Depths': ('검은바위 나락', 'blackrock-depths'), 'Wailing Caverns': ('통곡의 동굴', 'wailing-caverns'),
      "The Shaper's Terrace": ('구체자의 정원', 'shapers-terrace'), 'Excavation Site: Wetlands': ('발굴 현장: 저습지', 'whelgar-excavation'), 'Scholomance': ('스칼로맨스', 'scholomance'),
      'Blackfathom Deeps': ('검은심연 나락', 'blackfathom-deeps'), 'Razorfen Downs': ('가시덩굴 구릉', 'razorfen-downs')}
DG2 = {'Scarlet Monastery': '붉은십자군 수도원', 'Blackrock Spire': '검은바위 첨탑', 'Stratholme': '스트라솔름'}   # 앱에선 둘 이상으로 나뉜 던전 — 이름만
BGV = {'Illiyana Moonblaze', 'Samuel Hawke', 'Gaelden Hammersmith', 'Thanthaldis Snowgleam', 'Kelm Hargunth', 'Rutherford Twing', 'Grunnda Wolfheart', 'Jekyll Flandring'}
PR = {2: '대장기술', 3: '마법부여', 4: '기계공학', 8: '가죽세공', 11: '재봉술'}
out, n = [], dict(p2=0, h=0, src=0, left=0)
for i, nm, q, ob, src, ph in A:
    y = W.get(i)
    if not y or ph == 'x' and not src:
        continue
    if y.get('phase') == 2:
        out.append('%d|p2' % i); n['p2'] += 1; continue
    if not (src.startswith('월드 드랍') or src.startswith('출처 정보')) or 'World Drop' in str(y.get('sources')):
        continue
    if sum('drop' in s for s in y.get('sources') or []) >= 4:   # 여기저기서 떨어지는 템은 월드 드랍이 맞음
        continue
    L, horde = [], 0
    bg = any((s.get('rep') or {}).get('repFactionId') in (889, 890, 509, 510, 729, 730) or (s.get('soldBy') or {}).get('npcName') in BGV or 'Champions' in Z.get((s.get('soldBy') or {}).get('zoneId'), '') for s in y.get('sources') or [])   # 전장 평판 상인
    for s in y.get('sources') or []:
        if 'pvp' in s:
            L.append('5~PvP · 명예 계급 장비~~p')
        elif 'crafted' in s and s['crafted'].get('profession') in PR:
            L.append('4~제작 · %s · %s~' % (PR[s['crafted']['profession']], '직접 제작' if y.get('bindType') == 1 else '경매장 거래'))
        elif 'quest' in s:
            k = s['quest']['id']
            if k in HQ or s['quest'].get('faction') == 2: horde = 1
            elif k in Q: L.append('1~퀘스트 · %s~/forever/quest/%d' % (Q[k], k))
        elif 'soldBy' in s:
            k = s['soldBy']; ko = KO.get((k.get('npcName') or N.get(k.get('npcId')) or '').lower())
            if k.get('faction') == 2: horde = 1
            elif ko == '라흐라': L.append('5~상인 · 라흐라~~e')   # 다크문 축제
            elif ko: L.append('5~상인 · %s%s~' % (ko, ' (%s)' % ZK[k['zoneId']] if k.get('zoneId') in ZK else ''))
        elif 'drop' in s:
            k = s['drop']; en = N.get(k.get('npcId')) or k.get('otherName') or ''; z = Z.get(k.get('zoneId'), ''); ko = KO.get(en.lower())
            if en in ('Trash', 'Multiple NPCs') and (z in DG or z in DG2): L.append('3~드랍 · %s 몹~' % (DG[z][0] if z in DG else DG2[z]))
            elif ko and z in DG: L.append('0~%s · %s~dg:%s' % (DG[z][0], ko, DG[z][1]))
            elif ko: L.append('3~드랍 · %s%s~' % (ko, ' (%s)' % (DG2.get(z) or ZK.get(k.get('zoneId'))) if DG2.get(z) or ZK.get(k.get('zoneId')) else ''))
    if bg or any(x.endswith('~p') or '용사의 전당' in x for x in L):   # 전장·명예 상인은 PvP 표시 하나로
        L = [x + ('~p' if x.startswith('5~상인') else '') for x in L]
        if any('상인' in x for x in L): L = [x for x in L if '상인' in x]
    L = list(dict.fromkeys(L))[:4]
    if L: out.append('%d|%s' % (i, '^'.join(L))); n['src'] += 1
    elif horde: out.append('%d|h' % i); n['h'] += 1
    else: n['left'] += 1
(R / 'data/qdb/src-ws.txt').write_text('# tools/src-ws.py · wowsims/forever(MIT) · 번호|p2 2페이즈(아직 안 열림) · 번호|h 호드만 · 번호|출처 줄\n' + '\n'.join(out) + '\n', encoding='utf-8')
print(n)
