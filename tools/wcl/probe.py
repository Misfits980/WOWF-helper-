"""WCL 살펴보기 7: 한 사람의 기술마다 피해·치유 표(sourceID) 모양과 점수 값 — 한 번만 손으로 돌리는 확인. 이름·서버·기록 코드는 출력하지 않음."""
import os, json, base64, urllib.request, urllib.parse, sys, time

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



for cls, spec, met, dt in (('Warrior', 'Fury', 'dps', 'DamageDone'), ('Hunter', 'Survival', 'dps', 'DamageDone'), ('Priest', 'Holy', 'hps', 'Healing')):
    r = q('query{ worldData { encounter(id:3349) { characterRankings(className:"%s", specName:"%s", metric:%s) } } }' % (cls, spec, met))
    x = r['data']['worldData']['encounter']['characterRankings']['rankings'][3]
    c, f = x['report']['code'], x['report']['fightID']
    a0 = pts()[0]
    r = q('query($c:String){ reportData { report(code:$c) { masterData { actors(type:"Player") { id name } } } } }', {'c': c})
    sid = [a['id'] for a in r['data']['reportData']['report']['masterData']['actors'] if a['name'] == x['name']]
    a1 = pts()[0]
    r = q('query($c:String,$f:[Int]){ reportData { report(code:$c) { t: table(dataType: %s, fightIDs:$f, sourceID: %d) all: table(dataType: %s, fightIDs:$f) } } }' % (dt, sid[0], dt), {'c': c, 'f': [f]})
    a2 = pts()[0]
    R = r['data']['reportData']['report']; E = (R['t'].get('data') or {}).get('entries') or []
    print(cls, spec, '· 찾은 번호', len(sid), '· 점수 이름', round(a1 - a0, 1), '표 둘', round(a2 - a1, 1), '· 줄', len(E), '· 칸', sorted(E[0].keys()) if E else sorted((R['t'].get('data') or {}).keys()))
    T = sum(e.get('total') or 0 for e in E) or 1
    print('  사람 표', [(e.get('guid'), e.get('name') if e.get('guid') else '소환수?', round((e.get('total') or 0) * 100 / T, 1)) for e in sorted(E, key=lambda e: -(e.get('total') or 0))[:14]])
    A = [e for e in (R['all'].get('data') or {}).get('entries') or [] if e.get('name') == x['name']]
    if A: print('  전체 표', len(A[0].get('abilities') or []), '개', [(b.get('guid'), round(b['total'] * 100 / A[0]['total'], 1)) for b in A[0].get('abilities') or []], '합 비교', round(T / A[0]['total'], 3))
