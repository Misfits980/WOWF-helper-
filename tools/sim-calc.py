#!/usr/bin/env python3
"""와우심스에 레이드 한 벌이 없는 특성 → 「와우심스 능력치 값으로 앱이 고른 레이드 한 벌」 → data/guides/sim-calc.json

왜: 와우심스 저장소에는 사제 셋·조화 드루·정기/고양 술사의 레이드 본보기 장비가 없음(2026-12-26 38e7a8b 까지 확인).
    용현 「와우심스꺼 음..레이드 템은?」 (2026-12-27)
어떻게: 앱을 빈 브라우저(?qa 시험용 칸)로 열고, 앱의 「추천으로 채우기」(fillPlan: 적중 상한·세트 효과·고유 장착까지 봄)를
    레이드·제작·월드 드랍까지 넣고 돌림. 명예 상인 템·얻는 곳을 모르는 템·아직 안 열린 2페이즈 템은 뺌.
    딜러는 앱 점수가 이미 와우심스 Current EP. 힐러(신성·수양)는 와우심스가 「장비 짜기」용으로 적어 둔 값(시뮬로 잰 값 아님)으로 바꿔 끼움.
심스 코드는 돌리지 않음. 값 자료 = data/wowsims/ep.json (raw).
쓰기: 앱을 빌드해 웹 서버로 띄운 뒤  python3 tools/sim-calc.py http://localhost:8766/
"""
import json, sys, pathlib, datetime
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
URL = sys.argv[1]
EP = json.load(open(R / 'data/wowsims/ep.json', encoding='utf-8'))
def heal(name):
    e = EP['raw']['priest/healer'][name]['ep']
    return {'heal': e['Healing Power'], 'int': e['Intellect'], 'spi': e['Spirit'], 'scrit': e['1% Crit'], 'mp5': e['MP5'], 'sp': 0, 'sta': 0}
JOB = [  # 특성, 이름, 힐러 값(없으면 앱 점수 그대로), 전문기술(와우심스 기본값이 있는 힐러만 — 획득 시 귀속 제작템)
    ('priest/holy', '공격대 힐', heal('Holy Raid Healing'), ['재봉술', '마법부여']),
    ('priest/holy', '한 명 힐', heal('Holy Single-Target'), ['재봉술', '마법부여']),
    ('priest/discipline', '공격대 힐', heal('Disc Raid Healing'), ['재봉술', '마법부여']),
    ('priest/discipline', '한 명 힐', heal('Disc Single-Target'), ['재봉술', '마법부여']),
    ('priest/shadow-magic', '', None, []),
    ('druid/balance', '', None, []),
    ('shaman/elemental-combat', '', None, []),
    ('shaman/enhancement', '', None, []),
]
JS = """([k,w,profs])=>{const [cls,spec]=k.split('/');const race=cls==='druid'?'nightelf':cls==='shaman'?'skyborne':'human';
 const no=ITEMS.filter(it=>!it.src.length||it.src.every(i=>SRC[i]&&SRC[i].pvp)||isP2(it.id)).map(it=>it.id);
 const c=Object.assign({},me(),{cls,spec,race,lv:60,eq:{},bag:{},bank:{},spec2:null,tal:null,tal2:null,profs,profLv:{},nogo:no,gmode:'heal',hitT:'boss',wish:[],mq:{},dq:{},fq:{}});
 const sv=[ui.ifil,ui.tab,ui.dsp],o=wOf_;ui.ifil='all';ui.tab='home';ui.dsp=null;if(w){const f=Object.assign({dps:0,rdps:0,dpsWand:0,heal:0},w);wOf_=()=>f}
 try{const e={};for(const [s,id] of fillPlan(c,false,true)){if(id==null)delete e[s];else e[s]=id}
  const S=q=>+eqScore(Object.assign({},c,{eq:q})).toFixed(1);const alt=q=>{const z={};for(const s in q)if(q[s]&&IT.get(+q[s]))z[s]=+q[s];return S(z)};
  const B=D_METH.bis,top=V=>{const z={};for(const s in V)z[s]=V[s][0].id;if(z.main&&(IT.get(+z.main)||{}).sl==='2h')delete z.off;return z};
  const cmp={};if(B.s[k]&&B.s[k].rb)cmp.method=alt(top(bsMeth(B.s[k].rb)));if(B.wh[k]&&B.wh[k].raid)cmp.wh=alt(top(bsMeth(bsWh(B.wh[k].raid))));
  return {e,s:S(e),cmp,nm:Object.fromEntries(Object.entries(e).map(([s,id])=>[s,IT.get(id).nm+' ('+srcTxt(IT.get(id),1)+')']))}}finally{wOf_=o;[ui.ifil,ui.tab,ui.dsp]=sv}}"""
if __name__ == '__main__':
    out = {}
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); er = []
        pg.on('pageerror', lambda e: er.append(str(e)[:200]))
        pg.goto(URL + '?qa'); pg.wait_for_function("()=>typeof fillPlan==='function'&&typeof ITEMS!=='undefined'&&typeof bsMeth==='function'&&!!me()", timeout=60000); pg.wait_for_timeout(2500)
        for k, n, w, pr in JOB:
            r = pg.evaluate(JS, [k, w, pr]); out.setdefault(k, []).append({'n': n, 'e': [[s, i] for s, i in r['e'].items()]})
            print('\n==', k, n, '점수', r['s'], '비교', r['cmp'])
            for s, t in r['nm'].items(): print('  ', s, t)
        b.close(); print('오류', er)
    for k, L in out.items():   # 두 값이 같은 한 벌을 고르면 하나로
        if len(L) > 1 and all(dict(x['e']) == dict(L[0]['e']) for x in L): out[k] = [{'n': '', 'e': L[0]['e']}]
    json.dump({'_': '와우심스 능력치 값으로 앱이 고른 레이드 한 벌 — tools/sim-calc.py (와우심스가 만든 한 벌이 아님)', 'at': datetime.date.today().isoformat(), 'ep': EP['built'], 's': out},
              open(R / 'data/guides/sim-calc.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
