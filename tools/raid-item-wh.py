#!/usr/bin/env python3
"""레이드 전리품의 한글 이름 · 아이콘 · 떨어질 확률을 와우헤드 포에버 툴팁(다른 사이트에 붙이라고 공개한 주소, locale=1 = 한국어)에서 받아
data/qdb/raid-item-wh.txt 에 저장. 줄: 번호|한글 이름(없으면 빈칸)|아이콘|확률%|받은 날
툴팁 글(아이템 레벨 · 능력치 · 착용/사용 효과 · 무기 속도)은 data/qdb/raid-item-tip.jsonl {id, q, d, l:[줄…]} — 게임에서 읽은 기록(애드온)이 없는 템의 「게임 툴팁」 칸에 씀 (2026-12-26 「착효나 이런것도 하나 안적혀있고」)

대상: data/guides/raid-wh.json(와우헤드 레이드 전리품 글 표) + raid-fill.json + method.json 의 레이드 템.
한글 이름이 없는 것은 3일, 나머지는 14일 지나면 다시 봄. 한 번에 하나씩 천천히, 막히면(403·429) 바로 멈추고 받은 데까지만 저장."""
import datetime, html, json, pathlib, re, time, urllib.error, urllib.request
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'data/qdb/raid-item-wh.txt'
TIP = ROOT / 'data/qdb/raid-item-tip.jsonl'
G = ROOT / 'data/guides'
today = datetime.date.today()
ids = set()
W = json.loads((G / 'raid-wh.json').read_text(encoding='utf-8'))
for r in W['raid'].values():
    for L in r.values(): ids.update(int(x) for x in L)
for L in json.loads((G / 'raid-fill.json').read_text(encoding='utf-8'))['b'].values(): ids.update(int(x[0]) for x in L)
for r in json.loads((G / 'method.json').read_text(encoding='utf-8'))['raid']['r']:
    for b in r['b']: ids.update(int(x[0]) for x in b['i'])
old = {}
if OUT.exists():
    for l in OUT.read_text(encoding='utf-8').splitlines():
        f = l.split('|')
        if len(f) == 5 and f[0].isdigit(): old[int(f[0])] = f
tip = {}
if TIP.exists():
    for l in TIP.read_text(encoding='utf-8').splitlines():
        if l.strip(): o = json.loads(l); tip[o['id']] = o
def lines(t):
    t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    t = re.sub(r'<div class="whtt-(?:sellprice|extra|droppedby|dropchance)[^>]*>.*?</div>', '', t, flags=re.S)
    t = re.sub(r'</t[dh]>\s*<t[dh][^>]*>', '\t', t); t = re.sub(r'<br\s*/?>|</?(?:table|tr|td|th|div|p)[^>]*>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', '', t)).replace('\xa0', ' ')
    return [re.sub(r' {2,}', ' ', x).strip(' ') for x in t.split('\n') if x.strip()]
age = lambda i: (today - datetime.date.fromisoformat(old[i][4])).days if i in old else 999
todo = sorted(i for i in ids if i not in tip or age(i) >= (14 if i in old and old[i][1] else 3))
print('레이드 템', len(ids), '· 이번에 받을 것', len(todo), flush=True)
n = ko = bad = 0
for i in todo:
    try:
        q = urllib.request.Request('https://nether.wowhead.com/forever/tooltip/item/%d?locale=1' % i, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(q, timeout=20) as r: j = json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e:
        if e.code in (403, 429, 503): print('막힘', e.code, '— 멈춤'); break
        bad += 1; continue
    except Exception:
        bad += 1; time.sleep(3); continue
    nm = re.sub(r'[|\n]', ' ', str(j.get('name') or '')).strip().strip('[]')
    pc = re.search(r'whtt-dropchance[^>]*>[^<\d]*([\d.]+)\s*%', str(j.get('tooltip') or ''))
    k = nm if re.search('[가-힣]', nm) else ''
    old[i] = [str(i), k, str(j.get('icon') or '').lower(), pc.group(1) if pc else '', str(today)]
    tip[i] = {'id': i, 'q': j.get('quality'), 'd': str(today), 'l': lines(str(j.get('tooltip') or ''))}
    n += 1; ko += bool(k); time.sleep(.25)
OUT.write_text('# tools/raid-item-wh.py · 와우헤드 포에버 툴팁(한국어) · 번호|한글 이름|아이콘|확률|받은 날\n' + '\n'.join('|'.join(old[i]) for i in sorted(old)) + '\n', encoding='utf-8')
TIP.write_text('\n'.join(json.dumps(tip[i], ensure_ascii=False, separators=(',', ':')) for i in sorted(tip)) + '\n', encoding='utf-8')
print('받음', n, '· 한글 있음', ko, '· 실패', bad, '· 모두', len(old), '· 한글 없음', sum(1 for f in old.values() if not f[1]))
