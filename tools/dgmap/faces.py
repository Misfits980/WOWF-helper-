"""던전 지도 몹·보스 얼굴 그림 번호표 → data/guides/npc-face.txt

python3 -I tools/dgmap/faces.py <cmangos classic-db .sql.gz>
- 와우헤드 그림 주소 webthumbs/npc/<n&255>/<n>.webp 의 n 은 NPC 번호가 아니라 「모습 번호」(creature_template.ModelId1).
  11-19~12-28에는 NPC 번호를 그대로 넣어 쫄 얼굴이 모두 엉뚱한 몹이었음(데피아즈단 광부 = 거북이). 그림이 「뜨기는」 해서 404 검사로는 못 잡음 → 이름과 그림을 눈으로 봐야 함.
- 쓰는 번호: dungeon-maps3d.json(mob.id·pid) + wythic/dungeons.json 보스(20만 아래 — 포에버 새 NPC는 표가 없음)
- BAD: 그림 파일이 깨진 모습 번호(크롬으로 691종 확인 2026-12-28, 정상은 300x300)
결과: 「NPC=모습,NPC=모습,…」 한 줄
"""
import gzip, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BAD = {5781}  # 불의군주 록코르: 와우헤드 그림이 5010x1555 검은 띠
use = set()
for k, v in json.load(open(os.path.join(ROOT, 'data/guides/dungeon-maps3d.json'), encoding='utf-8')).items():
    if k != '_':
        for f in v['floors']:
            use |= set((f.get('mob') or {}).get('id', {}).values()) | set((f.get('pid') or {}).values())
for d in json.load(open(os.path.join(ROOT, 'data/wythic/dungeons.json'), encoding='utf-8'))['dungeons']:
    use |= {b['id'] for b in d['bosses'] + d['extra'] if b.get('id')}
use = {i for i in use if i < 200000}
pat = re.compile(r"\((\d+),'(?:[^'\\]|\\.|'')*',(?:NULL|'(?:[^'\\]|\\.|'')*'),\d+,\d+,(\d+),(\d+),(\d+),(\d+),")
face, on = {}, False
with gzip.open(sys.argv[1], 'rt', encoding='utf8', errors='replace') as h:
    for l in h:
        on = on or l.startswith('INSERT INTO `creature_template` ')
        if on:
            for m in pat.finditer(l):
                if int(m[1]) in use:
                    d = [int(x) for x in m.groups()[1:] if int(x) and int(x) not in BAD]
                    if d:
                        face[int(m[1])] = d[0]
            on = not l.rstrip().endswith(';')
open(os.path.join(ROOT, 'data/guides/npc-face.txt'), 'w', encoding='utf-8').write(','.join('%d=%d' % x for x in sorted(face.items())) + '\n')
print('쓰는 번호', len(use), '· 얼굴', len(face), '· 없음', sorted(use - set(face)))
