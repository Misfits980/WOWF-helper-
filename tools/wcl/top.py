"""와우로그(Warcraft Logs) 상위권 통계 → data/wcl-top.json

공식 API(v2, 앱 주인 열쇠)로 레이드 우두머리마다 전문화별 순위 100명까지 읽어서 「몇 %가 무엇을 쓰는지」만 남김.
플레이어 이름·서버·길드·기록 코드는 메모리에서만 쓰고 파일·실행 기록 어디에도 쓰지 않음. 3명보다 적게 쓴 것은 뺌.
  tal  특성: 똑같은 빌드 묶음 위 셋 + 특성마다 찍은 비율·흔한 점수
  gear 칸마다 낀 장비 · en 칸마다 마부(효과 번호)
  cons 싸움 시작 때 걸린 버프 비율 · use 레이드 한 번(기록 하나) 동안 쓴 개수
한 번에 쓰는 점수 약 500 / 시간당 1000.
"""
import os, json, base64, collections, statistics, sys, time, urllib.request, urllib.parse, urllib.error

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
BOSS = [(3349, '하이잘 정상'), (3488, '고분 지하'), (251084, '오닉시아')]
MIN = 3
OUTF = os.path.join(ROOT, 'data/wcl-top.json')
try: OLD = json.load(open(OUTF, encoding='utf8'))
except Exception: OLD = {'specs': {}}
# 채우기: 지난 파일이 3일 안이면 빠진 전문화와 도핑 사람 수가 적은(15명 밑) 전문화만 다시 받아 합침 — 와우로그가 시간마다 내주는 양이 정해져 있어 한 번에 다 못 받을 때가 있음
FILL = bool(OLD['specs']) and (time.time() - time.mktime(time.strptime(OLD.get('at', '2000-01-01'), '%Y-%m-%d'))) < 3 * 86400
if FILL:
    SPEC = [x for x in SPEC if x[0] not in OLD['specs'] or (OLD['specs'][x[0]].get('cons') or {}).get('n', 0) < 15]
    print('채우기', [x[0] for x in SPEC], flush=True)
rows = collections.defaultdict(list)      # 전문화 → 한 사람 한 줄(메모리에서만)
seen = collections.defaultdict(set)
errs = collections.Counter()
for key, cls, spec, met in SPEC:
    room(60)
    for eid, _ in BOSS:
        for tri in range(4):
          r = q('query($e:Int){ worldData { encounter(id:$e) { characterRankings(className:"%s", specName:"%s", metric:%s, includeCombatantInfo:true) } } }' % (cls, spec, met), {'e': eid})
          em = ' '.join(str(z.get('message')) for z in r.get('errors') or [])
          kk = (((r.get('data') or {}).get('worldData') or {}).get('encounter') or {}).get('characterRankings')
          em += str((kk or {}).get('error') or '') if isinstance(kk, dict) else ''
          if 'points remaining' not in em: break
          w_ = max(300, pts()[2] + 45); print(key, eid, '와우로그 한도 →', round(w_ / 60), '분 기다림', flush=True); time.sleep(w_)
        k = (((r.get('data') or {}).get('worldData') or {}).get('encounter') or {}).get('characterRankings')
        if not isinstance(k, dict) or not k.get('rankings'): errs[(key, eid, str((r.get('errors') or [{}])[0].get('message') or (k or {}).get('error') or '빈 답')[:120])] += 1
        for x in ((k or {}).get('rankings') or []) if isinstance(k, dict) else []:
            who = (x.get('name'), (x.get('server') or {}).get('id'))
            if who in seen[key]: continue
            seen[key].add(who); rows[key].append((eid, who, x))
print('순위 오류', dict(errs))
print('순위 읽음 · 점수', round(pts()[0]), '·', ' '.join('%s:%d' % (k, len(v)) for k, v in rows.items()))


def share(cnt, n, top):
    return [[k, round(c * 100 / n)] for k, c in cnt.most_common(top) if c >= MIN]


OUT = {}
badsum = 0
for key, *_ in SPEC:
    R = rows[key]; n = len(R)
    if n < 10: continue
    builds = collections.Counter(); has = collections.Counter(); pt = collections.defaultdict(collections.Counter); nt = 0
    gear = collections.defaultdict(collections.Counter); gn = collections.Counter(); en = collections.defaultdict(collections.Counter); ilv = []
    for _, _, x in R:
        T = {t['talentID']: t['points'] for t in x.get('talents') or [] if t.get('points')}
        if T:
            nt += 1
            if sum(T.values()) != 51: badsum += 1
            builds[json.dumps(sorted(T.items()))] += 1
            for t, p in T.items(): has[t] += 1; pt[t][p] += 1
        for i, g in enumerate(x.get('gear') or []):
            if not g.get('id'): continue
            gear[i][g['id']] += 1; gn[i] += 1
            if g.get('permanentEnchant'): en[i][int(g['permanentEnchant'])] += 1
        if x.get('bracketData'): ilv.append(x['bracketData'])
    OUT[key] = {'n': n, 'ilv': round(statistics.median(ilv)) if ilv else None,
                'tal': {'n': nt, 'top': [[round(c * 100 / nt), json.loads(b)] for b, c in builds.most_common(3) if c >= MIN], 'has': [[t, round(c * 100 / nt), pt[t].most_common(1)[0][0]] for t, c in has.most_common() if c >= MIN]},
                'gear': {str(i): [gn[i], share(gear[i], gn[i], 8)] for i in sorted(gear)}, 'en': {str(i): [gn[i], share(en[i], gn[i], 6)] for i in sorted(en)}}
print('특성 합이 51이 아닌 사람', badsum, flush=True)

# 도핑: 순위에 오른 사람이 많이 모인 기록부터 (한 기록에 여러 전문화가 있음)
rank = {}
rep = collections.defaultdict(set)
for key in rows:
    for eid, who, x in rows[key]:
        if eid not in (3349, 3488): continue
        c = (x['report']['code'], x['report']['fightID']); rep[c].add((who[0], key))
# 사람이 적게 잡히는 전문화가 많은 기록부터 (탐욕법: 지금까지 모인 수가 적은 전문화일수록 무게가 큼)
order, got, left = [], collections.Counter(), dict(rep); codes = set()
while left and len(order) < 130:
    c = max(left, key=lambda c: sum(1 / (1 + got[k]) for _, k in left[c]))
    ks = left.pop(c)
    if c[0] in codes: continue
    codes.add(c[0]); order.append(c); got.update(k for _, k in ks)
cons = collections.defaultdict(collections.Counter); cn = collections.Counter(); temp = collections.defaultdict(collections.Counter)
use = collections.defaultdict(lambda: collections.defaultdict(list)); un = collections.Counter(); auraname = {}; used = 0; hours = []
FX = 'ability.id in (%s)' % ', '.join(map(str, CON))
done = set(); room(900 if len(order) > 40 else 200)
for code, fid in order:
    if used >= 110 or (used % 5 == 0 and pts()[0] > lim - 60): break
    if code in done: continue
    done.add(code)
    want = collections.defaultdict(set)
    for c in rep:
        if c[0] == code:
            for nm, key in rep[c]: want[nm].add(key)
    r = q('query($c:String,$f:[Int],$x:String){ reportData { report(code:$c) { startTime endTime masterData { actors(type:"Player") { id name } } ci: events(dataType: CombatantInfo, fightIDs:$f, limit: 100) { data } cs: events(dataType: Casts, startTime: 0, endTime: 99999999999, limit: 10000, filterExpression: $x) { data nextPageTimestamp } } } }', {'c': code, 'f': [fid], 'x': FX})
    R = (((r.get('data') or {}).get('reportData') or {}).get('report')) or {}
    if not R: continue
    used += 1; hours.append((R['endTime'] - R['startTime']) / 3600000)
    nm = {a['id']: a['name'] for a in ((R.get('masterData') or {}).get('actors') or [])}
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
print('기록', used, '· 레이드 시간 가운데', round(statistics.median(hours), 1) if hours else '-', '시간 · 점수', round(pts()[0]))
known = set(MAP['con'])
unk = collections.Counter()
for key in OUT:
    n = cn[key]
    if n:
        OUT[key]['cons'] = {'n': n, 'b': [[a, round(c * 100 / n)] for a, c in cons[key].most_common() if c >= MIN and (str(a) in known or auraname.get(a) == 'Well Fed')], 'temp': [[t, round(c * 100 / n)] for t, c in temp[key].most_common(6) if c >= MIN]}
        for a, c in cons[key].items():
            if str(a) not in known: unk[(a, auraname.get(a))] += c
    if un[key]:
        OUT[key]['use'] = {'n': un[key], 'u': sorted([[a, round(len(L) * 100 / un[key]), round(statistics.mean(L), 1)] for a, L in use[key].items() if len(L) >= MIN], key=lambda x: -x[1])}
food = sorted({a for a, n in auraname.items() if n == 'Well Fed'})
desc = {}
for i in range(0, len(food), 20):
    r = q('{ gameData { %s } }' % ' '.join('a%d: ability(id:%d) { id name icon description }' % (a, a) for a in food[i:i + 20]))
    for v in ((r.get('data') or {}).get('gameData') or {}).values():
        if v: desc[v['id']] = [v.get('icon'), v.get('description')]
print('포만감', json.dumps(desc, ensure_ascii=False)[:3000])
print('모르는 버프', unk.most_common(60))
if FILL:
    print('합침: 전 자료', len(OLD['specs']), '+ 새로', len(OUT)); OUT = {k: OUT.get(k) or OLD['specs'][k] for k in list(OLD['specs']) + [k for k in OUT if k not in OLD['specs']]}
res = {'v': 1, 'at': time.strftime('%Y-%m-%d', time.gmtime(time.time() + 9 * 3600)), 'src': 'Warcraft Logs 공식 API', 'boss': [b for _, b in BOSS], 'raid': {'reports': used, 'hours': round(statistics.median(hours), 1) if hours else None}, 'specs': OUT}
if len(OUT) >= max(20, len(OLD['specs'])): json.dump(res, open(OUTF, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print('파일', os.path.getsize(os.path.join(ROOT, 'data/wcl-top.json')), '바이트 · 전문화', len(OUT))
print('점수 사용', round(pts()[0]))
if len(OUT) < 20 or any(k not in OUT for k in OLD['specs']): sys.exit('전문화가 전보다 줄어듦 — 올리지 않음')
