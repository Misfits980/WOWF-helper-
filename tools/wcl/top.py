"""와우로그(Warcraft Logs) 상위권 통계 → data/wcl-top.json

공식 API(v2, 앱 주인 열쇠)로 하이잘 마지막 우두머리의 전문화별 순위를 앞에서부터 넘기며, 지역마다 위 100명까지(북미·유럽·대만·중국) · 한국은 위 5명만 담아 「몇 %가 무엇을 쓰는지」만 남김.
(지역만 골라 받는 기능은 포에버에서 빈 답이 와서, 순위를 여러 쪽 넘기며 지역별로 나눔)
플레이어 이름·서버·길드·기록 코드는 메모리에서만 쓰고 파일·실행 기록 어디에도 쓰지 않음. 3명보다 적게 쓴 것은 뺌.
  tal  특성: 똑같은 빌드 묶음 위 셋 + 특성마다 찍은 비율·흔한 점수
  gear 칸마다 낀 장비 · en 칸마다 마부(효과 번호)
  st   장비+마부 능력치 가운데 값(위 25·50·75%) · set 세트 몇 조각 · tr 장신구 짝 · wp 무기 짝 · kr 한국 5명만 따로
  cast 1분에 누르는 횟수 · dmg 피해·치유에서 차지하는 몫 · tier 우두머리별 특성 성적 · bt 우두머리마다 위 100명의 특성
  cons 싸움 시작 때 걸린 버프 비율 · use 레이드 한 번(기록 하나) 동안 쓴 개수
한 번에 쓰는 점수 약 2500 / 시간당 1000 — 모자라면 다음 시간까지 기다림.
"""
import os, json, base64, collections, re, statistics, sys, time, urllib.request, urllib.parse, urllib.error

cid = os.environ['WCL_CLIENT_ID'].strip(); sec = os.environ['WCL_CLIENT_SECRET'].strip()
API = 'https://www.warcraftlogs.com/api/v2/client'


def post(url, data, headers):
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace')[:300]


auth = base64.b64encode(('%s:%s' % (cid, sec)).encode()).decode()
tok = json.loads(post('https://www.warcraftlogs.com/oauth/token', urllib.parse.urlencode({'grant_type': 'client_credentials'}).encode(),
                      {'Authorization': 'Basic ' + auth, 'Content-Type': 'application/x-www-form-urlencoded'})[1])['access_token']


def q(query, var=None):
    for i in range(3):
        st, b = post(API, json.dumps({'query': query, 'variables': var or {}}).encode(), {'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
        if st == 200:
            try: return json.loads(b)
            except Exception: pass
        time.sleep(4 * (i + 1))
    return {'errors': [{'message': 'http %s' % st}]}


def pts():
    d = ((q('{ rateLimitData { pointsSpentThisHour limitPerHour pointsResetIn } }').get('data') or {}).get('rateLimitData') or {})
    return d.get('pointsSpentThisHour', 0), d.get('limitPerHour', 0), d.get('pointsResetIn', 0)


def room(need):
    """남은 점수가 모자라면 다음 시간까지 기다림"""
    a, l, w = pts()
    if a + need > l:
        print('점수', round(a), '/', l, '→', round(w / 60), '분 기다림', flush=True); time.sleep(w + 20)


T0 = time.time()
p0, lim, rst = pts(); print('점수 시작', round(p0), '/', lim, '· 다시 채워짐', round(rst / 60), '분 뒤', flush=True)
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = json.load(open(os.path.join(ROOT, 'data/guides/wcl-map.json'), encoding='utf8'))
CON = sorted(int(b) for b in MAP['use'])   # 도핑으로 보는 주문(먹기·마시기·물약) — 레이드 한 번 쓴 개수 세기
SPEC = [('druid/balance', 'Druid', 'Balance', 'dps'), ('druid/feral-cat', 'Druid', 'Feral', 'dps'), ('druid/feral-bear', 'Druid', 'Guardian', 'dps'), ('druid/restoration', 'Druid', 'Restoration', 'hps'),
        ('hunter/beast-mastery', 'Hunter', 'BeastMastery', 'dps'), ('hunter/marksmanship', 'Hunter', 'Marksmanship', 'dps'), ('hunter/survival', 'Hunter', 'Survival', 'dps'),
        ('mage/arcane', 'Mage', 'Arcane', 'dps'), ('mage/fire', 'Mage', 'Fire', 'dps'), ('mage/frost', 'Mage', 'Frost', 'dps'),
        ('paladin/holy', 'Paladin', 'Holy', 'hps'), ('paladin/protection', 'Paladin', 'Protection', 'dps'), ('paladin/retribution', 'Paladin', 'Retribution', 'dps'),
        ('priest/discipline', 'Priest', 'Discipline', 'hps'), ('priest/holy', 'Priest', 'Holy', 'hps'), ('priest/shadow', 'Priest', 'Shadow', 'dps'),
        ('rogue/assassination', 'Rogue', 'Assassination', 'dps'), ('rogue/combat', 'Rogue', 'Combat', 'dps'), ('rogue/subtlety', 'Rogue', 'Subtlety', 'dps'),
        ('shaman/elemental', 'Shaman', 'Elemental', 'dps'), ('shaman/enhancement', 'Shaman', 'Enhancement', 'dps'), ('shaman/restoration', 'Shaman', 'Restoration', 'hps'),
        ('warlock/affliction', 'Warlock', 'Affliction', 'dps'), ('warlock/demonology', 'Warlock', 'Demonology', 'dps'), ('warlock/destruction', 'Warlock', 'Destruction', 'dps'),
        ('warrior/arms', 'Warrior', 'Arms', 'dps'), ('warrior/fury', 'Warrior', 'Fury', 'dps'), ('warrior/protection', 'Warrior', 'Protection', 'dps')]
MAIN = 3349
BOSS = [(3349, '하이잘 정상'), (3488, '고분 지하'), (251084, '오닉시아')]
CAP = {'US': 100, 'EU': 100, 'KR': 5, 'TW': 100, 'CN': 100}
PAGES = 7
MIN = 3
OUTF = os.path.join(ROOT, 'data/wcl-top.json')
try: OLD = json.load(open(OUTF, encoding='utf8'))
except Exception: OLD = {'specs': {}}
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from app_items import app_items
IST = {}
for i_, f_ in app_items().items():
    d = {}
    for m_ in re.finditer(r'([a-z]+?|mp5)(-?[\d.]+)(?: |$)', f_[5]):
        d[m_.group(1)] = float(m_.group(2))
    m5 = re.search(r'mp5(-?[\d.]+)', f_[5])
    if m5: d.pop('mp', None); d['mp5'] = float(m5.group(1))
    if d.get('bar'): d['armor'] = d.get('armor', 0) + d.pop('bar')   # 방어구 자체 방어도 + 덧붙은 방어도
    IST[i_] = d
EST = {int(k): v for k, v in (MAP.get('est') or {}).items()}      # 마부 효과 번호 → 능력치
SETOF = {}
for l in open(os.path.join(ROOT, 'data/guides/set-ids.txt'), encoding='utf8'):
    f_ = l.rstrip('\n').split('|')
    if len(f_) > 2 and f_[0].isdigit():
        for z in f_[2].split(','):
            if z.isdigit(): SETOF[int(z)] = int(f_[0])
STK = ['hit', 'crit', 'exp', 'sp', 'heal', 'ap', 'str', 'agi', 'sta', 'int', 'spi', 'mp5', 'armor', 'def']


def ranks(cls, spec, met, eid, page=1, info=True):
    a = ['metric:%s' % met, 'page:%d' % page] + (['className:"%s"' % cls] if cls else []) + (['specName:"%s"' % spec] if spec else []) + (['includeCombatantInfo:true'] if info else [])
    for tri in range(5):
        r = q('query($e:Int){ worldData { encounter(id:$e) { characterRankings(%s) } } }' % ', '.join(a), {'e': eid})
        k = (((r.get('data') or {}).get('worldData') or {}).get('encounter') or {}).get('characterRankings')
        em = ' '.join(str(z.get('message')) for z in r.get('errors') or []) + (str(k.get('error') or '') if isinstance(k, dict) else '')
        if 'points remaining' not in em: break
        w_ = max(300, pts()[2] + 45); print('와우로그 한도 →', round(w_ / 60), '분 기다림', flush=True); time.sleep(w_)
    if not isinstance(k, dict) or k.get('rankings') is None: errs[(cls, spec, eid, em[:100] or '빈 답')] += 1; return [], False
    return k['rankings'], bool(k.get('hasMorePages'))


errs = collections.Counter()
rows = collections.defaultdict(list)      # 전문화 → (우두머리, 사람, 줄, 지역) — 메모리에서만
tier = collections.defaultdict(dict)
dur = collections.defaultdict(list)
med = statistics.median
nq = 0
for key, cls, spec, met in SPEC:
    cnt = collections.Counter(); seen = set()
    for pg in range(1, PAGES + 1):
        nq += 1
        if nq % 8 == 1: room(80)
        L, more = ranks(cls, spec, met, MAIN, pg)
        if pg == 1 and len(L) >= 20:
            A = [x['amount'] for x in L]; tier[str(MAIN)][key] = [round(med(A)), round(A[0]), len(A)]; dur[MAIN] += [x['duration'] for x in L if x.get('duration')]
        for x in L:
            reg = str((x.get('server') or {}).get('region') or '?').upper(); who = (x.get('name'), (x.get('server') or {}).get('id'))
            if who in seen or cnt[reg] >= CAP.get(reg, 0): continue
            seen.add(who); cnt[reg] += 1; rows[key].append((MAIN, who, x, reg))
        if not more or (cnt['US'] >= 100 and cnt['EU'] >= 100 and cnt['KR'] >= CAP['KR']): break
    for eid in (3488, 251084):
        nq += 1; L, _ = ranks(cls, spec, met, eid, 1, False)
        if len(L) >= 20:
            A = [x['amount'] for x in L]; tier[str(eid)][key] = [round(med(A)), round(A[0]), len(A)]; dur[eid] += [x['duration'] for x in L if x.get('duration')]
    print(key, dict(cnt), flush=True)
print('순위 오류', dict(errs)); print('순위 읽음 · 점수', round(pts()[0]), flush=True)
KEYOF = {}
for key, cls, spec, met in SPEC: KEYOF[(cls, spec)] = key
bt = {}
zz = q('{ worldData { a: zone(id:3002) { encounters { id name } } b: zone(id:3003) { encounters { id name } } c: zone(id:3001) { encounters { id name } } } }')
ENC = [(z['id'], z['name'], t) for t in 'abc' for z in ((((zz.get('data') or {}).get('worldData') or {}).get(t) or {}).get('encounters') or [])]
print('우두머리', len(ENC), flush=True)
for eid, nm_, _t in ENC:
    o = {'n': nm_, 'z': _t}
    for met in ('dps', 'hps'):
        nq += 1
        if nq % 8 == 1: room(80)
        L, _ = ranks('', '', met, eid, 1, False); c = collections.Counter(); D = []
        for x in L:
            k = KEYOF.get((str(x.get('class')).replace(' ', ''), str(x.get('spec')).replace(' ', '')))
            if k: c[k] += 1
            if x.get('duration'): D.append(x['duration'])
        if L: o[met] = [[k, v] for k, v in c.most_common(10)]; o['a' + met] = round(med([x['amount'] for x in L]))
        if D and met == 'dps': o['dur'] = round(med(D) / 1000)
    bt[str(eid)] = o
print('우두머리별', {v['n']: [v.get('dur'), (v.get('dps') or [])[:3]] for v in bt.values()}, flush=True)


def share(cnt, n, top, mn=MIN):
    return [[k, round(c * 100 / n)] for k, c in cnt.most_common(top) if c >= mn]


def stats(L):
    """장비와 마부에 붙은 능력치를 한 사람씩 더해 25·50·75% 값"""
    P = []
    for *_, x, _r in L:
        t = collections.Counter(); n = 0
        for g in x.get('gear') or []:
            d = IST.get(g.get('id') or 0)
            if d is None: continue
            n += 1
            for k, v in d.items(): t[k] += v
            for k, v in (EST.get(int(g.get('permanentEnchant') or 0)) or {}).items(): t[k] += v
        if n >= 13: P.append(t)
    if len(P) < 3: return None
    o = {'n': len(P)}
    for k in STK:
        v = sorted(p.get(k, 0) for p in P)
        if v[len(v) // 2] or v[-1 - len(v) // 4]: o[k] = [round(v[len(v) // 4], 1), round(v[len(v) // 2], 1), round(v[-1 - len(v) // 4], 1)]
    return o


def pack(L, mn, top):
    n = len(L); builds = collections.Counter(); has = collections.Counter(); pt = collections.defaultdict(collections.Counter); nt = 0
    gear = collections.defaultdict(collections.Counter); gn = collections.Counter(); en = collections.defaultdict(collections.Counter); ilv = []
    sets = collections.Counter(); tr = collections.Counter(); wp = collections.Counter()
    for *_, x, _r in L:
        T = {t['talentID']: t['points'] for t in x.get('talents') or [] if t.get('points')}
        if T:
            nt += 1; builds[json.dumps(sorted(T.items()))] += 1
            for t, p in T.items(): has[t] += 1; pt[t][p] += 1
        G = x.get('gear') or []; sc = collections.Counter()
        for i, g in enumerate(G):
            if not g.get('id'): continue
            gear[i][g['id']] += 1; gn[i] += 1
            if g.get('permanentEnchant'): en[i][int(g['permanentEnchant'])] += 1
            if i not in (3, 18) and g['id'] in SETOF: sc[SETOF[g['id']]] += 1
        for k, c in sc.items():
            for w in (2, 3, 4, 5, 6, 8):
                if c >= w: sets[(k, w)] += 1
        if len(G) > 16:
            a = sorted(G[i].get('id') or 0 for i in (12, 13))
            if all(a): tr[tuple(a)] += 1
            if G[15].get('id'): wp[(G[15]['id'], G[16].get('id') or 0)] += 1
        if x.get('bracketData'): ilv.append(x['bracketData'])
    ilv.sort()
    return {'n': n, 'ilv': round(med(ilv)) if ilv else None, 'ilq': [ilv[len(ilv) // 4], ilv[len(ilv) // 2], ilv[-1 - len(ilv) // 4]] if len(ilv) >= 4 else None,
            'tal': {'n': nt, 'top': [[round(c * 100 / nt), json.loads(b)] for b, c in builds.most_common(3) if c >= mn or top < 8 and c >= 1][:3 if top > 5 else 1], 'has': [[t, round(c * 100 / nt), pt[t].most_common(1)[0][0]] for t, c in has.most_common() if c >= mn] if top > 5 else []},
            'gear': {str(i): [gn[i], share(gear[i], gn[i], top, mn)] for i in sorted(gear)}, 'en': {str(i): [gn[i], share(en[i], gn[i], 6 if top > 5 else 2, mn)] for i in sorted(en)},
            'set': [[k[0], k[1], round(c * 100 / n)] for k, c in sorted(sets.items(), key=lambda z: (-z[1], -z[0][1])) if c >= max(mn, n * .04)][:14],
            'tr': [[k[0], k[1], round(c * 100 / n)] for k, c in tr.most_common(4) if c >= mn], 'wp': [[k[0], k[1], round(c * 100 / n)] for k, c in wp.most_common(4) if c >= mn], 'st': stats(L)}


OUT = {}; badsum = 0
for key, *_ in SPEC:
    R = rows[key]
    if len(R) < 10: continue
    OUT[key] = pack(R, MIN, 8); OUT[key]['reg'] = dict(collections.Counter(r[3] for r in R))
    badsum += sum(1 for *_, x, _r in R if x.get('talents') and sum(t.get('points') or 0 for t in x['talents']) != 51)
    K = [r for r in R if r[3] == 'KR']
    if K: OUT[key]['kr'] = pack(K, 1, 3)
print('특성 합이 51이 아닌 사람', badsum, flush=True)

# 도핑·시전·피해 몫: 순위에 오른 사람이 많이 모인 기록부터 (한 기록에 여러 전문화가 있음)
rep = collections.defaultdict(set); durf = {}
for key in rows:
    for eid, who, x, _r in rows[key]:
        c = (x['report']['code'], x['report']['fightID']); rep[c].add((who[0], key)); durf[c] = x.get('duration') or 0
order, got, left = [], collections.Counter(), dict(rep); codes = set()
while left and len(order) < 150:
    c = max(left, key=lambda c: sum(1 / (1 + got[k]) for _, k in left[c]))
    ks = left.pop(c)
    if c[0] in codes: continue
    codes.add(c[0]); order.append(c); got.update(k for _, k in ks)
cons = collections.defaultdict(collections.Counter); cn = collections.Counter(); temp = collections.defaultdict(collections.Counter)
use = collections.defaultdict(lambda: collections.defaultdict(list)); un = collections.Counter(); auraname = {}; used = 0; hours = []
cast = collections.defaultdict(lambda: collections.defaultdict(list)); can = collections.Counter(); dmg = collections.defaultdict(lambda: collections.defaultdict(float)); dn = collections.Counter(); abn = {}
ful = collections.defaultdict(lambda: collections.defaultdict(float)); fn = collections.Counter(); PET = 883; SUMMON = {883, 688, 697, 712, 691, 1122, 18540, 31687, 33831}   # 한 사람 표(기술 전부) — 큰 표는 사람마다 기술 5개만 줘서 작은 몫이 실제보다 적게 나왔음(12/23 확인)
METR = {k: m for k, _, _, m in SPEC}
FX = 'ability.id in (%s)' % ', '.join(map(str, CON))
QR = '''query($c:String,$f:[Int],$x:String){ reportData { report(code:$c) { startTime endTime masterData { actors(type:"Player") { id name } abilities { gameID name icon } } ci: events(dataType: CombatantInfo, fightIDs:$f, limit: 100) { data } cs: events(dataType: Casts, startTime: 0, endTime: 99999999999, limit: 10000, filterExpression: $x) { data } fc: events(dataType: Casts, fightIDs:$f, limit: 10000) { data } da: table(dataType: DamageDone, fightIDs:$f) he: table(dataType: Healing, fightIDs:$f) } } }'''
done = set()
for code, fid in order:
    if used >= 125 or time.time() - T0 > 5.2 * 3600: break
    if code in done: continue
    if used % 5 == 0: room(120)
    done.add(code); want = collections.defaultdict(set)
    for c in rep:
        if c[0] == code:
            for nm, key in rep[c]: want[nm].add(key)
    here = collections.defaultdict(set)
    for nm, key in rep[(code, fid)]: here[nm].add(key)
    r = q(QR, {'c': code, 'f': [fid], 'x': FX})
    R = (((r.get('data') or {}).get('reportData') or {}).get('report')) or {}
    if not R: continue
    used += 1; hours.append((R['endTime'] - R['startTime']) / 3600000)
    md = R.get('masterData') or {}; nm = {a['id']: a['name'] for a in md.get('actors') or []}
    for a in md.get('abilities') or []: abn[a['gameID']] = [a.get('name'), (a.get('icon') or '').replace('.jpg', '')]
    for e in (R.get('ci') or {}).get('data') or []:
        for key in want.get(nm.get(e.get('sourceID')), ()):
            cn[key] += 1
            for a in {a['ability'] for a in e.get('auras') or [] if a.get('ability')}: cons[key][a] += 1
            for a in e.get('auras') or []: auraname[a.get('ability')] = a.get('name')
            for te in {int(g['temporaryEnchant']) for g in e.get('gear') or [] if g.get('temporaryEnchant')}: temp[key][te] += 1
    per = collections.defaultdict(collections.Counter)
    for e in (R.get('cs') or {}).get('data') or []:
        if e.get('type') == 'cast': per[nm.get(e.get('sourceID'))][e.get('abilityGameID')] += 1
    for who, keys in want.items():
        for key in keys:
            un[key] += 1
            for a, c in per.get(who, {}).items(): use[key][a].append(c)
    mn_ = durf.get((code, fid), 0) / 60000
    if mn_ > .5:
        pc = collections.defaultdict(collections.Counter)
        for e in (R.get('fc') or {}).get('data') or []:
            if e.get('type') == 'cast': pc[nm.get(e.get('sourceID'))][e.get('abilityGameID')] += 1
        for who, keys in here.items():
            if not pc.get(who): continue
            for key in keys:
                can[key] += 1
                for a, c in pc[who].items(): cast[key][a].append(c / mn_)
        for t, m_ in (('da', 'dps'), ('he', 'hps')):
            for e in (((R.get(t) or {}).get('data') or {}).get('entries') or []):
                for key in here.get(e.get('name'), ()):
                    if METR[key] != m_ or not e.get('total'): continue
                    dn[key] += 1
                    for a in e.get('abilities') or []:
                        if a.get('guid') and a.get('total'): dmg[key][a['guid']] += a['total'] / e['total']; abn.setdefault(a['guid'], [a.get('name'), (a.get('icon') or '').replace('.jpg', '')])
        # 기술마다 몫: 아직 모자란 특성 사람만 한 사람씩(1점쯤). 소환수 줄은 불러내는 주문 번호로 옴 → 「소환수」로 묶음. 표의 이름 칸은 소환수 이름(사람이 지은 것)일 수 있어 안 씀
        ids = {v: k for k, v in nm.items()}; need = sorted(((fn[k], ids[w], k) for w, ks in here.items() if w in ids for k in ks if fn[k] < 20), key=lambda z: z[0])[:8]
        if need:
            al = ' '.join('p%d: table(dataType: %s, fightIDs:$f, sourceID: %d)' % (n, 'Healing' if METR[k] == 'hps' else 'DamageDone', i) for n, (_, i, k) in enumerate(need))
            P = (((q('query($c:String,$f:[Int]){ reportData { report(code:$c) { %s } } }' % al, {'c': code, 'f': [fid]}).get('data') or {}).get('reportData') or {}).get('report')) or {}
            for n, (_, i, k) in enumerate(need):
                E = ((P.get('p%d' % n) or {}).get('data') or {}).get('entries') or []; T = sum(e.get('total') or 0 for e in E)
                if not T: continue
                fn[k] += 1
                for e in E:
                    g_ = e.get('guid')
                    if g_ and e.get('total'): ful[k][PET if g_ in SUMMON else g_] += e['total'] / T
print('기록', used, '· 레이드 시간 가운데', round(med(hours), 1) if hours else '-', '시간 · 점수', round(pts()[0]), flush=True)
known = set(MAP['con']); unk = collections.Counter(); needab = set()
for key in OUT:
    n = cn[key]
    if n:
        OUT[key]['cons'] = {'n': n, 'b': [[a, round(c * 100 / n)] for a, c in cons[key].most_common() if c >= MIN and (str(a) in known or auraname.get(a) == 'Well Fed')], 'temp': [[t, round(c * 100 / n)] for t, c in temp[key].most_common(6) if c >= MIN]}
        for a, c in cons[key].items():
            if str(a) not in known: unk[(a, auraname.get(a))] += c
    if un[key]: OUT[key]['use'] = {'n': un[key], 'u': sorted([[a, round(len(L) * 100 / un[key]), round(statistics.mean(L), 1)] for a, L in use[key].items() if len(L) >= MIN], key=lambda x: -x[1])}
    if can[key] >= 3:
        L = [[a, round(sum(v) / can[key], 1), round(len(v) * 100 / can[key])] for a, v in cast[key].items() if a not in (1, 75) and a not in CON and len(v) >= max(2, can[key] * .25)]
        OUT[key]['cast'] = {'n': can[key], 'a': sorted(L, key=lambda z: -z[1])[:14]}; needab |= {z[0] for z in OUT[key]['cast']['a']}
    if fn[key] >= 5:
        L = [[a, round(v * 100 / fn[key], 1)] for a, v in ful[key].items() if v * 100 / fn[key] >= 1]
        OUT[key]['dmg'] = {'n': fn[key], 'f': 1, 'a': sorted(L, key=lambda z: -z[1])[:16]}; needab |= {z[0] for z in OUT[key]['dmg']['a']} - {PET}
    elif dn[key] >= 3:
        L = [[a, round(v * 100 / dn[key])] for a, v in dmg[key].items() if v * 100 / dn[key] >= 1.5]
        OUT[key]['dmg'] = {'n': dn[key], 'a': sorted(L, key=lambda z: -z[1])[:10]}; needab |= {z[0] for z in OUT[key]['dmg']['a']}
# 기술 한글 이름: 와우헤드 툴팁(붙이라고 공개한 주소)에서 — 받아 둔 것은 다시 안 받음
ab = {k: v for k, v in (OLD.get('ab') or {}).items() if int(k) in needab and re.search('[가-힣]', v[0] or '')}
for a in sorted(needab):
    if str(a) in ab: continue
    ko = None
    try:
        with urllib.request.urlopen(urllib.request.Request('https://nether.wowhead.com/forever/tooltip/spell/%d?locale=1' % a, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as r_: ko = json.loads(r_.read().decode('utf8')).get('name')
    except Exception: pass
    ab[str(a)] = [ko or (abn.get(a) or ['?'])[0], (abn.get(a) or ['', ''])[1], (abn.get(a) or [''])[0]]; time.sleep(.2)
if any(y[0] == PET for o in OUT.values() for y in (o.get('dmg') or {}).get('a', [])): ab[str(PET)] = ['소환수', 'ability_hunter_beastcall', '']
print('기술', len(ab), '· 한글', sum(bool(re.search('[가-힣]', v[0] or '')) for v in ab.values()))
print('모르는 버프', unk.most_common(25))
for k in OLD['specs']:
    if k not in OUT and OLD.get('v') == 2: OUT[k] = OLD['specs'][k]; print('전 자료 그대로', k)
res = {'v': 2, 'at': time.strftime('%Y-%m-%d', time.gmtime(time.time() + 9 * 3600)), 'src': 'Warcraft Logs 공식 API', 'boss': ['하이잘 정상'], 'cap': CAP, 'raid': {'reports': used, 'hours': round(med(hours), 1) if hours else None},
       'dur': {str(k): round(med(v) / 1000) for k, v in dur.items() if v}, 'tier': tier, 'bt': bt, 'ab': ab, 'specs': OUT}
if len(OUT) < 24: sys.exit('전문화가 너무 적음(%d) — 올리지 않음' % len(OUT))
json.dump(res, open(OUTF, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('파일', os.path.getsize(OUTF), '바이트 · 전문화', len(OUT)); print('점수 사용', round(pts()[0]), '· 걸린 분', round((time.time() - T0) / 60))
