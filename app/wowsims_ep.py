"""wowsims 포에버 EP(data/wowsims/ep.txt, 사이트 「Calculate Stat Weights」 창에서 읽음) → data/wowsims/ep.json (build.py 가 D_WSEP 로 앱에 넣음)
2026-12-21 용현 「아이템 점수 즉 클래스별 가중치를 wowsims로 갱신해줘 · 커렌트에 있는 가중치를 참고하면됨」
- 특성마다 그 쪽의 Current EP(창을 열었을 때 값) 또는 그 특성에 맞는 저장 프리셋을 씀. 기준 능력치(힘·민첩·주문력, 탱커는 체력)가 1 이 되게 나눔(forg·앱 예전 값과 같은 눈금)
- 값이 비어 있는 쪽(마법사·흑마법사·보호 기사·힐러 전부)은 넣지 않음 → 앱은 예전 값(forg 가 wowsims 로 계산한 표 · 따로 만든 표) 그대로
- 힐러(12/21 용현): 암흑 사제만 wowsims, 신성·수양 사제는 Method 순서 표 그대로 (priest/healer 프리셋은 원본만 남김)
- 앱 아이템에 없는 능력치(가속·방어구 관통·무기 추가 피해·야성 숙련·무기 숙련·마나 …)는 뺌
- 무기: Main Hand/Off Hand/Ranged DPS → dps 키, 사냥꾼 Weave 의 「평균 한 방」·「무기 속도」·「초당 원거리 공격」은 avg*/spd*/aps* 키(앱 dpsW·wpnK 가 무기 속도로 셈)
- 적중 상한을 이미 채운 장비로 잰 프리셋(BiS 무기 전사 0.9 등)은 적중 값이 0 가까이 나와 치명타 값으로 둠(앱 simU 와 같은 규칙, hitFix 표시)
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'data' / 'wowsims' / 'ep.txt'
OUT = ROOT / 'data' / 'wowsims' / 'ep.json'

# 앱 특성 → (쪽, 프리셋, 기준 능력치, 주무기 DPS 키)
SPEC = {
    'druid/balance': ('druid/balance', 'Pre-Raid BiS', 'sp', None),
    'druid/feral-cat': ('druid/feralcat', 'Cat', 'str', 'dps2h'),
    'hunter/beast-mastery': ('hunter/dps', 'Weave', 'agi', 'dps2h'),
    'hunter/marksmanship': ('hunter/dps', 'Weave', 'agi', 'dps2h'),
    'hunter/survival': ('hunter/dps', 'Weave', 'agi', 'dps2h'),
    'paladin/retribution': ('paladin/retribution', 'Unsealed Wrath', 'str', 'dps2h'),
    'priest/shadow-magic': ('priest/dps', 'Shadow', 'sp', None),
    'rogue/assassination': ('rogue/dps', 'Assassination', 'agi', 'dpsMain'),
    'rogue/combat': ('rogue/dps', 'Combat Sinister', 'agi', 'dpsMain'),
    'rogue/subtlety': ('rogue/dps', 'Subtlety', 'agi', 'dpsMain'),
    'shaman/elemental-combat': ('shaman/elemental', 'Default', 'sp', None),
    'shaman/enhancement': ('shaman/enhancement', 'Pre-Raid BiS', 'str', 'dps2h'),
    'warrior/arms': ('warrior/dps', 'BiS - Arms', 'str', 'dps2h'),
    'warrior/fury': ('warrior/dps', 'BiS - Fury', 'str', 'dpsMain'),
}
# 탱커 모드(앱 생존·균형·위협): 균형 = wowsims 기본 탱커 프리셋, 위협 = 공격형 프리셋, 생존은 wowsims 에 없어 앱 표(Wowhead 탱커 가이드) 그대로
TANK = {
    'druid/feral-bear': {'bal': ('druid/feralbear', 'Bear'), 'off': ('druid/feralbear', 'Hybrid')},
    'warrior/protection': {'bal': ('warrior/protection', 'BiS - Balanced'), 'off': ('warrior/protection', 'BiS - Offensive')},
}
TANK_DPS = {'druid/feral-bear': ('dps2h', 'dps1h'), 'warrior/protection': ('dps1h',)}
FURY2H = ('warrior/dps', 'BiS - Fury 2H')
KO = {'Pre-Raid BiS': '레이드 전 장비', 'Cat': '표범', 'Bear': '곰', 'Hybrid': '곰·표범 겸용', 'Weave': '근접 섞어 쏘기', 'Unsealed Wrath': '징벌 기본',
      'Shadow': '암흑', 'Assassination': '암살', 'Combat Sinister': '전투 사악한 일격', 'Subtlety': '잠행', 'Default': '정기 기본',
      'BiS - Arms': '무기 BiS', 'BiS - Fury': '분노 쌍수 BiS', 'BiS - Fury 2H': '분노 양손 BiS', 'BiS - Balanced': '방어 균형 BiS', 'BiS - Offensive': '방어 공격형 BiS'}
REF = {'str': 'Strength', 'agi': 'Agility', 'sp': 'Spell Damage', 'sta': 'Stamina'}


def keymap(cast, mh):
    hit, crit = ('shit', 'scrit') if cast else ('hit', 'crit')
    return {'Strength': 'str', 'Agility': 'agi', 'Stamina': 'sta', 'Intellect': 'int', 'Spirit': 'spi', 'Attack Power': 'ap', 'Ranged Attack Power': 'rap',
            'Spell Damage': 'sp', 'Healing Power': 'heal', 'Arcane Spell Damage': 'arcane', 'Fire Spell Damage': 'fire', 'Frost Spell Damage': 'frost',
            'Holy Spell Damage': 'holy', 'Nature Spell Damage': 'nature', 'Shadow Spell Damage': 'shadow', 'Spell Piercing': 'spen', '1% Hit': hit, '1% Crit': crit,
            '1% Expertise': 'exp', 'Defense': 'def', '1% Dodge': 'dodge', '1% Parry': 'parry', '1% Block': 'blockp', 'Block Value': 'block', 'Armor': 'armor',
            'HP5': 'hpr', 'MP5': 'mp5', 'Main Hand DPS': mh, 'Off Hand DPS': 'dpsOff', 'Ranged DPS': 'dpsRanged', 'Main Hand Average Hit': 'avgMain',
            'Off Hand Average Hit': 'avgOff', 'Ranged Average Hit': 'avgRanged', 'Main Hand Weapon Speed': 'spdMain', 'Off Hand Weapon Speed': 'spdOff',
            'Ranged Attacks per Second': 'apsRanged'}


def load():
    P = {}
    for l in SRC.read_text(encoding='utf-8').splitlines():
        if not l or l.startswith('#'):
            continue
        page, preset, planner, vals = l.split('|', 3)
        d = {}
        for kv in vals.split(';'):
            if '=' in kv:
                k, v = kv.rsplit('=', 1)
                d[k.strip()] = float(v)
        P.setdefault(page, {})[preset] = {'planner': planner == 'yes', 'ep': d}
    return P


def conv(ep, ref, mh, cast, extra_mh=()):
    base = ep.get(REF[ref]) or 0
    if base <= 0:
        return None, False
    M = keymap(cast, mh)
    w = {}
    for k, v in ep.items():
        a = M.get(k)
        if not a or not v:
            continue
        w[a] = round(v / base, 4)
        if k == 'Main Hand DPS':
            for x in extra_mh:
                w[x] = w[a]
    hk, ck = ('shit', 'scrit') if cast else ('hit', 'crit')
    fix = False
    if w.get(ck) and w.get(hk, 0) < w[ck] * .3:
        w[hk] = w[ck]; fix = True
    return w, fix


def main():
    P = load()
    out = {'source': 'wowsims 포에버 Current EP (www.wowsims.com/forever)', 'game': '1.60.1.71542', 'built': '2026-12-20', 'commit': 'd500f7e', 'read': '2026-12-21',
           'specs': {}, 'tank': {}, 'fury2h': None, 'ko': KO, 'empty': [], 'raw': P}
    for sp, (page, pre, ref, mh) in SPEC.items():
        e = P.get(page, {}).get(pre)
        if not e:
            print('없음', sp, page, pre); continue
        w, fix = conv(e['ep'], ref, mh, ref == 'sp')
        if w:
            out['specs'][sp] = {'page': page, 'preset': pre, 'ref': ref, 'w': w, 'hitFix': fix}
    for sp, modes in TANK.items():
        for m, (page, pre) in modes.items():
            e = P.get(page, {}).get(pre)
            if not e:
                continue
            dk = TANK_DPS[sp]
            w, fix = conv(e['ep'], 'sta', dk[0], False, dk[1:])
            if w:
                out['tank'].setdefault(sp, {})[m] = {'page': page, 'preset': pre, 'ref': 'sta', 'w': w, 'hitFix': fix}
    e = P.get(FURY2H[0], {}).get(FURY2H[1])
    if e:
        w, fix = conv(e['ep'], 'str', 'dps2h', False)
        out['fury2h'] = {'page': FURY2H[0], 'preset': FURY2H[1], 'ref': 'str', 'w': w, 'hitFix': fix}
    for page, ps in P.items():
        if all(not any(v for v in x['ep'].values()) for x in ps.values()):
            out['empty'].append(page)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    print('wowsims EP: 특성', len(out['specs']), '· 탱커', sum(len(v) for v in out['tank'].values()), '· 빈 쪽', out['empty'])


if __name__ == '__main__':
    main()
