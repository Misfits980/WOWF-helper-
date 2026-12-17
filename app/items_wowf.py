"""data/qdb/items-wowf.jsonl(wowf.io·forever-tool 한글 도감) → 장비 줄 (forg items.txt 칸과 같음)"""
import json, re

SL = {'머리': 'he', '목': 'ne', '어깨': 'sh', '등': 'ba', '가슴': 'ch', '손목': 'wr', '손': 'ha', '허리': 'wa', '다리': 'le', '발': 'fe',
      '손가락': 'fi', '장신구': 'tr', '주장비': 'mh', '주 장비': 'mh', '한손': '1h', '양손': '2h', '보조장비': 'oh', '보조 장비': 'oh',
      '보조손': 'ho', '보조손 장비': 'ho', '보조손에 장착': 'ho', '원거리': 'ra', '원거리 장비': 'ra', '투척': 'ra', '성물': 'ra', '마법봉': 'ra'}
CL = ['warrior', 'paladin', 'hunter', 'rogue', 'priest', 'shaman', 'mage', 'warlock', 'druid']
CKO = {'전사': 'warrior', '성기사': 'paladin', '사냥꾼': 'hunter', '도적': 'rogue', '사제': 'priest', '주술사': 'shaman', '마법사': 'mage', '흑마법사': 'warlock', '드루이드': 'druid'}
WPN = {'warrior': [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 15, 16, 18], 'paladin': [0, 1, 4, 5, 6, 7, 8], 'hunter': [0, 1, 2, 3, 6, 7, 8, 10, 13, 15, 16, 18],
       'rogue': [0, 2, 3, 4, 7, 13, 15, 16, 18], 'priest': [4, 10, 15, 19], 'shaman': [0, 1, 4, 5, 10, 13, 15], 'mage': [7, 10, 15, 19], 'warlock': [7, 10, 15, 19],
       'druid': [4, 5, 6, 10, 13, 15]}
ARM = {'warrior': 4, 'paladin': 4, 'hunter': 3, 'shaman': 3, 'rogue': 2, 'druid': 2, 'priest': 1, 'mage': 1, 'warlock': 1}
RELIC = {7: 'paladin', 8: 'druid', 9: 'shaman'}
STAT = {'정신력': 'spi', '지능': 'int', '체력': 'sta', '힘': 'str', '민첩성': 'agi', '민첩': 'agi', '주문 공격력': 'sp', '치유량': 'heal', '전투력': 'ap',
        '방어 숙련도': 'def', '방어숙련': 'def', '5초당 마나 회복': 'mp5', '방어도': 'armor'}
SCHOOL = {'화염': 'fire', '냉기': 'frost', '암흑': 'shadow', '비전': 'arcane', '자연': 'nature', '신성': 'holy'}


# wowf.io 던전 주소 → 앱 던전 slug (보스 드랍을 던전 템 목록에 넣으려고)
DGMAP = {'dalaran': 'city-of-dalaran', 'scarlet-monastery-graveyard': 'sm-graveyard', 'scarlet-monastery-library': 'sm-library',
         'scarlet-monastery-armory': 'sm-armory', 'scarlet-monastery-cathedral': 'sm-cathedral', 'stratholme-main-gate': 'stratholme-live',
         'stratholme-service-gate': 'stratholme-dead', 'sunken-temple': 'temple-of-atal-hakkar'}
for _s in ['alcaz-prison', 'blackmaw-hold', 'drowned-city', 'kroldok-stronghold', 'shapers-terrace', 'blackfathom-deeps', 'blackrock-depths', 'deadmines',
           'dire-maul-east', 'dire-maul-north', 'dire-maul-west', 'gnomeregan', 'lower-blackrock-spire', 'maraudon', 'ragefire-chasm', 'razorfen-downs',
           'razorfen-kraul', 'ruins-of-lordaeron', 'scholomance', 'shadowfang-keep', 'stockade', 'uldaman', 'upper-blackrock-spire', 'wailing-caverns', 'zul-farrak']:
    DGMAP.setdefault(_s, _s)

# 포에버 툴팁 한 줄씩 → 능력치. 등급(rating)은 60레벨 기준 %로 바꿔 둠: 적중 10 = 1%, 치명타 14 = 1%, 회피 12 = 1%
PRI = {'힘':'str','민첩성':'agi','민첩':'agi','체력':'sta','지능':'int','정신력':'spi',
       '주문력':'sp','주문 공격력':'sp','치유량':'heal','주문 치유':'heal','전투력':'ap','원거리 전투력':'rap',
       '방어 숙련도':'def','방어 숙련':'def','방어':'def','5초당 마나 회복':'mp5','5초당 마나':'mp5','방패 피해 방어':'block','피해 방어':'block'}
RATE = {'적중':('hit',10),'치명타':('crit',14),'치명타 및 극대화':('crit',14),'회피':('dodge',12),'무기 막기':('parry',15),'방패 막기':('blockp',5)}
SCH = {'화염':'fire','냉기':'frost','암흑':'shadow','비전':'arcane','자연':'nature','신성':'holy'}
def parse_stats(lines):
    """포에버 툴팁(wowf.io) 전체에서 능력치: 「+N 이름」·「이름 +N」 두 꼴, 등급(적중·치명타·회피)은 60레벨 %로"""
    st={}
    def add(k,v): st[k]=round(st.get(k,0)+v,2)
    for raw in lines or []:
        t=raw.strip()
        body=re.sub(r'^착용 효과:\s*','',t)
        m=re.match(r'^\+(\d+)\s*(.+?)$',body) or None
        if m: v,name=int(m.group(1)),m.group(2).strip()
        else:
            m=re.match(r'^([가-힣 ]+?)\s*\+(\d+)$',body)
            if m: v,name=int(m.group(2)),m.group(1).strip()
        if m:
            if name=='주문력': add('sp',v); add('heal',v); continue  # 「주문력」= 피해와 치유 모두 (「주문 공격력」은 피해만, 「치유량」은 치유만)
            if name in PRI: add(PRI[name],v); continue
            if name in RATE: k,r=RATE[name]; add(k,v/r); continue
            mm=re.match(r'^(화염|냉기|암흑|비전|자연|신성)\s*(?:주문\s*)?공격력$',name)
            if mm: add(SCH[mm.group(1)],v); continue
            continue  # 저항·관통·종족 전투력 등은 점수 밖
        if not t.startswith('착용 효과'): continue
        # 첫 문장만 능력치로 봄. 언데드·악마 등을 상대할 때만, 드루이드 변신 상태일 때만 붙는 전투력·주문력은 늘 붙는 능력치가 아님
        # (예: 여명의 문장 「언데드에 대한 전투력 78」, 영원한 삶의 철퇴 「곰 변신 상태일 때 전투력 140」 → 전사·도적 추천이 크게 부풀었음)
        body = re.split(r'(?<=다)\.\s*', body)[0]
        # 2026-12-01 사용자 「점수에 툴팁 줄 넣기」: 예전엔 버리거나(변신 전투력·관통·생명력 회복) 일반 치명타로 셈(특정 주문·소환수 치명타)
        #  → 따로 칸에 담고, 앱이 그 직업·전문화에만 점수를 줌 (app.js wTipW)
        fm = re.search(r'(?:표범|곰).*변신 상태일 때 전투력이 (\d+)', body)
        if fm:
            add('fap', int(fm.group(1))); continue
        if '소환수' in body:
            pm = re.search(r'소환수의 치명타 적중률이 (\d+(?:\.\d+)?)%', body)
            if pm: add('pcrit', float(pm.group(1)))
            continue
        sm = re.search(r'주문이 마법 저항력을 (\d+)만큼 관통', body)
        if sm:
            add('spen', int(sm.group(1))); continue
        hm = re.search(r'(\d+)초마다 (\d+)의 생명력을 회복', body)
        if hm and not re.search(r'파티원|저항하면|동안|공격', body):
            add('hpr', round(int(hm.group(2)) * 5 / int(hm.group(1)), 1)); continue
        rm = re.search(r'원거리 무기의 적중률이 (\d+(?:\.\d+)?)%', body)
        if rm:
            add('rhit', float(rm.group(1))); continue
        km = re.search(r'(\d+(?:\.\d+)?)%만큼 증가', body)
        if km and re.search(r'치명타|극대화', body):
            for pat, key in ((r'신성 주문이 극대화', 'hcrit'), (r'천벌 및 별빛섬광', 'kcws'), (r'치유의 물결과 하급 치유의 물결', 'kchw'), (r'하급 치유의 물결', 'kclhw'),
                             (r'번개 화살', 'kclb'), (r'빛의 섬광', 'kcfol'), (r'신성 충격', 'kchs')):
                if re.search(pat, body):
                    add(key, float(km.group(1))); break
            else:
                key = None
            if key: continue
        if re.search(r'(언데드|악마|야수|용족|거인|정령|인간형)에 대한|변신 상태일 때|형상일 때|상대할 때|싸울 때', body): continue
        # 예전식 % 문장
        me = re.search(r'(?:회피되거나|회피당하거나).*확률이\s*(\d+(?:\.\d+)?)%만큼 감소', body)
        if me:
            add('exp', float(me.group(1))); continue
        if re.search(r'자신에게 걸리는|감소합니다|받는', body): continue
        # 발동·사망 시·몇 초 동안 같은 특수 효과 문장은 능력치가 아님 (예: 은총의 망치 「사망 시 파티원을 1176만큼 치유」, 정신의 조각칼 「적중하면 일정 확률로 … 시전 시간 10% 증가」)
        if re.search(r'일정 확률로|적중하면|사망 시|치유합니다|피해를 입힙니다', body): continue
        mh=re.search(r'치유량이 최대 (\d+)만큼,\s*주문 공격력이 최대 (\d+)',body)
        if mh: add('heal',int(mh.group(1))); add('sp',int(mh.group(2))); continue
        mp=re.search(r'(\d+(?:\.\d+)?)%만큼 증가',body)
        if mp:
            v=float(mp.group(1))
            if '치명타' in body and ('주문' in body and '극대화' in body and '공격' not in body): add('scrit',v)
            elif '치명타' in body or '극대화' in body: add('crit',v)
            elif '적중' in body and '주문' in body and '공격' not in body: add('shit',v)
            elif '적중' in body: add('hit',v)
            elif '회피당하거나' in body or '회피되거나' in body: add('exp',v)
            elif '회피' in body: add('dodge',v)
            elif '무기 막기' in body: add('parry',v)
            elif '방패 막기' in body: add('blockp',v)
            continue
        # 「전투력이 30 증가합니다」처럼 「만큼」이 없는 문장도 (반격의 자철광 전투력 30이 빠졌던 것)
        mv=re.search(r'최대 (\d+)',body) or re.search(r'(\d+)만큼',body) or re.search(r'5초마다 (\d+)의 마나',body) or re.search(r'(?:이|가) (\d+) 증가합니다',body)
        if not mv: continue
        v=int(mv.group(1))
        if re.search(r'확률|초 동안|적중 시|공격 시|사용 시',body): continue
        if re.search(r'피해.*치유|치유.*피해|공격력 및 치유량',body): add('sp',v); add('heal',v)
        elif '치유' in body: add('heal',v)
        elif '주문' in body and any(s in body for s in SCH):
            for s,k in SCH.items():
                if s in body: add(k,v); break
        elif '주문' in body and '공격력' in body: add('sp',v)  # 「마법 주문과 효과에 의한 공격력이 최대 N」 = 주문 피해만
        elif '원거리 전투력' in body: add('rap',v)
        elif '전투력' in body: add('ap',v)
        elif '마나' in body and '5초' in body: add('mp5',v)
        elif '방어 숙련' in body: add('def',v)
        elif '방패' in body and '방어' in body: add('block',v)
    return st


PRIMARY = ('str', 'agi', 'sta', 'int', 'spi')


def weapon_dps(lines):
    """툴팁의 무기 공격력·속도 줄로 초당 공격력 (효과 줄의 「피해 N - M」은 안 셈)"""
    lo = hi = spd = 0
    for t in lines or []:
        t = t.strip()
        if t.startswith(('착용 효과', '적중 시', '사용 효과', '발동 효과')):
            break
        m = re.search(r'(\d+)\s*-\s*(\d+)\s*(?:피해|공격력)|(?:피해|공격력)\s*(\d+)\s*-\s*(\d+)', t)
        if m and not lo:
            g = [x for x in m.groups() if x]
            lo, hi = int(g[0]), int(g[1])
        m2 = re.search(r'속도\s*([\d.]+)', t)
        if m2 and not spd:
            spd = float(m2.group(1))
    return round((lo + hi) / 2 / spd, 2) if lo and hi and spd else None


def weapon_dmg(lines):
    """툴팁의 무기 공격력 최소·최대·속도 (효과 줄의 「피해 N - M」은 안 셈) — 장비 비교 실제 수치용"""
    lo = hi = spd = 0
    for t in lines or []:
        t = t.strip()
        if t.startswith(('착용 효과', '적중 시', '사용 효과', '발동 효과')):
            break
        m = re.search(r'(\d+)\s*-\s*(\d+)\s*(?:피해|공격력)|(?:피해|공격력)\s*(\d+)\s*-\s*(\d+)', t)
        if m and not lo:
            g = [x for x in m.groups() if x]
            lo, hi = int(g[0]), int(g[1])
        m2 = re.search(r'속도\s*([\d.]+)', t)
        if m2 and not spd:
            spd = float(m2.group(1))
    return (lo, hi, spd) if hi and spd else None


def merge_stats(cur, p):
    """기존(forg) 능력치에 포에버 툴팁 값 합치기: 없는 칸은 채우고, 주 능력치가 다르면 포에버 툴팁을 믿음"""
    st = dict(cur)
    for k, v in p.items():
        if k not in st or (k in PRIMARY and abs(st[k] - v) > 0.01) or (k in ('sp', 'heal') and v > st[k]):
            st[k] = v
    return st


def eff_stats(lines):
    """착용 효과 글에서 점수로 셀 수 있는 것: 치명타·적중·회피·무기 막기·방패 막기(%), 주문 극대화·주문 적중(%)"""
    st = {}
    for t in lines or []:
        if '착용 효과' not in t:
            continue
        b = t.split(':', 1)[-1]
        m = re.search(r'(\d+(?:\.\d+)?)%만큼 증가|(\d+(?:\.\d+)?)% 증가', b)
        if not m or '자신에게 걸리는' in b or '감소' in b or '에서 ' in b.split('%')[0][-8:]:
            continue
        m = re.search(r'(\d+(?:\.\d+)?)%', b)
        v = float(m.group(1))
        k = None
        if '주문' in b and ('극대화' in b or '치명타' in b):
            k = 'scrit'
        elif '주문' in b and '적중' in b:
            k = 'shit'
        elif '치명타' in b:
            k = 'crit'
        elif '적중' in b:
            k = 'hit'
        elif '회피' in b:
            k = 'dodge'
        elif '무기 막기' in b:
            k = 'parry'
        elif '방패' in b and '막' in b:
            k = 'blockp'
        if k:
            st[k] = st.get(k, 0) + v
    return st


def has_special(lines):
    """점수로 못 세는 특수 효과(발동·사용·직업 기술 강화 등)가 있나. 「+N 능력치」·「최대 N만큼 치유/피해」·적중/치명타/회피 %·방어 숙련도·방패 피해 방어량은 숫자 능력치라 아님.
    「사용 효과: 이 형상을 계정 수집품에 추가합니다」(포에버 형상 수집)는 효과가 아님"""
    for raw in lines or []:
        t = raw.strip()
        if t.startswith('사용 효과'):
            if '형상을 계정 수집품' in t:
                continue
            return True
        if t.startswith(('적중 시', '발동 효과')):  # 포에버 클라이언트는 적중 시 발동을 「발동 효과:」로 씀
            return True
        if not t.startswith('착용 효과'):
            continue
        b = re.sub(r'^착용 효과:\s*', '', t)
        if re.match(r'^\+\d+\s*\S', b):
            continue
        proc = re.search(r'초 동안|적중 시|공격 시|시전 시|사용 시|확률로', b)
        if not proc and eff_stats([t]):
            continue
        if re.search(r'(?:회피되거나|회피당하거나).*확률이\s*[\d.]+%만큼 감소', b):
            continue
        if proc or '확률' in b:
            return True
        if re.search(r'최대 \d+만큼', b) and re.search(r'치유|피해|주문', b):
            continue
        if re.search(r'5초마다 \d+의 마나|5초당 \d+', b) or \
                re.match(r'^(?:원거리 전투력|전투력|방어도|방어 숙련도|모든 저항력|방패의 피해 방어량)(?:이|가) \d+만큼 증가합니다\.?$', b):
            continue
        return True
    return False


def special_lines(lines):
    """점수로 못 세는 특수 효과 줄만 (has_special과 같은 기준을 줄마다) — 앱 툴팁·자세히 보기에 글 그대로 보여 주려고"""
    return [str(t).strip() for t in (lines or []) if has_special([t])]


def mask_of(cs, allow):
    m = 0
    for i, c in enumerate(CL):
        ok = True
        if cs.startswith('2.'):
            ok = int(cs[2:]) in WPN[c]
        elif cs == '4.6':
            ok = c in ('warrior', 'paladin', 'shaman')
        elif cs in ('4.1', '4.2', '4.3', '4.4'):
            ok = int(cs[2:]) <= ARM[c]
        elif cs in ('4.7', '4.8', '4.9'):
            ok = RELIC[int(cs[2:])] == c
        if allow and c not in allow:
            ok = False
        if ok:
            m |= 1 << i
    return m


def convert(jsonl_text, equip_text, src_index, qname=None, horde=None):
    """src_index(label)→번호. 돌려주는 값: 장비 줄 목록
    qname: 퀘스트 번호 → 한글 이름(퀘스트 자료) · horde: 호드만 받는 퀘스트 번호 — 도감에 얻는 곳이 빈 템을 도감(QuestieDB) 퀘스트 보상 칸으로 채울 때 씀"""
    EQ = {}
    EQQ = {}
    for line in equip_text.splitlines():
        f = line.split('|')
        if len(f) > 4 and f[0].isdigit():
            EQ[int(f[0])] = (int(f[1]), int(f[2]) if f[2] else None, int(f[3] or 0), int(f[4] or 0))
            if len(f) > 5 and f[5]:
                EQQ[int(f[0])] = [int(x) for x in f[5].split(',') if x.isdigit()]
    out = []
    for line in jsonl_text.splitlines():
        if not line:
            continue
        o = json.loads(line)
        if o.get('none') or not o.get('nm') or (re.search('[A-Za-z]{3}', o['nm']) and not any('/dungeons/' in h for _, h in o.get('src') or [])):  # 영문 이름은 던전 드랍만 (한글판이 아직 없는 신규 던전 템)
            continue
        iid = o['id']
        cl, sub, ilvl, rlq = EQ.get(iid, (0, 0, 0, 0))
        # 레이드 T1 조각(wowf.io 세트 페이지에서 옮긴 기록, via) 중 도감(QuestieDB)에 아직 없는 번호(드루이드 곰·조화·야성 18개) → 툴팁의 종류·아이템 레벨로
        if not cl and o.get('via'):
            _ty = {'천': 1, '가죽': 2, '사슬': 3, '판금': 4}.get((o.get('type') or '').strip())
            _il = re.search(r'아이템 레벨 (\d+)', ' '.join(o.get('lines') or []))
            if _ty and _il:
                cl, sub, ilvl, rlq = 4, _ty, int(_il.group(1)), 60
        parts = (o.get('sub') or '').split(' · ')
        slot = o.get('slot') or (parts[1] if len(parts) > 1 else '')
        # 새 형식 도감(ft)은 부위를 「한손 장비」·「양손 장비」로 적음 → 「한손」·「양손」으로 (예전엔 몰라서 건너뛰어 포에버 새 퀘스트 보상 무기 85개가 빠졌음: 도움의 손길 「컬리의 도끼」 등)
        sl = SL.get(slot.replace(' ', '')) or SL.get(slot) or SL.get(re.sub(r'\s*장비$', '', slot))
        if not cl:
            continue
        # 도감(QuestieDB)에 방어구 종류가 빈 포에버 새 템 → 도감 「종류」(천·가죽·사슬·판금·방패)로 (예전엔 종류 0으로 보고 건너뛰어 새 망토 51개가 빠졌음)
        if sub is None:
            sub = {'천': 1, '가죽': 2, '사슬': 3, '판금': 4, '방패': 6}.get((o.get('type') or '').strip(), 0) if cl == 4 else 0
        cs = '%d.%d' % (cl, sub)
        if cl == 4 and sub == 0:
            cs = ''
        if not sl:
            if cl == 2 and sub in (2, 3, 16, 18, 19):
                sl = 'ra'
            elif cs == '4.6':
                sl = 'oh'
            elif cl == 4 and sub in (7, 8, 9):
                sl = 'ra'
            else:
                continue
        # 종류 「기타」인 보조 장비 = 보조손 장착(수정구·책 등). 방패(4.6)만 「보조 장비」 칸 — 예전엔 방패 칸으로 보고 건너뛰어 42개가 빠졌음
        if cl == 4 and sub == 0 and sl == 'oh':
            sl = 'ho'
        if cl == 4 and sub == 0 and sl not in ('ne', 'fi', 'tr', 'ho'):
            continue
        st = {}
        allow = None
        eff = False
        lv = 0
        lo = hi = spd = 0
        for t in o.get('lines') or []:
            t = t.strip()
            m = re.match(r'^최소 요구 레벨:?\s*(\d+)', t)
            if m:
                lv = int(m.group(1)); continue
            m = re.match(r'^직업:\s*(.+)$', t)
            if m:
                allow = [CKO[x.strip()] for x in m.group(1).split(',') if x.strip() in CKO]; continue
            m = re.search(r'(\d+)\s*-\s*(\d+)\s*(?:피해|공격력)|(?:피해|공격력)\s*(\d+)\s*-\s*(\d+)', t)
            m2 = re.search(r'속도\s*([\d.]+)', t)
            if m and not lo:
                g = [x for x in m.groups() if x]
                lo, hi = int(g[0]), int(g[1])
            if m2:
                spd = float(m2.group(1))
            if m or m2:
                continue
            m = re.match(r'^방어도\s*(\d+)', t)
            if m:
                if cs == '4.6':
                    st['armor'] = int(m.group(1))
                elif o.get('via') and cs in ('4.1', '4.2', '4.3', '4.4'):
                    st['bar'] = int(m.group(1))  # 세트 페이지 툴팁의 방어도 그대로 (어림 「방어도 약」 대신)
                continue
            body = re.sub(r'^착용 효과:\s*', '', t)
            m = re.match(r'^\+(\d+)\s*(.+)$', body)
            if m and m.group(2).strip() in STAT:
                k = STAT[m.group(2).strip()]; st[k] = st.get(k, 0) + int(m.group(1)); continue
            if t.startswith('착용 효과') and re.search(r'확률|사용 시|초 동안|적중 시|공격 시', body):
                eff = True; continue
            if t.startswith('착용 효과'):
                m = re.search(r'최대 (\d+)', body) or re.search(r'(\d+)만큼', body)
                v = int(m.group(1)) if m else 0
                mh = re.search(r'치유량이 최대 (\d+)만큼,\s*주문 공격력이 최대 (\d+)', body)
                if mh:
                    st['heal'] = st.get('heal', 0) + int(mh.group(1)); st['sp'] = st.get('sp', 0) + int(mh.group(2)); continue
                if v and re.search(r'피해.*치유|치유.*피해', body):
                    st['sp'] = st.get('sp', 0) + v; st['heal'] = st.get('heal', 0) + v
                elif v and '치유' in body:
                    st['heal'] = st.get('heal', 0) + v
                elif v and any(s in body for s in SCHOOL) and '주문' in body:
                    for s, k in SCHOOL.items():
                        if s in body:
                            st[k] = st.get(k, 0) + v; break
                elif v and '전투력' in body:
                    st['ap'] = st.get('ap', 0) + v
                elif v and '마나' in body and '5초' in body:
                    st['mp5'] = st.get('mp5', 0) + v
                elif v and '방어 숙련' in body:
                    st['def'] = st.get('def', 0) + v
                elif v and '방패' in body and '방어' in body:
                    st['block'] = st.get('block', 0) + v
                elif eff_stats([t]):
                    pass  # 치명타·적중 등은 eff_stats에서 셈
                else:
                    eff = True
            elif t.startswith('사용 효과') or t.startswith('적중 시'):
                eff = True
        for k, v in eff_stats(o.get('lines')).items():
            st[k] = st.get(k, 0) + v
        st = merge_stats(st, parse_stats(o.get('lines')))
        if lo and hi and spd:
            st['dps'] = round((lo + hi) / 2 / spd, 2)
        est = ''
        if not lv:
            m = re.search(r'(\d+)레벨', o.get('sub') or '')
            lv = int(m.group(1)) if m else (rlq or 0)
        if not lv:
            il = ilvl or int(o.get('ilvl') or 0) or int((re.search(r'아이템 레벨 (\d+)', o.get('sub') or '') or [0, 0])[1] or 0)
            if il > 8:
                lv, est = il - 5, '?'
        refs = []
        horde_only = bool(o.get('src')) and all('(호드)' in s[0] for s in o['src'])
        if horde_only:
            continue
        for label, href in o.get('src') or []:
            if re.search(r'\(호드\)$', label):  # 얼라이언스가 못 얻는 곳(호드 평판·호드 퀘스트)
                continue
            label = re.sub(r'\((얼라이언스|호드)\)$', '', label).strip()
            m = re.search(r'/quests/(\d+)', href)
            mp = re.match(r'^(가죽세공|대장기술|재봉술|기계공학|마법부여|보석세공|연금술) 제조법 · ', label)
            if m:
                qn = re.sub(r'^.+ · 퀘스트 「(.+)」$', r'\1', re.sub(r'^(퀘스트 보상|퀘스트) · ', '', label))  # 「울다만 · 퀘스트 「마법석」」 → 마법석
                refs.append(src_index('1~퀘스트 · %s~wh:quest=%s' % (qn, m.group(1))))
            elif '/pvp/' in href:  # 명예 장비·전장 평판 (앱 「전체」에서만 추천)
                refs.append(src_index('5~PvP · %s~' % ('명예 계급 장비' if label == 'PvP 장비' else label)))
            elif mp:  # 전문기술로 만드는 템 = 제작 (다른 제작 템처럼 경매장)
                refs.append(src_index('4~제작 · %s · 경매장 거래~' % mp.group(1)))
            elif '/dungeons/' in href:
                p = label.split(' · ')
                dg = DGMAP.get(href.split('/dungeons/')[1].split('#')[0])
                if dg and len(p) > 1 and p[-1] != '일반 몹':
                    refs.append(src_index('0~%s · %s~dg:%s' % (p[0], p[-1].replace('"', ''), dg)))
                else:
                    refs.append(src_index('3~드랍 · %s%s~' % (p[-1], ' (%s)' % p[0] if len(p) > 1 else '')))
            elif label.startswith('상인'):
                refs.append(src_index('5~%s~' % label))
            elif label.startswith('숨은 아이템 · '):
                refs.append(src_index('3~드랍 · 숨은 물건: %s~' % label.split(' · ', 1)[1]))
            else:
                refs.append(src_index('3~드랍 · %s~' % re.sub(r'^(드랍|희귀 몹) · ', '', label)))
        # 새 형식 도감(ft)은 얻는 곳이 비어 있음 → 도감(QuestieDB)의 퀘스트 보상 칸으로.
        # 호드 퀘스트 보상뿐이면 얼라이언스가 못 얻어 뺌 (예전엔 출처 빈 템 = 「월드 드랍」으로 잡혀 지옥의 로브 등 90개가 「아무 몹에서」로 나왔음)
        if not o.get('src'):
            qs = EQQ.get(iid) or []
            keep = [q for q in qs if not (horde and q in horde)]
            if qs and not keep:
                continue
            for q in keep:
                if qname and qname.get(q):
                    refs.append(src_index('1~퀘스트 · %s~wh:quest=%d' % (qname[q], q)))
        mask = mask_of(cs, allow)
        if not mask:
            continue
        stxt = ' '.join('%s%s' % (k, v) for k, v in st.items())
        out.append('|'.join(map(str, [iid, str(lv or 1) + est, sl, cs, o.get('q') or 'u', stxt, 1 if has_special(o.get('lines')) else '', ';'.join(map(str, refs)), mask, 'wowf', ','.join(allow or []), '', o['nm'].replace('|', '/'), o.get('ic') or ''])))
    return out
