"""Wowhead 포에버 템 XML 줄(data/qdb/wh-items-raw.tsv, WebFetch로 읽음) → data/qdb/items-wh.txt (build.py 가 도감 능력치를 Wowhead 값으로 바꿈)
2026-12-21 용현 「아이템 데이터베이스를 와우헤드로 다시갱신」 — 55레벨 이상 희귀·영웅 중 게임에서 읽은 자료(애드온·핫픽스·레이드 Wowhead)가 없던 템부터.
칸: 번호|요구 레벨(Wowhead, 없으면 빈칸)|등급|능력치(앱 키)|효과(1 = 점수 밖 효과 있음)|무기 최소-최대-속도|이름(영어)
- 주 능력치·방어도·5초당 마나·생명력·무기 DPS 는 jsonEquip, 착용 효과(적중·치명타 %, 주문력·치유량, 방어 숙련, 전투력 …)는 툴팁 「착용 효과:」 줄
- 착용 효과 글 풀이는 wowf-method/tools/wh_raid_items.py 와 같음 (레이드 템 134개를 같은 방법으로 넣었음)
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW = ROOT / 'data' / 'qdb' / 'wh-items-raw.tsv'
OUT = ROOT / 'data' / 'qdb' / 'items-wh.txt'
SCH = {'Fire': 'fire', 'Frost': 'frost', 'Shadow': 'shadow', 'Arcane': 'arcane', 'Nature': 'nature', 'Holy': 'holy'}
COND = re.compile(r'(while in|in \w+ areas|areas\.|against (?!targets below)\w+|to (Undead|Demons|Beasts|Elementals|Dragonkin|Humanoids|Giants) by)', re.I)
QL = 'pcurel'


def effects(fx, st):
    """착용 효과 줄 → 능력치 (wh_raid_items.stats 의 착용 효과 부분과 같은 풀이). 돌려주는 값: 점수 밖 효과가 있는지"""
    eff = False
    def add(k, v):
        st[k] = round(st.get(k, 0) + v, 2)
    for t in [x.strip().strip('[]') for x in (fx or '').split(';;') if x.strip() and x.strip() != '-']:
        if t.startswith('Set:'):
            continue
        if not t.startswith('Equip:'):
            if t.startswith(('Use:', 'Chance on hit:')):
                eff = True
            continue
        b = t[6:].strip().strip('[]')
        if COND.search(b):
            eff = True; continue
        g = lambda p: re.match(p + r'\.?$', b, re.I)
        m = g(r'Improves your chance to hit with spells by ([\d.]+)%')
        if m: add('shit', float(m.group(1))); continue
        m = g(r'Improves your chance to get a critical strike with spells by ([\d.]+)%')
        if m: add('scrit', float(m.group(1))); continue
        m = g(r'Improves your chance to hit by ([\d.]+)%')
        if m: add('hit', float(m.group(1))); continue
        m = g(r'Improves your chance to get a critical strike by ([\d.]+)%')
        if m: add('crit', float(m.group(1))); continue
        m = g(r'Increases damage and healing done by magical spells and effects by up to (\d+)') or g(r'Increases damage and healing done by up to (\d+) for all magical spells and effects')
        if m: add('sp', int(m.group(1))); add('heal', int(m.group(1))); continue
        m = g(r'Increases healing done by up to (\d+) and damage done by up to (\d+) for all magical spells and effects')
        if m: add('heal', int(m.group(1))); add('sp', int(m.group(2))); continue
        m = g(r'Increases healing done by (?:magical )?spells and effects by up to (\d+)')
        if m: add('heal', int(m.group(1))); continue
        m = g(r'Increases damage done by (Fire|Frost|Shadow|Arcane|Nature|Holy) spells and effects by up to (\d+)')
        if m: add(SCH[m.group(1)], int(m.group(2))); continue
        m = g(r'Increased Defense \+(\d+)')
        if m: add('def', int(m.group(1))); continue
        m = g(r'\+(\d+) Attack Power')
        if m: add('ap', int(m.group(1))); continue
        m = g(r'\+(\d+) ranged Attack Power')
        if m: add('rap', int(m.group(1))); continue
        m = g(r'\+(\d+) Attack Power in Cat, Bear, and Dire Bear forms only')
        if m: add('fap', int(m.group(1))); continue
        m = g(r'Reduces chance to be Dodged or Parried by ([\d.]+)%')
        if m: add('exp', float(m.group(1))); continue
        m = g(r'Your spells pierce (\d+) Magical Resistance')
        if m: add('spen', int(m.group(1))); continue
        m = g(r'Increases your chance to Dodge an attack by ([\d.]+)%')
        if m: add('dodge', float(m.group(1))); continue
        m = g(r'Increases your chance to Parry an attack by ([\d.]+)%')
        if m: add('parry', float(m.group(1))); continue
        m = g(r'Increases your chance to Block attacks with a shield by ([\d.]+)%')
        if m: add('blockp', float(m.group(1))); continue
        m = g(r'Increases the block value of your shield by (\d+)')
        if m: add('block', int(m.group(1))); continue
        if re.match(r'Restores (\d+) mana per 5 sec', b, re.I) or re.match(r'Restores (\d+) health per 5 sec', b, re.I):
            continue  # jsonEquip manargn·healthrgn 으로 셈 (두 번 세지 않게)
        eff = True  # 남은 착용 효과(은신·소환수·공속·발동 등)는 점수 밖
    return eff


def convert(je, fx, shield=False):
    st = {}
    for k, a in (('str', 'str'), ('agi', 'agi'), ('sta', 'sta'), ('int', 'int'), ('spi', 'spi')):
        if je.get(k):
            st[a] = je[k]
    if je.get('armor') and shield:
        st['armor'] = je['armor']  # 방패는 앱에서 armor 칸이 전체 방어도 (build.py 방어도 설명)
    elif je.get('armor'):
        st['bar'] = je['armor']
        if je.get('armorbonus'):
            st['armor'] = je['armorbonus']
    elif je.get('armorbonus'):
        st['armor'] = je['armorbonus']
    if je.get('manargn'):
        st['mp5'] = je['manargn']
    if je.get('healthrgn'):
        st['hpr'] = je['healthrgn']
    if je.get('blockamount'):
        st['block'] = je['blockamount']
    d = je.get('mledps') or je.get('rgddps') or je.get('dps')
    if d:
        st['dps'] = round(float(d), 2)
    if je.get('feratkpwr'):
        # 변신 전투력: 드루이드만 끼는 템(classes 1024)은 앱이 예전부터 전투력(ap)으로 셈(아티쉬 등), 아니면 툴팁용 fap
        st['ap' if je.get('classes') == 1024 else 'fap'] = je['feratkpwr']
        fx = ';;'.join(x for x in (fx or '').split(';;') if not re.search(r'Equip: \+\d+\s*(Attack Power in Cat|$)', x.strip()))
    eff = effects(fx, st)
    return st, eff


def main():
    rows = []
    n_none = n_bad = 0
    for l in RAW.read_text(encoding='utf-8').splitlines():
        if not l or l.startswith('#'):
            continue
        p = l.split('\t')
        if len(p) < 2 or p[1] in ('NONE', 'BAD'):
            n_none += p[1:2] == ['NONE']; n_bad += p[1:2] == ['BAD']
            continue
        h = p[1].split('|')
        try:
            je = json.loads('{' + p[2].strip().strip('{}').rstrip(']').strip() + '}')
        except Exception:
            n_bad += 1; continue
        st, eff = convert(je, p[3] if len(p) > 3 else '', shield=len(h) > 4 and h[3] == '4' and h[4] == '6')
        q = QL[int(h[2])] if len(h) > 2 and h[2].isdigit() and 0 <= int(h[2]) < 6 else ''
        wd = ''
        if je.get('dmgmin1') and je.get('dmgmax1') and (je.get('speed') or je.get('mlespeed') or je.get('rgdspeed')):
            wd = '%d-%d-%g' % (je['dmgmin1'], je['dmgmax1'], float(je.get('mlespeed') or je.get('rgdspeed') or je.get('speed')))
        txt = ' '.join('%s%s' % (k, '%g' % v) for k, v in st.items())
        rows.append('|'.join([p[0], str(je.get('reqlevel') or ''), q, txt, '1' if eff else '', wd, h[0]]))
    OUT.write_text('# Wowhead 포에버 템 능력치 (data/qdb/wh-items-raw.tsv → app/wh_items.py, 2026-12-21) · 번호|요구 레벨|등급|능력치|효과|무기 최소-최대-속도|이름\n' + '\n'.join(rows) + '\n', encoding='utf-8')
    print('Wowhead 템', len(rows), '· 없음', n_none, '· 못 읽음', n_bad, '->', OUT)


if __name__ == '__main__':
    main()
