#!/usr/bin/env python3
"""와우헤드 포에버 툴팁(다른 사이트에 붙이라고 공개한 주소)에 적힌 「Dropped by · Drop Chance」 → data/qdb/drop-rate.txt

줄: 번호|확률%|떨구는 몹(영어)|받은 날    · 확률이 안 적힌 물건은 번호|||받은 날 (28일 뒤 다시 봄)
대상: 던전·레이드·필드·월드 드랍 장비, 출처 모르는 장비, 제작·도핑 재료. 한 번에 하나씩 천천히, 막히면(403·429) 바로 멈추고 받은 데까지만 저장
"""
import datetime, json, pathlib, re, sys, time, urllib.error, urllib.request
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from app_items import app_items, app_src, ROOT
OUT = ROOT / 'data/qdb/drop-rate.txt'
today = datetime.date.today()
old = {}
if OUT.exists():
    for l in OUT.read_text(encoding='utf-8').splitlines():
        f = l.split('|')
        if len(f) == 4 and f[0].isdigit(): old[int(f[0])] = f
SRC = app_src(); want = {}
for i, f in app_items().items():
    k = {SRC[int(z)][0] for z in f[7].split(';') if z.isdigit() and int(z) < len(SRC)}
    if k & {'0', '3'}: want[i] = 0
    elif not k or '2' in k: want[i] = 2
mat = set()
for l in (ROOT / 'data/ah-craft.txt').read_text(encoding='utf-8').splitlines():
    mat.update(int(x) for x in re.findall(r'(\d+)\*\d+', l))
for fn in ('data/rcp.json', 'data/ench.json'):
    J = json.loads((ROOT / fn).read_text(encoding='utf-8'))
    for v in J.values():
        if isinstance(v, dict): mat.update(int(k) for k, x in v.items() if k.isdigit() and isinstance(x, list) and x and isinstance(x[0], str))
for i in mat: want[i] = min(want.get(i, 1), 1)
age = lambda i: (today - datetime.date.fromisoformat(old[i][3])).days if i in old else 999
todo = sorted((i for i in want if age(i) >= 28), key=lambda i: (want[i], i))
print('볼 물건', len(want), '· 재료', len(mat), '· 이번에 받을 것', len(todo), flush=True)
n = ok = bad = nf = 0; t0 = time.time()
for i in todo:
    if time.time() - t0 > 80 * 60: print('시간 다 됨 — 나머지는 다음에'); break
    try:
        with urllib.request.urlopen(urllib.request.Request('https://nether.wowhead.com/forever/tooltip/item/%d' % i, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as r: b = r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        if e.code in (403, 429, 503): print('막힘', e.code, '— 멈춤'); break
        if e.code == 404: nf += 1; old[i] = [str(i), '', '-', str(today)]
        else: bad += 1
        continue
    except Exception:
        bad += 1; time.sleep(3); continue
    n += 1
    who = re.search(r'whtt-droppedby[^>]*>Dropped by: ([^<]*)<', b); pc = re.search(r'whtt-dropchance[^>]*>Drop Chance: ([\d.]+)%', b)
    old[i] = [str(i), pc.group(1) if pc else '', who.group(1).replace('|', '/').strip() if who else '', str(today)]
    ok += bool(pc); time.sleep(.12)
OUT.write_text('# tools/drop-rate.py · 와우헤드 포에버 툴팁 드랍 확률 · 번호|확률%|떨구는 몹|받은 날\n' + '\n'.join('|'.join(old[i]) for i in sorted(old)) + '\n', encoding='utf-8')
print('받음', n, '· 확률 있음', ok, '· 와우헤드에 없음', nf, '· 실패', bad, '· 모두', sum(1 for x in old.values() if x[1]), '/', len(old))
m = [i for i in mat if i in old]; print('재료 중 확률 있음', sum(1 for i in m if old[i][1]), '/', len(m))
