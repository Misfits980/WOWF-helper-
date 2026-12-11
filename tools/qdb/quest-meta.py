#!/usr/bin/env python3
"""퀘스트 자료 정리표 — 매일 가져오기(import.py·apply-quest-places.py) 뒤에 돌림.

1. data/qdb/quests.jsonl 모든 퀘스트에 종류(k)를 붙임 (앱 퀘스트 탭 「모든 퀘스트」가 이걸로 묶음)
   zone 지역 · dun 던전 · raid 레이드 · pvp 전장 · cls 직업 · prof 전문기술·제작 · event 축제·행사 · etc 기타
2. data/qdb/quest-added.json 에 처음 들어온 날을 적음 (앱 「새로 들어옴」·「새」 표시)
3. data/qdb/quests-pending.json(손으로 적은 1페이즈 등 새 퀘스트 중 퀘스트 자료에 아직 없는 것)이
   QuestieDB 에 들어왔는지 봄 → 들어왔으면 in 에 번호를 적어 앱에서 자동으로 빠짐
4. data/qdb/quest-meta.json 에 점검 결과 (종류를 못 정한 지역·레벨 없는 퀘스트 등)

쓰는 법: python3 tools/qdb/quest-meta.py [QuestieDB 경로(/tmp/qdb)]
"""
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
Q = ROOT / 'data/qdb'
KST = timezone(timedelta(hours=9))
TODAY = datetime.now(KST).strftime('%Y-%m-%d')

PROF = {'제작', '대장기술', '기계공학', '낚시', '가죽세공', '요리', '재봉술', '응급치료', '약초채집', '연금술', '마법부여', '채광', '무두질'}
RAID = {'낙스라마스', '줄구룹', '안퀴라즈 사원', '안퀴라즈 폐허', '화산 심장부', '검은날개 둥지', '오닉시아의 둥지', '하이잘 정상'}
PVP = {'알터랙 계곡', '전쟁노래 협곡', '아라시 분지'}
EVENT = {'달의 축제', '다크문 축제', '계절 행사', '한여름 불꽃축제', '안퀴라즈 전쟁', '침공'}
GEO = {'동부 왕국', '칼림도어', '제프라스 섬', '리버글레이드'}
KNOWN_ETC = {'야영', '특별 퀘스트', '평판', '전설', '영웅', '나이트 엘프'}


def kind(q):
    c, z = q.get('c') or '', q.get('z') or ''
    if c == '직업':
        return 'cls'
    if z in RAID or re.search(r'(Barrow|Hyjal Summit|레이드)', z):
        return 'raid'
    if z in PVP or c == '전장':
        return 'pvp'
    if c == '던전':
        return 'dun'
    if z in PROF:
        return 'prof'
    if z in EVENT or re.search(r'(축제|행사|기념일|명절|침공)', z):
        return 'event'
    if c in GEO:
        return 'zone'
    return 'etc'


def main():
    lines = [l for l in (Q / 'quests.jsonl').read_text(encoding='utf-8').splitlines() if l.strip()]
    qs = [json.loads(l) for l in lines]
    out, changed = [], 0
    unsorted, nolv, latin = {}, [], 0
    for q in qs:
        k = kind(q)
        if q.get('k') != k:
            q['k'] = k
            changed += 1
        if k == 'etc' and (q.get('c') not in ('기타',) or (q.get('z') not in KNOWN_ETC and not str(q.get('z') or '').startswith('기타'))):
            unsorted.setdefault(q.get('c', '') + '|' + str(q.get('z')), []).append(q['id'])
        if not q.get('lv') or not q.get('z'):
            nolv.append(q['id'])
        if not re.search('[가-힣]', q.get('n') or ''):
            latin += 1
        out.append(json.dumps(q, ensure_ascii=False))
    if changed:
        (Q / 'quests.jsonl').write_text('\n'.join(out) + '\n', encoding='utf-8')

    # 처음 들어온 날
    ap = Q / 'quest-added.json'
    A = json.loads(ap.read_text(encoding='utf-8')) if ap.exists() else {'_': '', 'base': TODAY, 'd': {}}
    A['_'] = '퀘스트가 우리 앱 퀘스트 자료(data/qdb/quests.jsonl)에 처음 들어온 날 (한국 날짜). base 날짜는 처음 자료를 받은 날이라 「새 퀘스트」가 아님. tools/qdb/quest-meta.py 가 매일 채움'
    D = A.setdefault('d', {})
    new_today = []
    for q in qs:
        if str(q['id']) not in D:
            D[str(q['id'])] = TODAY
            new_today.append(q['id'])
    A['d'] = {k: D[k] for k in sorted(D, key=int)}
    ap.write_text(json.dumps(A, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')

    # 아직 자료에 없는 새 퀘스트 → QuestieDB 에 들어왔는지
    ids = {q['id'] for q in qs}
    en = {}
    if len(sys.argv) > 1:
        base = Path(sys.argv[1]) / 'src/corrections/Forever'
        for f in list(base.rglob('*.lua')) if base.exists() else []:
            cur = None
            for ln in f.read_text(encoding='utf-8', errors='ignore').splitlines():
                m = re.match(r'\s*\[(\d+)\]\s*=\s*\{', ln)
                if m:
                    cur = int(m.group(1))
                m = re.search(r'\[questKeys\.name\]\s*=\s*"([^"]+)"', ln)
                if m and cur:
                    en.setdefault(m.group(1).lower(), cur)
    pp = Q / 'quests-pending.json'
    P = json.loads(pp.read_text(encoding='utf-8')) if pp.exists() else {'q': []}
    pin = []
    for e in P.get('q', []):
        hit = e.get('id') if e.get('id') in ids else None
        if not hit and e.get('en'):
            i = en.get(e['en'].lower())
            hit = i if i in ids else None
        if hit and e.get('in') != hit:
            e['in'] = hit
            e['inDate'] = TODAY
            pin.append([e['en'], hit])
    if pp.exists():
        pp.write_text(json.dumps(P, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')

    kinds = {}
    for q in qs:
        kinds[q['k']] = kinds.get(q['k'], 0) + 1
    rep = {'_': '퀘스트 자료 정리 점검 (tools/qdb/quest-meta.py)', 'date': TODAY, 'n': len(qs), 'kinds': kinds,
           'newToday': new_today, 'unsorted': unsorted, 'noLvOrZone': nolv, 'latinNames': latin,
           'pendingNowIn': pin, 'pendingLeft': [e['en'] for e in P.get('q', []) if not e.get('in')]}
    (Q / 'quest-meta.json').write_text(json.dumps(rep, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print('퀘스트', len(qs), '종류', kinds, '· 오늘 새로', len(new_today), '· 종류 못 정한 지역', list(unsorted)[:10],
          '· 레벨/지역 없음', len(nolv), '· 자료에 들어온 대기 퀘스트', pin)


if __name__ == '__main__':
    main()
