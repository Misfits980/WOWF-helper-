#!/usr/bin/env python3
"""템 번호 → 게임 세트 번호 표를 만든다 (data/guides/set-ids.txt).

왜: 포에버는 한 부위에 번호가 여럿(0.5티어 「고결의 관」 226947 · 「고결의 투구」 226965 …)인데 블리자드 세트 목록(data/game-sets.json)엔 한 번호만 실림.
    앱은 나머지 번호를 전투정보실 명단에서 「지금 누가 낀 것」만 알아봐서, 명단이 바뀔 때마다 세트 효과가 켜졌다 꺼졌다 했음(드루이드·주술사·성기사는 0조각).
자료: wowsims 포에버(MIT) assets/database/db.json 의 setId. 쓰기 전에 게임 자료(세트 목록 조각 + 전투정보실에서 본 번호)와 겹치는 번호를 견줘 하나라도 다르면 멈춤.
쓰기: python3 -I tools/set-ids.py <db.json> [전투정보실에서 본 번호 json {번호:[세트,…]}]
"""
import json, re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
db = json.load(open(sys.argv[1], encoding='utf-8'))
W = {i['id']: i['setId'] for i in db['items'] if i.get('setId')}
G = json.load(open(R / 'data/game-sets.json', encoding='utf-8'))
api = {x[0]: int(k) for k, v in G['s'].items() for x in v[1]}
seen = {int(k): v[0] for k, v in json.load(open(sys.argv[2], encoding='utf-8')).items()} if len(sys.argv) > 2 else {}
bad = [(i, s, W[i]) for D in (api, seen) for i, s in D.items() if i in W and W[i] != s]
if bad:
    sys.exit('게임 자료와 다른 번호가 있어 멈춤: %s' % bad[:10])
src = (R / 'app-data.js').read_text(encoding='utf-8')
have = {int(x) for x in re.findall(r'(?:\\n|`|"|\n)(\d+)\|\d+[?!]*\|[a-z0-9]{2}\|', src)}
if len(have) < 1000:   # app-data.js 모양이 바뀌면 빈 표로 덮어쓰지 않게 멈춤
    sys.exit('앱 템 번호를 못 읽음(%d개) — 표는 그대로 둠' % len(have))
out = {}
for i, s in list(W.items()) + list(seen.items()):
    if i in have and i not in api and str(s) in G['s']:
        out.setdefault(s, set()).add(i)
L = ['# 템 번호 → 게임 세트 번호 (세트 목록에 없는 같은 세트 다른 번호) — tools/set-ids.py · 자료 wowsims/forever(MIT) + 전투정보실에서 본 번호',
     '# 게임 자료와 겹친 번호 %d개 모두 같음' % sum(1 for D in (api, seen) for i in D if i in W)]
L += ['%d|%s|%s' % (s, G['s'][str(s)][0], ','.join(map(str, sorted(v)))) for s, v in sorted(out.items())]
(R / 'data/guides/set-ids.txt').write_text('\n'.join(L) + '\n', encoding='utf-8')
print('세트', len(out), '· 번호', sum(map(len, out.values())), '· 앱 템', len(have))
