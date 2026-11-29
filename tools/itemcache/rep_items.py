"""평판으로 사는·끼는 아이템 표 (게임 자료에서 계산한 값만 저장)

python3 -I tools/itemcache/rep_items.py <wow.export CSV 폴더> <저장소> [DBCache.bin WoWDBDefs폴더]
  읽음: ItemSparse.csv(MinFactionID · MinReputation · 요구 레벨), Item.csv(종류)
        + 게임 핫픽스 캐시(Cache/ADB/koKR/DBCache.bin)가 있으면 포에버가 내려 준 기록이 CSV보다 먼저
  씀:   data/qdb/rep-items.txt  번호|세력 번호|평판 단계(앱 REP_ST: 5 약간 우호적 … 8 확고한 동맹)|종류|하위 종류|요구 레벨
  종류(ClassID): 0 소모품 · 2 무기 · 4 방어구 · 9 도안(하위 1 가죽세공 · 2 재봉 · 3 기계공학 · 4 대장기술 · 5 요리 · 6 연금술 · 7 응급치료 · 8 마법부여) · 12 퀘스트 · 15 기타(애완동물 2 · 탈것 5)
  앱(build.py → D_REPI)이 「🏅 평판작 추천」에서 세력마다 「약간 우호적에 도안 8개 · 확고에 휘장」처럼 보여 줌
"""
import csv, os, sys

src, repo = sys.argv[1], sys.argv[2]
CACHE = sys.argv[3] if len(sys.argv) > 3 else ''
DBD = sys.argv[4] if len(sys.argv) > 4 else ''


def rows(name):
    r = csv.reader(open(os.path.join(src, name), encoding='utf-8', errors='replace'), delimiter=';')
    h = next(r)
    ix = {n: i for i, n in enumerate(h)}
    for row in r:
        yield ix, row


def num(v):
    try:
        return int(v or 0)
    except (TypeError, ValueError):
        return 0


cls = {}
for ix, row in rows('Item.csv'):
    cls[num(row[ix['ID']])] = (num(row[ix['ClassID']]), num(row[ix['SubclassID']]))
rep = {}
for ix, row in rows('ItemSparse.csv'):
    f = num(row[ix['MinFactionID']])
    if f:
        rep[num(row[ix['ID']])] = (f, num(row[ix['MinReputation']]), num(row[ix['RequiredLevel']]))

if CACHE and DBD and os.path.exists(CACHE):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from game_items import load  # noqa: E402
    tabs, _ = load(CACHE, src, DBD)
    for i, (s, r) in tabs['Item'].items():
        if s == 'hot':
            cls[i] = (num(r.get('ClassID')), num(r.get('SubclassID')))
    for i, (s, r) in tabs['ItemSparse'].items():
        if s != 'hot':
            continue
        f = num(r.get('MinFactionID'))
        if f:
            rep[i] = (f, num(r.get('MinReputation')), num(r.get('RequiredLevel')))
        else:
            rep.pop(i, None)

out = os.path.join(repo, 'data', 'qdb', 'rep-items.txt')
with open(out, 'w', encoding='utf-8') as fo:
    fo.write('# 평판 아이템: 번호|세력|단계(5 약간 우호적 6 우호적 7 매우 우호적 8 확고한 동맹)|종류|하위 종류|요구 레벨 (tools/itemcache/rep_items.py, 게임 ItemSparse MinFactionID·MinReputation)\n')
    n = 0
    for i in sorted(rep):
        f, mr, rl = rep[i]
        c, sc = cls.get(i, (-1, 0))
        # 「Test Item」 같은 개발용(종류 모름)은 뺌. MinReputation 0~7(적대~확고) → 앱 단계 1~8
        if c < 0:
            continue
        fo.write('%d|%d|%d|%d|%d|%d\n' % (i, f, mr + 1, c, sc, rl))
        n += 1
print('평판 아이템', n)
