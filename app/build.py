#!/usr/bin/env python3
"""app/ 소스와 data/forg/ 자료를 묶어 저장소 맨 위의 index.html 과 app-data.js 를 만든다."""
import json, hashlib, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
A = ROOT / 'app'; F = ROOT / 'data' / 'forg'
rd = lambda p: p.read_text(encoding='utf-8')

# 직업 자료는 쓰는 부분만 남겨 크기를 줄인다
cls = json.loads(rd(F / 'classes.json'))
slim = {}
# forg 운영 순서의 「when」에 화면 조각이 문자열로 섞여 들어온 경우($,$L22,id-0,[object Object]) → 특성·기술 이름으로
_FIXW = {'omen-of-clarity': '청명의 전조'}
def fix_when(c, w):
    def rp(m):
        k = m.group(1)
        for tk, tv in c['talents'].items():
            if tk == k or tk.endswith('-' + k):
                return tv['n']
        return _FIXW.get(k, '')
    w = (w or '').replace(' ·  ', ' ')
    w = re.sub(r'\$,\$L\w+,([a-z0-9-]+?)-\d+,\[object Object\]', rp, w or '')
    return re.sub(r'\s+', ' ', w).strip(' ·')
import re
for cid, c in cls.items():
    for s_ in c['specs']:
        for k in ('rotation', 'early', 'late'):
            for r in s_.get(k, []):
                r['when'] = fix_when(c, r['when'])
def _fill60(c, steps):
    """forg 레벨 빌드는 59레벨(50점)에서 끝남 → 60레벨 51번째 점을 규칙대로 채움(찍다 만 특성 먼저, 없으면 깊은 줄)"""
    if not steps or len(steps) >= 51 or steps[-1][0] >= 60:
        return
    T = c['talents']; rank = {}; spent = {}
    for lv, tid, r in steps:
        rank[tid] = r; t = T.get(tid)
        if t: spent[t['t']] = spent.get(t['t'], 0) + 1
    def ok(tid, v):
        if rank.get(tid, 0) >= v['max']: return False
        if spent.get(v['t'], 0) < (v.get('tier', 1) - 1) * 5: return False
        q = v.get('req')
        if q and rank.get(q[0], 0) < q[1]: return False
        return True
    order = sorted(spent, key=lambda k: -spent[k])
    for tr in order:
        c_ = [(tid, v) for tid, v in T.items() if v['t'] == tr and ok(tid, v)]
        if not c_: continue
        c_.sort(key=lambda x: (0 if rank.get(x[0], 0) > 0 else 1, -x[1].get('tier', 0), x[1].get('col', 0)))
        tid = c_[0][0]; steps.append([60, tid, rank.get(tid, 0) + 1]); return
for cid, c in cls.items():
    for s_ in c['specs']:
        _fill60(c, s_['steps'])
# 가이드 빌드로 덮어쓰기(data/guides/builds.json): 레벨 순서는 forg 그대로, 60 최종 특성만 가이드에 맞춤
_BFIX = {k: v for k, v in json.loads(rd(ROOT / 'data/guides/builds.json')).items() if not k.startswith('_')} if (ROOT / 'data/guides/builds.json').exists() else {}
def _build_fix(c, steps, fx):
    """가이드 빌드: order(가이드의 레벨 순서)가 있으면 그 순서대로 — 레벨마다 줄(트리 점수)·선행·최대를 검사해
    지금 못 찍는 점은 뒤로 미룸. 가이드 점이 모자라면(빌드가 덜 된 것) forg 빌드의 남은 점으로 채움.
    order가 없으면 forg 순서를 두고 final에 맞게 바꿔 찍음(예전 방식)"""
    T = c['talents']; final = fx.get('final') or {}; rank = {}; spent = {}; out = []
    def ok(tid, cap=None):
        v = T.get(tid)
        if not v: return False
        mx = v['max'] if cap is None else min(v['max'], cap)
        if rank.get(tid, 0) >= mx: return False
        if spent.get(v['t'], 0) < (v.get('tier', 1) - 1) * 5: return False
        q = v.get('req')
        return not (q and rank.get(q[0], 0) < q[1])
    def put(lv, tid):
        rank[tid] = rank.get(tid, 0) + 1; spent[T[tid]['t']] = spent.get(T[tid]['t'], 0) + 1
        out.append([lv, tid, rank[tid]])
    if fx.get('order'):
        Q = list(fx['order']); forg = {}
        for _lv, t_, r_ in steps: forg[t_] = r_
        forder = [t_ for _lv, t_, _r in steps]
        for lv, _t, _r in steps:
            k = next((i for i, t_ in enumerate(Q) if ok(t_)), None)
            if k is not None:
                put(lv, Q.pop(k)); continue
            if Q:
                return None
            # 가이드 점을 다 찍고 남은 레벨: forg 빌드에서 아직 덜 찍은 특성(forg 순서대로)
            pick = next((t_ for t_ in forder if ok(t_, forg.get(t_))), None)
            if not pick:
                return None
            put(lv, pick)
        return out if all(rank.get(k, 0) >= v for k, v in final.items()) else None
    for lv, tid, _r in steps:
        pick = tid if ok(tid, final.get(tid, 0)) else None
        if not pick:
            tr = T[tid]['t'] if tid in T else None
            C = sorted((k for k, v in T.items() if v['t'] == tr and ok(k, final.get(k, 0))), key=lambda k: (T[k].get('tier', 0), T[k].get('col', 0)))
            if not C:  # 가이드가 다른 트리에 점을 더 씀(수양 31/14/5 → 31/20/0): 다른 트리에서 지금 찍을 수 있는 목표 특성
                C = sorted((k for k in T if ok(k, final.get(k, 0))), key=lambda k: (T[k].get('tier', 0), T[k].get('col', 0)))
            pick = C[0] if C else None
        if not pick:
            return None
        put(lv, pick)
    return out if rank == {k: v for k, v in final.items() if v} else None
for key, fx in _BFIX.items():
    cid_, sid_ = key.split('/')
    c = cls.get(cid_)
    s_ = next((s for s in (c or {}).get('specs', []) if s['id'] == sid_), None)
    if not s_:
        print('가이드 빌드: 전문화 없음', key); continue
    nw = _build_fix(c, s_['steps'], fx)
    if nw is None:
        print('가이드 빌드: 맞출 수 없어 forg 그대로', key)
    else:
        s_['steps'] = nw; s_['bsrc'] = fx.get('src', '')
# 클래스 기술 목록 손질 (forg.gg 자료)
_LRACE = {'노움': 'gnome', '드워프': 'dwarf', '인간': 'human', '나이트 엘프': 'nightelf', '트롤': 'troll', '언데드': 'undead'}
# 포에버에서 없어진 특성 기술(블리자드 사제 직업 소개: 신성 특성 「빛샘」 삭제)
_LDROP = {('priest', '빛샘'), ('priest', '빛샘의 소생')}
# forg 자료에 설명이 빈 기술 (블리자드 사제 직업 소개를 내 말로)
_LDESC = {'비상 대책': '30초 동안 아군에게 보호 주문을 걸어요. 생명력이 35% 밑으로 떨어지면 피해 흡수 보호막과 지속 치유가 걸려요(소생·보호막과 같이 걸림). 즉시 시전, 5분 대기',
          '어둠의 희생': '자기 생명력을 써서 시간에 걸쳐 마나를 얻어요. 정신력이 높을수록 마나를 더 얻어요',
          '평정': '인간형 적을 진정시켜 한동안 나를 알아채는 거리를 줄여요(정신 안정)',
          # 아래는 forg 자료에 설명이 비어 있던 기술: 게임 핫픽스 캐시(Spell.Description_lang)의 문장에서 계산식만 뺀 것
          '복수': '적의 공격을 방어·회피·막은 직후에만 쓰는 반격. 피해를 주고 위협 수준을 크게 올려요(방어 태세)',
          '승리의 돌진': '적을 처치한 뒤 잠깐만 쓸 수 있는 즉시 공격. 피해를 주고 최대 생명력 일부를 회복해요(회색 몹은 안 됨)',
          '마무리 일격': '생명력 20% 이하인 적에게만 써요. 피해를 주고 남은 분노를 모두 써서 분노만큼 추가 피해',
          '정의의 문장': '매 근접 공격에 신성 피해를 더해요. 느린 무기일수록 한 번에 더 많이 들어가요. 문장은 하나만 켤 수 있어요',
          '영혼의 귀환': '귀환석 장소로 돌아가요(귀환석과 따로 쓰는 귀환)',
          '윤회': '죽은 뒤 그 자리에서 생명력·마나 일부를 가진 채 되살아나요(앙크 필요, 대기시간 김)',
          '얼음 화살': '냉기 피해를 주고 잠시 이동 속도를 줄여요',
          '냉기계 수호': '일정량의 냉기 피해를 흡수하는 보호막',
          '생명력 전환': '생명력을 마나로 바꿔요'}
# 설명·운영 순서 글에 영어로 남은 포에버 기술·특성 이름 → 게임 한글 이름(게임 핫픽스 캐시 SpellName: 찌르기 1329283)
_ENKO = {'Shank': '찌르기', 'Predatory Discipline': '포식자의 절제', 'Holy Binding': '신성 결속', 'Flash of Steel': '강철의 섬광',
         'Boot Knife': '장화 칼', 'Turn Evil': '악령 퇴치', 'Bloom': '피워내기', 'Blood Splatter': '피 뿌리기'}


def _enko(t):
    for k, v in _ENKO.items():
        t = re.sub(r'\b' + re.escape(k) + r'\b', v, t)
    return t


# 기술 설명 다듬기: 게임 색 표시(|cff…) 지우기 · 영어로만 온 넷은 우리말로 · 자료가 잘려 온 것(600자)은 마지막 문장까지만(문장 중간에서 끊기지 않게)
def _ldclean(t, cut=600):  # cut = tools/forg-classes.mjs가 자르는 글자 수
    t = re.sub(r'\|c[0-9a-f]{8}|\|r', '', t or '', flags=re.I).strip()
    m = re.match(r'Targets in a cone in front of the caster take (\d+) to (\d+) Frost damage and are slowed by (\d+)% for (\d+) sec', t)
    if m:
        return '앞쪽 부채꼴 안의 적에게 %s~%s의 냉기 피해를 주고 %s초 동안 이동 속도를 %s%% 늦춥니다.' % (m[1], m[2], m[4], m[3])
    if t.startswith('Finishing move that causes damage per combo point'):
        P = re.findall(r'(\d) points?\s*: (\d+)-(\d+) damage', t)
        return '연계 점수를 써서 피해를 주는 마무리 기술입니다. 전투력이 높을수록 세집니다. ' + ' · '.join('%s점 %s~%s' % x for x in P)
    m = re.match(r"Imbue the Shaman's weapon with fire\. Each hit causes (\d+) to (\d+) additional Fire damage", t)
    if m:
        return '무기에 불꽃을 깃들여 때릴 때마다 %s~%s의 화염 피해를 더 줍니다. 느린 무기일수록 한 번에 더 많이 줍니다.' % (m[1], m[2])
    m = re.match(r'Summons a Flametongue Totem with (\d+) health', t)
    if m:
        return '발밑에 토템을 세워 30미터 안에 있는 파티원·공격대원의 근접 공격에 화염 피해를 더해 줍니다.'
    if len(t) >= cut - 10 and not re.search(r'[.!?)]$', t):
        k = max(t.rfind('다. '), t.rfind('요. '))
        t = t[:k + 2] if k > 30 else t + '…'
    return t


def _ldesc_any(c, name):
    return next((x[7] for x in c['learns'] if x[1] == name and (x[7] or '').strip()), '')


_tkf = ROOT / 'data/guides/talent-ko.json'
# 포에버 새 특성 중 forg 자료에 영어 이름만 있는 것: 게임 핫픽스 캐시(Cache/ADB/koKR/DBCache.bin)의 SpellName을 특성 아이콘(SpellMisc)으로 찾아 맞춘 한글 이름
_TKN = {"paladin/retribution-turn-evil": "악령 퇴치", "rogue/combat-flash-of-steel": "강철의 섬광", "rogue/subtlety-boot-knife": "장화 칼", "priest/holy-holy-binding": "신성 결속", "druid/feral-combat-predatory-discipline": "포식자의 절제", "druid/restoration-bloom": "피워내기", "rogue/assassination-blood-splatter": "피 뿌리기"}
_TKO = {k: v for k, v in json.loads(_tkf.read_text(encoding='utf-8')).items() if not k.startswith('_')} if _tkf.exists() else {}
# 딜 사이클 여는 법(data/guides/openers.json): [기술 이름] → [이름@배우는 레벨] / 특성은 [이름@그 전문화 가이드가 찍는 레벨*]
# 이름이 그 직업 기술·특성에 없으면 괄호를 벗겨 글로 두고 알려 줌(잘못 적은 이름 찾기)
_OPN_RAW = json.loads(rd(ROOT / 'data/guides/openers.json')) if (ROOT / 'data/guides/openers.json').exists() else {}
_OPN_MISS = []
# 전문화별 「포에버에서 달라진 점·레벨업 팁」(data/guides/spec-tips.json, 우리 말로 정리)
_STIP = {k: v for k, v in json.loads(rd(ROOT / 'data/guides/spec-tips.json')).items() if not k.startswith('_')} if (ROOT / 'data/guides/spec-tips.json').exists() else {}
# 레벨업 카드(🌱 초반 · 🔁 기본 운영, data/guides/leveling.json): 직업별 Method 레벨업 가이드. '직업/특성' 칸이 있으면 그 특성만 따로(수양 = Icy Veins)
_LVG = json.loads(rd(ROOT / 'data/guides/leveling.json')) if (ROOT / 'data/guides/leveling.json').exists() else {}
def _lvg(cid, c, s, key):
    """key = 'early' | 'rot'. 가이드에 있으면 그것, 없으면 forg"""
    o = _LVG.get(cid + '/' + s['id']) or _LVG.get(cid) or {}
    if not o.get(key):
        return [[_enko(r['when']), _enko(r['txt'])] for r in s['early' if key == 'early' else 'rotation']]
    R = _resolver(cid, c, s)
    return [[w, R(t)] for w, t in o[key]]
def _lvsrc(cid, s):
    o = _LVG.get(cid + '/' + s['id']) or _LVG.get(cid) or {}
    return {'src': o['src'], 'esub': o.get('esub', ''), 'rsub': o.get('rsub', '')} if o.get('src') else None
def _late(cid, c, s):
    """「후반(60·레이드)」 운영: openers.json 에 late 가 있으면 그것(가이드 출처), 없으면 forg"""
    o = _OPN_RAW.get(cid + '/' + s['id']) or {}
    if not o.get('late'):
        return [[_enko(r['when']), _enko(r['txt'])] for r in s['late']]
    R = _resolver(cid, c, s)
    return [[w, R(t)] for w, t in o['late']]
def _opener(cid, c, s):
    o = _OPN_RAW.get(cid + '/' + s['id'])
    if not o:
        return None
    R = _resolver(cid, c, s)
    r = {'pre': R(o.get('pre')), 'open': [R(x) for x in o.get('open') or []], 'cd': R(o.get('cd')), 'src': o.get('src') or ''}
    if o.get('chk'):   # 가이드를 마지막으로 다시 확인한 날
        r['chk'] = o['chk']
    # 12월 직업 조정에서 바뀐 것 [날짜, up|dn|ch, 기술 이름, 무엇이, 아이콘] — 기술 여러 개면 첫 이름의 아이콘
    ic = {v['n']: v.get('icon', '') for v in c['talents'].values()}
    ic.update({l[1]: l[6] for l in c['learns']})
    r['tune'] = [t + [ic.get(re.split('·', t[2])[0].strip(), '')] for t in o.get('tune') or []]
    return r
def _resolver(cid, c, s):
    lv = {}
    for l in c['learns']:
        if l[4] in ('', 'alliance', None):
            lv[l[1]] = min(lv.get(l[1], 99), l[0])
    tal = {v['n']: k for k, v in c['talents'].items()}
    for k_, v_ in _TKN.items():
        if k_.startswith(cid + '/'):
            tal[v_] = k_.split('/', 1)[1]
    def tok(m):
        n = m.group(1).strip()
        if n in lv:
            return '[%s@%d]' % (n, lv[n])
        if n in tal:
            st = [x[0] for x in s['steps'] if x[1] == tal[n]]
            return '[%s@%d*]' % (n, min(st)) if st else '[%s*]' % n
        _OPN_MISS.append(cid + '/' + s['id'] + ': ' + n)
        return n
    return lambda t: re.sub(r'\[([^\]@*]+)\]', tok, t or '')
for cid, c in cls.items():
    used = set(x[1] for s in c['specs'] for x in s['steps'])
    slim[cid] = {
        'name': c['name'], 'trees': c['trees'], 'tic': c.get('tic', []),
        # 8번째 칸 = 종족 전용 기술의 종족(사제 종족 기술: 노움은 교란의 섬광·비상 대책만), 빈칸이면 모두
        'learns': [[l[0], l[1], l[2], l[3], l[4], l[6], _ldclean(_LDESC.get(l[1]) or l[7] or _ldesc_any(c, l[1])), _LRACE.get(l[5] or '', '')] for l in c['learns']
                   if l[4] in ('', 'alliance', None) and (cid, l[1]) not in _LDROP],
        # 특성 칸(게임처럼 줄·칸·선행 화살표)을 그리려고 모든 특성을 넣음: [이름, 트리, 최대, 아이콘, 설명, 줄, 칸, 선행]
        'talents': {k: [_TKN.get(cid + '/' + k) or v['n'], v['t'], v['max'], v.get('icon', ''), re.sub(r'\s*\n\s*', '\n', _enko(_TKO.get(cid + '/' + k) or v.get('d') or '')), v.get('tier', 0), v.get('col', 0), v.get('req') or 0] for k, v in c['talents'].items()},
        'specs': [{'id': s['id'], 'name': s['name'], 'icon': s['icon'], 'steps': s['steps'],
                   'rot': _lvg(cid, c, s, 'rot'), 'early': _lvg(cid, c, s, 'early'), 'lvg': _lvsrc(cid, s),
                   'late': _late(cid, c, s), 'open': _opener(cid, c, s), 'tips': _STIP.get(cid + '/' + s['id']), 'bsrc': s.get('bsrc', '')} for s in c['specs']],
    }
if _OPN_MISS:
    print('딜 사이클: 기술·특성 목록에 없는 이름', len(_OPN_MISS), _OPN_MISS[:30])

# 장비: forg 목록 + QuestieDB·클래식 자료로 더한 장비(data/qdb). 영어 이름은 한글로 바꿈
import re
Q = ROOT / 'data' / 'qdb'
def _bag_ko():
    """가방 표(item-bag.txt)에 영어로 남은 이름 중 한글이 있는 것을 바꿈 — 「Partially Digested Journal Page」가 영어로 나왔음 (2026-12-24). 다 바뀌어 있으면 아무 일도 안 함"""
    p = Q / 'item-bag.txt'
    if not p.exists(): return
    M, K, n = {}, {}, 0
    for f in ('item-en-ko.txt', 'item-en-ko2.txt'):
        for l in ((Q / f).read_text(encoding='utf-8').splitlines() if (Q / f).exists() else []):
            a = l.split('|')
            if len(a) > 1 and re.search('[가-힣]', a[1]): M.setdefault(a[0], a[1])
    for l in ((Q / 'item-ko.txt').read_text(encoding='utf-8').splitlines() if (Q / 'item-ko.txt').exists() else []):
        a = l.split('|')
        if len(a) > 1 and re.search('[가-힣]', a[1]): K[a[0]] = a[1]
    t = p.read_text(encoding='utf-8'); out = []
    for l in t.split('\n'):
        a = l.split('|')
        if len(a) > 2 and not re.search('[가-힣]', a[1]) and re.search('[A-Za-z]{3}', a[1]) and (K.get(a[0]) or M.get(a[1])):
            a[1] = K.get(a[0]) or M[a[1]]; l = '|'.join(a); n += 1
        out.append(l)
    if n: p.write_text('\n'.join(out), encoding='utf-8'); print('가방 표 한글 이름', n)
_bag_ko()

def _dnew():
    """포에버 신규 던전 (tools/dungeons-new.py → data/qdb/dungeons-new.txt)"""
    p_ = ROOT / 'data' / 'qdb' / 'dungeons-new.txt'
    if not p_.exists():
        return []
    fx = _nmfix()
    out = []
    for l in p_.read_text(encoding='utf-8').splitlines():
        if not l.strip():
            continue
        if l.startswith('B|') and fx:
            l = re.sub(r'=([^;|]+)', lambda m: '=' + fx.get(m.group(1), m.group(1)), l)
        out.append(l)
    return out


def _nmfix():
    """data/qdb/npc-ko-fix.txt: 한글 이름이 아직 없는 포에버 몹 이름 (게임에서 확인한 것)"""
    p_ = ROOT / 'data' / 'qdb' / 'npc-ko-fix.txt'
    if not p_.exists():
        return {}
    return dict(l.split('|', 1) for l in p_.read_text(encoding='utf-8').splitlines() if '|' in l and not l.startswith('#'))


def _nkt():
    """한글 이름을 게임 자료(npc-en-ko)에서 못 찾은 몹·우두머리: 우리가 옮긴 이름(npc-ko-temp) < 새 던전 우두머리(dungeons-wowf) < 우두머리 공략(method-boss) < 레이드(raid-ko) < 게임에서 확인한 것(npc-ko-fix)
    예전엔 「보스」 탭은 한글인데 장비 출처·「템」 탭은 같은 우두머리가 영어로 나왔음 (2026-12-22)"""
    K = {}
    t_ = ROOT / 'data/qdb/npc-ko-temp.txt'
    if t_.exists():
        K.update(l.split('|', 1) for l in t_.read_text(encoding='utf-8').splitlines() if '|' in l and not l.startswith('#'))
    w_ = ROOT / 'data/qdb/dungeons-wowf.txt'
    if w_.exists():
        for l in w_.read_text(encoding='utf-8').splitlines():
            f = l.split('|')
            if f[0] == 'B' and len(f) > 4 and re.search('[가-힣]', f[3]):
                K[f[4]] = f[3]
    def walk(o):
        if isinstance(o, dict):
            if isinstance(o.get('en'), str) and re.search('[가-힣]', str(o.get('ko') or '')):
                K[o['en']] = o['ko']
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    b_ = ROOT / 'data/guides/method-boss.json'
    if b_.exists():
        walk(json.loads(b_.read_text(encoding='utf-8')))
    r_ = ROOT / 'data/guides/raid-ko.json'
    if r_.exists():
        K.update(json.loads(r_.read_text(encoding='utf-8')).get('boss') or {})
    K.update(_nmfix())
    return K


def _dgl():
    have = set(l.split('|')[0] for l in rd(F / 'dungeons.txt').splitlines() if l)
    rows = rd(F / 'dungeons.txt').rstrip('\n').split('\n') + [l[2:] for l in _dnew() if l.startswith('D|') and l.split('|')[1] not in have]
    # forg 자료의 영어 이름에 HTML 글자(&#x27; = ')가 그대로 남아 있어 화면에 「Zul&#x27;Farrak」처럼 보이던 것
    import html as _h
    rows = [_h.unescape(l) for l in rows]
    # 던전 레벨 바로잡기(data/guides/dungeon-levels.txt): 게임 던전 찾기의 시작 레벨·블리자드 공식 범위로 시작 레벨과 범위를 덮어씀
    fix = {}
    pf = ROOT / 'data' / 'guides' / 'dungeon-levels.txt'
    if pf.exists():
        for l in pf.read_text(encoding='utf-8').splitlines():
            if l and not l.startswith('#'):
                f = l.split('|')
                fix[f[0]] = (f[1], f[2] + '–' + f[3], f[5].strip() if len(f) > 5 else '')
    out = []
    for l in rows:
        f = l.split('|')
        if f[0] in fix:
            f[4], f[5], nm = fix[f[0]]
            # 6번째 칸 = 게임 「파티 찾기」 이름. 예전 이름은 10번째 칸에 남겨 퀘스트 지역 이름 맞추기에 씀
            if nm and nm != f[1]:
                f += [''] * (9 - len(f))
                f = f[:9] + [f[1]]
                f[1] = nm
        out.append('|'.join(f))
    return '\n'.join(sorted(out, key=lambda l: int(l.split('|')[4] or 0)))


def _qfix(t):
    """툴팁의 못 푼 숫자 자리(?) → 숫자 없이 자연스럽게"""
    t = re.sub(r'\s*\?(초|분|%)?만큼', '', t)
    t = re.sub(r'\?의 ', '일정량의 ', t)
    t = re.sub(r'(?<=\s)\?(?=\s)', '일부', t)
    return t


_SPRI = {'힘': 'str', '민첩성': 'agi', '민첩': 'agi', '체력': 'sta', '지능': 'int', '정신력': 'spi'}


def _setst(t):
    """세트 효과 글 → 늘 붙는 능력치 {키: 값} (앱 세트 점수). 발동·조건·기술 강화·몹 종류·저항·무기 숙련은 빈 칸(점수 밖)"""
    from items_wowf import parse_stats
    if re.search(r'확률로|초 동안|적중 시|공격 시|시전 시|사용 시|발동|활성화|동안|에 대한 |\S+ 주문의 ', t):  # 「모든 충격 주문의 치명타」처럼 기술 하나만은 뺌
        return {}
    st = dict(parse_stats(['착용 효과: ' + t]))
    m = re.match(r'^(힘|민첩성|민첩|체력|지능|정신력)(?:이|가) (\d+)만큼 증가', t)
    if m:
        st[_SPRI[m.group(1)]] = int(m.group(2))
    m = re.match(r'^모든 능력치(?:가|이) (\d+)만큼 증가', t)
    if m:
        for k in ('str', 'agi', 'sta', 'int', 'spi'):
            st[k] = int(m.group(1))
    m = re.match(r'^방어(?:가|이) (\d+)만큼 증가', t)  # T1 탱 2세트 「방어가 7만큼 증가합니다」 (2026-12-21)
    if m:
        st['def'] = int(m.group(1))
    m = re.match(r'^방어도(?:가|이) (\d+)만큼 증가', t) or re.match(r'^방어도 \+(\d+)$', t)
    if m:
        st['armor'] = int(m.group(1))
    m = re.search(r'방패로 적의 공격을 방어할 확률이 ([\d.]+)%', t)
    if m:
        st['blockp'] = float(m.group(1))
    # 기술 하나의 적중(「도발 및 도전의 외침의 적중률」·「별빛섬광의 적중률」)은 전체 적중이 아님 · 치명타가 근접/주문 한쪽만이면 한쪽만 (0을 같이 적어 앱이 양쪽으로 안 늘림) (2026-12-23)
    if ('hit' in st or 'shit' in st) and not re.match(r'^(?:모든 공격의 |공격의 )?적중률', t):
        st.pop('hit', None); st.pop('shit', None)
    if 'crit' in st or 'scrit' in st:
        v = st.get('crit') or st.get('scrit')
        if re.match(r'^주문(?:이 |의 )', t):
            st['crit'] = 0; st['scrit'] = v
        elif re.match(r'^(?:근접 공격|근접 및 원거리 공격)의 ', t):
            st['crit'] = v; st['scrit'] = 0
        elif not re.match(r'^(?:모든 공격의 )?치명타', t):
            st.pop('crit', None); st.pop('scrit', None)
    m = re.search(r'치유량이 최대 (\d+)만큼,\s*(?:주문 및 효과의 )?공격력(?:은|이)? 최대 (\d+)', t)
    if m:
        st['heal'] = int(m.group(1)); st['sp'] = int(m.group(2))
    return st


def _rcp():
    """제작 장비 만드는 법 (앱 「어디서 얻나요」 제작 칸): wythic 제작법(data/wythic/recipes.json) + 도안 상인(data/qdb/recipe-npcs.json)
    D_RCP {템 번호: {p 전문기술, s 숙련도, f 제작 장소, t 도구, r [[재료 번호, 개수]], c 교관 비용(동), l 배우는 법 코드, n [[도안 이름, 등급, 숙련도, 코드, [[지역, 몹]], [상인 번호]]]}}
    D_RMAT {재료 번호: [이름, 아이콘, 등급, 얻는 법 코드]} · D_RNPC {상인 번호: [이름, 직함, 진영, 지역, x, y]}
    코드(와우헤드 출처 번호): 2 드랍 · 4 퀘스트 · 5 상인 · 6 교관 · 16 낚시 · 21 소매치기"""
    rp = ROOT / 'data' / 'wythic' / 'recipes.json'
    if not rp.exists():
        return {}, {}, {}
    P = json.loads(rd(rp)).get('profs') or {}
    NPC_ = json.loads(rd(Q / 'recipe-npcs.json')) if (Q / 'recipe-npcs.json').exists() else {}
    have = {int(l.split('|', 1)[0]) for l in ITEMS_TXT.splitlines() if l and l.split('|', 1)[0].isdigit()}
    PK = {'alchemy': '연금술', 'blacksmithing': '대장기술', 'enchanting': '마법부여', 'engineering': '기계공학', 'leatherworking': '가죽세공',
          'tailoring': '재봉술', 'cooking': '요리', 'first-aid': '응급치료', 'mining': '채광'}
    SUB = {'Tailoring Supplies': '재봉술 용품', 'Leatherworking Supplies': '가죽세공 용품', 'Alchemy Supplies': '연금술 용품', 'Engineering Supplies': '기계공학 용품',
           'Enchanting Supplies': '마법부여 용품', 'Blacksmithing Supplies': '대장기술 용품', 'Trade Supplies': '잡화', 'Trade Goods': '잡화', 'General Goods': '잡화',
           'General Supplies': '잡화', 'General Trade Supplier': '잡화', 'Tailor': '재봉사', 'Leatherworker': '가죽세공사', 'Blacksmith': '대장장이', 'Alchemist': '연금술사',
           'Engineer': '기계공학자', 'Enchanter': '마법부여사', 'Cooking Supplies': '요리 재료', 'Cooking Supplier': '요리 재료', 'Cook': '요리사', 'Fisherman': '낚시꾼',
           'Fishing Supplies': '낚시 용품', 'Butcher': '푸줏간 주인', 'Supply Officer': '보급관', 'Quartermaster': '병참장교', 'Innkeeper': '여관 주인',
           'Gunsmith': '총기 제작자', 'Superior Leatherworker': '고급 가죽세공사', 'Superior Weaponsmith': '고급 무기제작자', 'The Argent Dawn': '은빛 여명회',
           'Undermine Trader': '지하 상인'}
    rcp, mat, npc = {}, {}, {}
    for slug, pf in P.items():
        mats = pf.get('mats') or {}
        for sp in pf.get('spells') or []:
            cr = sp.get('creates') or {}
            iid = cr.get('id')
            if not iid or iid not in have or iid in rcp:
                continue
            if any(x.get('id') == iid for x in sp.get('reagents') or []):
                continue  # 그 템을 재료로 다시 쓰는 제작법(「박격포 재장전」)은 처음 만드는 법이 아님 — 예전엔 고블린 박격포가 「고블린 박격포 1개로 만들기」로 나왔음
            o = {'p': PK.get(slug, slug), 's': sp.get('learnedat') or 0, 'r': [[x['id'], x.get('qty') or 1] for x in sp.get('reagents') or [] if x.get('id')]}
            if sp.get('focus'):
                o['f'] = sp['focus']
            if sp.get('tools'):
                o['t'] = [t if isinstance(t, str) else (t.get('nameKo') or t.get('name')) if isinstance(t, dict) else '' for t in sp['tools']]
                o['t'] = [t for t in o['t'] if t]
                if not o['t']:
                    o.pop('t')
            if sp.get('trainingcost'):
                o['c'] = sp['trainingcost']
            if sp.get('source'):
                o['l'] = sp['source']
            n = []
            for rc in sp.get('recipes') or []:
                vs = [str(v) for v in rc.get('npcs') or [] if str(v) in NPC_]
                for v in vs:
                    r_ = NPC_[v]
                    npc[v] = [r_[0], SUB.get(r_[1], r_[1] if re.search('[가-힣]', r_[1] or '') else '').replace('\xa0', ' ')] + r_[2:]
                n.append([rc.get('nameKo') or rc.get('name') or '', rc.get('quality') or 1, rc.get('skill') or 0, rc.get('source') or [],
                          [[d.get('zone') or '', d.get('npc') or ''] for d in rc.get('sources') or []][:4], vs[:8]])
            if n:
                o['n'] = n
            rcp[iid] = o
            for x in o['r']:
                m = mats.get(str(x[0])) or {}
                if m and str(x[0]) not in mat:
                    mat[str(x[0])] = [m.get('nameKo') or m.get('name') or '', m.get('icon') or '', m.get('quality') or 1,
                                      [k for k in dict.fromkeys(g.get('k') for g in m.get('origin') or []) if k][:3]]
    print('제작법', len(rcp), '· 재료', len(mat), '· 도안 상인', len(npc))
    return rcp, mat, npc


# 마부 효과 (포에버 수치 · rankedboost WoW Forever 마부 가이드, 2026-12-12 확인) — 점수용 능력치 · 효과형은 글만(점수 안 셈)
# 키: 앱 STAT_KO 와 같음 · wd = 무기 공격력(앱에서 무기 속도로 나눠 초당 공격력) · crit 은 앱에서 치명타·주문 극대화 중 큰 쪽 무게
_EN_FX = {
    'Bracer': {'Inferior Stamina': {'sta': 2}, 'Minor Stamina': {'sta': 3}, 'Minor Spirit': {'spi': 3}, 'Minor Agility': {'agi': 3}, 'Minor Strength': {'str': 3},
               'Minor Intellect': {'int': 3}, 'Minor Deflect': {'def': 3}, 'Minor Healing Power': {'heal': 8, 'sp': 3}, 'Lesser Stamina': {'sta': 4}, 'Lesser Spirit': {'spi': 4},
               'Lesser Strength': {'str': 4}, 'Lesser Agility': {'agi': 4}, 'Lesser Intellect': {'int': 3}, 'Lesser Healing Power': {'heal': 16, 'sp': 6},
               'Stamina': {'sta': 5}, 'Spirit': {'spi': 5}, 'Strength': {'str': 5}, 'Intellect': {'int': 5}, 'Agility': {'agi': 5},
               'Greater Strength': {'str': 7}, 'Greater Agility': {'agi': 7}, 'Greater Stamina': {'sta': 7}, 'Greater Intellect': {'int': 7}, 'Greater Spirit': {'spi': 7},
               'Deflection': {'def': 7}, 'Superior Strength': {'str': 9}, 'Superior Agility': {'agi': 9}, 'Superior Stamina': {'sta': 9}, 'Superior Intellect': {'int': 9},
               'Superior Spirit': {'spi': 9}, 'Superior Deflection': {'def': 9}, 'Mana Regeneration': {'mp5': 4}, 'Healing Power': {'heal': 24, 'sp': 8},
               'Greater Spellpower': {'sp': 16, 'heal': 16}},
    'Chest': {'Inferior Stamina': {'sta': 2}, 'Minor Intellect': {'int': 2}, 'Lesser Stamina': {'sta': 3}, 'Lesser Intellect': {'int': 3}, 'Stamina': {'sta': 4},
              'Intellect': {'int': 4}, 'Greater Stamina': {'sta': 6}, 'Greater Intellect': {'int': 6}, 'Superior Stamina': {'sta': 8}, 'Superior Intellect': {'int': 8},
              'Major Stamina': {'sta': 10}, 'Major Intellect': {'int': 10},
              'Minor Stats': {k: 1 for k in ('str', 'agi', 'sta', 'int', 'spi')}, 'Lesser Stats': {k: 2 for k in ('str', 'agi', 'sta', 'int', 'spi')},
              'Stats': {k: 3 for k in ('str', 'agi', 'sta', 'int', 'spi')}, 'Greater Stats': {k: 4 for k in ('str', 'agi', 'sta', 'int', 'spi')}},
    'Cloak': {'Minor Protection': {'armor': 10}, 'Lesser Protection': {'armor': 20}, 'Defense': {'armor': 30}, 'Greater Defense': {'armor': 60}, 'Superior Defense': {'armor': 70},
              'Minor Agility': {'agi': 3}, 'Lesser Agility': {'agi': 3}, 'Agility': {'agi': 5}, 'Dodge': {'dodge': 1}},
    'Gloves': {'Agility': {'agi': 7}, 'Strength': {'str': 7}, 'Greater Agility': {'agi': 10}, 'Greater Strength': {'str': 10}, 'Superior Agility': {'agi': 15},
               'Superior Strength': {'str': 15}, 'Fire Power': {'fire': 20}, 'Frost Power': {'frost': 20}, 'Shadow Power': {'shadow': 20}, 'Arcane Power': {'arcane': 20},
               'Holy Power': {'holy': 20}, 'Natural Power': {'nature': 20}, 'Healing Power': {'heal': 35, 'sp': 12}},
    'Boots': {'Minor Agility': {'agi': 3}, 'Minor Stamina': {'sta': 3}, 'Lesser Agility': {'agi': 4}, 'Lesser Stamina': {'sta': 4}, 'Lesser Spirit': {'spi': 4},
              'Agility': {'agi': 5}, 'Stamina': {'sta': 5}, 'Spirit': {'spi': 5}, 'Greater Agility': {'agi': 7}, 'Greater Stamina': {'sta': 7}},
    'Shield': {'Minor Stamina': {'sta': 3}, 'Lesser Stamina': {'sta': 5}, 'Stamina': {'sta': 7}, 'Greater Stamina': {'sta': 9}, 'Excellent Stamina': {'sta': 12},
               'Lesser Spirit': {'spi': 3}, 'Spirit': {'spi': 5}, 'Greater Spirit': {'spi': 7}, 'Superior Spirit': {'spi': 9}, 'Lesser Protection': {'armor': 30},
               'Lesser Block': {'blockp': 2}, 'Critical Strike': {'crit': 1}},
    'Weapon': {'Minor Striking': {'wd': 1}, 'Lesser Striking': {'wd': 2}, 'Striking': {'wd': 3}, 'Greater Striking': {'wd': 4}, 'Superior Striking': {'wd': 5},
               'Strength': {'str': 15}, 'Agility': {'agi': 15}, 'Mighty Intellect': {'int': 22}, 'Mighty Spirit': {'spi': 22}, 'Spell Power': {'sp': 30, 'heal': 30},
               'Healing Power': {'heal': 55, 'sp': 19}, "Winter's Might": {'frost': 15}},
    '2H Weapon': {'Minor Impact': {'wd': 4}, 'Lesser Impact': {'wd': 5}, 'Impact': {'wd': 6}, 'Greater Impact': {'wd': 7}, 'Superior Impact': {'wd': 9},
                  'Lesser Intellect': {'int': 5}, 'Lesser Spirit': {'spi': 5}, 'Major Intellect': {'int': 9}, 'Major Spirit': {'spi': 9}, 'Lesser Strength': {'str': 15},
                  'Strength': {'str': 25}, 'Agility': {'agi': 25}, 'Mighty Spell Power': {'sp': 55, 'heal': 55}, 'Spellblasting': {'sp': 65, 'heal': 65},
                  'Mighty Healing Power': {'heal': 100, 'sp': 34}},
    'Necklace': {'Strength': {'str': 5}, 'Agility': {'agi': 5}, 'Spell Power': {'sp': 6, 'heal': 6}, 'Healing Power': {'heal': 11, 'sp': 4}},
    'Off-Hand': {'Superior Intellect': {'int': 9}, 'Wisdom': {'int': 6, 'spi': 5}, 'Excellent Spirit': {'spi': 12}},
}
# 효과형·기타 마부: [종류, 설명] · 종류 p 효과형(무기 발동 등) · r 저항 · u 채집·낚시·이동 같은 편의 · a 흡수
_EN_TX = {
    ('Weapon', 'Crusader'): ['p', '공격할 때 가끔 잠깐 힘이 크게 오르고 생명력을 조금 회복해요'],
    ('Weapon', 'Fiery Weapon'): ['p', '공격할 때 가끔 화염 피해 40'],
    ('Weapon', 'Icy Chill'): ['p', '공격할 때 가끔 대상의 공격·이동 속도를 늦춰요'],
    ('Weapon', 'Lifestealing'): ['p', '공격할 때 가끔 대상의 생명력을 빼앗아 회복해요'],
    ('Weapon', 'Unholy Weapon'): ['p', '공격할 때 가끔 암흑 피해를 주고 대상의 공격력을 낮춰요'],
    ('Weapon', 'Demonslaying'): ['p', '악마를 칠 때 가끔 기절시키고 피해를 줘요'],
    ('Weapon', 'Minor Beastslayer'): ['p', '야수에게 주는 피해 +2'], ('Weapon', 'Lesser Beastslayer'): ['p', '야수에게 주는 피해 +6'],
    ('Weapon', 'Lesser Elemental Slayer'): ['p', '정령에게 주는 피해 +6'],
    # 포에버 새 무기 마부 효과 (method.gg WoW Forever 「List of All Consumables and Enchants」, 2026-12-12 확인)
    ('Weapon', 'Insight'): ['p', '주문을 쓸 때 가끔 10초 동안 정신력 2배'], ('Weapon', 'Recovery'): ['p', '공격이 막기·회피당하면 최대 생명력의 5% 회복'],
    ('Weapon', 'Revelation'): ['p', '주문 극대화가 안 터지면 가끔 다음 주문 극대화 확률 +100%'],
    ('Chest', 'Minor Absorption'): ['a', '가끔 피해를 조금 흡수해요'], ('Chest', 'Lesser Absorption'): ['a', '가끔 피해를 흡수해요'], ('Chest', 'Absorption'): ['a', '가끔 피해를 흡수해요'],
    ('Cloak', 'Minor Resistance'): ['r', '모든 저항 +2'], ('Cloak', 'Resistance'): ['r', '모든 저항 +3'], ('Cloak', 'Greater Resistance'): ['r', '모든 저항 +5'],
    ('Cloak', 'Lesser Fire Resistance'): ['r', '화염 저항 +10'], ('Cloak', 'Fire Resistance'): ['r', '화염 저항 +12'], ('Cloak', 'Lesser Shadow Resistance'): ['r', '암흑 저항 +10'],
    ('Cloak', 'Greater Fire Resistance'): ['r', '화염 저항 +15'], ('Cloak', 'Greater Nature Resistance'): ['r', '자연 저항 +15'],
    ('Cloak', 'Stealth'): ['u', '은신이 조금 더 잘 돼요'], ('Cloak', 'Subtlety'): ['u', '위협 수준 2% 줄어요'],
    ('Shield', 'Frost Resistance'): ['r', '냉기 저항 +8'],
    ('Gloves', 'Minor Haste'): ['u', '공격·시전 속도 +1%'], ('Gloves', 'Threat'): ['u', '위협 수준 +2% (방어 전담에게)'],
    ('Gloves', 'Fishing'): ['u', '낚시 +2'], ('Gloves', 'Herbalism'): ['u', '약초채집 +2'], ('Gloves', 'Mining'): ['u', '채광 +2'], ('Gloves', 'Skinning'): ['u', '무두질 +5'],
    ('Gloves', 'Advanced Mining'): ['u', '채광 +5'], ('Gloves', 'Advanced Herbalism'): ['u', '약초채집 +5'], ('Gloves', 'Advanced Skinning'): ['u', '무두질 +10'],
    ('Gloves', 'Riding Skill'): ['u', '탈것 속도가 조금 올라요'], ('Gloves', 'Lotus Claw'): ['u', '약초채집 편의 마부 · 효과는 게임 툴팁에서 확인해 주세요'],
    ('Boots', 'Minor Speed'): ['u', '이동 속도 4% 빨라요'], ('Boots', 'Speed'): ['u', '이동 속도 8% 빨라요'],
    ('Bracer', 'Lesser Deflection'): ['u', '방어 숙련이 올라요 · 수치는 게임 툴팁에서 확인해 주세요'],
    ('Necklace', 'Deflection'): ['u', '방어 숙련이 올라요 · 수치는 게임 툴팁에서 확인해 주세요'],
    ('2H Weapon', 'Lesser Agility'): ['u', '민첩성이 올라요 · 수치는 게임 툴팁에서 확인해 주세요'],
}
_EN_SL = {'Bracer': 'wr', 'Chest': 'ch', 'Cloak': 'ba', 'Gloves': 'ha', 'Boots': 'fe', 'Weapon': 'w1', '2H Weapon': 'w2', 'Shield': 'sd', 'Off-Hand': 'oh', 'Necklace': 'ne'}
# 한국어 이름이 자료에 없는 포에버 새 마부 (같은 계열 이름에 맞춤)
_EN_KO = {'Enchant 2H Weapon - Lesser Agility': '양손 무기 마법부여 - 하급 민첩성', 'Enchant 2H Weapon - Lesser Strength': '양손 무기 마법부여 - 하급 힘',
          'Enchant 2H Weapon - Strength': '양손 무기 마법부여 - 힘', 'Enchant 2H Weapon - Mighty Healing Power': '양손 무기 마법부여 - 강력한 치유력',
          'Enchant 2H Weapon - Mighty Spell Power': '양손 무기 마법부여 - 강력한 주문력'}
_EN_Z = {41: '죽음의 고개'}
_EN_OLDR = {'화산 심장부', '검은날개 둥지', '줄구룹', '안퀴라즈 사원', '안퀴라즈 폐허', '낙스라마스'}

# 메소드 부위별 마부 추천 (method.gg WoW Forever 직업 가이드 「Enchants & Consumables」, 2026-12-12~13 확인 · 2026-12-12 사용자 「사제는 통찰 막 이런 거 쓰는데 메소드에선 저걸 추천하는 거야?」)
# 칸: ne 목 · ba 등 · ch 가슴 · wr 손목 · ha 손 · fe 발 · w 무기('1:' 한손 마부 · '2:' 양손 마부, 적힌 순서대로) · ow 보조 무기 · sd 방패 · oh 보조장비 · hd 머리 · lg 다리 · sh 어깨
# 앞쪽이 메소드 1순위, 뒤는 대안 · '@이름' = 마부가 아닌 강화템(영석·방어구 키트·어깨 강화) · 능력치 이름만 적힌 칸(Stamina 등)은 그 칸에서 지금 얻을 수 있는 제일 높은 단계로
_EN_MG = {
    'arms-warrior': {'w': ['1:Crusader'], 'hd': ['@Lesser Arcanum of Voracity'], 'lg': ['@Lesser Arcanum of Voracity'], 'ne': ['Strength', 'Agility'], 'ba': ['Agility'],
                     'ch': ['Greater Stats'], 'wr': ['Superior Strength'], 'ha': ['Superior Strength'], 'fe': ['Minor Speed']},
    'protection-warrior': {'w': ['1:Crusader'], 'hd': ['@Lesser Arcanum of Constitution'], 'lg': ['@Lesser Arcanum of Constitution'], 'ne': ['Agility'], 'ba': ['Agility'],
                           'ch': ['Greater Stats'], 'wr': ['Superior Stamina'], 'ha': ['Superior Agility'], 'fe': ['Minor Speed']},
    'holy-paladin': {'w': ['1:Healing Power'], 'sd': ['Critical Strike'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus'], 'ne': ['Healing Power'],
                     'sh': ['@Chromatic Mantle of the Dawn'], 'ba': ['Greater Resistance'], 'ch': ['Major Intellect'], 'wr': ['Healing Power'], 'ha': ['Healing Power'],
                     'fe': ['@Mystic Rugged Armor Kit']},
    'protection-paladin': {'w': ['1:Crusader', '1:Fiery Weapon'], 'sd': ['Lesser Block'], 'hd': ['@Arcanum of Rapidity'], 'lg': ['@Mystic Rugged Armor Kit', '@Arcanum of Rapidity'],
                           'ne': ['Deflection', 'Spell Power'], 'ba': ['Minor Agility'], 'ch': ['Greater Stats', '@Mystic Rugged Armor Kit'],
                           'wr': ['Superior Deflection', 'Greater Spellpower', 'Stamina'], 'ha': ['Holy Power', '@Mystic Rugged Armor Kit'], 'fe': ['Stamina', 'Greater Agility']},
    'retribution-paladin': {'w': ['1:Crusader', '2:Spellblasting'], 'hd': ['@Lesser Arcanum of Voracity'], 'lg': ['@Lesser Arcanum of Voracity'], 'ne': ['Strength', 'Spell Power'],
                            'ba': ['Minor Agility'], 'ch': ['Greater Stats'], 'wr': ['Superior Strength'], 'ha': ['Greater Strength', 'Holy Power'], 'fe': ['Greater Agility']},
    'beast-mastery-hunter': {'w': ['2:Agility', '1:Agility'], 'hd': ['@Lesser Arcanum of Voracity'], 'lg': ['@Lesser Arcanum of Voracity'], 'ne': ['Agility'],
                             'ba': ['Agility', 'Subtlety'], 'ch': ['Greater Stats', 'Stats'], 'wr': ['Superior Agility', 'Greater Agility'],
                             'ha': ['Superior Agility', 'Agility'], 'fe': ['Minor Speed', 'Greater Agility']},
    'survival-hunter': {'w': ['1:Crusader', '2:Agility', '1:Agility'], 'ow': ['1:Agility'], 'hd': ['@Arcanum of Rapidity', '@Lesser Arcanum of Voracity'],
                        'lg': ['@Arcanum of Rapidity', '@Lesser Arcanum of Voracity'], 'ne': ['Agility'], 'ba': ['Agility', 'Subtlety'], 'ch': ['Greater Stats', 'Stats'],
                        'wr': ['Superior Agility', 'Greater Agility'], 'ha': ['Superior Agility', 'Agility'], 'fe': ['Minor Speed', 'Greater Agility']},
    'rogue': {'w': ['1:Crusader'], 'ow': ['1:Agility'], 'hd': ['@Core Armor Kit'], 'lg': ['@Core Armor Kit'], 'ne': ['Agility'], 'ba': ['Agility'], 'ch': ['Greater Stats'],
              'wr': ['Superior Agility'], 'ha': ['Superior Agility'], 'fe': ['Minor Speed']},
    'holy-priest': {'w': ['1:Healing Power', '1:Mighty Spirit', '2:Major Intellect'], 'hd': ['@Prophetic Aura', '@Arcanum of Focus', '@Lesser Arcanum of Resilience'],
                    'lg': ['@Prophetic Aura', '@Arcanum of Focus', '@Lesser Arcanum of Resilience'],
                    'sh': ['@Zandalar Signet of Serenity', '@Chromatic Mantle of the Dawn', '@Flame Mantle of the Dawn'],
                    'ba': ['Subtlety', 'Greater Fire Resistance', 'Greater Resistance'], 'ch': ['Greater Stats', '@Mystic Rugged Armor Kit', 'Major Intellect'],
                    'wr': ['Healing Power', 'Mana Regeneration', 'Superior Spirit'], 'ha': ['Healing Power', '@Mystic Rugged Armor Kit', 'Minor Haste'],
                    'fe': ['Minor Speed', 'Spirit', '@Mystic Rugged Armor Kit']},
    'shadow-priest': {'w': ['2:Mighty Spell Power', '1:Revelation'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus', '@Mystic Rugged Armor Kit'],
                      'sh': ['@Chromatic Mantle of the Dawn'], 'ne': ['Spell Power'], 'ba': ['Greater Resistance', 'Subtlety'], 'ch': ['@Mystic Rugged Armor Kit', 'Greater Stats'],
                      'wr': ['Greater Spellpower'], 'ha': ['@Mystic Rugged Armor Kit'], 'fe': ['Speed', '@Mystic Rugged Armor Kit']},
    'elemental-shaman': {'w': ['1:Revelation'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus'], 'ne': ['Spell Power'], 'ba': ['Subtlety'],
                         'ch': ['@Mystic Rugged Armor Kit'], 'wr': ['Greater Spellpower'], 'ha': ['Natural Power'], 'fe': ['@Mystic Rugged Armor Kit']},
    'enhancement-shaman': {'w': ['1:Crusader'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Forceful Rugged Armor Kit'], 'ne': ['Strength'], 'ba': ['Subtlety'],
                           'ch': ['Greater Stats'], 'wr': ['Superior Strength'], 'ha': ['Minor Haste', 'Superior Strength'], 'fe': ['@Forceful Rugged Armor Kit']},
    'restoration-shaman': {'w': ['1:Healing Power', '2:Mighty Healing Power'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus'], 'ne': ['Healing Power'],
                           'ba': ['Subtlety'], 'ch': ['@Mystic Rugged Armor Kit'], 'wr': ['Healing Power'], 'ha': ['Healing Power'], 'fe': ['@Mystic Rugged Armor Kit']},
    'arcane-mage': {'w': ['2:Spellblasting', '1:Revelation'], 'oh': ['Wisdom'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus'], 'ne': ['Spell Power'],
                    'ba': ['Superior Defense'], 'ch': ['@Mystic Rugged Armor Kit'], 'wr': ['Greater Spellpower'], 'ha': ['Arcane Power'], 'fe': ['@Mystic Rugged Armor Kit']},
    'fire-mage': {'w': ['2:Spellblasting', '1:Revelation'], 'oh': ['Wisdom'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus'], 'ne': ['Spell Power'],
                  'ba': ['Superior Defense'], 'ch': ['@Mystic Rugged Armor Kit'], 'wr': ['Greater Spellpower'], 'ha': ['@Mystic Rugged Armor Kit'], 'fe': ['@Mystic Rugged Armor Kit']},
    'warlock': {'w': ['2:Spellblasting', '1:Spell Power'], 'hd': ['@Hoodoo Hex'], 'sh': ['@Power of the Scourge'], 'lg': ['@Mystic Thick Armor Kit'], 'ne': ['Spell Power'],
                'ba': ['Subtlety', 'Greater Resistance'], 'ch': ['Major Intellect', 'Greater Stats'], 'wr': ['Greater Spellpower', 'Superior Intellect'],
                'ha': ['Shadow Power'], 'fe': ['Minor Speed', 'Greater Stamina']},
    'balance-druid': {'w': ['2:Spellblasting', '2:Mighty Spell Power', '1:Spell Power'], 'hd': ['@Arcanum of Focus'], 'lg': ['@Arcanum of Focus', '@Mystic Rugged Armor Kit'],
                      'ne': ['Spell Power'], 'ba': ['Subtlety', 'Greater Resistance'], 'ch': ['@Mystic Rugged Armor Kit', 'Greater Stats'], 'wr': ['Greater Spellpower'],
                      'ha': ['Arcane Power'], 'fe': ['Speed', '@Mystic Rugged Armor Kit']},
    'feral-dps-druid': {'w': ['1:Crusader'], 'hd': ['@Lesser Arcanum of Voracity', '@Lesser Arcanum of Constitution'], 'lg': ['@Lesser Arcanum of Voracity', '@Lesser Arcanum of Constitution'],
                        'ne': ['Agility', 'Strength'], 'ba': ['Lesser Agility'], 'ch': ['@Forceful Rugged Armor Kit', 'Greater Stats'], 'wr': ['Greater Agility', 'Superior Strength'],
                        'ha': ['Superior Strength', 'Superior Agility'], 'fe': ['Greater Agility']},
    'feral-tank-druid': {'w': ['1:Recovery', '2:Strength', '2:Impact'], 'hd': ['@Lesser Arcanum of Voracity'], 'sh': ['@Chromatic Mantle of the Dawn'], 'ne': ['Deflection', 'Strength'],
                         'ba': ['Defense', 'Agility', 'Dodge'], 'ch': ['@Wild Leather Armor Kit', '@Rugged Armor Kit', 'Stamina'], 'wr': ['Deflection', 'Stamina', 'Strength'],
                         'ha': ['@Wild Leather Armor Kit', '@Rugged Armor Kit', 'Strength'], 'lg': ['@Wild Leather Armor Kit', '@Rugged Armor Kit'],
                         'fe': ['Speed', '@Wild Leather Armor Kit', '@Rugged Armor Kit']},
    'restoration-druid': {'w': ['2:Mighty Healing Power', '1:Insight'], 'oh': ['Excellent Spirit'], 'hd': ['@Lesser Arcane Amalgamation'], 'lg': ['@Lesser Arcane Amalgamation'],
                          'ne': ['Healing Power'], 'sh': ['@Chromatic Mantle of the Dawn'], 'ba': ['Greater Resistance', 'Subtlety'], 'ch': ['Major Intellect', 'Greater Stats'],
                          'wr': ['Healing Power', 'Superior Intellect'], 'ha': ['Healing Power'], 'fe': ['Spirit', 'Greater Stamina']},
}
# 앱 전문화 → 메소드 표 [표, 앱에 보일 이름] · 메소드에 수양 사제 표는 없어서 신성 사제 표로
_EN_MS = {'warrior/arms': ['arms-warrior', '무기 전사'], 'warrior/fury': ['arms-warrior', '분노 전사'], 'warrior/protection': ['protection-warrior', '방어 전사'],
          'paladin/holy': ['holy-paladin', '신성 성기사'], 'paladin/protection': ['protection-paladin', '보호 성기사'], 'paladin/retribution': ['retribution-paladin', '징벌 성기사'],
          'hunter/beast-mastery': ['beast-mastery-hunter', '야수 사냥꾼'], 'hunter/marksmanship': ['beast-mastery-hunter', '사격 사냥꾼'], 'hunter/survival': ['survival-hunter', '생존 사냥꾼'],
          'rogue/assassination': ['rogue', '암살 도적'], 'rogue/combat': ['rogue', '전투 도적'], 'rogue/subtlety': ['rogue', '잠행 도적'],
          'priest/discipline': ['holy-priest', '신성 사제(수양 표는 없어요)'], 'priest/holy': ['holy-priest', '신성 사제'], 'priest/shadow-magic': ['shadow-priest', '암흑 사제'],
          'shaman/elemental-combat': ['elemental-shaman', '정기 주술사'], 'shaman/enhancement': ['enhancement-shaman', '고양 주술사'], 'shaman/restoration': ['restoration-shaman', '복원 주술사'],
          'mage/arcane': ['arcane-mage', '비전 마법사'], 'mage/fire': ['fire-mage', '화염 마법사'], 'mage/frost': ['fire-mage', '냉기 마법사'],
          'warlock/affliction': ['warlock', '고통 흑마법사'], 'warlock/demonology': ['warlock', '악마 흑마법사'], 'warlock/destruction': ['warlock', '파괴 흑마법사'],
          'druid/balance': ['balance-druid', '조화 드루이드'], 'druid/feral-cat': ['feral-dps-druid', '야성 드루이드(표범)'], 'druid/feral-bear': ['feral-tank-druid', '야성 드루이드(곰)'],
          'druid/restoration': ['restoration-druid', '회복 드루이드']}
# 포에버에만 있는 마부 중 메소드가 다른 전문화에 추천하는 것 (사제: 통찰 — 메소드 회복 드루이드 표)
_EN_MX = {'priest/discipline': {'w': [['1:Insight', '메소드 회복 드루이드 추천']]}, 'priest/holy': {'w': [['1:Insight', '메소드 회복 드루이드 추천']]}}
# 마부 아닌 강화템: [한국어 이름(자료에 없으면 영어), 종류, 지금 못 구하는 까닭(「…이라 포에버엔 아직 없어요」 앞말, 없으면 '')] · 줄구룹·낙스라마스·화산 심장부는 포에버에 없음(11/23 용현 결정)
_EN_KIT = {
    'Arcanum of Focus': ['집중의 영석', '머리·다리 영석', ''], 'Arcanum of Rapidity': ['신속의 영석', '머리·다리 영석', ''],
    'Lesser Arcanum of Voracity': ['하급 탐욕의 영약', '머리·다리 영약', ''], 'Lesser Arcanum of Constitution': ['하급 골격의 영약', '머리·다리 영약', ''],
    'Lesser Arcanum of Resilience': ['하급 탄력의 영약', '머리·다리 영약 · 화염 저항', ''], 'Lesser Arcane Amalgamation': ['Lesser Arcane Amalgamation', '포에버 새 머리·다리 강화템', ''],
    'Mystic Rugged Armor Kit': ['신비한 튼튼한 방어구 키트', '가죽세공 키트 · 주문력·방어도', ''], 'Mystic Thick Armor Kit': ['신비한 두꺼운 방어구 키트', '가죽세공 키트', ''],
    'Forceful Rugged Armor Kit': ['강인한 튼튼한 방어구 키트', '가죽세공 키트', ''], 'Wild Leather Armor Kit': ['야생 가죽 방어구 키트', '가죽세공 키트', ''],
    'Rugged Armor Kit': ['튼튼한 방어구 키트', '가죽세공 키트', ''], 'Core Armor Kit': ['화산 방어구 키트', '가죽세공 키트', '도안이 화산 심장부 보상'],
    'Chromatic Mantle of the Dawn': ['여명의 오색 장막', '어깨 강화 · 은빛 여명회 평판', ''], 'Flame Mantle of the Dawn': ['여명의 화염 장막', '어깨 강화 · 은빛 여명회 평판', ''],
    'Prophetic Aura': ['예언의 기운', '머리·다리 강화템', '줄구룹 보상'], 'Hoodoo Hex': ['어둠의 마력', '머리 강화템', '줄구룹 보상'],
    'Zandalar Signet of Serenity': ['잔달라 평온의 인장', '어깨 강화', '줄구룹 평판 보상'], 'Power of the Scourge': ['마력의 스컬지석', '어깨 강화', '낙스라마스 보상'],
}
_EN_FAM = {'Stamina', 'Strength', 'Agility', 'Intellect', 'Spirit', 'Defense', 'Impact', 'Striking', 'Deflection'}
_EN_GRP = {'ne': ['Necklace'], 'ba': ['Cloak'], 'ch': ['Chest'], 'wr': ['Bracer'], 'ha': ['Gloves'], 'fe': ['Boots'], 'sd': ['Shield'], 'oh': ['Off-Hand']}


def _ench_method(E, EN):
    """메소드 표를 마부 번호로: mt {표: {칸: [마부 번호 또는 'k번호']}} · mk [[이름, 종류, 못 구하는 까닭]] · ms {전문화: [표, 이름]} · mx {전문화: {칸: [[번호, 출처]]}}"""
    byid = {e['i']: e for e in E}
    ok = lambda e: e.get('c') is not None or any(not r.get('x') for r in e.get('rc') or [])
    KK, MK, miss = {}, [], []

    def kit(nm):
        if nm not in KK:
            KK[nm] = len(MK)
            MK.append(_EN_KIT.get(nm) or [nm, '강화템', ''])
            if nm not in _EN_KIT:
                miss.append('@' + nm)
        return 'k%d' % KK[nm]

    def one(sl, nm):
        if nm.startswith('@'):
            return kit(nm[1:])
        g = ['2H Weapon' if nm[:2] == '2:' else 'Weapon'] if sl in ('w', 'ow') else _EN_GRP[sl]
        nm = nm[2:] if sl in ('w', 'ow') else nm
        hit = [EN[(gg, nm)] for gg in g if (gg, nm) in EN]
        if nm in _EN_FAM:  # 능력치 이름만 → 같은 계열 중 지금 얻을 수 있는 제일 높은 단계
            fam = [(sum(byid[i].get('st', {}).values()), i) for (gg, en), i in EN.items() if gg in g and (en == nm or en.endswith(' ' + nm)) and ok(byid[i])]
            if fam:
                hit = [max(fam)[1]]
        if not hit:
            miss.append(sl + ':' + nm)
            return None
        return hit[0]

    MT = {}
    for gk, T in _EN_MG.items():
        MT[gk] = {sl: [x for x in (one(sl, n) for n in L) if x is not None] for sl, L in T.items()}
    MX = {sk: {sl: [[one(sl, n), lb] for n, lb in L] for sl, L in T.items()} for sk, T in _EN_MX.items()}
    if miss:
        print('  메소드 표에서 못 찾은 이름:', ', '.join(sorted(set(miss))))
    return MT, MK, dict(_EN_MS), MX


def _ench():
    """장비 탭 「✨ 마부」 (2026-12-12 사용자 「마부 추천이랑 어디서 얻는지 어떻게 하는지 칸을 나눠서」, 앱 enchLoad · data/ench.json)
    e [{i 주문 번호, s 부위, n 짧은 이름, f 전체 이름, k 숙련도, st 능력치, x [종류, 설명], w 새·바뀐 마부, c 교관 비용(동, 교관에게 배우면), o 배우는 법 코드,
        r [[재료 번호, 개수]], t 도구, rc [{i 주문식 번호, n 이름, q 등급, k 숙련, o 코드, d [[지역, 몹]], v [상인 번호], rp [세력, 단계]}]}]
    m {재료 번호: [이름, 아이콘, 등급, 얻는 법 종류]} · n {상인 번호: [이름, 직함, 진영, 지역, x, y]}"""
    rp_ = ROOT / 'data' / 'wythic' / 'recipes.json'
    if not rp_.exists():
        return {'e': [], 'm': {}, 'n': {}}
    pf = (json.loads(rd(rp_)).get('profs') or {}).get('enchanting') or {}
    NPC_ = json.loads(rd(Q / 'recipe-npcs.json')) if (Q / 'recipe-npcs.json').exists() else {}
    REP = {}
    if (Q / 'rep-items.txt').exists():
        for l in rd(Q / 'rep-items.txt').splitlines():
            f = l.split('|')
            if len(f) >= 3 and f[0].isdigit():
                REP[int(f[0])] = [int(f[1]), int(f[2])]
    SUB = {'Enchanter': '마법부여사', 'Supply Officer': '보급관', 'Quartermaster': '병참장교'}
    mats = pf.get('mats') or {}
    E, M, N, EN = [], {}, {}, {}
    for sp in pf.get('spells') or []:
        nm = sp.get('name') or ''
        m = re.match(r'Enchant (.+?) - (.+)$', nm)
        if not m or m.group(1) not in _EN_SL:
            continue
        grp, en = m.group(1), m.group(2)
        ko = sp.get('nameKo') or ''
        if not re.search('[가-힣]', ko):
            ko = _EN_KO.get(nm, '')
        if not ko:
            continue
        o = {'i': sp['id'], 's': _EN_SL[grp], 'n': ko.split(' - ', 1)[-1].strip(), 'f': ko, 'k': sp.get('learnedat') or 0}
        EN.setdefault((grp, en), sp['id'])
        st = (_EN_FX.get(grp) or {}).get(en)
        if st:
            o['st'] = st
        tx = _EN_TX.get((grp, en))
        if tx:
            o['x'] = tx
        if not st and not tx:
            continue
        if sp.get('status') in ('new', 'updated'):
            o['w'] = 1 if sp['status'] == 'new' else 2
        src = list(sp.get('source') or [])
        if 6 in src and sp.get('trainingcost') is not None:
            o['c'] = sp['trainingcost']
        if src:
            o['o'] = src
        o['r'] = [[x['id'], x.get('qty') or 1] for x in sp.get('reagents') or [] if x.get('id')]
        if sp.get('tools'):
            t = [t if isinstance(t, str) else (t.get('nameKo') or t.get('name') or '') for t in sp['tools']]
            t = [x for x in t if x and re.search('[가-힣]', x)]
            if t:
                o['t'] = t
        rcs = []
        for rc in sp.get('recipes') or []:
            rn = rc.get('nameKo') or ''
            if not re.search('[가-힣]', rn):
                rn = '주문식: ' + ko
            vs = [str(v) for v in rc.get('npcs') or [] if str(v) in NPC_]
            for v in vs:
                r_ = NPC_[v]
                N[v] = [r_[0], SUB.get(r_[1], r_[1] if re.search('[가-힣]', r_[1] or '') else '').replace('\xa0', ' ')] + r_[2:]
            d = []
            for x in rc.get('sources') or []:
                z = x.get('zone') or _EN_Z.get(x.get('z')) or ''
                mob = x.get('npc') or ''
                if vs and (not re.search('[가-힣]', mob) or any(NPC_[v][0] == mob for v in vs)):
                    continue  # 상인으로 이미 나옴 (영어 이름 Gorhak 같은 것 포함)
                if z or mob:
                    d.append([z, mob if re.search('[가-힣]', mob) else ''])
            r = {'i': rc.get('id') or 0, 'n': rn, 'q': rc.get('quality') or 1, 'k': rc.get('skill') or 0}
            if rc.get('source'):
                r['o'] = rc['source']
            if d:
                r['d'] = d[:5]
            if vs:
                r['v'] = vs[:8]
            if r['i'] in REP:
                r['rp'] = REP[r['i']]
            # 포에버에 없는 레이드(화산 심장부·안퀴라즈 등, 11/23 용현 결정: 포에버 레이드는 Barrow Deeps·하이잘 정상·오닉시아)에서만 나오는 주문식
            if d and not vs and all(z in _EN_OLDR for z, _ in d) and not set(r.get('o') or []) - {2}:
                r['x'] = 1
            # 이름만 있고 아무 출처도 없는 주문식(교관에게 배우는 것과 이름이 같은 묶음 등)은 빼요
            if r.get('o') or d or vs:
                rcs.append(r)
        if rcs:
            o['rc'] = rcs[:3]
        E.append(o)
        for x in o['r']:
            mm = mats.get(str(x[0])) or {}
            if mm and str(x[0]) not in M:
                M[str(x[0])] = [mm.get('nameKo') or mm.get('name') or '', mm.get('icon') or '', mm.get('quality') or 1,
                                [k for k in dict.fromkeys(g.get('k') for g in mm.get('origin') or []) if k][:3]]
    EN = {k: v for k, v in EN.items() if any(e['i'] == v for e in E)}
    MT, MK, MS, MX = _ench_method(E, EN)
    print('마부', len(E), '· 재료', len(M), '· 상인', len(N), '· 메소드 표', len(MT))
    return {'e': E, 'm': M, 'n': N, 'mt': MT, 'mk': MK, 'ms': MS, 'mx': MX}


def _ahcraft():
    """경매장 「팔면 이득」 제작법·전문기술 도안 목록 (열 때만 받음): data/wythic/recipes.json 의 제작법 전부(물건 자료가 없는 것은 S줄)
    한 줄 = 만든 물건|최소 개수|최대 개수|전문기술|배우는 숙련|재료*개수,…|상인 재료(번호,… · ~번호 = 상인도 팔지만 다른 데서도 얻음) — 상인 값은 앱에서 되팔이 값 × 4(어림)"""
    rp = ROOT / 'data' / 'wythic' / 'recipes.json'
    if not rp.exists():
        return ''
    P = json.loads(rd(rp)).get('profs') or {}
    PK = {'alchemy': '연금술', 'blacksmithing': '대장기술', 'enchanting': '마법부여', 'engineering': '기계공학', 'leatherworking': '가죽세공',
          'tailoring': '재봉술', 'cooking': '요리', 'first-aid': '응급치료', 'mining': '채광'}
    out, seen, RC = [], set(), {}
    cl = lambda t: re.sub(r'[|\n;~,]', ' ', str(t or '')).replace('\xa0', ' ').strip()
    # 2026-12-13 사용자 「하급마나오일 이거를 만드는 도안이나 어디서 배우는지 안알려주면 내가 모르는데」: 도안 상인(진영·지역·좌표)·평판·드롭 지역을 줄에 더함
    NPC_ = json.loads(rd(Q / 'recipe-npcs.json')) if (Q / 'recipe-npcs.json').exists() else {}
    REP = {}
    if (Q / 'rep-items.txt').exists():
        for l in rd(Q / 'rep-items.txt').splitlines():
            f = l.split('|')
            if len(f) >= 3 and f[0].isdigit():
                REP[int(f[0])] = '%s.%s' % (f[1], f[2])
    VSUB = {'Tailoring Supplies': '재봉술 용품', 'Leatherworking Supplies': '가죽세공 용품', 'Alchemy Supplies': '연금술 용품', 'Engineering Supplies': '기계공학 용품',
            'Enchanting Supplies': '마법부여 용품', 'Blacksmithing Supplies': '대장기술 용품', 'Trade Supplies': '잡화', 'Trade Goods': '잡화', 'General Goods': '잡화',
            'General Supplies': '잡화', 'Cooking Supplies': '요리 재료', 'Fishing Supplies': '낚시 용품', 'Supply Officer': '보급관', 'Quartermaster': '병참장교',
            'Enchanter': '마법부여사', 'Innkeeper': '여관 주인', 'Butcher': '푸줏간 주인', 'Cook': '요리사', 'Fisherman': '낚시꾼'}
    VN = {}
    # 2026-12-13 사용자 「희귀도안 작할려는 타이머없을까」: 도안 타이머 자료(data/qdb/recipe-timers.txt, tools/qdb/recipe-timers.py)
    #   상인 한정 수량 → R줄 12번째 칸 「상인*수량*초,…」 · 리젠 긴 몹·희귀 몹 → 13번째 칸 「몹~등급~최소초~최대초~드롭%~지역~x,y~이름~자리수;…」
    TS, TM = {}, {}
    if (Q / 'recipe-timers.txt').exists():
        for l in rd(Q / 'recipe-timers.txt').splitlines():
            f = l.split('|')
            if f[0] == 'S' and len(f) >= 5 and f[1].isdigit():
                TS.setdefault(int(f[1]), []).append((f[2], '%s*%s*%s' % (f[2], f[3], f[4])))
            elif f[0] == 'M' and len(f) >= 11 and f[1].isdigit():
                TM.setdefault(int(f[1]), []).append('~'.join([f[2], f[3], f[4], f[5], f[6], cl(f[7]), re.sub(r'[^0-9.,]', '', f[8]), cl(f[9]), f[10]]))
    # 던전 안 상인은 자료에 지역이 없음 → 던전 이름 (좌표 없음)
    VZN = {'9499': '검은바위 나락', '12944': '검은바위 나락', '14371': '혈투의 전장', '15471': '안퀴라즈 폐허'}
    # 2026-12-13 사용자 「지금포에버기준마부들 싹다정리되어있는지 확인해야해 얻는곳이랑」·「재봉술 전체가」: 퀘스트로 배우는데 자료에 출처가 없는 제작법
    #   (warcraft.wiki.gg 「Forever tailoring patterns」·「Sacred Cloth」로 확인) → 제작법 줄 11번째 칸 「퀘스트 번호~이름~주는 NPC~지역~x,y~세력.평판 단계」
    LQ = {19435: 6032}  # 달빛매듭 장화 ← 퀘스트 「신성한 옷감」(메일로쉬, 나무구렁 평판 약간 우호적)
    QI = {}
    if (Q / 'quests.jsonl').exists():
        for l in rd(Q / 'quests.jsonl').splitlines():
            try:
                q = json.loads(l)
            except Exception:
                continue
            if q.get('id') in LQ.values():
                g = q.get('g') or ['', '', '']
                rq = q.get('rq') or []
                st = max([s[0] for s in ((5, 3000), (6, 9000), (7, 21000), (8, 42000)) if len(rq) > 1 and rq[1] >= s[1]] or [0])
                QI[q['id']] = '~'.join([str(q['id']), cl(q.get('n')), cl(g[0]), cl(g[1]), cl(g[2]), ('%s.%s' % (rq[0], st)) if st else ''])
    # 2026-12-13 사용자 「다른 기공부터 전문기술전체적인것들은?」: 포에버 제작법을 하나도 빠짐없이 —
    #   ① 같은 물건을 만드는 제작법이 여럿(변환식: 생명을 대지로·불을 대지로, 박격포 재장전)이면 예전엔 하나만 남았음 → 제작법(주문) 번호로 하나씩
    #      제작법 줄 12번째 칸 = 주문 번호 · 13번째 칸 = 제작법 이름(같은 물건을 만드는 제작법이 둘 이상일 때만)
    #   ② 만드는 물건 자료가 없는 제작법(적응성 장비·무쇠덩굴·톱날띠·언어의 약물 등) → 「S|주문|이름|아이콘|전문기술|숙련|재료|상인 재료|T|도안|교관 값|퀘스트」 줄
    #      (마법부여 장비 마부는 마부 칸 자료라 뺌 · 정화의 스튜처럼 숙련 9999 = 배울 수 없는 것도 뺌)
    #   ③ 도안 아이템을 다른 전문기술로 만드는 것(고블린 로켓 연료 조제법 ← 고블린 기계공학) → R줄 14번째 칸 「전문기술~제작법 이름」
    NK = {}
    CRB = {}
    for slug, pf in P.items():
        for sp in pf.get('spells') or []:
            i = (sp.get('creates') or {}).get('id')
            if i:
                NK[(slug, i)] = NK.get((slug, i), 0) + 1
                CRB.setdefault(i, '%s~%s' % (PK.get(slug, slug), cl(sp.get('nameKo') or sp.get('name'))))
    for slug, pf in P.items():
        mats = pf.get('mats') or {}
        for sp in pf.get('spells') or []:
            cr = sp.get('creates') or {}
            iid = cr.get('id')
            rg = [(x['id'], x.get('qty') or 1) for x in sp.get('reagents') or [] if x.get('id')]
            if not rg or sp.get('id') in seen or (sp.get('learnedat') or 0) >= 900 or (not iid and slug == 'enchanting'):
                continue
            seen.add(sp.get('id'))
            org = lambda i: [o.get('k') for o in (mats.get(str(i)) or {}).get('origin') or []]
            ven = [('' if set(org(i)) == {'vendor'} else '~') + str(i) for i, _ in rg if 'vendor' in org(i)]
            # 2026-12-12 「도안들도 다있는거지?」: 배우는 곳 — T = 교관(또는 처음부터 앎) · 도안 아이템 번호들
            tr = 'T' if (6 in (sp.get('source') or []) or sp.get('auto') or sp.get('trainers')) else ''
            rids = []
            for r in sp.get('recipes') or []:
                if not r.get('id'):
                    continue
                rids.append(str(r['id']))
                if r['id'] not in RC:
                    S = [x for x in r.get('sources') or [] if x.get('zone') or x.get('npc')]
                    w = ''
                    if S:
                        a = S[0]
                        w = cl(a.get('npc')) + (' (' + cl(a.get('zone')) + ')' if a.get('npc') and a.get('zone') else cl(a.get('zone')) if not a.get('npc') else '')
                        if len(S) > 1:
                            w += ' 외 %d곳' % (len(S) - 1)
                    # 상인(번호 · 표 V줄) · 평판(세력.단계) · 드롭(지역~몹;…) · x = 포에버에 없는 옛 레이드에서만 나옴
                    vs = [str(v) for v in r.get('npcs') or [] if str(v) in NPC_]
                    # 로크토스(토륨 대장조합)는 토륨 평판 물건만 팔아요 — 평판 없이 같이 적힌 주문식(하급 마나 오일 등)은 자료 오류
                    # (2026-12-13 metaforge WoW Forever 레시피·wowpedia 「Formula: Lesser Mana Oil」 둘 다 케니아만)
                    if not REP.get(r['id'], '').startswith('59.'):
                        vs = [v for v in vs if v != '12944']
                    for v in vs:
                        n_ = NPC_[v]
                        sub = VSUB.get(n_[1], n_[1] if re.search('[가-힣]', n_[1] or '') else '')
                        VN[v] = '|'.join(['V', v, cl(n_[0]), cl(sub), cl(n_[2] if len(n_) > 2 else ''), cl(n_[3] if len(n_) > 3 and n_[3] else VZN.get(v, '')),
                                          ('%.1f,%.1f' % (n_[4], n_[5])) if len(n_) > 5 and n_[4] is not None and n_[5] is not None else ''])
                    vnm = {NPC_[v][0] for v in vs}
                    dr = []
                    SR = r.get('sources') or []
                    dn = [str(v) for v in r.get('dnpcs') or []]
                    if len(dn) != len(SR):
                        dn = []  # 개수가 같을 때만 sources와 같은 순서의 NPC 번호로 봄
                    skp = 0
                    for xi, x in enumerate(SR):
                        z, mob = cl(x.get('zone')), cl(x.get('npc'))
                        if mob and mob in vnm:
                            continue  # 상인으로 이미 나옴
                        # 상인이 영어 이름으로 한 번 더 적힌 것(픽스 시직스 = Pix Xizzix, 아이사라 나이트메도우 등) — 「⚔️ 드롭 … 처치」로 나오던 것
                        if (dn and dn[xi] in vs) or (not dn and vs and mob and not re.search('[가-힣]', mob)):
                            skp += 1
                            continue
                        if z == '월드 드랍':
                            dr.append('월드 드랍')
                        elif z or mob:
                            dr.append(z + '~' + mob)
                    dr = list(dict.fromkeys(dr))
                    sc = list(r.get('source') or [])
                    if skp and not dr:
                        sc = [v for v in sc if v != 2]  # 「드롭」 근거가 그 상인뿐 → 앱이 「🌍 월드 드롭」으로 짐작하지 않게
                    old = 'x' if dr and not vs and all(d.split('~')[0] in _EN_OLDR for d in dr) and not set(r.get('source') or []) - {2} else ''
                    RC[r['id']] = '|'.join(['R', str(r['id']), cl(r.get('nameKo') or r.get('name')), re.sub(r'^inv_scroll_0([4-9])$', r's\1', '' if r.get('icon') == 'inv_scroll_03' else cl(r.get('icon'))),
                                            str(r.get('quality') or 1), '.'.join(str(x) for x in sc), w,
                                            ','.join(vs[:10]), REP.get(r['id'], ''), ';'.join(dr[:4]), old,
                                            ','.join(x for v, x in TS.get(r['id'], []) if v in vs[:10]), ';'.join(TM.get(r['id'], [])[:4]),
                                            CRB.get(r['id'], '') if 1 in (r.get('source') or []) else ''])
            nm = cl(sp.get('nameKo') or sp.get('name'))
            tail = [','.join('%d*%d' % (i, q) for i, q in rg), ','.join(ven), tr, ','.join(rids), str(sp.get('trainingcost') or '') if tr else '', QI.get(LQ.get(sp.get('id')), '')]
            if not iid:
                out.append('|'.join(['S', str(sp.get('id')), nm, cl(sp.get('icon')), PK.get(slug, slug), str(sp.get('learnedat') or 0)] + tail))
                continue
            out.append('|'.join([str(iid), str(cr.get('min') or 1), str(cr.get('max') or cr.get('min') or 1), PK.get(slug, slug), str(sp.get('learnedat') or 0)] + tail
                                + [str(sp.get('id')), nm if NK.get((slug, iid), 0) > 1 else '']))
    print('경매장 제작법', len(out), '도안', len(RC), '도안 상인', len(VN))
    return '\n'.join(out + [RC[k] for k in sorted(RC)] + [VN[k] for k in sorted(VN, key=int)] + _ahwrit()) + '\n'



def _pfroute():
    """2026-12-17 사용자 「루트도 여러개 만들어줘 … 메소드꺼는 안올라」: 전문기술 루트 계산 자료 (data/pf-route.txt, 앱 pfRtLoad · 전문기술 칸 열 때만 받음)
    C|주문|전문기술|배우는 숙련|주황.노랑.초록.회색|만드는 물건|최소.최대|재료*개수,…|상인 재료(~ = 다른 데서도 얻음)|T(교관·처음부터)|도안 번호,…|영어 이름|한국어 이름|아이콘|교관 값
    I|번호|이름|아이콘|얻는 곳(h 약초 m 채광 s 무두질 f 낚시 d 몹 v 상인 c 제작 e 마력 추출 q 퀘스트 o 물체)
    R|도안|종류(도안·조제법…)|상인 번호,…|l 한정 판매 · d 몹 드롭 · q 퀘스트 · p 평판    V|상인|이름|진영|지역|x,y"""
    rp = ROOT / 'data' / 'wythic' / 'recipes.json'
    if not rp.exists():
        return ''
    P = json.loads(rd(rp)).get('profs') or {}
    PK = {'alchemy': '연금술', 'blacksmithing': '대장기술', 'enchanting': '마법부여', 'engineering': '기계공학', 'leatherworking': '가죽세공',
          'tailoring': '재봉술', 'cooking': '요리', 'first-aid': '응급치료'}
    OK = {'herb': 'h', 'mine': 'm', 'skin': 's', 'fish': 'f', 'drop': 'd', 'vendor': 'v', 'craft': 'c', 'de': 'e', 'quest': 'q', 'object': 'o', 'pickpocket': 'd'}
    cl = lambda t: re.sub(r'[|\n;~,]', ' ', str(t or '')).replace('\xa0', ' ').strip()
    NPC_ = json.loads(rd(Q / 'recipe-npcs.json')) if (Q / 'recipe-npcs.json').exists() else {}
    REP = set()
    if (Q / 'rep-items.txt').exists():
        for l in rd(Q / 'rep-items.txt').splitlines():
            f = l.split('|')
            if len(f) >= 3 and f[0].isdigit():
                REP.add(int(f[0]))
    LIM = set()
    if (Q / 'recipe-timers.txt').exists():
        for l in rd(Q / 'recipe-timers.txt').splitlines():
            f = l.split('|')
            if f[0] == 'S' and len(f) >= 5 and f[1].isdigit():
                LIM.add(int(f[1]))
    out, IT, RC, VN, seen = [], {}, {}, {}, set()
    for slug, pf in P.items():
        if slug not in PK:
            continue
        mats = pf.get('mats') or {}
        for sp in pf.get('spells') or []:
            co = sp.get('colors') or []
            lv = sp.get('learnedat') or 0
            rg = [(x['id'], x.get('qty') or 1) for x in sp.get('reagents') or [] if x.get('id')]
            if not rg or len(co) != 4 or lv >= 900 or sp.get('id') in seen:
                continue
            seen.add(sp.get('id'))
            org = lambda i: [o.get('k') for o in (mats.get(str(i)) or {}).get('origin') or []]
            for i, _ in rg:
                if i not in IT:
                    m = mats.get(str(i)) or {}
                    IT[i] = [cl(m.get('nameKo') or m.get('name')), cl(m.get('icon')), ''.join(dict.fromkeys(OK.get(k, '') for k in org(i)))]
            ven = [('' if set(org(i)) == {'vendor'} else '~') + str(i) for i, _ in rg if 'vendor' in org(i)]
            cr = sp.get('creates') or {}
            iid = cr.get('id') or 0
            if iid and iid not in IT:
                IT[iid] = [cl(cr.get('nameKo')), cl(cr.get('icon')), 'c']
            tr = 'T' if (6 in (sp.get('source') or []) or sp.get('auto') or sp.get('trainers')) else ''
            rids = []
            for r in sp.get('recipes') or []:
                if not r.get('id'):
                    continue
                rids.append(str(r['id']))
                if r['id'] in RC:
                    continue
                vs = [str(v) for v in r.get('npcs') or [] if str(v) in NPC_]
                if r['id'] not in REP:
                    vs = [v for v in vs if v != '12944']  # 로크토스는 토륨 평판 물건만 (ah-craft 와 같게)
                for v in vs:
                    n_ = NPC_[v]
                    VN[v] = '|'.join(['V', v, cl(n_[0]), cl(n_[2] if len(n_) > 2 else ''), cl(n_[3] if len(n_) > 3 else ''),
                                      ('%.1f,%.1f' % (n_[4], n_[5])) if len(n_) > 5 and n_[4] is not None and n_[5] is not None else ''])
                sc = set(r.get('source') or [])
                fl = ('l' if r['id'] in LIM else '') + ('d' if 2 in sc or r.get('dnpcs') else '') + ('q' if 4 in sc else '') + ('p' if r['id'] in REP else '')
                RC[r['id']] = '|'.join(['R', str(r['id']), (cl(r.get('nameKo')).split(':')[0] if ':' in (r.get('nameKo') or '') else ''), ','.join(vs[:8]), fl])  # 이름은 앞말(도안·조제법…)만
            out.append('|'.join(['C', str(sp['id']), PK[slug], str(lv), '.'.join(str(int(x)) for x in co), str(iid),
                                 '%s.%s' % (cr.get('min') or 1, cr.get('max') or cr.get('min') or 1) if iid else '',
                                 ','.join('%s*%s' % (i, q) for i, q in rg), ','.join(ven), tr, ','.join(rids),
                                 cl(sp.get('name')), cl(sp.get('nameKo')), cl(sp.get('icon')), str(sp.get('trainingcost') or '')]))
    out += ['|'.join(['I', str(i)] + v) for i, v in sorted(IT.items())]
    out += sorted(RC.values()) + sorted(VN.values())
    print('전문기술 루트 자료', len(seen), '제작법 · 아이템', len(IT), '· 도안', len(RC))
    return '\n'.join(out) + '\n'

# 12월 8일 핫픽스: 장인의 계약서 평판 (https://worldofwarcraft.blizzard.com/en-us/news/24315281) — 퀘스트 자료(QuestieDB)가 아직 옛 값이라 여기서도 바꿈
WRIT_REP = {75: 175, 125: 225, 200: 300}


def _ahwrit():
    """2026-12-12 사용자 「경매장에 장인의계약서랑 전문기술마다 정리해서」: 장인의 계약서 퀘스트(data/qdb/quests.jsonl) → 경매장 계약서 칸
    한 줄 = W|퀘스트|계약서 아이템|납품 물건|개수|평판|세력(a 아제로스 상업 관리국 · d 은빛 여명회)|반납 NPC|지역|좌표|물건 이름|개수 근거(q 퀘스트 글 · g 안내 글)
    · 포에버 계약서(264011~)는 퀘스트 글에 개수가 없음 → 안내 글(conquestcapped·overgear): 대부분 1개, 수제 합금 탄환만 200개
    · 은빛 여명회 계약서(60레벨, 희망의 빛 예배당)는 퀘스트 글의 「○○ N개」"""
    qp, bp = ROOT / 'data' / 'qdb' / 'quests.jsonl', ROOT / 'data' / 'qdb' / 'item-bag.txt'
    if not qp.exists() or not bp.exists():
        return []
    BN = {}
    for l in rd(bp).splitlines():
        f = l.split('|')
        if len(f) > 1 and f[0].isdigit():
            BN.setdefault(f[1], []).append(int(f[0]))
    cl = lambda t: re.sub(r'[|\n;]', ' ', str(t or '')).strip()
    out = []
    for l in rd(qp).splitlines():
        try:
            q = json.loads(l)
        except Exception:
            continue
        n = q.get('n') or ''
        ti = q.get('ti') or []
        if not n.startswith('장인의 계약서:') or not ti:
            continue
        rw = dict((a, WRIT_REP.get(b, b)) for a, b in q.get('rw') or [])
        fac = 'a' if rw.get(2586) else 'd' if rw.get(529) else ''
        if not fac:
            continue
        T = [t[1] for t in q.get('t') or [] if t and t[0] == '수집' and t[1] and not str(t[1]).startswith("Craftsman's Writ")]
        pnm = T[-1] if T else n.split(':', 1)[1].strip()
        if len(ti) >= 2:
            wid, pid = ti[0], ti[-1]
        else:
            pid = ti[0]
            W = [i for i in BN.get(n, []) if i < 200000]
            wid = W[0] if W else 0
        cnt, how = 1, 'g'
        m = re.search(re.escape(pnm) + r'\s*(\d+)\s*개', q.get('o') or '')
        if m:
            cnt, how = int(m.group(1)), 'q'
        elif '탄환' in pnm and fac == 'a':
            cnt = 200
        r = q.get('r') or ['', '', '']
        out.append('|'.join(['W', str(q['id']), str(wid), str(pid), str(cnt), str(rw.get(2586) or rw.get(529)), fac, cl(r[0]), cl(r[1]), cl(r[2]), cl(pnm), how]))
    print('경매장 장인의 계약서', len(out))
    return out


_RWT = None
def _rwt():
    """레이드 템 툴팁 (와우헤드 포에버 한국어, data/qdb/raid-item-tip.jsonl ← tools/raid-item-wh.py) → 게임 툴팁 줄 모양 {번호: {'lines': [...], 'il': 템 레벨}}
    2026-12-26 용현 「착효나 이런것도 하나 안적혀있고 … 너무 없다 정보가 레이드는」 — 애드온이 게임에서 읽은 기록엔 레이드 템이 거의 없어 효과·템 레벨이 비어 있었음"""
    global _RWT
    if _RWT is not None: return _RWT
    _RWT = {}
    p_ = Q / 'raid-item-tip.jsonl'
    if not p_.exists(): return _RWT
    TY = {'검': '도검', '장창': '장창류', '고서': '성서'}
    for l_ in rd(p_).splitlines():
        if not l_.strip(): continue
        o = json.loads(l_); out = []; il = 0
        for t in (o.get('l') or [])[1:]:
            t = str(t).strip('\t ')
            m = re.match(r'^아이템 레벨 (\d+)$', t)
            if m: il = int(m.group(1)); continue
            if t.startswith('내구도 ') or t.startswith('판매 가격') or (t.startswith('"') and not re.search('[가-힣]', t)): continue
            if '\t' in t:
                x = [z.strip() for z in t.split('\t') if z.strip()]
                if len(x) == 2: x[1] = TY.get(x[1], x[1])
                t = ' '.join(x)
            if re.match(r'^\[[^\]가-힣]*\]$', t): continue   # 세트 조각의 영어 이름 줄
            m = re.match(r'^(\d+)초 ?당 \+?(\d+) (마나|생명력) 회복$', t)
            if m: t = '착용 효과: %s초마다 %s의 %s%s 회복합니다.' % (m.group(1), m.group(2), m.group(3), '를' if m.group(3) == '마나' else '을')
            t = re.sub(r'^\+방어도 (\d+)$', r'방어도 +\1', t)
            t = re.sub(r'^피해 방어량 \+(\d+)$', r'착용 효과: 방패의 피해 방어량이 \1만큼 증가합니다.', t)
            t = t.replace('방패로 공격을 막을 확률이', '방패 막기 확률이')
            t = re.sub(r'^\((\d+)\) 세트 ?: ', r'(\1) 세트 효과: ', t)
            t = re.sub(r'^요구 레벨 (\d+)$', r'최소 요구 레벨 \1', t)
            t = re.sub(r'\s*\(\d+밀리초 재사용 대기시간\)', '', t)
            t = re.sub(r'\(([\d.]+) ?(시간|분|초)(?: ([\d.]+) ?(분|초))? 재사용 대기시간\)', lambda m: '(' + m.group(1) + m.group(2) + (' ' + m.group(3) + m.group(4) if m.group(3) else '') + ' 후 재사용 가능)', t)
            t = re.sub(r'(\d) ?에서 (\d)', r'\1~\2', t)
            if t: out.append(t)
        if out: _RWT[int(o['id'])] = {'lines': out, 'il': il}
    return _RWT


def _tips():
    """게임 툴팁 줄 그대로(애드온 data/qdb/items-addon.jsonl, 이름 줄 빼고) — 앱 「게임 툴팁처럼」 칸 (data/tip.json, 열 때만 받음)
    숫자를 #로 바꾼 줄 모양(t)을 한 번만 적고, 템마다 [모양 번호, 숫자…] (숫자 없으면 번호만) → 약 1/2 크기"""
    AD = globals().get('_AD') or {}
    have = {int(l.split('|', 1)[0]) for l in ITEMS_TXT.splitlines() if l and l.split('|', 1)[0].isdigit()}
    NUM = re.compile(r'\d[\d,]*(?:\.\d+)?')
    T, out = {}, {}
    WR = globals().get('WREC') or {}
    for i in sorted(have):
        L = (_rwt().get(i) or {}).get('lines') or (AD.get(i) or {}).get('lines') or _via_lines(WR.get(i))
        if not L:
            continue
        row = []
        for t in L:
            t = str(t)
            if t == '이미 습득':  # 계정 수집 상태(그때 그 계정) — 툴팁 내용 아님
                continue
            k = NUM.sub('#', t)
            if k not in T:
                T[k] = len(T)
            ns = [int(x) if x.isdigit() else x for x in NUM.findall(t)]
            row.append([T[k]] + ns if ns else T[k])
        out[str(i)] = row
    print('게임 툴팁', len(out), '· 줄 모양', len(T))
    return {'t': sorted(T, key=T.get), 'i': out}


def _via_lines(o):
    """레이드 T1 조각(wowf.io 세트 페이지에서 옮긴 기록, via)은 게임 툴팁(애드온)이 아직 없음 → 세트 페이지 툴팁을 애드온 줄 모양으로 (앱 「게임 툴팁 그대로」 카드)
    「머리천」 → 「머리 천」 · 「+21 체력」 → 「체력 +21」 · 「착용 효과: +10 자연 저항」 → 「자연 저항력 +10」 · 이름·영어 이름·아이템 레벨 줄은 뺌"""
    if not o or not o.get('via'):
        return None
    out, seen_set = [], False
    for t in (o.get('lines') or [])[1:]:
        t = t.strip()
        if not t or not re.search('[가-힣]', t) or t.startswith('아이템 레벨'):
            continue
        if re.match(r'^.+ \(0/\d+\)$', t):
            seen_set = True
            out.append(t); continue
        if seen_set:
            m = re.match(r'^\((\d+)\) 세트: (.+)$', t)
            if m:
                if not out[-1].startswith('('):
                    out.append('')
                out.append('(%s) 세트 효과: %s' % (m.group(1), m.group(2)))
            else:
                out.append(t)
            continue
        m = re.match(r'^(머리|어깨|가슴|손|다리|발)(천|가죽|사슬|판금)$', t)
        if m:
            out.append(m.group(1) + ' ' + m.group(2)); continue
        m = re.match(r'^\+(\d+) (힘|민첩성|체력|지능|정신력)$', t)
        if m:
            out.append('%s +%s' % (m.group(2), m.group(1))); continue
        m = re.match(r'^착용 효과: \+(\d+) (화염|자연|냉기|암흑|비전) 저항$', t)
        if m:
            out.append('%s 저항력 +%s' % (m.group(2), m.group(1))); continue
        m = re.match(r'^최소 요구 레벨: ?(\d+)$', t)
        if m:
            out.append('최소 요구 레벨 ' + m.group(1)); continue
        # 「+10 능력치 #36」(영광의 투구): 세트 페이지에 능력치 이름이 없음 — 번호(#)는 툴팁 숫자 자리 표시와 겹쳐서 글로
        t = re.sub(r'능력치 #\d+', '능력치 (게임 자료에 이름 없음)', t)
        out.append(t)
    return out


def _bind():
    """게임 툴팁 첫 줄 귀속: 획득 시 귀속(p)·착용 시 귀속(e) 번호를 앞 번호와의 차(36진수)로 이어 씀 → 앱이 풀어서 it.bd"""
    AD = globals().get('_AD') or {}
    have = {int(l.split('|', 1)[0]) for l in ITEMS_TXT.splitlines() if l and l.split('|', 1)[0].isdigit()}
    out = {}
    for k, w in (('p', '획득 시 귀속'), ('e', '착용 시 귀속')):
        ids = sorted(set(i for i, o in AD.items() if i in have and w in (o.get('lines') or [])[:2])
                     | set(i for i, o in (globals().get('WREC') or {}).items() if i in have and i not in AD and w in (_via_lines(o) or [])[:1])
                     | set(i for i, o in _rwt().items() if i in have and i not in AD and w in o['lines'][:2]))
        prev, seq = 0, []
        for i in ids:
            seq.append(base36(i - prev)); prev = i
        out[k] = ','.join(seq)
    return out


def base36(n):
    s = ''
    while True:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n:
            return s



def _efft():
    """「효과」 표시 템의 특수 효과 글: 게임 툴팁(애드온) 줄이 wowf.io보다 적지 않으면 게임 것, 아니면 wowf.io → {번호: '줄\n줄'}"""
    from items_wowf import special_lines
    AD = globals().get('_AD') or {}
    WR = globals().get('WREC') or {}
    out = {}
    for l in ITEMS_TXT.split('\n'):
        f = l.split('|')
        if len(f) < 7 or f[6] != '1':
            continue
        i = int(f[0])
        best = []
        for src in ((_rwt()[i],) if i in _rwt() else (AD.get(i), WR.get(i))):
            L = special_lines((src or {}).get('lines'))
            if len(L) > len(best):
                best = L
        if best:
            out[str(i)] = '\n'.join(_qfix(x)[:240] for x in best[:4])
    return out


# 효과 글 → 점수에 넣을 평균값 재료 (2026-12-23 용현 「남은것지금해」: 장신구 효과가 점수에 안 들어가 0점이던 것)
_EST = [('모든 능력치', ('str', 'agi', 'sta', 'int', 'spi')), ('정신력', ('spi',)), ('지능', ('int',)), ('민첩성', ('agi',)), ('체력', ('sta',)), ('힘', ('str',))]
_ESC = {'냉기': 'frost', '암흑': 'shadow', '화염': 'fire', '비전': 'arcane', '자연': 'nature', '신성': 'holy'}
# 점수와 상관없는 줄 — 못 센 효과로 치지 않음
_ETRIV = re.compile(r'에 대한 전투력|숙련도가|은신|이동 속도|달리기 속도|탑승 속도|호흡|낙하|저항력|추적할 수 없|귀환|더 먼 곳|위협 수준|지속시간이 \d+%만큼 감소|적중률이 \d+%만큼 감소|생명력을 회복합니다|투척 공격|수영')


def _eline(t):
    """효과 한 줄 → [언제, 무엇, 지속(초), 재사용(초)] 또는 None(점수로 못 바꿈). 언제: u 사용 · m 때릴 때 · r 해로운 주문 · s 아무 주문 · h 치유 주문 · w 이 무기로 때릴 때마다"""
    m = re.match(r'^(사용|발동|착용) 효과: (.+)$', t)
    if not m:
        return None
    k, b = m.groups()
    cd = 0
    mc = re.search(r'\((?:(\d+)시간 ?)?(?:(\d+)분 ?)?(?:(\d+)초 ?)?후 재사용 가능\)', b)
    if mc:
        cd = int(mc.group(1) or 0) * 3600 + int(mc.group(2) or 0) * 60 + int(mc.group(3) or 0)
    b = re.sub(r'\s*\([^()]*재사용 가능\)', '', b).replace(',', '')
    f = re.split(r'(?<=다)\.\s*', b)[0]  # 첫 문장만 — 뒤 문장은 「오크에게는 2배」처럼 조건이 붙은 것
    # 「치명타가 터질 때까지」: 보통 7초 안에 끝남
    x = re.search(r'극대화 공격을 가할 때까지 모든 주문 및 공격의 치명타 및 극대화율이 (\d+)%만큼 증가', f)
    if x and k == '사용':
        return ['u', {'crit': int(x.group(1)), 'scrit': int(x.group(1))}, 7, cd]
    if re.search(r'지역에서|때까지|하지만|파티원|소환|당했을 때|공격을 받|막기에 성공|상대로|(?<!대상)에 대한|아군', f):
        return None
    num = lambda a, z=None: (float(a) + float(z)) / 2 if z else float(a)
    dur = 0
    md = re.search(r'(?:(\d+)분 ?)?(?:(\d+)초)?(?: 동안|에 걸쳐)', f)
    if md:
        dur = int(md.group(1) or 0) * 60 + int(md.group(2) or 0)
    if k == '사용':
        w = 'u'
        if not cd:
            return None
    elif k == '발동':
        w = 'm'
    elif re.search(r'이 무기의 근접 공격', f):
        w = 'w'
    elif re.search(r'치유 주문 (?:사용|시전)', f):
        w = 'h'
    elif re.search(r'해로운 주문', f):
        w = 'r'
    elif re.search(r'주문 시전|주문을 시전', f):
        w = 's'
    elif re.search(r'공격 (?:적중 )?시|공격 시|^일정 확률로', f):
        w = 'm'
    else:
        return None
    st = {}
    # 마나
    x = re.search(r'(\d+)초마다 (\d+)의 마나를 회복', f)
    if x and dur:
        return [w, {'mana': round(dur / int(x.group(1)) * int(x.group(2)))}, 0, cd]
    x = re.search(r'(\d+)(?:~(\d+))?의 마나(?:가|를) 회복', f)
    if x:
        return [w, {'mana': num(x.group(1), x.group(2))}, 0, cd]
    x = re.search(r'모든 주문의 마나 (?:소비량|소모량)이 (\d+)만큼 감소', f)
    if x and dur:
        return [w, {'free': int(x.group(1))}, dur, cd]
    # 능력치
    for nm, ks in _EST:
        x = re.search(nm + r'(?:이|가|을|를) (\d+)만큼 증가', f)
        if x:
            for q in ks:
                st[q] = int(x.group(1))
            break
    x = re.search(r'(?:주문 공격력 및 치유량|모든 주문 및 효과의 공격력과 치유량)이 최대 (\d+)만큼 증가', f)
    if x:
        st['sp'] = st['heal'] = int(x.group(1))
    elif re.search(r'치유량이 최대 (\d+)만큼 증가', f):
        st['heal'] = int(re.search(r'치유량이 최대 (\d+)만큼 증가', f).group(1))
    else:
        x = re.search(r'((?:냉기|암흑|화염|비전|자연|신성)(?:(?: 및 |, )(?:냉기|암흑|화염|비전|자연|신성))*) 주문 공격력이 최대 (\d+)만큼 증가', f)
        if x:
            for q in re.findall('|'.join(_ESC), x.group(1)):
                st[_ESC[q]] = int(x.group(2))
        else:
            x = re.search(r'주문 공격력이 최대 (\d+)만큼 증가', f)
            if x:
                st['sp'] = int(x.group(1))
    x = re.search(r'(?<!주문 )(?<!원거리 )전투력이 (\d+)만큼 증가', f)
    if x:
        st['ap'] = int(x.group(1))
    x = re.search(r'치명타(?: 및 극대화)?율(?:이|을) (\d+)%만큼 증가', f)
    if x:
        st['crit'] = st['scrit'] = int(x.group(1))
    if re.search(r'초 동안의 모든 공격은 치명타 및 극대화로', f):
        st['crit'] = st['scrit'] = 75  # 평소 치명타 25%로 보고 나머지
    x = re.search(r'(주문 )?적중률이 (\d+)%만큼 증가', f)
    if x:
        st['shit'] = int(x.group(2))
        if not x.group(1):
            st['hit'] = int(x.group(2))
    x = re.search(r'(공격|시전) 속도가 (\d+)%만큼 증가', f)
    if x:
        st['hasteA' if x.group(1) == '공격' else 'hasteC'] = int(x.group(2))
    for nm, q in (('방패 막기 확률', 'blockp'), ('회피율', 'dodge'), ('회피 확률', 'dodge'), ('무기 막기 확률', 'parry')):
        x = re.search(nm + r'(?:이|을) (\d+)%만큼 증가', f)
        if x:
            st[q] = int(x.group(1))
    x = re.search(r'방어 숙련도가 (\d+)만큼 증가', f)
    if x:
        st['def'] = int(x.group(1))
    x = re.search(r'방어도가 (\d+)만큼 증가', f)
    if x:
        st['armor'] = int(x.group(1))
    if st:
        return [w, st, dur, cd] if dur else None
    # 추가 공격
    x = re.search(r'(\d+)회의 추가 공격|추가로 (\d+)회 공격', f)
    if x:
        return [w, {'atk': int(x.group(1) or x.group(2))}, 0, cd]
    # 피해: 한 번 + 나눠서
    d = 0
    S = '(?:냉기|암흑|화염|비전|자연|신성|물리)'
    x = re.search(r'(\d+)(?:~(\d+))?의 (?:추가 )?(?:' + S + r' )?피해를 입', f)
    y = re.search(r'매 (\d+)초마다 (\d+)의', f)
    z = re.search(r'총 (\d+)의', f)
    if y and dur:
        d += dur / int(y.group(1)) * int(y.group(2))
        x = re.search(r'(\d+)(?:~(\d+))?의 (?:' + S + r' )?피해를 입히고', f)
    elif z:
        d += int(z.group(1))
        x = re.search(r'(\d+)(?:~(\d+))?의 (?:' + S + r' )?피해를 입히고', f)
    if x:
        d += num(x.group(1), x.group(2))
    if d and '흡수' not in f:
        return [w, {'dmg': round(d)}, 0, cd]
    return None


def _effst(T):
    """{번호: [[언제, {값}, 지속, 재사용 또는 발동(양수 = 1분에 몇 번, 음수 = 몇 %), 안쿨, 어림 1], …, 못 센 줄 수]} · 효과가 없는데 표시된 번호 모음"""
    W, NO = {}, set()
    for l in rd(ROOT / 'data/guides/item-eff-ws.txt').splitlines():
        if l and l[0] != '#':
            f = l.split('|')
            if f[1] == '0':
                NO.add(f[0])
            else:
                W[f[0]] = f
    out = {}
    for i, t in T.items():
        L, miss = [], 0
        for x in t.split('\n'):
            e = e0 = _eline(x)
            if e and e[0] not in 'uw':
                p = W.get(i)
                mc = re.search(r'(\d+)%의 확률로', x)
                if p:
                    e = e[:3] + [float(p[2]) * (1 if p[1] == 'p' else -1), float(p[4]), 1 if int(p[3]) > 2 else 0]
                elif mc:
                    e = e[:3] + [-float(mc.group(1)), 0, 0]
                else:
                    e = None
            if e:
                L.append(e)
            elif e0 or not _ETRIV.search(x):
                miss += 1
        if L:
            out[i] = L + [miss]
        elif not miss:
            out[i] = [0]
    return out, NO - set(T)


def _sets():
    """세트 장비: wowf.io 툴팁의 「세트 이름 (0/N)」 + 부위 이름 + 「(n) 세트: 효과」 → [[이름, [부위], [[n, 효과]]]]"""
    out = {}
    f = ROOT / 'data' / 'qdb' / 'items-wowf.jsonl'
    if not f.exists():
        return []
    for l in rd(f).splitlines():
        try:
            o = json.loads(l)
        except Exception:
            continue
        L = o.get('lines') or []
        for i, x in enumerate(L):
            m = re.match(r'^(.+?) \(0/(\d+)\)$', x)
            if not m:
                continue
            nm, n = m.group(1), int(m.group(2))
            # 부위 줄은 「(n) 세트: …」 효과 줄 앞까지만 — wowf.io 툴팁은 (0/6)인데 부위가 4줄뿐인 세트가 있어 효과 2줄이 부위로 들어가고 (2)·(3) 효과가 빠졌음(세트 18개)
            parts = []
            for y in L[i + 1:i + 1 + n]:
                if re.match(r'^\(\d+\) 세트: ', y):
                    break
                parts.append(y)
            bon = []
            for y in L[i + 1 + len(parts):]:
                mb = re.match(r'^\((\d+)\) 세트: (.+)$', y)
                if mb:
                    _t = _qfix(mb.group(2))
                    bon.append([int(mb.group(1)), _t, _setst(_t)])
            # 레이드 T1 세트(via: wowf.io 세트 페이지에서 옮긴 기록)가 먼저 — 같은 이름의 제작 조각 기록은 옛 효과 글에 부위도 제작 4개뿐이었음.
            #  제작 조각은 같은 부위 칸으로 셈(al: {제작 번호: 칸})
            if o.get('via'):
                if nm not in out or not out[nm][4:]:
                    out[nm] = [nm, parts, bon, n, o.get('al') or {}]
            elif nm not in out or (not out[nm][4:] and len(bon) > len(out[nm][2])):
                out[nm] = [nm, parts, bon, n]  # n = 게임 툴팁 (0/N)
            break
    # wowf.io 에도 블리자드 세트 목록에도 없는 세트 7개(독사의 은총·우체국장·죽음의 뼈갑옷·시체 수의 등) → 애드온이 게임에서 읽은 툴팁으로 채움 (2026-12-22)
    gs = ROOT / 'data' / 'game-sets.json'
    known = {v[0] for v in json.loads(rd(gs)).get('s', {}).values()} if gs.exists() else set()
    ad = ROOT / 'data' / 'qdb' / 'items-addon.jsonl'
    for l in rd(ad).splitlines() if ad.exists() else []:
        if '/' not in l:
            continue
        L = json.loads(l).get('lines') or []
        for i, x in enumerate(L):
            m = re.match(r'^(.+?) \((\d+)/(\d+)\)$', x)
            if not m:
                continue
            nm, n = m.group(1), int(m.group(3))
            if nm in known or nm in out:
                break
            parts = []
            for y in L[i + 1:i + 1 + n]:
                if not y.strip() or re.match(r'^\(\d+\) 세트', y):
                    break
                parts.append(y.strip())
            bon = []
            for y in L[i + 1 + len(parts):]:
                mb = re.match(r'^\((\d+)\) 세트(?: 효과)?: (.+)$', y)
                if mb:
                    _t = _qfix(mb.group(2))
                    bon.append([int(mb.group(1)), _t, _setst(_t)])
            if len(parts) == n and bon:
                out[nm] = [nm, parts, bon, n]
            break
    return list(out.values())


def _setx():
    """템 번호 → 게임 세트 번호 (data/guides/set-ids.txt, tools/set-ids.py) — 블리자드 세트 목록에 없는 같은 세트 다른 번호(0.5티어 등) → {세트 번호: [템 번호…]}"""
    f = ROOT / 'data' / 'guides' / 'set-ids.txt'
    out = {}
    for l in rd(f).splitlines() if f.exists() else []:
        if l and not l.startswith('#'):
            a = l.split('|')
            out[a[0]] = [int(x) for x in a[2].split(',')]
    return out


def _dq():
    have = set(l.split('|')[1] for l in rd(F / 'dungeon-quests.txt').splitlines() if l.startswith('B|'))
    base = rd(F / 'dungeon-quests.txt').rstrip('\n') + '\n' + '\n'.join(l for l in _dnew() if l[:2] in ('B|', 'Q|') and l.split('|')[1] not in have)
    # forg.gg 목록에 빠진 던전 퀘스트 (tools/dungeon-quests-extra.py)
    ex = ROOT / 'data' / 'qdb' / 'dungeon-quests-extra.txt'
    if ex.exists():
        seen = set(l.split('|')[2] for l in base.splitlines() if l.startswith('Q|'))
        base += '\n' + '\n'.join(l for l in rd(ex).splitlines() if l.startswith('Q|') and l.split('|')[2] not in seen)
    # 신규 던전 퀘스트도 퀘스트 하나씩 「아직 없으면 더하기」 — 예전엔 던전 통째로만 더해서, forg 목록에 그 던전 보스 줄(B|)이 생기자
    # dungeons-new.txt의 퀘스트가 모두 버려졌음(검은아귀 요새 「Blackmaw Reclamation」·「A Lost Memento」·「검은아귀 주머니」가 화면에 없었음)
    seen = set(l.split('|')[2] for l in base.splitlines() if l.startswith('Q|'))
    KX = {}  # 퀘스트 목표 한글 글(data/qdb/ko-extra.jsonl) — 퀘스트 자료에 없는 새 던전 퀘스트의 「퀘스트 임무」가 비지 않게
    kx = ROOT / 'data' / 'qdb' / 'ko-extra.jsonl'
    if kx.exists():
        for line in rd(kx).splitlines():
            try:
                o = json.loads(line)
            except Exception:
                continue
            if o.get('o'):
                KX[str(o.get('id'))] = o['o']
    add = []
    for l in _dnew():
        f = l.split('|')
        if f[0] != 'Q' or len(f) < 8 or f[2] in seen or f[3] == 'horde' or f[2] in DQ_FIX['skip']:
            continue
        if not f[7] and KX.get(f[2]):
            f[7] = KX[f[2]].replace('|', ' ')
        add.append('|'.join(f))
    base += '\n' + '\n'.join(add)
    # 보상이 빠진 퀘스트에 보상 채우기 (data/qdb/dungeon-quest-rewards.txt)
    rf = ROOT / 'data' / 'qdb' / 'dungeon-quest-rewards.txt'
    if rf.exists():
        RWX = {}
        for l in rd(rf).splitlines():
            if l and not l.startswith('#'):
                q, ch, ids = l.split('|'); RWX[q] = (ch, ids)
        out = []
        for l in base.split('\n'):
            f = l.split('|')
            if f[0] == 'Q' and f[2] in RWX and not f[10]:
                while len(f) < 14: f.append('')
                f[10] = RWX[f[2]][1]; f[12] = RWX[f[2]][0]; l = '|'.join(f)
            out.append(l)
        base = '\n'.join(out)
    # 영어로 남은 던전 퀘스트 이름 → QDB 한글 이름
    QN = {}
    if (Q / 'quests.jsonl').exists():
        for line in rd(Q / 'quests.jsonl').splitlines():
            o = json.loads(line)
            if o.get('n') and not re.search('[A-Za-z]{3}', o['n']):
                QN[str(o['id'])] = o['n']
    # 포에버가 던전 퀘스트에 더한 보상(예: 아그몬드의 운명 704 = 발굴조사단장의 장갑 + 새 복원가의 고운 장갑):
    # forg 아이템 출처(sources.txt의 /forever/quest/번호)가 이 퀘스트인데 보상 목록에 없는 템을 넣고, 2개 이상이면 「하나 고르기」
    QSRC = {}
    for i, l in enumerate(rd(F / 'sources.txt').split('\n')):
        m = re.search(r'/forever/quest/(\d+)', l)
        if m:
            QSRC[str(i)] = m.group(1)
    BYQ = {}
    for l in rd(F / 'items.txt').splitlines():
        p_ = l.split('|')
        if len(p_) > 7 and p_[0].isdigit():
            for s_ in p_[7].split(','):
                if s_ in QSRC:
                    BYQ.setdefault(QSRC[s_], []).append(p_[0])
    # 받는 곳(NPC·지역·좌표)은 퀘스트 자료(QuestieDB) 값이 맞으면 그걸로:
    #  forg 자료가 다른 퀘스트 좌표를 붙인 것(크라젝 → 타나리스 트란렉 좌표 51.6, 26.8. 실제 무법항 26.9, 77.2)이나
    #  「시작 · 강물터」처럼 NPC·좌표가 빠진 것. 대륙 이름·좌표 없는 것(-1)은 안 씀
    QG = {}
    if (Q / 'quests.jsonl').exists():
        for line in rd(Q / 'quests.jsonl').splitlines():
            o = json.loads(line)
            g = o.get('g') or []
            if len(g) > 3 and g[3] == 'npc' and g[0] and g[1] and g[1] not in ('동부 왕국', '칼림도어') and re.match(r'^\d', g[2] or '') \
                    and not re.search('[A-Za-z]{3}', g[0]):
                x, y = (float(v) for v in g[2].split(','))
                QG[str(o['id'])] = (g[0], g[1], x, y)
    QL = {}  # 퀘스트 자료의 이름·레벨 — 던전 목록과 퀘스트 탭이 다르게 보이던 것(「검은무쇠 유물」↔「검은무쇠단 유물」, 잃어버린 기념품 57↔55)을 한쪽으로
    if (Q / 'quests.jsonl').exists():
        for line in rd(Q / 'quests.jsonl').splitlines():
            o = json.loads(line)
            QL[str(o['id'])] = (o.get('n') or '', o.get('lv') or 0, o.get('m') or 0)
    out = []
    for l in base.split('\n'):
        f = l.split('|')
        if f[0] == 'Q' and f[2] in DQ_FIX['drop']:
            continue
        if f[0] == 'Q' and len(f) > 7 and f[2] in QL:
            n_, lv_, m_ = QL[f[2]]
            if n_ and not re.search('[A-Za-z]{3}', n_) and f[6] != n_:
                f[6] = n_
            if lv_ and lv_ >= m_:
                f[4] = str(lv_)
            elif m_ and int(f[4] or 0) < m_:  # 자료 레벨이 최소 레벨보다 낮은 것(락노트의 에일 맥주 1 · 42부터)은 최소 레벨로
                f[4] = str(m_)
            l = '|'.join(f)
        if f[0] == 'Q' and len(f) > 7 and not f[7].strip() and f[2] in DQ_FIX['obj']:
            f[7] = DQ_FIX['obj'][f[2]]; l = '|'.join(f)
        if f[0] == 'Q' and len(f) > 12 and f[2] in DQ_FIX['choose']:
            f[12] = '1'; l = '|'.join(f)
        if f[0] == 'Q' and len(f) > 8 and f[2] in DQ_FIX['start']:
            f[8] = DQ_FIX['start'][f[2]]; l = '|'.join(f)
        if f[0] == 'Q' and len(f) > 8 and f[3] != 'horde' and f[2] in QG and not re.search('던전 안|입구 앞', f[8]):
            n_, z_, x_, y_ = QG[f[2]]
            m_ = re.match(r'^(.+?) · (.+?) ([\d.]+), ([\d.]+)$', f[8])
            if (m_ and (m_.group(2) != z_ or abs(float(m_.group(3)) - x_) > 3 or abs(float(m_.group(4)) - y_) > 3 or re.search('[A-Za-z]{3}', m_.group(1)))) \
                    or (not m_ and (not f[8] or f[8].startswith('시작 · ') or f[8].endswith(' · '))):  # 영어로 남은 NPC 이름(Image of Archmage Modera)도 한글로
                f[8] = '%s · %s %.1f, %.1f' % (n_, z_, x_, y_); l = '|'.join(f)
        if f[0] == 'Q' and len(f) > 6 and re.search('[A-Za-z]{3}', f[6]) and QN.get(f[2]):
            f[6] = QN[f[2]]; l = '|'.join(f)
        if f[0] == 'Q' and f[2] in BYQ:
            while len(f) < 14: f.append('')
            rw = [x for x in f[10].split(',') if x]
            more = [x for x in BYQ[f[2]] if x not in rw]
            if more:
                f[10] = ','.join(rw + more)
                if len(rw + more) > 1:
                    f[12] = '1'
                l = '|'.join(f)
        out.append(l)
        if f[0] == 'Q' and f[2] in DQ_FIX['wing']:
            for sl_ in DQ_FIX['wing'][f[2]]:
                g_ = f + [''] * (19 - len(f)); g_[1] = sl_; g_[11] = ''; g_[18] = f[1]
                out.append('|'.join(g_))
    return _dq_inside(_dq_boss('\n'.join(out)))


def _dq_boss(base):
    """던전 안 목표 보스(f[11] 「순서 한글이름;…」) — data/qdb/dungeon-quest-boss.txt (tools/qdb/dungeon-quest-boss.py가 QuestieDB 포에버
    퀘스트 목표·물건 드랍 몹을 보스 이름표와 맞춘 것). 앱 던전 퀘스트 「던전 안에서」 칸이 보스 순서대로 묶을 때 씀. 이미 적힌 f[11]은 그대로"""
    bf = ROOT / 'data' / 'qdb' / 'dungeon-quest-boss.txt'
    if not bf.exists():
        return base
    BQ = {}
    for l in rd(bf).splitlines():
        if l and not l.startswith('#'):
            g = l.split('|')
            if len(g) > 2:
                BQ[(g[0], g[1])] = g[2].split(';')
    BQ.update({k: v.split(';') for k, v in DQ_FIX['boss'].items()})
    BO = {}
    for l in base.split('\n'):
        if l.startswith('B|'):
            g = l.split('|')
            BO[g[1]] = [x.split('=', 1) for x in (g[2] if len(g) > 2 else '').split(';') if '=' in x]
    out = []
    for l in base.split('\n'):
        f = l.split('|')
        if f[0] == 'Q' and (f[2], f[1]) in BQ:
            while len(f) < 12: f.append('')
            if not f[11].strip():
                bl = BO.get(f[1]) or []
                idx = {k: (i + 1, v) for i, (k, v) in enumerate(bl)}
                f[11] = ';'.join('%d %s' % idx[b] for b in BQ[(f[2], f[1])] if b in idx)
                l = '|'.join(f)
        out.append(l)
    return '\n'.join(out)


def _dq_names(ko):
    """설명에서 찾을 던전 이름: 「발굴 현장: 저습지」→ 발굴 현장, 「스트라솔름 (정문)」→ 스트라솔름 (두 글자 이하는 안 씀)"""
    out = {ko} if ko else set()
    if ko:
        out.add(ko.split(':')[0].strip())
        out.add(re.sub(r'\s*\(.*?\)', '', ko).strip())
    return [x for x in out if len(x) > 2]


_DQCLS = []  # 직업을 QuestieDB requiredClasses로 채운 던전 퀘스트(빌드 기록용)


def _dq_inside(base):
    """던전 퀘스트 나누기 자료 — f[15] 「던전 안에서 해야 함」('1'), f[16] 「어디서 받나」('i' = 이 던전 안 · '' = 밖)
    앱 dqList: 밖에서 받는데 앞 단계에 f[15]인 퀘스트가 있으면 「던전 끝나고 이어서」(첫 판 전엔 못 받음).
    던전 안에서 해야 함: 안에서 받음 / 던전 안 목표(f[11]) / 설명에 던전 이름 / 목표 몹·물건이 그 던전 몹·보스
      / 목표에 바깥 좌표가 없음(인스턴스 안). 틀리는 것(만든 물건 — 승천의 인장 2부)은 안에서 받는 퀘스트라 칸엔 영향 없음, 필요하면 DQ_FIX
    안에서 받음: 받는 곳 글에 던전 안·곳곳·몇 층 / QuestieDB 받는 NPC·물건 지역이 이 던전(검은바위 첨탑 = 하층·상층) /
      물건 떨구는 몹이 이 던전 몹 / 물건으로 시작하는데 바깥 좌표가 없음 (「입구 앞」 NPC는 밖)
    DQ_FIX: 자료로 못 맞추는 것만 손으로(이유 적기)"""
    KO = {}
    for l in _dgl().split('\n'):
        g = l.split('|')
        if len(g) > 1 and g[1]:
            KO[g[0]] = g[1]
    MOB = {}
    for l in base.split('\n'):
        if l.startswith('B|'):
            g = l.split('|')
            MOB.setdefault(g[1], set()).update(x.split('=', 1)[1] for x in (g[2] if len(g) > 2 else '').split(';') if '=' in x)
    m3 = ROOT / 'data' / 'guides' / 'dungeon-maps3d.json'
    if m3.exists():
        for slug, dd in json.loads(rd(m3)).items():
            if not isinstance(dd, dict):
                continue
            for fl in dd.get('floors') or []:
                for pk in ((fl.get('mob') or {}).get('p') or []):
                    if len(pk) > 7 and isinstance(pk[7], list):
                        MOB.setdefault(slug, set()).update(m[0] for m in pk[7] if m and isinstance(m[0], str))
    QX = {}
    if (Q / 'quests.jsonl').exists():
        for line in rd(Q / 'quests.jsonl').splitlines():
            o = json.loads(line)
            QX[str(o['id'])] = o
    out = []
    for l in base.split('\n'):
        f = l.split('|')
        if f[0] == 'Q' and len(f) > 8:
            sl, ko_, qid, st = f[1], KO.get(f[1], ''), f[2], f[8]
            X = QX.get(qid) or {}
            g = X.get('g') or []
            gz = g[1] if len(g) > 1 else None
            gdrop = g[4] if len(g) > 4 else None
            # 어디서 받나
            sin = ''
            if re.search(r'던전 안|던전 곳곳|\d층', st):
                sin = 'i'
            elif '입구 앞' not in st:
                if gz and ko_ and (gz == ko_ or (gz == '검은바위 첨탑' and ko_.startswith(gz + ' '))):  # 퀘스트 자료는 하층·상층을 한 이름으로 씀(스톰윈드 ≠ 스톰윈드 지하감옥)
                    sin = 'i'
                elif ' · ' not in st or st == '아이템에서 시작':
                    # 물건으로 시작하는데 바깥 좌표가 없음 = 던전 안에서 줍는 것(피로 얼룩진 양피지·크롤도크 거푸집 등)
                    if not (len(g) > 2 and g[2] and g[2] != '-1.0,-1.0' and gz != ko_):
                        sin = 'i'
                elif len(g) > 3 and g[3] == 'item' and gdrop and gdrop in MOB.get(sl, set()):
                    sin = 'i'
            if qid in DQ_FIX.get('sin', {}):
                sin = DQ_FIX['sin'][qid]
            # 던전 안에서 해야 함
            tg = [t for t in (X.get('t') or []) if isinstance(t, list) and len(t) > 2]
            names = {m[0] for t in tg if isinstance(t[2], list) for m in t[2] if m and isinstance(m[0], str)}
            names |= {t[1] for t in tg if isinstance(t[1], str) and t[0] in ('수집', '사용', '처치')}
            # 목표에 바깥 좌표가 없음: QuestieDB는 인스턴스 안 몹·물건엔 바깥 좌표가 없음(첨탑 하층 「파멸의 궤」, 상층 「부화장 알」 등)
            noloc = bool([t for t in (X.get('t') or []) if isinstance(t, list) and len(t) > 1]) and all(len(t) < 4 or not t[3] for t in (X.get('t') or []) if isinstance(t, list) and len(t) > 1)
            ins = sin == 'i' or bool(len(f) > 11 and f[11].strip()) or any(nm_ in (f[7] or X.get('o', '')) for nm_ in _dq_names(ko_)) \
                or bool(names & MOB.get(sl, set())) or noloc
            if qid in DQ_FIX.get('ind', {}):
                ins = DQ_FIX['ind'][qid]
            while len(f) < 18: f.append('')
            if qid in DQ_FIX['cls'] and f[14] in ('', '0'):
                f[14] = str(DQ_FIX['cls'][qid])
            # 직업 퀘스트: forg 던전 퀘스트 줄엔 직업이 비어 있어 QuestieDB requiredClasses로 (가라앉은 사원 「몰파즈 처치」 마법사 128 · 「부두 깃털」 전사 1 …)
            #  예전엔 여덟 직업 퀘스트가 모든 직업에게 다 보였음 (사용자 2026-11-27)
            if f[14] in ('', '0') and isinstance(X.get('cls'), int) and X.get('cls') > 0:
                f[14] = str(X['cls'])
                _DQCLS.append(qid)
            f[15] = '1' if ins else ''
            f[16] = sin
            f[17] = DQ_FIX['pre'].get(qid, '')
            l = '|'.join(f)
        out.append(l)
    return '\n'.join(out)


# 자료로 못 맞추는 던전 퀘스트 손보기 — 이유를 꼭 적기
DQ_FIX = {
    # f[17] 자료에 빠진 앞 단계(쉼표로 여러 개)
    'pre': {
    },
    'sin': {},
    # 직업마다 다른 퀘스트(f[14] 직업 비트 = 앱 CLS_BIT: 전사1 성기사2 사냥꾼4 도적8 사제16 주술사64 마법사128 흑마법사256 드루이드1024).
    # 군주 발타라크의 아뮬렛: 「중요한 요소」(8962~8965)·왼쪽 조각(8966~8969)·「또 다른 중요한 요소」(8985~8988)·오른쪽 조각(8989~8992)은
    # 직업에 따라 한 갈래만 받음 — QuestieDB·forg 자료엔 직업 제한이 없어 모든 직업에게 네 던전이 다 보였음.
    # 근거: AzerothCore quest_template_addon.AllowableClasses (중요한 요소의 직업 = 다음 조각의 직업, 넷을 합치면 아홉 직업이 한 번씩)
    'cls': {'8962': 129, '8966': 129, '8963': 1280, '8967': 1280, '8964': 12, '8968': 12, '8965': 82, '8969': 82,
            '8985': 9, '8990': 9, '8986': 1090, '8989': 1090, '8987': 144, '8991': 144, '8988': 260, '8992': 260},
    # 받는 곳이 자료에 없는 퀘스트(f[8]) — 근거 적기
    # 「하나 고르기」 보상인데 forg 줄에 표시가 빠진 것(f[12])
    'choose': {'1486': 1},  # 돌연변이 통가죽: 배낭·다리보호구 중 하나(AzerothCore quest_template RewardChoiceItemID 6480·918, 고정 보상 없음)
    'start': {
        '92065': '문지기 레이지로어 · 아즈샤라 42.4, 20.2',
        '9015': '팔린 트리셰이퍼 · 혈투의 전장: 서쪽 안',  # 도전(발타라크 연계): forg는 「시작 · 던전 안」이라 검은바위 나락 「던전 안에서 시작」으로 보였음 — QuestieDB g = 팔린 트리셰이퍼(혈투의 전장, 인스턴스 안) · 앞 단계 8950  # Blackmaw Reclamation: QuestieDB Forever foreverBaseQuest startedBy 236573(Gatekeeper Rageroar, 아즈샤라 42.4, 20.2) · 한글 이름은 ko-extra 목표 글
    },
    # 신규 던전 목록(dungeons-new.txt)에 있지만 받는 곳·종류를 몰라 칸을 정할 수 없어 아직 안 넣는 퀘스트
    'skip': {
        '92067': 1,  # Feeding Time!(검은아귀 요새): 받는 NPC·물건 자료가 어디에도 없음 — 넣으면 「던전 안에서 시작」으로 잘못 보임
    },
    # 임무 글이 게임 자료에도 비어 있는 퀘스트(f[7]) — 자료의 모을 물건·주는 NPC로 할 일만 짧게(2026-12-29 「던전퀘스트들 다시 정리해줄래?」: 11개가 빈칸이었음)
    'obj': {
        '95250': '남작을 처치하고 머리를 얻어 던전 안에 있는 대장에게 가져가세요.',  # Abominable Creatures (warcraft.wiki.gg: Head of the Baron → Captain Truman, 던전 안) — 대장 이름의 한글은 자료에 없음
        '4295': '검은무쇠 에일 맥주잔을 병사 락노트에게 주세요. 여러 번 줄 수 있어요.',
        '4083': '별루비·금괴·진은 주괴를 유령의 성배에 바치세요.',
        '96246': '검은아귀 주머니를 모아 에칼에게 가져가세요.',
        '1193': '토륨 부품과 냉기 오일로 부서진 함정을 고치세요.',
        '5525': '고르독 족쇄 열쇠를 찾아 노트 팀블잭을 풀어 주세요.',
        '7429': '고르독 족쇄 열쇠를 찾아 노트 팀블잭을 풀어 주세요. 여러 번 할 수 있어요.',
        '5528': '천둥발 크리그에게 말을 걸어 고르독 술을 받으세요.',
        '5519': '룬무늬 두루마리·튼튼한 가죽·룬문자 실타래·오우거 타닌을 모아 노트 팀블잭에게 주세요.',
        '5125': '「신념의 메달」을 끝낸 뒤 남작 리븐데어를 처치하고 아우리우스에게 돌아가세요.',
        '5122': '말로의 금고에서 신념의 메달을 찾아 아우리우스에게 주세요.',
    },
    # 여러 던전을 도는 퀘스트: 한 던전에만 올라 있어 다른 날개·던전에선 「이 던전 퀘스트가 없어요」로 보였음 → 목표가 있는 던전마다 같은 줄(f[18] = 원래 던전)
    #  근거: 퀘스트 자료 목표 몹(1053 록시·헤로드·모그레인·화이트메인 / 1654 고블린 목공 = 죽음의 폐광, 툰드리스 윈드위버 = 어둠의 해안이라 심연은 뺌 / 1740 황혼의망치단 수행사제 = 검은심연의 나락)
    'boss': {  # 보스 이음표(dungeon-quest-boss.txt)는 도구가 다시 만들어 손으로 더한 줄이 지워지므로 여기에
        ('95250', 'ruins-of-lordaeron'): 'the-baron', ('1053', 'sm-library'): 'houndmaster-loksey', ('1053', 'sm-armory'): 'herod',
        ('97169', 'scholomance'): 'death-knight-darkreaver',
    },
    # 같은 퀘스트가 번호 둘로 들어 있어 두 번 나오던 것 — 뺀 번호를 끝냈어도 남은 쪽을 끝냄으로(app.js DQ_SAME)
    'drop': {'7462': 1},  # 셴드랄라의 보물 = 7877(앞 퀘스트 「내면의 광기」의 다음 퀘스트로 적힌 쪽). 임무·주는 NPC·보상이 같음
    'wing': {
        '1053': ['sm-library', 'sm-armory'],
        '1654': ['deadmines'],
        '1740': ['blackfathom-deeps'],
    },
    'ind': {
        '1139': True,  # 잃어버린 결의의 서판: 결의의 서판은 울다만 안 물건(자료엔 좌표·몹 없음)
    },
}


def _guide():
    """Wowhead WoW Forever 레벨 20·30 가이드에 나온 템 (data/guides/wowhead-forever-l20-l30.txt) → {직업/특성: {20:[id], 30:[id]}}"""
    p_ = ROOT / 'data' / 'guides' / 'wowhead-forever-l20-l30.txt'
    if not p_.exists():
        return {}
    SPM = {'priest/shadow': 'priest/shadow-magic', 'shaman/elemental': 'shaman/elemental-combat', 'druid/feral': 'druid/feral-cat',
           'druid/feraldps': 'druid/feral-cat', 'druid/feraltank': 'druid/feral-bear'}
    raw = {}
    for l in p_.read_text(encoding='utf-8').splitlines():
        if not l.strip():
            continue
        if ':' in l:
            k, v = l.split(':', 1); raw[k] = [int(x) for x in v.split()]
        else:
            k, v = l.split('='); raw[k] = ('=', v)
    for k, v in list(raw.items()):
        if isinstance(v, tuple):
            raw[k] = raw[v[1]]
    out = {}
    for k, ids in raw.items():
        sp, L = k.rsplit('/', 1)
        if k == 'druid/feral/L30':
            sp = 'druid/feraltank'
        sp = SPM.get(sp, sp)
        d = out.setdefault(sp, {})
        d[L[1:]] = sorted(set(d.get(L[1:], []) + ids))
    return out


ko = {}
if (Q / 'item-ko.txt').exists():
    for line in rd(Q / 'item-ko.txt').splitlines():
        f = line.split('|')
        if len(f) > 1 and f[0].isdigit():
            ko[int(f[0])] = f[1]
lat = lambda x: bool(re.search('[A-Za-z]{3}', x or ''))
# forg 능력치 이름 중 앱이 못 읽는 것(critMelee1·hitRanged1 …) → 앱 칸 이름으로. 포에버는 근접·원거리 적중·치명타가 하나(앱 normST)
# 예전엔 앱이 이 칸을 버려 턱뼈 파쇄기·결정체 고리(치명타 1%)·기민함의 펜던트(적중 1%)가 그만큼 낮게 셈 · 다른 자료와 합칠 때도 지워졌음
_SKFIX = {'critMelee': 'crit', 'critRanged': 'crit', 'critSpell': 'scrit', 'hitMelee': 'hit', 'hitRanged': 'hit', 'hitSpell': 'shit'}
def _stfix(t):
    st = {}
    for k, v in re.findall(r'(?:^|\s)([A-Za-z]+\d?|mp5)(-?[\d.]+)(?=\s|$)', t):
        k = _SKFIX.get(k, k)
        st[k] = max(st.get(k, 0), float(v)) if k in _SKFIX.values() and k in st else float(v)
    return ' '.join('%s%s' % (k, '%g' % v) for k, v in st.items()) if any(k in t for k in _SKFIX) else t
items = []
for line in rd(F / 'items.txt').splitlines():
    if not line:
        continue
    f = line.split('|')
    if len(f) > 5:
        f[5] = _stfix(f[5])
    if len(f) > 12 and lat(f[12]) and ko.get(int(f[0])) and not lat(ko[int(f[0])]):
        f[12] = ko[int(f[0])]
    items.append('|'.join(f))
srcs = rd(F / 'sources.txt').rstrip('\n')
# 상인 이름이 영어로 남은 것 → 한글 (npc-en-ko.txt)
_npcko = dict(l.split('|', 1) for l in (ROOT / 'data/qdb/npc-en-ko.txt').read_text(encoding='utf-8').splitlines() if '|' in l)
_npcko.update(_nmfix())
srcs = re.sub(r'(?m)^(5~상인 · )([^~]+)', lambda m: m.group(1) + _npcko.get(m.group(2), m.group(2)), srcs)
# 이름 없이 번호만 온 몹(「드랍 · 255247」) → 한글 이름, 없으면 영어 이름, 그것도 없으면 「이름 모르는 몹 (번호 …)」 (BiS QA P3)
_npcid = {}
if (Q / 'npc-id-name.txt').exists():
    for l in rd(Q / 'npc-id-name.txt').splitlines():
        if l.startswith('#') or '|' not in l: continue
        _i, _en, _ko = (l.split('|') + ['', ''])[:3]
        _npcid[_i] = _ko or _npcko.get(_en, '') or _en
srcs = re.sub(r'(?m)^(\d~[^~]*· )(\d{4,})(?=~|$)', lambda m: m.group(1) + (_npcid.get(m.group(2)) or '이름 모르는 몹 (번호 ' + m.group(2) + ')'), srcs)
if (Q / 'items-extra.txt').exists():
    off = len(srcs.split('\n'))
    srcs += '\n' + rd(Q / 'sources-extra.txt').rstrip('\n')
    for line in rd(Q / 'items-extra.txt').splitlines():
        f = line.split('|')
        if len(f) > 12:
            f[7] = ';'.join(str(int(x) + off) for x in f[7].split(';') if x != '')
            f[9] = 'extra'
            # 리치왕 시절 '곰·표범 변신 전투력'((DPS-54.8)×14)이 전투력으로 섞여 들어온 무기 → 클래식·포에버엔 없는 값이라 뺌
            _st = dict(re.findall(r'([a-z]+)(-?[\d.]+)', f[5]))
            if 'ap' in _st and 'dps' in _st and float(_st['dps']) > 54.8 and abs((float(_st['dps']) - 54.8) * 14 - float(_st['ap'])) <= 3:
                f[5] = ' '.join(t for t in f[5].split() if not re.match(r'^ap-?[\d.]+$', t))
            items.append('|'.join(f))
if (Q / 'items-wowf.jsonl').exists() and (Q / 'item-equip.txt').exists():
    import sys
    sys.path.insert(0, str(A))
    from items_wowf import convert
    sl_ = srcs.split('\n')
    si_ = {l: i for i, l in enumerate(sl_)}
    def sidx(label):
        if label not in si_:
            si_[label] = len(sl_); sl_.append(label)
        return si_[label]
    have_ = set(int(l.split('|')[0]) for l in items)
    from items_wowf import eff_stats, parse_stats, merge_stats, weapon_dps, has_special
    _stfix = 0
    _effix = 0
    WREC = {}
    for l_ in rd(Q / 'items-wowf.jsonl').splitlines():
        if l_:
            o_ = json.loads(l_)
            if not o_.get('none'):
                WREC[o_['id']] = o_
    for ix, line in enumerate(items):
        f = line.split('|')
        o_ = WREC.get(int(f[0]))
        if o_ and len(f) > 12 and lat(f[12]) and o_.get('nm') and not lat(o_['nm']):
            f[12] = o_['nm']
            items[ix] = '|'.join(f)
        if o_ and len(f) > 6:
            # 포에버 툴팁(wowf.io)으로 능력치 채우기: forg에 빠진 주문력·적중·치명타 등급·「지능 +8」 꼴 등
            _cur = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5])}
            _new = merge_stats(_cur, parse_stats(o_.get('lines')))
            # 「효과」 표시: 점수로 못 세는 특수 효과가 있을 때만 (「+9 주문력」 같은 건 능력치라 아님)
            _ef = '1' if has_special(o_.get('lines')) else ''
            if f[6] != _ef:
                f[6] = _ef
                items[ix] = '|'.join(f)
                _effix += 1
            _wd = weapon_dps(o_.get('lines'))
            if _wd and 'dps' in _cur and abs(_wd - _cur['dps']) > 0.3:
                _new['dps'] = _wd  # 포에버에서 무기 공격력·속도가 바뀐 경우 (예: 정의의 망치 29.8 → 19.8)
            if _new != _cur:
                f[5] = ' '.join('%s%s' % (k, ('%g' % v)) for k, v in _new.items())
                items[ix] = '|'.join(f)
                _stfix += 1
    print('포에버 툴팁으로 능력치 보강', _stfix, '· 효과 표시 고침', _effix)
    _qn_ = {}
    if (Q / 'quests.jsonl').exists():
        for _l in rd(Q / 'quests.jsonl').splitlines():
            _o = json.loads(_l)
            if _o.get('n') and not lat(_o['n']):
                _qn_[_o['id']] = _o['n']
    _hq_ = set(int(x) for x in rd(Q / 'horde-quests.txt').split()) if (Q / 'horde-quests.txt').exists() else set()
    for line in convert(rd(Q / 'items-wowf.jsonl'), rd(Q / 'item-equip.txt'), sidx, _qn_, _hq_):
        if int(line.split('|')[0]) not in have_:
            items.append(line)
    srcs = '\n'.join(sl_)
# forg·wowf.io 어디에도 없어 앱에서 빠지던 포에버 장비 채우기 (BiS QA 2026-11-25: 가이드 대안 32개가 앱에 없었음)
#  - 장비 칸: 게임 캐시(data/qdb/items-cache.txt, tools/itemcache/item_rows.py) — 부위·종류·등급·요구 레벨·능력치·방어도·초당 공격력·한글 이름·착용 직업
#  - 얻는 곳: wythic 던전 보스 드랍 · QuestieDB 몹 드랍·상인·상자(item-drops.txt) · 퀘스트 보상(item-equip.txt 끝 칸) · 던전 퀘스트 보상 · forg 퀘스트 보상(rewards.jsonl)
#    던전 보스(wythic 보스 번호)가 떨구는 건 던전 출처(「스칼로맨스 · 벡투스」)로, 던전 퀘스트 보상은 「던전 · 퀘스트 보상」 묶음으로 (다른 던전 템과 같은 꼴)
#  - 얻는 곳을 모르는 건 포에버 새 템(200000번 이상, 핫픽스 기록)만 「얻는 곳 미공개」로 넣음 → 「전체」에서만 보임 (예: 기지의 칼날·셴드랄라 성물)
#  - 호드 퀘스트·호드 상인뿐인 템은 넣지 않음 (아래 호드 퀘스트 거르기·던전 묶음 거르기도 같이 탐)
if (Q / 'items-cache.txt').exists():
    import sys
    sys.path.insert(0, str(A))
    from items_wowf import mask_of as _mko
    _have = set(int(l.split('|')[0]) for l in items)
    _SLX = srcs.split('\n')
    _SIX = {l: i for i, l in enumerate(_SLX)}
    def _six(label):
        if label not in _SIX:
            _SIX[label] = len(_SLX); _SLX.append(label)
        return _SIX[label]
    _qn2 = globals().get('_qn_') or {}
    _hq2 = globals().get('_hq_') or set()
    # 던전 이름·출처 머리: 기존 던전 보스 출처(「0~스칼로맨스 · 벡투스~dg:scholomance」)에서
    _dgpre, _dgboss = {}, {}
    for _l in _SLX:
        _p = _l.split('~')
        if len(_p) > 2 and _p[0] == '0' and _p[2].startswith('dg:') and ' · ' in _p[1]:
            _k = _p[2][3:].split('#')[0]; _d, _b = _p[1].split(' · ', 1)
            _dgpre.setdefault(_k, _d); _dgboss.setdefault(_b, set()).add(_k)
    # wythic 보스 번호 → (던전, 보스 한글 이름) · 아이템 → 보스 출처. 던전은 보스 이름이 가장 많이 겹치는 기존 던전
    _WYB, _WYI = {}, {}
    if (ROOT / 'data/wythic/dungeons.json').exists():
        for _d in json.loads(rd(ROOT / 'data/wythic/dungeons.json')).get('dungeons', []):
            _cnt = {}
            for _b in _d.get('bosses') or []:
                for _k in _dgboss.get(_b.get('npc') or '', ()):
                    _cnt[_k] = _cnt.get(_k, 0) + 1
            _k = max(_cnt, key=_cnt.get) if _cnt else None
            if not _k or _k not in _dgpre:
                continue
            for _b in _d.get('bosses') or []:
                if not _b.get('npc'):
                    continue
                _lb = '0~%s · %s~dg:%s' % (_dgpre[_k], _b['npc'], _k)
                if _b.get('id'):
                    _WYB[_b['id']] = _lb
                for _x in _b.get('drops') or []:
                    if isinstance(_x, list) and _x and isinstance(_x[0], int):
                        _WYI.setdefault(_x[0], []).append(_lb)
    # 던전 퀘스트 번호 → 던전 (얼라이언스가 받는 것만) · 던전 퀘스트 보상 템
    _DQM, _DQR = {}, {}
    for _l in _dq().splitlines():
        _f = _l.split('|')
        if _f[0] == 'Q' and len(_f) > 3 and _f[2].isdigit() and _f[3] != 'horde':
            _DQM[int(_f[2])] = _f[1]
            for _x in (_f[10].split(',') if len(_f) > 10 else []):
                if _x.isdigit():
                    _DQR.setdefault(int(_x), []).append(int(_f[2]))
    _DGKO = {}
    for _l in rd(F / 'dungeons.txt').splitlines():
        _f = _l.split('|')
        if len(_f) > 1: _DGKO[_f[0]] = _f[1]
    for _l in _dnew():
        _f = _l.split('|')
        if _f[0] == 'D' and len(_f) > 2: _DGKO.setdefault(_f[1], _f[2])
    def _qlabel(q):
        if q in _DQM and _DQM[q] in _DGKO:
            return '1~%s · 퀘스트 보상~dg:%s' % (_DGKO[_DQM[q]], _DQM[q])
        if q in _hq2 or not _qn2.get(q):
            return None
        return '1~퀘스트 · %s~wh:quest=%d' % (_qn2[q], q)
    _EQX = {}
    for _l in rd(Q / 'item-equip.txt').splitlines():
        _f = _l.split('|')
        if len(_f) > 5 and _f[0].isdigit():
            _EQX[int(_f[0])] = (int(_f[4]) if _f[4].isdigit() else 0, [int(x) for x in _f[5].split(',') if x.isdigit()])
    _QDR = {}
    if (Q / 'item-drops.txt').exists():
        for _l in rd(Q / 'item-drops.txt').splitlines():
            if _l and not _l.startswith('#') and '|' in _l:
                _i, _s = _l.split('|', 1); _i = int(_i)
                # 상인 「아이언포지 경비병」은 잘못 붙은 값 · 0.5티어의 「상인 델리아나」는 다른 조각과 같은 이름(델리아나의 퀘스트)으로 — 바꾸기 안내가 한 줄기로 묶이게
                _s = [z for z in _s.split('^') if z != '5~상인 · 아이언포지 경비병~'] or _s.split('^')
                _QDR[_i] = ['1~델리아나의 퀘스트~' if z == '5~상인 · 델리아나~' and 226700 <= _i <= 227100 else z for z in _s]
    _FRW = {}
    if (F / 'rewards.jsonl').exists():
        for _l in rd(F / 'rewards.jsonl').splitlines():
            try: _r = json.loads(_l)
            except Exception: continue
            for _kk in ('fx', 'ch'):
                for _x in _r.get(_kk) or []:
                    _FRW.setdefault(_x[0], []).append(_r['id'])
    _ICO = {}
    for _l in rd(Q / 'item-bag.txt').splitlines():
        _f = _l.split('|')
        if len(_f) > 5 and _f[0].isdigit() and _f[5]: _ICO[int(_f[0])] = _f[5]
    _INV = {1: 'he', 2: 'ne', 3: 'sh', 5: 'ch', 20: 'ch', 6: 'wa', 7: 'le', 8: 'fe', 9: 'wr', 10: 'ha', 11: 'fi', 12: 'tr', 16: 'ba',
            13: '1h', 21: 'mh', 22: 'oh', 14: 'oh', 23: 'ho', 17: '2h', 15: 'ra', 25: 'ra', 26: 'ra', 28: 'ra'}
    _nadd = _nsrc = 0
    for _l in rd(Q / 'items-cache.txt').splitlines():
        if not _l or _l.startswith('#'):
            continue
        _f = _l.split('|')
        _id = int(_f[0])
        if _id in _have or int(_f[1]) not in _INV:
            continue
        _L = list(_WYI.get(_id, []))
        for _s in _QDR.get(_id, []):
            _m = re.search(r'wh:npc=(\d+)$', _s)
            _L.append(_WYB.get(int(_m.group(1)), _s) if _m else _s)
        for _q in (_EQX.get(_id, (0, []))[1] + _DQR.get(_id, []) + _FRW.get(_id, [])):
            _x = _qlabel(_q)
            if _x: _L.append(_x)
        _L = list(dict.fromkeys(_L))
        if not _L:
            if _id < 200000 or _f[10] != 'h':
                continue
            # wowf.io 출처가 모두 호드(호드 평판 상인·호드 퀘스트)인 템은 앞 단계(convert)처럼 뺌 — 예전엔 「얻는 곳 미공개」로 다시 들어와 「전체」에 검은창 공격대 평판 템이 나왔음
            _wr = (globals().get('WREC') or {}).get(_id)
            if _wr and _wr.get('src') and all('(호드)' in _s[0] for _s in _wr['src']):
                continue
            _L = ['3~드랍 · 얻는 곳 미공개~']
        else:
            _nsrc += 1
        _cl, _sub = _f[2].split('.')
        _cs = '' if _cl == '4' and _sub == '0' else _f[2]
        _sl = _INV[int(_f[1])]
        if _sl == 'oh' and _cs != '4.6' and not _cs.startswith('2.'):
            _sl = 'ho'
        _st = _f[6]
        if _f[7]:
            _st = (_st + (' bar' if _cs in ('4.1', '4.2', '4.3', '4.4') or int(_f[1]) == 16 else ' armor') + _f[7]).strip()
        if _f[8]:
            _st = (_st + ' dps' + _f[8]).strip()
        _req, _il = int(_f[4]), int(_f[5])
        _eqr = _EQX.get(_id, (0, []))[0]
        # 요구 레벨 0(핫픽스 기록) = 게임에서 착용 레벨 제한 없음 → 「!」 + 얻는 레벨 어림(도감 요구 레벨, 없으면 아이템 레벨 −5)
        _lv = str(_req) if _req else (str(_eqr) if _eqr else '%d?' % max(1, _il - 5)) + ('!' if _f[10] == 'h' else '')
        # 직업 전용(게임 AllowableClass) — 예: 무용의 손목보호구 = 전사, 우레의 팔보호구 = 주술사 (세트 조각)
        _ac = int(_f[11]) if len(_f) > 11 and _f[11].isdigit() else 0
        _al = [c_ for c_, b_ in (('warrior', 1), ('paladin', 2), ('hunter', 4), ('rogue', 8), ('priest', 16), ('shaman', 64), ('mage', 128), ('warlock', 256), ('druid', 1024)) if _ac & b_] if _ac else None
        _mk = _mko(_cs, _al)
        if not _mk:
            continue
        items.append('|'.join([_f[0], _lv, _sl, _cs, 'pcurel'[int(_f[3])], _st, '', ';'.join(str(_six(x)) for x in _L), str(_mk), 'game', ','.join(_al or []), '', _f[9], _ICO.get(_id, '')]))
        _have.add(_id); _nadd += 1
    srcs = '\n'.join(_SLX)
    print('게임 캐시로 빠진 장비 채움', _nadd, '· 얻는 곳 있음', _nsrc)
# 포에버 게임 자료(핫픽스 캐시 + 클라이언트 표, tools/itemcache/game_items.py)로 능력치 바로잡기
#  - 핫픽스(h) 기록 = 포에버 서버가 보낸 지금 값 → 믿음. 기본 자료(c)는 캐시가 아직 못 받은 템일 수 있어 wowf.io 툴팁이 없을 때만 씀
#  - 주 능력치(힘·민첩·체력·지능·정신력): 게임 값이 하나라도 있으면 게임 값으로 통째로 바꿈 (무작위 접미사 템은 게임 값이 비어 있어 그대로)
#  - 아이템 능력치로 붙은 보조 능력치(적중·치명타 등급, 주문력, 전투력, 5초당 마나, 계열 주문력 …): 게임 값으로 덮어씀
#  - 등급: 핫픽스 기록 값으로 (포에버에서 고급→희귀로 올린 템). 요구 레벨은 게임 값이 0인 퀘스트 보상이 많아 그대로 둠
#  - 착용 효과 주문(예: 정의의 망치 치유량 +94)·무기 공격력은 게임 캐시에 없어 기존 값(wowf.io) 그대로
if (Q / 'items-game.txt').exists():
    _GM = {}
    _WR = globals().get('WREC', {})
    _GQ = {}  # 핫픽스 기록의 등급 (포에버에서 고급→희귀로 올린 템 등)
    _GL = {}  # 핫픽스 기록의 요구 레벨 (0이 아닌 것만 · 0은 퀘스트 보상에 흔해서 안 믿음)
    for l_ in rd(Q / 'items-game.txt').splitlines():
        if l_ and not l_.startswith('#'):
            g_ = l_.split('|')
            if g_[5] == 'c' and int(g_[0]) in _WR:
                continue  # 기본 자료(핫픽스 아님)는 캐시가 그 템을 아직 못 받은 것일 수 있어, 포에버 툴팁(wowf.io)이 있으면 그쪽을 믿음
            _GM[int(g_[0])] = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', g_[4])}
            if g_[5] == 'h':
                _GQ[int(g_[0])] = 'pcurel'[int(g_[3])] if 0 <= int(g_[3]) <= 5 else None
                if g_[2].isdigit() and int(g_[2]) > 0:
                    _GL[int(g_[0])] = g_[2]
    _PRI = ('str', 'agi', 'sta', 'int', 'spi')
    _gfix = 0
    for ix, line in enumerate(items):
        f = line.split('|')
        if len(f) > 6 and _GL.get(int(f[0])) and f[1] != _GL[int(f[0])]:
            f[1] = _GL[int(f[0])]; items[ix] = '|'.join(f); _gfix += 1
        g_ = _GM.get(int(f[0])) if len(f) > 6 else None
        if not g_:
            continue
        _q = _GQ.get(int(f[0]))
        if _q and f[4] != _q and f[4] in 'pcurel':
            f[4] = _q
            items[ix] = '|'.join(f)
            _gfix += 1
        _cur = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5])}
        _new = dict(_cur)
        if any(k in g_ for k in _PRI):
            for k in _PRI:
                _new.pop(k, None)
        for k, v in g_.items():
            _new[k] = v
        if _new != _cur:
            if __import__('os').environ.get('WFH_GAMELOG'):
                with open(__import__('os').environ['WFH_GAMELOG'], 'a', encoding='utf-8') as _lg:
                    _lg.write(json.dumps([int(f[0]), f[12] if len(f) > 12 else '', _cur, _new], ensure_ascii=False) + '\n')
            f[5] = ' '.join('%s%s' % (k, ('%g' % v)) for k, v in _new.items())
            items[ix] = '|'.join(f)
            _gfix += 1
    print('포에버 게임 자료로 능력치 고침', _gfix, '/', len(_GM))
# 애드온 v3.6 「/wfh 아이템」이 게임에서 직접 읽은 값 (tools/itemcache/addon_items.py → items-addon.jsonl). 가장 믿을 만함
#  - 한글 이름 · 등급은 게임 값으로. 주 능력치는 GetItemStats 값으로 통째로, 나머지는 툴팁 줄(착용 효과 포함)로 채움
#  - 무기 초당 공격력은 툴팁의 「34 - 64 피해 · 속도 2.60」로, 특수 효과 표시는 툴팁의 착용·사용·적중 시 효과로
# 게임 캐시(DBCache) 원본 능력치 — 핫픽스(h)·기본(c) 모두. 아래에서 「다른 자료에만 있는 보조 능력치」를 거르는 데 씀
_GRAW = {}
if (Q / 'items-game.txt').exists():
    for l_ in rd(Q / 'items-game.txt').splitlines():
        if l_ and not l_.startswith('#'):
            g_ = l_.split('|')
            _GRAW[int(g_[0])] = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', g_[4])}
# 게임 툴팁(애드온)이 없는 템의 능력치: wowsims 포에버 자료로 (data/guides/item-stats-ws.txt, tools/item-stats-ws.py · 2026-12-22)
#  예전엔 wowf.io·옛 고전 값이 남아 T1 레이드 조각이 1~2씩 낮고, 붉은 학자의 모자 체력 17(게임 21)·치명타 없음이었음. 게임 툴팁이 있는 템은 아래 애드온 값이 그대로 이김
if (ROOT / 'data' / 'guides' / 'item-stats-ws.txt').exists():
    _WS = {int(l_.split('|')[0]): l_.split('|')[1] for l_ in rd(ROOT / 'data' / 'guides' / 'item-stats-ws.txt').splitlines() if l_ and l_[0] != '#'}
    _wn = 0
    for ix, line in enumerate(items):
        f = line.split('|')
        if len(f) > 6 and f[0].isdigit() and int(f[0]) in _WS and f[5] != _WS[int(f[0])]:
            f[5] = _WS[int(f[0])]; items[ix] = '|'.join(f); _wn += 1
    print('게임 툴팁 없는 템 능력치 맞춤', _wn, '/', len(_WS))
if (Q / 'items-addon.jsonl').exists():
    from items_wowf import parse_stats as _ps, merge_stats as _ms, weapon_dps as _wd, has_special as _hs
    _AD = {}
    for l_ in rd(Q / 'items-addon.jsonl').splitlines():
        if l_:
            o_ = json.loads(l_)
            _AD[o_['id']] = o_
    _WR = globals().get('WREC', {})
    _GSK = {'STRENGTH': 'str', 'AGILITY': 'agi', 'STAMINA': 'sta', 'INTELLECT': 'int', 'SPIRIT': 'spi'}
    _an = _aq = _as = _al = _ar = _anr = 0
    _ne = set()
    _FST = []
    _LOC = {'INVTYPE_HEAD': 'he', 'INVTYPE_NECK': 'ne', 'INVTYPE_SHOULDER': 'sh', 'INVTYPE_CLOAK': 'ba', 'INVTYPE_CHEST': 'ch', 'INVTYPE_ROBE': 'ch', 'INVTYPE_WRIST': 'wr',
            'INVTYPE_HAND': 'ha', 'INVTYPE_WAIST': 'wa', 'INVTYPE_LEGS': 'le', 'INVTYPE_FEET': 'fe', 'INVTYPE_FINGER': 'fi', 'INVTYPE_TRINKET': 'tr', 'INVTYPE_2HWEAPON': '2h',
            'INVTYPE_WEAPON': '1h', 'INVTYPE_WEAPONMAINHAND': 'mh', 'INVTYPE_WEAPONOFFHAND': 'oh', 'INVTYPE_SHIELD': 'oh', 'INVTYPE_HOLDABLE': 'ho',
            'INVTYPE_RANGED': 'ra', 'INVTYPE_RANGEDRIGHT': 'ra', 'INVTYPE_THROWN': 'ra', 'INVTYPE_RELIC': 'ra'}
    for ix, line in enumerate(items):
        f = line.split('|')
        o_ = _AD.get(int(f[0]))
        if not o_ or len(f) < 13:
            continue
        _nm = (o_.get('nm') or '').strip()
        if _nm and re.search('[가-힣]', _nm) and f[12] != _nm:
            f[12] = _nm; _an += 1
        if isinstance(o_.get('q'), int) and 0 <= o_['q'] <= 5 and f[4] in 'pcurel' and f[4] != 'pcurel'[o_['q']]:
            f[4] = 'pcurel'[o_['q']]; _aq += 1
        # 요구 레벨도 게임 툴팁 값(「최소 요구 레벨 21」)으로: 다른 자료의 옛 값(20)이 남아 1~2레벨 일찍 추천하던 것 (140개)
        if isinstance(o_.get('req'), int) and o_['req'] > 0 and f[1] != str(o_['req']):
            f[1] = str(o_['req']); _ar += 1
        L_ = o_.get('lines') or []
        # 게임 툴팁에 「최소 요구 레벨」 줄이 없음(req 0) = 착용 레벨 제한 없음 → 숫자 뒤에 「!」 (숫자는 얻는 레벨 어림에 그대로 씀)
        #   예전엔 퀘스트 보상 1,474개가 툴팁에 「최소 레벨 30」처럼 나왔는데 게임에선 아무 레벨에나 낌
        if o_.get('req') == 0 and L_ and '!' not in f[1]:
            f[1] += '!'; _anr += 1
        _cur = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5])}
        _new = _ms(_cur, _ps(L_))
        # 보조 능력치(전투력·주문력·치유량·학파 공격력·마나·방어·적중·치명타·회피 등)도 게임 값이 정답:
        #  - 툴팁에 착용 효과 줄이 있으면 → 그 줄에서 읽은 것만 (다른 자료의 옛 값이 남아 「냉기 13」 템이 주문력 18·치유량 18로 잡히던 것)
        #  - 착용 효과 줄이 없고 게임 캐시(DBCache)가 있으면 → 캐시에 있는 것만 (미스릴 코이프 전투력 30처럼 다른 판 서버 값이 남던 것)
        #  - 방패 피해 방어(block)·방어도(armor)는 툴팁 효과 줄이 아니라서 그대로
        _SEC = ('ap', 'sp', 'heal', 'fire', 'frost', 'shadow', 'nature', 'arcane', 'holy', 'mp5', 'def', 'hit', 'shit', 'crit', 'scrit', 'dodge', 'parry', 'blockp', 'exp', 'rap',
                'fap', 'pcrit', 'spen', 'hpr', 'rhit', 'hcrit', 'kcws', 'kchw', 'kclhw', 'kclb', 'kcfol', 'kchs')
        if not any('무작위' in x for x in L_):
            # 착용·사용·발동 효과 글이 하나라도 있으면 주문 글까지 다 불러온 툴팁 → 효과 줄에 없는 보조 능력치는 없는 것 (예: 비운의 검 전투력 16, 줄구룹 세트 장신구 주문력 12)
            if any(x.startswith(('착용 효과', '사용 효과', '발동 효과', '적중 시')) for x in L_):
                _p = _ps(L_)
                _new = {k: v for k, v in _new.items() if k not in _SEC}
                _new.update({k: v for k, v in _p.items() if k in _SEC})
            elif L_ and int(f[0]) in _GRAW:
                _g = _GRAW[int(f[0])]
                _new = {k: v for k, v in _new.items() if k not in _SEC}
                _new.update({k: v for k, v in _g.items() if k in _SEC})
        _gp = {_GSK[k]: v for k, v in (o_.get('gs') or {}).items() if k in _GSK}
        # 포에버 장인 등급 제작 세트(숲지기 등 72개)는 게임 툴팁·캐시에 방어도만 있고 능력치가 없음 → forg에 능력치가 있으면 그 값을 남기고 D_FST로 표시(앱 「능력치는 forg 자료」)
        #  예전엔 능력치 0이라 점수 0 → 「숲지기의 야성」 같은 세트가 후보에도 안 나왔음 (사용자 결정 2026-11-27: 게임에 없을 때만 forg 값)
        if not _gp and any('장인 등급' in x for x in L_) and any(k in _cur for k in ('str', 'agi', 'sta', 'int', 'spi', 'sp', 'heal', 'ap')):
            _FST.append(int(f[0]))
            _gp = {k: _cur[k] for k in ('str', 'agi', 'sta', 'int', 'spi') if k in _cur}
            _new.update({k: v for k, v in _cur.items() if k in _SEC})
        if (_gp or L_) and not any('무작위' in x for x in L_):  # 무작위 옵션 템(「…의 ○○」)은 기본 템에 주 능력치가 없음
            for k in ('str', 'agi', 'sta', 'int', 'spi'):
                _new.pop(k, None)
            _new.update(_gp)
        # 초당 공격력은 게임이 계산한 값(DAMAGE_PER_SECOND)이 먼저: 툴팁 「공격력 N - M」만으로 셈하면 추가 속성 피해(고문용 부지깽이 +화염)가 빠져 0.1~0.2씩 달랐음(9개)
        #  게임 값이 없을 때만 툴팁 글로 (「공격력 1」처럼 최소·최대가 같은 무기는 글로 못 읽음)
        _gd = round((o_.get('gs') or {}).get('DAMAGE_PER_SECOND') or 0, 2) if f[3].startswith('2.') else 0
        _w = _gd or _wd(L_)
        if _w and ('dps' in _cur or f[3].startswith('2.')):  # 투척 무기처럼 초당 공격력이 빠져 있던 무기도 게임 값으로
            _new['dps'] = _w
        # 장착 자리도 게임 값으로: 「주장비 전용」을 한손(보조 손 가능)으로 잡아 쌍수 보조 무기로 추천하던 것(서슬피 등 98개)
        # 방어도(게임 툴팁 「방어도 N」 = 기본 + 추가): 탱커 점수에 씀. 방어구(천·가죽·사슬·판금·망토)는 bar(화면에 안 보이는 칸, 앱 sc()가 탱커 방어도 가중치로 셈),
        # 방패는 원래 armor 칸이 전체 방어도라 게임 값으로 맞춤. 그동안 방어도는 「추가 방어도」가 있는 템 300여 개만 있어 탱커 방어도 가중치가 거의 안 쓰였음
        _ga = (o_.get('gs') or {}).get('RESISTANCE0_NAME')
        if _ga and _ga > 0:
            if f[3] in ('4.1', '4.2', '4.3', '4.4') or o_.get('loc') == 'INVTYPE_CLOAK':
                # 망토는 종류 칸이 빈 것(280개)도 있어 자리로도 봄 — 예전엔 종류가 「천」인 망토만 방어도가 들어가 망토끼리 곰·탱커 점수가 달랐음
                _new['bar'] = round(_ga)
            else:
                # 방패는 armor 칸이 전체 방어도. 무기·반지·목·장신구·보조 장비의 「방어도 N」은 추가 방어도(교도관 지팡이 260, 보호의 반지 150 등 40여 개)라 같은 칸으로
                _new['armor'] = round(_ga)
        # 방패 피해 방어(block): 게임 툴팁 「방패 막기 N」(방패 기본) + 착용 효과 「방패의 피해 방어량이 N만큼 증가」
        #  예전엔 방패 255개 중 191개가 0이거나 달랐고(검은해골 방패 0 → 30), 클래식 자료(items-extra)가 남은 4개는 두 배(스틸린의 방어 스카라베 48 → 24)
        _bb = _be = 0; _hb = False
        for x_ in L_:
            m_ = re.match(r'^방패 막기 ([\d,]+)$', x_)
            if m_:
                _bb = int(m_.group(1).replace(',', '')); _hb = True
            m_ = re.match(r'^착용 효과:.*?방패의 피해 방어량이 (\d+)만큼 증가', x_)  # 사용 효과(굴곡의 문양 「20초 동안 235」)는 아님
            if m_:
                _be += int(m_.group(1)); _hb = True
        if _hb:
            _new['block'] = _bb + _be
        elif 'block' in _new and any(x.startswith(('착용 효과', '사용 효과', '발동 효과', '적중 시')) for x in L_):
            _new.pop('block')  # 효과 줄까지 다 불러온 툴팁에 방패 피해 방어가 없으면 없는 것
        _sl = _LOC.get(o_.get('loc') or '')
        if _sl and f[2] != _sl:
            f[2] = _sl; _al += 1
        if o_.get('loc') == 'INVTYPE_NON_EQUIP_IGNORE':
            _ne.add(int(f[0]))  # 게임에서 장착할 수 없는 퀘스트 물건(줄파락의 나무망치 등)
        if _new != _cur:
            f[5] = ' '.join('%s%s' % (k, ('%g' % v)) for k, v in _new.items()); _as += 1
        # 게임 툴팁은 주문 글(착용·사용 효과)이 늦게 불러와져 빠질 때가 있음 → 효과 줄이 wowf.io보다 적으면 효과 표시는 그대로 둠
        _E = ('착용 효과', '사용 효과', '적중 시', '발동 효과')
        _ng = sum(1 for x in L_ if x.startswith(_E))
        # wowf.io는 「착용 효과: +N 암흑 저항」처럼 능력치를 효과 줄로 따로 적음 → 문장으로 된 효과만 셈
        _nw = sum(1 for x in ((_WR.get(int(f[0])) or {}).get('lines') or []) if str(x).startswith(_E) and not re.match(r'^착용 효과:\s*\+\d', str(x)))
        if L_ and _ng >= _nw:
            f[6] = '1' if _hs(L_) else ''
        items[ix] = '|'.join(f)
    print('장인 등급 능력치 forg 값으로', len(_FST))
    print('애드온이 게임에서 읽은 값으로 고침 · 이름', _an, '· 등급', _aq, '· 능력치', _as, '· 장착 자리', _al, '· 요구 레벨', _ar, '· 착용 레벨 제한 없음', _anr, '/', len(_AD))
    if _ne:
        items = [l_ for l_ in items if int(l_.split('|')[0]) not in _ne]
        print('게임에서 장착 못 하는 물건 뺌', len(_ne))
    # 게임 툴팁은 없고 게임 캐시만 있는 템: 캐시가 거의 다 담는 종류(전투력·방어 숙련·적중·회피·무기 막기 — 툴팁과 비교해 99~100%)만,
    # 캐시에 없으면 다른 판 서버 값으로 보고 뺌. 치명타·주문력·치유량·마나는 주문 효과로만 있는 템이 있어 그대로
    _RT = ('ap', 'def', 'hit', 'shit', 'dodge', 'parry')
    _rc = 0
    for ix, line in enumerate(items):
        f = line.split('|')
        if len(f) < 13 or int(f[0]) in _AD or int(f[0]) not in _GRAW:
            continue
        _cur = {k: float(v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5])}
        _g = _GRAW[int(f[0])]
        _new = {k: v for k, v in _cur.items() if not (k in _RT and k not in _g)}
        if _new != _cur:
            f[5] = ' '.join('%s%s' % (k, ('%g' % v)) for k, v in _new.items())
            items[ix] = '|'.join(f)
            _rc += 1
    print('게임 캐시에 없는 전투력·방어·적중·회피 뺌', _rc)
# 방어구 방어도(bar)가 없는 템(애드온 값 없음): 포에버 툴팁(wowf.io) 「방어도 N」로 — 탱커 점수의 방어도 가중치가 0으로 셈하던 것
_bf = 0
for ix, line in enumerate(items):
    f = line.split('|')
    if len(f) > 12 and f[3] in ('4.1', '4.2', '4.3', '4.4') and not re.search(r'(?:^|\s)bar\d', f[5]):
        o_ = globals().get('WREC', {}).get(int(f[0]))
        for _t in (o_ or {}).get('lines') or []:
            _m = re.match(r'^방어도\s*(\d+)$', str(_t).strip())
            if _m:
                f[5] = (f[5] + ' bar' + _m.group(1)).strip(); items[ix] = '|'.join(f); _bf += 1; break
print('방어도 채움(툴팁)', _bf)
# 착용 가능 직업: forg 마스크는 「어울리는 직업」(능력치 기준)이라 실제 착용 규칙으로 다시 계산
#  - 무기 숙련·방어구 종류로 판단, wowf.io 「직업:」 줄이나 allow가 있으면 그 직업만
#  - forg가 3직업 이하로만 표시한 건 영웅·전설(티어 등)일 때만 직업 전용으로 보고 그대로 둠
#    (고급·희귀는 forg 표시가 「어울리는 직업」일 뿐이라 착용 규칙으로: 예 보석박힌 장갑(천)이 사냥꾼 전용으로 잡혀 사제가 「못 끼는 장비」로 나오던 것)
try:
    from items_wowf import mask_of, CL as _CL
    _KO = {'전사': 'warrior', '성기사': 'paladin', '사냥꾼': 'hunter', '도적': 'rogue', '사제': 'priest', '주술사': 'shaman', '마법사': 'mage', '흑마법사': 'warlock', '드루이드': 'druid'}
    _W = {}
    if (Q / 'items-wowf.jsonl').exists():
        for l_ in rd(Q / 'items-wowf.jsonl').splitlines():
            if l_:
                o_ = json.loads(l_)
                _W[o_['id']] = o_
    _fix = _gfix = 0
    # 게임 툴팁(애드온)이 있으면 그게 정답: 「직업:」 줄이 있으면 그 직업만, 없으면 숙련·방어구 규칙만.
    #  단 퀘스트로만 얻는 템은 직업 전용 퀘스트 보상(검은장막·고결 세트 등, 획득 시 귀속)일 수 있어 아래 예전 규칙 그대로.
    #  예전엔 forg의 「어울리는 직업」 표시(allowedClasses)·레이드 단계 템 건너뛰기 때문에 게임에선 누구나 끼는 템 150여 개가 한두 직업 전용으로 잡혔음
    #  (일몰 → 징벌 성기사·고양 주술사 못 낌, 소진된 토륨 발덮개 → 방어 전사 못 낌, 깊은뿌리 반지 → 마법사 못 낌, 녹색 타워실드 → 주술사 못 낌)
    _ADm = globals().get('_AD') or {}
    _SLm = srcs.split('\n')
    def _open_src(f):
        """직업과 상관없이 얻는 출처(던전 보스·이름 있는 몹 드랍·제작·상인·평판·경매장 월드 드랍)가 있나"""
        for i_ in filter(None, f[7].split(';')):
            s_ = _SLm[int(i_)].split('~') if int(i_) < len(_SLm) else []
            k_, lb_ = (s_ + ['', ''])[:2]
            if k_ in ('0', '4', '5', '6', '7', '8', '9') or (k_ == '3' and '미공개' not in lb_) or (k_ == '2' and '경매장' in lb_):
                return True
        return False
    _GTOP = re.compile(r'^(머리|목|어깨|등|가슴|손목|손|허리|다리|발|손가락|장신구|양손 장비|한손 장비|주장비|보조장비|원거리 장비|투척|성물)')
    for ix, line in enumerate(items):
        f = line.split('|')
        if len(f) < 13:
            continue
        g_ = _ADm.get(int(f[0]))
        gl_ = (g_ or {}).get('lines') or []
        if any(_GTOP.match(x) for x in gl_[:5]):
            cl = [t for t in gl_ if t.startswith('직업:')]
            al_ = [_KO[x.strip()] for x in cl[0][3:].split(',') if x.strip() in _KO] if cl else (None if _open_src(f) else False)
            if al_ is not False:
                m1 = mask_of(f[3] or '', al_)
                a1 = ','.join(al_ or [])
                if m1 and (m1 != int(f[8] or 0) or a1 != f[10]):
                    f[8] = str(m1); f[10] = a1
                    items[ix] = '|'.join(f)
                    _gfix += 1
                continue
        if f[9] not in ('', 'extra'):
            continue
        m0 = int(f[8] or 0)
        allow = [x for x in f[10].split(',') if x] or None
        o_ = _W.get(int(f[0]))
        if o_ and not o_.get('none'):
            cl = [t for t in (o_.get('lines') or []) if t.startswith('직업:')]
            if cl:
                allow = [_KO[x.strip()] for x in cl[0][3:].split(',') if x.strip() in _KO] or allow
        elif not allow and bin(m0).count('1') <= 3 and f[4] in ('e', 'l') and not (f[3] or '').startswith('2.') and (f[3] or '') != '4.0' and f[2] not in ('ne', 'fi', 'tr', 'ho', 'ba'):
            # 기타 방어구·목·반지·장신구·보조 장비·망토는 누구나 낄 수 있어서 forg의 좁은 표시(추천 직업)를 쓰지 않음 (직업 전용은 wowf 「직업:」 줄로)
            # 무기는 forg 표시가 적어도 숙련 규칙으로 (도적 한손 도끼처럼 포에버에서 바뀐 숙련 반영)
            continue
        m1 = mask_of(f[3] or '', allow)
        if m1 and m1 != m0:
            f[8] = str(m1)
            items[ix] = '|'.join(f)
            _fix += 1
    print('착용 직업 다시 계산', _fix, '· 게임 툴팁 기준', _gfix)
except ImportError as e:
    print('착용 직업 계산 건너뜀', e)
# 세트 조각 착용 직업 맞추기: 같은 세트의 다른 조각이 모두 같은 직업 전용(allow)인데 직업 칸이 빈 조각은 그 직업을 물려받음
#  (0.5티어 우레의 장화·코이프·조끼가 직업 칸이 비어 사냥꾼·성기사 로드맵에 「우레의 방어구」 세트 카드가 나왔음 — 다른 조각은 주술사 전용)
#  조각마다 직업이 다르거나 직업 칸이 있는 조각이 없으면 그대로
try:
    from items_wowf import mask_of as _mask_of
    _byNm = {}
    for ix, line in enumerate(items):
        f = line.split('|')
        # 직업 전용 세트(티어·0.5티어·PvP)는 희귀 이상 — 같은 이름의 고급 템(마술사의 허리띠 4827 ↔ 16685)은 빼고
        if len(f) > 12 and f[4] in ('r', 'e', 'l'):
            _byNm.setdefault(f[12], []).append(ix)
    _sfix = []
    for _snm, _parts, _b, _n, *_x in _sets():
        _ix = [i for p in _parts for i in _byNm.get(p, [])]
        _al = set(items[i].split('|')[10] for i in _ix) - {''}
        if len(_al) != 1:
            continue
        _a = _al.pop()
        for i in _ix:
            f = items[i].split('|')
            if f[10]:
                continue
            m1 = _mask_of(f[3] or '', _a.split(','))
            if m1:
                f[8] = str(m1); f[10] = _a
                items[i] = '|'.join(f)
                _sfix.append(f[0])
    print('세트 조각 착용 직업 물려받음', len(_sfix), ' '.join(_sfix[:30]))
except ImportError as e:
    print('세트 조각 착용 직업 건너뜀', e)
# 퀘스트 보상 바로잡기: forever-tool(블리자드 자료) 퀘스트 보상 목록(data/forg/rewards.jsonl)과 템 출처를 맞춤
#  1) 퀘스트 보상인데 템 출처에 그 퀘스트가 없음 → 퀘스트 출처를 넣고, 「월드 드랍」·「얻는 곳 미공개」 같은 자리표시 출처는 뺌
#     (예: 하이잘 「임무 완수」 케타라스의 사슬매듭 허리띠가 월드 드랍으로만 나와 퀘스트 추천에서 빠지던 것)
#  2) 템 출처 퀘스트의 보상 목록(비어 있지 않음)에 그 템이 없고 다른 퀘스트 보상에 있으면 그 출처를 뺌
#     (예: 청동용군단의 인장 반지가 한 단계 뒤 퀘스트 보상으로 밀려 있던 것)
#  3) 퀘스트 이름이 퀘스트 자료(한글)와 다르면 퀘스트 자료 이름으로 (가라앉은 사원으로 → 아탈학카르 신전으로)
#  호드만 받는 퀘스트·퀘스트 자료에 없는 퀘스트(목록 밖 공용 퀘스트는 됨)는 넣지 않음. 포에버 새 퀘스트는 직업마다 보상이 달라서(희귀 서적)
#  보상 목록에 없다는 것만으로는 빼지 않음
def _qrw_fix(items, srcs):
    rwp = F / 'rewards.jsonl'
    if not rwp.exists() or not (Q / 'quests.jsonl').exists():
        return items, srcs
    QA = {}
    for _l in rd(Q / 'quests.jsonl').splitlines():
        _o = json.loads(_l); QA[_o['id']] = _o
    HQ_ = set(int(x) for x in rd(Q / 'horde-quests.txt').split()) if (Q / 'horde-quests.txt').exists() else set()
    NL_ = set(int(x) for x in rd(Q / 'quests-nolist.txt').split()) if (Q / 'quests-nolist.txt').exists() else set()
    ok_q = lambda q: q not in HQ_ and (q in QA or q in NL_)
    RW_, BY_ = {}, {}
    for _l in rd(rwp).splitlines():
        try: _r = json.loads(_l)
        except Exception: continue
        ids = []
        for _k in ('fx', 'ch'):
            for _x in _r.get(_k) or []:
                ids.append(_x[0])
        if not ids:
            continue
        RW_[_r['id']] = set(ids)
        if ok_q(_r['id']):
            for _i in ids:
                BY_.setdefault(_i, []).append(_r['id'])
    SL = srcs.split('\n')
    qix = {}
    def sq(i):
        f = SL[i].split('~') if 0 <= i < len(SL) else []
        if len(f) < 3 or f[0] != '1': return None
        m = re.search(r'(?:quest=|/quest/)(\d+)', f[2])
        return int(m.group(1)) if m else None
    for i in range(len(SL)):
        q = sq(i)
        if q is not None:
            qix.setdefault(q, i)
    # 3) 이름 맞추기
    nren = 0
    for i in range(len(SL)):
        q = sq(i)
        if q is None or q not in QA: continue
        f = SL[i].split('~'); nm = QA[q].get('n') or ''
        if f[1].startswith('퀘스트 · ') and nm and not lat(nm) and f[1][6:] != nm:
            f[1] = '퀘스트 · ' + nm; SL[i] = '~'.join(f); nren += 1
    ph = lambda i: 0 <= i < len(SL) and (SL[i].startswith('2~월드 드랍') or SL[i].startswith('3~드랍 · 얻는 곳 미공개'))
    nadd = ndel = 0
    for ix, line in enumerate(items):
        f = line.split('|')
        if len(f) < 13 or not f[0].isdigit(): continue
        iid = int(f[0]); S = [int(x) for x in re.split('[;,]', f[7]) if x.isdigit()]
        have = {sq(i) for i in S} - {None}
        alt = [q for q in BY_.get(iid, []) if q not in have]
        # 2) 밀려 있는 출처 빼기
        S2 = []
        for i in S:
            q = sq(i)
            if q is not None and q in RW_ and iid not in RW_[q] and BY_.get(iid):
                ndel += 1; continue
            S2.append(i)
        # 1) 보상 퀘스트 넣기
        for q in alt:
            if q not in qix:
                nm = QA[q]['n'] if q in QA and QA[q].get('n') and not lat(QA[q]['n']) else None
                if not nm: continue
                qix[q] = len(SL); SL.append('1~퀘스트 · %s~wh:quest=%d' % (nm, q))
            S2.append(qix[q]); nadd += 1
        if alt and any(sq(i) is not None for i in S2):
            S2 = [i for i in S2 if not ph(i)]
        if S2 != S:
            f[7] = ';'.join(str(i) for i in dict.fromkeys(S2)); items[ix] = '|'.join(f)
    print('퀘스트 보상 출처: 넣음', nadd, '· 밀린 출처 뺌', ndel, '· 이름 맞춤', nren)
    return items, '\n'.join(SL)
items, srcs = _qrw_fix(items, srcs)
# 출처가 비어 있는 고급 이상 장비 = 월드 드랍(경매장)
_sl = srcs.split('\n')
_wd = None
for ix, line in enumerate(items):
    f = line.split('|')
    if len(f) > 12 and not f[7] and f[4] in ('u', 'r', 'e'):
        if _wd is None:
            _wd = len(_sl); _sl.append('2~월드 드랍~')
        f[7] = str(_wd); items[ix] = '|'.join(f)
srcs = '\n'.join(_sl)

# Method(method.gg) 와우 포에버 자료 — data/guides/method.json (레벨업 보충·1페이즈 레이드 전리품·T1·평판)
_METH = json.loads(rd(ROOT / 'data/guides/method.json')) if (ROOT / 'data/guides/method.json').exists() else {}
# Method 레이드 준비 표가 옛 고전 번호로 링크한 0.5티어 조각 → 이름이 같은 포에버 번호 (data/guides/old-ids.json, tools/raid-fill-ws.py)
if (ROOT / 'data/guides/old-ids.json').exists() and (_METH.get('bis') or {}).get('s'):
    _oid = json.loads(rd(ROOT / 'data/guides/old-ids.json')); _no = 0
    for _v in _METH['bis']['s'].values():
        for _r in (_v.get('r') or []) + (_v.get('rb') or []):
            if isinstance(_r, list) and len(_r) > 1 and str(_r[1]) in _oid: _r[1] = _oid[str(_r[1])]; _no += 1
            if isinstance(_r, list) and len(_r) > 3 and _r[3]: _r[3] = _r[3].replace('Undying Leaf 25개', '우두머리마다 나오는 잎 25개')
    print('Method 표 옛 번호 → 포에버 번호', _no)
# 와우심스 힐러 값 (2026-12-27 「치유량 중점」 단추) — ep.json raw 의 priest/healer 프리셋. 와우심스가 「장비 짜기」용으로 적어 둔 값(힐러 시뮬은 없음). hst = 가속 1%
def _ws_heal():
    p = ROOT / 'data' / 'wowsims' / 'ep.json'
    if not p.exists(): return {}
    raw = json.loads(rd(p)).get('raw', {}).get('priest/healer', {}); o = {}
    for k, n in (('priest/holy', 'Holy Raid Healing'), ('priest/discipline', 'Disc Raid Healing')):
        e = (raw.get(n) or {}).get('ep') or {}
        if e.get('Healing Power'):
            o[k] = {'preset': n, 'w': {'heal': e['Healing Power'], 'int': e['Intellect'], 'spi': e['Spirit'], 'scrit': e['1% Crit'], 'mp5': e['MP5'], 'hst': e['1% Haste']}}
    return o
# 와우헤드 60레벨 비스 표 (2026-12-26) — data/guides/wh-bis.json → D_METH.bis.wh = {특성: {u, d, raid:[[부위, 번호, 등급, 영어(앱에 없는 템만)]], pre:[…]}}
if (ROOT / 'data/guides/wh-bis.json').exists() and _METH.get('bis'):
    _METH['bis']['wh'] = json.loads(rd(ROOT / 'data/guides/wh-bis.json'))['s']
    _oid = json.loads(rd(ROOT / 'data/guides/old-ids.json')) if (ROOT / 'data/guides/old-ids.json').exists() else {}
    for _v in _METH['bis']['wh'].values():
        for _r in (_v.get('pre') or []) + (_v.get('raid') or []): _r[1] = _oid.get(str(_r[1]), _r[1])
    print('와우헤드 비스 표', len(_METH['bis']['wh']), '개 특성')
# 와우심스 능력치 값으로 앱이 고른 레이드 한 벌 (2026-12-27, 와우심스에 레이드 한 벌이 없는 특성만) — tools/sim-calc.py → D_METH.bis.sc
if (ROOT / 'data/guides/sim-calc.json').exists() and _METH.get('bis'):
    _sc = json.loads(rd(ROOT / 'data/guides/sim-calc.json')); _METH['bis']['sc'] = dict(_sc['s'], at=_sc['at'])
# 뒤에 능력치가 무작위로 붙는 템 → 특성마다 무엇이 붙은 걸 구하나 (tools/bis-suffix.py, 2026-12-29)
if (ROOT / 'data/guides/bis-suffix.json').exists() and _METH.get('bis'):
    _sx = json.loads(rd(ROOT / 'data/guides/bis-suffix.json')); _METH['bis']['sx'] = _sx['s']; _METH['bis']['rnd'] = _sx['r']
# 레이드 우두머리·증표·전리품 한글 이름 (12/17 용현 「드랍 출처도 안 나와」 — 영어 우두머리·「Sentinel T1」·영어 증표 이름)
#  data/guides/raid-ko.json(wowf.io 한글 도감 우두머리 페이지) 으로 Method 영어 이름 위에 덮어씀. method.json 은 매주 확인 때 다시 받아도 그대로 둠.
#  raid.r[].n 한글 레이드 이름(+p 인원·loc 위치) · b.n 한글 우두머리(b.en 영어 그대로) · raid.ko {번호: [한글 이름, 아이콘]} (도감 템 목록에 없는 증표·새 템)
#  t1.tok/q 우두머리 한글 · t1.sets[k] = [한글 무리 이름, 직업들, 영어]
def _nkt_used():
    """던전 공략 자료의 드랍 칩에 영어로 남은 몹만 (앱 nkt)"""
    p_ = ROOT / 'data/forg/dungeon-guide.json'
    t = rd(p_) if p_.exists() else ''
    return {k: v for k, v in _nkt().items() if '"' + k.replace('"', '\\"') + '"' in t}
def _mbs():
    p_ = ROOT / 'data/guides/method-boss.json'
    if not p_.exists():
        return {}
    M = json.loads(rd(p_))
    iv = ROOT / 'data/guides/icy-boss.json'   # Method 던전 글이 없는 던전 (2026-12-22)
    if iv.exists():
        M['dg'] = {**(json.loads(rd(iv)).get('dg') or {}), **(M.get('dg') or {})}
    return {'dg': {k: len(v.get('b') or []) for k, v in (M.get('dg') or {}).items()}, 'raid': {k: [b.get('en') for b in v.get('b') or []] for k, v in (M.get('raid') or {}).items()}, 'ro': {k: [x[0] for x in (v.get('ov') or {}).get('o') or []] for k, v in (M.get('raid') or {}).items()}}
# 레이드 전리품 표에 빠진 것 채움(고분 지하 마지막 우두머리들은 Method 표가 아직 거의 비었음) — data/guides/raid-fill.json (tools/raid-fill-ws.py, wowsims)
if (ROOT / 'data/guides/raid-fill.json').exists() and _METH.get('raid'):
    _rf = json.loads(rd(ROOT / 'data/guides/raid-fill.json'))['b']
    _in = {str(x[0]) for r_ in _METH['raid']['r'] for b_ in r_['b'] for x in b_.get('i') or []}
    _nf = 0
    _FS = {'he': '머리', 'ne': '목', 'sh': '어깨', 'ba': '등', 'ch': '가슴', 'wr': '손목', 'ha': '손', 'wa': '허리', 'le': '다리', 'fe': '발', 'fi': '반지', 'tr': '장신구', 'mh': '무기', '1h': '무기', '2h': '무기', 'oh': '보조', 'ho': '보조', 'ra': '원거리'}
    _FA = {'4.1': ' 천', '4.2': ' 가죽', '4.3': ' 사슬', '4.4': ' 판금'}
    _fl = {l_.split('|')[0]: l_.split('|') for l_ in rd(Q / 'items-raid-ws.txt').splitlines() if l_ and l_[0] != '#'}
    for r_ in _METH['raid']['r']:
        for b_ in r_['b']:
            for x_ in _rf.get(b_.get('en')) or []:
                if str(x_[0]) in _in: continue
                g_ = _fl.get(str(x_[0])) or ['', '', '', '']
                b_.setdefault('i', []).append([x_[0], x_[1], (_FS.get(g_[2], '') + (_FA.get(g_[3], '') if g_[2] != 'ba' else '')).strip()]); _nf += 1
            if b_.get('note', '').startswith('Method 가 부위를') and len(b_.get('i') or []) > 5: b_['note'] = 'Method 표가 아직 비어 있어 wowsims 자료로 채웠어요'
    print('레이드 전리품 표 채움', _nf)

# 와우헤드 포에버 레이드 전리품 글의 우두머리별 표로 맞춤 (2026-12-26 용현 「와우헤드 들어가서 한번 다시정리해봐야할듯」) — data/guides/raid-wh.json
#  - 다른 우두머리에 들어가 있던 템은 와우헤드 자리로 옮기고, 빠진 것(지하굴 T1 손·다리 증표 6개 등)은 넣음. 와우헤드에 없는 템은 그대로 둠(마지막 우두머리 표는 와우헤드가 더 짧음)
#  - 한 레이드의 일반 몹 칸에 있는데 와우헤드는 다른 레이드 것으로 적은 템은 뺌
_RWH_NEW = {279034: ['Corrupted Gloves of the Warden', '손 T1 증표', 'w'], 279035: ['Corrupted Gloves of the Sentinel', '손 T1 증표', 's'], 279036: ['Corrupted Gloves of the Harbinger', '손 T1 증표', 'h'],
            279037: ['Corrupted Leggings of the Warden', '다리 T1 증표', 'w'], 279038: ['Corrupted Leggings of the Sentinel', '다리 T1 증표', 's'], 279039: ['Corrupted Leggings of the Harbinger', '다리 T1 증표', 'h'],
            266436: ['Undying Leaf', '재료'], 280603: ['Mossmane Groverunner', '탈것'], 279519: ['Gift of Cenarius', ''], 18291: ['Schematic: Force Reactive Disk', '도안']}
def _raid_whtab():
    p_ = ROOT / 'data/guides/raid-wh.json'; R = _METH.get('raid') or {}
    if not p_.exists() or not R.get('r'): return
    W = json.loads(rd(p_)); nm = nn = nd = 0
    allw = {r_['en']: {int(i_) for L_ in (W['raid'].get(r_['en']) or {}).values() for i_ in L_} for r_ in R['r']}
    for r_ in R['r']:
        T = W['raid'].get(r_['en'])
        if not T: continue
        B = {b_['en']: b_ for b_ in r_['b']}; want = {}
        for en_, L_ in T.items():
            for i_ in L_: want.setdefault(int(i_), []).append(en_)
        pool = {}
        for b_ in r_['b']:
            keep = []
            for x_ in b_.get('i') or []:
                i_ = int(x_[0]); pool.setdefault(i_, x_)
                if i_ in want and b_['en'] not in want[i_]: nm += 1; continue
                if i_ not in want and b_['en'] == 'Raid Trash' and any(i_ in v for k, v in allw.items() if k != r_['en']): nd += 1; continue
                keep.append(x_)
            b_['i'] = keep
        for i_, E in want.items():
            for en_ in E:
                b_ = B.get(en_)
                if not b_ or any(int(x_[0]) == i_ for x_ in b_['i']): continue
                x_ = pool.get(i_) or ([i_] + _RWH_NEW[i_] if i_ in _RWH_NEW else None)
                if not x_: print('  와우헤드 레이드 템인데 이름 모름', i_, en_); continue
                b_['i'].append(list(x_)); nn += i_ not in pool
    R['wh'] = {k: v for k, v in (W.get('u') or {}).items()}
    print('와우헤드 레이드 표로 맞춤: 자리 옮김', nm, '· 넣음', nn, '· 다른 레이드 것 뺌', nd)
_raid_whtab()
def _raid_ko():
    p_ = ROOT / 'data/guides/raid-ko.json'
    R = _METH.get('raid') or {}
    if not p_.exists() or not R.get('r'):
        return
    K = json.loads(rd(p_))
    BK = sorted((K.get('boss') or {}).items(), key=lambda x: -len(x[0]))
    IK = {k.lower(): v for k, v in (K.get('item') or {}).items()}
    def bko(s):
        s = str(s or '')
        for en, ko in BK:
            if s.startswith(en):
                return ko + s[len(en):]
        return s
    bag = {}
    if (Q / 'item-bag.txt').exists():
        for l_ in rd(Q / 'item-bag.txt').splitlines():
            f_ = l_.split('|')
            if f_[0].isdigit() and len(f_) > 1:
                bag[int(f_[0])] = (f_[1], f_[5] if len(f_) > 5 else '')
    KO = {}; nb = 0
    for r in R['r']:
        x = (K.get('raid') or {}).get(r.get('en')) or {}
        if x.get('ko'): r['n'] = x['ko']
        for k_ in ('p', 'loc'):
            if x.get(k_): r[k_] = x[k_]
        for b in r.get('b') or []:
            n0 = b.get('n'); b['n'] = bko(n0); nb += b['n'] != n0
            for it in b.get('i') or []:
                i_ = int(it[0]); g_ = bag.get(i_)
                if g_ and re.search('[가-힣]', g_[0]):
                    KO[i_] = [g_[0], g_[1]]
                elif IK.get(str(it[1]).lower()):
                    KO[i_] = [IK[str(it[1]).lower()], '']
    # 게임 가방 자료·도감에 없는 것은 와우헤드 포에버 한국어 툴팁 이름·아이콘 (tools/raid-item-wh.py) — 확률도 표에 없던 것만 보탬
    wk = gk = 0
    inn = {int(x_[0]) for r_ in R['r'] for b_ in r_['b'] for x_ in b_.get('i') or []}
    # 게임 캐시의 공식 한글 이름 (data/qdb/raid-item-ko.txt, 2026-12-26) — 우리가 옮긴 이름·도감 이름보다 먼저
    if (Q / 'raid-item-ko.txt').exists():
        for l_ in rd(Q / 'raid-item-ko.txt').splitlines():
            f_ = l_.split('|')
            if len(f_) == 2 and f_[0].isdigit() and int(f_[0]) in inn and re.search('[가-힣]', f_[1]):
                i_ = int(f_[0]); gk += i_ not in KO; KO[i_] = [f_[1], (KO.get(i_) or ['', ''])[1]]
    if (Q / 'raid-item-wh.txt').exists():
        for l_ in rd(Q / 'raid-item-wh.txt').splitlines():
            f_ = l_.split('|')
            if len(f_) != 5 or not f_[0].isdigit() or int(f_[0]) not in inn: continue
            i_ = int(f_[0])
            if i_ not in KO and f_[1]: KO[i_] = [f_[1], f_[2]]; wk += 1
            elif i_ in KO and not KO[i_][1] and f_[2]: KO[i_][1] = f_[2]
            elif i_ not in KO and f_[2]: KO[i_] = ['', f_[2]]
            if f_[3] and str(i_) not in (R.get('dr') or {}): R.setdefault('dr', {})[str(i_)] = [float(f_[3]), '', '']
    R['ko'] = KO
    T = _METH.get('t1') or {}
    for t in T.get('tok') or []:
        if len(t) > 1: t[1] = bko(t[1])
    # 손·다리 증표: Method 표에 번호가 비어 있음 → 게임 가방 자료의 같은 줄 번호(감시관·파수꾼·선구자 순, 「타락한 … 장갑/다리보호구」)로 채움
    _TN = {'손': (279034, '장갑'), '다리': (279037, '다리보호구')}
    # Method 표에 우두머리가 비어 있던 손·다리: 심스 자료(wowsims 포에버)의 T1 조각 36개가 모두 같은 곳 — 손 라부스(259905)·다리 Cache of the Warden, 둘 다 지하굴. 와우로그 상위권도 이미 끼고 있음(12/23)
    _TB = {'손': '라부스와 달리사 (지하굴)', '다리': '소냐 다크할로우 (지하굴)'}   # 다리: 심스의 Cache of the Warden(소냐를 잡으면 나오는 상자) = 와우헤드 12/21 글의 소냐 다크할로우
    for q in T.get('q') or []:
        if len(q) > 2: q[2] = bko(q[2]) or _TB.get(q[0], '')
        if len(q) > 3 and not q[3] and q[0] in _TN:
            b0, w_ = _TN[q[0]]; ids = {'w': b0, 's': b0 + 1, 'h': b0 + 2}
            if all(w_ in (bag.get(i_) or ('',))[0] for i_ in ids.values()):
                q[3] = ids
        for i_ in (q[3].values() if len(q) > 3 and isinstance(q[3], dict) else []):
            g_ = bag.get(int(i_))
            if g_ and re.search('[가-힣]', g_[0]): KO[int(i_)] = [g_[0], g_[1]]
    G = K.get('grp') or {}
    # 「증표는 직업 묶음마다 달라요 — Warden(…)」 같은 안내 줄도 한글 묶음 이름으로 (영어는 괄호)
    T['rule'] = [re.sub(r'\b(%s)\(' % '|'.join(map(re.escape, G)), lambda m: G[m.group(1)] + '(', str(x)) if G else x for x in (T.get('rule') or [])]
    for v in (T.get('sets') or {}).values():
        if v and v[0] in G:
            v.append(v[0]); v[0] = G[v[0]]
    print('레이드 한글 이름: 우두머리', nb, '· 템', len(KO), '· 게임 캐시로 새로', gk, '· 와우헤드 툴팁', wk)
_raid_ko()
def _meth_src(items, srcs):
    """Method에서 얻는 곳을 확인한 템: 「얻는 곳 미공개」·「월드 드랍」 자리표시 출처를 Method 출처로 바꿔요."""
    MS = {int(k): v for k, v in (_METH.get('src') or {}).items() if k.isdigit()}
    if not MS:
        return items, srcs
    SL = srcs.split('\n'); ix_ = {s: i for i, s in enumerate(SL)}
    ph = lambda s: s.startswith('2~월드 드랍') or s.startswith('3~드랍 · 얻는 곳 미공개')
    n = 0
    for k, line in enumerate(items):
        f = line.split('|')
        if len(f) < 13 or not f[0].isdigit() or int(f[0]) not in MS:
            continue
        S = [int(x) for x in re.split('[;,]', f[7]) if x.isdigit()]
        keep = [i for i in S if 0 <= i < len(SL) and not ph(SL[i])]
        for s_ in MS[int(f[0])]:
            if s_ not in ix_:
                ix_[s_] = len(SL); SL.append(s_)
            keep.append(ix_[s_])
        keep = list(dict.fromkeys(keep))
        if keep != S:
            f[7] = ';'.join(map(str, keep)); items[k] = '|'.join(f); n += 1
    print('Method 출처 바로잡음', n)
    return items, '\n'.join(SL)
items, srcs = _meth_src(items, srcs)

# 🐉 레이드 우두머리 출처 (12/17 용현 「장비에도 레이드템 어디서 얻는지 정확하게」)
#  forg 자료는 하이잘 정상·지하굴 템 출처를 몹 번호만 줌 → 앱엔 「이름 모르는 몹 (번호 249790) 처치」로 나왔음. 오닉시아 템 몇 개는 「월드 드랍」,
#  에스칸다르의 오른발톱은 포에버에 없는 「마그마다르 (화산 심장부)」 뿐이라 추천에서 빠져 있었음.
#  ① Method 레이드 표(우두머리 한글)의 템으로 몹 번호 → 우두머리를 정해(번호마다 가장 많이 맞는 우두머리) 그 출처 줄을 「드랍 · 우두머리 (레이드)」 + 레이드 표시(r)로 바꿈
#     — 같은 번호를 쓰는 표 밖 템(하이잘 16개 등)도 같이 바로잡힘
#  ② 표에 있는 템은 우두머리 줄을 맨 앞에 넣고, 몹 드랍·월드 드랍 줄(자리표시·포에버에 없는 레이드·같은 우두머리 옛 줄)은 뺌 — 퀘스트·상인·제작 출처는 그대로
def _raid_src(items, srcs):
    R = _METH.get('raid') or {}
    W = {}
    for r in R.get('r') or []:
        for b in r.get('b') or []:
            for x in b.get('i') or []:
                if str(x[0]).isdigit():
                    l_ = '3~드랍 · %s (%s)~~r' % (b.get('n'), r.get('n'))
                    if l_ not in W.setdefault(int(x[0]), []):
                        W[int(x[0])].append(l_)
    if not W:
        return items, srcs
    SL = srcs.split('\n')
    unk = re.compile(r'^3~드랍 · 이름 모르는 몹 \(번호 (\d+)\)')
    cnt = {}
    for line in items:
        f = line.split('|')
        if len(f) < 8 or not f[0].isdigit() or int(f[0]) not in W or len(W[int(f[0])]) != 1:
            continue
        for x in re.split('[;,]', f[7]):
            m = unk.match(SL[int(x)]) if x.isdigit() and int(x) < len(SL) else None
            if m:
                cnt.setdefault(m.group(1), {}).setdefault(W[int(f[0])][0], 0)
                cnt[m.group(1)][W[int(f[0])][0]] += 1
    n1 = 0
    for i, l_ in enumerate(SL):
        m = unk.match(l_)
        if m and m.group(1) in cnt:
            SL[i] = max(cnt[m.group(1)].items(), key=lambda kv: kv[1])[0]; n1 += 1
    ix_ = {}
    for i, l_ in enumerate(SL):
        ix_.setdefault(l_, i)
    # 표의 템은 몹 드랍(3)·월드 드랍(2) 줄을 모두 우두머리 줄로 바꿈 — 남은 몹 줄은 자리표시이거나 포에버에 없는 레이드(마그마다르 등)·같은 우두머리 옛 줄(「드랍 · 오닉시아」)뿐
    def drop(l_):
        return l_.split('~')[0] in ('2', '3')
    n2 = 0
    for k, line in enumerate(items):
        f = line.split('|')
        if len(f) < 8 or not f[0].isdigit() or int(f[0]) not in W:
            continue
        S = [int(x) for x in re.split('[;,]', f[7]) if x.isdigit()]
        want = W[int(f[0])]
        keep = []
        for l_ in want:
            if l_ not in ix_:
                ix_[l_] = len(SL); SL.append(l_)
            keep.append(ix_[l_])
        keep += [i for i in S if 0 <= i < len(SL) and SL[i] not in want and not drop(SL[i])]
        keep = list(dict.fromkeys(keep))
        if keep != S:
            f[7] = ';'.join(map(str, keep)); items[k] = '|'.join(f); n2 += 1
    print('레이드 우두머리 출처: 몹 번호 줄', n1, '· 템', n2)
    return items, '\n'.join(SL)
# Wowhead 포에버 레이드 템 (12/21 용현 「드랍테이블도 와우헤드나 이런거찾아서」·「장비창도 … 연동이 잘되게」)
#  forg·wowf.io·게임 캐시 어디에도 없던 레이드 템 169개(새 템·바뀐 번호) → 연동으로 끼면 장비창에서 빈칸, 레이드 템 칸에선 「능력치 몰라요」였음
#  data/qdb/items-raid-wh.txt (wowf-method/tools/wh_raid_items.py ← raw/raid-wh.txt, Wowhead 템 페이지) 줄로 채움
#  - 출처 칸은 비워 두면 바로 아래 _raid_src 가 「드랍 · 우두머리 (레이드)」로 채움
#  - 한글 이름·아이콘: 레이드 한글 표(raid.ko — 게임 가방 자료·wowf.io) → item-ko.txt → 없으면 영어, 아이콘 없으면 부위의 흔한 아이콘
#  - 이미 도감에 있는 템은 능력치에 없던 키(숙련·주문 관통·무기 막기 등)만 더함. 12/15 핫픽스 전 사본(끝 칸 old)은 안 씀
def _raid_wh(items):
    p_ = Q / 'items-raid-wh.txt'
    if not p_.exists():
        return items
    RK_ = (_METH.get('raid') or {}).get('ko') or {}
    pos = {int(l.split('|', 1)[0]): k for k, l in enumerate(items) if l.split('|', 1)[0].isdigit()}
    na = nk = 0
    # 와우로그 상위권이 끼는데 앱에 없던 템(고분 지하 마지막 우두머리들·0.5티어 조각)도 같은 모양으로 — tools/raid-fill-ws.py (2026-12-23)
    p2_ = Q / 'items-raid-ws.txt'
    icd_ = {}
    for l_ in items:
        g_ = l_.split('|')
        if len(g_) > 13 and g_[13] and g_[4] == 'e':
            icd_.setdefault((g_[2], g_[3]), {}).setdefault(g_[13], 0); icd_[(g_[2], g_[3])][g_[13]] += 1
    p3_ = Q / 'items-bis-add.txt'   # 비스 표에 나오는데 어디에도 없던 템 (2026-12-29)
    WK_ = {x[0]: x for x in (l.split('|') for l in rd(Q / 'raid-item-wh.txt').splitlines()) if len(x) == 5 and x[0].isdigit()} if (Q / 'raid-item-wh.txt').exists() else {}   # 와우헤드 툴팁의 한글 이름·아이콘
    for l_ in rd(p_).splitlines() + (rd(p2_).splitlines() if p2_.exists() else []) + (rd(p3_).splitlines() if p3_.exists() else []):
        if not l_ or l_.startswith('#'):
            continue
        f = l_.split('|')
        if len(f) > 13 and f[0] in WK_:
            if WK_[f[0]][1] and lat(f[12]): f[12] = WK_[f[0]][1]
            if not f[13]: f[13] = WK_[f[0]][2]
        if len(f) > 13 and not f[5] and _rwt().get(int(f[0])):   # 능력치가 안 나와 있던 템의 툴팁이 들어오면 저절로 채움
            f[5] = ' '.join('%s%g' % (a_, v_) for a_, v_ in dict(parse_stats(_rwt()[int(f[0])]['lines'])).items() if v_)
        if len(f) > 13 and not f[13] and icd_.get((f[2], f[3])):
            f[13] = max(icd_[(f[2], f[3])].items(), key=lambda z: z[1])[0]
        got = f[14] if len(f) > 14 else ''
        f = f[:14]
        i_ = int(f[0])
        if i_ in pos:
            if got == 'old':
                continue
            g = items[pos[i_]].split('|')
            cur = dict(re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', g[5]))
            add = [(k, v) for k, v in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5]) if k not in cur and k in ('exp', 'spen', 'parry', 'dodge', 'blockp', 'hpr')]
            if add:
                g[5] = (g[5] + ' ' if g[5] else '') + ' '.join(k + v for k, v in add); items[pos[i_]] = '|'.join(g); nk += 1
            continue
        k_ = RK_.get(i_) or RK_.get(str(i_))
        if k_ and k_[0] and not lat(k_[0]):
            f[12] = k_[0]
        elif ko.get(i_) and not lat(ko[i_]):
            f[12] = ko[i_]
        if k_ and len(k_) > 1 and k_[1]:
            f[13] = k_[1]
        items.append('|'.join(f)); na += 1
    print('Wowhead 레이드 템: 새로 넣음', na, '· 빠진 능력치 키 보탬', nk)
    return items
items = _raid_wh(items)
def _raid_nm(items):
    """도감에 영어 이름으로 남은 레이드 템 → 공식 한글 이름 · 아이콘이 비었으면 채움"""
    RK_ = (_METH.get('raid') or {}).get('ko') or {}; n = m = 0
    GK_ = dict(l_.split('|')[:2] for l_ in rd(Q / 'raid-item-ko.txt').splitlines() if l_[:1].isdigit() and l_.count('|') >= 1)
    for k, l in enumerate(items):
        f = l.split('|')
        if len(f) < 14 or not f[0].isdigit(): continue
        x = RK_.get(int(f[0])) or RK_.get(f[0]) or ([GK_[f[0]], ''] if f[0] in GK_ else None)   # 레이드 표에 없는 템도 게임 안 한글 이름(raid-item-ko.txt)이 있으면
        if not x: continue
        if x[0] and lat(f[12]): f[12] = x[0]; n += 1
        if len(x) > 1 and x[1] and not f[13]: f[13] = x[1]; m += 1
        items[k] = '|'.join(f)
    # 효과 글이 있는 레이드 템은 「효과」 표시(1) — _efft 가 글을, _effst 가 점수 재료를 만듦 · 표의 템 레벨
    from items_wowf import special_lines
    T_ = _rwt(); e = 0
    for k, l in enumerate(items):
        f = l.split('|')
        if len(f) < 14 or not f[0].isdigit() or int(f[0]) not in T_: continue
        if f[6] != '1' and special_lines(T_[int(f[0])]['lines']): f[6] = '1'; e += 1; items[k] = '|'.join(f)
        # 조건 없는 착용 효과(첫 문장)인데 앱 능력치에 아예 없던 것만 보탬 — 뒤 문장 「설원 지역에서는 2배」 때문에 통째로 빠져 있던 것(설원질주자 주문력 21 · 지독한 한기의 다리보호대 치명타 1%)
        cur = dict(re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5])); one = []
        for t in T_[int(f[0])]['lines']:
            h = re.split(r'(?<=다)\.\s*', t)[0] + '.'
            if t.startswith('착용 효과: ') and t.count('다.') > 1 and not re.search('지역|미만|에 대한|시전 시|적중 시|때마다|보조 장비|동안', h): one.append(h.replace('모든 마법 주문 및 효과의 공격력과 치유량이', '마법 주문 및 효과로 입히는 피해와 치유량이'))
        add = [(a_, v_) for a_, v_ in dict(parse_stats(one)).items() if v_ and a_ not in cur and not (a_ in ('scrit', 'shit')) and not (a_ in ('sp', 'heal') and ('sp' in cur or 'heal' in cur))] if one else []
        if add:
            f[5] = (f[5] + ' ' if f[5] else '') + ' '.join('%s%g' % (a_, v_) for a_, v_ in add); items[k] = '|'.join(f); print('  능력치 보탬', f[0], f[12], add)
    # 늘 붙는 주문력·치유량·전투력이 툴팁과 다르면 툴팁(Wowhead, raid-item-wh.py) 값으로 — wowsims 가 「5초 안 움직이면 2배」를 옛 값으로 늘 켜 둔 다리싸개(278970) 등
    for k, l in enumerate(items):
        f = l.split('|')
        if len(f) < 14 or not f[0].isdigit() or int(f[0]) not in T_: continue
        base = dict(parse_stats([re.split(r'(?<=다)\.\s*', t)[0].replace('만큼, 공격력이', '만큼, 주문 공격력이') + '.' for t in T_[int(f[0])]['lines'] if t.startswith('착용 효과: ') and not re.search('지역에서|에 대한|미만인|초 동안|적중 시|시전 시|확률로|때마다', re.split(r'(?<=다)\.\s*', t)[0])]))
        for a_ in ('sp', 'heal', 'ap'):
            m = re.search(r'(^|\s)%s(-?[\d.]+)(?=\s|$)' % a_, f[5])
            if m and base.get(a_) and abs(float(m.group(2)) - base[a_]) > .6:
                print('  툴팁 값으로', f[0], f[12], a_, m.group(2), '→', '%g' % base[a_]); f[5] = f[5][:m.start()] + m.group(1) + a_ + '%g' % base[a_] + f[5][m.end():]; items[k] = '|'.join(f)
    # 템 레벨은 레이드 템만 — 앱은 「템 레벨이 있는 템을 끼면 레이드 단계」로 봄(bsPick). 12/29부터 툴팁을 던전 템까지 받아서 나눔
    if _METH.get('raid'):
        RP_ = {l.split('|', 1)[0] for l in items if l.count('|') > 9 and l.split('|')[9] in ('hyjal-summit', 'barrow-deeps', 'onyxias-lair')} | {str(x_[0]) for r_ in _METH['raid'].get('r') or [] for b_ in r_['b'] for x_ in b_.get('i') or []}
        _METH['raid']['il'] = {str(i_): o_['il'] for i_, o_ in T_.items() if o_['il'] > 1 and str(i_) in RP_}
        il_ = (json.loads(rd(ROOT / 'data/guides/bis-suffix.json')).get('il') or {}) if (ROOT / 'data/guides/bis-suffix.json').exists() else {}
        k0 = len(_METH['raid']['il'])
        for i_, v_ in il_.items():
            if i_ in RP_: _METH['raid']['il'].setdefault(i_, v_)
        print('레이드 템 레벨', k0, '· 와우심스로 보탬', len(_METH['raid']['il']) - k0)
    # 조건이 붙은 착용 효과(지역·밤낮·종족·생명력 …) = 점수에는 안 들어가지만 드랍 표에 글로 보여 줌 — 점수 재료(D_EFFT)와 따로 둠
    if _METH.get('raid'):
        X_ = {}
        for i_, o_ in T_.items():
            sp_ = set(special_lines(o_['lines']))
            L_ = [t for t in o_['lines'] if t.startswith('착용 효과: ') and t.strip() not in sp_ and re.search(r'지역에서|시간 동안|에 대한|보조 장비의|미만인|효과가 \d배|계절|때마다|물속', t)]
            if L_: X_[str(i_)] = '\n'.join(L_)
        _METH['raid']['fx'] = X_; print('레이드 템 조건부 효과 글', len(X_))
    print('레이드 템 영어 이름 → 한글', n, '· 아이콘 채움', m, '· 효과 표시', e)
    return items
items = _raid_nm(items)
# Wowhead 포에버 템 능력치로 다시 맞추기 (12/21 용현 「아이템 데이터베이스를 와우헤드로 다시갱신」)
#  data/qdb/items-wh.txt (app/wh_items.py ← data/qdb/wh-items-raw.tsv, Wowhead 템 XML) — 55레벨 이상 희귀·영웅 중 애드온·핫픽스·레이드 Wowhead 자료가 없던 템
#  - 능력치 칸을 Wowhead 값으로 바꿈. Wowhead 에 주 능력치·효과가 하나도 없는데 앱엔 있으면 바꾸지 않음(옛 사본 — 하이잘 세트 9/28 사본이 방어도만 있음)
#  - Wowhead 가 모르는 앱 키(툴팁 전용 hcrit·kc* 등)는 그대로 둠 · 효과 표시(1)는 둘 중 하나라도 있으면 · 등급은 Wowhead · 요구 레벨·이름·아이콘·출처는 그대로
_WHK = set('str agi sta int spi bar bare armor mp5 hpr block dps shit scrit hit crit sp heal fire frost shadow arcane nature holy def ap rap fap exp spen dodge parry blockp'.split())
_WHP = ('str', 'agi', 'sta', 'int', 'spi', 'sp', 'heal', 'ap', 'hit', 'crit', 'def', 'mp5', 'dps')
def _wh_items(items):
    p_ = Q / 'items-wh.txt'
    if not p_.exists():
        return items
    W_ = {}
    for l_ in rd(p_).splitlines():
        if l_ and not l_.startswith('#'):
            g = l_.split('|')
            W_[int(g[0])] = g
    nf = ns = nq = 0
    for k, l_ in enumerate(items):
        f = l_.split('|')
        if len(f) < 13 or not f[0].isdigit() or int(f[0]) not in W_:
            continue
        g = W_[int(f[0])]
        new = dict((a, float(b)) for a, b in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', g[3]))
        cur = dict((a, float(b)) for a, b in re.findall(r'(?:^|\s)(mp5|[a-z]+)(-?[\d.]+)(?=\s|$)', f[5]))
        if not any(new.get(x) for x in _WHP) and any(cur.get(x) for x in _WHP):
            ns += 1
            continue
        out = dict(new)
        for a, b in cur.items():
            if a not in _WHK:
                out[a] = b
        if out != cur:
            f[5] = ' '.join('%s%s' % (a, '%g' % b) for a, b in out.items())
            nf += 1
        if g[4] == '1':
            f[6] = '1'
        if g[2] and g[2] in 'pcurel' and f[4] in 'pcurel' and f[4] != g[2]:
            f[4] = g[2]; nq += 1
        items[k] = '|'.join(f)
    print('Wowhead 능력치로 고침', nf, '· 옛 사본이라 둠', ns, '· 등급', nq, '/', len(W_))
    return items
items = _wh_items(items)
# 조건이 붙은 효과를 늘 붙는 능력치로 센 것 · 빠뜨린 것 (2026-12-23, 게임 툴팁·게임이 돌려준 능력치·wowsims 셋을 견줘 다른 7개)
#   「원혼 지역에서 5초당 마나」「숲과 초원 지역에서…」「임프의 마나」「기계 대상 전투력」「성전사의 문장으로 오르는 전투력」 → 뺌 · 고요한 수면의 성큼장화 치명타 1%(물에서는 2배) → 넣음
_STX = {18472: {'mp5': 0}, 279892: {'mp5': 0}, 18354: {'mp5': 0}, 7506: {'ap': 0}, 275700: {'ap': 0}, 23203: {'ap': 0}, 278930: {'crit': 1}}
_nx = 0
for _i, _l in enumerate(items):
    _f = _l.split('|')
    _x = _STX.get(int(_f[0])) if _f[0].isdigit() else None
    if _x and len(_f) > 5:
        _q = [z for z in _f[5].split() if re.match(r'[a-z]+', z).group(0) not in {**_x, **({'mp': 0} if 'mp5' in _x else {})}]
        _f[5] = ' '.join(_q + ['%s%g' % kv for kv in _x.items() if kv[1]]); items[_i] = '|'.join(_f); _nx += 1
print('조건 효과 바로잡음', _nx)
items, srcs = _raid_src(items, srcs)
def _bis_src(items, srcs):
    """items-bis-add.txt 의 얻는 곳(@글 · =번호) → 출처 번호"""
    SL = srcs.split('\n'); by = {l.split('|', 1)[0]: l.split('|')[7] for l in items if l.count('|') > 7}
    for k, l in enumerate(items):
        f = l.split('|')
        if len(f) < 8 or f[7][:1] not in ('@', '='): continue
        if f[7][0] == '=': f[7] = by.get(f[7][1:], '')
        else:
            if f[7][1:] not in SL: SL.append(f[7][1:])
            f[7] = str(SL.index(f[7][1:]))
        items[k] = '|'.join(f)
    return items, '\n'.join(SL)
items, srcs = _bis_src(items, srcs)

# 🛡 레이드 준비 「BiS」 표 한글로 (12/17 장비 탭 다시 점검 — 「Blackmaw Hold · Blackmaw Behemoth」, 퀘스트 「In Dreams」, 「Virtuous Robe」처럼 영어로 남아 있었음)
#  ① 퀘스트 「영어 이름」 → 그 템을 주는 퀘스트의 한글 이름: 템 출처 「퀘스트 · 이름」, 퀘스트 번호(출처 주소 /quest/번호 · item-equip.txt 끝 칸 · dungeon-quest-rewards.txt) → quests.jsonl
#     얼라이언스 도감(quests.jsonl)에 있는 이름이 딱 하나일 때만 바꿈 — 여럿이거나 없으면 영어 그대로(지어내지 않음)
#  ② 영어 던전·우두머리 이름 → dungeons-new.txt(D줄)·dungeons-wowf.txt(B줄)·npc-en-ko.txt
#  ③ 도감에 없는 BiS 템 이름은 item-en-ko.txt로 bis.ko 채움
def _bis_ko(items, srcs):
    B = _METH.get('bis') or {}
    if not B.get('s'):
        return
    SL = srcs.split('\n')
    QN = {}
    for l_ in rd(Q / 'quests.jsonl').splitlines():
        try:
            d = json.loads(l_)
        except Exception:
            continue
        QN[d.get('id')] = d.get('n')
    IQ = {}
    for l_ in rd(Q / 'item-equip.txt').splitlines():
        f = l_.split('|')
        if f and f[0].isdigit() and len(f) > 5:
            IQ.setdefault(int(f[0]), set()).update(int(x) for x in f[5].split(',') if x.isdigit())
    for l_ in rd(Q / 'dungeon-quest-rewards.txt').splitlines():
        f = l_.split('|')
        if len(f) > 2 and f[0].isdigit():
            for x in f[2].split(','):
                if x.isdigit():
                    IQ.setdefault(int(x), set()).add(int(f[0]))
    ISRC = {}
    for line in items:
        f = line.split('|')
        if len(f) > 7 and f[0].isdigit():
            ISRC[int(f[0])] = [SL[int(x)] for x in re.split('[;,]', f[7]) if x.isdigit() and int(x) < len(SL)]
    def qko(iid):
        ids, nm = set(IQ.get(iid, ())), set()
        for l_ in ISRC.get(iid, []):
            k_, lab, href = (l_.split('~') + ['', ''])[:3]
            if k_ != '1':
                continue
            m = re.search(r'/quest/(\d+)', href)
            if m:
                ids.add(int(m.group(1)))
            elif lab.startswith('퀘스트 · '):
                nm.add(lab[len('퀘스트 · '):])
        # 템을 주는 퀘스트가 여럿이면(얼라·호드 따로 등) 어느 것인지 몰라 안 바꿈
        if len(ids) == 1:
            return QN.get(next(iter(ids)))
        return nm.pop() if not ids and len(nm) == 1 else None
    EN = {}
    for l_ in rd(Q / 'dungeons-new.txt').splitlines():
        f = l_.split('|')
        if len(f) > 3 and f[0] == 'D' and f[3]:
            EN[f[3]] = f[2]
    for l_ in rd(Q / 'dungeons-wowf.txt').splitlines():
        f = l_.split('|')
        if len(f) > 4 and f[0] == 'B' and f[4]:
            EN.setdefault(f[4], f[3])
    for l_ in rd(Q / 'npc-en-ko.txt').splitlines():
        if '|' in l_:
            e, k = l_.split('|', 1)
            EN.setdefault(re.sub(r'\s*\([^)]*\)$', '', e).strip(), k.strip())
    IK = {}
    for _fn in ('item-en-ko.txt', 'item-en-ko2.txt'):
        if (Q / _fn).exists():
            for l_ in rd(Q / _fn).splitlines():
                if '|' in l_:
                    e, k = l_.split('|', 1)
                    IK.setdefault(e.strip().lower(), k.strip())
    have = {int(l_.split('|', 1)[0]) for l_ in items if l_.split('|', 1)[0].isdigit()}
    KO = B.setdefault('ko', {})
    nq = nd = ni = 0; left = set()
    # Method 정기 주술사 표의 장신구 번호 18465는 도적 퀘스트(가로나…) 보상이라 주술사는 못 받음 — 표에 적힌 「Frost Shock and You」(퀘스트 7505)의 보상은 18471 (item-equip.txt)
    for k_, a, b in (('shaman/elemental-combat', 18465, 18471),):
        for r in (B['s'].get(k_) or {}).get('r') or []:
            if r[1] == a and 'Frost Shock' in str(r[3]) and b in IQ and 7505 in IQ[b]:
                r[1] = b
    QRX = re.compile(r'퀘스트 「([^」]*[A-Za-z][^」]*)」')
    # 같은 영어 퀘스트 이름이 다른 줄에서 한글로 정해졌으면 그 이름을 씀(템 출처가 퀘스트가 아닌 줄용 — 예: 「Work Well Done」 = 임무 완수)
    QE = {}
    for E in B['s'].values():
        for r in (E.get('r') or []) + (E.get('rb') or []):
            m = QRX.search(r[3]) if len(r) > 3 and isinstance(r[3], str) else None
            k_ = qko(int(r[1])) if m and str(r[1]).isdigit() else None
            if k_:
                QE.setdefault(m.group(1), set()).add(k_)
    QE = {e: v.pop() for e, v in QE.items() if len(v) == 1}
    # 같은 템을 얼라·호드 퀘스트가 둘 다 주는 경우(검은바위 첨탑 상층) — 퀘스트 번호로 직접: 5102 얼라 「General Drakkisath's Demise」, 4974 호드 「For The Horde!」(호드 도감엔 한글 없음 → 영어 그대로)
    for e, q in (("General Drakkisath's Demise", 5102),):
        if QN.get(q):
            QE[e] = QN[q]
    for E in B['s'].values():
        for r in (E.get('r') or []) + (E.get('rb') or []):
            if len(r) < 4 or not isinstance(r[3], str):
                continue
            t = r[3]
            m = QRX.search(t)
            if m:
                k_ = (qko(int(r[1])) if str(r[1]).isdigit() else None) or QE.get(m.group(1))
                if k_:
                    t = t.replace(m.group(0), '퀘스트 「%s」' % k_); nq += 1
            parts = t.split(' · ')
            for j, p_ in enumerate(parts):
                if p_ in EN:
                    parts[j] = EN[p_]; nd += 1
            t = ' · '.join(parts)
            r[3] = t
            if re.search(r'[A-Za-z]{3,}', re.sub(r'PvP|T0\.5|Method', '', t)):
                left.add(t)
            if str(r[1]).isdigit() and int(r[1]) not in have and str(r[1]) not in KO and isinstance(r[2], str) and IK.get(r[2].lower()):
                KO[str(r[1])] = IK[r[2].lower()]; ni += 1
    print('레이드 준비 BiS 한글: 퀘스트', nq, '· 던전·우두머리', nd, '· 템 이름', ni, '· 영어 남음', len(left), sorted(left)[:6])
_bis_ko(items, srcs)

# 영어 이름만 있고 퀘스트 번호가 없는 퀘스트 출처 — 손 번역표(_qenko, 아래) 뒤에도 영어로 남은 것만(예: 「For All To See」 = 호드 오닉시아 머리 퀘스트) → 그 템을 주는 얼라이언스 퀘스트가 하나면 그 한글 이름·번호로 (예: 용사냥꾼의 인장 = 「대축제」)
def _src_qko(items, srcs):
    SL = srcs.split('\n')
    QN = {}
    for l_ in rd(Q / 'quests.jsonl').splitlines():
        try:
            d = json.loads(l_)
        except Exception:
            continue
        QN[d.get('id')] = d.get('n')
    IQ = {}
    for l_ in rd(Q / 'item-equip.txt').splitlines():
        f = l_.split('|')
        if f and f[0].isdigit() and len(f) > 5:
            IQ.setdefault(int(f[0]), set()).update(int(x) for x in f[5].split(',') if x.isdigit())
    bad = {i for i, l_ in enumerate(SL) if l_.startswith('1~퀘스트 · ') and re.search(r'[A-Za-z]{3,}', l_.split('~')[1]) and not re.search(r'quest[=/]\d', l_)}
    ix_ = {l_: i for i, l_ in enumerate(SL)}
    n = 0; ex = []
    for k, line in enumerate(items):
        f = line.split('|')
        if len(f) < 8 or not f[0].isdigit():
            continue
        S = [int(x) for x in re.split('[;,]', f[7]) if x.isdigit()]
        if not any(i in bad for i in S):
            continue
        al = sorted(q for q in IQ.get(int(f[0]), ()) if QN.get(q))
        if len(al) != 1:
            continue
        S2 = []
        for i in S:
            if i in bad:
                fl = (SL[i].split('~') + ['', '', ''])[3]
                l_ = '1~퀘스트 · %s~wh:quest=%d~%s' % (QN[al[0]], al[0], fl)
                if l_ not in ix_:
                    ix_[l_] = len(SL); SL.append(l_)
                ex.append('%s %s→%s' % (f[0], SL[i].split('~')[1][6:], QN[al[0]]))
                i = ix_[l_]
            S2.append(i)
        f[7] = ';'.join(map(str, dict.fromkeys(S2))); items[k] = '|'.join(f); n += 1
    print('영어 퀘스트 출처 → 얼라이언스 한글 퀘스트:', n, ex)
    return items, '\n'.join(SL)

# 전문기술 표의 영어 아이템·제작 이름을 한글로 (QuestieDB 아이템 영→한, 마법부여는 규칙으로)
def wy_names():
    p = ROOT / 'data' / 'wythic' / 'profs.json'
    return json.loads(rd(p)).get('n', {}) if p.exists() else {}
WYN = wy_names()

def prof_ko(txt):
    M = {}
    for _fn in ('item-en-ko.txt', 'item-en-ko2.txt'):
        pth = Q / _fn
        if pth.exists():
            for l in rd(pth).splitlines():
                if '|' in l:
                    en, ko_ = l.split('|', 1)
                    M.setdefault(en, ko_)
    wp = Q / 'items-wowf.jsonl'
    if wp.exists():
        for l in rd(wp).splitlines():
            if not l:
                continue
            o = json.loads(l)
            L_ = o.get('lines') or []
            if o.get('nm') and '영어 이름' in L_:
                k = L_.index('영어 이름')
                if k + 1 < len(L_) and not lat(o['nm']):
                    M.setdefault(L_[k + 1], o['nm'])
    # wythic 전문기술 자료의 한글 이름 (포에버 새 제작법·재료)
    for en_, v_ in WYN.items():
        if v_[0] and v_[2] == en_:
            M.setdefault(en_, v_[0])
    # 도안 이름에서 만드는 것 이름 (「Pattern: Masterwork Volcanic Leggings|도안: 걸작 화산 다리보호구」 → 걸작 화산 다리보호구)
    for en_, ko_ in list(M.items()):
        mm = re.match(r'^(?:Pattern|Plans|Recipe|Schematic|Formula|Manual): (.+)$', en_)
        km = re.match(r'^(?:도안|설계도|조제법|제조법|주문식|요리법|교본|도면|안내서|기술서): (.+)$', ko_ or '')
        if mm and km:
            M.setdefault(mm.group(1), km.group(1))
    # 자료에 없는 것 (전문기술 루트에만 나오는 이름)
    M.setdefault('Obsidian Grinding Stone', '흑요석 연마석')
    SL = {'Bracer': '손목', 'Chest': '가슴', 'Cloak': '망토', 'Boots': '장화', 'Gloves': '장갑', 'Weapon': '무기', 'Shield': '방패', '2H Weapon': '양손 무기'}
    GR = {'Minor': '최하급', 'Lesser': '하급', 'Inferior': '최하급', 'Greater': '상급', 'Superior': '최상급', 'Major': '특급'}
    EF = {'Stamina': '체력', 'Spirit': '정신력', 'Intellect': '지능', 'Agility': '민첩성', 'Strength': '힘', 'Defense': '방어', 'Deflect': '피해 반사', 'Absorption': '피해 흡수', 'Health': '생명력', 'Mana': '마나', 'Striking': '타격', 'Protection': '보호'}
    def ench(m):
        sl, ef = m.group(1), m.group(2).split()
        g = GR.get(ef[0]) if len(ef) > 1 else None
        e = EF.get(ef[-1])
        if sl not in SL or not e:
            return m.group(0)
        return SL[sl] + ' 마법부여 - ' + ((g + ' ') if g else '') + e
    def one(name):
        n = name.strip()
        pre = ''
        if n.startswith('+'):
            pre, n = '+', n[1:]
        mc = re.match(r'^(.*?)(\s+[+]?\d+(?:~\d+)?(?:\s*등)?)$', n)
        base, tail = (mc.group(1), mc.group(2)) if mc else (n, '')
        tail = tail
        base0 = base
        b2 = base.replace("\\'", "'")
        for cand in (b2, 'Handful of ' + b2, b2 + 's'):
            if cand in M:
                return pre + M[cand] + tail
        me_ = re.match(r'^(2H Weapon|Bracer|Chest|Cloak|Boots|Gloves|Weapon|Shield)\s+(.+)$', b2)
        if me_ and ('Enchant %s - %s' % (me_.group(1), me_.group(2))) in M:
            return pre + M['Enchant %s - %s' % (me_.group(1), me_.group(2))] + tail
        e = re.sub(r'^Enchant (2H Weapon|Bracer|Chest|Cloak|Boots|Gloves|Weapon|Shield) - (.+)$', ench, base)
        return pre + (e if e != base else base) + tail
    def tr(sq):
        t = sq.group(1)
        if not re.search('[A-Za-z]{3}', t) or t.startswith('http') or re.match(r'^[a-z]+$', t):
            return sq.group(0)
        parts = re.split(r'(\s*(?:,|/|→|\(|\))\s*)', t)
        return "'" + ''.join(p if re.match(r'^\s*(?:,|/|→|\(|\))\s*$', p) or not p else one(p) for p in parts) + "'"
    return re.sub(r"'((?:[^'\\]|\\.)*)'", tr, txt)

# profs_m.js = Method 전문기술 루트 (wowf-method/tools/method_prof.py 가 만듦) — 같은 번역·아이콘·재료 id 를 쓰려고 붙여서 넘김
PROFS_JS = prof_ko(rd(A / 'profs.js') + ('\n' + rd(A / 'profs_m.js') if (A / 'profs_m.js').exists() else ''))
# profs_s.js = 다른 사이트(Wowhead·Warcraft Tavern·Icy Veins·WoW-Professions) 빠른 올리기 루트, 이미 한글 (wowf-method/tools/site_routes.py 가 만듦) — 번역 없이 붙임
if (A / 'profs_s.js').exists():
    PROFS_JS += '\n' + rd(A / 'profs_s.js')
# 전문기술 교관·책·재료 상인 (data/guides/prof-trainers.json 등급 + data/qdb/world.json pn 한글 이름·좌표) → D_PTR
PTR = {'tr': {}, 'book': {}, 'sv': {}}
_ptj = ROOT / 'data/guides/prof-trainers.json'
if _ptj.exists():
    _G = json.loads(rd(_ptj))
    _W = json.loads(rd(Q / 'world.json')) if (Q / 'world.json').exists() else {}
    _by = {}
    for _x in _W.get('pn', []):
        _by.setdefault(_x[1], _x)
    def _np(en):
        x = _by.get(en)
        return [x[0], x[3], x[4]] if x else (_G.get('fb') or {}).get(en)
    for _k, _L in _G.get('tr', {}).items():
        PTR['tr'][_k] = [_np(t[0]) + [t[1], t[3]] for t in _L if _np(t[0])]
    for _k, _L in _G.get('book', {}).items():
        PTR['book'][_k] = [[t[0]] + _np(t[1]) + [t[2], t[4]] for t in _L if _np(t[1])]
    # 재료 상인: 직함 → 앱 이름 (얼라이언스 대도시·큰 마을)
    _SV = {'Tailoring Supplies': '재봉 용품', 'Trade Supplies': '잡화', 'General Supplies': '잡화', 'Trade Goods': '잡화', 'Alchemy Supplies': '연금술 용품',
           'Leatherworking Supplies': '가죽세공 용품', 'Blacksmithing Supplies': '대장 용품', 'Engineering Supplies': '기계공학 용품', 'Enchanting Supplies': '마법부여 용품',
           'Cooking Supplies': '요리 재료', 'Fishing Supplies': '낚시 용품', 'Mining Supplies': '대장 용품'}
    _BIG = ['스톰윈드', '아이언포지', '다르나서스', '엘윈 숲', '던 모로', '텔드랏실', '어둠의 해안', '저습지', '먼지진흙 습지대', '가시덤불 골짜기', '모단 호수', '그늘숲', '붉은마루 산맥', '잿빛 골짜기', '페랄라스', '타나리스', '알터랙 산맥', '강물터', '힐스브래드 구릉지']
    for _x in _W.get('pn', []):
        _t = _SV.get(_x[2])
        if _t and _x[3] in _BIG:
            PTR['sv'].setdefault(_t, []).append([_x[0], _x[3], _x[4]])
    for _t in PTR['sv']:
        PTR['sv'][_t].sort(key=lambda r: _BIG.index(r[1]))
# 전문기술 화면에 쓰는 이름 → 아이콘 (만드는 아이템·재료)
PICO = {}
# 재료 이름 → 아이템 번호 (애드온 가방 개수와 맞추기용)
KO_ID = {}
for _id, _nm in sorted(ko.items()):
    KO_ID.setdefault(_nm, _id)
MATID = {}
for sq in re.findall(r"'((?:[^'\\]|\\.)*)'", PROFS_JS):
    for part in re.split(r'\s*(?:,|/|→|\(|\))\s*', sq.replace("\\'", "'")):
        nm_ = re.sub(r'\s+[+]?\d+(?:~\d+)?(?:\s*등)?$', '', part.strip())
        v_ = WYN.get(nm_) or WYN.get(re.sub(r'\s*(꽃잎|잎사귀)$', '', nm_))
        if v_ and v_[1]:
            PICO[nm_] = v_[1]
        if nm_ and nm_ in KO_ID:
            MATID[nm_] = KO_ID[nm_]
# 납품 상자 재료(data/guides/deliver.json)도 — 예전엔 전문기술 단계 글에 나오는 재료만 넣어 광석·주괴·결정 등이 빠져 상자 21개에서 「가방에 다 있어요」가 안 나왔음
if (ROOT / 'data/guides/deliver.json').exists():
    for _c in json.loads(rd(ROOT / 'data/guides/deliver.json')).get('crates', []):
        for _n in (_c.get('need') or []):
            nm_ = str(_n[1]).strip() if isinstance(_n, list) and len(_n) > 1 else ''
            if nm_ and nm_ not in MATID and nm_ in KO_ID:
                MATID[nm_] = KO_ID[nm_]
# 한글판이 아직 없는 영문 이름 템 → wythic.com 던전 자료(data/wythic/dungeons.json)의 한글 이름으로
_wyko = {}
if (ROOT / 'data' / 'wythic' / 'dungeons.json').exists():
    for _d in json.loads(rd(ROOT / 'data' / 'wythic' / 'dungeons.json')).get('dungeons', []):
        for _b in _d.get('bosses', []):
            for _it in _b.get('drops', []):
                _wyko[_it[0]] = _it[1]
        for _it in _d.get('trash', []):
            _wyko[_it[0]] = _it[1]
_nko = 0
for _i, _l in enumerate(items):
    _f = _l.split('|')
    if len(_f) > 12 and re.search('[A-Za-z]{3}', _f[12]) and _f[0].isdigit() and _wyko.get(int(_f[0])) and not re.search('[A-Za-z]{3}', _wyko[int(_f[0])]):
        _f[12] = _wyko[int(_f[0])]; items[_i] = '|'.join(_f); _nko += 1
print('wythic ko names', _nko)
# 아이콘·한글 이름이 빈 템 → 와우헤드 포에버 툴팁에서 받아 둔 것 (data/qdb/item-icons.txt: 번호|아이콘|한글 이름)
_ICF = Q / 'item-icons.txt'
if _ICF.exists():
    _IC = {}
    for _l in rd(_ICF).splitlines():
        _p = _l.split('|')
        if len(_p) >= 2 and _p[0].isdigit():
            _IC[int(_p[0])] = (_p[1].strip().lower(), (_p[2] if len(_p) > 2 else '').strip())
    _ni = _nk = 0
    for _i, _l in enumerate(items):
        _f = _l.split('|')
        if len(_f) < 14 or not _f[0].isdigit() or int(_f[0]) not in _IC:
            continue
        _ic, _ko = _IC[int(_f[0])]
        if _ic and not _f[13]:
            _f[13] = _ic; _ni += 1
        if _ko and re.search('[가-힣]', _ko) and re.search('[A-Za-z]{3}', _f[12]):
            _f[12] = _ko; _nk += 1
        items[_i] = '|'.join(_f)
    print('wowhead icons', _ni, 'ko', _nk)
# 그래도 아이콘 이름이 없는 템(영광·야수왕 세트 조각 등) → 게임이 준 그림 번호(애드온 ic)로 「f번호」 = 공식 전투정보실 그림 주소(app.js ICO). 와우헤드 주소는 번호로는 안 열림(2026-12-28 확인)
_nf = 0
for _i, _l in enumerate(items):
    _f = _l.split('|')
    if len(_f) > 13 and not _f[13] and _f[0].isdigit() and (globals().get('_AD') or {}).get(int(_f[0]), {}).get('ic'):
        _f[13] = 'f%d' % _AD[int(_f[0])]['ic']; items[_i] = '|'.join(_f); _nf += 1
print('게임 그림 번호로 채운 아이콘', _nf)
# 그래도 비면 와우헤드 툴팁의 아이콘 → 같은 부위·재질에서 가장 흔한 아이콘 (2026-12-29 수액 수색장갑 하나가 빈칸이었음)
_wk = {x[0]: x[2] for x in (l.split('|') for l in rd(Q / 'raid-item-wh.txt').splitlines()) if len(x) == 5 and x[2]} if (Q / 'raid-item-wh.txt').exists() else {}
_ic = {}
for _l in items:
    _f = _l.split('|')
    if len(_f) > 13 and _f[13]: _ic.setdefault((_f[2], _f[3]), {}).setdefault(_f[13], 0); _ic[(_f[2], _f[3])][_f[13]] += 1
for _i, _l in enumerate(items):
    _f = _l.split('|')
    if len(_f) > 13 and not _f[13] and _f[0].isdigit():
        _f[13] = _wk.get(_f[0]) or (max(_ic[(_f[2], _f[3])].items(), key=lambda z: z[1])[0] if _ic.get((_f[2], _f[3])) else '')
        if _f[13]: items[_i] = '|'.join(_f); print('  아이콘 채움', _f[0], _f[12], _f[13])
ITEMS_TXT = '\n'.join(items) + '\n'
def _rwnm():
    """던전 퀘스트 보상 중 장비가 아닌 것(가방·물약·도안)의 한글 이름 → 던전 퀘스트 보상 칸에 글로 보여 줌"""
    have = set(l.split('|')[0] for l in items)
    out = {}
    for l in _dq().splitlines():
        f = l.split('|')
        if f[0] != 'Q' or len(f) < 11:
            continue
        for i in filter(None, f[10].split(',')):
            if i not in have and i.isdigit() and ko.get(int(i)) and not lat(ko[int(i)]):
                out[i] = ko[int(i)]
    return out
# 아이템 출처 퀘스트의 받는 레벨 (얻을 수 있는 레벨 계산용)
QLV = {}
if (Q / 'quests.jsonl').exists():
    want = set(int(x) for x in re.findall(r'(?:quest=|/quest/)(\d+)', srcs))  # forg 출처의 /forever/quest/번호 꼴도 (예전엔 빠져 포에버 퀘스트 보상이 템 레벨로 일찍 추천됐음)
    for line in rd(Q / 'quests.jsonl').splitlines():
        o = json.loads(line)
        if o['id'] in want:
            QLV[o['id']] = max(o.get('m') or 0, (o.get('lv') or 0) - 3)
# 출처 이름(드랍 몹·상인 등)이 영어로 남은 것 → 한글 (npc-en-ko.txt)
_QKO = {}
if (Q / 'quests.jsonl').exists():
    for _ln in rd(Q / 'quests.jsonl').splitlines():
        _o = json.loads(_ln)
        if _o.get('n') and not re.search('[A-Za-z]{3}', _o['n']):
            _QKO[str(_o['id'])] = _o['n']
def _srcko(l):
    f = l.split('~')
    if len(f) > 1:
        m = re.match(r'^(.*· )([A-Za-z0-9][^~]*)$', f[1])
        if m:
            qi = re.search(r'(?:quest=|/quest/)(\d+)', f[2] if len(f) > 2 else '')
            if qi and _QKO.get(qi.group(1)):
                f[1] = m.group(1) + _QKO[qi.group(1)]
            elif _npcko.get(m.group(2).strip()):
                f[1] = m.group(1) + _npcko[m.group(2).strip()]
    return '~'.join(f)
srcs = '\n'.join(_srcko(l) for l in srcs.split('\n'))
# 드랍·상인 출처의 영어 몹 이름 → 한글 (_nkt): 「던전 · 몹」 「드랍 · 몹 외 N종 (곳)」 「드랍 · 우두머리, 칭호」 「상인 · 이름 · 곳」
_fx = _nkt()
def _srcnk(m):
    n = m.group(2)
    k = re.match(r'(.+?)(, [A-Z][^(~]*?)?( 외 \d+종.*| \(.*| · .*)?$', n)
    return m.group(1) + (_fx[n] if n in _fx else _fx[k.group(1)] + (k.group(3) or '') if k and k.group(1) in _fx else n)
srcs = re.sub(r'(?m)^((?:0~[^~·]+|3~드랍|5~상인) · )([^~]+)', _srcnk, srcs)
srcs = srcs.replace("(Temple of Ahn'Qiraj)", '(안퀴라즈 사원)').replace("Temple of Ahn'Qiraj", '안퀴라즈 사원')
# 던전 이름을 게임 「파티 찾기」 이름으로 바꾼 것(dungeon-levels.txt 6번째 칸) → 아이템 출처 글에도
for _l in _dgl().split('\n'):
    _f = _l.split('|')
    if len(_f) > 9 and _f[9]:
        srcs = srcs.replace(_f[9], _f[1])
# 레이드·PvP 출처 표시(4번째 칸): r = 레이드(레이드 보스·레이드 몹 드랍, 레이드 퀘스트 보상, 레이드 평판 상인, 월드 보스)
#   p = 명예·전장 평판 상인 · 전장(알터랙·전쟁노래·아라시) 퀘스트. 앱의 「퀘스트만·던전만·퀘스트+던전」 추천에서 빼고, r은 「레이드까지」에서만 셈
_RAIDZ = ('화산 심장부', '오닉시아의 둥지', '검은날개 둥지', '줄구룹', '안퀴라즈 폐허', '안퀴라즈 사원', '낙스라마스')
_RAIDNPC = {12118, 11982, 12259, 12057, 12264, 12056, 11988, 12098, 12018, 11502, 10184,
            12435, 13020, 12017, 11983, 14601, 11981, 14020, 11583, 10162,
            14517, 14507, 14510, 14509, 14515, 14834, 11382, 15114, 15082, 15083, 15084, 15085, 11380,
            15348, 15341, 15340, 15370, 15369, 15339,
            15263, 15511, 15543, 15544, 15516, 15510, 15299, 15509, 15275, 15276, 15517, 15727, 15589,
            15956, 15953, 15952, 15954, 15936, 16011, 16061, 16060, 16062, 16063, 16064, 16065, 16028,
            15931, 15932, 15928, 15989, 15990,
            6109, 12397, 14889, 14887, 14890, 14888, 15305, 15203, 15204, 15205, 14457, 14461, 14464, 14454}
_RAIDNM = re.compile(r'^(라그나로스|네파리안|오닉시아|크로마구스|에본로크|플레임고르|주술사 진도|에메리스|이손드레|레손|타에라|아주어고스|군주 카자크|'
                     r'군주 스퀄|왕자 스칼레녹스|남작 카줌|대장군 휠락시스|공주 템페스트리아|남작 차르|아발란치온|칼날바람|쑨|제왕 베클로어|제왕 베크닐라쉬|'
                     r'아우로|공주 후후란|비시디우스|불굴의 판크리스|전투감시병 살투라|예언자 스케람|귀부인 팰리나|패치워크|역병술사 노스|로데브|사피론|켈투자드)$')
_PVPV = ('선임하사 클레이트', '부관 잭스프링', '사무엘 호키', '일리야나 문블레이즈')
_PVPQ_EN = set(l.strip() for l in rd(Q / 'quest-pvp-en.txt').splitlines() if l.strip() and not l.startswith('#')) if (Q / 'quest-pvp-en.txt').exists() else set()
_RQ, _QNR, _PQ = set(), {}, set()
if (Q / 'quests.jsonl').exists():
    _qa = [json.loads(l) for l in rd(Q / 'quests.jsonl').splitlines() if l.strip()]
    for o in _qa:
        g = o.get('g') or [None, None]
        rq = o.get('rq') or []
        if (o.get('z') in _RAIDZ or o.get('z') == '전설' or (len(g) > 1 and (g[1] in _RAIDZ or g[1] == "Temple of Ahn'Qiraj"))
                or (rq and rq[0] in (910, 270))):
            _RQ.add(o['id'])
    _ch = True
    while _ch:  # 레이드 퀘스트 다음 퀘스트도 레이드
        _ch = False
        for o in _qa:
            if o['id'] not in _RQ and any(p in _RQ for p in (o.get('pre1') or [])):
                _RQ.add(o['id']); _ch = True
    for o in _qa:
        _QNR.setdefault(o.get('n'), []).append(o['id'] in _RQ)
    _PQ = set(o['id'] for o in _qa if o.get('z') in ('알터랙 계곡', '전쟁노래 협곡', '아라시 분지'))  # 전장 퀘스트 = PvP
# 아이템 영어 → 한글 이름 (낙스라마스·안퀴라즈 보상 퀘스트는 출처에 영어 이름만 있고, 그 이름이 보상 아이템 이름과 같음)
_IENKO = {}
for _fn in ('item-en-ko.txt', 'item-en-ko2.txt'):
    if (Q / _fn).exists():
        for _l in rd(Q / _fn).splitlines():
            if '|' in _l:
                _en, _ko = _l.split('|', 1)
                _IENKO.setdefault(_en.strip(), _ko.strip())
_IENKOL = {}
for _en, _ko in _IENKO.items():
    _IENKOL.setdefault(_en.lower(), _ko)
# 출처에 영어 이름만 있고 한글 퀘스트 자료로도 못 찾는 클래식 레이드 퀘스트(줄구룹 잔달라 · 안퀴라즈 폐허·사원)
_RAIDQ_EN = {'Strength of Mount Mugamba', "The Heathen's Brand", 'The Pebble of Kajaro', "The Maelstrom's Tendril",
             'The Path of the Invoker', 'Signet of the Unseen Path', "Conqueror's Crown", 'The Savior of Kalimdor'}
def _qnew():
    """퀘스트가 앱 자료에 처음 들어온 날 — 마지막 날부터 30일 안의 것만 (앱 「모든 퀘스트 › 새로 들어옴」·「새」 표시). tools/qdb/quest-meta.py 가 매일 채움"""
    p = Q / 'quest-added.json'
    if not p.exists():
        return {}
    A = json.loads(rd(p))
    D = {k: v for k, v in (A.get('d') or {}).items() if v != A.get('base')}
    if not D:
        return {}
    import datetime as _dt
    last = max(D.values())
    lim = (_dt.date.fromisoformat(last) - _dt.timedelta(days=30)).isoformat()
    return {k: v for k, v in D.items() if v >= lim}


def _qpend():
    """게임엔 나왔지만 퀘스트 자료에 아직 없는 새 퀘스트(손으로 적음, Method 출처) — QuestieDB에 들어오면(in) 뺌"""
    p = Q / 'quests-pending.json'
    if not p.exists():
        return []
    return [{k: v for k, v in e.items() if k not in ('in', 'inDate')} for e in json.loads(rd(p)).get('q', []) if not e.get('in')]


def _qcr():
    """퀘스트 자료(2MB)가 오기 전에 쓰는 표: 직업·종족 제한 [cls, rc] · 아이템 출처에 있지만 퀘스트 자료에 없는 퀘스트는 [-1, -1](자료 뒤엔 qGone이 「얻을 수 없음」으로 봄)"""
    qa = _qa if (Q / 'quests.jsonl').exists() else []
    out = {str(o['id']): [o.get('cls') or 0, o.get('rc') or 0] for o in qa if o.get('cls') or o.get('rc')}
    # 퀘스트 자료에 없는 직업 제한(DQ_FIX cls — 발타라크 아뮬렛 갈래). 앱 qdbLoad가 이 표로 퀘스트 자료에도 채움
    for k, v in DQ_FIX['cls'].items():
        out[k] = [v, (out.get(k) or [0, 0])[1]]
    have = set(o['id'] for o in qa)
    if have:
        for m in set(int(x) for x in re.findall(r'(?:quest=|/quest/)(\d+)', srcs)):
            if m not in have:
                out[str(m)] = [-1, -1]
    return out
def _qnmap():
    """퀘스트 번호 없이 이름만 있는 퀘스트 출처 → 퀘스트 번호. 퀘스트 자료(2MB)가 오기 전에도 앱이 자료 뒤(qByName)와 같은 퀘스트를 찾게.
    앱이 자료를 읽을 때 빼는 것(영어 이름·목표 둘 다 영어, 같은 이름·지역에 호드 도시 쪽 짝)을 똑같이 빼고 파일 순서의 첫 번호"""
    qa = _qa if (Q / 'quests.jsonl').exists() else []
    if not qa:
        return {}
    lat = lambda t: bool(re.search(r'[A-Za-z]{3}', t or '')) and not re.search(r'[가-힣]', t or '')
    M = [o for o in qa if not (lat(o.get('n')) and lat(o.get('o')))]
    HZ = re.compile(r'^(듀로타|멀고어|티리스팔 숲|은빛소나무 숲|오그리마|언더시티|썬더 블러프)$')
    byN, drop = {}, set()
    for o in M:
        byN.setdefault(str(o.get('n')) + '|' + str(o.get('z')), []).append(o)
    for L in byN.values():
        if len(L) < 2:
            continue
        ok = [o for o in L if not (o.get('g') and HZ.match((o['g'][1] if len(o['g']) > 1 else '') or ''))]
        if ok and len(ok) < len(L):
            drop.update(o['id'] for o in L if o not in ok)
    first = {}
    for o in M:
        if o['id'] not in drop:
            first.setdefault(re.sub(r'\s', '', str(o.get('n') or '')), o['id'])
    names = set()
    for l in SRC_TXT.split('\n'):
        f = l.split('~')
        if len(f) >= 2 and f[0] == '1':
            hr = f[2] if len(f) > 2 else ''
            if not re.search(r'(?:quest=|/quest/)\d+', hr) and not hr.startswith('dg:'):
                names.add(re.sub(r'\s', '', f[1].replace('퀘스트 · ', '', 1)))
    return {k: first[k] for k in sorted(names) if k in first}
def _rflag(l):
    f = l.split('~')
    if len(f) < 2:
        return l
    k, lb, hr = f[0], f[1], (f[2] if len(f) > 2 else '')
    fl = ''
    if k == '1':
        m = re.search(r'(?:quest=|/quest/)(\d+)', hr)
        if m:
            fl = 'r' if int(m.group(1)) in _RQ else 'p' if int(m.group(1)) in _PQ else ''
        elif not hr.startswith('dg:'):
            nm = lb.replace('퀘스트 · ', '', 1)
            v = _QNR.get(nm)
            # 영어 이름만 있는 퀘스트(예: Frostfire Robe = 낙스라마스 「얼음불꽃 로브」 퀘스트)는 한글 이름으로 찾음 — 예전엔 레이드 표시가 안 붙어
            # 「퀘스트만」·「퀘스트+던전」 추천에 T3·안퀴라즈 보상이 섞였음. 레이드로 확인되면 화면 글도 한글 이름으로
            if v is None and re.match('[A-Za-z]', nm):
                ko = _IENKO.get(nm)
                v2 = _QNR.get(ko) if ko else None
                # 영어 이름은 클래식 자료에서 온 것 → 같은 한글 이름 퀘스트 중 레이드 퀘스트가 있으면 레이드(예: 정복자의 왕관 = 안퀴라즈 + 포에버 새 퀘스트)
                if (v2 and any(v2)) or nm in _RAIDQ_EN:
                    v = [True]
                    if ko and v2:
                        f[1] = '퀘스트 · ' + ko
            fl = 'r' if v and all(v) else ''
            # 영어 이름만 있는 전장 퀘스트(The Eye of Command = 지휘의 눈 · The Legend of Korrak)는 PvP — 예전엔 같은 템의 한글 출처에만 PvP가 붙어
            # 「퀘스트+던전」 추천에 스톰파이크 6급 계급장·얼음가시 창 등이 섞였음 (BiS QA 역할 설정 비교)
            if not fl and nm in _PVPQ_EN:
                fl = 'p'
    elif k == '3':
        n = lb.replace('드랍 · ', '', 1)
        z = re.search(r'\(([^)]+)\)$', n)
        nm = re.sub(r' \([^)]+\)$', '', n)
        m = re.search(r'wh:npc=(\d+)', hr)
        if (z and z.group(1) in _RAIDZ) or (m and int(m.group(1)) in _RAIDNPC) or _RAIDNM.match(nm) or re.sub(r' 몹$', '', nm) in _RAIDZ:
            fl = 'r'
    elif k in ('5', '6', '7', '8', '9'):
        # 상인·평판 보상: forg 출처 종류 6~9도 상인 판매(얼라이언스·호드 상인 따로, 평판 상인 등 — forg 화면 「상인」·「평판 보상」)라 같은 규칙.
        #  앱은 6~9도 상인으로 셈(예전엔 「❓ 나오는 곳 몰라요」로 「퀘스트+던전」에서 빠졌음: 픽스 시직스·델리아나 상인 템 · 감시관 인장). 「PvP 보상」(6·7)은 PvP
        n = lb.replace('상인 · ', '', 1)
        if n in _PVPV or lb.startswith('PvP · ') or lb.startswith('PvP 보상'):
            fl = 'p'
        elif n == '아나크로노스':
            fl = 'r'
    if not fl:
        return l
    while len(f) < 3:
        f.append('')
    return '~'.join(f[:3] + [fl])
srcs = '\n'.join(_rflag(l) for l in srcs.split('\n'))
# 영어로 남은 퀘스트 출처 이름 → 한글 (화면에 「퀘스트 「Stormcaller's Diadem」」처럼 나오던 것). 레이드·PvP 표시(_rflag)를 단 뒤에 바꿈
#  1) 손 번역표(data/qdb/src-ko-fix.txt)  2) 「N Tickets - 템」 = 다크문 축제 상품권 교환  3) 보상 템과 이름이 같은 퀘스트 = 아이템 한글 이름
_SKF = {}
if (Q / 'src-ko-fix.txt').exists():
    for _l in rd(Q / 'src-ko-fix.txt').splitlines():
        if _l and not _l.startswith('#') and _l.count('|') >= 1:
            _p = _l.split('|'); _SKF[_p[0].strip()] = _p[1].strip()
def _qenko(l):
    f = l.split('~')
    if len(f) < 2 or f[0] != '1' or not f[1].startswith('퀘스트 · '):
        return l
    nm = f[1][6:]
    if re.search('[가-힣]', nm) or not re.search('[A-Za-z]{3}', nm):
        return l
    ko_ = _SKF.get(nm)
    mt = re.match(r'^(\d+) Tickets - (.+)$', nm)
    if not ko_ and mt and _IENKO.get(mt.group(2)):
        ko_ = '다크문 축제 상품권 %s장 - %s' % (mt.group(1), _IENKO[mt.group(2)])
    if not ko_:
        ko_ = _IENKO.get(nm) or _IENKO.get(re.sub(r'^The ', '', nm))
    if not ko_ and _QNR:
        # 책으로 시작하는 퀘스트(혈투의 전장 직업 책 「The Emerald Dream...」·「The Light and How To Swing It」): 끝의 「...」를 떼고 대소문자 없이 책(아이템) 이름과 맞춤.
        #  그 한글 이름(+ 떼어 낸 「...」)이 퀘스트 자료(quests.jsonl)에 있는 퀘스트 이름일 때만 씀 — 예전엔 영어 이름 그대로라 목표 템 줄에 「퀘스트 「The Emerald Dream...」」·퀘스트 › 없음
        mb_ = re.match(r'^(.*?)\s*(\.\.\.)?$', nm)
        k_ = _IENKOL.get(mb_.group(1).strip().lower())
        for c_ in ((k_ + (mb_.group(2) or ''), k_) if k_ else ()):
            if c_ in _QNR:
                ko_ = c_
                break
    if not ko_ or not re.search('[가-힣]', ko_):
        return l
    f[1] = '퀘스트 · ' + ko_
    return '~'.join(f)
_sb = srcs
srcs = '\n'.join(_qenko(l) for l in srcs.split('\n'))
print('영어 퀘스트 출처 이름 한글로', sum(1 for a_, b_ in zip(_sb.split('\n'), srcs.split('\n')) if a_ != b_))
items, srcs = _src_qko(items, srcs)
# 행사 때만 받는 보상 → 4번째 칸 e (앱: 「퀘스트+던전」·「레이드까지」 추천에서 빼고 「전체」에서만, 「🎪 행사 때만」 표시)
#  다크문 축제(상품권 교환 퀘스트·카드 묶음 퀘스트·축제 상인 라흐라) · 구루바시 투기장(「최고검투사의 징표」 = 투기장 상자 징표 12개)
#  BiS QA 2026-11-25: 다크문의 보주·아뮬렛(상품권 1200장)이 흑마법사·드루이드 「퀘스트+던전」 목 1등으로 나왔음
_EVQ = {7838}
def _evflag(l):
    f = l.split('~')
    if len(f) < 2 or (len(f) > 3 and f[3]):
        return l
    m = re.search(r'(?:quest=|/quest/)(\d+)', f[2] if len(f) > 2 else '')
    ev = (f[0] == '1' and (bool(re.search(r'다크문|Darkmoon|상품권|Tickets?\b', f[1])) or (m and int(m.group(1)) in _EVQ) or f[1] == '퀘스트 · 최고검투사의 징표')) \
        or (f[0] in ('5', '7', '8') and f[1] == '상인 · 라흐라')
    if not ev:
        return l
    while len(f) < 3:
        f.append('')
    return '~'.join(f[:3] + ['e'])
srcs = '\n'.join(_evflag(l) for l in srcs.split('\n'))
print('행사 보상 출처', sum(1 for l in srcs.split('\n') if l.endswith('~e')))
# 레이드 단계 템(forg phase: 낙스라마스·안퀴라즈·줄구룹·화산 심장부·검은날개 둥지·오닉시아·하이잘 정상·월드 보스)만 쓰는 출처도 레이드로.
#  보스 이름 목록(_RAIDNM)에 없는 보스 드랍(맥스나·타디우스·마그마다르 등)·영어 이름 레이드 퀘스트(Paragons of Power·For All To See 등)가
#  표시 없이 남아 「퀘스트+던전」 60레벨 추천에 레이드 템 40개가 섞였음(장신구 1등 거미의 입맞춤·감쇠의 눈)
_RPH = {'naxxramas', 'ahn-qiraj-temple', 'ahn-qiraj-ruins', 'zul-gurub', 'molten-core', 'blackwing-lair', 'onyxias-lair', 'hyjal-summit', 'barrow-deeps', 'world-boss'}  # 지하굴(barrow-deeps)도 레이드 (12/17 — 예전엔 빠져 지하굴 템이 「퀘스트+던전」 추천에 섞였음)
_sph = {}
for _l in items:
    _f = _l.split('|')
    if len(_f) > 9:
        for _x in filter(None, _f[7].split(';')):
            _sph.setdefault(int(_x), set()).add(_f[9])
_SLr = srcs.split('\n'); _nrp = 0
for _i, _l in enumerate(_SLr):
    _f = _l.split('~')
    if len(_f) >= 2 and _f[0] in ('0', '1', '3') and not (len(_f) > 3 and _f[3]) and _sph.get(_i) and _sph[_i] <= _RPH:
        while len(_f) < 3:
            _f.append('')
        _SLr[_i] = '~'.join(_f[:3] + ['r']); _nrp += 1
# 같은 퀘스트가 영어 이름(주소 없음, 클래식 자료)과 한글 이름(레이드 표시)으로 두 번 들어간 템: 영어 쪽도 레이드로
#  (청동용군단의 인장 반지 「The Path of the Protector」 = 안퀴라즈 「수호자의 길」 → 「퀘스트+던전」 반지 1등으로 나오던 것)
_its = {}
for _l in items:
    _f = _l.split('|')
    if len(_f) > 7:
        _ix = [int(_x) for _x in _f[7].split(';') if _x]
        for _x in _ix:
            _its.setdefault(_x, []).append(_ix)
_isr = lambda _x: len(_SLr[_x].split('~')) > 3 and _SLr[_x].split('~')[3] == 'r'
for _i, _l in enumerate(_SLr):
    _f = _l.split('~')
    if len(_f) >= 2 and _f[0] == '1' and not (len(_f) > 2 and _f[2]) and not (len(_f) > 3 and _f[3]) and not re.search('[가-힣]', _f[1].replace('퀘스트 · ', '', 1)) \
            and _its.get(_i) and all(any(_isr(_y) for _y in _ix if _y != _i) for _ix in _its[_i]):
        while len(_f) < 3:
            _f.append('')
        _SLr[_i] = '~'.join(_f[:3] + ['r']); _nrp += 1
# 같은 퀘스트 번호가 출처 두 줄(/forever/quest/9023 · wh:quest=9023)로 나뉘어 한쪽만 레이드면 다른 쪽도 레이드
#  (「완벽한 독」 = 줄구룹·안퀴라즈 폐허 재료 퀘스트: 라벤홀트 학살자가 「퀘스트+던전」 도적 주무기 1등으로 나오던 것)
_qid = lambda _h: (re.search(r'(?:quest=|/quest/)(\d+)', _h or '') or [None, None])[1]
_rq_ids = {_qid(_x.split('~')[2]) for _x in _SLr if _x.startswith('1~') and _x.count('~') >= 3 and _x.split('~')[3] == 'r'} - {None}
for _i, _l in enumerate(_SLr):
    _f = _l.split('~')
    if len(_f) >= 3 and _f[0] == '1' and not (len(_f) > 3 and _f[3]) and _qid(_f[2]) in _rq_ids:
        _SLr[_i] = '~'.join(_f[:3] + ['r']); _nrp += 1
# 던전 보스 드랍인데 「몹 드랍」(3~드랍 · 보스 (던전))으로 들어온 출처 → 그 보스의 던전 출처 줄(0~던전 · 보스~dg:슬러그)로 (사용자 결정 2026-12-03 「이름 딱 맞는 것만 던전으로」)
#  보스 이름이 앱 던전 보스 출처 하나(던전 한 곳)와 똑같고, 괄호 던전 이름도 그 던전 이름과 맞을 때만(띄어쓰기·「솔룸/솔름」만 무시, 「검은바위 첨탑」→ 상층·하층은 보스 이름으로 정함).
#  예전엔 남작 리븐데어·사령관 드라키사스·암흑스승 간들링 조각이 「몹 드랍」으로 묶여 0티어 카드 던전별 묶음·「던전 ›」·동선 넣기에서 빠졌음. 아탈학카르 신전(앱 이름 가라앉은 사원)처럼 이름이 다르면 그대로
_BK0 = {}
for _i, _l in enumerate(_SLr):
    _f = _l.split('~')
    if len(_f) > 2 and _f[0] == '0' and _f[2].startswith('dg:') and ' · ' in _f[1]:
        _d, _b = _f[1].split(' · ', 1)
        _BK0.setdefault(_b, {}).setdefault(_f[2][3:].split('#')[0], (_i, _d))
_nzd = lambda _x: re.sub(r'\s', '', _x).replace('솔룸', '솔름')
_K3 = {}
for _i, _l in enumerate(_SLr):
    _f = _l.split('~')
    if len(_f) < 2 or _f[0] != '3':
        continue
    _m = re.match(r'^드랍 · (.+?) \((.+)\)$', _f[1])
    _c = (_BK0.get(_m.group(1)) or {}) if _m else {}
    if len(_c) != 1:
        continue
    _j, _d = next(iter(_c.values()))
    _a, _b = _nzd(_d), _nzd(_m.group(2))
    if _a.startswith(_b) or _b.startswith(_a):
        _K3[_i] = _j
for _i, _j in _K3.items():
    _SLr[_i] = _SLr[_j]
_nk3 = 0
for _n, _l in enumerate(items):
    _f = _l.split('|')
    if len(_f) > 7 and _f[7]:
        _s = [x for x in _f[7].split(';') if x]
        _t = []
        for _x in _s:
            _y = str(_K3.get(int(_x), int(_x))) if _x.isdigit() else _x
            if _y not in _t:
                _t.append(_y)
        if _t != _s:
            _f[7] = ';'.join(_t); items[_n] = '|'.join(_f); _nk3 += 1
print('몹 드랍 → 던전 보스 출처', len(_K3), '줄 · 템', _nk3)
srcs = '\n'.join(_SLr)
print('레이드 단계 템 출처 → 레이드', _nrp)
print('레이드 출처', sum(1 for l in srcs.split('\n') if l.endswith('~r')), '· PvP(명예·전장)', sum(1 for l in srcs.split('\n') if l.endswith('~p')), '· 레이드 퀘스트', len(_RQ))
# 🏆 레이드 T1 세트 (12/17 「레이드 티어셋도 다 나와있으니 그것도 정리해줘 이쁘게」)
#  Method 특성별 조각 이름(「Robes」 + 「Conviction」) ↔ 영어 이름(item-ko · wowf.io 툴팁 둘째 줄)으로 번호를 찾아
#  D_T1 = {직업: [[특성들, 세트 영어 이름, [[레이드 번호, 제작 번호] × 머리·어깨·가슴·손·다리·발]]]} — 레이드 조각(아이템 레벨 65)은 280000번대, 제작 조각(61)은 그 아래
#  레이드 조각은 얻는 곳이 비어 있어서 「T1 증표 교환」(레이드 표시)을 붙임 — 증표를 떨구는 우두머리는 Method 표
def _t1map():
    T = (_METH or {}).get('t1') or {}
    SP = T.get('spec') or {}
    EN = {}
    rng = lambda i: 273884 <= i <= 273951 or 276538 <= i <= 276541 or 280400 <= i <= 281010
    def add(i, nm):
        nm = re.sub(r'\s+', ' ', (nm or '').strip()).lower()
        if nm and not re.search('[가-힣]', nm):
            EN.setdefault(nm, set()).add(i)
    if (Q / 'item-ko.txt').exists():
        for l_ in rd(Q / 'item-ko.txt').splitlines():
            f_ = l_.split('|')
            if len(f_) > 1 and f_[0].isdigit() and rng(int(f_[0])):
                add(int(f_[0]), f_[1])
    if (Q / 'items-wowf.jsonl').exists():
        for l_ in rd(Q / 'items-wowf.jsonl').splitlines():
            try: o_ = json.loads(l_)
            except Exception: continue
            if o_.get('none') or not rng(o_['id']): continue
            L_ = o_.get('lines') or []
            if len(L_) > 1: add(o_['id'], L_[1])
            add(o_['id'], (o_.get('sub') or '').split(' · ')[0])
    out = {}
    for cls_, S_ in SP.items():
        V_ = []
        for sp_, val_ in S_.items():
            sn, pcs = val_[0], val_[1]
            row = []
            for pc in pcs:
                ids = EN.get(('%s of %s' % (pc, sn)).lower(), set()) | EN.get(('%s %s' % (sn, pc)).lower(), set())
                row.append([max([i for i in ids if i >= 280000] or [0]), max([i for i in ids if i < 280000] or [0])])
            v_ = next((x for x in V_ if x[2] == row), None)
            if v_: v_[0].append(sp_)
            else: V_.append([[sp_], sn, row])
        out[cls_] = V_
    return out
D_T1 = _t1map()
_t1q = ((_METH or {}).get('t1') or {}).get('q') or []
_t1r = {}
for _V in D_T1.values():
    for _v in _V:
        for _j, (_r, _k) in enumerate(_v[2]):
            if _r: _t1r[_r] = _j
_sl1 = srcs.split('\n'); _si1 = {}; _nt1 = 0
# 얻는 곳이 비어 「월드 드랍」으로 잡힌 T1 조각도 증표 교환으로 (세트 페이지에서 옮긴 레이드 조각은 도감 출처가 없음)
_wd1 = {str(_i) for _i, _x in enumerate(_sl1) if _x == '2~월드 드랍~'}
for _ix, _l in enumerate(items):
    _f = _l.split('|')
    _id = int(_f[0]) if _f[0].isdigit() else 0
    if _id in _t1r and len(_f) > 9 and (not _f[7] or _f[7] in _wd1):
        _j = _t1r[_id]; _b = ((_t1q[_j][2] if _j < len(_t1q) else '') or '').replace('~', ' ')
        # 12/17 용현 「드랍 출처도 안 나와」: 우두머리와 레이드(괄호)·부위까지 — 앱 자세히 창이 「🐉 귀신 들린 카스리스 · 하이잘 정상 › 🎟 어깨 증표」로 보여 줌
        _lab = '1~퀘스트 · T1 증표 교환 · 증표: %s · %s~~r' % (_b or '-', _t1q[_j][0] if _j < len(_t1q) else '')
        if _lab not in _si1:
            _si1[_lab] = len(_sl1); _sl1.append(_lab)
        _f[7] = str(_si1[_lab]); items[_ix] = '|'.join(_f); _nt1 += 1
srcs = '\n'.join(_sl1)
print('레이드 T1 세트', sum(len(v) for v in D_T1.values()), '가지 · 조각 번호', sum(1 for V in D_T1.values() for v in V for r in v[2] for x in r if x), '· 얻는 곳 붙임', _nt1)
# 출처가 비어 있던 템·지금 포에버에서 못 얻는 템 (data/qdb/item-src-fix.txt)
if (Q / 'item-src-fix.txt').exists():
    _sl = srcs.split('\n'); _fx = {}
    for _l in rd(Q / 'item-src-fix.txt').splitlines():
        if not _l.strip() or _l.startswith('#'): continue
        _c = _l.split('|'); _x = len(_c) > 2 and _c[1] == 'x'; _t = _c[2] if _x else _c[1]
        _a, _, _b = _c[0].partition('-')
        for _n in range(int(_a), int(_b or _a) + 1): _fx[_n] = (_x, _t)
    _nf = 0
    for _i, _l in enumerate(items):
        _f = _l.split('|')
        _r = _fx.get(int(_f[0])) if _f[0].isdigit() else None
        if not _r or len(_f) < 10: continue
        if _r[1] and (not _f[7] or all(z.isdigit() and '얻는 곳 미공개' in _sl[int(z)] for z in _f[7].split(';'))):   # 「얻는 곳 미공개」도 빈 것으로 침 (2026-12-31)
            if _r[1] not in _sl: _sl.append(_r[1])
            _f[7] = str(_sl.index(_r[1])); _nf += 1
        if _r[0]: _f[9] = 'x'
        items[_i] = '|'.join(_f)
    # 호드 쪽 사람 이름(모크바르)으로 적힌 0.5티어 출처 → 얼라이언스는 아이언포지 델리아나 (둘 다 있으면 하나만)
    if '1~모크바르의 퀘스트~' in _sl and '1~델리아나의 퀘스트~' in _sl:
        _mk, _dl = str(_sl.index('1~모크바르의 퀘스트~')), str(_sl.index('1~델리아나의 퀘스트~')); _nm = 0
        for _i, _l in enumerate(items):
            _f = _l.split('|')
            if len(_f) > 7 and _mk in _f[7].split(';'):
                _f[7] = ';'.join(dict.fromkeys(_dl if z == _mk else z for z in _f[7].split(';'))); items[_i] = '|'.join(_f); _nm += 1
        print('모크바르 → 델리아나', _nm)
    srcs = '\n'.join(_sl)
    print('출처 채운 템', _nf)
# 「월드 드랍 (경매장)」으로 잘못 나오던 명예·전장·제작·퀘스트·던전 템의 진짜 출처 · 호드만 받는 보상 · 아직 안 열린 2페이즈 템 (data/qdb/src-ws.txt, tools/src-ws.py)
#   PHASE 가 2가 되면(블리자드가 2페이즈를 열면) 아래 숫자만 2로 — 2페이즈 템이 다시 추천에 들어옴
# 같은 이름 함수가 둘이면 뒤의 것이 앞의 것을 덮어써 다른 화면이 깨짐 (12/23 logView: 퀘스트창 화면이 안 열렸음) → 빌드를 멈춤
_fn = {}
for _p in ('app.js', 'profs.js', 'profs_m.js', 'profs_s.js', 'hubs.js', 'gearcalc.js', 'report.js'):
    if (ROOT / 'app' / _p).exists():
        for _m in re.findall(r'(?m)^(?:async )?function (\w+)\(', rd(ROOT / 'app' / _p)): _fn.setdefault(_m, []).append(_p)
_fd = {k: v for k, v in _fn.items() if len(v) > 1}
if _fd: raise SystemExit('같은 이름 함수: %s' % _fd)
PHASE = 1
_P2 = []; _HO = [19120, 19121]   # 호드만 얻는 템(뒤의 두 개는 items-bis-add.txt) — 앱이 「호드만 얻어요」로 보여 줌
if (Q / 'src-ws.txt').exists():
    _sl = srcs.split('\n'); _sx = {l: i for i, l in reversed(list(enumerate(_sl)))}; _fx = {}
    for _l in rd(Q / 'src-ws.txt').splitlines():
        if _l and _l[0] != '#': _fx[_l.split('|', 1)[0]] = _l.split('|', 1)[1]
    _WD = {str(i) for i, l in enumerate(_sl) if l.startswith('2~월드 드랍')}; _nn = [0, 0, 0]
    for _i, _l in enumerate(items):
        _f = _l.split('|'); _r = _fx.get(_f[0])
        if not _r or len(_f) < 10: continue
        if _r == 'p2':
            if PHASE < 2: _P2.append(int(_f[0])); _f[9] = 'x'; _nn[0] += 1
        elif [z for z in _f[7].split(';') if z and z not in _WD]: continue
        elif _r == 'h':
            _f[9] = 'x'; _nn[1] += 1; _HO.append(int(_f[0])); _s = '6~호드만 얻는 보상~'
            if _s not in _sx: _sx[_s] = len(_sl); _sl.append(_s)
            _f[7] = str(_sx[_s])   # 예전엔 「월드 드랍 (경매장)」으로 적혀 경매장에 있는 줄 알게 됐음 (2026-12-29)
        else:
            _o = []
            for _s in _r.split('^'):
                if _s not in _sx: _sx[_s] = len(_sl); _sl.append(_s)
                _o.append(str(_sx[_s]))
            _f[7] = ';'.join(_o); _nn[2] += 1
        items[_i] = '|'.join(_f)
    srcs = '\n'.join(_sl)
    print('2페이즈로 뺌 %d · 호드만 %d · 월드 드랍 → 진짜 출처 %d' % tuple(_nn))
# 와우헤드 포에버 툴팁의 「Dropped by」로 얻는 곳 채우기·고치기 (data/qdb/drop-src.txt, tools/drop-src.py)
if (Q / 'drop-src.txt').exists():
    _sl = srcs.split('\n'); _sx = {l: i for i, l in reversed(list(enumerate(_sl)))}; _nn = [0, 0]
    _fx = dict(_l.split('|', 1) for _l in rd(Q / 'drop-src.txt').splitlines() if _l and _l[0] != '#')
    _PH = {str(i) for i, l in enumerate(_sl) if l.startswith('2~월드 드랍') or l.startswith('3~드랍 · 얻는 곳 미공개')}
    if (Q / 'item-drops.txt').exists():   # QuestieDB 몹·상인을 아는데 「월드 드랍」으로 남은 것 (수액 수색장갑 = 렉스 아쉴 38.7%, 2026-12-29)
        # 「얻는 곳 미공개」는 그대로 둠 — QuestieDB 에 시험용 몹(Super Hogger → 우레폭풍)·「몹 148종」이 섞여 있어 추천에 들어오면 안 됨
        _wd = {_l.split('|', 1)[0] for _l in items if _l.count('|') > 7 and _l.split('|')[7] and all(z in _PH and _sl[int(z)].startswith('2~') for z in _l.split('|')[7].split(';') if z)}
        for _l in rd(Q / 'item-drops.txt').splitlines():
            if _l and _l[0] != '#' and _l.split('|', 1)[0] in _wd: _fx.setdefault(_l.split('|', 1)[0], _l.split('|', 1)[1].split('^')[0])
    for _i, _l in enumerate(items):
        _f = _l.split('|'); _r = _fx.get(_f[0])
        if not _r or len(_f) < 10: continue
        _eq = _r[0] == '='; _r = _r.lstrip('=')
        if not _eq and [z for z in _f[7].split(';') if z and z not in _PH]: continue
        if _r not in _sx: _sx[_r] = len(_sl); _sl.append(_r)
        _f[7] = str(_sx[_r]); _nn[_eq] += 1; items[_i] = '|'.join(_f)
    srcs = '\n'.join(_sl)
    print('와우헤드 드랍 몹으로 채움 %d · 고침 %d' % tuple(_nn))
# 와우헤드 포에버에 번호가 없는 템(drop-rate.txt 세 번째 칸 「-」)은 추천에서 뺌 — 옛 클래식 자료에서 딸려 온 것. 12/23 대조: 게임·애드온·와우로그·전투정보실·심스 어디에도 하나도 없었음
if (Q / 'drop-rate.txt').exists():
    _no = {_l.split('|')[0] for _l in rd(Q / 'drop-rate.txt').splitlines() if _l and _l[0] != '#' and _l.split('|')[2] == '-'}; _nn = 0
    for _i, _l in enumerate(items):
        _f = _l.split('|')
        if _f[0] in _no and len(_f) > 9 and _f[9] != 'x': _f[9] = 'x'; items[_i] = '|'.join(_f); _nn += 1
    print('포에버에 없는 템 뺌', _nn)
SRC_TXT = srcs + '\n'
# 템의 다른 출처가 있으면 얼라이언스가 못 하는 퀘스트 출처는 뺌 (호드 퀘스트 · 포에버 퀘스트 자료에 없는 영어 이름 퀘스트)
#   예: 블랙핸드의 팔찌 = 「For The Horde!」(호드) + 「사령관 드라키사스 처치」 → 얻는 곳 글에 호드 퀘스트가 먼저 보이던 것
_HQS = set(int(x) for x in (rd(Q / 'horde-quests.txt').split() if (Q / 'horde-quests.txt').exists() else []))
_QIDS = set(o['id'] for o in _qa) if (Q / 'quests.jsonl').exists() else set()
_SL = srcs.split('\n')
def _noq(i):
    f = _SL[i].split('~') if 0 <= i < len(_SL) else []
    if len(f) < 3 or f[0] != '1':
        return False
    m = re.search(r'(?:quest=|/quest/)(\d+)', f[2])
    if not m:
        return False
    q = int(m.group(1))
    return q in _HQS or (q not in _QIDS and bool(re.search('[A-Za-z]{3}', f[1])))
_nh = 0
for _i, _l in enumerate(items):
    _f = _l.split('|')
    if len(_f) < 8 or not _f[7]:
        continue
    _s = [x for x in _f[7].split(';') if x]
    _k = [x for x in _s if not _noq(int(x))]
    if _k and len(_k) < len(_s):
        _f[7] = ';'.join(_k); items[_i] = '|'.join(_f); _nh += 1
# 「던전 · 퀘스트 보상」 묶음 출처(dg:)인데 얼라이언스가 받는 던전 퀘스트 보상 칸에 없고, 도감(QuestieDB) 보상 퀘스트가 모두 호드 퀘스트인 것 → 그 출처를 뺌
#   예: 오그리마의 도끼 등 4개(성난불길 협곡 호드 퀘스트 「숨은 적」 보상)가 얼라이언스 14레벨 전사 주무기 1등으로 나왔음. 출처가 다 빠지면 템도 뺌
_DQA = set()
for _l in _dq().splitlines():
    _f = _l.split('|')
    if _f[0] == 'Q' and len(_f) > 10 and _f[3] != 'horde':
        _DQA.update(int(x) for x in _f[10].split(',') if x.isdigit())
_EQQ = {}
for _l in (rd(Q / 'item-equip.txt').splitlines() if (Q / 'item-equip.txt').exists() else []):
    _f = _l.split('|')
    if len(_f) > 5 and _f[0].isdigit() and _f[5]:
        _EQQ[int(_f[0])] = [int(x) for x in _f[5].split(',') if x.isdigit()]
_ndg = 0
_keep = []
for _l in items:
    _f = _l.split('|')
    if len(_f) > 7 and _f[0].isdigit() and int(_f[0]) not in _DQA:
        _qs = _EQQ.get(int(_f[0])) or []
        if _qs and all(q in _HQS for q in _qs):
            _s = [x for x in _f[7].split(';') if x]
            _k = [x for x in _s if not (_SL[int(x)].startswith('1~') and _SL[int(x)].split('~')[2:3] and _SL[int(x)].split('~')[2].startswith('dg:'))]
            if len(_k) < len(_s):
                _ndg += 1
                if not _k:
                    continue
                _f[7] = ';'.join(_k); _l = '|'.join(_f)
    _keep.append(_l)
items = _keep
# 포에버에 없는 레이드 템은 추천에서 뺌(ph 'x' = 앱 cands가 안 씀). 포에버 레이드는 Barrow Deeps·하이잘 정상·오닉시아(11/23 용현 결정)
#  출처가 전부 레이드 표시(r)인데 그게 오닉시아·하이잘 정상·Barrow Deeps가 아닌 템(화산 심장부·검은날개·줄구룹·안퀴라즈·낙스·월드 보스·실리더스 군주·아나크로노스 상인)
#  예전엔 「레이드」·「전체」 추천 1등이 메네실의 힘·아티쉬처럼 포에버에서 못 얻는 템이었음. 다른 출처(제작·경매장·상인·월드 드랍)가 하나라도 있으면 그대로
_FRAID = re.compile(r"T1 증표|오닉시아|For All To See|대축제|쿠엘세라|Quel'Serrar|하이잘 정상|Hyjal Summit|Barrow|지하굴")
_SLx = SRC_TXT.split('\n')
def _oldraid(i):
    f = _SLx[i].split('~') if 0 <= i < len(_SLx) else []
    if len(f) < 2:
        return False
    if f[1].startswith('상인 · 아나크로노스'):
        return True
    return len(f) > 3 and f[3] == 'r' and not _FRAID.search(f[1])
_nx = 0
for _i, _l in enumerate(items):
    _f = _l.split('|')
    _s = [int(x) for x in _f[7].split(';') if x] if len(_f) > 9 else []
    if _s and _f[9] != 'x' and all(_oldraid(x) for x in _s):
        _f[9] = 'x'; items[_i] = '|'.join(_f); _nx += 1
print('포에버에 없는 레이드 템 추천에서 뺌', _nx)
ITEMS_TXT = '\n'.join(items) + '\n'
print('호드·없는 퀘스트 출처 뺌', _nh, '· 호드 던전 퀘스트 보상 뺌', _ndg)

# 퀘스트 할 일(forg) 「떨구는 몹」 등에 남은 영어 몹 이름 → 한글 (앱에서 바꿔 보여 줌)
def _npcko_q():
    out = {}
    fq = ROOT / 'data/forg/quests.jsonl'
    if not fq.exists(): return out
    for _ln in rd(fq).splitlines():
        try: _o = json.loads(_ln)
        except Exception: continue
        for _t in _o.get('t') or []:
            for _f in _t[1:4]:
                if not isinstance(_f, str): continue
                for _p in re.split(r',\s*', _f):
                    _m = re.match(r"^([A-Za-z][A-Za-z'’\- .]+?)(\s*\(Lv [\d\-]+\))?$", _p.strip())
                    if _m and _npcko.get(_m.group(1).strip()):
                        out[_m.group(1).strip()] = _npcko[_m.group(1).strip()]
    qq = ROOT / 'data/qdb/quests.jsonl'
    if qq.exists():
        for _ln in rd(qq).splitlines():
            try: _o = json.loads(_ln)
            except Exception: continue
            for _k in ('g', 'r'):   # 주는 사람·받는 사람 (12/22)
                _n = (_o.get(_k) or [None])[0]
                if isinstance(_n, str) and re.match('[A-Za-z]', _n) and _npcko.get(_n.strip()): out[_n.strip()] = _npcko[_n.strip()]
            for _t in _o.get('t') or []:
                for _x in (_t[2] if len(_t) > 2 and isinstance(_t[2], list) else []):
                    _n = (_x[0] if isinstance(_x, list) and _x else '')
                    if isinstance(_n, str) and re.match('[A-Za-z]', _n) and _npcko.get(_n.strip()):
                        out[_n.strip()] = _npcko[_n.strip()]
    return out


# 포에버 새 지역을 레벨업 동선에 넣기 (블리자드 공식: 강물터 35~40 · 셴드랄라스 40~45)
# forg 동선(오리지널 가이드)의 35~39·40~43 가시덤불 골짜기 구간을 강물터·셴드랄라스로 바꾸고 44~50 구간은 46부터로.
# 퀘스트는 data/qdb/quests.jsonl 의 그 지역 퀘스트(던전·직업·기타 빼고), 퀘스트 레벨 순. 가시덤불 골짜기는 앱의 「퀘스트 많은 곳」 동선에 그대로 남음.
def _lvl_ok(txt):
    """레벨업 동선이 빈 채로 나가지 않게: 종족마다 퀘스트 3개 넘는 구간이 8개는 되어야 빌드가 됨 (2026-12-11 자료가 깨져 1~55레벨 동선이 통째로 비었음)"""
    C, k = {}, None
    for l in txt.split('\n'):
        if l.startswith('@'): k = l; C[k] = []
        elif l.startswith('#'): C[k].append(0)
        elif l.strip() and k and C[k]: C[k][-1] += 1
    bad = {k: v for k, v in C.items() if sum(n > 3 for n in v) < 8}
    if len(C) < 4 or bad:
        raise SystemExit('레벨업 동선 자료(data/forg/leveling.txt)가 비었음: %s' % (bad or len(C)))
    return txt

def _lvl_forever(txt):
    qp = ROOT / 'data/qdb/quests.jsonl'
    if not qp.exists():
        return txt
    Z = {'강물터': [], '셴드랄라스': []}
    for _ln in rd(qp).splitlines():
        try: q = json.loads(_ln)
        except Exception: continue
        if q.get('z') in Z and q.get('c') not in ('던전', '기타', '직업') and 30 <= (q.get('lv') or 0) <= 48 and not re.search('[A-Za-z]{3}', q.get('n') or 'x'):
            Z[q['z']].append(q)
    cl = lambda t: re.sub(r'[|\n\r]', ' ', str(t or '')).strip()
    def line(q):
        g = q.get('g') or ['', '', '', '']
        pre = q.get('pre')
        pre = pre[0] if isinstance(pre, list) and pre else (pre if isinstance(pre, int) else '')
        return '|'.join(map(str, [q['lv'], q.get('m') or max(1, q['lv'] - 5), cl(q['n']), cl(g[1] or q.get('z')), cl(g[0]), cl(g[2]) if g[2] and '-' not in str(g[2]) else '', 0, pre or '', cl(q.get('o')), q['id']]))
    srt = lambda L: sorted(L, key=lambda q: (q['lv'], q['id']))
    rg, sd = srt(Z['강물터']), srt(Z['셴드랄라스'])
    if len(rg) < 20 or len(sd) < 10:
        return txt
    # forg 원본이 이미 강물터(#36|40|강물터 …·#41|44|강물터 …)를 넣은 새 모양이면: 셴드랄라스만 43~45로 끼움(41~44 → 41~42, 45~50 → 46~50)
    if re.search(r'^#36\|40\|강물터', txt, re.M) and re.search(r'^#41\|44\|', txt, re.M):
        out = []
        for l in txt.split('\n'):
            if l.startswith('#41|44|'):
                l = '#41|42|' + l.split('|', 2)[2]
            elif l.startswith('#45|50|'):
                out.extend(['#43|45|셴드랄라스'] + [line(q) for q in sd])
                l = '#46|50|' + l.split('|', 2)[2]
            out.append(l)
        return _hyjal('\n'.join(out), qp)
    # 강물터 퀘스트는 대부분 36레벨부터 받을 수 있어서 36부터 (앞 33~34 구간을 35까지 늘림)
    new = ['#36|40|강물터'] + [line(q) for q in rg if q['lv'] <= 40] + ['#41|42|강물터'] + [line(q) for q in rg if q['lv'] > 40] + ['#43|45|셴드랄라스'] + [line(q) for q in sd]
    out, skip = [], False
    for l in txt.split('\n'):
        if l.startswith('#'):
            a, b = l[1:].split('|')[:2]
            if (a, b) in (('35', '39'), ('40', '43')):
                if (a, b) == ('35', '39'):
                    out.extend(new)
                skip = True
                continue
            skip = False
            if (a, b) == ('33', '34'):
                l = '#33|35|' + l.split('|', 2)[2]
            if (a, b) == ('44', '50'):
                l = '#46|50|' + l.split('|', 2)[2]
        elif l.startswith('@'):
            skip = False
        if not skip:
            out.append(l)
    return _hyjal('\n'.join(out), qp)

# 하이잘 산(포에버 새 지역, 퀘스트 56~60): 여명의 설원 남쪽 어둠속삭임 협곡으로 들어감.
# 58~60 구간을 여명의 설원 → 하이잘 산 → 동부 역병지대 → 실리더스 순서로 (운고로·악령의 숲에서 칼림도어를 떠나지 않고 이어감)
# 하이잘 퀘스트는 거점 순서(입구 → 남쪽 → 서쪽 → 북쪽 → 정상)대로, 같은 거점에서는 앞 퀘스트 → 레벨 순
HYJAL_HUBS = [('은둔자의 동굴', 75, 78), ('하이잘 하부 전초기지', 53, 84), ('케이레나 작업장', 60, 61), ('호기심 많은 까마귀', 48, 85.5),
              ('진흙 웅덩이', 48.6, 73.5), ('추락한 비행기', 25.4, 75.3), ('나무껍질일족 땅굴', 21, 79), ('서쪽 생존자 마을', 15.8, 52.5),
              ('서쪽 끝 전망대', 8.8, 46.5), ('야생신의 숲', 29.5, 51), ('아비아나의 제단', 54.4, 64), ('제레만의 쉼터', 41.5, 47),
              ('북쪽 야영지', 44, 35), ('북쪽 폐허 입구', 50, 32), ('북동쪽 폐허', 63.3, 25.9), ('영원의 정상', 69, 49), ('정상 동쪽', 77, 35)]
def _hyjal(txt, qp):
    Q = {}
    for _ln in rd(qp).splitlines():
        try: q = json.loads(_ln)
        except Exception: continue
        Q[q['id']] = q
    H = [q for q in Q.values() if q.get('z') == '하이잘 산' and (q.get('lv') or 0) >= 55 and q.get('c') not in ('던전', '기타', '직업')
         and (q.get('g') or [''])[0] and not re.search('[A-Za-z]{3}', q.get('n') or 'x')]
    if len(H) < 60:
        return txt
    def hub(q):
        g = q.get('g') or ['', '', '']
        if g[1] != '하이잘 산' or not g[2]:
            return len(HYJAL_HUBS)  # 다른 지역에서 받는 것(스톰윈드 등 먼 길)은 맨 뒤
        x, y = map(float, g[2].split(','))
        return min(range(len(HYJAL_HUBS)), key=lambda i: (HYJAL_HUBS[i][1] - x) ** 2 + (HYJAL_HUBS[i][2] - y) ** 2)
    ids = {q['id'] for q in H}
    def depth(q, seen=()):
        p = [i for i in (q.get('pre') or []) if i in ids and i not in seen]
        return 1 + max((depth(Q[i], seen + (q['id'],)) for i in p), default=-1)
    # 먼 곳으로 가져가는 퀘스트(엘윈 숲 반지 등)는 거점 안에서도 맨 뒤
    far = lambda q: 1 if re.search('엘윈 숲|스톰윈드|아이언포지', q.get('o') or '') else 0
    H.sort(key=lambda q: (hub(q), far(q), depth(q), q['lv'], q['id']))
    cl = lambda t: re.sub(r'[|\n\r]', ' ', str(t or '')).strip()
    def line(q):
        g = q.get('g') or ['', '', '', '']
        pre = q.get('pre')
        pre = pre[0] if isinstance(pre, list) and pre else (pre if isinstance(pre, int) else '')
        mn = q.get('m') or max(54, q['lv'] - 5)
        return '|'.join(map(str, [q['lv'], mn, cl(q['n']), cl(g[1] or '하이잘 산'), cl(g[0]), cl(g[2]) if g[2] and '-' not in str(g[2]) else '', 0, pre or '', cl(q.get('o')), q['id']]))
    hy = [line(q) for q in H]
    zof = lambda f: f[3] or (Q.get(int(f[9])) or {}).get('z', '') if len(f) > 9 and f[9].isdigit() else (f[3] if len(f) > 3 else '')
    out, sec = [], None
    def flush():
        if sec is None:
            return
        ws = [l for l in sec if zof(l.split('|')) == '여명의 설원']
        rest = [l for l in sec if zof(l.split('|')) != '여명의 설원']
        out.extend(ws + hy + rest)
    for l in txt.split('\n'):
        if l.startswith('#58|60|'):
            out.append('#58|60|여명의 설원 · 하이잘 산 · 동부 역병지대 · 실리더스'); sec = []; continue
        if sec is not None and (l.startswith('#') or l.startswith('@')):
            flush(); sec = None
        if sec is not None:
            if l: sec.append(l)
            continue
        out.append(l)
    flush()
    return '\n'.join(out)

def js_str(s):
    return json.dumps(s, ensure_ascii=False)

def _items_js(t):
    """⚡ 장비 표(1만 줄)를 줄마다가 아니라 칸마다 모아 실음 — 비슷한 글이 붙어 있어 받는 양이 약 60KB 줄어듦(2026-12-22). 번호는 앞 줄과의 차이로.
    앱이 열릴 때 원래 글로 되살리고, 빌드가 똑같은지 확인함(다르면 예전 방식)"""
    L = t.rstrip('\n').split('\n'); R = [l.split('|') for l in L]; w = max(map(len, R))
    try:
        assert all(len(x) == w for x in R) and all(x[0].isdigit() for x in R) and '\x01' not in t
        ids = [int(x[0]) for x in R]; C = [[str(a - b) for a, b in zip(ids, [0] + ids)]] + [[x[c] for x in R] for c in range(1, w)]
        pk = '\x01'.join('\n'.join(c) for c in C)
        q = [c.split('\n') for c in pk.split('\x01')]; a = 0; out = []
        for k in range(len(q[0])):
            a += int(q[0][k]); out.append('|'.join([str(a)] + [c[k] for c in q[1:]]))
        assert '\n'.join(out) + '\n' == t
    except (AssertionError, ValueError, IndexError) as e:
        print('⚠ 장비 표 칸 묶기 건너뜀:', e); return 'const D_ITEMS=' + js_str(t) + ';'
    return ('const D_ITEMS=(t=>{const C=t.split("\\u0001").map(x=>x.split("\\n")),n=C[0].length,w=C.length,o=new Array(n);let a=0;'
            'for(let i=0;i<n;i++){a+=+C[0][i];let r=""+a;for(let c=1;c<w;c++)r+="|"+C[c][i];o[i]=r}return o.join("\\n")+"\\n"})(' + js_str(pk) + ');')

_CLSX = {}
def _cls_lite(S):
    """직업 자료에서 기술·특성 설명 글만 빼서(약 40KB) 첫 화면 뒤에 받는 파일로 — 앱이 받으면 제자리에 채움"""
    out = {}
    for k, c in S.items():
        x = _CLSX[k] = {'l': [l[6] for l in c['learns']], 't': {t: v[4] for t, v in c['talents'].items() if v[4]}}
        out[k] = {**c, 'learns': [l[:6] + [''] + l[7:] for l in c['learns']], 'talents': {t: v[:4] + [''] + v[5:] for t, v in c['talents'].items()}}
    return out

def _lvl_pack(t):
    """⚡ 첫 화면 가볍게 (2026-12-18): 레벨업 동선(D_LVL)은 종족 동선 4개가 같은 퀘스트 줄을 되풀이해 785KB였음
    → 겹치는 퀘스트 줄은 한 번만 싣고 자리엔 「~번호」만 둠. 앱이 열릴 때 원래 글과 한 글자도 다르지 않게 되살림(빌드가 확인)"""
    lines = t.split('\n')
    if any(l.startswith('~') for l in lines):
        return js_str(t)
    qs = [l for l in lines if l and l[0] not in '@#']
    uniq = list(dict.fromkeys(qs))
    idx = {q: i for i, q in enumerate(uniq)}
    b36 = lambda n: base36(n) if n else '0'
    ref = '\n'.join('~' + b36(idx[l]) if l and l[0] not in '@#' else l for l in lines)
    back = '\n'.join(uniq[int(l[1:], 36)] if l.startswith('~') else l for l in ref.split('\n'))
    if back != t:
        print('⚠ 레벨업 동선 줄이기 확인 실패 → 그대로 실음')
        return js_str(t)
    out = '((u,r)=>r.split("\\n").map(l=>l[0]==="~"?u[parseInt(l.slice(1),36)]:l).join("\\n"))(' + json.dumps(uniq, ensure_ascii=False, separators=(',', ':')) + ',' + js_str(ref) + ')'
    return out if len(out) < len(js_str(t)) else js_str(t)

# 자료 파일 내용이 바뀔 때만 새로 받도록 내용 지문을 넣음
def fp(path):
    q = ROOT / path
    return hashlib.md5(q.read_bytes()).hexdigest()[:10] if q.exists() else '0'
# 새 던전 보충: wowf.io 진행 순서가 빈 던전만 채움. 우선순위 wowf.io > wythic.com(한글, 실제 클리어 기록) > 보충 파일
# (data/guides/dungeon-route-extra.json: 입구·준비·퀘스트 연결·레벨 등 wythic에 없는 칸만, wythic에 없는 보스 단계 끼워 넣기).
# 채운 칸 이름을 'x'에 적어 두어, 자료를 고치면 다음 빌드에 다시 반영되고 wowf.io에 자료가 생기면 그쪽을 씀
WY_SLUG = {'drowned-city': 16550, 'kroldok-stronghold': 16842, 'alcaz-prison': 16620, 'blackmaw-hold': 16554, 'shapers-terrace': 16667}
def _wy_steps(slug, wy, ex):
    en = {}
    for l in rd(ROOT / 'data/qdb/dungeons-wowf.txt').split('\n'):
        f = l.split('|')
        if len(f) >= 5 and f[0] == 'B' and f[1] == slug:
            en[f[3]] = f[4]
    mine = {x['nm']: x for x in (ex or {}).get('steps') or []}
    out = []
    for b in wy.get('bosses') or []:
        nm = b['npc']; tip = b.get('tip') or ''; m = mine.get(nm, {})
        rare = '희귀 정예' in tip  # 「희귀 몹 OO를 지나」 같은 길 안내는 빼려고 「희귀 정예」만
        skip = 1 if b.get('opt') and re.search('선택 보스|잡지 않고|만나지 않고', tip) else 0
        out.append({'n': 0, 'lv': m.get('lv', 0), 'nm': nm, 'en': en.get(nm) or m.get('en', ''), 'type': '희귀' if rare else '우두머리',
                    'skip': skip, 'note': '', 'tip': tip, 'wy': 1, 'q': m.get('q', [])})
    # wythic 목록에 없는 단계(퀘스트 목표·빠진 보스)는 보충 파일 순서대로 앞 단계 뒤에 끼움
    have = {x['nm'] for x in out}
    prev = None
    for x in (ex or {}).get('steps') or []:
        if x['nm'] not in have:
            i = next((k + 1 for k, y in enumerate(out) if y['nm'] == prev), len(out))
            out.insert(i, dict(x)); have.add(x['nm'])
        prev = x['nm']
    for k, x in enumerate(out):
        x['n'] = k + 1
    return out
def _dg_extra():
    p = ROOT / 'data/forg/dungeon-guide.json'
    ep = ROOT / 'data/guides/dungeon-route-extra.json'
    raw = rd(p); g = json.loads(raw)
    ex = json.loads(rd(ep)) if ep.exists() else {}
    wp = ROOT / 'data/wythic/dungeons.json'
    WYD = {d['id']: d for d in json.loads(rd(wp)).get('dungeons', [])} if wp.exists() else {}
    n = 0
    for slug in sorted(set(k for k in ex if not k.startswith('_')) | set(WY_SLUG)):
        e = ex.get(slug) or {}; wy = WYD.get(WY_SLUG.get(slug))
        t = g.setdefault(slug, {'sum': '', 'prep': [], 'floors': [], 'steps': []})
        mine = set(t.get('x') or [])
        add = {'sum': (wy or {}).get('sum') or e.get('sum'), 'prep': e.get('prep'),
               'steps': (_wy_steps(slug, wy, e) if wy and wy.get('bosses') else None) or e.get('steps')}
        for k, v in add.items():
            if v and (k in mine or not t.get(k)):
                t[k] = v; mine.add(k)
        if mine:
            src = ['wythic.com 공략(한글, 실제 클리어 기록)'] if wy and wy.get('bosses') else []
            if e.get('prep'):
                src.append('입구·준비는 출시 첫 주 공략 기록 정리')
            t['x'] = sorted(mine); t['src'] = ' · '.join(src) + ' · 패치로 바뀔 수 있어요'; n += 1
    NK = _nkt()  # 단계 이름이 영어로만 온 우두머리도 한글로 (en 칸은 그대로 둬서 기술표 찾기는 그대로)
    for t in g.values():
        for st in t.get('steps') or []:
            if st.get('nm') in NK:
                st['nm'] = NK[st['nm']]
    out = json.dumps(g, ensure_ascii=False, separators=(',', ':'))
    if out != raw:
        p.write_text(out, encoding='utf-8')
    return n
print('dungeon extra', _dg_extra())
# 던전 가는 길·열쇠·고친 내용(data/guides/dungeon-access.json) → dungeon-guide.json 각 던전 acc 칸 (자료 파일이 늘 이김)
def _dg_acc():
    p = ROOT / 'data/forg/dungeon-guide.json'; ap = ROOT / 'data/guides/dungeon-access.json'
    if not ap.exists():
        return 0
    raw = rd(p); g = json.loads(raw); A = json.loads(rd(ap)); n = 0
    mp_ = ROOT / 'data/guides/dungeon-mobs.json'; MB = json.loads(rd(mp_)) if mp_.exists() else {}
    # 게임 모델로 그린 위에서 본 지도(tools/dgmap, 미리보기에서 씀): 층마다 그림·핀·쫄 무리가 같은 좌표
    m3_ = ROOT / 'data/guides/dungeon-maps3d.json'; M3 = json.loads(rd(m3_)) if m3_.exists() else {}
    # 던전마다 도안·퀘스트 템을 떨구는 몹(tools/qdb/dungeon-drops.py가 포에버 퀘스트 자료·wythic 전문기술 자료로 만듦) → drp 칸
    dd_ = ROOT / 'data/qdb/dungeon-drops.json'; DD = json.loads(rd(dd_)).get('dg', {}) if dd_.exists() else {}
    rp_ = ROOT / 'data/guides/recipe-drops.json'; RC = {}
    for r in (json.loads(rd(rp_))['rows'] if rp_.exists() else []):
        RC.setdefault(r[0], []).append(r[1:])
    for slug, t in g.items():
        a = A.get(slug)
        if a:
            t['acc'] = {k: v for k, v in a.items() if v}; n += 1
        else:
            t.pop('acc', None)
        if RC.get(slug): t['rcp'] = RC[slug]
        else: t.pop('rcp', None)
        if DD.get(slug) and (DD[slug].get('r') or DD[slug].get('q')): t['drp'] = DD[slug]
        else: t.pop('drp', None)
        t.pop('f3', None)  # 위에서 본 지도는 미리보기만 data/guides/dungeon-maps3d.json을 따로 받음(실제 앱 자료 가볍게)
        for fi, f in enumerate(t.get('floors') or []):
            m = (MB.get(slug) or {}).get(str(fi))
            if m: f['mob'] = m
            else: f.pop('mob', None)
    out = json.dumps(g, ensure_ascii=False, separators=(',', ':'))
    if out != raw:
        p.write_text(out, encoding='utf-8')
    return n
print('dungeon access', _dg_acc())


def _armor_est(txt):
    """방어도 자료가 없는 방어구(게임 툴팁을 못 읽은 템, 천·가죽·사슬 8%·판금 15%) → 같은 종류·부위·등급, 요구 레벨 ±2 템들의 방어도 가운데값을 bare(어림)로.
    탱커 점수에서 방어도 없는 템이 0으로 밀리던 것(곰 방어도 4.6배 반영 뒤 더 커짐). 앱 툴팁은 「방어도 약 N」"""
    rows = [l.split('|') for l in txt.split('\n') if l]
    have = {}
    for f in rows:
        if len(f) > 5 and f[3] in ('4.1', '4.2', '4.3', '4.4'):
            m = re.search(r'(?:^|\s)bar(\d+)', f[5])
            if m:
                have.setdefault((f[3], f[2], f[4]), []).append((int(re.sub(r'\D', '', f[1]) or 1), int(m.group(1))))
    n = 0
    for f in rows:
        if len(f) > 5 and f[3] in ('4.1', '4.2', '4.3', '4.4') and not re.search(r'(?:^|\s)(bar|bare)\d', f[5]):
            lv = int(re.sub(r'\D', '', f[1]) or 1)
            near = sorted(a for (L_, a) in have.get((f[3], f[2], f[4]), []) if abs(L_ - lv) <= 2)
            if len(near) >= 3:
                f[5] = (f[5] + ' ' if f[5] else '') + 'bare%d' % near[len(near) // 2]
                n += 1
    print('방어도 어림(bare)', n)
    return '\n'.join('|'.join(f) for f in rows) + '\n'


def _exact_fix(txt):
    """어림 대신 게임 자료의 정확한 값 (12/17 「고결셋들도 어림이 아니라 정확한 수치로」)
    - 요구 레벨 어림(「55?」) → 게임 자료로: 전투정보실 착용 장비에 요구 레벨 칸이 없음 · 게임 자료(items-game) 요구 레벨 0 ·
      wowf.io 툴팁 전체에 「최소 요구 레벨」 줄 없음 · item-equip 요구 레벨 칸 빔 = 착용 레벨 제한 없음 → 「!」. 전투정보실 요구 레벨 N(2 이상) → N.
      애드온 값과 맞춰 봄: 게임 0 ↔ 애드온 0 1,337/1,337 · wowf 줄 없음 ↔ 애드온 0·1 739/740 · 전투정보실 없음 ↔ 애드온 0·1 19/19 ·
      item-equip 빈칸 ↔ 애드온 0·1 1,399/1,408 (어긋난 9개는 애드온 값이 이미 있어 여기 안 옴)
    - 방어도: 천·가죽·사슬·판금 기본 방어도는 아이템 레벨·등급·부위·종류로 정해짐 → 실제 방어도를 아는 같은 아이템 레벨·등급·부위·종류 템
      둘 이상이 같은 값이고 그게 가장 작은 값(더 큰 값 = 추가 방어도 붙은 템)이면 그 값(+이 템의 추가 방어도)을 bar(정확)로
      아이템 레벨: 애드온 > 게임 핫픽스 > 게임 캐시 > wowf.io > item-equip (item-equip ↔ 애드온 8,935/9,004 같음)"""
    rows = [l.split('|') for l in txt.split('\n') if l]
    AR = {}
    ap = ROOT / 'data/armory/chars.json'
    # 공개용(2026-12-17): 캐릭터마다 data/armory/c/<번호>.json · chars.json 은 앞 40명만(옛 앱용)
    CH_ = list(json.loads(rd(ap)).values()) if ap.exists() else []
    for f_ in sorted((ROOT / 'data/armory/c').glob('*.json')) if (ROOT / 'data/armory/c').is_dir() else []:
        try: CH_.append(json.loads(rd(f_)))
        except Exception: pass
    for c_ in CH_:
        for g_ in ((c_ or {}).get('gear') or {}).values():
            if g_.get('id'): AR[int(g_['id'])] = g_.get('req') or 0
    G0, IL = set(), {}
    def put(i, src, v):
        try: v = int(v)
        except Exception: return
        if v > 0: IL.setdefault(i, {}).setdefault(src, v)
    if (Q / 'items-game.txt').exists():
        for l_ in rd(Q / 'items-game.txt').splitlines():
            if l_ and not l_.startswith('#'):
                g_ = l_.split('|')
                if g_[2] == '0': G0.add(int(g_[0]))
                if g_[5].strip() == 'h': put(int(g_[0]), 'h', g_[1])
    if (Q / 'items-cache.txt').exists():
        for l_ in rd(Q / 'items-cache.txt').splitlines():
            if l_ and not l_.startswith('#'):
                g_ = l_.split('|'); put(int(g_[0]), 'c', g_[5])
    if (Q / 'items-addon.jsonl').exists():
        for l_ in rd(Q / 'items-addon.jsonl').splitlines():
            try: o_ = json.loads(l_)
            except Exception: continue
            put(o_['id'], 'a', o_.get('ilvl'))
    WF0 = set()
    if (Q / 'items-wowf.jsonl').exists():
        for l_ in rd(Q / 'items-wowf.jsonl').splitlines():
            try: o_ = json.loads(l_)
            except Exception: continue
            L_ = o_.get('lines') or []
            if o_.get('none') or not L_: continue
            put(o_['id'], 'w', o_.get('ilvl'))
            if any(x == '아이템 레벨' or x.startswith('내구도') for x in L_) and not any(re.match(r'^최소 요구 레벨', x) for x in L_):
                WF0.add(o_['id'])
    EQ0 = set()
    if (Q / 'item-equip.txt').exists():
        for l_ in rd(Q / 'item-equip.txt').splitlines():
            g_ = l_.split('|')
            if len(g_) > 4 and g_[0].isdigit():
                put(int(g_[0]), 'e', g_[3])
                if g_[4] == '': EQ0.add(int(g_[0]))
    FA = {}  # forg.gg 장비 페이지 방어도 (tools/forg-scrape.mjs → data/forg/item-lvl.txt)
    fp = ROOT / 'data/forg/item-lvl.txt'
    if fp.exists():
        for l_ in rd(fp).splitlines():
            g_ = l_.split('|')
            if len(g_) > 2 and g_[0].isdigit():
                put(int(g_[0]), 'f', g_[1])
                if g_[2].replace('.', '', 1).isdigit() and float(g_[2]) > 0: FA[int(g_[0])] = int(round(float(g_[2])))
    def ilv(i):
        d = IL.get(i) or {}
        for k in 'ahcwfe':
            if k in d: return d[k]
        return 0
    ARMR = ('4.1', '4.2', '4.3', '4.4')
    T = {}
    for f in rows:
        if len(f) > 5 and f[3] in ARMR:
            m = re.search(r'(?:^|\s)bar(\d+)', f[5]); il = ilv(int(f[0]))
            if m and il:
                T.setdefault((f[3], f[2], f[4], il), []).append(int(m.group(1)))
    # forg 방어도는 게임 툴팁 방어도(bar)와 거의 다 맞을 때만 믿음 (페이지 모양이 바뀌어 다른 값이 들어와도 안 틀리게)
    ok_ = bad_ = 0
    for f in rows:
        if len(f) > 5 and f[3] in ARMR and int(f[0]) in FA:
            m = re.search(r'(?:^|\s)bar(\d+)', f[5])
            if m: ok_, bad_ = (ok_ + 1, bad_) if int(m.group(1)) == FA[int(f[0])] else (ok_, bad_ + 1)
    useFA = ok_ >= 50 and ok_ >= (ok_ + bad_) * 0.95
    print('forg 방어도 ↔ 게임 툴팁', ok_, '/', ok_ + bad_, '→', '씀' if useFA else '안 씀')
    nl = na = nr = 0
    for f in rows:
        if len(f) < 6 or not f[0].isdigit():
            continue
        i = int(f[0])
        if '?' in f[1] and '!' not in f[1]:
            if i in AR and AR[i] > 1:
                f[1] = str(AR[i]); nr += 1
            elif (i in AR) or i in G0 or i in WF0 or i in EQ0:
                f[1] += '!'; nl += 1
        # 「!」 템의 숫자는 얻는 레벨 어림 — 61~65로 잡힌 것(포에버 T 세트 다리 등 템 레벨 높은 60레벨 레이드 템)은 60.
        # 앱이 61 넘는 템을 다른 확장팩 자료로 보고 빼서, 고결의 다리보호구 같은 세트 다리가 통째로 안 보이고 세트 수도 덜 셌음.
        if '!' in f[1]:
            mm = re.match(r'(\d+)', f[1])
            if mm and 60 < int(mm.group(1)) <= 65:
                f[1] = '60' + f[1][len(mm.group(1)):]
        if f[3] in ARMR and not re.search(r'(?:^|\s)bar\d', f[5]):
            v = T.get((f[3], f[2], f[4], ilv(i)))
            if useFA and i in FA and not re.search(r'(?:^|\s)armor\d', f[5]):
                f[5] = ' '.join([t for t in f[5].split(' ') if t and not t.startswith('bare')] + ['bar%d' % FA[i]]); na += 1
            elif v:
                b = min(v)
                if v.count(b) >= 2:
                    ex = re.search(r'(?:^|\s)armor(\d+)', f[5])
                    st = [t for t in f[5].split(' ') if t and not t.startswith('bare')]
                    st.append('bar%d' % (b + (int(ex.group(1)) if ex else 0)))
                    f[5] = ' '.join(st); na += 1
    print('정확한 값으로: 요구 레벨 제한 없음', nl, '· 요구 레벨', nr, '· 방어도', na)
    return '\n'.join('|'.join(f) for f in rows) + '\n'


ITEMS_TXT = _armor_est(_exact_fix(ITEMS_TXT))
# 조건이 붙은 효과(언데드·악마 상대, 어떤 지역에서, 스컬지석 획득) — 능력치 줄처럼 생겨 「효과 없음」으로 빠져 있었음 → 여명의 룬을 「팔아요」라고 했음 (2026-12-24)
_COND = re.compile(r'(?:언데드|악마|인간형|정령|야수|용족|거인)에 대한 (?:마법 )?주문|지역에서|요새와 도시에서|스컬지석을 획득')
def _cond_eff(txt):
    AD, WR, ids, out = globals().get('_AD') or {}, globals().get('WREC') or {}, set(), []
    for l in txt.split('\n'):
        f = l.split('|')
        if len(f) > 6 and f[0].isdigit() and any(_COND.search(str(x)) for S in (AD, WR) for x in ((S.get(int(f[0])) or {}).get('lines') or [])):
            ids.add(f[0]); f[6] = '1'; l = '|'.join(f)
        out.append(l)
    return '\n'.join(out), ids
ITEMS_TXT, _CND = _cond_eff(ITEMS_TXT)
print('조건 붙은 효과', len(_CND))
_EFT = _efft()
def _efbare():
    """앱 능력치 줄에도 효과 줄에도 아무것도 안 나오는 장비(성서·우상·토템·장신구) → 게임 툴팁의 효과 글을 그대로 보여 줌 (점수 재료 D_EFFT 는 그대로)
    2026-12-29 용현 「그냥 글들만 나오는것들은 다시 만들어줘야해」 — 달의 우상·주입의 성서처럼 특정 주문만 세게 하는 템은 이름만 나왔음"""
    SH = set('dps str agi sta int spi heal sp ap rap crit hit exp mp def dodge parry blockp block fire frost shadow arcane nature holy'.split())   # mp = mp5 (숫자를 뗀 모양)
    HAND = {22345: '착용 효과: 성난 해일의 마나 소모량이 5%만큼 감소합니다.',   # 와우헤드 템 자료(data/qdb/wh-items-raw.tsv) 영어 글
            22398: '재생의 치유량이 늘어나요. 얼마나 늘어나는지는 아직 공개되지 않았어요.',   # 와우심스에 적힌 버프 이름만 있음
            10725: '사용하면 함께 싸우는 로봇 닭이 나와요. 30분에 한 번 쓸 수 있어요.',   # 와우심스 재사용 대기시간
            266153: '특수 효과가 하나 있는데 설명 글은 아직 공개되지 않았어요.',   # 와우심스에 버프 번호만 있음
            227808: '능력치가 아직 공개되지 않았어요. 메소드는 이 템이 없으면 나무구렁일족 어깨보호대를 쓰라고 해요.'}
    X = (_METH.get('raid') or {}).setdefault('fx', {}); n = 0
    for l in ITEMS_TXT.split('\n'):
        f = l.split('|')
        if len(f) < 7 or f[0] in _EFT or f[0] in X: continue
        i = int(f[0])
        if i in HAND and i not in _rwt(): X[f[0]] = HAND[i]; n += 1; continue
        if any(re.match('[a-z]+', z).group(0) in SH for z in f[5].split() if re.match('[a-z]+', z)): continue
        L = []
        for s_ in (_rwt().get(i), (globals().get('_AD') or {}).get(i), (globals().get('WREC') or {}).get(i)):
            L = [t.strip() for t in (s_ or {}).get('lines') or [] if re.match(r'(착용|사용|발동) 효과: |방어도 \+\d', t.strip())]
            if L: break
        if L: X[f[0]] = '\n'.join(_qfix(t)[:240] for t in L[:4]); n += 1
    print('능력치·효과 줄이 비어 있던 템에 툴팁 효과 글', n)
_efbare()
_EFS = _effst(_EFT)
_EFS = (_EFS[0], _EFS[1] - _CND)
for _k in _CND:   # 점수에 못 넣은 효과가 있다고 표시
    if _k in _EFS[0]: _EFS[0][_k][-1] = max(1, _EFS[0][_k][-1])
# 제작 장비 만드는 법은 따로 파일(data/rcp.json) — 제작 칸을 열 때만 받음(앱 rcpLoad) · 게임 툴팁 줄은 data/tip.json(앱 tipLoad, 템 자세히 보기를 열 때)
_RC3 = _rcp()
_NPCK2 = {'Marcy Baker': '마시 베이커', 'Namdo Bizzfizzle': '남도 비즈피즐', 'Maximillian "The Greaser"': '기름쟁이 막시밀리안'}
for _v in _RC3[2].values():   # 도안·재료 상인 이름 중 영어로 남은 것 → 게임 한글 (2026-12-22)
    if re.match('[A-Za-z]', str(_v[0])): _v[0] = _npcko.get(_v[0]) or _NPCK2.get(_v[0], _v[0])
(ROOT / 'data' / 'rcp.json').write_text(json.dumps({'r': _RC3[0], 'm': _RC3[1], 'n': _RC3[2]}, ensure_ascii=False, separators=(',', ':'), sort_keys=True), encoding='utf-8')
(ROOT / 'data' / 'tip.json').write_text(json.dumps(_tips(), ensure_ascii=False, separators=(',', ':'), sort_keys=True), encoding='utf-8')
def _wcl():
    """와우로그 상위권 통계(data/wcl-top.json — tools/wcl/top.py 가 매주 받음, 이름·서버 없음) → 앱이 읽는 data/wcl.json
    와우로그 번호를 앱 자료로 바꿈: 특성 번호 → 앱 특성 키 · 마부 효과 번호 → 주문/강화템 번호 · 버프 → 소모품 번호 (data/guides/wcl-map.json)
    모르는 번호는 빼고 세어서 알려 줌"""
    p = ROOT / 'data' / 'wcl-top.json'
    if not p.exists():
        return {}
    J, M, C = json.loads(rd(p)), json.loads(rd(ROOT / 'data/guides/wcl-map.json')), json.loads(rd(ROOT / 'data/guides/cons.json'))['i']
    GS = {'0': 'head', '1': 'neck', '2': 'shoulder', '4': 'chest', '5': 'waist', '6': 'legs', '7': 'feet', '8': 'wrist', '9': 'hands', '10': 'ring', '11': 'ring', '12': 'trink', '13': 'trink', '14': 'back', '15': 'main', '16': 'off', '17': 'ranged'}
    ET = {'0': '1', '1': '2', '2': '3', '4': '5', '5': '8', '6': '9', '7': '10', '8': '6', '9': '7', '14': '4', '15': '13', '16': '13', '17': '14', '10': '11', '11': '11', '12': '12', '13': '12'}
    unk = {}
    use, out = set(), {}
    SN = {k: v[0] for k, v in (json.loads(rd(ROOT / 'data/game-sets.json')).get('s') or {}).items()}   # 게임 세트 번호 → 한글 이름
    for l_ in rd(ROOT / 'data/guides/set-ids.txt').splitlines():
        f_ = l_.split('|')
        if len(f_) > 2 and f_[0].isdigit(): SN.setdefault(f_[0], f_[1])
    AB_ = dict(J.get('ab') or {}); AB_.update({'1': ['자동 공격', 'inv_sword_04.jpg']})
    AB = {k: [v[0], re.sub(r'\.(jpg|png)$', '', v[1] or '')] for k, v in AB_.items() if re.search('[가-힣]', v[0] or '')}   # 한글 이름을 찾은 기술만
    def _mrg(L, AB, k):
        """이름이 같은 기술(등급만 다름)은 한 줄로: 몫은 더하고, 1분 횟수는 쓰는 사람 비율로 무게를 둬 더함"""
        o_ = {}
        for y in L: o_.setdefault(AB[str(y[0])][0], []).append(y)
        r = []
        for G_ in o_.values():
            if len(G_) == 1: r.append(G_[0]); continue
            if k == 'dmg': r.append([G_[0][0], round(sum(y[1] for y in G_), 1)])
            else:
                pm = max(y[2] for y in G_); r.append([G_[0][0], round(sum(y[1] * y[2] for y in G_) / pm, 1), pm])
        return sorted(r, key=lambda z: -z[1])
    for sp, x in J['specs'].items():
        o = {'n': x['n'], 'il': x.get('ilv')}
        t = x['tal']
        def pts(b):
            r = {}
            for i, n in b:
                k = M['tal'].get(str(i))
                if not k: unk[('tal', i)] = 1; continue
                r[k] = n
            return r
        o['t'] = {'n': t['n'], 'top': [[pc, pts(b)] for pc, b in t['top']], 'has': {M['tal'][str(i)]: [pc, n] for i, pc, n in t['has'] if str(i) in M['tal']}}
        g = {}
        for i, (n, L) in x['gear'].items():
            if i not in GS: continue
            d = g.setdefault(GS[i], {})
            for id_, pc in L: id_ = _oid.get(str(id_), id_); d[id_] = d.get(id_, 0) + pc
        o['g'] = {k: sorted(([i, c] for i, c in d.items()), key=lambda z: -z[1])[:8] for k, d in g.items()}
        e = {}
        for i, (n, L) in x['en'].items():
            if i not in GS or n < 5: continue
            gn = x['gear'].get(i, [n])[0]
            r = []
            for id_, pc in L:
                v = M['en'].get(str(id_))   # {부위: [주문, 강화템]} — 같은 효과 번호를 여러 부위가 씀(민첩성: 목·장갑)
                v = v and (v.get(ET[i]) or next(iter(v.values())))
                if not v: unk[('en', id_)] = 1; continue
                r.append([v[0] or 0, v[1] or 0, round(pc * n / max(n, gn))])   # [주문, 강화템, 그 칸을 낀 사람 중 %]
            if r: e[GS[i] + ('2' if i in ('11', '13') else '')] = r
        o['e'] = e
        def items(b): return M['con'].get(str(b))
        c = x.get('cons') or {}
        o['c'] = {'n': c.get('n', 0), 'b': [[items(b), pc] for b, pc in c.get('b', []) if items(b)], 'w': [[M['temp'][str(t_)], pc] for t_, pc in c.get('temp', []) if str(t_) in M['temp']]}
        for b, pc in c.get('b', []):
            if not items(b): unk[('con', b)] = 1
        for t_, pc in c.get('temp', []):
            if str(t_) not in M['temp']: unk[('temp', t_)] = 1
        u = x.get('use') or {}
        o['u'] = {'n': u.get('n', 0), 'l': [[items(b), pc, av] for b, pc, av in u.get('u', []) if items(b)]}
        for L in o['c']['b'] + o['c']['w'] + o['u']['l']: use.update(L[0])
        # v2 (2026-12-23): 능력치 가운데 값 · 세트·장신구·무기 짝 · 시전 횟수 · 피해(치유) 몫 · 지역마다 몇 명 · 한국 상위 5명
        def two(x):
            return {'S': x.get('st') or None, 'se': [[SN[str(i)], w, pc] for i, w, pc in x.get('set') or [] if str(i) in SN], 'tr': x.get('tr') or [], 'wp': x.get('wp') or [], 'iq': x.get('ilq')}
        if J.get('v') == 2:
            o.update(two(x)); o['rg'] = x.get('reg') or {}
            for k_ in ('cast', 'dmg'):
                a_ = x.get(k_) or {}
                if a_.get('n', 0) >= 3: o[k_] = {'n': a_['n'], 'a': _mrg([y for y in a_['a'] if str(y[0]) in AB], AB, k_)}
                if a_.get('f') and k_ in o: o[k_]['f'] = 1
            kr = x.get('kr')
            if kr and kr.get('n'):
                q = {'n': kr['n'], 'il': kr.get('ilv'), 't': {'n': kr['tal']['n'], 'top': [[pc, pts(b)] for pc, b in kr['tal']['top']]}}; q.update(two(kr)); d2 = {}
                for i, (n, L) in kr['gear'].items():
                    if i in GS:
                        for id_, pc in L: d2.setdefault(GS[i], {}); d2[GS[i]][id_] = d2[GS[i]].get(id_, 0) + pc
                q['g'] = {k: sorted(([i, c] for i, c in d.items()), key=lambda z: -z[1])[:5] for k, d in d2.items()}; o['kr'] = q
        out[sp] = o
    if unk: print('와우로그 모르는 번호', sorted(unk)[:20], len(unk))
    kt = {str(r[1]) for o in out.values() for L in o['e'].values() for r in L if r[1]}   # 방어구 키트·영석·조준경: [이름, 그림, 능력치, 글, 부위]
    kit = {i: M['kit'][i] for i in sorted(kt) if i in (M.get('kit') or {})}
    r_ = {'k': kit, 'at': J['at'], 'boss': J['boss'], 'hours': (J.get('raid') or {}).get('hours'), 'rep': (J.get('raid') or {}).get('reports'), 's': out, 'i': {str(i): C[str(i)] for i in sorted(use) if str(i) in C}}
    if J.get('v') == 2:
        ua = {str(y[0]) for o in out.values() for k_ in ('cast', 'dmg') for y in (o.get(k_) or {}).get('a', [])}
        nk = dict(_nkt()); nk['Bandalar, Summit Guardian'] = '반달라'; ZN = {'a': '하이잘 정상', 'b': '지하굴', 'c': '오닉시아의 둥지', 'Hyjal Summit': '하이잘 정상', '하이잘 정상': '하이잘 정상', 'Barrow Deeps': '지하굴', '고분 지하': '지하굴', "Onyxia's Lair": '오닉시아의 둥지', '오닉시아': '오닉시아의 둥지'}
        for e_, y in (J.get('bt') or {}).items():
            if y.get('n') and not re.search('[가-힣]', y['n']):
                if y['n'] not in nk: unk[('boss', y['n'])] = 1; print('와우로그 우두머리 한글 없음', e_, y['n'])
                y['n'] = nk.get(y['n'], y['n'])
            y['z'] = ZN.get(y.get('z'), y.get('z') or '')
        r_.update({'v': 2, 'cap': J.get('cap'), 'ab': {k: v for k, v in AB.items() if k in ua}, 'tier': J.get('tier') or {}, 'bt': J.get('bt') or {}, 'dur': J.get('dur') or {}})
    return r_


_WCL = _wcl()
if _WCL:
    (ROOT / 'data' / 'wcl.json').write_text(json.dumps(_WCL, ensure_ascii=False, separators=(',', ':'), sort_keys=True), encoding='utf-8')
DVER = {k: fp(v) for k, v in {'rcp': 'data/rcp.json', 'tip': 'data/tip.json', 'fq': 'data/forg/quests.jsonl', 'rw': 'data/forg/rewards.jsonl', 'qdb': 'data/qdb/quests.jsonl', 'dgg': 'data/forg/dungeon-guide.json', 'm3': 'data/guides/dungeon-maps3d.json', 'rp': 'data/guides/dungeon-replays.json', 'fdt': 'data/guides/fdt-map.json', 'world': 'data/qdb/world.json', 'wy': 'data/wythic/dungeons.json', 'bag': 'data/qdb/item-bag.txt', 'mb': 'data/guides/method-boss.json', 'wcl': 'data/wcl.json'}.items()}
DVER['mb'] += fp('data/guides/icy-boss.json')   # 우두머리 공략 파일 둘 중 하나만 바뀌어도 새로 받게
# 장비 탭 「✨ 마부」 (data/ench.json, 앱 enchLoad — 마부 칸을 열 때만 받음)
(ROOT / 'data' / 'ench.json').write_text(json.dumps(_ench(), ensure_ascii=False, separators=(',', ':'), sort_keys=True), encoding='utf-8')
def _drop():
    """드랍 확률 data/drop.json — w 와우헤드 포에버 툴팁(data/qdb/drop-rate.txt, tools/drop-rate.py) · r 와우헤드에 없는 던전 장비 참고값(ref-drops.txt) · m 재료 떨구는 몹(mat-drops.txt) — 둘 다 tools/mat-drops.py(클래식 공개 자료)"""
    rows = lambda n: [l.split('|') for l in rd(Q / n).splitlines() if l and l[0] != '#'] if (Q / n).exists() else []
    num = lambda x: float('%.3g' % float(x))
    en = {f[0]: f[1] for f in rows('npc-en-ko.txt') if len(f) > 1}
    sl = SRC_TXT.split('\n'); lab = {}
    for l in items:
        f = l.split('|')
        if len(f) > 7 and f[0].isdigit(): lab[f[0]] = ' '.join(sl[int(z)] for z in f[7].split(';') if z.isdigit() and int(z) < len(sl))
    nz = lambda s: re.sub(r"[\s'’,·「」-]", '', s)
    o = {'w': {}, 'r': {}, 'm': {}}
    for f in rows('drop-rate.txt'):
        if len(f) < 4 or not f[1]: continue
        ko = _nkt().get(f[2].replace('\\"', '"')) or en.get(f[2].replace('\\"', '"')) or ''
        l_ = lab.get(f[0])
        if l_ is not None and '2~월드 드랍' in l_ and float(f[1]) < 1: continue      # 어느 몹이나 떨구는 월드 드랍: 한 몹의 확률이라 뺌
        o['w'][f[0]] = [num(f[1])] + ([ko] if ko and (l_ is None or nz(ko) not in nz(l_)) else [])
    for f in rows('ref-drops.txt'): o['r'][f[0]] = [[y[0], num(y[1])] for y in (x.split('~') for x in f[1].split('^'))]
    for f in rows('mat-drops.txt'):
        o['m'][f[0]] = [[y[1], y[2], y[3], int(y[4]), num(y[5])] + ([int(y[6] or 0)] + ([1] if y[7] else []) if y[6] or y[7] else []) for y in (x.split('~') for x in f[1].split('^'))]
    (ROOT / 'data/drop.json').write_text(json.dumps(o, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('드랍 확률: 와우헤드 %d · 참고 %d · 재료 %d' % tuple(len(o[k]) for k in 'wrm'))
_drop()
DVER['drop'] = fp('data/drop.json')
def _sim():
    """심스 추천 한 벌 data/sim.json — wowsims 포에버(MIT)가 특성마다 넣어 둔 세트(data/guides/sim-sets.json, tools/sim-sets.py)
    {at, s:{직업/특성:[{n,k,e:[[칸, 번호, 마부 이름, 마부 주문, 마부 아이템]…]}]}, x:{앱에 없는 번호:[이름, 까닭]}}"""
    p = ROOT / 'data/guides/sim-sets.json'
    if not p.exists(): return
    S, M = json.loads(rd(p)), json.loads(rd(ROOT / 'data/guides/wcl-map.json'))
    E = {e['i']: e['n'] for e in json.loads(rd(ROOT / 'data/ench.json'))['e']}; T = {'head': '1', 'neck': '2', 'shoulder': '3', 'back': '4', 'chest': '5', 'wrist': '6', 'hands': '7', 'waist': '8', 'legs': '9', 'feet': '10', 'ranged': '14'}
    KO = {'252487': '신비한 튼튼한 방어구 키트', '279258': '야생 가죽 방어구 키트', '18329': '신속의 영석', '18330': '집중의 영석', '12645': '토륨 방패 스파이크', '18172': '여명의 자연 장막', '18182': '여명의 오색 장막'}
    have = {l.split('|', 1)[0] for l in items}; no = {}; un = {}
    for L in S['s'].values():
        for s in L:
            e_ = []
            for sl, i, ef in s['e']:
                n, sp, it = '', 0, 0
                v = ef and (M['en'].get(str(ef)) or {}).get(T.get(sl, '13'))
                if v:
                    sp, it = v; n = E.get(sp) or (M['kit'].get(str(it)) or [''])[0] or KO.get(str(it)) or ('하급 비전 혼합물' if 11622 <= it <= 11649 else '')
                    if not n: un[(ef, sp, it)] = 1
                e_.append([sl, i] + ([n, sp, it] if n else []))
                if str(i) not in have: no[str(i)] = 1
            s['e'] = e_
    S['x'] = {i: ['이름 모르는 템', '앱 자료에 아직 없어요'] for i in no}
    # 비스 표 셋에 있는데 앱 장비 자료에 없는 번호 = 화면에 글만 나옴 → 빌드할 때 알림 (2026-12-29)
    B_ = _METH.get('bis') or {}; mi = {}
    for k_, v_ in (B_.get('s') or {}).items(): [mi.setdefault((r[1], r[2]), []).append('메소드 ' + k_) for r in (v_.get('r') or []) + (v_.get('rb') or []) if r[1] and str(r[1]) not in have]
    for k_, v_ in (B_.get('wh') or {}).items(): [mi.setdefault((r[1], (r + ['', ''])[3]), []).append('와우헤드 ' + k_) for r in (v_.get('pre') or []) + (v_.get('raid') or []) if r[1] and str(r[1]) not in have]
    for i in no: mi.setdefault((i, ''), []).append('와우심스')
    if B_.get('rnd'): B_['rnd'] = [i for i in B_['rnd'] if str(i) in have]
    # 메소드 레벨업 장비: 호드 짝 → 얼라이언스 번호 · 호드 퀘스트로만 얻는 것(능력치 자료에서 이미 뺀 것)은 목록에서 뺌
    eq_ = {l.split('|')[0]: l.split('|')[5] for l in rd(Q / 'item-equip.txt').splitlines() if l.count('|') >= 5}; hq_ = set(rd(Q / 'horde-quests.txt').split())
    for k_, v_ in (_METH.get('lv') or {}).items():
        g_ = []
        for r in v_.get('gear') or []:
            r[1] = _oid.get(str(r[1]), r[1])
            if str(r[1]) not in have:
                if eq_.get(str(r[1])) in hq_: print('  메소드 레벨업 장비에서 뺌(호드 퀘스트)', k_, r[1], r[3:]); continue
                mi.setdefault((r[1], ''), []).append('메소드 레벨업 ' + k_)
            g_.append(r)
        if v_.get('gear'): v_['gear'] = g_
    print('⚠ 비스 표에 있는데 앱에 없는 템 — data/guides/old-ids.json(번호 바꿈)이나 data/qdb/items-bis-add.txt(새 템)에 넣기:' if mi else '비스 표의 템이 모두 앱에 있음', mi or '')
    S.pop('_', None)
    (ROOT / 'data/sim.json').write_text(json.dumps(S, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('심스 한 벌', sum(len(L) for L in S['s'].values()), '· 앱에 없는 템', list(no), '· 이름 모르는 마부', list(un))
_sim()
DVER['sim'] = fp('data/sim.json')
DVER['ench'] = fp('data/ench.json')
# 경매장 「팔면 이득」 제작법 (data/ah-craft.txt, 앱 ahCraftLoad)
def _vko(t):
    """상인 줄(V|번호|이름|…)의 영어 이름 → 한글 (npc-en-ko.txt) — 계약서·재료 칸에 「Namdo Bizzfizzle」로 나왔음 (2026-12-24)"""
    out = []
    for l in t.split('\n'):
        f = l.split('|')
        if f[0] == 'V' and len(f) > 2 and re.match('[A-Za-z]', f[2]):
            f[2] = _npcko.get(f[2]) or _NPCK2.get(f[2]) or f[2]; l = '|'.join(f)
        out.append(l)
    return '\n'.join(out)
(ROOT / 'data' / 'ah-craft.txt').write_text(_vko(_ahcraft()), encoding='utf-8')
DVER['ahc'] = fp('data/ah-craft.txt')
# 전문기술 루트 계산 (data/pf-route.txt, 앱 pfRtLoad)
(ROOT / 'data' / 'pf-route.txt').write_text(_vko(_pfroute()), encoding='utf-8')
DVER['pfr'] = fp('data/pf-route.txt')
# 🔎 앱 전체 검색 (2026-12-18 사용자 「1번부터 5번 하고」 → ① 앱 전체 검색): 검색 창을 처음 열 때만 받는 작은 목록 — 첫 화면 자료(app-data.js)엔 안 넣음
#  data/search.txt  = R|전문기술|숙련|한글 이름|아이콘|만드는 템 번호|등급  (도안·마부)  ·  M|번호|한글 이름|아이콘|등급  (재료)
#  data/search-en.txt = 영어로 칠 때만 받음: r|전문기술|한글 이름|영어 · m|번호|영어 · i|장비 번호|영어
def _search_idx():
    PF = {'alchemy': 'alch', 'blacksmithing': 'bs', 'enchanting': 'ench', 'engineering': 'eng', 'leatherworking': 'lw',
          'tailoring': 'tail', 'cooking': 'cook', 'first-aid': 'fa', 'mining': 'mine'}
    cl = lambda x: re.sub(r'[|\r\n]+', ' ', str(x or '')).strip()
    lat = lambda x: bool(x) and bool(re.search(r'[A-Za-z]', x)) and not re.search(r'[가-힣]', x)
    pr = json.loads((ROOT / 'data' / 'wythic' / 'recipes.json').read_text(encoding='utf-8'))['profs']
    K, E, M, ME, seen = [], [], {}, {}, set()
    for pk, v in pr.items():
        pid = PF.get(pk)
        if not pid:
            continue
        for sp in v.get('spells') or []:
            ko = cl(sp.get('nameKo'))
            if not ko or (pid, ko) in seen:
                continue
            seen.add((pid, ko))
            cr = sp.get('creates') or {}
            K.append('|'.join(['R', pid, str(sp.get('learnedat') or 0), ko, cl(sp.get('icon') or cr.get('icon')).lower(), str(cr.get('id') or ''), str(cr.get('quality') if cr.get('quality') is not None else '')]))
            en = cl(sp.get('name'))
            if lat(en):
                E.append('|'.join(['r', pid, ko, en]))
        for mid, m in (v.get('mats') or {}).items():
            ko = cl(m.get('nameKo'))
            if ko and str(mid).isdigit() and mid not in M:
                M[mid] = '|'.join(['M', str(mid), ko, cl(m.get('icon')).lower(), str(m.get('quality') if m.get('quality') is not None else 1)])
                en = cl(m.get('name'))
                if lat(en):
                    ME[mid] = '|'.join(['m', str(mid), en])
    # 장비 영어 이름: 와포 아이템 자료 「영어 이름」 줄 → 애드온 자료 sub 앞부분 → 영어↔한글 표(한글 이름이 하나로 맞을 때만)
    have = {}
    for l in ITEMS_TXT.split('\n'):
        f = l.split('|')
        if len(f) > 12 and f[0].isdigit():
            have[int(f[0])] = f[12]
    IE = {}
    q = ROOT / 'data' / 'qdb'
    for fn in ('items-wowf.jsonl', 'items-addon.jsonl'):
        pth = q / fn
        if not pth.exists():
            continue
        for l in pth.read_text(encoding='utf-8').splitlines():
            try:
                o = json.loads(l)
            except Exception:
                continue
            i = o.get('id')
            if i not in have or i in IE:
                continue
            en = ''
            L = o.get('lines') or []
            if '영어 이름' in L:
                j = L.index('영어 이름')
                en = L[j + 1] if j + 1 < len(L) else ''
            if not lat(en):
                en = (o.get('sub') or '').split(' · ')[0]
            en = cl(en)
            if lat(en):
                IE[i] = en
    kv = {}
    pth = q / 'item-en-ko.txt'
    if pth.exists():
        for l in pth.read_text(encoding='utf-8').splitlines():
            a = l.split('|')
            if len(a) == 2 and a[0] and a[1]:
                kv.setdefault(a[1].strip(), set()).add(a[0].strip())
    for i, ko in have.items():
        if i not in IE and len(kv.get(ko, ())) == 1:
            en = cl(next(iter(kv[ko])))
            if lat(en):
                IE[i] = en
    E += list(ME.values()) + ['|'.join(['i', str(i), IE[i]]) for i in sorted(IE)]
    return '\n'.join(K + list(M.values())) + '\n', '\n'.join(E) + '\n'
_SI = _search_idx()
(ROOT / 'data' / 'search.txt').write_text(_SI[0], encoding='utf-8')
(ROOT / 'data' / 'search-en.txt').write_text(_SI[1], encoding='utf-8')
DVER['gs'] = fp('data/search.txt')
DVER['gse'] = fp('data/search-en.txt')
# 길 따라 동선 격자(data/route/*.png, tools/route/build_grid.py): 파일 전체 지문 하나 + 있는 지역 번호
_rg = sorted((ROOT / 'data' / 'route').glob('*.png'))
DVER['rg'] = hashlib.md5(b''.join(p.read_bytes() for p in _rg)).hexdigest()[:10] if _rg else '0'
DVER['rgz'] = [int(p.stem) for p in _rg]
# 퀘스트 보상인데 퀘스트를 끝내려면 평판이 필요한 것 (BiS QA P2: 세나리우스의 힘 21188 = 「영웅의 전투장비」, 세나리온 의회 확고한 동맹)
#  퀘스트 글의 「○○로부터 확고한 동맹 이상의 평판」을 읽어 출처 줄 번호 → [세력, 평판 단계(4 중립 … 8 확고한 동맹)]
_REPLV = {'중립': 4, '약간 우호적': 5, '우호적': 6, '매우 우호적': 7, '확고한 동맹': 8}
_QO = {}
if (Q / 'quests.jsonl').exists():
    for _line in rd(Q / 'quests.jsonl').splitlines():
        try:
            _q = json.loads(_line)
        except Exception:
            continue
        _m = re.search(r"([가-힣A-Za-z' ]+?)\s*(?:로부터|으로부터|에게서|에게|의|에서)\s*(확고한 동맹|매우 우호적|약간 우호적|우호적|중립)\s*이상의 평판", _q.get('o') or '')
        if _m:
            # 앞말(「이 퀘스트를 완료하려면」·「또한」·「개」) 떼고 세력 이름만: 알려진 세력 이름이면 그것, 아니면 마지막 두 낱말
            _fn = _m.group(1).strip()
            _kn = next((k for k in ('세나리온 의회', '잔달라 부족', '노즈도르무 혈족', '은빛 여명회', '아르젠트 여명회', '서리늑대 부족', '스톰파이크 경비대', '목재 정령', '히드락시안 군주', '브루드 군주') if _fn.endswith(k)), None)
            _QO[str(_q['id'])] = [_kn or ' '.join(_fn.split()[-2:]), _REPLV[_m.group(2)]]
SRC_REP = {}
for _i, _l in enumerate(SRC_TXT.split('\n')):
    _f = _l.split('~')
    if len(_f) >= 3 and _f[0] == '1':
        _m = re.search(r'(?:quest=|/quest/)(\d+)', _f[2])
        if _m and _m.group(1) in _QO:
            SRC_REP[_i] = _QO[_m.group(1)]
# 퀘스트 이름에 평판 단계가 있는 것: 은빛 여명회 「희귀한 전투 장비: 여명회에 약간 우호적」 등 (BiS QA 역할 설정 비교: 불굴의 고리 22680)
for _i, _l in enumerate(SRC_TXT.split('\n')):
    _f = _l.split('~')
    if len(_f) >= 2 and _f[0] == '1' and _i not in SRC_REP:
        _m = re.search(r'여명회(?:에|의)\s*(확고한 동맹|매우 우호적|약간 우호적|우호적)\s*$', _f[1])
        if _m:
            SRC_REP[_i] = ['은빛 여명회', _REPLV[_m.group(1)]]
print('평판이 필요한 퀘스트 보상 출처', len(SRC_REP))
# 템 자체에 필요한 평판 (게임 툴팁 「감시자: 확고한 동맹 평판 필요」, 애드온 items-addon.jsonl) → 번호 → [세력, 단계]
#  평판 상인 템(감시관 인장·톱니항 상인 템 등)에 「🏅 … 필요」 표시 (퀘스트 평판 D_SRCREP과 같은 칩)
ITEM_REP = {}
if (Q / 'items-addon.jsonl').exists():
    _have_ir = set(int(l.split('|', 1)[0]) for l in ITEMS_TXT.split('\n') if l)
    for _line in rd(Q / 'items-addon.jsonl').splitlines():
        try:
            _o = json.loads(_line)
        except Exception:
            continue
        if _o.get('id') not in _have_ir:
            continue
        for _t in _o.get('lines') or []:
            _m = re.match(r'^(.+?):\s*(확고한 동맹|매우 우호적|약간 우호적|우호적|중립적|중립) 평판 필요$', str(_t).strip())
            if _m:
                ITEM_REP[_o['id']] = [_m.group(1).strip(), _REPLV[_m.group(2).replace('중립적', '중립')]]
                break
print('평판이 필요한 템', len(ITEM_REP))
# 고유 장착 묶음 (게임 툴팁 「고유 장착 아이템: 감시자의 인장 (1)」) → 번호 → 묶음 이름. 같은 묶음은 하나만 낄 수 있음(반지 둘·장신구 둘·장인 등급 방어구 넷 중 하나)
#  앱 추천·채우기가 같은 묶음 둘을 함께 끼우지 않게 (1~3 재검증: 영민함의 감시자 인장 + 감시관 인장을 두 반지 칸에 같이 넣던 것)
ITEM_UNIQ = {}
if (Q / 'items-addon.jsonl').exists():
    for _line in rd(Q / 'items-addon.jsonl').splitlines():
        try:
            _o = json.loads(_line)
        except Exception:
            continue
        if _o.get('id') not in _have_ir:
            continue
        for _t in _o.get('lines') or []:
            _m = re.match(r'^고유 장착 아이템: (.+) \(1\)$', str(_t).strip())
            if _m:
                ITEM_UNIQ[_o['id']] = _m.group(1).strip()
                break
print('고유 장착 묶음 템', len(ITEM_UNIQ))
# 세력 평판으로 사는 것 (게임 ItemSparse MinFactionID·MinReputation, tools/itemcache/rep_items.py) → 세력 번호 → [[번호, 단계, 종류, 하위 종류, 요구 레벨], …]
#  앱 「🏅 평판작 추천」: 「약간 우호적 → 반지 2 · 도안 8」처럼 다음 단계에 열리는 것 (장비 이름은 앱 장비 자료, 도안은 내 전문기술과 맞춰 봄)
REP_ITEMS = {}
if (Q / 'rep-items.txt').exists():
    for _l in rd(Q / 'rep-items.txt').splitlines():
        if not _l or _l.startswith('#'):
            continue
        _a = [int(x) for x in _l.split('|')[:6]]
        REP_ITEMS.setdefault(str(_a[1]), []).append([_a[0]] + _a[2:6])
# 무기 공격력 최소·최대·속도 (장비 비교 「실제 수치」) — 게임 애드온 툴팁(a)을 먼저, 없으면 wowf.io 포에버 툴팁(w). 둘 다 없으면 안 넣음(앱에서 「자료 없음」)
def _wdmg():
    import sys
    sys.path.insert(0, str(A))
    from items_wowf import weapon_dmg
    wid = set()
    for l in ITEMS_TXT.split('\n'):
        f = l.split('|')
        if len(f) > 3 and f[3].startswith('2.'):
            wid.add(int(f[0]))
    got = {}
    for fn, tag in (('items-wowf.jsonl', 'w'), ('items-addon.jsonl', 'a')):
        if not (Q / fn).exists():
            continue
        for l in rd(Q / fn).splitlines():
            if not l:
                continue
            o = json.loads(l)
            if o.get('none') or o.get('id') not in wid:
                continue
            r = weapon_dmg(o.get('lines'))
            if r:
                got[o['id']] = (r[0], r[1], r[2], tag)
    # wowf.io·애드온에 없던 무기는 Wowhead 템 XML 값(h)으로 (items-wh.txt 6번째 칸 「최소-최대-속도」)
    if (Q / 'items-wh.txt').exists():
        for l in rd(Q / 'items-wh.txt').splitlines():
            g = l.split('|')
            if l.startswith('#') or len(g) < 6 or not g[5] or not g[0].isdigit() or int(g[0]) not in wid or int(g[0]) in got:
                continue
            lo, hi, sp = g[5].split('-')
            got[int(g[0])] = (int(lo), int(hi), float(sp), 'h')
    if (Q / 'items-raid-ws.txt').exists():  # wowsims 값(끝 칸 「최소-최대-속도」)
        for l in rd(Q / 'items-raid-ws.txt').splitlines() + rd(Q / 'items-bis-add.txt').splitlines():
            g = l.split('|')
            if not l.startswith('#') and len(g) > 15 and g[15] and int(g[0]) in wid and int(g[0]) not in got:
                lo, hi, sp = g[15].split('-')
                got[int(g[0])] = (int(lo), int(hi), float(sp), 'h')
    print('무기 공격력·속도', len(got), '/', len(wid))
    return ';'.join('%d,%d,%d,%g,%s' % ((k,) + got[k]) for k in sorted(got))
WDMG_TXT = _wdmg()
def _vnz():
    """상인 출처(「상인 · 이름」 · 「상인 · 이름 · 평판」)의 상인 이름 → 지역: 도안 상인 자료(data/qdb/recipe-npcs.json)에 있는 상인만.
    같은 이름인데 지역이 다른 상인은 뺌. 앱 🎯 부위별 목표 템 「상인 · 지역」 줄(rmHow) — 자료에 없으면 지역을 안 씀"""
    rn = json.loads(rd(Q / 'recipe-npcs.json')) if (Q / 'recipe-npcs.json').exists() else {}
    zs = {}
    for v in rn.values():
        if isinstance(v, list) and len(v) > 3 and v[0] and v[3]:
            zs.setdefault(str(v[0]).strip(), set()).add(str(v[3]).strip())
    out = {}
    for l in SRC_TXT.split('\n'):
        f = l.split('~')
        if len(f) > 1 and f[0] in ('5', '6', '7', '8', '9') and f[1].startswith('상인 · '):
            nm = f[1].split(' · ')[1].strip()
            if len(zs.get(nm) or ()) == 1:
                out[nm] = next(iter(zs[nm]))
    print('상인 지역', len(out))
    return out
print('평판 아이템', sum(len(v) for v in REP_ITEMS.values()), '세력', len(REP_ITEMS))
data = '\n'.join([
    'const D_VER=' + json.dumps(DVER) + ';',
    'const D_SRCREP=' + json.dumps(SRC_REP, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_P2=' + json.dumps(_P2, separators=(',', ':')) + ',D_HO=' + json.dumps(sorted(set(_HO)), separators=(',', ':')) + ';',
    'const D_IREP=' + json.dumps(ITEM_REP, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_FST=' + json.dumps(sorted(set(globals().get('_FST', []))), separators=(',', ':')) + ';',
    'const D_UNIQ=' + json.dumps(ITEM_UNIQ, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_REPI=' + json.dumps(REP_ITEMS, separators=(',', ':')) + ';',
    '/* 와포 도우미 자료 — forg.gg 공개 페이지에서 GitHub Actions로 모은 것 (tools/forg-*.mjs) */',
    _items_js(ITEMS_TXT),
    'const D_WDMG=' + js_str(WDMG_TXT) + ';',
    'const D_SRC=' + js_str(SRC_TXT) + ';',
    'const D_VNZ=' + json.dumps(_vnz(), ensure_ascii=False, separators=(',', ':'), sort_keys=True) + ';',
    'const D_QLV=' + json.dumps(QLV, separators=(',', ':')) + ';',
    'const D_GUIDE=' + json.dumps(_guide(), separators=(',', ':')) + ';',
    # 게임 퀘스트 캐시에서 확인한 레벨·최소 레벨·목표 글 (tools/qdb/gamecache.py → data/qdb/quest-game.txt)
    'const D_QGAME=' + json.dumps([[int(f[0]), int(f[1]), int(f[2]), f[3]] for f in (l.split('|', 3) for l in (rd(Q / 'quest-game.txt').splitlines() if (Q / 'quest-game.txt').exists() else []) if l and not l.startswith('#'))], ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_QX=' + json.dumps([int(x) for x in (rd(Q / 'quests-nolist.txt').split() if (Q / 'quests-nolist.txt').exists() else [])], separators=(',', ':')) + ';',
    'const D_QCR=' + json.dumps(_qcr(), separators=(',', ':')) + ';',
    'const D_QNEW=' + json.dumps(_qnew(), separators=(',', ':')) + ';',
    'const D_QPEND=' + json.dumps(_qpend(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_QN=' + json.dumps(_qnmap(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_HQ=' + json.dumps([int(x) for x in (rd(Q / 'horde-quests.txt').split() if (Q / 'horde-quests.txt').exists() else [])], separators=(',', ':')) + ';',
    'const D_SIMW=' + (rd(F / 'sim-weights.json') if (F / 'sim-weights.json').exists() else '{}') + ';',
    # wowsims 포에버 Current EP (data/wowsims/ep.json ← app/wowsims_ep.py ← ep.txt, 2026-12-21) — 원본(raw)은 앱에 안 넣음
    'const D_WSEP=' + (json.dumps(dict({k: v for k, v in json.loads(rd(ROOT / 'data' / 'wowsims' / 'ep.json')).items() if k != 'raw'}, heal=_ws_heal()), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data' / 'wowsims' / 'ep.json').exists() else '{}') + ';',
    'const D_DGL=' + js_str(_dgl()) + ';',
    'const D_DQ=' + js_str(_dq()) + ';',
    'const D_NKT=' + json.dumps(_nkt_used(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_NPCKO=' + json.dumps(_npcko_q(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_RWNM=' + json.dumps(_rwnm(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_LVL=' + _lvl_pack(_lvl_ok(_lvl_forever(rd(F / 'leveling.txt')))) + ';',
    # 5781(불의군주 록코르)은 와우헤드 그림 파일이 깨져 검은 동그라미로 보임 → 주소만 비움(줄은 그대로: 줄 수로 보스 순서를 맞추는 곳이 있음)
    'const D_BOSS=' + js_str(re.sub(r'https://\S+/149/5781\.webp', '', rd(F / 'bosses.txt')) if (F / 'bosses.txt').exists() else '') + ';',
    'const D_FACE=' + js_str(rd(ROOT / 'data/guides/npc-face.txt').strip()) + ';',
    'const D_AB=' + js_str('\n'.join(l for l in rd(ROOT / 'data/guides/abilities.txt').split('\n') if l and not l.startswith('# '))) + ';',
    'const D_CLS=' + json.dumps(_cls_lite(slim), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_CAMP=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/camp.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/camp.json').exists() else '{}') + ';',
    'const D_METH=' + json.dumps({k: v for k, v in _METH.items() if k not in ('src', 'pages')}, ensure_ascii=False, separators=(',', ':')).replace('Brooch of the Wardens', '감시자의 브로치').replace('「Secret of the Barrow Deeps」를', '「지하굴의 비밀」을').replace('Secret of the Barrow Deeps', '지하굴의 비밀').replace('Thera Duskwhisper', '테라 더스크위스퍼').replace("Vord'anaar Prison", '보르다나르 감옥') + ';',
    # 📘 Method 우두머리 공략(data/guides/method-boss.json, 만드는 곳 /mnt/project-files/wowf-method/tools/method_boss.py) — 자료는 던전 탭에서 따로 받고, 여기엔 어느 던전·레이드에 공략이 있는지(우두머리 수)만 (2026-12-19)
    'const D_MBS=' + json.dumps(_mbs(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_DLV=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/deliver.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/deliver.json').exists() else '{}') + ';',
    'const D_LEG=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/legacy.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/legacy.json').exists() else '{}') + ';',
    'const D_ZONEN=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/zones-new.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/zones-new.json').exists() else '{}') + ';',
    'const D_SCHED=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/schedule.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/schedule.json').exists() else '{}') + ';',
    'const D_LIB=' + (json.dumps(json.loads(rd(ROOT / 'data/guides/library-books.json')), ensure_ascii=False, separators=(',', ':')) if (ROOT / 'data/guides/library-books.json').exists() else '{}') + ';',
    PROFS_JS,
    'const PICO=' + json.dumps(PICO, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_MATID=' + json.dumps(MATID, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_PTR=' + json.dumps(PTR, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_SETS=' + json.dumps(_sets(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_SETX=' + json.dumps(_setx(), ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_T1=' + json.dumps(D_T1, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_EFFT=' + json.dumps(_EFT, ensure_ascii=False, separators=(',', ':')) + ';',
    'const D_EFFS=' + json.dumps(_EFS[0], ensure_ascii=False, separators=(',', ':')).replace('.0,', ',').replace('.0]', ']').replace('.0}', '}') + ',D_EFF0=new Set(' + json.dumps(sorted(int(x) for x in _EFS[1] if re.search(r'(?:^|\n)' + x + r'\|(?:[^|\n]*\|){5}1\|', ITEMS_TXT)), separators=(',', ':')) + ');',
    'const D_BIND=' + json.dumps(_bind(), ensure_ascii=False, separators=(',', ':')) + ';',
    rd(A / 'hubs.js'),
])
# ⚡ 홈 첫 그리기에 안 쓰는 자료는 app-more.js 로 (2026-12-22) — 앱 맨 바깥 문장이 바로 쓰는 것은 넣으면 안 됨(앱이 안 열림)
_LATER_D = {'D_METH', 'PROFS', 'PROFS_S', 'PROFS_M', 'PROF_TIPS', 'D_LEG', 'D_DLV', 'D_PTR'}
def _data_split(t):
    ms = list(re.finditer(r'(?m)^(?:const|let) ([A-Za-z_0-9]+)=', t)); keep = [t[:ms[0].start()]]; more = []
    for a, b in zip(ms, ms[1:] + [None]):
        (more if a.group(1) in _LATER_D else keep).append(t[a.start():b.start() if b else len(t)])
    return ''.join(keep), ''.join(more)
data, more_data = _data_split(data)
more_data += '\nconst D_CLSX=' + json.dumps(_CLSX, ensure_ascii=False, separators=(',', ':')) + ';\nfor(const k in D_CLSX){const C=D_CLS[k],X=D_CLSX[k];X.l.forEach((d,i)=>{if(C.learns[i])C.learns[i][6]=d});for(const t in X.t)if(C.talents[t])C.talents[t][4]=X.t[t]}\n'
ver = hashlib.md5(data.encode()).hexdigest()[:8]
(ROOT / 'app-data.js').write_text(data.rstrip() + '\n/*wfh:' + ver + '*/', encoding='utf-8')   # 끝 표시: 아래 _vend 설명
app = rd(A / 'app.js') + '\n' + rd(A / 'gearcalc.js') + ('\n' + rd(A / 'report.js') if (A / 'report.js').exists() else ''); css = rd(A / 'style.css') + ('\n' + rd(A / 'theme.css') if (A / 'theme.css').exists() else '')
css += ('\n' + rd(A / 'report.css') if (A / 'report.css').exists() else '')
# 🎨 글씨 크기·모서리를 몇 단계로 맞춤 (2026-12-22 그래픽 정리): 글씨 31가지 → 12·13·14·16·20·24(30px부터는 그림 글자라 그대로), 모서리 39가지 → 4·8·12px·알약·동그라미.
#   원래 파일(style.css 등)에는 예전 숫자가 남아 있어도 빌드가 맞춤 → 새 화면을 만들 때 아무 숫자나 써도 이 단계로 들어감. 꼭 그 크기여야 하면 /*=*/ 를 숫자 뒤에
def _fstep(v):
    v = float(v)
    return next((b for a, b in ((12.4, 12), (13.4, 13), (14.9, 14), (17.9, 16), (21.9, 20), (29.9, 24)) if v <= a), None)
def _rstep(v):
    v = float(v)
    return 0 if v == 0 else 2 if v < 3 else 4 if v <= 5 else 8 if v <= 10 else 12 if v <= 16 else 999
_PAL = [l.strip().lstrip('#') for l in rd(A / 'palette.txt').splitlines() if re.match(r'#[0-9a-f]{6}$', l.strip())] if (A / 'palette.txt').exists() else []
def _oklab(c):
    f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    r, g, b = (f(x / 255) for x in c)
    l, m, s_ = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3), (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3), (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    return .2104542553 * l + .7936177850 * m - .0040720468 * s_, 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s_, .0259040371 * l + .7827717662 * m - .8086757660 * s_
_PALC = [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in _PAL]; _PALL = [_oklab(c) for c in _PALC]; _PALM = {}
def _pal(c):
    """가장 가까운 앱 색 — 눈에 띄게 다르면(새로 정한 색) 그대로"""
    if c not in _PALM:
        q = _oklab(c); ds = [((q[0] - l[0]) ** 2 + 4 * (q[1] - l[1]) ** 2 + 4 * (q[2] - l[2]) ** 2) ** .5 for l in _PALL]
        k = min(range(len(ds)), key=ds.__getitem__) if ds else -1
        _PALM[c] = _PALC[k] if k >= 0 and ds[k] < .075 else c
    return _PALM[c]
def _norm_col(t):
    def hx(m):
        h = m.group(1)
        if len(h) not in (3, 4, 6, 8): return m.group(0)
        w = ''.join(x * 2 for x in h) if len(h) < 6 else h
        return '#%02x%02x%02x' % _pal(tuple(int(w[i:i + 2], 16) for i in (0, 2, 4))) + w[6:8].lower()
    def body(b):   # { … } 안만 — 고르개(#app 등)는 건드리지 않음
        b = re.sub(r'(?<![\w&/])#([0-9a-fA-F]{3,8})\b', hx, b.group(0))
        return re.sub(r'(rgba?\()\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)', lambda m: m.group(1) + '%d,%d,%d' % _pal(tuple(int(m.group(i)) for i in (2, 3, 4))), b)
    return re.sub(r'\{[^{}]*\}', body, t)
def _norm_css(t):
    t = _norm_col(t)
    f = lambda m: m.group(0) if _fstep(m.group(2)) is None else m.group(1) + str(_fstep(m.group(2))) + 'px'
    t = re.sub(r'(font-size:\s*)([\d.]+)px(?!/\*=)', f, t)
    t = re.sub(r'(font:\s*(?:(?:italic|normal|bold|[1-9]00)\s+)*)([\d.]+)px(?!/\*=)', f, t)
    return re.sub(r'(border(?:-(?:top|bottom)-(?:left|right))?-radius:)([^;}]+)', lambda m: m.group(1) + re.sub(r'([\d.]+)px(?!/\*=)', lambda k: (str(_rstep(k.group(1))) + 'px') if _rstep(k.group(1)) else '0', m.group(2)), t)
css = _norm_css(css)
# 글씨 크기 설정(--fs 배율): 모든 font-size px를 배율과 곱함
css = re.sub(r'font-size:\s*([\d.]+)px', r'font-size:calc(\1px*var(--fs,1))', css)
css = re.sub(r'(font:\s*(?:(?:italic|normal|bold|[1-9]00)\s+)*)([\d.]+)px', r'\1calc(\2px*var(--fs,1))', css)
# 새 화면(preview.css)은 2026-11-19부터 실제 앱에도 — 글씨 크기 조절(--fs)도 같이
pcss = ''
if (A / 'preview.css').exists():
    pcss = rd(A / 'preview.css') + ('\n' + rd(A / 'search.css') if (A / 'search.css').exists() else '')  # search.css = 🔎 앱 전체 검색 (2026-12-18)
    pcss = _norm_css(pcss)
    pcss = re.sub(r'font-size:\s*([\d.]+)px', r'font-size:calc(\1px*var(--fs,1))', pcss)
    pcss = re.sub(r'(font:\s*(?:(?:italic|normal|bold|[1-9]00)\s+)*)([\d.]+)px', r'\1calc(\2px*var(--fs,1))', pcss)
# 손으로 고치는 비스 자료(app-more.js로 나감)도 넣음 — 예전엔 비스만 바꾸면 「사이트 업데이트」 시각이 그대로였고, 켜 둔 앱도 새것을 안 받았음 (2026-12-31)
gver = ''.join(hashlib.md5(rd(ROOT / 'data/guides' / f).encode()).hexdigest() for f in ('method.json', 'wh-bis.json', 'sim-sets.json'))
aver = hashlib.md5((app + css + ver + gver).encode()).hexdigest()[:6]
if pcss:
    css = css + '\n' + pcss
# 화면 아래에 「사이트 업데이트 날짜」를 보여 줌. 내용이 그대로면 예전 날짜를 그대로 둠(자동 갱신 때 괜히 바뀌지 않게)
#   (12/18부터 이 표시는 app-code.js 맨 위 주석에 있음 — 그 전 빌드는 index.html 안이라 둘 다 찾음)
import datetime
_prev = ''.join((ROOT / f).read_text(encoding='utf-8') for f in ('app-code.js', 'index.html') if (ROOT / f).exists())
_m = re.search(r'/\* v' + aver + r' @([^*]+) \*/', _prev)
stamp = _m.group(1) if _m else datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%m/%d %H:%M')
app = app.replace("'__BUILD__'", repr(stamp))
# ⚡ 첫 화면 가볍게 (2026-12-18 사용자 「1번부터 5번 하고」 → ⑤ 처음 열 때 5.6MB라 폰 데이터로 느림)
#   예전: index.html 하나에 앱 코드·꾸밈(CSS)을 다 넣어(2.4MB) 앱을 고칠 때마다 열면 통째로 다시 받았음
#   지금: index.html은 껍데기만(몇 KB). 앱 코드(app-code.js)·꾸밈(app-style.css)·자료(app-data.js)는 주소에 버전을 붙인 따로 파일
#         → 바뀐 것만 다시 받고 나머지는 폰에 저장해 둔 것(sw.js)을 씀. 설명 주석·줄 앞 빈칸은 뺌(app/slim.py — 코드 글자는 그대로)
#   ⚠ 깃허브 자동 빌드(.github/workflows forg-data·wythic)의 git add 줄에 app-code.js app-style.css 도 넣어야 함
import subprocess, sys as _sys
_sys.path.insert(0, str(A))
import slim
def _slim_js(src):
    try:
        out = slim.js(src)
    except Exception as e:
        print('⚠ 앱 코드 줄이기 건너뜀(원래 코드 씀):', e)
        return src
    try:  # node가 있으면 문법만 한 번 더 확인 — 이상하면 원래 코드
        tmp = ROOT / '.slim-check.js'
        tmp.write_text(out, encoding='utf-8')
        r = subprocess.run(['node', '--check', str(tmp)], capture_output=True, text=True, timeout=120)
        tmp.unlink()
        if r.returncode != 0:
            print('⚠ 줄인 앱 코드 문법 오류 → 원래 코드 씀:', r.stderr[:300])
            return src
    except (FileNotFoundError, subprocess.TimeoutExpired):
        pass
    return out
def _slim_css(src):
    try:
        return slim.css(src)
    except Exception as e:
        print('⚠ 꾸밈 줄이기 건너뜀(원래 것 씀):', e)
        return src
code = _slim_js(app); more_code = ''
try:   # 나중에 받을 함수 떼기(app/later.txt). 이상하면 예전처럼 한 파일로
    _ln = {x.strip() for x in rd(A / 'later.txt').splitlines() if x.strip() and not x.startswith('#')}
    _k, _m, _mv, _al = slim.split(code, _ln)
    for _t in (_k, _m):
        _tmp = ROOT / '.split-check.js'; _tmp.write_text(_t, encoding='utf-8')
        try: _r = subprocess.run(['node', '--check', str(_tmp)], capture_output=True, text=True, timeout=120)
        finally: _tmp.unlink()
        if _r.returncode: raise ValueError(_r.stderr[:200])
    code, more_code = _k, _m
    print('나중에 받는 함수', len(_mv), '/', len(_al), '· 목록에 있는데 없는 이름', len(_ln - set(_mv)))
except Exception as e:
    print('⚠ 코드 나누기 건너뜀(한 파일로):', e)
code = '/* v' + aver + ' @' + stamp + ' */\n' + code
more = more_data + more_code + 'MORE_OK();\n'
mver = hashlib.md5(more.encode()).hexdigest()[:8]
# 파일 맨 끝에 「/*wfh:버전*/」 (2026-12-24): 서버가 바뀌는 순간에 새 주소로 옛 파일이 오면 폰에 그대로 저장돼 다음 업데이트까지 앱이 깨져 있었음
#   → sw.js 와 아래 첫 화면 코드가 이 표시를 보고, 주소의 버전과 다르면 저장하지 않고 다시 받음
_vend = lambda t, v: t.rstrip() + '\n/*wfh:' + v + '*/'
# 정규식 뒤돌아보기((?<= · (?<!)는 iOS 16.3 이하가 못 읽어 앱 전체가 안 열림 → app.js 의 cutAt 을 쓸 것
import re as _re2
for _n, _t in (('app-code.js', code), ('app-more.js', more)):
    if _re2.search(r'\(\?<[=!]', _t):
        raise SystemExit('✋ ' + _n + ' 에 정규식 뒤돌아보기 (?<= 또는 (?<! 가 있어요 — 옛 아이폰에서 앱이 안 열려요. cutAt() 을 써 주세요: ' + _t[max(0, _re2.search(r'\(\?<[=!]', _t).start() - 60):][:140])
(ROOT / 'app-more.js').write_text(_vend(more, mver), encoding='utf-8')
style = _slim_css(css)
cver = hashlib.md5(code.encode()).hexdigest()[:8]
sver = hashlib.md5(style.encode()).hexdigest()[:8]
(ROOT / 'app-code.js').write_text(_vend(code, cver), encoding='utf-8')
(ROOT / 'app-style.css').write_text(_vend(style, sver), encoding='utf-8')
_boot_err = "wfhErr('자료를 못 받았어요. 인터넷을 확인한 뒤 다시 열어 주세요')"
html = f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#15130f">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="img/apple-touch-icon.png"><link rel="icon" href="img/icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="와포 도우미"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>와포 도우미</title>
<meta name="description" content="와우 포에버 얼라이언스 레벨업·장비·퀘스트·던전 도우미">
<meta property="og:type" content="website"><meta property="og:site_name" content="와포 도우미"><meta property="og:title" content="와포 도우미"><meta property="og:description" content="와우 포에버 얼라이언스 레벨업·장비·퀘스트·던전·레이드 도우미"><meta property="og:url" content="https://misfits980.github.io/WOWF-helper-/"><meta property="og:image" content="https://misfits980.github.io/WOWF-helper-/img/icon-512.png"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta property="og:locale" content="ko_KR"><meta name="twitter:card" content="summary">
<link rel="preload" href="app-data.js?v={ver}" as="script"><link rel="preload" href="app-code.js?v={cver}" as="script">
<style>html,body{{margin:0;background:#15130f;color:#ece6d8}}.boot{{padding:40px;text-align:center;color:#a59d8c}}</style>
<link rel="stylesheet" href="app-style.css?v={sver}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap" media="print" onload="this.media='all'">
</head>
<body><div id="app"><p class="boot">불러오는 중…</p></div>
<script>/* 앱이 못 열렸을 때 나갈 길: 폰에 저장해 둔 앱 파일만 지우고(기록은 그대로) 새로 받아 다시 엶 */
function wfhErr(t){{var a=document.getElementById('app');if(a)a.innerHTML='<p class="boot">'+t+'<br><small>내 기록은 그대로 있어요</small><br><br><button onclick="wfhFix()">다시 열기</button></p>'}}
function wfhFix(){{var go=function(){{location.reload()}};setTimeout(go,3000);try{{caches.keys().then(function(k){{return Promise.all(k.filter(function(x){{return x.indexOf('wfh-')===0}}).map(function(x){{return caches.delete(x)}}))}}).then(go,go)}}catch(e){{go()}}}}</script>
<script src="app-data.js?v={ver}" onerror="{_boot_err}"></script>
<script>window.WFH_MORE='app-more.js?v={mver}'</script>
<script src="app-code.js?v={cver}" onerror="{_boot_err}"></script>
<script>if(!window.WFH_OK&&!/못 받았어요/.test(document.getElementById('app').textContent))wfhErr('앱을 여는 데 문제가 생겼어요')</script>
<script>/* 앱 파일을 폰에 저장(sw.js) — 처음 연 날에도 저장해 두어 다음엔 바뀐 것만 받음 */
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>{{navigator.serviceWorker.register('sw.js').catch(()=>{{}});
 navigator.serviceWorker.ready.then(()=>caches.open('wfh-app-v1')).then(async c=>{{const ks=await c.keys();
  /* 첫 화면 글(index.html)도 — 처음 열 때는 sw.js가 아직 없어서 저장이 안 됐고, 한 번만 열어 본 사람은 인터넷이 끊기면 앱이 안 열렸음 */if(!(await c.match('./')))try{{const r=await fetch('./');if(r.ok)await c.put('./',r)}}catch(_){{}}
  for(const u of ['app-data.js?v={ver}','app-code.js?v={cver}','app-more.js?v={mver}','app-style.css?v={sver}'].map(x=>new URL(x,location.href))){{if(await c.match(u.href))continue;
   try{{const r=await fetch(u.href);if(!r.ok||!(await r.clone().text()).endsWith('/*wfh:'+u.searchParams.get('v')+'*/'))continue;for(const k of ks){{const ku=new URL(k.url);if(ku.pathname===u.pathname&&ku.search!==u.search)await c.delete(k)}}await c.put(u.href,r)}}catch(_){{}}}}}}).catch(()=>{{}})}})</script>
</body></html>'''
(ROOT / 'index.html').write_text(html, encoding='utf-8')
print('index.html', len(html), 'app-code.js', len(code), 'app-more.js', len(more), 'app-style.css', len(style), 'app-data.js', len(data))

# 🧪 미리보기 주소(preview/): 2026-12-01 새 화면을 실제 앱에 다 넣어서 없앰 — 예전 주소로 오면 실제 앱으로 보냄(?qa·#링크 그대로)
#    (미리보기는 기록이 따로라 실제로 써 볼 수가 없었음 — 사용자 「미리보기인데 써보는게 똑바로될까?」) · 예전 미리보기 기록(wowf2_pv)은 안 건드림
(ROOT / 'preview').mkdir(exist_ok=True)
(ROOT / 'preview' / 'index.html').write_text('''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=../">
<title>와포 도우미</title>
<script>location.replace('../'+location.search+location.hash)</script>
</head><body style="background:#15130f;color:#ece6d8;font-family:sans-serif;padding:30px">
<p>새 화면은 이제 실제 앱에 다 들어갔어요. <a href="../" style="color:#e8c06a">와포 도우미로 가기</a></p>
</body></html>
''', encoding='utf-8')
print('preview/index.html → 실제 앱으로 보냄')

# 애드온용 보스 공략 (abilities.txt → BossTips.lua): 한글·영어 보스 이름 둘 다로 찾기
def _boss_lua():
    dgg = json.loads(rd(ROOT / 'data/forg/dungeon-guide.json'))
    en2ko = {}
    for slug, g in dgg.items():
        for st in g.get('steps', []):
            if st.get('en') and st.get('nm'):
                en2ko.setdefault(slug, {})[st['en']] = st['nm']
    LB = {'dz': '위험', 'int': '끊기', 'av': '피하기', 'add': '쫄', 'tk': '탱커', 'hl': '치유', 'info': '참고'}
    DK = {'magic': '마법', 'curse': '저주', 'poison': '독', 'disease': '질병', 'purge': '정화'}
    cur = None; boss = None; T = {}
    for l in rd(ROOT / 'data/guides/abilities.txt').split('\n'):
        if not l or l.startswith('# '):
            continue
        if l[0] == '@':
            cur = l[1:]; continue
        if l[0] == '#':
            boss = l[1:]; T.setdefault((cur, boss), []); continue
        f = l.split('|')
        if len(f) < 5 or not boss:
            continue
        t, _, k = f[0].partition(':')
        lab = ('해제(' + DK.get(k, k) + ')') if t == 'dis' else LB.get(t, t)
        x = f[4].split('→')
        tip = (f[1] + ' — ' + x[-1].strip()) if len(x) > 1 else (f[1] + ' — ' + f[4].strip())
        if len(tip) > 70:
            tip = tip[:69] + '…'
        T[(cur, boss)].append(t + '|' + lab + '|' + tip)
    def q(v):
        return '"' + v.replace('\\', '\\\\').replace('"', '\\"') + '"'
    out = ['-- 자동 생성 (app/build.py) · 보스 이름(한글/영어) → 공략 줄 "종류|이름표|내용"', 'WowfHelperBoss = {}', 'local B = WowfHelperBoss']
    n = 0
    for (slug, en), lines in T.items():
        if not lines:
            continue
        n += 1
        out.append('do local t = {' + ', '.join(q(x) for x in lines) + '}')
        out.append('B[' + q(en) + '] = t')
        ko_ = en2ko.get(slug, {}).get(en)
        if ko_ and ko_ != en:
            out.append('B[' + q(ko_) + '] = t')
        out.append('end')
    (ROOT / 'addon' / 'WowfHelper' / 'BossTips.lua').write_text('\n'.join(out) + '\n', encoding='utf-8')
    return n
print('boss tips', _boss_lua())
# 애드온 /wfh 아이템 이 게임에서 읽을 아이템 번호 (앱 장비 목록). 쓸모 큰 것부터:
# 특수 효과 → 영어 이름 → 무기 → 포에버 전용(10만 넘는 번호) → 나머지
def _item_list_lua():
    import hashlib
    rows = [l.split('|') for l in ITEMS_TXT.split('\n') if l]
    WEAP = {'1h', 'mh', 'oh', '2h', 'ra'}
    def pri(f):
        nm = f[12] if len(f) > 12 else ''
        if len(f) > 6 and f[6] == '1': return 0
        if not re.search('[가-힣]', nm): return 1
        if f[2] in WEAP: return 2
        if int(f[0]) > 100000: return 3
        return 4
    ids = [int(f[0]) for f in sorted(rows, key=lambda f: (pri(f), int(f[0])))]
    def b36(n):
        d = '0123456789abcdefghijklmnopqrstuvwxyz'; o = ''
        while True:
            n, r = divmod(n, 36); o = d[r] + o
            if not n: return o
    body = ','.join(b36(i) for i in ids)
    ver = hashlib.md5(body.encode()).hexdigest()[:8]
    txt = ('-- 앱이 만든 파일 (app/build.py). /wfh 아이템 이 게임에서 읽을 아이템 번호 %d개 (36진수, 쓸모 큰 것부터)\n'
           'WowfHelper_ItemListVer = "%s"\nWowfHelper_ItemList = "%s"\n') % (len(ids), ver, body)
    (ROOT / 'addon' / 'WowfHelper' / 'ItemList.lua').write_text(txt, encoding='utf-8')
    return len(ids)
print('addon item list', _item_list_lua())
# 애드온 묶음 (addon/WowfHelper → addon/WowfHelper.zip), 내용이 같으면 그대로
import zipfile, io
_src = ROOT / 'addon' / 'WowfHelper'
if _src.exists():
    _buf = io.BytesIO()
    with zipfile.ZipFile(_buf, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in sorted(_src.iterdir()):
            zi = zipfile.ZipInfo('WowfHelper/' + f.name, date_time=(2026, 1, 1, 0, 0, 0))
            zi.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(zi, f.read_bytes())
    _out = ROOT / 'addon' / 'WowfHelper.zip'
    if not _out.exists() or _out.read_bytes() != _buf.getvalue():
        _out.write_bytes(_buf.getvalue())
