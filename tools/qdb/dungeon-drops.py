"""던전마다 「도안(제작법)·퀘스트 템을 어느 몹이 떨구나」 → data/qdb/dungeon-drops.json
쓰는 법: python3 tools/qdb/dungeon-drops.py <QuestieDB 폴더> <Questie 폴더(지역 이름 번역)> [wow-classic-items data.json(아이콘)]
사용자 2026-12-17 「던전몹들 도안 떨어지는거랑 퀘스트아이템 떨어지는거 정리 해줄 수 있어?」

자료 (모두 와우 포에버 기준):
 - 도안이 포에버에 있는지·전문기술·배우는 숙련·한글 이름·아이콘: wythic.com 포에버 전문기술 자료(data/wythic/recipes.json)
   → 여기 없는 도안은 넣지 않음(클래식에만 있던 것·포에버에서 빠진 것)
 - 어느 몹·물건이 떨구나: QuestieDB 포에버(몹 드랍·물건 드랍·몹 자리) + wythic 도안 출처(던전·몹 이름) + wythic 던전 보스 드랍
   wythic 출처에 몹이 없고(null) QuestieDB에도 그 던전 드랍 몹이 없으면 「던전 아무 몹」(포에버 새 도안: 레벨대 던전 몹 아무나)
 - 확률: 와우헤드 포에버 집계를 와우보초가 모은 것(data/guides/recipe-drops.json · camp.json의 캠프 물건 도면)만. 나머지는 null(앱 「안 알려짐」)
 - 퀘스트 템: 앱 던전 퀘스트(app-data.js D_DQ Q 줄)의 모을 물건·필요한 물건 + 던전에서 떨어져 퀘스트를 시작하는 물건,
   그 물건을 떨구는 몹·물건이 그 던전 안에 있을 때만
날개가 나뉜 던전(붉은십자군 수도원 4·스트라솔름 2·검은바위 첨탑 2·혈투의 전장 3)은
 혈투의 전장 = QuestieDB 하위 지역 번호, 나머지 = wythic 날개별 보스 + 몹 이름 규칙(WING_RULE)으로 나눔. 못 나눈 몹은 날개 모두에 「어느 날개인지 모름」
Lua 파일은 실행하지 않고 데이터로만 읽음(import.py 앞부분 = 자료 읽기를 그대로 씀)"""
import json, os, re, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
QDB = sys.argv[1] if len(sys.argv) > 1 else '/tmp/qdb'
QZ = sys.argv[2] if len(sys.argv) > 2 else '/tmp/qz'
NXJ = sys.argv[3] if len(sys.argv) > 3 else ''


def rd(p):
    return open(p, encoding='utf-8', errors='replace').read()


# ---------- QuestieDB 포에버 (import.py 앞부분: 자료 읽기·포에버 고침·한글 이름) ----------
_src = rd(os.path.join(HERE, 'import.py'))
_cut = _src.index('# 지역 이름: 영어 → 한국어')
_argv = sys.argv
sys.argv = ['import.py', QDB, QZ]
G = {'__file__': os.path.join(HERE, 'import.py'), '__name__': 'qdbload'}
sys.path.insert(0, HERE)
exec(compile(_src[:_cut], 'import.py(자료 읽기)', 'exec'), G)
sys.argv = _argv
QUEST, NPC, ITEM, OBJ = G['QUEST'], G['NPC'], G['ITEM'], G['OBJ']
KQ, KN, KI, KO = G['KQ'], G['KN'], G['KI'], G['KO']
QK, NK, IK, OK = G['QK'], G['NK'], G['IK'], G['OK']


def arr(x):
    if x is None:
        return []
    if isinstance(x, dict):
        return [x[k] for k in sorted(x)] if all(isinstance(k, int) for k in x) else list(x.values())
    return list(x)


def ids(x):
    return [v for v in arr(x) if isinstance(v, int)]


# ---------- 한글 이름 ----------
def lines(p):
    return [l for l in rd(p).splitlines() if l and not l.startswith('#')] if os.path.exists(p) else []


Q = os.path.join(ROOT, 'data', 'qdb')
IKO = {}
for l in lines(os.path.join(Q, 'item-ko.txt')) + lines(os.path.join(Q, 'item-ko-fill.txt')):
    f = l.split('|')
    if len(f) > 1 and f[0].isdigit() and f[1]:
        IKO.setdefault(int(f[0]), f[1])
NEN = {}
for l in lines(os.path.join(Q, 'npc-en-ko.txt')) + lines(os.path.join(Q, 'npc-ko-fix.txt')):
    f = l.split('|')
    if len(f) > 1 and f[1]:
        NEN[f[0]] = f[1]
HAN = re.compile(r'[가-힣]')


def ko_npc(i):
    v = KN.get(i)
    v = arr(v)[0] if isinstance(v, (dict, list)) and arr(v) else v
    if isinstance(v, str) and v:
        return v
    en = (NPC.get(i) or {}).get(NK['name']) or ''
    return NEN.get(en) or en


def ko_item(i):
    v = KI.get(i)
    if isinstance(v, str) and HAN.search(v):
        return v
    return IKO.get(i) or v or (ITEM.get(i) or {}).get(IK['name']) or ''


def ko_obj(i):
    v = KO.get(i)
    v = arr(v)[0] if isinstance(v, (dict, list)) and arr(v) else v
    if isinstance(v, str) and v:
        return v
    return (OBJ.get(i) or {}).get(OK['name']) or ''


def ko_quest(i):
    v = KQ.get(i)
    v = arr(v)[0] if isinstance(v, (dict, list)) and arr(v) else v
    if isinstance(v, str) and v:
        return v
    return (QUEST.get(i) or {}).get(QK['name']) or ''


# ---------- 던전: QuestieDB·wythic 지역 번호 → 앱 슬러그 ----------
INST = {
    2437: ['ragefire-chasm'], 1581: ['deadmines'], 718: ['wailing-caverns'], 209: ['shadowfang-keep'],
    719: ['blackfathom-deeps'], 717: ['stockade'], 721: ['gnomeregan'], 491: ['razorfen-kraul'],
    796: ['sm-graveyard', 'sm-library', 'sm-armory', 'sm-cathedral'], 722: ['razorfen-downs'], 1337: ['uldaman'],
    1176: ['zul-farrak'], 2100: ['maraudon'], 1477: ['temple-of-atal-hakkar'], 1417: ['temple-of-atal-hakkar'],
    1584: ['blackrock-depths'], 1583: ['lower-blackrock-spire', 'upper-blackrock-spire'],
    2557: ['dire-maul-east', 'dire-maul-west', 'dire-maul-north'], 2057: ['scholomance'],
    2017: ['stratholme-live', 'stratholme-dead'],
    # 포에버 새 던전 (wythic 지역 번호)
    16919: ['hall-of-thanes'], 16611: ['ruins-of-lordaeron'], 16732: ['whelgar-excavation'], 16544: ['city-of-dalaran'],
    16550: ['drowned-city'], 16842: ['kroldok-stronghold'], 16620: ['alcaz-prison'], 16554: ['blackmaw-hold'],
    16667: ['shapers-terrace'],
}
# 혈투의 전장 하위 지역 (QuestieDB 몹 자리 번호: 북 = 왕 고르독, 서 = 이몰타르·텐드리스·칼렌드리스, 동 = 알진·레스텐드리스)
SUBZ = {10022: 'dire-maul-north', 10023: 'dire-maul-west', 10024: 'dire-maul-west', 10025: 'dire-maul-west',
        10026: 'dire-maul-east', 10027: 'dire-maul-east'}
# wythic 던전(날개) 번호 → 슬러그
WYW = {90018: 'sm-graveyard', 90165: 'sm-library', 90163: 'sm-armory', 90164: 'sm-cathedral',
       90040: 'stratholme-live', 90274: 'stratholme-dead', 90032: 'lower-blackrock-spire', 90044: 'upper-blackrock-spire',
       90034: 'dire-maul-east', 90036: 'dire-maul-west', 90038: 'dire-maul-north'}
WY = json.loads(rd(os.path.join(ROOT, 'data', 'wythic', 'dungeons.json')))
for d in WY['dungeons']:
    if d['id'] in INST and len(INST[d['id']]) == 1:
        WYW.setdefault(d['id'], INST[d['id']][0])
# 날개 나뉜 던전의 몹(보스 아닌 것) → 날개: 영어 이름에 든 말로 (게임 안 위치 기준, 먼저 맞는 것)
WING_OF = [
    (2017, r'Enchanted Scarlet Thread|Malor|Ezra Grimm|Stratholme Courier|Balzaphon|Grand Crusader Dathrohan|Jarien|Sothos|^Crimson |Spectral Citizen|Ghostly Citizen|Restless Soul|Patchwork Horror|Plague Ghoul|Ghoul Ravener|Rockwing|Stone Gargoyle|Cursed Mage|Wailing Banshee|Shrieking Banshee|Vengeful Phantom|Wrath Phantom|Skeletal Guardian|Skeletal Berserker|Fleshflayer Ghoul|Plague Gargoyle|Rat|Mindless Undead', 'stratholme-live'),
    (2017, r'Black Guard|Thuzadin|Bile Spewer|Venom Belcher|Mangled Cadaver|Ravaged Cadaver|Broken Cadaver|Eye of Naxxramas|Undead Scarab|Bile Slime|Living Rot|Mindless Skeleton|Crypt|Nerub|Unseen', 'stratholme-dead'),
    (1583, r'^Blackhand |^Summoned Blackhand|^Rage Talon|^Rookery|^Chromatic|Whelp|Dragonspawn|Drakkisath|Spire Scarab', 'upper-blackrock-spire'),
    (1583, r'Firebrand|Smolderthorn|Spirestone|Bloodaxe|Scarshield|Spire Spider|Spire Spiderling|Burning Felguard|Urok|Mother Smolderweb|Spire Scorpid|Doomrigger|Mosh.aru|Darkstone Tablet|Roughshod Pike|Inconspicuous Documents|Bijou', 'lower-blackrock-spire'),
    (2557, r'Wildspawn|Lethtendris|Pimgib|Pusillin|Zevrim|Hydrospawn|Alzzin|Warpwood', 'dire-maul-east'),
    (2557, r'Eldreth|Arcane Feedback|Arcane Aberration|Mana Remnant|Immol|Tendris|Kalendris|Tortheldrin|Petrified|Ironbark|Highborne', 'dire-maul-west'),
    (2557, r"Prince's Chest|Shen'dralar", 'dire-maul-west'),
    (2557, r'Ogre Tannin|Gordok|Knot Thimblejack|Cho.Rush|Mizzle|Kreeg|Fengus|Slip.kik|Moldar', 'dire-maul-north'),
    # 붉은십자군 수도원: 묘지 = 망령·시체, 도서관 = 학자·조련사, 무기고 = 경비·전사, 대성당 = 마법사·용사·대장
    (796, r'Vorrel Sengutz|Haunting Phantasm|Unfettered Spirit|Anguished Dead|Rotting Cadaver|Ghoul|Scarlet Scryer|Scarlet Torturer|Disciple|Fallen Champion|Bloodmage Thalnos|Interrogator Vishas|Azshir|Ironspine', 'sm-graveyard'),
    (796, r'Compendium of the Fallen|Mythology of the Titans|Undead Threat|Rituals of Power|Scarlet Sentry|Suffering Victim|Scarlet Adept|Scarlet Gallant|Scarlet Beastmaster|Scarlet Diviner|Scarlet Chaplain|Scarlet Monk|Tracking Hound|Houndmaster', 'sm-library'),
    (796, r'Scarlet Defender|Scarlet Myrmidon|Scarlet Soldier|Scarlet Protector|Scarlet Guardsman|Scarlet Trainee|Scarlet Evoker|Scarlet Enchanter|Scarlet Conjuror|Scarlet Centurion', 'sm-armory'),
    (796, r'Scarlet Sorcerer|Scarlet Champion|Scarlet Abbot|Scarlet Wizard|Scarlet Commander|Scarlet Follower|Scarlet Cleric', 'sm-cathedral'),
]


# 번호 없이 이름만 있는 wythic 출처(몹·상자)의 날개
KO_WING = {'고르독 공물': 'dire-maul-north', '셴드랄라 배급원': 'dire-maul-west'}


def npc_zones(i):
    r = NPC.get(i) or {}
    s = set()
    sp = r.get(NK['spawns'])
    if isinstance(sp, dict):
        s |= set(sp.keys())
    if r.get(NK['zoneID']):
        s.add(r[NK['zoneID']])
    return s


def obj_zones(i):
    r = OBJ.get(i) or {}
    s = set()
    sp = r.get(OK['spawns'])
    if isinstance(sp, dict):
        s |= set(sp.keys())
    if r.get(OK['zoneID']):
        s.add(r[OK['zoneID']])
    return s


# wythic 날개별 보스 번호
WBOSS = {}
for d in WY['dungeons']:
    sl = WYW.get(d['id'])
    for b in d.get('bosses') or []:
        if sl and isinstance(b.get('id'), int):
            WBOSS.setdefault(b['id'], set()).add(sl)
# 앱 보스 이름표(D_DQ B 줄): 슬러그 → [영어 슬러그]
_ad = rd(os.path.join(ROOT, 'app-data.js'))
_i = _ad.find('const D_DQ=')
DQ = json.loads(_ad[_i + len('const D_DQ='):_ad.find('";', _i) + 1])
BSL = collections.defaultdict(list)
QS = collections.defaultdict(list)  # 슬러그 → [(퀘스트 번호, 진영, 한글 이름)]
for l in DQ.split('\n'):
    f = l.split('|')
    if f[0] == 'B':
        BSL[f[1]] = [x.split('=', 1)[0] for x in f[2].split(';') if '=' in x]
    elif f[0] == 'Q' and len(f) > 6:
        QS[f[1]].append((int(f[2]), f[3], f[6]))


def slug(n):
    n = n.lower().replace("'", '').replace('’', '')
    return re.sub(r'[^a-z0-9]+', '-', n).strip('-')


SLUG2INST = {s: z for z, L in INST.items() for s in L}


def npc_wings(i):
    """몹 → 앱 던전 슬러그들. 날개 던전에서 못 나누면 (슬러그들, False)"""
    zs = npc_zones(i)
    out = set()
    sure = True
    for z in zs:
        if z in SUBZ:
            out.add(SUBZ[z])
    for z in zs:
        L = INST.get(z)
        if not L:
            continue
        if len(L) == 1:
            out.add(L[0]); continue
        if z == 2557 and out & set(L):
            continue  # 하위 지역 번호로 이미 나눔
        w = WBOSS.get(i, set()) & set(L)
        if not w:
            en = (NPC.get(i) or {}).get(NK['name']) or ''
            sl = slug(en)
            w = {s for s in L if sl and sl in BSL.get(s, [])}
            if not w:
                for zz, rx, s in WING_OF:
                    if zz == z and re.search(rx, en):
                        w = {s}; break
        if w:
            out |= w
        else:
            out |= set(L); sure = False
    return out, sure


BOSSID = set(WBOSS)


def is_boss(i, sl):
    if i in BOSSID:
        return True
    en = (NPC.get(i) or {}).get(NK['name']) or ''
    return slug(en) in BSL.get(sl, [])


def npc_kind(i, sl):
    if is_boss(i, sl):
        return 'b'
    rk = (NPC.get(i) or {}).get(NK['rank'])
    return 'r' if rk in (2, 4) else 'n'


# ---------- 도안: wythic 포에버 전문기술 ----------
PROF = {'alchemy': '연금술', 'blacksmithing': '대장기술', 'enchanting': '마법부여', 'engineering': '기계공학',
        'leatherworking': '가죽세공', 'tailoring': '재봉술', 'cooking': '요리', 'first-aid': '응급치료', 'mining': '채광'}
RJ = json.loads(rd(os.path.join(ROOT, 'data', 'wythic', 'recipes.json')))['profs']
REC = {}
for ps, pf in RJ.items():
    for sp in pf.get('spells') or []:
        for rc in sp.get('recipes') or []:
            REC.setdefault(rc['id'], (ps, sp, rc))
# 캠프 물건 도면(포에버 새것): 전문기술·확률은 camp.json (wythic엔 없는 전문기술 — 무두질·약초채집·낚시 등)
CAMP = {}
_cp = os.path.join(ROOT, 'data', 'guides', 'camp.json')
if os.path.exists(_cp):
    C = json.loads(rd(_cp))
    for p in C.get('profs') or []:
        for t in p.get('t') or []:
            if t.get('drop'):
                CAMP[t['nm']] = (p['p'], t.get('sk'), t['drop'])
    for t in (C.get('fires') or []) + (C.get('cook') or []):
        if t.get('drop'):
            CAMP[t['nm']] = ('요리', t.get('sk'), t['drop'])
# 확률(와우헤드 포에버 집계): 던전 슬러그·아이템 번호 → (보스 이름, %)
RATE = {}
_rp = os.path.join(ROOT, 'data', 'guides', 'recipe-drops.json')
if os.path.exists(_rp):
    for r in json.loads(rd(_rp))['rows']:
        RATE[(r[0], r[2])] = (r[1], r[5])
NX = {}
if NXJ and os.path.exists(NXJ):
    for x in json.load(open(NXJ, encoding='utf-8')):
        NX[x['itemId']] = x.get('icon') or ''
ICON = {}
for l in lines(os.path.join(Q, 'item-icons.txt')):
    f = l.split('|')
    if len(f) > 1 and f[0].isdigit() and f[1]:
        ICON[int(f[0])] = f[1]


def icon_of(i, dflt=''):
    return ICON.get(i) or NX.get(i) or dflt


ALLSL = [s for L in INST.values() for s in L]
OUT = {s: {'r': {}, 'q': {}} for s in dict.fromkeys(ALLSL)}
UNS = collections.Counter()


def add_src(row, src):
    if src not in row['m']:
        row['m'].append(src)


def droppers(it):
    """아이템 → [(슬러그, [kind, 한글 이름, 번호, 확실한지])]"""
    r = ITEM.get(it) or {}
    out = []
    for n in ids(r.get(IK['npcDrops'])):
        ws, sure = npc_wings(n)
        for s in ws:
            if not sure:
                UNS[(n, (NPC.get(n) or {}).get(NK['name']))] += 1
            out.append((s, [npc_kind(n, s), ko_npc(n), n, 1 if sure else 0]))
    for o in ids(r.get(IK['objectDrops'])):
        ws = set()
        for z in obj_zones(o):
            if z in SUBZ:
                ws.add(SUBZ[z])
            elif z in INST:
                ws |= set(INST[z]) if not (z == 2557 and ws) else set()
        en = (OBJ.get(o) or {}).get(OK['name']) or ''
        zz = {SLUG2INST[s] for s in ws}
        if len(ws) > 1 and len(zz) == 1:
            w = {s for z0, rx, s in WING_OF if z0 in zz and re.search(rx, en)}
            if w:
                ws = w
        sure = len(ws) == 1 or len(zz) > 1
        for s in ws:
            out.append((s, ['o', ko_obj(o), o, 1 if sure else 0]))
    return out


def all_drop_count(it):
    r = ITEM.get(it) or {}
    return len(ids(r.get(IK['npcDrops']))) + len(ids(r.get(IK['objectDrops'])))


# 1) wythic 도안 중 던전 출처가 있는 것
def new_row(sl, iid, nm, ic, p, sk, q):
    return OUT[sl]['r'].setdefault(iid, {'id': iid, 'nm': nm, 'ic': ic or icon_of(iid), 'p': p, 'sk': sk or 0, 'q': q or 1,
                                         'm': [], 'pct': None, 'new': 1 if iid >= 200000 else 0})


for iid, (ps, sp, rc) in REC.items():
    S = rc.get('sources') or []
    dz = [s for s in S if s.get('z') in INST]
    if not dz:
        continue
    D = droppers(iid)
    mk = lambda sl: new_row(sl, iid, rc.get('nameKo') or rc.get('name'), rc.get('icon'), PROF.get(ps, ps), rc.get('skill') or sp.get('learnedat'), rc.get('quality'))
    for s0 in dz:
        sls = INST[s0['z']]
        mine = [(s, m) for (s, m) in D if s in sls]
        if mine:
            for s, m in mine:
                add_src(mk(s), m)
            continue
        # QuestieDB에 그 던전 드랍 몹이 없을 때: wythic 몹 이름(번호 dnpcs) → 몹, 이름도 없으면 「던전 아무 몹」
        nm = s0.get('npc')
        if not nm:
            for sl in sls:
                add_src(mk(sl), ['a', '던전 아무 몹', 0, 1])
            continue
        dn = [n for n in (rc.get('dnpcs') or []) if isinstance(n, int)]
        n = dn[0] if dn else 0
        ws = (npc_wings(n)[0] & set(sls)) if n else set()
        if not ws and nm in KO_WING:
            ws = {KO_WING[nm]}
        for sl in (ws or sls):
            add_src(mk(sl), [npc_kind(n, sl) if n else 'n', nm, n, 1 if (ws or len(sls) == 1) else 0])
# 2) wythic 던전 보스 드랍 중 도안 (포에버 새 던전 보스 · 캠프 물건 도면)
for d in WY['dungeons']:
    sl = WYW.get(d['id'])
    if not sl:
        continue
    for b in d.get('bosses') or []:
        for x in b.get('drops') or []:
            iid, nm = x[0], x[1]
            if not re.match(r'^(도면|도안|주문식|설계도|조제법|요리법|제조법|설명서|비법|공식)\s*:', str(nm)):
                continue
            rr = REC.get(iid)
            row = OUT[sl]['r'].get(iid)
            if not row:
                cp = CAMP.get(re.sub(r'^[^:]+:\s*', '', nm))
                if not rr and not cp:
                    continue
                row = OUT[sl]['r'].setdefault(iid, {'id': iid, 'nm': nm, 'ic': x[5] if len(x) > 5 and x[5] else icon_of(iid),
                                                     'p': PROF.get(rr[0], rr[0]) if rr else cp[0],
                                                     'sk': (rr[2].get('skill') if rr else cp[1]) or 0, 'q': x[4] if len(x) > 4 else 2,
                                                     'm': [], 'pct': None, 'new': 1 if iid >= 200000 else 0})
            if not any(m[0] in 'brn' and (m[2] == b.get('id') or m[1] == b.get('npc')) for m in row['m']):
                row['m'] = [m for m in row['m'] if m[0] != 'a']
                add_src(row, ['b', b.get('npc'), b.get('id') or 0, 1])
# 3) QuestieDB에만 있는 던전 도안(wythic 도안 목록에 있는데 출처에 던전이 빠진 것): 떨구는 몹이 거의 다 그 던전일 때
for iid in REC:
    if any(iid in OUT[s]['r'] for s in OUT):
        continue
    D = droppers(iid)
    tot = all_drop_count(iid)
    if not D or not tot:
        continue
    by = collections.defaultdict(list)
    for s, m in D:
        by[s].append(m)
    ndg = len({m[2] for s, m in D})
    if ndg / tot < 0.6 or tot > 12:
        continue
    ps, sp, rc = REC[iid]
    for sl, ms in by.items():
        row = OUT[sl]['r'].setdefault(iid, {'id': iid, 'nm': rc.get('nameKo') or rc.get('name'), 'ic': rc.get('icon') or icon_of(iid),
                                             'p': PROF.get(ps, ps), 'sk': rc.get('skill') or 0, 'q': rc.get('quality') or 1,
                                             'm': [], 'pct': None, 'new': 1 if iid >= 200000 else 0})
        for m in ms:
            add_src(row, m)
# 확률 붙이기
for sl, o in OUT.items():
    for iid, row in o['r'].items():
        r = RATE.get((sl, iid))
        if r:
            row['pct'] = r[1]
            continue
        cp = CAMP.get(re.sub(r'^[^:]+:\s*', '', row['nm']))
        if cp and cp[2][0] == sl:
            row['pct'] = cp[2][2]
            if row['p'] not in PROF.values() or row['p'] != cp[0]:
                row['p'] = cp[0]
            if not any(m[0] == 'b' for m in row['m']):
                row['m'] = [m for m in row['m'] if m[0] != 'a'] + [['b', cp[2][1], 0, 1]]

# ---------- 퀘스트 템 ----------
# 앱 퀘스트 목록(얼라이언스가 받을 수 있는 포에버 퀘스트) — 던전 퀘스트 목록 밖의 퀘스트는 여기 있는 것만
QOK = set()
for l in open(os.path.join(Q, 'quests.jsonl'), encoding='utf-8'):
    try:
        QOK.add(json.loads(l)['id'])
    except Exception:
        pass


def side_of(q):
    rr = (QUEST.get(q) or {}).get(QK['requiredRaces']) or 0
    A, H = 1 + 4 + 8 + 64, 2 + 16 + 32 + 128
    if rr and rr & A and not rr & H:
        return 'alliance'
    if rr and rr & H and not rr & A:
        return 'horde'
    return ''


def quest_items(q):
    r = QUEST.get(q) or {}
    o = arr(r.get(QK['objectives']))
    out = []
    if len(o) > 2:
        for it in arr(o[2]):
            it = arr(it)
            if it and isinstance(it[0], int):
                out.append(it[0])
    out += ids(r.get(QK['requiredSourceItems']))
    return list(dict.fromkeys(out))


def is_gear(it):
    # 장비(무기·방어구)는 「템」 칸에 이미 있음 — 던전 세트 2 바꾸기 퀘스트(진지한 제안 등)에 내는 던전 세트 1 조각 같은 것
    return (ITEM.get(it) or {}).get(IK['class']) in (2, 4)


def add_qi(sl, iid, ms, qid, kind, side, qnm):
    row = OUT[sl]['q'].setdefault(iid, {'id': iid, 'nm': ko_item(iid), 'ic': icon_of(iid, 'inv_misc_questionmark'), 'm': [], 'qs': []})
    for m in ms:
        add_src(row, m)
    qn = qnm or ko_quest(qid)
    for x in row['qs']:
        if x[0] == qid:
            return
        # 같은 이름 퀘스트(얼라·호드판, 영어 이름 남은 판) 하나로: 진영 합침
        if x[1] == qn:
            if x[3] != side:
                x[3] = ''
            return
    row['qs'].append([qid, qn, kind, side])


QNM = {}
for sl, L in QS.items():
    for qid, side, qnm in L:
        QNM[qid] = (qnm, side if side in ('alliance', 'horde') else '')
        if sl not in OUT:
            continue
        for it in quest_items(qid):
            if is_gear(it):
                continue
            ms = [m for (s, m) in droppers(it) if s == sl]
            if ms:
                add_qi(sl, it, ms, qid, 'obj', QNM[qid][1], qnm)
# 던전에서 떨어져 퀘스트를 시작하는 물건 + 앱 던전 퀘스트 목록 밖의 퀘스트 물건(떨구는 몹이 거의 다 그 던전)
for qid, r in QUEST.items():
    if qid not in QNM and qid not in QOK:
        continue
    st = arr(r.get(QK['startedBy']))
    sitems = ids(st[2]) if len(st) > 2 else []
    cand = [(it, 'start') for it in sitems] + [(it, 'obj') for it in quest_items(qid) if not is_gear(it)]
    for it, kind in cand:
        D = droppers(it)
        if not D:
            continue
        tot = all_drop_count(it)
        ndg = len({m[2] for s, m in D})
        if tot and ndg / tot < 0.6:
            continue
        for sl in {s for s, m in D}:
            if kind == 'obj' and any(x[0] == qid for x in OUT[sl]['q'].get(it, {}).get('qs', [])):
                continue
            nm, sd = QNM.get(qid, (None, side_of(qid)))
            add_qi(sl, it, [m for (s, m) in D if s == sl], qid, kind, sd, nm)
# 영어 이름만 남은 퀘스트 이름은 같은 템의 한글 이름 퀘스트가 있으면 빼기
for o in OUT.values():
    for row in o['q'].values():
        han = [x for x in row['qs'] if HAN.search(x[1])]
        if han:
            row['qs'] = han

# ---------- 정리·저장 ----------
def mk_sort(m):
    return ('broan'.index(m[0]) if m[0] in 'broan' else 9, m[1])


# 포에버 새 몹은 QuestieDB에 한글 이름이 없음 → wythic 던전 공략의 보스(번호 같음)면 한글 이름·「보스」로
WYKO = {}
for d in WY['dungeons']:
    for b in d.get('bosses') or []:
        if b.get('id') and b.get('npc'):
            WYKO[b['id']] = b['npc']
ENG = re.compile(r'[A-Za-z]{3}')


def ko_mob(m):
    if m[0] in 'nrb' and m[2] in WYKO:
        return ['b', WYKO[m[2]] if ENG.search(m[1]) else m[1], m[2], m[3]]
    return m


res = {}
nr = nq = 0
for sl in ALLSL:
    o = OUT[sl]
    R = []
    for row in o['r'].values():
        ms = sorted((ko_mob(m) for m in row['m']), key=mk_sort)
        # 같은 이름 몹(번호만 다른 것) 하나로
        seen = set(); m2 = []
        for m in ms:
            if (m[0], m[1]) in seen:
                continue
            seen.add((m[0], m[1])); m2.append(m)
        if not m2:
            m2 = [['a', '던전 아무 몹', 0, 1]]
        R.append([row['id'], row['nm'], row['ic'], row['p'], row['sk'], row['q'], row['pct'], row['new'], m2])
    R.sort(key=lambda x: (x[3], x[4], x[1]))
    QI = []
    for row in o['q'].values():
        ms = sorted((ko_mob(m) for m in row['m']), key=mk_sort)
        seen = set(); m2 = []
        for m in ms:
            if (m[0], m[1]) in seen:
                continue
            seen.add((m[0], m[1])); m2.append(m)
        QI.append([row['id'], row['nm'], row['ic'], row['qs'], m2])
    QI.sort(key=lambda x: (min(q[0] for q in x[3]), x[1]))
    if R or QI:
        res[sl] = {'r': R, 'q': QI}
        nr += len(R); nq += len(QI)
out = {'_': '던전 몹이 떨구는 도안·퀘스트 템 (tools/qdb/dungeon-drops.py). 출처: QuestieDB 포에버(몹·물건 드랍), wythic.com 포에버 전문기술·던전 공략, '
            '확률은 와우헤드 포에버 집계(와우보초 정리, 표본 작음)가 있는 것만. 몹 칸: [종류 b보스 r희귀 n몹 o물건 a던전 아무 몹, 한글 이름, 번호, 날개 확실 1/0]',
       'r_cols': ['번호', '이름', '아이콘', '전문기술', '배우는 숙련', '등급', '확률%', '포에버 새것', '떨구는 곳'],
       'q_cols': ['번호', '이름', '아이콘', '퀘스트 [번호, 이름, obj 모을 것/start 시작 물건, 진영]', '떨구는 곳'],
       'dg': res}
p = os.path.join(ROOT, 'data', 'qdb', 'dungeon-drops.json')
with open(p, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print('dungeon drops: recipes', nr, 'quest items', nq, 'dungeons', len(res), '→', p)
if os.environ.get('DD_DEBUG'):
    for k, v in UNS.most_common(80):
        print('UNSURE', k, v)
