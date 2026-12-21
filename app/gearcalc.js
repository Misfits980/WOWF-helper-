/* ===== 📐 장비 비교 「실제 수치」 (2026-12-01) =====
   근거: 사용자가 준 WoWF_무기와_스킬_재검토.xlsx(챗GPT 정리) → 2차 검증(게임 애드온 툴팁·앱 특성 자료·클래식 공식과 대조).
   지금 장비 = 세트 A, 후보를 낀 장비 = 세트 B. 같은 레벨·특성·전투 조건으로 각각 계산하고 차이를 보여 줌.
   BiS 점수(sc·wOf)는 그대로 — 이 칸은 「실제로 몇이 바뀌나」 확인용. 미확인 효과는 확정 값으로 안 셈.
   검증 표시: g 게임 자료 · f 공식(클래식식·시트) · u 미확인 · x 계산 불가(자료 없음) · z 실제 0 */

/* --- 자료 --- */
/* 무기 공격력 최소·최대·속도 (build.py _wdmg: a = 게임 애드온 툴팁, w = wowf.io 포에버 툴팁) */
const GC_WD=(typeof WDM!=='undefined'&&WDM)||(()=>{const M=new Map();if(typeof D_WDMG==='string')D_WDMG.split(';').forEach(x=>{if(!x)return;const f=x.split(',');M.set(+f[0],{lo:+f[1],hi:+f[2],spd:+f[3],src:f[4]})});return M})();
/* 주문 등급 자료 (시트 「주문 등급 자료」 = 60.tools 빌드 70888 · 습득 레벨 기본값). 줄: 직업|주문|등급,습득,최소,최대,계수,마나[,지속초];…|단위
   단위 d 직접 · t 기간 전체(틱 합) · p 대상당 · a 흡수 · f 첫 대상 */
const GC_SPR_TXT="priest|하급치유|1,1,46,56,0.429,30;2,4,86,102,0.571,45;3,10,151,175,0.714,75|d\npriest|소생|1,8,45,45,1,30,15;2,14,75,75,1,65,15;3,20,125,125,1,105,15;4,26,160,160,1,140,15;5,32,205,205,1,170,15;6,38,270,270,1,205,15;7,44,370,370,1,250,15;8,50,510,510,1,305,15;9,56,670,670,1,365,15;10,60,830,830,1,410,15|t\npriest|치유|1,16,250,290,0.857,155;2,22,350,400,0.857,205;3,28,490,556,0.857,255;4,34,611,691,0.857,305|d\npriest|순간치유|1,20,174,214,0.429,125;2,26,225,273,0.429,155;3,32,283,341,0.429,185;4,38,349,417,0.429,215;5,44,463,551,0.429,265;6,50,589,699,0.429,315;7,56,757,893,0.429,380|d\npriest|치유의기원|1,30,172,184,0.286,410;2,40,257,273,0.286,560;3,50,390,412,0.286,770;4,60,567,599,0.286,1030;5,60,631,667,0.286,1070|p\npriest|상급치유|1,40,794,894,0.857,370;2,46,1036,1162,0.857,455;3,52,1324,1482,0.857,545;4,58,1685,1879,0.857,655;5,60,1853,2067,0.857,710|d\npriest|신의권능:보호막|1,6,44,44,0.1,45;2,12,86,86,0.1,80;3,18,154,154,0.1,130;4,24,226,226,0.1,175;5,30,291,291,0.1,210;6,36,368,368,0.1,250;7,42,470,470,0.1,300;8,48,591,591,0.1,355;9,54,749,749,0.1,425;10,60,928,928,0.1,500|a\npriest|성스러운일격|1,1,13,17,0.429,20;2,6,24,30,0.571,30;3,14,42,48,0.714,60;4,22,56,64,0.714,95;5,30,76,86,0.714,140;6,38,88,100,0.714,185;7,46,119,133,0.714,230;8,54,160,180,0.714,280|d\npriest|어둠의권능:고통|1,4,30,30,1.2,25,18;2,10,60,60,1.2,50,18;3,18,108,108,1.2,95,18;4,26,180,180,1.2,155,18;5,34,288,288,1.2,230,18;6,42,426,426,1.2,305,18;7,50,582,582,1.2,385,18;8,58,762,762,1.2,470,18|t\npriest|정신분열|1,10,37,41,0.429,50;2,16,65,71,0.429,80;3,22,98,104,0.429,110;4,28,147,155,0.429,150;5,34,190,202,0.429,185;6,40,250,266,0.429,225;7,46,315,333,0.429,265;8,52,394,416,0.429,310;9,58,472,498,0.429,350|d\ndruid|치유의손길|1,1,37,51,0.429,25;2,8,88,112,0.571,55;3,14,179,223,0.714,110;4,20,325,399,0.857,190;5,26,493,599,1,280;6,32,641,773,1,350;7,38,818,978,1,425;8,44,1071,1275,1,520;9,50,1388,1644,1,630;10,56,1762,2078,1,755;11,60,2139,2525,1,840|d\ndruid|회복|1,4,32,32,0.8,25,12;2,10,48,48,0.8,40,12;3,16,92,92,0.8,75,12;4,22,128,128,0.8,105,12;5,28,168,168,0.8,135,12;6,34,204,204,0.8,160,12;7,40,284,284,0.8,195,12;8,46,376,376,0.8,235,12;9,52,496,496,0.8,280,12;10,58,644,644,0.8,335,12;11,60,776,776,0.8,360,12|t\ndruid|평온|1,30,435,435,0.335,375,10;2,40,645,645,0.335,505,10;3,50,980,980,0.335,695,10;4,60,1425,1425,0.335,925,10|t\ndruid|천벌|1,1,14,16,0.429,10;2,6,19,23,0.486,20;3,14,28,33,0.571,40;4,22,34,40,0.571,50;5,30,42,48,0.571,70;6,38,51,57,0.571,80;7,46,64,72,0.571,100;8,54,86,96,0.571,120|d\ndruid|별빛화살|1,20,102,124,1,95;2,26,139,169,1,135;3,34,183,219,1,180;4,42,253,301,1,230;5,50,341,403,1,275;6,58,432,510,1,315;7,60,490,576,1,340|d\npaladin|성스러운빛|1,1,39,47,0.714,35;2,6,76,90,0.714,60;3,14,142,168,0.714,110;4,22,267,307,0.714,190;5,30,425,479,0.714,275;6,38,610,682,0.714,365;7,46,850,948,0.714,465;8,54,1151,1283,0.714,580;9,60,1495,1665,0.714,660|d\npaladin|빛의섬광|1,20,43,49,0.429,35;2,26,62,70,0.429,50;3,34,95,107,0.429,70;4,42,142,160,0.429,90;5,50,210,236,0.429,115;6,58,286,320,0.429,140|d\npaladin|퇴마술|1,20,74,84,0.429,85;2,28,132,150,0.429,135;3,36,190,214,0.429,180;4,44,274,308,0.429,235;5,52,363,405,0.429,285;6,60,475,529,0.429,345|d\nshaman|치유의물결|1,1,34,44,0.429,25;2,6,64,78,0.571,45;3,12,119,143,0.714,80;4,18,235,277,0.857,155;5,24,315,369,0.857,200;6,32,448,520,0.857,265;7,40,636,734,0.857,340;8,48,905,1039,0.857,440;9,56,1255,1433,0.857,560;10,60,1508,1722,0.857,620|d\nshaman|하급치유의물결|1,20,142,164,0.429,105;2,28,210,238,0.429,145;3,36,285,323,0.429,185;4,44,401,451,0.429,235;5,52,574,642,0.429,305;6,60,775,865,0.429,380|d\nshaman|연쇄치유|1,40,233,269,0.714,260;2,46,312,358,0.714,315;3,54,458,522,0.714,405|f\nshaman|번개화살|1,1,15,17,0.429,15;2,8,28,32,0.571,30;3,14,48,56,0.714,45;4,20,68,78,0.714,60;5,26,102,116,0.714,85;6,32,139,157,0.714,110;7,38,183,205,0.714,135;8,44,226,254,0.714,160;9,50,278,312,0.714,190;10,56,334,372,0.714,220|d\nshaman|대지충격|1,4,19,21,0.386,30;2,8,35,37,0.386,50;3,14,65,69,0.386,85;4,24,126,134,0.386,145;5,36,235,249,0.386,240;6,48,372,394,0.386,345;7,60,517,545,0.386,450|d\nmage|얼음화살|1,4,18,20,0.407,25;2,8,27,31,0.489,35;3,14,43,49,0.597,50;4,20,66,74,0.706,65;5,26,99,109,0.814,100;6,32,128,140,0.814,130;7,38,173,189,0.814,160;8,44,234,254,0.814,195;9,50,295,321,0.814,225;10,56,371,401,0.814,260;11,60,457,493,0.814,290|d\nmage|화염작렬|1,6,24,32,0.429,40;2,14,52,64,0.429,75;3,22,90,110,0.429,115;4,30,148,178,0.429,165;5,38,215,257,0.429,220;6,46,303,359,0.429,280;7,54,402,474,0.429,340|d\nwarlock|어둠의화살|1,1,11,15,0.486,25;2,6,20,26,0.629,40;3,12,37,43,0.8,70;4,20,54,62,0.857,110;5,28,73,83,0.857,160;6,36,95,107,0.857,210;7,44,133,149,0.857,265;8,52,180,202,0.857,315;9,60,237,265,0.857,370;10,60,253,283,0.857,380|d\nwarlock|부패|1,4,40,40,0.8,35,12;2,14,65,65,1,55,15;3,24,132,132,1.2,100,18;4,34,168,168,1.2,160,18;5,44,240,240,1.2,225,18;6,54,342,342,1.2,290,18;7,60,438,438,1.2,340,18|t";
const GC_SP=(()=>{const M={};GC_SPR_TXT.split('\n').forEach(l=>{if(!l)return;const [c,n,R,u]=l.split('|');(M[c]=M[c]||[]).push({n,u,R:R.split(';').map(x=>{const v=x.split(',').map(Number);return {rk:v[0],lv:v[1],lo:v[2],hi:v[3],co:v[4],mana:v[5],dur:v[6]||0}})})});return M})();
/* 주문 뜻: [계열(h 치유·a 보호막·그 밖 피해 계열), 틱 간격 초, 대상 수, 한글 이름] */
const GC_SPM={'하급치유':['h',0,1,'하급 치유'],'소생':['h',3,1,'소생'],'치유':['h',0,1,'치유'],'순간치유':['h',0,1,'순간 치유'],'치유의기원':['h',0,5,'치유의 기원'],'상급치유':['h',0,1,'상급 치유'],'신의권능:보호막':['a',0,1,'신의 권능: 보호막'],
  '성스러운일격':['holy',0,1,'성스러운 일격'],'어둠의권능:고통':['shadow',3,1,'어둠의 권능: 고통'],'정신분열':['shadow',0,1,'정신 분열'],'치유의손길':['h',0,1,'치유의 손길'],'회복':['h',3,1,'회복'],'평온':['h',2,5,'평온'],
  '천벌':['nature',0,1,'천벌'],'별빛화살':['arcane',0,1,'별빛 화살'],'성스러운빛':['h',0,1,'성스러운 빛'],'빛의섬광':['h',0,1,'빛의 섬광'],'퇴마술':['holy',0,1,'퇴마술'],'치유의물결':['h',0,1,'치유의 물결'],'하급치유의물결':['h',0,1,'하급 치유의 물결'],
  '연쇄치유':['h',0,3,'연쇄 치유'],'번개화살':['nature',0,1,'번개 화살'],'대지충격':['nature',0,1,'대지 충격'],'얼음화살':['frost',0,1,'얼음 화살'],'화염작렬':['fire',0,1,'화염 작렬'],'어둠의화살':['shadow',0,1,'어둠의 화살'],'부패':['shadow',3,1,'부패']};
const GC_SCH={holy:'신성',shadow:'암흑',nature:'자연',arcane:'비전',frost:'냉기',fire:'화염'};
/* 특성 하나에 % 하나인 치유 특성만 (점수 r/최대 × 최대 값). 영혼의 길잡이처럼 정신력에 따라 바뀌는 것은 안 넣음 */
const GC_HT={priest:[['holy-spiritual-healing',3,.10,null]],paladin:[['holy-healing-light',3,.12,['성스러운빛','빛의섬광']]],shaman:[['restoration-purification',5,.10,null]],druid:[['restoration-gift-of-nature',5,.10,null]]};
const GC_SHT={priest:[['discipline-improved-power-word-shield',3,.20]]};
/* 쌍수 무기 전문화(보조 무기 공격력) — 앱 특성 글: 도적 2점 50% · 전사 5점 25% */
const GC_DWS={rogue:['combat-dual-wield-specialization',2,.5],warrior:['fury-dual-wield-specialization',5,.25]};
/* 힘·민첩 → 전투력 (시트 「방어구와 전투력」): [힘→AP, 민첩→AP, 민첩→원거리 AP]. 전사·도적 민첩→원거리 2는 클래식(1)과 달라 미확인 */
const GC_APK={warrior:[2,0,2],paladin:[2,0,0],hunter:[1,1,2],rogue:[1,1,2],priest:[1,0,0],shaman:[2,0,0],mage:[1,0,0],warlock:[1,0,0],druid:[2,0,0],'druid/feral-cat':[2,1,0]};
const GC_RAPU=new Set(['warrior','rogue']);
/* 무기 기술 (시트 「스킬 공식」). R = [[습득 레벨(클래식 기준 어림), 등급, 상수]] — 내 레벨에 맞는 등급이 없으면 상수 빼고 무기 몫만
   h: mh 주 · oh 보조 · both 양손 각각 · ra 원거리 · form 변신 · n: 정규화 · k: 무기 배율 · v: 검증 */
const GC_SK={
  rogue:[{id:'ss',n:'사악한 일격',h:'mh',n1:1,k:1,R:[[54,8,68]],v:'f',f:'무기 W + 전투력/14 × 정규화 속도 + 등급 상수'},
    {id:'bs',n:'기습',h:'mh',n1:1,k:1.5,R:[[52,8,140],[60,9,150]],req:'mhd',v:'u',f:'1.5 × (W + 전투력/14 × 1.7) + 상수',note:'후방 필요 · 상수에도 ×1.5가 붙는지(클래식 툴팁은 붙은 값) 미확인',alt:1.5},
    {id:'shank',n:'Shank',h:'oh',n1:1,k:.5,R:[],req:'ohw',v:'u',f:'0.5 × (보조 W + 전투력/14 × 정규화 속도)',note:'보조 평타 감소(×0.5·쌍수 전문화)가 겹치는지 미확인 → 두 값',ohx:1},
    {id:'mut',n:'절단',h:'both',n1:1,k:.9,R:[],req:'2d',v:'u',f:'손마다 0.9 × (W + 전투력/14 × 1.7) + 상수',note:'등급 상수 미확인 → 무기 몫만 · 중독 대상 ×1.2 별도'}],
  warrior:[{id:'ms',n:'필사의 일격',h:'mh',n1:1,k:1,R:[[40,1,85],[48,2,110],[54,3,135],[60,4,160]],spec:['arms'],v:'f',f:'무기 W + 전투력/14 × 정규화 속도 + 등급 상수',note:'정규화는 클래식식 추정'},
    {id:'hs',n:'영웅의 일격',h:'mh',n1:0,k:1,R:[[60,9,157]],repl:1,v:'f',f:'다음 주 평타 + 157 (대체된 평타만 빠짐)'},
    {id:'ww',n:'소용돌이 (대상 1)',h:'both',n1:1,k:1,R:[],v:'f',f:'주 타격 + 보조 타격 (각각 정규화)',note:'최대 4대상 · 보조 무기 없으면 보조 0'}],
  paladin:[{id:'soc',n:'지휘의 문장 (발동 1회)',h:'mh',n1:0,k:.7,R:[],spec:['retribution','protection'],v:'f',f:'0.7 × (W + 전투력/14 × 속도) · 신성',note:'발동 확률(분당 횟수) 미확인 → 발동 1회 값만'}],
  shaman:[{id:'sts',n:'폭풍의 일격',h:'mh',n1:1,k:1,R:[],spec:['enhancement'],v:'f',f:'1.0 × (W + 전투력/14 × 정규화 속도)',note:'예전 150%·6초는 안 씀(시트 22)'}],
  hunter:[{id:'auto',n:'자동 사격 1회',h:'ra',n1:0,k:1,R:[],v:'f',f:'W + (탄약 DPS + 원거리 전투력/14) × 속도'},
    {id:'aim',n:'조준 사격',h:'ra',n1:1,k:1,R:[[60,6,350]],spec:['marksmanship'],v:'f',f:'W + (탄약 DPS + 원거리 전투력/14) × 2.8 + 350',note:'정규화·탄약 몫은 클래식식 추정 · 빌드 변경 전 +166 안 씀'}],
  druid:[{id:'cat',n:'표범 1회 무기 몫',h:'form',k:1,R:[],spec:['feral-cat'],v:'f',f:'무기 DPS × 1.0',note:'무기 기여분만 · 전투력·형태 평타는 따로'},
    {id:'bear',n:'곰 1회 무기 몫',h:'form',k:2.5,R:[],spec:['feral-bear'],v:'f',f:'무기 DPS × 2.5',note:'무기 기여분만'}]};

/* --- 계산 (앱과 상관없는 순수 식 · 시트 공식 그대로) --- */
const GCX={
  /* 무기 자체: 최소·최대·기본 속도. 하나라도 없거나 속도≤0·최대<최소면 null(계산 불가 — 0으로 바꾸지 않음) */
  wpn(lo,hi,spd){if(!(lo>=0)||!(hi>=lo)||!(spd>0))return null;const W=(lo+hi)/2;return {lo,hi,spd,W,dps:W/spd}},
  /* 손별 평타 1회: (무기 + 전투력/14 × 기본 속도) × 손 배율 */
  white(w,ap,m){if(!w||ap==null)return null;m=m==null?1:m;const b=ap/14*w.spd;const lo=(w.lo+b)*m,hi=(w.hi+b)*m;return {lo,hi,avg:(lo+hi)/2,dps:(lo+hi)/2/w.spd}},
  /* 기술 1회: (무기 + 전투력/14 × 정규화 속도) × 배율 + 상수 — 정규화는 전투력 몫에만 */
  norm(w,ap,ns,k,add){if(!w||ap==null)return null;k=k==null?1:k;add=add||0;const b=ap/14*ns;return {lo:(w.lo+b)*k+add,hi:(w.hi+b)*k+add,avg:(w.W+b)*k+add}},
  /* 원거리: 무기 평균 + (탄약 DPS + 원거리 전투력/14) × 속도 + 조준경 */
  ranged(w,rap,ammo,scope,ns){if(!w||rap==null)return null;const s=ns||w.spd;return {avg:w.W+((ammo||0)+rap/14)*s+(scope||0)}},
  heal(lo,hi,H,co,m){m=m==null?1:m;return {lo:(lo+H*co)*m,hi:(hi+H*co)*m,avg:((lo+hi)/2+H*co)*m}},
  /* 유효힐(1회): 극대 전후 결과마다 min(치유, 착탄 직전 결손) 후 확률 가중. 결손 모르면 null */
  eff(h,d,pc,cm){if(d==null||!(d>=0))return null;pc=pc||0;cm=cm||1.5;return (1-pc)*Math.min(h,d)+pc*Math.min(h*cm,d)},
  /* 연쇄: 다음 대상 = 직전 원시량(오버힐 빼기 전) × 감쇠 */
  chain(h1,dec,ds){let s=0,h=h1;ds.forEach(d=>{s+=Math.min(h,d);h*=dec});return s},
  /* 지속 치유: 전체 계수 한 번 · 틱마다 같은 몫 × 실제 틱 */
  hot(base,H,co,ticks,act){return (base+H*co)/ticks*act},
  /* 물리 피해 감소율 (클래식식). 시트는 400+85×L — 공격자 60 이상은 클래식에서 400+85×(L+4.5×(L−59)) → sheet=1이면 시트식 */
  dr(ar,L,sheet){const k=(sheet||L<60)?400+85*L:400+85*(L+4.5*(L-59));return Math.min(.75,ar/(ar+k))},
  /* 시도 1회 기대: 평타는 한 번 굴림(빗나감·회피·치명타·일반), 기술·주문은 적중 뒤 치명타 */
  attempt(dmg,p,two){const ms=Math.max(0,Math.min(1,(p.miss||0)+(p.dodge||0)));const cm=p.cm||2;if(two)return dmg*(1-ms)*(1+(p.crit||0)*(cm-1));const c=Math.min(p.crit||0,1-ms);return dmg*((1-ms-c)+c*cm)},
  rate(x,sec){return sec>0&&x!=null?x/sec:null}};

/* --- 엑셀 기본값 재현 (시트 셀 = 기대값) --- */
function gcSelf(){const X=GCX;const R=[];const t=(sh,cell,nm,exp,got)=>R.push({sh,cell,nm,exp,got,ok:got!=null&&Math.abs(got-exp)<1e-6*Math.max(1,Math.abs(exp))+1e-9});
  /* 무기 원자료 예제: 주 100~180/2.8, 보조 50~90/1.4, 전투력 280, 보조 0.75, 정규화 2.4, 사악한 일격 +68 */
  {const m=X.wpn(100,180,2.8),o=X.wpn(50,90,1.4);const wm=X.white(m,280,1),wo=X.white(o,280,.75);const ss=X.norm(m,280,2.4,1,68);
   t('무기 원자료 예제','B12','주 자체 평균',140,m.W);t('무기 원자료 예제','C12','보조 자체 평균',70,o.W);t('무기 원자료 예제','B13','주 자체 DPS',50,m.dps);t('무기 원자료 예제','C13','보조 자체 DPS',50,o.dps);
   t('무기 원자료 예제','B14','주 평타 최소',156,wm.lo);t('무기 원자료 예제','C14','보조 평타 최소',58.5,wo.lo);t('무기 원자료 예제','B15','주 평타 최대',236,wm.hi);t('무기 원자료 예제','C15','보조 평타 최대',88.5,wo.hi);
   t('무기 원자료 예제','B16','주 평타 평균',196,wm.avg);t('무기 원자료 예제','C16','보조 평타 평균',73.5,wo.avg);t('무기 원자료 예제','B17','주 평타 DPS',70,wm.dps);t('무기 원자료 예제','C17','보조 평타 DPS',52.5,wo.dps);
   t('무기 원자료 예제','B18','합산 평타 DPS',122.5,wm.dps+wo.dps);t('무기 원자료 예제','B19','사악한 일격 최소',216,ss.lo);t('무기 원자료 예제','B20','사악한 일격 최대',296,ss.hi);t('무기 원자료 예제','B21','사악한 일격 평균',256,ss.avg);
   t('무기 원자료 예제','B11','속도 0 → 계산 불가',1,X.wpn(100,180,0)===null&&X.wpn(100,90,2)===null?1:0)}
  /* 계산 검증 K열 */
  {const dw=(W1,s1,W2,s2,ap,f)=>{const m={lo:W1,hi:W1,spd:s1,W:W1},o={lo:W2,hi:W2,spd:s2,W:W2};return X.white(m,ap,1).dps+X.white(o,ap,f).dps};
   t('계산 검증','K4','도적 쌍수 평타 DPS (전문화 2/2)',122.5,dw(140,2.8,70,1.4,280,.5*(1+.25*2)));
   t('계산 검증','K5','전사 쌍수 평타 DPS (전문화 5/5)',113.75,dw(140,2.8,70,1.4,280,.5*(1+.05*5)));
   t('계산 검증','K6','사악한 일격 8 (도검)',256,X.norm({lo:140,hi:140,W:140,spd:2.8},280,2.4,1,68).avg);
   t('계산 검증','K7','사악한 일격 8 (단검)',172,X.norm({lo:70,hi:70,W:70,spd:1.4},280,1.7,1,68).avg);
   t('계산 검증','K8','자동 사격 1회',180,X.ranged({W:90,spd:3},280,10,0).avg);
   t('계산 검증','K9','순간 치유 증가 (한손+보조 vs 지팡이)',4.29,(18+22-30)*.429);t('계산 검증','K10','상급 치유 증가',8.57,(18+22-30)*.857);t('계산 검증','K11','보호막 증가',1,(18+22-30)*.1);
   t('계산 검증','K12','표범 무기 몫',40,40*1);t('계산 검증','K13','곰 무기 몫',100,40*2.5);t('계산 검증','K14','마무리 일격 5 (분노 35)',900,35<15?null:600+(35-15)*15);
   t('계산 검증','K15','성스러운 빛 증가',14.28,20*.714);t('계산 검증','K16','얼음 화살 증가',16.28,20*.814);t('계산 검증','K17','어둠의 화살 증가',17.14,20*.857);t('계산 검증','K18','하급 치유의 물결 증가',8.58,20*.429)}
  /* 방어구 계산 검증 I열 */
  {t('방어구 계산 검증','I4','전사 전투력 증가',28,10*2+8);t('방어구 계산 검증','I5','주 무기 평타 1회 증가',5.6,28*2.8/14);t('방어구 계산 검증','I6','사냥꾼 원거리 전투력 증가',20,10*2);
   t('방어구 계산 검증','I7','상급 치유 증가 (13346 치유 40)',34.28,40*.857);t('방어구 계산 검증','I8','보호막 증가',4,40*.1);t('방어구 계산 검증','I9','실제 유효 HPS',16.666666666666668,X.rate(X.eff(300,250)*4,60));
   t('방어구 계산 검증','I10','습지 조건 주문 보너스',30,15*(1+1));t('방어구 계산 검증','I11','흡혈 기대 원시 DPS',13.5,X.rate(100*.03*270,60));t('방어구 계산 검증','I12','광역 원시 DPS 합',11.5,X.rate(100*.02*115*3,60));
   t('방어구 계산 검증','I13','세트 기대 기력',54,3>=3?100*.03*18:0);t('방어구 계산 검증','I14','기존 물리 피해 감소율 (시트식)',0.35294117647058826,X.dr(3000,60,1));t('방어구 계산 검증','I15','후보 물리 피해 감소율 (시트식)',0.3888888888888889,X.dr(3500,60,1));
   t('방어구 계산 검증','I16','받는 물리 피해 감소 (시트식)',0.05555555555555555,1-(1-X.dr(3500,60,1))/(1-X.dr(3000,60,1)));t('방어구 계산 검증','I17','방어도 변화',220,200+10*2);t('방어구 계산 검증','I18','최대 마나 변화',120,8*15);t('방어구 계산 검증','I19','사용 효과 활성 초',10,Math.max(0,Math.min(50-40,20)))}
  /* 힐 장비 비교 (양손 지팡이 → 한손 둔기 + 보주) */
  {const H=[70+30+0,70+18+22],S=[40+10+0,40+9+6];const n=H.map(h=>X.heal(1853,2067,h,.857).avg);const e=n.map(h=>X.eff(h,2200,.2,1.5));const sh=H.map(h=>928+h*.1);const ab=sh.map(v=>Math.min(v,600));const at=S.map(s=>100+s*.714);
   t('힐 장비 비교','B11','A 총 치유량',100,H[0]);t('힐 장비 비교','C11','B 총 치유량',110,H[1]);t('힐 장비 비교','B12','A 총 주문력',50,S[0]);t('힐 장비 비교','C12','B 총 주문력',55,S[1]);
   t('힐 장비 비교','B15','A 상급 치유 5 일반',2045.7,n[0]);t('힐 장비 비교','C15','B 상급 치유 5 일반',2054.27,n[1]);t('힐 장비 비교','B19','A 시전당 유효힐',2076.5600000000004,e[0]);t('힐 장비 비교','C19','B 시전당 유효힐',2083.416,e[1]);
   t('힐 장비 비교','B22','A 유효 HPS',415.31200000000007,X.rate(e[0]*6,30));t('힐 장비 비교','C22','B 유효 HPS',416.68320000000006,X.rate(e[1]*6,30));t('힐 장비 비교','B24','A 유효 HPM',2.9247323943661976,e[0]/710);t('힐 장비 비교','C24','B 유효 HPM',2.9343887323943663,e[1]/710);
   t('힐 장비 비교','B26','A 보호막 생성',938,sh[0]);t('힐 장비 비교','C26','B 보호막 생성',939,sh[1]);t('힐 장비 비교','D28','실제 흡수 차이 (적격 600)',0,ab[1]-ab[0]);t('힐 장비 비교','B31','A 공격 주문',135.7,at[0]);t('힐 장비 비교','C31','B 공격 주문',139.26999999999998,at[1]);
   t('힐 장비 비교','B22*','0초 전투 → 공란',1,X.rate(e[0]*6,0)===null?1:0)}
  /* 딜 장비 비교 (도적 주·보조 바꾸기) */
  {const A={m:X.wpn(100,180,2.8),o:X.wpn(50,90,1.4)},B={m:X.wpn(50,90,1.4),o:X.wpn(100,180,2.8)};const ap=280;
   const f=(S,ns,nm,no)=>{const wm=X.white(S.m,ap,1),wo=X.white(S.o,ap,.75),ss=X.norm(S.m,ap,ns,1,68);return {wm,wo,ss,dps:wm.dps+wo.dps,tot:X.rate(wm.avg*nm+wo.avg*no+ss.avg*5,28)}};const a=f(A,2.4,10,20),b=f(B,1.7,20,10);
   t('딜 장비 비교','B14','A 주 평타',196,a.wm.avg);t('딜 장비 비교','C14','B 주 평타',98,b.wm.avg);t('딜 장비 비교','B15','A 보조 평타',73.5,a.wo.avg);t('딜 장비 비교','C15','B 보조 평타',147,b.wo.avg);
   t('딜 장비 비교','D16','양손 평타 DPS 차이',0,b.dps-a.dps);t('딜 장비 비교','B17','A 사악한 일격 8',256,a.ss.avg);t('딜 장비 비교','C17','B 사악한 일격 8',172,b.ss.avg);t('딜 장비 비교','B22','A 원시 합산 DPS',168.21428571428572,a.tot);t('딜 장비 비교','C22','B 원시 합산 DPS',153.21428571428572,b.tot);t('딜 장비 비교','D22','합산 DPS 차이',-15,b.tot-a.tot)}
  /* 치유 이벤트 검증 I열 */
  {t('치유 이벤트 검증','I4','지속 치유 일부 틱',420,X.hot(600,100,1,5,3));t('치유 이벤트 검증','I5','연쇄 대상별 유효힐',800,X.chain(600,.5,[400,500,100]));t('치유 이벤트 검증','I6','극대 오버힐',102,X.eff(100,110,.2,1.5));
   t('치유 이벤트 검증','I7','흡수 미소비',0,Math.min(940,0));t('치유 이벤트 검증','I8','전체 오버힐',0,X.eff(1000,0));t('치유 이벤트 검증','I9','광역 3대상',750,[100,250,500].reduce((s,d)=>s+Math.min(400,d),0));
   t('치유 이벤트 검증','I10','평타 대체',4570,(30-10)*100+10*(100+157));t('치유 이벤트 검증','I11','주문 시도 1회',101.25,X.attempt(100,{miss:.1,crit:.25,cm:1.5},1));t('치유 이벤트 검증','I12','발동 DPS',6,X.rate(60*.05*120,60));t('치유 이벤트 검증','I13','독립 피해 감소',180,250*(1-.2)*(1-.1))}
  return R}

/* --- 앱 연결 --- */
const GC_EQS=['head','neck','shoulder','back','chest','wrist','hands','waist','legs','feet','ring1','ring2','trink1','trink2','main','off','ranged'];
/* 칸 종류: 주(양손·한손·주 전용) · 보조(공격용 무기·방패·보조장비) · 원거리(활·총·석궁·투척·마법봉·성물) */
function gcKind(it,slot){if(!it)return '';const cs=it.cs||'';if(slot==='main')return it.sl==='2h'?'2h':'1h';
  if(slot==='off')return cs==='4.6'?'shield':it.sl==='ho'||!/^2\./.test(cs)?'held':'weapon';
  if(slot==='ranged')return cs==='2.19'?'wand':cs==='2.16'?'thrown':/^4\.(7|8|9)$/.test(cs)?'relic':/^2\.(2|3|18)$/.test(cs)?'gun':'other';return 'armor'}
const GC_KO={'2h':'양손','1h':'한손',shield:'방패',held:'보조장비',weapon:'공격용 보조 무기',wand:'마법봉',thrown:'투척',relic:'성물',gun:'원거리 무기'};
function gcNs(it){const b=+String(it.cs||'').split('.')[1];if(b===15)return 1.7;if([1,5,6,8,10].includes(b))return 3.3;if([2,3,18,16].includes(b))return 2.8;return 2.4}
function gcDmg(it){if(!it)return null;const d=GC_WD.get(it.id);if(!d)return null;const w=GCX.wpn(d.lo,d.hi,d.spd);if(w)w.src=d.src;return w}
/* 게임에서 낄 수 있나 (앱 추천 규칙 말고 게임 규칙만): 칸 종류 · 직업·숙련 · 쌍수 레벨 · 방패 */
function gcCanWear(c,it,slot){const S=SLOTS.find(s=>s[0]===slot);if(!it||!S||!S[2].includes(it.sl))return '칸이 안 맞아요';if(!usable(it,c))return '이 직업은 못 껴요';
  if(slot==='off'){if(it.cs==='4.6')return SHIELD.has(c.cls)?'':'방패를 못 껴요';if(/^2\./.test(it.cs||'')&&(it.sl==='1h'||it.sl==='oh'))return DW.has(c.cls)&&DWLV[c.cls]<=(c.lv||1)?'':(DW.has(c.cls)?'쌍수는 '+DWLV[c.cls]+'레벨부터':'쌍수를 못 해요')}
  return ''}
/* 세트 A(지금)에 후보를 끼워 세트 B — 양손이면 주·보조 둘 다 빠짐 · 양손 위에 보조를 끼면 양손이 빠짐 · 원거리·성물은 그대로 */
function gcSwap(eq,slot,id){const B=Object.assign({},eq);const it=IT.get(+id);const N=[];if(!it)return {B,N};
  if(slot==='main'){B.main=it.id;if(it.sl==='2h'&&B.off){delete B.off;N.push('양손 무기라 보조 칸이 빠져요')}}
  else if(slot==='off'){const m=B.main&&IT.get(B.main);B.off=it.id;if(m&&m.sl==='2h'){delete B.main;N.push('보조를 끼면 양손 무기가 빠져요')}}
  else B[slot]=it.id;return {B,N}}
/* 세트 B 조작: 주·보조 바꾸기(swap) · 보조 빼기(nooff) */
function gcOp(c,B,op){const N=[];if(op==='nooff'){if(B.off){delete B.off;N.push('보조 칸을 비웠어요')}return N}
  if(op==='swap'){const m=B.main&&IT.get(B.main),o=B.off&&IT.get(B.off);const e1=m?gcCanWear(c,m,'off'):'',e2=o?gcCanWear(c,o,'main'):'';
    if(!m&&!o)return ['바꿀 무기가 없어요'];if(m&&m.sl==='2h')return ['양손 무기는 보조 칸에 못 껴요'];if(e1)return ['주·보조 못 바꿔요: 주 무기 — '+e1];if(e2)return ['주·보조 못 바꿔요: 보조 — '+e2];
    if(o)B.main=o.id;else delete B.main;if(m)B.off=m.id;else delete B.off;N.push('주·보조를 바꿨어요')}return N}
function gcItems(c,eq){const S={};GC_EQS.forEach(s=>{const id=eq[s];if(!id)return;S[s]=(c.eq&&c.eq[s]===id)?eqIt(c,s):IT.get(id)});return S}
/* 모든 칸 능력치 100% 합산 (보조 무기·방패·보조장비 포함). 방어도는 게임 툴팁 방어도(bar) → 어림(bare) → armor 순 */
function gcSum(S){const T={};for(const s in S){const it=S[s];if(!it)continue;for(const k in it.st){if(k==='dps'||k==='bar'||k==='bare'||k==='armor')continue;let v=it.st[k];
  /* 원거리 무기에 붙은 전투력은 원거리 전용 (sc와 같은 규칙) */if(k==='ap'&&s==='ranged'&&/^2\.(2|3|18|16)$/.test(it.cs||'')){T.rap=(T.rap||0)+v;continue}T[k]=(T[k]||0)+v}
  const ar=it.st.bar!=null?it.st.bar:it.st.bare!=null?it.st.bare:(it.st.armor||0);if(ar){T.armor=(T.armor||0)+ar;if(it.st.bar==null&&it.st.bare!=null)T._are=1}}return T}
function gcAPK(c){return GC_APK[c.cls+'/'+c.spec]||GC_APK[c.cls]||[1,0,0]}
function gcTal(c,key,mx){const R=typeof talR==='function'?talR(c,c.lv||60):{};return Math.min(R[key]||0,mx)}
function gcOffM(c){const d=GC_DWS[c.cls];if(!d)return {m:.5,t:'0.5'};const r=gcTal(c,d[0],d[1]);const m=.5*(1+d[2]*r/d[1]);return {m,t:'0.5'+(r?' × (1 + '+Math.round(d[2]*r/d[1]*100)+'% 쌍수 전문화 '+r+'/'+d[1]+')':'')}}
function gcIn(c){return c.gcIn||{}}
/* 천 단위 쉼표·띄어쓰기는 빼고 읽음(예전에 저장된 "1,500"도) — 예전엔 쉼표가 있으면 null(「장비 몫만」) */
const gcNum=v=>{if(v==null)return null;const s=String(v).replace(/[,\s]/g,'');return s===''||!isFinite(+s)?null:+s};
/* 역할: 힐 · 주문 딜 · 근접·원거리 · 탱커 */
function gcRole(c){const r=ROLE[c.cls+'/'+c.spec]||'';const g=typeof gmEff==='function'?gmEff(c):'';if(r==='치유'&&g!=='solo')return 'heal';if(r==='원거리 딜'&&c.cls!=='hunter')return 'cast';if(r==='탱커')return 'tank';return 'phys'}
/* 쓸 수 있는 주문 (내 레벨 최고 등급) */
function gcSpells(c,kind){const L=c.lv||1;return (GC_SP[c.cls]||[]).map(s=>{const m=GC_SPM[s.n]||['h',0,1,s.n];const R=s.R.filter(r=>r.lv<=L);if(!R.length)return null;return {s,m,R,r:R[R.length-1]}}).filter(x=>x&&(kind==='heal'?/^[ha]$/.test(x.m[0]):!/^[ha]$/.test(x.m[0])))}
function gcSkills(c){return (GC_SK[c.cls]||[]).filter(k=>!k.spec||k.spec.includes(c.spec))}

/* 한 세트(A 또는 B) 계산 */
function gcSide(c,eq,base,I){const S=gcItems(c,eq);const T=gcSum(S);const K=gcAPK(c);
  const fAP=gcFormAP(c,S);const gAP=(T.str||0)*K[0]+(T.agi||0)*K[1]+(T.ap||0)+fAP,gRAP=(T.agi||0)*K[2]+(T.ap||0)+(T.rap||0);
  const o={S,T,gAP,gRAP,fAP,hand:{}};
  ['main','off','ranged'].forEach(s=>{const it=S[s];o.hand[s]={it,kind:gcKind(it,s),w:it&&/^2\./.test(it.cs||'')?gcDmg(it):null,isW:!!(it&&/^2\./.test(it.cs||''))}});
  /* 캐릭터창 값이 있으면 A = 캐릭터창, B = 캐릭터창 + (B 장비 − A 장비) 순차이만 */
  const add=(k,g)=>{const v=gcNum(I[k]);if(v==null)return g;return base?v+(g-base[k+'G']):v};
  o.apG=gAP;o.rapG=gRAP;o.ap=add('ap',gAP);o.rap=add('rap',gRAP);
  o.healG=T.heal||0;o.heal=add('heal',o.healG);
  o.armG=(T.armor||0)+(T.agi||0)*2;o.arm=add('arm',o.armG);
  o.critG=T.crit||0;o.hitG=T.hit||0;o.scritG=T.scrit||0;o.shitG=T.shit||0;
  return o}
function gcSP(o,sch,I,base){const g=(o.T.sp||0)+(o.T[sch]||0);const v=gcNum(I.sp);return {g,v:v==null?g:(base?v+(g-gcSPg(base,sch)):v)}}
function gcSPg(o,sch){return (o.T.sp||0)+(o.T[sch]||0)}
/* 특정 주문 치명·극대 (툴팁 전용 칸) — 그 주문일 때만 */
function gcSkc(o,cls,n){const T=o.T;let x=0;if((cls==='priest'||cls==='paladin')&&/치유|성스러운|빛|퇴마|기원|소생/.test(n))x+=T.hcrit||0;if(/치유의물결/.test(n))x+=T.kchw||0;if(n==='하급치유의물결')x+=T.kclhw||0;if(n==='빛의섬광')x+=T.kcfol||0;if(/천벌|별빛/.test(n))x+=T.kcws||0;if(n==='번개화살')x+=T.kclb||0;return x}

/* 비교 본체: A = 지금 장비, B = 후보 (+ 조작) → 줄 목록 */
function gcEval(c,eqA,eqB,opt){opt=opt||{};const I=Object.assign({},gcIn(c),opt.in||{});const role=opt.role||gcRole(c);
  const A=gcSide(c,eqA,null,I);const Ab={apG:A.apG,rapG:A.rapG,healG:A.healG,armG:A.armG};const B=gcSide(c,eqB,Ab,I);
  const rows=[];const R=(k,a,b,o)=>{o=o||{};rows.push(Object.assign({k,a,b,d:(a!=null&&b!=null&&typeof a==='number'&&typeof b==='number')?b-a:null},o))};
  const cs=gcNum(I.crit),ms=gcNum(I.miss),dg=gcNum(I.dodge),sec=gcNum(I.sec),nUse=gcNum(I.n);
  const apT=gcNum(I.ap)!=null?'캐릭터창 '+gcNum(I.ap)+' + 순차이':'장비 몫만 (캐릭터창 전투력 넣으면 전체)';
  const res={rows,A,B,role,notes:[],eff:[],sk:null,I};
  /* 무기 줄 (근접·원거리·탱커) */
  if(role!=='heal'&&role!=='cast'||opt.allW){
    const off=gcOffM(c);
    const wRow=(nm,s)=>{const ha=A.hand[s],hb=B.hand[s];if(!ha.isW&&!hb.isW)return;const t=h=>!h.it?'비어 있음':!h.isW?GC_KO[h.kind]||'':!h.w?'자료 없음':Math.round(h.w.lo)+'~'+Math.round(h.w.hi)+' · '+h.w.spd+'초';
      const v=h=>!h.it||!h.isW?0:h.w?h.w.W:null;const src=[ha,hb].filter(h=>h.w).map(h=>h.w.src==='a'?'게임 툴팁':h.w.src==='h'?'Wowhead':'wowf.io').filter((x,i,a)=>a.indexOf(x)===i).join('·');
      R(nm+' 자체 W',v(ha),v(hb),{f:'(최소+최대)/2 · '+t(ha)+' → '+t(hb),vt:[ha,hb].some(h=>h.isW&&!h.w)?'x':'g',src,u:'회'})};
    if(c.cls!=='hunter'||A.hand.main.isW||B.hand.main.isW){wRow('주무기','main');wRow('보조','off')}
    if(c.cls==='hunter'||A.hand.ranged.isW||B.hand.ranged.isW)wRow('원거리','ranged');
    /* 평타 1회 · DPS */
    const wh=(o,s,m)=>{const h=o.hand[s];if(!h.it||!h.isW||s==='off'&&h.kind!=='weapon')return {z:1};if(!h.w)return {x:1};if(s==='ranged'){const ammo=gcNum(I.ammo)||0;return h.kind==='wand'?{v:{avg:h.w.W,dps:h.w.dps}}:{v:Object.assign(GCX.ranged(h.w,o.rap,h.kind==='gun'?ammo:0,0),{dps:GCX.ranged(h.w,o.rap,h.kind==='gun'?ammo:0,0).avg/h.w.spd})}}return {v:GCX.white(h.w,o.ap,m)}};
    const melee=c.cls!=='hunter'&&!/^feral/.test(c.spec||'');
    if(melee){const am=wh(A,'main',1),bm=wh(B,'main',1),ao=wh(A,'off',off.m),bo=wh(B,'off',off.m);const val=x=>x.z?0:x.x?null:x.v.avg;const dv=x=>x.z?0:x.x?null:x.v.dps;
      R('주무기 평타 1회',val(am),val(bm),{f:'(W + 전투력/14 × 기본 속도) × 1',vt:am.x||bm.x?'x':'f',u:'회'});
      if(DW.has(c.cls)||ao.v||bo.v)R('보조 평타 1회',val(ao),val(bo),{f:'(W + 전투력/14 × 속도) × '+off.t+' — 보조 감소는 공격에만',vt:ao.x||bo.x?'x':ao.z&&bo.z?'z':'f',zt:ao.z&&bo.z?'보조 무기 없음 → 0':'',u:'회'});
      const sa=dv(am)!=null&&dv(ao)!=null?dv(am)+dv(ao):null,sb=dv(bm)!=null&&dv(bo)!=null?dv(bm)+dv(bo):null;R('평타 DPS (일반 적중)',sa,sb,{f:'손마다 평타 1회 ÷ 실제 속도 · 가속·방어도·빗나감·극대 전',vt:sa==null||sb==null?'x':'f',u:'초',main:1});
      /* 시도 1회 기대 (입력이 있을 때만) */
      if(cs!=null||ms!=null){const pa={miss:(ms||0)/100,dodge:(dg||0)/100,crit:(cs||0)/100,cm:2},pb={miss:Math.max(0,(ms||0)/100-(B.hitG-A.hitG)/100),dodge:(dg||0)/100,crit:(cs||0)/100+(B.critG-A.critG)/100,cm:2};
        const dwm=p=>Object.assign({},p,{miss:p.miss+.19});
        const dwa=!!(A.hand.off.isW&&A.hand.off.kind==='weapon'),dwb=!!(B.hand.off.isW&&B.hand.off.kind==='weapon');
        const ea=(am.v?GCX.attempt(am.v.avg,dwa?dwm(pa):pa)/A.hand.main.w.spd:am.z?0:null),eb=(bm.v?GCX.attempt(bm.v.avg,dwb?dwm(pb):pb)/B.hand.main.w.spd:bm.z?0:null);
        const eao=ao.v?GCX.attempt(ao.v.avg,dwm(pa))/A.hand.off.w.spd:ao.z?0:null,ebo=bo.v?GCX.attempt(bo.v.avg,dwm(pb))/B.hand.off.w.spd:bo.z?0:null;
        R('평타 DPS (시도 기대)',ea!=null&&eao!=null?ea+eao:null,eb!=null&&ebo!=null?eb+ebo:null,{f:'한 번 굴림: (1−빗나감−회피−치명) + 치명×2 · 쌍수 평타 빗나감 +19%p · B 치명·적중 = A + 장비 차이 · 빗나감 '+(ms||0)+'% 회피 '+(dg||0)+'% 치명 '+(cs||0)+'%',vt:'f',u:'초'})}}
    if(c.cls==='hunter'||A.hand.ranged.isW&&A.hand.ranged.kind!=='relic'){const ar=wh(A,'ranged'),br=wh(B,'ranged');if(!(ar.z&&br.z)){const v=x=>x.z?0:x.x?null:x.v.avg;
      R('원거리 1회',v(ar),v(br),{f:(A.hand.ranged.kind==='wand'||B.hand.ranged.kind==='wand')?'마법봉: W (전투력 안 붙음)':'W + (탄약 DPS '+(gcNum(I.ammo)||0)+' + 원거리 전투력/14) × 속도'+(gcNum(I.ammo)==null&&c.cls==='hunter'?' · 탄약 DPS 모름 → 0으로 둠':''),vt:ar.x||br.x?'x':gcNum(I.ammo)==null&&c.cls==='hunter'?'u':'f',u:'회',main:c.cls==='hunter'?1:0})}}
    /* 전투력 줄 */
    if(melee||/^feral/.test(c.spec||''))R('근접 전투력',A.ap,B.ap,{f:'힘×'+gcAPK(c)[0]+' + 민첩×'+gcAPK(c)[1]+' + 장비 전투력'+(A.fAP||B.fAP?' + 변신 전투력 '+A.fAP+'→'+B.fAP:'')+' · '+apT,vt:'f'});
    if(c.cls==='hunter')R('원거리 전투력',A.rap,B.rap,{f:'민첩×'+gcAPK(c)[2]+' + 전투력·원거리 전투력 · '+(gcNum(I.rap)!=null?'캐릭터창 + 순차이':'장비 몫만'),vt:GC_RAPU.has(c.cls)?'u':'f'});
    /* 기술 */
    const sks=gcSkills(c);const pick=sks.find(k=>k.id===(opt.sk||ui.gcsk))||sks[0];res.skl=sks;
    if(pick){res.sk=pick;const L=c.lv||1;const rk=pick.R.filter(r=>r[0]<=L).pop();const add=rk?rk[2]:0;
      const one=(o)=>{const H=o.hand;const need=pick.req;
        if(need==='mhd'&&!(H.main.it&&H.main.it.cs==='2.15'))return {na:'주 무기가 단검이 아니에요'};
        if(need==='ohw'&&!(H.off.isW&&H.off.kind==='weapon'))return {na:'보조 무기가 없어요'};
        if(need==='2d'&&!(H.main.it&&H.main.it.cs==='2.15'&&H.off.it&&H.off.it.cs==='2.15'))return {na:'양손 다 단검이어야 해요'};
        if(pick.h==='form'){const h=H.main;if(!h.it||!h.isW)return {z:1};if(!h.w)return {x:1};return {v:h.w.dps*pick.k}}
        if(pick.h==='ra'){const h=H.ranged;if(!h.isW||h.kind==='relic')return {na:'원거리 무기가 없어요'};if(!h.w)return {x:1};const ammo=h.kind==='gun'?(gcNum(I.ammo)||0):0;return {v:GCX.ranged(h.w,o.rap,ammo,0,pick.n1?2.8:0).avg+add}}
        if(pick.h==='both'){const m=H.main,f=H.off;if(!m.isW)return {na:'주 무기가 없어요'};if(!m.w||f.isW&&!f.w)return {x:1};const a1=GCX.norm(m.w,o.ap,pick.n1?gcNs(m.it):m.w.spd,pick.k,add).avg;
          const a2=f.isW&&f.kind==='weapon'?GCX.norm(f.w,o.ap,pick.n1?gcNs(f.it):f.w.spd,pick.k,pick.id==='mut'?add:0).avg*(pick.id==='ww'?gcOffM(c).m:1):0;return {v:a1+a2,p:[a1,a2]}}
        const h=pick.h==='oh'?H.off:H.main;if(!h.isW)return {na:pick.h==='oh'?'보조 무기가 없어요':'주 무기가 없어요'};if(!h.w)return {x:1};
        const v=GCX.norm(h.w,o.ap,pick.n1?gcNs(h.it):h.w.spd,pick.k,add).avg;const r={v};
        if(pick.ohx)r.alt=v*gcOffM(c).m;/* Shank: 보조 감소도 겹치면 */
        if(pick.alt&&add)r.alt=v+add*(pick.alt-1);/* 기습: 상수에도 ×1.5 */
        if(pick.repl){const wv=GCX.white(h.w,o.ap,1);r.net=v-wv.avg}return r};
      const a=one(A),b=one(B);const vv=x=>x.na||x.x?null:x.z?0:x.v;
      const nm=pick.n+(rk?' '+rk[1]+'등급':'');
      R(nm+' 1회',vv(a),vv(b),{f:pick.f+(rk?' (상수 '+rk[2]+')':pick.R.length?' · 내 레벨 등급 상수 모름 → 무기 몫만':''),vt:a.x||b.x?'x':pick.v,note:[a.na&&'A: '+a.na,b.na&&'B: '+b.na,pick.note].filter(Boolean).join(' · '),u:'회',main:1,sk:1});
      if(a.alt!=null||b.alt!=null)R('└ '+(pick.ohx?'보조 감소도 겹치면':'상수에도 ×1.5면'),a.alt,b.alt,{f:'미확인 경우의 값',vt:'u',u:'회'});
      if(pick.repl)R('└ 대체된 평타 뺀 순이득',a.net,b.net,{f:pick.n+' − 주 평타 1회',vt:'f',u:'회'});
      if(cs!=null||ms!=null){const pa={miss:(ms||0)/100,dodge:(dg||0)/100,crit:(cs||0)/100,cm:2},pb={miss:Math.max(0,(ms||0)/100-(B.hitG-A.hitG)/100),dodge:(dg||0)/100,crit:(cs||0)/100+(B.critG-A.critG)/100,cm:2};
        R('└ 시도 1회 기대',vv(a)!=null?GCX.attempt(vv(a),pa,1):null,vv(b)!=null?GCX.attempt(vv(b),pb,1):null,{f:'적중 뒤 치명: (1−빗나감−회피) × (1 + 치명 × (2−1))',vt:'f',u:'회'})}
      /* 전투 합계 (전투 초와 사용 수가 있을 때만) */
      if(melee){const tot=(o,x,dws)=>{if(!(sec>0)||nUse==null)return null;const m=o.hand.main,f=o.hand.off;if(m.isW&&!m.w||f.isW&&f.kind==='weapon'&&!f.w)return null;const xv=vv(x);if(xv==null)return null;
          const nm=m.w?sec/m.w.spd:0,no=f.isW&&f.kind==='weapon'?sec/f.w.spd:0;const wm=m.w?GCX.white(m.w,o.ap,1).avg:0,wo=no?GCX.white(f.w,o.ap,gcOffM(c).m).avg:0;
          const rep=pick.repl?Math.min(nUse,nm):0;return GCX.rate(wm*(nm-rep)+wo*no+xv*nUse,sec)};
        if(sec===0)R('합산 DPS',null,null,{f:'전투 0초 → 초당 값 없음 (시전당 비교만)',vt:'z',u:'초'});
        else if(sec>0&&nUse!=null)R('합산 DPS (일반 적중)',tot(A,a),tot(B,b),{f:'(주 평타 × (전투 초/속도 − 대체 수) + 보조 평타 × 전투 초/속도 + '+pick.n+' × '+nUse+'번) ÷ '+sec+'초',vt:'f',u:'초'});
        else R('합산 DPS',null,null,{f:'전투 초·사용 수를 넣으면 계산 — 지금은 1회(시전당) 비교만',vt:'u',u:'초'})}}}
  /* 힐 */
  if(role==='heal'){const sp=gcSpells(c,'heal');const pick=sp.find(x=>x.s.n===(opt.sp||ui.gcsp))||sp.find(x=>/상급치유|성스러운빛|치유의물결|치유의손길/.test(x.s.n))||sp[0];res.spl=sp;
    R('치유량 H',A.heal,B.heal,{f:'모든 칸 치유량 100% 합 (보조장비·방패 포함) · '+(gcNum(I.heal)!=null?'캐릭터창 + 순차이':'장비 몫만'),vt:'g'});
    if(pick){res.sp=pick;const m=pick.m,r=gcNum(opt.rk||ui.gcrk)&&pick.R.find(x=>x.rk===+(opt.rk||ui.gcrk))||pick.r;res.rk=r;const nm=m[3]+' '+r.rk+'등급';
      const mulT=(GC_HT[c.cls]||[]).filter(t=>!t[3]||t[3].includes(pick.s.n)).map(t=>{const p=gcTal(c,t[0],t[1]);return p?[1+t[2]*p/t[1],(typeof D_CLS!=='undefined'&&D_CLS[c.cls].talents[t[0]]?D_CLS[c.cls].talents[t[0]][0]:t[0])+' '+p+'/'+t[1]]:null}).filter(Boolean);
      let mul=mulT.reduce((x,t)=>x*t[0],1);const mulN=mulT.map(t=>t[1]).join('·');if(m[0]==='a')mul=(GC_SHT[c.cls]||[]).reduce((x,t)=>{const p=gcTal(c,t[0],t[1]);return x*(1+t[2]*p/t[1])},1);
      const lowL=r.lv<20?' · 20레벨 전 습득 등급: 클래식의 계수 감소가 들어가는지 미확인':'';
      const bT=r.lo===r.hi?r.lo:r.lo+'~'+r.hi;const mulTx=mul!==1?' × '+mul.toFixed(3)+' ('+(m[0]==='a'?'보호막 연마':mulN)+')':'';
      const vtB=r.lv<20?'u':'f';
      const defs=String(I.def==null?'':I.def).split(/[,\s]+/).map(gcNum).filter(x=>x!=null);const pc=gcNum(I.crit)!=null?gcNum(I.crit)/100:0;const pcB=gcNum(I.crit)!=null?pc+(B.scritG-A.scritG+gcSkc(B,c.cls,pick.s.n)-gcSkc(A,c.cls,pick.s.n))/100:0;
      const n=gcNum(I.n);
      if(m[0]==='a'){const ca=(r.lo+A.heal*r.co)*mul,cb=(r.lo+B.heal*r.co)*mul;
        R(nm+' 생성 흡수량',ca,cb,{f:'기본 '+bT+' + H × '+r.co+mulTx+' · 극대 없음 · 습득 '+r.lv+'레벨 값',vt:vtB,u:'회',main:1,sk:1});
        const el=gcNum(I.elig);if(el!=null){R('└ 실제 소비된 흡수',Math.min(ca,el),Math.min(cb,el),{f:'min(생성량, 만료 전 적격 피해 '+el+')',vt:'f',u:'회'});R('└ 안 쓰고 사라짐',Math.max(0,ca-el),Math.max(0,cb-el),{f:'생성 − 소비',vt:el===0?'z':'f',u:'회'})}
        else R('└ 실제 소비된 흡수',null,null,{f:'적격 피해(보호막이 받을 피해)를 넣으면 계산',vt:'u'})}
      else{const tick=m[1]>0,tg=m[2];const ticks=tick?Math.round(r.dur/m[1]):0;const act=gcNum(I.ticks);
        const h=(o)=>tick?GCX.hot((r.lo+r.hi)/2,o.heal,r.co,ticks,act!=null?Math.min(act,ticks):ticks)*mul:GCX.heal(r.lo,r.hi,o.heal,r.co,mul).avg;
        const ha=h(A),hb=h(B);
        R(nm+(tick?' (틱 '+(act!=null?Math.min(act,ticks):ticks)+'/'+ticks+')':pick.s.u==='f'?' 첫 대상':pick.s.u==='p'?' 대상당':'')+' 1회',ha,hb,{f:(tick?'(기본 '+bT+' + H × '+r.co+' 전체 계수) ÷ '+ticks+'틱 × '+(act!=null?'실제 '+Math.min(act,ticks):'예정 '+ticks)+'틱':'기본 평균 '+((r.lo+r.hi)/2)+' + H × '+r.co)+mulTx+' · 습득 '+r.lv+'레벨 값(내 레벨 성장분·라이브 핫픽스 미반영) · 그 밖의 특성·버프 미반영'+lowL,vt:vtB,u:'회',main:1,sk:1,note:tick&&act==null?'실제 틱을 넣으면 그 틱만':''});
        /* 유효힐 */
        if(defs.length){const cm=1.5;const crit=!tick;let ea,eb,ft;
          if(pick.s.n==='연쇄치유'){const ds=[0,1,2].map(i=>defs[i]!=null?defs[i]:defs[defs.length-1]);ea=crit?ds.reduce((s,d,i)=>s+GCX.eff(ha*.5**i,d,pc,cm),0):GCX.chain(ha,.5,ds);eb=crit?ds.reduce((s,d,i)=>s+GCX.eff(hb*.5**i,d,pcB,cm),0):GCX.chain(hb,.5,ds);ft='대상마다 min(원시량 × 0.5^순서, 결손 '+ds.join('·')+') · 원시량은 오버힐 빼기 전 값으로 다음 대상'}
          else if(tg>1){const ds=Array.from({length:tg},(_,i)=>defs[i]!=null?defs[i]:defs[defs.length-1]);ea=ds.reduce((s,d)=>s+(crit?GCX.eff(ha,d,pc,cm):Math.min(ha,d)),0);eb=ds.reduce((s,d)=>s+(crit?GCX.eff(hb,d,pcB,cm):Math.min(hb,d)),0);ft=tg+'대상 각각 min(치유, 결손 '+ds.join('·')+')'}
          else{ea=crit?GCX.eff(ha,defs[0],pc,cm):Math.min(ha,defs[0]);eb=crit?GCX.eff(hb,defs[0],pcB,cm):Math.min(hb,defs[0]);ft=(crit?'(1−극대) × min(힐, 결손) + 극대 × min(힐 × 1.5, 결손)':'min(틱 합, 결손) · 지속 치유는 극대 없음')+' · 결손 '+defs[0]+(crit?' · 극대 '+Math.round(pc*1000)/10+'%':'')}
          R('└ 시전당 유효힐',ea,eb,{f:ft,vt:'f',u:'회',zt:ea===0&&eb===0?'모두 오버힐 → 0':''});
          /* 원시 기대량(극대 포함) − 유효힐 = 오버힐 */const raw=(h,p)=>(pick.s.n==='연쇄치유'?h*(1+.5+.25):tg>1?h*tg:h)*(crit?1+p*.5:1);
          R('└ 오버힐',raw(ha,pc)-ea,raw(hb,pcB)-eb,{f:'원시 기대량'+(crit?'(극대 포함)':'')+' − 유효힐',vt:'f',u:'회'});
          if(sec===0)R('└ 유효 HPS',null,null,{f:'전투 0초 → 초당 값 없음',vt:'z'});
          else if(sec>0&&n!=null)R('└ 유효 HPS',GCX.rate(ea*n,sec),GCX.rate(eb*n,sec),{f:'유효힐 × '+n+'번 ÷ '+sec+'초',vt:'f',u:'초'});
          R('└ 마나당 유효힐',r.mana?ea/r.mana:null,r.mana?eb/r.mana:null,{f:'유효힐 ÷ 기본 마나 '+r.mana+' (특성 마나 절감 미반영)',vt:'f'})}
        else R('└ 유효힐 · HPS',null,null,{f:'착탄 직전 결손(잃은 생명력)을 넣으면 계산 — 모르면 HPS로 안 바꿈',vt:'u'})}}
    /* 힐러가 공격할 때: 그 계열 주문력 */
    const at=gcSpells(c,'dmg')[0];if(at){const sch=at.m[0];const sa=gcSPg(A,sch),sb=gcSPg(B,sch);const r=at.r;
      R(at.m[3]+' '+r.rk+'등급 (공격)',(r.lo+r.hi)/2+sa*r.co,(r.lo+r.hi)/2+sb*r.co,{f:'기본 평균 + '+GC_SCH[sch]+' 주문력(장비 '+sa+'→'+sb+') × '+r.co+' · 치유량 대신 주문력',vt:r.lv<20?'u':'f',u:'회'})}}
  /* 주문 딜 */
  if(role==='cast'){const sp=gcSpells(c,'dmg');const pick=sp.find(x=>x.s.n===(opt.sp||ui.gcsp))||sp[0];res.spl=sp;
    if(pick){res.sp=pick;const m=pick.m,r=gcNum(opt.rk||ui.gcrk)&&pick.R.find(x=>x.rk===+(opt.rk||ui.gcrk))||pick.r;res.rk=r;const sch=m[0];const a=gcSP(A,sch,I,null),b=gcSP(B,sch,I,A);
      R(GC_SCH[sch]+' 주문력 SP',a.v,b.v,{f:'일반 주문력 + '+GC_SCH[sch]+' 주문력 (다른 계열 전용은 뺌) · '+(gcNum(I.sp)!=null?'캐릭터창 + 순차이':'장비 몫만'),vt:'g'});
      const tick=m[1]>0;const ticks=tick?Math.round(r.dur/m[1]):0;const act=gcNum(I.ticks);const f=v=>tick?GCX.hot((r.lo+r.hi)/2,v,r.co,ticks,act!=null?Math.min(act,ticks):ticks):(r.lo+r.hi)/2+v*r.co;
      const da=f(a.v),db=f(b.v);R(m[3]+' '+r.rk+'등급 1회',da,db,{f:(tick?'(기본 + SP × '+r.co+' 전체) ÷ '+ticks+'틱 × '+(act!=null?Math.min(act,ticks):ticks)+'틱':'기본 평균 '+((r.lo+r.hi)/2)+' + SP × '+r.co)+' · 습득 '+r.lv+'레벨 값'+(r.lv<20?' · 20레벨 전 계수 감소 미확인':''),vt:r.lv<20?'u':'f',u:'회',main:1,sk:1});
      if(cs!=null||ms!=null){const pa={miss:(ms||0)/100,crit:tick?0:(cs||0)/100,cm:1.5},pb={miss:Math.max(0,(ms||0)/100-(B.shitG-A.shitG)/100),crit:tick?0:(cs||0)/100+(B.scritG-A.scritG+gcSkc(B,c.cls,pick.s.n)-gcSkc(A,c.cls,pick.s.n))/100,cm:1.5};
        R('└ 시도 1회 기대',GCX.attempt(da,pa,1),GCX.attempt(db,pb,1),{f:'적중 × (1 + 극대 × 0.5)'+(tick?' · 지속 피해는 극대 없음':''),vt:'f',u:'회'})}
      if(sec===0)R('└ DPS',null,null,{f:'전투 0초 → 초당 값 없음',vt:'z'});else if(sec>0&&gcNum(I.n)!=null)R('└ DPS',GCX.rate(da*gcNum(I.n),sec),GCX.rate(db*gcNum(I.n),sec),{f:'1회 × '+gcNum(I.n)+'번 ÷ '+sec+'초 (일반 적중)',vt:'f',u:'초'})}}
  /* 방어·자원 (모든 역할) */
  {const T=(o,k)=>o.T[k]||0;const dSta=T(B,'sta')-T(A,'sta'),dInt=T(B,'int')-T(A,'int');
    if(dSta||role==='tank')R('생명력 (체력 × 10)',T(A,'sta')*10,T(B,'sta')*10,{f:'장비 체력 × 10 · 처음 20 체력 예외는 뺌',vt:'f',u:'',def:1});
    if(A.armG!==B.armG||role==='tank'){R('방어도',A.arm,B.arm,{f:'장비 방어도 + 민첩 × 2 · '+(gcNum(I.arm)!=null?'캐릭터창 + 순차이':'장비 몫만')+(A.T._are||B.T._are?' · 일부 방어도는 어림':''),vt:A.T._are||B.T._are?'u':'g',def:1});
      if(gcNum(I.arm)!=null){const L=gcNum(I.alv)||c.lv||60;const da=GCX.dr(A.arm,L),db=GCX.dr(B.arm,L);R('└ 물리 피해 감소율',da*100,db*100,{f:'방어도 ÷ (방어도 + '+(L<60?'400 + 85 × '+L:'400 + 85 × ('+L+' + 4.5 × '+(L-59)+')')+') · 공격자 '+L+'레벨 · 클래식식 추정',vt:'f',u:'%',def:1});
        R('└ 받는 물리 피해',100,(1-db)/(1-da)*100,{f:'같은 공격 기준 A = 100',vt:'f',u:'%',def:1})}}
    if(dInt&&/heal|cast/.test(role))R('최대 마나 (지능 × 15)',T(A,'int')*15,T(B,'int')*15,{f:'장비 지능 × 15 · 처음 20 지능 예외는 뺌',vt:'f',def:1})}
  return res}

/* 툴팁 효과 줄 분류 (게임 툴팁 data/tip.json — 앱 「게임 툴팁처럼」과 같은 줄)
   2026-12-01 사용자 「우리 툴팁까지 고려한 거 맞아?」: 예전엔 능력치처럼 생긴 줄을 다 「이미 합산」이라 했는데 112줄은 앱 능력치 자료에 없었음
   (주문 관통·방패 피해 방어량·마나 보호막·군중 제어 저항·특정 주문 마나 절감·변신 전투력 등) → 이제 그 칸의 값이 템 능력치와 같을 때만 「이미 합산」 */
const GC_FXK=[[/회피되거나 무기 막기에 막힐 확률/,['exp']],[/원거리 전투력/,['rap','ap']],[/화염 주문/,['fire']],[/냉기 주문/,['frost']],[/암흑 주문/,['shadow']],[/비전 주문/,['arcane']],[/자연 주문/,['nature']],[/신성 주문/,['holy']],
  [/치유량.*?주문 공격력/,['heal','sp']],[/피해와 치유량/,['sp','heal']],[/치유량/,['heal']],[/주문 공격력|주문과 효과에 의한 공격력|주문 및 효과에 의한 공격력|주문력/,['sp']],[/전투력/,['ap']],
  [/적중률이/,['hit','shit']],[/치명타|극대화/,['crit','scrit']],[/방어 숙련/,['def']],[/회피 확률/,['dodge']],[/무기 막기 확률/,['parry']],[/방패 막기 확률|방패로 방어할 확률/,['blockp']],[/방패의 피해 방어량|방패 막기 수치/,['block']],[/5초마다 \d+의 마나/,['mp5']]];
/* 툴팁 전용 칸 (app.js TIPK · 2026-12-01): 줄 → 칸 · 점수 받는 직업 */
const GC_TIPK=[[/변신 상태일 때 전투력이 (\d+)/,'fap','야성(표범·곰)만 점수'],[/소환수의 치명타 적중률이 ([\d.]+)%/,'pcrit','소환수 몫 — 점수 0'],[/마법 저항력을 (\d+)만큼 관통/,'spen','점수 0 — 보스 저항이 0이면 효과 없음·가치 자료 없음'],
  [/(\d+)초마다 (\d+)의 생명력을 회복/,'hpr','점수 0 — 가치 자료 없음'],[/원거리 무기의 적중률이 ([\d.]+)%/,'rhit','사냥꾼만 점수'],[/신성 주문이 극대화.*?([\d.]+)%/,'hcrit','사제 힐·신성 성기사만 점수'],
  [/천벌 및 별빛섬광.*?([\d.]+)%/,'kcws','조화 드루이드만 점수'],[/치유의 물결과 하급 치유의 물결.*?([\d.]+)%/,'kchw','복원 주술사만 점수'],[/하급 치유의 물결 주문의 극대화율이 ([\d.]+)%/,'kclhw','주문 하나만 — 사용 비율 몰라 점수 0'],
  [/번개 화살의 치명타.*?([\d.]+)%/,'kclb','정기 주술사만 점수'],[/빛의 섬광의 치명타.*?([\d.]+)%/,'kcfol','주문 하나만 — 점수 0'],[/신성 충격의 치명타.*?([\d.]+)%/,'kchs','주문 하나만 — 점수 0']];
function gcFx(it,c){const L=typeof gameLines==='function'?gameLines(it):null;if(!L)return null;const out=[];const st=it.st||{};const WT=c&&typeof wOf==='function'?wOf(c):null;
  /* 같은 능력치가 여러 줄(기본 「방패 막기 46」 + 착용 효과 +12, 아티쉬 150 + 파티 33)로 나뉘면 합이 템 능력치와 같은지 */
  const SUM={};L.forEach(t=>{const bm=t.match(/^방패 막기 (\d+)$/);if(bm){SUM.block=(SUM.block||0)+ +bm[1];return}if(!/^착용 효과/.test(t))return;const g=GC_FXK.find(([re])=>re.test(t));const n=t.match(/(\d+(?:\.\d+)?)(만큼|%만큼)/);if(g&&n)g[1].forEach(x=>{SUM[x]=(SUM[x]||0)+ +n[1]})});
  L.forEach(t=>{if(!/^(착용 효과|사용 효과|발동 효과|적중 시|Equip|Use|Chance)/.test(t))return;let k,v,vt='u',on=null,ap=null;
    const tk=/^착용 효과/.test(t)&&GC_TIPK.find(([re])=>re.test(t));if(tk&&st[tk[1]]!=null){const wv=WT?WT[tk[1]]||0:null;out.push({t,k:'상시 · 전용 칸',v:STAT_KO[tk[1]]+' '+st[tk[1]]+' 칸에 있음 · '+tk[2]+(wv!=null?' (내 점수 '+(wv>0?'들어감':'0')+')':''),vt:wv>0?'g':'z',on:null,ap:null});return}
    const pr=t.match(/(\d+(?:\.\d+)?)%의 확률/);const dm=t.match(/(\d+)\s*[~-]\s*(\d+)의 (\S+) 피해/);const lf=t.match(/생명력을 (\d+)만큼 흡수/);
    if(/^사용 효과|^Use/.test(t)){k='사용';v='사용 시점·재사용 대기시간을 알아야 셈 — 확정 값에 안 넣음'}
    else if(/^발동 효과|^적중 시|^Chance|확률로|가격 당했을 때|성공할 때마다|성공하면|공격을 받으면|공격을 성공했을|저항하면|시전 시|방어에 성공/.test(t)){k=/시전 시/.test(t)?'특정 기술 발동':'발동';v=(dm?'1회 평균 '+((+dm[1]+ +dm[2])/2)+' '+dm[3]+' 피해':lf?'1회 생명력 '+lf[1]+' 흡수':'1회 값')+(pr?' · 확률 '+pr[1]+'%':'')+' · 일어나는 횟수를 모르면 초당 값 미확인'}
    else if(/추적할 수 없|수중 호흡|이동 속도|탈것|무게|낙하|(채광|약초 채집|낚시|요리|무두질|재봉|대장|기계공학|연금술|마법부여|응급 치료|가죽세공|제련) 숙련도|자신에게 걸리는 .*효과의 (적중률|지속시간)/.test(t)){k='유틸';v='전투 수치에 안 넣음';vt='z'}
    else if(/소환수/.test(t)){k='소환수';v='소환수 몫 — 내 수치와 따로 (계산 안 함)'}
    else if(/변신 상태일 때/.test(t)){const n=t.match(/전투력이 (\d+)만큼/);k='조건 · 변신';if(n){ap=+n[1];const fe=c&&/^feral/.test(c.spec||'');v='표범·곰일 때 전투력 +'+n[1]+(fe?' → 야성이라 전투력에 넣음':' → 야성이 아니면 안 셈');vt=fe?'g':'u'}else v='변신 중에만'}
    else if(/지역|늪|습지|언데드|악마|야수|인간형|정령|용족|거인|기계|대상에게|에 대한/.test(t)){k='조건';const n=t.match(/최대 (\d+)만큼/);const x2=/2배/.test(t);v=(x2&&n?'조건 켜면 +'+n[1]+' 더 (기본 '+n[1]+' → '+(2*n[1])+')':'조건이 맞을 때만')+' · 지역·대상을 모르면 켬/끔 둘 다';if(x2&&n)on=+n[1]}
    else if(/(\S+)의 (공격력|피해|치유량)이 \d+%|마나 소모량|소비되는 마나|되돌려 받|주문으로 흡수되는|보호막으로 흡수되는/.test(t)){k='특정 기술';v='그 기술에만 — 확정 값에 안 넣음'}
    else if(/관통/.test(t)){k='상시';v='대상 저항을 모르면 계산 안 함 · 앱 능력치 자료에도 없음'}
    else if(/5초마다 \d+의 생명력/.test(t)){k='상시';v='생명력 회복 — 비교 수치 밖'}
    else{const g=GC_FXK.find(([re])=>re.test(t));const nums=(t.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
      if(g){const hit=g[1].some(x=>st[x]!=null&&nums.includes(+st[x]));const sum=!hit&&g[1].some(x=>st[x]!=null&&SUM[x]!=null&&Math.abs(SUM[x]-st[x])<.01);k='상시';const nm=()=>g[1].filter(x=>st[x]!=null).map(x=>(typeof STAT_KO!=='undefined'&&STAT_KO[x]||x)+' '+st[x]).join(' · ');
        if(hit){v='능력치에 이미 합산 ('+nm()+')';vt='g'}else if(sum){v='다른 줄과 합쳐 능력치에 있음 (합 '+nm()+')';vt='g'}else v='앱 능력치 자료에 없음 → 계산 안 함 (정보 부족)'}
      else{k='기타';v='해석 못 함 — 원문 그대로'}}
    out.push({t,k,v,vt,on,ap})});return out}
/* 야성 드루이드: 「표범·곰 변신 상태일 때 전투력 +N」 줄을 전투력에 (게임 툴팁에만 있고 능력치 자료엔 없음) */
function gcFormAP(c,S){if(!/^feral/.test(c.spec||''))return 0;let n=0;for(const s in S){const it=S[s];if(it&&it.st&&it.st.fap)n+=it.st.fap}return n}

/* --- 화면 --- */
const GC_VT={g:['✅','게임 자료'],f:['📐','공식'],u:['❓','미확인'],x:['⛔','자료 없음'],z:['0','실제 0']};
function gcF(v,u){if(v==null)return '—';const a=Math.abs(v);const s=u==='%'?(Math.round(v*10)/10).toFixed(1):a>=1000?String(Math.round(v)):a>=10?(Math.round(v*10)/10).toFixed(1):(Math.round(v*100)/100).toFixed(2);return s.replace(/\.0+$/,'').replace(/(\.\d*[1-9])0+$/,'$1')}
function gcD(d,u){if(d==null)return '';if(Math.abs(d)<.005)return '<small class="z">0</small>';return '<small class="'+(d>0?'p':'n')+'">'+(d>0?'+':'−')+gcF(Math.abs(d),u)+'</small>'}
/* 비교 시트·비교 줄에 붙는 칸 — 기본은 한 줄(접힘) */
function gcCard(c,slot,id){if(typeof GCX==='undefined'||!c||!slot||!id)return '';const it=IT.get(+id);if(!it)return '';
  const eqA={};GC_EQS.forEach(s=>{if(c.eq&&c.eq[s])eqA[s]=c.eq[s]});const key=slot+':'+id;if(!ui.gcop||ui.gcop.k!==key)ui.gcop={k:key,ops:[]};
  if(!TIPD&&typeof tipLoad==='function')tipLoad();
  const sw=gcSwap(eqA,slot,id);const N=sw.N.slice();const err=gcCanWear(c,it,slot);if(err)N.push('⚠️ '+err);
  ui.gcop.ops.forEach(op=>{N.push(...gcOp(c,sw.B,op))});
  /* 능력치가 게임 툴팁에 없고 forg 자료로만 있는 템(장인 등급 등) */if(typeof D_FST!=='undefined'){const fs=[...new Set([sw.B[slot],eqA[slot]].filter(x=>x&&D_FST.includes(x)))];if(fs.length)N.push('📋 '+fs.map(x=>IT.get(x).nm).join('·')+' 능력치는 forg 자료 (게임 툴팁엔 방어도만)')}
  let E;try{E=gcEval(c,eqA,sw.B)}catch(e){return '<div class="card gcx"><p class="note">계산 중 문제: '+esc(String(e.message||e))+'</p></div>'}
  const main=E.rows.filter(r=>r.main);const sm=main.find(r=>r.d!=null)||E.rows.find(r=>r.d!=null&&Math.abs(r.d)>.005);
  const sum=sm?esc(sm.k.replace(/^└ /,''))+' '+gcF(sm.a,sm.u)+' → '+gcF(sm.b,sm.u)+' '+gcD(sm.d,sm.u):'바뀌는 실제 수치 없음';
  const op=!!ui.gcx;let h='<details class="card gcx" data-tg="gcx"'+(op?' open':'')+'><summary><b>📐 실제 수치</b><span>'+sum+'</span></summary>';
  if(!op)return h+'</details>';
  /* B 조작 */
  const hasW=s=>{const x=sw.B[s]&&IT.get(sw.B[s]);return x&&/^2\./.test(x.cs||'')};
  /* 주·보조 바꾸기는 실제로 바꿀 수 있을 때만 (쌍수 못 하는 직업·양손·보조장비면 숨김) */const canSw=(slot==='main'||slot==='off')&&(sw.B.main||sw.B.off)&&(()=>{const T=Object.assign({},sw.B);ui.gcop.ops.forEach(o=>gcOp(c,T,o));return (gcOp(c,T,'swap')[0]||'')==='주·보조를 바꿨어요'})();
  h+='<div class="gco">'+(canSw?'<button class="btn sm ghost" data-a="gcop" data-k="swap">⇄ 주·보조 바꾸기</button>':'')+(sw.B.off&&(slot==='main'||slot==='off')?'<button class="btn sm ghost" data-a="gcop" data-k="nooff">보조 빼기</button>':'')+(ui.gcop.ops.length?'<button class="btn sm ghost" data-a="gcop" data-k="reset">↺ 처음대로</button>':'')+'</div>';
  if(N.length)h+='<p class="gcn">'+N.map(esc).join(' · ')+'</p>';
  const hn=s=>{const x=sw.B[s]&&IT.get(sw.B[s]);return x?esc(x.nm):'비어 있음'};
  if(slot==='main'||slot==='off')h+='<p class="gcn mute">B: 주 '+hn('main')+' · 보조 '+hn('off')+'</p>';
  /* 기술·주문 고르기 */
  if(E.skl&&E.skl.length>1)h+='<div class="chips gcsk">'+E.skl.map(k=>'<button class="chip'+(E.sk===k?' on':'')+'" data-a="gcsk" data-k="'+k.id+'">'+esc(k.n)+'</button>').join('')+'</div>';
  if(E.spl&&E.spl.length>1)h+='<div class="chips gcsk">'+E.spl.map(x=>'<button class="chip'+(E.sp===x?' on':'')+'" data-a="gcsp" data-k="'+esc(x.s.n)+'">'+esc(x.m[3])+'</button>').join('')+'</div>';
  if(E.sp&&E.sp.R.length>1){const i=E.sp.R.indexOf(E.rk);h+='<div class="gcrk"><button class="btn sm ghost" data-a="gcrk" data-k="'+(E.sp.R[i-1]?E.sp.R[i-1].rk:'')+'"'+(i>0?'':' disabled')+'>‹</button><span>'+E.rk.rk+'등급 · '+E.rk.lv+'레벨 습득</span><button class="btn sm ghost" data-a="gcrk" data-k="'+(E.sp.R[i+1]?E.sp.R[i+1].rk:'')+'"'+(i<E.sp.R.length-1?'':' disabled')+'>›</button></div>'}
  /* 표 */
  h+='<div class="gct"><div class="gcr gch"><span></span><span>A 지금</span><span>B 후보</span><span>차이</span></div>'+E.rows.map(r=>{const V=GC_VT[r.vt]||GC_VT.f;
    return '<div class="gcr'+(r.k.startsWith('└')?' sub':'')+(r.def?' df':'')+'"><span class="k">'+esc(r.k)+'</span><span>'+gcF(r.a,r.u)+'</span><span>'+gcF(r.b,r.u)+'</span><span>'+gcD(r.d,r.u)+'</span>'
      +'<small class="gcf"><i class="vt v'+(r.vt||'f')+'" title="'+V[1]+'">'+V[0]+' '+V[1]+'</i> '+esc(r.f||'')+(r.src?' · '+esc(r.src):'')+(r.zt?' · '+esc(r.zt):'')+(r.note?' · '+esc(r.note):'')+'</small></div>'}).join('')+'</div>';
  /* 툴팁 효과 줄 (A·B에서 바뀌는 템만) */
  const ch=GC_EQS.filter(s=>eqA[s]!==sw.B[s]);const fx=[];ch.forEach(s=>{[[eqA[s],'A'],[sw.B[s],'B']].forEach(([x,ab])=>{const t=x&&IT.get(x);if(!t)return;const F=gcFx(t,c);if(F==null){fx.push('<div class="gcfx"><b>'+ab+' '+esc(t.nm)+'</b> <small class="mute">'+(TIPD?'게임 툴팁 자료 없음 — 효과 줄 확인 못 함':'툴팁 불러오는 중…')+'</small></div>');return}
    F.forEach(e=>fx.push('<div class="gcfx"><b>'+ab+' '+esc(t.nm)+'</b> <i class="vt v'+e.vt+'">'+esc(e.k)+'</i> <small>'+esc(e.t)+'</small><small class="mute">→ '+esc(e.v)+'</small></div>'))})});
  if(fx.length)h+='<details class="gcfxs" data-tg="gcfx"'+(ui.gcfx?' open':'')+'><summary>장착 효과 줄 '+fx.length+'개</summary>'+fx.join('')+'</details>';
  /* 전투 조건 입력 (A·B 같게 · 캐릭터에 저장) */
  const I=gcIn(c);const fld=(k,lb,ph)=>'<label><span>'+lb+'</span><input class="inp" type="text" inputmode="decimal" data-c="gcin" data-k="'+k+'" value="'+esc(I[k]==null?'':String(I[k]))+'" placeholder="'+(ph||'모름')+'"></label>';
  const F=E.role==='heal'?[['heal','캐릭터창 치유량'],['def','결손 (여러 대상은 쉼표)'],['crit','극대 %'],['elig','보호막 적격 피해'],['ticks','실제 틱 수'],['n','시전 수'],['sec','전투 초']]
    :E.role==='cast'?[['sp','캐릭터창 주문력'],['miss','빗나감 %'],['crit','극대 %'],['ticks','실제 틱 수'],['n','시전 수'],['sec','전투 초']]
    :[['ap','캐릭터창 전투력'],c.cls==='hunter'?['rap','캐릭터창 원거리 전투력']:null,c.cls==='hunter'?['ammo','탄약 DPS']:null,['miss','빗나감 %'],['dodge','회피 %'],['crit','치명타 %'],['n','기술 사용 수'],['sec','전투 초']].filter(Boolean);
  F.push(['arm','캐릭터창 방어도'],['alv','공격자 레벨',String(c.lv||60)]);
  h+='<details class="gcin" data-tg="gcin"'+(ui.gcin?' open':'')+'><summary>전투 조건 <small class="mute">A·B 같게 · 비우면 「모름」</small></summary><div class="gcif">'+F.map(x=>fld(x[0],x[1],x[2])).join('')+'</div><p class="note">캐릭터창 값을 넣으면 A = 그 값, B = 그 값 + 장비 차이만 더해요.</p></details>';
  /* 엑셀 기본값 재현 */
  const ST=gcSelf();const ok=ST.filter(x=>x.ok).length;
  h+='<details class="gcself" data-tg="gcself"'+(ui.gcself?' open':'')+'><summary>엑셀 기본값 재현 <b class="'+(ok===ST.length?'g':'b')+'">'+ok+'/'+ST.length+'</b></summary>'+(ui.gcself?'<div class="gcst">'+ST.map(x=>'<div class="'+(x.ok?'':'bad')+'"><span>'+esc(x.sh)+' '+x.cell+'</span><span>'+esc(x.nm)+'</span><span>'+gcF(x.exp)+'</span><span>'+(x.ok?'✓':'✗ '+gcF(x.got))+'</span></div>').join('')+'</div><p class="note">방어도 감소율은 시트식(400+85×레벨)으로 맞춘 값 — 앱 화면은 공격자 60레벨 이상에 클래식 보정식을 써요.</p>':'')+'</details>';
  return h+'</details>'}
