"""희귀 도안 파밍 타이머 자료 → data/qdb/recipe-timers.txt
쓰는 법: python3 -I tools/qdb/recipe-timers.py <cmangos classic-db .sql(.gz)> <QuestieDB 폴더>
  - cmangos classic-db(Full_DB/ClassicDB_*.sql.gz): 상인 한정 수량(npc_vendor maxcount·incrtime), 몹 리젠 시간·드롭 확률
  - QuestieDB data/Forever/foreverNpcDB.lua · l10n/Forever/lookupNpcs/koKR.lua: 와우 포에버 몹 등급·위치·한글 이름
  - data/ah-craft.txt(앱 경매장 제작법, app/build.py 결과) · data/wythic/recipes.json(드롭 몹 번호)
SQL·Lua는 실행하지 않고 글자로만 읽는다.
결과 줄:
  S|도안id|상인id|한 번에 파는 수|다시 채워지는 초        (옛 와우 기준이라 앱은 「어림」으로 보임)
  M|도안id|몹id|등급|리젠 최소초|최대초|드롭%|지역|x,y|이름|자리 수   (리젠·확률을 모르면 0, -1)"""
import collections, gzip, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from luadata import parse_expr, arr

SQL = sys.argv[1]
QDB = sys.argv[2]
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
OUT = os.path.join(ROOT, 'data', 'qdb', 'recipe-timers.txt')
OPEN = (0, 1)  # 동부 왕국·칼림도어 바깥(던전 아님)


def rd(p):
    return open(p, encoding='utf-8', errors='replace').read()


# ---------- cmangos SQL ----------
WANT = {'npc_vendor', 'npc_vendor_template', 'creature', 'creature_template', 'creature_loot_template'}


def tuples(s):
    i = s.index('VALUES') + 6
    n = len(s)
    res = []
    while i < n:
        if s[i] != '(':
            i += 1
            continue
        i += 1
        row, val, q, isq = [], '', False, False
        while i < n:
            c = s[i]
            if q:
                if c == '\\':
                    val += s[i + 1]
                    i += 2
                    continue
                if c == "'":
                    if i + 1 < n and s[i + 1] == "'":
                        val += "'"
                        i += 2
                        continue
                    q = False
                    i += 1
                    continue
                val += c
                i += 1
                continue
            if c == "'":
                q = isq = True
                i += 1
                continue
            if c in ',)':
                row.append(val if isq else (None if val == 'NULL' else val))
                val, isq = '', False
                i += 1
                if c == ')':
                    break
                continue
            val += c
            i += 1
        res.append(row)
    return res


cols, data, cur = {}, {t: [] for t in WANT}, None
op = gzip.open if SQL.endswith('.gz') else open
with op(SQL, 'rt', encoding='utf-8', errors='replace') as f:
    for line in f:
        m = re.match(r'CREATE TABLE `(\w+)`', line)
        if m:
            cur = m.group(1)
            cols[cur] = []
            continue
        if cur and line.startswith('  `'):
            cols[cur].append(line.split('`')[1])
            continue
        m = re.match(r'INSERT INTO `(\w+)` VALUES', line)
        if m and m.group(1) in WANT:
            data[m.group(1)].extend(tuples(line))


def rows(t):
    return [dict(zip(cols[t], r)) for r in data[t]]


# ---------- 앱 제작법 ----------
R = {}
for l in rd(os.path.join(ROOT, 'data', 'ah-craft.txt')).splitlines():
    f = l.split('|')
    if f[0] == 'R':
        R[int(f[1])] = f
VEND = {rid: set(x for x in f[7].split(',') if x) for rid, f in R.items()}
W = json.loads(rd(os.path.join(ROOT, 'data', 'wythic', 'recipes.json')))
DN = collections.defaultdict(set)
for p in W['profs'].values():
    for sp in p['spells']:
        for r in sp.get('recipes') or []:
            if r['id'] in R:
                DN[r['id']] |= set(int(x) for x in r.get('dnpcs') or [])

# ---------- 상인 한정 수량 ----------
ct = {int(r['Entry']): r for r in rows('creature_template')}
nv = collections.defaultdict(list)
for r in rows('npc_vendor'):
    nv[int(r['item'])].append((int(r['entry']), int(r['maxcount']), int(r['incrtime'])))
vtk = [c for c in cols['creature_template'] if 'Vendor' in c]
vt = collections.defaultdict(list)
for r in rows('npc_vendor_template'):
    vt[int(r['entry'])].append((int(r['item']), int(r['maxcount']), int(r['incrtime'])))
for e, r in ct.items():
    tid = int(r.get(vtk[0]) or 0) if vtk else 0
    for it, mc, inc in vt.get(tid, []):
        nv[it].append((e, mc, inc))
S = []
for rid in sorted(R):
    seen = set()
    for e, mc, inc in nv.get(rid, []):
        if mc > 0 and inc > 0 and str(e) in VEND[rid] and e not in seen:
            seen.add(e)
            S.append('S|%d|%d|%d|%d' % (rid, e, mc, inc))

# ---------- 몹 리젠·드롭 ----------
LT = rows('creature_loot_template')
grp = collections.defaultdict(list)
for r in LT:
    if int(r['groupid']):
        grp[(int(r['entry']), int(r['groupid']))].append(r)


def eff(r):  # 0%로 적힌 묶음 줄은 묶음의 남은 확률을 나눠 가짐
    c = float(r['ChanceOrQuestChance'])
    g = int(r['groupid'])
    if c != 0 or not g:
        return abs(c)
    G = grp[(int(r['entry']), g)]
    ex = sum(abs(float(x['ChanceOrQuestChance'])) for x in G)
    z = sum(1 for x in G if float(x['ChanceOrQuestChance']) == 0)
    return max(0.0, 100 - ex) / max(1, z)


byloot = collections.defaultdict(list)
for e, r in ct.items():
    if int(r.get('LootId') or 0):
        byloot[int(r['LootId'])].append(e)
sp = collections.defaultdict(list)
for r in rows('creature'):
    sp[int(r['id'])].append((int(r['map']), int(r['spawntimesecsmin']), int(r['spawntimesecsmax'])))

CM = {}  # (도안, 몹) → (등급, 최소, 최대, 확률)
for r in LT:
    it = int(r['item'])
    if it not in R or int(r['mincountOrRef']) < 0:
        continue
    ch = eff(r)
    for e in byloot.get(int(r['entry']), []):
        SS = [s for s in sp.get(e, []) if s[0] in OPEN]
        if not SS:
            continue
        rk = int(ct[e]['Rank'])
        mn, mx = min(s[1] for s in SS), max(s[2] for s in SS)
        if ch >= 3 and (rk in (2, 4) or (mn >= 900 and len(SS) <= 8)):
            CM[(it, e)] = (rk, mn, mx, round(ch, 1))

# ---------- 와우 포에버 몹 (등급·위치·한글 이름) ----------
need = set(e for _, e in CM) | set(e for s in DN.values() for e in s)
NPC = {}
for line in rd(os.path.join(QDB, 'data', 'Forever', 'foreverNpcDB.lua')).splitlines():
    m = re.match(r'\[(\d+)\] = (\{.*\}),\s*$', line)
    if m and int(m.group(1)) in need:
        try:
            NPC[int(m.group(1))] = arr(parse_expr(m.group(2)))
        except Exception:
            pass
KO = {}
for line in rd(os.path.join(QDB, 'l10n', 'Forever', 'lookupNpcs', 'koKR.lua')).splitlines():
    m = re.match(r'\s*\[(\d+)\] = \{"((?:\\.|[^"\\])*)"', line)
    if m and int(m.group(1)) in need:
        KO[int(m.group(1))] = m.group(2)
EK = {}
for l in rd(os.path.join(ROOT, 'data', 'qdb', 'npc-en-ko.txt')).splitlines():
    if '|' in l:
        a, b = l.split('|', 1)
        EK.setdefault(a, b)
ZK = {}
for l in rd(os.path.join(ROOT, 'data', 'qdb', 'zone-ko.txt')).splitlines():
    f = l.split('|')
    if len(f) >= 3 and f[0].isdigit():
        ZK[int(f[0])] = (f[1], f[2])


def place(e, anywhere=False):  # anywhere: cmangos가 바깥(map 0·1)이라고 한 몹 — 검은바위 산처럼 「기타」 지역도 받음
    n = NPC.get(e)
    if not n or len(n) < 7 or not isinstance(n[6], dict):
        return None
    best = None
    for z, pts in n[6].items():
        pts = arr(pts) or []
        zk = ZK.get(z)
        if not zk or not pts or (zk[1] not in ('동부 왕국', '칼림도어') and (not anywhere or zk[1] == '던전')):
            continue
        if not best or len(pts) > len(best[1]):
            best = (z, pts)
    if not best:
        return None
    x, y = arr(best[1][0])[:2]
    return ZK[best[0]][0], '%.1f,%.1f' % (x, y), len(best[1])


def name(e):
    if e in KO:
        return KO[e]
    en = (NPC.get(e) or [None])[0] or (ct.get(e) or {}).get('Name') or ''
    return EK.get(en, en)


M = []
done = set()
for (rid, e), (rk, mn, mx, ch) in sorted(CM.items()):
    p = place(e, True)
    if not p:  # 포에버 자료에 자리가 없으면(멸망의 파이론 등) 앱 드롭 칸의 지역 이름만
        dz = [d.split('~', 1) for d in R[rid][9].split(';') if '~' in d]
        dz = [z for z, mob in dz if mob == name(e)]
        if not dz:
            continue
        p = (dz[0], '', 1)
    done.add((rid, e))
    M.append('M|%d|%d|%d|%d|%d|%s|%s|%s|%s|%d' % (rid, e, rk, mn, mx, ch, p[0], p[1], name(e), p[2]))
for rid in sorted(DN):
    for e in sorted(DN[rid]):
        if (rid, e) in done:
            continue
        n = NPC.get(e)
        rk = int(n[5] or 0) if n and len(n) > 5 and n[5] else 0
        if rk not in (2, 4):
            continue  # 희귀 몹만 (흔한 몹은 아무 데서나 잡으면 돼서 타이머 필요 없음)
        p = place(e)
        if not p:
            continue
        M.append('M|%d|%d|%d|0|0|-1|%s|%s|%s|%d' % (rid, e, rk, p[0], p[1], name(e), p[2]))

hd = ['# 희귀 도안 파밍 타이머 자료 (tools/qdb/recipe-timers.py 가 만듦, 고치지 말 것)',
      '# S|도안|상인|수량|채워지는초 — cmangos classic-db(옛 와우) 기준 어림',
      '# M|도안|몹|등급(2희귀정예 4희귀)|리젠최소초|최대초|드롭%|지역|x,y|이름|자리수 — 모르면 0 / -1']
open(OUT, 'w', encoding='utf-8').write('\n'.join(hd + S + M) + '\n')
print('상인 한정', len(S), '줄 /', len(set(l.split('|')[1] for l in S)), '도안 · 몹', len(M), '줄 /', len(set(l.split('|')[1] for l in M)), '도안')
