"""던전 퀘스트마다 「던전 안 어느 보스에서 하는지」 → data/qdb/dungeon-quest-boss.txt
쓰는 법: python3 tools/qdb/dungeon-quest-boss.py <QuestieDB 폴더(data/Forever 있는 곳)>
 - 퀘스트 목표(처치할 몹·모을 물건)를 QuestieDB(포에버) 자료에서 읽고, 물건은 그 물건을 떨어뜨리는 몹으로 바꿔서
   그 몹의 영어 이름을 던전 보스 이름표(app-data.js D_DQ의 B| 줄, 슬러그 = 영어 이름)와 맞춰 봄
 - 맞는 보스가 없는 퀘스트(일반 몹·던전 곳곳의 물건·NPC와 대화)는 적지 않음 — 앱은 「보스 아닌 곳」으로 보여 줌
 - Lua 파일은 실행하지 않고 데이터로만 읽는다(luadata.py)
결과 줄: 퀘스트번호|던전 슬러그|보스 슬러그;보스 슬러그"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from luadata import tokenize, Parser, arr

QDB = sys.argv[1] if len(sys.argv) > 1 else '/tmp/qdb'
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')


def rd(p):
    return open(p, encoding='utf-8', errors='replace').read()


def table(path):
    s = rd(path)
    m = re.search(r'\[(=*)\[\s*return\s*', s)
    end = s.rfind(']' + m.group(1) + ']')
    t = Parser(tokenize(s[m.end():end])).expr()
    return {k: dict(enumerate(arr(v) or [], 1)) for k, v in t.items() if isinstance(k, int)}


def keys(path, name):
    s = rd(path)
    m = re.search(name + r'\s*=\s*\{', s)
    t = Parser(tokenize(s[m.end() - 1:])).expr()
    return {k: v for k, v in t.items() if isinstance(k, str)}


D = f'{QDB}/data/Forever'
QK = keys(f'{D}/foreverQuestDB.lua', r'QuestieDB\.questKeys')
IK = keys(f'{D}/foreverItemDB.lua', r'QuestieDB\.itemKeys')
NK = keys(f'{D}/foreverNpcDB.lua', r'QuestieDB\.npcKeys')
QUEST = table(f'{D}/foreverQuestDB.lua')
ITEM = table(f'{D}/foreverItemDB.lua')
NPC = table(f'{D}/foreverNpcDB.lua')

# 던전 보스 이름표와 던전 퀘스트 목록: 앱이 쓰는 그대로(app-data.js D_DQ)
s = rd(os.path.join(ROOT, 'app-data.js'))
i = s.find('const D_DQ=')
j = s.find('";', i)
DQ = json.loads(s[i + len('const D_DQ='):j + 1])
BOSS = {}
QS = []
for l in DQ.split('\n'):
    f = l.split('|')
    if f[0] == 'B':
        BOSS[f[1]] = [x.split('=', 1)[0] for x in f[2].split(';') if '=' in x]
    elif f[0] == 'Q' and f[3] != 'horde':
        QS.append((int(f[2]), f[1]))


def slug(n):
    n = n.lower().replace("'", '').replace('’', '')
    return re.sub(r'[^a-z0-9]+', '-', n).strip('-')


def npc_name(i):
    r = NPC.get(i) or {}
    return r.get(NK['name']) or ''


def ids(x):
    x = arr(x) or []
    return [v for v in x if isinstance(v, int)]


def boss_of(n, bs):
    sl = slug(npc_name(n))
    if not sl:
        return None
    flat = sl.replace('-', '')
    for b in bs:
        # 보스 슬러그와 몹 이름이 같거나(따옴표 자리 무시: 「Gahz'rilla」 ↔ gahz-rilla),
        # 한쪽이 다른 쪽을 품을 때(「Mutanus the Devourer」 ↔ mutanus-the-devourer)
        if b.replace('-', '') == flat or (len(sl) > 5 and (b.startswith(sl + '-') or sl.startswith(b + '-'))):
            return b
    return None


def targets(q, bs):
    """퀘스트 목표 중 보스: 처치할 몹이 보스이거나, 모을 물건을 보스만 떨어뜨릴 때
    (물건을 보스 말고 다른 몹도 떨어뜨리면 「던전 곳곳」 — 돌연변이 통가죽·트롤 마법 부적 같은 것)"""
    o = arr(q.get(QK['objectives'])) or []
    o = list(o) + [None] * 6
    out = []
    for c in arr(o[0]) or []:  # creatureObjective {{npc, text}}
        c = arr(c) or []
        if c and isinstance(c[0], int):
            out.append(boss_of(c[0], bs))
    items = [arr(it)[0] for it in (arr(o[2]) or []) if arr(it) and isinstance(arr(it)[0], int)]
    items += ids(q.get(QK['requiredSourceItems']))
    for it in items:  # itemObjective {{item, text}}
        dr = ids((ITEM.get(it) or {}).get(IK['npcDrops']))
        hb = [boss_of(n, bs) for n in dr]
        if dr and all(hb):
            out += hb
        elif dr:
            out.append(None)
    for kc in arr(o[4]) or []:  # killCreditObjective {{{npc..}, base}}
        kc = arr(kc) or []
        if kc:
            hb = [boss_of(n, bs) for n in ids(kc[0])]
            out.append(hb[0] if hb and all(hb) else None)
    return out


rows = []
for qid, dg in QS:
    q = QUEST.get(qid)
    bs = BOSS.get(dg) or []
    if not q or not bs:
        continue
    hit = []
    for b in targets(q, bs):
        if b and b not in hit:
            hit.append(b)
    # 보스 4곳 이상 = 던전 전체를 도는 퀘스트로 보고 적지 않음
    if hit and len(hit) <= 3:
        hit.sort(key=bs.index)
        rows.append(f'{qid}|{dg}|' + ';'.join(hit))

out = os.path.join(ROOT, 'data', 'qdb', 'dungeon-quest-boss.txt')
with open(out, 'w', encoding='utf-8') as f:
    f.write('# 던전 퀘스트 → 던전 안 보스 (tools/qdb/dungeon-quest-boss.py · QuestieDB 포에버 자료의 퀘스트 목표·물건 드랍 몹을 보스 이름표와 맞춤)\n')
    f.write('# 퀘스트번호|던전 슬러그|보스 슬러그;… (보스 순서대로) · 없는 퀘스트 = 보스가 아닌 몹·물건·NPC\n')
    f.write('\n'.join(rows) + '\n')
print(len(rows), '/', len(QS), '→', out)
