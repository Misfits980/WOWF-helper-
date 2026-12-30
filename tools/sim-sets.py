#!/usr/bin/env python3
"""wowsims 포에버(MIT)가 특성마다 넣어 둔 「한 벌」 → data/guides/sim-sets.json

쓰기: python3 -I tools/sim-sets.py <wowsims/forever 폴더>      (git show 로 파일만 읽음 — 심스 코드는 돌리지 않음)
모양: {at 심스 날짜, s:{직업/특성:[{n 이름, k 지금 pre|raid, e:[[칸, 번호, 마부 효과 번호|0]…]}…]}}
"""
import collections, json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent; WS = sys.argv[1]
git = lambda *a: subprocess.run(['git', '-C', WS, *a], capture_output=True, text=True, check=True).stdout
db = json.loads(open(WS + '/assets/database/db.json', encoding='utf-8').read())
slug = lambda s: re.sub(r'_+', '_', re.sub(r"[^a-z0-9]+", '_', s.lower().replace("'", '').replace('’', ''))).strip('_')
BY = collections.defaultdict(list)
for y in db['items']:
    o = (y.get('scalingOptions') or {}).get('0') or {}
    BY[slug(y['name'])].append((y['id'], o.get('ilvl') or y.get('ilvl') or 0))
EN = {}
for e in db['enchants']:
    for n in {slug(e['name']), slug(re.sub('^Enchant ', '', e['name']))}:
        EN.setdefault(n, e['effectId']); EN['%s_%d' % (n, e['effectId'])] = e['effectId']
ALIAS = {'horn_of_veho': 275736}   # 심스 세트 글에 옛 이름으로 남은 목걸이(자료에는 Horn of Ve'han)
SL = ['head', 'neck', 'shoulder', 'back', 'chest', 'wrist', 'hands', 'waist', 'legs', 'feet', 'finger1', 'finger2', 'trinket1', 'trinket2', 'main_hand', 'off_hand', 'ranged']
AP = dict(zip(SL, ['head', 'neck', 'shoulder', 'back', 'chest', 'wrist', 'hands', 'waist', 'legs', 'feet', 'ring1', 'ring2', 'trink1', 'trink2', 'main', 'off', 'ranged']))
miss = collections.Counter(); SFX = {}


def find(t):
    """심스 글 이름(영어 이름을 _ 로) → 번호. 같은 이름이 여럿이면 뒤에 붙은 _ilvl65 나 번호로 고름"""
    if t in ALIAS: return ALIAS[t]
    if t in BY: return BY[t][0][0]
    m = re.match(r'(.+)_ilvl(\d+)$', t)
    if m and m.group(1) in BY: return next((i for i, l in BY[m.group(1)] if l == int(m.group(2))), BY[m.group(1)][0][0])
    m = re.match(r'(.+)_(\d{3,6})$', t)
    if m and m.group(1) in BY: return next((i for i, l in BY[m.group(1)] if i == int(m.group(2))), BY[m.group(1)][0][0])
    miss[t] += 1; return 0


def read(p):
    t = git('show', 'HEAD:' + p); out = []
    if p.endswith('.json'):
        for s, g in zip(SL, json.loads(t).get('items') or []):
            if g.get('id'): out.append([AP[s], g['id'], g.get('enchant') or 0])
    else:
        for l in t.splitlines():
            f = l.split('#')[0].split()
            if len(f) > 1 and f[0] in AP:
                i = find(f[1]); e = f[f.index('+') + 1] if '+' in f[:-1] else ''
                if e and e not in EN: miss['+' + e] += 1
                if i: out.append([AP[f[0]], i, EN.get(e, 0)])
                x = next((z for z in f[2:] if z.startswith('of_')), '')   # 무작위로 붙는 능력치 「of_shadow_wrath」
                if i and x: SFX.setdefault(p, {})[str(i)] = re.sub(r'_\d+$', '', x)
    return out


# 파일 → (특성, 이름, pre|raid) · 앱 특성 이름으로
F = [('druid/balance', 'druid/balance/gear_sets/pre_raid', '레이드 전', 'pre'), ('druid/feral-bear', 'druid/feralbear/gear_sets/bear', '곰 한 벌', 'raid'), ('druid/feral-bear', 'druid/feralbear/gear_sets/hybrid', '곰·표범 겸용', 'raid'),
     ('druid/feral-cat', 'druid/feralcat/gear_sets/cat', '표범 한 벌', 'raid'), ('druid/feral-cat', 'druid/feralcat/gear_sets/hybrid', '표범·곰 겸용', 'raid'),
     ('mage/arcane', 'mage/dps/gear_sets/preraid', '레이드 전', 'pre'), ('mage/arcane', 'mage/dps/gear_sets/raidArcane', '레이드', 'raid'), ('mage/fire', 'mage/dps/gear_sets/preraidFire', '레이드 전', 'pre'), ('mage/fire', 'mage/dps/gear_sets/raidFire', '레이드', 'raid'),
     ('mage/frost', 'mage/dps/gear_sets/preraidFrost', '레이드 전', 'pre'), ('mage/frost', 'mage/dps/gear_sets/raidFrost', '레이드', 'raid'),
     ('paladin/holy', 'paladin/holy/gear_sets/default', '기본 한 벌', 'pre'), ('paladin/protection', 'paladin/protection/gear_sets/default', '기본 한 벌', 'pre'), ('paladin/protection', 'paladin/protection/gear_sets/balanced_bis', '레이드 · 균형', 'raid'), ('paladin/protection', 'paladin/protection/gear_sets/offensive_bis', '레이드 · 위협', 'raid'),
     ('paladin/retribution', 'paladin/retribution/gear_sets/default', '레이드 전', 'pre'), ('paladin/retribution', 'paladin/retribution/gear_sets/p1_unsealed_wrath', '레이드', 'raid'), ('paladin/retribution', 'paladin/retribution/gear_sets/holy_shock', '레이드 전 · 신성 충격', 'pre'), ('paladin/retribution', 'paladin/retribution/gear_sets/p1_holy_shock', '레이드 · 신성 충격', 'raid'),
     ('priest/shadow-magic', 'priest/dps/gear_sets/pre_raid', '레이드 전', 'pre'), ('priest/holy', 'priest/healer/gear_sets/preraid', '레이드 전', 'pre'), ('priest/discipline', 'priest/healer/gear_sets/preraid', '레이드 전', 'pre'),
     ('shaman/elemental-combat', 'shaman/elemental/gear_sets/pre_raid', '레이드 전', 'pre'), ('shaman/elemental-combat', 'shaman/elemental/gear_sets/pre_raid_budget', '레이드 전 · 싸게', 'pre'), ('shaman/enhancement', 'shaman/enhancement/gear_sets/pre_raid', '레이드 전', 'pre')]
H = [('prebis', '레이드 전', 'pre'), ('bis', '레이드', 'raid')]
for sp in ('beast-mastery', 'marksmanship', 'survival'):
    for w, wn in ((['melee'] if sp == 'survival' else ['turret', 'weave']) and [('turret', '제자리 사격'), ('weave', '근접 섞기'), ('melee', '근접')]):
        if (sp == 'survival') != (w == 'melee') and not (sp != 'survival' and w != 'melee'): continue
        for h, hn, k in H: F.append(('hunter/' + sp, 'hunter/dps/gear_sets/%s_%s' % (h, w), '%s · %s' % (hn, wn), k))
        F.append(('hunter/' + sp, 'hunter/dps/gear_sets/prebis_%s_cheap' % w, '레이드 전 · 싸게 · ' + wn, 'pre'))
RG = 'rogue/dps/gear_sets/'
# 기습(Backstab)은 와우심스에서 전투 도적 특성(Combat BS) — 처음에 잠행에 잘못 넣었음 (2026-12-28 용현 「와우심스 도적 기습이랑 이런건 뭐야?」).
# 「독」(sinister_venom) 한 벌은 와우심스가 12/20에 목록에서 뺌(Combat Venom 도 사악한 일격 장비를 씀) → 앱에서도 뺌
F += [('rogue/assassination', RG + 'muti/muti_preraid', '레이드 전', 'pre'), ('rogue/assassination', RG + 'muti/muti', '레이드', 'raid'),
      ('rogue/combat', RG + 'sinister/sinister_preraid', '레이드 전 · 사악한 일격', 'pre'), ('rogue/combat', RG + 'sinister/sinister_ar', '레이드 · 사악한 일격', 'raid'),
      ('rogue/combat', RG + 'backstab/backstab_preraid', '레이드 전 · 기습', 'pre'), ('rogue/combat', RG + 'backstab/backstab', '레이드 · 기습', 'raid'),
      ('rogue/subtlety', RG + 'hemo/hemo_preraid', '레이드 전', 'pre'), ('rogue/subtlety', RG + 'hemo/hemo', '레이드', 'raid')]
# 화면에 한 줄로 보여 줄 설명 (파일 끝 이름 → 글)
DSC = {'sinister/sinister_preraid': '느린 한손 무기로 사악한 일격을 쓰는 전투 도적이에요.', 'backstab/backstab_preraid': '주무기에 단검을 끼고 보스 뒤에서 기습을 쓰는 전투 도적이에요.'}
DSC.update({'sinister/sinister_ar': DSC['sinister/sinister_preraid'], 'backstab/backstab': DSC['backstab/backstab_preraid']})
# 호드만 얻는 템 → 같은 능력치의 얼라이언스 템 (앱은 얼라이언스만 다룸)
ALLY = {int(a): b for a, b in json.loads((R / 'data/guides/old-ids.json').read_text(encoding='utf-8')).items()}   # 옛 번호·호드판 → 앱이 쓰는 번호
WL = 'warlock/dps/gear_sets/'
F += [('warlock/affliction', WL + 'aff_wrack_preraid', '레이드 전', 'pre'), ('warlock/affliction', WL + 'aff_wrack', '레이드', 'raid'), ('warlock/demonology', WL + 'demo_shadow_brand_preraid', '레이드 전 · 암흑', 'pre'), ('warlock/demonology', WL + 'demo_shadow_brand', '레이드 · 암흑', 'raid'),
      ('warlock/demonology', WL + 'demo_fire_brand_preraid', '레이드 전 · 화염', 'pre'), ('warlock/demonology', WL + 'demo_fire_brand', '레이드 · 화염', 'raid'), ('warlock/destruction', WL + 'destro_preraid', '레이드 전', 'pre'), ('warlock/destruction', WL + 'destro', '레이드', 'raid')]
WR = 'warrior/dps/gear_sets/'; WP = 'warrior/protection/gear_sets/'
# p1_arms · p1_fury · 방어 p1_bis 는 와우심스가 불러오지 않는 옛 파일(화산 심장부 등 포에버에 없는 템)이라 뺌 (2026-12-28 — 「지금 레이드」로 맨 앞에 나오고 있었음)
F += [('warrior/arms', WR + 'prebis_arms', '레이드 전', 'pre'), ('warrior/arms', WR + 'bis_arms', '레이드', 'raid'), ('warrior/fury', WR + 'prebis_fury', '레이드 전', 'pre'), ('warrior/fury', WR + 'bis_fury', '레이드', 'raid'),
      ('warrior/fury', WR + 'prebis_fury_2h', '레이드 전 · 양손', 'pre'), ('warrior/fury', WR + 'bis_fury_2h', '레이드 · 양손', 'raid'), ('warrior/protection', WP + 'prebis_balanced', '레이드 전 · 균형', 'pre'), ('warrior/protection', WP + 'prebis_offensive', '레이드 전 · 위협', 'pre'),
      ('warrior/protection', WP + 'bis_balanced', '레이드 · 균형', 'raid'), ('warrior/protection', WP + 'bis_offensive', '레이드 · 위협', 'raid')]
# 와우심스 12/29: 징벌 「P1 Realistic」 두 벌 — 심판 T1 5조각 + 아이템 레벨 72까지 + 우두머리마다 많아야 두 개
RP = 'paladin/retribution/gear_sets/p1_realistic_'
F += [('paladin/retribution', RP + 'unsealed_wrath', '레이드 · 구하기 쉬운 것', 'raid'), ('paladin/retribution', RP + 'holy_shock', '레이드 · 신성 충격 · 구하기 쉬운 것', 'raid')]
DSC['p1_realistic_unsealed_wrath'] = DSC['p1_realistic_holy_shock'] = '심판 세트 5조각에, 한 우두머리에서 많아야 두 개만 고른 한 벌이에요. 아이템 레벨 72까지만 넣었어요.'
DSC['prebis_fury_2h'] = DSC['bis_fury_2h'] = '와우심스가 12월 26일에 목록에서 내린 양손 세트예요. 그 뒤로는 고쳐지지 않아요.'
ALL = git('ls-tree', '-r', '--name-only', 'HEAD', 'ui/specs').splitlines(); used = set(); S = collections.OrderedDict()
for sp, p, n, k in F:
    f = next((x for x in ALL if x.startswith('ui/specs/' + p + '.gear.')), None)
    if not f: print('파일 없음', p); continue
    used.add(f); e = [[x[0], ALLY.get(x[1], x[1]), x[2]] for x in read(f)]
    if len(e) < 12: print('칸이 적음', p, len(e)); continue
    if any(z['e'] == e for z in S.get(sp, [])): continue
    d = DSC.get(p.split('gear_sets/')[-1]); S.setdefault(sp, []).append(dict({'n': n, 'k': k, 'e': e}, **({'d': d} if d else {}), **({'sx': SFX[f]} if SFX.get(f) else {})))
# 와우심스 화면이 불러오지 않는 파일(import 가 없거나 주석)인데 우리가 쓰고 있으면 알림
TS = {}
for f in sorted(used):
    d, b = f.split('/gear_sets/')
    if d not in TS: TS[d] = ''.join(git('show', 'HEAD:' + x) for x in ALL if x.startswith(d + '/') and x.endswith('.ts') and 'test' not in x)
    if not re.search(r"(?m)^\s*import [^\n]*gear_sets/" + re.escape(b), TS[d]): print('⚠ 와우심스가 안 쓰는 파일:', f)
print('안 쓴 파일', [x.split('gear_sets/')[-1] for x in ALL if '/gear_sets/' in x and x not in used])
print('못 찾은 이름', dict(miss)); print('특성', len(S), '· 한 벌', sum(map(len, S.values())), {k: len(v) for k, v in S.items()})
json.dump({'_': 'wowsims/forever(MIT) 특성별 한 벌 — tools/sim-sets.py', 'at': git('log', '-1', '--format=%cs').strip(), 's': S}, open(R / 'data/guides/sim-sets.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
