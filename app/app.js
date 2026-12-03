const SIM_KO={Moonkin:'조화 · 달빛야수',Bear:'야성 · 곰',Cat:'야성 · 표범',BM:'야수',"MM Weave":'사격',"SV Weave":'생존',Arcane:'비전',Fire:'화염',Default:'보호',"Shadow Testing":'암흑',"Asn Muti":'암살',"Combat SS":'전투',"Subtlety Hemo":'잠행',Testing:'정기',"SM/Ruin":'고통',"Demo (Shadow Brand)":'악마',Destro:'파괴',Arms:'무기',Fury:'분노',Protection:'방어'};
/* 칸: PVP = 미리보기 주소(preview/) · QA = 실제 사이트의 시험용 칸(?qa) — 둘 다 실제 기록·기기 연동을 안 건드림(SBX)
   PVE = 새 화면(로드맵 · 홈 할 일 · 막혔어요 · 장비 한 마디 · 루트 3가지 · 던전 꼭 알아야 할 것 …) — 2026-12-01 실제 앱에 정식으로.
   사용자: 「미리보기인데 써보는게 똑바로될까?」 — 미리보기는 기록이 따로라 실제로 써 볼 수가 없었음. 코드 곳곳의 PVE는 「새 화면」 뜻으로 남김 */
const PVP=typeof WFH_PV!=='undefined'&&!!WFH_PV;const PVE=true;
/* 미리보기 주소에도 ?qa를 붙이면 시험용 칸(wowf2_qa) — 사용자 브라우저에서 새 화면을 샘플로 볼 때 미리보기 기록(wowf2_pv)을 안 건드리게 */
const QA=typeof location!=='undefined'&&/[?&]qa(=|&|$)/.test(location.search);
const SBX=PVP||QA;
/* 🧪 퀘스트 탭 새 배치 시안(주소에 ?v2) — 지금 할 일을 맨 위로 · 「다 했어요」 아래 고정 · 다음 단계를 카드 바로 아래로. 기록은 실제 것 그대로(?qa와 같이 쓰면 시험용 칸) */
const UI2=typeof location!=='undefined'&&/[?&]v2(=|&|$)/.test(location.search);if(UI2&&typeof document!=='undefined')document.documentElement.classList.add('ui2');
/* 시험용 칸은 화면 설정(글씨 크기 등)도 따로 — 실제 앱 설정이 바뀌지 않게 */const LSK=k=>QA?'qa_'+k:k;
const FS_KEY=LSK('wowf_fs'),FS_OPT=[[0.92,'작게'],[1,'보통'],[1.12,'크게'],[1.25,'아주 크게']];function fsGet(){try{return +localStorage.getItem(FS_KEY)||1}catch(e){return 1}}function fsApply(v){document.documentElement.style.setProperty('--fs',String(v));document.documentElement.classList.toggle('fsbig',v>1)}fsApply(fsGet());
const BUILD='__BUILD__';
'use strict';
/* ===================== 기본 자료 ===================== */
const CL=['warrior','paladin','hunter','rogue','priest','shaman','mage','warlock','druid'];
const CINFO={warrior:['전사','#C79C6E'],paladin:['성기사','#F58CBA'],hunter:['사냥꾼','#ABD473'],rogue:['도적','#FFF569'],priest:['사제','#FFFFFF'],shaman:['주술사','#2a8cff'],mage:['마법사','#69CCF0'],warlock:['흑마법사','#9482C9'],druid:['드루이드','#FF7D0A']};
const RACES=[['human','인간','achievement_character_human_male'],['dwarf','드워프','achievement_character_dwarf_male'],['gnome','노움','achievement_character_gnome_male'],['nightelf','나이트엘프','achievement_character_nightelf_male'],['skyborne','고등 마법원 스카이본','spell_nature_cyclone']];
const RACE_START={human:'human',dwarf:'dwarf-gnome',gnome:'dwarf-gnome',nightelf:'nightelf',skyborne:'skyborne-alliance'};
/* 종족별 가능한 직업 (forg.gg 종족 페이지) */
/* 애드온 부캐 목록·코드의 호드 종족(UnitRace 영어 이름) — 이 앱은 얼라이언스 종족만 */const HORDE_RC=/^(orc|troll|tauren|scourge|undead|bloodelf|goblin)$/;
const RACE_CLS={human:['warrior','paladin','hunter','rogue','priest','mage','warlock'],dwarf:['warrior','paladin','hunter','rogue','priest','shaman'],nightelf:['warrior','hunter','rogue','priest','druid'],gnome:['warrior','rogue','priest','mage','warlock'],skyborne:['warrior','hunter','rogue','mage','druid']};
const DW=new Set(['warrior','rogue','hunter']);/* 포에버 주술사는 쌍수 없음(양손 고양) */
const DWLV={rogue:10,warrior:20,hunter:20};
const STAT_KO={fap:'변신 전투력',pcrit:'소환수 치명타 %',spen:'주문 관통',hpr:'5초당 생명력',rhit:'원거리 적중 %',hcrit:'신성 주문 극대화 %',kcws:'천벌·별빛섬광 치명타 %',kchw:'치유의 물결 치명타 %',kclhw:'하급 치유의 물결 극대화 %',kclb:'번개 화살 치명타 %',kcfol:'빛의 섬광 치명타 %',kchs:'신성 충격 치명타 %',exp:'회피·막기 당할 확률 감소 %',rap:'원거리 전투력',crit:'치명타 %',hit:'적중 %',scrit:'치명타 %',shit:'적중 %',dodge:'회피 %',parry:'무기 막기 %',blockp:'방패 막기 %',str:'힘',agi:'민첩',sta:'체력',int:'지능',spi:'정신력',sp:'주문력',heal:'치유량',mp5:'5초당 마나',ap:'전투력',dps:'무기 초당 공격력',def:'방어 숙련',block:'방패 막기',armor:'방어도',fire:'화염 주문력',frost:'냉기 주문력',nature:'자연 주문력',shadow:'암흑 주문력',arcane:'비전 주문력',holy:'신성 주문력'};
const SLOTS=[['head','머리',['he']],['neck','목',['ne']],['shoulder','어깨',['sh']],['back','등',['ba']],['chest','가슴',['ch']],['wrist','손목',['wr']],['hands','손',['ha']],['waist','허리',['wa']],['legs','다리',['le']],['feet','발',['fe']],['ring1','반지 1',['fi']],['ring2','반지 2',['fi']],['trink1','장신구 1',['tr']],['trink2','장신구 2',['tr']],['main','주무기',['2h','mh','1h']],['off','보조',['oh','ho','1h']],['ranged','원거리',['ra']]];
const SLOT_KO=Object.fromEntries(SLOTS.map(s=>[s[0],s[1]]));
/* 툴팁 전용 칸(점수 우선순위 줄엔 안 보임) */const TIPK=new Set(['fap','pcrit','spen','hpr','rhit','hcrit','kcws','kchw','kclhw','kclb','kcfol','kchs']);
const SL_KO={he:'머리',ne:'목',sh:'어깨',ba:'등',ch:'가슴',wr:'손목',ha:'손',wa:'허리',le:'다리',fe:'발',fi:'반지',tr:'장신구','2h':'양손 무기',mh:'주장비 무기','1h':'한손 무기',oh:'보조 장비',ho:'보조 손',ra:'원거리'};
const CS_KO={'4.1':'천','4.2':'가죽','4.3':'사슬','4.4':'판금','4.6':'방패','2.0':'한손 도끼','2.1':'양손 도끼','2.2':'활','2.3':'총','2.4':'한손 둔기','2.5':'양손 둔기','2.6':'장창','2.7':'한손 검','2.8':'양손 검','2.10':'지팡이','2.13':'장착 무기','2.15':'단검','2.18':'석궁','2.19':'마법봉','2.20':'낚싯대'};
/* 전문화별 능력치 가중치 (클래식 기준 대략값, 1 = 가장 중요한 능력치) */
const HEAL={heal:1,sp:.15,int:.8,spi:.5,mp5:1.2,sta:.1};
const W={
 warrior:{arms:{str:1,agi:.8,ap:.5,sta:.25,dps:2.4,rdps:.2},fury:{str:1,agi:.8,ap:.5,sta:.25,dps:2.2,rdps:.2},protection:{sta:1,def:.9,armor:.03,block:.35,str:.5,agi:.5,ap:.2,dps:.8,rdps:.1}},
 paladin:{holy:{heal:1,sp:1,int:1,mp5:1.3,spi:.25,sta:.1},protection:{sta:1,def:.9,armor:.03,block:.3,str:.5,agi:.35,sp:.12,holy:.12,int:.15,ap:.2,dps:.7},retribution:{str:1,agi:.6,ap:.5,int:.3,sp:.3,holy:.3,sta:.25,dps:2.4}},
 hunter:{'beast-mastery':{agi:1,ap:.5,int:.35,sta:.25,str:.1,rdps:2.6,dps:.3},marksmanship:{agi:1,ap:.5,int:.35,sta:.2,rdps:2.8,dps:.3},survival:{agi:1,ap:.5,int:.3,sta:.25,str:.15,rdps:2.5,dps:.4}},
 rogue:{assassination:{agi:1,str:.55,ap:.5,sta:.2,dps:2.2,rdps:.2},combat:{agi:1,str:.55,ap:.5,sta:.2,dps:2.4,rdps:.2},subtlety:{agi:1,str:.55,ap:.5,sta:.2,dps:2.1,rdps:.2}},
 priest:{discipline:Object.assign({},HEAL,{spi:.6,rdps:.6}),holy:Object.assign({},HEAL,{spi:.75,rdps:.6}),'shadow-magic':{sp:1,shadow:.95,int:.4,spi:.35,mp5:.3,sta:.2,rdps:.7}},
 shaman:{'elemental-combat':{sp:1,nature:.9,fire:.4,frost:.3,int:.45,mp5:.4,spi:.1,sta:.2},enhancement:{str:1,agi:.75,ap:.5,int:.2,sta:.25,dps:2.3},restoration:Object.assign({},HEAL,{int:.85,mp5:1.3,spi:.25})},
 mage:{arcane:{sp:1,arcane:.95,int:.6,spi:.4,mp5:.3,sta:.2,rdps:.6},fire:{sp:1,fire:.95,int:.45,spi:.25,sta:.2,rdps:.6},frost:{sp:1,frost:.95,int:.45,spi:.25,sta:.25,rdps:.6}},
 warlock:{affliction:{sp:1,shadow:.95,sta:.4,int:.35,spi:.15,rdps:.6},demonology:{sp:1,shadow:.8,fire:.5,sta:.5,int:.4,rdps:.6},destruction:{sp:1,shadow:.6,fire:.6,sta:.35,int:.35,rdps:.6}},
 druid:{balance:{sp:1,arcane:.6,nature:.6,int:.5,spi:.3,mp5:.4,sta:.2},'feral-cat':{agi:1,str:.9,ap:.5,sta:.25},'feral-bear':{sta:1,agi:.8,def:.8,str:.4,ap:.2},restoration:Object.assign({},HEAL,{spi:.6})}
};
const ROLE={};for(const c in W)for(const s in W[c]){const w=W[c][s];ROLE[c+'/'+s]=w.heal?'치유':w.def?'탱커':(w.sp&&!(w.str>=1||w.agi>=1)?'원거리 딜':'근접 딜')}
if(W.hunter)for(const s in W.hunter)ROLE['hunter/'+s]='원거리 딜';
/* 추가효과(%) 가중치: 1% = 주 능력치 몇 점인지 (클래식 EP 표를 레벨업 기준으로 단순화)
   원거리 무기 DPS는 사냥꾼만 크게, 전사·도적은 당기기용이라 거의 안 셈 */
for(const c in W)for(const s in W[c]){const w=W[c][s];const r=ROLE[c+'/'+s];
  if(c==='hunter')Object.assign(w,{crit:10,hit:9});
  else if(r==='근접 딜')Object.assign(w,{crit:10,hit:9,rdps:.05});
  else if(r==='탱커')Object.assign(w,{dodge:12,parry:10,blockp:6,hit:4,crit:3,rdps:.03});
  else if(r==='치유')Object.assign(w,{scrit:6,rdps:Math.min(w.rdps||.35,.35)});
  else Object.assign(w,{scrit:9,shit:8,crit:c==='druid'&&s.startsWith('feral')?10:0})}
if(W.druid){Object.assign(W.druid['feral-cat'],{crit:10,hit:9});Object.assign(W.druid['feral-bear'],{dodge:12,hit:4,crit:3})}
/* 특성별 세부: 도적은 쌍수라 적중이 1순위, 무기 DPS 비중도 큼 / 무기 전사는 양손 무기 DPS·치명타 */

const WHY={rogue:'주무기 DPS가 딜을 가장 크게 정해요. 그다음 적중(8%까지)과 「회피·막기 당할 확률 감소」(6.5%까지, 특성 숙련 포함)가 같은 값, 그 뒤로 민첩 > 치명타 > 힘이에요(Method). 원거리는 당기기용이라 점수에 안 넣어요.',
  warrior:{arms:'양손 무기 DPS가 딜을 정해요. 그다음 적중(8%까지) > 치명타 > 가속 > 힘 > 민첩이에요(Method).',fury:'무기 DPS 다음으로 적중(8%까지) > 치명타 > 가속 > 힘 > 민첩, 8% 넘는 적중은 그 뒤예요(Method).',protection:'체력 > 회피·막기 감소(6.5%까지) > 적중(8%까지) > 방어 숙련(440까지) > 방어도 순이에요(Method).'},
  hunter:'원거리 무기 공격력이 딜 대부분이에요. 그다음 민첩 = 지능 > 힘이에요 — 「신중한 조준」 특성으로 지능이 전투력이 돼요(Method).',priest:{discipline:'치유량 > 5초당 마나 > 정신력 > 지능 > 치명타 순이에요. 정신력이 지능보다 앞서는 건 긴 싸움이고, 짧게 몰아치는 싸움은 마나 통이 큰 지능이 나아요(Icy Veins). 마법봉은 레벨업 사냥용이에요.',holy:'치유량 ≥ 정신력 > 5초당 마나 > 지능 > 체력 > 치명타 순이에요(Method). 마법봉은 레벨업 사냥용이에요.','shadow-magic':'적중(17%까지) > 주문력 > 치명타 > 지능 > 정신력 순이에요(Method). 마법봉은 마나 아끼는 용도예요.'},
  mage:'적중(17%까지) > 주문력 > 치명타 순이고, 그다음 가속·주문 관통·지능이에요(Method). 마법봉은 마나 아끼는 용도예요.',warlock:'적중(17%까지)·주문력이 먼저예요. 고통은 암흑 주문력, 악마는 화염·암흑 주문력, 파괴는 주문 관통이 그다음이에요(Method). 체력도 생명력 전환에 좋아요.',
  paladin:{holy:'치유량 > 지능 > 치명타 > 5초당 마나 > 정신력 순이에요(Method).',protection:'방어 숙련 > 체력 > 적중 > 회피·막기 감소 > 주문력 > 방패 막기 순이에요(Method).',retribution:'양손 무기 DPS 다음 적중 > 회피·막기 감소 > 주문력 > 힘·전투력 > 지능 순이에요(Method). 포에버는 「빛의 용사」 특성으로 지능이 주문력이 돼요.'},
  shaman:{'elemental-combat':'적중(17%까지) > 주문력 > 가속 > 치명타 > 지능 > 5초당 마나 순이에요(Method).',enhancement:'느리고 센 양손 무기가 먼저예요. 그다음 적중 8%(주문 때문에 17%까지도 도움) > 힘 > 지능 > 치명타·민첩 순이에요(Method). 지능은 고양 특성 「교묘한 정신」으로 전투력이 돼요(11월 10일 핫픽스로 100%).',restoration:'치유량 > 치명타 > 지능 > 5초당 마나 > 정신력 순이에요(Method).'},
  druid:{balance:'주문 관통 > 적중(17%까지) > 가속 > 주문력 > 치명타 > 비전·자연 주문력 순이에요(Method).','feral-cat':'포에버에서는 표범도 무기 DPS가 점수에 들어가요(발톱 공격이 무기 DPS로 정해짐, Method). 무기 DPS·회피·막기 감소·적중·민첩·힘 순이에요.','feral-bear':'체력·민첩·방어 숙련 순이에요. 곰 변신은 장비 방어도를 크게 올려서(40레벨부터 4.6배) 가죽 방어도도 많이 쳐요. 포에버는 곰도 무기 DPS가 점수에 들어가요(한손·양손 같은 값).',restoration:'치유량 > 지능 > 정신력 > 5초당 마나 > 치명타 > 가속 순이에요(Method).'}};
/* ===== 점수 공식 = forg.gg와 같은 틀 =====
   1) 기본 가중치: forg.gg 장비 추천 기본표(역할별)
   2) 시뮬이 있는 특성은 포에버 시뮬레이터(wowsims/forever, 60레벨) 값으로 덮음 — 무기 DPS·적중·치명타 1% 가치 포함
   3) 탱커는 시뮬이 딜 기준이라 생존 능력치(forg 탱커 표)를 쓰고 적중·치명타만 조금 더함 */
const FB={str:{str:1,agi:.6,ap:.5,sta:.25},agi:{agi:1,str:.5,ap:.5,sta:.2},tank:{str:1,agi:.6,ap:.5,sta:.6,def:.4,armor:.01,block:.2},heal:{heal:1,int:.6,spi:.5,mp5:1.5,sta:.1,dpsWand:.5},cast:{sp:1,int:.5,spi:.3,sta:.15,dpsWand:1},ranged:{agi:1,ap:.4,int:.3,sta:.2,dpsRanged:2.5}};
const FL={dpsMain:1.5,dpsOff:.75};
const FS={warrior:{arms:['str',{dps2h:2}],fury:['str',FL],protection:['tank',{dps1h:1.2}]},paladin:{holy:['heal',{scrit:8,mp5:1.22}],protection:['tank',{str:.7,agi:.35,sp:.55,int:.3,sta:1,def:.6,armor:.02,block:.3,dps1h:.7}],retribution:['str',{agi:.5,int:.35,sp:.3,holy:.3,sta:.2,dps2h:2}]},
  hunter:{'beast-mastery':['ranged'],marksmanship:['ranged'],survival:['ranged']},rogue:{assassination:['agi',FL],combat:['agi',FL],subtlety:['agi',FL]},
  priest:{discipline:['heal',{spi:.65,int:.5,mp5:1.6}],holy:['heal',{spi:.65,int:.5,sta:.5}],'shadow-magic':['cast',{shadow:.9}]},shaman:{'elemental-combat':['cast',{spi:.1,mp5:1,nature:.6,fire:.4}],enhancement:['str',{agi:.5,int:.35,sp:.12,sta:.2,dps2h:2}],restoration:['heal',{spi:.2,mp5:1.25}]},
  mage:{arcane:['cast',{arcane:.9}],fire:['cast',{fire:1}],frost:['cast',{frost:.8}]},warlock:{affliction:['cast',{sta:.3,shadow:.9}],demonology:['cast',{sta:.3,shadow:.8,fire:.2}],destruction:['cast',{sta:.3,shadow:.7,fire:.3}]},
  druid:{balance:['cast',{dpsWand:0,nature:.5,arcane:.5}],'feral-cat':['str',{agi:.8,dps2h:2}],'feral-bear':[null,{str:1,agi:.8,ap:.5,sta:.5,armor:.02,def:.4,dps2h:2}],restoration:['heal',{dpsWand:0,mp5:1}]}};
const WSRC={};
/* 치유사 점수: forg 기본표를 가이드 능력치 순서에 맞춤(아이템 예산 1점당 값으로 비교 — BCOST). 신성 성기사 치명타 8·5초당 마나 1.22,
   신성 사제 체력 0.5, 수양 5초당 마나 1.6, 복원 주술사 5초당 마나 1.25, 회복 드루이드 5초당 마나 1 */
const HGD={'paladin/holy':'Method','priest/holy':'Method','priest/discipline':'Icy Veins','shaman/restoration':'Method','druid/restoration':'Method'};
/* 시뮬 기본 장비가 이미 적중 상한을 채운 특성(야수·생존 사냥꾼 0.1·0.6, 방어 전사 0.4)은 적중 값이 0 가까이 나옴.
   상한 전 값은 보통 치명타 이상이라 치명타 값으로 둠. 상한 넘은 캐릭터는 hitInfo·capF가 따로 깎음 */
function simU(sim){const u=Object.assign({},sim.unscored||{});if(u.crit&&u.hit!=null&&u.hit<u.crit*.3)u.hit=u.crit;return u}
for(const c in FS)for(const s in FS[c]){if(!W[c]||!W[c][s])continue;const [b,ex]=FS[c][s];let w=Object.assign({},b?FB[b]:{},ex||{});const role=b==='tank'||s==='feral-bear'?'tank':b==='heal'?'heal':b==='cast'?'cast':'phys';
  const sim=(typeof D_SIMW!=='undefined'&&D_SIMW.specs||{})[c+'/'+s];let src='forg 기본표';
  if(sim&&role!=='tank'){const keep={sta:w.sta||0};/* 시뮬엔 마법봉이 없어 forg 기본표 값(시전자 1)을 남김 — 레벨업 중 마법봉 DPS가 0점이던 것 */if(w.dpsWand!=null)keep.dpsWand=w.dpsWand;w=Object.assign({},sim.weights,keep);const u=simU(sim);
    if(role==='cast'){w.scrit=u.crit||0;w.shit=u.hit||0}else{w.crit=u.crit||0;w.hit=u.hit||0}src='포에버 시뮬레이터 ('+(SIM_KO[sim.preset]||sim.preset)+')'}
  else if(role==='tank'){const u=sim?simU(sim):{};Object.assign(w,{dodge:12,hit:(u.hit||14)*.4,crit:(u.crit||12)*.25});if(s!=='feral-bear')Object.assign(w,{parry:10,blockp:6})}
  else if(role==='heal'){w.scrit=(ex&&ex.scrit)||6;if(HGD[c+'/'+s])src='forg 기본표 · 순서는 '+HGD[c+'/'+s]+'에 맞춤'}
  else if(role==='cast')Object.assign(w,{scrit:10,shit:15});
  else Object.assign(w,{crit:13,hit:15});
  /* 포에버 새 능력치: 회피·막기 당할 확률 감소(근접·원거리 물리 딜) · 원거리 전투력(사냥꾼) */
  if(role==='phys'||role==='tank')w.exp=(w.hit||0)*(c==='rogue'||s==='feral-cat'?1.1:.85);if(c==='hunter')w.rap=w.ap??.5;
  /* Icy Veins 포에버 우선순위(11/4): 복원 주술사는 치명타가 지능보다 위, 파괴 흑마는 치명타 > 지능 > 적중 */
  if(c==='shaman'&&s==='restoration')w.scrit=10;
  /* 포에버 야성: 변신 중 자동 공격 DPS = 낀 무기 DPS (한손·양손 구분 없음, 블리자드 개발 노트·Icy Veins) */
  if(c==='druid'&&s==='feral-cat'&&w.dps2h)w.dps1h=w.dps2h;
  if(c==='warlock'&&s==='destruction'){w.scrit=Math.max(w.scrit||0,12);w.shit=Math.min(w.shit||9,9)}
  /* 화면 표시·예전 계산용 */
  w.dps=w.dpsMain??w.dps2h??w.dps1h??0;w.rdps=w.dpsRanged??w.dpsWand??0;
  W[c][s]=w;WSRC[c+'/'+s]=src}
function dpsW(it,slot,w){if(slot==='ranged')return it.cs==='2.19'?(w.dpsWand??0):(w.dpsRanged??0);
  if(slot==='off')return w.dpsOff??((w.dpsMain??w.dps1h??0)*.35);
  if(it.sl==='2h')return (w.dps2h??w.dpsMain??w.dps1h??0)*mhSpdF(it,w);
  return (w.dpsMain??w.dps1h??(w.dps2h!=null?w.dps2h*.6:0))*mhSpdF(it,w)}
/* 도적 주무기 속도 (2026-12-01 사용자 「전투 도적 가이드」 → 「그래 그렇게 해줘」): 사악한 일격·과다출혈은 정규화(한손 2.4) — 무기 몫은 1회 공격력 W = DPS × 속도.
   시뮬 가중치(dpsMain)는 주무기 2.8초(강권의 망치, wowsims 「Combat SS」·「Slow Main Hand」 장비)로 잰 값이라, 같은 DPS면 느린 무기일수록 기술 1회가 셈.
   주무기 무기 몫 = 평타(DPS) + 기술(W ÷ 기술 간격 T) → 배율 (1 + 속도/T) ÷ (1 + 2.8/T). T = 기술 간격 어림 3.5초(기력 초당 약 13, 사악한 일격 40 + 마무리 몫) */
/* 속도 자료가 없는 무기(226개)는 같은 종류 한손 무기 속도의 가운데 값으로 어림 — 자료 없는 무기가 손해를 안 보고 1등이 되던 것(폭군 모쉬의 이빨) */
let _wspdM=null;function wSpdMed(cs){if(!_wspdM){const A={};WDM.forEach((d,id)=>{const it=IT.get(id);if(it&&/^(1h|mh|oh|2h)$/.test(it.sl)&&d.spd>0)(A[it.cs]=A[it.cs]||[]).push(d.spd)});_wspdM={};for(const k in A){const a=A[k].sort((x,y)=>x-y);_wspdM[k]=a[Math.floor(a.length/2)]}}return _wspdM[cs]||0}
function mhSpd(it){const d=WDM.get(it.id);return d&&d.spd>0?d.spd:wSpdMed(it.cs)}
function mhSpdF(it,w){const ref=w&&w.mhRef;if(!ref||!it)return 1;const sp=mhSpd(it);if(!(sp>0))return 1;const T=w.mhT||3.5;return (1+sp/T)/(1+ref/T)}
function whyOf(c){if(gmEff(c)==='solo')return {priest:'사냥용: 마법봉 DPS와 주문력·지능·정신력을 봐요. 힐 템보다 딜 템이 위로 와요.',paladin:'사냥용: 양손 무기 DPS와 힘을 봐요. 신성 성기사도 레벨업은 근접으로 해요.',shaman:'사냥용: 무기 DPS·힘과 주문력을 함께 봐요.',druid:'사냥용: 주문력·지능을 봐요(조화처럼 사냥).'}[c.cls];const v=WHY[c.cls];return typeof v==='string'?v:(v&&v[c.spec])||''}
/* Method(method.gg) 포에버 능력치 순서 — 2026-12-01 크롬으로 읽음. 「~」는 그대로 보여 줄 글(가속처럼 앱 점수에 없는 능력치·상한). 근접은 무기 DPS를 맨 앞에 둠(Method 장비 쪽 설명). 야성 드루이드는 Method에 순서가 없어 앱 계산 그대로 */
const PRIO_G={"rogue/combat": ["dps", "hit=exp", "agi", "crit", "str"], "rogue/assassination": ["dps", "hit=exp", "agi", "crit", "str"], "rogue/subtlety": ["dps", "hit=exp", "agi", "crit", "str"], "shaman/enhancement": ["dps", "hit", "str", "int", "crit=agi"], "shaman/elemental-combat": ["~적중 % (17%까지)", "sp", "~가속", "scrit", "int", "mp5"], "shaman/restoration": ["heal", "scrit", "int", "mp5", "spi"], "druid/balance": ["spen", "~적중 % (17%까지)", "~가속", "sp", "scrit", "arcane=nature"], "druid/restoration": ["heal", "int", "spi", "mp5", "scrit", "~가속"], "hunter/beast-mastery": ["rdps", "agi=int", "str"], "hunter/marksmanship": ["rdps", "agi=int", "str"], "hunter/survival": ["rdps", "agi=int", "str"], "mage/arcane": ["~적중 % (17%까지)", "sp", "scrit", "spen", "~가속", "int"], "mage/fire": ["~적중 % (17%까지)", "sp", "scrit", "~가속", "spen", "int"], "mage/frost": ["~적중 % (17%까지)", "sp", "scrit", "~가속", "int", "spen"], "paladin/holy": ["heal", "int", "scrit", "mp5", "spi", "~가속"], "paladin/protection": ["def", "sta", "hit", "exp", "sp", "blockp"], "paladin/retribution": ["dps", "hit", "exp", "sp", "str=ap", "int"], "priest/holy": ["~치유량 ≥ 정신력", "mp5", "int", "sta", "scrit"], "priest/discipline": ["heal", "mp5", "spi", "int", "scrit"], "priest/shadow-magic": ["~적중 % (17%까지)", "sp", "scrit", "int", "spi"], "warlock/affliction": ["~적중 % (17%까지)", "sp", "shadow", "spen", "scrit", "int"], "warlock/demonology": ["~적중 % (17%까지)", "sp", "fire=shadow", "spen", "scrit", "~가속"], "warlock/destruction": ["~적중 % (17%까지)", "spen", "sp", "~가속", "fire", "shadow"], "warrior/arms": ["dps", "~적중 % (8%까지)", "crit", "~가속", "str", "agi"], "warrior/fury": ["dps", "~적중 % (8%까지)", "crit", "~가속", "str", "agi"], "warrior/protection": ["sta", "~회피·막기 당할 확률 감소 % (6.5%까지)", "~적중 % (8%까지)", "~방어 숙련 (440까지)", "armor", "crit"]};
/* 아이템 예산 1점당 비용(체력 = 1) — 포에버 희귀·영웅 방어구 1195개에서 맞춘 값(치명타·적중은 1%당). 능력치 순서를 1점이 아니라 「같은 예산」으로 비교할 때 씀 */
const BCOST={str:1.017,agi:.978,sta:1,int:.935,spi:.967,heal:.42,sp:.64,mp5:2.065,scrit:13.16,crit:13.16,hit:10.26,shit:10.26,ap:.507,def:1.267};
/* 가이드 순서(PRIO_G)와 앱 점수 순서가 다르면 앱 순서를 돌려줌 — 딜러·탱커는 시뮬 값을 그대로 두고 화면에 알리기만 */
function prioGap(c){const G=PRIO_G[c.cls+'/'+c.spec];if(!G)return '';const w=wOf_(c);const v=k=>w[k]/BCOST[k];
  const grp=G.filter(x=>x[0]!=='~').map(x=>x.split('=').filter(k=>BCOST[k]&&w[k]>0)).filter(g=>g.length);if(grp.length<2)return '';
  let bad=0;for(let i=0;i<grp.length;i++)for(let j=i+1;j<grp.length;j++)for(const a of grp[i])for(const b of grp[j])if(v(a)<v(b))bad++;
  return bad?[].concat(...grp).sort((a,b)=>v(b)-v(a)).map(k=>STAT_KO[k]).join(' > '):''}
function prioLine(c){const w=wOf(c);const nm=k=>k==='dps'?'무기 DPS':k==='rdps'?'원거리 DPS':/crit|hit|dodge|parry|blockp/.test(k)?STAT_KO[k].replace(' %',' %'):STAT_KO[k];
  /* '장비 한 칸에 흔히 붙는 양' × 1당 값으로 줄 세움 — 흔한 양은 내 레벨 −12~내 레벨 템에서 그 능력치가 붙은 값의 가운데(statTyp).
     예전엔 %는 1, 나머지는 다 5로 쳐서 치유량(한 칸에 20~40)이 낮게 잡혀 수양 사제가 「치명타 % > 치유량」으로 보였음 (사용자 2026-11-27) */
  /* 계열 주문력(화염·암흑 …)은 일반 주문력과 같은 양으로 — 한 칸에 붙는 양이 더 커서 「화염 주문력 > 주문력」으로 보였음(일반 주문력이 모든 주문에 붙어 더 좋음) */
  /* 가이드 순서가 있으면 그것(Method): 계산 순서는 한 칸에 붙는 양 기준이라 전투력이 민첩보다 앞에 나오는 등 가이드와 달라 보였음 (사용자 2026-12-01 「가이드는 웬만하면 Method」) */
  const G=PRIO_G[c.cls+'/'+c.spec];if(G)return G.map(x=>x[0]==='~'?x.slice(1):x.split('=').map(nm).join(' = '));
  const typ=prioTyp(c);
  return Object.entries(w).filter(([k,v])=>v>0&&(STAT_KO[k]||k==='rdps')&&k!=='armor'&&!TIPK.has(k)).map(([k,v])=>[k,v*typ(k)]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>nm(k))}
function prioTyp(c){const T=statTyp(c);return k=>/^(crit|hit|scrit|shit|dodge|parry|blockp)$/.test(k)?1:k==='dps'||k==='rdps'?4:/^(fire|frost|shadow|arcane|nature|holy)$/.test(k)?(T.sp||5):(T[k]||5)}
const _typ=new Map();function statTyp(c){const L=c.lv||60,key=Math.floor(L/3);if(_typ.has(key))return _typ.get(key);if(typeof ITEMS==='undefined')return {};
  const A={};for(const it of ITEMS){const lv=it.lv||1;if(lv>L||lv<L-12||!it.st)continue;for(const k in it.st){const v=it.st[k];if(v>0)(A[k]=A[k]||[]).push(v)}}
  const T={};for(const k in A){const a=A[k].sort((x,y)=>x-y);if(a.length>=5)T[k]=a[Math.floor(a.length/2)]}_typ.set(key,T);return T}

/* ----- 아이템 ----- */
const SRC=D_SRC.split('\n').filter(Boolean).map((l,i)=>{const [k,label,href,fl]=l.split('~');const o={k:+k,label,href:href||''};/* forg 출처 종류 6~9 = 상인 판매(얼라이언스·호드 상인 따로 · 평판 상인 · PvP 보상) → 상인(5)으로. 예전엔 「❓ 나오는 곳 몰라요」로 「퀘스트+던전」에서 빠졌음 (픽스 시직스·델리아나 상인 템, 감시관 인장) */if(o.k>=6&&o.k<=9&&/^(상인 · |평판 보상|PvP)/.test(label||''))o.k=5;if(fl==='r')o.raid=1;if(fl==='p')o.pvp=1;if(fl==='e')o.ev=1;/* 행사 때만 받는 보상(다크문 축제 상품권·카드, 구루바시 투기장) — build.py가 4번째 칸 e */if(typeof D_SRCREP!=='undefined'&&D_SRCREP[i])o.rp=D_SRCREP[i];/* 끝내려면 평판이 필요한 퀘스트 [세력, 단계] */
  if(o.k===0){o.dg=(href||'').replace('dg:','').split('#')[0];const p=label.split(' · ');o.dn=p[0];o.boss=p.slice(1).join(' · ')}
  if(o.k===1)o.qn=label.replace(/^퀘스트 · /,'');
  return o});
/* 포에버: 적중·치명타는 근접·원거리·주문이 하나 → 두 칸에 같은 값 (직업마다 보는 칸이 달라서) */
function normST(st){const h=Math.max(st.hit||0,st.shit||0),c=Math.max(st.crit||0,st.scrit||0);if(h){st.hit=st.shit=h}if(c){st.crit=st.scrit=c}return st}
const ITEMS=D_ITEMS.split('\n').filter(Boolean).map(l=>{const f=l.split('|');const st={};for(const tok of (f[5]||'').split(' ')){const m=tok.match(/^(mp5|[a-z]+)(-?[\d.]+)$/);if(m)st[m[1]]=+m[2]}normST(st);
  return {id:+f[0],lv:parseInt(f[1])||1,est:/\?/.test(f[1]),nr:/!/.test(f[1])/* 게임에 착용 레벨 제한 없음(build.py 「!」) — 숫자는 얻는 레벨 어림 */,sl:f[2],cs:f[3],q:f[4]||'c',st,eff:f[6]==='1',src:f[7]?f[7].split(';').map(Number):[],mask:+f[8],ph:f[9]||'',allow:f[10]?f[10].split(','):null,prof:f[11]||'',nm:f[12],ic:f[13]||''}}).filter(i=>i.lv<=60);/* 착용 레벨 60 넘는 템(다른 확장팩 자료)은 뺌 */
const IT=new Map(ITEMS.map(i=>[i.id,i]));
/* 무기 공격력 최소·최대·속도 (build.py _wdmg · a 게임 툴팁 · w wowf.io) — 점수(mhSpdF)와 실제 수치(gearcalc GC_WD)가 같이 씀 */
const WDM=new Map();if(typeof D_WDMG==='string')D_WDMG.split(';').forEach(x=>{if(!x)return;const f=x.split(',');WDM.set(+f[0],{lo:+f[1],hi:+f[2],spd:+f[3],src:f[4]})});
const ICO=n=>n?'https://wow.zamimg.com/images/wow/icons/medium/'+String(n).toLowerCase()+'.jpg':'';
/* 카드 제목 앞 이모지 → 게임 아이콘 (제목 글자는 그대로) */
const H_ICO={'🧹':'inv_misc_bag_08','🎒':'inv_misc_bag_08','🧩':'trade_engineering','📱💻':'inv_misc_enggizmos_19','📜':'inv_misc_note_06','📌':'inv_misc_pocketwatch_02','📅':'img/ui-book.png','💾':'inv_misc_book_11','💡':'inv_misc_book_09','🏳️':'inv_shirt_guildtabard_01','🏰':'img/ui-eye.png','🎁':'inv_misc_gift_01','⭐':'img/ui-target.png','⬆️':'img/ui-shield.png','⚖️':'inv_misc_gear_01','⚔️':'inv_sword_04','⏱️':'inv_misc_pocketwatch_01'};
const H_RE=new RegExp('<h3([^>]*)>('+Object.keys(H_ICO).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\s*','g');
function hIco(h){return h.replace(H_RE,(m,a,e)=>'<h3'+a+'>'+gic(H_ICO[e],'h'))}
/* 버튼용 게임 아이콘: img/ 로 시작하면 앱 안 그림, 아니면 와우 아이콘 이름 */
const gic=(n,cls)=>n?'<span class="gic'+(cls?' '+cls:'')+'" style="background-image:url('+(/^img\//.test(n)?n:ICO(n))+')"></span>':'';

/* ----- 던전 ----- */
const DGS=D_DGL.split('\n').filter(Boolean).map(l=>{const [slug,ko,en,loc,fit,rg,cnt,st,wy,old]=l.split('|');const r=(rg||'').split(/[–-]/).map(Number);return {slug,ko,en,loc,fit:+fit||r[0]||0,lo:r[0]||+fit,hi:r[1]||r[0]||+fit,cnt,bosses:[],q:[],soon:st==='soon',wy:+wy||0,old:old||''}}).filter(d=>!/오그리마|언더시티|썬더 블러프/.test(d.loc));
const DG=Object.fromEntries(DGS.map(d=>[d.slug,d]));
D_DQ.split('\n').filter(Boolean).forEach(l=>{const f=l.split('|');const d=DG[f[1]];if(!d)return;
  if(f[0]==='B'){d.bosses=(f[2]||'').split(';').filter(Boolean).map(x=>{const i=x.indexOf('=');return {slug:x.slice(0,i),nm:x.slice(i+1)}});return}
  if(f[3]==='horde')return;
  d.q.push({id:+f[2],side:f[3],lv:+f[4],min:+f[5],nm:f[6],obj:f[7],start:f[8],pre:+f[9]||0,rw:(f[10]||'').split(',').filter(Boolean).map(Number),boss:(f[11]||'').split(';').filter(Boolean),choose:f[12]==='1',kind:f[13],cls:+f[14]||0,ind:f[15]==='1',sin:f[16]||'',xpre:f[17]?f[17].split(',').map(Number):[]})});
DGS.forEach(d=>d.q.sort((a,b)=>a.lv-b.lv));

/* ----- 레벨링 경로 ----- */
const QGM={};if(typeof D_QGAME!=='undefined')for(const [id,lv,m] of D_QGAME)if(m>0)QGM[id]=m;
const ROUTE={};{let cur=null,sec=null;for(const l of D_LVL.split('\n')){if(!l)continue;
  if(l[0]==='@'){cur=ROUTE[l.slice(1)]=[];continue}
  if(l[0]==='#'){const [a,b,z]=l.slice(1).split('|');sec={a:+a,b:+b,z,q:[]};cur.push(sec);continue}
  const f=l.split('|');if(!sec)continue;sec.q.push({lv:+f[0],min:+f[1]||Math.max(1,+f[0]-5),nm:f[2],gz:f[3],gv:f[4],xy:f[5],ch:+f[6]||0,pre:+f[7]||0,obj:f[8]||'',id:+f[9]||0,sz:sec.z.split(' · ')[0]});const r=sec.q[sec.q.length-1];if(QGM[r.id])r.min=QGM[r.id]}}
/* 레벨업 동선에만 있고 퀘스트 DB엔 아직 없는 퀘스트(새 포에버 퀘스트 등): 동선 자료(이름·레벨·주는 NPC·좌표·목표)로 채움 — 없으면 동선에서 빠지거나 이름 없이 나옴 */
const RQ=new Map();for(const k in ROUTE)for(const S of ROUTE[k])for(const x of S.q)if(x.id&&!RQ.has(x.id))RQ.set(x.id,x);
function rqAsQ(id){const x=RQ.get(id);if(!x)return null;return {id,n:x.nm,lv:x.lv,m:x.min,z:x.gz||x.sz,o:x.obj,g:(x.gv||x.xy)?[x.gv||'',x.gz||x.sz,x.xy||'','npc']:null,r:null,t:[],rt:1}}

/* ----- 얻을 수 있는 레벨: 아이템 착용 레벨보다 퀘스트·던전 레벨이 높으면 그걸 따른다 ----- */
{const QMIN={};for(const k in ROUTE)for(const S of ROUTE[k])for(const q of S.q){if(QMIN[q.nm]==null||q.min<QMIN[q.nm])QMIN[q.nm]=q.min}
 const RW={};DGS.forEach(d=>d.q.forEach(q=>q.rw.forEach(id=>{RW[id]=Math.min(RW[id]??99,Math.max(q.min,d.lo))})));/* 던전 퀘스트 보상은 던전에 들어가야(최소 레벨) 받음 */
 const DGKO={};DGS.forEach(d=>{DGKO[d.ko]=d;if(d.old)DGKO[d.old]=d});
 for(const it of ITEMS){let ob=99;
   if(RW[it.id]!=null)ob=Math.min(ob,RW[it.id]);
   for(const i of it.src){const s=SRC[i];if(!s)continue;let v=it.lv;
     if(s.k===0&&DG[s.dg])v=DG[s.dg].lo;
     else if(s.k===1){const m=s.qn.match(/^(.+?) · 퀘스트 보상$/);const qm=(s.href||'').match(/(?:quest=|\/quest\/)(\d+)/);/* forg 출처는 /forever/quest/번호 꼴 — 예전엔 quest= 꼴만 읽어 포에버 퀘스트 보상 300여 개가 퀘스트 레벨이 아닌 템 레벨로 일찍 추천됐음(뾰족부리 구출 51레벨 보상이 40레벨부터) */if(m&&DGKO[m[1]])v=Math.max(DGKO[m[1]].lo,RW[it.id]??0);else if(qm&&typeof D_QLV!=='undefined'&&D_QLV[qm[1]]!=null)v=Math.max(it.lv,D_QLV[qm[1]]);else if(QMIN[s.qn]!=null)v=QMIN[s.qn]}
     ob=Math.min(ob,v);(it._sv=it._sv||[]).push([s,v])}
   it.ob=Math.max(it.lv,ob===99?it.lv:ob);
   if(it._sv&&it._sv.length<2)delete it._sv;else if(RW[it.id]!=null)it._rw=RW[it.id];/* 출처가 여럿이면 출처별 레벨을 남겨 obOf에서 씀 */
   /* 착용 레벨·얻는 레벨을 모르는 장비(Lv 1로 잡힌 것)는 능력치 총량으로 레벨을 어림 */
   if(it.ob<=1){const t=it.st;const S=['str','agi','sta','int','spi'].reduce((a,k)=>a+(t[k]||0),0)+Math.max(t.sp||0,t.heal||0)*.45+(t.ap||0)*.5+(t.dps||0)*.6+(t.mp5||0)*2+((t.crit||0)+(t.hit||0)+(t.scrit||0)+(t.shit||0))*8;
     if(S>8){it.ob=Math.min(60,Math.round(S*(it.sl==='2h'?.6:.85)));it.lv=it.ob;it.est=true}}}}

/* ----- 대륙 ----- */
const CONT={};'엘윈 숲,던 모로,서부 몰락지대,모단 호수,붉은마루 산맥,그늘숲,저습지,은빛소나무 숲,힐스브래드 구릉지,아라시 고원,가시덤불 골짜기,저주받은 땅,황야의 땅,슬픔의 늪,알터랙 산맥,동부 내륙지,이글거리는 협곡,불타는 평원,서부 역병지대,동부 역병지대,티리스팔 숲,스톰윈드,아이언포지'.split(',').forEach(z=>CONT[z]='동부 왕국');
'텔드랏실,어둠의 해안,잿빛 골짜기,돌발톱 산맥,불모의 땅,먼지진흙 습지대,잊혀진 땅,페랄라스,버섯구름 봉우리,타나리스,아즈샤라,악령의 숲,운고로 분화구,여명의 설원,실리더스,다르나서스'.split(',').forEach(z=>CONT[z]='칼림도어');CONT['제프라스 섬']='제프라스 섬';
const CONT_IC={'동부 왕국':'🏰','칼림도어':'🌴','제프라스 섬':'🏝️'};
const contTag=z=>CONT[z]?'<span class="tag ct">'+CONT_IC[CONT[z]]+' '+CONT[z]+'</span>':'';
/* 대륙을 넘어갈 때 (얼라이언스 배) */
/* 포에버 배(2026-11 기준, 블리자드 발표·method.gg·conquestcapped): 스톰윈드 항구↔아우버다인(새) · 메네실 → 사우스쇼어 → 아우버다인 → 메네실 한쪽 방향 순환(새) · 메네실↔테라모어 · 아우버다인↔루테란 · 톱니항↔무법항 · 스팀휘들 항구(타나리스)↔화약심지 항구(강물터, 새, 양 진영) */
const BOAT='동부 왕국 ↔ 칼림도어: <b>스톰윈드 항구</b>에서 어둠의 해안 <b>아우버다인</b>으로 바로 가는 배가 생겼어요(포에버). 저습지 <b>메네실 항구</b> 배는 <b>사우스쇼어</b>(힐스브래드)를 거쳐 아우버다인으로 돌아요(한쪽 방향). 메네실 ↔ 테라모어 배도 그대로예요.';
/* 지역 사이를 배로 건너면 빠른 곳 — 동선 단계가 이 두 지역 사이를 오가면 안내 */
const BOATS=[[['힐스브래드 구릉지'],['저습지','어둠의 해안','가시덤불 골짜기','스톰윈드','엘윈 숲'],'사우스쇼어(힐스브래드)는 저습지 메네실 항구에서 배를 타면 바로 가요(메네실 → 사우스쇼어 → 아우버다인 순서로 도는 배).'],
  [['강물터'],['타나리스'],'강물터 화약심지 항구 ↔ 타나리스 스팀휘들 항구 사이에 배가 있어요(양 진영).'],
  [['어둠의 해안','텔드랏실','잿빛 골짜기'],['스톰윈드','엘윈 숲','서부 몰락지대','붉은마루 산맥','그늘숲'],'스톰윈드 항구 ↔ 아우버다인(어둠의 해안) 배가 새로 생겼어요.'],
  [['가시덤불 골짜기'],['불모의 땅','먼지진흙 습지대','타나리스'],'가시덤불 골짜기 무법항 ↔ 불모의 땅 톱니항 배를 타면 빨라요.']];
function boatTip(za,zb){if(!za||!zb||za===zb)return '';for(const [A,B,t] of BOATS)if((A.includes(za)&&B.includes(zb))||(A.includes(zb)&&B.includes(za)))return t;return ''}


/* ===================== 저장 ===================== */
/* 새 화면(예전엔 미리보기에만) — 2026-11-19 실제 사이트에 정식으로 넣음. 코드 곳곳의 PV는 「새 화면」 뜻으로 남김 */
const PV=true;
/* 미리보기(preview/ 주소): 실제 기록(wowf2)은 처음에 읽어 오기만 하고, 고친 건 따로(wowf2_pv) 저장 · 기기 연동 끔 → 실제 앱 기록은 안 바뀜
   시험용 칸(?qa): 실제 기록을 읽지도 않고 시험 캐릭터 하나로 시작, wowf2_qa에만 저장 · 연동 끔 */
const KEY=QA?'wowf2_qa':PVP?'wowf2_pv':'wowf2';
const QA_DB=()=>({cur:'qa1',list:[{id:'qa1',name:'시험 캐릭터',race:'human',cls:'warrior',spec:'protection',lv:30,eq:{},fq:{},dq:{}}]});
let DB=(()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||(PVP&&!QA?localStorage.getItem('wowf2'):null));if(o&&o.list)return o}catch(e){}return QA?QA_DB():{cur:null,list:[]}})();
/* 예전 전투정보실 연결로 레벨이 글자('38')로 저장된 캐릭터 → 숫자로 (레벨+3 같은 계산이 '383'이 되던 문제) */
DB.list.forEach(c=>{if(c&&typeof c.lv!=='number')c.lv=Math.max(1,Math.min(60,parseInt(c.lv)||1))});
/* 장비 칸(eq)이 없는 캐릭터 기록 → 빈 장비 칸으로 (없으면 첫 화면이 「불러오는 중…」에서 멈췄음) */function eqFix(L){(L||[]).forEach(c=>{if(c&&(!c.eq||typeof c.eq!=='object'))c.eq={}})}eqFix(DB.list);
/* 애드온 v3.8.0 이하가 남긴 1970년부터 센 접속 시간(그때 같이 들어온 돈 0도) 정리 */
DB.list.forEach(c=>{if(!c)return;if(c.sess&&!(c.sess.secs<=259200)){delete c.sess;if(c.gold===0)delete c.gold}(c.jl||[]).forEach(e=>{if(e.ss>259200){e.ss=0;e.sx=0}})});
let SAVE_ERR=0;const saveRaw=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){/* 저장 공간이 모자라면 조용히 실패해 새로고침하면 사라졌음 */SAVE_ERR=Date.now();try{toast('저장 공간이 모자라 저장하지 못했어요')}catch(_){}}};
/* 다른 탭·창에서 저장하면 이 탭 기록도 그걸로 바꿈 — 예전엔 먼저 열려 있던 탭이 저장하면서 다른 탭에서 바꾼 레벨·찜을 덮고 지운 캐릭터를 되살림 · 보고 있던 캐릭터는 그대로 */
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{const o=JSON.parse(e.newValue);if(!o||!Array.isArray(o.list))return;eqFix(o.list);const cur=DB.cur;DB=o;
  if(cur&&DB.list.some(x=>x.id===cur))DB.cur=cur;else if(!DB.list.some(x=>x.id===DB.cur))DB.cur=DB.list[0]?DB.list[0].id:null;stRe()}catch(_){}});
/* 입력 중(이름·백업 코드·메모 등)이면 칸에서 나온 뒤에 다시 그림 — 쓰던 글이 지워지지 않게 */
function stRe(){if(document.querySelector('input:focus,textarea:focus')){if(!stRe.w){stRe.w=1;document.addEventListener('focusout',()=>setTimeout(()=>{stRe.w=0;stRe()},0),{once:true})}return}rerender(true)}
/* 저장할 때 지금 캐릭터에 고친 시각을 남기고(기기 연동 합치기용), 연동 중이면 몇 초 뒤 올림 */
const save=()=>{const c=DB.list.find(x=>x.id===DB.cur);if(c)c._t=Date.now();saveRaw();syQueue()};
/* ===== 📱💻 휴대폰·컴퓨터 자동 연동: 내 GitHub 비공개 Gist 한 개에 기록을 두고 서로 맞춤 =====
   토큰(gist 권한만)은 이 기기 브라우저에만 저장. 캐릭터마다 더 늦게 고친 쪽이 이김. 지운 캐릭터는 지운 시각을 같이 남김 */
const SYNC_K='wfh_sync',SYNC_DESC='wowf-helper sync (와포 도우미 기록)',SYNC_F='wowf-helper.json';
let SY=(()=>{if(SBX)return {};try{return JSON.parse(localStorage.getItem(SYNC_K))||{}}catch(e){return {}}})();
/* 아이폰: 사파리와 「홈 화면에 추가」한 앱은 기록 칸(localStorage)이 따로라 앱을 처음 열면 빈 화면이었음.
   iOS 17.2부터 홈 화면에 추가할 때 사파리 쿠키는 앱으로 복사됨 → 연동 코드를 이 앱 주소에만 쓰는 쿠키로도 들고 있다가,
   홈 화면 앱을 처음 열 때(연동 전) 그 코드로 저절로 연결해 기록을 가져옴 */
const SYC_K='wfh_sc',SYC_P=location.pathname.replace(/[^/]*$/,'');
function syCookie(){if(SBX)return;try{const v=SY.bid&&SY.key?SY.bid+'-'+SY.key:'';document.cookie=SYC_K+'='+(v?encodeURIComponent(v)+'; Max-Age=34560000':'; Max-Age=0')+'; Path='+SYC_P+'; Secure; SameSite=Strict'}catch(e){}}
const syCookieGet=()=>{try{const m=document.cookie.match(new RegExp('(?:^|; )'+SYC_K+'=([^;]+)'));return m?decodeURIComponent(m[1]):''}catch(e){return ''}};
const sySave=()=>{if(SBX)return;try{localStorage.setItem(SYNC_K,JSON.stringify(SY))}catch(e){}syCookie()};
let syT=null,syBusy=false,syHold=0;
const syOn=()=>!SBX&&(!!(SY.bid&&SY.key)||!!(SY.tok&&SY.gid));const SBX_SY='시험용 칸에서는 기기 연동이 꺼져 있어요';
/* 「되돌리기」 알림이 떠 있는 동안(6초)은 올리지 않고 기다림: 되돌릴 수 있는 바뀜이 다른 기기로 먼저 퍼지지 않게 */
function syQueue(){if(!syOn())return;clearTimeout(syT);syT=setTimeout(()=>syPush(),Math.max(4000,syHold-Date.now()+300))}
async function syGh(path,opt){const r=await fetch('https://api.github.com'+path,Object.assign({cache:'no-store'},opt||{},{headers:{'Authorization':'Bearer '+SY.tok,'Accept':'application/vnd.github+json','Content-Type':'application/json'}}));
  if(!r.ok){const e=new Error(String(r.status));e.status=r.status;throw e}return r.status===204?null:r.json()}
/* 캐릭터 말고도 애드온으로 받은 계정 공용 자료(게임 퀘스트 위치·동굴 입구·받은/반납한 자리)도 같이 맞춤 */
const syBody=()=>JSON.stringify({v:1,t:Date.now(),cur:DB.cur,list:DB.list,del:DB.del||{},gq:DB.gq||{},ent:DB.ent||[],gobs:DB.gobs||{},gql:DB.gql||{},gjp:DB.gjp||{}});
function syMergeGame(R){let local=false,remote=false;
  const A=DB.gq||{},B=R.gq||{},q={...A};
  for(const id in B){const a=A[id],b=B[id];if(b&&(!a||(b.at||0)>(a.at||0))){q[id]=b;local=true}}
  for(const id in A){const b=B[id];if(!b||(A[id].at||0)>(b.at||0))remote=true}
  if(Object.keys(q).length)DB.gq=q;
  const GA=DB.gobs||{},GB=R.gobs||{},go=JSON.parse(JSON.stringify(GA));
  for(const id in GB){go[id]=go[id]||{};for(const k in GB[id])if(go[id][k]===undefined){go[id][k]=GB[id][k];local=true}}
  for(const id in GA)for(const k in GA[id])if(!GB[id]||GB[id][k]===undefined)remote=true;
  if(Object.keys(go).length)DB.gobs=go;
  /* v3.8: 받을 수 있었던 레벨은 낮은 쪽, 목표 자리는 없는 것만 더함 */
  {const LA=DB.gql||{},LB=R.gql||{},lo={...LA};for(const id in LB){if(!(lo[id]<=LB[id])){lo[id]=LB[id];local=true}}for(const id in LA)if(!(LB[id]<=LA[id]))remote=true;if(Object.keys(lo).length){DB.gql=lo;if(local)gObsApply()}}
  {const JA=DB.gjp||{},JB=R.gjp||{},jo=JSON.parse(JSON.stringify(JA));for(const id in JB){jo[id]=jo[id]||{};for(const j in JB[id])if(!jo[id][j]){jo[id][j]=JB[id][j];local=true}}for(const id in JA)for(const j in JA[id])if(!JB[id]||!JB[id][j])remote=true;if(Object.keys(jo).length)DB.gjp=jo}
  const EA=DB.ent||[],EB=Array.isArray(R.ent)?R.ent:[],eo=EA.map(e=>({...e}));const same=(x,y)=>x.z===y.z&&x.n===y.n&&Math.hypot(x.x-y.x,x.y-y.y)<4;
  EB.forEach(e=>{const o=eo.find(y=>same(y,e));if(o){if((e.c||1)>(o.c||1)){o.c=e.c;local=true}}else{eo.push({...e});local=true}});
  EA.forEach(e=>{const o=EB.find(y=>same(y,e));if(!o||(e.c||1)>(o.c||1))remote=true});
  if(eo.length)DB.ent=eo.slice(-400);
  return {local,remote}}
/* 게임에서 불러온 것(애드온 코드)은 「불러온 시각」으로 따로 비교: 다른 기기에서 나중에 사소한 걸 고쳐도 더 새로 불러온 장비·가방이 지워지지 않게 */
const SY_IMP=['eq','eqv','bag','bank','gold','rep','ql','qp','lv','tal','wsk','taxi','sess','xp','profLv','profs','imported','spec','fsT','fsName','realm'];
const impT=c=>(c&&c.imported&&c.imported.t)||0;
/* 둘 중 이긴 쪽(w)에 진 쪽(o)의 더 새 불러오기와 끝낸 퀘스트 표시를 합침. 바뀌면 true */
function syFold(w,o){let ch=false;
  if(impT(o)>impT(w)){SY_IMP.forEach(k=>{if(k in o&&JSON.stringify(w[k])!==JSON.stringify(o[k])){w[k]=JSON.parse(JSON.stringify(o[k]));ch=true}})}
  ['mq','dq','fq'].forEach(k=>{const A=o[k];if(!A||typeof A!=='object')return;const B=w[k]=w[k]||{};for(const id in A)if(A[id]&&!B[id]){B[id]=A[id];ch=true}});
  /* 플레이 일지: 두 기기 줄을 시각(t)으로 합침 */
  if(Array.isArray(o.jl)&&o.jl.length){const A=w.jl=Array.isArray(w.jl)?w.jl:[];const has=new Set(A.map(x=>x&&x.t));const add=o.jl.filter(x=>x&&!has.has(x.t));
    if(add.length){w.jl=A.concat(JSON.parse(JSON.stringify(add))).sort((x,y)=>x.t-y.t).slice(-300);ch=true}}
  /* 메모: 퀘스트 메모는 이긴 쪽에 없는 번호만 더함(지운 메모는 ''로 남겨 되살아나지 않음) · 지도 핀은 만든 시각(at)으로 합치고 지운 핀(x)은 양쪽에서 지움 */
  if(o.notes&&typeof o.notes==='object'){const a=o.notes,N=w.notes=w.notes&&typeof w.notes==='object'?w.notes:{};
    if(a.q&&typeof a.q==='object'){N.q=N.q||{};for(const id in a.q)if(!(id in N.q)){N.q[id]=a.q[id];ch=true}}
    const X=new Set([...(N.x||[]),...(a.x||[])]);if(X.size>(N.x||[]).length){N.x=[...X].slice(-300);ch=true}
    const P=N.p=Array.isArray(N.p)?N.p:[];for(let i=P.length-1;i>=0;i--)if(P[i]&&X.has(P[i].at)){P.splice(i,1);ch=true}
    (Array.isArray(a.p)?a.p:[]).forEach(n=>{if(n&&n.at&&!X.has(n.at)&&!P.some(y=>y&&y.at===n.at)){P.push(JSON.parse(JSON.stringify(n)));ch=true}})}
  return ch}
const syNm=c=>((c&&c.name)||'').trim().toLowerCase()+'|'+((c&&c.cls)||'');
function syMerge(R,join){if(!R||!Array.isArray(R.list))return {local:false,remote:false};
  const del=Object.assign({},DB.del||{});for(const k in R.del||{})del[k]=Math.max(del[k]||0,R.del[k]);
  const rm={};R.list.forEach(x=>{rm[x.id]=x});const out=[];let local=false,remote=false;const seen=new Set();
  DB.list.forEach(l=>{seen.add(l.id);const r=rm[l.id];
    if(r&&(r._t||0)>(l._t||0)){const w=JSON.parse(JSON.stringify(r));if(syFold(w,l))remote=true;out.push(w);local=true}
    else{const ch=!!r&&syFold(l,r);out.push(l);if(ch)local=true;if(!r||(l._t||0)>(r._t||0)||ch)remote=true}});
  R.list.forEach(r=>{if(!seen.has(r.id)){out.push(r);local=true}});
  out.forEach(c=>{if(c&&typeof c.lv!=='number')c.lv=Math.max(1,Math.min(60,parseInt(c.lv)||1))});
  let list=out.filter(x=>{const dd=del[x.id];if(dd&&dd>=(x._t||0)){if(rm[x.id])remote=true;if(DB.list.some(y=>y.id===x.id))local=true;return false}return true});
  /* 같은 이름·직업 캐릭터가 두 기기에서 따로 만들어졌으면 하나로: 게임에서 더 늦게 불러온 쪽(없으면 더 늦게 고친 쪽)을 남기고 나머지는 합친 뒤 지움 */
  const grp={};list.forEach(c=>{const k=syNm(c);if(k.length>1)(grp[k]=grp[k]||[]).push(c)});
  const drop=new Set();let curTo=null;
  Object.values(grp).forEach(g=>{if(g.length<2)return;g.sort((a,b)=>(impT(b)-impT(a))||((b._t||0)-(a._t||0)));const keep=g[0];
    g.slice(1).forEach(x=>{syFold(keep,x);drop.add(x.id);del[x.id]=Math.max(del[x.id]||0,x._t||0,Date.now());if(x.id===DB.cur)curTo=keep.id});keep._t=Math.max(keep._t||0,...g.map(x=>x._t||0));local=true;remote=true});
  if(drop.size)list=list.filter(c=>!drop.has(c.id));
  if(JSON.stringify(del)!==JSON.stringify(R.del||{}))remote=true;
  DB.list=list;DB.del=del;if(curTo)DB.cur=curTo;
  {const gm=syMergeGame(R);if(gm.local)local=true;if(gm.remote)remote=true}
  /* QR·링크로 처음 연결할 때는 다른 기기에서 보던 캐릭터를 바로 보여 줌 */
  if(join&&R.cur&&list.some(x=>x.id===R.cur)&&DB.cur!==R.cur){DB.cur=R.cur;local=true}
  if(!DB.cur||!list.some(x=>x.id===DB.cur))DB.cur=(list.find(x=>x.id===R.cur)||list[0]||{}).id||null;
  return {local,remote}}
/* --- 연동 코드 방식: textdb.dev 에 「암호화한」 기록을 둠. 코드 = 저장 번호-열쇠, 열쇠는 기기 밖으로 안 나감 --- */
const JB='https://jsonblob.com/api/jsonBlob';
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
let _syK=null;async function syCK(){if(_syK&&_syK.k===SY.key+SY.bid)return _syK.c;const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(SY.key),'PBKDF2',false,['deriveKey']);
  const c=await crypto.subtle.deriveKey({name:'PBKDF2',salt:new TextEncoder().encode('wfh-sync:'+SY.bid),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);_syK={k:SY.key+SY.bid,c};return c}
async function syZip(txt,zip){if(typeof CompressionStream==='undefined')return null;const s=new Blob([txt]).stream().pipeThrough(zip?new CompressionStream('gzip'):new DecompressionStream('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function syEnc(txt){const iv=crypto.getRandomValues(new Uint8Array(12));const z=await syZip(txt,true);const data=z||new TextEncoder().encode(txt);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await syCK(),data);return {v:1,z:z?1:0,iv:b64(iv),d:b64(ct)}}
async function syDec(o){if(!o||!o.d)return null;const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.iv)},await syCK(),unb64(o.d));
  return JSON.parse(o.z?new TextDecoder().decode(await syZip(new Blob([pt]),false)):new TextDecoder().decode(pt))}
/* 오류 원인을 짧게 (화면에 그대로 보여 줘서 캡처로 알 수 있게) */
const syWhy=e=>!e?'알 수 없는 오류':e.status?('저장 서비스 응답 '+e.status+(e.status===403||e.status===429?' (요청이 막혔어요)':'')):e.message==='noid'?'저장 번호를 못 받았어요':e.name==='TypeError'?'저장 서비스에 접속하지 못했어요 ('+(e.message||'').slice(0,40)+')':(e.name+': '+(e.message||'')).slice(0,60);
const syErr=(e,mode)=>e&&e.name==='OperationError'?'연동 코드가 맞지 않아요 · 다시 넣어 주세요':e&&e.status===404?'연동 기록이 사라졌어요 · 「새 연동 코드」를 만들어 주세요':e&&e.status===401?'토큰이 맞지 않거나 만료됐어요':'인터넷 연결을 확인해 주세요 · '+syWhy(e);
/* 저장 서비스: textdb.dev (번호를 앱이 정함, t로 시작) · 예전 jsonblob(숫자 번호)도 읽기 */
const TD='https://textdb.dev/api/data/';
/* 전투정보실 명단 넣기 요청: textdb 대기열(wfh-armreq)에 「지역|이름-서버」 한 줄 → GitHub armory 작업이 20분마다 확인하고 명단에 넣음 */
let ARMRQ=(()=>{try{return JSON.parse(localStorage.getItem(LSK('wfh_armrq'))||'[]')}catch(e){return []}})();
async function armReq(rg,raw){const n=String(raw||'').trim().replace(/\s+/g,'').replace(/[–—]/g,'-');
  if(!/^[^\s|/\\-]{2,12}-[^\s|/\\]{2,24}$/.test(n))return '「이름-서버」 모양으로 넣어 주세요 (예: 개추-피추)';
  if(!/^(kr|us|eu|tw)$/.test(rg))rg='kr';const line=rg+'|'+n;
  if(Object.values(ARM||{}).some(A=>A&&A.key===rg+'/'+n.toLowerCase()))return '이미 명단에 있어요';
  /* 시험용 칸·미리보기: 공용 대기열(textdb)에 읽지도 쓰지도 않음 · 시험 칸 기록(qa_wfh_armrq)에만 남김 */
  if(SBX){if(!ARMRQ.includes(n)){ARMRQ.push(n);if(QA)try{localStorage.setItem(LSK('wfh_armrq'),JSON.stringify(ARMRQ.slice(-10)))}catch(e){}}return '시험용 칸이라 실제로 보내지 않았어요'}
  try{const r=await fetch(TD+'wfh-armreq',{cache:'no-store'});let t=r.ok?(await r.text()):'';const L=t.split('\n').map(x=>x.trim()).filter(Boolean);
    if(!L.includes(line))L.push(line);const w=await fetch(TD+'wfh-armreq',{method:'POST',headers:{'Content-Type':'text/plain'},body:L.slice(-200).join('\n')});if(!w.ok)throw new Error(w.status);
    if(!ARMRQ.includes(n)){ARMRQ.push(n);try{localStorage.setItem(LSK('wfh_armrq'),JSON.stringify(ARMRQ.slice(-10)))}catch(e){}}
    return '보냈어요! 20분 안에 명단에 들어가요'}catch(e){return '보내지 못했어요 · 잠시 뒤 다시 해 주세요'}}const isTD=()=>/^t/.test(SY.bid||'');
async function syGet(){if(SBX)throw new Error('sbx');if(SY.bid&&isTD()){const r=await fetch(TD+'wfh-'+SY.bid,{cache:'no-store'});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}const t=(await r.text()).trim();if(!t)return null;return await syDec(JSON.parse(t))}
  if(SY.bid){const r=await fetch(JB+'/'+SY.bid,{cache:'no-store',headers:{Accept:'application/json'}});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}const ex=r.headers.get('X-jsonblob-expires-at');if(ex)SY.exp=ex;return await syDec(await r.json())}
  const g=await syGh('/gists/'+SY.gid);const f=g.files&&g.files[SYNC_F];let txt=f?f.content:'';if(f&&f.truncated)txt=await (await fetch(f.raw_url,{cache:'no-store'})).text();return txt?JSON.parse(txt):null}
async function syPut(){if(SBX)throw new Error('sbx');if(SY.bid&&isTD()){const r=await fetch(TD+'wfh-'+SY.bid,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(await syEnc(syBody()))});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}return}
  if(SY.bid){const r=await fetch(JB+'/'+SY.bid,{method:'PUT',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(await syEnc(syBody()))});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}return}
  await syGh('/gists/'+SY.gid,{method:'PATCH',body:JSON.stringify({files:{[SYNC_F]:{content:syBody()}}})})}
async function syPull(quiet,join){if(!syOn()||syBusy)return;syBusy=true;
  try{const R=await syGet();const m=syMerge(R||{list:[]},join);SY.at=Date.now();SY.err=null;sySave();
    if(m.local){/* 합친 기록이 이 기기가 받은 전투정보실 자료보다 오래됐으면 달라진 칸만 다시 맞춤 */if(ARM_OK)armAuto();saveRaw();if(!quiet)toast('다른 기기의 기록을 가져왔어요');if(DB.list.length&&ui.onb){ui.onb=null;render()}else rerender(true)}
    syBusy=false;if(m.remote||!R)await syPush(true)}
  catch(e){syBusy=false;SY.err=syErr(e);sySave()}}
async function syPush(fresh){if(!syOn()||syBusy)return;if(Date.now()<syHold){clearTimeout(syT);syT=setTimeout(()=>syPush(),syHold-Date.now()+300);return}syBusy=true;
  /* 올리기 전에 서버 기록을 먼저 받아 합침: 그 사이 다른 기기가 올린 것(예: PC 자동 맞춤)을 덮어쓰지 않게. 방금 받았으면(fresh) 건너뜀 */
  try{if(!fresh){const R=await syGet();if(R&&Array.isArray(R.list)){const m=syMerge(R);if(m.local){if(ARM_OK)armAuto();saveRaw();if(!document.querySelector('input:focus,textarea:focus'))rerender(true)}}}
    await syPut();SY.at=Date.now();SY.err=null}catch(e){SY.err=e&&e.status===404?syErr(e):'올리지 못했어요 · 다음에 다시 해요'}
  syBusy=false;sySave()}
/* 새 연동 코드 만들기 (이 기기 기록을 올리고 코드 받기) */
async function syMake(){if(SBX)return false;/* 시험용 칸·미리보기: 밖으로 올리지 않음 */const rnd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[b%32]).join('');
  SY={bid:'t'+rnd(15).toLowerCase(),key:rnd(10)};_syK=null;
  try{await syPut();const back=await syGet();if(!back||!Array.isArray(back.list))throw new Error('verify');SY.at=Date.now();SY.err=null;sySave();return true}
  catch(e){SY={err:'연동 코드를 만들지 못했어요 · '+(e.message==='verify'?'올린 기록을 다시 읽지 못했어요':syWhy(e))};sySave();return false}}
const syCode=()=>SY.bid?SY.bid+'-'+SY.key:'';
const syLink=()=>location.origin+location.pathname+(QA?'?qa':'')+'#sync='+syCode();
/* 홈 화면에 깐 앱(아이폰은 늘, 갤럭시는 삼성 인터넷으로 열었을 때)은 브라우저와 기록 칸이 따로라 한 번 더 연결해야 함 */
const isApp=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
/* 복사해 둔 연동 링크·코드를 읽어 바로 연결 (아이폰은 「붙여넣기」 확인 창이 한 번 뜸) */
async function syPaste(){if(SBX){toast(SBX_SY);return false}let t='';try{t=await navigator.clipboard.readText()}catch(e){}
  t=String(t||'').trim();if(!/([A-Za-z0-9]+-[2-9A-Z]{10})\s*$/.test(t)){toast('복사한 연동 코드가 없어요 · 다른 기기에서 「🔗 링크 복사」를 먼저 눌러 주세요');return false}
  toast('연결하는 중…');const ok=await syJoin(t.match(/([A-Za-z0-9]+-[2-9A-Z]{10})\s*$/)[1]);toast(ok?'연결됐어요! 다른 기기에서 보던 캐릭터를 가져왔어요':(SY.err||'연결하지 못했어요'));if(ok){ui.onb=null}render();return ok}
/* 다른 기기에서 받은 코드로 연결 */
async function syJoin(code){if(SBX){SY={err:SBX_SY};return false}/* 시험용 칸: 연결한 척(「연결됐어요」)하지 않게 */const m=String(code||'').trim().replace(/^.*#sync=/,'').match(/^([A-Za-z0-9]+)-([2-9A-Z]{10})$/);if(!m){toast('코드 모양이 달라요. 처음부터 끝까지 넣어 주세요');return false}
  SY={bid:m[1],key:m[2]};_syK=null;sySave();await syPull(true,true);if(SY.err){const er=SY.err;SY={err:er};sySave();return false}return true}
async function syConnect(tok){if(SBX){SY={err:SBX_SY};return false}SY={tok:tok.trim()};
  try{const L=await syGh('/gists?per_page=100');let g=(L||[]).find(x=>x.description===SYNC_DESC);
    if(!g)g=await syGh('/gists',{method:'POST',body:JSON.stringify({description:SYNC_DESC,public:false,files:{[SYNC_F]:{content:syBody()}}})});
    SY.gid=g.id;sySave();await syPull(true);return true}
  catch(e){SY={err:e.status===401?'토큰이 맞지 않아요. gist 권한으로 다시 만들어 주세요':'연결하지 못했어요 · 인터넷을 확인해 주세요'};sySave();return false}}
/* ===== QR 코드 (바이트 모드 · 오류 정정 L · 1~10버전) — 연동 링크를 다른 기기 카메라로 찍기 ===== */
function qrMatrix(text){const data=Array.from(new TextEncoder().encode(text));
  const ECC=[-1,7,10,15,20,26,18,20,24,30,18],NB=[-1,1,1,1,1,1,2,2,2,2,4];
  const rawMods=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r};
  const dataCw=v=>Math.floor(rawMods(v)/8)-ECC[v]*NB[v];
  let ver=1;for(;ver<=10;ver++){const cc=ver<10?8:16;if(4+cc+data.length*8<=dataCw(ver)*8)break}if(ver>10)return null;
  /* 비트 만들기 */
  const bits=[];const put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>>i)&1)};
  put(4,4);put(data.length,ver<10?8:16);data.forEach(b=>put(b,8));const cap=dataCw(ver)*8;put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
  for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)put(p,8);
  const dcw=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];dcw.push(b)}
  /* 리드-솔로몬 */
  const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255};
  const div=d=>{const r=new Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<r.length;j++){r[j]=mul(r[j],root);if(j+1<r.length)r[j]^=r[j+1]}root=mul(root,2)}return r};
  const rem=(dat,dv)=>{const r=new Array(dv.length).fill(0);for(const b of dat){const f=b^r.shift();r.push(0);dv.forEach((c,i)=>r[i]^=mul(c,f))}return r};
  const nb=NB[ver],ec=ECC[ver],raw=Math.floor(rawMods(ver)/8),nShort=nb-raw%nb,shortLen=Math.floor(raw/nb),dv=div(ec);const blocks=[];
  for(let i=0,k=0;i<nb;i++){const dat=dcw.slice(k,k+shortLen-ec+(i<nShort?0:1));k+=dat.length;const e=rem(dat,dv);if(i<nShort)dat.push(0);blocks.push(dat.concat(e))}
  const all=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==shortLen-ec||j>=nShort)all.push(b[i])});
  /* 모듈 그리기 */
  const N=ver*4+17;const M=[...Array(N)].map(()=>new Array(N).fill(false)),F=[...Array(N)].map(()=>new Array(N).fill(false));
  const set=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
  for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  [[3,3],[N-4,3],[3,N-4]].forEach(([cx,cy])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=N||y>=N)continue;const d=Math.max(Math.abs(dx),Math.abs(dy));set(x,y,d!==2&&d!==4)}});
  if(ver>1){const n=Math.floor(ver/7)+2,step=Math.ceil((ver*4+4)/(n*2-2))*2;const pos=[6];for(let p=N-7;pos.length<n;p-=step)pos.splice(1,0,p);
    pos.forEach((y,i)=>pos.forEach((x,j)=>{if((i===0&&j===0)||(i===0&&j===n-1)||(i===n-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}))}
  const fmt=mask=>{const d=(1<<3)|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412;const g=i=>((b>>>i)&1)===1;
    for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
    for(let i=0;i<8;i++)set(N-1-i,8,g(i));for(let i=8;i<15;i++)set(8,N-15+i,g(i));set(8,N-8,true)};
  fmt(0);
  if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const d=((b>>>i)&1)===1,a=N-11+i%3,c=Math.floor(i/3);set(a,c,d);set(c,a,d)}}
  let i=0;for(let right=N-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<N;v++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?N-1-v:v;if(!F[y][x]&&i<all.length*8){M[y][x]=((all[i>>>3]>>>(7-(i&7)))&1)===1;i++}}}
  /* 마스크 0: (x+y)%2==0 뒤집기 */
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&(x+y)%2===0)M[y][x]=!M[y][x];
  return M}
function qrSvg(text){const M=qrMatrix(text);if(!M)return '';const N=M.length,q=4;let p='';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(M[y][x])p+='M'+(x+q)+','+(y+q)+'h1v1h-1z';
  return '<svg viewBox="0 0 '+(N+q*2)+' '+(N+q*2)+'" shape-rendering="crispEdges" role="img" aria-label="연동 QR"><rect width="100%" height="100%" fill="#fff"/><path d="'+p+'" fill="#000"/></svg>'}
function syncBox(){let h='<div class="card syc"><h3>📱💻 휴대폰·컴퓨터 자동 연동</h3>';
  if(SY.bid&&SY.key){h+='<p class="note">✅ 연결됐어요'+(SY.at?' · 마지막으로 맞춘 때 <b>'+armAgo(SY.at)+'</b>':'')+'. 고치면 몇 초 뒤 올라가고, 앱을 열거나 돌아올 때 다른 기기 기록을 가져와요.</p>'+(SY.err?'<p class="adw">⚠ '+esc(SY.err)+'</p>':'');
    h+='<div class="syq">'+(ui.syqr?'<div class="qr">'+qrSvg(syLink())+'</div>':'')+'<div class="syt"><small>다른 기기에 넣을 연동 코드</small><b class="sycode">'+esc(syCode())+'</b><div class="bkb"><button class="btn sm" data-a="sycp">🔗 링크 복사</button><button class="btn sm ghost" data-a="syqr">'+(ui.syqr?'QR 닫기':'📷 QR 보기')+'</button></div></div></div>'
      +'<p class="mute" style="font-size:12px">다른 기기에서 QR을 찍거나, 링크를 카톡 「나와의 채팅」으로 보내서 열면 바로 연결돼요. 코드를 아는 사람은 기록을 볼 수 있으니 남한테는 보내지 마세요.</p>'
      +(isApp()?'':'<p class="note">📲 <b>아이폰 홈 화면 앱</b>: 사파리와 앱은 기록 칸이 따로예요. 이 화면에서 연동이 켜진 채로 「홈 화면에 추가」하면 앱을 처음 열 때 저절로 연결돼요(iOS 17.2 이상). 안 되면 위 연동 코드를 적어 두었다가 앱 첫 화면에 넣어 주세요.</p>')
      +'<div class="bkb"><button class="btn sm" data-a="sygo">🔄 지금 맞추기</button><button class="btn sm ghost" data-a="syoff">연결 끊기</button></div></div>';return h}
  if(SY.tok&&SY.gid)return h+'<p class="note">✅ GitHub로 연결됐어요'+(SY.at?' · 마지막으로 맞춘 때 <b>'+armAgo(SY.at)+'</b>':'')+'.</p>'+(SY.err?'<p class="adw">⚠ '+esc(SY.err)+'</p>':'')+'<div class="bkb"><button class="btn sm" data-a="sygo">🔄 지금 맞추기</button><button class="btn sm ghost" data-a="syoff">연결 끊기</button></div></div>';
  h+='<p class="note">휴대폰과 컴퓨터에서 같은 캐릭터·장비·끝낸 퀘스트를 자동으로 맞춰요. 로그인은 필요 없어요.</p>'
    +'<div class="sy2"><div><b>① 처음 기기에서</b><small>지금 기록을 올리고 연동 코드를 만들어요</small><button class="btn full" data-a="symk">연동 코드 만들기</button></div>'
    +'<div><b>② 다른 기기에서</b><small>받은 링크를 열거나 QR을 찍으면 끝 · 홈 화면 앱은 복사한 링크로 한 번에</small><button class="btn full" data-a="sypaste">📋 복사한 코드로 연결</button><input style="margin-top:6px" class="inp" autocomplete="off" autocapitalize="characters" placeholder="연동 코드 (예: 1234…-7K3Q…)" data-c="syjoin"><button class="btn ghost full" style="margin-top:6px" data-a="syjn">코드로 연결</button></div></div>'
    +(SY.err?'<p class="adw">⚠ '+esc(SY.err)+'</p>':'')
    +'<p class="mute" style="font-size:12px">기록은 무료 저장 서비스(textdb.dev)에 <b>암호화해서</b> 올려요. 열쇠는 연동 코드 안에만 있어서 서비스에서도 내용을 못 봐요. 오래 안 쓰면 지워질 수 있지만 각 기기 기록은 그대로 남아요.</p>'
    +'</div>';
  return h}
const me=()=>DB.list.find(c=>c.id===DB.cur)||null;
const newId=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function specOf(c){const C=D_CLS[c.cls];return (C&&C.specs.find(s=>s.id===c.spec))||(C&&C.specs[0])}
const SOLO={priest:{sp:1,shadow:.6,holy:.4,int:.6,spi:.6,mp5:.6,sta:.25,heal:.3,dpsWand:1.2,scrit:8,shit:10},
  paladin:{str:1,agi:.5,ap:.5,sta:.3,int:.3,heal:.2,dps2h:2.2,dpsMain:1.6,crit:13,hit:15},
  shaman:{str:.8,agi:.4,ap:.4,int:.5,sp:.5,nature:.3,heal:.2,sta:.25,dps2h:1.8,dpsMain:1.4,crit:10,hit:12},
  druid:{sp:1,nature:.5,arcane:.5,int:.5,spi:.3,heal:.25,sta:.2,scrit:8,shit:10}};
const _wc={};
/* 레벨업 중(58 미만)엔 혼자 사냥하니 체력·정신력을 조금 더 쳐요 (60레벨 시뮬 값 그대로면 체력이 너무 낮게 잡힘) */
/* 포에버 등급(적중·치명타·회피)은 아이템에 60레벨 %로 넣어 둠. 포에버 게임 파일 CombatRatings 표는 1~60레벨 모두 같은 값
   (적중 10·치명타 14·회피 12·무기 막기 15·방패 막기 5·숙련 10 = 1%, wowsims/forever가 게임 파일에서 뽑은 표) → 레벨이 낮아도 % 그대로.
   (예전엔 버닝 크루세이드 공식 (레벨-8)/52를 빌려 낮은 레벨에서 최대 2.6배로 쳐서 적중·치명타 템을 너무 높게 봤음) */
const RATEK=['hit','crit','scrit','shit','dodge','parry','exp'];const rateF=L=>1;
/* 종족 특성(포에버): 인간 정신력 +10%, 노움 최대 마나 +5% → 정신력·지능 가치가 그만큼 조금 오름. 적중·치명타 +1%(드워프·인간)는 순위를 안 바꿔서 뺌 */
const RACEW={human:{spi:1.1},gnome:{int:1.03}};const _wr={};
function wRace(w,c){const m=RACEW[c.race];if(!m)return w;const k=c.race+'|'+c.cls+'/'+c.spec+'/'+gmEff(c)+'/'+(c.lv||60);if(_wr[k]&&_wr[k].b===w)return _wr[k].r;const r=Object.assign({},w);for(const x in m)if(r[x]&&(x!=='int'||r.int>=.2))r[x]=+(r[x]*m[x]).toFixed(3);_wr[k]={b:w,r};return r}
/* 적중·회피막기감소 상한 (포에버): 60레벨 보스 기준 근접 8%·주문 17%·회피막기감소 6.5%, 레벨업(몹 1~2레벨 위) 근접 6%·주문 5%·회피막기감소 5%.
   착용 장비 + 종족(드워프 적중 1%)만 셈 — 특성 적중은 모름 */
const RACE_HIT={dwarf:1};let _hc={k:'',v:null};
/* 적중 특성(포에버 특성 설명 기준, 점당 %): s = 주문, p = 무기. 내가 찍은 특성(게임·전투정보실·직접 고친 것)이 있으면 그걸, 없으면 지금 레벨까지의 가이드 빌드로 셈
   (예: 냉기 법사 정밀함 3점 = 주문 적중 6% → 레벨업 상한 5%를 특성만으로 채워 적중 템 점수를 낮춤) */
const TALHIT={mage:{'frost-elemental-precision':[2,'s']},warlock:{'affliction-suppression':[1,'s']},priest:{'shadow-magic-shadow-focus':[1,'s']},druid:{'balance-natures-reach':[2,'s']},
  paladin:{'protection-precision':[1,'p']},rogue:{'combat-precision':[1,'p']},hunter:{'survival-surefooted':[1,'p']}};
/* 특성 숙련(회피·막기 당할 확률 감소 %/점): 전투 도적 무기 전문가 2/2 = 2% (게임 특성 글 · ConquestCapped 「장비 4.5%」) */
const TALEXP={rogue:{'combat-weapon-expertise':1}};
function talExp(c,L){const T=TALEXP[c.cls];if(!T)return 0;const R=talR(c,L);let e=0;for(const k in T)if(R[k])e+=R[k]*T[k];return e}
/* 내 특성(게임·전투정보실·직접 고친 것), 없으면 L레벨까지의 가이드 빌드 → {특성: 점수} */
function talR(c,L){if(c.tal&&c.tal.cls===c.cls&&c.tal.r&&Object.keys(c.tal.r).length)return c.tal.r;const sp=specOf(c);const R={};(sp&&sp.steps||[]).forEach(s=>{if(s[0]<=L)R[s[1]]=Math.max(R[s[1]]||0,s[2])});return R}
function talHit(c,L,cast){const T=TALHIT[c.cls];if(!T)return 0;const R=talR(c,L);
  let h=0;for(const k in T)if(R[k]&&(T[k][1]==='s')===cast)h+=R[k]*T[k][0];return h}
/* 적중 상대: 고른 것(c.hitT: mob = 2레벨 위 몹 · boss = 레이드 보스 3레벨 위), 안 골랐으면 예전처럼 58레벨부터 보스 — 58~59에 사냥·레이드를 따로 고르게 (QA 시트 11-25) */
const hitBoss=c=>c.hitT?c.hitT==='boss':(c.lv||60)>=58;
function hitInfo(c){const k=(c.eq?Object.values(c.eq).join(','):'')+'|'+c.lv+'|'+c.race+'|'+c.cls+'|'+c.spec+'|'+JSON.stringify(c.tal&&c.tal.r||'')+'|'+(c.hitT||'');if(_hc.k===k)return _hc.v;
  const w=wOf0(c);const cast=(w.shit||0)>(w.hit||0);const L=c.lv||60;const f=rateF(L);const tot={};SLOTS.forEach(([s])=>{const it=eqIt(c,s);if(it){for(const x of ['hit','exp'])if(it.st[x])tot[x]=(tot[x]||0)+it.st[x];/* 사냥꾼: 「원거리 무기의 적중률」(rhit)도 적중 상한에 */if(c.cls==='hunter'&&it.st.rhit)tot.hit=(tot.hit||0)+it.st.rhit}});
  const th=talHit(c,L,cast);const end=hitBoss(c);const v={cast,th,hit:+((tot.hit||0)*f+(RACE_HIT[c.race]||0)+th).toFixed(1),cap:cast?(end?17:5):(end?8:6),exp:+((tot.exp||0)*f+talExp(c,L)).toFixed(1),te:talExp(c,L),ecap:end?6.5:5,phys:!cast&&!w.heal};_hc={k,v};return v}
const capF=(cur,cap)=>cur>=cap?.15:cur>=cap-1?.6:1;
/* 쌍수 자동 공격: 포에버도 빗나감 +19% — 기술은 8%(레벨업 6%)면 끝, 자동 공격은 보스 27%·같은 레벨 24%까지 적중이 계속 이득 (Icy Veins·Method 포에버).
   상한 넘은 적중은 자동 공격 몫만 → 0.45배 (자동 공격이 딜의 40~50%라고 본 어림값, 시뮬 값 아님) */
const DW_HITF=.45;
const isDW=c=>c.cls==='rogue'&&(c.lv||60)>=DWLV.rogue||wsetOf(c)==='dw';
/* 상대는 기술 상한과 같게(고른 상대 · hitBoss): 보스(+3레벨) 27%, 2레벨 위 몹 25% (예전 24%는 같은 레벨 몹 기준이라 기술 6%(2레벨 위)와 상대가 달랐음) */
const dwCap=c=>hitBoss(c)?27:25;
function hitF(h,c){const f=capF(h.hit,h.cap);if(f===1||!h.phys||!isDW(c))return f;const dc=dwCap(c);return h.hit>=dc?.15:h.hit>=dc-1?Math.max(f,.6*DW_HITF):Math.max(f,DW_HITF)}
/* 레벨업 중 보조 무기: 시뮬 값은 60레벨 특성(쌍수 무기 전문화 다 찍음) 기준 → 아직 안 찍었으면 보조 무기 피해가 그만큼 적음.
   전투 도적 쌍수 무기 전문화 2점 = 보조 피해 +50%(50%→75%), 분노 쌍수 무기 전문화 5점 = +25%(50%→62.5%), 격노한 정밀함 3점 = 보조 적중 +10%(약 10% 더 맞음).
   암살·잠행 가이드 빌드는 이 특성을 안 찍어서 그대로 */
const OFFT={'rogue/combat':[['combat-dual-wield-specialization',2,.5]],'warrior/fury':[['fury-dual-wield-specialization',5,.25],['fury-furious-precision',3,.1]]};
function offF(c){const T=OFFT[c.cls+'/'+c.spec];if(!T)return 1;const R=talR(c,c.lv||60);let f=1;for(const [k,mx,b] of T){const r=Math.min(R[k]||0,mx);f*=(1+b*r/mx)/(1+b)}return +f.toFixed(3)}
/* 특성으로 바뀌는 능력치 값. 시뮬레이터 60레벨 값 = 가이드 60레벨 빌드(시뮬 기본 빌드와 같다고 봄) 특성이 들어간 값 → 그 빌드와 지금 점수 차만큼 고침.
   conv [특성, 능력치, 바뀌는 능력치, 다 찍었을 때 비율]: 교묘한 정신 = 지능의 100%가 전투력 → 지능 값에 「전투력 값 × 100%」가 들어 있음
   pct [특성, 능력치, 다 찍었을 때 %]: 지능 +10% 같은 것 → 곱함. add: 힐러 기본표엔 특성이 안 들어 있어 더하기만(영혼의 길잡이: 정신력의 25% 치유량·8% 주문 공격력)
   점수는 내 특성(게임·전투정보실·직접 고친 것), 없으면 그 레벨 가이드 빌드(talR). 특성 설명 숫자는 다 찍었을 때 값이라 점수만큼 나눔 */
const TCA=[['marksmanship-careful-aim','int','ap',1]],TSG=[['holy-spiritual-guidance','spi','heal',.25],['holy-spiritual-guidance','spi','sp',.08]];
const TADJ={'shaman/enhancement':{conv:[['enhancement-mental-dexterity','int','ap',1],['enhancement-mental-quickness','int','sp',.3]],pct:[['enhancement-ancestral-knowledge','int',.1]]},
  'shaman/elemental-combat':{pct:[['enhancement-ancestral-knowledge','int',.1]]},
  'paladin/retribution':{conv:[['retribution-champion-of-the-light','int','sp',.6]],pct:[['holy-divine-strength','str',.1],['protection-divine-intellect','int',.1]]},
  'hunter/beast-mastery':{conv:TCA},'hunter/marksmanship':{conv:TCA},'hunter/survival':{conv:TCA},
  'priest/shadow-magic':{pct:[['discipline-mental-strength','int',.1]]},'mage/arcane':{pct:[['arcane-arcane-mind','int',.1]]},
  'druid/feral-cat':{pct:[['restoration-heart-of-the-wild','str',.1]]},'priest/holy':{add:TSG},'priest/discipline':{add:TSG}};
const _wt=new Map();
function talW(w,c){const A=TADJ[c.cls+'/'+c.spec];if(!A||w.def)return w;const T=(D_CLS[c.cls]||{}).talents||{};const mx=k=>(T[k]&&T[k][2])||1;
  const R=talR(c,c.lv||60);const sp=specOf(c);const G={};(sp&&sp.steps||[]).forEach(s=>{G[s[1]]=Math.max(G[s[1]]||0,s[2])});
  const rk=k=>Math.min(R[k]||0,mx(k))/mx(k),g=k=>Math.min(G[k]||0,mx(k))/mx(k);const all=[...(A.conv||[]),...(A.pct||[]),...(A.add||[])];
  const key=c.cls+'/'+c.spec+'/'+gmEff(c)+'/'+(c.lv||60)+'/'+all.map(x=>rk(x[0])).join(',');const hit=_wt.get(key);if(hit&&hit.b===w)return hit.r;
  const r=Object.assign({},w);new Set([...(A.conv||[]),...(A.pct||[])].map(x=>x[1])).forEach(X=>{if(!w[X])return;let m60=1,mN=1,d=0;
    (A.pct||[]).filter(x=>x[1]===X).forEach(([k,,p])=>{m60*=1+p*g(k);mN*=1+p*rk(k)});
    (A.conv||[]).filter(x=>x[1]===X).forEach(([k,,to,p])=>{d+=p*(w[to]||0)*(rk(k)-g(k))});
    r[X]=+Math.max(0,(w[X]/m60+d)*mN).toFixed(3)});
  (A.add||[]).forEach(([k,X,to,p])=>{const n=rk(k);if(n&&w[to])r[X]=+((r[X]||0)+p*w[to]*n).toFixed(3)});
  _wt.set(key,{b:w,r});return r}
const _wcap={};function wOf_(c){const w=wRace(talW(wOf1(c),c),c);if(w.def)return w;const h=hitInfo(c);const fh=hitF(h,c),fe=h.phys?capF(h.exp,h.ecap):1,fo=w.dpsOff?offF(c):1;if(fh===1&&fe===1&&fo===1)return w;
  const k=fh+'|'+fe+'|'+fo;if(_wcap.b===w&&_wcap.k===k)return _wcap.r;const r=Object.assign({},w);if(fh<1){if(r.hit)r.hit*=fh;if(r.shit)r.shit*=fh}if(fe<1&&r.exp)r.exp*=fe;if(fo<1)r.dpsOff=+(r.dpsOff*fo).toFixed(3);_wcap.b=w;_wcap.k=k;_wcap.r=r;return r}
const _wl={};
function wOf1(c){const w=wOf0(c);if((c.lv||60)>=58||w.def)return w;const L=c.lv||60;const k=c.cls+'/'+c.spec+'/'+gmEff(c)+'/'+L;if(_wl[k]&&_wl[k].b===w)return _wl[k].r;
  const r=Object.assign({},w,{sta:Math.max(w.sta||0,.4)});if(w.sp>=1||w.heal>=1)r.spi=Math.max(w.spi||0,.3);const f=rateF(L);RATEK.forEach(x=>{if(r[x])r[x]=+(r[x]*f).toFixed(2)});_wl[k]={b:w,r};return r}
/* 탱커: Wowhead WoW Forever 탱커 능력치 가이드의 생존·균형·위협(TPS) 우선순위를 점수표로.
   적중 1% = 전투력 60(전사)·주문력 21(성기사), 치명타 1% = 전투력 34·주문력 12 (가이드 계산값). 힘 1 = 전투력 2 */
const TW={
 'warrior/protection':{def:{sta:1,def:.9,armor:.03,agi:.6,dodge:14,parry:12,block:.25,blockp:6,str:.4,ap:.2,hit:6,crit:3,dps1h:1},
   bal:{sta:1,hit:15,def:.6,armor:.02,str:.7,ap:.35,agi:.45,dodge:9,parry:8,crit:8,blockp:4,block:.2,dps1h:1.5},
   off:{hit:30,crit:17,str:1,ap:.5,sta:.6,agi:.4,dps1h:2.5,def:.3,armor:.01,dodge:5,parry:5,blockp:2,block:.1}},
 'paladin/protection':{def:{sta:1,def:.9,armor:.03,agi:.5,blockp:7,block:.3,sp:.5,holy:.5,dodge:12,parry:10,str:.2,hit:5,int:.1,dps1h:.6},
   bal:{sta:1,sp:.9,holy:.9,hit:18,def:.6,armor:.02,agi:.35,blockp:4,block:.2,dodge:8,parry:7,crit:8,str:.15,int:.1,dps1h:.8},
   off:{sp:1,holy:1,hit:21,crit:12,sta:.6,str:.15,agi:.2,def:.3,armor:.01,blockp:2,dodge:4,parry:4,int:.1,dps1h:1}},
 /* 곰 무기 DPS(포에버는 변신 피해에 들어감) = 방어 전사 값 × (곰 시뮬 6.36 ÷ 방어 전사 시뮬 3.29) ≈ 1.93배, 한손·양손 같음
   곰 방어도: 광포한 곰 변신은 장비 방어도 +360%(4.6배, 포에버 게임 파일 — RankedBoost) → 장비 방어도 1점 = 방어 전사의 4.6배 → 전사 값(.03·.02·.01) × 4.6.
   40레벨 전 곰 변신은 +180%(2.8배) → tankW가 2.8/4.6만큼 줄임. 예전 값 .04·.03·.015는 배율이 빠져 가죽 방어도를 너무 낮게 봤음 */
 'druid/feral-bear':{def:{sta:1,def:.8,armor:.14,agi:.9,dodge:12,str:.4,ap:.2,hit:5,crit:2,dps2h:1.9,dps1h:1.9},
   bal:{sta:1,agi:.8,str:.7,ap:.35,armor:.09,def:.5,hit:12,crit:6,dodge:9,dps2h:2.9,dps1h:2.9},
   off:{hit:25,str:1,agi:.7,ap:.5,crit:12,sta:.6,armor:.046,def:.2,dodge:4,dps2h:4.8,dps1h:4.8}}};
const TMODE=[['def','생존','안 죽게','ability_warrior_defensivestance'],['bal','균형','처음엔 이것','inv_shield_06'],['off','위협','어그로·TPS','ability_warrior_sunder']];
const isTank=c=>!!TW[c.cls+'/'+c.spec];
const shieldTank=c=>c.spec==='protection'&&(c.cls==='warrior'||c.cls==='paladin');
const _tw={};function tankW(c){const bear=c.spec==='feral-bear',lo=bear&&(c.lv||60)<40;const k=c.cls+'/'+c.spec+'/'+(c.tmode||'bal')+(lo?'/lo':'');if(_tw[k])return _tw[k];const w=Object.assign({},TW[c.cls+'/'+c.spec][c.tmode||'bal']);if(lo)w.armor=+(w.armor*2.8/4.6).toFixed(3);w.dps=w.dps1h||w.dps2h||0;w.rdps=.03;return _tw[k]=w}
/* 분노 전사 무기 방식: 쌍수(한손 둘, 기본) / 양손(양손 무기 하나). 쌍수는 20레벨에 배워서 그 전엔 둘 다 봄(null)
   포에버 시뮬레이터 분노 점수표는 쌍수 기준(주무기 4.26 · 보조 1.52) → 양손 방식은 양손 무기에 주무기 값을 씀 */
const WSET=[['dw','쌍수','한손 무기 둘','ability_dualwield'],['2h','양손','양손 무기 하나','inv_axe_09']];
/* 이중 특성: 힐 특성 + 딜·탱 특성이면 사냥은 다른 특성이 맡으니 힐 특성은 늘 힐 기준 (예전엔 '사냥'을 고르면 수양·신성도 딜 템 추천) */
function isHealSp(cls,sp){return !!((W[cls]||{})[sp]&&W[cls][sp].heal)}
function gmOther(c){if(!SOLO[c.cls]||!isHealSp(c.cls,c.spec))return null;const s1=c._spec1||c.spec;if(!((c.lv||1)>=40&&c.spec2&&c.spec2!==s1))return null;const o=c.spec===s1?c.spec2:s1;return isHealSp(c.cls,o)?null:o}
function gmEff(c){if(!SOLO[c.cls]||!isHealSp(c.cls,c.spec))return '';if(gmOther(c))return 'heal';return c.gmode==='solo'?'solo':'heal'}
function wsetOf(c,lv){if(!c||c.cls!=='warrior'||c.spec!=='fury')return null;if(Math.max(lv||0,c.lv||1)<DWLV.warrior)return null;return c.wset==='2h'?'2h':'dw'}
function wOf0(c){if(isTank(c))return tankW(c);const w=(W[c.cls]||{})[c.spec]||Object.values(W[c.cls]||{})[0]||{};
  if(wsetOf(c)==='2h'){const k='warrior/fury/2h';return _wc[k]&&_wc[k].b===w?_wc[k].r:(_wc[k]={b:w,r:Object.assign({},w,{dps2h:w.dpsMain??1.5,dpsOff:0})}).r}
  if(!w.heal||!SOLO[c.cls])return w;const m=gmEff(c)==='solo'?'solo':'heal';const k=c.cls+'/'+c.spec+'/'+m;if(_wc[k])return _wc[k];
  let r;if(m==='heal'){r=Object.assign({},w,{dpsWand:0,rdps:0})}else{r=Object.assign({},SOLO[c.cls]);r.dps=r.dpsMain??r.dps2h??0;r.rdps=r.dpsWand??0}
  return _wc[k]=r}

/* ===================== 전투정보실 (깃허브가 3시간마다 data/armory/chars.json 으로 가져옴) ===================== */
let ARM={};let ARM_OK=false;
const ARM_SLOT={HEAD:'head',NECK:'neck',SHOULDER:'shoulder',BACK:'back',CHEST:'chest',WRIST:'wrist',HANDS:'hands',WAIST:'waist',LEGS:'legs',FEET:'feet',FINGER_1:'ring1',FINGER_2:'ring2',TRINKET_1:'trink1',TRINKET_2:'trink2',MAIN_HAND:'main',OFF_HAND:'off',RANGED:'ranged'};
const ARM_INV={CLOAK:'ba',CHEST:'ch',ROBE:'ch',FEET:'fe',HAND:'ha',HEAD:'he',FINGER:'fi',LEGS:'le',SHOULDER:'sh',WAIST:'wa',WRIST:'wr',NECK:'ne',TRINKET:'tr',TWOHWEAPON:'2h',WEAPON:'1h',WEAPONMAINHAND:'mh',WEAPONOFFHAND:'oh',SHIELD:'oh',HOLDABLE:'ho',RANGED:'ra',RANGEDRIGHT:'ra',THROWN:'ra',RELIC:'ra'};
/* 등급(rating)은 60레벨 %로: 적중 10·치명타 14·회피 12·무기 막기 15 */
const ARM_RATE={HIT_RATING:['hit',10],CRIT_RATING:['crit',14],CRITICAL_STRIKE_RATING:['crit',14],DODGE_RATING:['dodge',12],PARRY_RATING:['parry',15]};
const ARM_STAT={SPELL_DAMAGE_DONE:'sp',SPELL_HEALING_DONE:'heal',STRENGTH:'str',AGILITY:'agi',STAMINA:'sta',INTELLECT:'int',SPIRIT:'spi',SPELL_POWER:'sp',BONUS_HEALING:'heal',SPELL_HEALING:'heal',HEALING:'heal',MANA_REGENERATION:'mp5',ATTACK_POWER:'ap',RANGED_ATTACK_POWER:'ap',DEFENSE_SKILL_RATING:'def',DEFENSE:'def',BLOCK_VALUE:'block',FIRE_SPELL_POWER:'fire',FROST_SPELL_POWER:'frost',NATURE_SPELL_POWER:'nature',SHADOW_SPELL_POWER:'shadow',ARCANE_SPELL_POWER:'arcane',HOLY_SPELL_POWER:'holy'};
const ARM_Q={POOR:'p',COMMON:'c',UNCOMMON:'u',RARE:'r',EPIC:'e',LEGENDARY:'l'};
function armRace(r){r=String(r||'').toLowerCase();return /night|나이트/.test(r)?'nightelf':/gnome|노움/.test(r)?'gnome':/dwarf|드워프/.test(r)?'dwarf':/human|인간/.test(r)?'human':/sky|스카이/.test(r)?'skyborne':null}/* 모르는 종족(호드 등)은 null — 예전엔 다 스카이본 */
function armSt(g){const st={};(g.stats||[]).forEach(([k,v])=>{const m=ARM_STAT[k];if(m)st[m]=(st[m]||0)+v;const r=ARM_RATE[k];if(r)st[r[0]]=+((st[r[0]]||0)+v/r[1]).toFixed(2)});
  (g.spells||[]).forEach(t=>{let m=t.match(/치유량이 최대 (\d+)/);if(m)st.heal=(st.heal||0)+ +m[1];m=t.match(/피해와 치유량이 최대 (\d+)/);if(m)st.sp=(st.sp||0)+ +m[1];m=t.match(/5초마다 (\d+)의 마나/);if(m)st.mp5=(st.mp5||0)+ +m[1]});
  if(g.dps)st.dps=g.dps;return normST(st)}
function armItem(g){let it=IT.get(g.id);if(it)return it;const st=armSt(g);
  it={id:g.id,lv:g.req||1,est:false,sl:ARM_INV[g.inv]||'',cs:g.cls+'.'+g.sub,q:ARM_Q[g.q]||'c',st,eff:false,src:[],mask:511,ph:'',allow:null,prof:'',nm:g.nm,ic:'',icUrl:g.icon,ob:g.req||1,arm:true};
  ITEMS.push(it);IT.set(it.id,it);return it}
/* 전투정보실 특성 이름 → 앱 특성 번호·점수 (나무 이름이 「야성」/「야성 전투」처럼 달라도 이름·아이콘으로 맞춤) */
function armTalM(A){const C=D_CLS[A.cls];const M={};if(!C||!A.tal)return M;const T=Object.entries(C.talents);
  A.tal.forEach(tr=>{const tree=C.trees.includes(tr.name)?tr.name:null;(tr.t||[]).forEach(([nm,rk,ic])=>{let e=T.find(([k,v])=>(!tree||v[1]===tree)&&v[0]===nm);if(!e&&ic)e=T.find(([k,v])=>(!tree||v[1]===tree)&&String(v[3])===String(ic));if(e&&rk>0)M[e[0]]=Math.min(e[1][2],rk)})});return M}
/* 지금 종족·직업이 있을 수 없는 조합이고, 전투정보실 종족으로 바꾸면 맞게 될 때만 true */
function armFixable(c,A){if((RACE_CLS[c.race]||[]).includes(c.cls))return false;const ar=(A.race||A.raceName)?armRace(A.race||A.raceName):null;return !!ar&&(RACE_CLS[ar]||[]).includes(A.cls||c.cls)}
const talTreePts=(C,M)=>C.trees.map(n=>Object.keys(M).reduce((s,k)=>s+(C.talents[k][1]===n?M[k]:0),0));
/* 전투정보실 한 벌 {칸: 번호} · 특성 모양(바뀌었는지 보려고) */
const armGear=A=>{const o={};for(const g of Object.values(A.gear||{})){const s=ARM_SLOT[g.slot];if(s)o[s]=g.id}return o};
const armTalSig=A=>JSON.stringify((A.tal||[]).map(t=>[t.name,(t.t||[]).filter(x=>x[1]>0).map(x=>x[0]+'/'+x[1])]));
/* full(연결할 때 · 「지금 자료로 다시 맞추기」): 장비·레벨을 전투정보실 그대로.
   자동(auto, 새 자료가 올 때): 깃허브는 20분마다 다시 읽어 「확인 시각」만 바뀌어도 새 자료로 보였음 → 예전엔 그때마다 장비를 통째로 바꾸고 레벨을 되돌려
   앱에서 고친 레벨·장비가 풀리고, 고친 시각(_t)까지 새로 찍어 기기 연동에서 오래된 기록이 이겼음 (사용자 2026-11-30 「전투정보실이 로딩되면 싹 풀려」).
   이제 자동은 지난번 받은 것과 달라진 칸만 바꾸고, 레벨은 올리기만 하고, 고친 시각은 그대로 둠 */
function armApply(c,silent,link,auto){const A=ARM[c.arm];if(!A||!A.gear)return false;
  const nc=A.cls&&CL.includes(A.cls)&&c.cls!==A.cls;const full=!auto||nc||!c.armAt;/* 한 번도 안 받은 캐릭터는 통째로 */const G=armGear(A);const P=c.armG;let chg=false;
  const put=(s,g)=>{const base=IT.get(g.id);armItem(g);c.eq[s]=g.id;delete c.eqv[s];if(base){const gs=armSt(g);if(varDiff(base,g.nm,gs))c.eqv[s]={id:g.id,nm:g.nm,st:gs}}};
  const byS={};for(const g of Object.values(A.gear)){const s=ARM_SLOT[g.slot];if(s)byS[s]=g}
  if(full){c.eq={};c.eqv={};for(const s in byS)put(s,byS[s]);chg=true}
  else{c.eq=c.eq||{};c.eqv=c.eqv||{};
    /* 예전 기록(지난번 받은 한 벌이 없음)은 이번 것을 기준으로만 삼음 · 게임 애드온으로 이 자료보다 늦게 불러왔으면 장비는 그대로 */
    if(P&&!(impT(c)>(Date.parse(A.checked)||0)))for(const s of new Set([...Object.keys(G),...Object.keys(P)])){if(G[s]===P[s])continue;
      if(byS[s]){if(c.eq[s]!==G[s]){put(s,byS[s]);chg=true}}else if(c.eq[s]===P[s]){delete c.eq[s];delete c.eqv[s];chg=true}}}
  c.armG=G;
  if(A.level){const L=+A.level||c.lv;if(full?c.lv!==L:L>c.lv){c.lv=L;chg=true}}
  if(nc){c.cls=A.cls;c.spec=D_CLS[A.cls].specs[0].id}
  /* 처음 연결하거나 직업이 바뀔 때: 종족은 전투정보실 그대로, 전문화는 특성 점수가 가장 많은 쪽
     · 있을 수 없는 종족·직업 조합(예전 연결 때 생긴 노움 드루이드 등)은 다음 갱신 때 둘 다 바로잡음 */
  const bad=armFixable(c,A);
  {const ar=(A.race||A.raceName)?armRace(A.race||A.raceName):null;if(ar&&(RACE_CLS[ar]||[]).includes(c.cls)&&(nc||link||bad)&&c.race!==ar){c.race=ar;chg=true}}
  /* 전투정보실 특성 → 「내 특성」 (게임 애드온으로 더 최근에 불러온 게 있으면 그대로 둠 · 자동일 땐 전투정보실 특성이 바뀌었을 때만 — 앱에서 고친 칸이 안 풀리게) */
  const ts=armTalSig(A);
  if(A.tal&&A.tal.length&&c.cls===A.cls&&(full||link||bad||ts!==c.armTs)){const C=D_CLS[c.cls];const M=armTalM(A);
    const asp=impSpec(c,{tl:talTreePts(C,M)});const p2=!nc&&(c.lv||1)>=40&&asp&&c.spec2&&asp===c.spec2&&asp!==c.spec;/* 이중 특성: 전투정보실이 둘째 특성을 보여 주면 둘째 칸에 */
    if((nc||link||bad)&&!p2){if(asp)c.spec=asp}
    const at=Date.parse(A.checked)||Date.now();const TK=p2?'tal2':'tal';if(Object.keys(M).length&&!(c[TK]&&c[TK].src==='game'&&c[TK].at>at)){c[TK]={cls:c.cls,r:M,src:'armory',at};chg=true}}
  c.armTs=ts;c.armAt=A.checked;
  if(auto){saveRaw();syQueue()}else save();if(!silent)toast('전투정보실에서 불러왔어요');return auto?chg:true}
/* 새 자료가 왔거나 다른 기기 기록을 합친 뒤: 연결된 캐릭터마다 자동으로 맞춤 → 실제로 바뀐 캐릭터 수 */
function armAuto(){let ch=0;DB.list.forEach(c=>{const A=c&&ARM[c.arm];if(A&&A.checked&&A.gear&&(A.checked!==c.armAt||!c.armG||armFixable(c,A))&&armApply(c,true,false,true))ch++});return ch}
function armAgo(t){if(!t)return '';const m=Math.round((Date.now()-new Date(t))/60000);return m<1?'방금':m<60?m+'분 전':m<1440?Math.round(m/60)+'시간 전':Math.round(m/1440)+'일 전'}
/* 전투정보실 자료 받기: 앱 열 때 · 10분마다 · 다시 볼 때 · 「새로 고침」 버튼 */
let ARM_AT=0;
function armFetch(manual){ARM_AT=Date.now();
  return fetch('data/armory/chars.json?t='+(manual?Date.now():Math.floor(Date.now()/300000)),{cache:manual?'no-store':'default'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{ARM=j||{};ARM_OK=true;ARM_ERR=0;
  /* 이미 연결된 캐릭터는 새 자료가 오면 자동으로 맞춤 */
  const ch=armAuto();
  DB.list.forEach(c=>{const A=ARM[c.arm];if(A&&A.gear)Object.values(A.gear).forEach(armItem)});
  if(manual||ch)render();return ch}).catch(()=>{/* 서버 오류면 받아 둔 명단은 그대로(예전엔 빈 명단으로 바뀌어 「아직 명단에 캐릭터가 없어요」) */ARM_OK=true;ARM_ERR=1;return -1})}
let ARM_ERR=0;
armFetch().then(()=>render());
setInterval(()=>{if(!document.hidden)armFetch()},10*60e3);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-ARM_AT>5*60e3)armFetch()});
/* 💰 경매장 시세도 같은 식으로: 앱 열고 조금 뒤 · 30분마다 · 다시 볼 때 (ahFetch 안에서 10분에 한 번만) */
setTimeout(()=>ahFetch(),1500);setInterval(()=>{if(!document.hidden)ahFetch()},30*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ahFetch()});
function armBox(c){const keys=Object.keys(ARM).filter(k=>ARM[k]&&ARM[k].gear);const A=c&&ARM[c.arm];
  let h='<h3>⚔️ 전투정보실 연결</h3>';
  if(A)h+='<p class="note">연결됨: <b>'+esc(A.name)+'</b> ('+esc(A.key)+') · 레벨 '+(A.level||'?')+' · 마지막 갱신 '+armAgo(A.checked)+'<br>20분마다, 그리고 매일 밤 12시에 전투정보실을 다시 읽어 레벨과 장비를 맞춰요. 게임에서 <b>로그아웃해야</b> 전투정보실이 바뀌어요.</p><button class="btn sm" data-a="armref">🔄 새로 고침</button> <button class="btn sm ghost" data-a="armnow">지금 자료로 다시 맞추기</button> <button class="btn sm ghost" data-a="armoff">연결 끊기</button>';
  else{h+='<p class="note">명단에 있는 캐릭터를 고르면 레벨과 착용 장비를 전투정보실에서 그대로 가져와요.</p>';
    h+=keys.length?'<div class="chips" style="flex-wrap:wrap">'+keys.map(k=>'<button class="chip" data-a="armlink" data-k="'+esc(k)+'">'+esc(ARM[k].name)+' <span class="n">Lv'+(ARM[k].level||'?')+' '+esc(ARM[k].clsName||'')+'</span></button>').join('')+'</div>':'<p class="note">'+(ARM_OK?(ARM_ERR?'명단을 못 받았어요. 잠시 뒤 다시 받아요.':'아직 명단에 캐릭터가 없어요.'):'명단을 불러오는 중…')+'</p>'}
  h+='<details class="fold"'+(ui.armreqOpen?' open':'')+'><summary>명단에 내 캐릭터가 없어요 → 여기서 바로 넣기</summary><p class="note">게임 캐릭터 <b>이름-서버</b>를 넣고 보내면, 전투정보실에서 진짜 있는 캐릭터인지 확인한 뒤 <b>20분 안에 자동으로</b> 명단에 들어가요.</p>'
    +'<div class="armrq"><select class="inp" data-c="armrgn"><option value="kr">한국</option><option value="us">미국</option><option value="eu">유럽</option><option value="tw">대만</option></select><input class="inp" maxlength="40" autocomplete="off" placeholder="이름-서버 (예: 개추-피추)" data-c="armrqn"><button class="btn sm" data-a="armrq">명단에 넣기</button></div>'
    +(ARMRQ.length?'<p class="note">보낸 것: '+ARMRQ.map(x=>'<b>'+esc(x)+'</b>').join(', ')+' · 들어가면 위 명단에 나타나요</p>':'')+'</details>';
  return h}

/* ===================== 퀘스트 상세 (할 일·모을 것·연계) — 필요할 때 불러옴 ===================== */
const QD=new Map();let QD_OK=false;
/* 퀘스트 DB에 영어로 남은 지역 — 보여 줄 때만 한글로(지도 위치 찾기는 영어 이름 그대로 씀) */const ZKO={"Temple of Ahn'Qiraj":'안퀴라즈 사원','Azeroth':'아제로스'};
/* forg 자료에 목표 목록(t)이 빠진 퀘스트는 퀘스트 DB 목표로 채움 — 없으면 동선에 「하기」 단계가 안 생김 (11-17 자료 갱신 때 94개) */
function qdFill(q){const d=QD.get(q.id);if(!d){QD.set(q.id,qdbToQD(q));return}if(!(d.ch&&d.ch.length>1)&&q._ch)d.ch=q._ch;if(!(d.t&&d.t.length)&&q.t&&q.t.length)d.t=qdbToQD(q).t;if(q.r&&q.r[0]){if(!(d.r&&d.r[0]))d.r=qdbToQD(q).r;/* forg·동선 자료에 반납 NPC가 없으면(202개) 퀘스트 DB 것으로 */else if(!d.r[1]&&!d.r[3]&&q.r[1]&&(q.r[0]===d.r[0]||(/[A-Za-z]{3}/.test(d.r[0])&&!/[가-힣]/.test(d.r[0]))))d.r=[d.r[0],q.r[1],q.r[2]||'',d.r[3]]/* 같은 NPC(영어 이름이면 창에서도 퀘스트 DB 한글 이름으로 보임)인데 지역·좌표만 빠졌으면 위치만 — 「받은 NPC에게 다시」 표시는 forg 것 그대로 */}}
/* 자료 받기(필요할 때 받는 파일 모두): 서버 오류(404·500)도 실패로 보고, 150초 넘게 안 오면 끊음(멈춘 연결).
   실패하면 자료를 비워 두지 않고(null) DERR[이름]=시각만 남김 → 그 화면을 다시 열면(15초에 한 번까지)·인터넷이 다시 되면·「다시 받기」로 다시 받음.
   예전엔 오류를 「빈 자료를 받음」으로 굳혀 새로고침 전까지 다시 안 받았음(퀘스트 자료가 비면 앞 연계 없는 틀린 동선이 보이고 그대로 저장까지 됐음) */
const DERR={};
function dGet(u,t){const o=typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(150e3)}:{};return fetch(u,o).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return t==='json'?r.json():r.text()})}
const dTry=(k,force)=>force||!DERR[k]||Date.now()-DERR[k]>15e3;
const DKO={qdb:'퀘스트',qd:'퀘스트 설명',rw:'경험치·보상',wld:'교관·비행 경로',wy:'던전 보스',bag:'아이템',fdt:'FDT 번호표'};
/* 「불러오는 중…」 자리: 못 받았으면 알림 + 다시 받기 */
function ldNote(k,txt,cls){return DERR[k]?'<div class="note dgerr"><p>'+DKO[k]+' 자료를 못 받았어요. 인터넷이 다시 되면 저절로 받아요.</p><button class="btn sm" data-a="dretry" data-k="'+k+'">다시 받기</button></div>':'<p class="'+(cls||'note')+'">'+txt+'</p>'}
let QD_LD=0;
function qdLoad(force){if(QD_OK||QD_LD||!dTry('qd',force))return;QD_LD=1;dGet('data/forg/quests.jsonl?v='+D_VER.fq).then(t=>{t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);QD.set(o.id,o)}catch(e){}});if(QDB&&QDB.size)QDB.forEach(q=>qdFill(q));QD_OK=true;QD_LD=0;delete DERR.qd;/* 퀘스트 물건 찾기 표도 새 자료로 */QIX=null;if(me()&&(ui.tab==='quest'||ui.tab==='dungeon'))dRedraw()}).catch(()=>{QD_LD=0;DERR.qd=Date.now()})}
qdLoad();
const RWD=new Map();
let RW_OK=false,RW_LD=0;
function rwLoad(force){if(RW_OK||RW_LD||!dTry('rw',force))return;RW_LD=1;dGet('data/forg/rewards.jsonl?v='+D_VER.rw).then(t=>{t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);RWD.set(o.id,o)}catch(e){}});RW_OK=true;RW_LD=0;delete DERR.rw;if(me()&&(ui.tab==='quest'||ui.tab==='dungeon'||ui.tab==='gear'||ui.sheet))dRedraw()}).catch(()=>{RW_LD=0;DERR.rw=Date.now()})}
rwLoad();
/* 퀘스트 번호로 찾기 (지역 루트 → 던전 퀘스트 순) */
/* 사용자가 고른 퀘스트 표시 아이콘 (icons.html: 1 2 6 1 3 5 3) */
const QIC={gear:'inv_shield_06',chain:'inv_scroll_05',xp:'inv_misc_book_09',dg:'inv_misc_key_03',fnew:'spell_holy_holybolt',cls:'spell_holy_sealofmight',quest:'inv_misc_map_01'};
const QIC_KO={gear:'내 장비 보상',chain:'연계 퀘스트',xp:'경험치 많음',dg:'던전 퀘스트',fnew:'포에버 신규',cls:'직업 퀘스트',quest:'퀘스트'};
const qico=(k,t)=>'<i class="qico" title="'+esc(t||QIC_KO[k])+'" style="background-image:url('+ICO(QIC[k])+')"></i>';
/* ===== 맵 전체 퀘스트 (QuestieDB 포에버 자료) ===== */
let QDB=null,QDB_LOAD=false;
const CLS_BIT={warrior:1,paladin:2,hunter:4,rogue:8,priest:16,shaman:64,mage:128,warlock:256,druid:1024};
const RACE_BIT={human:1,dwarf:4,nightelf:8,gnome:64,skyborne:4294967296};
/* 둘 중 하나만 할 수 있는 퀘스트(Questie exclusiveTo → ex)·길잡이 퀘스트(bc): 짝을 이미 끝냈거나 퀘스트창에 있으면 이 퀘스트는 못 받음.
   추천·받기 목록에서만 뺌(앞 퀘스트 판정에는 안 씀 — 갈래가 합쳐지는 뒤 퀘스트를 막지 않으려고) */
/* 받으려면 전문기술이 필요한 퀘스트(sk=[기술 번호, 숙련도]): 게임에서 전문기술을 가져온 캐릭터(c.profLv)만 판단 — 없거나 숙련도가 모자라면 못 받음 */
const SKILL_KO={164:'대장기술',165:'가죽세공',171:'연금술',182:'약초채집',185:'요리',186:'채광',197:'재봉술',202:'기계공학',333:'마법부여',393:'무두질',129:'응급치료',356:'낚시'};
function skOut(c,q){if(!q||!q.sk||!c.profLv)return false;const nm=SKILL_KO[q.sk[0]];if(!nm)return false;const v=c.profLv[nm];return !v||(+v[0]||0)<(q.sk[1]||0)}
function exOut(c,q){if(!q)return false;const gone=id=>{if((c.ql||{})[id])return true;const X=QDB&&QDB.get(id);return !!(X&&mqDone(c,X))};
  /* 길잡이 퀘스트(bc): 가리키는 퀘스트를 이미 받았거나 끝냈으면 길잡이는 못 받음 */
  return !!((q.ex&&q.ex.some(id=>{const X=QDB&&QDB.get(id);/* 내 직업·종족이 못 받는 짝은 안 봄(예전 다른 직업 발타라크 조각 표시가 내 조각을 막지 않게) */return !(X&&!qdbOk(c,X))&&gone(id)}))||(q.bc&&gone(q.bc))||skOut(c,q))}
/* 「이 중 하나」 앞 퀘스트 묶음을 끝냈나: 내 직업·종족이 못 받는 건 빼고 봄 — 예전엔 다른 직업 것을 끝낸 것으로 쳐서 묶음이 늘 끝난 것처럼 보였음(발타라크 「중요한 요소」) */
/* 퀘스트 자료에 없는 갈래(정리 때 빠진 호드 퀘스트 등 — 예: 스컬지석 ← 은빛 여명회 위임봉 5401·5503·5405 중 호드 5405)는 묶음에서 뺌.
   예전엔 없는 갈래를 「끝낸 것」으로 쳐서 묶음이 늘 끝난 것처럼 보였음 — 그 번호를 실제로 끝낸 기록(mq·dq)이 있을 때만 끝냄으로 셈 */
function preGrp(c,g){return g.length>1?g.filter(p=>{const P=QDB.get(p);return P&&qdbOk(c,P)}):g}
function preGrpOk(c,g){if(g.some(p=>(c.mq||{})[p]||(c.dq||{})[p]))return true;const g2=preGrp(c,g);return !g2.length||g2.some(p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)})}
function qdbOk(c,q){if(q.cls&&!(q.cls&(CLS_BIT[c.cls]||0)))return false;if(q.rc){const b=RACE_BIT[c.race]||0;if(b&&Math.floor(q.rc/b)%2===0)return false}return true}
function qdbLoad(force){if(QDB||QDB_LOAD||!dTry('qdb',force))return;QDB_LOAD=true;
  dGet('data/qdb/quests.jsonl?v='+D_VER.qdb).then(t=>{const M=new Map();
    t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);for(const k of ['g','r'])if(o[k]&&NPC_KO[o[k][0]])o[k][0]=NPC_KO[o[k][0]];M.set(o.id,o)}catch(e){}});
    /* 자료 정리: 좌표 -1(던전 안 등 모름) 지우기 · 없는 선행 퀘스트(호드용 등) 지우기 · 최소 레벨>퀘스트 레벨이면 맞추기 · 한글이 하나도 없는 퀘스트(다른 시즌 자료) 빼기 */
    /* 퀘스트 자료에 없는 직업 제한(build.py DQ_FIX cls → D_QCR — 발타라크 아뮬렛 갈래): 퀘스트창·지역 목록·연계에서도 다른 직업 것은 숨김 */
    if(typeof D_QCR!=='undefined')for(const k in D_QCR){const v=D_QCR[k],o=M.get(+k);if(o&&!o.cls&&v&&v[0]>0)o.cls=v[0]}
    const lat=t=>/[A-Za-z]{3}/.test(t||'')&&!/[가-힣]/.test(t||'');
    for(const [id,o] of M){if(lat(o.n)&&lat(o.o)){M.delete(id);continue}
      for(const k of ['g','r'])if(o[k]&&o[k][2]&&/-/.test(String(o[k][2])))o[k][2]='';
      for(const k of ['pre','pre1'])if(Array.isArray(o[k])){o[k]=o[k].filter(x=>M.has(x));if(!o[k].length)delete o[k]}
      if(o.nx&&!M.has(o.nx))delete o.nx;if(o.m>o.lv&&o.lv>0)o.lv=o.m;
      /* 최소 레벨 자료가 없는 퀘스트(포에버 새 퀘스트 188개 등): 0이면 아무 레벨에나 받는 것처럼 보이므로 퀘스트 레벨-5로 어림하고 「추정」 표시 */
      if(!o.m&&o.lv>1){o.m=Math.max(1,o.lv-5);o.mEst=1}}
    /* 게임 퀘스트 캐시에서 확인한 값(tools/qdb/gamecache.py)으로: 최소 레벨(자료에 없거나 틀린 것 · 예: 이상한 수정탑 38(추정)→35, 네골라쉬와의 대적 40→35)과
       목표 글(게임 문장 · 예: 「Melanie Sable」→「멜라니 세이블」). 목표 글의 $1oa 같은 숫자 자리는 앱 글의 숫자로 채우고, 못 채우면 앱 글을 그대로 둠 */
    if(typeof D_QGAME!=='undefined')for(const [id,lv,m,ob] of D_QGAME){const o=M.get(id);if(!o)continue;if(lv>0)o.lv=lv;if(m>0){o.m=m;delete o.mEst}
      if(ob){let t=ob.replace(/\$B/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const nums=(o.o||'').match(/\d+/g)||[];let ok=true;
        t=t.replace(/\$(\d+)oa/g,(x,k)=>{const v=nums[+k-1];if(v==null)ok=false;return v||''});if(ok&&t&&!/\$/.test(t)){o.o=t;o.og=1}}}
    /* 한글 목표 글 안에 영어로 남은 NPC 이름(예: 「Fennar Mossmane에게 가져가세요」) → 반납·시작 NPC에 쓰는 한글 이름으로. 괄호 안 영어 병기와 영어 문장은 그대로 */
    {const K=Object.assign({},typeof D_NPCKO!=='undefined'?D_NPCKO:{},NPC_KO);const ks=Object.keys(K).filter(k=>/^[A-Z]/.test(k)&&/[가-힣]/.test(K[k])&&(k.includes(' ')||k.length>=5)).sort((a,b)=>b.length-a.length);
      if(ks.length){const re=new RegExp('(^|[^A-Za-z(’\'])('+ks.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','g');
        for(const o of M.values())if(o.o&&/[가-힣]/.test(o.o)&&/[A-Z][a-z]/.test(o.o))o.o=o.o.replace(re,(m,a,k)=>a+K[k])}}
    {const HZ=/^(듀로타|멀고어|티리스팔 숲|은빛소나무 숲|오그리마|언더시티|썬더 블러프)$/;const byN=new Map();for(const o of M.values()){const k=o.n+'|'+o.z;if(!byN.has(k))byN.set(k,[]);byN.get(k).push(o)}
      for(const L of byN.values()){if(L.length<2)continue;const ok=L.filter(o=>!(o.g&&HZ.test(o.g[1]||'')));if(ok.length&&ok.length<L.length)L.forEach(o=>{if(!ok.includes(o))M.delete(o.id)})}}
    QDB=M;qdbChains();
    /* 최소 레벨을 어림한 퀘스트가 던전 퀘스트 자료(forg)에 있으면 그 값으로 (예: 아감마간의 피 45) */
    for(const d of DGS)for(const q of d.q){const X=M.get(+q.id);if(X&&X.mEst&&q.min>0){X.m=q.min;delete X.mEst}
      /* 던전 퀘스트 자료(forg)의 영어 이름·목표는 퀘스트 자료의 한글로 (예: Bring Loremaster Dibbs' … → 현자 딥스의 이랄라이 번역본을 …) */
      if(X){if(lat(q.nm)&&!lat(X.n))q.nm=X.n;if((!q.obj||lat(q.obj))&&X.o&&!lat(X.o))q.obj=X.o;
        /* 시작 글이 비었거나 호드 도시(예: 타베사의 임무 → 언더시티 아나스타샤)면 얼라이언스 받는 곳으로 */
        if(X.g&&X.g[0]&&X.g[1]&&X.g[3]!=='item'&&!/^(동부 왕국|칼림도어)$/.test(X.g[1])&&(!(q.start||'').trim()||/언더시티|오그리마|썬더 블러프/.test(q.start||'')))q.start=X.g[0]+' · '+X.g[1]+(X.g[2]?' '+String(X.g[2]).replace(',',', '):'')}}
    /* 애드온 v3.8 기록(받을 수 있었던 레벨)으로 「몇 레벨부터」 바로잡기 */
    try{gObsApply()}catch(e){}
    /* 던전 퀘스트 순서: 앞 퀘스트가 적은 것(바로 받을 수 있는 것) 먼저, 같으면 낮은 레벨 — 연계 퀘스트는 앞 단계가 위에 */
    for(const d of DGS){const dep=new Map(d.q.map(q=>[q.id,preChain(+q.id).length]));d.q.sort((a,b)=>dep.get(a.id)-dep.get(b.id)||(a.lv||0)-(b.lv||0))}
    for(const q of M.values())qdFill(q)
    /* 홈(마을 할 일·내 메모)·장비(가방 정리)도 퀘스트 자료를 써서 다 받으면 다시 그림 */
    /* 던전 탭도(퀘스트 자료가 오면 던전 퀘스트 순서·앞 연계 표시가 바뀜 — 예전엔 늦게 오면 그대로였음) */delete DERR.qdb;if(ui.tab==='quest'||ui.tab==='home'||ui.tab==='gear'||ui.tab==='dungeon'||ui.sheet)dRedraw()}).catch(e=>{QDB_LOAD=false;if(QDB)return;/* 받은 뒤 정리하다 난 오류는 그대로 */DERR.qdb=Date.now();rerender(true)})}
let QKIDS={},QPAR={};
function qchRow(id,i){const o=QDB.get(id);const t=o.t&&o.t[0];return [i+1,o.n,o.lv,t?t[0]+' '+(t[1]||''):'',o.g?o.g[0]+(o.g[1]?' · '+o.g[1]+(o.g[2]?' ('+o.g[2].replace(',',', ')+')':''):''):'',0,id]}
function qdbChains(){const P={};const K={};const add=(a,b)=>{if(a===b||!QDB.has(a)||!QDB.has(b))return;if(P[b]!=null)return;{const la=QDB.get(a).lv||0,lb=QDB.get(b).lv||0;if(la>0&&lb>0&&la-lb>=8)return}/* 8레벨 넘게 거꾸로 이어진 건 자료 오류로 보고 끊음 */P[b]=a;(K[a]=K[a]||[]).push(b)};
  /* 1) 앞 퀘스트가 하나뿐이면 그게 부모  2) 다음 퀘스트(nx)  3) 안내 퀘스트(bc)는 대상 퀘스트 앞에 */
  for(const q of QDB.values()){const pp=(q.pre&&q.pre.length===1)?q.pre[0]:(q.pre1&&q.pre1.length===1)?q.pre1[0]:null;if(pp)add(pp,q.id)}
  for(const q of QDB.values())if(q.nx)add(q.id,q.nx);
  for(const q of QDB.values())if(q.bc&&!P[q.bc]&&!K[q.id])add(q.id,q.bc);
  /* 고리 끊기 */
  for(const id in P){let x=+id,k=0;const seen=new Set();while(P[x]!=null&&k++<40){if(seen.has(x)){delete P[id];break}seen.add(x);x=P[x]}}
  for(const a in K){K[a]=K[a].filter(b=>P[b]===+a).sort((x,y)=>(QDB.get(x).lv-QDB.get(y).lv)||x-y);if(!K[a].length)delete K[a]}
  QKIDS=K;QPAR=P;
  const row=qchRow;
  for(const q of QDB.values()){delete q._ch;delete q._root;
    const back=[q.id];let x=q.id,k=0;while(P[x]!=null&&k++<30){x=P[x];back.unshift(x)}
    /* 다음이 갈래여도 이름이 같은 다음 퀘스트가 딱 하나면 그게 본줄기: 데피아즈단 6단계(호위) 다음 = 데피아즈단(밴클리프) · 붉은 비단 복면.
       예전엔 갈래에서 멈춰 앞 단계에서 보면 「6단계」로 끝났음(7단계). 다른 갈래는 갈라지는 퀘스트를 열면 forkBox가 보여 줌 */
    const nxOf=x=>{const ks=K[x];if(!ks)return null;if(ks.length===1)return ks[0];const n=QDB.get(x).n;const same=ks.filter(b=>QDB.get(b).n===n);return same.length===1?same[0]:null};
    const fwd=[];x=q.id;k=0;let y;while((y=nxOf(x))!=null&&k++<30){x=y;fwd.push(x)}
    const ids=[...back,...fwd];q._root=back[0];
    if(ids.length>1||K[q.id])q._ch=ids.length>1?ids.map(row):null}}
/* 떨구는 몹·상자 목록: 한글 이름이 하나라도 있으면 한글 없이 영어로만 남은 이름(Felsteel Chest처럼 이 서버에 없는 상자 등)은 뺌 */
function qdbToQD(q){const drop=t=>{const L=(t[2]||[]).filter(x=>x&&x[0]);const K=L.some(x=>/[가-힣]/.test(x[0]))?L.filter(x=>/[가-힣]/.test(x[0])):L;return K.length?K.map(x=>x[0]+(x[1]?' (Lv '+x[1]+')':'')).join(', '):''};
  return {id:q.id,src:'qdb',obj:q.o,g:q.g?[q.g[0],q.g[1]||'',q.g[2]||'','']:null,
    r:q.r?[q.r[0],q.r[1]||'',q.r[2]||'',q.g&&q.r[0]===q.g[0]&&q.r[2]===q.g[2]?'same':'']:null,
    t:(q.t||[]).map(t=>[t[0],t[1],'',drop(t)]),ch:q._ch||null}}
const MC_ORDER=['동부 왕국','칼림도어','리버글레이드','제프라스 섬','직업','기타'];
const MC_IC={'동부 왕국':'🏰','칼림도어':'🌴','리버글레이드':'🌊','제프라스 섬':'🏝️','던전':'⚔️','직업':'🎓','기타':'🎉'};
/* 레벨업 길잡이의 「끝냄」(c.fq)은 「지역|이름」으로 남는데, 한 지역에 같은 이름 퀘스트가 여럿(대지의 왕관 6단계·스탈반의 전설 13단계 등 196묶음)이라
   하나만 체크해도 묶음 전체가 끝난 것으로 보였음 → 이름이 겹치면: 번호로 끝낸 게 있으면 그것만, 없으면 그 묶음의 첫 퀘스트(가장 낮은 레벨)만 */
let FQG=null,FQG_N=-1;
function fqHit(c,z,n,id){if(!(c.fq||{})[z+'|'+n])return false;if(!QDB)return true;
  if(FQG_N!==QDB.size){FQG=new Map();FQG_N=QDB.size;for(const q of QDB.values()){const k=q.z+'|'+q.n;if(!FQG.has(k))FQG.set(k,[]);FQG.get(k).push(q)}for(const L of FQG.values())L.sort((a,b)=>(a.lv||0)-(b.lv||0)||a.id-b.id)}
  const G=FQG.get(z+'|'+n);if(!G||G.length<2||!id)return true;const mq=c.mq||{};
  if(G.some(q=>mq[q.id]))return !!mq[id];return G[0].id===+id}
function qd(c,z,q){return !!(fqHit(c,z,q.nm,q.id)||(q.id&&(c.mq||{})[q.id]))}
function mqDone(c,q){return !!((c.mq||{})[q.id]||(c.dq||{})[q.id]||fqHit(c,q.z,q.n,q.id))}
function mapView(c){const L=c.lv;
  if(!QDB){qdbLoad();return ldNote('qdb','맵 전체 퀘스트를 불러오는 중이에요…','empty-st')}
  if(!QDB.size)return '<p class="empty-st">퀘스트 자료를 못 불러왔어요. 잠시 뒤에 다시 열어 주세요.</p>';
  const all=[...QDB.values()].filter(q=>qdbOk(c,q)&&!exOut(c,q)&&q.z&&q.c!=='던전');
  const Z={};for(const q of all){const k=q.c+'|'+q.z;(Z[k]=Z[k]||{c:q.c||'기타',z:q.z,q:[]}).q.push(q)}
  const zs=Object.values(Z).map(o=>{const lv=o.q.filter(q=>q.m>0&&q.lv-q.m<=12).map(q=>q.lv).filter(x=>x>0).sort((a,b)=>a-b);o.lo=lv[Math.floor(lv.length*.1)]||0;o.hi=lv[Math.min(lv.length-1,Math.floor(lv.length*.9))]||0;o.mid=lv[Math.floor(lv.length/2)]||0;o.done=o.q.filter(q=>mqDone(c,q)).length;return o});
  const sec=routeOf(c).find(S=>L>=S.a&&L<=S.b);const myZ=sec?sec.z.split(' · ')[0]:'';
  let mc=ui.mc||(zs.find(o=>o.z===myZ)||{}).c||'동부 왕국';
  let h='<p class="note">포에버 퀘스트 <b>'+all.length.toLocaleString()+'개</b>를 지역마다 모았어요. ⚡ 빠른 레벨업 루트에 없는 퀘스트도 다 있어요.</p>';
  h+='<div class="chips">'+MC_ORDER.filter(m=>zs.some(o=>o.c===m)).map(m=>'<button class="chip'+(mc===m?' on':'')+'" data-a="mc" data-k="'+m+'">'+(MC_IC[m]||'')+' '+m+'</button>').join('')+'</div>';
  if(ui.mz&&ui.mz.startsWith('?|')){const zn=ui.mz.slice(2);const k=Object.keys(Z).find(k=>k.endsWith('|'+zn));ui.mz=k||null;if(k)mc=ui.mc=Z[k].c}
  const zk=ui.mz&&Z[ui.mz]?ui.mz:null;
  const CKO={warrior:'전사',paladin:'성기사',hunter:'사냥꾼',rogue:'도적',priest:'사제',shaman:'주술사',mage:'마법사',warlock:'흑마법사',druid:'드루이드'}[c.cls]||'';
  if(!zk){const list=zs.filter(o=>o.c===mc&&(mc!=='직업'||o.z.startsWith(CKO+' '))).sort((a,b)=>a.mid-b.mid||a.z.localeCompare(b.z));
    return h+list.map(o=>{const n=o.q.filter(q=>q.lv>=L-3&&q.lv<=L+3&&q.m<=L&&!mqDone(c,q)).length;const fit=n>=3;
      return '<button class="zr mz'+(fit?' fit':'')+'" data-a="mz" data-k="'+esc(o.c+'|'+o.z)+'"><span class="lvb '+(fit?'lv-y':L>o.hi?'lv-x':'')+'">'+(o.lo&&o.hi?o.lo+'–'+o.hi:'—')+'</span><b>'+esc(o.z)+'</b><span class="sub">퀘스트 '+o.q.length+'개'+(o.done?' · '+o.done+'개 끝냄':'')+(fit&&n?' · <b class="gd">지금 할 만한 것 '+n+'개</b>':'')+'</span></button>'}).join('')}
  const o=Z[zk];let f=ui.mf||'now';if(f==='near')f='now';
  const can=q=>!mqDone(c,q)&&q.m<=L&&q.lv>=L-5&&q.lv<=L+3;
  const nNow=o.q.filter(can).length,nLeft=o.q.filter(q=>!mqDone(c,q)).length;
  let qs=o.q.slice().sort((a,b)=>a.lv-b.lv||a.m-b.m||a.id-b.id);
  if(f==='now')qs=qs.filter(can);else if(f==='left')qs=qs.filter(q=>!mqDone(c,q));
  h='<div class="mzh"><button class="btn sm ghost" data-a="mz" data-k="">◀</button><h3>'+esc(o.z)+' <small class="mute">Lv '+o.lo+'–'+o.hi+'</small></h3></div>';
  {const zi=zoneItems(c,o.z);const gN=zi.list.filter(x=>x.g>.01).length;h+='<details class="card zinfo"'+(ui.zinfo?' open':'')+'><summary>🗺️ 이 지역 정보'+(gN?' · <span class="zg">⭐ 좋은 장비 '+gN+'개</span>':' · 얻는 장비')+'</summary>'+(ui.zinfo?zoneInfo(c,o.z,{n:5}):'')+'</details>'}
  h+='<div class="chips seg">'+[['now','지금 할 수 있는 것',nNow],['left','안 끝낸 것',nLeft],['all','전부',o.q.length]].map(x=>'<button class="chip'+(f===x[0]?' on':'')+'" data-a="mf" data-k="'+x[0]+'">'+x[1]+' <span class="n">'+x[2]+'</span></button>').join('')+'</div>';
  if(!qs.length){h+='<p class="empty-st">'+(f==='now'?'레벨 '+L+'에 지금 받을 수 있는 퀘스트가 여기엔 없어요.':'남은 퀘스트가 없어요.')+'</p>';if(f==='now'&&nLeft)h+='<button class="btn ghost full sm" data-a="mf" data-k="left">안 끝낸 퀘스트 '+nLeft+'개 보기</button>';return h}
  /* 연계는 한 묶음, 같은 이름은 한 줄 */
  const zoneIds=new Set(o.q.map(q=>q.id));const shownIds=new Set(qs.map(q=>q.id));const G=[];const seenCh=new Set();
  for(const q of qs){const root=q._root;const tree=root!=null&&(QKIDS[root]||root!==q.id);if(tree){if(seenCh.has(root))continue;seenCh.add(root);
    const nx=treeIds(root).map(id=>QDB.get(id)).find(x=>x&&zoneIds.has(x.id)&&shownIds.has(x.id)&&!mqDone(c,x)&&qdbOk(c,x));G.push({root,lv:(QDB.get(root)||q).lv,at:nx||q})}else G.push({q,lv:q.lv,at:q})}
  const byNm={};G.forEach(g=>{if(g.q)(byNm[g.q.n]=byNm[g.q.n]||[]).push(g)});
  const G2=G.filter(g=>!g.q||byNm[g.q.n][0]===g);
  /* 마을(거점)별로 묶기 */
  const CL=[];const hubOf=q=>{const g=q.g||[];if(g[1]&&g[1]!==o.z)return ['다른 지역에서 받기',998];if(!g[2])return ['아이템·필드에서 시작',999];
    const [x,y]=g[2].split(',').map(Number);const H=QHUB[o.z];if(H){let bi=-1,bd=1e9;H.forEach((h,i)=>{const d=Math.hypot(h[1]-x,h[2]-y);if(d<bd){bd=d;bi=i}});if(bd<12)return [H[bi][0],bi]}
    let cl=CL.find(k=>Math.hypot(k.x-x,k.y-y)<9);if(!cl){cl={x,y,n:(g[0]||'?')+' 근처',i:100+CL.length};CL.push(cl)}return [cl.n,cl.i]};
  const HB={};G2.forEach(g=>{const [n,i]=hubOf(g.at);(HB[n]=HB[n]||{n,i,g:[],lv:99,now:0}).g.push(g);HB[n].lv=Math.min(HB[n].lv,g.at.lv)});
  const hubs=Object.values(HB);hubs.forEach(H=>{H.cnt=H.g.reduce((a,g)=>a+(g.q?1:treeIds(g.root).filter(id=>shownIds.has(id)).length),0)});
  hubs.sort((a,b)=>(a.i>=998)-(b.i>=998)||a.lv-b.lv);
  ui.mhopen=ui.mhopen||{};const firstK=hubs.length?o.z+'|'+hubs[0].n:'';
  h+='<div class="steps">'+hubs.map((H,ix)=>{const k=o.z+'|'+H.n;const open=ui.mhopen[k]!=null?ui.mhopen[k]:(k===firstK);
    const nm=H.n.replace(/ \(\d+, \d+\)$/,'');
    let b='<div class="st'+(open?' open':'')+'"><button class="sh2" data-a="mh" data-k="'+esc(k)+'"><span class="no">'+(H.i>=998?'·':ix+1)+'</span><span class="hn"><b>'+esc(nm)+'</b><span>'+(H.lv>0?'Lv '+H.lv+'부터':'레벨 제한 없음')+'</span></span><span class="hc">'+H.cnt+'개</span><span class="cv">'+(open?'⌃':'⌄')+'</span></button>';
    if(open){/* 연계는 한 줄 전체, 이어진 낱개 퀘스트는 묶어서 PC에선 두세 칸으로 */let o='',run='';const flush=()=>{if(run){o+='<div class="sgl">'+run+'</div>';run=''}};
      H.g.forEach(g=>{if(!g.q){flush();o+=chainTree(c,g.root,zoneIds,shownIds,{hub:H.n,hubOf:x=>hubOf(x)[0]})}else{const same=byNm[g.q.n];run+=mqRow(c,g.q,0,same.length>1?same.length:0)}});flush();
      b+='<div class="sb">'+o+'</div>'}
    return b+'</div>'}).join('')+'</div>';
  if(f==='now'&&nLeft>nNow)h+='<button class="btn ghost full sm more2" data-a="mf" data-k="left">레벨이 안 맞는 퀘스트 '+(nLeft-nNow)+'개 더 보기</button>';
  return h}
function treeIds(root){const out=[];const st=[root];while(st.length&&out.length<80){const x=st.pop();out.push(x);(QKIDS[x]||[]).slice().reverse().forEach(y=>st.push(y))}return out}
function chainTree(c,root,zoneIds,shownIds,opt){opt=opt||{};const L=c.lv;const all=treeIds(root).filter(id=>QDB.get(id)&&qdbOk(c,QDB.get(id)));const n=all.length;
  const doneN=all.filter(id=>mqDone(c,QDB.get(id))).length;const lvs=all.map(id=>QDB.get(id).lv).filter(Boolean);
  const nextId=all.find(id=>!mqDone(c,QDB.get(id)));const branchy=all.some(id=>(QKIDS[id]||[]).filter(k=>all.includes(k)).length>1);
  const rootQ=QDB.get(root);ui.chopen=ui.chopen||{};const full=n<=4||!!ui.chopen[root]||(ui.chopen[root]!==false&&window.matchMedia&&matchMedia('(min-width:1000px)').matches);const pct=n?Math.round(doneN/n*100):0;
  let h='<div class="chainb'+(full?'':' sum')+'"><div class="chh"><span>'+qico('chain')+' <b>'+esc(rootQ?rootQ.n:'연계')+'</b> 연계 · '+n+'단계'+(branchy?' · 갈래 있음':'')+'</span><span class="mute">Lv '+Math.min(...lvs)+'→'+Math.max(...lvs)+' · '+doneN+'/'+n+'</span></div><div class="chbar"><i style="width:'+pct+'%"></i></div>';
  const where=x=>{if(!opt.hubOf||!x)return '';const w=opt.hubOf(x);return w&&w!==opt.hub?w.replace(/ \(\d+, \d+\)$/,''):''};
  if(!full){/* 긴 연계는 다음 단계만 */const nx=nextId!=null?QDB.get(nextId):null;const si=nx?all.indexOf(nextId)+1:0;
    h+=nx?'<div class="chs cur"><span class="stp">'+si+'</span>'+(zoneIds.has(nx.id)?mqRow(c,nx,1,0,where(nx)):'<button class="awayb" data-a="qopen" data-k="'+nx.id+'">['+(nx.lv||'?')+'] '+esc(nx.n)+'<span>다른 지역 · '+esc(nx.z||'')+' ›</span></button>')+'</div>':'<p class="mute" style="padding:2px 6px">이 연계는 다 끝냈어요 ✓</p>';
    return h+'<button class="chx" data-a="chx" data-k="'+root+'">전체 '+n+'단계 보기 ⌄</button></div>'}
  const big=n>10;
  const node=(id,step)=>{const x=QDB.get(id);const cls='chs'+(id===nextId?' cur':'')+(mqDone(c,x)?' fin':'');
    const hidden=y=>big&&(!zoneIds.has(y)||(shownIds&&!shownIds.has(y)));
    if(hidden(id)){/* 지금 거르기에 안 맞는 단계가 이어지면 한 묶음으로 접기 */
      const run=[];let y=id,st=step;while(y!=null&&hidden(y)){run.push([y,st]);const ks=(QKIDS[y]||[]).filter(k=>all.includes(k));if(ks.length!==1){y=null;break}y=ks[0];st++}
      const last=run[run.length-1][0];const lvs=run.map(r=>QDB.get(r[0]).lv);const dn=run.filter(r=>mqDone(c,QDB.get(r[0]))).length;
      const lo=Math.min(...lvs),hi=Math.max(...lvs);const why=hi<L-5?'레벨이 낮아 접어 뒀어요':lo>L+3?'아직 레벨이 높아 접어 뒀어요':'접어 뒀어요';
      let r0='<details class="chrun"><summary><span class="stp">'+run[0][1]+(run.length>1?'–'+run[run.length-1][1]:'')+'</span><span class="t"><b>'+(run.length>1?run.length+'단계':'['+lvs[0]+'] '+esc(QDB.get(run[0][0]).n))+'</b><span>Lv '+lo+(hi>lo?'–'+hi:'')+' · '+dn+'/'+run.length+' 끝냄 · '+why+'</span></span><span class="cv">⌄</span></summary>'
        +run.map(([z,sn])=>{const x2=QDB.get(z);const c2='chs'+(mqDone(c,x2)?' fin':'');return '<div class="'+c2+(zoneIds.has(z)?'':' away')+'"><span class="stp">'+sn+'</span>'+(zoneIds.has(z)?mqRow(c,x2,1):'<button class="awayb" data-a="qopen" data-k="'+z+'">['+(x2.lv||'?')+'] '+esc(x2.n)+'<span>다른 지역 · '+esc(x2.z||'')+' ›</span></button>')+'</div>'}).join('')+'</details>';
      const ks=(QKIDS[last]||[]).filter(k=>all.includes(k));const st2=run[run.length-1][1]+1;
      if(ks.length===1)return r0+node(ks[0],st2);
      if(ks.length>1)return r0+'<div class="chfork"><div class="fk">↳ 여기서 '+ks.length+'갈래로 나뉘어요</div>'+ks.map((k,i)=>'<div class="chbr"><div class="bl">갈래 '+brL(i)+'</div><div class="chflow">'+node(k,st2)+'</div></div>').join('')+'</div>';
      return r0}
    const body=zoneIds.has(id)?mqRow(c,x,1,0,where(x)):'<button class="awayb" data-a="qopen" data-k="'+id+'">['+(x.lv||'?')+'] '+esc(x.n)+'<span>다른 지역 · '+esc(x.z||'')+' ›</span></button>';
    let r='<div class="'+cls+(zoneIds.has(id)?'':' away')+'"><span class="stp">'+step+'</span>'+body+'</div>';
    const kids=(QKIDS[id]||[]).filter(k=>all.includes(k));
    if(kids.length===1)r+=node(kids[0],step+1);
    else if(kids.length>1)r+='<div class="chfork"><div class="fk">↳ 여기서 '+kids.length+'갈래로 나뉘어요 (따로따로 받을 수 있어요)</div>'+kids.map((k,i)=>'<div class="chbr"><div class="bl">갈래 '+brL(i)+'</div><div class="chflow">'+node(k,step+1)+'</div></div>').join('')+'</div>';
    return r};
  return h+'<div class="chflow">'+node(root,1)+'</div>'+(n>4?'<button class="chx" data-a="chx" data-k="'+root+'" data-f="1">접기 ⌃</button>':'')+'</div>'}
function qStar(c,id){const R=qRw(id);for(const x of [...(R.ch||[]),...(R.fx||[])]){const it=IT.get(x[0]);if(it&&usable(it,c)){const b=bestSlot(it,c);if(b&&b.g>.01)return true}}return false}
/* 둘(셋) 중 하나만 하는 퀘스트(ex): 길잡이(bc)로 이어지는 짝은 고르는 게 아니라서 뺌 · 내 캐릭터가 받을 수 있는 짝만 */
function exPeers(c,q){if(!q||!q.ex||!q.ex.length||!QDB)return [];return q.ex.map(i=>QDB.get(i)).filter(x=>x&&x.id!==q.id&&x.id!==q.bc&&x.bc!==q.id&&qdbOk(c,x))}
function exLine(c,q){const P=exPeers(c,q);if(!P.length)return '';const nm=P.slice(0,3).map(x=>'「'+x.n+'」').join('·')+(P.length>3?' 외 '+(P.length-3)+'개':'');return '하나만 고르는 퀘스트 — 이걸 하면 '+nm+'은(는) 못 받아요'}
function mqRow(c,q,inCh,same,where){const d=mqDone(c,q),L=c.lv,lock=q.m>L;const ch=inCh?null:q._ch;
  const pf=d?null:preFirst(c,q.id);const tags=(pf?'<span class="tag pre">먼저 「'+esc(pf.n)+'」</span>':'')+(ch?'<span class="tag">🔗 연계 '+(ch.findIndex(r=>r[6]===q.id)+1)+'/'+ch.length+'</span>':'')+(lock?'<span class="tag">'+mTxt(q)+'</span>':'')+(q.rep?'<span class="tag">반복</span>':'')+(q.cls?'<span class="tag">직업 전용</span>':'')+(q.rc?'<span class="tag">종족 전용</span>':'')+(!d&&exPeers(c,q).length?'<span class="tag" title="'+esc(exLine(c,q))+'">택1</span>':'');
  const body=parch(c,q.id,{nm:q.n,obj:q.o,place:esc(q.z),tags,done:d,kind:'mq',ck:String(q.id),pre:q.pre||q.pre1});
  let sub=taskShort({id:q.id,obj:q.o});if(!sub)sub=(q.o||'').slice(0,40);if(lock)sub='🔒 '+mTxt(q)+' · '+sub;else if(pf)sub='🔒 먼저 「'+pf.n+'」 · '+sub;if(where)sub='📍 '+where+' · '+sub;
  return qFold({key:'m'+q.id,qd:q.id,lite:1,sub,done:d,lock:lock||(!!pf&&!!c.imported),lv:q.lv,nm:q.n,body,side:(qStar(c,q.id)?'<span class="qstar" title="나한테 좋은 장비 보상">⭐</span>':'')+(q.id>=10000?qico('fnew'):'')+(q.cls?qico('cls'):'')+(same?'<span class="lk">같은 퀘 '+same+'개</span>':ch?qico('chain'):'')})}
(window.requestIdleCallback||((f)=>setTimeout(f,1)))(()=>setTimeout(qdbLoad,4000));
function questById(id){for(const k of [RACE_START[(me()||{}).race]||'dwarf-gnome',...Object.keys(ROUTE)])for(const S of ROUTE[k]||[])for(const q of S.q)if(q.id===id)return {q,z:q.gz||q.sz};
  for(const d of DGS)for(const q of d.q)if(q.id===id)return {q:Object.assign({},q,{dg:d}),z:d.ko,dg:d};return null}
function money(c){if(!c)return '';const g=Math.floor(c/10000),s=Math.floor(c%10000/100),k=c%100;return (g?g+'골드 ':'')+(s?s+'실버 ':'')+(k?k+'코퍼':'')}
const latin=x=>/[A-Za-z]{3}/.test(x||'');
/* forg 할 일 + wowf 대상·개수를 합침 */
function objPairs(obj){const out=[];if(!obj)return out;const re=/(\d+)\s*(마리|개|명)/g;let m;
  while((m=re.exec(obj))){const bf=obj.slice(0,m.index).trim().split(/\s+/);const nm=[];
    for(let i=bf.length-1;i>=0&&nm.length<4;i--){const w=bf[i];if(/\d/.test(w)||/[,.]$/.test(w))break;
      if(/(에서|에게|위해|해서|하여|으로|을|를|에|과|와|및)$/.test(w))break;if(nm.length&&w.length>=3&&/[가이]$/.test(w))break;nm.unshift(w)}
    while(nm.length&&/^(그리고|또|각각)$/.test(nm[0]))nm.shift();
    if(nm.length)out.push([nm.join(' '),+m[1],m[2]])}
  return out}
/* 할 일 이름이 영어로만 남은 경우(번역 안 된 아이템·물체) → 퀘스트 목표 문장 앞부분으로 대신 */
const objClause=o=>{const raw=(o||'').replace(/<[^>]+>/g,'');let c=raw.split(/ 다음|,|\.|\n/)[0].trim();if(/[은는]$/.test(c)&&raw.includes(c+' 다음'))c+=' 뒤 …';return c.length>28?c.slice(0,27)+'…':c};
/* 게임에서 확인한 한국어 이름 (포에버 신규 퀘스트 아이템) */
const ITEM_KO={'Unstudied Artifact':'연구되지 않은 유물',"Explorers' League Mining Helmet":'탐험가 연맹 채굴용 안전모','Pristine Mattock':'온전한 곡괭이'};
function npcKoL(s){const K=typeof D_NPCKO!=='undefined'?D_NPCKO:{},seen=new Set();return String(s||'').split(/,\s*(?![^()]*\))/).map(p=>{const m=p.match(/^(.*?)(\s*\(Lv [\d\-]+\))?$/);const n=(m[1]||'').trim();return (K[n]||n)+(m[2]||'')}).filter(p=>{const k=p.replace(/\s*\(Lv [\d\-]+\)$/,'');if(!k||seen.has(k))return false;seen.add(k);return true}).join(', ')}
/* 동부 역병지대 경비탑 점령(새로운 전초기지 건설): 자료에 내부 이름(<TXT>Crown Guard Capture Quest Doodad)만 있어서 탑 이름으로 */
const CAPT={'Crown Guard':'산마루 경비탑','Eastwall':'동부방벽 경비탑','Northpass':'북부관문 경비탑','Plaguewood':'역병의 숲 경비탑'};
function tasksOf(d,obj){const cap=(d.t||[]).map(t=>((t&&t[1]||'').match(/^<TXT>(.+) Capture Quest Doodad$/)||[])[1]).filter(Boolean);if(cap.length)return cap.map(x=>({type:'점령',nm:CAPT[x]||x,cnt:0,where:'',drop:''}));const T=tasksOfK(d,obj);T.forEach(t=>{if(ITEM_KO[t.nm])t.nm=ITEM_KO[t.nm];if(typeof D_NPCKO!=='undefined'&&D_NPCKO[t.nm])t.nm=D_NPCKO[t.nm];if(t.drop){/* 떨구는 몹·상자: 한글 이름이 있으면 영어로만 남은 이름은 빼고, 이 서버에 없는 외부 지역 상자(Felsteel Chest 등)는 늘 뺌 */const more=(t.drop.match(/ ?그 밖 (\d+종)$/)||[])[1];const L=[...new Set(npcKoL(t.drop.replace(/ ?그 밖 (지역|\d+종)$/,'').trim()).split(/,\s*(?![^()]*\))/))].filter(x=>x&&!/^(Heavy )?Fel Iron Chest|^Adamantite Bound Chest|^Felsteel Chest|^Khorium Lockbox|^Adamantite Lockbox|^Fel Iron Lockbox/.test(x));const K=L.filter(x=>/[가-힣]/.test(x));t.drop=(K.length?K:L).join(', ')+(more?' 외 '+more:'')}const nm=(t.nm||'').replace(/<[^>]+>/g,'');if(nm&&!/[가-힣]/.test(nm)&&obj&&/[가-힣]/.test(obj)){t.nm=objClause(obj);t.cnt=0;t.en=nm}});return T}
function tasksOfK(d,obj){const op=objPairs(obj);const wt0=(d.wf&&d.wf.t)||[];
  if(op.length&&!wt0.some(w=>w[1]>0)){const ok=t=>t&&t[1]&&!/^\d+$|^(반납|받기|하기)$/.test(t[1]);const ft=(d.t||[]).filter(ok);const kill=/처치|잡|죽|퇴치|사냥|쓰러/.test(obj);
    return op.map((p,i)=>{const w=wt0.find(w=>!latin(w[0])&&(p[0].endsWith(w[0])||w[0].endsWith(p[0])));const nm=w?(w[0].length>p[0].length?w[0]:p[0]):p[0];
      const f=ft.find(t=>t[1]===nm)||(ft.length===op.length?ft[i]:null);
      return {type:f?f[0]:(p[2]==='개'?'수집':kill?'처치':'수집'),nm,cnt:p[1],where:f?f[2]:'',drop:f?f[3]:''}})}
  return tasksOf0(d,obj)}
function tasksOf0(d,obj){const ok=t=>t&&t[1]&&!/^\d+$|^(반납|받기|하기)$/.test(t[1]);const ft=(d.t||[]).filter(ok);const wt=(d.wf&&d.wf.t)||[];
  if(!wt.length)return ft.map(t=>({type:t[0],nm:t[1],cnt:0,where:t[2],drop:t[3]}));
  const used=new Set();const guess=/처치|잡아|죽/.test(obj||'')?'처치':'수집';
  return wt.map(w=>{let j=ft.findIndex((t,k)=>!used.has(k)&&t[1]===w[0]);if(j<0)j=ft.findIndex((t,k)=>!used.has(k)&&latin(t[1]));const f=j>=0?ft[j]:null;if(j>=0)used.add(j);
    return {type:f?f[0]:guess,nm:w[0],cnt:w[1],where:f?f[2]:'',drop:f?f[3]:''}}).concat(ft.filter((t,k)=>!used.has(k)&&!latin(t[1])&&(obj||'').includes(t[1])&&!wt.some(w=>w[0]===t[1])).map(t=>({type:t[0],nm:t[1],cnt:0,where:t[2],drop:t[3]})))}
const NPC_KO={'Howin Kindfeather':'호윈 킨드페더','Corrupted Night Dragon':'타락한 밤용','Image of Archmage Modera':'대마법사 모데라의 환영','Grund Drokda':'그룬드 드록다','Arbal':'아르발','Corrupted Songflower':'타락한 노래꽃','Corrupted Windblossom':'타락한 바람꽃','The Scarab Gong':'스카라베 징','A Dwarven Corpse':'드워프의 시체','Tom "Half-fish" Wilson':'톰 "반쪽물고기" 윌슨','Sylessa Duskwhisper':'실레사 더스크위스퍼','Dragonmaw Armaments':'용아귀 무기더미','Tattered Spellbook':'너덜너덜한 주문서','Gleaming Crescent Pendant':'반짝이는 초승달 펜던트','Buzzbox 411':'버즈박스 411','Night Elf Courier':'나이트 엘프 전령','Lady Dena Kennedy':'데나 케네디 부인','Daewyn Songblade':'대윈 송블레이드'};
const NPC_KO2={'Lorekeeper Nok':'현자 노크','Mason Connery':'메이슨 코너리'/* 퀘스트 92066·96337 목표 글의 이름 */,'Fennar Mossmane':'펜나르 모스메인','Dala Fairmaw':'달라 페어모','Locked Chest':'잠긴 상자','An Empty Jar':'빈 항아리','Twilight Tome':'황혼의 고서','Hidden Shrine':'숨겨진 제단','Beached Sea Creature':'해변으로 올라온 바다 생물','Wanted: ORCS!':'현상수배: 오크!','Mysterious Deadmines Chest':'수상한 죽음의 폐광 상자','Mysterious Wailing Caverns Chest':'수상한 통곡의 동굴 상자','Battered Tackle Box':'낡은 낚시 도구함','Crystalline Tear':'수정 눈물','Sandy Cookbook':'모래투성이 요리책','Strange Orb':'이상한 구슬','Spear of Mannoroth':'만노로스의 창','Shattered Orb':'부서진 구슬','Alonso':'알론소',"Illari's Loot Cache":'일라리의 전리품 상자','Essene Villard':'에센 빌라드','Ketharas':'케타라스','Fraxinus':'프락시누스','Tiala Whitemane':'티알라 화이트메인','Unmarked Grave':'표시 없는 무덤','Sefira Everbright':'세피라 에버브라이트','Daythor Brellan':'데이소르 브렐란',"Zet'gan":'제트간','Eluneth':'엘루네스','Thisalee Crow':'티살리 크로우','Barkskin Matriarch':'나무껍질 우두머리','Osi Mistpaw':'오시 미스트포','Elder Mistpaw':'장로 미스트포','Hyacinth':'히아신스','Curious Crow':'호기심 많은 까마귀','Skylord Omnuron':'하늘군주 옴누론','Thylaen':'틸라엔','Kaylaena Springwhisper':'케일라에나 스프링위스퍼','Nami':'나미','Johun "Punchy" Dillas':'"주먹" 조훈 딜라스','Marn Euhorn':'마른 유혼','Fenwick Togglespring':'펜윅 토글스프링','Veteran of the Third War':'3차 대전쟁 참전 용사','Embroidered Scabbard':'수놓은 칼집','Carving':'조각','Brerufa':'브레루파','Phoebe Highfeather':'피비 하이페더','Marrosis':'마로시스','Renalard':'레날라드','Commander Truesong':'사령관 트루송','Hnaz Blunderflame':'흐나즈 블런더플레임','Toron Rockhoof':'토론 락후프','Halea':'할레아','Quintus Wainworth':'퀸투스 웨인워스','WANTED!':'현상수배 게시판','Groundskeeper Lomar':'관리인 로마르','Elaena Moonwhisper':'엘라에나 문위스퍼','Ancient Hilt':'고대의 칼자루','Khan Jehn':'칸 젠','Sebelia':'세벨리아','Personal Survival Pack':'개인 생존 꾸러미','Rhylin Stonethorn':'릴린 스톤손','Fayran Elthas':'파이란 엘타스','Vindael':'빈다엘','Weathered Anchor':'낡은 닻','Bookshelf':'책장','Quolga the Wise':'현자 콜가',"Shalla'kal":'샬라칼',"Kala'th":'칼라스','Suma Mossmane':'수마 모스메인','Elder Pinespeaker':'장로 파인스피커','Thobon Sapclaw':'토본 샙클로',"Sos'mol":'소스몰','Cowardly Peon':'겁쟁이 일꾼','Battered Trunk':'낡은 궤짝','Grembly':'그렘블리','Hekshi':'헥시','Scout Raroul':'정찰병 라룰','Durganon':'두르가논','Mukomonji':'무코몬지','Juo':'주오','Hastings':'헤이스팅스','Brazier of the Dormant Flame':'잠든 불꽃의 화로','Loose Cog':'헐거운 톱니','Cedric Dalton':'세드릭 돌턴','Apprentice Claire':'견습생 클레어','Robbie Holmsby':'로비 홈스비','Dunston Willis':'던스턴 윌리스',"Krol'dok Moulding":'크롤독 조각','Alphonse Dumas':'알퐁스 뒤마','Melanie Sable':'멜라니 세이블','Watcher Fredericks':'감시관 프레드릭스','Sully McCleary':'설리 매클리어리','Felflick':'펠플릭','Venture Co. Ledger':'투자개발회사 장부','Tessa Dawnbright':'테사 던브라이트','Odd Totem':'이상한 토템',"Kal'tinzan":'칼틴잔','Witherbeard':'위더비어드','Abra Cadabra':'아브라 카다브라','Wanted':'현상수배 게시판','Wheatley':'휘틀리','Brother Lowley':'로울리 수사','Lisbael Highfeather':'리스바엘 하이페더','Bone Pile':'뼈 더미','Corrupted Growth':'타락한 덩굴','Velician':'벨리시안','Ghostly Attendant':'유령 시종','Broken Warhammer':'부러진 전투망치','Slain Scarlet Crusader':'쓰러진 붉은십자군','Battle Cache':'전투 보급 상자','Mirt':'미르트','Syndicate Footlocker':'비밀결사단 사물함','Orphan Matron Aria':'고아원장 아리아','Lieutenant Connar':'부관 코나르','Sergeant Danneth':'하사관 다네스','Wizzik Dustfizz':'위직 더스트피즈','Jereman':'제레만','Yashiro':'야시로','Galvinquam Leafsyre':'갈빈쾀 리프사이어','Maerion Thaelemaches':'마에리온 탈레마케스','"Flipfin"':'"지느러미"','Ekkal':'에칼','Dorgaron':'도르가론','Argent Medic':'은빛십자군 의무병','Brelinda McFarry':'브렐린다 맥패리'};
Object.assign(NPC_KO,NPC_KO2);
function npcKo(d,which){const a=which==='g'?d.g:d.r;const nm0=a&&a[0];const nm=NPC_KO[nm0]||nm0;if((!nm||latin(nm))&&d.wf&&d.wf[which]&&!latin(d.wf[which]))return d.wf[which];
  /* 영어로 남은 이름(예: Sergeant Riftan)은 같은 퀘스트의 퀘스트 자료 한글 이름(하사관 리프탄)으로 */if(nm&&latin(nm)&&d.id&&QDB){const X=QDB.get(d.id);const k=X&&(which==='g'?X.g:X.r);if(k&&k[0]&&!latin(k[0]))return k[0]}return nm}
/* 앞 퀘스트 */
function preBlock(id,flag){const X=QDB&&QDB.get(id);const c0=me();const ok=o=>!c0||qdbOk(c0,o);
  const PG=(X&&X.pre||[]).map(i=>QDB.get(i)).filter(o=>o&&ok(o)),P1=(X&&X.pre1||[]).map(i=>QDB.get(i)).filter(o=>o&&ok(o));
  const P=PG.length?PG:P1;
  if(P.length){return '<div class="pre"><b>🔒 먼저 끝내야 하는 퀘스트</b>'+(!PG.length&&P1.length>1?'<div class="mute">아래 중 <b>하나만</b> 끝내면 돼요.</div>':'')+P.map(o=>'<div>['+(o.lv||'?')+'] <b>'+esc(o.n)+'</b>'+(o.g?' · '+esc(o.g[0])+(o.g[1]?' ('+esc(o.g[1])+(o.g[2]?' '+esc(o.g[2].replace(',',', ')):'')+')':''):'')+' <button class="pbtn sm" data-a="qopen" data-k="'+o.id+'">보기</button></div>').join('')+(PG.length>1?'<div class="mute">위 퀘스트를 <b>모두</b> 끝내야 해요.</div>':'')+'</div>'}
  const ch=chainOf(id);if(ch){const cur=ch.find(r=>r[6]===id);const pv=cur&&ch.find(r=>r[0]===cur[0]-1);if(pv){const o=QD.get(pv[6])||{};const g=npcKo(o,'g');
    return '<div class="pre"><b>🔒 먼저 끝내야 하는 퀘스트</b><div>['+(pv[2]||'?')+'] <b>'+esc(pv[1])+'</b>'+(g?' · '+esc(g)+(o.g&&o.g[1]?' ('+esc(o.g[1])+(o.g[2]?' '+esc(o.g[2].replace(',',', ')):'')+')':''):'')+'</div>'+(pv[6]?'<button class="pbtn sm" data-a="qopen" data-k="'+pv[6]+'">앞 퀘스트 보기</button>':'')+'</div>'}}
  if(!flag)return '';
  return '<div class="pre"><b>🔒 앞 퀘스트가 있어요</b><div>이 퀘스트는 다른 퀘스트를 먼저 끝내야 받을 수 있어요. 어떤 퀘스트인지는 자료에 없어서, 받는 NPC 머리 위에 <b>!</b>가 안 보이면 같은 지역의 다른 퀘스트를 먼저 해 보세요.</div></div>'}
/* forg 연계 표는 퀘스트 번호가 밀린 줄이 있어 이름으로 맞춤 */
let QNAME=null,QNAME_N=0;const nkey=n=>String(n||'').replace(/\s/g,'');
function qByName(n){if(!QDB)return null;if(!QNAME||QNAME_N!==QDB.size){QNAME=new Map();QNAME_N=QDB.size;for(const q of QDB.values())[q.n].concat(q.na||[]).forEach(nm=>{const k=nkey(nm);if(!QNAME.has(k))QNAME.set(k,[]);QNAME.get(k).push(q.id)})}return QNAME.get(nkey(n))}/* na = 예전·다른 사이트 이름(98300 「이 소란만큼은 아이」 등) — 찾기·연계 표 맞추기에만 */
function fixChain(ch){if(!ch||!QDB)return ch;const ids=new Set(ch.map(r=>r[6]));return ch.map(r=>{if(!r[6])return r;const x=QDB.get(r[6]);if(x&&nkey(x.n)===nkey(r[1]))return r;if(x&&(x.na||[]).some(a=>nkey(a)===nkey(r[1]))){r=r.slice();r[1]=x.n;return r}const c=qByName(r[1]);if(!c||!c.length)return r;
  const pick=c.find(i=>ids.has(i)&&i!==r[6])||c.slice().sort((a,b)=>Math.abs(a-r[6])-Math.abs(b-r[6]))[0];r=r.slice();r[6]=pick;return r})}

/* ===== 퀘스트 창 안 작은 지도: 받는 곳 ❗ · 할 일 ⚔️ · 반납 ❓ ===== */
const AMNT={ek:[[3,5],[5,10],[10,19],[20,38]],ka:[[4,6],[7,12],[13,23],[25,40]]};
function miniMap(id,d,nm){const X=QDB&&QDB.get(id);const P=[];
  const G=(X&&X.g&&X.g[2])?X.g:(d.g&&d.g[2]?d.g:null);const R=(X&&X.r&&X.r[2])?X.r:(d.r&&d.r[2]&&!d.r[3]?d.r:null);
  const gz=G&&G[1]||(X&&X.z)||'';
  const add=(kind,zone,xy,name,r)=>{const a=toAtlas(zone,xy);if(!a)return;let rx=0;if(r){const [x,y]=String(xy).split(',').map(Number);const b=toAtlas(zone,(x+r)+','+(y+r));if(b&&b.c===a.c)rx=(Math.abs(b.x-a.x)+Math.abs(b.y-a.y))/2}P.push(Object.assign(a,{kind,nm:name,zone,rx}))};
  if(G)add('g',G[1]||gz,G[2],npcKo(d,'g')||G[0]);
  const QP=X?obPlaces(X).filter(o=>o.r):[];
  if(QP.length)QP.slice(0,3).forEach(o=>add('ob',o.zone,o.xy,o.nm,o.r));
  else if(QD.get(id))for(const t of tasksOf(QD.get(id),d.obj||(X&&X.o)||'')){const m=(t.where||'').match(/([\d.]+),\s*([\d.]+)/);if(m)add('ob',gz,m[1]+','+m[2],t.nm)}
  if(R&&!(G&&R[2]===G[2]&&R[0]===G[0]))add('r',R[1]||gz,R[2],npcKo(d,'r')||R[0]);
  if(!P.length)return mmNoAtlas(id,X,d,G,R,gz);const c0=P[0].c;let Q=P.filter(p=>p.c===c0);
  const MW=Math.min(560,Math.max(180,Math.min(window.innerWidth,720)-130));/* 폰에서는 칸이 좁으니 핀이 칸 밖으로 안 나가게 더 멀리서 보기 */
  const fitZ=L=>{const xs=L.map(p=>p.x),ys=L.map(p=>p.y);const w=Math.max(...xs)-Math.min(...xs),hh=Math.max(...ys)-Math.min(...ys);let z=3;while(z>0&&(w*2**(z-3)>MW||hh*2**(z-3)>170))z--;return {z,ok:w*2**(z-3)<=MW&&hh*2**(z-3)<=170&&z>=1}};
  /* 받는 곳과 반납 곳이 멀리 떨어진 다른 지역이면(예: 다르나서스 → 달의 숲) 한 칸에 다 넣으면 핀이 가장자리로 밀려 잘림 → 받는 지역만 보이고 나머지는 글로 */
  let away=[];{const f=fitZ(Q);if(!f.ok&&Q.length>1){const z0=zn(Q[0].zone);const same=Q.filter(p=>zn(p.zone)===z0);if(same.length&&same.length<Q.length){away=Q.filter(p=>zn(p.zone)!==z0);Q=same}}}
  /* 다른 대륙에 있는 곳도 글로 */P.filter(p=>p.c!==c0).forEach(p=>away.push(p));
  const xs=Q.map(p=>p.x),ys=Q.map(p=>p.y);let z=fitZ(Q).z;const s=2**(z-3),span=256*2**(3-z);
  const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;const T=ATL[c0];const [nx,ny]=AMNT[c0][z];
  const tx0=Math.max(0,Math.floor((cx-460/s)/span)),tx1=Math.min(nx-1,Math.floor((cx+460/s)/span)),ty0=Math.max(0,Math.floor((cy-140/s)/span)),ty1=Math.min(ny-1,Math.floor((cy+140/s)/span));
  let t='';for(let x=tx0;x<=tx1;x++)for(let y=ty0;y<=ty1;y++)t+='<img src="https://assets.wowf.io/world/atlas/'+T.n+'/'+z+'/'+x+'_'+y+'.webp" style="left:'+((x*span-cx)*s)+'px;top:'+((y*span-cy)*s)+'px" alt="" loading="lazy" draggable="false" onerror="this.style.visibility=\'hidden\'">';
  const ic={g:QMK.g,r:QMK.r,ob:'⚔️'};
  const pins=Q.filter(p=>p.rx).map(p=>{const R=Math.max(12,p.rx*s);return '<span class="mma" style="left:'+((p.x-cx)*s)+'px;top:'+((p.y-cy)*s)+'px;width:'+2*R+'px;height:'+2*R+'px"></span>'}).join('')+Q.map(p=>'<span class="mmp k-'+p.kind+'" style="left:'+((p.x-cx)*s)+'px;top:'+((p.y-cy)*s)+'px"><i>'+ic[p.kind]+'</i><b>'+esc(p.nm||'')+'</b></span>').join('');
  const zl=gz?'<span class="mmz">'+esc(ZKO[gz]||gz)+(G?' · '+xyTxt(G[2]):'')+'</span>':'';
  const ax=away.length?'<span class="mmx">'+away.map(p=>(p.kind==='r'?QMK.r+' 반납':p.kind==='g'?QMK.g+' 받기':'⚔️')+' <b>'+esc(p.nm||'')+'</b> · '+esc(zn(p.zone||''))+' (다른 지역)').join('<br>')+'</span>':'';
  return '<div class="mm'+(away.length?' hasx':'')+'" data-a="mmgo" data-k="'+id+'" title="눌러서 큰 지도로"><div class="mmc">'+t+pins+'</div>'+zl+ax+'<button class="mmgo" data-a="mmgo" data-k="'+id+'">지도에서 크게 ›</button></div>'}
/* 큰 지도에 없는 지역(제프라스 섬 등): 지도 그림 없이 좌표만으로 받기·할 일 구역·반납을 그림 */
function mmNoAtlas(id,X,d,G,R,gz){const zz=gz||(X&&X.z)||'';if(!zz)return '';const pins=[];const same=z=>zn(z||zz)===zn(zz);
  if(G&&G[2]&&same(G[1])){const p=xyOf(G[2]);if(p)pins.push({x:p[0],y:p[1],k:'sget',t:'!',lab:(npcKo(d,'g')||G[0]||'').slice(0,12)})}
  ((X&&X.t)||[]).filter(t=>t[3]&&same(t[3][0])).forEach(t=>t[3].slice(1,3).forEach(c=>{if(pins.filter(p=>p.k==='sdo').length<3)pins.push({x:c[0],y:c[1],k:'sdo',t:'⚔',lab:(t[1]||'').slice(0,12),rad:c[2]})}));
  if(R&&R[2]&&same(R[1])&&!(G&&R[2]===G[2])){const p=xyOf(R[2]);if(p)pins.push({x:p[0],y:p[1],k:'sturn',t:'?',lab:(npcKo(d,'r')||R[0]||'').slice(0,12)})}
  if(!pins.length)return '';
  return '<div class="mmna">'+gmapHtml(zz,pins,null,0,1,1)+'<p class="note">'+esc(zz)+'은(는) 큰 지도가 없어서 좌표로만 그렸어요. 게임 지도와 같은 좌표예요.</p></div>'}
/* 양피지 모양 퀘스트 상세 */
function chainOf0(id){const d=QD.get(id);if(d&&d.ch&&d.ch.length>1)return d.ch;for(const o of QD.values())if(o.ch&&o.ch.length>1&&o.ch.some(r=>r[6]===id))return o.ch.map(r=>{r=r.slice();r[5]=r[6]===id?1:0;return r});return null}
/* 갈래 이름: A~Z, 그 뒤는 숫자 (해안 표류물처럼 9갈래 넘는 연계가 있음) */
const brL=i=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]||String(i+1);
/* 연계 정보는 한 곳 기준: Questie 포에버 자료(갈래·보정 포함)가 있으면 그걸, 없을 때만 forg·wowf 연계 표 */
function chainOf(id){const X=QDB&&QDB.get(id);if(X){const b=X._ch;return b?chFit(b.map(r=>{r=r.slice();r[5]=r[6]===id?1:0;return r}),id):(QKIDS[id]?null:(X._root!==id?null:null))}return chainOf0(id)}
/* 연계 줄에 내 캐릭터가 못 받는 단계(다른 직업·종족용, 예: 안시온 연계의 「진지한 제안」 직업별)가 섞여 있으면
   같은 이름의 내 것으로 바꾸고, 없으면 뺌. 지금 연 퀘스트는 그대로 둠 */
function chFit(rows,id){const c=me();if(!c||!QDB)return rows;let ch=false;const out=[];
  for(const r of rows){const y=r[6]&&QDB.get(r[6]);if(!y||r[6]===id||qdbOk(c,y)){out.push(r);continue}ch=true;
    const alt=(qByName(y.n)||[]).map(i=>QDB.get(i)).find(z=>z&&z.id!==y.id&&qdbOk(c,z)&&!rows.some(q=>q[6]===z.id));
    if(alt){const n=qchRow(alt.id,0);n[5]=0;out.push(n)}}
  if(!ch)return rows;if(out.length<2)return null;out.forEach((r,i)=>r[0]=i+1);return out}
/* 이 퀘스트 다음이 여러 갈래면 갈래 목록(내 캐릭터가 받을 수 있는 것만). skip = 이미 연계 줄에 보이는 번호 */
function forkBox(c,id,skip){const K=(QKIDS[id]||[]).filter(k=>QDB.get(k)&&qdbOk(c,QDB.get(k)));if((QKIDS[id]||[]).length<2||!K.length)return '';const ks=K.filter(k=>!(skip&&skip.has(k)));if(!ks.length)return '';
  return '<div class="pcfork"><small>↳ '+(K.length>1?'이 퀘스트 다음은 '+K.length+'갈래로 나뉘어요'+(ks.length<K.length?' · 다른 갈래':''):'다음 퀘스트')+'</small>'+ks.map(k=>{const x=QDB.get(k);const n2=(chainOf(k)||[]).length;return '<button data-a="qopen" data-k="'+k+'" class="pcs nx"><span class="f">↳</span><span class="t"><b>['+(x.lv||'?')+'] '+esc(x.n)+'</b><i>'+(n2>1?'이 갈래 '+n2+'단계 연계':'다음 퀘스트')+'</i></span><span class="cv">›</span></button>'}).join('')+'</div>'}
/* 퀘스트 번호 → 출처가 그 퀘스트인 장비 (forg 아이템 출처). 퀘스트 자료를 불러온 뒤에 한 번 만듦 */
let _QRI=null,_QRI0=null;function qRwItems(id){if(!_QRI){if(!QDB&&_QRI0)return _QRI0.get(id)||[];const M=new Map();for(const it of IT.values())for(const i of it.src||[]){const s=SRC[i];if(!s||s.k!==1)continue;const q=srcQid(s);if(q){if(!M.has(q))M.set(q,[]);if(!M.get(q).includes(it.id))M.get(q).push(it.id)}}if(!QDB){_QRI0=M;return M.get(id)||[]}_QRI=M}return _QRI.get(id)||[]}
/* 퀘스트 보상 = 보상표(forg/wowf) + 던전 퀘스트 보상 + 출처가 이 퀘스트인 장비(보상표가 한 직업 것만 담긴 경우 등) */
function qRw(id){let R=RWD.get(id)||{};
  /* 던전 퀘스트 보상 칸(f[10])은 보상표에 모자란 것만 더함 — 예전엔 보상표에 템이 하나라도 있으면 던전 줄 보상을 아예 안 봐서 고르는 템이 빠졌음(가라앉은 도시 「탐험가 연맹에 전할 연구 결과」·검은바위 나락 「헐레이 블랙브레스」) */
  {const dd=dgOfQ(id);const dq=dd&&dd.q.find(x=>x.id===id);if(dq&&dq.rw.length){const pick=dq.choose&&dq.rw.length>1;const have=new Set([...(R.ch||[]),...(R.fx||[])].map(x=>x[0]));const its=dq.rw.filter(i=>!have.has(i)).map(i=>IT.get(i)).filter(Boolean).map(it=>[it.id,it.nm,it.ic,it.q,1]);
    if(its.length){R=Object.assign({},R);if(pick){/* 「하나 고르기」면 보상표가 고정으로 적은 같은 템도 고르기로 */const ids=new Set(dq.rw);const mv=(R.fx||[]).filter(x=>ids.has(x[0]));R.fx=(R.fx||[]).filter(x=>!ids.has(x[0]));R.ch=(R.ch||[]).concat(mv,its)}else R.fx=(R.fx||[]).concat(its)}}}
  {const have=new Set([...(R.ch||[]),...(R.fx||[])].map(x=>x[0]));const its=qRwItems(id).filter(i=>!have.has(i)).map(i=>IT.get(i)).filter(Boolean).map(it=>[it.id,it.nm,it.ic,it.q,1]);
    if(its.length){R=Object.assign({},R);if(R.ch&&R.ch.length)R.ch=R.ch.concat(its);else if(R.fx&&R.fx.length||its.length<2)R.fx=(R.fx||[]).concat(its);else R.ch=its}}
  return R}
/* 연계 표(forg)에 직업·종족별 갈래가 한 줄로 이어 들어간 경우(드워프 장갑 → 직업별 룬·쪽지, 성년식 → 직업별 길이 두 번): 내 캐릭터가 못 받는 단계·호드 퀘스트는 빼고,
   같은 퀘스트가 두 번 나오면 처음 것만 남기고 단계 번호를 다시 매김. 지금 연 퀘스트(id)는 그대로 둠 — 창의 연계 상자와 제목 태그(chainTag)가 같은 표를 씀 */
function chMine(c,CH,id){if(!CH||!c)return CH;const seen=new Set();const out=[];let ch=false;
  for(const r of CH){const q=r[6];if(q&&q!==id){const X=QDB&&QDB.get(q);if(hordeQ(q)||(X&&!qdbOk(c,X))){ch=true;continue}}const k=q||'n:'+nkey(r[1]);if(seen.has(k)){ch=true;continue}seen.add(k);out.push(r)}
  return ch?out.map((r,i)=>{r=r.slice();r[0]=i+1;return r}):CH}
function parch(c,id,base){const d=Object.assign({},QD.get(id)||{});
  /* 양 진영 퀘스트인데 받는·반납 NPC가 호드 도시로 적힌 자료(예: 타베사의 임무 → 언더시티)면 QuestieDB의 얼라이언스 NPC로 */
  {const X=QDB&&QDB.get(id);if(X)for(const k of ['g','r'])if(d[k]&&/^(언더시티|오그리마|썬더 블러프)$/.test(d[k][1]||'')&&X[k]&&X[k][0]&&X[k][1]&&X[k][1]!==d[k][1])d[k]=[X[k][0],X[k][1],X[k][2]||'',X[k][3]||'npc']
    /* 받는 NPC 자료에 지역이 없으면(도전 · 발타라크 조각 · 크롤도크 등) 퀘스트 자료의 지역·좌표로 — 예전엔 「받는 곳: 팔린 트리셰이퍼」처럼 이름만 나왔음 */;if(X&&d.g&&d.g[0]&&!d.g[1]&&X.g&&X.g[1])d.g=[d.g[0],X.g[1],X.g[2]||'',d.g[3]||X.g[3]||'npc']
   /* 받는·반납 자리가 퀘스트 DB(게임 기록과 57곳 중 56곳 맞음)와 같은 지역에서 5칸 넘게 다르면 퀘스트 DB 쪽으로 (예: 크라젝 51.6,26.8 → 무법항 26.9,77.2) */
   if(X)for(const k of ['g','r']){const a=d[k],b=X[k];const pa=a&&xyOf(a[2]),pb=b&&xyOf(b[2]);if(pa&&pb&&a[1]===b[1]&&Math.hypot(pa[0]-pb[0],pa[1]-pb[1])>5)d[k]=[a[0],a[1],b[2],a[3]]}}
let chx=chainOf(id);
  /* 연계 상자에서 눌러 온 퀘스트: 여러 갈래로 나뉘는 퀘스트는 제 연계가 자기에서 끝나 「5/11」이 「5/5」로 줄어 보였음 → 보던 연계를 그대로 */
  {const Q=ui.qch;if(Q&&QDB&&Q.includes(id)&&Q.every(x=>QDB.has(x))&&(!chx||Q.length>chx.length))chx=Q.map((x,i)=>{const r=qchRow(x,i);r[5]=x===id?1:0;return r})}
  if(chx){d.ch=chx;d.cn=chx.length;d.cc=(chx.find(r=>r[5])||[0])[0]}let R=qRw(id);const L=c.lv;
  const nm=base.nm,XG=QDB&&QDB.get(id),obj=(XG&&XG.og?XG.o:'')||base.obj||d.obj||'';let h='<div class="parch"><div class="ph"><h4>'+esc(nm)+'</h4>'+(base.place?'<span class="ptag">'+base.place+'</span>':'')+'</div>';
  {let tg=base.tags||'';if(chx||(d.ch&&d.ch.length>1))tg=tg.replace('<span class="tag pre">앞 퀘스트 먼저</span>','');if(tg.trim())h+='<div class="ptags">'+tg+'</div>'}
  h+='<h5>퀘스트 임무</h5><p>'+esc(obj)+'</p>';
  if(base.mm!==false&&typeof toAtlas==='function')h+=miniMap(id,Object.assign({obj},d),nm);
  const g=d.g&&d.g[0]?d.g:null;
  if(d.ch&&d.ch.length>1)d.ch=chMine(c,fixChain(d.ch),id);const CH=d.ch&&d.ch.length>1?d.ch:null;const ci0=CH?(((()=>{const byN=CH.filter(r=>nkey(r[1])===nkey(nm));return byN.find(r=>r[6]===id)||byN[0]})()||CH.find(r=>r[6]===id)||CH.find(r=>r[5])||[0])[0]||d.cc||0):0;
  if(CH&&ci0){/* 선행 퀘스트 1/4 · 2/4 … 한 상자에 */
    const dnOf=r=>{const x=r[6]&&QDB&&QDB.get(r[6]);if(x)return mqDone(c,x);const f=r[6]&&questById(r[6]);return f?(f.dg?!!((c.dq||{})[String(r[6])]||(c.mq||{})[r[6]]):fqHit(c,f.z,r[1],r[6])):false};
    const prior=CH.filter(r=>r[0]<ci0),left=prior.filter(r=>!dnOf(r)).length,n=CH.length;
    h+='<div class="prech'+(left?'':' ok')+'"><b>'+(prior.length?(left?'⚠️ 선행 퀘스트 '+left+'개를 먼저 끝내야 받을 수 있어요':'✓ 선행 퀘스트를 다 끝냈어요'):'🔗 연계 퀘스트의 첫 단계예요')+'</b>'
     +(()=>{const chIds=CH.every(r=>r[6])?CH.map(r=>r[6]).join('.'):'';const row=r=>{const me_=r[0]===ci0,dn=dnOf(r),past=r[0]<ci0;return '<'+(me_||!r[6]?'div':'button data-a="qopen" data-k="'+r[6]+'"'+(chIds?' data-ch="'+chIds+'"':''))+' class="pcs'+(me_?' me':'')+(dn?' dn':'')+(past?'':' nx')+'"><span class="f">'+r[0]+'/'+n+'</span><span class="t"><b>'+(r[2]?'['+r[2]+'] ':'')+esc(r[1])+'</b>'+(me_?'<i>지금 이 퀘스트</i>':past?(dn?'<i>끝냄 ✓</i>':'<i>선행 퀘스트</i>'):'<i>다음</i>')+'</span>'+(me_?'':'<span class="cv">›</span>')+'</'+(me_||!r[6]?'div':'button')+'>'};
       if(n<=7)return CH.map(row).join('');/* 길면 지금 단계 주변만, 나머지는 접기 */
       const win=r=>r[0]===1||r[0]===n||(r[0]>=ci0-2&&r[0]<=ci0+2);let out='',buf=[];const flush=()=>{if(buf.length){out+='<details class="pcfold"><summary>… '+buf[0][0]+(buf.length>1?'–'+buf[buf.length-1][0]:'')+'단계 '+buf.length+'개 더 보기</summary>'+buf.map(row).join('')+'</details>';buf=[]}};
       CH.forEach(r=>{if(win(r)){flush();out+=row(r)}else buf.push(r)});flush();return out})()
     +(QDB?forkBox(c,id,new Set(CH.map(r=>r[6]))):'')+'</div>'}
  else{h+=preBlock(id,base.pre);const fb=QDB?forkBox(c,id):'';if(fb)h+='<div class="prech ok"><b>🔗 연계 퀘스트의 첫 단계예요</b>'+fb.replace('<div class="pcfork">','<div class="pcfork top">')+'</div>'}{const X=QDB&&QDB.get(id);const xl=X&&!mqDone(c,X)?exLine(c,X):'';if(xl)h+='<p class="exn">⚖️ '+esc(xl)+'</p>'}h+='<p class="npc">'+QMK.g+(g&&(g[3]==='item'||XG&&XG.g&&XG.g[3]==='item'&&XG.g[0]===g[0])?' 시작: 가방의 <b>'+esc(npcKo(d,'g'))+'</b> 쓰기'+(XG&&XG.m>1?' <small class="mute">('+mTxt(XG)+' 쓸 수 있어요)</small>':''):' 받는 곳: <b>'+esc(g?npcKo(d,'g'):(base.gv||'—'))+'</b>')+(g&&g[1]?' · '+esc(placeTxt(g[1],g[2],id)):(base.xy?' ('+esc(base.xy.replace(',',', '))+')':''))+'</p>';
  if(base.extra)h+=base.extra;
  {const TS=tasksOf(d,obj);if(TS.length)h+='<h5>챙길 것 · 할 일</h5><ul class="ptask">'+TS.map(t=>{const drop=(t.drop||'').replace(/ ?그 밖 지역$/,'').trim();const unit=t.type==='처치'?'마리':'개';
    return '<li>'+(T_IC[t.type]||'•')+' <b>'+esc(t.nm)+(t.cnt?' '+t.cnt+unit:'')+'</b> '+(T_KO[t.type]||t.type)+(drop?'<br><span>'+(t.type==='수집'?'떨구는 몹: ':'')+esc(drop)+'</span>':'')+(t.where?'<br><span>많은 곳 '+esc(qWhere(id,t.nm,t.where))+'</span>':(()=>{const J=GJP(id,TS.indexOf(t)+1)||(TS.length===1?GJP(id):null);return J&&J[0]?'<br><span>📍 내가 한 곳 '+esc(J[0][0]+' '+J[0][1]+', '+J[0][2])+' <small>(애드온 기록)</small></span>':''})())+'</li>'}).join('')+'</ul>';if(!TS.length){const J=GJP(id);if(J&&J[0])h+='<p class="npc">📍 내가 목표를 한 곳: <b>'+esc(J[0][0]+' '+J[0][1]+', '+J[0][2])+'</b> <small>(애드온 기록)</small></p>'}}
  if(d.r&&d.r[0]&&!d.r[3])h+='<p class="npc">'+QMK.r+' 반납하는 곳: <b>'+esc(npcKo(d,'r'))+'</b>'+(d.r[1]?' · '+esc(placeTxt(d.r[1],d.r[2],id)):'')+'</p>';
  else if(d.r&&d.r[3])h+='<p class="npc">'+QMK.r+' 반납하는 곳: 받은 NPC에게 다시</p>';
  /* 반납 NPC 자료가 없는 퀘스트(24개, 그중 장인의 계약서 17개): 빈칸으로 두지 않고 근거대로 — 설명에 「지도에 표시된 장소」면 정해진 NPC 없음, 아니면 자료에 없음 */
  else if(XG&&!(d.r&&d.r[0])&&!(XG.r&&XG.r[0])){const mapT=/지도에 (표시|지정)된/.test(obj);/* 장인의 계약서는 계약서마다 반납 NPC가 따로 있음(94321 → 여명의 설원 대지술사 프랑잘, QA 시트 11-25) — 자료가 없을 때 「정해진 NPC 없음」이라고 하지 않음 */const wr=/^장인의 계약서/.test(XG.n||'');
    h+='<p class="npc">'+QMK.r+' 반납하는 곳: '+(mapT?(wr?'<span class="mute">반납 NPC 자료가 아직 없어요</span> · 게임 지도에 표시된 곳으로 가져가요':'<b>정해진 NPC 없음</b> · 지도에 표시된 곳으로 가져가요')+(XG.g&&XG.g[3]==='item'?' · 시작한 계약서를 가방에 갖고 있어야 해요':''):'<span class="mute">자료에 없어요 · 퀘스트 설명을 따라가세요</span>')+'</p>'}
  /* 계약서 납품은 하루 한 번(같은 계약서) · 다른 계약서는 같은 날 따로 (QA 시트 11-25, 94321 일일 표시) — 한국 서버 초기화 시각은 아직 확인 못 함 */
  if(XG&&/^장인의 계약서/.test(XG.n||''))h+='<p class="note"><b>하루 한 번</b> · 같은 계약서는 하루에 한 번, 다른 계약서는 같은 날 따로 낼 수 있어요 <small class="mute">(한국 서버 초기화 시각은 아직 확인 못 했어요)</small></p>'+writQuote(c,XG);
  /* 보상 */
  /* ★ 추천·좋아짐은 장비 탭과 같은 기준: 근접·탱커에게 천(clothNo)은 안 권함 — 예전엔 전사에게 「탄돌 교각」 천 바지가 ★였고 게임 「고를 템」 코드도 그걸 알려 줬음 */
  /* base.oth = 다른 직업 퀘스트(던전 퀘스트 맨 아래 접힌 칸): 내가 못 받으니 ★ 추천·좋아짐·고를 템 고르기 없이 보기만 */const OTH=!!base.oth;
  const tile=(x,best)=>{const it=IT.get(x[0]);const use=it&&usable(it,c);const b=use&&!clothNo(c,it)&&!OTH?bestSlot(it,c):null;
    return '<button class="rt2'+(best?' best':'')+(it&&!use?' no':'')+'" data-a="'+(it?'info':'')+'" data-k="'+x[0]+'"><span class="ic q-'+x[3]+'" style="background-image:url('+ICO(x[2])+')"></span><span class="rn q'+x[3]+'">'+esc(x[1])+(x[4]>1?' ×'+x[4]:'')+'</span>'+(best?'<span class="rb">★ 추천</span>':b&&b.g>.01?'<span class="rb s">좋아짐</span>':it&&!use?'<span class="rb nx">못 씀</span>':'')+'</button>'};
  if(R.ch||R.fx||R.xp||R.money||R.rep){h+='<h5>보상</h5>';
    if(R.ch&&R.ch.length&&OTH)h+='<p>아래의 보상 중 한 가지를 선택할 수 있습니다:</p><div class="rgrid">'+R.ch.map(x=>tile(x,false)).join('')+'</div>';
    else if(R.ch&&R.ch.length){let bi=-1,bg=.01;R.ch.forEach((x,i)=>{const it=IT.get(x[0]);if(it&&usable(it,c)&&!clothNo(c,it)){const b=bestSlot(it,c);if(b&&b.g>bg){bg=b.g;bi=i}}});
      /* 보상 카드를 누르면 그게 「고를 템」 (다시 누르면 앱 추천으로) · 템 정보는 오른쪽 ⓘ */
      const pk=(c.rwPick||{})[id];const cur=pk&&R.ch.some(x=>x[0]===pk)?pk:(bi>=0?R.ch[bi][0]:0);
      const ptile=(x,best,on)=>{const it=IT.get(x[0]);const use=it&&usable(it,c);const b=use&&!clothNo(c,it)?bestSlot(it,c):null;
        return '<div class="rt2 pk'+(on?' on':'')+(best?' best':'')+(it&&!use?' no':'')+'"><button class="rpb" data-a="rwpick" data-k="'+id+':'+x[0]+'" aria-pressed="'+(on?'true':'false')+'"><span class="ic q-'+x[3]+'" style="background-image:url('+ICO(x[2])+')"></span><span class="rn q'+x[3]+'">'+esc(x[1])+(x[4]>1?' ×'+x[4]:'')+'</span></button>'
          +(it?'<button class="rinf" data-a="info" data-k="'+x[0]+'" aria-label="템 정보">i</button>':'')
          +(on?'<span class="rb pk">📌 고를 템'+(best?' · ★ 추천':'')+'</span>':best?'<span class="rb">★ 추천</span>':b&&b.g>.01?'<span class="rb s">좋아짐</span>':it&&!use?'<span class="rb nx">못 씀</span>':'')+'</div>'};
      h+='<p>아래의 보상 중 한 가지를 선택할 수 있습니다:</p><div class="rgrid">'+R.ch.map((x,i)=>ptile(x,i===bi,x[0]===cur)).join('')+'</div>'
        +'<p class="rpkn">'+(pk?'📌 직접 골랐어요 · 다시 누르면 앱 추천으로':'📌 카드를 누르면 고를 템으로 정해져요'+(cur?' · 지금은 앱 추천':''))+' · 애드온에 「추천 코드」를 넣으면 반납할 때 게임에서 알려 줘요</p>'}
    if(R.fx&&R.fx.length)h+='<p>받게 될 아이템:</p><div class="rgrid">'+R.fx.map(x=>tile(x,false)).join('')+'</div>';
    const ex=[];if(R.xp)ex.push('경험치 <b>'+R.xp.toLocaleString()+'</b>');if(R.money)ex.push('<b>'+money(R.money).trim()+'</b>');(R.rep||[]).forEach(r=>ex.push(esc(r[0])+' 평판 <b>'+esc(r[1])+'</b>'));
    if(ex.length)h+='<p>추가로 받게 될 보상:</p><p class="pex">'+ex.join(' · ')+'</p>'}
  else if(base.rwHtml)h+='<h5>보상</h5>'+base.rwHtml;
  /* 연계 */
  /* 연계 줄에 빠진 할 일·NPC는 그 퀘스트 상세에서 채움 */
  const fill=r=>{const o=QD.get(r[6]);if(o){if(!r[3]&&o.t&&o.t[0])r=r.slice(),r[3]=o.t[0][0]+' '+o.t[0][1]+(o.t.length>1?' 외 '+(o.t.length-1):'');if((!r[4]||r[4]==='받기')&&o.g&&o.g[0])r=r.slice(),r[4]=o.g[0]+(o.g[1]?' · '+o.g[1]+(o.g[2]?' ('+o.g[2].replace(',',', ')+')':''):'')}return r};
  if(d.ch&&d.ch.length>1)d.ch=d.ch.map(fill);
  if(!(d.ch&&d.ch.length>1)&&base.chN)h+='<p class="npc">🔗 연계 퀘스트예요. 끝내면 이어서 '+base.chN+'개가 더 나와요. (단계 정보는 자료를 다시 모으는 중이에요)</p>';
  if(d.ch&&d.ch.length>1){const ci=ci0||d.cc;const nx=d.ch.find(r=>r[0]===ci+1);
    /* 연계 전체는 위 「선행 퀘스트」 상자에 */
    if(nx&&nx[6])h+='<button class="pbtn" data-a="qopen" data-k="'+nx[6]+'">다음 연계 퀘스트 ▶ <b>['+(nx[2]||'?')+'] '+esc(nx[1])+'</b></button>';
  }
  return h+(base.done!=null?'<label class="qdone"><input type="checkbox" data-c="'+base.kind+'" data-k="'+esc(base.ck)+'" data-id="'+(id||'')+'"'+(base.done?' checked':'')+'> 끝냈어요</label>':'')+'</div>'}
function questSheet(c,id){id=+id;const f=questById(id);const d=QD.get(id)||{};const cr=d.ch&&d.ch.find(r=>r[6]===id);
  const X=!f&&QDB&&QDB.get(id);
  const q=f?f.q:X?{nm:X.n,lv:X.lv,obj:X.o,min:X.m}:{nm:cr?cr[1]:'퀘스트 '+id,lv:cr?cr[2]:'',obj:d.obj};
  if(X){let h='<div class="sh"><h2>['+(X.lv||'?')+'] '+esc(X.n)+'</h2><button class="x" data-a="close">✕</button></div>';
    h+=parch(c,id,{nm:X.n,obj:X.o,place:esc(X.z||''),tags:/* 동선에 없는 연계 단계도 「연계 n/N단계」(동선 퀘스트 창과 같게) */chainTag(id,{n:X.n})+(X.m>c.lv?'<span class="tag">'+mTxt(X)+'</span>':''),done:mqDone(c,X),kind:'mq',ck:String(id),pre:X.pre});
    {const dd=dgOfQ(id);if(dd)h+='<button class="btn full" style="margin-top:8px" data-a="dgo" data-k="'+dd.slug+'">🏰 '+esc(dd.ko)+' 던전 보기</button>'}
    h+=qNoteBox(c,id);
    return h+'<button class="btn ghost full" style="margin-top:8px" data-a="mzgo" data-k="'+esc((X.c||'기타')+'|'+X.z)+'">'+esc(X.z||'')+' 퀘스트 전체 보기</button>'}
  let h='<div class="sh"><h2>['+(q.lv||'?')+'] '+esc(q.nm)+'</h2><button class="x" data-a="close">✕</button></div>';
  const place=f&&f.dg?'🏰 '+esc(f.dg.ko)+' 퀘스트':f?esc(f.z)+' '+(CONT[f.z]?CONT_IC[CONT[f.z]]:''):'';
  const ck=f&&!f.dg?f.z+'|'+q.nm:String(id);const kind=f&&!f.dg?'fq':'dq';const done=f?(f.dg?!!((c.dq||{})[ck]||(c.mq||{})[id]):fqHit(c,f.z,q.nm,id)||!!(c.mq||{})[id]):null;/* 던전 퀘스트: 퀘스트창·불러오기로 끝낸 것(mq)도 같이 — 예전엔 dq만 봐서 6626 같은 게 상세에서 꺼져 보였음 */
  h+=parch(c,id,{nm:q.nm,obj:q.obj,gv:q.gv,xy:q.xy,place,tags:chainTag(id,q)+(()=>{const X=QDB&&QDB.get(id);const mm=X?(X.m||1):q.min;return mm>c.lv?'<span class="tag">'+(X?mTxt(X):q.min+'레벨부터')+'</span>':''})(),done:f?done:null,kind,ck});
  if(f&&!f.dg)h+='<button class="btn ghost full" style="margin-top:8px" data-a="goz" data-k="'+esc(f.z)+'">'+esc(f.z)+' 퀘스트 목록으로</button>';
  if(f&&f.dg)h+='<button class="btn full" style="margin-top:8px" data-a="dgo" data-k="'+f.dg.slug+'">🏰 '+esc(f.dg.ko)+' 던전 보기</button>';
  h+=qNoteBox(c,id);
  return h}
const T_IC={'점령':'🚩','처치':'⚔️','수집':'📦','사용':'✋','대화':'💬','탐험':'🧭','획득':'📦','호위':'🛡️','상호작용':'✋','전달':'📨','파괴':'💥','조사':'🔍'};
const T_KO={'점령':'점령하기','처치':'잡기','수집':'모으기','사용':'사용하기','대화':'대화하기','탐험':'찾아가기','획득':'얻기','호위':'호위하기','상호작용':'눌러서 조사','전달':'전달하기','파괴':'부수기','조사':'조사하기'};
function chainTag(id,q){const ch=typeof chainOf==='function'?chainOf(id):null;const c=me();/* 단계 수는 창의 연계 상자와 같게 내가 못 받는 단계·겹친 단계를 뺀 표(chMine)로 */
  if(ch&&!(QDB&&QDB.get(id))&&QDB){/* 퀘스트 DB에 없는 동선 전용 퀘스트(93044 등): 창의 연계 상자처럼 이름에 맞춘 표에서 단계를 찾음 */const CH=chMine(c,fixChain(ch),id);const nm=(q&&(q.n||q.nm))||'';const byN=CH.filter(r=>nkey(r[1])===nkey(nm));const r=byN.find(r=>r[6]===id)||byN[0]||CH.find(r=>r[6]===id)||CH.find(r=>r[5]);return '<span class="tag lk">연계 '+((r&&r[0])||'?')+'/'+CH.length+'단계</span>'}
  if(ch){const CH=QDB?chMine(c,fixChain(ch),id):ch;return '<span class="tag lk">연계 '+((CH.find(r=>r[6]===id)||[0])[0]||'?')+'/'+CH.length+'단계</span>'}const d=QD.get(id);/* forg 연계 표는 번호가 밀린 줄이 있어 창의 연계 상자(fixChain으로 이름에 맞춤)와 단계가 달랐음 → 같은 방법으로 */if(d&&d.ch&&d.ch.length>1){const CH=chMine(c,fixChain(d.ch),id);const nm=(q&&(q.n||q.nm))||((QDB&&QDB.get(id))||{}).n||'';const byN=CH.filter(r=>nkey(r[1])===nkey(nm));const r=byN.find(r=>r[6]===id)||byN[0]||CH.find(r=>r[6]===id)||CH.find(r=>r[5]);return '<span class="tag lk">연계 '+((r&&r[0])||d.cc||'?')+'/'+CH.length+'단계</span>'}if(d&&d.cn>1)return '<span class="tag lk">연계 '+(d.cc||'?')+'/'+d.cn+'단계</span>';return q.ch?'<span class="tag lk">연계 · 이어서 '+q.ch+'개 더</span>':''}

/* ===================== 화면 상태 ===================== */
const ui={tab:'home',sheet:null,qz:null,qmode:'rec',dg:null,csec:'tal',srch:'',onb:null,isrch:'',ifil:'ok',pf:null};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
function toastUndo(t,fn){syHold=Date.now()+6000;document.querySelectorAll('.toast.undo').forEach(e=>e.remove());const e=document.createElement('div');e.className='toast undo';e.innerHTML='<span></span><button type="button">되돌리기</button>';e.firstChild.textContent=t;const b=e.querySelector('button');b.onclick=ev=>{ev.stopPropagation();e.remove();syHold=0;fn()};document.body.appendChild(e);setTimeout(()=>e.remove(),6000)}
function toast(t){document.querySelectorAll('.toast:not(.undo)').forEach(e=>e.remove());const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),1600)}

/* ===================== 아이템 계산 ===================== */
const ci=c=>CL.indexOf(c.cls);
/* 무기·방어구 숙련 (얼라이언스 기준). 사슬·판금은 40레벨부터 */
const WPN={warrior:[0,1,2,3,4,5,6,7,8,10,13,15,16,18],paladin:[0,1,4,5,6,7,8],hunter:[0,1,2,3,6,7,8,10,13,15,16,18],/* 포에버: 도적도 한손 도끼 */rogue:[0,2,3,4,7,13,15,16,18],priest:[4,10,15,19],shaman:[0,1,4,5,10,13,15],mage:[7,10,15,19],warlock:[7,10,15,19],druid:[4,5,6,10,13,15]};
const ARMOR={warrior:[3,4],paladin:[3,4],hunter:[2,3],shaman:[2,3],rogue:[2,2],druid:[2,2],priest:[1,1],mage:[1,1],warlock:[1,1]};
const SHIELD=new Set(['warrior','paladin','shaman']);
function profOk(it,cls,lv){const [a,b]=(it.cs||'').split('.').map(Number);
  if(a===2)return b!==20&&WPN[cls].includes(b);
  if(a===4){if(b===6)return SHIELD.has(cls);if(b>=1&&b<=4){if(it.sl==='ba')return true;const m=ARMOR[cls];return b<=(lv>=40?m[1]:m[0])}}
  return true}
function usable(it,c,lv){if(!(it.mask&(1<<ci(c))))return false;if(it.allow&&!it.allow.includes(c.cls))return false;return profOk(it,c.cls,Math.max(lv||c.lv,it.lv))}
function fits(it,slot,c,lv){const S=SLOTS.find(s=>s[0]===slot);if(!S||!S[2].includes(it.sl))return false;
  if(slot==='main'&&it.sl==='2h'&&c&&shieldTank(c))return false;/* 방패 탱커는 한손 무기 + 방패 */
  {const ws=wsetOf(c,lv);if(ws==='dw'&&slot==='main'&&it.sl==='2h')return false;if(ws==='2h'&&(slot==='off'||slot==='main'&&it.sl!=='2h'))return false}
  if(slot==='off'&&c&&shieldTank(c)&&it.cs!=='4.6')return false;
  /* 도적 암살(절단)·잠행(기습·암습)은 단검이 있어야 기술을 써요 */
  if(c&&c.cls==='rogue'&&(slot==='main'&&(c.spec==='assassination'||c.spec==='subtlety')||slot==='off'&&c.spec==='assassination')&&it.cs!=='2.15')return false;
  if(slot==='off'){if(it.sl==='1h'||(it.sl==='oh'&&it.cs!=='4.6'))return DW.has(c.cls)&&DWLV[c.cls]<=Math.max(lv||0,c.lv||1);return true}
  return true}
function slotsFor(it,c){return SLOTS.filter(s=>fits(it,s[0],c)).map(s=>s[0])}
function sc(it,slot,w,c){if(!it)return 0;let s=c?setGain(c,it,slot,w):0;for(const k in it.st){const v=it.st[k];/* bar = 게임 툴팁 방어도 전체(방어구) → 탱커 방어도 가중치. 있으면 armor(추가 방어도)는 그 안에 들어 있어 따로 안 셈 */if(k==='bar'||k==='bare'){s+=v*(w.armor||0);continue}if(k==='armor'&&(it.st.bar!=null||it.st.bare!=null))continue;/* bare = 방어도 자료 없는 방어구의 어림값(build.py _armor_est) */if(k==='ap'&&it.sl==='ra'&&!(w.dpsRanged>0)&&/^2\.(2|3|18|16)$/.test(it.cs||''))continue;/* 활·총·석궁·투척의 전투력은 원거리 전투력 → 사냥꾼만 */if(k==='dps'){s+=v*dpsW(it,slot,w);continue}s+=v*(w[k]||0)}return s}
/* 착용 장비: 앱 자료 + 게임(애드온·전투정보실)이 읽은 실제 능력치. 무작위 옵션(「산적의 궁수 장화」)·포에버에서 바뀐 템을 맞추려고.
   주 능력치(힘·민첩·체력·지능·정신)는 게임 값을 그대로, 나머지는 게임이 알려 준 것만 덮고 적중·치명타 같은 건 앱 자료 유지 */
const GPRI=['str','agi','sta','int','spi'];
function mergeGameSt(db,g){const r=Object.assign({},db||{});GPRI.forEach(k=>{if(g[k])r[k]=g[k];else delete r[k]});for(const k in g)if(!GPRI.includes(k))r[k]=g[k];return normST(r)}
function varDiff(it,nm,g){if(!it)return false;if(nm&&nm!==it.nm)return true;const m=mergeGameSt(it.st,g);return [...new Set([...Object.keys(m),...Object.keys(it.st||{})])].some(k=>Math.abs((m[k]||0)-((it.st||{})[k]||0))>.5)}
const VARC=new WeakMap();
function eqIt(c,slot){const id=c.eq&&c.eq[slot];if(!id)return null;const it=IT.get(id);const v=c.eqv&&c.eqv[slot];if(!it||!v||v.id!==id)return it||null;
  let r=VARC.get(v);if(!r){r=Object.assign({},it,{nm:v.nm||it.nm,st:mergeGameSt(it.st,v.st||{}),gv:1});VARC.set(v,r)}return r}
/* 이 아이템을 낄 때 가장 이득인 칸과 이득 */
function bestSlot(it,c){const w=wOf(c);let best=null;
  for(const s of slotsFor(it,c)){let base;
    if(s==='main'&&it.sl==='2h')base=sc(eqIt(c,'main'),'main',w,c)+sc(eqIt(c,'off'),'off',w,c);
    else if(s==='off'&&eqIt(c,'main')&&eqIt(c,'main').sl==='2h')continue;
    else base=sc(eqIt(c,s),s,w,c);
    const g=sc(it,s,w,c)-base;const empty=!eqIt(c,s);
    if(!best||g>best.g)best={s,g,base,empty}}
  return best}
/* 확실히 얻는 곳: 던전 보스(0) · 퀘스트(1) · 상인(5) · 알려진 몹(3). 월드 드랍(2) · 경매장·제작(4) · 어디서 나오는지 모르는 몹 드랍은 「운」 */
const srcSure=s=>!!s&&!(s.k===0&&DG[s.dg]&&DG[s.dg].soon)&&(s.k===0||s.k===1||s.k===5||(s.k===3&&!/미공개/.test(s.label||'')));
/* 아이템 → 그걸 주는 던전 퀘스트 번호 (끝낸 퀘스트 보상은 다시 못 받으니 빼기 위해) */
const IT_Q={};DGS.forEach(d=>d.q.forEach(q=>q.rw.forEach(id=>{(IT_Q[id]=IT_Q[id]||[]).push(q.id)})));
const srcQid=s=>{const m=(s.href||'').match(/(?:quest=|\/quest\/)(\d+)/);if(m)return +m[1];/* 번호가 없으면 이름으로 찾기 */const n=QDB&&s.qn?qByName(s.qn):null;if(n&&n.length)return n[0];/* 퀘스트 자료 전: 빌드 때 같은 규칙으로 찾아 둔 번호(D_QN) — 없으면 직업·종족 제한을 못 봐 다른 직업 보상이 첫 화면에 나왔음 */if(!QDB&&s.qn&&typeof D_QN!=='undefined'){const i=D_QN[nkey(s.qn)];if(i)return i}return 0};
/* 이 캐릭터가 받을 수 없는 퀘스트: 호드만 받는 퀘스트(QuestieDB 종족 조건) · 직업·종족이 안 맞음 · 짝 퀘스트를 이미 함
   · 포에버 퀘스트 자료(QuestieDB)에 아예 없는 퀘스트(옛 호드 퀘스트·시험용). 시작 자료가 없어 앱 목록에서만 빠진 공용 퀘스트(예: 부분적인 신비한 기록)는 얻을 수 있음으로 둠 */
let _HQ=null;const hordeQ=q=>(_HQ||(_HQ=new Set(typeof D_HQ!=='undefined'?D_HQ:[]))).has(q);
let _QX=null;const nolistQ=q=>(_QX||(_QX=new Set(typeof D_QX!=='undefined'?D_QX:[]))).has(q);
function qGone(c,q){if(!q)return false;if(hordeQ(q))return true;if(!QDB){/* 퀘스트 자료가 오기 전(느린 폰·새로고침): 직업·종족 제한만 미리 받은 표로 — 예전엔 다른 직업 보상이 첫 화면에 추천됐음 */const r=typeof D_QCR!=='undefined'&&D_QCR[q];if(r&&r[0]===-1)return !(dgOfQ(q)||nolistQ(q));/* -1 = 퀘스트 자료에 없는 퀘스트 */return r?!qdbOk(c,{cls:r[0],rc:r[1]}):false}const X=QDB.get(q);if(!X)return !(dgOfQ(q)||nolistQ(q));return !qdbOk(c,X)||exOut(c,X)}
function srcLeft(it,c){const S=it.src.map(i=>SRC[i]).filter(Boolean);if(!c)return S;/* 레벨업 길잡이 「끝냄」(c.fq = 지역|이름)도 봄 — 예전엔 mq·dq만 봐서 길잡이에서 끝낸 퀘스트 보상이 계속 추천됐음 (퀘스트 창 「끝냈어요」와 같은 mqDone 기준) */const done=id=>{if((c.mq||{})[id]||(c.dq||{})[id])return true;const X=QDB&&QDB.get(id);if(X)return mqDone(c,X);const r=c.fq&&RQ.get(id);return !!(r&&fqHit(c,r.gz||r.sz,r.nm,id))};
  return S.filter(s=>{if(s.k!==1)return true;const q=srcQid(s);if(q)return !done(q)&&!qGone(c,q);if(/^dg:/.test(s.href||'')){const qs=IT_Q[it.id]||[];return !qs.length||qs.some(x=>!done(x))}return true})}
const questDoneOnly=(it,c)=>it.src.length>0&&srcLeft(it,c).length===0;
const inLogQ=(it,c)=>{const ql=c.ql||{};return srcLeft(it,c).some(s=>s.k===1&&(ql[srcQid(s)]||(IT_Q[it.id]||[]).some(x=>ql[x])))};
function srcKind(it,c){const S=c?srcLeft(it,c):it.src.map(i=>SRC[i]).filter(Boolean);if(!S.length)return 'none';if(S.some(s=>srcSure(s)&&!s.raid&&!s.pvp&&!s.ev))return 'sure';if(S.some(s=>s.raid&&srcSure(s)))return 'raid';if(S.some(s=>s.ev))return 'ev';if(S.some(s=>s.pvp))return 'pvp';if(S.some(s=>s.k===0&&DG[s.dg]&&DG[s.dg].soon))return 'soon';if(S.some(s=>s.k===4))return 'ah';if(S.some(s=>s.k===2))return 'world';return 'unknown'}
/* 평판이 있어야 끝내는 퀘스트로만 얻는 템 (BiS QA P2: 세나리우스의 힘 21188 = 「영웅의 전투장비」 세나리온 의회 확고한 동맹 · 휘장) → {fac 세력, st 필요한 단계, cur 지금 단계(모르면 null), ok}
   다른 출처(던전·드랍·상인·제작·평판 없는 퀘스트)가 하나라도 있으면 null */
const repNm=st=>(REP_ST.find(x=>x[0]===st)||[0,''])[1];
function repGate(it,c){if(!it)return null;let g=null;/* 템 자체에 필요한 평판(게임 툴팁 「감시자: 확고한 동맹 평판 필요」, build.py D_IREP)이 먼저 */const ir=typeof D_IREP!=='undefined'&&D_IREP[it.id];if(ir)g={fac:ir[0],st:ir[1]};else{if(!it.src||!it.src.length)return null;for(const i of it.src){const s=SRC[i];if(!s)continue;if(!s.rp)return null;if(!g||s.rp[1]<g.st)g={fac:s.rp[0],st:s.rp[1]}}}
  if(!g)return null;const r=((c&&c.rep)||[]).find(x=>x.nm===g.fac);return Object.assign(g,{cur:r?r.st:null,ok:!!r&&r.st>=g.st})}
const repTag=(it,c)=>{const g=repGate(it,c);return g&&!g.ok?'<span class="lkt rep">🏅 '+(g.st>=7?'장기 목표 · ':'')+esc(g.fac)+' '+repNm(g.st)+' 필요'+(g.cur?' (지금 '+repNm(g.cur)+')':' · 내 평판 확인 필요')+'</span>':''};
/* 짧은 값(목록 칩): 1골드 넘으면 골드만, 아니면 실버, 아니면 코퍼 */
const goldShort=cp=>{cp=Math.max(0,Math.round(cp||0));return cp>=10000?(cp>=1e5?Math.round(cp/1e4):Math.round(cp/1e3)/10)+'골드':cp>=100?Math.round(cp/100)+'실버':cp+'코퍼'};
/* 경매장·운 템 칩에 시세 붙이기(시세가 있을 때만) */
const luckAh=(it,c,k)=>{if(!c||!(k==='ah'||k==='world'||k==='unknown'))return '';const A=ahGet(c,it.id);return A&&!A.none?' · 최저 '+goldShort(A.u):''};
const luckTag=(it,c)=>{if(c&&ownedOf(c,it.id))return '';if(c&&inLogQ(it,c))return '<span class="lkt log">📜 퀘스트창에 있어요</span>';const k=srcKind(it,c);return repTag(it,c)+(k==='sure'?'':'<span class="lkt '+k+'">'+({raid:'⚔️ 레이드',pvp:'🏳️ 명예·전장 평판 상인',ev:'🎪 행사 때만 (다크문 축제·투기장)',soon:'🚧 개방 예정 던전',ah:bindOf(it)==='p'?'🔨 직접 제작':'💰 경매장·제작',world:'🎲 아무 몹에서 (운)',unknown:'❓ 나오는 곳 몰라요',none:'❓ 얻는 곳 정보 없음'})[k]+luckAh(it,c,k)+'</span>')};
/* 추천 기준: q 퀘스트만(던전 퀘스트 빼고) · dg 던전만(던전 보스·던전 퀘스트) · ok 퀘스트+던전(퀘스트·던전·상인·이름 있는 몹, 기본) · rd 레이드까지(ok + 레이드 보스·레이드 퀘스트) · all 전체(경매장·월드 드랍·명예 상인까지)
   레이드·명예 상인 출처는 build.py가 4번째 칸(r·p)으로 표시 */
let DQSET=null;const dqSet=()=>DQSET||(DQSET=new Set(DGS.flatMap(d=>d.q.map(q=>+q.id))));
const DGNM=new Set(DGS.flatMap(d=>[d.ko,d.old].filter(Boolean)));
function srcCat(s){if(!s||s.raid||s.pvp||s.ev)return '';if(s.k===0)return DG[s.dg]&&!DG[s.dg].soon?'dg':'';
  if(s.k===1){const m=(s.qn||'').match(/^(.+?) · 퀘스트 보상$/);if(m&&DGNM.has(m[1]))return 'dg';const q=srcQid(s);return q&&dqSet().has(q)?'dg':'q'}return ''}
/* 얻는 곳이 「미공개」뿐인데 레벨도 능력치로 어림한 템(포에버 새 템 · 예: 화염 군주의 목장식 「11레벨」)은 언제 얻는지 몰라 추천하지 않음 */
const lvUnknown=it=>it.est&&it.src.every(i=>!SRC[i]||/미공개/.test(SRC[i].label||''));
/* 제작 출처로 얻을 수 있나: 착용 시 귀속(경매장에서 삼)·귀속 정보 없음은 그대로, 획득 시 귀속은 그 전문기술이 있어야(직접 만들어야만 얻음) */
const myProf=(c,p)=>!!p&&!!c&&(((c.profs||[]).includes(p))||(c.profLv||{})[p]!=null);
const crGet=(it,s,c)=>s&&s.k===4&&(bindOf(it)!=='p'||!c||myProf(c,craftProf(s)));
const crOnlyNo=(it,c)=>c&&it.src.length>0&&it.src.every(i=>SRC[i]&&SRC[i].k===4)&&!it.src.some(i=>crGet(it,SRC[i],c));
function srcOk(it,mode,c){if(c&&questDoneOnly(it,c))return false;if(lvUnknown(it))return false;
  /* 전체: 예전엔 재봉술 없는 사제에게도 「신앙의 예복」(획득 시 귀속 제작템) 추천 — 만들 수 없는 제작템만 있는 템은 뺌 */if(mode==='all')return !crOnlyNo(it,c);
  if(mode==='q'||mode==='dg'){const S=c?srcLeft(it,c):it.src.map(i=>SRC[i]).filter(Boolean);return S.some(s=>srcCat(s)===mode)}
  const k=srcKind(it,c);if(k==='sure'||(mode==='rd'&&k==='raid'))return true;
  /* 제작 포함: 퀘스트+던전 + 얻을 수 있는 제작템 */return mode==='cr'&&it.src.some(i=>crGet(it,SRC[i],c))}
/* Wowhead 포에버 20·30레벨 가이드에 나온 템 */
function guideHas(c,id,L){const G=(typeof D_GUIDE!=='undefined'&&D_GUIDE[c.cls+'/'+c.spec])||null;if(!G)return false;L=L||c.lv;return (L<=27&&(G['20']||[]).includes(id))||(L>=22&&L<=40&&(G['30']||[]).includes(id))}
/* 무기 숙련: 처음부터 아는 것 말고는 무기 전문가에게 배워야 함 (얼라이언스, 10실버) */
const WSK0={rogue:[15,16],priest:[4,19],mage:[10,19],warlock:[15,19],druid:[4,10],paladin:[4,5],shaman:[4,10]};
const WTR={0:'불리위프 스톤헤드 (아이언포지)',1:'불리위프 스톤헤드 (아이언포지)',4:'불리위프 스톤헤드 (아이언포지)',5:'불리위프 스톤헤드 (아이언포지)',3:'불리위프 스톤헤드 (아이언포지)',13:'불리위프 스톤헤드 (아이언포지) · 일예니아 문파이어 (다르나서스)',
  7:'우 핑 (스톰윈드)',8:'우 핑 (스톰윈드)',6:'우 핑 (스톰윈드)',10:'우 핑 (스톰윈드) · 일예니아 문파이어 (다르나서스)',15:'우 핑 (스톰윈드) · 빅시 와블봉크 (아이언포지) · 일예니아 문파이어 (다르나서스)',18:'우 핑 (스톰윈드) · 빅시 와블봉크 (아이언포지)',2:'일예니아 문파이어 (다르나서스)',16:'빅시 와블봉크 (아이언포지)'};
const wskNeed=(it,c)=>{const [a,b]=(it.cs||'').split('.').map(Number);if(a!==2||!WTR[b])return null;
  if(c.wsk&&Object.keys(c.wsk).length){const k=c.wsk[b];if(k)return k[1]&&k[0]<k[1]*.7?{ko:CS_KO[it.cs]||'무기',at:WTR[b],low:k}:null;return {ko:CS_KO[it.cs]||'무기',at:WTR[b]}}
  if(!WSK0[c.cls]||WSK0[c.cls].includes(b))return null;return {ko:CS_KO[it.cs]||'무기',at:WTR[b],guess:1}};
const skTag=(it,c)=>{const n=wskNeed(it,c);if(!n)return '';if(n.low)return ' <span class="lkt sk" title="숙련도 '+n.low[0]+'/'+n.low[1]+'">🎓 '+esc(n.ko)+' 숙련 '+n.low[0]+'/'+n.low[1]+'</span>';return ' <span class="lkt sk" title="'+esc(n.ko)+' 숙련은 '+esc(n.at)+'에게 배워요">🎓 '+esc(n.ko)+' 숙련 필요</span>'};
const guideTag=(it,c)=>guideHas(c,it.id)?' <span class="lkt gd" title="Wowhead WoW Forever 직업 가이드 추천">📘 공략 추천</span>':'';
/* 근접·탱커 전문화는 천 방어구(망토 빼고)를 추천하지 않음: 포에버는 적중·치명타가 근접·주문 공용이라
   「지능+적중 1%」 마법사 장갑이 전사 손 칸 1위로 16레벨 동안 나왔음(가이드는 천을 권하지 않음 · 방어도 값은 점수에 없음) */
const clothNo=(c,it)=>it.cs==='4.1'&&it.sl!=='ba'&&(['warrior','rogue','hunter'].includes(c.cls)||/근접 딜|탱커/.test(ROLE[c.cls+'/'+c.spec]||''))&&!['priest','mage','warlock'].includes(c.cls);
/* 📘 공략 추천 템도 고른 출처를 따름: 예전엔 퀘스트+던전·레이드에서도 가이드 템이면 제작·경매장 템(파수병의 가죽 투구 등)이 추천에 들어왔음 */
/* 고른 출처로만 얻는 레벨이 더 늦으면 그 레벨부터 추천: 예) 불꽃의 판금 건틀릿은 제작 53레벨이지만 퀘스트 보상은 57레벨 → 「퀘스트+던전」에선 57부터 */
function obOf(it,m){if(!it._sv||m==='all')return it.ob;if(!it.obm){const M={};for(const [s,v] of it._sv)for(const k of ['q','dg','ok','rd','cr']){const hit=k==='ok'?srcSure(s)&&!s.raid&&!s.pvp&&!s.ev:k==='rd'?srcSure(s)&&!s.pvp&&!s.ev:k==='cr'?(srcSure(s)&&!s.raid&&!s.pvp&&!s.ev)||s.k===4:srcCat(s)===k;if(hit)M[k]=Math.min(M[k]??99,k!=='q'&&it._rw!=null?Math.min(v,it._rw):v)}
  it.obm={};for(const k in M)it.obm[k]=Math.max(it.ob,M[k])}return it.obm[m]||it.ob}
function cands(c,slot,maxLv,mode){const w=wOf(c);return ITEMS.filter(it=>obOf(it,mode)<=maxLv&&usable(it,c)&&fits(it,slot,c,maxLv)&&!clothNo(c,it)&&(srcOk(it,mode,c)||ownedOf(c,it.id))&&it.ph!=='x').map(it=>({it,s:sc(it,slot,w,c),g:guideHas(c,it.id,maxLv)})).filter(x=>x.s>0).sort((a,b)=>(b.s*(b.g?1.04:1))-(a.s*(a.g?1.04:1)))}
/* 「하나 고르기」 퀘스트: 이미 그 보상을 끼고 있거나 직접 다른 보상을 골랐으면(c.rwPick) 나머지 보상은 못 받음 — 장비 탭 목록(upgrades)·칸 비교·애드온 추천 코드(bestFor)가 같은 규칙.
   예전엔 bestFor가 이 규칙을 안 써서 고른 뒤에도 칸 비교·게임 툴팁에 고르지 않은 보상이 「좋아짐」으로 나왔음 */
function p1Out(c){const eqQ=new Set(SLOTS.map(([s])=>eqIt(c,s)).filter(Boolean).map(pickOneQ).filter(Boolean));const rp=c.rwPick||{};const hasRp=Object.keys(rp).length>0;
  return it=>{if(!eqQ.size&&!hasRp)return false;const q=pickOneQ(it);return !!q&&(eqQ.has(q)||(rp[q]&&rp[q]!==it.id&&rwChoices(q).includes(rp[q])))}}
/* 고유 장착 묶음(게임 툴팁 「고유 장착 아이템: 감시자의 인장 (1)」, build.py D_UNIQ): 같은 묶음 템이 다른 칸(바꿀 칸 말고)에 있으면 못 낌 */
const uqOf=id=>typeof D_UNIQ!=='undefined'&&D_UNIQ[id]||null;
/* 같은 템(같은 번호)이 다른 칸에 있어도 같은 묶음 — 예전엔 빼서 반지1에 낀 고유 장착 인장을 반지2에도 낄 수 있었음 */
function uqClash(c,id,slot){const g=uqOf(id);if(!g)return false;return Object.keys(c.eq||{}).some(s=>s!==slot&&c.eq[s]&&uqOf(c.eq[s])===g)}
function upgrades(c,L,mode,minLv,ex){const out=[];const w=wOf(c);const ng=new Set(c.nogo||[]);if(ex)ex.forEach(i=>ng.add(i));
  /* 좋아지는 값은 「바꿨을 때 전체 점수(eqScore) 차이」로 (BiS QA P2): 칸 하나만 보면 적중 상한을 넘겨 다른 칸 적중 값이 떨어지는 것·세트 효과가 깨지는 것을 못 봐서
     채운 세트에 「정조준 건틀릿 +19」처럼 실제로는 점수가 내려가는 바꾸기가 남았음. 칸마다 점수 높은 후보 6개를 끼워 보고 전체 점수가 가장 많이 오르는 것 */
  const s0=eqScore(c);const net=(slot,it)=>{const e=c.eq||(c.eq={});const sv=Object.assign({},e);e[slot]=it.id;if(slot==='main'&&it.sl==='2h')delete e.off;const v=eqScore(c)-s0;for(const k of Object.keys(e))delete e[k];Object.assign(e,sv);return v};
  const p1No=p1Out(c);/* 「못 얻어요」로 뺀 템은 건너뛰고 다음 추천 */
  for(const [slot] of SLOTS){if(slot==='ring2'||slot==='trink2')continue;
    const pair=slot==='ring1'?['ring1','ring2']:slot==='trink1'?['trink1','trink2']:[slot];
    const curS=Math.min(...pair.map(p=>sc(eqIt(c,p),p,w,c)));const tgt=pair.reduce((a,p)=>sc(eqIt(c,p),p,w,c)<=sc(eqIt(c,a),a,w,c)?p:a,pair[0]);
    let base=curS;if(slot==='main')base=sc(eqIt(c,'main'),'main',w,c)+(0);
    if(slot==='off'&&eqIt(c,'main')&&eqIt(c,'main').sl==='2h')continue;
    const have=new Set(pair.map(p=>c.eq[p]).filter(Boolean));
    /* 고유 장착 묶음이 짝 칸 템과 같으면 그 칸을 바꾸는 쪽으로 (감시자 인장 → 감시관 인장) */const tgOf=id=>!uqClash(c,id,tgt)?tgt:(pair.find(p=>p!==tgt&&!uqClash(c,id,p))||null);
    const list=cands(c,slot,L,mode).filter(x=>!have.has(x.it.id)&&tgOf(x.it.id)&&!ng.has(x.it.id)&&!p1No(x.it)&&(minLv==null||obOf(x.it,mode)>=minLv)&&!(slot==='off'&&out.some(o=>o.slot==='main'&&o.it.id===x.it.id))
      /* 지금 다른 손에 낀 무기는 이 손 추천에서 뺌(다른 손을 바꾸라는 추천이 없을 때) — 예전엔 한 손만 있으면 그 무기를 다른 손에도 추천했음 */&&!(slot==='off'&&x.it.id===c.eq.main&&!out.some(o=>o.slot==='main'))&&!(slot==='main'&&x.it.id===c.eq.off));
    {let best=null;for(const x of list.slice(0,6)){const t=tgOf(x.it.id);const g=net(t,x.it);if(g>.01&&(!best||g>best.g+1e-9))best={x,g,t}}
      if(best){const x=best.x,t=best.t;out.push({slot:t,it:x.it,g:best.g,base:slot==='main'&&x.it.sl==='2h'?sc(eqIt(c,'main'),'main',w,c)+sc(eqIt(c,'off'),'off',w,c):t===tgt?base:sc(eqIt(c,t),t,w,c),empty:!eqIt(c,t)});
        /* 짝 칸(반지·장신구)이 둘 다 비었으면 남은 칸에도 같은 목록의 다음 후보 — 첫 추천과 같은 번호·같은 고유 장착 묶음은 뺌. 예전엔 한 칸만 추천하고 다른 빈 칸은 「지금 장비가 제일 좋아요」로 셌음 */
        const o2=pair.length>1&&!pair.some(p=>c.eq[p])?pair.find(p=>p!==t):null;
        if(o2){const e=c.eq,sv=Object.assign({},e),g1=uqOf(x.it.id);let b2=null;e[t]=x.it.id;const s1=eqScore(c);
          for(const y of list.filter(y=>y.it.id!==x.it.id&&(!g1||uqOf(y.it.id)!==g1)&&!uqClash(c,y.it.id,o2)).slice(0,6)){e[o2]=y.it.id;const g=eqScore(c)-s1;delete e[o2];if(g>.01&&(!b2||g>b2.g+1e-9))b2={y,g}}
          for(const k of Object.keys(e))delete e[k];Object.assign(e,sv);
          if(b2)out.push({slot:o2,it:b2.y.it,g:b2.g,base:sc(eqIt(c,o2),o2,w,c),empty:!eqIt(c,o2)})}}}}
  /* 양손 무기 추천과 보조 추천이 같이 나오지 않게: 양손 vs (한손+보조) 중 나은 쪽만 */
  const mi=out.findIndex(o=>o.slot==='main'&&o.it.sl==='2h'),oi=out.findIndex(o=>o.slot==='off');
  if(mi>=0&&oi>=0){const m=out[mi],o=out[oi];const two=m.base+m.g;const offS=o.base+o.g;
    const m1=cands(c,'main',L,mode).find(x=>x.it.sl!=='2h'&&x.it.id!==o.it.id&&!ng.has(x.it.id)&&!p1No(x.it)&&(minLv==null||obOf(x.it,mode)>=minLv));const curM=eqIt(c,'main');
    const oneS=Math.max(m1?m1.s:0,curM&&curM.sl!=='2h'?sc(curM,'main',w,c):0);
    if(two>=oneS+offS)out.splice(oi,1);
    else{if(m1&&(!curM||m1.s>sc(curM,'main',w,c)+.01)){const b0=sc(curM,'main',w,c);out[mi]={slot:'main',it:m1.it,g:m1.s-b0,base:b0,empty:!curM}}else out.splice(mi,1)}}
  /* 「하나 고르기」 퀘스트 보상(그 퀘스트로만 얻는 템)이 두 칸 이상에 같이 추천되면 하나만 남김: 직접 고른 템 → 없으면 더 좋아지는 쪽 · 나머지 칸은 다음 추천으로 */
  {const by={};out.forEach(o=>{const q=pickOneQ(o.it);if(q)(by[q]=by[q]||[]).push(o)});const drop=new Set(ex||[]);let more=false;
    for(const q in by){const G=by[q];if(G.length<2)continue;const pk=(c.rwPick||{})[q];const keep=G.find(o=>o.it.id===pk)||G.reduce((a,b)=>b.g>a.g?b:a);G.forEach(o=>{if(o!==keep){drop.add(o.it.id);more=true}})}
    if(more&&drop.size<60)return upgrades(c,L,mode,minLv,drop)}
  return out.sort((a,b)=>(b.empty-a.empty)||(b.g/Math.max(b.base,4))-(a.g/Math.max(a.base,4)))}
function gainTag(g,base,empty){if(empty)return '<span class="gain new">빈 칸 채우기</span>';if(g<-.5)return '<span class="gain no" style="color:var(--bad)">나빠짐</span>';if(!(g>.01))return '<span class="gain no">변화 없음</span>';const r=g/Math.max(base,4);const n=' <b class="gp">+'+(g>=10?Math.round(g):g.toFixed(1))+'</b>';return r>=.5?'<span class="gain big">크게 좋아짐'+n+'</span>':r>=.2?'<span class="gain mid">좋아짐'+n+'</span>':'<span class="gain sm">조금 좋아짐'+n+'</span>'}
const PCTK={crit:1,hit:1,scrit:1,shit:1,dodge:1,parry:1,blockp:1,exp:1};
function diffHtml(a,b,c){const w=wOf(c);const ks=new Set([...Object.keys(a?a.st:{}),...Object.keys(b?b.st:{})]);const arr=[];
  for(const k of ks){if(!STAT_KO[k])continue;if(k==='armor'&&!(w.armor))continue;if((k==='shit'&&ks.has('hit')&&(w.hit||0)>=(w.shit||0))||(k==='hit'&&ks.has('shit')&&(w.shit||0)>(w.hit||0))||(k==='scrit'&&ks.has('crit')&&(w.crit||0)>=(w.scrit||0))||(k==='crit'&&ks.has('scrit')&&(w.scrit||0)>(w.crit||0)))continue;const d=((a&&a.st[k])||0)-((b&&b.st[k])||0);if(Math.abs(d)<.05)continue;if(k==='dps'){const ra=(a||b).sl==='ra';if(!(ra?w.rdps:w.dps))continue}arr.push([k,d,Math.abs(d*(w[k]||(k==='dps'?(w.dps||w.rdps):0)))+(w[k]?1:0)])}
  arr.sort((x,y)=>y[2]-x[2]);if(!arr.length)return '';
  return '<span class="dif">'+arr.slice(0,4).map(([k,d])=>'<span class="'+(d>0?'p':'n')+'">'+STAT_KO[k]+' '+(d>0?'+':'−')+(k==='dps'||(PCTK[k]&&Math.abs(d)%1)?Math.abs(d).toFixed(1):Math.round(Math.abs(d)))+'</span>').join(' · ')+'</span>'}
function srcTxt(it,n){if(!it.src.length)return '출처 정보 없음';return it.src.slice(0,n||2).map(i=>{const s=SRC[i];if(!s)return '';
  if(s.k===0)return (DG[s.dg]?DG[s.dg].ko:s.dn)+(s.boss?' · '+s.boss:'');if(s.k===1)return / · 퀘스트 보상$/.test(s.qn)?s.qn:'퀘스트 「'+s.qn+'」'+(hordeQ(srcQid(s))?' (호드)':'');if(s.k===2)return '월드 드랍 (경매장)';if(s.pvp)return (s.k===1?'퀘스트 「'+s.qn+'」':s.label.replace(/^PvP · /,'').replace(/^상인 · /,'상인 '))+' (PvP)';if(s.k===3)return /미공개/.test(s.label)?'몹 드랍 (어디서 나오는지 아직 몰라요)':/^드랍 · 숨은 물건: /.test(s.label)?s.label.replace('드랍 · 숨은 물건: ','숨은 물건 「')+'」에서 얻기':s.label.replace('드랍 · ','')+' 처치';if(s.k===4){/* 획득 시 귀속(게임 툴팁) 제작템은 경매장에 안 나옴 — 예전엔 모두 「(경매장)」 */const pf=craftProf(s),bd=bindOf(it);return bd==='p'?pf+' 직접 제작':pf+' 제작 · '+(bd==='e'?'경매장에도 있어요':'경매장')}if(s.k===5)return s.label.replace('상인 · ','상인 ');return s.label}).filter((x,j,A)=>x&&A.indexOf(x)===j).join(' / ')}
function srcList(it,c){if(!it.src.length)return '<p class="note">어디서 나오는지 아직 몰라요.</p>';
  return '<div class="srcl">'+it.src.slice(0,6).map(i=>{const s=SRC[i];if(!s)return '';const d=s.k===0&&DG[s.dg];
    const ico={0:'🏰',1:'📜',2:'🌍',3:'⚔️',4:'🧪',5:'🛒'}[s.k]||'•';const bn=d&&d.bosses?bossNo(d,s.boss):null;
    if(s.k===4){/* 제작: 숙련도·재료 수·배우는 곳 한 줄 + 펼치면 만드는 법 */const R=RCP&&RCP.r[it.id];if(!RCP)rcpLoad();return '<div class="srci"><span class="si">'+ico+'</span><span class="sx">'+esc(srcTxt({src:[i],id:it.id},1))+'<small>'+(R?esc(R.p+' '+R.s+' · 재료 '+R.r.length+'가지 · '+rcpBrief(R)):RCP?'만드는 법 정보가 아직 없어요':DERR.rcp?'만드는 법을 못 받았어요 (인터넷 확인)':'만드는 법 불러오는 중…')+'</small></span></div>'+(R?'<details class="rcpd"><summary>만드는 법 · 재료 · 배우는 곳 ▾</summary>'+craftBox(c,it,s)+'</details>':'')}
    return '<div class="srci"><span class="si">'+ico+'</span><span class="sx">'+esc(srcTxt({src:[i],id:it.id},1))+(d?'<small>'+d.lo+'–'+d.hi+'레벨 던전'+(bn?' · '+bn+'번째 보스':'')+'</small>':'')+'</span>'+(d?'<button class="btn sm ghost" data-a="dgo" data-k="'+s.dg+'">던전 ›</button>':s.k===1&&srcQid(s)?(()=>{const qi=srcQid(s);const dd=dgOfQ(qi);return dd?'<button class="btn sm ghost" data-a="dgo" data-k="'+dd.slug+'">던전 ›</button>':'<button class="btn sm ghost" data-a="qopen" data-k="'+qi+'">퀘스트 ›</button>'})():'')+'</div>'}).join('')+'</div>'}
/* 특수 효과 글(발동·사용 효과·몹 종류 상대 등 점수 밖): build.py _efft가 게임 툴팁(애드온) 또는 wowf.io 툴팁에서 뽑음 */
const effLines=it=>{const t=it&&typeof D_EFFT!=='undefined'?D_EFFT[it.id]:'';return t?t.split('\n'):[]};
function effBox(it){if(!it||!it.eff)return '';const L=effLines(it);return '<div class="src"><b>특수 효과 · 점수에 안 들어가요</b>'+(L.length?L.map(x=>'<div class="nm">'+esc(x)+'</div>').join(''):'<div class="nm">게임 툴팁에서 확인해 주세요.</div>')+'</div>'}
/* ===== 🔨 제작 장비 만드는 법 + 게임 툴팁처럼 보기 =====
   귀속: build.py _bind가 게임 툴팁 첫 줄(획득 시/착용 시 귀속) 번호를 앞 번호와의 차(36진수)로 이어 씀
   만드는 법: data/rcp.json (제작 칸을 열 때만) · 게임 툴팁 줄: data/tip.json (템 자세히 보기를 열 때만, build.py _tips) */
const BIND=(()=>{const m=new Map();if(typeof D_BIND==='undefined')return m;for(const k of ['p','e']){let p=0;for(const x of String(D_BIND[k]||'').split(',')){if(!x)continue;p+=parseInt(x,36);m.set(p,k)}}return m})();
const bindOf=it=>it&&BIND.get(it.id)||'';
let RCP=null,RCP_LD=false;
let TIPD=null,TIP_LD=false;
function tipLoad(force){if(TIPD||TIP_LD||!dTry('tip',force))return;TIP_LD=true;dGet('data/tip.json?v='+D_VER.tip,'json').then(j=>{TIPD=j&&j.t?j:{t:[],i:{}};TIP_LD=false;delete DERR.tip;if(me()&&(ui.sheet||ui.tab==='gear'))dRedraw()}).catch(()=>{TIP_LD=false;DERR.tip=Date.now()})}
/* 게임 툴팁 줄 풀기: 줄 모양의 #에 숫자를 차례로 넣음 */
function gameLines(it){const r=TIPD&&TIPD.i[it.id];if(!r)return null;return r.map(e=>{if(typeof e==='number')return TIPD.t[e]||'';let k=0;return (TIPD.t[e[0]]||'').replace(/#/g,()=>String(e[++k]))})}
function rcpLoad(force){if(RCP||RCP_LD||!dTry('rcp',force))return;RCP_LD=true;dGet('data/rcp.json?v='+D_VER.rcp,'json').then(j=>{RCP=j&&j.r?j:{r:{},m:{},n:{},x:{}};RCP_LD=false;delete DERR.rcp;if(me()&&(ui.sheet||ui.tab==='gear'))dRedraw()}).catch(()=>{RCP_LD=false;DERR.rcp=Date.now()})}
const GSL={he:'머리',ne:'목',sh:'어깨',ba:'등',ch:'가슴',wr:'손목',ha:'손',wa:'허리',le:'다리',fe:'발',fi:'손가락',tr:'장신구','1h':'한손 장비','2h':'양손 장비',mh:'주장비',oh:'보조장비',ho:'보조장비',ra:'원거리 장비'};
const GCS={'2.0':'도끼','2.1':'도끼','2.2':'활','2.3':'총','2.4':'둔기','2.5':'둔기','2.6':'장창류','2.7':'도검','2.8':'도검','2.10':'지팡이','2.13':'장착 무기','2.15':'단검','2.16':'투척 무기','2.18':'석궁','2.19':'마법봉','4.1':'천','4.2':'가죽','4.3':'사슬','4.4':'판금','4.6':'방패','4.7':'성서','4.8':'우상','4.9':'토템'};
const GBASE=[['str','힘'],['agi','민첩성'],['sta','체력'],['int','지능'],['spi','정신력']];
const GSCH={shadow:'암흑',fire:'화염',frost:'냉기',arcane:'비전',holy:'신성'};
const gN=v=>Math.round(v).toLocaleString('en-US');
/* 게임 툴팁 자료가 없는 템(약 1,000개)·자료를 받기 전: 앱 능력치로 게임 말투 그대로 만듦 → [[글, 종류]] 종류: m 두 칸 · g 초록 · bad 빨강(내가 못 맞춤) */
function gTipLines(it,c){const st=it.st||{};const L=[];const P=(t,k)=>L.push([t,k||'']);
  const bd=bindOf(it);if(bd)P(bd==='p'?'획득 시 귀속':'착용 시 귀속');
  P([it.sl==='ra'&&it.cs==='2.16'?'투척':it.sl==='ra'&&/^4\.[789]$/.test(it.cs)?'성물':GSL[it.sl]||SL_KO[it.sl]||'',it.sl==='ba'?'':GCS[it.cs]||''],'m');
  if(st.dps)P('(초당 공격력 '+st.dps.toFixed(1)+')');
  const ar=Math.round(st.bar||st.armor||0);
  if(ar>0)P('방어도 '+gN(ar));else if(st.bare)P('방어도 약 '+gN(st.bare)+' (어림)');
  if(st.block&&it.cs==='4.6')P('방패 막기 '+gN(st.block));
  GBASE.forEach(([k,n])=>{if(st[k])P(n+' '+(st[k]>0?'+':'')+gN(st[k]))});
  const E=t=>P('착용 효과: '+t,'g');const sp=st.sp||0,hl=st.heal||0;
  if(sp&&hl&&Math.abs(sp-hl)<.5)E('마법 주문 및 효과로 입히는 피해와 치유량이 최대 '+gN(sp)+'만큼 증가합니다.');
  else if(sp&&hl)E('모든 마법 주문 및 효과에 의한 치유량이 최대 '+gN(hl)+'만큼, 주문 공격력이 최대 '+gN(sp)+'만큼 증가합니다.');
  else if(hl)E('마법 주문과 효과에 의한 치유량이 최대 '+gN(hl)+'만큼 증가합니다.');
  else if(sp)E('마법 주문과 효과에 의한 공격력이 최대 '+gN(sp)+'만큼 증가합니다.');
  for(const k in GSCH)if(st[k])E(GSCH[k]+' 주문과 효과에 의한 공격력이 최대 '+gN(st[k])+'만큼 증가합니다.');
  if(st.nature)E('자연 주문 및 효과의 공격력이 최대 '+gN(st.nature)+'만큼 증가합니다.');
  const cr=Math.max(st.crit||0,st.scrit||0),ht=Math.max(st.hit||0,st.shit||0);
  if(cr)E('치명타 및 극대화율이 '+cr.toFixed(1)+'%만큼 증가합니다.');
  if(ht)E('적중률이 '+ht.toFixed(1)+'%만큼 증가합니다.');
  if(st.ap)E('전투력이 '+gN(st.ap)+'만큼 증가합니다.');
  if(st.rap)E('원거리 전투력이 '+gN(st.rap)+'만큼 증가합니다.');
  if(st.mp5)E('5초마다 '+gN(st.mp5)+'의 마나를 회복합니다.');
  if(st.def)E('방어 숙련도가 '+gN(st.def)+'만큼 증가합니다.');
  if(st.dodge)E('공격을 회피할 확률이 '+st.dodge.toFixed(1)+'%만큼 증가합니다.');
  if(st.parry)E('무기 막기 확률이 '+st.parry.toFixed(1)+'%만큼 증가합니다.');
  if(st.blockp)E('방패 막기 확률이 '+st.blockp.toFixed(1)+'%만큼 증가합니다.');
  if(st.block&&it.cs!=='4.6')E('방패의 피해 방어량이 '+gN(st.block)+'만큼 증가합니다.');
  if(st.exp)E('공격이 회피되거나 무기 막기에 막힐 확률이 '+st.exp.toFixed(1)+'%만큼 감소합니다.');
  effLines(it).forEach(x=>P(x,'g'));
  if(it.allow)P('직업: '+it.allow.map(k=>(CINFO[k]||[k])[0]).join(', '),c&&!it.allow.includes(c.cls)?'bad':'');
  if(it.lv>1&&!it.nr)P('최소 요구 레벨 '+it.lv+(it.est?' (어림)':''),c&&c.lv<it.lv?'bad':'');
  return L}
/* 게임 툴팁 줄 → [[글, 종류]]: 빈 줄·세트 부위 목록·세트 효과는 뺌(세트 칸이 따로 있음, 세트 이름만 남김) · 부위/종류와 공격력/속도는 게임처럼 두 칸 */
const GSLW=/^(머리|목|어깨|등|가슴|손목|손|허리|다리|발|손가락|장신구|한손 장비|양손 장비|주장비|보조장비|원거리 장비|투척|성물)(?: (.+))?$/;
function gTipGame(G,it,c){const L=[];let sk=0;const me_=c&&CINFO[c.cls]?CINFO[c.cls][0]:'';
  for(const t of G){if(t===''){sk=0;continue}if(sk)continue;
    if(/ \(\d+\/\d+\)$/.test(t)){L.push([t.replace(/ \(\d+\/\d+\)$/,''),'set']);sk=1;continue}
    if(/^\(\d+\) 세트 효과/.test(t))continue;
    let m=t.match(/^\|c[fF]{2}([0-9a-fA-F]{6})(.*?)\|r$/);if(m){L.push([m[2],'c#'+m[1]]);continue}
    m=t.match(GSLW);if(m&&L.length<4&&!L.some(x=>x[1]==='m')){L.push([[m[1],m[2]||''],'m']);continue}
    m=t.match(/^(.*공격력 [\d,]+ - [\d,]+) +(속도 [\d.]+)$/);if(m){L.push([[m[1],m[2]],'m']);continue}
    if(/^(착용|사용|발동) 효과:/.test(t)){L.push([t,'g']);continue}
    if(/^"/.test(t)){L.push([t,'q']);continue}
    m=t.match(/^최소 요구 레벨 (\d+)$/);if(m){L.push([t,c&&c.lv<+m[1]?'bad':'']);continue}
    m=t.match(/^직업: (.+)$/);if(m){L.push([t,me_&&!m[1].split(/, ?/).includes(me_)?'bad':'']);continue}
    m=t.match(/^요구 사항: (.+?) \((\d+)\)$/);if(m&&c&&c.profLv){const pl=c.profLv[m[1]];L.push([t,typeof PROFS!=='undefined'&&PROFS.some(p=>p.ko===m[1])&&(!pl||pl[0]<+m[2])?'bad':'']);continue}
    L.push([t,''])}
  return L}
function gameTip(c,it){if(!TIPD)tipLoad();const G=gameLines(it);
  return '<div class="gtip"><div class="tt-n q'+it.q+'">'+esc(it.nm)+'</div>'+(G?gTipGame(G,it,c):gTipLines(it,c)).map(([t,k])=>k==='m'?'<div class="tt-m"><span>'+esc(t[0])+'</span><span>'+esc(t[1])+'</span></div>':k.startsWith('c#')?'<div class="tt-l" style="color:#'+k.slice(2)+'">'+esc(t)+'</div>':'<div class="'+({g:'tt-g',q:'tt-q',set:'tt-set'}[k]||'tt-l')+(k==='bad'?' bad':'')+'">'+esc(t)+'</div>').join('')+'</div>'
   +(((it.lv<=1||it.nr)&&it.ob>1)||(it.ph==='extra'&&!G)?'<div class="gtn">'+((it.lv<=1||it.nr)&&it.ob>1?'착용 레벨 제한 없음 · '+it.ob+'레벨쯤 얻음':'')+(it.ph==='extra'&&!G?' <span class="tag sm" title="클래식 자료로 더한 장비라 능력치가 조금 다를 수 있어요">능력치 대략</span>':'')+'</div>':'')}
/* 제작: 전문기술 이름 (출처 글 「제작 · 재봉술 · …」) */
const craftProf=s=>(s&&s.label||'').split(' · ')[1]||'';
const MAT_KO={craft:'제작',drop:'몹 드랍',vendor:'상인',skin:'무두질',de:'마력 추출',quest:'퀘스트',mine:'채광',herb:'약초채집',object:'채집',pickpocket:'소매치기',fish:'낚시'};
const QN='pcurel';
/* 배우는 곳 → [[구분, 이름, 설명]] (얼라이언스 상인 먼저 · 호드 상인만 있으면 알림) */
function rcpWhere(R){const out=[],seen=new Set();const add=(k,a,b)=>{const key=k+a+b;if(seen.has(key))return;seen.add(key);out.push([k,a,b||''])};const NP=RCP.n||{};
  for(const n of R.n||[]){const cd=n[3]||[],zs=n[4]||[],V=(n[5]||[]).map(v=>NP[v]).filter(Boolean);
    if(cd.includes(5)){const VA=V.filter(r=>!r[2]||/A/.test(r[2]));if(VA.length)VA.slice(0,3).forEach(r=>add('상인',r[0],[r[1],r[3]+(r[4]?' '+(+r[4]).toFixed(1)+', '+(+r[5]).toFixed(1):'')].filter(Boolean).join(' · ')));
      else if(V.length)add('상인','호드 상인만 팔아요',V.slice(0,2).map(r=>r[0]+' ('+r[3]+')').join(', ')+' — 경매장에서 도안을 찾아보세요');else add('상인','상인 판매','파는 상인 정보가 없어요')}
    if(cd.includes(2)){const D=zs.filter(z=>z[0]&&z[0]!=='월드 드랍');if(D.length)D.slice(0,3).forEach(z=>add('몹 드랍',z[1]||z[0],z[1]?z[0]:''));else add('월드 드랍','아무 몹에게서 낮은 확률','경매장에서 사는 게 빨라요')}
    if(cd.includes(4))add('퀘스트','퀘스트 보상','');
    if(cd.includes(16))add('낚시','낚시로 건짐','');
    if(cd.includes(21))add('소매치기','도적 소매치기','')}
  const l=R.l||[];if(l.includes(6))add('교관',R.p+' 교관에게 배워요',R.c?money(R.c):'');
  if(!out.length){if(l.includes(5))add('상인','상인 판매','');if(l.includes(2))add('몹 드랍','몹 드랍','');if(l.includes(4))add('퀘스트','퀘스트 보상','')}
  return out}
const rcpBrief=R=>{const w=rcpWhere(R)[0];return w?(w[0]==='상인'&&w[1]!=='호드 상인만 팔아요'?'상인 '+w[1]+(w[2]?' ('+w[2].split(' · ').pop().replace(/ [\d.]+, [\d.]+$/,'')+')':''):w[0]==='교관'?'교관':w[1]):'배우는 곳 정보 없음'};
function craftBox(c,it,s){const pf=craftProf(s);const bd=bindOf(it);const R=RCP&&RCP.r[it.id];if(!RCP)rcpLoad();
  const note=bd==='p'?'획득 시 귀속이라 경매장에 안 나와요. 직접 만들어야 해요.':bd==='e'?'착용 시 귀속이라 경매장에서도 살 수 있어요.':'전문기술로 만들거나 경매장에서 사요.';
  let h='<div class="src craft"><b>🔨 '+(bd==='p'?'직접 제작':'제작')+' · '+esc(R?R.p:pf)+(R&&R.s?' '+R.s:'')+'</b>';
  if(!R){h+='<div class="sub">'+(RCP?'만드는 법 정보가 아직 없어요.':DERR.rcp?'만드는 법을 못 받았어요. 인터넷을 확인하고 다시 열어 주세요.':'만드는 법 불러오는 중…')+'</div><div class="sub">'+note+'</div></div>';return h}
  const pl=c&&c.profLv?c.profLv[R.p]:null;
  if(c&&c.profLv)h+='<div class="sub '+(pl&&pl[0]>=R.s?'ok':'bad')+'">'+(pl?'내 '+esc(R.p)+' '+pl[0]+(pl[0]>=R.s?' — 지금 만들 수 있어요':' — '+R.s+'까지 올려야 해요'):'이 캐릭터는 '+esc(R.p)+' 전문기술이 없어요')+'</div>';
  const M=RCP.m||{};const n0=(R.n||[])[0];
  h+='<div class="gtip rtip">'+(n0?'<div class="tt-n q'+(QN[n0[1]]||'c')+'">'+esc(n0[0])+'</div>':'<div class="tt-n qc">'+esc(R.p)+' 제작법</div>')
    +'<div class="tt-l'+(c&&c.profLv&&!(pl&&pl[0]>=R.s)?' bad':'')+'">요구 사항: '+esc(R.p)+' ('+R.s+')</div>'
    +(R.f?'<div class="tt-l">필요한 곳: '+esc(R.f)+'</div>':'')+(R.t&&R.t.length?'<div class="tt-l">필요 도구: '+esc(R.t.join(', '))+'</div>':'')
    +'<div class="tt-h">재료</div>'+R.r.map(([id,q])=>{const m=M[id]||['재료 '+id,'',1,[]];return '<div class="rmat"><span class="ic sm" style="background-image:url('+ICO(m[1])+')"></span><span class="q'+(QN[m[2]]||'c')+'">'+esc(m[0])+'</span><b>×'+q+'</b>'+(m[3]&&m[3].length?'<small>'+esc(m[3].map(k=>MAT_KO[k]||k).join('·'))+'</small>':'')+'</div>'}).join('')+'</div>';
  const W=rcpWhere(R);
  h+='<div class="rwh"><div class="tt-h">배우는 곳</div>'+(W.length?W.map(w=>'<div class="rw1"><span class="k">'+esc(w[0])+'</span><span>'+esc(w[1])+(w[2]?'<small>'+esc(w[2])+'</small>':'')+'</span></div>').join(''):'<div class="sub">배우는 곳 정보가 아직 없어요.</div>')+'</div>';
  return h+'<div class="sub">'+note+'</div></div>'}
/* ===== 🖱️ PC: 아이템 아이콘에 마우스를 올리면 와우 툴팁처럼 전체 능력치 ===== */
const TIP_BASE=['str','agi','sta','int','spi'];
function itemTipHtml(c,it,slot){const st=it.st||{};const QC={p:'qp',c:'qc',u:'qu',r:'qr',e:'qe',l:'ql'}[it.q]||'qc';
  const eqd=slot&&c.eq&&c.eq[slot]===it.id;const cur=slot&&!eqd?eqIt(c,slot):null;
  let h='<div class="tt-n '+QC+'">'+esc(it.nm)+'</div>'+(eqd?'<div class="tt-eq">지금 끼고 있어요</div>':'');
  h+='<div class="tt-m"><span>'+esc(SL_KO[it.sl]||it.sl||'')+'</span><span>'+esc(CS_KO[it.cs]&&!['4.0',''].includes(it.cs)?CS_KO[it.cs]:'')+'</span></div>';
  if(st.dps)h+='<div class="tt-l">초당 공격력 '+st.dps.toFixed(1)+'</div>';
  /* 게임 툴팁처럼 방어도 전체(bar). 없으면 예전 값(방패·추가 방어도), 그것도 없으면 어림(bare) */if(st.bar||st.armor)h+='<div class="tt-l">방어도 '+Math.round(st.bar||st.armor)+'</div>';else if(st.bare)h+='<div class="tt-l">방어도 약 '+Math.round(st.bare)+' (어림)</div>';
  TIP_BASE.forEach(k=>{if(st[k])h+='<div class="tt-l">'+(st[k]>0?'+':'')+Math.round(st[k])+' '+STAT_KO[k]+'</div>'});
  Object.keys(st).filter(k=>!TIP_BASE.includes(k)&&k!=='dps'&&k!=='armor'&&STAT_KO[k]&&!SHDUP(k,st)).forEach(k=>{h+='<div class="tt-g">착용 효과: '+STAT_KO[k].replace(/ %$/,'')+' '+(/%$/.test(STAT_KO[k])?st[k]+'%':'+'+Math.round(st[k]))+'</div>'});
  if(fstOf(it))h+='<div class="tt-lv">능력치는 forg 자료예요 · 게임 툴팁엔 아직 방어도만 보여요</div>';
  if(it.eff){const L=effLines(it);h+=L.length?L.map(x=>'<div class="tt-g">'+esc(x)+'</div>').join('')+'<div class="tt-lv">위 효과는 점수에 안 들어가요</div>':'<div class="tt-g">착용 효과: 특수 효과 있음 (게임 툴팁 확인)</div>'}
  h+='<div class="tt-lv">'+(it.nr?'착용 레벨 제한 없음'+(it.ob>1?' · '+it.ob+'레벨쯤 얻음':''):it.lv>1?'최소 레벨 '+it.lv+(it.est?'?':''):'')+'</div>';
  if(cur){const d=diffHtml(it,cur,c);h+='<div class="tt-cmp"><div class="tt-ch">지금 낀 것과 비교 <small>'+esc(cur.nm)+'</small></div>'+(d||'<span class="dif">달라지는 능력치 없음</span>')+'</div>'}
  else if(slot&&!c.eq?.[slot])h+='<div class="tt-cmp"><div class="tt-ch">이 칸은 비어 있어요</div></div>';
  if(eqd){const b=bestFor(c,slot,c.lv,ui.ifil||'ok')[0];if(b&&b.it&&b.it.id!==it.id)h+='<div class="tt-cmp"><div class="tt-ch">추천으로 바꾸면 <small>'+esc(b.it.nm)+'</small></div>'+(diffHtml(b.it,it,c)||'')+'</div>'}
  h+='<div class="tt-src">얻는 곳: '+esc(srcTxt(it,3))+'</div>';
  return h}
/* 퀘스트 툴팁: 할 일 · 받는 곳/반납 · 경험치 · 보상 · 연계 */
function questTipHtml(c,id){const q=QDB&&QDB.get(id);const d=QD.get(id)||{};if(!q&&!d.g)return '';const nm=q?q.n:(d.nm||'');const L=c.lv;
  let h='<div class="tt-n qe2">'+esc(nm)+'</div><div class="tt-m"><span>'+(q?'권장 '+q.lv+' · '+mTxt(q):'')+'</span><span>'+esc(q?q.z:'')+'</span></div>';
  const o=(q&&q.o)||d.obj||'';if(o)h+='<div class="tt-o">'+esc(o.length>140?o.slice(0,139)+'…':o)+'</div>';
  const T=tasksOf(d,(q&&q.o)||d.obj||'').filter(t=>t.nm);if(T.length)h+=T.slice(0,4).map(t=>'<div class="tt-l">· '+esc(t.nm)+(t.cnt?' '+t.cnt+(t.type==='처치'?'마리':'개'):'')+(t.type?' <small>'+esc(T_KO[t.type]||t.type)+'</small>':'')+'</div>').join('');
  if(q&&q.g)h+='<div class="tt-gv"><span class="k">받기</span>'+esc(q.g[0])+' <small>'+esc(ZKO[q.g[1]]||q.g[1]||'')+'</small></div>';
  if(q&&q.r)h+='<div class="tt-gv"><span class="k r">반납</span>'+esc(q.r[0])+' <small>'+esc(ZKO[q.r[1]]||q.r[1]||'')+'</small></div>';
  const rw=RWD.get(id)||{};if(rw.xp){const x=qxpAt(q||{id,lv:L},L);h+='<div class="tt-xp">경험치 '+x.toLocaleString()+(xpPct(x,L)?' <small>(레벨의 '+xpPct(x,L)+'%)</small>':'')+'</div>'}
  if(rw.ch&&rw.ch.length)h+='<div class="tt-ch">보상 하나 고르기</div>'+rw.ch.slice(0,5).map(r=>'<div class="tt-rw q'+(r[3]||'c')+'">'+esc(r[1])+'</div>').join('');
  const ch=typeof chainOf==='function'?chainOf(id):null;if(ch&&ch.length>1){const i=ch.findIndex(r=>r[6]===id);h+='<div class="tt-src">연계 퀘스트 '+(i+1)+'/'+ch.length+'단계</div>'}
  return h}
(()=>{if(!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches))return;let tip=null,cur=null;
  const hide=()=>{if(tip)tip.style.display='none';cur=null};
  document.addEventListener('mouseover',e=>{const el=e.target.closest&&(e.target.closest('[data-tip]')||e.target.closest('[data-a=qopen],[data-qtip]'));if(!el){if(cur)hide();return}if(el===cur)return;const c=me();if(!c){hide();return}
    let html='';if(el.dataset.tip){const it=IT.get(+el.dataset.tip);if(!it){hide();return}const slot=el.dataset.ts||((el.closest('[data-k*=":"]')||{dataset:{}}).dataset.k||'').split(':')[0]||'';html=itemTipHtml(c,it,SLOT_KO[slot]?slot:'')}
    else{html=questTipHtml(c,+(el.dataset.qtip||el.dataset.k));if(!html){hide();return}}
    cur=el;if(!tip){tip=document.createElement('div');tip.className='ttip';document.body.appendChild(tip)}
    tip.innerHTML=html;tip.style.display='block';
    const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=r.right+10,y=r.top;if(x+tw>innerWidth-8)x=r.left-tw-10;if(x<8)x=8;if(y+th>innerHeight-8)y=innerHeight-th-8;if(y<8)y=8;tip.style.left=x+'px';tip.style.top=y+'px'});
  document.addEventListener('scroll',hide,true);document.addEventListener('click',hide,true)})();
function itIcon(it,cls){return it&&(it.ic||it.icUrl)?'<span class="ic '+(cls||'')+' q-'+it.q+'" data-tip="'+it.id+'" style="background-image:url('+(it.icUrl||ICO(it.ic))+')"></span>':'<span class="ic empty '+(cls||'')+'">–</span>'}
function itName(it){return '<span class="q'+it.q+'">'+esc(it.nm)+'</span>'}
function itMeta(it){return esc([(SL_KO[it.sl]||it.sl),(CS_KO[it.cs]&&!['4.0',''].includes(it.cs)?CS_KO[it.cs]:''),((it.lv<=1||it.nr)&&it.ob>1?'착용 레벨 제한 없음 · '+it.ob+'레벨쯤 얻음':it.nr?'착용 레벨 제한 없음':(it.lv>0?'Lv '+it.lv+(it.est?'?':''):''))].filter(Boolean).join(' · '))+(it.ph==='extra'?' <span class="tag sm" title="클래식 자료로 더한 장비라 능력치가 조금 다를 수 있어요">능력치 대략</span>':'')}

function bossNo(d,boss){const i=d.bosses.findIndex(b=>b.nm===boss);return i>=0?i+1:null}
function findZoneQuest(name){for(const k of [RACE_START[(me()||{}).race]||'dwarf-gnome',...Object.keys(ROUTE)])for(const S of ROUTE[k]||[])for(const q of S.q)if(q.nm===name)return {q,S};return null}
function findDgQuestByReward(id){for(const d of DGS)for(const q of d.q)if(q.rw.includes(id))return {d,q};return null}
function infoBtn(it){return '<button class="ib" data-a="info" data-k="'+it.id+'" aria-label="어디서 얻는지 보기">ⓘ</button>'}
const isWish=(c,id)=>((c&&c.wish)||[]).includes(id);
const wishMark=(c,id)=>isWish(c,id)?'<span class="wsh">⭐</span>':'';
/* 장비 하나에 대한 버튼 묶음: ⚖ 비교 · ⭐ 찜 · ⓘ */
function itActs(c,id){const on=(c.cmp||[]).includes(id),w=isWish(c,id);return '<div class="cmpa"><button class="btn sm '+(w?'':'ghost')+'" data-a="wish" data-k="'+id+'">'+(w?'⭐ 찜함':'☆ 찜하기')+'</button><button class="btn sm ghost" data-a="cmpadd" data-k="'+id+'">'+(on?'⚖ 비교에서 빼기':'⚖ 비교에 담기')+'</button><button class="btn sm ghost" data-a="info" data-k="'+id+'">ⓘ 얻는 곳</button></div>'}
/* ===== 장비 비교: 최대 3개 나란히 (지금 착용 장비와도) ===== */
function cmpSlot(it,c){const b=bestSlot(it,c);if(b)return b.s;const S=SLOTS.find(x=>x[2].includes(it.sl));return S?S[0]:null}
function cmpW(c){const C=D_CLS[c.cls];const csp=(ui.cmpsp&&C.specs.some(x=>x.id===ui.cmpsp))?ui.cmpsp:c.spec;/* 둘째 특성 점수는 둘째 특성 페이지(tal2)로 */return {csp,w:wOf(Object.assign({},c,{spec:csp},csp!==c.spec&&dspOn(c)&&csp===c.spec2?{tal:c.tal2||null,_dsp:2,_spec1:c.spec}:{}))}}
function cmpBasis(c,csp){const C=D_CLS[c.cls];const role=ROLE[c.cls+'/'+csp]||'';const src=WSRC[c.cls+'/'+csp]||'';
  return '<div class="cmpb2"><span class="k">점수 기준</span><div class="cmpsp">'+C.specs.map(x=>{const r=ROLE[c.cls+'/'+x.id]||'';return '<button class="'+(x.id===csp?'on':'')+'" data-a="cmpsp" data-k="'+x.id+'">'+(RLEMO[r]||'')+esc(x.name)+'</button>'}).join('')+'</div>'
   +'<p class="mute cmpsrc">'+(/시뮬레이터/.test(src)?'⚔️ 딜러: <b>wowsims 포에버 시뮬레이터</b> 능력치 가치':role==='치유'?'💚 힐러: <b>치유량·지능·정신력·5초당 마나</b> 위주':role==='탱커'?'🛡️ 탱커: 방어도·체력·방어 위주':'forg 기본표')+(csp!==c.spec?' · <span class="warn">내 전문화가 아닌 기준</span>':'')+'</p></div>'}
/* 비교 표: 결론(🏆) → 점수 막대 → 능력치 줄 */
function cmpTable(c,cols,w,opt){opt=opt||{};const L=c.lv;
  const S=x=>{const sl=x.slot||cmpSlot(x.it,c);return sl?sc(x.it,sl,w,c):0};cols.forEach(x=>x.s=S(x));
  const eq=cols.find(x=>x.eq);const best=cols.slice().sort((a,b)=>b.s-a.s)[0];const mx=Math.max(1,...cols.map(x=>x.s));
  const ks=[...new Set(cols.flatMap(x=>Object.keys(x.it.st)))].filter(k=>STAT_KO[k]&&!cols.every(x=>SHDUP(k,x.it.st))).sort((a,b)=>(w[b]||0)-(w[a]||0));
  /* 결론 한 줄 */
  let verdict='';
  if(cols.length>1){const other=eq&&eq!==best?eq:cols.filter(x=>x!==best).sort((a,b)=>b.s-a.s)[0];const d=best.s-other.s;
    const why=ks.map(k=>[k,(best.it.st[k]||0)-(other.it.st[k]||0)]).filter(([k,v])=>v>0&&(w[k]||0)>0).sort((a,b)=>b[1]*(w[b[0]]||0)-a[1]*(w[a[0]]||0)).slice(0,2).map(([k,v])=>STAT_KO[k]+' +'+(k==='dps'?v.toFixed(1):Math.round(v)));
    verdict=d<.5?'<div class="cvd eq">🤝 거의 같아요 · 점수 차이 '+d.toFixed(1)+'</div>':'<div class="cvd">🏆 <b>'+esc(best.it.nm)+'</b>'+(best.eq?' (지금 착용)':'')+'이 '+(other.eq?'착용 장비':esc(other.it.nm))+'보다 <b class="good">+'+d.toFixed(1)+'점</b>'+(why.length?'<small>'+why.join(' · ')+' 덕분</small>':'')+'</div>'}
  const whyOf=x=>{const o=eq&&eq!==x?eq:null;if(!o&&eq)return '';return ks.map(k=>[k,(x.it.st[k]||0)-(o?o.it.st[k]||0:0)]).filter(([k,v])=>v>0&&(w[k]||0)>0).sort((a,b)=>b[1]*(w[b[0]]||0)-a[1]*(w[a[0]]||0)).slice(0,2).map(([k,v])=>STAT_KO[k]+' +'+(k==='dps'?v.toFixed(1):Math.round(v))).join(' · ')};
  const OPEN=ui.cmpopen;
  let h=verdict+'<div class="cbars">'+cols.map((x,ci)=>'<div class="cbar'+(x===best&&cols.length>1?' best':'')+(x.eq?' eqd':'')+(OPEN===x.it.id?' open':'')+'" data-a="cmpopen" data-k="'+x.it.id+'" role="button" aria-expanded="'+(OPEN===x.it.id)+'"><span class="cn"><span class="cno">'+(ci+1)+'</span>'+itIcon(x.it)+'<span class="ct"><b>'+itName(x.it)+'</b><small>'+(x.eq?'지금 착용':x.it.ob>c.lv?'🔒 '+x.it.ob+'레벨':(whyOf(x)||esc(SL_KO[x.it.sl]||'')))+'</small></span></span><span class="cg"><i style="width:'+Math.max(3,Math.round(x.s/mx*100))+'%"></i></span><span class="cv">'+x.s.toFixed(1)+(eq&&!x.eq?'<small class="'+(x.s-eq.s>=0?'p':'n')+'">'+(x.s-eq.s>=0?'+'+(x.s-eq.s).toFixed(1):'−'+(eq.s-x.s).toFixed(1))+'</small>':'')+'</span>'+(opt.del&&!x.eq?'<button class="cx" data-a="cmpdel" data-k="'+x.it.id+'" aria-label="비교에서 빼기">✕</button>':'<span class="cvv">'+(OPEN===x.it.id?'⌃':'⌄')+'</span>')+'</div>'+(OPEN===x.it.id?cmpDetail(c,x):'')).join('')+'</div><p class="cmph">줄을 누르면 얻는 곳·능력치가 바로 아래 펼쳐져요</p>';
  h+='<div class="cmpt" style="--n:'+cols.length+'"><div class="cr ch"><span>능력치</span>'+cols.map((x,ci)=>'<span class="cc"><i class="cno">'+(ci+1)+'</i>'+itIcon(x.it,'sm')+(x.eq?'<em class="tag gd">착용</em>':'')+'</span>').join('')+'</div>'
   +ks.map(k=>{const vs=cols.map(x=>x.it.st[k]||0);const m=Math.max(...vs);const imp=(w[k]||0)>0;return '<div class="cr'+(imp?'':' lo')+'"><span>'+STAT_KO[k]+'</span>'+vs.map(v=>'<span class="'+(v&&v===m&&cols.length>1&&vs.filter(y=>y===m).length<cols.length?'bst':'')+'">'+(v?(k==='dps'?v.toFixed(1):Math.round(v)):'–')+'</span>').join('')+'</div>'}).join('')
   +'<div class="cr"><span>종류</span>'+cols.map(x=>'<span class="sm">'+itMeta(x.it)+'</span>').join('')+'</div>'
   +'<div class="cr"><span>얻는 레벨</span>'+cols.map(x=>'<span class="'+(x.it.ob>L?'n':'')+'">'+(x.it.ob||x.it.lv)+(x.it.ob>L?' 🔒':'')+'</span>').join('')+'</div>'
   +'<div class="cr"><span></span>'+cols.map(x=>{const sl=x.slot||cmpSlot(x.it,c);return '<span>'+(x.eq?'':sl&&usable(x.it,c)?'<button class="btn sm" data-a="equip" data-k="'+sl+'" data-id="'+x.it.id+'">착용</button>':'<small class="n">못 씀</small>')+'</span>'}).join('')+'</div></div>';
  return h}
/* 비교 줄을 누르면 바로 아래: 능력치 전체 · 끼면 바뀌는 것 · 얻는 곳 · 버튼 */
function cmpDetail(c,x){const it=x.it;const sl=x.slot||cmpSlot(it,c);
  return '<div class="cdet">'+gameTip(c,it)+'<div class="cdm">'+(it.ob>c.lv?'🔒 '+it.ob+'레벨부터':'지금 낄 수 있어요')+'</div>'
   +(!x.eq&&sl&&usable(it,c)?statChange(c,sl,it,cmpW(c).w)+gcCard(c,sl,it.id):'')
   +'<div class="cdsrc">'+srcParts(c,it)+'</div>'
   +'<div class="cdb">'+(!x.eq&&sl&&usable(it,c)?'<button class="btn sm" data-a="equip" data-k="'+sl+'" data-id="'+it.id+'">착용</button>':'')+'<button class="btn sm ghost" data-a="wish" data-k="'+it.id+'">'+(isWish(c,it.id)?'⭐ 찜함':'☆ 찜하기')+'</button><button class="btn sm ghost" data-a="info" data-k="'+it.id+'">ⓘ 템 정보</button></div></div>'}
function wishView(c){const ids=(c.wish||[]).filter(id=>IT.get(id));const L=c.lv;
  let h='<div class="card wishc"><h3>⭐ 찜한 장비 <small class="mute">'+ids.length+'</small></h3>';
  if(!ids.length)return h+'<p class="note">장비를 누르면 나오는 창에서 <b>☆ 찜하기</b>를 누르면 여기 모여요. 던전 템 목록에도 ⭐로 표시돼요.</p></div>';
  const rows=ids.map(id=>{const it=IT.get(id);const b=usable(it,c)?bestSlot(it,c):null;return {it,b}}).sort((a,b)=>(a.it.ob||a.it.lv)-(b.it.ob||b.it.lv));
  h+=rows.map(({it,b})=>{const lock=(it.ob||it.lv)>L;const eqd=b&&eqIt(c,b.s)&&eqIt(c,b.s).id===it.id;return '<div class="row tap wrow" data-a="'+(b?'cmpq':'info')+'" data-k="'+(b?b.s+':'+it.id:it.id)+'">'+itIcon(it)+'<span class="m"><span class="nm">'+itName(it)+(eqd?' <span class="tag gd">착용 중</span>':'')+'</span><span class="sub">'+esc(SL_KO[it.sl]||'')+' · '+(lock?'🔒 '+(it.ob||it.lv)+'레벨부터':'지금 낄 수 있어요')+'</span><span class="sub">'+esc(srcTxt(it,1))+'</span></span><span class="r">'+(b&&!eqd?gainTag(b.g,b.base,b.empty):'')+'<button class="ib" data-a="wish" data-k="'+it.id+'" aria-label="찜 빼기">✕</button></span></div>'}).join('');
  return h+'</div>'}
function cmpView(c){const {csp,w}=cmpW(c);const ids=(c.cmp||[]).filter(id=>IT.get(id));const L=c.lv;
  let h=wishView(c)+'<div class="card cmpc"><h3>⚖️ 장비 비교</h3>'+cmpBasis(c,csp);
  /* 칸 골라 후보 3개 자동으로 담기 */
  /* 칸을 한 번 누르면 「지금 장비 + 추천 3개」 바로 비교 (드롭다운 없이) */
  const SL=SLOT_ORDER().filter(s=>!offLocked(c,s));
  h+='<div class="cslh">칸을 누르면 <b>지금 장비와 추천 3개</b>를 바로 비교해요</div><div class="csl">'+SL.map(s=>{const it=eqIt(c,s);const b=bestFor(c,s,L,ui.ifil)[0];const own=c.bag&&bagAll(c).some(x=>x.ok&&x.slot===s&&x.g>.5);
    return '<button class="'+(ui.cmpslot===s&&ids.length?'on':'')+'" data-a="cmpslot" data-k="'+s+'" title="'+SLOT_KO[s]+'">'+(it?'<span class="ic q-'+it.q+'" style="background-image:url('+(it.icUrl||ICO(it.ic))+')"></span>':'<span class="ic empty">'+SLOT_KO[s].replace(/ \d/,'').slice(0,2)+'</span>')+'<small>'+SLOT_KO[s]+'</small>'+(b?'<em>+'+(b.g>=10?Math.round(b.g):b.g.toFixed(1))+'</em>':'')+(own?'<i>🎒</i>':'')+'</button>'}).join('')+'</div>'
   +'<input class="inp csr" placeholder="🔍 이름으로 찾아서 담기" value="'+esc(ui.csrch||'')+'" data-c="csrch"><div id="csres">'+cmpSearch(c)+'</div>';
  if(!ids.length)return h+'<p class="note">숫자(+12) = 그 칸에서 가장 좋은 추천이 얼마나 좋아지는지 · 🎒 = 내 가방·은행에 더 좋은 템이 있어요</p></div>';
  const its=ids.map(id=>IT.get(id));const slot=cmpSlot(its[0],c);const same=its.every(it=>cmpSlot(it,c)===slot);
  const cur=same&&slot?eqIt(c,slot):null;const cols=(cur&&!ids.includes(cur.id)?[{it:cur,eq:1,slot}]:[]).concat(its.map(it=>({it,slot:same?slot:null})));
  h+=cmpTable(c,cols,w,{del:1});
  h+='<p class="note">초록 = 가장 높음 · 흐린 줄은 내게 안 중요한 능력치 · 🔒 = 아직 레벨이 모자라요'+(same?'':' · 서로 다른 부위라 착용 장비는 빼고 견줘요')+'</p><button class="btn ghost sm" data-a="cmpclr">비교 비우기</button></div>';
  return h}
/* 추천 장비를 누르면 바로 「지금 착용 vs 이 장비」 */
function cmpSheet(c,slot,id){const it=IT.get(+id);if(!it)return '';const {csp,w}=cmpW(c);const cur=eqIt(c,slot);
  let h='<div class="sh"><h2>⚖️ '+SLOT_KO[slot]+' 비교</h2><button class="x" data-a="close">✕</button></div>'+cmpBasis(c,csp);
  const cols=(cur?[{it:cur,eq:1,slot}]:[]).concat([{it,slot}]);
  h+=cmpTable(c,cols,w);
  if(!cur)h+='<p class="note">지금 이 칸이 비어 있어요. 끼기만 해도 좋아져요.</p>';
  h+='<p class="note">끼면 내 능력치가 이렇게 바뀌어요</p>'+statChange(c,slot,it,w);
  /* 📐 실제 수치 (gearcalc.js · 2026-12-01 엑셀 2차 검증) — 기본 한 줄 */h+=gcCard(c,slot,it.id);
  h+=itActs(c,it.id);
  return h}
/* ===== 👥 친구 장비 (전투정보실) ===== */
function frList(c){return Object.keys(ARM).filter(k=>k!==c.arm&&ARM[k]&&ARM[k].gear&&CL.includes(ARM[k].cls))}
/* 친구 전문화: 전투정보실 특성 점수가 있으면 그걸로, 없으면 장비 능력치로 짐작 (바꿀 수 있음) */
function frGuess(A){const C=D_CLS[A.cls];let tsp=null;if(A.tal&&A.tal.length){tsp=impSpec({cls:A.cls,spec:''},{tl:talTreePts(C,armTalM(A))});if(tsp&&!/^feral/.test(tsp))return tsp}const t={};Object.values(A.gear).forEach(g=>{const it=armItem(g);for(const k in it.st)t[k]=(t[k]||0)+it.st[k]});
  const role=(t.heal||0)>=8?'치유':((t.def||0)+(t.dodge||0)+(t.parry||0)+(t.block||0))>=6?'탱커':((t.int||0)+(t.sp||0)+(t.shadow||0)+(t.fire||0)+(t.frost||0)+(t.arcane||0)+(t.nature||0))>((t.str||0)+(t.agi||0)+(t.ap||0))?'원거리 딜':'근접 딜';
  /* 야성 특성 드루이드는 특성만으로 곰·고양이를 못 가려서 장비 역할로 */if(tsp)return role==='탱커'?'feral-bear':'feral-cat';
  const S=C.specs.find(x=>ROLE[A.cls+'/'+x.id]===role)||C.specs.find(x=>/딜/.test(role)&&/딜/.test(ROLE[A.cls+'/'+x.id]||''))||C.specs[0];return S.id}
function frChar(k){const A=ARM[k];/* 직접 고른 친구 전문화는 캐릭터에 저장 (새로고침·연동 뒤에도) */const fs=(me()&&me().frsp)||{};const spec=(fs[k]&&D_CLS[A.cls].specs.some(s=>s.id===fs[k]))?fs[k]:frGuess(A);const eq={},eqv={};Object.values(A.gear).forEach(g=>{const s=ARM_SLOT[g.slot];if(s){const base=IT.get(g.id);armItem(g);eq[s]=g.id;if(base){const gs=armSt(g);if(varDiff(base,g.nm,gs))eqv[s]={id:g.id,nm:g.nm,st:gs}}}});
  return {cls:A.cls,spec,lv:A.level||1,race:(A.race||A.raceName)?armRace(A.race||A.raceName):A.race,eq,eqv,gmode:'heal',name:A.name,key:k}}
function eqScore(c){const w=wOf(c);const eq={};SLOTS.forEach(([sl])=>{const it=eqIt(c,sl);if(it&&!offLocked(c,sl))eq[sl]=it.id});return SLOTS.reduce((a,[sl])=>a+(offLocked(c,sl)?0:sc(eqIt(c,sl),sl,w)),0)+setScoreEq(eq,w)+hitFix(c,w)}
/* 적중 상한 구간 맞추기: wOf(c)는 지금 적중 합계 자리의 배수(상한 1% 앞 0.6 · 넘으면 0.15)를 모든 적중에 곱함 — 템 하나를 고를 땐 「다음 1%의 값」이라 맞지만,
   세트 전체 점수(eqScore)에선 상한 아래 적중까지 같이 깎여 적중을 더 끼면 점수가 떨어졌음 (BiS QA 2026-11-25: 분노 전사 손목 +1% 적중 → 전체 −46, 무기 전사 머리 렌드의 눈 −42 → 「채우기」가 적중 템을 피함).
   전체 점수에선 적중을 구간마다 그 구간 배수로 셈(0.05%씩 더함): 기본 적중(종족·특성) 위에 템 적중이 올라가는 자리 */
function hitFix(c,w){const h=hitInfo(c);const fh=hitF(h,c);if(fh===1&&h.hit<h.cap-1)return 0;let I=0,Ia=0;SLOTS.forEach(([sl])=>{const it=eqIt(c,sl);const v=it?(it.st.hit||0)+(c.cls==='hunter'?it.st.rhit||0:0):0;Ia+=v;if(!offLocked(c,sl))I+=v});if(!(I>0)||!(fh>0))return 0;
  const wh=((w.hit||0)+(w.shit||0))/fh;const B=h.hit-Ia;let E=0;const d=.05;for(let x=B;x<B+I-1e-9;x+=d){const st=Math.min(d,B+I-x);E+=st*hitF(Object.assign({},h,{hit:x+st/2}),c)}return wh*(E-fh*I)}
function frScore(fc){const w=wOf(fc);return Object.entries(fc.eq).reduce((a,[s,id])=>a+sc(IT.get(id),s,w),0)+setScoreEq(fc.eq,w)}
function frView(c){const ks=frList(c);if(!ARM_OK)return '<p class="note">전투정보실 자료를 불러오는 중…</p>';
  if(!ks.length)return '<div class="card"><p class="note">전투정보실에 등록된 친구가 없어요. data/armory/chars.txt에 이름을 넣으면 20분마다 불러와요.</p></div>';
  ui.fropen=ui.fropen||{};const mw=wOf(c);
  let h='<div class="card frme">'+clsIcon(c.cls)+'<span class="m"><b>나 ('+esc(c.name||CINFO[c.cls][0])+')</b><span>'+c.lv+' · '+esc((specOf(c)||{}).name||'')+' '+esc(CINFO[c.cls][0])+'</span></span><span class="frs"><b>'+Math.round(eqScore(c))+'</b><small>장비 점수</small></span></div>';
  h+='<p class="note">전투정보실에 있는 친구 '+ks.length+'명 · 점수는 각자 직업·전문화 기준이라 같은 직업·전문화끼리 견줘야 정확해요 · 전투정보실은 로그아웃할 때 바뀌어요</p>';
  h+=ks.map(k=>{const A=ARM[k];const fc=frChar(k);const C=D_CLS[fc.cls];const sp=C.specs.find(x=>x.id===fc.spec);const role=ROLE[fc.cls+'/'+fc.spec]||'';
    const U=upgrades(fc,fc.lv,'ok');const tot=frScore(fc);const op=!!ui.fropen[k];
    /* 내가 끼면 좋은 친구 템 */
    const mine=Object.entries(fc.eq).map(([s,id])=>{const it=IT.get(id);if(!it||!usable(it,c))return null;const b=bestSlot(it,c);return b&&b.g>.5?{it,b}:null}).filter(Boolean).sort((a,b)=>b.b.g-a.b.g);
    let r='<div class="card frc'+(op?' open':'')+'"><button class="frh" data-a="fro" data-k="'+esc(k)+'">'+clsIcon(fc.cls)+'<span class="m"><b style="color:'+CINFO[fc.cls][1]+'">'+esc(A.name||k)+'</b><span>'+fc.lv+' · '+esc(sp?sp.name:'')+' '+esc(CINFO[fc.cls][0])+' '+(RLEMO[role]||'')+(A.checked?' · '+armAgo(A.checked):'')+'</span></span>'
      +'<span class="frs"><b>'+Math.round(tot)+'</b><small>장비 점수</small></span>'+(U.length?'<span class="tbg" title="바꾸면 좋은 칸">'+U.length+'</span>':'<span class="tok">✓</span>')+'<span class="cv">'+(op?'⌃':'⌄')+'</span></button>';
    if(op){r+='<div class="cmpsp frsp">'+C.specs.map(x=>'<button class="'+(x.id===fc.spec?'on':'')+'" data-a="frsp" data-k="'+esc(k)+'|'+x.id+'">'+(RLEMO[ROLE[fc.cls+'/'+x.id]]||'')+esc(x.name)+'</button>').join('')+'</div>';
      r+='<h4>⬆️ '+esc(A.name)+'님이 바꾸면 좋은 칸 '+(U.length?U.length+'개':'')+'</h4>'+(U.length?U.slice(0,ui.frmore===k?20:4).map(x=>{const cur=eqIt(fc,x.slot);return '<div class="frr"><span class="sl">'+SLOT_KO[x.slot]+'</span><span class="m"><span class="fo">'+(cur?esc(cur.nm):'비어 있음')+' →</span><b>'+itName(x.it)+'</b><small>'+esc(srcTxt(x.it,1))+'</small></span>'+gainTag(x.g,x.base,!cur)+'</div>'}).join('')+(U.length>4&&ui.frmore!==k?'<button class="btn ghost sm" data-a="frmore" data-k="'+esc(k)+'">'+(U.length-4)+'개 더</button>':''):'<p class="note">지금 레벨에서 바꿀 게 없어요 👍</p>');
      r+='<h4>🎁 내가 끼면 좋은 '+esc(A.name)+'님 템</h4>'+(mine.length?mine.slice(0,3).map(x=>'<div class="frr tap" data-a="cmpq" data-k="'+x.b.s+':'+x.it.id+'"><span class="sl">'+SLOT_KO[x.b.s]+'</span><span class="m"><b>'+itName(x.it)+'</b><small>나한테 '+(eqIt(c,x.b.s)?esc(eqIt(c,x.b.s).nm)+'보다':'빈 칸에')+'</small></span>'+gainTag(x.b.g,x.b.base,x.b.empty)+'</div>').join(''):'<p class="note">'+esc(A.name)+'님 템 중 나한테 더 좋은 건 없어요.</p>');
      r+='<div class="cmpa"><button class="btn sm" data-a="frcopy" data-k="'+esc(k)+'">📋 추천 목록 복사</button></div>'}
    return r+'</div>'}).join('');
  return h}
function frText(k){const A=ARM[k];const fc=frChar(k);const U=upgrades(fc,fc.lv,'ok').slice(0,6);const sp=D_CLS[fc.cls].specs.find(x=>x.id===fc.spec);
  return '['+A.name+' '+fc.lv+' '+(sp?sp.name:'')+' '+CINFO[fc.cls][0]+'] 바꾸면 좋은 장비\n'+(U.length?U.map(x=>'· '+SLOT_KO[x.slot]+': '+x.it.nm+' (+'+(x.g>=10?Math.round(x.g):x.g.toFixed(1))+'점) — '+srcTxt(x.it,1)).join('\n'):'· 지금은 없어요')+'\n— 와포 도우미'}
function cmpSearch(c){const q=(ui.csrch||'').replace(/\s+/g,'');if(q.length<1)return '';const L=ITEMS.filter(it=>it.nm.replace(/\s+/g,'').includes(q)).sort((a,b)=>(usable(b,c)?1:0)-(usable(a,c)?1:0)||b.lv-a.lv).slice(0,8);
  return L.length?'<div class="csl">'+L.map(it=>'<div class="row">'+itIcon(it)+'<span class="m"><span class="nm">'+itName(it)+'</span><span class="sub">'+itMeta(it)+(usable(it,c)?'':' · <span style="color:var(--bad)">못 씀</span>')+'</span></span><button class="btn sm'+(((c.cmp||[]).includes(it.id))?' ghost':'')+'" data-a="cmpadd" data-k="'+it.id+'">'+(((c.cmp||[]).includes(it.id))?'담음':'담기')+'</button></div>').join('')+'</div>':'<p class="note">찾는 장비가 없어요.</p>'}
/* ===== 세트 장비 (wowf.io 툴팁의 세트 정보) ===== */
let _SETS=null;function setsIdx(){if(_SETS)return _SETS;const byNm={};ITEMS.forEach(it=>{(byNm[it.nm]=byNm[it.nm]||[]).push(it)});const S=[];const of={};
  const ofn={};(typeof D_SETS!=='undefined'?D_SETS:[]).forEach(([n,parts,bon,tot])=>{const ps=parts.map(pn=>{const a=byNm[pn]||[];return a.sort((x,y)=>y.lv-x.lv)[0]||null});if(!ps.some(Boolean))return;const o={n,parts,ps,bon,tot,N:Math.max(tot||0,parts.length)/* 게임 툴팁 (0/N) — 부위 이름이 N개보다 적은 세트(숲지기 등)도 6 */};S.push(o);ps.forEach(it=>{if(it)of[it.id]=o});parts.forEach(pn=>{ofn[pn]=o})});
  _SETS={S,of,ofn,byNm};return _SETS}
/* 세트 효과 점수: 낀 부위 수(부위 이름 기준, 같은 이름은 하나)만큼 켜진 효과의 능력치(build.py _setst가 효과 글에서 읽음)에 가중치를 곱해 더함.
   기술 강화·발동·몹 종류·저항 효과는 능력치가 없어 점수 밖. 칸 하나를 바꿀 때는 「그 칸에 이 템」과 「그 칸 비움」의 세트 점수 차를 그 템 점수에 더함 */
const setOfIt=it=>it&&setsIdx().ofn[it.nm]||null;
/* 능력치로 못 읽은 세트 효과 중 늘 쓸모 있는 것만 어림 (사용자 결정 2026-11-27 · 「≈」로 표시)
   · 공격·시전 속도 N% → 물리: 치명타 1%와 같게 · 주문 딜: 주문 치명타 1%의 두 배(주문 치명타는 1.5배라 1% ≈ 피해 0.5%) · 치유: 주문 치명타와 같게
   · 주문 시전 시 p% 확률로 마나 M 회복 → 2.5초에 한 번 시전으로 보고 5초당 마나 p×M×2
   몹 종류·저항·기술 하나 강화·확률 모르는 발동·방어 발동은 그대로 점수 밖 */
function setEst(t){let m=String(t||'').match(/공격 속도와 시전 속도가 ([\d.]+)%/);if(m)return {haste:+m[1]};m=String(t||'').match(/주문 시전 시 ([\d.]+)%의 확률로 (\d+)의 마나를 회복/);if(m)return {mp5:Math.round(+m[1]*+m[2]*2/10)/10};return null}
const hasteW=w=>w.crit?w.crit:w.heal&&!w.sp?(w.scrit||0):2*(w.scrit||0);
const setBonSt=b=>b[2]&&Object.keys(b[2]).length?b[2]:setEst(b[1]);
function setBonV(b,w){const st=setBonSt(b);if(!st)return 0;const o=Object.assign({},st);let v=0;if(o.haste){v+=o.haste*hasteW(w);delete o.haste}return v+(Object.keys(o).length?sc({st:normST(o),sl:'',cs:''},'',w):0)}
function setScoreEq(eq,w){const cnt=new Map();for(const id of Object.values(eq||{})){const it=IT.get(+id);const o=setOfIt(it);if(!o)continue;if(!cnt.has(o))cnt.set(o,new Set());cnt.get(o).add(it.nm)}
  let s=0;cnt.forEach((nms,o)=>{for(const b of o.bon)if(nms.size>=b[0])s+=setBonV(b,w)});return s}
/* 🧩 세트로 맞추면 (사용자 요청 2026-11-27 「기원셋·야성셋은 왜 없지」): 지금 장비(빈 칸은 「추천으로 빈 칸 채우기」 결과) 기준으로
   세트 조각을 손해 적은 순으로 끼워 2·3·4…조각일 때 전체 점수(세트 효과 포함) 차이. 장인 등급처럼 하나만 끼는 묶음은 「지금은 1개만」 */
let _scm={k:'',v:null};function setCmpRows(c){const ck=[c.id,c.lv,c.cls,c.spec,c.race,ui.ifil||'ok',JSON.stringify(c.eq||{}),(c.profs||[]).join(),c.hitT||'',JSON.stringify(c.tal&&c.tal.r||''),Object.keys(c.bag||{}).join(),Object.keys(c.bank||{}).join()].join('|');if(_scm.k===ck)return _scm.v;_scm={k:ck,v:setCmpRows0(c)};return _scm.v}
function setCmpRows0(c){const L=c.lv||60;const w=wOf(c);const base=Object.assign({},c.eq||{});try{(fillPlan(c,true)||[]).forEach(([s,id])=>{if(!base[s])base[s]=id})}catch(e){}
  const tot=eq=>eqScore(Object.assign({},c,{eq}));const b0=tot(base);const M=ui.ifil||'ok';const R=[];
  /* 부위 이름마다 번호: 지금 장비(빈 칸 채운 것 포함)·가방·은행에 같은 이름 번호가 있으면 그 번호 — 예전엔 늘 세트 자료 번호(고전 번호)라 포에버 번호를 끼고 있으면 그 칸을 「바꾸는」 계산이 섞여 숫자가 달라졌음 */
  const {byNm}=setsIdx();const bIds=Object.values(base).map(Number);const okI=it=>usable(it,c)&&(it.lv||1)<=L&&!clothNo(c,it);
  const mine=it=>{if(bIds.includes(it.id))return it;const a=(byNm[it.nm]||[]).filter(x=>x.id!==it.id&&okI(x)&&(bIds.includes(x.id)||ownedOf(c,x.id)));return a.find(x=>bIds.includes(x.id))||(ownedOf(c,it.id)?it:a[0])||it};
  for(const o of setsIdx().S){const ps=[...new Map(o.ps.filter(Boolean).map(mine).filter(okI).map(it=>[it.nm,it])).values()];if(ps.length<2)continue;
    const th=[...new Set(o.bon.map(b=>b[0]))].filter(n=>n>=2&&n<=ps.length).sort((a,b)=>a-b);if(!th.length)continue;
    const opt=ps.map(it=>{const A=[];for(const [s] of SLOTS){if(!fits(it,s,c,L))continue;A.push({s,d:tot(Object.assign({},base,{[s]:it.id}))-b0})}A.sort((a,b)=>b.d-a.d);return A.length?{it,A}:null}).filter(Boolean).sort((a,b)=>b.A[0].d-a.A[0].d);
    const pick=k=>{const used=new Set(),r=[];for(const x of opt){if(r.length>=k)break;const a=x.A.find(y=>!used.has(y.s));if(!a)continue;used.add(a.s);r.push({it:x.it,s:a.s})}return r};
    const K=th.map(k=>{const r=pick(k);if(r.length<k)return null;const e=Object.assign({},base);r.forEach(x=>{e[x.s]=x.it.id});const ug={};r.forEach(x=>{const g=typeof D_UNIQ!=='undefined'&&D_UNIQ[x.it.id];if(g)ug[g]=(ug[g]||0)+1});
      return {k,d:tot(e)-b0,r,lim:Object.values(ug).some(n=>n>1),out:r.some(x=>!srcOk(x.it,M,c)&&!ownedOf(c,x.it.id))}}).filter(Boolean);if(!K.length)continue;
    const kinds=[...new Set(ps.map(it=>({sure:'퀘스트·던전',raid:'레이드',pvp:'PvP',ah:'제작·경매장',ev:'행사',world:'월드 드랍',soon:'나올 던전'})[srcKind(it,c)]||'얻는 곳 미공개'))];
    const ok=K.filter(x=>!x.lim);R.push({o,ps,K,kinds,best:(ok.length?ok:K).reduce((a,b)=>b.d>a.d?b:a)})}
  return R.sort((a,b)=>b.best.d-a.best.d)}
function setCmpCard(c){if(!ui.setcmp)return '<details class="card fold setcmp" data-tg="setcmp"><summary>🧩 세트로 맞추면 <small class="mute">눌러서 비교</small></summary></details>';
  const R=setCmpRows(c);const f=x=>(x>=0?'+':'−')+Math.abs(x).toFixed(x>-10&&x<10?1:0);const ud=d=>d>.05?'up':d<-.05?'dn':'eq';
  const row=x=>{const o=x.o;const fx=o.bon.map(b=>{const st=b[2]&&Object.keys(b[2]).length;const es=!st&&setEst(b[1]);return '<span class="'+(st?'on':es?'es':'no')+'"><b>'+b[0]+'</b> '+esc(String(b[1]).replace(/합니다\.?$|됩니다\.?$/,'').slice(0,46))+(es?' <i>≈</i>':'')+'</span>'}).join('');
    return '<div class="scr"><div class="scn"><b>'+esc(o.n)+'</b><small class="mute">'+x.ps.length+'조각 · '+esc(x.kinds.join('·'))+'</small><span class="scd '+ud(x.best.d)+'">'+x.best.k+'조각 '+f(x.best.d)+(x.best.lim?' <small>지금은 1개만</small>':x.best.out?' <small>필터 밖</small>':'')+'</span></div>'
      +'<div class="sck">'+x.K.map(k=>'<span class="'+ud(k.d)+(k.lim?' lim':'')+'" title="'+esc(k.r.map(y=>SLOT_KO[y.s]+' '+y.it.nm).join(' · '))+'">'+k.k+'조각 <b>'+f(k.d)+'</b>'+(k.lim?' <small>지금은 1개만</small>':k.out?' <small>필터 밖</small>':'')+'</span>').join('')+'</div>'
      +'<div class="scp"><small class="mute">손해 적은 순: '+x.best.r.map(y=>SLOT_KO[y.s]).join('·')+'</small></div><div class="scf">'+fx+'</div></div>'};
  return '<details class="card fold setcmp" open data-tg="setcmp" data-full="1"><summary>🧩 세트로 맞추면 <small class="mute">'+(R.length?R.length+'세트 · 지금 장비와 비교':'비교할 세트 없음')+'</small></summary>'
    +'<p class="note">지금 장비(빈 칸은 추천으로 채운 것)에서 세트 조각을 손해 적은 순으로 끼웠을 때 <b>전체 점수 차이</b>예요. 세트 효과 점수 포함 · <i>≈</i> 어림 · 흐린 효과는 점수 밖.</p>'
    +(R.length?R.slice(0,6).map(row).join('')+(R.length>6?'<details class="scmore"><summary>세트 '+(R.length-6)+'개 더</summary>'+R.slice(6).map(row).join('')+'</details>':''):'<p class="note">이 직업·레벨에 낄 수 있는 세트 조각이 2개 넘는 세트가 없어요.</p>')+'</details>'}
function setGain(c,it,slot,w){if(!c||!setOfIt(it))return 0;const e0=Object.assign({},c.eq||{});delete e0[slot];const e1=Object.assign({},e0,{[slot]:it.id});return setScoreEq(e1,w)-setScoreEq(e0,w)}
const setOf=id=>setsIdx().of[id]||null;
/* 부위 이름으로 셈(세트 점수 setScoreEq와 같은 기준): 포에버 번호(226832 등)와 고전 번호(22002)가 같은 이름이라, 예전엔 게임에서 가져온 포에버 번호 조각을 0조각으로 셌음 */
const ownSet=(c,it)=>!!it&&[...Object.values(c.eq||{}),...Object.keys(c.bag||{}).filter(k=>c.bag[k]),...Object.keys(c.bank||{}).filter(k=>c.bank[k])].some(id=>id&&(+id===it.id||(IT.get(+id)||{}).nm===it.nm));
function setHtml(c,o,full){const have=o.ps.filter(it=>ownSet(c,it)).length;const N=o.N;
  let h='<div class="setc"><div class="seth"><b>🧩 '+esc(o.n)+'</b><em>'+have+'/'+N+'</em></div><div class="setp">'+o.parts.map((pn,i)=>{const it=o.ps[i];const own=ownSet(c,it);return it?'<button class="setpi'+(own?' own':'')+'" data-a="info" data-k="'+it.id+'">'+(own?'✓ ':'')+esc(pn)+'</button>':'<span class="setpi">'+esc(pn)+'</span>'}).join('')+'</div>';
  if(full||have)h+='<div class="setb">'+o.bon.map(([n,t,st])=>'<p class="'+(have>=n?'on':'')+'"><b>('+n+')</b> '+esc(t)+(st&&Object.keys(st).length?' <small>· 점수에 넣음</small>':'')+'</p>').join('')+'</div>';
  return h+'</div>'}
function setCard(c){const {S}=setsIdx();const mine=S.filter(o=>o.ps.some(it=>ownSet(c,it)));if(!mine.length)return '';
  return '<div class="card"><h3>🧩 세트 장비 <small class="mute">'+mine.length+'세트 모으는 중</small></h3>'+mine.map(o=>setHtml(c,o)).join('')+'</div>'}
/* 미리보기: 세트 장비는 접어 두고 제목 줄에 모은 개수만 */
function setFold(c){const {S}=setsIdx();const mine=S.filter(o=>o.ps.some(it=>ownSet(c,it)));if(!mine.length)return '';
  return '<details class="card fold setf"'+(ui.setf?' open':'')+' data-tg="setf"><summary>🧩 세트 장비 <small class="mute">'+mine.map(o=>o.ps.filter(it=>ownSet(c,it)).length+'/'+o.N).join(' · ')+'</small></summary>'+mine.map(o=>setHtml(c,o)).join('')+'</details>'}
/* 「어디서 얻나요」 칸 (템 정보 창·비교 펼치기에서 같이 씀) */
/* 장인 등급 제작 세트(숲지기 등): 게임 툴팁에 능력치가 없어 forg 값으로 점수를 냄 (build.py D_FST) */
const fstOf=it=>!!it&&typeof D_FST!=='undefined'&&D_FST.includes(it.id);
function srcParts(c,it){let h=fstOf(it)?'<p class="note">📋 능력치는 forg 자료로 셈했어요 — 게임 툴팁엔 아직 방어도만 보여요. 「장인 등급」은 지금 하나만 낄 수 있어요.</p>':'';
  const parts=[];const seen=new Set();
  const dq=findDgQuestByReward(it.id);
  if(dq){seen.add('dq');const q=dq.q,d=dq.d;parts.push('<div class="src"><b>📜 던전 퀘스트 보상</b><div class="nm">「'+esc(q.nm)+'」 <span class="lvb '+lvCls(q.lv,c.lv)+'">'+q.lv+'</span></div><div class="obj">'+esc(q.obj)+'</div><div class="sub">'+esc(startTxt(q.start))+' · '+q.min+'레벨부터'+(q.pre?' · 앞 퀘스트 먼저':'')+'</div><div class="sub">던전: '+esc(d.ko)+' ('+esc(d.loc)+' · 권장 '+d.lo+'–'+d.hi+')'+(q.boss.length?' · 목표: '+q.boss.map(x=>esc(x.replace(/^(\d+) /,'$1번 '))).join(', '):'')+'</div>'+(()=>{const t0=((QD.get(q.id)||{}).t||[]).find(t=>t&&t[2]);const w=qWhere(q.id,t0?t0[1]:'',t0?t0[2]:'');return w?'<div class="sub">📍 할 일 위치: '+esc(w)+'</div>':''})()+(q.choose&&q.rw.length>1?'<div class="sub">보상 '+q.rw.length+'개 중 하나를 골라요</div>':'')+'<div class="bkb"><button class="btn sm" data-a="qopen" data-k="'+q.id+'">퀘스트·위치 보기</button><button class="btn sm ghost" data-a="dgo" data-k="'+d.slug+'">던전 보기</button></div></div>')}
  for(const i of it.src){const s=SRC[i];if(!s)continue;{const dk='s'+s.k+'~'+s.label;if(seen.has(dk))continue;seen.add(dk)}/* 같은 출처 글 두 줄(평판 보상 8·9 → 상인)은 한 번만 */
    if(s.k===0){const d=DG[s.dg];const n=d?bossNo(d,s.boss):null;parts.push('<div class="src"><b>🏰 던전 보스 드랍</b><div class="nm">'+esc(d?d.ko:s.dn)+(n?' · '+n+'번째 보스':'')+' 「'+esc(s.boss)+'」</div>'+(d?'<div class="sub">'+esc(d.loc)+' · 권장 레벨 '+d.lo+'–'+d.hi+(d.bosses.length?' · 보스 '+d.bosses.length+'마리'+(n?' 중 '+n+'번째':''):'')+'</div><button class="btn sm" data-a="dgo" data-k="'+d.slug+'">던전 보기</button>':'')+'</div>')}
    else if(s.k===1){if(dq&&srcQid(s)===dq.q.id)continue;const m=s.qn.match(/^(.+?) · 퀘스트 보상$/);if(m){if(seen.has('dq'))continue;const d=DGS.find(x=>x.ko===m[1]);parts.push('<div class="src"><b>📜 던전 퀘스트 보상</b><div class="nm">'+esc(m[1])+' 퀘스트 중 하나</div>'+(d?'<button class="btn sm" data-a="dgo" data-k="'+d.slug+'">던전 퀘스트 보기</button>':'')+'</div>');continue}
      /* 퀘스트 번호로 먼저 찾음: 예전엔 이름으로만 찾아 같은 이름 연계(알살락스의 탑 4단계 등 48곳)의 첫 단계가 열리고 레벨·할 일도 첫 단계 것이 나왔음 */
      const qi0=srcQid(s);const f=(qi0&&questById(qi0))||(!qi0||!QDB||!QDB.get(qi0)?findZoneQuest(s.qn):null);
      /* 이 캐릭터가 이미 했거나 못 받는 퀘스트면 표시 (추천에서 빠지는 이유) */const qSt=id=>{if(!id)return '';const X=QDB&&QDB.get(id);if(X&&mqDone(c,X)||(c.mq||{})[id]||(c.dq||{})[id])return ' · ✅ 했어요';return qGone(c,id)?' · 🚫 이 캐릭터는 못 받아요':''};
      const rpL=s.rp?'<div class="sub rpn">🏅 끝내려면 <b>'+esc(s.rp[0])+' '+repNm(s.rp[1])+'</b> 이상 평판'+(()=>{const r=(c.rep||[]).find(x=>x.nm===s.rp[0]);return r?(r.st>=s.rp[1]?' · ✅ 지금 '+repNm(r.st):' · 지금 '+repNm(r.st)):' · 내 평판은 애드온으로 불러오면 맞춰 봐요'})()+'</div>':'';
      if(f){const q=f.q;const z=q.gz||q.sz;parts.push('<div class="src"><b>📜 퀘스트 보상</b><div class="nm">「'+esc(q.nm)+'」 <span class="lvb '+lvCls(q.lv,c.lv)+'">'+q.lv+'</span></div>'+rpL+(q.obj?'<div class="obj">'+esc(q.obj)+'</div>':'')+'<div class="sub">'+esc(z)+' '+contTag(z)+'</div><div class="sub">'+(q.gv?esc(q.gv)+(q.xy?' ('+esc(q.xy.replace(',',', '))+')':''):'아이템을 줍거나 필드에서 시작')+' · '+q.min+'레벨부터'+(q.pre?' · 앞 퀘스트 '+q.pre+'개 먼저':'')+(q.ch?' · 연계 '+q.ch+'개 이어짐':'')+qSt(q.id)+'</div><div class="bkb">'+(q.id?'<button class="btn sm" data-a="qopen" data-k="'+q.id+'">퀘스트·위치 보기</button>':'')+'<button class="btn sm ghost" data-a="goz" data-k="'+esc(z)+'">이 지역 퀘스트</button></div></div>')}
      else if(QDB&&QDB.get(srcQid(s))){const X=QDB.get(srcQid(s));parts.push('<div class="src"><b>📜 퀘스트 보상</b><div class="nm">「'+esc(X.n)+'」 <span class="lvb '+lvCls(X.lv,c.lv)+'">'+(X.lv||'?')+'</span></div>'+rpL+'<div class="sub">'+(X.g&&X.g[0]?'받는 곳 '+esc(X.g[0])+(X.g[1]?' ('+esc(ZKO[X.g[1]]||X.g[1])+')':'')+(X.z&&X.g[1]&&(ZKO[X.g[1]]||X.g[1])!==X.z?' · 하는 곳 '+esc(X.z):''):esc(X.z||''))+' · '+mTxt(X)+qSt(X.id)+'</div><div class="bkb"><button class="btn sm" data-a="qopen" data-k="'+X.id+'">퀘스트·위치 보기</button>'+(X.z?'<button class="btn sm ghost" data-a="goz" data-k="'+esc(X.z)+'">이 지역 퀘스트</button>':'')+'</div></div>')}
      else parts.push('<div class="src"><b>📜 퀘스트 보상</b><div class="nm">「'+esc(s.qn)+'」</div>'+(QDB?'':'<div class="sub">퀘스트 자료를 불러오는 중…</div>')+'<div class="sub">'+(()=>{const qi=srcQid(s);/* 이름이 영어로만 남은 출처는 대부분 호드 퀘스트이거나 포에버에 없는 퀘스트(다른 확장팩 번호) — 추천에서 빠지는 이유를 적음 */return qi&&hordeQ(qi)?'🚫 호드 퀘스트예요 — 얼라이언스는 못 받아요.':qi&&QDB?'포에버 퀘스트 자료에 없는 퀘스트예요 (지금은 못 받을 수 있어요).':'앱 자료에 없는 퀘스트예요.'})()+' <a href="https://www.wowhead.com/forever/ko/'+(srcQid(s)?'quest='+srcQid(s):esc(s.href.replace('wh:','')))+'" target="_blank" rel="noopener">와우헤드에서 보기 ↗</a></div></div>')}
    else if(s.k===3)parts.push('<div class="src"><b>⚔️ 몹 드랍</b><div class="nm">'+esc(s.label.replace('드랍 · ',''))+'</div><div class="sub">이 몹을 잡으면 낮은 확률로 나와요.</div></div>');
    else if(s.k===2)parts.push('<div class="src"><b>🎲 월드 드랍</b><div class="sub">레벨 맞는 필드 몹에게서 무작위로 나와요. 경매장에서 사는 게 빨라요.</div></div>');
    else if(s.k===4)parts.push(craftBox(c,it,s));
    else if(s.k===5)parts.push(/^평판 보상/.test(s.label)?'<div class="src"><b>🏅 평판 보상</b><div class="sub">세력 평판으로 사요'+(typeof D_IREP!=='undefined'&&D_IREP[it.id]?'':' · 필요한 세력·단계는 게임 툴팁에 있어요')+'</div></div>':'<div class="src"><b>🪙 상인 판매</b><div class="nm">'+esc(s.label.replace(/^상인 · /,''))+'</div></div>');
    else parts.push('<div class="src">'+esc(s.label)+'</div>')}
  /* 💰 경매장 시세(1시간마다 블리자드 API): 매물이 있으면 최저가·개수 · 없으면 경매장에서 구하는 템(월드 드랍·착용 시 귀속 제작)만 「없었어요」 */
  {const A=ahGet(c,it.id);const ahy=it.src.some(i=>SRC[i]&&(SRC[i].k===2||(SRC[i].k===4&&bindOf(it)!=='p')));
    if(A&&!A.none)parts.push('<div class="src ahs"><b>💰 경매장</b><div class="nm"><span>최저 '+ahG(A.u)+' · 매물 '+A.q.toLocaleString()+'개</span></div><div class="sub">'+(A.p[1]?'5번째로 싼 것 '+ahG(A.p[1])+' · ':'')+'시세 '+ahAge(A.t)+(A.nt?' · 중립 경매장':'')+'</div></div>');
    else if(A&&A.none&&ahy)parts.push('<div class="src ahs"><b>💰 경매장</b><div class="sub">'+ahAge(A.t)+' 시세에는 매물이 없었어요</div></div>')}
  {const ir=typeof D_IREP!=='undefined'&&D_IREP[it.id];if(ir){const r=(c.rep||[]).find(x=>x.nm===ir[0]);parts.unshift('<div class="src"><b>🏅 필요한 평판</b><div class="sub rpn"><b>'+esc(ir[0])+' '+repNm(ir[1])+'</b> 이상이어야 사거나 낄 수 있어요'+(r?(r.st>=ir[1]?' · ✅ 지금 '+repNm(r.st):' · 지금 '+repNm(r.st)):' · 내 평판은 애드온으로 불러오면 보여요')+'</div></div>')}}
  if(it.src.some(i=>SRC[i]&&SRC[i].ev))parts.unshift('<div class="src"><b>🎪 행사 때만</b><div class="sub">다크문 축제가 열렸을 때나 구루바시 투기장 행사 때만 받을 수 있어요. 그래서 「퀘스트+던전」 추천에선 빼고 「전체」에서 보여요.</div></div>');
  h+=parts.length?parts.join(''):'<p class="note">출처 정보가 없어요.</p>';
  return h}
/* 🆕 장비 한 마디 (초보·고수 같이 · 미리보기 먼저 2026-11-30): 껴요 / N레벨에 껴요 / 팔아요 — 점수·능력치 비교는 아래 그대로 */
function gearVerdict(c,it){if(!it||!it.sl)return null;
  for(const s in c.eq||{})if(c.eq[s]===it.id)return {k:'on',t:'지금 끼고 있어요',s:SLOT_KO[s]||''};
  const sell=why=>{const A=typeof ahGet==='function'?ahGet(c,it.id):null;const ah=A&&!A.none&&bindOf(it)!=='p';return {k:'sell',t:'팔아요',s:why+(ah?' · 경매장 최저 '+ahG(A.u):' · 상인에게')}};
  if(!usable(it,c,60))return sell('내 직업은 못 껴요');
  const b=bestSlot(it,c);
  if(b&&b.g>.01){const e=eqIt(c,b.s);const why=(SLOT_KO[b.s]||'')+' · '+(e?'「'+e.nm+'」보다 좋아요':'빈 칸');
    if(it.lv>c.lv&&!it.nr)return {k:'later',t:it.lv+'레벨에 껴요',s:why};/* 착용 레벨 제한 없는 템(nr)은 지금 낌 — 가방 탭(bagAll)과 같은 기준 */
    if(!usable(it,c))return {k:'later',t:'아직 못 껴요',s:why+' · 레벨이 더 올라야 해요'};
    return {k:'wear',t:'껴요',s:why}}
  if(typeof dspOn==='function'&&dspOn(c)){const c2=Object.assign({},c,{spec:c.spec2,tal:c.tal2||null,_dsp:2,_spec1:c.spec});const b2=bestSlot(it,c2);if(b2&&b2.g>.01&&usable(it,c))return {k:'wear2',t:'둘째 특성에 껴요',s:(SLOT_KO[b2.s]||'')}}
  return sell(b&&eqIt(c,b.s)?'지금 것이 더 좋아요':'쓸 데 없어요')}
const gvHtml=v=>v?'<div class="gvd '+v.k+'"><b>'+esc(v.t)+'</b><span>'+v.s.split(' · ').map(x=>/^경매장 최저 /.test(x)?x:esc(x)).join(' · ')+'</span></div>':'';
function infoSheet(c,id){const it=IT.get(+id);if(!it)return '';if(!QDB)qdbLoad();const b=bestSlot(it,c);const cur=b?eqIt(c,b.s):null;
  let h='<div class="sh"><h2>'+itName(it)+'</h2><button class="x" data-a="close">✕</button></div>';
  if(PVE)h+=gvHtml(gearVerdict(c,it));
  h+='<div class="row wtip gtw">'+itIcon(it,'lg')+'<span class="m">'+gameTip(c,it)+(usable(it,c)?'':'<span class="sub" style="color:var(--bad)">내 직업은 못 써요</span>')+'</span></div>';
  if(b&&usable(it,c))h+='<p class="note gtg">'+SLOT_KO[b.s]+' 칸에 끼면 (지금: '+(cur?esc(cur.nm):'비어 있음')+')</p>'+statChange(c,b.s,it);
  h+=itActs(c,it.id).replace('<button class="btn sm ghost" data-a="info" data-k="'+it.id+'">ⓘ 얻는 곳</button>',(c.cmp||[]).length?'<button class="btn sm ghost" data-a="cmpgo">비교 보기 ('+c.cmp.length+')</button>':'');
  /* 특수 효과 글은 위 게임 툴팁에 초록 줄로 나옴 → 점수 밖이라는 것만 짧게 (툴팁에 효과 글이 없을 때만 예전 상자) */
  h+=it.eff&&(gameLines(it)||effLines(it).length)?'<p class="note">특수 효과(발동·사용 등)는 점수에 안 들어가요.</p>':effBox(it);
  {const so=setOf(it.id)||setOfIt(it);if(so)h+=setHtml(c,so,1)}
  h+='<h3>어디서 얻나요</h3>'+srcParts(c,it);
  {const n=wskNeed(it,c);if(n)h+=n.low?'<div class="src"><b>🎓 '+esc(n.ko)+' 숙련도 '+n.low[0]+'/'+n.low[1]+'</b><div class="nm">숙련도가 낮으면 빗나감·스치는 공격이 많아요. 낄 거라면 사냥하면서 숙련도부터 올리세요.</div></div>'
    :'<div class="src"><b>🎓 '+esc(n.ko)+' 숙련이 필요해요</b><div class="nm">'+(n.guess?'처음부터 배우는 무기가 아니에요. 아직 안 배웠다면':'게임에서 불러온 무기 숙련에 없어요.')+' 무기 전문가 '+esc(n.at)+'에게 배우세요 (10실버). 배운 뒤엔 숙련도를 1부터 올려야 해요.'+(n.guess?' 애드온으로 불러오면 배운 숙련을 정확히 알 수 있어요.':'')+'</div></div>'}
  if(it.arm)h+='<p class="note">전투정보실에서 가져온 장비예요.</p>';
  return h+'<p class="note"><a href="https://www.wowhead.com/forever/ko/item='+it.id+'" target="_blank" rel="noopener">와우헤드에서 자세히 ↗</a></p>'}

/* ===================== 공통 조각 ===================== */
function lvCls(lv,L){const d=lv-L;return d>=5?'lv-r':d>=3?'lv-o':d>=-2?'lv-y':d>=-6?'lv-g':'lv-x'}
function clsIcon(cls,big){return '<span class="ic '+(big?'lg':'')+'" style="background-image:url('+ICO('classicon_'+cls)+')"></span>'}
function topBar(c){const sp=specOf(c);const C=CINFO[c.cls];
  return '<header class="top"><button class="who" data-a="chars">'+clsIcon(c.cls)+'<span class="t"><b style="color:'+C[1]+'">'+esc(c.name||C[0])+'</b><small>'+esc((sp?sp.name+' ':'')+C[0])+' · '+esc((RACES.find(r=>r[0]===c.race)||['',''])[1])+' ▾</small></span></button>'
   +'<div><div class="lvlab">내 레벨</div><div class="lvbox"><button data-a="lv-">−</button><input type="number" inputmode="numeric" min="1" max="60" value="'+c.lv+'" data-c="lv" aria-label="내 레벨"><button data-a="lv+">+</button></div></div></header>'}
const TABS=[['home','<img src="img/ui-banner.png" alt="">','홈'],['gear','<img src="img/ui-shield.png" alt="">','장비'],['quest','<img src="img/ui-quest.png" alt="">','퀘스트'],['dungeon','<img src="img/ui-eye.png" alt="">','던전'],['class','<img src="img/ui-book.png" alt="">','직업']];
function tabs(){return '<nav class="tabs"><div class="in">'+TABS.map(t=>'<button class="'+(ui.tab===t[0]?'on':'')+'" data-a="tab" data-k="'+t[0]+'"><span class="e">'+t[1]+'</span>'+t[2]+'</button>').join('')+'</div></nav>'}

/* ===================== 시작 화면 (캐릭터 만들기) ===================== */
function onboard(){const d=ui.onb;const C=d.cls?D_CLS[d.cls]:null;const first=!DB.list.length;
  let h='<div class="hero"><div class="logo">⚔️</div><h1>와포 도우미</h1><p>와우 포에버 얼라이언스 레벨업·장비·퀘스트·던전 도우미</p></div>';
  if(!first)h='<header class="top"><button class="x" data-a="onb-x" aria-label="닫기">✕</button><b style="flex:1">새 캐릭터 만들기</b></header>';
  /* 처음 여는 기기(특히 홈 화면에 깐 앱): 다른 기기 기록을 한 번에 가져오기 */
  if(first)h+='<div class="step card"><div class="q">📱💻 다른 기기에서 쓰던 기록이 있나요?</div><p class="note">다른 기기의 「내 캐릭터 → 휴대폰·컴퓨터 자동 연동」에서 <b>🔗 링크 복사</b>를 누른 뒤(카톡 「나와의 채팅」으로 받아 복사해도 돼요) 아래 버튼을 누르면 캐릭터·장비·끝낸 퀘스트를 그대로 가져와요.</p><button class="btn full" data-a="sypaste">📋 복사한 코드로 연결</button><input style="margin-top:6px" class="inp" autocomplete="off" autocapitalize="characters" placeholder="또는 연동 코드 직접 넣기 (예: t1234…-7K3Q…)" data-c="syjoin"><button class="btn ghost full" style="margin-top:6px" data-a="syjn">코드로 연결</button></div>';
  const ak=Object.keys(ARM).filter(k=>ARM[k]&&ARM[k].gear);
  if(ak.length)h+='<div class="step card"><div class="q">⚔️ 전투정보실에서 불러오기</div><p class="note">명단에 있으면 누르기만 하면 종족·직업·레벨·장비가 채워져요. 전문화만 골라 주세요.</p><div class="chips" style="flex-wrap:wrap">'+ak.map(k=>'<button class="chip'+(d.arm===k?' on':'')+'" data-a="onb-arm" data-k="'+esc(k)+'">'+esc(ARM[k].name)+' <span class="n">Lv'+(ARM[k].level||'?')+' '+esc(ARM[k].clsName||'')+'</span></button>').join('')+'</div></div>';
  h+='<div class="step"><div class="q"><span>1</span>캐릭터 이름 <small class="mute">(안 써도 돼요)</small></div><input class="inp" maxlength="12" placeholder="예: 용현사제" value="'+esc(d.name)+'" data-c="onb-name"></div>';
  h+='<div class="step"><div class="q"><span>2</span>종족</div><div class="grid2">'+RACES.map(r=>'<button class="pick'+(d.race===r[0]?' on':'')+'" data-a="onb-race" data-k="'+r[0]+'"><span class="ic sm" style="background-image:url('+ICO(r[2])+')"></span>'+r[1]+'</button>').join('')+'</div><p class="note">종족에 따라 1~11레벨 시작 지역(엘윈 숲 · 던 모로 · 텔드랏실 · 제프라스 섬) 퀘스트가 달라지고, 고를 수 있는 직업도 달라요.</p></div>';
  const okc=d.race?RACE_CLS[d.race]:CL;h+='<div class="step"><div class="q"><span>3</span>직업</div><div class="grid3">'+CL.map(k=>{const ok=okc.includes(k);return '<button class="pick'+(d.cls===k?' on':'')+'"'+(ok?' data-a="onb-cls" data-k="'+k+'"':' disabled style="opacity:.3"')+'>'+clsIcon(k)+'<span style="color:'+CINFO[k][1]+'">'+CINFO[k][0]+'</span>'+(ok?'':'<small>이 종족 불가</small>')+'</button>'}).join('')+'</div></div>';
  if(C)h+='<div class="step"><div class="q"><span>4</span>전문화 (특성)</div><div class="grid2">'+C.specs.map(s=>'<button class="pick'+(d.spec===s.id?' on':'')+'" data-a="onb-spec" data-k="'+s.id+'"><span class="ic sm" style="background-image:url('+ICO(s.icon)+')"></span>'+esc(s.name)+'<small>'+(ROLE[d.cls+'/'+s.id]||'')+'</small></button>').join('')+'</div><p class="note">장비 추천과 특성 순서가 이걸 기준으로 바뀌어요. 나중에 바꿀 수 있어요.</p></div>';
  h+='<div class="step"><div class="q"><span>'+(C?5:4)+'</span>지금 레벨</div><div class="lvpick"><button data-a="onb-lv-">−</button><input type="number" inputmode="numeric" min="1" max="60" value="'+d.lv+'" data-c="onb-lv"><button data-a="onb-lv+">+</button></div></div>';
  const ok=d.race&&d.cls&&d.spec;
  h+='<div class="step"><button class="btn full" data-a="onb-go"'+(ok?'':' disabled style="opacity:.5"')+'>'+(ok?'시작하기':'종족·직업·전문화를 골라 주세요')+'</button><p class="note" style="text-align:center">입력한 내용은 이 기기 브라우저에만 저장돼요. 다른 사람과 섞이지 않아요.</p></div>';
  return h}

/* ===================== 홈 ===================== */
/* 루트 줄 중 이 캐릭터 종족·직업이 못 받는 퀘스트는 뺌: 12~17 구간이 종족 공용이라 휴먼에게 「텔드랏실의 물고기」(나이트 엘프 전용)·드워프에게 「긴급 전갈」(휴먼 전용) 등이 나왔음 */
const _RTC={};function routeOf(c){const k=RACE_START[c.race]||'dwarf-gnome';const R=ROUTE[k]||[];if(!QDB||!QDB.size)return R;
  const key=k+'|'+c.race+'|'+c.cls+'|'+QDB.size;if(_RTC[key])return _RTC[key];
  return _RTC[key]=R.map(S=>{const q=S.q.filter(x=>{const X=x.id&&QDB.get(x.id);return !X||qdbOk(c,X)});return q.length===S.q.length?S:Object.assign({},S,{q})})}
/* 던전은 파티 찾기 최소 레벨(lo)부터 들어감 — 39레벨에 40레벨 던전(크롤도크 보루)이 「지금」으로 나오던 것 */
function dgNow(L){return DGS.filter(d=>!d.soon&&L>=d.lo&&L<=d.hi).sort((a,b)=>a.fit-b.fit)}
/* ⏱️ 사냥 기록 · 골드 (애드온) */
function playCard(c){const r=xpRate(c);const X=myXp(c);const S=sessFix(c.sess)||{};if(!r&&c.gold==null)return '';
  let h='<div class="card plc"><div class="hd"><h3>⏱️ 사냥 기록 <small>'+(S.t?armAgo(S.t)+' 불러옴':'')+'</small></h3></div><div class="plg">';
  if(r)h+='<div><small>시간당 경험치</small><b>약 '+Math.round(r).toLocaleString()+'</b><span>최근 접속 '+Math.round(S.hs/60)+'분 기준</span></div>';
  if(r&&X)h+='<div><small>다음 레벨까지</small><b>약 '+Math.max(1,Math.round((X.max-X.cur)/r*60))+'분</b><span>'+(X.max-X.cur).toLocaleString()+' 남음'+(X.rest?' · 휴식 경험치 있음':'')+'</span></div>';
  if(S.secs>=60)h+='<div><small>이번 접속</small><b>'+Math.round(S.secs/60)+'분</b><span>경험치 '+(S.xp||0).toLocaleString()+'</span></div>';
  if(c.gold!=null)h+='<div><small>가진 돈</small><b class="gld">'+goldTxt(c.gold)+'</b><span>'+(c.lv<40?((c.cls==='paladin'||c.cls==='warlock')?'40레벨 탈것은 직업 퀘스트로 받아요(종족 탈것 100골드는 안 사도 돼요)':c.gold>=1000000?'40레벨 탈것 100골드 준비됐어요':'40레벨 탈것은 100골드 · '+Math.min(99,Math.floor(c.gold/10000))+'% 모았어요'):c.lv>=58&&c.lv<60?'60레벨 빠른 탈것 훈련은 1,000골드예요':'불러온 때 기준')+'</span></div>';
  return h+'</div></div>'}
/* 📝 내 메모: 퀘스트 메모(c.notes.q[번호]) · 지도 핀 메모(c.notes.p[{c,x,y,t}]) — 캐릭터 기록이라 연동으로 같이 맞춰짐 */
function noteClean(c){if(!c||!ui.sheet||!String(ui.sheet).startsWith('note:'))return;const ta=document.querySelector('textarea[data-c=pinTxt]');const L=(c.notes&&c.notes.p)||[];const i=+ui.sheet.slice(5);if(ta&&L[i])L[i].t=ta.value.trim();if(L[i]&&!L[i].t&&ui.noteNew){pinGone(c,L[i],true);L.splice(i,1)}ui.noteNew=0;save()}
/* 지운 지도 핀은 만든 시각(at)을 남겨, 다른 기기와 맞출 때 되살아나지 않게 */
function pinGone(c,n,on){if(!n||!n.at)return;const N=c.notes=c.notes||{};const X=(N.x||[]).filter(t=>t!==n.at);if(on)X.push(n.at);N.x=X.slice(-300)}
function qnTag(c,id){const t=qNote(c,id);return t?'<em class="qnt">📝 '+esc(t.length>40?t.slice(0,38)+'…':t)+'</em>':''}
function qNote(c,id){return ((c.notes&&c.notes.q)||{})[id]||''}
function qNoteBox(c,id){return '<div class="qnote"><b>📝 내 메모</b><textarea class="inp" rows="2" maxlength="300" data-c="qnote" data-k="'+id+'" placeholder="예: 근처 희귀몹 · 이 퀘 버그 있음 · 파티 필요">'+esc(qNote(c,id))+'</textarea></div>'}
function noteSheet(c,i){const n=((c.notes&&c.notes.p)||[])[+i];if(!n)return '<div class="sh"><h2>📍 지도 메모</h2><button class="x" data-a="close">✕</button></div><p class="note">지워진 메모예요.</p>';
  const z=ATL[n.c]?ATL[n.c].ko:'';
  return '<div class="sh"><h2>📍 지도 메모</h2><button class="x" data-a="close">✕</button></div><p class="note">'+esc(z)+' · '+new Date(n.at||Date.now()).toLocaleDateString('ko-KR')+(ui.noteNew?' · 새 메모':'')+'</p>'
    +'<textarea class="inp" rows="3" maxlength="300" data-c="pinTxt" data-k="'+i+'" placeholder="예: 여기 희귀몹 · 동굴 입구 · 상자 자주 나옴"'+(ui.noteNew?' autofocus':'')+'>'+esc(n.t||'')+'</textarea>'
    +'<div class="bkb" style="margin-top:8px"><button class="btn sm" data-a="close">저장하고 닫기</button><button class="btn sm danger" data-a="pindel" data-k="'+i+'">지우기</button></div>'}
function notesList(c){const Q=Object.entries((c.notes&&c.notes.q)||{}).filter(([,t])=>t);if(Q.length&&!QDB)qdbLoad();const P=((c.notes&&c.notes.p)||[]).map((n,i)=>[i,n]).filter(([,n])=>n.t);if(!Q.length&&!P.length)return '';
  return '<div class="card nlist"><div class="hd"><h3>📝 내 메모 <small>'+(Q.length+P.length)+'개</small></h3></div>'
    +Q.slice(0,ui.nAll?99:5).map(([id,t])=>{const X=QDB&&QDB.get(+id);return '<button class="nrow" data-a="qopen" data-k="'+id+'"><b>'+esc(X?X.n:'퀘스트 '+id)+'</b><span>'+esc(t)+'</span></button>'}).join('')
    +P.slice(0,ui.nAll?99:5).map(([i,n])=>'<button class="nrow" data-a="notego" data-k="'+i+'"><b>📍 '+esc(ATL[n.c]?ATL[n.c].ko:'')+' 지도</b><span>'+esc(n.t)+'</span></button>').join('')
    +((Q.length>5||P.length>5)?'<button class="btn ghost sm full" data-a="nall">'+(ui.nAll?'접기':'전부 보기')+'</button>':'')+'</div>'}
/* 📒 플레이 일지: 불러올 때마다(붙여 넣기·PC 파일·자동 맞춤) 레벨·경험치·끝낸 퀘스트·이번 접속 기록을 한 줄씩 */
function jlAdd(c,P){const X=c.xp&&c.xp.max>0?Math.round(c.xp.cur/c.xp.max*1000)/10:null;
  const e={t:Date.now(),lv:c.lv,xp:X,mq:Object.keys(c.mq||{}).length,ss:P.sess?P.sess.secs||0:0,sx:P.sess?P.sess.xp||0:0};
  const L=c.jl=c.jl||[];const b=L[L.length-1];
  if(b&&b.lv===e.lv&&b.xp===e.xp&&b.mq===e.mq&&e.t-b.t<30*60e3)return;
  L.push(e);if(L.length>300)L.splice(0,L.length-300)}
/* 하루 단위로 묶기: 접속 시간·경험치는 같은 접속(초가 줄어들면 새 접속)마다 가장 큰 값을 더함 */
function jlDays(c){const L=(c.jl||[]).slice().sort((a,b)=>a.t-b.t);const D=new Map();const key=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  let prevMq=null,prev=null;
  for(const e of L){const k=key(e.t);let d=D.get(k);if(!d){d={k,t:e.t,lv0:prev?prev.lv:e.lv,xp0:prev?prev.xp:e.xp,mq0:prevMq!=null?prevMq:e.mq,secs:0,xpg:0,_s:null,_x:0,_ss:0};D.set(k,d)}
    if(d._s!=null&&e.ss<d._s){d.secs+=d._ss;d.xpg+=d._x;d._ss=0;d._x=0}
    d._s=e.ss;d._ss=Math.max(d._ss,e.ss);d._x=Math.max(d._x,e.sx);d.lv1=e.lv;d.xp1=e.xp;d.mq1=e.mq;d.t1=e.t;prevMq=e.mq;prev=e}
  return [...D.values()].map(d=>Object.assign(d,{secs:d.secs+d._ss,xpg:d.xpg+d._x})).sort((a,b)=>b.t-a.t)}
/* 최근 7일 일지로 시간당 경험치 (30분 넘게 쌓였을 때만) */
function jlRate(c){const W=jlDays(c).filter(d=>Date.now()-d.t1<7*864e5);const s=W.reduce((n,d)=>n+d.secs,0),x=W.reduce((n,d)=>n+d.xpg,0);return s>=1800&&x>0?x/s*3600:0}
function jlCard(c){const W=jlDays(c);if(!W.length)return '';const hm=s=>s<3600?Math.max(1,Math.round(s/60))+'분':Math.floor(s/3600)+'시간 '+Math.round(s%3600/60)+'분';
  const rows=W.slice(0,ui.jlAll?30:4).map(d=>{const dt=new Date(d.t);const lvTxt=d.lv1>d.lv0?d.lv0+'→'+d.lv1+'레벨':d.lv1+'레벨';const xpTxt=d.xp1!=null?' ('+(d.lv1>d.lv0||d.xp0==null||d.xp0===d.xp1?'':d.xp0+'→')+d.xp1+'%)':'';
    const mq=Math.max(0,(d.mq1||0)-(d.mq0||0));return '<div class="jlr"><b>'+(dt.getMonth()+1)+'/'+dt.getDate()+'</b><span>'+lvTxt+xpTxt+(mq?' · 퀘스트 +'+mq:'')+(d.secs>=60?' · '+hm(d.secs):'')+(d.secs>=600&&d.xpg?' · 시간당 '+(Math.round(d.xpg/d.secs*3600/100)/100)+'만':'')+'</span></div>'}).join('');
  const r=jlRate(c);
  return '<div class="card jlc"><div class="hd"><h3>📒 플레이 일지 <small>불러올 때마다 쌓여요</small></h3>'+(W.length>4?'<button class="more" data-a="jlall">'+(ui.jlAll?'접기':'전부 '+W.length+'일')+'</button>':'')+'</div>'+rows+(r?'<p class="note">최근 7일 시간당 약 <b>'+Math.round(r).toLocaleString()+'</b> 경험치 · 레벨업 탭 시간 계획에 써요</p>':'')+'</div>'}
/* 🏳️ 평판 (애드온): 다음 등급에 가까운 순 */
function repCard(c){const R=(c.rep||[]).map(repFix).filter(r=>r.st<8&&r.st>=3);if(!R.length)return '';
  const L=R.map(r=>{const T=REP_ST.find(x=>x[0]===r.st)||REP_ST[3];const nx=REP_ST.find(x=>x[0]===r.st+1);const span=T[3]-T[2];const p=Math.max(0,Math.min(1,(r.val-T[2])/span));return {r,T,nx,p,left:T[3]-r.val}}).filter(x=>x.p>0||x.r.st>4).sort((a,b)=>b.p-a.p).slice(0,ui.repAll?30:4);
  return '<div class="card rpc"><div class="hd"><h3>🏳️ 평판</h3>'+(R.length>4?'<button class="more" data-a="repall">'+(ui.repAll?'접기':'전체 '+R.length+'개')+' ›</button>':'')+'</div>'
    +L.map(x=>'<div class="rpr"><span class="m"><b>'+esc(facNm(x.r.id,c))+'</b><small>'+x.T[1]+(x.nx?' → '+x.nx[1]+'까지 '+x.left.toLocaleString():'')+'</small></span><span class="rpb"><i style="width:'+Math.round(x.p*100)+'%"></i></span></div>').join('')+'</div>'}
/* 🧩 홈: 게임 애드온 안내 · 마지막으로 가져온 때 */
const ADDON_FEAT=[['📜','퀘스트','진행도(3/8)까지'],['🛡️','장비','17칸 자동 입력'],['🌳','특성','찍은 칸 그대로 「내 특성」'],['⚒️','전문기술','숙련도 · 지금 단계'],['⚔️','무기 숙련','배운 무기 · 숙련도'],['🦅','비행 경로','연 곳 · 안 연 곳'],['⏱️','사냥 기록','시간당 경험치'],['🎒','가방·은행','더 좋은 템 · 재료'],['💰','골드','가진 돈'],['🏳️','평판','다음 등급까지'],['👥','부캐','앱에 자동 추가'],['🎮','툴팁 추천','게임 툴팁에 표시'],['🐉','보스 공략 창','보스 기술 요약'],['🔔','알림','레벨업·반납 때'],['📍','목표 자리','몹 잡고 물건 주운 곳 · 받을 수 있었던 레벨']];
const ADDON_CMD=[['/wfh','코드 창 열기'],['/wfh 다음','앱 동선의 다음 갈 곳 보기'],['/wfh 도움','명령어 모두 보기'],['/wfh 점검','담긴 개수 확인'],['/wfh 추천','툴팁 추천 · 보상 고르기 · 동선 넣기','wfr']].concat(PV?[['/wfh 풀','던전 풀 따라가기 창 · 풀 짜기 루트 메뉴의 「와포 도우미 애드온으로」 코드']]:[]);
const ADDON_OFF=[['/wfh 공략','보스 공략 창 끄기 · 켜기'],['/wfh 알림','알림 · 접속 인사 끄기 · 켜기'],['/wfh 추천 지우기','툴팁 추천 지우기'],['/wfh 설정','지금 켜고 끈 상태 보기']];
/* 명령어 표: 왼쪽 명령어 칸 너비를 맞춤 */
function addonCmdTable(title,rows,foot){return '<div class="acmd">'+(title?'<div class="acmh">'+title+'</div>':'')+'<div class="acmg">'+rows.map(r=>'<code>'+r[0]+'</code><span>'+r[1]+(r[2]?' <button class="lnk" data-a="'+r[2]+'">코드 만들기</button>':'')+'</span>').join('')+'</div>'+(foot?'<p class="acmf">'+foot+'</p>':'')+'</div>'}
function addonOffHtml(){return addonCmdTable('🔕 끄는 방법 <small>게임 채팅창에 입력</small>',ADDON_OFF,'애드온 전체 끄기: 캐릭터 선택 화면 「애드온」에서 체크 해제')}
/* ===== 레벨별 할 일 (포에버, 얼라이언스) =====
   [레벨, id, 제목, 설명, 직업(없으면 전부)] — 레벨이 되면 홈 「지금 할 일」에 체크 칸으로 나와요 */
const MS=[[5,'prof5','전문기술 2개 고르기','채집 둘이나 채집+제작. 포에버는 야영지 물건(숯돌 바퀴·깃발·향초)도 전문기술로 만들어요'],
 [4,'earth4','대지의 토템 퀘스트','앤빌마 테오 해머스톰 (아이언포지 엘드룬 스톰브레이커가 보내요)',['shaman']],
 [10,'tal10','특성 포인트가 생겨요','직업 교관에게서 특성을 찍어요. 11·16·21·31점에 큰 특성이 열려요'],
 [10,'pet10','사냥꾼 야수 길들이기 퀘스트','직업 교관에게 받아요. 끝내면 펫 먹이·되살리기도 배워요',['hunter']],
 [10,'void10','공허방랑자 소환 퀘스트','흑마법사 교관에게 받아요',['warlock']],
 [10,'bear10','곰 변신 퀘스트','드루이드 교관에게 받아요',['druid']],
 [10,'stance10','방어 태세 퀘스트','전사 교관에게 받아요 · 스톰윈드(바틀비)·아이언포지(베즈렉)·다르나서스(볼루스) 세 갈래 중 하나만 하면 돼요',['warrior']],
 [10,'dw10','쌍수 배우기','도적 교관에게서 배워요 (포에버는 10레벨)',['rogue']],
 [10,'fire10','불의 토템 퀘스트','아이언포지 엘드룬 스톰브레이커 → 던 모로 브루그스 킨들본 → 모단 호수',['shaman']],
 [12,'redem12','구원 퀘스트 (신앙의 고서)','스톰윈드 두소리안 랄에게 받아요',['paladin']],
 [14,'cure14','독 치료 퀘스트 (새로운 가르침)','다르나서스 마스렌길 베어워커 → 달의 숲',['druid']],
 [16,'aqua16','수중 변신 퀘스트 (귀중한 교훈)','다르나서스 마스렌길 베어워커 → 달의 숲 덴드리트 스타블레이즈 → 엘룬아라 호수의 시험',['druid']],
 [14,'bag14','포근한 침낭 퀘스트','쉬고 나면 경험치 최대 +3% 버프. 14레벨부터 받을 수 있어요'],
 [20,'pole20','장창 숙련 배우기','스톰윈드 무기 전문가 우 핑 (20레벨부터)',['warrior','paladin','hunter','druid']],
 [20,'dw20','쌍수 배우기','직업 교관에게서 배워요 (20레벨)',['warrior','hunter']],
 [20,'succ20','서큐버스 소환 퀘스트','스톰윈드 대흑마법사 게이킨 → 잿빛 골짜기 사랑나무',['warlock']],
 [20,'poison20','독 퀘스트 (잔질의 손길)','스톰윈드 단장 마티아스 쇼에게 받아요 (마티아스와 데피아즈단 다음)',['rogue']],
 [20,'water20','물의 토템 퀘스트','아이언포지 엘드룬 스톰브레이커 → 모단 호수 노릭 록세인 → 저습지',['shaman']],
 [20,'cat20','표범 변신 퀘스트 (거대한 살쾡이의 혼)','포에버는 표범 변신도 퀘스트로 배워요 · 다르나서스 마스렌길 베어워커 → 달의 숲',['druid']],
 [30,'stance30','광폭 태세 퀘스트 (섬 사람)','아이언포지 켈브 스턴해머 → 불모의 땅 격투의 섬',['warrior']],
 [30,'fel30','지옥사냥개 소환 퀘스트','불모의 땅 스트라드 파선 → 아이언포지 크롬 스타우트암 (비밀의 고서)',['warlock']],
 [30,'air30','바람의 토템 퀘스트','아이언포지 엘드룬 스톰브레이커 → 아라시 고원 베이릭 썬더헤임',['shaman']],
 [20,'prof20','전문기술 전문 등급','숙련도 125까지 올리고 교관에게서 전문 등급을 배워요'],
 [35,'prof35','전문기술 장인 등급','숙련도 200 · 장인 등급 교관에게 배워요'],
 [40,'mount40','탈것 배우기 (100골드)','종족 탈것 교관에게서 훈련하면 탈것을 함께 받아요. 평판 우호면 10% 할인',['warrior','hunter','rogue','priest','shaman','mage','druid']],
 [40,'horse40','군마 소환 퀘스트 (고결함의 고서)','스톰윈드 두소리안 랄에게 받아요 · 직업 탈것이라 종족 탈것(100골드)은 안 사도 돼요',['paladin']],
 [40,'felsteed40','지옥마 소환 퀘스트','톱니항 스트라드 파선 · 끝내면 승마 기술도 생겨서 종족 탈것(100골드)은 안 사도 돼요',['warlock']],
 [40,'dual40','이중 특성 열기','직업 교관에게서 둘째 특성을 열 수 있어요. 앱 장비 화면에서 두 특성 추천을 같이 볼 수 있어요'],
 [40,'mail40','사슬 갑옷 배우기','직업 교관에게서 배워요. 이제 사슬 템도 추천에 나와요',['hunter','shaman']],
 [40,'plate40','판금 갑옷 배우기','직업 교관에게서 배워요. 이제 판금 템도 추천에 나와요',['warrior','paladin']],
 [60,'mount60','빠른 탈것 (1,000골드)','종족 탈것 교관 · 평판 우호면 10% 할인'],
 [60,'raid60','레이드 준비','12월 9일 레이드 열림 · 던전 장비 모으기·적중 상한(근접 8%·주문 17%) 맞추기']];
MS.sort((a,b)=>a[0]-b[0]);
function msRows(c){const L=c.lv||1,ms=c.ms||{};const mine=MS.filter(m=>!m[4]||m[4].includes(c.cls));
  const due=mine.filter(m=>m[0]<=L&&!ms[m[1]]&&m[0]>=L-15).slice(0,3);const nx=mine.find(m=>m[0]>L);
  let h=due.map(m=>'<div class="trow ms">'+(PV?'<span class="ti lvk">'+m[0]+'</span>':'<span class="ti">📌</span>')+'<span class="m"><b>'+esc(m[2])+(PV?'':' <small>'+m[0]+'레벨</small>')+'</b><span>'+esc(m[3])+'</span></span><button class="btn sm tbtn" data-a="msok" data-k="'+m[1]+'">했어요</button></div>').join('');
  if(nx&&nx[0]<=L+5)h+='<div class="trow soon">'+(PV?'<span class="ti lvk soon">'+nx[0]+'</span>':'<span class="ti">🔜</span>')+'<span class="m"><b>'+(PV?'':nx[0]+'레벨 · ')+esc(nx[2])+(PV?' <small>'+nx[0]+'레벨에</small>':'')+'</b><span>'+esc(nx[3])+'</span></span></div>';return h}
function addonCard(c){const im=c.imported;const ago=im?armAgo(im.t):'';
  let h='<div class="card adc"><div class="hd"><h3>🧩 게임 애드온 <small>와포 도우미 v4.1</small></h3>'+(im?'<button class="more" data-a="imp">다시 가져오기 ›</button>':'')+'</div>';
  if(im){const got=['끝낸 퀘스트 '+(im.n||0)+'개'];if(c.ql&&Object.keys(c.ql).length)got.push('퀘스트창 '+Object.keys(c.ql).length+'개');if(c.qp&&Object.keys(c.qp).length)got.push('진행도');if((im.v||1)>=2){if(c.eq&&Object.keys(c.eq).length)got.push('장비');if(c.profLv)got.push('전문기술');if(c.xp)got.push('경험치')}if((im.v||1)>=3){if(c.bag)got.push('가방');if(c.rep)got.push('평판');if(c.gold!=null)got.push('골드');if(c.wsk&&Object.keys(c.wsk).length)got.push('무기 숙련');if(c.tal&&/^game/.test(c.tal.src||''))got.push('내 특성')}
    h+='<p class="adl"><b>'+ago+'</b>에 가져왔어요 · '+got.join(' · ')+'</p>';
    if((im.v||1)<3)h+='<p class="adw">'+((im.v||1)<2?'옛 애드온':'v2 애드온')+' 코드예요. 새 애드온(v3)을 받으면 아래 기능을 모두 쓸 수 있어요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(c.eq&&Object.keys(c.eq).length&&c.eqv===undefined)h+='<p class="adw">새 애드온(v3.5)은 <b>끼고 있는 장비의 실제 능력치</b>도 가져와요. 「산적의 ○○」 같은 무작위 옵션 장비나 포에버에서 능력치가 바뀐 장비도 점수가 맞게 나와요. 새로 받아 <code>/wfh</code> 코드를 다시 넣어 주세요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(!DB.gq&&c.eqv===undefined)/* V 칸(v3.5~)으로 장비를 받았으면 v3.4 이상이 확실 — 퀘스트창이 비어 위치만 없는 것 */h+='<p class="adw">새 애드온(v3.4)은 <b>게임이 알려 주는 퀘스트 위치</b>(목표·반납·동굴 입구 같은 길안내 지점)도 가져와요. 지도 동선이 게임과 같아져요. 새로 받아 <code>/wfh</code> 코드를 다시 넣어 주세요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(!(c.tal&&/^game/.test(c.tal.src||''))&&c.lv>=10&&!im.nt)h+='<p class="adw">새 애드온(v3.3)은 <b>찍은 특성</b>도 가져와요. 직업 탭에 「🎮 내 특성」으로 나오고 가이드와 다른 칸을 알려 줘요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(!c.taxi&&(im.v||1)>=3)h+='<p class="adw">새 애드온(v3.2)은 연 비행 경로도 가져와요. 게임에서 비행 조련사 창을 한 번 열고 <code>/wfh</code> 하면 동선에 안 연 비행 경로를 알려 줘요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(!c.wsk&&['warrior','rogue','hunter','paladin','shaman'].includes(c.cls))h+='<p class="adw">새 애드온(v3.1)은 배운 무기 숙련과 숙련도도 가져와요. 도적 한손 도끼처럼 「숙련 필요」를 정확히 알려 줘요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
    else if(Date.now()-im.t>36e5)h+='<p class="adw">한 시간 넘게 지났어요. 게임에서 <code>/wfh</code> 로 새 코드를 가져오면 퀘스트·장비·가방이 다시 맞춰져요.'+(FSA?' PC라면 <button class="lnk" data-a="fsload">📂 파일에서 바로 불러오기</button>도 돼요.':'')+'</p>'}
  else h+='<p class="note">게임 정보를 앱으로 한 번에 가져오는 애드온이에요. 인터넷으로 보내는 건 없고, 게임에 뜬 글자를 복사해서 붙여 넣는 방식이에요.</p>';
  const sec=(id,title,sub,body,open)=>'<details class="adsec"'+(open?' open':'')+'><summary><b>'+title+'</b><small>'+sub+'</small><i>⌄</i></summary><div class="adsb">'+body+'</div></details>';
  const h0=h;h='';
  h+=sec('feat','✨ 할 수 있는 것',ADDON_FEAT.length+'가지','<div class="adfg">'+ADDON_FEAT.map(f=>'<div><i>'+f[0]+'</i><b>'+f[1]+'</b><span>'+f[2]+'</span></div>').join('')+'</div>',false);
  h+=sec('start','🚀 시작하기','3단계 · 받기 → /wfh → 붙여 넣기','<div class="adst2">'
   +'<div><em>1</em><span class="t"><b>애드온 받기</b><small><b>WowfHelper</b> 폴더를 <b>Interface/AddOns</b> 에 넣기 · 원래 폴더는 지우고</small></span><a class="btn sm" href="addon/WowfHelper.zip" download>zip 받기</a></div>'
   +'<div><em>2</em><span class="t"><b>게임에서 <code>/wfh</code></b><small>채팅창에 치면 코드 창이 떠요 → Ctrl+C</small></span></div>'
   +'<div><em>3</em><span class="t"><b>앱에 붙여 넣기</b><small>붙여 넣으면 바로 맞춰져요</small></span><button class="btn sm ghost" data-a="imp">붙여 넣기</button></div></div>',!im);
  h+=sec('cmd','⌨️ 게임 명령어','/wfh · 점검 · 추천',addonCmdTable('',ADDON_CMD),false);
  h+=sec('off','🔕 끄는 방법','공략 창 · 알림 · 추천',addonCmdTable('',ADDON_OFF,'애드온 전체 끄기: 캐릭터 선택 화면 「애드온」에서 체크 해제'),false);
  h+='<p class="adt">은행은 게임에서 한 번 열어야 담겨요 · 부캐는 그 캐릭터로 한 번 접속해야 담겨요'+(isPC()?'':' · PC에서 하는 게 편해요')+'</p>';
  /* 이미 가져온 적 있으면 안내는 접어 둠 */
  h=im?h0+'<details class="adsec adall"><summary><b>📖 애드온 안내</b><small>할 수 있는 것 · 명령어 · 끄는 방법</small><i>⌄</i></summary><div class="adsb">'+h+'</div></details>':h0+h;
  return h+'</div>'}
/* 8) 이번 주 직업 변경 — 블리자드 포에버 핫픽스·개발 노트에서 직업별로 골라 둔 것 (화요일마다 갱신) */
const CHG=[
 ['2026-11-13','*','','던전: 파티원 한 명에게라도 너무 낮은(회색) 몹은 파티 모두 경험치 0 — 레벨 차이가 큰 친구와 돌면 경험치가 안 나와요'],
 ['2026-11-13','*','','가라앉은 도시: 보스 아닌 몹이 2시간 뒤에 다시 나와요(전엔 1시간)'],
 ['2026-11-13','priest','','유산 「The Quick and the Dead」가 천상의 정신 마나 소모도 제대로 줄여 줘요'],
 ['2026-11-13','*','','가시덤불 골짜기 호랑이·표범·랩터, 황야의 땅 작은 바위 정령이 더 자주 나와요 · 강물터 퀘스트 오류 몇 개 고침(징글스프로킷이 퀘스트를 안 주던 것 등)'],
 ['2026-11-13','druid','restoration','회복 드루: 급속 성장 치유량 2배(계수 3.3→6.6%) · 움직이면서는 못 써요'],
 ['2026-11-13','paladin','','지휘의 심판이 다시 근접 공격으로 판정돼요'],
 ['2026-11-13','shaman','','질풍의 토템이 주무기가 아닌 근접 기술로도 발동해요'],
 ['2026-11-13','mage','','얼음 회오리가 발동 효과 피해·눈보라 피해에도 제대로 풀려요(얼려 놓고 눈보라 쓰면 풀림)'],
 ['2026-11-13','warrior','','광전사의 격노가 기절시키기(도적)를 제대로 풀어 줘요'],
 ['2026-11-11','*','','강물터 정예 몹 피해 줄임 · 재봉 가방이 옷감 한 필 더 들어가게'],
 ['2026-11-11','paladin','','심판이 원거리 공격으로 판정돼요 — 근접 발동 효과(무기 마법부여 등)가 안 걸리고 원거리 적중률을 써요 (11/13에 지휘의 심판만 다시 근접)'],
 ['2026-11-11','paladin','retribution','징벌: 분노 봉인 해제가 질풍의 토템 공격으로는 메아리를 만들지 않아요'],
 ['2026-11-11','hunter','','일제 사격: 움직여도 계속 정신 집중되던 것·발동 효과를 일으키던 것 고침'],
 ['2026-11-11','priest','','노움 교란의 섬광을 어둠의 형상에서도 써요 · 황혼의 집중(신성)도 어둠의 형상에서 적용돼요'],
 ['2026-11-11','*','','아라시 고원 「The Giant in the Den」 앞 퀘스트가 막히던 것 고침 · 셴드랄라스 일부 지역에서 탈것을 못 타던 것 고침'],
 ['2026-11-10','*','','종족 상인에게 사는 탈것이 획득 시 귀속으로 바뀌었어요 — 다른 캐릭터에게 사서 넘길 수 없어요'],
 ['2026-11-10','*','','강물터 「Poison Tips」 독사 수를 크게 늘림'],
 ['2026-11-10','*','','48레벨 넘는 퀘스트 대부분에 골드 보상이 생겼어요 (11/15 공식 포럼엔 아직 빠진 퀘스트가 있다는 제보도 있어요)'],
 ['2026-11-10','shaman','enhancement','고양: 무기 강화와 무기 토템을 같이 써요(질풍의 무기+질풍의 토템) · 소용돌이치는 무기는 중첩마다 20%, 분당 6~10번 · 폭풍의 일격 피해 150→100%, 대기 6→8초'],
 ['2026-11-10','shaman','enhancement','고양: 교묘한 정신(지능→전투력) 비율을 낮춰 힘이 가장 좋은 능력치가 됐어요 — 장비 추천도 힘 우선이에요'],
 ['2026-11-10','druid','restoration','회복 드루: 자연의 신속함이 급속 성장도 즉시 시전으로 만들어요'],
 ['2026-11-10','hunter','','펫 생명력이 실수로 1.5배였던 것을 1.15배로 낮췄어요(전보다 약해짐) · 신비한 사격 마나 = 기본 마나 11% · 매 소환(야수 특성) 매의 근접 피해 약 +80%'],
 ['2026-11-10','warlock','','공허방랑자 기본 생명력 약 15% 늘림'],
 ['2026-11-10','warlock','affliction','고통: 괴멸 피해 30% 줄임 · 영혼 착취는 대상에 걸린 부패·생명력 착취·고통의 파멸 하나당 생명력 흡수·영혼 흡수·괴멸을 강화(최대 36%)'],
 ['2026-11-09','*','','던전에서 몹 잡을 때 경험치 +50% · 가라앉은 도시 몹이 30% 세게 때리던 것 고침 · 죽지 않는 골수 체력 −25%'],
 ['2026-11-09','warlock','','40레벨 지옥마 소환 퀘스트를 끝내면 승마 기술이 제대로 생겨요'],
 ['2026-11-09','priest','','어둠의 형상 중 공포의 수호물을 써도 형상이 안 풀려요 · 마력 주입이 아군에게 제대로 유지돼요'],
 ['2026-11-06','warlock','','공허방랑자 기본 생명력 +40 · 일부 펫 기술이 오크 종족 특성을 너무 많이 받던 문제 수정'],
 ['2026-11-06','*','','가죽세공 무두질 틀 요구 숙련도 125로 낮춤'],
 ['2026-11-06','*','','강물터 퀘스트 아이템이 파티원 모두에게 떨어져요 · 가라앉은 도시 입구 차원문 고침'],
 ['2026-11-04','*','','와우 포에버 출시 — 출시 전 노트에서 직업 피해량과 몹 생명력이 같이 올랐어요']];
function chgCard(c){const now=Date.now(),D=864e5;const L=CHG.filter(x=>(x[1]==='*'||x[1]===c.cls)&&(!x[2]||x[2]===c.spec)&&now-Date.parse(x[0])<21*D);
  if(!L.length)return '';const mine=L.filter(x=>x[1]!=='*');
  /* 「마을 들를 때 할 일」과 같은 모양: 날짜별로 묶고, 처음엔 최근 2일치만(더 보기로 전부) · 「지역: 내용」은 앞부분만 굵게 */
  const days=[...new Set(L.map(x=>x[0]))];const show=ui.chgAll?days:days.slice(0,2);const more=L.filter(x=>!show.includes(x[0])).length;
  const tx=t=>{const m=t.match(/^([^:·—]{2,14}): (.+)$/);return m?'<b>'+esc(m[1])+'</b> '+esc(m[2]):esc(t)};
  const chip=x=>x[1]==='*'?'':'<em class="ctag" style="--cc:'+((CINFO[x[1]]||[])[1]||'#e8c06a')+'">'+esc((CINFO[x[1]]||[''])[0])+'</em>';
  let h='<div class="card town chgc"><div class="hd"><h3>📰 최근 직업·게임 변경 <small class="mute">'+(mine.length?esc(CINFO[c.cls][0])+' '+mine.length+' · ':'')+'전체 '+L.length+'</small></h3>'+(more||ui.chgAll?'<button class="more" data-a="chgall">'+(ui.chgAll?'접기':'더 보기 ('+more+')')+'</button>':'')+'</div>';
  h+=show.map(d=>{const R=L.filter(x=>x[0]===d).sort((a,b)=>(a[1]==='*')-(b[1]==='*'));
    return '<div class="twn"><b class="tn">'+d.slice(5).replace('-','/')+'</b><ul>'+R.map(x=>'<li><span class="ti">'+(x[1]==='*'?'🌍':'⚔️')+'</span><span>'+chip(x)+tx(x[3])+'</span></li>').join('')+'</ul></div>'}).join('');
  return h+'<p class="note chgn">블리자드는 화요일 점검 때 직업을 조정해요 · 원문: 공식 포럼 「WoW: Forever Hotfixes」</p></div>'}
/* 🧪 미리보기 홈: 아래쪽 카드(마을·변경·사냥 기록·일지·메모·평판·애드온)를 한 장에 탭으로 → 스크롤 짧게, 내용은 그대로 */
const pvHm=m=>m<60?m+'분':Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'');
/* 홈 「포에버 콘텐츠」: 포에버에만 있는 것들을 한 탭에 — 일정·새 지역·도서관 책·캠핑·납품·유산 (미리보기) */
const FV_SUB=[['raid','일정'],['zone','새 지역'],['lib','도서관 책'],['camp','캠핑'],['dlv','납품·호의'],['leg','유산']];
function dDay(ds){const t=new Date();const a=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());const [y,m,d]=ds.split('-').map(Number);return Math.round((Date.UTC(y,m-1,d)-a)/864e5)}
function fvCard(c){const k=FV_SUB.some(x=>x[0]===ui.fvs)?ui.fvs:'raid';const F={raid:schedCard,zone:zoneCard,lib:libCard,camp:campCard,dlv:dlvCard,leg:legCard}[k];
  const ev=(typeof D_SCHED!=='undefined'&&D_SCHED.ev||[]).find(e=>dDay(e.d)>=0);
  return '<div class="flt2 fvs" role="tablist">'+FV_SUB.map(([x,t])=>'<button role="tab" aria-selected="'+(x===k)+'" class="'+(x===k?'on':'')+'" data-a="fvs" data-k="'+x+'">'+t+(x==='raid'&&ev?' <small>D-'+dDay(ev.d)+'</small>':'')+'</button>').join('')+'</div>'+(F?F(c):'')}
function schedCard(c){const D=typeof D_SCHED!=='undefined'?D_SCHED:null;if(!D||!D.ev)return '';const E=D.ev.filter(e=>dDay(e.d)>=-7);if(!E.length)return '<div class="card schc"><p class="note">다가오는 일정이 아직 없어요.</p></div>';
  return '<div class="card schc">'+E.map(e=>{const n=dDay(e.d);const [y,m,d]=e.d.split('-').map(Number);return '<div class="sche"><div class="schd"><b>'+(n>0?'D-'+n:n===0?'오늘':'열림')+'</b><small>'+m+'월 '+d+'일</small></div><div class="m"><h3>'+esc(e.t)+'</h3>'+(e.items||[]).map(x=>'<p><b>'+esc(x[0])+'</b> <span class="mute">'+esc(x[1])+'</span></p>').join('')+(e.note?'<p class="mute">'+esc(e.note)+(c.lv<60?' · 지금 '+c.lv+'레벨이에요':'')+'</p>':'')+'</div></div>'}).join('')+'<p class="mute src">'+esc(D.src)+'</p></div>'}
function zoneCard(c){const D=typeof D_ZONEN!=='undefined'?D_ZONEN:null;if(!D||!D.zones)return '';const DGN=s=>{const d=DG&&DG[s];return d?d.ko:s};
  return '<div class="card znc">'+D.zones.map(z=>{const L=(z.lv||'').split('~').map(Number);const fit=L.length===2?c.lv>=L[0]-2&&c.lv<=L[1]:z.lv==='60'&&c.lv>=58;
    return '<section class="zn'+(fit?' fit':'')+'"><div class="znh"><h3>'+esc(z.nm)+'</h3><span>'+(z.lv?esc(z.lv)+'레벨 · ':'')+esc(z.tag)+(fit?' · 지금 레벨에 맞아요':'')+'</span></div><p>'+esc(z.one)+'</p>'
     +(z.hub?'<ul class="znl">'+z.hub.map(x=>'<li><b>'+esc(x[0])+'</b> <span class="mute">'+esc(x[1])+'</span></li>').join('')+'</ul>':'')
     +(z.go||[]).map(t=>'<p class="zgo">'+esc(t)+'</p>').join('')
     +(z.pt?'<div class="zpt">'+z.pt.map(x=>'<button data-a="waycp" data-k="'+esc('/way '+x[1]+' '+x[2].toFixed(1)+' '+x[3].toFixed(1))+'"><span>'+esc(x[0])+'</span><em>'+(x[1]!==z.nm?esc(x[1])+' ':'')+x[2].toFixed(1)+', '+x[3].toFixed(1)+'</em></button>').join('')+'</div>':'')
     +(z.note||[]).map(t=>'<p class="mute">'+esc(t)+'</p>').join('')
     +(z.dg?'<p class="zdg">이어지는 던전 '+z.dg.map(s=>'<button class="lnk" data-a="dgo" data-k="'+s+'">'+esc(DGN(s))+'</button>').join(' · ')+'</p>':'')+'</section>'}).join('')+'<p class="mute src">좌표 누르면 /way 복사 · 와우보초 새 지역 안내(11-14) 정리</p></div>'}
/* 납품·상인의 호의 (data/guides/deliver.json → D_DLV): 가진 호의 → 제작법·보상마다 앞으로 상자 몇 개, 상자 재료는 가방과 비교 — 미리보기 */
function dlvCard(c){const D=typeof D_DLV!=='undefined'?D_DLV:null;if(!D||!D.rows)return '';const fav=c.fav||0;const PS=['연금술','대장기술','요리','마법부여','기계공학','가죽세공','재봉술'];
  const mine=PS.filter(p=>(c.profs||[]).includes(p)||(c.profLv||{})[p]!=null).sort((a,b)=>{const i=x=>{const k=(c.profs||[]).indexOf(x);return k<0?99:k};return i(a)-i(b)});const f=ui.dvp||(mine[0]||'공용');
  const rows=D.rows.filter(r=>f==='공용'?!r[4]&&r[3]>0&&!/인증서$/.test(r[2]):r[4]===f||r[2]===f+' 인증서').sort((a,b)=>a[3]-b[3]||a[5]-b[5]);
  const v=D.vend.find(x=>f==='공용'?x[0]==0:x[1]===f);const PL=c.profLv||{};const sk=Array.isArray(PL[f])?PL[f][0]:0;
  let h='<div class="card dlvc"><div class="hd"><h3>납품 · 상인의 호의</h3></div><ol class="dvf">'+D.flow.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'
   +'<div class="dvfav"><label>지금 가진 호의 <input type="number" inputmode="numeric" min="0" step="5" value="'+fav+'" data-c="fav"></label><span class="dvt">'+D.fav.map(x=>'<span>'+x[0]+' <b>'+x[1]+'</b>/<b class="g">'+x[2]+'</b></span>').join('')+'</span></div><p class="mute">상자 하나에 주는 호의(흰/<span class="g">초록</span>) · '+esc(D.favNote)+'</p>'
   +'<div class="flt2 dvp">'+mine.concat(PS.filter(p=>!mine.includes(p))).concat(['공용']).map(p=>'<button class="'+(f===p?'on':'')+'" data-a="dvp" data-k="'+p+'">'+p+(mine.includes(p)?' ★':'')+'</button>').join('')+'</div>'
   +(v?'<p class="dvv">'+esc(D.zone)+' 세 갈래길 진지 · '+esc(v[1]==='진지 관리인'?'진지 관리인':v[1]+' 상인')+' <button class="lxy" data-a="waycp" data-k="'+esc('/way '+D.zone+' '+v[2].toFixed(1)+' '+v[3].toFixed(1))+'">'+v[2].toFixed(1)+', '+v[3].toFixed(1)+'</button></p>':'');
  const need=r=>{const n=r[3]-fav;if(n<=0)return '<em class="ok">살 수 있어요</em>';return '<em>앞으로 '+n+' · 초급 '+Math.ceil(n/5)+'개 / 숙련 초록 '+Math.ceil(n/30)+'개</em>'};
  h+='<div class="dvr">'+rows.map(r=>'<div class="dvrow'+(r[5]&&sk&&sk<r[5]?' lo':'')+'"><span class="m"><b>'+esc(r[2])+'</b><small>'+[r[5]?'숙련 '+r[5]:'',r[6]?r[6]:''].filter(Boolean).join(' · ')+'</small></span><span class="cst"><b>'+r[3].toLocaleString()+'</b>'+need(r)+'</span></div>').join('')+'</div>';
  const MAT=typeof D_MATID!=='undefined'?D_MATID:{};const have=(nm,n)=>{const id=MAT[nm];return id&&c.bag&&(c.bag[id]||0)>=n};const myT=c.lv>=35?'전문':c.lv>=20?'숙련':'수습';
  h+='<details class="dvcr"><summary>상자에 담는 재료 · '+D.crates.length+'가지<i>⌄</i></summary>'+['초급','수습','숙련','전문'].map(t=>{const C=D.crates.filter(x=>x.t===t);return '<div class="dvct"><b>'+t+' <small>'+C[0].lv+'레벨~</small></b>'+C.map(x=>{const all=c.bag&&x.need.every(m=>have(m[1],m[0]));return '<p'+(all?' class="ok"':'')+'><span>'+esc(x.k)+'</span>'+x.need.map(m=>esc(m[1])+' '+m[0]).join(' · ')+(all?' <em>가방에 다 있어요</em>':'')+'</p>'}).join('')+'</div>'}).join('')+'</details>';
  return h+'<p class="mute src">'+esc(D.note)+' · 와우헤드 포에버 상업 관리국 가이드(11-11) 정리</p></div>'}
/* 유산 (data/guides/legacy.json → D_LEG): 도전 65개(계정 — 앱의 모든 캐릭터 레벨·전문기술·던전 기록으로 자동 ✓, 나머지는 손으로) · 보상 4단계 · 캐릭터별 특전 16점 계획 — 미리보기 */
function legDone(c,x){const L=DB.list;if(x.g==='class'&&L.some(ch=>ch.cls===x.cls&&(ch.lv||0)>=x.lv))return 2;
  if(x.g==='prof'&&L.some(ch=>{const v=(ch.profLv||{})[x.prof];return (Array.isArray(v)?v[0]:+v||0)>=x.sk}))return 2;
  if(x.g==='dungeon'&&SPELUNK[x.sp]&&SPELUNK[x.sp][2].every(s=>L.some(ch=>spDone(ch,s))))return 2;
  return L.some(ch=>(ch.legC||{})[x.id])?1:0}
function legLow(c,t,tier){const T=D_LEG.tree[t];const P=c.legP||{};return T.n.reduce((s,n,j)=>s+(n[1]<tier?(P[t+'-'+j]||0):0),0)}
function legCard(c){const D=typeof D_LEG!=='undefined'?D_LEG:null;if(!D||!D.ch)return '';const st=D.ch.map(x=>legDone(c,x));const n=st.filter(Boolean).length;const nx=D.rw.find(r=>n<r[0]);const g=ui.legg||'all';
  let h='<div class="card legc"><div class="hd"><h3>유산</h3><span class="lbn"><b>'+n+'</b>/'+D.ch.length+'점</span></div>'
   +'<div class="lbt">'+D.rw.map(r=>'<span class="'+(n>=r[0]?'on':nx===r?'nx':'')+'"><b>'+r[0]+'점</b><small>'+esc(r[2])+'</small></span>').join('')+'</div>'
   +(nx?'<p class="note">다음 보상 「'+esc(nx[1])+'」까지 <b>'+(nx[0]-n)+'점</b></p>':'<p class="note">보상을 다 받았어요.</p>')
   +'<div class="flt2">'+[['all','전부']].concat(D.groups).map(x=>{const k=x[0];const c2=k==='all'?'':' '+D.ch.filter((y,i)=>y.g===k&&st[i]).length+'/'+D.ch.filter(y=>y.g===k).length;return '<button class="'+(g===k?'on':'')+'" data-a="legg" data-k="'+k+'">'+x[1]+c2+'</button>'}).join('')+'</div>';
  const GR=D.groups.filter(x=>g==='all'||x[0]===g);
  h+=GR.map(G=>'<div class="lgg"><h4>'+G[1]+'</h4>'+D.ch.map((x,i)=>[x,i]).filter(([x])=>x.g===G[0]).map(([x,i])=>'<div class="lgr s'+st[i]+'"><button class="lck" data-a="legck" data-k="'+x.id+'"'+(st[i]===2?' disabled':'')+' aria-pressed="'+(!!st[i])+'" aria-label="'+esc(x.ko)+' 했어요">'+(st[i]?'✓':'')+'</button><span class="m"><b>'+esc(x.ko)+'</b><small>'+esc(x.d)+(st[i]===2?' · 앱 기록으로 확인':'')+'</small></span></div>').join('')+'</div>').join('');
  /* 특전 계획 */
  const P=c.legP||{};const used=Object.values(P).reduce((s,v)=>s+(v||0),0);
  h+='<div class="lgp"><div class="hd2"><h4>특전 계획 <small>이 캐릭터 '+used+'/'+D.cap+'점</small></h4><span><button class="btn sm ghost" data-a="legrec">레벨업 추천</button> <button class="btn sm ghost" data-a="legclr">비우기</button></span></div>'
   +D.tree.map((T,t)=>'<div class="lgt"><b class="lgtn">'+esc(T.t)+' <small>'+T.n.reduce((s,_,j)=>s+(P[t+'-'+j]||0),0)+'점</small></b>'+[0,1,2].map(tier=>{const lock=legLow(c,t,tier)<D.tierNeed[tier];return '<div class="lgrow'+(lock?' lk':'')+'">'+(tier?'<i>'+D.tierNeed[tier]+'점 뒤</i>':'')+T.n.map((nd,j)=>nd[1]!==tier?'':'<button class="lgn'+((P[t+'-'+j]||0)>0?' on':'')+'" data-a="legp" data-k="'+t+'-'+j+'"'+(lock?' aria-disabled="true"':'')+'><b>'+esc(nd[0])+'</b><em>'+(P[t+'-'+j]||0)+'/'+nd[2]+'</em><small>'+esc(nd[3])+'</small></button>').join('')+'</div>'}).join('')+'</div>').join('')+'</div>';
  return h+(D.note||[]).map(t=>'<p class="mute">'+esc(t)+'</p>').join('')+'<p class="mute src">도전 이름·조건은 게임 문구 정리 · 실제 점수는 게임 유산 창(Y)이 정확해요</p></div>'}
/* 캠핑 플래너 (data/guides/camp.json → D_CAMP): 요리 숙련으로 피울 수 있는 모닥불, 내 전문기술 캠프 물건 3단계, 역할별 추천·직업 버프와 겹침 — 미리보기 */
function campCard(c){const D=typeof D_CAMP!=='undefined'?D_CAMP:null;if(!D||!D.profs)return '';const PL=c.profLv||{};const sk=p=>{const v=PL[p];return Array.isArray(v)?v[0]:+v||0};const mine=p=>(c.profs||[]).includes(p)||PL[p]!=null;
  const DGN=s=>{const d=DG&&DG[s];return d?d.ko:s};const drop=d=>d?'<button class="lnk" data-a="dgo" data-k="'+d[0]+'">'+esc(DGN(d[0]))+'</button> '+esc(d[1])+' 약 '+d[2]+'%':'';
  const ck=sk('요리');const F=D.fires;const fi=F.filter(f=>ck>=f.sk).pop();const fn=F.find(f=>ck<f.sk);
  let h='<div class="card campc"><div class="hd"><h3>캠핑</h3></div>';
  h+='<div class="cpf"><span class="cpn">'+(fi?fi.slots:0)+'<small>칸</small></span><span class="m"><b>'+(fi?esc(fi.nm):'아직 모닥불 없음')+'</b><small>'+(mine('요리')||ck?'요리 '+ck:'요리를 배우면 피울 수 있어요')+(fn?' · 다음 '+esc(fn.nm)+'('+fn.slots+'칸)은 요리 '+fn.sk+(fn.drop?' · 도면 '+esc(DGN(fn.drop[0]))+' '+esc(fn.drop[1])+' 약 '+fn.drop[2]+'%':''):'')+'</small></span></div>';
  const MP=D.profs.filter(p=>mine(p.p));
  if(MP.length)h+='<h4>내가 놓을 수 있는 물건</h4>'+MP.map(p=>{const s=sk(p.p);return '<div class="cpp"><p class="cph"><b>'+esc(p.p)+'</b> <small>숙련 '+s+'</small></p>'+p.t.map((t,i)=>{const ok=s>=t.sk;
      return '<div class="cpt'+(ok?' ok':'')+'"><span class="cpl">'+(i+1)+'단계</span><span class="m"><b>'+esc(t.nm)+'</b><small>'+esc(t.fx)+'</small><small class="cps">'+(ok?'숙련 충분':'숙련 '+t.sk+' (앞으로 '+(t.sk-s)+')')+' · '+(t.drop?'도면 '+drop(t.drop):'트레이너·퀘스트')+'</small><small class="cpm">재료 '+esc(t.mat.filter(m=>m[2]>0).map(m=>m[1]+' '+m[2]).join(' · '))+'</small></span></div>'}).join('')+'</div>'}).join('');
  else h+='<p class="note">게임에서 전문기술을 불러오면 내가 만들 수 있는 캠프 물건을 골라 보여 줘요.</p>';
  const w=wOf(c)||{};const r=myRole(c);const rk=r==='dp'&&(w.sp||0)>(w.ap||0)?'sp':r;const RN={tk:'탱커',dp:'근접 딜러',sp:'주문 딜러',hl:'치유사'};
  const byNm={};D.profs.forEach(p=>p.t.forEach((t,i)=>{if(i===0)byNm[t.nm]=p}));
  h+='<h4>'+RN[rk]+'에게 좋은 캠프 물건</h4><ul class="cpr">'+(D.role[rk]||[]).map(nm=>{const p=byNm[nm];return '<li><b>'+esc(nm)+'</b> <small>'+esc(p?p.p:'')+(p&&mine(p.p)?' · 내가 만들 수 있어요':'')+(p&&p.ov?' · 「'+esc(p.ov)+'」 버프와는 같이 안 걸려요':'')+'</small></li>'}).join('')+'</ul>';
  h+='<details class="cpall"><summary>모든 전문기술 물건 · 겹치는 직업 버프<i>⌄</i></summary>'+D.profs.map(p=>'<div class="cpa"><b>'+esc(p.p)+'</b>'+(p.ov?'<small>같이 안 걸림: '+esc(p.ov)+'</small>':'')+'<p>'+p.t.map(t=>esc(t.nm)+' <span class="mute">'+t.sk+'</span>'+(t.drop?' <span class="mute">· '+esc(DGN(t.drop[0]))+' '+t.drop[2]+'%</span>':'')).join('<br>')+'</p></div>').join('')
   +'<div class="cpa"><b>요리</b><p>'+D.cook.map(t=>esc(t.nm)+' <span class="mute">'+t.sk+' · '+esc(DGN(t.drop[0]))+' '+t.drop[2]+'%</span>').join('<br>')+'</p></div></details>';
  h+='<ul class="cprule">'+D.rules.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><p class="mute src">'+esc(D.how)+' · 블리자드 캠핑 소개(10-21)·11-10 핫픽스 정리</p></div>';
  return h}
/* 도서관 책 40권 (data/guides/library-books.json → D_LIB): 반납 퀘스트를 게임에서 불러왔으면 자동 ✓, 가방에 있으면 「가방」, 아니면 손으로 체크 — 미리보기 */
function libSt(c,b){if(b.q&&(c.mq||{})[b.q])return 3;if((c.lib||{})[b.id])return 2;if(c.bag&&c.bag[b.id])return 1;return 0}
function libCard(c){const D=typeof D_LIB!=='undefined'?D_LIB:null;if(!D||!D.books)return '';const B=D.books;const mine=B.filter(b=>b.z!=='오그리마');
  const n=mine.filter(b=>libSt(c,b)>=2).length,bag=mine.filter(b=>libSt(c,b)===1).length;const nx=D.tiers.find(t=>n<t[0]);const f=ui.libf||'left';
  const xy=b=>b.x.toFixed(1)+', '+b.y.toFixed(1);
  let h='<div class="card libc"><div class="hd"><h3>도서관 책</h3><span class="lbn"><b>'+n+'</b>/'+mine.length+'권</span></div>'
   +'<div class="lbt">'+D.tiers.map(t=>'<span class="'+(n>=t[0]?'on':nx===t?'nx':'')+'"><b>'+t[0]+'권</b><small>'+esc(t[3].split(' · ')[0])+(t[1]>1?' · '+t[1]+'레벨':'')+'</small></span>').join('')+'</div>'
   +(nx?'<p class="note">다음 보상까지 <b>'+(nx[0]-n)+'권</b> · '+esc(nx[2].join(' / '))+'</p>':'<p class="note">보상 단계를 다 채웠어요.</p>')
   +(bag?'<p class="lbbag">가방에 '+esc(mine.filter(b=>libSt(c,b)===1).map(b=>b.ko).join(', '))+' — 사서에게 반납하면 돼요</p>':'')
   +'<div class="flt2">'+[['left','남은 책 '+(mine.length-n)],['all','전부 '+B.length]].map(x=>'<button class="'+(f===x[0]?'on':'')+'" data-a="libf" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
  const show=B.filter(b=>f==='all'||libSt(c,b)<2);
  const G={};show.forEach(b=>{(G[b.c+'|'+b.z]=G[b.c+'|'+b.z]||[]).push(b)});
  const here=(c.lpos&&c.lpos.z)||'';const hk=Object.keys(G).find(k=>k.split('|')[1]===here);
  const keys=Object.keys(G).filter(k=>k!==hk).sort((a,b)=>a.split('|')[0]===b.split('|')[0]?G[b].length-G[a].length||a.localeCompare(b):a.split('|')[0]==='동부 왕국'?-1:1);if(hk)keys.unshift(hk);
  let lastC='';
  h+=keys.map(k=>{const [cn,z]=k.split('|');const hd=k===hk?'':cn!==lastC?'<p class="lbcn">'+esc(cn)+'</p>':'';lastC=cn;
    return hd+'<div class="lbz"><h4>'+esc(z)+' <small>'+G[k].length+'권'+(k===hk?' · 지금 있는 지역':'')+'</small></h4>'+G[k].map(b=>{const st=libSt(c,b);const enemy=b.z==='오그리마';
      return '<div class="lbr s'+st+(enemy?' en':'')+'"><button class="lck" data-a="libck" data-k="'+b.id+'" aria-pressed="'+(st>=2)+'"'+(st===3?' disabled':'')+' aria-label="'+esc(b.ko)+' 반납했어요">'+(st>=2?'✓':'')+'</button><span class="m"><b>'+esc(b.ko)+'</b><small>'+(st===3?'반납함(게임 기록) · ':st===1?'가방에 있음 · ':'')+(enemy?'호드 도시 안 · ':'')+esc(b.w||'')+'</small></span><button class="lxy" data-a="waycp" data-k="'+esc('/way '+b.z+' '+b.x.toFixed(1)+' '+b.y.toFixed(1))+'">'+xy(b)+'</button></div>'}).join('')+'</div>'}).join('')||'<p class="empty-st">남은 책이 없어요.</p>';
  return h+'<p class="note">'+esc(D.turn)+'</p>'+(D.note||[]).map(t=>'<p class="mute">'+esc(t)+'</p>').join('')+'<p class="mute src">좌표·안쪽 위치: 와우헤드 포에버 도서관 가이드(11-13) 정리 · 게임에서 불러온 끝낸 퀘스트가 있으면 반납한 책은 저절로 ✓</p></div>'}
function pvTabs(c){if(FV_SUB.some(x=>x[0]===ui.htab)){ui.fvs=ui.htab;ui.htab='fv'}const T=[['town','마을 할 일',()=>townCard(c)],['fv','포에버 콘텐츠',()=>fvCard(c)],['chg','최근 변경',()=>chgCard(c)],['play','사냥 기록',()=>playCard(c)],['jl','플레이 일지',()=>jlCard(c)],['note','메모',()=>notesList(c)],['rep','평판',()=>repCard(c)],['addon','애드온',()=>addonCard(c)]]
    .map(([k,t,f])=>{let x='';try{x=f()}catch(e){}/* 탭 안 작은 제목 앞 이모지는 뺌(탭이 제목 역할) */x=x.replace(/(<h3[^>]*>)\s*(?:\p{Extended_Pictographic}\uFE0F?\s*)+/u,'$1');return [k,t,x]}).filter(x=>x[2]);if(!T.length)return '';
  const on=T.find(x=>x[0]===ui.htab)||T[0];
  return '<div class="card pvtab"><div class="pvtb" role="tablist">'+T.map(([k,t])=>'<button role="tab" aria-selected="'+(k===on[0])+'" class="'+(k===on[0]?'on':'')+'" data-a="htab" data-k="'+k+'">'+t+'</button>').join('')+'</div><div class="pvtp">'+on[2]+'</div></div>'}
/* 🆕 레벨 오르면 할 일 (초보·고수 같이 쓰는 홈 · 미리보기 먼저 2026-11-30)
   위는 쉬운 한 줄 세 개(배울 기술 · 특성 · 지금/다음 지역), 자세한 건 누르면 그 탭. 「레벨 올랐어요」로 애드온 없이도 레벨을 맞추고, 「막혔어요」로 도움 */
const LVT_CAP={human:'스톰윈드',dwarf:'아이언포지',gnome:'아이언포지',nightelf:'다르나서스'};
/* 다음 구간에서 처음 나오는 새 지역 (다음 구간이 지금 지역에서 이어지면 그다음 지역) */
const lvtNext=(S,N)=>{if(!N)return '';const cz=new Set(S?S.z.split(' · '):[]);const z=N.z.split(' · ');return z.find(x=>!cz.has(x))||(S?'':z[0])};
function lvTodo(c){const L=c.lv;const C=D_CLS[c.cls];if(!C)return '';if(!WLD)wldLoad();
  const up=c.seenLv!=null&&L>c.seenLv;const rows=[];
  const R=(ic,t,sub,a,k,right,dim)=>'<div class="trow'+(dim?' dim':'')+'"'+(a?' data-a="'+a+'" data-k="'+k+'"':'')+'><img class="ti" src="'+ic+'" alt="" onerror="this.style.visibility=\'hidden\'"><span class="m"><b>'+t+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</span>'+(right||'')+(a?'<span class="r">›</span>':'')+'</div>';
  /* 1. 배울 기술: 홈 「배울 기술」 칸과 같은 셈 + 가까운 직업 교관 */
  {const ls=C.learns.filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=Math.max(1,c.trn!=null?c.trn:L-2);/* 1레벨 기술은 처음부터 알고 있음 */const todo=ls.filter(l=>l[0]>from&&l[0]<=L);const nx=ls.find(l=>l[0]>L);
    if(todo.length){let who='';if(WLD){/* 지금 동선 지역 → 대도시 순 (다음 구간 지역 교관은 멀 수 있음) */const RT0=routeOf(c);const S0=RT0.find(S=>L>=S.a&&L<=S.b);const zs=new Set(S0?S0.z.split(' · '):[]);if(c.lpos&&c.lpos.z)zs.add(c.lpos.z);const T=(WLD.tr||{})[c.cls]||[];const cap=LVT_CAP[c.race]||'스톰윈드';const t=T.find(t=>zs.has(t[1]))||T.find(t=>t[1]===cap)||T.find(t=>TOWN_CAP.has(t[1]));if(t)who=(townOf(t[1],t[2])||t[1]).split(' · ')[0]}
      const nm=[...new Set(todo.map(l=>l[1]))];
      rows.push(R('img/ui-book.png','기술 '+nm.length+'개 배우기',esc((who?who+' 교관':'직업 교관')+' · '+nm[0]+(nm.length>1?' 외 '+(nm.length-1):'')),'goc','learn','<button class="btn sm tbtn" data-a="trn">배웠어요</button>'))}
    else rows.push(R('img/ui-book.png','기술 다 배움',nx?'다음 '+nx[0]+'레벨':'','goc','learn','',1))}
  /* 2. 특성: 내 특성(게임·전투정보실·앱에서 찍은 것)이 있으면 안 찍은 점수, 없으면 이 레벨 가이드 한 칸 */
  if(L>=10){const sp=specOf(c);const M=c.tal&&c.tal.cls===c.cls&&c.tal.r&&Object.keys(c.tal.r).length?c.tal.r:null;const st=(sp&&sp.steps)||[];
    const tn=k=>C.talents[k]?C.talents[k][0]:'';const ti=k=>C.talents[k]?TICO(C.talents[k][3]):'img/ui-target.png';
    if(M){const free=L-9-Object.values(M).reduce((a,b)=>a+b,0);const nx=st.find(s=>s[0]<=L&&(M[s[1]]||0)<s[2]&&C.talents[s[1]]);
      rows.push(free>0?R(nx?ti(nx[1]):'img/ui-target.png','특성 '+free+'점 남음',nx?'추천 '+esc(tn(nx[1])):'','goc','tal')
        :R('img/ui-target.png','특성 다 찍음','','goc','tal','',1))}
    else{const s1=st.filter(s=>s[0]===L&&C.talents[s[1]]);
      rows.push(s1.length?R(ti(s1[0][1]),'특성 1점','추천 '+esc(tn(s1[0][1])),'goc','tal'):R('img/ui-target.png','특성 1점','가이드대로','goc','tal'))}}
  else if(L>=8&&hlpState('tal10')==='open')rows.push(R('img/ui-target.png','특성은 10레벨부터','','','','',1));
  /* 3. 지역: 지금 동선 구간 + 다음 구간(몇 레벨쯤, 가는 길) */
  {const RT=routeOf(c);const S=RT.find(S=>L>=S.a&&L<=S.b);const N=S?RT[RT.indexOf(S)+1]:RT.find(S=>S.a>L);
    /* 다음 지역 = 다음 구간에서 처음 나오는 새 지역 · 가는 길은 곧 갈 때만 (지금 있는 곳 → 그 지역 첫 퀘스트) */
    const cz=new Set(S?S.z.split(' · '):[]);const nz=lvtNext(S,N);const soon=S&&N&&L>=N.a-1;
    let go='';if(N&&WLD&&(soon||!S)){const q0=N.q.find(x=>x.gz===nz&&x.xy)||N.q.find(x=>x.gz&&x.xy);const s0=S&&S.q.slice().reverse().find(x=>x.gz&&x.xy&&cz.has(x.gz));const A=c.lpos&&c.lpos.z?trvPt(c.lpos.z,[c.lpos.x,c.lpos.y]):s0?trvPt(s0.gz,s0.xy):null;
      if(q0&&A&&q0.gz!==A.z){const g=trvGo(trvNet(c),A,trvPt(q0.gz,q0.xy));if(g&&g.t>=1){/* 한 줄로: 「그리폰 → 배 → 그리폰 · 약 40분」 (어디서 타는지는 퀘스트 탭 동선에) */const ks=g.segs.filter(x=>x.k!=='walk').map(x=>TRV_K[x.k]).filter((x,i,A)=>x!==A[i-1]);go=(ks.length?ks.join(' → '):(c.lv>=40?'탈것':'걸어서'))+' · 약 '+trvMin(g.t)}}}
    if(soon&&nz)rows.push(R('img/ui-quest.png','곧 '+esc(nz),esc(N.a+'레벨'+(go?' · '+go:'')),'tab','quest'));
    else if(S){const zz=S.z.split(' · ');rows.push(R('img/ui-quest.png','지금 '+esc(zz[0])+(zz.length>1?' 외 '+(zz.length-1):''),esc(S.a+'–'+S.b+'레벨'+(N&&nz?' · 다음 '+nz+' '+N.a:'')),'tab','quest'))}
    else if(N)rows.push(R('img/ui-quest.png','다음 '+esc(nz),esc(N.a+'레벨'+(go?' · '+go:'')),'tab','quest'))}
  return '<div class="card lvt"><div class="hd"><h3>'+(up?'🎉 레벨 '+L+'!':'레벨 '+L+' 할 일')+'</h3>'+(up?'<button class="btn sm" data-a="lvseen">확인</button>':L<60?'<button class="btn sm ghost lvb" data-a="lv+">레벨 올랐어요</button>':'')+'</div>'
    +rows.join('')+'<button class="stkb" data-a="stuck">막혔어요?</button></div>'}
/* 🆘 막혔어요: 자주 막히는 일마다 한 화면짜리 답 + 지금 레벨에 맞는 추천 (게임 말은 쉽게) */
const STK=[['q','퀘스트 없음'],['mob','몹이 셈'],['die','죽었어요'],['bag','가방 꽉 참'],['gold','돈 없음'],['dg','던전 가기']];
/* 💡 기본 설명(몹 색깔 · 탱·힐·딜 · 죽었을 때처럼 대부분 아는 것): 처음 한 번만 펼치고 그다음엔 접은 한 줄 (사용자 2026-11-30)
   설정: once 처음만(기본) · always 늘 펼침 · off 안 보기 — 이 기기에서만(글씨 크기처럼). seen = 이미 펼쳐 본 설명 */
const HLP_K=LSK('wowf_help');
function hlpGet(){try{const o=JSON.parse(localStorage.getItem(HLP_K)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return {}}}
function hlpPut(o){try{localStorage.setItem(HLP_K,JSON.stringify(o))}catch(e){}}
const hlpMode=()=>({once:1,always:1,off:1})[hlpGet().m]?hlpGet().m:'once';
/* 이 설명을 지금 펼칠지: 'open' · 'fold'(접은 한 줄) · 'off'(안 보임). 처음 펼친 건 본 걸로 적되, 이번에 연 동안은 계속 펼침 */
function hlpState(id){const H=hlpGet();const m=hlpMode();ui.hlpOpen=ui.hlpOpen||{};if(ui.hlpOpen[id]||m==='always')return 'open';if(m==='off')return 'off';
  const seen=H.seen||{};if(!seen[id]){seen[id]=1;H.seen=seen;H.m=m;hlpPut(H);ui.hlpOpen[id]=1;return 'open'}return 'fold'}
function hlpBox(id,items,need){items=items.filter(Boolean);if(!items.length)return '';const st=hlpState(id);const ul='<ul class="stl">'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  if(st==='open')return '<div class="hlp">'+ul+'</div>';
  if(st==='fold')return '<details class="hlp"><summary>기본 설명</summary>'+ul+'</details>';
  /* 꺼 뒀어도 이 상황에 보여 줄 게 설명뿐이면 「이번만 보기」 */
  return need?'<p class="note hlpoff">설명 꺼 둠 · <button class="lnk" data-a="hlpo" data-k="'+id+'">보기</button></p>':''}
function stuckSheet(c){const L=c.lv;const k=ui.stk||'q';const li=a=>{a=a.filter(Boolean);return a.length?'<ul class="stl">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':''};
  const btn=(t,a,kk)=>'<button class="btn sm" data-a="'+a+'"'+(kk!=null?' data-k="'+esc(kk)+'"':'')+'>'+t+'</button>';
  const RT=routeOf(c);const S=RT.find(S=>L>=S.a&&L<=S.b);const N=S?RT[RT.indexOf(S)+1]:RT.find(S=>S.a>L);
  let h='<div class="sh"><h2>막혔어요</h2><button class="x" data-a="close">✕</button></div><div class="chips wr stkc">'+STK.map(([id,t])=>'<button class="chip'+(k===id?' on':'')+'" data-a="stk" data-k="'+id+'">'+t+'</button>').join('')+'</div><div class="stka">';
  /* 위: 지금 내 상황(레벨·지역·가방·돈) — 늘 보임 · 아래: 기본 설명 — 처음만 펼침 · 글은 짧은 구절로 (사용자 2026-11-30 「요즘 사람들 글 안 읽어」) */
  if(k==='q'){const n=qlN(c);const nz=N?lvtNext(S,N):'';
    h+=li([S?'맞는 곳: <b>'+esc(S.z.split(' · ').join(' · '))+'</b> ('+S.a+'–'+S.b+')':'',
      n>=QL_MAX-2?'퀘스트창 거의 꽉 참 ('+n+'/'+QL_MAX+') → 안 할 건 포기':'',
      '다 했으면 → '+(nz?'<b>'+esc(nz)+'</b>('+N.a+') 또는 ':'')+'던전 퀘스트'])
      +hlpBox('q',['노란 <b>!</b> 받기 · 노란 <b>?</b> 반납'])
      +'<div class="stbt">'+btn('받을 곳','tab','quest')+btn('던전 퀘스트','tab','dungeon')+'</div>'}
  else if(k==='mob'){let nu=0;try{nu=upRowsOf(c,upgrades(c,L,ui.ifil||'ok'),[]).rows.length}catch(e){}
    h+=li([nu?'바꿀 장비 <b>'+nu+'칸</b> → 바꾸면 쉬워요':''])
      +hlpBox('mob',['이름 색: <b>회색·초록</b> 쉬움 · <b>노랑</b> 비슷 · <b>주황·빨강</b> 셈 · 해골 10레벨↑',
        '<b>금색 용 테두리</b> = 정예 → 여럿이','힘들면 낮은 퀘스트 · 파티'],!nu)
      +'<div class="stbt">'+(nu?btn('바꿀 장비','tab','gear'):'')+btn('기술 배웠나','goc','learn')+'</div>'}
  else if(k==='die')h+=hlpBox('die',['「영혼 풀어주기」 → 시체까지 달려가 「되살아나기」','영혼의 치유사는 장비가 더 닳아요','빨간 장비 → 무기·방어구 상인에서 수리'],true);
  else if(k==='bag'){let sell=null;if(c.bag){if(!BAGDB)bagDbLoad();else try{const R0=bagSort(c);const sb=R0.G.sell.concat(R0.G.done.filter(x=>x.I.sell>0)).filter(x=>x.where==='bag');if(sb.length)sell={n:sb.length,sum:sb.reduce((n,x)=>n+x.I.sell*x.n,0)}}catch(e){}}
    h+=li([sell?'팔 것 <b>'+sell.n+'개</b> · 모두 '+goldTxt(sell.sum):'',c.bag?'':'애드온으로 가방을 불러오면 팔 것을 골라 줘요'])
      +hlpBox('bag',['<b>회색</b> 템 → 아무 상인에게','가방: 잡화 상인 · 경매장','안 쓰는 건 대도시 <b>은행</b>'])
      +(sell?'<div class="stbt">'+btn('팔 것 보기','htab','town')+'</div>':'')}
  else if(k==='gold')h+=li([c.gold!=null?'가진 돈 '+goldTxt(c.gold):'',L<40&&c.cls!=='paladin'&&c.cls!=='warlock'?'40레벨 탈것 <b>100골드</b> 모으기':''])
      +hlpBox('gold',['회색 템 · 안 쓰는 장비 팔기','천·가죽·약초·광석 → 경매장','채집 전문기술 하나 배우기','훈련비는 남겨 두기'],c.gold==null&&L>=40);
  else if(k==='dg'){const D=dgNow(L).slice(0,3);const me2=ROLE[c.cls+'/'+c.spec]||'';
    h+=(D.length?'<div class="stdg">'+D.map(d=>'<button class="trow" data-a="dgo" data-k="'+esc(d.slug)+'"><span class="m"><b>'+esc(d.ko)+'</b><span>'+d.lo+'–'+d.hi+' · '+esc(d.loc||'')+'</span></span><span class="r">›</span></button>').join('')+'</div>':'<p class="note">'+(L<13?'첫 던전은 13레벨쯤':'맞는 던전 없음')+'</p>')
      +li([me2?'내 역할: <b>'+esc(me2)+'</b>':''])
      +hlpBox('dg',['던전 찾기 없음 → 채팅 · 길드로 모으기','5명: <b>탱커</b> 1 · <b>힐러</b> 1 · <b>딜러</b> 3','던전 퀘스트 먼저 받기'])}
  return h+'</div>'}
function home(c){const L=c.lv;const C=D_CLS[c.cls];let h='<div class="wrap">';
  if(c.seenLv==null||c.seenLv>L)c.seenLv=L;const up=L>c.seenLv;
  if(PV){const X=myXp(c),r=xpRate(c);const pc=X?Math.round(X.cur/X.max*100):0,rp=X&&X.rest?Math.min(100-pc,Math.round(X.rest/X.max*100)):0;const left=X&&r?Math.max(1,Math.round((X.max-X.cur)/r*60)):0;
    h+='<div class="pvst"><b>레벨 '+L+'</b><span class="pvx" role="progressbar" aria-label="경험치" aria-valuenow="'+pc+'"><i style="width:'+pc+'%"></i>'+(rp?'<u style="left:'+pc+'%;width:'+rp+'%"></u>':'')+'<em>'+(X?'경험치 '+pc+'%'+(rp?' · 휴식 +'+rp+'%':''):'게임에서 불러오면 경험치가 보여요')+'</em></span>'+(left?'<small>다음 레벨<br><b>약 '+pvHm(left)+'</b></small>':'')+'</div>'}
  else h+='<h2 class="hh">레벨 '+L+' <small>지금 할 일</small>'+(myXp(c)?'<span class="hxp" title="게임에서 불러온 경험치"><i style="width:'+Math.round(myXp(c).cur/myXp(c).max*100)+'%"></i><b>경험치 '+Math.round(myXp(c).cur/myXp(c).max*100)+'%</b>'+(myXp(c).rest?'<em>휴식 '+Math.round(myXp(c).rest/myXp(c).max*100)+'%</em>':'')+'</span>':'')+'</h2>';
  /* PC(두 줄)는 오른쪽 「챙길 것」 맨 위에, 휴대폰은 맨 위에 */const LT=PVE?lvTodo(c):'';const wide=window.innerWidth>=1000;
  if(PVE){if(!wide)h+=LT}else if(up)h+='<div class="lvup"><b>🎉 레벨 '+L+' 달성!</b><button class="btn sm" data-a="lvseen">확인</button></div>';
  /* 1. 퀘스트: 다음 갈 곳 (홈의 중심) */
  const sec=routeOf(c).find(S=>L>=S.a&&L<=S.b);const i1=h.length;
  if(sec){const P=nowPlan(c,sec);const PS=planStats(c,P);const all=PS.all,dn=PS.dn;
    /* 퀘스트 탭 레벨업 단계와 같은 순서·같은 거르기(stHubs = ui._st) — 예전엔 마을 묶음 순서(nowPlan)라 1번이 퀘스트 탭 1단계와 달랐고, 「다 했어요」로 받은 퀘스트(c.ql)도 받기 수에 그대로 셌음.
       퀘스트 자료가 아직 없으면 예전처럼 마을 묶음에서(받은 퀘스트는 뺌) */
    const ql=c.ql||{};const gOk=y=>!y.done&&!y.prof&&y.q.min<=L&&!ql[y.q.id],tOk=y=>!y.done&&!y.prof;const HB=stHubs(c);
    const next=HB?HB.slice(0,3).map(x=>({nm:x.place.replace(/ \(\d+, \d+\)$/,''),sub:x.zone,again:x.again,g:x.g,t:x.t}))
      :P.filter(x=>x.get.some(gOk)||x.turn.some(tOk)).slice(0,3).map(x=>{const m=x.n.match(/^(.*?) \((\d+), (\d+)\)$/);return {nm:x.npc?x.npc+' 근처':m?m[1]:x.n,sub:x.z+(x.npc?' '+x.n:''),again:x.again,g:x.get.filter(gOk).length,t:x.turn.filter(tOk).length}});
    h+='<div class="card hq"><div class="hd"><h3><img class="hic" src="img/qget.png" alt="">다음 갈 곳</h3><button class="more" data-a="tab" data-k="quest"><b>'+dn+'/'+all+'</b> 퀘스트 ›</button></div>'
     +'<div class="pbar"><i style="width:'+(all?Math.round(dn/all*100):0)+'%"></i></div>'
     +(next.length?next.map((x,i)=>{const g=x.g,t=x.t;return '<button class="row" data-a="tab" data-k="quest"><span class="hno">'+(i+1)+'</span><span class="m"><span class="nm">'+esc(x.nm)+(x.again?' <small class="agn2">다시 들르기</small>':'')+'</span><span class="sub">'+esc(x.sub)+'</span></span><span class="hqb">'+(g?'<span>'+QMK.g+g+'</span>':'')+(t?'<span>'+QMK.r+t+'</span>':'')+'</span></button>'}).join(''):'<p class="note">이 구간 퀘스트를 다 끝냈어요 👍 레벨을 올려 보세요.</p>')+'</div>'}
  else h+='<div class="card"><p class="note">이 레벨 동선 자료가 없어요. 퀘스트 탭 지도에서 찾아보세요.</p></div>';
  /* 2. 챙길 것: 기술 · 장비 · 던전 · 곧 생기는 것 */
  const ls=(C?C.learns:[]).filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=c.trn!=null?c.trn:L-2;const todo=ls.filter(l=>l[0]>from&&l[0]<=L);const nextLearn=ls.find(l=>l[0]>L);
  /* 홈 「바꿀 장비」도 장비 탭에서 고른 출처(퀘스트만·던전만…)를 따름: 예전엔 늘 퀘스트+던전으로 세서 「퀘스트만」인데 던전 템이 나왔음 */
  /* 장비 탭 「바꿀 것」과 같은 줄(upRowsOf: 추천 + 가방·은행 템) — 예전엔 추천만 세어 가방 템이 있으면 숫자가 달랐음 */const U=upRowsOf(c,upgrades(c,L,ui.ifil||'ok'),[]).rows;
  /* 지금 갈 던전: 내게 좋은 템(보스 드랍+퀘스트 보상)·남은 퀘스트가 많은 순 */
  const D=dgNow(L).map(d=>{const S=dgState(c,d);const qg=S.left.reduce((n,q)=>n+q.rw.map(id=>IT.get(id)).filter(it=>it&&usable(it,c)&&!ownedOf(c,it.id)&&((bestSlot(it,c)||{}).g||0)>.01).length,0);const nNow=S.ups.filter(x=>(x.it.lv||0)<=L).length;d._v={g:S.ups.length+qg,now:nNow,later:S.ups.length-nNow,qg,q:S.left.length,all:S.all};return d}).sort((a,b)=>(a._v.all-b._v.all)||(b._v.g*2+b._v.q)-(a._v.g*2+a._v.q)||(a.fit-b.fit));
  const tip=[[5,'전문기술(수습)을 배울 수 있어요'],[10,'전문기술 숙련 등급과 특성이 열려요'],[20,'전문기술 전문 등급을 배울 수 있어요'],[35,'전문기술 장인 등급을 배울 수 있어요'],[40,(c.cls==='paladin'||c.cls==='warlock')?'직업 탈것 퀘스트와 이중 특성이 열려요':'탈것(훈련 100골드, 말 함께 받음)과 이중 특성이 열려요'],[60,'만렙! 빠른 탈것 훈련은 1,000골드 · 던전 장비와 레이드 준비']].find(t=>t[0]>=L&&t[0]<=L+3);
  const row=(ic,t,sub,a,k,right,dim)=>'<div class="trow'+(dim?' dim':'')+'" data-a="'+a+'" data-k="'+k+'"><img class="ti" src="'+ic+'" alt=""><span class="m"><b>'+t+'</b><span>'+sub+'</span></span>'+(right||'')+'<span class="r">›</span></div>';
  /* 챙길 것: 기술·장비·던전을 한눈에 보는 세 칸(숫자 크게) + 레벨별 할 일 */
  const tile=(ic,t,big,sub,a,k,btn,dim)=>'<div class="htile'+(dim?' dim':'')+'" data-a="'+a+'" data-k="'+k+'"><span class="hth"><img src="'+ic+'" alt=""><b>'+t+'</b></span><span class="hbig">'+big+'</span><small>'+sub+'</small>'+(btn||'')+'</div>';
  const i2=h.length;h+='<div class="htiles'+(PVE?' two':'')+'">';
  if(!PVE)h+=todo.length?tile('img/ui-book.png','배울 기술',todo.length+'<i>개</i>',esc(todo.filter(l=>l[3]).map(l=>l[1]).slice(0,2).join(', ')||'랭크 올리기'),'goc','learn','<button class="btn sm tbtn" data-a="trn">배웠어요</button>')
    :tile('img/ui-book.png','배울 기술','✓','다 배웠어요'+(nextLearn?' · 다음 '+nextLearn[0]+'레벨':''),'goc','learn','',1);
  const NEW=U.filter(x=>(x.it.ob||x.it.lv)>=L-1);
  h+=U.length?tile('img/ui-shield.png','바꿀 장비',U.length+'<i>칸</i>',NEW.length?'🆕 새 템 '+NEW.length+'개 · '+esc(NEW[0].it.nm):esc(U[0].it.nm),'tab','gear'):tile('img/ui-shield.png','바꿀 장비','✓','지금 장비가 제일 좋아요','tab','gear','',1);
  h+=D.length?tile('img/eye.png','갈 던전',D.length+'<i>곳</i>',esc(D[0].ko)+(D[0]._v.g?' · ⭐ 좋은 템 '+D[0]._v.g+(D[0]._v.later?' ('+D[0]._v.later+'개는 레벨 오르면)':''):''),'dgo',D[0].slug):tile('img/eye.png','갈 던전','–',L<13?'13레벨쯤부터':'맞는 던전 없음','tab','dungeon','',1);
  h+='</div>';
  {const ms=msRows(c);if(ms)h+='<div class="card todo"><div class="hd"><h3>📌 레벨별 할 일</h3></div>'+ms+'</div>'}
  if(!PV)try{h+=townCard(c)}catch(e){}
  const i3=h.length;const adC=(PV?pvTabs(c):chgCard(c)+playCard(c)+jlCard(c)+notesList(c)+repCard(c)+addonCard(c))+'<button class="syl'+(syOn()?' on':'')+'" data-a="chars">'+(syOn()?'📱💻 기기 연동 켜짐'+(SY.err?' · ⚠ '+esc(SY.err):SY.at?' · '+armAgo(SY.at)+' 맞춤':''):'📱💻 휴대폰·컴퓨터 자동 연동 켜기')+' ›</button>';
  /* PC: 빈 공간에 퀘스트창 · 바꿀 장비 · 던전 → 왼쪽(갈 곳·퀘스트창·던전) / 오른쪽(할 일·장비) 두 줄 */
  if(window.innerWidth>=1000){const hq=h.slice(i1,i2),td=h.slice(i2,i3);h=h.slice(0,i1);let qlC='',gC='',dC='';const ql=c.ql||{};const ids=Object.keys(ql).map(Number);
    if(ids.length&&QDB){const R=ids.filter(id=>ql[id]===2&&QDB.has(id)).map(id=>QDB.get(id));const G={};R.forEach(q=>{const z=(q.r&&q.r[1])||q.z;G[z]=(G[z]||0)+1});
      qlC+='<div class="card hpc"><div class="hd"><h3>🎒 퀘스트창</h3><button class="more" data-a="hgo" data-k="log"><b>'+ids.length+'/'+QL_MAX+'</b> 보기 ›</button></div><p class="note">반납 가능 <b>'+R.length+'</b>개 · 하는 중 '+(ids.length-R.length)+'개</p>'
        +(R.length?'<div class="hpz">'+Object.entries(G).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([z,n])=>'<span>'+esc(z)+' <b>'+n+'</b></span>').join('')+'</div>':'')+'</div>'}
    else qlC+='<div class="card hpc"><div class="hd"><h3>🎒 퀘스트창</h3></div><p class="note">게임 퀘스트창을 가져오면 반납할 곳·정리할 퀘스트를 알려 줘요.</p><button class="btn sm ghost" data-a="imp">🧩 게임에서 불러오기</button></div>';
    if(U.length)gC+='<div class="card hpc"><div class="hd"><h3>⬆️ 바꾸면 좋은 장비</h3><button class="more" data-a="tab" data-k="gear">'+U.length+'개 ›</button></div>'+U.slice(0,3).map(x=>upRow(c,x)).join('')+'</div>';
    if(D.length)dC+='<div class="card hpc"><div class="hd"><h3>🏰 지금 갈 만한 던전</h3><button class="more" data-a="tab" data-k="dungeon">던전 ›</button></div>'+D.map(d=>[d,dgState(c,d)]).sort((x,y)=>x[1].all-y[1].all).slice(0,4).map(([d,S])=>'<div class="trow" data-a="dgo" data-k="'+d.slug+'"><span class="m"><b>'+esc(d.ko)+(S.all?' <span class="dgok">✅ 퀘스트 다 함</span>':'')+'</b><span>'+d.lo+'–'+d.hi+'레벨 · '+esc(d.loc||'')+(S.Q.length?' · 퀘스트 '+S.done.length+'/'+S.Q.length:'')+(S.inLog.length?' · 퀘스트창 '+S.inLog.length:'')+(d._v&&d._v.g?' · <b class="hl">⭐ 좋은 템 '+[d._v.now?'지금 '+d._v.now:'',d._v.later?'레벨 오르면 '+d._v.later:'',d._v.qg?'퀘스트 보상 '+d._v.qg:''].filter(Boolean).join(' · ')+'</b>':'')+'</span></span><span class="r">›</span></div>').join('')+'</div>';
    h+='<div class="hcols"><div>'+hq+qlC+dC+'</div><div>'+(wide?LT:'')+td+gC+adC+'</div></div>'}
  else h+=adC;
  return h+'</div>'}
function groupBy(arr,f){const m=new Map();arr.forEach(x=>{const k=f(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)});return [...m.entries()]}
function abIcon(name,C){if(!C)return '';const l=C.learns.find(x=>x[1]===name);if(l)return l[5];const t=Object.values(C.talents||{}).find(v=>v[0]===name);return t?t[3]:''}
function abChip(name,icon,extra,dim){return '<span class="ab'+(dim?' no':'')+'">'+(icon?'<span class="ic" style="background-image:url('+ICO(icon)+')"></span>':'')+esc(name)+(extra?' <span class="l">'+esc(extra)+'</span>':'')+'</span>'}
/* 애드온으로 가져온 가방·은행에 있는지 */
const ownedOf=(c,id)=>c.bag&&c.bag[id]?'bag':c.bank&&c.bank[id]?'bank':null;
const ownTag=(c,id)=>{const o=ownedOf(c,id);return o?'<span class="owt">'+(o==='bag'?'🎒 가방에 있어요':'🏦 은행에 있어요')+'</span>':''};
/* 내 가방·은행의 낄 수 있는 템 전부: 칸마다 지금 것과 비교 */
function bagAll(c){const w=wOf(c);const out=[];
  [['bag',c.bag||{}],['bank',c.bank||{}]].forEach(([where,B])=>Object.keys(B).forEach(k=>{const id=+k;const it=IT.get(id);if(!it||out.some(x=>x.it.id===id)||Object.values(c.eq||{}).includes(id))return;
    const ok=usable(it,c)&&!(it.lv>c.lv&&!it.est&&!it.nr);const lvUp=usable(it,c)&&it.lv>c.lv&&!it.est&&!it.nr;/* 착용 레벨 제한 없는 템(nr)은 지금 낄 수 있음 */let best=null;SLOTS.forEach(([sl])=>{if(!fits(it,sl,c))return;const cur=eqIt(c,sl);const g=sc(it,sl,w,c)-sc(cur,sl,w,c);if(!best||g>best.g)best={slot:sl,g,cur}});
    if(!best)return;out.push({it,slot:best.slot,g:best.g,cur:best.cur,where,ok,lvUp,n:B[k]})}));
  return out}
/* 🏘️ 마을 들를 때 할 일: 마을(거점)별로 기술 배우기 · 반납 · 받을 퀘스트 · 팔 것 · 은행 · 전문기술 승급을 한 장에 */
const TOWN_CAP=new Set(['스톰윈드','아이언포지','다르나서스']);
function townOf(zone,xy){if(!zone)return null;if(TOWN_CAP.has(zone))return zone;if(!xy)return null;const x=Array.isArray(xy)?xy[0]+','+xy[1]:String(xy);const h=qHub(zone,{xy:x,gz:zone,gv:''});return h&&h[1]<50?h[0]+' · '+zone:null}
function townCard(c){if(!QDB){qdbLoad();return ''}if(!WLD)wldLoad();const L=c.lv;const T=new Map();const add=(town,k,v)=>{if(!town)return;let t=T.get(town);if(!t){t={town,cap:TOWN_CAP.has(town),e:{}};T.set(town,t)}(t.e[k]=t.e[k]||[]).push(v)};
  const rt=myRoute(c);const here=new Set(rt.zs);if(c.lpos&&c.lpos.z)here.add(c.lpos.z);
  /* 반납: 다 한 퀘스트 */for(const [id,v] of Object.entries(c.ql||{})){if(v!==2)continue;const X=QDB.get(+id);if(!X||!X.r||!X.r[2])continue;add(townOf(X.r[1]||X.z,X.r[2]),'turn',{id:+id,nm:X.n})}
  /* 받을 퀘스트: 레벨업 동선 앞 12단계 */
  {if(!ui._st)try{recView(c)}catch(e){}(ui._st||[]).slice(0,12).forEach(s=>{if(s.type!=='get')return;const tw=townOf(s.zone,s.xy);s.items.forEach(it=>add(tw,'get',{id:it.q.id,nm:it.q.nm}))})}
  /* 기술 배우기: 내 직업 교관이 있는 마을 (지금 지역·수도) */
  {const C=D_CLS[c.cls];const ls=(C?C.learns:[]).filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=c.trn!=null?c.trn:L-2;const todo=ls.filter(l=>l[0]>from&&l[0]<=L);
   if(todo.length&&WLD)((WLD.tr||{})[c.cls]||[]).forEach(t=>{const tw=townOf(t[1],t[2]);if(tw&&(here.has(t[1])||TOWN_CAP.has(t[1])))add(tw,'learn',{n:todo.length,who:t[0],names:todo.map(l=>l[1])})})}
  /* 전문기술 승급: 숙련도가 등급 끝에 닿음 → 수도 */
  {const up=Object.entries(c.profLv||{}).filter(([,v])=>v&&v[1]<300&&v[0]>=v[1]-5);if(up.length)TOWN_CAP.forEach(z=>up.forEach(([nm,v])=>add(z,'prof',{nm,cur:v[0],max:v[1]})))}
  /* 가방: 팔 것은 어느 마을 상인이든 · 은행은 수도 */
  {const R=c.bag&&BAGDB?bagSort(c):null;if(c.bag&&!BAGDB)bagDbLoad();if(R){const sb=R.G.sell.concat(R.G.done.filter(x=>x.I.sell>0)).filter(x=>x.where==='bag');const bk=R.G.bank.filter(x=>x.where==='bag');
    if(bk.length)TOWN_CAP.forEach(z=>add(z,'bank',{n:bk.length}));ui._townSell=sb.length?{n:sb.length,sum:sb.reduce((n,x)=>n+x.I.sell*x.n,0)}:null}}
  const W={turn:3,get:2,learn:3,prof:2,bank:1,sell:0};
  let L2=[...T.values()].map(t=>{let sc=0;for(const k in t.e)sc+=W[k]*(k==='learn'||k==='bank'?1:t.e[k].length);if(t.e.learn)t.e.learn=[t.e.learn[0]];const zn=t.town.split(' · ').pop();return Object.assign(t,{sc,near:here.has(zn)})}).filter(t=>t.sc>0);
  /* 지금 지역 마을 2곳(점수 순) + 할 일이 가장 많은 수도 1곳 · 더 보기면 전부 */
  L2.sort((a,b)=>(b.near-a.near)||(b.sc-a.sc));
  if(!ui.townAll){const nr=L2.filter(t=>t.near&&!t.cap).slice(0,2);const cp=L2.filter(t=>t.cap).sort((a,b)=>b.sc-a.sc)[0];const rest=L2.filter(t=>!nr.includes(t)&&t!==cp);L2=nr.concat(cp?[cp]:[]);while(L2.length<3&&rest.length)L2.push(rest.shift())}else L2=L2.slice(0,8);
  if(!L2.length&&!ui._townSell)return '';
  /* 팔 것은 어느 마을 상인이든 되니 맨 위 마을에만 */if(ui._townSell&&L2[0])L2[0].e.sell=[ui._townSell];
  if(!L2.length)return '';
  const qa=L=>L.slice(0,3).map(x=>'<button class="lnk" data-a="qopen" data-k="'+x.id+'">'+esc(x.nm)+'</button>').join(PV?'<i class="sep">·</i>':', ')+(L.length>3?' 외 '+(L.length-3)+'개':'');
  const line=(ic,txt)=>'<li><span class="ti">'+ic+'</span><span>'+txt+'</span></li>';
  const lk=(k,lab,n,txt)=>'<li class="tk"><span class="k k-'+k+'">'+lab+'</span><b class="c">'+n+'</b><span class="v">'+txt+'</span></li>';
  let h='<div class="card town"><div class="hd"><h3>🏘️ 마을 들를 때 할 일</h3>'+(T.size>3?'<button class="more" data-a="townall">'+(ui.townAll?'접기':'더 보기')+'</button>':'')+'</div>';
  /* 미리보기: 마을마다 카드 한 장 — 할 일은 아이콘·개수 칸(누르면 아래에 목록), 글은 눌렀을 때만 */
  if(PV)h+=L2.map((t,i)=>{const e=t.e;const [tn,tz]=t.town.split(' · ');const A=[];
    if(e.get)A.push(['get','img/qget.png','받기',e.get.length]);
    if(e.turn)A.push(['turn','img/qturn.png','반납',e.turn.length]);
    if(e.learn)A.push(['learn','img/ui-book.png','기술',e.learn[0].n]);
    if(e.prof)A.push(['prof','trade_blacksmithing','승급',e.prof.length]);
    if(e.sell)A.push(['sell','inv_misc_coin_01','팔기',e.sell[0].n]);
    if(e.bank)A.push(['bank','inv_box_01','은행',e.bank[0].n]);
    const op=ui.townk&&ui.townk.startsWith(i+'|')?ui.townk.split('|')[1]:null;
    let x='';
    if(op==='get'||op==='turn'){const L=e[op];x=L.map(q=>'<button class="tq" data-a="qopen" data-k="'+q.id+'"><img src="img/'+(op==='get'?'qget':'qturn')+'.png" alt=""><span>'+esc(q.nm)+'</span><i>›</i></button>').join('')}
    else if(op==='learn'){const l=e.learn[0];x='<p class="tkx"><b>'+esc(l.who)+'</b>에게 배울 기술</p><div class="tkc">'+l.names.map(n=>'<span>'+esc(n)+'</span>').join('')+'</div><button class="tkb" data-a="tab" data-k="class">직업 탭에서 보기 ›</button>'}
    else if(op==='prof')x=e.prof.map(p=>'<p class="tkx"><b>'+esc(p.nm)+'</b> 숙련도 '+p.cur+'/'+p.max+' · 다음 등급 교관에게 배워요</p>').join('');
    else if(op==='sell')x='<p class="tkx">상인에게 팔아도 되는 것 <b>'+e.sell[0].n+'개</b>'+(e.sell[0].sum?' · 약 '+goldTxt(e.sell[0].sum):'')+'</p><button class="tkb" data-a="gobag">가방 정리에서 보기 ›</button>';
    else if(op==='bank')x='<p class="tkx">은행에 넣어 둘 재료 <b>'+e.bank[0].n+'개</b></p><button class="tkb" data-a="gobag">가방 정리에서 보기 ›</button>';
    return '<div class="twc'+(t.near?' near':'')+'"><div class="twh"><b>'+esc(tn)+'</b>'+(tz?'<small>'+esc(tz)+'</small>':'')+(t.near?'<span class="tag gd">지금 지역</span>':'')+'</div>'
      +'<div class="tka">'+A.map(([k,ic,lab,n])=>'<button class="'+(op===k?'on':'')+'" data-a="townk" data-k="'+i+'|'+k+'" aria-expanded="'+(op===k)+'">'+gic(ic)+'<b>'+n+'</b><small>'+lab+'</small></button>').join('')+'</div>'
      +(x?'<div class="tkp">'+x+'</div>':'')+'</div>'}).join('');
  else h+=L2.map(t=>{const e=t.e;let li='';
    if(e.turn)li+=line('📜','반납 <b>'+e.turn.length+'개</b>: '+qa(e.turn));
    if(e.get)li+=line('❗','받기 <b>'+e.get.length+'개</b>: '+qa(e.get));
    if(e.learn)li+=line('📘','기술 <b>'+e.learn[0].n+'개</b> 배우기 · '+esc(e.learn[0].who)+' <small>'+esc(e.learn[0].names.slice(0,3).join(', '))+'</small>');
    if(e.prof)li+=line('⚒️',e.prof.map(p=>esc(p.nm)+' <b>승급</b> ('+p.cur+'/'+p.max+')').join(' · '));
    if(e.bank)li+=line('🏦','은행에 넣을 재료 <b>'+e.bank[0].n+'개</b>');
    if(e.sell)li+=line('💰','상인에게 팔 것 <b>'+e.sell[0].n+'개</b>'+(e.sell[0].sum?' · 약 '+goldTxt(e.sell[0].sum):''));
    return '<div class="twn"><b class="tn">'+esc(t.town)+(t.near?' <span class="tag gd">지금 지역</span>':'')+'</b><ul>'+li+'</ul></div>'}).join('');
  return h+'</div>'}
/* 🧹 가방 정리 도우미: 불러온 가방·은행을 「퀘스트에 씀 · 팔아도 됨 · 내 전문기술 재료 · 은행·경매장」으로 (item-bag.txt는 열 때 받음) */
let BAGDB=null,BAGL=false;
function bagDbLoad(force){if(BAGDB||BAGL||!dTry('bag',force))return;BAGL=true;dGet('data/qdb/item-bag.txt?v='+((D_VER&&D_VER.bag)||'0')).then(t=>{const M=new Map();t.split('\n').forEach(l=>{if(!l)return;const f=l.split('|');M.set(+f[0],{nm:f[1],q:+f[2],cls:+f[3],sell:+f[4],ic:f[5]||''})});BAGDB=M;delete DERR.bag;rerender(true)}).catch(()=>{BAGL=false;DERR.bag=Date.now();rerender(true)})}
/* 「추천으로 빈 칸 채우기」 계획: 장비를 복사해 실제 채우기와 같은 순서로 [칸, 템 번호(null=비움)] — 미리보기 버튼 숫자도 이걸로 셈 */
let FPN=null;
function fillPlan(c,quick){const t=Object.assign({},c,{eq:Object.assign({},c.eq||{})});const cv=ui.tab==='gear'?dspView(t):t;/* 둘째 특성 화면이면 그 특성 추천으로 (장비 칸은 같은 것) */const P=[];
  /* 이미 낀 칸은 잠금: 빼거나 바꾸지 않음 (BiS QA P1) — 예전엔 보조만 낀 채 주무기가 비어 있으면 양손 무기를 넣으면서 보조를 지웠음(28특성 중 22) */
  const lock=new Set(Object.keys(c.eq||{}).filter(s=>c.eq[s]));const L=c.lv,M=ui.ifil||'ok';
  const put=(s,id)=>{t.eq[s]=id;P.push([s,id])};
  /* 보조를 이미 꼈으면 빈 주무기엔 양손 대신 가장 좋은 한손 (양손으로 바꾸기는 칸 창에서 직접) */
  const one=()=>{const ng=new Set(cv.nogo||[]),p1=p1Out(cv);const x=cands(cv,'main',L,M).find(x=>x.it.sl!=='2h'&&x.it.id!==t.eq.off&&!ng.has(x.it.id)&&!p1(x.it));return x&&x.it};
  const take=o=>{if(o.slot==='main'&&o.it.sl==='2h'&&t.eq.off){if(lock.has('off')){const m=one();if(m&&!t.eq.main)put('main',m.id);return}put('main',o.it.id);delete t.eq.off;P.push(['off',null]);return}put(o.slot,o.it.id)};
  for(let r=0;r<4;r++){const U=upgrades(cv,L,M).filter(o=>o.empty&&!t.eq[o.slot]&&!offLocked(cv,o.slot));if(!U.length)break;let n=0;for(const o of U){if(t.eq[o.slot]||offLocked(cv,o.slot)||(o.slot==='off'&&o.it.id===t.eq.main)||(o.slot==='main'&&o.it.id===t.eq.off)||uqClash(t,o.it.id,o.slot))continue;/* 같은 차례에 고유 장착 묶음 둘(장인 등급 다리·손)을 같이 넣지 않게 */const k=P.length;take(o);if(P.length>k)n++}if(!n)break}
  /* 채운 칸끼리 다시 보기 (BiS QA P2): 세트 효과·적중 상한처럼 다른 칸과 같이 봐야 하는 점수 때문에 채운 뒤 바로 「바꿀 것」이 남던 것(11특성 81건).
     이번에 채운 칸만 · 「바꿀 것」 후보를 하나씩 끼워 보고 전체 점수(eqScore, 세트 효과 포함)가 0.5 넘게 오를 때만 바꿈 → 되돌아가는 일 없음 · 원래 낀 칸은 그대로
     quick = 버튼 숫자 셀 때(채울 칸 수만 필요): 다시 보기는 건너뜀(그리기 느려지지 않게) */
  if(!quick)for(let r=0;r<12;r++){const U=upgrades(cv,L,M).filter(o=>!o.empty&&o.g>.5&&!lock.has(o.slot)&&t.eq[o.slot]&&!(o.slot==='main'&&o.it.sl==='2h'&&lock.has('off'))&&!(o.slot==='off'&&o.it.id===t.eq.main)&&!(o.slot==='main'&&o.it.id===t.eq.off));
    const s0=eqScore(cv);let done=false;
    for(const o of U){const sv=Object.assign({},t.eq);t.eq[o.slot]=o.it.id;if(o.slot==='main'&&o.it.sl==='2h')delete t.eq.off;const g=eqScore(cv)-s0;Object.keys(t.eq).forEach(k=>delete t.eq[k]);Object.assign(t.eq,sv);
      if(g>.5){take(o);done=true;break}}
    if(!done)break}
  return P}
/* 채우기 계획을 끝까지 적용했을 때 새로 채워지는 칸 수 (같은 칸을 채운 뒤 바꾼 것은 한 번) */
function fillN(c,P){const e=Object.assign({},c.eq||{});for(const [s,id] of P){if(id==null)delete e[s];else e[s]=id}return Object.keys(e).filter(s=>e[s]&&!(c.eq||{})[s]).length}
function myMatIds(c){const S=new Set();const mine=new Set(c.profs||[]);(typeof PROFS!=='undefined'?PROFS:[]).filter(p=>mine.has(p.ko)).forEach(p=>(p.steps||[]).forEach(st=>String(st[4]||'').split(/\s*,\s*|\s*\/\s*/).forEach(t=>{const nm=t.replace(/\s*\(.*\)$/,'').replace(/\s+\d+(?:~\d+)?(\s*등)?$/,'').trim();const id=(typeof D_MATID!=='undefined')&&(D_MATID[nm]||D_MATID[nm.replace(/\s*(꽃잎|잎사귀)$/,'')]);if(id)S.add(id);/* 재봉술 단계엔 두루마리만 적혀 있음 — 그 원재료 옷감(양모·비단 등)도 내 재료 */const cl=p.ko==='재봉술'&&/두루마리$/.test(nm)&&typeof D_MATID!=='undefined'&&D_MATID[nm.replace(/두루마리$/,'옷감')];/* 옷감으로 두루마리를 만드는 건 재봉술뿐 — 가죽세공 등은 두루마리 자체가 재료 */if(cl)S.add(cl)})));return S}
function questItemNames(c){const N=new Set();for(const id of Object.keys(c.ql||{})){const X=QDB&&QDB.get(+id);((X&&X.t)||[]).forEach(t=>{if(t[0]==='수집'&&t[1])N.add(t[1])});/* 아이템으로 시작한 퀘스트(장인의 계약서 등)는 그 아이템도 있어야 끝낼 수 있음 */if(X&&X.g&&X.g[3]==='item'&&X.g[0])N.add(X.g[0]);const d=QD.get(+id);((d&&d.wf&&d.wf.t)||[]).forEach(t=>{if(t[0])N.add(t[0])})}
  (ui._st||[]).forEach(s=>s.items.forEach(it=>(it.q.cnt||[]).forEach(o=>N.add(o[0]))));return N}
/* 아이템 이름 → 그 아이템을 쓰는 퀘스트(모으기 목표 · 아이템으로 시작) — 가방 정리에서 「어느 퀘스트·몇 레벨」 보여 주기 */
let QIX=null,QIX_SRC=null;
function qItemIdx(){if(!QDB)return null;if(QIX&&QIX_SRC===QDB)return QIX;const M=new Map();
  const add=(nm,id,how)=>{if(!nm)return;let a=M.get(nm);if(!a)M.set(nm,a=[]);if(!a.some(y=>y.id===id))a.push({id,how})};
  QDB.forEach((X,id)=>{(X.t||[]).forEach(t=>{if(t[0]==='수집')add(t[1],id,'모으기')});if(X.g&&X.g[3]==='item')add(X.g[0],id,'시작')});
  QD.forEach((d,id)=>{((d&&d.wf&&d.wf.t)||[]).forEach(t=>add(t[0],+id,'모으기'))});
  QIX=M;QIX_SRC=QDB;return M}
/* 상태: 1 퀘스트창 · 2 반납만 남음 · 0 아직 안 받음 · 3 끝냄 — 퀘스트창 → 안 받음 → 끝냄 순, 같으면 낮은 레벨부터 */
function itemQuests(c,nm){const M=qItemIdx();if(!M)return [];const ql=c.ql||{},mq=c.mq||{};/* 끝냄 = 퀘스트 창 「끝냈어요」·던전 퀘스트·레벨업 길잡이 체크 다 (mqDone) — 예전엔 mq만 봐서 던전·길잡이에서 끝낸 퀘스트 템이 「아직 안 받음」으로 나왔음 */const st=id=>ql[id]===2?2:ql[id]?1:(mq[id]||(QDB.get(id)&&mqDone(c,QDB.get(id))))?3:0;
  return (M.get(nm)||[]).map(y=>({...y,X:QDB.get(y.id),s:st(y.id)})).filter(y=>y.X&&(y.s===1||y.s===2||(qdbOk(c,y.X)&&!exOut(c,y.X)))).sort(iqCmp)}
const iqCmp=(a,b)=>{const rk=s=>s===1||s===2?0:s===0?1:2;return rk(a.s)-rk(b.s)||(a.X.lv||0)-(b.X.lv||0)||String(a.X.n).localeCompare(String(b.X.n),'ko',{numeric:true})};
function bagSort(c){if(!BAGDB)return null;const eqd=new Set(Object.values(c.eq||{}).map(Number));const E=new Map(bagAll(c).map(x=>[x.it.id,x]));const QN=questItemNames(c);const MM=myMatIds(c);const W=new Set((c.wish||[]).map(Number));
  const G={q:[],done:[],sell:[],mat:[],bank:[],other:[]};let sellSum=0,doneSum=0;
  [['bag',c.bag||{}],['bank',c.bank||{}]].forEach(([where,B])=>Object.entries(B).forEach(([k,n])=>{const id=+k;if(eqd.has(id))return;const T0=IT.get(id)||{};const I=BAGDB.get(id)||{nm:T0.nm||('아이템 #'+id),q:{p:0,c:1,u:2,r:3,e:4,l:5}[T0.q]??1,cls:T0.sl?(T0.cs&&T0.cs[0]==='2'?2:4):-1,sell:0,ic:T0.ic||''};const x={id,n,where,I};
    /* 퀘스트 템인데 쓰는 퀘스트를 다 끝냈으면 「이제 필요 없어요」(팔거나 버려도 됨) — 예전엔 끝낸 뒤에도 「퀘스트에 써요」에 남았음 */
    if(I.cls===12||QN.has(I.nm)){const Q=QN.has(I.nm)?null:itemQuests(c,I.nm);if(Q&&Q.length&&Q.every(y=>y.s===3)){G.done.push(x);if(I.sell>0)doneSum+=I.sell*n;x.qs=Q;return}G.q.push(x);return}
    /* 아직 할 수 있는 퀘스트에 내는 템(반납용 장비·회색 재료 등)은 퀘스트창에 없어도 팔 것에 넣지 않음 — 예전엔 산악인의 망토(퀘스트 565 반납)·해골 조각이 「팔아도 돼요」로 나왔음 */
    const qNeed=()=>itemQuests(c,I.nm).some(y=>y.s!==3&&!hordeQ(y.id));
    const e=E.get(id);
    if(e){if(e.ok&&e.g>.5||e.lvUp||W.has(id)||(I.q||0)>=3){G.other.push(x);return}if(I.sell>0&&qNeed()){G.q.push(x);return}if(I.sell>0){G.sell.push(x);sellSum+=I.sell*n;x.why=e.ok?'지금 낀 게 더 좋아요':'못 끼는 장비'}else G.other.push(x);return}
    if(I.q===0&&I.sell>0){if(qNeed()){G.q.push(x);return}G.sell.push(x);sellSum+=I.sell*n;x.why='잡동사니';return}
    if(I.cls===7||I.cls===5){if(MM.has(id))G.mat.push(x);else G.bank.push(x);return}
    G.other.push(x)}));
  return {G,sellSum,doneSum}}
/* 아이콘 그림이 안 열릴 때 밑에 깔리는 물음표 그림 */
const IC_Q='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#2a241b"/><text x="16" y="23" font-size="20" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8a7a5a">?</text></svg>');
function bagSortCard(c){if(!c.bag)return '';if(!QDB)qdbLoad();if(!BAGDB){bagDbLoad();return '<div class="card bgs"><h3>🧹 가방 정리</h3>'+ldNote('bag','아이템 자료를 불러오는 중…')+'</div>'}
  const R=bagSort(c);if(!R)return '';const {G,sellSum,doneSum}=R;
  const ql=q=>['p','c','u','r','e','l'][q]||'c';
  /* 아이콘: 게임 아이콘(자료에 있으면) · 없으면 종류별 기본 그림 */
  const DEF={0:'inv_potion_51',1:'inv_misc_bag_07',2:'inv_sword_04',4:'inv_chest_cloth_21',5:'inv_misc_dust_02',7:'inv_fabric_linen_01',9:'inv_scroll_03',12:'inv_misc_note_01',15:'inv_misc_gear_01'};
  const icOf=x=>{const it=IT.get(x.id);const n=x.I.ic||(it&&it.ic)||DEF[x.I.cls]||'inv_misc_questionmark';return 'url('+ICO(n)+'),url('+IC_Q+')'};
  /* 「책 이름 - 10쪽」처럼 쪽만 다른 것은 한 줄로 */
  const grp=L=>{const M=new Map(),out=[];L.forEach(x=>{const m=x.I.nm.match(/^(.+?)\s*-\s*(\d+)쪽$/);if(!m){out.push(x);return}let g=M.get(m[1]);if(!g){g={...x,I:{...x.I,nm:m[1]},pages:[],n:0,qs:[]};M.set(m[1],g);out.push(g)}g.pages.push(+m[2]);(x.qs||[]).forEach(y=>{if(!g.qs.some(z=>z.id===y.id))g.qs.push(y)});g.n+=x.n;if(x.where==='bank')g.where='bank'});
    M.forEach(g=>{g.pages.sort((a,b)=>a-b);g.qs.sort(iqCmp)});return out};
  const row=(x,k)=>{const q=x.I.q==null?1:x.I.q;const sub=[];
    if(x.pages)sub.push(x.pages.length+'장 · '+x.pages.join('·')+'쪽');
    if(x.where==='bank')sub.push('<i class="bk">은행</i>');
    if(x.why)sub.push('<i class="why">'+esc(x.why)+'</i>');
    /* 💰 경매장 시세: 팔 것은 경매장이 상점보다 꽤 비쌀 때만(수수료 5% 빼고 1.5배·10실버 넘게), 은행·경매장 묶음은 시세가 있으면 늘 */
    if(!x.pages&&(k==='sell'||k==='done'||k==='bank')){const A=k==='bank'?ahGet(c,x.id):bagAhBetter(c,x);if(A&&!A.none)sub.unshift('<i class="ahb'+(k==='bank'?' s':'')+'">경매장 개당 '+ahG(A.u)+(k!=='bank'&&x.I.sell?' · 상점의 '+Math.floor(A.u*.95/x.I.sell)+'배':'')+'</i>')}
    const pr=(k==='sell'||k==='done')&&x.I.sell?'<span class="pr">'+goldTxt(x.I.sell*x.n)+'</span>':'';
    /* 끝낸 퀘스트 템: 어느 퀘스트에 썼는지 */if(k==='done'&&x.qs&&x.qs.length)sub.unshift('<span class="qln">「'+esc(x.qs[0].X.n)+'」'+(x.qs.length>1?' 외 '+(x.qs.length-1)+'개':'')+' 끝냄</span>');
    const Q=k==='q'&&x.qs&&x.qs.length?x.qs:null;
    if(PV&&k==='q'&&!Q)sub.unshift('<span class="qln none">어느 퀘스트인지 자료에 없어요</span>');
    if(Q){const t=Q[0],allDone=Q.every(y=>y.s===3);const pill=t.s===1||t.s===2?'<i class="qst s'+t.s+'">'+QST[t.s]+'</i>':allDone?'<i class="qst s3">끝낸 퀘스트</i>':'';
      sub.unshift('<span class="qln">「'+esc(t.X.n)+'」 '+(t.X.lv||'?')+'레벨'+(Q.length>1?' 외 '+(Q.length-1)+'개':'')+'</span>'+(PV?'':pill));
      return '<details class="bgq"><summary class="bgi"><span class="ic q-'+ql(q)+'" style="background-image:'+icOf(x)+'">'+(x.n>1&&!x.pages?'<em>'+x.n+'</em>':'')+'</span><span class="m"><b class="q'+q+'">'+esc(x.I.nm)+'</b><small>'+sub.join(' ')+'</small></span>'+(PV?pill:'')+'<i class="cv"></i></summary><div class="bgqs">'
        +Q.map(y=>'<button class="bgqq" data-a="qopen" data-k="'+y.id+'"><b>'+esc(y.X.n)+'</b><small>'+(y.X.lv||'?')+'레벨'+(y.X.m?' (받기 '+y.X.m+'레벨부터)':'')+' · '+esc(y.X.z||'')+(y.how==='시작'?' · 이 아이템으로 시작':'')+' <i class="qst s'+y.s+'">'+QST[y.s]+'</i></small></button>').join('')+'</div></details>'}
    return '<div class="bgi"><span class="ic q-'+ql(q)+'" style="background-image:'+icOf(x)+'">'+(x.n>1&&!x.pages?'<em>'+x.n+'</em>':'')+'</span><span class="m"><b class="q'+q+'">'+esc(x.I.nm)+'</b>'+(sub.length?'<small>'+sub.join(' ')+'</small>':'')+'</span>'+pr+'</div>'};
  /* 나머지(물약·음식·도안·열쇠·장비 등)도 빠짐없이: 종류 이름을 붙여 「가방에 두기」로 */
  const QST=['아직 안 받음','퀘스트창','반납만 남음','끝냄'];
  G.q.forEach(x=>{x.qs=itemQuests(c,x.I.nm)});
  const KIND={0:'물약·음식',1:'가방',2:'장비',4:'장비',9:'도안·조리법',13:'열쇠',15:'기타'};
  G.other.forEach(x=>{if(!x.why)x.why=KIND[x.I.cls]||'기타'});
  const ahB=L=>{const n=L.filter(x=>!x.pages&&bagAhBetter(c,x)).length;return n?' · 경매장이 더 비싼 것 '+n+'개':''};
  const SEC=[['q','inv_misc_note_06','퀘스트에 써요','누르면 어느 퀘스트에 쓰는지 · 몇 레벨인지 나와요',G.q,true],['done','inv_misc_note_02','이제 필요 없어요','끝낸 퀘스트 템 · 팔거나 버려도 돼요'+(doneSum?' · 상점에 팔면 약 '+goldTxt(doneSum):'')+ahB(G.done),G.done,true],['sell','inv_misc_coin_01','팔아도 돼요',((sellSum?'상점에 팔면 약 '+goldTxt(sellSum):'')+ahB(G.sell)).replace(/^ · /,''),G.sell,true],
    ['mat','inv_fabric_linen_01','내 전문기술 재료',(c.profs||[]).join('·'),G.mat,false],['bank','inv_box_01','은행·경매장으로',(c.profs||[]).length?'내 전문기술에 안 쓰는 재료':'전문기술을 앱에 넣으면 쓰는 재료는 따로 빼 줘요',G.bank,false],['keep','inv_misc_bag_10','가방에 두기','물약·음식·도안·열쇠·장비 등 — 장비는 아래 「내 가방·은행 장비」에서 비교',G.other,false]];
  const sec=([k,e,t,sub,L,open])=>{if(!L.length)return '';const R2=grp(L.slice().sort((a,b)=>a.I.nm.localeCompare(b.I.nm,'ko')));
    return '<details class="bgsg g-'+k+'"'+(open?' open':'')+'><summary>'+gic(e,'e')+'<b>'+t+'</b><span class="n">'+L.length+'</span>'+(sub?'<small>'+sub+'</small>':'')+'<i class="cv"></i></summary><div class="bgl">'+R2.map(x=>row(x,k)).join('')+'</div></details>'};
  let h='<div class="card bgs"><div class="bgh"><h3>🧹 가방 정리</h3>'+(c.imported?'<small>'+armAgo(c.imported.t)+' 가져온 가방·은행</small>':'')+'</div>';
  const tiles=SEC.filter(x=>x[4].length);
  const TL={q:'퀘스트',done:'필요 없음',sell:'팔 것',mat:'내 재료',bank:'은행·경매',keep:'가방에 두기'};
  /* 미리보기: 위 칸이 곧 탭 — 누른 칸의 목록만 아래에 (같은 제목이 두 번 나오지 않게) */
  if(PV&&tiles.length){const on=tiles.find(x=>x[0]===ui.bagk)||tiles[0];const [k0,,t0,sub0,L0]=on;
    h+='<div class="bgt pv" role="tablist">'+tiles.map(([k,e,t,,L])=>'<button role="tab" class="t g-'+k+(k===k0?' on':'')+'" data-a="bagk" data-k="'+k+'" aria-selected="'+(k===k0)+'">'+gic(e,'lg')+'<b>'+L.length+'</b><small>'+TL[k]+'</small></button>').join('')+'</div>';
    h+='<div class="bgpv g-'+k0+'"><div class="bgph"><b>'+t0+'</b>'+(sub0?'<small>'+sub0+'</small>':'')+'</div><div class="bgl">'+grp(L0.slice().sort((a,b)=>a.I.nm.localeCompare(b.I.nm,'ko'))).map(x=>row(x,k0)).join('')+'</div></div>'}
  else{if(tiles.length)h+='<div class="bgt">'+tiles.map(([k,e,t,,L])=>'<span class="t g-'+k+'">'+gic(e,'lg')+'<b>'+L.length+'</b><small>'+TL[k]+'</small></span>').join('')+'</div>';
  h+=SEC.map(sec).join('')}
  if(!tiles.length)h+='<p class="note">정리할 게 없어요.</p>';
  return h+'<p class="note bgn">장비 비교는 아래 「내 가방·은행 장비」에서 봐요 · 고급(파랑) 이상·찜한 템은 팔 것에서 뺐어요.</p></div>'}
function bagView(c){return bagSortCard(c)+bagView0(c)}
function bagView0(c){const A=bagAll(c);if(!c.bag)return '<div class="card"><p class="note">게임 애드온으로 가방·은행을 가져오면, 안에 든 장비를 지금 낀 것과 비교해 줘요.</p><button class="btn sm" data-a="imp">🧩 게임에서 가져오기</button></div>';
  const up=A.filter(x=>x.ok&&x.g>.5).sort((a,b)=>b.g-a.g),same=A.filter(x=>x.ok&&x.g<=.5&&x.g>=-.5),down=A.filter(x=>x.ok&&x.g<-.5).sort((a,b)=>a.g-b.g),soon=A.filter(x=>x.lvUp).sort((a,b)=>a.it.lv-b.it.lv),no=A.filter(x=>!x.ok&&!x.lvUp);
  const row=x=>'<div class="row tap bgr" data-a="cmpq" data-k="'+x.slot+':'+x.it.id+'">'+itIcon(x.it)+'<span class="m"><span class="sub">'+(x.where==='bank'?'🏦 은행':'🎒 가방')+(x.cur?' · 지금: '+esc(x.cur.nm):' · 지금 비어 있음')+'</span><span class="nm"><em class="slc">'+SLOT_KO[x.slot]+'</em>'+itName(x.it)+'</span>'+diffHtml(x.it,x.cur,c)+'</span>'
    +(x.ok?(x.g>.5?'<button class="btn sm" data-a="equip" data-k="'+x.slot+'" data-id="'+x.it.id+'">끼기 +'+(x.g>=10?Math.round(x.g):x.g.toFixed(1))+'</button>':'<span class="gain '+(x.g<-.5?'no" style="color:var(--bad)':'no')+'">'+(x.g<-.5?'−'+(x.g<=-10?Math.round(-x.g):(-x.g).toFixed(1))+'점':'비슷해요')+'</span>'):'<span class="gain no">'+(x.lvUp?x.it.lv+'레벨부터':'못 껴요')+'</span>')+'</div>';
  const at=c.imported?armAgo(c.imported.t)+' 가져온 가방·은행':'';
  let h='<div class="card"><h3>🎒 내 가방·은행 장비 <small class="mute">'+A.length+'개 · '+at+'</small></h3>'+(c.bank?'':'<p class="note">은행은 게임에서 한 번 열고 다시 가져오면 같이 보여요.</p>');
  if(!A.length)h+='<p class="note">가방·은행에 낄 수 있는 장비가 없어요.</p>';
  if(up.length)h+=gSec('good','끼면 좋아져요',up.length,'')+up.map(row).join('');
  if(same.length)h+=gSec('same','비슷해요',same.length,'')+same.map(row).join('');
  if(soon.length)h+=gSec('soon','레벨 오르면 낄 수 있어요',soon.length,'')+soon.map(row).join('');
  if(down.length)h+=gSec('bad','지금 게 더 좋아요',down.length,'팔거나 정리해도 돼요')+down.map(row).join('');
  if(no.length)h+='<details class="bgno"><summary>🚫 이 직업·레벨로 못 끼는 것 '+no.length+'개</summary>'+no.map(row).join('')+'</details>';
  return h+'</div>'}
/* 바꿀 것들을 얻는 곳별로 묶기: 던전 한 번 · 퀘스트 · 몹 · 상인 */
/* 지금 레벨 구간 동선: 지역·퀘스트·계획에 넣은 던전 */
function myRoute(c){const L=c.lv;const R=routeOf(c);const S=R.find(S=>L>=S.a&&L<=S.b)||R.find(S=>S.a>L);const N=S?R[R.indexOf(S)+1]:null;
  const zs=new Set([].concat(S?S.z.split(' · '):[],N&&N.a<=L+3?N.z.split(' · '):[]));const q=new Set([].concat(S?S.q.map(x=>x.id):[],N&&N.a<=L+3?N.q.map(x=>x.id):[]));
  return {zs,q,dg:new Set(c.pdg||[])}}
const onRouteQ=(rt,q)=>!!q&&(rt.q.has(q)||(QDB&&QDB.get(q)&&rt.zs.has(QDB.get(q).z)));
function upPlaces(c,U){const M=new Map();const rt=myRoute(c);
  U.forEach(x=>{if(ownedOf(c,x.it.id)||!(x.g>=.5||x.empty))return;const S=srcLeft(x.it,c).filter(srcSure);const s=S.find(s=>s.k===0)||S.find(s=>s.k===1)||S[0];if(!s)return;
    let k,nm,ic,a=null,ak=null;
    let on=false;
    if(s.k===0||(s.k===1&&/^dg:/.test(s.href||''))){const dg=s.dg||(s.href||'').replace('dg:','').split('#')[0];const d=DG[dg];k='dg:'+dg;nm=(d?d.ko:s.dn||'던전')+(d?' · '+d.lo+'–'+d.hi:'');ic='🏰';a='dgo';ak=dg;on=rt.dg.has(dg)}
    else if(s.k===1){const q=srcQid(s);k='q:'+(q||s.qn);nm='퀘스트 「'+s.qn+'」'+((c.ql||{})[q]?' · 퀘스트창에 있어요':'');ic='📜';if(q){a='qopen';ak=q};on=!!(c.ql||{})[q]||onRouteQ(rt,q)}
    else if(s.k===5){k='v:'+s.label;nm=s.label.replace('상인 · ','상인 ');ic='🛒'}
    else{k='m:'+s.label;nm=s.label.replace('드랍 · ','')+' 잡기';ic='⚔️'}
    const g=M.get(k)||{k:ak,a,nm,ic,its:[],g:0,on};g.its.push(x);g.g+=x.g;M.set(k,g)});
  return [...M.values()].sort((a,b)=>(b.on-a.on)||b.its.length-a.its.length||b.g-a.g)}
/* 가방·은행 템 중 지금보다 좋은 것 */
function bagUps(c){const w=wOf(c);const out=[];const seen=new Set();
  [['bag',c.bag||{}],['bank',c.bank||{}]].forEach(([where,B])=>Object.keys(B).forEach(k=>{const id=+k;const it=IT.get(id);if(!it||seen.has(id)||!usable(it,c)||(it.lv>c.lv&&!it.est&&!it.nr)/* 착용 레벨 제한 없는 템은 지금 낄 수 있음(bagAll과 같게) */||Object.values(c.eq||{}).includes(id))return;
    let best=null;SLOTS.forEach(([sl])=>{if(!fits(it,sl,c)||offLocked(c,sl))return;const cur=eqIt(c,sl);if(cur&&cur.id===id)return;const g=sc(it,sl,w,c)-sc(cur,sl,w,c);if(g>.5&&(!best||g>best.g))best={it,slot:sl,g,base:sc(cur,sl,w,c),where}});
    if(best){seen.add(id);out.push(best)}}));
  return out.sort((a,b)=>b.g-a.g)}
/* 🎮 애드온 툴팁용 추천 코드: WFR1;U:번호-점수×10-칸.…;W:찜 */
function wfrCode(c){const U=[];const seen=new Set();SLOTS.forEach(([sl])=>{if(offLocked(c,sl))return;bestFor(c,sl,c.lv,ui.ifil||'ok').slice(0,6).forEach(x=>{if(seen.has(x.it.id))return;seen.add(x.it.id);U.push(x.it.id.toString(36)+'-'+Math.max(1,Math.round(x.g*10))+'-'+sl)})});
  const W=(c.wish||[]).map(id=>(+id).toString(36));const P=rwPicks(c).map(([q,i])=>q.toString(36)+'-'+i.toString(36));
  const N=nextStops(c).map(x=>x.join('~'));
  /* 게임 안 길 안내(애드온 v3.7): 레벨업 탭 단계 = 종류~곳~지역~x~y~퀘스트번호들 */
  const S=navSteps(c).map(x=>x.join('~'));
  return {code:'WFR1;U:'+U.join('.')+';W:'+W.join('.')+';P:'+P.join('.')+';N:'+N.join('^')+';S:'+S.join('^'),n:U.length,w:W.length,p:P.length,nx:N.length,ns:S.length}}
/* 지금 구간 레벨업 단계(퀘스트 탭 「레벨업」이 그리는 ui._st, 이동 시간 순) — 홈 「다음 갈 곳」·퀘스트창 경고가 퀘스트 탭과 같은 곳을 가리키게.
   퀘스트 탭 레벨업을 그리는 중이면 그 단계를 그대로, 아니면 새로 셈(여정 줄에서 다른 구간을 골라 둔 것 ui.pz는 빼고 지금 구간으로) */
function stCur(c){if(!QDB)return null;if(ui.tab==='quest'&&ui.qmode==='rec'&&ui._st&&ui.pz==null)return ui._st;const pz=ui.pz;ui.pz=null;ui._st=null;try{recView(c)}catch(e){}finally{ui.pz=pz}return ui._st||null}
/* 그 단계에서 받기·반납하는 곳을 순서대로 [{place,zone,g,t,again}] — 바로 이어지는 같은 곳은 합치고, 나중에 다시 오면 「다시 들르기」. 받기·반납이 없고 하기만 남았으면 하기 곳 */
function stHubs(c){const ST=stCur(c);if(!ST)return null;const H=[],seen=new Set();const put=(s,g,t)=>{const k=s.zone+'|'+s.place;const l=H[H.length-1];if(l&&l.k===k){l.g+=g;l.t+=t;return}H.push({k,place:s.place,zone:s.zone,g,t,again:seen.has(k)});seen.add(k)};
  ST.forEach(s=>{const g=s.items.filter(it=>it.type==='get').length,t=s.items.filter(it=>it.type==='turn').length;if(g||t)put(s,g,t)});if(!H.length)ST.forEach(s=>put(s,0,0));return H}
function navSteps(c){try{if(!QDB)return [];if(ui.tab!=='quest'||ui.qmode!=='rec'||!ui._st)recView(c);const ST=ui._st||[];const cl=t=>String(t||'').replace(/[~^;]/g,' ').trim();const T={get:'g',do:'d',turn:'t'};
  const SP=[];ST.forEach(s=>{if(!s.mix){SP.push(s);return}s.items.forEach(it=>{const l=SP[SP.length-1];if(l&&l._m===s&&l.type===it.type)l.items.push(it);else SP.push(Object.assign({},s,{type:it.type,items:[it],mix:0,_m:s}))})});/* 마을에서 묶은 단계(반납·받기)는 종류별로 나눠 보냄 — 애드온은 단계마다 받기/하기/반납 하나만 앎 */
  return SP.slice(0,25).map(s=>[T[s.type]||'d',cl(s.place).slice(0,40),cl(s.zone),s.xy?Math.round(s.xy[0]*10)/10:'',s.xy?Math.round(s.xy[1]*10)/10:'',[...new Set(s.items.map(it=>it.q.id))].map(i=>i.toString(36)).join('.')])}catch(e){return []}}
/* 게임 /wfh 다음 용: 지금 구간에서 남은 들를 곳 6개 [곳, 지역, x, y, 할 퀘스트 수] */
function nextStops(c){const L=c.lv;const S0=routeOf(c).find(S=>L>=S.a&&L<=S.b);if(!S0)return [];const cl=t=>String(t||'').replace(/[~^;]/g,' ').trim();
  return nowPlan(c,S0).filter(H=>H.i<97&&(H.get.some(x=>!x.done&&!x.prof)||H.turn.some(x=>!x.done))).slice(0,6).map(H=>{const m=String(H.n).match(/^(.*?) \((\d+), (\d+)\)$/);const xy=H.xy||(m?[+m[2],+m[3]]:null);
    return [cl(H.npc?H.npc:(m?m[1]:H.n)),cl(H.z),xy?Math.round(xy[0]):'',xy?Math.round(xy[1]):'',H.get.filter(x=>!x.done&&!x.prof).length+H.turn.filter(x=>!x.done).length]})}
/* 퀘스트 보상 고르기: 퀘스트창·지금/다음 구간·던전 퀘스트 중 「골라 받는 보상」이 있는 것 → [퀘스트, 템] */
/* 이 템을 얻는 곳이 「하나 고르기」 퀘스트 하나뿐이면 그 퀘스트 번호 */
function pickOneQ(it){const S=(it.src||[]).map(i=>SRC[i]).filter(Boolean);if(!S.length||S.some(s=>s.k!==1))return 0;const qs=[...new Set(S.map(s=>srcQid(s)).filter(Boolean))];if(qs.length!==1)return 0;const ch=rwChoices(qs[0]);return ch.length>=2&&ch.includes(it.id)?qs[0]:0}
function rwChoices(id){const R=qRw(id);if(R&&R.ch&&R.ch.length)return R.ch.map(x=>x[0]);const d=dgOfQ(id);const q=d&&d.q.find(x=>x.id===id);return q&&q.choose&&q.rw.length>1?q.rw:[]}
function rwPickFor(c,id){const ch=rwChoices(id);if(ch.length<2)return 0;const pk=(c.rwPick||{})[id];if(pk&&ch.includes(pk))return pk;let bi=0,bg=.01;ch.forEach(i=>{const it=IT.get(i);if(it&&usable(it,c)&&!clothNo(c,it)){const b=bestSlot(it,c);if(b&&b.g>bg){bg=b.g;bi=i}}});return bi}
function rwPicks(c){const L=c.lv;const ids=new Set(Object.keys(c.ql||{}).map(Number));Object.keys(c.rwPick||{}).forEach(k=>ids.add(+k));
  routeOf(c).filter(S=>S.b>=L-1&&S.a<=L+6).forEach(S=>S.q.forEach(q=>{if(q.id)ids.add(q.id)}));dgNow(L).forEach(d=>dqOf(c,d).forEach(q=>ids.add(q.id)));
  const out=[];ids.forEach(id=>{const i=rwPickFor(c,id);if(i)out.push([id,i])});return out.slice(0,150)}
function wfrSheet(c){/* 이중 특성: 장비 탭에서 보고 있는 특성 기준 추천 */const cv=dspView(c);const R=wfrCode(cv);return '<div class="sh"><h2>🎮 게임 툴팁에 앱 추천 넣기</h2><button class="x" data-a="close">✕</button></div>'+(cv._dsp===2?'<p class="note">둘째 특성(<b>'+esc(specOf(cv).name)+'</b>) 기준 추천이에요.</p>':'')
  +'<p class="note">게임에서 템에 마우스를 올리면 「<b>와포 추천 · 머리 지금보다 +11</b>」, 찜한 템은 「⭐ 앱에서 찜한 템」이 붙어요. 칸마다 추천 6개까지, 모두 <b>'+R.n+'개</b>'+(R.w?' · 찜 '+R.w+'개':'')+'.'+(R.p?' 퀘스트 보상 고르기 <b>'+R.p+'개</b>도 들어 있어서, 퀘스트를 반납할 때 고를 템을 알려 줘요 (애드온 v3.2).':'')+(R.nx?' 게임에서 <code>/wfh 다음</code> 하면 앱 동선의 다음 갈 곳 '+R.nx+'곳을 보여 줘요.':'')+'</p>'+(R.ns?'<p class="note ok">🧭 <b>게임 안 길 안내 '+R.ns+'단계</b>도 들어 있어요. 넣으면 화면에 다음 목적지와 방향 화살표가 뜨고, 퀘스트를 받거나 반납하면 저절로 다음 단계로 넘어가요. 끄고 켜기: <code>/wfh 길</code> (애드온 v3.7)</p>':'')
  +'<ol class="imps"><li>아래 코드를 <b>복사</b></li><li>게임 채팅창에 <code>/wfh 추천</code> → 뜬 칸에 <b>Ctrl+V</b> → 확인</li></ol>'
  +'<textarea class="inp" rows="4" readonly onclick="this.select()">'+esc(R.code)+'</textarea><button class="btn full" data-a="wfrcp">코드 복사</button>'
  +'<p class="note">장비를 바꾸거나 레벨이 오르면 추천이 달라지니, 가끔 새로 넣어 주세요. 애드온 v3부터 돼요.</p>'}
/* 템 능력치 한 줄 (내 직업에 중요한 순) — 점수만 보면 감이 안 와서 */
const dif2=(a,b,c)=>b?diffHtml(a,b,c).replace('<span class="dif">','<span class="dif"><em>지금보다</em> '):'';
/* 주문력·치유량이 같이 붙은 템: 힐러는 치유량, 나머지는 주문력 하나만 */
/* 포에버는 적중·치명타가 근접·주문 공통(normST)이라 같은 값이면 「적중 %」를 한 번만 보여 줌 */
const SHDUP=(k,st)=>(k==='shit'&&Math.abs((st.hit||0)-(st.shit||0))<.01)||(k==='scrit'&&Math.abs((st.crit||0)-(st.scrit||0))<.01);
const dupSH=(k,st,w)=>(k==='shit'&&st.hit===st.shit&&(w.hit||0)>=(w.shit||0))||(k==='hit'&&st.hit===st.shit&&(w.shit||0)>(w.hit||0))||(k==='scrit'&&st.crit===st.scrit&&(w.crit||0)>=(w.scrit||0))||(k==='crit'&&st.crit===st.scrit&&(w.scrit||0)>(w.crit||0))||(w.heal&&!(w.sp>0)?(k==='sp'&&st.heal>=st.sp):(k==='heal'&&st.sp>=st.heal));
function itStats(it,c){if(!it||!it.st)return '';const w=wOf(c);const st=w.armor&&it.st.bar?Object.assign({},it.st,{armor:it.st.bar}):it.st;const ks=Object.keys(st).filter(k=>STAT_KO[k]&&st[k]&&!dupSH(k,st,w)&&!(k==='armor'&&!w.armor&&it.cs!=='4.6'));
  if(!ks.length)return '';ks.sort((a,b)=>((w[b]||0)*Math.abs(st[b])+(b==='dps'?99:0))-((w[a]||0)*Math.abs(st[a])+(a==='dps'?99:0)));
  return '<span class="its">'+ks.map(k=>{const v=st[k];const pct=/ %$/.test(STAT_KO[k]);const nm=k==='dps'?'초당 공격력':pct?STAT_KO[k].slice(0,-2):STAT_KO[k];const use=(w[k]||(k==='dps'&&(w.dps||w.rdps)))?'':' class="dim"';
    return '<i'+use+'>'+nm+' '+(v<0?'−':'')+(k==='dps'||(pct&&Math.abs(v)%1)?Math.abs(v).toFixed(1):Math.round(Math.abs(v)))+(pct?'%':'')+'</i>'}).join('')+'</span>'}
/* 바꿀 것 한 줄 (접힘): 칸·템·핵심 능력치·이득 → 누르면 지금보다·얻는 곳·버튼 */
/* 바꿀 것 한 화면: 가방 템 + 지금 바꿀 것(곧 더 좋은 게 오면 한 줄 덧붙임) + 곧만 있는 칸, 위에 얻는 곳 칩 */
/* 바꿀 것 줄: 지금 레벨 추천 + 가방·은행 템(70% 넘게 좋으면 가방 것 먼저) + 레벨 오르면 바꿀 것 — 미리보기 캐릭터 창 칸 표시도 같은 줄을 씀 */
/* farU = 6~10레벨 뒤에 얻는 것: 5레벨 안에 더 좋은 게 없을 때만 「다음 템」으로 씀 */
function upRowsOf(c,nowU,soonU,farU){const BU=bagUps(c);const bagBy={};BU.forEach(x=>{if(!bagBy[x.slot])bagBy[x.slot]=x});
  const soonBy={};soonU.forEach(x=>{soonBy[x.slot]=x});const farBy={};(farU||[]).forEach(x=>{farBy[x.slot]=x});
  const nxOf=x=>{const ok=s=>s&&s.it.id!==x.it.id&&s.g>x.g+1;return ok(soonBy[x.slot])?soonBy[x.slot]:ok(farBy[x.slot])?farBy[x.slot]:null};
  let rows=[];const used=new Set();
  nowU.forEach(x=>{const b=bagBy[x.slot];if(b&&b.g>=x.g*.7){rows.push(Object.assign({bag:1},b));used.add(x.slot);return}rows.push(Object.assign({},x,{nx:nxOf(x)}));used.add(x.slot)});
  BU.forEach(b=>{if(!used.has(b.slot)){rows.push(Object.assign({bag:1},b));used.add(b.slot)}});
  rows.sort((a,b)=>(b.bag||0)-(a.bag||0)||(b.empty-a.empty)||b.g-a.g);
  const later=soonU.filter(x=>!used.has(x.slot)).concat((farU||[]).filter(x=>!used.has(x.slot)&&!soonBy[x.slot])).sort((a,b)=>b.g-a.g);return {rows,later}}
function upAll(c,nowU,soonU,RL){
  const {rows,later}=RL||upRowsOf(c,nowU,soonU);
  /* 얻는 곳 칩 */
  const G=upPlaces(c,rows.filter(x=>!x.bag));const f=ui.upf&&G.find(g=>g.nm===ui.upf)?ui.upf:null;const fG=f?G.find(g=>g.nm===f):null;const inF=x=>!fG||fG.its.some(y=>y.it.id===x.it.id);
  let h='<div class="card ulist"><div class="ulh"><h3>⬆️ 바꿀 것 <small class="mute">'+rows.length+'칸'+(later.length?' · 곧 '+later.length+'칸':'')+'</small></h3><span class="mute">큰 순서 · 눌러서 자세히</span></div>';
  if(G.length>1)h+='<div class="upf"><button class="'+(f?'':'on')+'" data-a="upf" data-k="">전체</button>'+G.slice(0,6).map(g=>'<button class="'+(f===g.nm?'on':'')+(g.on?' rt':'')+'" data-a="upf" data-k="'+esc(g.nm)+'">'+g.ic+' '+esc(g.nm.replace(/ · \d+–\d+$/,'').replace(/^퀘스트 「(.+)」.*$/,'「$1」').replace(/^붉은십자군 수도원: /,'붉은십자군 '))+' <b>'+g.its.length+'</b></button>').join('')+'</div>'
    +(fG&&fG.a?'<button class="upgo" data-a="'+fG.a+'" data-k="'+esc(String(fG.k))+'">'+fG.ic+' '+esc(fG.nm)+' 보러 가기 ›</button>':'');
  const R=rows.filter(inF);
  const gw=x=>PV?'<div class="urg">'+x+'</div>':x;
  h+=(R.length?gw(R.map(x=>uRow(c,x)).join('')):'<p class="note">'+(f?'이 곳에서 바꿀 건 없어요.':'지금 레벨에서 더 좋은 장비가 없어요 👍')+'</p>');
  if(!f&&later.length)h+=gSec('soon','레벨 오르면 바꿀 것',later.length,'')+gw(later.map(x=>uRow(c,x,1)).join(''));
  /* 「나머지 N칸」 = 끼고 있는데 바꿀 줄·곧 줄이 없는 칸만 — 예전엔 전체 칸 수에서 줄 수를 빼서 추천 없는 빈 칸까지 셌음 */
  const rest=SLOTS.filter(([sl])=>!offLocked(c,sl)&&eqIt(c,sl)&&!rows.some(x=>x.slot===sl)&&!later.some(x=>x.slot===sl)).length;
  if(!f&&rest>0)h+='<p class="uok">✓ 나머지 '+rest+'칸은 지금 장비가 제일 좋아요</p>';
  if(!f&&(c.nogo||[]).length)h+='<p class="note">🚫 「못 얻어요」로 뺀 장비 '+c.nogo.length+'개는 추천에서 빼고 있어요 · <button class="lnk" data-a="nogoclr" data-k="*">모두 다시 넣기</button></p>';
  return h+'</div>'}
/* 장비 목록의 묶음 제목(가방 정리 카드와 같은 모양): 색 띠 · 제목 · 개수 · 설명 */
function gSec(k,t,n,sub){return '<div class="gsec g-'+k+'"><b>'+t+'</b><span class="n">'+n+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</div>'}
/* 「퀘스트만」·「던전만」일 때 줄의 얻는 곳 글은 그 종류 출처(아직 남은 것)로 — srcOk는 출처 하나만 맞아도 통과라, 예전엔 첫 출처(다른 종류)를 그대로 적었음 */
function srcTxtF(it,c){const m=ui.ifil;if((m==='q'||m==='dg')&&it.src.length){const S=new Set(c?srcLeft(it,c):[]);const i=it.src.find(i=>SRC[i]&&srcCat(SRC[i])===m&&(!c||S.has(SRC[i])));if(i!=null)return srcTxt(Object.assign({},it,{src:[i]}),1)}return srcTxt(it,1)}
function uRow(c,x,soon){const cur=eqIt(c,x.slot);const it=x.it;const st=it.st||{};const w=wOf(c);
  const top=Object.keys(st).filter(k=>STAT_KO[k]&&st[k]>0&&(w[k]||(k==='dps'&&(it.sl==='ra'?w.rdps:w.dps)))&&!dupSH(k,st,w)).sort((a,b)=>(k=>k==='dps'?1e3:(w[k]||0)*st[k])(b)-(k=>k==='dps'?1e3:(w[k]||0)*st[k])(a)).slice(0,3)
    .map(k=>{const pct=/ %$/.test(STAT_KO[k]);return (k==='dps'?'초당':pct?STAT_KO[k].slice(0,-2):STAT_KO[k].replace(' 주문력',''))+' '+(k==='dps'||(pct&&st[k]%1)?st[k].toFixed(1):Math.round(st[k]))+(pct?'%':'')}).join(' · ');
  const r=x.g/Math.max(x.base,4);const cls=x.empty?'new':r>=.5?'big':r>=.2?'mid':'sm';
  return '<details class="ur"><summary>'+itIcon(it)+'<span class="m"><span class="t"><em>'+esc(SLOT_KO[x.slot])+'</em>'+itName(it)+'</span><span class="s">'+(top?esc(top):'')+(guideHas(c,it.id)?' <i class="gd">📘</i>':'')+(soon?' · '+(it.ob||it.lv)+'레벨':'')+'</span>'+(x.bag?'<span class="s bagt">'+(x.where==='bank'?'🏦 은행에 있어요':'🎒 가방에 있어요')+' · 바로 끼세요</span>':'')+(x.nx?'<span class="s nxl">🔜 '+(x.nx.it.ob||x.nx.it.lv)+'레벨 '+esc(x.nx.it.nm)+' <b>+'+(x.nx.g>=10?Math.round(x.nx.g):x.nx.g.toFixed(1))+'</b></span>':'')+'</span><span class="ug '+cls+'">'+(x.empty?'빈 칸':'+'+(x.g>=10?Math.round(x.g):x.g.toFixed(1)))+'</span></summary>'
    +'<div class="urb">'+itStats(it,c)+dif2(it,cur,c)+'<p class="sub">'+(cur?'지금: '+esc(cur.nm)+' · ':'')+esc(srcTxtF(it,c))+' · '+(it.ob>it.lv||it.nr&&it.ob>1?it.ob+'레벨쯤 얻음':it.nr?'착용 레벨 제한 없음':'Lv '+it.lv)+luckTag(it,c)+guideTag(it,c)+skTag(it,c)+bothTag(it)+'</p>'
    +(x.nx?'<p class="sub">🔜 '+(x.nx.it.ob||x.nx.it.lv)+'레벨쯤: <b>'+esc(x.nx.it.nm)+'</b> · '+esc(srcTxtF(x.nx.it,c))+' <button class="lnk" data-a="cmpq" data-k="'+x.slot+':'+x.nx.it.id+'">보기</button></p>':'')+'<div class="ura"><button class="btn sm" data-a="cmpq" data-k="'+x.slot+':'+it.id+'">비교·자세히</button><button class="btn sm ghost" data-a="wish" data-k="'+it.id+'">'+(isWish(c,it.id)?'⭐ 찜함':'☆ 찜')+'</button>'+(x.bag?'':'<button class="btn sm ghost" data-a="nogo" data-k="'+it.id+'">🚫 못 얻어요</button>')+'</div></div></details>'}
function upRow(c,x){const cur=eqIt(c,x.slot);return '<div class="row tap" data-a="cmpq" data-k="'+x.slot+':'+x.it.id+'">'+itIcon(x.it)+'<span class="m"><span class="sub">'+SLOT_KO[x.slot]+(cur?' · 지금: '+esc(cur.nm):'')+'</span><span class="nm">'+wishMark(c,x.it.id)+itName(x.it)+ownTag(c,x.it.id)+luckTag(x.it,c)+guideTag(x.it,c)+skTag(x.it,c)+bothTag(x.it)+(x.it.id>=200000?' <span class="tag fv" title="와우 포에버에서 새로 생긴 템">포에버 신규</span>':'')+((x.it.ob||x.it.lv)>=c.lv-1&&(x.it.ob||x.it.lv)<=c.lv?' <span class="tag new">🆕</span>':'')+'</span>'+itStats(x.it,c)+dif2(x.it,cur,c)+'<span class="sub">'+esc(srcTxtF(x.it,c))+' · '+(x.it.ob>x.it.lv||x.it.nr&&x.it.ob>1?x.it.ob+'레벨쯤 얻음':x.it.nr?'착용 레벨 제한 없음':'Lv '+x.it.lv)+'</span></span><span class="r">'+gainTag(x.g,x.base,x.empty)+'<br>'+infoBtn(x.it)+'</span></div>'}

/* ===================== 장비 (전투정보실 모양) ===================== */
/* 추천 기준 칸 (장비 탭) */
const IFIL=[['q','퀘스트만','던전 없이 퀘스트 보상만'],['dg','던전만','던전 보스·던전 퀘스트만'],['ok','퀘스트+던전','퀘스트·던전·상인 (기본)'],['cr','제작 포함','퀘스트+던전에 제작템까지 — 경매장에서 살 수 있는 것, 직접 만들어야 하는 건 내 전문기술일 때만'],['rd','레이드','퀘스트·던전에 포에버 레이드(오닉시아·하이잘 정상) 템까지 (만렙)'],['all','전체','경매장·제작·월드 드랍·명예 상인까지']];
const DOLL_L=['head','neck','shoulder','back','chest','wrist'],DOLL_R=['hands','waist','legs','feet','ring1','ring2','trink1','trink2'],DOLL_B=['main','off','ranged'];
const HEALER_NOTE={paladin:1,shaman:1,druid:1};
function offLocked(c,s){return s==='off'&&(!!(eqIt(c,'main')&&eqIt(c,'main').sl==='2h')||wsetOf(c)==='2h'&&!eqIt(c,'off'))}
function bestFor(c,slot,L,mode){const w=wOf(c);const cur=eqIt(c,slot);const other=slot==='ring1'?'ring2':slot==='ring2'?'ring1':slot==='trink1'?'trink2':slot==='trink2'?'trink1':null;const skip=other?c.eq[other]:slot==='off'?c.eq.main:slot==='main'?c.eq.off:null;/* 짝 칸(반지·장신구)과 두 손 무기: 다른 칸에 낀 템은 빼요 */
  const base=slot==='main'?sc(cur,'main',w,c):sc(cur,slot,w,c);
  const ng=c.nogo||[];const p1No=p1Out(c);return cands(c,slot,L,mode).filter(x=>x.it.id!==(cur&&cur.id)&&x.it.id!==skip&&!uqClash(c,x.it.id,slot)&&!ng.includes(x.it.id)&&!p1No(x.it)).map(x=>{const b=slot==='main'&&x.it.sl==='2h'?sc(cur,'main',w,c)+sc(eqIt(c,'off'),'off',w,c):base;return {it:x.it,s:x.s,g:x.s-b,base:b}}).filter(x=>x.g>.01).sort((a,b)=>b.g-a.g)}
const gNum=g=>g>=10?Math.round(g):g.toFixed(1);
/* 칸 비교 창 「🔜 레벨 오르면」: 10레벨 안에 얻는 것 중 지금 추천(없으면 지금 장비)보다 확실히 좋은 것 2개 — 가까운 레벨 먼저 */
function nextBox(c,slot,best){const L=c.lv;if(L>=60)return '';const top=best&&best.length?best[0].g:0;const seen=new Set((best||[]).map(x=>x.it.id));
  const NX=bestFor(c,slot,Math.min(60,L+10),ui.ifil).filter(x=>x.it.ob>L&&x.g>top+1&&!seen.has(x.it.id));
  const out=[];NX.sort((a,b)=>a.it.ob-b.it.ob||b.g-a.g).forEach(x=>{if(out.length<2&&(!out.length||x.g>out[out.length-1].g+1))out.push(x)});
  if(!out.length)return '';
  return '<div class="nxbox"><h4>🔜 레벨 오르면 <small>'+(top?'지금 추천보다 좋은 것':'지금 장비보다 좋은 것')+'</small></h4>'+out.map(x=>'<div class="row tap" data-a="cmpq" data-k="'+slot+':'+x.it.id+'">'+itIcon(x.it)+'<span class="m"><span class="nm">'+itName(x.it)+'</span><span class="sub">'+(x.it.ob||x.it.lv)+'레벨 · '+esc(srcTxt(x.it,1))+'</span></span><span class="r">'+gainTag(x.g,x.base,!eqIt(c,slot))+'</span></div>').join('')+'</div>'}
function dollCell(c,s,ups,bb){const it=eqIt(c,s);const sel=ui.gslot===s;const lock=offLocked(c,s);const b=PV&&bb?bb[s]:null;
  return '<button class="dc'+(sel?' sel':'')+(it?'':' empty')+'" data-a="gsel" data-k="'+s+'"'+(lock?' disabled':'')+' aria-label="'+SLOT_KO[s]+(it?' '+esc(it.nm):' 비어 있음')+'">'
   +(it?'<span class="ic lg q-'+it.q+'" data-tip="'+it.id+'" data-ts="'+s+'" style="background-image:url('+(it.icUrl||ICO(it.ic))+')"></span>':'<span class="ic lg empty">'+(lock?'2H':SLOT_KO[s].replace(/ \d/,''))+'</span>')
   +(PV?(b?'<span class="up'+(b.soon?' soon':'')+'">'+(b.soon?(b.it.ob||b.it.lv)+'렙':b.empty?'빈 칸':'+'+gNum(b.g))+'</span>':''):ups.has(s)?'<span class="up">▲</span>':'')+'</button>'}
function hitCapHtml(c){if(isTank(c))return '';if(PV){const w0=wOf0(c);if(!((w0.hit||0)>0||(w0.shit||0)>0||(w0.exp||0)>0))return ''}const h=hitInfo(c);const row=(nm,v,cap)=>{const st=v>=cap?'full':v>=cap-1?'near':'low';return '<div class="hcap '+st+'"><span>'+nm+'</span><b>'+v+'%</b><i style="width:'+Math.min(100,v/cap*100)+'%"></i><small>상한 '+cap+'%'+(st==='full'?' · 다 찼어요':' · '+(+(cap-v).toFixed(1))+'% 남음')+'</small></div>'};
  const dw=h.phys&&isDW(c);const boss=hitBoss(c);
  /* 상대 고르기(2레벨 위 몹 / 레이드 보스) — 예전엔 58레벨에 말없이 보스로 바뀜 · 쌍수 상한은 무기 숙련 최대 기준 예상치(+2 몹 6%·25%를 확인한 전투 기록은 못 찾음, 게임 파일의 +2 일반 공격은 5.4%) */
  return '<div class="hcaps">'+row(dw?'적중 · 기술':'적중',h.hit,h.cap)+(dw?row('적중 · 자동 공격',h.hit,dwCap(c)):'')+(h.phys?row('회피·막기 감소',h.exp,h.ecap):'')
    +'<div class="hct"><span>상대</span><button class="chip'+(boss?'':' on')+'" data-a="hitt" data-k="mob" aria-pressed="'+!boss+'">2레벨 위 몹</button><button class="chip'+(boss?' on':'')+'" data-a="hitt" data-k="boss" aria-pressed="'+boss+'">레이드 보스</button></div>'
    +'<p class="note">장비'+(RACE_HIT[c.race]?'+종족':'')+(h.th?'+특성 '+h.th+'%':'')+(h.te&&h.phys?' · 숙련 특성 '+h.te+'%':'')+' 셈 · 상한 넘으면 점수를 낮춰요'+(dw?' · 쌍수 상한은 무기 숙련 최대 기준 예상치'+(boss?'':' (게임 파일의 +2 일반 공격은 5.4%)'):'')+'</p></div>'}
function statTotals(c,extra,minus,slotOf){const tot={};SLOTS.forEach(([s])=>{let it=eqIt(c,s);if(slotOf&&s===slotOf)it=extra;if(slotOf==='main'&&extra&&extra.sl==='2h'&&s==='off')it=null;if(it)for(const k in it.st){if(k==='dps'||k==='armor')continue;tot[k]=(tot[k]||0)+it.st[k]}});return tot}
/* 툴팁 전용 칸 점수 (2026-12-01 사용자 「점수에 툴팁 줄 넣기」 · build items_wowf.parse_stats):
   예전엔 「표범·곰 변신 상태일 때 전투력」은 버리고, 「신성 주문 극대화」「천벌 및 별빛섬광 치명타」 같은 특정 주문 치명타·「소환수 치명타」는 일반 치명타로 셈(전 직업에 점수).
   → 따로 칸에 담고 그 직업·전문화에만 점수: 변신 전투력 = 야성 전투력 · 신성 주문 극대화 = 사제 힐·신성 성기사 · 천벌·별빛섬광 = 조화 · 치유의 물결(+하급) = 복원 주술사 · 번개 화살 = 정기 주술사 · 원거리 적중 = 사냥꾼.
   주문 하나만(빛의 섬광·하급 치유의 물결·신성 충격)·소환수 치명타·주문 관통·생명력 회복은 사용 비율·가치 자료가 없어 점수 0 (능력치 줄에는 보임) */
const _wtip=new WeakMap();
function wTipW(w,c){if(!w||!c)return w;const k=c.cls+'/'+c.spec;const m=_wtip.get(w);if(m&&m.k===k)return m.r;const S=w.scrit||w.crit||0;const sp=c.spec||'';
  const r=Object.assign({},w,{fap:/^feral/.test(sp)?(w.ap||0):0,hcrit:(c.cls==='priest'&&w.heal>0)||(c.cls==='paladin'&&sp==='holy')?S:0,kcws:c.cls==='druid'&&sp==='balance'?S:0,
    kchw:c.cls==='shaman'&&sp==='restoration'&&w.heal>0?S:0,kclb:c.cls==='shaman'&&sp==='elemental-combat'?S:0,rhit:c.cls==='hunter'?(w.hit||0):0,
    /* 주무기 속도 배율 (dpsW · mhSpdF): 전투 도적 기준 2.8초·사악한 일격 3.5초마다 · 고양 주술사 기준 4.0초(시뮬 Default 장비 검은바위 학살자)·약 5.7초마다
       — 고양은 양손만. 폭풍의 일격 8초(블리자드)마다 1회 + 그 일격에서 질풍의 무기 20%·추가 공격 2회(게임 툴팁) = 8 ÷ 1.4
       — 평타에서 나는 질풍은 속도로 안 갈림(느리면 덜 휘두르고 한 대가 셈). 질풍 추가 공격의 전투력 몫(정규화 안 됨)은 빠짐 → 실제론 느린 쪽이 조금 더 유리
       · 도적 주무기의 순간 효과 독(휘두를 때마다 20%, 빠른 무기가 유리)은 빠짐 — 사악한 일격 간격(특성상 약 3초)과 서로 상쇄돼 3.5로 둠
       · 무기 전사 기준 3.8초(시뮬 Arms 장비 운명·아케이나이트 수확기)·약 3초마다(필사의 일격 6초 + 격돌 10초 + 소용돌이·제압 몫). 분노는 속도 정규화(블리자드)라 안 갈림
       · 징벌 성기사는 안 함: 지휘의 문장(느린 무기)·정의의 문장(빠른 무기)을 번갈아 써서 양쪽 끝이 다 좋음 — 한쪽 배율로는 틀림 */
    mhRef:c.cls==='rogue'&&sp==='combat'?2.8:c.cls==='shaman'&&sp==='enhancement'?4.0:c.cls==='warrior'&&sp==='arms'?3.8:0,mhT:c.cls==='shaman'?5.7:c.cls==='warrior'?3.0:3.5});_wtip.set(w,{k,r});return r}
function wOf(c){return wTipW(wOf_(c),c)}
/* 이중 특성 (40레벨~): 둘째 특성으로 보기 · 두 특성 다 좋은 템 표시 */
function dspOn(c){return (c.lv||1)>=40&&c.spec2&&c.spec2!==c.spec}
/* 특성(게임·전투정보실·직접 고친 것)이 가리키는 전문화가 고른 전문화와 다르면 알림 — 예: 암흑 31점인데 「수양 · 힐」로 힐 장비를 추천 (사용자 2026-11-27)
   이중 특성 둘째 칸과 같으면·드루이드 야성 고양이/곰끼리는 안 띄움. 「이대로 두기」는 그 특성 점수 그대로일 때만 숨김(c.specAck) */
function specMisOf(c){const T=c.tal;const C=D_CLS[c.cls];if(!T||!T.r||T.cls!==c.cls||!C)return null;const R={};for(const k in T.r)if(C.talents[k])R[k]=T.r[k];/* 데이터가 바뀌어 없어진 특성 이름은 빼고 셈 */const tl=talTreePts(C,R);const asp=impSpec(c,{tl});
  if(!asp||asp===c.spec||asp===c.spec2||(/^feral/.test(asp)&&/^feral/.test(c.spec||'')))return null;const sig=asp+':'+tl.join('/');if(c.specAck===sig)return null;
  const S=C.specs.find(x=>x.id===asp),S0=C.specs.find(x=>x.id===c.spec);const i=tl.indexOf(Math.max(...tl));return {asp,sig,nm:S?S.name:asp,nm0:S0?S0.name:c.spec,pts:tl[i],tree:C.trees[i]}}
function specMis(c){const m=specMisOf(c);if(!m)return '';
  return '<div class="card specmis"><p>🔀 특성은 <b>'+esc(m.tree)+' '+m.pts+'점</b>인데 <b>'+esc(m.nm0)+'</b> 기준으로 추천하고 있어요.</p><div class="smb"><button class="btn sm" data-a="specfix" data-k="'+esc(m.asp)+'">'+esc(m.nm)+(w=>{const k=w.charCodeAt(w.length-1)-0xAC00;return k<0||k>=11172?'(으)로':k%28===0||k%28===8?'로':'으로'})(m.nm)+' 바꾸기</button><button class="btn sm ghost" data-a="specack" data-k="'+esc(m.sig)+'">이대로 두기</button></div></div>'}
/* 특성 페이지 고칠 때: 둘째 특성을 보고 있으면 tal2 */
const tpgK=c=>ui.dsp==='2'&&dspOn(c)?'tal2':'tal';
/* 둘째 특성은 특성 페이지도 따로(tal2) — 예전엔 첫째 특성 페이지로 둘째 특성 점수(적중·쌍수·특성 반영)를 계산했음 */
function dspView(c){if(ui.dsp==='2'&&dspOn(c))return Object.assign({},c,{spec:c.spec2,tal:c.tal2||null,_dsp:2,_spec1:c.spec});return c}
/* 던전 템 탭: 둘째 특성으로 본 캐릭터(이중 특성 켠 때만) */
function dgC2(c){return dspOn(c)?Object.assign({},c,{spec:c.spec2,tal:c.tal2||null,_dsp:2,_spec1:c.spec}):null}
function dspOther(c){if(!dspOn(me()||c))return null;const r=me();return c._dsp===2?r:Object.assign({},r,{spec:r.spec2,tal:r.tal2||null,_dsp:2,_spec1:r.spec})}
function dspSeg(c){if((c.lv||1)<40)return '';const r=me();const C=D_CLS[r.cls];if(!C)return '';const nm=id=>(C.specs.find(x=>x.id===id)||{}).name||id;const ic=id=>gic((C.specs.find(x=>x.id===id)||{}).icon);
  return '<span class="gseg dsp"><button class="'+(c._dsp===2?'':'on')+'" data-a="dsp" data-k="1">'+ic(r.spec)+'<span>'+esc(nm(r.spec))+'</span></button><button class="'+(c._dsp===2?'on':'')+'" data-a="dsp" data-k="2">'+(r.spec2&&r.spec2!==r.spec?ic(r.spec2)+'<span>'+esc(nm(r.spec2))+'</span>':'<span>둘째 특성 +</span>')+'</button>'+(c._dsp===2?'<button data-a="dsp2" data-k="" title="둘째 특성 바꾸기">↺</button>':'')+'</span>'}
function dspPick(c){const r=me();const C=D_CLS[r.cls];return '<div class="card dspk"><b>둘째 특성 고르기</b><p class="note">40레벨부터 직업 교관에게서 이중 특성을 열 수 있어요. 고르면 그 특성 기준 추천을 따로 보고, 두 특성에 다 좋은 템은 🔁 로 표시해요.</p><div class="chips">'+C.specs.filter(x=>x.id!==r.spec).map(x=>'<button class="chip" data-a="dsp2" data-k="'+x.id+'">'+esc(x.name)+'</button>').join('')+'</div></div>'}
const bothTag=it=>ui._both&&ui._both.has(it.id)?' <span class="lkt both" title="다른 특성에도 바꾸면 좋은 템이에요">🔁 두 특성 다</span>':'';
/* 🗺 장비 로드맵 (미리보기 먼저 2026-12-01 · 사용자 「캐릭터마다 레벨 구간별 핵심 로드맵 — 티어셋·그 외 템 맞추는 법」)
   구간마다 「그 레벨까지 얻을 수 있는 것 중 지금(앞 구간까지 모은 것)보다 좋은 것」을 바꿀 것(upgrades, 세트·적중 포함)으로 차례로 채움.
   0.5티어처럼 장비를 내고 바꾸는 퀘스트 보상은 퀘스트 자료(수집 목표에 장비)로 찾아, 낼 장비를 얻는 레벨 뒤 구간에만 넣음 */
const RM_B=[10,15,20,25,30,35,40,45,50,55,58,60];
const SLC=Object.fromEntries(SLOTS.flatMap(s=>s[2].map(k=>[k,s[1].replace(/ \d$/,'')])));SLC['2h']='양손';SLC['1h']='한손';
function rmBands(L){const B=[];let a=Math.max(1,Math.min(60,L||1));for(const b of RM_B){if(b>a){B.push([a,b-1]);a=b}}B.push([60,60]);return B}
let _RMQ=null;
/* 장비를 내고 받는 퀘스트 보상 → {need 낼 장비 이름, lv 받는 레벨, who 주는 사람 · 곳, q 퀘스트} */
function rmUpQ(){if(_RMQ)return _RMQ;const M=new Map();if(!QDB)return M;const gear=new Set(ITEMS.filter(i=>i.sl).map(i=>i.nm));
  for(const it of ITEMS){if(!it.sl||!it.src||!it.src.length)continue;const S=it.src.map(i=>SRC[i]).filter(Boolean);if(!S.length||S.some(s=>s.k!==1))continue;
    for(const s of S){const m=/quest[=\/](\d+)/.exec(s.href||'');const q=m&&QDB.get(+m[1]);if(!q||!q.t)continue;const need=q.t.filter(t=>t[0]==='수집'&&gear.has(t[1])).map(t=>t[1]);
      if(need.length){const R0=q.r||q.g;/* 「내기 →」는 받는 사람(반납) · cls = 퀘스트를 받을 수 있는 직업(비트) */M.set(it.id,{need,lv:Math.max(q.m||0,q.lv?q.lv-2:0),who:R0?R0[0]+(R0[1]?' · '+R0[1]:''):'',q:q.id,cls:q.cls||0});break}}}
  /* 포에버 새 부위(「Deliana의 퀘스트」·「모크바르의 퀘스트」처럼 퀘스트 번호 없음): 위에서 찾은 바꾸는 퀘스트를 주는 사람이면 같은 줄기 · 58레벨부터
     (호드 쪽 이름은 모크바르 — 얼라이언스는 델리아나) */
  {const G=new Set([...M.values()].map(u=>(u.who||'').split(' · ')[0]).filter(Boolean));const dl=[...M.values()].find(u=>/^델리아나/.test(u.who||''));if(dl)['Deliana','모크바르','Mokvar'].forEach(n=>G.add(n));
    for(const it of ITEMS){if(!it.sl||M.has(it.id)||!it.src||!it.src.length)continue;const S=it.src.map(i=>SRC[i]);if(S.some(x=>!x||x.k!==1))continue;
      if(S.every(x=>{const m=/^(.+)의 퀘스트$/.exec(x.label||x.qn||'');return m&&G.has(m[1])})){/* 직업은 이름 앞말(고결의 · 용맹의 …)이 같은 퀘스트 보상에서 */const w0=it.nm.split(' ')[0];const sib=[...M.entries()].find(([id,u])=>u.cls&&IT.get(id)&&IT.get(id).nm.split(' ')[0]===w0);M.set(it.id,{need:[],lv:58,who:dl?dl.who:'',q:0,cls:sib?sib[1].cls:0})}}}
  /* 같은 세트의 나머지 부위(퀘스트 자료 없는 포에버 새 부위): 같은 사람 퀘스트 · 60레벨 */
  for(const o of setsIdx().S){const k=o.ps.find(it=>it&&M.has(it.id));if(!k)continue;const u=M.get(k.id);for(const it of o.ps)if(it&&!M.has(it.id)&&(it.src||[]).every(i=>SRC[i]&&SRC[i].k===1))M.set(it.id,{need:[],lv:60,who:u.who,q:0,cls:u.cls||0})}
  return _RMQ=M}
/* 얻는 곳 한 줄 + 곳 이름(구간 머리에 모아 보여 줌) */
function rmSrc(it){const u=rmUpQ().get(it.id);
  if(u){const nm=u.need;const pre=nm.length>1&&nm.every(n=>n.split(' ')[0]===nm[0].split(' ')[0])?nm[0].split(' ')[0]+' ':'';const who=(u.who||'').split(' · ');
    return {t:(nm.length?(pre?pre+nm.map(n=>n.slice(pre.length)).join('·'):nm.join('·'))+' 내기 → ':'')+(who[0]||'퀘스트')+(nm.length?'':' 퀘스트'),p:who[1]||''}}
  const S=(it.src||[]).map(i=>SRC[i]);const pick=S.findIndex(s=>s&&s.k===0);const j=pick>=0?pick:S.findIndex(s=>s&&s.k===1&&/quest[=\/]\d/.test(s.href||''));const i0=j>=0?j:S.findIndex(Boolean);
  if(i0<0)return {t:'얻는 곳 몰라요',p:''};const s=S[i0];const t=srcTxt(Object.assign({},it,{src:[it.src[i0]]}),1);
  let p='';if(s.k===0)p=DG[s.dg]?DG[s.dg].ko:s.dn||'';else if(s.k===1){const m=/quest[=\/](\d+)/.exec(s.href||'');const q=m&&QDB&&QDB.get(+m[1]);p=q&&q.z||''}else if(s.k===2)p='경매장';else if(s.k===4)p='제작';else if(s.k===5)p='상인';
  return {t,p}}
/* 바꾸는 퀘스트를 이 직업이 받을 수 있는지 (직업 표시 없으면 받을 수 있음으로) */
const rmCls=(u,c)=>!u||!u.cls||!!(u.cls&(CLS_BIT[c.cls]||0));
let RMP=null;
const RM_SKIP=new Set(['gcIn','ql','mq','dq','fq','lpos','notes','dgp','qp','dk','trn','xp','rsSkip','pdg','dgpOld','rsPlan','taxi','prepOff','repOn','pfSk','legDg','dgRuns','unkL','seenLv','qc','legP','fpk','dgrs','sess','rsBack','rpbd','ms','lib','hitT','legC','jl','fsT','fsName','fav','ahH','_dsp','tbud','recMap','plan','lgRoute','frsp','miniStyle','mapStyle','dsAct','amst','_t','gearOn','imported','armAt','armTs','gold','cmp']);
const rmKey=(c,mode)=>JSON.stringify([Object.keys(c).filter(k=>!RM_SKIP.has(k)).sort().map(k=>[k,c[k]]),mode,!!QDB,ITEMS.length,RWD.size,QD.size]);
function rmPlan(c,mode){const key=rmKey(c,mode);if(RMP&&RMP[0]===key)return RMP[1];
  const UQ=rmUpQ();const byNm=new Map();ITEMS.forEach(i=>{if(i.sl&&!byNm.has(i.nm))byNm.set(i.nm,i)});
  const eff=new Map();UQ.forEach((u,id)=>{let lv=u.lv||60;for(const n of u.need){const x=byNm.get(n);if(x)lv=Math.max(lv,obOf(x,'all')||0)}eff.set(id,Math.min(60,lv))});
  const t=Object.assign({},c,{eq:Object.assign({},c.eq||{})});const bands=[];
  for(const [a,e] of rmBands(c.lv)){const pre=Object.assign({},t.eq);t.lv=e;/* 받을 수 없는 직업 퀘스트 보상(다른 직업 0.5티어)은 늘 뺌 */const ex=[...eff].filter(([id,lv])=>lv>e||!rmCls(UQ.get(id),c)).map(([id])=>id);const picks=new Map();
    for(let i=0;i<4;i++){const U=upgrades(t,e,mode,null,ex).filter(x=>x.g>=.5);if(!U.length)break;
      for(const x of U){if(x.slot==='main'&&x.it.sl==='2h'){delete t.eq.off;picks.delete('off')}t.eq[x.slot]=x.it.id;picks.set(x.slot,x.it)}}
    const P=SLOTS.map(([sl])=>sl).filter(sl=>picks.has(sl)).map(sl=>({slot:sl,it:picks.get(sl)}));
    bands.push({a,e,picks:P,pre})}
  /* 세트 몇 부위를 낄지 (사용자 「세트가 있으니 어떤 부위를 빼면 다른 부위에서 좋은 걸 먹어야지」): 60 목표에서 세트마다
     부위별로 「세트 부위 − 그 칸 세트 밖 최고 템」 차이가 큰 순으로 k부위를 끼워 보고(효과 포함 전체 점수) 가장 좋은 k. 더 좋으면 60 목표를 그걸로 */
  const SO=new Map();{t.lv=60;const w=wOf(t);const {S}=setsIdx();const slOf=it=>{const x=SLOTS.find(s=>s[2].includes(it.sl));return x?x[0]:null};const ARM=new Set(['head','shoulder','back','chest','wrist','hands','waist','legs','feet','neck']);
    const nmIt=new Map();ITEMS.forEach(i=>{if(i.sl)(nmIt.get(i.nm)||nmIt.set(i.nm,[]).get(i.nm)).push(i)});
    const inNm=new Set(Object.values(t.eq).map(id=>IT.get(id)&&IT.get(id).nm).concat(bands.flatMap(b=>b.picks.map(p=>p.it.nm))));
    const okIt=i=>usable(i,t,60)&&rmCls(UQ.get(i.id),c)&&(srcOk(i,mode,t)||eff.has(i.id)||ownedOf(t,i.id))&&(eff.get(i.id)||obOf(i,mode)||0)<=60&&i.ph!=='x';
    for(const o of S){if(o.ps.some(it=>it&&UQ.has(it.id)&&!rmCls(UQ.get(it.id),c)))continue;if(!o.parts.some(pn=>inNm.has(pn))&&!o.ps.some(it=>it&&eff.has(it.id)&&usable(it,t,60)))continue;const P=[];/* 로드맵에 든 세트 + 내 직업이 낄 수 있는 바꾸는 세트(0.5티어) */
      for(const pn of o.parts){const its=(nmIt.get(pn)||[]).filter(okIt);if(!its.length)continue;const sl=slOf(its[0]);if(!sl||!ARM.has(sl))continue;
        const it=its.find(i=>t.eq[sl]===i.id)||its.sort((x,y)=>sc(y,sl,w,null)-sc(x,sl,w,null))[0];if(P.some(p=>p.sl===sl))continue;
        const alt=cands(t,sl,60,mode).find(x=>!o.parts.includes(x.it.nm)&&!(eff.get(x.it.id)>60)&&rmCls(UQ.get(x.it.id),c));P.push({sl,it,alt:alt?alt.it:null,d:sc(it,sl,w,null)-(alt?sc(alt.it,sl,w,null):0)})}
      if(P.length<2)continue;P.sort((x,y)=>(y.alt?y.d:1e9)-(x.alt?x.d:1e9));const base=Object.assign({},t.eq);P.forEach(p=>{if(p.alt)base[p.sl]=p.alt.id;else delete base[p.sl]});
      let auto=null;for(let k=0;k<=P.length;k++){const eq=Object.assign({},base);P.slice(0,k).forEach(p=>{eq[p.sl]=p.it.id});const v=eqScore(Object.assign({},t,{eq}));if(!auto||v>auto.v+.01)auto={k,v,eq}}
      /* 2026-12-01 사용자 「8칸 중에 내가 2개를 원하는 비스로 맞추는 게 맞지 않아?」: 어느 칸을 세트로 낄지 직접 고르면(c.setPick[세트]) 그대로 — 안 고르면 점수로 자동 */
      const pk=(c.setPick||{})[o.n];let best=auto,user=false;
      if(Array.isArray(pk)){const ks=new Set(pk);const eq=Object.assign({},base);P.forEach(p=>{if(ks.has(p.sl))eq[p.sl]=p.it.id});best={k:P.filter(p=>ks.has(p.sl)).length,v:eqScore(Object.assign({},t,{eq})),eq};user=true}
      const cur=eqScore(t);const use=user?P.filter(p=>pk.includes(p.sl)):P.slice(0,best.k),skip=P.filter(p=>!use.includes(p)&&p.alt);
      SO.set(o.n,{o,k:best.k,n:P.length,use,skip,P,user,v:best.v,av:auto.v,ak:auto.k,auto:P.slice(0,auto.k).map(p=>p.sl),adopt:user||best.v>cur+.5});
      if(user||best.v>cur+.5)Object.assign(t.eq,best.eq)}
    /* 60 목표가 바뀌었으면 60 구간 모을 것을 다시 (그 전 구간까지 모은 것과 다른 칸) */
    const b60=bands[bands.length-1];if(b60&&b60.e===60)b60.picks=SLOTS.map(([sl])=>sl).filter(sl=>t.eq[sl]&&t.eq[sl]!==b60.pre[sl]&&IT.get(t.eq[sl])).map(sl=>({slot:sl,it:IT.get(t.eq[sl])}))}
  const r={bands:bands.filter(b=>b.picks.length),final:Object.assign({},t.eq),eff,SO};RMP=[key,r];return r}
/* 🏅 평판으로 얻는 것 (사용자 「어떤 평판을 하면 최종템을 먹는지, 어떤 퀘스트가 효율이 좋은지」):
   로드맵·60 목표·세트 대신 끼는 템 중 평판이 모자란 것 + 60 목표보다 좋은 평판템 → 세력마다 지금 평판 · 받는 것 · 평판 많이 주는 퀘스트 · 반복 반납 */
function rmRep(c,R,mode){const t=Object.assign({},c,{eq:Object.assign({},R.final),lv:60});const s0=eqScore(t);const byF=new Map();
  const add=(it,why)=>{const g=repGate(it,c);if(!g||g.ok)return;const k=g.fac;const o=byF.get(k)||byF.set(k,{fac:k,items:new Map(),st:0}).get(k);if(!o.items.has(it.id))o.items.set(it.id,{it,st:g.st,why});o.st=Math.max(o.st,g.st)};
  R.bands.forEach(b=>b.picks.forEach(p=>add(p.it,b.a===b.e?b.e+'':b.a+'–'+b.e)));Object.values(R.final).forEach(id=>{const it=IT.get(id);if(it)add(it,'60')});
  /* 60 목표보다 좋은 평판템(장기 목표) — 칸마다 위 후보 몇 개만 */
  for(const [sl] of SLOTS){if(sl==='ring2'||sl==='trink2')continue;const L0=cands(t,sl,60,mode).slice(0,12);for(const x of L0){const g=repGate(x.it,c);if(!g||g.ok||Object.values(t.eq).includes(x.it.id))continue;
      const e=t.eq;const sv=Object.assign({},e);const tg=sl==='ring1'?(sc(eqIt(t,'ring1'),'ring1',wOf(t),t)<=sc(eqIt(t,'ring2'),'ring2',wOf(t),t)?'ring1':'ring2'):sl==='trink1'?(sc(eqIt(t,'trink1'),'trink1',wOf(t),t)<=sc(eqIt(t,'trink2'),'trink2',wOf(t),t)?'trink1':'trink2'):sl;
      e[tg]=x.it.id;const gv=eqScore(t)-s0;for(const k of Object.keys(e))delete e[k];Object.assign(e,sv);if(gv>.5){add(x.it,'장기');break}}}
  const fidOf=nm=>{const k=Object.keys(FAC).find(k=>FAC[k].nm===nm);if(k)return +k;const r=(c.rep||[]).find(x=>x.nm===nm);return r?+r.id:0};const L=c.lv;
  return [...byF.values()].map(o=>{const fid=fidOf(o.fac);const F=FAC[fid];const cur=fid?repCur(c,fid):null;const val=cur?cur.val:(F&&F.v0)||0;const st=cur?cur.st:repAt(val)[0];
    const lo=(REP_ST.find(x=>x[0]===o.st)||[0,'',0])[2];const need=Math.max(0,lo-val);let qs=[],rp=null;
    if(fid&&QDB){const Q=facQ(fid).filter(q=>qdbOk(c,q)&&!mqDone(c,q)&&rwOf(q,fid)>0&&!/^장인의 계약서/.test(q.n||'')&&!RAIDZ.test(q.z||''));
      qs=Q.filter(q=>!rpIsRep(q)&&(q.m||0)<=L&&(q.lv||q.m||0)>=L-8).sort((a,b)=>rwOf(b,fid)-rwOf(a,fid)).slice(0,2);
      rp=Q.filter(q=>rpIsRep(q)&&(q.m||0)<=Math.max(L,58)&&!(q.rw||[]).some(x=>x[1]<0)).sort((a,b)=>rwOf(b,fid)-rwOf(a,fid))[0]||null}
    return {fac:o.fac,fid,F,cur,st,val,need,target:o.st,items:[...o.items.values()],qs,rp}}).sort((a,b)=>b.items.length-a.items.length).slice(0,4)}

const slOf2=it=>{const x=SLOTS.find(s=>s[2].includes(it.sl));return x?x[0]:''};
/* 🎯 로드맵 템 퀘스트를 레벨업 동선에 (사용자 2026-12-01 「퀘스트랑 엮어서 라인업 — 레이드 가기 전까지 얻기 좋은 템을 하면서 퀘스트 동선」)
   로드맵(구간 모을 것 · 60 목표 · 세트 부위 · 세트 대신 템) 중 퀘스트 보상인 것 → 그 퀘스트 연계에서 아직 안 한 첫 단계를 지금 구간 동선에 섞음(평판·던전 섞기와 같은 bl) */
let _QIT=null;function rmQIT(){if(_QIT)return _QIT;const M=new Map();for(const it of ITEMS){if(!it.sl||!it.src)continue;for(const i of it.src){const s=SRC[i];const m=s&&s.k===1&&/quest[=\/](\d+)/.exec(s.href||'');if(m){const q=+m[1];(M.get(q)||M.set(q,[]).get(q)).push(it.id)}}}return _QIT=M}
function rmTargets(c){if(!QDB)return new Set();const R=rmPlan(c,ui.ifil||'ok');const T=new Set(Object.values(R.final));R.bands.forEach(b=>b.picks.forEach(p=>T.add(p.it.id)));R.SO.forEach(so=>{so.use.forEach(p=>T.add(p.it.id));so.skip.forEach(p=>p.alt&&T.add(p.alt.id))});
  const have=id=>Object.values(c.eq||{}).includes(id)||!!ownedOf(c,id);return new Set([...T].filter(id=>!have(id)))}
/* 연계 단계 번호 줄을 내 직업·종족 것으로: 못 받는 단계는 같은 이름이면서 다음 단계로 이어지는(nx·pre·pre1) 내 판으로 바꾸고, 없으면 뺌.
   직업별 1단계(진지한 제안 8905~8912 → 8922)는 자료 연계(_ch)에 처음 것(드루이드판)만 들어 있어, 예전엔 전사·사제에게 드루이드판을 권하고 동선에 넣었음 */
function chMy(c,ids){return ids.map((id,i)=>{const x=QDB.get(id);if(!x||qdbOk(c,x))return id;const nx=ids[i+1],N=nx&&QDB.get(nx);
  const alt=(qByName(x.n)||[]).map(j=>QDB.get(j)).find(z=>z&&z.id!==x.id&&qdbOk(c,z)&&!hordeQ(z.id)&&(N?(z.nx===nx||(N.pre||[]).includes(z.id)||(N.pre1||[]).includes(z.id)):z.nx===x.nx));return alt?alt.id:null}).filter(Boolean)}
/* 목표 템 → 연계 다음 단계 퀘스트 [{q, it, step, n}] */
function rmQuestLine(c){if(!QDB)return [];const T=rmTargets(c);const Q=rmQIT();const L=c.lv;const out=[];const seen=new Set();const CM=new Map();
  Q.forEach((ids,qid)=>{const it=ids.map(i=>IT.get(i)).find(i=>i&&T.has(i.id));if(!it)return;const q=QDB.get(qid);if(!q||!qdbOk(c,q)||mqDone(c,q))return;
    const ch=chMy(c,q._ch&&q._ch.length?q._ch.map(x=>x[6]).filter(Boolean):[qid]);const k=ch.findIndex(id=>{const x=QDB.get(id);return x&&!mqDone(c,x)});if(k<0)return;const cq=QDB.get(ch[k]);if(!cq||seen.has(cq.id))return;
    if(q.rq&&!((repCur(c,q.rq[0])||{}).val>=q.rq[1]))return;/* 평판이 모자란 보상 퀘스트는 평판 카드에서 */
    seen.add(cq.id);out.push({q:cq,it,step:k+1,n:ch.length,last:q,ok:(cq.m||0)<=L&&(cq.lv||cq.m||0)<=L+4&&rpChainOk(c,cq.id,L,CM)})});
  return out.sort((a,b)=>(b.ok-a.ok)||((a.q.lv||a.q.m||0)-(b.q.lv||b.q.m||0)))}
function gqBlend(c,skip){if(!PVE||!c.gearOn||!QDB)return [];const S=new Set(skip||[]);const out=[];
  for(const x of rmQuestLine(c)){const q=x.q;if(!x.ok||S.has(q.id)||(c.ql||{})[q.id]>=3||skOut(c,q)||RAIDZ.test(q.z||'')||dgZone(q.z)||dgOfQ(q.id)||dgOfQ(String(q.id)))continue;const r=recQ(q.id);if(!r||!r.g||!r.g[1])continue;S.add(q.id);out.push(Object.assign({},r,{bl:1,gqi:x.it.id}))}
  return out}
/* 이 퀘스트(또는 그 연계 끝)가 로드맵 템을 주면 그 템 이름 */
function gqTag(c,q){if(!PVE||!q||!QDB)return '';const T=ui._gqT;if(!T)return '';const X=QDB.get(q.id);const ch=X&&X._ch?X._ch.map(x=>x[6]):[q.id];const Q=rmQIT();
  for(const id of ch){const it=(Q.get(id)||[]).map(i=>IT.get(i)).find(i=>i&&T.has(i.id));if(it)return ' · 🎯 '+esc(it.nm)}return ''}
/* 🎯 장비 퀘스트 카드 (퀘스트 탭 · 로드맵): 로드맵 템을 주는 퀘스트 연계 · 지금 어디까지 · 동선에 넣기 */
function gqCard(c,full){if(!PVE||!QDB)return '';const X=rmQuestLine(c);if(!X.length)return '';const on=!!c.gearOn;const nOk=X.filter(x=>x.ok).length;const M=full?8:4;
  const rows=X.slice(0,M).map(x=>{const q=x.q;const lv=q.lv||q.m||0;return '<button class="grmr" data-a="qopen" data-k="'+q.id+'">'+itIcon(x.it)+'<span class="m"><b>'+itName(x.it)+'</b><span>'+esc((SLOT_KO[slOf2(x.it)]||'').replace(/ \d$/,''))+' · 「'+esc(q.n)+'」'+(x.n>1?' '+x.step+'/'+x.n+'단계':'')+' · '+esc(q.z||'')+'</span></span><em>'+(x.ok?'':lv)+'</em></button>'}).join('');
  return '<div class="card grmq"><div class="grmsh"><b>🎯 로드맵 템 퀘스트</b>'+(nOk||on?'<button class="btn sm'+(on?' ghost':'')+'" data-a="gqon">'+(on?'동선에서 빼기':'동선에 넣기 ('+nOk+')')+'</button>':'')+'</div><p class="note">'+(on?'지금 할 수 있는 '+nOk+'개를 이 구간 동선에 넣었어요':'퀘스트로 얻는 로드맵 템 '+X.length+'개 · 숫자 = 받을 수 있는 레벨')+'</p>'+rows+(X.length>M?'<p class="note grmx">'+(X.length-M)+'개 더 · 장비 탭 로드맵에서</p>':'')+'</div>'}
function rmView(c){if(!QDB){qdbLoad();return '<div class="card"><p class="note">퀘스트 자료를 불러오는 중이에요…</p></div>'}
  const mode=ui.ifil||'ok';const R=rmPlan(c,mode);const have=id=>Object.values(c.eq||{}).includes(id)||!!ownedOf(c,id);const sp=specOf(c);
  const row=(slot,it)=>{const r=rmSrc(it);const h=have(it.id);const lv=R.eff.get(it.id)||obOf(it,mode)||it.lv;
    return '<button class="grmr'+(h?' own':'')+'" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="m"><b>'+itName(it)+'</b><span>'+esc((SLOT_KO[slot]||'').replace(/ \d$/,''))+' · '+esc(r.t)+'</span></span><em>'+(h?'✓':lv>c.lv?lv:'')+'</em></button>'};
  let h='<div class="card grmh"><h3>🗺 60까지 장비 로드맵</h3><p class="note">'+esc((sp?sp.name+' ':'')+(CINFO[c.cls]||[])[0])+' · 구간마다 모을 것 · ✓ 있음 · 숫자 = 얻는 레벨</p></div>';
  if(!R.bands.length)h+='<div class="card"><p class="note">지금 장비보다 좋은 게 없어요.</p></div>';
  h+=gqCard(c,1);
  h+='<div class="grmw">'+R.bands.map((b,i)=>{const pl={};b.picks.forEach(p=>{const x=rmSrc(p.it).p;if(x)pl[x]=(pl[x]||0)+1});const P=Object.entries(pl).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
      const got=b.picks.filter(p=>have(p.it.id)).length;const lv=b.a===b.e?b.e+'레벨':b.a+'–'+b.e+'레벨';
      const hd='<b>'+(i+1)+'단계 · '+lv+'</b><small>'+esc(P.join(' · '))+(got?' · '+got+'/'+b.picks.length+' 있음':' · '+b.picks.length+'칸')+'</small>';
      const body=b.picks.map(p=>row(p.slot,p.it)).join('');
      return i<2?'<div class="card grmb"><div class="grmbh">'+hd+'</div>'+body+'</div>':'<details class="card grmb fold"><summary class="grmbh">'+hd+'</summary>'+body+'</details>'}).join('')+'</div>';
  /* 티어 세트: 로드맵·마지막 목표에 들어간 세트 + 그 세트로 바꾸는 바탕 세트 + 이미 모으는 세트 */
  {const {S}=setsIdx();const fin=new Set(Object.values(R.final));const inPlan=new Set(R.bands.flatMap(b=>b.picks.map(p=>p.it.id)).concat([...fin]));const UQ=rmUpQ();
    /* 세트는 부위 이름으로 묶임(같은 이름 다른 번호 — 포에버 새 부위) */const inNm=new Set([...inPlan].map(id=>IT.get(id)&&IT.get(id).nm).filter(Boolean));const c60=Object.assign({},c,{lv:60});const bonOn=so=>so&&so.k>0&&so.o.bon.some(([n])=>n<=so.k);
    /* 보여 줄 세트: 바꾸는 세트(0.5티어, 내 직업) · 효과가 켜지는 세트 · 이미 모으는 세트 — 부위 하나만 좋은 세트는 그냥 템으로(위 단계에 있음) */
    const mine=o=>!o.ps.some(it=>it&&UQ.has(it.id)&&!rmCls(UQ.get(it.id),c));let sets=S.filter(o=>mine(o)&&(o.ps.some(it=>it&&UQ.has(it.id)&&usable(it,c60,60))||o.parts.some(pn=>inNm.has(pn))&&bonOn(R.SO.get(o.n))||o.ps.some(it=>it&&have(it.id))));
    const base=new Set();const needNm=new Set();sets.forEach(o=>{if(!mine(o))return;const so=R.SO.get(o.n);/* 재료는 추천 부위를 바꾸는 데 드는 것만 — 이 세트를 안 맞추면(0부위) 재료도 없음 */if(!so||!so.k)return;const useNm=new Set(so.use.map(p=>p.it.nm));o.ps.forEach(it=>{const u=it&&UQ.get(it.id);if(u&&useNm.has(it.nm))u.need.forEach(n=>{const b=setsIdx().ofn[n];if(b){base.add(b);needNm.add(n)}})})});base.forEach(b=>{if(!sets.includes(b)&&b.parts.some(pn=>needNm.has(pn)))sets.push(b)});
    const sLv=o=>Math.min(...o.ps.filter(Boolean).map(x=>R.eff.get(x.id)||obOf(x,'all')||x.lv));sets=sets.filter(o=>o.ps.filter(Boolean).length>=3).sort((a,b)=>sLv(a)-sLv(b)).slice(0,3);
    const slOf=it=>{const x=SLOTS.find(s=>s[2].includes(it.sl));return x?x[0]:''};const bonK=(o,k)=>o.bon.filter(([n])=>n<=k).map(([n])=>'('+n+')').join('');
    if(sets.length)h+='<div class="card grmset"><h3>🧩 티어 세트 맞추기</h3>'+sets.map(o=>{const n=o.ps.filter(it=>it&&have(it.id)).length;const up=o.ps.some(it=>it&&UQ.has(it.id));const isBase=base.has(o)&&!up;const so=R.SO.get(o.n);
      let body='',note='';
      if(isBase&&needNm.size){const nd=o.ps.filter(it=>it&&needNm.has(it.nm));const up2=sets.find(x=>x!==o&&R.SO.get(x.n)&&x.ps.some(it=>it&&UQ.has(it.id)));note='다음 세트 재료 · '+nd.length+'부위만 모으면 돼요'+(up2?' — 「'+up2.n+'」에서 고른 부위 기준':'');body=nd.map(it=>row(slOf(it),it)).join('')+(o.ps.filter(Boolean).length>nd.length?'<p class="note grmx">나머지 '+(o.ps.filter(Boolean).length-nd.length)+'부위는 안 모아도 돼요</p>':'')}
      else if(so&&!isBase){note=(so.user?'고른 ':'추천 ')+so.k+'부위'+(bonOn(so)?' · '+bonK(o,so.k)+' 효과':so.k?' · 세트 효과는 안 켜져요':'')+(so.user?(Math.abs(so.v-so.av)<.5?' · 자동 추천과 점수 같아요':' · 자동 추천보다 '+(so.v>so.av?'+':'−')+Math.abs(so.v-so.av).toFixed(1)+'점'):so.k?'':' · 세트보다 다른 템이 좋아요');
        /* 칸마다 「세트」 / 「다른 템」을 누르면 바뀜 (저장) — 세트 대신 낄 템은 그 칸 점수 1등(세트 밖) */
        const U=new Set(so.use.map(p=>p.sl));const SL=SLOTS.map(x=>x[0]);const PP=(so.P||[]).slice().sort((a,b)=>SL.indexOf(a.sl)-SL.indexOf(b.sl));const sk=esc(o.n);
        body='<p class="grmsub">칸을 눌러 세트로 낄지 다른 템으로 낄지 골라요'+(so.user?'':' · 지금은 점수로 자동')+'</p>'+PP.map(p=>{const on=U.has(p.sl);const it=on||!p.alt?p.it:p.alt;
          return '<div class="grmpk'+(on?' on':'')+'">'+row(p.sl,it)+'<button class="spk'+(on?' on':'')+'" data-a="setpk" data-k="'+sk+'|'+p.sl+'" aria-pressed="'+on+'">'+(on?'세트':p.alt?'다른 템':'비움')+'</button></div>'}).join('')
          +(so.user?'<button class="btn sm ghost grmauto" data-a="setpk0" data-k="'+sk+'">↺ 자동 추천 ('+so.ak+'부위)</button>':'')}
      else{note=up?'장비를 내고 바꾸는 세트':isBase?'던전에서 모으는 세트':'';body=o.ps.map(it=>it?row(slOf(it),it):'').join('')}
      return '<div class="grmsc"><div class="grmsh"><b>'+esc(o.n)+'</b><em>'+n+'/'+o.N+'</em></div>'+(note?'<p class="note">'+esc(note)+'</p>':'')+body
        +'<details class="grmbon"><summary>세트 효과</summary>'+o.bon.map(([k,t2])=>'<p class="'+(n>=k?'on':'')+'"><b>('+k+')</b> '+esc(t2)+'</p>').join('')+'</details></div>'}).join('')+'</div>'}
  /* 🏅 평판으로 얻는 것 */
  {const RP=rmRep(c,R,mode);const nf=x=>Math.round(x).toLocaleString();
    if(RP.length)h+='<div class="card grmrep"><h3>🏅 평판으로 얻는 것</h3>'+RP.map(f=>{const nowT=f.cur?repNm(f.st)+' '+nf(f.val-(REP_ST.find(x=>x[0]===f.st)||[0,'',0])[2])+'/'+nf((REP_ST.find(x=>x[0]===f.st)||[0,'',0,1])[3]-(REP_ST.find(x=>x[0]===f.st)||[0,'',0])[2]):'지금 평판 모름';
      const lines=[];
      if(f.qs.length)lines.push('<div class="grml"><span>많이 주는 퀘스트</span>'+f.qs.map(q=>'<button class="lnk" data-a="qopen" data-k="'+q.id+'">'+esc(q.n)+'</button> +'+nf(rwOf(q,f.fid))).join(' · ')+'</div>');
      if(f.rp){const v=rwOf(f.rp,f.fid);lines.push('<div class="grml"><span>반복</span><button class="lnk" data-a="qopen" data-k="'+f.rp.id+'">'+esc(f.rp.n)+'</button> 한 번 +'+nf(v)+(f.need>0&&v>0?' · '+esc(repNm(f.target))+'까지 약 '+Math.ceil(f.need/v)+'번':'')+'</div>')}
      if(!lines.length&&f.F&&f.F.how)lines.push('<div class="grml"><span>하는 법</span>'+esc(f.F.how)+'</div>');
      /* 받는 퀘스트에 평판 말고 더 내야 하는 것(여명회 휘장·십자군 휘장 110개씩 등) */
      {const nd=new Set();f.items.forEach(x=>(x.it.src||[]).forEach(i=>{const s0=SRC[i];const m=s0&&s0.k===1&&s0.rp&&s0.rp[1]===x.st&&/quest[=\/](\d+)/.exec(s0.href||'');const q=m&&QDB&&QDB.get(+m[1]);if(!q||!q.t)return;const n=/(\d+)개/.exec(q.o||'');const ts=q.t.filter(t=>t[0]==='수집').map(t=>t[1]);if(ts.length)nd.add(ts.join('·')+(n?' '+n[1]+'개'+(ts.length>1?'씩':''):''))}));if(nd.size)lines.unshift('<div class="grml"><span>내야 하는 것</span>'+esc([...nd].join(' / '))+'</div>')}
      const canOn=f.fid&&f.F&&!f.F.pvp&&!f.F.craft;const onF=!!(c.repOn||{})[f.fid];
      return '<div class="grmsc"><div class="grmsh"><b>'+esc(f.fac)+'</b><em>'+esc(repNm(f.target))+' 필요</em></div><p class="note">'+esc(nowT)+(f.need>0&&f.cur?' · '+nf(f.need)+' 남음':'')+'</p>'
        +f.items.map(x=>row(Object.keys(R.final).find(k=>R.final[k]===x.it.id)||slOf2(x.it),x.it)).join('')+lines.join('')+(canOn?'<button class="btn sm'+(onF?' ghost':'')+' grmon" data-a="rpon" data-k="'+f.fid+'">'+(onF?'평판 퀘스트 동선에서 빼기':'평판 퀘스트 동선에 넣기')+'</button>':'')+'</div>'}).join('')+'</div>'}
  /* 부위별 최종 목표 (60) */
  {const F=SLOTS.filter(([sl])=>R.final[sl]&&IT.get(R.final[sl]));const n=F.filter(([sl])=>have(R.final[sl])).length;
    if(F.length)h+='<details class="card grmfin fold"'+(ui.grmfin?' open':'')+' data-tg="grmfin"><summary><b>✅ 60레벨 최종 목표</b> <small class="mute">'+n+'/'+F.length+' 모음</small></summary>'+F.map(([sl])=>row(sl,IT.get(R.final[sl]))).join('')+'</details>'}
  return h}
function gear(c){/* 퀘스트 자료가 있어야 다른 직업·호드·이미 끝낸 퀘스트 보상을 거름 (장비 탭에서 새로고침·바로가기로 바로 열 때도) → 다 받으면 qdbLoad가 다시 그림 */if(!QDB)qdbLoad();/* 툴팁 코드 길 안내(S)도 퀘스트 탭과 같은 동선이 되게 비행 경로·여관 자료(WLD)도 받음 */if(!WLD)wldLoad();const L=c.lv,w=wOf(c);const C=CINFO[c.cls];const sp=specOf(c);
  {const oc=dspOther(c);ui._both=oc?new Set(SLOTS.flatMap(([s])=>offLocked(oc,s)?[]:bestFor(oc,s,L,ui.ifil||'ok').slice(0,6).map(x=>x.it.id))):null}
  const ups=new Set(SLOTS.map(x=>x[0]).filter(s=>!offLocked(c,s)&&bestFor(c,s,L,ui.ifil).length));
  const tot=statTotals(c);const ty=prioTyp(c);/* 우선순위 카드와 같은 순서(1당 값 × 한 칸에 흔히 붙는 양) — 1당 값만으로 세우면 수양 사제 칸 옆 목록이 「치명타 %」부터 나왔음 */const keys=Object.entries(w).filter(([k,v])=>STAT_KO[k]&&k!=='armor'&&k!=='dps'&&k!=='rdps'&&v>=.2).sort((a,b)=>b[1]*ty(b[0])-a[1]*ty(a[0])).map(([k])=>k).slice(0,6);
  const nEq=SLOTS.filter(([sl])=>eqIt(c,sl)).length,nAll=SLOTS.filter(([sl])=>!offLocked(c,sl)).length;
  const nowU=upgrades(c,L,ui.ifil),myS=Math.round(eqScore(c)),upS=Math.round(nowU.reduce((a,x)=>a+(x.g||0),0));
  /* 같은 「하나 고르기」 퀘스트 보상이 「지금」과 「곧」에 나뉘어 나오지 않게 */const p1Ex=U=>{const s=new Set();U.forEach(o=>{const q=pickOneQ(o.it);if(q)rwChoices(q).forEach(i=>{if(i!==o.it.id)s.add(i)})});return s};
  const soonU=upgrades(c,Math.min(60,L+5),ui.ifil,L+1,p1Ex(nowU)),farU=L<55?upgrades(c,Math.min(60,L+10),ui.ifil,L+6,p1Ex(nowU.concat(soonU))):[],RL=upRowsOf(c,nowU,soonU,farU);
  /* 미리보기: 칸마다 바꾸면 오르는 점수(초록) · 레벨 오르면 바꿀 칸(파랑) — 아래 목록과 같은 줄 */
  const bb={};if(PV){RL.rows.forEach(x=>{if(x.g>.01||x.empty)bb[x.slot]=x});RL.later.forEach(x=>{if(!bb[x.slot])bb[x.slot]=Object.assign({soon:1},x)})}
  /* 위 「▲ N칸」·탭 숫자·「바꿀 것 N칸」은 같은 목록(RL.rows)을 셈: 예전엔 칸 표시(ups)를 세서 빈 반지 2칸·양손 무기 추천 때 보조 손까지 더해 1~2칸 많았음 */
  const nUp=PV?Object.keys(bb).filter(k=>!bb[k].soon).length:RL.rows.length;
  /* 미리보기 「빈 칸 채우기 (N칸)」: 실제로 채울 칸 수(fillPlan) — 예전엔 추천 없는 장신구 칸까지 세어 눌러도 「채울 빈 칸이 없어요」 */const fk=PV&&nEq<nAll?JSON.stringify([c,ui.dsp,ui.ifil,!!QDB,RWD.size,QD.size,ITEMS.length])/* ITEMS: 친구·전투정보실 템이 붙으면 늘어남 */:null;const nFill=fk?(FPN&&FPN[0]===fk?FPN[1]:(FPN=[fk,fillN(c,fillPlan(c,true))])[1]):0;/* 같은 캐릭터·자료 상태면 다시 셈하지 않음 — 매번 셈하면 미리보기 장비 탭 그리기가 두 배 느려졌음 */
  let h='<div class="wrap g2"><div class="gL"><details class="dollf"'+((isPC()||(ui.dollf??PV))?' open':'')+' data-tg="dollf"><summary><span class="ic" style="background-image:url('+ICO('classicon_'+c.cls)+')"></span><b>내 장비 칸</b><small>착용 '+nEq+'/'+nAll+' · 점수 <b class="gscs">'+myS+'</b>'+(nUp?' · <em>▲ '+nUp+'칸 더 좋은 게 있어요</em>':'')+'</small><span class="chev">⌄</span></summary><div class="armory"><div class="acol">'+DOLL_L.map(s=>dollCell(c,s,ups,bb)).join('')+'</div>'
   +'<div class="amid"><span class="ic xl" style="background-image:url('+ICO('classicon_'+c.cls)+')"></span><b style="color:'+C[1]+'">'+esc(c.name||C[0])+'</b><small>레벨 '+L+' '+esc((sp?sp.name+' ':'')+C[0])+'</small>'
   +'<div class="gsc" title="착용 장비 능력치 × 내 전문화 점수표를 모두 더한 값"><b>'+myS+'</b><span>장비 점수</span>'+(upS>=1?'<em>추천대로 바꾸면 +'+upS+'</em>':'')+'</div>'
   +'<div class="ast">'+keys.map(k=>'<div><span>'+STAT_KO[k].replace(' 주문력','')+'</span><b>'+(/%$/.test(STAT_KO[k])?Math.round((tot[k]||0)*10)/10:Math.round(tot[k]||0))+'</b></div>'/* % 능력치는 소수 한 자리 — 정수로 반올림해 바로 아래 적중 상한 칸(7.5%)과 8로 달랐음 */).join('')+'</div>'+hitCapHtml(c)
   +(PV&&!nFill?'':'<button class="btn sm ghost" data-a="autofill" style="margin-top:8px">추천으로 빈 칸 채우기'+(PV?' ('+nFill+'칸)':'')+'</button>')+'</div>'
   +'<div class="acol">'+DOLL_R.map(s=>dollCell(c,s,ups,bb)).join('')+'</div></div>'
   +'<div class="abot">'+DOLL_B.map(s=>dollCell(c,s,ups,bb)).join('')+'</div>';
  h+=PV?'<p class="note pvdn">칸을 누르면 그 칸 비교 · <b>+점수</b> 지금 바꾸면 오르는 점수 · <i>파랑</i> 레벨 오르면</p></details>':'<p class="note" style="text-align:center">칸을 누르면 그 칸 추천이 나와요 · <span style="color:var(--good)">▲</span> = 더 좋은 게 있어요</p></details>';
  h+='</div><div class="gR">';
  const cmpN=(c.cmp||[]).length;
  if(ui.gsub==='soon'||ui.gsub==='stat')ui.gsub='up';const gs=ui.gslot&&!offLocked(c,ui.gslot)?'me':(ui.gsub||'up');
  const gTabs=[['up','img/ui-shield.png','바꿀 것',RL.rows.length]].concat(PVE?[['rm','inv_misc_map_01','로드맵','']]:[]).concat(c.bag?[['bag','inv_misc_bag_08','내 가방',bagAll(c).filter(x=>x.ok&&x.g>.5).length||'']]:[]).concat([['cmp','img/ui-target.png','찜·비교',((c.wish||[]).length+cmpN)||''],['fr','spell_holy_prayeroffortitude','친구',frList(c).length||'']]);
  h+='<div class="gsub'+(gTabs.length>4?' g5':'')+'">'+gTabs.map(x=>'<button class="'+(gs===x[0]?'on':'')+'" data-a="gsub" data-k="'+x[0]+'">'+gic(x[1],'lg')+'<span>'+x[2]+(x[3]!==''&&x[3]!==undefined?' <b>'+x[3]+'</b>':'')+'</span></button>').join('')+'</div>';
  if(gs==='rm'&&PVE){h+='<div class="gopt">'+'<span class="gseg">'+IFIL.map(o=>'<button class="'+((ui.ifil||'ok')===o[0]?'on':'')+'" data-a="ifil" data-k="'+o[0]+'" title="'+esc(o[2]||'')+'"><span>'+o[1]+'</span></button>').join('')+'</span></div>'+rmView(c);return h+'</div></div>'}
  if(gs==='cmp'){h+=cmpView(c);return h+'</div></div>'}
  if(gs==='bag'){h+=bagView(c);return h+'</div></div>'}
  if(gs==='fr'){h+=frView(c);return h+'</div></div>'}
  if(gs==='up'||gs==='me'){const seg=(a,cur,opts)=>'<span class="gseg">'+opts.map(o=>'<button class="'+(cur===o[0]?'on':'')+'" data-a="'+a+'" data-k="'+o[0]+'" title="'+esc(o[2]||'')+'">'+gic(o[3])+'<span>'+o[1]+'</span></button>').join('')+'</span>';
    h+=specMis(c)+'<div class="gopt">'+dspSeg(c)+seg('ifil',ui.ifil||'ok',IFIL)
      +(isTank(c)?seg('tmode',c.tmode||'bal',TMODE):gmOther(c)?'<span class="gmnote" title="이 특성은 힐 기준으로 추천해요">'+gic('img/role-dp.png')+'사냥은 '+(c._dsp===2?'첫째':'둘째')+' 특성('+esc(((D_CLS[c.cls].specs.find(x=>x.id===gmOther(c)))||{}).name||'')+')</span>':(W[c.cls]||{})[c.spec]&&W[c.cls][c.spec].heal&&SOLO[c.cls]?seg('gmode',c.gmode||'heal',[['heal','힐','파티·던전','img/role-hl.png'],['solo','사냥','혼자 레벨업','img/role-dp.png']]):c.cls==='warrior'&&c.spec==='fury'?seg('wset',c.wset==='2h'?'2h':'dw',WSET):'')+'</div>'}
  if(gs==='up'&&ui.dsp==='2'&&!dspOn(me())&&(c.lv||1)>=40){h+=dspPick(c);return h+'</div></div>'}
  if(gs==='me')h+=slotPanel(c,ui.gslot);
  const prioCard=(()=>{const P=prioLine(c);return '<div class="card prio"><div class="ph2"><b>📊 '+esc((CINFO[c.cls]||[])[0]||'')+' '+esc(sp?sp.name:'')+' 능력치 우선순위</b></div><div class="pl">'+P.map((x,i)=>'<span><i>'+(i+1)+'</i>'+esc(x)+'</span>').join('<em>›</em>')+'</div>'+(whyOf(c)?'<p class="note">'+esc(whyOf(c))+'</p>':'')+(gmEff(c)!=='solo'&&prioGap(c)?'<p class="note pgap">앱 점수로 보면 '+esc(prioGap(c))+' 순이라 가이드 순서와 달라요. 장비 추천은 이 점수(아래 기준)로 골라요.</p>':'')+'<p class="mute src">기준: '+esc(gmEff(c)==='solo'?'사냥용 표(forg 기본표 바탕)':(WSRC[c.cls+'/'+c.spec]||'forg 기본표'))+' · forg.gg와 같은 공식</p></div>'})();
  if(gs==='up')h+=upAll(c,nowU,soonU,RL);
  if(gs!=='up')return h+'</div></div>';
  h+=(PV?setFold(c):setCard(c))+setCmpCard(c);
  h+='<details class="card fold statf"'+(ui.statf?' open':'')+' data-tg="statf"><summary>📊 내 능력치 · 점수 매기는 법</summary>'+prioCard;
  /* 능력치 전체 */
  /* 이름 없는 키(툴팁 방어도 bar·어림 방어도 bare)는 빼고, 같은 값인 주문 치명타·주문 적중(scrit·shit)은 한 줄만 — 예전엔 「undefined」 줄과 「치명타 %」 두 줄이 나왔음 */
  const dupT=(a,b)=>tot[a]!=null&&tot[b]!=null&&Math.abs(tot[a]-tot[b])<1e-9;/* 같은 값이면 내 점수표에서 무게가 큰 쪽 하나만(diffHtml과 같은 규칙) */const drop=k=>(k==='scrit'&&dupT('crit','scrit')&&(w.crit||0)>=(w.scrit||0))||(k==='crit'&&dupT('crit','scrit')&&(w.scrit||0)>(w.crit||0))||(k==='shit'&&dupT('hit','shit')&&(w.hit||0)>=(w.shit||0))||(k==='hit'&&dupT('hit','shit')&&(w.shit||0)>(w.hit||0));
  const all=Object.keys(tot).filter(k=>STAT_KO[k]&&!drop(k)).sort((a,b)=>(w[b]||0)*ty(b)-(w[a]||0)*ty(a));/* 우선순위와 같은 순서 */
  h+='<div class="card"><h3>능력치 합계 (장비)</h3>'+(all.length?'<div class="stats">'+all.map(k=>'<div><span'+(w[k]?'':' class="mute"')+'>'+STAT_KO[k]+'</span><b>'+(/%$/.test(STAT_KO[k])?Math.round(tot[k]*10)/10:Math.round(tot[k]))/* % 능력치는 소수 한 자리(위 캐릭터 칸과 같게) */+'</b></div>').join('')+'</div>':'<p class="note">장비를 넣으면 합계가 나와요.</p>')
   +'<p class="note">중요한 순서 (위 우선순위와 같음): '+prioLine(c).map(esc).join(' > ')+'</p>'
   +(w.heal&&HEALER_NOTE[c.cls]?'<p class="note">💡 힐러는 레벨업 동안 방어도보다 <b>치유량·지능</b>이 중요해서 천·가죽 옷도 추천에 많이 나와요. 다른 직업과 겹치지 않게 파티에서 미리 얘기해 두세요.</p>':'')+'</div>';
  {const rows=Object.entries(w).filter(([k,v])=>v>0&&(STAT_KO[k]||k==='rdps')&&k!=='armor').sort((a,b)=>b[1]-a[1]);
   const nm=k=>k==='dps'?'무기 초당 공격력 1':k==='rdps'?'원거리 무기 초당 공격력 1':/crit|hit|dodge|parry|blockp/.test(k)?STAT_KO[k].replace(' %','')+' 1%':STAT_KO[k]+' 1';
   h+='<details class="card fold sform"><summary>📐 점수는 어떻게 매겨요? ('+esc(sp?sp.name:'')+')</summary><p class="note">점수 = 능력치 × 아래 숫자를 모두 더한 값이에요. forg.gg와 같은 틀이에요: 딜러는 <b>포에버 시뮬레이터(wowsims/forever, 60레벨)</b> 값, 힐러·시뮬 없는 특성은 forg 기본표예요. 지금 기준: <b>'+esc(WSRC[c.cls+'/'+c.spec]||'forg 기본표')+'</b></p>'
    +'<div class="stats">'+rows.map(([k,v])=>'<div><span>'+nm(k)+'</span><b>'+(v>=1?Math.round(v*10)/10:v.toFixed(2).replace(/0$/,''))+'점</b></div>').join('')+'</div>'
    +'<p class="note">'+(c.cls==='hunter'?'사냥꾼은 원거리 무기 DPS가 제일 중요해요.':w.rdps&&w.rdps<.1?'원거리 칸은 당기기용이라 DPS는 거의 안 세고, 힘·민첩 같은 능력치를 봐요. 활·총의 전투력은 원거리 전투력이라 빼요.':'')
    +' 치명타·적중 같은 % 효과는 "착용 효과" 글에서 읽어서 넣어요. 그 밖의 특수 효과(발동 효과 등)는 점수에 안 들어가니 <b>효과</b> 표시 장비는 직접 견줘 보세요.</p></details>'}
  return h+'</details><button class="wfrb" data-a="wfr">🎮 게임 툴팁에 앱 추천 넣기 <small>애드온 /wfh 추천</small></button></div></div>'}
/* 끼면 달라지는 것 — 저울: 얻는 것(점수) vs 잃는 것(점수) + 결론 (추천 점수 sc와 같은 계산)
   능력치는 낀 장비 합계 차이(statTotals) × 가중치, 무기 초당 공격력·세트 효과도 한 줄씩. 남는 차이는 「그 밖에」 */
function statChange(c,slot,it,W){const w=W||wOf(c);const a=statTotals(c),b=statTotals(c,it,null,slot);const cur=eqIt(c,slot);
  const off=slot==='main'&&it&&it.sl==='2h'?eqIt(c,'off'):null;const R=[];const add=(nm,d,v,pct)=>{const r=R.find(x=>x[0]===nm);if(r){r[2]+=v;return}R.push([nm,d,v,pct])};
  new Set([...Object.keys(a),...Object.keys(b)]).forEach(k=>{const d=(b[k]||0)-(a[k]||0);if(Math.abs(d)<.05)return;
    if(k==='bar'||k==='bare'){if(w.armor>0)add('방어도',d,d*w.armor);return}
    if(!STAT_KO[k])return;const v=d*(w[k]||0);
    /* 적중·치명타는 근접·주문 두 칸에 같은 값(normST) → 한 줄로, 점수는 두 칸 합 */
    if(k==='shit'||k==='scrit'){const m=k==='shit'?'hit':'crit';if(Math.abs(((b[m]||0)-(a[m]||0))-d)<.01){const r=R.find(x=>x[4]===m);if(r)r[2]+=v;else R.push([STAT_KO[m].replace(/ %$/,''),d,v,1,m]);return}}
    const pct=/%$/.test(STAT_KO[k]);const nm=STAT_KO[k].replace(/ %$/,'');const r=R.find(x=>x[4]===k);if(r){r[2]+=v;return}R.push([nm,d,v,pct?1:0,k])});
  const arm=x=>x&&x.st&&x.st.bar==null&&x.st.bare==null?(x.st.armor||0):0;{const d=arm(it)-arm(cur)-arm(off);if(Math.abs(d)>=.5&&w.armor>0)add('방어도',d,d*w.armor)}
  {const dv=x=>x&&x.st&&x.st.dps?x.st.dps*dpsW(x,x===off?'off':slot,w):0;const d=((it&&it.st.dps)||0)-((cur&&cur.st.dps)||0)-((off&&off.st.dps)||0);const v=dv(it)-dv(cur)-dv(off);if(Math.abs(d)>=.05)R.push(['무기 초당 공격력',d,v,2])}
  {const sg=setGain(c,it,slot,w)-(cur?setGain(c,cur,slot,w):0);if(Math.abs(sg)>=.05)R.push(['세트 효과',0,sg,3])}
  if(!R.length)return '';
  const tot=sc(it,slot,w,c)-sc(cur,slot,w,c)-(off?sc(off,'off',w,c):0);const rest=tot-R.reduce((t,r)=>t+r[2],0);
  const f1=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1);
  const txt=r=>r[3]===3?'세트 효과':esc(r[0])+' '+(r[1]>0?'+':'−')+(r[3]===2?Math.abs(r[1]).toFixed(1):r[3]===1?Math.abs(r[1]).toFixed(1)+'%':Math.round(Math.abs(r[1])));
  const col=(up)=>{const L=R.filter(r=>up?(r[2]>.05||(Math.abs(r[2])<=.05&&r[1]>0)):(r[2]<-.05||(Math.abs(r[2])<=.05&&r[1]<0)));const S=L.filter(r=>Math.abs(r[2])>.05).sort((x,y)=>Math.abs(y[2])-Math.abs(x[2])),Z=L.filter(r=>Math.abs(r[2])<=.05);const pt=S.reduce((t,r)=>t+r[2],0);
    return '<div class="bl '+(up?'up':'dn')+'"><div class="bh"><span>'+(up?'얻는 것':'잃는 것')+'</span><b>'+(S.length?f1(pt):'')+'</b></div>'+(S.length?'<div class="bs">'+S.map(txt).join(' · ')+'</div>':Z.length?'':'<div class="bz">없음</div>')+(Z.length?'<div class="bz">'+Z.map(txt).join(' · ')+' (점수 0)</div>':'')+'</div>'};
  const vd=!cur&&!off?['g','빈 칸 채우기']:tot>=1?['g','좋아져요']:tot<=-1?['b','나빠져요']:['y','거의 같아요'];
  return '<div class="bal">'+col(1)+col(0)+'<div class="bv"><b class="'+vd[0]+'">'+vd[1]+'</b> <span>· 합계 '+f1(tot)+'점</span></div>'+(Math.abs(rest)>=.5?'<div class="bo">그 밖에 '+f1(rest)+'점 (점수 계산 보정)</div>':'')+'</div>'}
/* 장비 칸 넘기기: ‹ › 버튼 · 옆으로 밀기 (머리 → … → 원거리 순서) */
const SLOT_ORDER=()=>DOLL_L.concat(DOLL_R,DOLL_B);
function slotStep(c,slot,d){const O=SLOT_ORDER().filter(s=>!offLocked(c,s));let i=O.indexOf(slot);if(i<0)i=0;return O[(i+d+O.length)%O.length]}
function slotNav(c,slot){const O=SLOT_ORDER().filter(s=>!offLocked(c,s));const i=O.indexOf(slot)+1;
  return '<span class="snav"><button data-a="slotnav" data-k="-1" aria-label="이전 칸 '+SLOT_KO[slotStep(c,slot,-1)]+'">‹</button><small>'+i+'/'+O.length+'</small><button data-a="slotnav" data-k="1" aria-label="다음 칸 '+SLOT_KO[slotStep(c,slot,1)]+'">›</button></span>'}
function slotGo(d){const c=me();if(!c)return;const dd=+d;ui.swd=dd>0?'l':'r';
  if(ui.sheet&&ui.sheet.startsWith('slot:')){ui.sheet='slot:'+slotStep(c,ui.sheet.slice(5),dd);ui.isrch='';rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
  if(ui.gslot){ui.gslot=slotStep(c,ui.gslot,dd);rerender(true)}}
{let sx=0,sy=0,on=false;
  document.addEventListener('touchstart',e=>{const t=e.target.closest&&e.target.closest('.spanel,.sheet');if(!t||!t.querySelector('[data-swslot]')&&!t.matches('[data-swslot]')){on=false;return}
    /* 옆으로 스크롤되는 표 안에서는 넘기지 않음 */
    let p=e.target;while(p&&p!==t){if(p.scrollWidth>p.clientWidth+4&&/auto|scroll/.test(getComputedStyle(p).overflowX)){on=false;return}p=p.parentElement}
    on=true;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)slotGo(dx<0?1:-1)},{passive:true})}
/* 지금 낀 템은 출처 고르기(퀘스트만 등)와 상관없이 보임 — 고른 출처 밖 템이면 그렇다고 알려 줌 (「퀘스트만」인데 던전 템이 왜 나오냐) */
function curSrcNote(c,cur){if(!cur||!cur.src||!cur.src.length||ui.ifil==='all'||srcOk(cur,ui.ifil,c))return '';const f=(IFIL.find(x=>x[0]===ui.ifil)||[])[1]||'';return '<p class="note mute">지금 낀 템이라 보여요 · '+esc(srcTxt(cur,1))+(f?' — 「'+f+'」 추천에는 안 들어가요':'')+'</p>'}
function fltNone(cur){const f=(IFIL.find(x=>x[0]===ui.ifil)||[])[1];const t=ui.ifil==='q'?'퀘스트 보상 중엔 ':ui.ifil==='dg'?'던전 템 중엔 ':ui.ifil==='ok'?'퀘스트·던전 템 중엔 ':ui.ifil==='rd'?'레이드까지 봐도 ':ui.ifil==='cr'?'제작템까지 봐도 ':'';return (cur?t+'지금보다 좋은 게 없어요 👍':t+'이 칸에 맞는 템이 없어요')+(f&&ui.ifil!=='all'?' · 위에서 출처를 넓혀 볼 수 있어요':'')}
/* 성서·토템·우상 (BiS QA P1): 특정 주문만 세게 해 주는 효과만 있는 성물은 점수로 셀 수 없어 성물 칸 추천이 늘 비었음(신앙의 성서 23201 · 지탱의 토템 23200 · 회복의 우상 22398 점수 0)
   → 점수 없이 후보로만 보여 줌(효과 글·얻는 곳·끼기). 「좋아짐 +n」 같은 수치는 붙이지 않음 */
const RELIC_CL={paladin:'성서',shaman:'토템',druid:'우상'};
function relicCands(c,L,mode){if(!RELIC_CL[c.cls])return [];const w=wOf(c);return ITEMS.filter(it=>it.sl==='ra'&&obOf(it,mode)<=L&&usable(it,c)&&fits(it,'ranged',c,L)&&(srcOk(it,mode,c)||ownedOf(c,it.id))&&it.ph!=='x'&&!(sc(it,'ranged',w,c)>0)).sort((a,b)=>(obOf(b,mode)-obOf(a,mode))||(b.q-a.q)||(a.id-b.id))}
function relicFx(it){const G=gameLines(it);if(!G){tipLoad();return ''}return G.find(x=>/^(착용 효과|사용 효과|발동 효과)/.test(x))||''}
function relicBox(c,slot){if(slot!=='ranged'||!RELIC_CL[c.cls])return '';const R=relicCands(c,c.lv,ui.ifil||'ok');if(!R.length)return '';const cur=eqIt(c,slot);
  return '<div class="rlb"><h4>✨ 효과로 고르는 '+RELIC_CL[c.cls]+' <small>'+R.length+'개 · 점수로 비교하지 않아요</small></h4><p class="note">특정 주문만 세게 해 주는 효과라 점수에 넣지 않았어요. 내가 많이 쓰는 주문을 세게 해 주는 '+RELIC_CL[c.cls]+'를 고르세요.</p>'
   +R.slice(0,8).map(it=>{const fx=relicFx(it);return '<div class="row">'+itIcon(it)+'<span class="m"><span class="nm">'+itName(it)+ownTag(c,it.id)+(cur&&cur.id===it.id?' <span class="tag gd">착용 중</span>':'')+'</span><span class="sub">'+itMeta(it)+'</span>'+(fx?'<span class="sub fx">'+esc(fx)+'</span>':'')+'<span class="sub">'+esc(srcTxt(it,1))+'</span></span><span class="r">'+infoBtn(it)+(cur&&cur.id===it.id?'':' <button class="btn sm" data-a="equip" data-k="ranged" data-id="'+it.id+'">착용</button>')+'</span></div>'}).join('')+'</div>'}
function slotPanel(c,slot){const L=c.lv;const cur=eqIt(c,slot);const best=bestFor(c,slot,L,ui.ifil).slice(0,3);/* 표 점수도 추천(bestFor)과 같은 내 특성 기준 — 예전엔 찜·비교 「점수 기준」(ui.cmpsp)을 따라가 한 패널 안 숫자가 달랐음 */const w=wOf(c);
  let h='<div class="card hl spanel'+(ui.swd?' sw'+ui.swd:'')+'" data-swslot="1"><div class="hd"><h3>'+SLOT_KO[slot]+' · 지금 장비와 추천 비교</h3>'+slotNav(c,slot)+'<button class="x" data-a="gsel" data-k="">✕</button></div>';ui.swd=null;
  if(!best.length){h+='<div class="row">'+itIcon(cur)+'<span class="m"><span class="sub">지금 착용</span><span class="nm">'+(cur?itName(cur):'<span class="mute">비어 있음</span>')+'</span>'+(cur?'<span class="sub">'+itMeta(cur)+'</span>'+statLine(cur):'')+'</span>'+(cur?'<button class="btn sm ghost" data-a="unequip" data-k="'+slot+'">빼기</button>':'')+'</div>'+curSrcNote(c,cur)+(relicCands(c,L,ui.ifil||'ok').length&&slot==='ranged'?'':'<p class="note">'+fltNone(cur)+'</p>')}
  else{const cols=(cur?[{it:cur,eq:1,slot}]:[]).concat(best.map(x=>({it:x.it,slot})));h+=cmpTable(c,cols,w)+curSrcNote(c,cur);h+='<div class="picks"><h4>🎯 추천 3개 · 어디서 얻나요?</h4>'+best.map((x,i)=>'<details class="cpk"'+(i===0?' open':'')+'><summary>'+itIcon(x.it)+'<span class="m"><b>'+itName(x.it)+ownTag(c,x.it.id)+luckTag(x.it,c)+'</b><small>'+esc(srcTxt(x.it,1))+'</small></span><span class="g">+'+x.g.toFixed(1)+'</span><span class="ar">▾</span></summary>'+srcList(x.it,c)+'<div class="pka"><button class="btn sm ghost" data-a="wish" data-k="'+x.it.id+'">'+(isWish(c,x.it.id)?'⭐ 찜함':'☆ 찜하기')+'</button><button class="btn sm ghost" data-a="nogo" data-k="'+x.it.id+'">🚫 못 얻어요 · 다음 추천</button></div></details>').join('')+'</div>';if(cur)h+='<button class="btn sm ghost" data-a="unequip" data-k="'+slot+'">지금 장비 빼기</button>'}
  h+=nextBox(c,slot,best);h+=relicBox(c,slot);
  if(c.bag){const w2=wOf(c);const O=bagAll(c).filter(x=>x.ok&&fits(x.it,slot,c)&&x.it.id!==(cur&&cur.id)).map(x=>Object.assign({},x,{g:sc(x.it,slot,w2,c)-sc(cur,slot,w2,c)})).sort((a,b)=>b.g-a.g);
    h+='<div class="owb"><h4>🎒 내 가방·은행의 '+SLOT_KO[slot]+' 템 <small>'+(O.length?O.length+'개':'없어요')+'</small></h4>'+O.slice(0,5).map(x=>'<div class="row">'+itIcon(x.it)+'<span class="m"><span class="sub">'+(x.where==='bank'?'🏦 은행':'🎒 가방')+'</span><span class="nm">'+itName(x.it)+'</span>'+itStats(x.it,c)+dif2(x.it,cur,c)+'</span>'+(x.g>.5?'<button class="btn sm" data-a="equip" data-k="'+slot+'" data-id="'+x.it.id+'">끼기 +'+(x.g>=10?Math.round(x.g):x.g.toFixed(1))+'</button>':'<span class="gain no">'+(x.g<-.5?'−'+(x.g<=-10?Math.round(-x.g):(-x.g).toFixed(1))+'점':'비슷해요')+'</span>')+'</div>').join('')+'</div>'}
  {const ng=(c.nogo||[]).filter(id=>{const it=IT.get(id);return it&&fits(it,slot,c)});if(ng.length)h+='<p class="note">🚫 못 얻는다고 뺀 장비 '+ng.length+'개 · <button class="lnk" data-a="nogoclr" data-k="'+slot+'">다시 넣기</button></p>'}
  h+='<button class="btn ghost full" style="margin-top:8px" data-a="slot" data-k="'+slot+'">후보 전체 보기 · 이름으로 찾기</button></div>';
  return h}
function statLine(it){const ks=Object.keys(it.st).filter(k=>STAT_KO[k]&&k!=='armor'&&!SHDUP(k,it.st));return ks.length?'<span class="dif">'+ks.map(k=>STAT_KO[k]+' '+(k==='dps'?it.st[k].toFixed(1):(it.st[k]<0?'−'+Math.abs(Math.round(it.st[k])):'+'+Math.round(it.st[k])))).join(' · ')+'</span>':''}
function slotSheet(c,slot){const L=c.lv;const cur=eqIt(c,slot);const w=wOf(c);const q=ui.isrch.trim();const srt=ui.gsort||'lv';
  const base=it=>slot==='main'&&it.sl==='2h'?sc(eqIt(c,'main'),'main',w,c)+sc(eqIt(c,'off'),'off',w,c):sc(cur,slot,w,c);
  const nq=q.replace(/\s+/g,'');const hit=it=>it.nm.replace(/\s+/g,'').includes(nq);
  let list;if(q)list=ITEMS.filter(it=>usable(it,c)&&fits(it,slot,c)&&hit(it)).slice(0,60).map(it=>({it,s:sc(it,slot,w,c)}));
  else list=cands(c,slot,Math.min(60,L+3),ui.ifil).filter(x=>!uqClash(c,x.it.id,slot))/* 다른 칸(짝 반지 등)에 같은 고유 장착 묶음 템이 있으면 못 낌 — 추천(bestFor)과 같은 규칙 */;
  list.forEach(x=>{x.g=x.s-base(x.it)});
  const sorter=srt==='lv'?(a,b)=>b.it.ob-a.it.ob||b.it.lv-a.it.lv||b.g-a.g:(a,b)=>b.g-a.g;
  const now=list.filter(x=>x.it.ob<=L).sort(sorter),later=list.filter(x=>x.it.ob>L).sort((a,b)=>a.it.ob-b.it.ob||b.g-a.g);
  let h='<div class="sh" data-swslot="1"><h2>'+SLOT_KO[slot]+'</h2>'+slotNav(c,slot)+'<button class="x" data-a="close">✕</button></div>';
  h+='<div class="card hl"><div class="row">'+itIcon(cur)+'<span class="m"><span class="sub">지금 착용</span><span class="nm">'+(cur?itName(cur):'<span class="mute">비어 있음</span>')+'</span>'+(cur?'<span class="sub">'+itMeta(cur)+'</span>'+statLine(cur):'')+'</span>'+(cur?'<button class="btn sm ghost" data-a="unequip" data-k="'+slot+'">빼기</button>':'')+'</div></div>';
  h+='<div class="srch"><input class="inp" placeholder="이름으로 찾기 (지금 끼고 있는 장비 넣기)" value="'+esc(ui.isrch)+'" data-c="isrch"></div>';
  h+='<div id="isres">';h+='<div class="chips">'+[['lv','레벨 높은 순'],['g','좋아지는 순']].map(f=>'<button class="chip'+(srt===f[0]?' on':'')+'" data-a="gsort" data-k="'+f[0]+'">'+f[1]+'</button>').join('')+'</div>';
  const row=x=>{const it=x.it;const lock=it.ob>L;return '<div class="row'+(lock?'" style="opacity:.55':'')+'">'+itIcon(it)+'<span class="m"><span class="nm">'+itName(it)+(it.id===(cur&&cur.id)?' <span class="tag gd">착용 중</span>':'')+'</span><span class="sub">'+itMeta(it)+(it.ob>it.lv?' · '+it.ob+'레벨쯤 얻음':'')+'</span>'+itStats(it,c)+dif2(it,cur,c)+'<span class="sub">'+esc(srcTxt(it,2))+'</span></span><span class="r">'+gainTag(x.g,base(it),!cur)+'<br>'+infoBtn(it)+(uqClash(c,it.id,slot)?' <small class="mute">다른 칸 템과 같은 고유 장착이라 같이 못 껴요</small>':' <button class="btn sm" style="margin-top:6px" data-a="equip" data-k="'+slot+'" data-id="'+it.id+'">착용</button>')+'</span></div>'};
  h+='<h3>지금 낄 수 있어요 ('+now.length+')</h3>'+(now.length?now.map(row).join(''):(q||!relicCands(c,L,ui.ifil||'ok').length?'<p class="note">'+(q?'찾는 장비가 없어요. 이 직업이 못 끼는 장비일 수 있어요.':'후보가 없어요.')+'</p>':''));
  if(!q)h+=relicBox(c,slot);
  if(q){const no=ITEMS.filter(it=>!usable(it,c)&&SLOTS.find(x=>x[0]===slot)[2].includes(it.sl)&&hit(it)).slice(0,12);if(no.length)h+='<h3>이 직업은 못 끼는 장비 ('+no.length+')</h3>'+no.map(it=>'<div class="row" style="opacity:.5">'+itIcon(it)+'<span class="m"><span class="nm">'+itName(it)+'</span><span class="sub">'+itMeta(it)+'</span></span><span class="r">'+infoBtn(it)+'</span></div>').join('')}
  /* 이름 찾기는 레벨 제한 없이 모으므로 범위 없는 제목 — 예전엔 55레벨 템도 「(레벨 21~23)」 아래에 나왔음 */if(later.length)h+='<h3>'+(q?'레벨 오르면 낄 수 있어요':'곧 낄 수 있어요 (레벨 '+(L+1)+'~'+Math.min(60,L+3)+')')+'</h3>'+later.map(row).join('');
  return h+'</div>'}

/* ===================== 퀘스트 ===================== */
/* ===== 빠른 레벨업: 지금 할 일 (거점별 받기·반납 묶음, 동선 순서) ===== */
function impOf(c,q,ctx){const B=[];const R=qRw(q.id);
  const its=[...(R.ch||[]),...(R.fx||[])].map(x=>IT.get(x[0])).filter(it=>it&&usable(it,c));
  if(its.some(it=>{const b=bestSlot(it,c);return b&&b.g>.01}))B.push(['gear','⭐ 내 장비']);
  const ch=chainOf(q.id);if(ch){const st=(ch.find(r=>r[6]===q.id)||[0])[0];if(st===1)B.push(['chain','🔗 연계 시작 ('+ch.length+'단계)'])}
  if(ctx.dq.has(q.id))B.push(['dg','🏰 던전']);
  if(R.xp&&ctx.xpHi&&R.xp>=ctx.xpHi)B.push(['xp','✨ 경험치 많음']);
  return B}
function hubOfXY(zone,xy,gv){return qHub(zone,{xy,gv:gv||'',gz:zone})}
/* 전문기술·야영 입문 퀘스트 (레벨업에 꼭 필요 없음 → 따로 묶음) */
const PROFZ=new Set(['야영','제작','대장기술','기계공학','낚시','가죽세공','요리','재봉술','응급치료','약초채집','연금술','마법부여','채광','무두질']);
const isProf=q=>/^(캠핑 입문|드넓은 야외)/.test(q.nm||q.n||'')||!!(QDB&&QDB.get(q.id)&&PROFZ.has(QDB.get(q.id).z));
function nowPlan(c,S){const fq=c.fq||{};const seen=new Set();const Q=S.q.filter(q=>{if(seen.has(q.nm))return false;seen.add(q.nm);return true});
  const dq=new Set();DGS.forEach(d=>d.q.forEach(x=>dq.add(x.id)));
  const xs=Q.map(q=>(RWD.get(q.id)||{}).xp||0).filter(Boolean).sort((a,b)=>a-b);const xpHi=xs.length>4?xs[Math.floor(xs.length*.8)]:0;
  const ctx={dq,xpHi};const H=new Map();let ord=0;
  const hub=(z,xy,gv)=>{const [n,i]=xy?hubOfXY(z,xy,gv):['필드·아이템에서 시작',99];const k=z+'|'+n;if(!H.has(k))H.set(k,{k,z,n,i,o:ord++,get:[],turn:[],same:0});return H.get(k)};
  for(const q of Q){const z=q.gz||q.sz;const d=QD.get(q.id)||{};const done=qd(c,z,q);
    const g=hub(z,q.xy||(d.g&&d.g[2])||'',q.gv);const it={q,z,done,imp:impOf(c,q,ctx),prof:isProf(q)};g.get.push(it);
    if(d.r&&d.r[0]&&!d.r[3]){const rn=npcKo(d,'r')||d.r[0];if(!d.r[2]){it.to=rn}else{const rz=d.r[1]||z;const r=hub(rz,d.r[2],rn);if(r!==g){r.turn.push(Object.assign({},it,{rv:rn,gh:g}));it.to=r.n+(r.z!==z?' ('+r.z+')':'')}else g.same++}}
    else g.same++}
  const main=new Set(S.z.split(' · '));
  const L=[...H.values()].filter(h=>h.get.length||h.turn.length).sort((a,b)=>(a.i>=97)-(b.i>=97)||(!main.has(a.z))-(!main.has(b.z))||a.o-b.o);
  /* 반납할 곳이 받는 곳보다 앞에 나오면, 받은 뒤에 「다시 들르기」로 옮김 */
  const RV=new Map();
  for(const h of L.slice()){const keep=[];for(const t of h.turn){const gi=L.indexOf(t.gh),ti=L.indexOf(h);if(gi>ti&&!h.k.endsWith('#다시')){const k=h.k+'#다시';let r=RV.get(k);if(!r){r={k,z:h.z,n:h.n,again:1,i:h.i,o:h.o,get:[],turn:[],same:0};RV.set(k,r);L.splice(gi+1,0,r)}else{const ri=L.indexOf(r);if(gi>ri){L.splice(ri,1);L.splice(L.indexOf(t.gh)+1,0,r)}}r.turn.push(t)}else keep.push(t)}h.turn=keep}
  /* 「북쪽」「동쪽」처럼 방향만 있는 이름 → 그 근처에서 퀘스트 주는 NPC 이름을 제목으로 */
  const DIR=/^(중앙|(북|남)?(동|서)?(북|남)?쪽?)( 끝| 해안| 길)?$/;
  for(const h of L){if(!DIR.test(h.n)||h.i>=97)continue;const cnt={};const xs=[];h.get.concat(h.turn).forEach(x=>{const d=QD.get(x.q.id)||{};const nm=h.get.includes(x)?(x.q.gv||npcKo(d,'g')):x.rv;if(nm&&!latin(nm)){const n1=nm.split('/')[0].trim();cnt[n1]=(cnt[n1]||0)+1}const p=xyOf(h.get.includes(x)?(x.q.xy||(d.g&&d.g[2])):(d.r&&d.r[2]));if(p)xs.push(p)});
    const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(top&&top[0]){h.npc=top[0];if(xs.length)h.xy=[Math.round(xs.reduce((n,p)=>n+p[0],0)/xs.length),Math.round(xs.reduce((n,p)=>n+p[1],0)/xs.length)]}}
  /* 「 근처 (36, 30)」처럼 NPC 이름이 빈 곳 → 퀘스트 자료에서 주는 사람 이름 */
  for(const h of L){if(!/^\s*근처/.test(h.n)||h.npc)continue;for(const x of h.get.concat(h.turn)){const X=QDB&&QDB.get(x.q.id);const d=QD.get(x.q.id)||{};const nm=(h.get.includes(x)?((X&&X.g&&X.g[0])||npcKo(d,'g')):x.rv)||'';if(nm&&!latin(nm)){h.npc=nm.split('/')[0].trim();break}}
    if(!h.npc){const m=h.n.match(/\((\d+), (\d+)\)$/);h.npc='이름 없는 곳';if(m)h.xy=[+m[1],+m[2]]}else{const m=h.n.match(/\((\d+), (\d+)\)$/);if(m)h.xy=[+m[1],+m[2]]}}
  /* 지도에 찍을 위치: 이름에 좌표가 없으면 그 마을 퀘스트 주는 곳 좌표 평균 */
  for(const h of L){if(h.xy||h.i>=97)continue;const m=h.n.match(/\((\d+), (\d+)\)$/);if(m){h.xy=[+m[1],+m[2]];continue}const xs=[];h.get.forEach(x=>{const d=QD.get(x.q.id)||{};const p=xyOf(x.q.xy||(d.g&&d.g[2]));if(p)xs.push(p)});h.turn.forEach(x=>{const d=QD.get(x.q.id)||{};const p=xyOf(d.r&&d.r[2]);if(p)xs.push(p)});
    if(xs.length){xs.sort((a,b)=>a[0]-b[0]);const md=xs[Math.floor(xs.length/2)];const near=xs.filter(p=>Math.hypot(p[0]-md[0],p[1]-md[1])<8);h.xy=[Math.round(near.reduce((n,p)=>n+p[0],0)/near.length),Math.round(near.reduce((n,p)=>n+p[1],0)/near.length)]}}
  return L.filter(h=>h.get.length||h.turn.length)}
const wa=w=>{const ch=(w||'').trim().slice(-1).charCodeAt(0);return ch>=0xAC00&&ch<=0xD7A3&&(ch-0xAC00)%28?'과':'와'};
function taskShort(q){const d=QD.get(q.id)||{};const T=tasksOf(d,q.obj||d.obj||((QDB&&QDB.get(q.id))||{}).o||'');if(!T.length)return '';const t=Object.assign({},T[0]);if(t.en)return '🎯 '+t.nm+(T.length>1?' 외 '+(T.length-1)+'개':'');
  if(t.type==='대화'||/이야기하면 끝/.test(t.nm)){const nm=d.r&&d.r[0]?npcKo(d,'r'):'';return '💬 '+(nm?nm+wa(nm)+' 대화':'대화하기')}
  if(latin(t.nm)){const X=QDB&&QDB.get(q.id);const k=X&&X.t&&X.t.find(x=>x[1]&&!latin(x[1]));if(k)t.nm=k[1]}
  return (T_IC[t.type]||'•')+' '+t.nm+(t.cnt?' '+t.cnt+(t.type==='처치'?'마리':'개'):'')+' '+(T_KO[t.type]||'')+(T.length>1?' 외 '+(T.length-1)+'개':'')}
/* 「끝내면 다음 퀘스트가 N개 더 이어져요」 누르면 이어지는 퀘스트를 그 자리에서 펼침/접음 */
function nchain(c,id,more){ui.nch=ui.nch||{};const open=!!ui.nch[id];
  let h='<button class="nchb'+(open?' on':'')+'" data-a="nch" data-k="'+id+'">'+qico('chain')+' 끝내면 다음 퀘스트가 '+more+'개 더 이어져요 <span class="cv">'+(open?'⌃':'⌄')+'</span></button>';
  if(!open)return h;
  const ids=(typeof treeIds==='function'&&QDB&&QDB.get(id)?treeIds(id).slice(1):[]).filter(x=>QDB.get(x)&&qdbOk(c,QDB.get(x)));
  if(!ids.length)return h+'<p class="mute nchl">이어지는 퀘스트 자료를 불러오는 중이에요</p>';
  const cr=chainOf(id);const base=cr?Math.max(1,cr.findIndex(r=>r[6]===id)+1):1;
  const lvOf=x=>QDB.get(x).lv;const kidsOf=x=>(QKIDS[x]||[]).filter(k=>ids.includes(k));
  h+='<ol class="nchl">'+ids.map((x,i)=>{const o=QDB.get(x);const d=mqDone(c,o);const g=o.g||[];const br=kidsOf(QPAR[x]!=null?QPAR[x]:-1).length>1;
    return '<li class="'+(d?'fin':'')+'"><button data-a="qopen" data-k="'+x+'"><span class="sn">'+(base+i+1)+'</span><span class="t"><b>'+esc(o.n)+'</b><span>'+(g[0]?esc(g[0])+(g[1]?' · '+esc(g[1]):''):'')+(br?' · 갈래':'')+'</span></span><span class="qlv '+lvCls(lvOf(x),c.lv)+'">'+(lvOf(x)||'?')+'</span>'+(d?'<em>✓</em>':'')+'</button></li>'}).join('')+'</ol>';
  return h}
/* 클래식 레벨별 다음 레벨까지 경험치 (포에버도 거의 같다고 보고 '약'으로 표시) */
/* 애드온에서 가져온 경험치 (그 레벨일 때만 유효) */
const goldTxt=cp=>{cp=Math.max(0,Math.floor(cp||0));const g=Math.floor(cp/10000),sv=Math.floor(cp%10000/100),cu=cp%100;return (g?'<b class="gg">'+g+'</b>골드 ':'')+(g||sv?'<b class="gs">'+sv+'</b>실버 ':'')+(g?'':'<b class="gc">'+cu+'</b>코퍼')};
/* ===== 💰 경매장 시세 =====
   GitHub 작업(.github/workflows/ah.yml · tools/ah-sync.mjs)이 1시간마다 블리자드 개발자 API에서 포에버 경매장을 받아 ah-data 가지에 올림
   (전투정보실 불러오기와 같은 방식, 키는 GitHub Secrets에만): index.json = 경매장 목록 {t, h:[{k 연결서버-경매장, f a·n·h, rl 서버 이름들, n 매물, ni 아이템, t}]}
   h-<k>.txt = 아이템마다 「번호:매물 개수:값,값,…」(36진수, 「|」로 이음) · 값 = 싼 것부터 1·5·20·50·100·200·500·1000번째 한 개 값(코퍼)
   앱은 내 캐릭터들 서버의 얼라이언스 경매장만 받아 이 기기에 둠(wowf_ahsv) · 연동으로 안 보내도 기기마다 같은 자료를 받음 */
const AH_URL='https://raw.githubusercontent.com/Misfits980/WOWF-helper-/ah-data/';
const AH_K=[1,5,20,50,100,200,500,1000],AH_OLD=6*36e5;
let AHS=(()=>{try{const v=JSON.parse(localStorage.getItem(LSK('wowf_ahsv'))||'null');return v&&typeof v==='object'&&v.hs?v:{idx:null,hs:{}}}catch(e){return {idx:null,hs:{}}}})();
let AH_AT=0,AH_BUSY=false,AH_ERR=0;
const ahSave=()=>{try{localStorage.setItem(LSK('wowf_ahsv'),JSON.stringify(AHS))}catch(e){}};
/* 캐릭터 서버 이름: 애드온으로 불러온 서버(c.realm) → 전투정보실 연결(kr/이름-서버) */
const ahRealm=c=>{if(!c)return '';if(c.realm)return c.realm;const a=String(c.arm||'').split('/')[1]||'';const i=a.indexOf('-');return i>0?a.slice(i+1):''};
/* 이 캐릭터가 볼 경매장: 직접 고른 것(c.ahH) → 서버 이름이 맞는 얼라이언스 경매장 → 얼라이언스 경매장이 하나뿐이면 그것 */
function ahHouse(c){const I=AHS.idx;if(!I||!Array.isArray(I.h)||!I.h.length)return null;
  if(c&&c.ahH){const x=I.h.find(h=>h.k===c.ahH);if(x)return x}
  const A=I.h.filter(h=>h.f==='a'),rl=nkey(ahRealm(c));
  if(rl){const x=A.find(h=>(h.rl||[]).some(n=>nkey(n)===rl));if(x)return x}
  return A.length===1?A[0]:null}
/* 시세 받기: 앱 열 때 · 30분마다 · 다시 볼 때(10분 넘었으면) · 경매장을 고를 때 */
async function ahFetch(force){if(AH_BUSY||(!force&&Date.now()-AH_AT<10*60e3))return;AH_BUSY=true;AH_AT=Date.now();let ch=false;
  try{const r=await fetch(AH_URL+'index.json?t='+Math.floor(Date.now()/6e5),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const I=await r.json();if(!I||!Array.isArray(I.h))throw new Error('index');
    if(!AHS.idx||AHS.idx.t!==I.t)ch=true;AHS.idx=I;
    const want=new Set();DB.list.forEach(x=>{const H=ahHouse(x);if(H)want.add(H.k)});
    for(const k of want){const H=I.h.find(h=>h.k===k);const B=AHS.hs[k];if(!H||(B&&B.t===H.t))continue;
      const r2=await fetch(AH_URL+'h-'+k+'.txt?t='+H.t);if(!r2.ok)continue;const s=(await r2.text()).trim();if(!s)continue;AHS.hs[k]={t:H.t,s};ch=true}
    Object.keys(AHS.hs).forEach(k=>{if(!want.has(k))delete AHS.hs[k]});AH_ERR=0;ahSave()}
  catch(e){/* 처음 실패로 바뀔 때 한 번 다시 그림 — 예전엔 「받는 중…」에 멈춰 있었음 */if(!AH_ERR)ch=true;AH_ERR=Date.now()}finally{AH_BUSY=false}
  if(ch)rerender(true);return ch}
const AHC=new Map();/* 경매장 → {t, M: Map(아이템 번호 → {q 매물 개수, p 값들})} */
function ahMap(k){const B=AHS.hs[k];const C=AHC.get(k);if(C&&B&&C.t===B.t)return C.M;const M=new Map();
  if(B&&B.s)B.s.split('|').forEach(x=>{const a=x.split(':');if(a.length<3)return;const id=parseInt(a[0],36);if(!id)return;const pv=a[2].split(',').map(v=>parseInt(v,36)||0).filter(v=>v>0);if(pv.length)M.set(id,{q:parseInt(a[1],36)||0,p:pv})});
  AHC.set(k,{t:B&&B.t,M});return M}
/* 이 캐릭터의 경매장과 받은 시세 · 아직 없으면 null(받기 시작) */
function ahPick(c){const H=ahHouse(c);if(!H){if(!AHS.idx)ahFetch();return null}const B=AHS.hs[H.k];if(!B||!B.s){ahFetch(!AH_ERR);return null}return {k:H.k,H,e:{t:B.t,nt:H.f==='n',ni:H.ni}}}
/* 아이템 하나 시세: {q 매물 개수, p 값들, u 최저가, t 시각, nt 중립} · 시세가 없으면 null · 시세는 있는데 매물이 없으면 {none:true,t} */
function ahGet(c,id){const P=ahPick(c);if(!P||!id)return null;const x=ahMap(P.k).get(+id);return x?{q:x.q,p:x.p,u:x.p[0],t:P.e.t,nt:P.e.nt}:{none:true,t:P.e.t,nt:P.e.nt}}
const ahHName=h=>(h.rl&&h.rl.length?h.rl.slice(0,3).join('·')+(h.rl.length>3?' 외 '+(h.rl.length-3):''):'서버 '+h.k.split('-')[0])+(h.f==='n'?' 중립':'');
/* n개 사는 값(어림): 싼 것부터 차례로 산다고 보고, 기준점(1·5·20…번째) 사이는 양 끝 값의 가운데 · 매물이 모자라면 short */
function ahCost(x,n){if(!x||x.none||!(n>0))return null;const m=Math.min(n,x.q);let cost=0,prev=0;
  for(let i=0;i<x.p.length&&prev<m;i++){const hi=Math.min(AH_K[i],m);if(hi>prev){cost+=(hi-prev)*(i?(x.p[i-1]+x.p[i])/2:x.p[0]);prev=hi}}
  if(prev<m)cost+=(m-prev)*x.p[x.p.length-1];return {cost:Math.round(cost),got:m,short:Math.max(0,n-x.q)}}
/* 가방 정리: 상점보다 경매장이 꽤 비싼지(수수료 5% 빼고 1.5배 넘고 10실버 넘게 차이) · 그러면 시세 */
function bagAhBetter(c,x){const A=ahGet(c,x.id);if(!A||A.none)return null;const net=A.u*.95,v=(x.I&&x.I.sell)||0;return net>=v*1.5&&net-v>=1000?A:null}
/* 💰 장인의 계약서 견적 (QA 시트 11번): 계약서(시작 아이템)와 완제품을 가방·퀘스트창과 맞춰 보고 모자란 것만 경매장 시세로.
   완제품은 사는 값, 제작법 자료(rcp.json)가 있으면 재료 값도 · 몇 개 내는지는 퀘스트창 진행도(게임)에서만 알 수 있음(자료에 개수가 없음) */
let BAGN=null;
function bagByName(nm){if(!BAGDB||!nm)return [];if(!BAGN||BAGN.db!==BAGDB){const M=new Map();BAGDB.forEach((v,id)=>{const a=M.get(v.nm);if(a)a.push(id);else M.set(v.nm,[id])});BAGN={db:BAGDB,M}}return BAGN.M.get(nm)||[]}
function writQuote(c,X){if(!BAGDB){bagDbLoad();return '<div class="ahq"><h5>견적</h5><p class="note">아이템 자료를 불러오는 중…</p></div>'}
  if(!RCP)rcpLoad();
  const cnt=id=>((c.bag||{})[id]||0)+((c.bank||{})[id]||0);const T=X.t||[];
  const wn=X.g&&X.g[3]==='item'&&X.g[0]?X.g[0]:X.n;const wIds=bagByName(wn);const inLog=((c.ql||{})[X.id]||0)>=1;const wBag=wIds.some(i=>cnt(i)>0);
  const pi=T.findIndex(t=>t[0]==='수집'&&t[1]&&t[1]!==wn&&!/^Craftsman/i.test(t[1]));const pn=pi>=0?T[pi][1]:'';
  const pIds=bagByName(pn);const pid=pIds.find(i=>{const A=ahGet(c,i);return A&&!A.none})||pIds[0]||0;
  const O=inLog?qObjs(c,{id:X.id}):[];const og=pi>=0&&O[pi]&&O[pi][3]?O[pi]:null;/* 게임 진행도 [이름, 지금, 목표, 게임] */
  const need=og&&og[2]?og[2]:0,have=Math.max(og?og[1]:0,pid?cnt(pid):0);const buyN=need?Math.max(0,need-have):1;
  const wA=!inLog&&!wBag&&wIds[0]?ahGet(c,wIds[0]):null;const wC=wA&&!wA.none?wA.u:0;
  const pA=pid?ahGet(c,pid):null;const pC=pA&&!pA.none&&buyN?ahCost(pA,buyN):null;
  /* 제작법이 있으면 재료 값: 재료마다 (1개 재료 수 × 만들 개수 − 가진 것)을 경매장 시세로 · 상인·시세 없는 재료는 따로 셈 */
  const rc=RCP&&RCP.r&&pid?RCP.r[String(pid)]:null;let mC=null,mMiss=0;
  if(rc&&buyN){mC=0;let mN=0;(rc.r||[]).forEach(([mid,q])=>{const n=Math.max(0,q*buyN-cnt(mid));if(!n)return;const A=ahGet(c,mid);const C=A&&!A.none?ahCost(A,n):null;if(C&&!C.short){mC+=C.cost;mN++}else mMiss++});/* 모자란 재료 값을 하나도 모르면 재료 값 줄을 안 보임 — 예전엔 「재료 약 0코퍼」 */if(mMiss&&!mN)mC=null}
  let h='<div class="ahq"><h5>견적 · 경매장 시세</h5>'+ahNote(c);
  h+='<p><b>계약서</b> '+(inLog?'퀘스트창에 있어요 (계약서를 갖고 있어요)':wBag?'가방에 있어요 · 쓰면 퀘스트가 시작돼요':wA&&!wA.none?'경매장 최저 '+ahG(wC):wA&&wA.none?'경매장에 매물이 없었어요':ahPick(c)?'경매장 자료에 없어요':'시세가 없어요')+'</p>';
  if(pn)h+='<p><b>완제품</b> 「'+esc(pn)+'」 '+(need?need+'개 · 가진 것 '+Math.min(have,need)+'개':'<small>몇 개 내는지는 퀘스트를 받으면 게임 진행도로 나와요 · 아래는 1개 값</small>')+'</p>'
    +(buyN?'<p class="ahl">'+(pC?'사면 약 <b>'+ahG(pC.cost)+'</b>'+(pC.short?' · 매물이 '+pC.got+'개뿐':''):pA&&pA.none?'경매장에 매물이 없었어요':pid&&ahPick(c)?'경매장 자료에 없어요':'')+(mC!=null?(pC||pA?' · ':'')+'만들면 재료 약 <b>'+ahG(mC)+'</b>'+(mMiss?' <small>(시세 없는 재료 '+mMiss+'가지 빼고)</small>':''):'')+'</p>':'<p class="ahl ok">완제품이 다 있어요</p>');
  /* 합계: 계약서(없을 때) + 완제품(사는 값과 재료 값 중 싼 쪽) · 모르는 부분은 빼고 그렇다고 적음 */
  if(ahPick(c)){const wk=inLog||wBag?0:wC||null;const best=[pC&&!pC.short?pC.cost:null,mC!=null&&!mMiss?mC:null].filter(v=>v!=null);const pk=!buyN?0:best.length?Math.min(...best):null;
    const miss=[wk==null?'계약서':'',pk==null&&pn?'완제품':''].filter(Boolean);
    if(wk!=null||pk!=null)h+='<p class="ahtot">모자란 것 다 구하면 약 <b>'+ahG((wk||0)+(pk||0))+'</b>'+(miss.length?' <small>('+miss.join('·')+' 값은 몰라서 빼고)</small>':'')+(pn&&!need&&buyN?' <small>· 완제품 1개 기준</small>':'')+'</p>'}
  return h+'</div>'}
const ahG=cp=>{cp=Math.max(0,Math.round(cp||0));const g=Math.floor(cp/10000),sv=Math.floor(cp%10000/100),cu=cp%100;const P=[];if(g)P.push('<b class="gg">'+g.toLocaleString()+'</b>골드');if(sv&&g<100)P.push('<b class="gs">'+sv+'</b>실버');if(!g&&(cu||!P.length))P.push('<b class="gc">'+cu+'</b>코퍼');return '<span class="ahp">'+P.join(' ')+'</span>'};
const ahAge=t=>{const h=(Date.now()-t)/36e5;return h<1?Math.max(1,Math.round(h*60))+'분 전':h<48?Math.round(h)+'시간 전':Math.round(h/24)+'일 전'};
/* 시세 상태 한 줄(장보기·견적 위): 어느 경매장 · 몇 분 전 · 못 받았으면 그렇다고 · 서버를 모르면 고르기 */
function ahNote(c){const I=AHS.idx,H=ahHouse(c),P=H&&ahPick(c);const ic='<span class="ahi"></span>';
  if(!I)return '<p class="ahn none">'+ic+'<span>'+(AH_ERR?'경매장 시세를 아직 받지 못했어요 · 잠시 뒤 다시 받아요':'경매장 시세를 받는 중…')+'</span></p>';
  const A=(I.h||[]).filter(h=>h.f==='a');
  if(!H||ui.ahPk)return '<div class="ahn pick">'+ic+'<span>어느 서버 경매장 시세를 볼까요?'+(!H&&ahRealm(c)?' <small>(「'+esc(ahRealm(c))+'」 서버를 목록에서 못 찾았어요)</small>':'')+'<span class="ahhs">'+A.map(h=>'<button class="chip'+(H&&H.k===h.k?' on':'')+'" data-a="ahh" data-k="'+esc(h.k)+'">'+esc(ahHName(h))+'</button>').join('')+'</span></span></div>';
  if(!P)return '<p class="ahn none">'+ic+'<span>'+esc(ahHName(H))+' 경매장 시세를 받는 중…</span></p>';
  const old=Date.now()-P.e.t>AH_OLD;
  return '<p class="ahn'+(old?' old':'')+'">'+ic+'<span>경매장 시세 · '+esc(ahHName(H))+' · '+ahAge(P.e.t)+(old?' · 늦어지고 있어요':'')+(A.length>1?' <button class="lnk" data-a="ahh" data-k="">바꾸기</button>':'')+'</span></p>'}
/* 사냥 기록 값 검사: 애드온 v3.8.0 이하는 게임에 다 들어오기 전에 끝난 접속(로딩 중 끊김 등)을 1970년부터 센 시간으로 남겼음
   → 이번 접속이 3일을 넘으면 버리고, 최근 접속 합만 이상하면 이번 접속 값만 씀 */
const SESS_MAX=3*86400;
function sessFix(s){const ok=v=>Number.isFinite(v)&&v>=0;if(!s||!ok(s.secs)||!ok(s.xp)||s.secs>SESS_MAX)return null;
  return ok(s.hs)&&ok(s.hx)&&s.hs>=s.secs&&s.hs<=5*SESS_MAX&&s.hx>=s.xp?s:Object.assign({},s,{hx:s.xp,hs:s.secs})}
const xpRate=c=>{const s=sessFix(c.sess);return s&&s.hs>=600?s.hx/s.hs*3600:0};
/* 평판 단계 이름은 게임 한글판 그대로(툴팁 「약간 우호적 평판 필요」·퀘스트 「확고한 동맹 이상의 평판」) — 예전엔 5 우호적 · 6 존경 · 7 매우 존경이라 게임 글과 한 단계씩 어긋나 보였음 */
const REP_ST=[[1,'적대',-42000,-6000],[2,'적대적',-6000,-3000],[3,'약간 적대적',-3000,0],[4,'중립',0,3000],[5,'약간 우호적',3000,9000],[6,'우호적',9000,21000],[7,'매우 우호적',21000,42000],[8,'확고한 동맹',42000,42999]];
const myXp=c=>c.xp&&c.xp.lv===c.lv&&c.xp.max>0?c.xp:null;
/* 애드온에서 가져온 퀘스트 목표 진행도 */
const qpHtml=(c,id)=>{const P=(c.qp||{})[id];if(!P||!P.length||!(c.ql||{})[id])return '';return '<span class="qpg'+(P.every(o=>o[0]>=o[1])?' ok':'')+'">'+P.map(o=>o[0]+'/'+o[1]).join(' · ')+'</span>'};
const XPT=[0,400,900,1400,2100,2800,3600,4500,5400,6500,7600,8800,10100,11400,12900,14400,16000,17700,19400,21300,23200,25200,27300,29400,31700,34000,36400,38900,41400,44300,47400,50800,54500,58600,62800,67100,71600,76100,80800,85700,90700,95800,101000,106300,111800,117500,123200,129100,135100,141200,147500,153900,160400,167100,173900,180800,187900,195000,202300,209800];
const qxpAt=(q,L)=>{const x=(RWD.get(q.id)||{}).xp||0;if(!x)return 0;const d=L-(q.lv||L);return Math.round(x*(d<=5?1:d===6?.8:d===7?.6:d===8?.4:d===9?.2:.1))};
const xpPct=(xp,L)=>L>=60||!XPT[L]?0:Math.round(xp/XPT[L]*100);
function planStats(c,P){const QK=new Map();P.forEach(h=>h.get.concat(h.turn).forEach(x=>{if(x.prof)return;const k=x.q.id||x.z+'|'+x.q.nm;QK.set(k,(QK.get(k)||0)||x.done)}));return {all:QK.size,dn:[...QK.values()].filter(Boolean).length}}
function nowCard(c,S){let P=nowPlan(c,S);const PS=planStats(c,P);const all=PS.all,dn=PS.dn;
  const lk=x=>x.q.min>c.lv&&!x.prof;const isNew=x=>!x.done&&!x.prof&&c.lv>1&&x.q.min===c.lv;const left=H=>H.get.filter(x=>!x.done&&!lk(x)&&!x.prof).length+H.turn.filter(x=>!x.done&&!x.prof).length;
  const firstOpen=(P.filter(H=>!ui.rz||(ui.rz==='*'?!S.z.split(' · ').includes(H.z):H.z===ui.rz)).find(H=>left(H))||{}).k;ui.hopen=ui.hopen||{};
  const used=new Set();
  const zs0=S.z.split(' · ');let h='<div class="card now nwr"><div class="nh nh2"><span class="zics">'+zs0.slice(0,3).map(z=>'<span class="ic" style="background-image:url('+ICO(zIco(z))+')"></span>').join('')+'</span><div class="m"><small>지금 구간 '+S.a+'–'+S.b+'레벨</small><h3>'+esc(zs0[0])+'</h3><span class="mute">'+(()=>{const axp=(()=>{const seen=new Set();let n=0;P.forEach(H=>H.get.forEach(x=>{if(x.done||lk(x)||x.prof||seen.has(x.q.id))return;seen.add(x.q.id);n+=qxpAt(x.q,c.lv)}));return n})();const nwN=new Set(P.flatMap(H=>H.get.filter(isNew).map(x=>x.q.id||x.q.nm))).size;const av=new Set(P.flatMap(H=>H.get.filter(x=>!x.done&&!lk(x)&&!x.prof).concat(H.turn.filter(x=>!x.done&&!x.prof)).map(x=>x.q.id||x.q.nm))).size,lh=P.filter(H=>left(H)).length,lq=all-dn;return (c.lv>=60?'만렙이에요 · 남은 건 평판·장비·연계용 퀘스트 · ':'')+(av?'지금 할 수 있는 퀘스트 <b>'+av+'</b> · 들를 곳 '+lh+'곳'+(lq>av?' · 레벨 오르면 '+(lq-av)+'개 더':'')+(axp&&c.lv<60?(()=>{const xc=myXp(c);let L=c.lv,x=axp+(xc?xc.cur:0);while(L<60&&x>=XPT[L]){x-=XPT[L];L++}const f=L<60?x/XPT[L]:0;if(xc)return ' · 다 하면 약 <b>'+(L>=60?'60레벨':L+'레벨 '+Math.round(f*100)+'%')+'</b>까지';const g=(L-c.lv)+f;return ' · 다 하면 약 <b>'+(g>=1?g.toFixed(1)+'레벨':Math.round(g*100)+'%')+'</b> 오름'})():'')+(xpRate(c)&&myXp(c)?' · 이 속도면 다음 레벨까지 약 <b>'+Math.max(1,Math.round((myXp(c).max-myXp(c).cur)/xpRate(c)*60))+'분</b>':'')+(nwN?' · <span class="newq">🆕 '+c.lv+'레벨에 새로 열린 '+nwN+'개</span>':''):lq?'지금은 레벨이 모자라요 · '+lq+'개는 레벨을 올리면 열려요':'이 구간 퀘스트를 다 했어요')})()+'</span></div><div class="ring" style="--p:'+(all?Math.round(dn/all*100):0)+'"><b>'+dn+'</b><span>/'+all+'</span></div></div>';
  const zMain=z=>zs0.includes(z);const zOf=H=>zMain(H.z)?H.z:'*';
  const zl=[...new Set(P.map(zOf))].map(z=>[z,P.filter(H=>zOf(H)===z).reduce((n,H)=>n+left(H),0)]).filter(x=>x[1]).sort((a,b)=>(a[0]==='*')-(b[0]==='*')||zs0.indexOf(a[0])-zs0.indexOf(b[0]));
  if(ui.rz&&!zl.some(x=>x[0]===ui.rz))ui.rz=null;
  if(zl.length>1)h+='<div class="rzc"><button class="'+(ui.rz?'':'on')+'" data-a="rz" data-k="">전체</button>'+zl.map(x=>'<button class="'+(ui.rz===x[0]?'on':'')+'" data-a="rz" data-k="'+esc(x[0])+'">'+(x[0]==='*'?'⛵ 다른 지역 반납·심부름':'<span class="ic" style="background-image:url('+ICO(zIco(x[0]))+')"></span>'+esc(x[0]))+' <small>'+x[1]+'</small></button>').join('')+'</div>';
  P=ui.rz?P.filter(H=>zOf(H)===ui.rz):P;ui._hubs={};
  {let k=0;ui._rmp=[];P.forEach(H=>{if(!left(H)||H.i>=97)return;k++;const m=H.n.match(/^(.*?) \((\d+), (\d+)\)$/);const xy=H.xy||(m?[+m[2],+m[3]]:null);ui._rmp.push({k:H.k,n:k,z:H.z,xy,nm:H.npc?(H.npc==='이름 없는 곳'?H.npc:H.npc+' 근처'):m?m[1]:H.n})})}
  let n=0;
  const row=(x,turn)=>{const q=x.q;const lock=q.min>c.lv;x.imp.forEach(b=>{if(b[0]!=='chain')used.add(b[0])});
    const chn=x.imp.find(b=>b[0]==='chain');const more=chn?((chn[1].match(/\((\d+)단계\)/)||[])[1]-1):0;
    const ts=turn?'다른 곳에서 받은 퀘스트 · '+(x.rv||'')+'에게 반납':x.prof?(()=>{const o=((QDB&&QDB.get(q.id))||{}).o||'';const m=o.match(/^(.+?)(?: 근처)?에서 (.+?)[와과] 대화/);if(m)return '💬 '+m[2]+wa(m[2])+' 대화 · '+m[1];return o?'🎯 '+objClause(o):taskShort(q)})():taskShort(q);
    return '<div class="nr'+(x.done?' done':'')+(lock?' lock':'')+'"><label class="ck"><input type="checkbox" data-c="fq" data-id="'+(q.id||'')+'" data-k="'+esc(x.z+'|'+q.nm)+'"'+(x.done?' checked':'')+'></label>'
     +'<div class="nbw"><button class="nb" data-a="qopen" data-k="'+q.id+'"><span class="l1"><span class="qnm">'+esc(q.nm)+'</span>'+qpHtml(c,q.id)+(isNew(x)?'<span class="newq">🆕 새로 열림</span>':'')+x.imp.filter(b=>b[0]!=='chain').map(b=>qico(b[0],b[1])).join('')+(q.id>=10000?qico('fnew'):'')+'<span class="qlv '+lvCls(q.lv,c.lv)+'">'+q.lv+'</span></span>'
     +(ts||lock?'<span class="l2">'+(turn?QMK.r+' ':'')+(lock?'🔒 '+q.min+'레벨부터 · ':'')+esc(ts)+'</span>':'')+'</button>'+(more>0?nchain(c,q.id,more):'')+'</div></div>'};
  const LIM=ui.hall?99:3;let shown=0,hid=0;
  h+='<div class="steps">'+P.map(H=>{if(left(H)){if(shown>=LIM){hid++;return ''}shown++}else if(!ui.hall){return ''}const real=H.i<97;const L=left(H);if(real&&L)n++;const todo=H.get.filter(x=>!x.done).sort((a,b)=>a.q.lv-b.q.lv),turn=H.turn.filter(x=>!x.done),done=H.get.filter(x=>x.done);
    const open=ui.hopen[H.k]!=null?ui.hopen[H.k]:H.k===(ui.hfocus&&P.some(x=>x.k===ui.hfocus)?ui.hfocus:firstOpen);
    const prN=todo.filter(x=>x.prof);const lkN=todo.filter(lk);const lkOnly=!L&&lkN.length;const prOnly=!L&&!lkN.length&&prN.length;
    const nA=todo.length-lkN.length-prN.length;const hxp=xpPct(todo.filter(x=>!lk(x)&&!x.prof).reduce((n,x)=>n+qxpAt(x.q,c.lv),0),c.lv);const cnt=prOnly?'<span class="hp">🛠️ 전문기술 '+prN.length+'</span>':lkOnly?'<span class="hp">🔒 '+Math.min(...lkN.map(x=>x.q.min))+'레벨부터</span>':L?(nA?'<span class="hp g">받기 '+nA+'</span>':'')+(turn.length?'<span class="hp r">반납 '+turn.length+'</span>':'')+(todo.some(isNew)?'<span class="hp nw">🆕 '+todo.filter(isNew).length+'</span>':'')+(hxp>=5?'<span class="hp xp">경험치 '+hxp+'%</span>':''):'<span class="hp">완료</span>';
    ui._hubs[H.k]=todo.filter(x=>!lk(x)&&!x.prof).concat(turn.filter(x=>!x.prof)).map(x=>[x.z+'|'+x.q.nm,x.q.id]);const fid=(turn[0]||todo[0]||H.get[0]||{}).q;
    const pvn=turn.map(x=>x.q.nm).concat(todo.filter(x=>!lk(x)&&!x.prof).map(x=>x.q.nm),prN.length?['🛠️전문기술 '+prN.length+'개']:[],todo.filter(lk).map(x=>'🔒'+x.q.nm));const pv=(L||prN.length)&&!open?'<span class="pv">'+esc(pvn.slice(0,2).join(', '))+(pvn.length>2?' 외 '+(pvn.length-2):'')+'</span>':'';
    let b='<div class="st'+(L?'':lkOnly||prOnly?' lkh':' fin')+(open?' open':'')+'" data-hk="'+esc(H.k)+'"><button class="sh2" data-a="hub" data-k="'+esc(H.k)+'"><span class="no">'+(L?(real?n:'·'):lkOnly?'🔒':prOnly?'🛠️':'✓')+'</span><span class="hn">'+(()=>{const m=H.n.match(/^(.*?) \((\d+), (\d+)\)$/);const here=(H.again?'<i class="agn">다시 들르기</i>':'')+(H.k===firstOpen?'<i class="here">지금 여기</i>':'');if(H.npc)return '<b>'+esc(H.npc)+(H.npc==='이름 없는 곳'?'':' 근처')+here+'</b><span>'+esc(H.z)+(/근처/.test(H.n)?'':' '+esc(H.n))+(H.xy?' · '+H.xy[0]+', '+H.xy[1]:'')+'</span>'+pv;return m?'<b>'+esc(m[1])+here+'</b><span>'+esc(H.z)+' · '+m[2]+', '+m[3]+'</span>'+pv:'<b>'+esc(H.n)+here+'</b><span>'+esc(H.z)+'</span>'+pv})()+'</span><span class="hc">'+cnt+'</span><span class="cv">'+(open?'⌃':'⌄')+'</span></button>';
    if(open){const tA=todo.filter(x=>!lk(x)&&!x.prof);ui.hmore=ui.hmore||{};const all2=turn.map(x=>[x,1]).concat(tA.map(x=>[x,0]));const cap=ui.hmore[H.k]||all2.length<=10?99:8;
      b+='<div class="sb">'+all2.slice(0,cap).map(([x,t])=>row(x,t)).join('')+(all2.length>cap?'<button class="hmore" data-a="hmore" data-k="'+esc(H.k)+'">이 마을 퀘스트 '+(all2.length-cap)+'개 더 보기 ⌄</button>':'')+(lkN.length?(tA.length||turn.length?'<details class="lkd"><summary>🔒 레벨 오르면 여기서 '+lkN.length+'개 더 <small>'+Math.min(...lkN.map(x=>x.q.min))+'레벨부터</small></summary>'+lkN.map(x=>row(x,0)).join('')+'</details>':lkN.map(x=>row(x,0)).join('')):'')+(prN.length?(()=>{const my=c.profs||[];const pk=x=>{const m=x.q.nm.match(/: (.+)$/);return m?m[1]:''};const mine=x=>!my.length||!pk(x)||my.includes(pk(x));const show=prN.filter(mine).sort((a,b)=>a.q.nm.localeCompare(b.q.nm,'ko'));const hidN=prN.length-show.length;
        const names=[...new Set(prN.map(pk).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ko'));
        return '<details class="lkd prf"'+(ui.prfo&&ui.prfo[H.k]?' open':'')+' data-k="'+esc(H.k)+'"><summary>🛠️ '+(my.length?'내 전문기술 퀘스트 '+show.length+'개 <small>'+esc(my.join('·'))+(hidN?' · 다른 기술 '+hidN+'개 숨김':'')+'</small>':'전문기술·야영 퀘스트 '+prN.length+'개 <small>아래에서 내 기술을 고르면 그것만 보여요 · 레벨업 숫자엔 안 세요</small>')+'</summary>'
          +'<div class="mypf">'+names.map(n=>'<button class="'+(my.includes(n)?'on':'')+'" data-a="myprof" data-k="'+esc(n)+'">'+(my.includes(n)?'★ ':'')+esc(n)+'</button>').join('')+'</div>'+show.map(x=>row(x,0)).join('')+'</details>'})():'')+(L?'<div class="hft">'+(fid&&fid.id?'<button class="btn sm ghost" data-a="mmgo" data-k="'+fid.id+'">📍 지도에서 위치</button>':'')+'<button class="btn sm" data-a="hubok" data-k="'+esc(H.k)+'">✓ 여기 다 했어요</button></div>':'')+(done.length?'<div class="dn">끝낸 것 '+done.length+'개</div>'+done.map(x=>row(x,0)).join(''):'')+'</div>'}
    return b+'</div>'}).join('')+'</div>';
  const finN=P.filter(H=>!left(H)&&!H.get.some(x=>!x.done&&(lk(x)||x.prof))).length;
  if(hid||(!ui.hall&&finN))h+='<button class="btn ghost full sm more2" data-a="hall">'+(hid?'다음 마을 '+hid+'곳 더 보기':'')+(hid&&finN?' · ':'')+(finN?'끝낸 마을 '+finN+'곳':'')+'</button>';
  else if(ui.hall)h+='<button class="btn ghost full sm more2" data-a="hall">접기</button>';
  if(used.size)h+='<p class="legend">'+[...used].map(k=>qico(k)+' '+QIC_KO[k]).join(' · ')+'</p>';
  return h+'</div>'}
/* ===== 퀘스트 검색 ===== */
function qSearchHtml(c,q){const nq=q.replace(/\s+/g,'');if(nq.length<1)return '';
  if(!QDB){qdbLoad();return ldNote('qdb','퀘스트 자료를 불러오는 중…')}
  const L=c.lv;const hit=s=>(s||'').replace(/\s+/g,'').includes(nq);const R=[];
  for(const x of QDB.values()){if(!qdbOk(c,x))continue;const a=hit(x.n)||(x.na||[]).some(hit),b=x.g&&hit(x.g[0]),z=hit(x.z);if(!(a||b||z))continue;
    R.push({x,sc:(x.n.replace(/\s+/g,'').startsWith(nq)?0:a?1:b?2:3)*100+Math.abs((x.lv||L)-L)})}
  /* 퀘스트 번호(예: 947)로도 찾기 — 그 번호 퀘스트를 맨 앞에 (내 캐릭터가 받을 수 있는 것만, 이름 찾기와 같은 기준) */
  if(/^\d+$/.test(nq)){const x=QDB.get(+nq);if(x&&qdbOk(c,x)&&!R.some(r=>r.x===x))R.push({x,sc:-1})}
  R.sort((a,b)=>a.sc-b.sc);const n=R.length;
  /* 던전·장비도 같이 찾기 */
  const DH=DGS.filter(d=>hit(d.ko)||(d.en||'').toLowerCase().replace(/\s+/g,'').includes(nq.toLowerCase())).slice(0,5);
  const IH=nq.length<2?[]:ITEMS.filter(it=>hit(it.nm)).map(it=>({it,u:usable(it,c),b:usable(it,c)?bestSlot(it,c):null})).map(x=>Object.assign(x,{now:x.u&&(x.it.ob||x.it.lv)<=L+3})).sort((x,y)=>(y.now-x.now)||(y.u-x.u)||(((y.b||{}).g||0)-((x.b||{}).g||0))||(Math.abs(x.it.lv-L)-Math.abs(y.it.lv-L))).slice(0,8);
  let ex='';
  if(DH.length)ex+='<p class="mute sr">던전 '+DH.length+'개</p><div class="srl">'+DH.map(d=>{const S=dgState(c,d);return '<button class="srow" data-a="dgo" data-k="'+d.slug+'"><span class="qlv '+lvCls(d.fit||d.lo,L)+'">'+d.lo+'</span><span class="t"><b>🏰 '+esc(d.ko)+'</b><span>'+d.lo+'–'+d.hi+'레벨 · '+esc(d.loc||'')+(S.Q.length?' · 퀘스트 '+S.done.length+'/'+S.Q.length:'')+'</span></span></button>'}).join('')+'</div>';
  if(IH.length)ex+='<p class="mute sr">장비 '+IH.length+'개'+(IH.length>=8?' (나한테 맞는 순 8개)':'')+'</p><div class="srl">'+IH.map(({it,u,b})=>'<button class="srow" data-a="'+(b&&b.g>.01?'cmpq':'info')+'" data-k="'+(b&&b.g>.01?b.s+':'+it.id:it.id)+'"><span class="sric">'+itIcon(it)+'</span><span class="t"><b class="q'+it.q+'">'+esc(it.nm)+'</b><span>'+esc((SL_KO[it.sl]||'')+(it.lv<=1&&it.ob>1?' · '+it.ob+'레벨쯤 얻음':it.lv>0?' · Lv '+it.lv:'')+(u?'':' · 못 씀')+' · '+srcTxt(it,1))+'</span></span>'+(PVE?(v=>v?'<em class="gvt '+v.k+'">'+esc(v.t)+(v.k==='wear'&&b?' +'+Math.round(b.g):'')+'</em>':'')(gearVerdict(c,it)):b&&b.g>.01?'<em class="g">+'+Math.round(b.g)+'</em>':'')+'</button>').join('')+'</div>';
  const exD=DH.length?ex.slice(0,ex.indexOf('<p class="mute sr">장비')>=0?ex.indexOf('<p class="mute sr">장비'):ex.length):'';const exI=ex.slice(exD.length);const QN=IH.length?15:40;
  if(!n)return ex+(ex?'':'<p class="empty-st">"'+esc(q)+'"(으)로 찾은 퀘스트·던전·장비가 없어요.</p>');
  return exD+'<p class="mute sr">퀘스트 '+n+'개 찾음'+(n>QN?' · 가까운 레벨 '+QN+'개만':'')+'</p><div class="srl">'+R.slice(0,QN).map(({x})=>{const d=mqDone(c,x);
    return '<button class="srow'+(d?' done':'')+'" data-a="qopen" data-k="'+x.id+'"><span class="qlv '+lvCls(x.lv,L)+'">'+(x.lv||'?')+'</span><span class="t"><b>'+esc(x.n)+'</b><span>'+esc(x.z||'')+(x.g&&x.g[0]?' · '+esc(x.g[0]):'')+(x.m>L?' · 🔒'+mTxt(x):'')+'</span></span>'+(d?'<span class="ok">✓</span>':'')+'</button>'}).join('')+'</div>'+exI}
/* ===================== 📍 지도로 퀘스트 보기 (대륙 지도: wowf.io 지도 그림) ===================== */
/* 지역 좌표(%) → 대륙 지도 좌표: [a,b,c,d] → x=a+b·X, y=c+d·Y (wowf.io 지점으로 맞춘 값, 오차 1픽셀 안) */
const MAPZ={'그늘숲':[9543.8,12.96,7040.3,8.635],'타나리스':[2080.5,33.131,8515.3,22.092],'엘윈 숲':[9206.6,16.666,6186.9,11.112],'서부 몰락지대':[8495.7,16.808,6888,11.199],'붉은마루 산맥':[10750.7,10.426,6492.2,6.946],'모단 호수':[10900.9,13.242,4530,8.829],'황야의 땅':[10941.6,11.946,5203.3,7.952],'썬더 블러프':[1727.7,5.015,6104,3.34],'달의 숲':[2637.9,11.103,1620.1,7.383],'스톰윈드':[9117,8.338,6214.2,5.559],'가시덤불 골짜기':[8878.1,30.622,7736.9,20.421],'저습지':[10130.7,19.857,3407.1,13.229],'다르나서스':[565.3,5.089,781.4,3.39],'던 모로':[9078.9,23.643,4236.8,15.763],'서부 역병지대':[9743.5,20.65,760.3,13.757],'잊혀진 땅':[-55.9,21.58,5479.2,14.386],'아이언포지':[10286.4,3.8,4569.2,2.535],'텔드랏실':[144.8,24.444,16.9,16.289],'동부 내륙지':[10699.8,18.49,1672.2,12.313],'아라시 고원':[10359.9,17.28,2440,11.518],'힐스브래드 구릉지':[9432.3,15.352,2183.6,10.243],'알터랙 산맥':[9567.9,13.443,1656.5,8.951],'먼지진흙 습지대':[2444.4,25.196,6672,16.797],'어둠의 해안':[564.6,31.425,1696.1,20.958],'불모의 땅':[715.8,48.659,4921.8,32.438],'잿빛 골짜기':[1160.1,27.675,3452.8,18.454],'악령의 숲':[1187.9,27.602,2272,18.403],'여명의 설원':[2128.4,34.075,1600.1,22.719],'운고로 분화구':[1719.8,17.765,8560.3,11.836],'돌발톱 산맥':[418.8,23.426,4296.1,15.629],'페랄라스':[-636.2,33.36,6831.9,22.243],'버섯구름 봉우리':[2185.3,21.101,7599.4,14.089],'실리더스':[758,16.72,8556.2,11.146],'슬픔의 늪':[11011.1,11.008,6994.2,7.336],'저주받은 땅':[10538.7,16.104,7448.3,10.712],'멀고어':[786.9,29.517,5567.5,19.699],'오그리마':[3742.5,6.733,4604.4,4.492],'언더시티':[9523.9,4.622,1474.7,3.07],'아즈샤라':[3548.6,24.349,3132.2,16.226],'이글거리는 협곡':[10099.1,10.707,5304.2,7.137],'불타는 평원':[10072.6,14.051,5750.8,9.375],'티리스팔 숲':[8486.6,21.72,535.7,14.433],'동부 역병지대':[11026.6,20.657,604,13.763],'듀로타':[2921.6,25.31,4828.3,16.905],'은빛소나무 숲':[8287.4,20.169,1573.2,13.5],'셴드랄라스':[1004.4,9.84,6607.6,6.569],'강물터':[10852.1,23.271,5478.4,15.542],'죽음의 고개':[10343.8,12,7111.8,8]};
const ZALIAS={'먼지진흙 슾지대':'먼지진흙 습지대'};const zn=z=>ZALIAS[z]||z;const zEq=(a,b)=>!!a&&zn(a)===zn(b);
const ATL={ek:{n:'eastern-kingdoms',w:5120,h:9728,ko:'동부 왕국'},ka:{n:'kalimdor',w:6400,h:10240,ko:'칼림도어'}};
/* 지도 범위 더하기: 하이잘 산(wowf.io 지도 좌표로 맞춤), '동부 왕국' 전체 좌표 */
Object.assign(MAPZ,{'하이잘 산':[2418.4,16.68,2671,11.09],'동부 왕국':[8192,51.2,0,97.28]});
/* 던전·공격대 안 NPC는 지도에 못 찍으니 입구 자리로 (대략) */
const DGENT={'크롤도크 보루':['강물터','37.5,37.2'],'검은바위 나락':['불타는 평원','29.2,38.2'],'검은바위 첨탑':['불타는 평원','29.2,38.2'],'화산 심장부':['불타는 평원','29.2,38.2'],'검은날개 둥지':['불타는 평원','29.2,38.2'],
 '혈투의 전장':['페랄라스','59.0,44.8'],'줄구룹':['가시덤불 골짜기','53.9,17.6'],'놈리건':['던 모로','24.4,39.8'],'울다만':['황야의 땅','42.6,10.8'],'스트라솔름':['동부 역병지대','27.0,11.5'],'스트라솔룸':['동부 역병지대','27.0,11.5'],
 '스칼로맨스':['서부 역병지대','69.7,73.2'],'아탈학카르 신전':['슬픔의 늪','69.6,53.6'],'가시덩굴 구릉':['불모의 땅','49.0,93.9'],'가시덩굴 우리':['불모의 땅','42.3,89.9'],'죽음의 폐광':['서부 몰락지대','42.6,71.8'],
 '검은심연의 나락':['잿빛 골짜기','14.1,13.9'],'검은심연 나락':['잿빛 골짜기','14.1,13.9'],'마라우돈':['잊혀진 땅','29.1,62.6'],'줄파락':['타나리스','38.7,20.0'],'통곡의 동굴':['불모의 땅','46.0,36.5'],'로데론의 폐허':['티리스팔 숲','61.9,72.0'],
 '영주의 전당':['아이언포지','40.0,55.0'],'깊은굴 지하철':['아이언포지','76.6,51.2'],'오닉시아의 둥지':['먼지진흙 습지대','52.5,76.6'],'안퀴라즈':['실리더스','28.6,92.4'],'안퀴라즈 폐허':['실리더스','36.5,93.5'],"Temple of Ahn'Qiraj":['실리더스','28.6,92.4'],
 '낙스라마스':['동부 역병지대','39.9,25.8'],'그림자송곳니 성채':['은빛소나무 숲','44.8,67.8'],'스톰윈드 지하감옥':['스톰윈드','50.5,66.3']};
function toAtlas(zone,xy){const E=DGENT[zone];if(E&&!MAPZ[zone])return toAtlas(E[0],E[1]);const t=MAPZ[ZALIAS[zone]||zone];if(!t||!xy)return null;const p=String(xy).split(',').map(Number);if(p.length<2||isNaN(p[0]))return null;
  let x=t[0]+t[1]*p[0],y=t[2]+t[3]*p[1];const c=x>=8192?'ek':'ka';if(c==='ek')x-=8192;return {c,x,y}}
function amCanQ(c,q){const L=c.lv;const f=(ui.amf||{}).lv||'now';if(mqDone(c,q)||!qdbOk(c,q)||exOut(c,q))return false;if(f==='all')return (q.m||0)<=L+5;return (q.m||0)<=L&&q.lv>=L-5&&q.lv<=L+3}
const AMF0={g:1,r:0,rt:1,tr:0,fp:0,inn:0,my:1,dg:1,lv:'now'};
const amF=()=>Object.assign({},AMF0,ui.amf||{});
/* 지도 표식 아이콘 (SVG) */
const MKS={gate:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.5 21V11a7.5 7.5 0 0 1 15 0v10h-3.6v-9.2a3.9 3.9 0 0 0-7.8 0V21z"/><path fill="currentColor" d="M2.5 20.2h19v1.9h-19z"/><circle cx="12" cy="5.6" r="1.1" fill="currentColor"/></svg>',
 check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.6 4.6L19.5 7"/></svg>',
 swords:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M5 4.5l10.5 10.5M19 4.5L8.5 15"/><path d="M13 17.5l4.5-4.5M6.5 13l4.5 4.5"/><path d="M16.8 16.8l2.4 2.4M7.2 16.8l-2.4 2.4"/></svg>'};
const mk=(k,svg)=>'<span class="mk mk-'+k+'">'+svg+'</span>';
const AMIC={g:()=>QMK.g,r:()=>QMK.r,fp:()=>'🦅',inn:()=>'🏠',tr:()=>'<img class="qmk" src="img/ui-book.png" alt="교관">',ob:()=>'⚔️',mo:()=>mk('mo',MKS.swords),mr:()=>QMK.r,mrd:()=>QMK.r,dg:()=>mk('dg',MKS.gate),dgd:()=>mk('dgd',MKS.check)};
/* 지도에 찍을 점: 받는 곳(!)·반납(?)·교관(책)·비행(🦅)·여관(🏠) — 같은 NPC는 하나로 묶음 */
/* 던전 입구 (대략, 지도 핀용) */
const DGLOC={'hall-of-thanes':['아이언포지','40,55'],'ruins-of-lordaeron':['티리스팔 숲','61.9,72'],'wailing-caverns':['불모의 땅','46,36.5'],'deadmines':['서부 몰락지대','42.6,71.8'],'shadowfang-keep':['은빛소나무 숲','44.8,67.8'],
 'blackfathom-deeps':['잿빛 골짜기','14.1,13.9'],'stockade':['스톰윈드','50.5,66.3'],'whelgar-excavation':['저습지','38.5,48.5'],'city-of-dalaran':['알터랙 산맥','17.5,66'],'gnomeregan':['던 모로','24.4,39.8'],
 'razorfen-kraul':['불모의 땅','42.3,89.9'],'sm-graveyard':['티리스팔 숲','82.6,33.8'],'sm-library':['티리스팔 숲','82.6,33.8'],'sm-armory':['티리스팔 숲','82.6,33.8'],'sm-cathedral':['티리스팔 숲','82.6,33.8'],
 'razorfen-downs':['불모의 땅','49,93.9'],'uldaman':['황야의 땅','42.6,10.8'],'zul-farrak':['타나리스','38.7,20'],'maraudon':['잊혀진 땅','29.1,62.6'],'temple-of-atal-hakkar':['슬픔의 늪','69.6,53.6'],
 'blackrock-depths':['불타는 평원','29.2,38.2'],'lower-blackrock-spire':['불타는 평원','29.2,38.2'],'upper-blackrock-spire':['불타는 평원','29.2,38.2'],'dire-maul-east':['페랄라스','59,44.8'],'dire-maul-north':['페랄라스','59,44.8'],'dire-maul-west':['페랄라스','59,44.8'],
 'scholomance':['서부 역병지대','69.7,73.2'],'stratholme-live':['동부 역병지대','27,11.5'],'stratholme-dead':['동부 역병지대','43.7,19.4'],'drowned-city':['가시덤불 골짜기','21,28'],'alcaz-prison':['먼지진흙 습지대','75.5,13.7'],
 'blackmaw-hold':['아즈샤라','38.7,33.4'],'shapers-terrace':['운고로 분화구','48.1,6.1'],'kroldok-stronghold':['강물터','37.5,37.2']};
/* NPC가 던전 안에 있으면(지역 이름이 던전) 지도에는 던전 입구로 */
/* 던전 이름은 게임 「파티 찾기」 이름(가라앉은 사원 등), 퀘스트 자료의 지역 이름은 예전 이름(아탈학카르 신전·스트라솔름)일 수 있어 둘 다 봄 */
function dgOfZone(z){if(!z)return null;const n=String(z).replace(/\s/g,'');const k=x=>x.replace(/\s/g,'');return DGS.find(d=>k(d.ko)===n||(d.old?[d.old]:[d.ko]).some(x=>k(x)===n||k(x.split(/[:：]/)[0])===n))||null}
function toAtlasDg(zone,xy){if(DGENT[zone]&&!MAPZ[zone]){const e=toAtlas(zone,'50,50');return e?Object.assign(e,{dgIn:zone}):null}const a=toAtlas(zone,xy);if(a)return a;const d=dgOfZone(zone);const L=d&&DGLOC[d.slug];if(!L)return null;const b=toAtlas(L[0],L[1]);return b?Object.assign(b,{dgIn:d.ko}):null}
const dqIsDone=(c,q)=>!!((c.dq||{})[q.id]||(c.mq||{})[q.id]);
/* 입구 하나에 여러 날개(붉은십자군·검은바위·혈투·스트라솔름) → 핀 하나로 */
const dgGroupName=ds=>{if(ds.length<2)return ds[0].ko;const a=ds.map(d=>d.ko.split(/[:：(（]/)[0].trim());return a.every(x=>x===a[0])?a[0]:ds[0].ko.replace(/\s*(하층|상층|동쪽|서쪽|북쪽)$/,'')}
/* 던전 한눈 상태: 내 퀘스트(퀘스트창)·남은 던전 퀘스트·얻을 장비 */
/* 던전 퀘스트 중 내 직업이 할 수 있는 것만 (호드 전용 제외) */
const dqOf=(c,d)=>d.q.filter(q=>q.side!=='horde'&&(!q.cls||(q.cls&(CLS_BIT[c.cls]||0))));
function dgState(c,d){/* 더는 못 받는 퀘스트(「이 중 하나만」 짝을 다른 던전에서 함·길잡이)는 남은 수에서 뺌 — 예전엔 영영 「다 했어요」가 안 됐음 */const Q=dqOf(c,d).filter(q=>{if(dqIsDone(c,q)||(c.ql||{})[q.id]||!qGone(c,+q.id))return true;/* 전문기술 숙련도만 모자란 건 나중에 받을 수 있어 남김 */const X=QDB&&QDB.get(+q.id);return !!(X&&skOut(c,X)&&!exOut(c,Object.assign({},X,{sk:null})))});/* 퀘스트창에 있는 건 남김(던전 끝 정리 체크 목록) */const done=Q.filter(q=>dqIsDone(c,q));const inLog=Q.filter(q=>(c.ql||{})[q.id]&&!dqIsDone(c,q));
  const ups=dgUps(c,d).filter(x=>!ownedOf(c,x.it.id)).sort((a,b)=>b.b.g-a.b.g);return {Q,done,inLog,left:Q.filter(q=>!dqIsDone(c,q)),ups,all:Q.length>0&&done.length===Q.length}}
function amPoints(c){const F=amF();const P=new Map();
  const add=(kind,zone,xy,nm,q)=>{const a=toAtlas(zone,xy);if(!a)return;const k=kind+'|'+a.c+'|'+Math.round(a.x/6)+'|'+Math.round(a.y/6);let o=P.get(k);if(!o){o={kind,zone,nm,c:a.c,x:a.x,y:a.y,qs:[]};P.set(k,o)}if(q)o.qs.push(q)};
  if(QDB)for(const q of QDB.values()){if(!amCanQ(c,q))continue;if(F.g&&q.g&&q.g[3]==='npc')add('g',q.g[1],q.g[2],q.g[0],q);if(F.r&&q.r&&q.r[1])add('r',q.r[1],q.r[2],q.r[0],q)}
  /* 내 퀘스트(퀘스트창): 할 일 자리 ⚔️ · 반납 ❓ (다 했으면 ✅) */
  if(F.my&&QDB)Object.keys(c.ql||{}).forEach(k=>{const q=QDB.get(+k);if(!q||mqDone(c,q))return;const FO=amFocus(+k);if(!FO)return;const pg=(c.qp||{})[k]||[];const rdy=(c.ql||{})[k]===2||(pg.length>0&&pg.every(o=>o[0]>=o[1]));
    FO.P.forEach(p=>{if(p.kind==='g'||(p.dg&&F.dg))return;const kind=p.kind==='r'?(rdy?'mrd':'mr'):(rdy?null:'mo');if(!kind)return;const kk=kind+'|'+p.c+'|'+Math.round(p.x/6)+'|'+Math.round(p.y/6);let o=P.get(kk);if(!o){o={kind,zone:p.zone||(p.kind==='r'&&q.r&&q.r[1])||q.z,nm:p.nm,mob:p.mob,c:p.c,x:p.x,y:p.y,qs:[]};P.set(kk,o)}if(!o.qs.includes(q))o.qs.push(q)})});
  /* 던전 입구: 다 했으면 ✅, 아니면 🏰 (같은 입구는 옆으로 조금씩) */
  if(F.dg)DGS.forEach(d=>{const E=DGLOC[d.slug];if(!E)return;const a=toAtlas(E[0],E[1]);if(!a)return;const k='dg|'+E[0]+'|'+E[1];let o=P.get(k);
    if(!o){o={kind:'dg',zone:E[0],nm:'',c:a.c,x:a.x,y:a.y,qs:[],ds:[]};P.set(k,o)}o.ds.push(d);o.d=o.ds[0];o.nm=dgGroupName(o.ds);o.kind=o.ds.every(x=>dgState(c,x).all)?'dgd':'dg'});
  if(WLD){if(F.fp)WLD.fp.forEach(f=>add('fp',f[1],f[2],f[0]));if(F.inn)WLD.inn.forEach(f=>add('inn',f[1],f[2],f[0]));if(F.tr)(WLD.tr[c.cls]||[]).forEach(f=>add('tr',f[1],f[2],f[0]))}
  return [...P.values()]}
/* 지금 할 일 동선: 마을 순서대로 번호 */
function amRoute(c){
  /* 레벨업 탭과 같은 순서: 레벨업 단계(recStages)에서 다음 곳 10군데. 같은 자리에서 이어지는 단계는 한 곳으로 묶음 */
  let DR=ui.amdgr&&DG[ui.amdgr]?dgOwnRoute(c,DG[ui.amdgr]):null;if(ui.amdgr&&!DR)ui.amdgr=null;
  if(!DR&&!ui._st){try{recView(c)}catch(e){}}const ST=DR||ui._st;
  if(ST&&ST.length){const out=[];let k=0;
    for(const s0 of ST){k++;if(!s0.xy)continue;const a=toAtlas(s0.zone,s0.xy[0]+','+s0.xy[1]);if(!a)continue;const L=out[out.length-1];
      if(L&&zEq(L.zone,s0.zone)&&Math.hypot(L.zx-s0.xy[0],L.zy-s0.xy[1])<2.5){L.S.push(s0);L.ks.push(k);continue}
      if(out.length>=(DR?40:10))break;out.push({kind:'hub',no:out.length+1,nm:s0.place,zone:s0.zone,zx:s0.xy[0],zy:s0.xy[1],c:a.c,x:a.x,y:a.y,S:[s0],ks:[k]})}
    return out}
  /* 레벨업 단계가 없으면 예전처럼 마을 순서 */
  const S=routeOf(c).find(S=>c.lv>=S.a&&c.lv<=S.b);if(!S)return [];const out=[];let n=0;
  for(const H of nowPlan(c,S)){const left=H.get.filter(x=>!x.done&&!x.prof&&x.q.min<=c.lv).length+H.turn.filter(x=>!x.done&&!x.prof).length;if(!left||H.i>=97)continue;n++;
    const m=H.n.match(/^(.*?) \((\d+), (\d+)\)$/);const xy=m?m[2]+','+m[3]:H.xy?H.xy.join(','):'';if(!xy)continue;const a=toAtlas(H.z,xy);if(!a)continue;const zp=xy.split(',').map(Number);out.push({kind:'hub',no:n,nm:H.npc?H.npc+' 근처':m?m[1]:H.n,zone:H.z,zx:zp[0],zy:zp[1],c:a.c,x:a.x,y:a.y,H})}
  return out}
/* 고른 퀘스트: 받는 곳 → 할 일 위치 → 반납 */
/* 아이템으로 시작하는 퀘스트: 「아이템 · ○○ 처치로 얻음」 */
const gItemNote=g=>g&&g[3]==='item'?(g[4]&&g[4]!==g[0]?' · '+g[4]+'에게서 얻음':' · 아이템을 주우면 시작'):'';
/* 지역 판별용 실제 지점들 (몹 위치 + 퀘스트 NPC) */
const BIGZ=/^(동부 왕국|칼림도어)$/;
/* 지역 이름 자리: 실제 지점들의 가운데(중앙값) — 상자 가운데는 바다일 때가 많아서 */
let _ZCT=null;function zoneCenters(){if(_ZCT)return _ZCT;const S=zoneSamples();if(!S)return null;const G={};S.forEach(p=>{(G[p[0]]=G[p[0]]||[]).push(p)});const med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1]};const R={};
  for(const z in G){const L=G[z];if(L.length<3)continue;R[z]={c:L[0][1],x:med(L.map(p=>p[2])),y:med(L.map(p=>p[3]))}}return _ZCT=R}let _ZS=null;function zoneSamples(){if(_ZS)return _ZS;if(!WLD||!QDB)return null;const S=[];const add=(z,xy)=>{z=zn(z);const t=MAPZ[z];if(!t||BIGZ.test(z))return;const a=toAtlas(z,xy);if(a)S.push([z,a.c,a.x,a.y])};
  for(const z in (WLD.mob||{}))for(const m of WLD.mob[z])add(z,m[4]+','+m[5]);for(const q of QDB.values()){if(q.g&&q.g[2]&&q.g[3]==='npc')add(q.g[1],q.g[2]);if(q.r&&q.r[2])add(q.r[1],q.r[2])}return _ZS=S}
/* 할 일 자리 찾기: 퀘스트 자료 좌표 → (없으면) 던전 퀘스트는 던전 입구 → 잡아야 할 몹이 사는 곳(world.json 몹 위치) */
let _DGQ=null;const dgOfQ=id=>(_DGQ||(_DGQ=new Map(DGS.flatMap(d=>d.q.map(q=>[q.id,d])))) ).get(id);
/* 「지역 (x, y)」 글. 자료가 대륙 지도 좌표(예: 검은바위 산 보들리 = 동부 왕국 48.9, 63.9)면 퀘스트 지역 이름을 앞에 */
function contPlace(z,xy){const a=xy?toAtlas(z,String(xy)):null;if(!a)return '';let best=null;for(const slug in DGLOC){const L=DGLOC[slug];const b=toAtlas(L[0],L[1]);if(!b||b.c!==a.c)continue;const d=Math.hypot(a.x-b.x,a.y-b.y);if(!best||d<best.d)best={d,slug}}
  if(!best||best.d>250)return '';return /blackrock|molten-core|blackwing/.test(best.slug)?'검은바위 산':(DG[best.slug]?DG[best.slug].ko:best.slug)+' 입구 근처'}
function placeTxt(z,xy,id){z=ZKO[z]||z;const c=String(xy||'').replace(',',', ');if(/^(동부 왕국|칼림도어)$/.test(z||'')){const p=contPlace(z,xy);return (p?p+' ':'')+'('+z+' 지도'+(c?' '+c:'')+')'}return (z||'')+(c?' ('+c+')':'')}
/* 할 일 위치를 「지역 좌표」로: 좌표만 있으면 받는 곳 지역으로 착각하기 쉬움(예: 아그몬드의 운명 — 받는 곳은 모단 호수, 단지는 황야의 땅 울다만 입구)
   던전 퀘스트면 던전 안인지 · 입구 근처(15 이내)인지도 붙임 */
function qWhere(id,nm,where){let w=(where||'').replace(/[()]/g,'').trim();const X=QDB&&QDB.get(id);let z='',tt=null;
  if(X){const T=(X.t||[]).filter(t=>t[3]&&t[3][0]);tt=T.find(t=>nm&&t[1]===nm)||T[0];z=tt?tt[3][0]:(X.z||'');if(!w&&tt&&tt[3][1])w=tt[3][1][0]+', '+tt[3][1][1]}
  const m=w.match(/(\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)/);const cont=/^(동부 왕국|칼림도어)$/.test(z);
  /* 자료 자리(QuestieDB 몹·물건 자리)와 20 넘게 떨어진 좌표면 다른 자료 자리도 같이 */
  let alt='';if(m&&tt&&tt[3].length>1&&!cont){const C=tt[3].slice(1);const ds=C.map(k=>Math.hypot(k[0]-m[1],k[1]-m[2]));const i=ds.indexOf(Math.min(...ds));if(ds[i]>20)alt=' (다른 자료엔 '+C[0][0]+', '+C[0][1]+')'}
  if(z&&w&&/^\d/.test(w)&&!w.includes(z)&&!cont)w=z+' '+w;
  const dd=dgOfQ(id);if(dd&&w){const L=DGLOC[dd.slug];
    if(z===dd.ko)return w+' · '+dd.ko+' 던전 안';
    const a=m&&z?toAtlas(z,m[1]+','+m[2]):null,b=L?toAtlas(L[0],L[1]):null;
    if(a&&b&&a.c===b.c&&Math.hypot(a.x-b.x,a.y-b.y)<=150)return (cont?L[0]+' '+L[1]+' 근처':w)+' · '+dd.ko+' 입구 근처 (던전 밖)';
    if(cont)return dd.ko+' 쪽 (정확한 자리 자료 없음)'}
  if(cont){const p=m?contPlace(z,m[1]+','+m[2]):'';return p||('정확한 지역 자료 없음 ('+z+' 지도 '+(m?m[1]+', '+m[2]:'')+')')}
  return w+alt}
function mobAt(nm,pz){if(!WLD||!WLD.mob||!nm)return null;let best=null;for(const z in WLD.mob){if(!MAPZ[z]&&!ZALIAS[z])continue;for(const m of WLD.mob[z]){if(m[0]!==nm)continue;const sc=(zEq(z,pz)?1e6:0)+(m[3]||0);if(!best||sc>best.sc)best={z,xy:m[4]+','+m[5],sc}}}return best}
/* 퀘스트 자료(Questie)의 할 일 자리: 몹·물건이 나오는 점들을 묶은 구역 [지역, [x,y,반지름,점 수]…] */
/* 애드온(v3.4)으로 받은 게임 퀘스트 위치 · 받은/반납한 자리 (계정 공용) */
const GQ=id=>DB.gq&&DB.gq[id]||null;
const GOB=id=>DB.gobs&&DB.gobs[id]||null;
/* v3.8 애드온 기록: 이 레벨에 퀘스트를 받을 수 있었음 → 「몇 레벨부터」가 그보다 높게 잡혀 있으면(대개 어림한 값) 내림 */
const GQL=id=>DB.gql&&DB.gql[id]||0;
function gObsApply(){if(!QDB||!DB.gql)return;for(const id in DB.gql){const q=QDB.get(+id);const lv=DB.gql[id];if(q&&lv>0&&lv<(q.m||99)){q.m=lv;q.mObs=1;delete q.mEst}}}
/* 목표 진행도가 오른 자리(애드온 v3.8): 퀘스트 목표 순서(1부터) → [지역, x, y] 최근 3곳 */
const GJP=(id,j)=>{const g=DB.gjp&&DB.gjp[id];if(!g)return null;if(j)return g[j]||null;const k=Object.keys(g).sort()[0];return k?g[k]:null};
function qPlace(q){const G=q&&GQ(q.id);if(G&&G.ph==='o'&&G.o)return {zone:G.o[0],xy:[G.o[1],G.o[2]],nm:'게임 표시 목표',r:3,gm:1};for(const t of (q&&q.t)||[]){const P=t[3];if(!P||!P[0])continue;/* 동선 지도는 지역 좌표(%)로 그려서 큰 지도 좌표가 없는 지역(제프라스 섬)도 됨 */const c=P[1];if(c)return {zone:P[0],xy:[c[0],c[1]],nm:t[1],r:c[2]}}const J=q&&GJP(q.id);if(J&&J[0])return {zone:J[0][0],xy:[J[0][1],J[0][2]],nm:'내가 목표를 한 곳',r:3,gm:1};return null}
function obPlaces(q){const z=(q.g&&q.g[1])||q.z;const out=[];const d=QD.get(q.id);
  /* 게임이 알려 준 목표 위치(퀘스트 목록에 있을 때 애드온이 읽음) → 맨 앞. 길안내 다음 지점이 따로 있으면(동굴 입구 등) 경유지로 */
  {const G=GQ(q.id);if(G&&G.ph==='o'&&G.o&&MAPZ[zn(G.o[0])]){out.push({zone:G.o[0],xy:G.o[1]+','+G.o[2],nm:'게임이 알려 준 목표 위치',r:3,gm:1});
    if(G.w&&zEq(G.w[0],G.o[0])&&Math.hypot(G.w[1]-G.o[1],G.w[2]-G.o[2])>2.5)out.push({zone:G.w[0],xy:G.w[1]+','+G.w[2],nm:'먼저 여기로'+(G.t?': '+G.t:''),via:1})}}
  for(const t of (q.t||[])){const P=t[3];
    if(P&&P[0]&&MAPZ[zn(P[0])]){P.slice(1,3).forEach((c,i)=>{if(out.length<4&&c)out.push({zone:P[0],xy:c[0]+','+c[1],nm:(t[1]||'할 일')+(i?' (여기도 있어요)':''),r:c[2],n:c[3]})});continue}
    /* 이 할 일만 자리가 없으면: 잡을 몹·떨구는 몹 이름으로 사냥터 위치(world.json) */
    if(out.length>=4||dgOfQ(q.id))continue;const names=(t[0]==='처치'&&t[1]?[t[1]]:[]).concat((t[2]||[]).map(m=>m[0]));
    for(const nm of names){const L=mobAt(nm,q.z);if(L&&MAPZ[zn(L.z)]){out.push({zone:L.z,xy:L.xy,nm:t[1]||nm,mob:nm,r:4});break}}}
  if(out.length)return out;
  if(d)for(const t of tasksOf(d,d.obj||q.o||'')){const m=(t.where||'').match(/([\d.]+),\s*([\d.]+)/);if(m)out.push({zone:z,xy:m[1]+','+m[2],nm:t.nm})}
  if(out.length)return out;
  {const g=DB.gjp&&DB.gjp[q.id];if(g){for(const j of Object.keys(g).sort()){const p=(g[j]||[])[0];if(p&&MAPZ[zn(p[0])]&&out.length<4)out.push({zone:p[0],xy:p[1]+','+p[2],nm:'내가 목표를 한 곳',r:3,gm:1})}if(out.length)return out}}
  const dg=dgOfQ(q.id);if(dg&&DGLOC[dg.slug])return [{zone:DGLOC[dg.slug][0],xy:DGLOC[dg.slug][1],nm:dg.ko+' 안에서',dg}];
  const seen=new Set();for(const t of (q.t||[]))for(const m of (t[2]||[])){if(out.length>=3)break;const L=mobAt(m[0],q.z);if(!L)continue;const k=L.z+L.xy;if(seen.has(k))continue;seen.add(k);out.push({zone:L.z,xy:L.xy,nm:t[1]||m[0],mob:m[0]})}
  return out}
function amFocus(id){const q=QDB&&QDB.get(id);if(!q)return null;const z=(q.g&&q.g[1])||q.z;const P=[];
  if(q.g&&(q.g[2]||dgOfZone(q.g[1])||DGENT[q.g[1]])){const a=toAtlasDg(q.g[1],q.g[2]);if(a)P.push(Object.assign(a,{kind:'g',nm:(q.g[3]==='item'&&q.g[4]&&q.g[4]!==q.g[0]?q.g[4]+' (시작 아이템)':q.g[0])+(a.dgIn?' · '+a.dgIn+' 안':''),zone:a.dgIn?null:q.g[1],zxy:a.dgIn?null:q.g[2]}))}
  for(const o of obPlaces(q)){const a=toAtlas(o.zone,o.xy);if(!a)continue;let rx=0,ry=0;if(o.r){const [x,y]=o.xy.split(',').map(Number);const b=toAtlas(o.zone,(x+o.r)+','+(y+o.r));if(b&&b.c===a.c){rx=Math.abs(b.x-a.x);ry=Math.abs(b.y-a.y)}}P.push(Object.assign(a,{kind:'ob',nm:o.nm,mob:o.mob,dg:o.dg,zone:o.zone,zxy:o.xy,rx,ry}))}
  if(q.r&&(q.r[2]||dgOfZone(q.r[1])||DGENT[q.r[1]])){const a=toAtlasDg(q.r[1]||z,q.r[2]);if(a)P.push(Object.assign(a,{kind:'r',nm:q.r[0]+(a.dgIn?' · '+a.dgIn+' 안':''),zone:a.dgIn?null:(q.r[1]||z),zxy:a.dgIn?null:q.r[2]}))}
  return P.length?{q,P}:null}
/* 퀘스트를 눌렀을 때 보기: 「단계」(wythic처럼 목표·받는 곳·할 일·반납 + 이전/다음 단계 + 연계 목록) / 「간단히」(예전) */
function amStyleSeg(){const st=(me().amst||'step');return '<span class="amseg2">'+[['step','단계'],['simple','간단히']].map(x=>'<button class="'+(st===x[0]?'on':'')+'" data-a="amst" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</span>'}
function amSeqBar(c,q){const S=ui.amseq;if(!S||!S.L[S.i]||S.L[S.i][0]!==q.id)return '';const t=S.L[S.i][1];const k=t+':'+q.id;const on=!!(c.stChk&&c.stChk[k]);const n=S.L.filter(x=>c.stChk&&c.stChk[x[1]+':'+x[0]]).length;
  return '<div class="amsq"><button class="btn sm ghost" data-a="amseq" data-k="-1"'+(S.i>0?'':' disabled')+'>‹</button><span><b>이 단계 '+(S.i+1)+'/'+S.L.length+'</b> · '+(t==='get'?'받기':t==='turn'?'반납':'할 일')+(n?' · 체크 '+n:'')+'</span><button class="stn t-'+t+(on?' on':'')+'" data-a="stchk" data-k="'+k+'" aria-pressed="'+on+'">'+(on?'✓':S.i+1)+'</button><button class="btn sm ghost" data-a="amseq" data-k="1"'+(S.i<S.L.length-1?'':' disabled')+'>›</button></div>'}
function amStepPanel(c,FO){const q=FO.q;const d=QD.get(q.id)||{};const ch=(chainOf(q.id)||[]).filter(r=>r[6]);const ids=ch.map(r=>r[6]);const i=ids.indexOf(q.id);
  const T=tasksOf(d,d.obj||q.o||'');const dn=mqDone(c,q);const MIN=!!ui.ampmin;const where=(x,xy)=>x?' <small>'+esc(x)+(xy?' '+esc(String(xy).split(',').map(v=>Math.round(+v)).join(', ')):'')+'</small>':'';
  let h='<div class="card amcard ams'+(MIN?' min':'')+'">'+amSeqBar(c,q)+'<div class="amsh"><b>'+esc(q.n)+'</b><span class="qlv '+lvCls(q.lv,c.lv)+'">'+(q.lv||'?')+'</span>'+(dn?'<span class="tok">✓</span>':'')
    +'<button class="amsmin" data-a="ampmin" aria-label="'+(MIN?'펼치기':'접기')+'">'+(MIN?'▴ 펼치기':'▾ 접기')+'</button></div>';
  if(!MIN){const obj=d.obj||q.o;if(obj)h+='<p class="amso">'+esc(obj)+'</p>';
    h+='<div class="amsl">'+(q.g?'<div><span class="k g">'+QMK.g+'받는 곳</span><span>'+esc((q.g[0]||'')+gItemNote(q.g))+where(q.g[1],q.g[2])+'</span></div>':'')
      +T.map(t=>'<div><span class="k o">◎ 할 일</span><span>'+esc(t.nm)+(t.where?' <small>'+esc(t.where)+'</small>':'')+'</span></div>').join('')
      +(q.r?'<div><span class="k r">'+QMK.r+'반납</span><span>'+esc(q.r[0]||'')+where(q.r[1],q.r[2])+'</span></div>':'')+'</div>';
    if(!FO.P.some(x=>x.kind==='ob')&&T.length&&!/반납하는 NPC와 이야기/.test(T.map(t=>t.nm).join('')))h+='<p class="mute amsx">할 일 위치 자료가 없어 지도엔 받는 곳·반납만 보여요.</p>';
    {const KN={g:'받는 곳',ob:'할 일',r:'반납'};const LP=amOrigin(c);const sq=(LP?[LP]:[]).concat(FO.P);const LG=[];let tv='';for(let k=1;k<sq.length;k++){const G=amLeg(c,sq[k-1],sq[k]);if(!G||!G.mix)continue;LG.push(G);tv+=amTrvStrip(c,G,LG.length-1,sq[k-1].me?'여기서':(KN[sq[k-1].kind]||'')+' →')}ui._amLegs=LG;h+=tv}}
  if(ids.length>1){/* 연계: 점 줄(✓ 끝냄 · 지금 · 다음) → 다음 단계 한 줄 → 이전/다음 · 전체 길 */
    h+='<div class="amdots" role="list">'+ch.map((r,j)=>{const o=QDB.get(r[6]);const f=o&&mqDone(c,o);const on=r[6]===q.id;return '<button role="listitem" class="amstp'+(on?' on':f?' fin':j===i+1?' nx':'')+'" data-a="amstep" data-k="'+r[6]+'" title="'+esc((j+1)+'단계 「'+r[1]+'」'+(f?' ✓':''))+'" aria-label="'+(j+1)+'단계'+(on?' 지금':f?' 끝냄':'')+'">'+(f&&!on?'✓':j+1)+'</button>'}).join('')+'</div>';
    {const nq=i>=0&&ch[i+1]?QDB.get(ch[i+1][6]):null;const T2=ui._chT&&ui._chT.k===ids.join(',')?ui._chT:null;
     if(nq){const same=nq.g&&q.r&&nq.g[0]&&nq.g[0]===q.r[0];/* 받는 곳과 반납하는 곳이 다르면 어디로 가는지까지 */const to=nq.r&&nq.r[0]&&(!nq.g||nq.r[0]!==nq.g[0])?(nq.r[1]&&(!nq.g||zn(nq.r[1])!==zn(nq.g[1]||''))?nq.r[1]+' ':'')+nq.r[0]:'';
       h+='<p class="amnx"><b>다음 '+(i+2)+'</b> 「'+esc(nq.n)+'」 · '+(same?(to?'여기서 받아':'반납한 그 자리에서'):esc((nq.g&&nq.g[0]||'')+(nq.g&&nq.g[1]&&nq.g[1]!==q.z?' · '+nq.g[1]:'')))+(to?' → <em>'+esc(to)+'</em>':'')+'</p>'}
     else if(i===ids.length-1)h+='<p class="amnx"><b>마지막 단계</b></p>';
     if(T2&&T2.left>0&&T2.t>0)h+='<p class="amnx mute">끝까지 '+T2.left+'단계 · 이동 약 '+esc(trvMin(T2.t))+'</p>'}
    h+='<div class="amsn"><button class="btn sm ghost" data-a="amstep" data-k="'+(ids[i-1]||'')+'"'+(i>0?'':' disabled')+'>← 이전</button><button class="btn sm ghost'+(ui.amchall?' on':'')+'" data-a="amchall">'+(ui.amchall?'다음만 보기':'전체 길')+'</button><button class="btn sm" data-a="amstep" data-k="'+(ids[i+1]||'')+'"'+(i>=0&&i<ids.length-1?'':' disabled')+'>다음 단계 →</button></div>';
    if(!MIN)h+='<details class="amscd"'+(window.innerWidth>=1000?' open':'')+'><summary>연계 '+ids.length+'단계 전체 보기</summary><ol class="amsc">'+ch.map((r,j)=>{const o=QDB.get(r[6]);return '<li class="'+(r[6]===q.id?'on':'')+(o&&mqDone(c,o)?' fin':'')+'"><button data-a="amstep" data-k="'+r[6]+'"><span class="n">'+(o&&mqDone(c,o)&&r[6]!==q.id?'✓':j+1)+'</span><b>'+esc(r[1])+'</b><em>'+(o&&o.z&&o.z!==q.z?esc(o.z)+' · ':'')+(r[2]||'')+'</em></button></li>'}).join('')+'</ol></details>'}
  if(!MIN)h+='<div class="amsb"><button class="btn sm ghost" data-a="qopen" data-k="'+q.id+'">퀘스트 자세히</button><button class="btn sm ghost'+(ui.amall?' on':'')+'" data-a="amall">'+(ui.amall?'이 퀘스트만 보기':'다른 퀘스트도 보기')+'</button>'+amStyleSeg()+'</div>';
  return h+'</div>'}

/* 정보 칸·버튼줄을 뺀 「보이는 곳」 안에 고른 퀘스트를 맞춤. 받는 곳=반납처럼 한 점이면 주변이 보이게 너무 당기지 않음 */
/* 🧭 고른 퀘스트 점들(받는 곳·할 일·반납) 사이 길: 같은 지역이면 길·지형 격자(rgPath)로, 아니면 직선 */
function amNavLegs(fp,cont){const out=[];
  for(let i=1;i<fp.length;i++){const a=fp[i-1],b=fp[i];let pts=null,far=false,est=false;
    if(a.zone&&b.zone&&a.zxy&&b.zxy&&zn(a.zone)===zn(b.zone)){const pa=String(a.zxy).split(',').map(Number),pb=String(b.zxy).split(',').map(Number);
      const rp=Math.hypot(pb[0]-pa[0],pb[1]-pa[1])>=1?rgPath(a.zone,pa,pb):null;
      if(rp&&!rp.far){pts=[a];rp.p.slice(1,-1).forEach(p=>{const q=toAtlas(a.zone,p[0]+','+p[1]);if(q&&q.c===cont)pts.push(q)});pts.push(b)}else if(rp&&rp.far)far=true}
    if(!pts){pts=[a,b];est=true}
    let L=0;for(let k=1;k<pts.length;k++)L+=Math.hypot(pts[k].x-pts[k-1].x,pts[k].y-pts[k-1].y);
    out.push({pts,far,est,L})}
  return out}
/* 지도에서 옆 정보 칸(PC 오른쪽)에 안 가리는 부분의 가운데 x */
function amVisCx(el){const W=el.clientWidth;const pn=document.getElementById('ampanel');if(pn&&pn.offsetHeight){const R=el.getBoundingClientRect(),pr=pn.getBoundingClientRect();if(pr.width<W*.7&&pr.left>R.left)return Math.round((pr.left-R.left)/2)}return Math.round(W/2)}
/* 🔗 연계 퀘스트 전체 동선: 고른 퀘스트가 연계 중 하나면 앞뒤 단계 점들도 순서대로 (ui.amchain 0이면 끔) */
const amChainOn=()=>me()&&(me().amchain===undefined?true:!!me().amchain);
function amChainSteps(id){if(!amChainOn())return null;const ch=(chainOf(id)||[]).filter(r=>r[6]);if(ch.length<2)return null;
  return ch.map((r,j)=>{const F=amFocus(r[6]);return F?{id:r[6],no:j+1,q:F.q,P:F.P}:null}).filter(Boolean)}
/* 지도 맞춤에 쓸 점: 연계 동선이 켜져 있으면 연계 전체, 아니면 이 퀘스트만 */
function amFitPts(FO){const S=amChainSteps(FO.q.id);const c0=FO.P[0].c;const P0=S?[].concat(...S.map(x=>x.P)).filter(p=>p.c===c0):FO.P.filter(p=>p.c===c0);
  return P0.concat(...amNavLegs(P0,c0).filter(g=>!g.far).map(g=>g.pts))}
function amFitV(FO){if(!FO||!FO.P.length)return null;/* 길 안내 선이 핀 밖으로 돌아 나가도, 연계 전체 동선도 화면에 다 들어오게 */return amFitP(amFitPts(FO))}
function amFitP(P,zmax,leg){const el=document.getElementById('amap');if(!el||!P||!P.length)return null;
  const R=el.getBoundingClientRect(),W=el.clientWidth,H=el.clientHeight;const top=el.querySelector('.amtop'),pn=document.getElementById('ampanel'),ctl=el.querySelector('.amctl');
  let pT=top?Math.max(0,top.getBoundingClientRect().bottom-R.top)+40:60,pB=24,pL=56,pR=ctl?Math.max(30,R.right-ctl.getBoundingClientRect().left)+44:60;/* 오른쪽 버튼에 핀 이름·단계 번호가 가리지 않게 넉넉히 */
  if(pn&&pn.offsetHeight){const pr=pn.getBoundingClientRect();if(pr.width>W*.7)pB=Math.max(pB,R.bottom-pr.top+16);else pR=Math.max(pR,R.right-pr.left+16)}
  /* 가는 법(그리폰 구간)은 멀어서: 폰에선 여백을 줄이고 더 멀리까지 */if(leg&&W<600){pL=44;pR=ctl?Math.max(30,R.right-ctl.getBoundingClientRect().left)+10:60;pT=Math.max(40,pT-26)}
  const vw=Math.max(80,W-pL-pR),vh=Math.max(80,H-pT-pB);
  const xs=P.map(p=>p.x),ys=P.map(p=>p.y);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const s=Math.min((vw-(leg?44:60))/Math.max(170,x1-x0),(vh-(leg?70:60))/Math.max(140,y1-y0));const z=Math.max(leg?-1.2:W<600?.4:1.2,Math.min(zmax||2.7,3+Math.log2(s)));/* 폰은 좁아서 먼 퀘스트(지역 끝↔끝)도 다 보이게 더 멀리까지 */const s2=2**(z-3);
  const vcx=pL+vw/2,vcy=pT+vh/2;return {c:P[0].c,z,cx:(x0+x1)/2-(vcx-W/2)/s2,cy:(y0+y1)/2-(vcy-H/2)/s2}}
/* 고른 퀘스트의 받는 곳·할 일·반납이 다 보이게 지도 맞추기 */
function amFit(FO){const el=document.getElementById('amap');const W=el?el.clientWidth:380,H=el?el.clientHeight:420;const P=amFitPts(FO);
  const xs=P.map(p=>p.x),ys=P.map(p=>p.y);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const ph=window.matchMedia&&matchMedia('(min-width:1000px)').matches?0:.5;/* 폰은 아래 절반이 정보 칸 */
  const s=Math.min((W-90)/Math.max(60,x1-x0),(H*(1-ph)-90)/Math.max(60,y1-y0));const z=Math.max(W<600?.4:1.2,Math.min(3.3,3+Math.log2(s)));const s2=2**(z-3);
  return {c:P[0].c,z,cx:(x0+x1)/2,cy:(y0+y1)/2+(H*ph/2)/s2}}
function amLegend(F){const r=(ic,t)=>'<li><span class="lgi">'+ic+'</span>'+t+'</li>';
  return '<div class="amleg'+(ui.amleg?' on':'')+'" data-am="legx"><b>지도 표시 <small>눌러서 닫기</small></b><ul>'
   +(F.my?r('<span class="amk k-mo">'+AMIC.mo()+'</span>','내 퀘스트 할 일 (몹·물건 있는 곳)')+r('<span class="amk k-mr">'+QMK.r+'</span>','내 퀘스트 반납하는 곳')+r('<span class="amk k-mrd">'+QMK.r+'</span>','다 했어요 · 반납하러 가기'):'')
   +(F.dg?r('<span class="amk k-dg">'+AMIC.dg()+'</span>','던전 입구')+r('<span class="amk k-dgd">'+AMIC.dgd()+'</span>','던전 퀘스트 다 함'):'')
   +(F.g?r('<span class="amk">'+QMK.g+'</span>','받을 수 있는 퀘스트'):'')+(F.r?r('<span class="amk">'+QMK.r+'</span>','반납할 곳'):'')
   +(F.rt?r('<span class="amh lg">1</span>','지금 할 일 마을 순서 (점선 = 이동)'):'')+'</ul></div>'}
function amView(c){if(!QDB)qdbLoad();if(!WLD)wldLoad();const F=amF();
  if(!ui.am){ui.am=amHome(c);ui.amfitleg=1}
  const A=ui.am;const chip=(k,lab)=>'<button class="chip'+(F[k]?' on':'')+'" data-a="amf" data-k="'+k+'">'+lab+'</button>';
  const nOn=['rt','g','r','tr','fp','inn','my','dg'].filter(k=>F[k]).length;
  return '<div class="am'+(ui.amfull?' full':'')+'"><div id="amap" class="amap"><div class="amL"></div><div class="amP"></div>'
   +'<div class="amtop">'+(ui.amback?'<button class="amback" data-a="amback">'+(ui.amback.dgr?'← 던전으로':ui.amback.seq?'← 레벨업으로':'← 퀘스트로')+'</button>':'')+'<div class="amseg">'+['ek','ka'].map(k=>'<button class="'+(A.c===k?'on':'')+'" data-a="amc" data-k="'+k+'">'+ATL[k].ko+'</button>').join('')+'</div>'
   +'<button class="amfb'+(ui.amfo?' on':'')+'" data-a="amfo">표시 '+nOn+' ▾</button>'+gmStyleSeg(c)+'</div>'
   +(ui.amfo?'<div class="ampop"><div class="chips">'+chip('my','📜 내 퀘스트')+chip('dg','🏰 던전')+chip('rt','① 동선')+chip('g',QMK.g+'받는 곳')+chip('r',QMK.r+'반납')+chip('tr',AMIC.tr()+'교관')+chip('fp','🦅 비행')+chip('inn','🏠 여관')+'</div>'
     +'<div class="ampopr"><small>퀘스트 누르면</small>'+amStyleSeg()+'</div><div class="chips seg">'+[['now','내 레벨 ±'],['all','모든 레벨']].map(x=>'<button class="chip'+((F.lv||'now')===x[0]?' on':'')+'" data-a="amlv2" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div></div>':'')
   +'<div class="amctl"><button data-am="full" aria-label="전체 화면">'+(ui.amfull?'✕':'⛶')+'</button><button data-am="in" aria-label="확대">+</button><button data-am="out" aria-label="축소">−</button><button data-am="me" aria-label="지금 구간으로">◎</button><button data-am="pin" class="ampinb'+(ui.ampin?' on':'')+'" aria-label="지도에 메모 남기기">📍</button><button data-am="leg" class="amlegb'+(ui.amleg?' on':'')+'" aria-label="지도 표시 설명">?</button></div>'+amLegend(F)
   +(QDB?'':'<div class="amload">'+(DERR.qdb?'퀘스트 자료를 못 받았어요 · 인터넷이 다시 되면 저절로 받아요':'퀘스트 자료를 불러오는 중…')+'</div>')+(ui.amfull?'<button class="amexit" data-am="full">✕ 작게 보기</button>':ui.amback?'<button class="amexit" data-a="amback">'+(ui.amback.dgr?'← 던전으로 돌아가기':'← 보던 퀘스트로 돌아가기')+'</button>':'')+'<div id="ampanel"></div></div>'
   +'<p class="mute src amhint"><span class="amlg w"></span>걷기·탈것 <span class="amlg f"></span>🦅 그리폰 <span class="amlg s"></span>⛵ 배 · 번호 <i class="amlgd g"></i>받기 <i class="amlgd d"></i>하기 <i class="amlgd t"></i>반납 · 지도: wowf.io</p></div>'}
function amHome(c){const R=amRoute(c);if(R.length){const r=R[Math.max(0,Math.min(ui.amall?0:ui.amstep||0,R.length-1))];return {c:r.c,z:2.6,cx:r.x,cy:r.y}}
  const S=routeOf(c).find(S=>c.lv>=S.a&&c.lv<=S.b);const z=S?S.z.split(' · ')[0]:'';const a=toAtlas(z,'50,50');return a?{c:a.c,z:2,cx:a.x,cy:a.y}:{c:'ek',z:0.3,cx:2560,cy:4864}}
let AM=null;
/* 🔗 큰 지도 이동 시간 — 비행·배·차원문 포함(trvNet: 아는 비행 경로만 · 레벨별 탈것 속도). 지도를 밀 때마다 다시 그리니 최근 것만 기억 */
const _AMT=new Map();const amTp=p=>({z:p.zone||'',c:p.c,r:trvReg(p.zone||'',p),x:p.x,y:p.y});
function amTrvSum(c,pts,key){const net=trvNet(c);const k=key+'|'+net.key;if(_AMT.has(k))return _AMT.get(k);let t=0,prev=null;const K={};
  pts.forEach(p=>{const b=amTp(p);if(prev){const g=trvGo(net,prev,b);if(g){t+=g.t;g.segs.forEach(sg=>{if(sg.k!=='walk')K[sg.k]=(K[sg.k]||0)+1})}}prev=b});
  const v={t,K};if(_AMT.size>40)_AMT.clear();_AMT.set(k,v);return v}
/* 🧭 가는 법: a → b 를 구간으로 (사용자 2026-12-01 「선만 찍찍 — 그리폰을 타는지 모르겠어」) — mix = 걷기 말고 탈 것이 있음 */
const _AML=new Map();const TRVI={walk:'🚶',fly:'🦅',boat:'⛵',tram:'🚇',port:'🌀'};
function amLeg(c,a,b){if(!a||!b||!WLD)return null;const net=trvNet(c);const k=[a.c,Math.round(a.x),Math.round(a.y),b.c,Math.round(b.x),Math.round(b.y),net.key].join('|');if(_AML.has(k))return _AML.get(k);
  const A=amTp(a),B=amTp(b);const g=trvGo(net,A,B);let v=null;
  if(g){const pt=n=>n===A?a:n===B?b:{c:n.c,x:n.x,y:n.y,zone:n.z,zxy:n.zxy,nm:n.nm};
    v={t:g.t,segs:g.segs.map(sg=>({k:sg.k,t:sg.t,a:sg.a,b:sg.b,P0:pt(sg.pa),P1:pt(sg.pb)})),mix:g.segs.some(sg=>sg.k!=='walk')}}
  if(_AML.size>120)_AML.clear();_AML.set(k,v);return v}
/* 지금 자리(게임 기록 · 「다 했어요」로 남긴 곳) */
/* 단계 퀘스트를 하나씩 볼 때(ui.amseq): 2번부터는 앞 퀘스트 자리(받기=받는 곳 · 반납=반납 · 할 일=마지막 할 일)에서 출발 */
function amOrigin(c){const S=ui.amseq;if(S&&S.L[S.i]&&S.L[S.i][0]===ui.amq&&S.i>0){const pv=S.L[S.i-1];const F=amFocus(pv[0]);if(F){const P=F.P;const pt=pv[1]==='turn'?P.filter(x=>x.kind==='r').pop():pv[1]==='do'?(P.filter(x=>x.kind==='ob').pop()||P[0]):P.find(x=>x.kind==='g');if(pt)return Object.assign({},pt,{me:1,nm:(S.i)+'번 자리'})}}return amLpos(c)}
function amLpos(c){const l=c&&c.lpos;if(!l||!l.z||!l.xy)return null;const a=toAtlas(l.z,l.xy.join(','));return a?{c:a.c,x:a.x,y:a.y,zone:l.z,zxy:l.xy.join(','),nm:'지금 자리',me:1}:null}
/* 아래 칸 「가는 법」 줄: 🚶 1분 › 🦅 그리폰 A → B 6분 › 🚶 1분 — 누르면 지도가 그 구간으로 */
function amTrvStrip(c,G,li,lab){if(!G||!G.mix)return '';
  return '<div class="amtrv">'+(lab?'<b>'+esc(lab)+'</b>':'')+(()=>{let no=0;const many=G.segs.filter(x=>x.k!=='walk').length>1;return G.segs.map((sg,i)=>{if(sg.k==='walk'&&sg.t<1.5&&G.segs.length>3)return '';const od=many&&sg.k!=='walk'?'<em>'+(++no)+'</em>':'';
    const t=sg.k==='walk'?trvMin(sg.t):(sg.k==='fly'?'':TRV_K[sg.k]+' ')+'<b>'+esc(sg.a)+'</b> → '+esc(sg.b)+' '+trvMin(sg.t);
    return '<button class="tv k-'+sg.k+'" data-a="amtv" data-k="'+li+':'+i+'">'+od+TRVI[sg.k]+' '+t+'</button>'}).join('')})()+'</div>'}
const amTrvK=K=>Object.entries(K).map(([k,n])=>TRV_K[k]+' '+n+'번').join('·');
const AM_CN={ek:'동부 왕국',ka:'칼림도어'};
function amInit(){const el=document.getElementById('amap');if(!el)return;const c=me();if(!c)return;const F=amF();
  const st={el,L:el.querySelector('.amL'),P:el.querySelector('.amP'),pts:amPoints(c),route:F.rt?amRoute(c):[],drag:null,ptr:new Map(),tap:0};AM=st;
  const NT={ek:[[3,5],[5,10],[10,19],[20,38]],ka:[[4,6],[7,12],[13,23],[25,40]]};
  const clamp=()=>{const A=ui.am,T=ATL[A.c];A.z=Math.max(-1.2,Math.min(3.6,A.z))/* -1.2: 폰에서 대륙 끝에서 끝까지 가는 그리폰 구간이 한 화면에 들어오게 */;A.cx=Math.max(0,Math.min(T.w,A.cx));A.cy=Math.max(0,Math.min(T.h,A.cy))};
  function draw(){clamp();const A=ui.am,T=ATL[A.c],W=el.clientWidth,H=el.clientHeight,s=2**(A.z-3),left=A.cx-W/2/s,top=A.cy-H/2/s;
    /* 지도 그림: 화면 밀도(레티나)에 맞춰 더 선명한 단계를 일찍 받고, 이미 받은 칸은 그대로 두고 자리만 옮김(깜빡임·흐림 줄임).
       맨 아래엔 0단계(작은 전체 그림)를 깔아 새 칸이 오기 전에도 빈칸이 안 보이게 함 */
    const dpr=Math.min(1,Math.log2(Math.max(1,window.devicePixelRatio||1)));
    const tz=Math.max(0,Math.min(3,Math.ceil(A.z+dpr-0.3)));
    const TL=st.tiles||(st.tiles=new Map());if(st.tc!==A.c){TL.forEach(i=>i.remove());TL.clear();st.tc=A.c}
    const want=new Set();
    const lay=(z,base)=>{const span=256*2**(3-z),ts=256*2**(A.z-z);const [nx,ny]=NT[A.c][z];
      const tx0=Math.max(0,Math.floor(left/span)),ty0=Math.max(0,Math.floor(top/span)),tx1=Math.min(nx-1,Math.floor((left+W/s)/span)),ty1=Math.min(ny-1,Math.floor((top+H/s)/span));
      for(let x=tx0;x<=tx1;x++)for(let y=ty0;y<=ty1;y++){const k=z+'/'+x+'_'+y;want.add(k);let im=TL.get(k);
        if(!im){im=document.createElement('img');im.alt='';im.draggable=false;im.decoding='async';im.onerror=()=>{im.style.visibility='hidden'};im.onload=()=>{im.dataset.ok=1;sweep()};im.src='https://assets.wowf.io/world/atlas/'+T.n+'/'+k+'.webp';im.dataset.z=z;TL.set(k,im);st.L.appendChild(im)}
        im.style.cssText='left:'+(x*span-left)*s+'px;top:'+(y*span-top)*s+'px;width:'+(ts+.6)+'px;height:'+(ts+.6)+'px;z-index:'+(base?0:z===tz?2:1)+(im.style.visibility==='hidden'?';visibility:hidden':'')}};
    if(tz>0)lay(0,1);lay(tz,0);
    /* 지금 단계 칸이 다 오면 그 전 단계 칸은 치움 (오기 전엔 아래에 남겨 흐린 칸이라도 보이게) */
    function sweep(){const cur=[...TL.entries()].filter(([k,i])=>want.has(k)&&+i.dataset.z===tz);const done=cur.every(([k,i])=>i.dataset.ok||i.style.visibility==='hidden');
      TL.forEach((i,k)=>{if(want.has(k))return;if(done||+i.dataset.z===tz){i.remove();TL.delete(k)}})}
    /* 남겨 둔 이전 단계 칸도 같이 움직이게 */
    TL.forEach((im,k)=>{if(want.has(k))return;const z=+im.dataset.z;const [xy]=[k.split('/')[1]];const [x,y]=xy.split('_').map(Number);const span=256*2**(3-z),ts=256*2**(A.z-z);
      im.style.left=(x*span-left)*s+'px';im.style.top=(y*span-top)*s+'px';im.style.width=im.style.height=(ts+.6)+'px';im.style.zIndex=1});
    sweep();if(TL.size>400){TL.forEach((i,k)=>{if(!want.has(k)){i.remove();TL.delete(k)}})}
    st.L.style.transform=st.P.style.transform='';
    const X=p=>(p.x-left)*s,Y=p=>(p.y-top)*s,inV=(x,y,m)=>x>-m&&y>-m&&x<W+m&&y<H+m;
    const vis=st.pts.filter(p=>p.c===A.c);let pins='',svg='';
    /* 땅 이름 (와우 지도처럼): 화면에서 지역이 충분히 크면 이름, 멀리서 보면 받을 퀘스트 수도 */
    const zoneNames=(Z,RZ)=>{const ZC=zoneCenters()||{};let o='';const seen=[];
      /* 화면에 보이는 실제 지점들 (지역 가운데가 화면 밖이면 보이는 부분 가운데에 이름) */const VS={};(zoneSamples()||[]).forEach(p=>{if(p[1]!==A.c)return;const x=X({x:p[2]}),y=Y({y:p[3]});if(x<30||y<80||x>W-70||y>H-50)return;(VS[p[0]]=VS[p[0]]||[]).push([x,y])});
      const med=a=>{a=a.slice().sort((u,v)=>u-v);return a[a.length>>1]};
      /* 동선 번호·던전 표식과 겹치면 이름을 위/아래로 비켜 놓기 */const OB=[...st.route.filter(r=>r.c===A.c),...vis.filter(p=>/^(dg|mo)/.test(p.kind))].map(p=>[X(p),Y(p)]).filter(p=>inV(p[0],p[1],80));
      for(const z in MAPZ){if(ZALIAS[z]||BIGZ.test(z))continue;const t=MAPZ[z];const wpx=100*t[1]*s;if(wpx<(Z?150:120))continue;const q=ZC[z]||toAtlas(z,'50,50');if(!q||q.c!==A.c)continue;let x=X(q),y=Y(q);
        if(!(x>20&&y>70&&x<W-60&&y<H-40)){const L=VS[z];if(!L||L.length<2)continue;x=med(L.map(p=>p[0]));y=med(L.map(p=>p[1]))}
        const n=Z&&Z[z]?Z[z].n:0;const fs=Math.round(Math.max(12,Math.min(A.z<1.5?17:24,wpx/11)));const hw=z.length*fs*.55+16,hh=fs/2+(n?20:14);
        let y2=y;for(const k of [0,-1,1,-2,2]){const yy=y+k*(hh+8);if(!OB.some(p=>Math.abs(p[0]-x)<hw&&Math.abs(p[1]-yy)<hh)){y2=yy;break}}
        if(seen.some(p=>Math.abs(p[0]-x)<60&&Math.abs(p[1]-y2)<fs+6))continue;seen.push([x,y2]);const y_=y2;
        o+='<button class="amzn'+(RZ&&RZ.has(z)?' now':'')+(A.z>=2.6?' far':'')+'" '+(n?'data-amz':'data-amzi')+'="'+esc(z)+'" style="left:'+x+'px;top:'+y_+'px;font-size:'+fs+'px"><span>'+esc(z)+'</span>'+(n?'<small>'+QMK.g+n+'</small>':'')+'</button>'}
      return o};
    const FOC=ui.amq&&!ui.amall;/* 퀘스트 하나 보기: 다른 퀘스트 핀·마을 동선은 숨기고 지역 이름만 */
    if(FOC){if(A.z<3.6)pins+=zoneNames(null,null)}
    else if(A.z<1.5){const Z={};vis.forEach(p=>{if(p.kind!=='g'&&p.kind!=='r')return;const o=Z[p.zone]||(Z[p.zone]={n:0,x:0,y:0,k:0});o.n+=p.qs.length;o.x+=p.x;o.y+=p.y;o.k++});
      const RZ=new Set(st.route.map(r=>r.zone));
      vis.filter(p=>!p.qs.length).forEach(p=>{const x=X(p),y=Y(p);if(inV(x,y,20))pins+='<span class="amd" style="left:'+x+'px;top:'+y+'px">'+AMIC[p.kind]()+'</span>'})
      pins+=zoneNames(Z,RZ)}
    else{if(A.z<3.6)pins+=zoneNames(null,null);
      const lab=A.z>=3.3;
      /* 화면에서 26px 안에 겹치는 점은 하나로 묶음 */const HS=st.route.filter(r=>r.c===A.c).map(r=>[X(r),Y(r)]);const CL=[];vis.forEach((p,i)=>{const x=X(p),y=Y(p);if(!inV(x,y,20)||/^dg/.test(p.kind))return;if((p.kind==='g'||p.kind==='r')&&HS.some(h=>Math.abs(h[0]-x)<16&&Math.abs(h[1]-y)<16))return;const k=CL.find(o=>Math.abs(o.x-x)<26&&Math.abs(o.y-y)<26);if(k)k.m.push(i);else CL.push({x,y,m:[i]})});st.cl=CL;
      CL.forEach((o,ci)=>{if(o.m.length<2)return;const ps=o.m.map(i=>vis[i]);const n=ps.reduce((a,p)=>a+p.qs.length,0);const kinds=[...new Set(ps.map(p=>p.kind))];
        pins+='<button class="amk amcl'+(ui.amcl===ci?' sel':'')+'" data-amcl="'+ci+'" style="left:'+o.x+'px;top:'+o.y+'px">'+(kinds.length===1?AMIC[kinds[0]]():QMK.g)+'<b>'+(n||ps.length)+'</b><s>'+ps.length+'곳</s></button>'});
      const solo=new Set(CL.filter(o=>o.m.length===1).map(o=>o.m[0]));
      vis.forEach((p,i)=>{const isDg=/^dg/.test(p.kind);if(!solo.has(i)&&!isDg)return;const x=X(p),y=Y(p);if(!inV(x,y,20))return;const n=p.qs.length;const lv=n?Math.min(...p.qs.map(q=>q.lv||c.lv)):0;
        pins+='<button class="amk k-'+p.kind+(n?' '+lvCls(lv,c.lv):'')+(ui.amsel===i?' sel':'')+'" data-amk="'+i+'" title="'+esc(p.nm||'')+'" style="left:'+x+'px;top:'+y+'px">'+AMIC[p.kind]()+(n>1?'<b>'+n+'</b>':'')+(/^m/.test(p.kind)&&p.qs.length===1&&(c.qp||{})[p.qs[0].id]&&p.kind!=='mrd'?'<em>'+(c.qp[p.qs[0].id]).map(o=>o[0]+'/'+o[1]).join(' ')+'</em>':'')+((lab||isDg&&A.z>=2)&&p.nm?'<i>'+esc(p.nm)+'</i>':'')+'</button>'})}
    /* 동선 번호와 선 */
    /* 동선 번호와 선 — 기본은 「한 곳씩」: 지금 갈 곳(크게) · 지나온 곳 · 다음 곳(흐리게)만, 「전체 보기」면 다음 10곳 모두 */
    const RA=FOC?[]:st.route;const STEP=!ui.amall&&RA.length>0;el.classList.toggle('amqm',STEP||!!FOC);const si=Math.max(0,Math.min(ui.amstep||0,RA.length-1));
    const role=r=>!STEP?'':r===RA[si]?' cur':r===RA[si-1]?' pv':' nx';
    const R=(STEP?[RA[si-1],RA[si],RA[si+1]].filter(Boolean):RA).filter(r=>r.c===A.c);
    const segs=(L,cls)=>{if(L.length<2)return;let run=[L[0]];const flush=()=>{if(run.length>1)svg+='<polyline points="'+run.map(r=>X(r)+','+Y(r)).join(' ')+'" class="'+cls+'"/>'};
      for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i];if(zn(a.zone)!==zn(b.zone)){flush();svg+='<line x1="'+X(a)+'" y1="'+Y(a)+'" x2="'+X(b)+'" y2="'+Y(b)+'" class="'+cls+' far"/>';run=[b]}
        else{/* 같은 지역 안: 길 따라(격자가 있으면). 배·비행으로 보이는 먼 길은 흐린 직선 */const rp=a.zx!=null&&b.zx!=null?rgPath(a.zone,[a.zx,a.zy],[b.zx,b.zy]):null;
          if(rp&&rp.far){flush();svg+='<line x1="'+X(a)+'" y1="'+Y(a)+'" x2="'+X(b)+'" y2="'+Y(b)+'" class="'+cls+' far"/>';run=[b]}
          else{if(rp)rp.p.slice(1,-1).forEach(p=>{const q=toAtlas(a.zone,p[0]+','+p[1]);if(q&&q.c===A.c)run.push(q)});run.push(b)}}}flush()};
    /* 🧭 가는 법 그리기: 걷기 = 금색 점선 · 그리폰 = 하늘색 굵은 곡선 + 타는 곳·내리는 곳 표 · 배·지하철·차원문 = 곧은 선 + 아이콘. o.dim = 다음 구간(흐리게, 표 없음) · o.mini = 전체 보기(아이콘만) */
    const legDraw=(G,o)=>{o=o||{};const cl=o.dim?' dim':o.nx?' nx':'';const w=p=>Object.assign({},p,{zxy:p.zxy||(p.zx!=null?p.zx+','+p.zy:null)});const mt=c.lv>=40?'탈것':'걷기';
      G.segs.forEach(sg=>{const a=sg.P0,b=sg.P1;const ia=a.c===A.c,ib=b.c===A.c;if(!ia&&!ib)return;
        if(sg.k==='walk'){if(!ia||!ib)return;for(const g of amNavLegs([w(a),w(b)],A.c)){svg+='<polyline points="'+g.pts.map(q=>X(q).toFixed(1)+','+Y(q).toFixed(1)).join(' ')+'" class="amwk'+cl+'"/>'}
          if(!o.dim&&!o.mini&&sg.t>=1){const mx=(X(a)+X(b))/2,my=(Y(a)+Y(b))/2;if(Math.hypot(X(b)-X(a),Y(b)-Y(a))>70&&inV(mx,my,0))pins+='<span class="amtl k-walk" style="left:'+mx.toFixed(1)+'px;top:'+my.toFixed(1)+'px">'+TRVI.walk+' '+mt+' '+trvMin(sg.t)+'</span>'}return}
        const ic=TRVI[sg.k]||'';
        if(ia&&ib){const x0=X(a),y0=Y(a),x1=X(b),y1=Y(b);let mx=(x0+x1)/2,my=(y0+y1)/2;
          if(sg.k==='fly'){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;let nx=-dy/L,ny=dx/L;if(ny>0){nx=-nx;ny=-ny}const h=Math.min(80,L*.2);const cx=mx+nx*h,cy=my+ny*h;const d='M'+x0.toFixed(1)+' '+y0.toFixed(1)+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1);
            svg+='<path d="'+d+'" class="amfly0'+cl+'"/><path d="'+d+'" class="amfly'+cl+'"/>';mx=(x0+2*cx+x1)/4;my=(y0+2*cy+y1)/4}
          else svg+='<line x1="'+x0.toFixed(1)+'" y1="'+y0.toFixed(1)+'" x2="'+x1.toFixed(1)+'" y2="'+y1.toFixed(1)+'" class="amsea'+cl+'"/>';
          if(o.dim)return;svg+='<circle cx="'+x0.toFixed(1)+'" cy="'+y0.toFixed(1)+'" r="5.5" class="amfpd"/><circle cx="'+x1.toFixed(1)+'" cy="'+y1.toFixed(1)+'" r="5.5" class="amfpd"/>';
          if(inV(mx,my,10))pins+='<span class="amtl k-'+sg.k+(o.nx?' nx':'')+'" style="left:'+mx.toFixed(1)+'px;top:'+my.toFixed(1)+'px">'+ic+' '+(o.mini&&!o.nx?'':TRV_K[sg.k]+' ')+trvMin(sg.t)+'</span>';
          if(o.mini)return;
          if(inV(x0,y0,10))pins+='<span class="amfp" style="left:'+x0.toFixed(1)+'px;top:'+y0.toFixed(1)+'px"><i>'+ic+'</i>타기 · '+esc(a.nm||sg.a||'')+'</span>';
          if(inV(x1,y1,10)&&!(o.end&&Math.hypot(X(o.end)-x1,Y(o.end)-y1)<46))pins+='<span class="amfp ar" style="left:'+x1.toFixed(1)+'px;top:'+y1.toFixed(1)+'px"><i>'+ic+'</i>내리기'+(sg.k==='fly'?'':' · '+esc(b.nm||sg.b||''))+'</span>';return}
        /* 다른 대륙으로 넘어가는 구간: 이 대륙 쪽 끝에 「⛵ 배 → ○○ (칼림도어)」 — 누르면 그 대륙으로 */
        if(o.dim||o.mini)return;const me_=ia?a:b,ot=ia?b:a;const x=X(me_),y=Y(me_);if(inV(x,y,10))pins+='<button class="amfp go" data-amgo="'+ot.c+'|'+ot.x+'|'+ot.y+'" style="left:'+x.toFixed(1)+'px;top:'+y.toFixed(1)+'px"><i>'+ic+'</i>'+(ia?'타기 → '+(AM_CN[ot.c]||''):'내리기 · '+(AM_CN[ot.c]||'')+'에서')+' ›</button>'})};
    if(STEP){const pv=RA[si-1],cu=RA[si],nx=RA[si+1];const G=amLeg(c,pv||amLpos(c),cu);
      if(G&&G.mix)legDraw(G,{end:cu});else if(pv&&pv.c===A.c&&cu.c===A.c)segs([pv,cu],'amrt');
      if(nx){const G2=amLeg(c,cu,nx);if(G2&&G2.mix)legDraw(G2,{dim:1});else if(nx.c===A.c&&cu.c===A.c)segs([cu,nx],'amrt nx')}}
    else for(let i=0;i<RA.length;i++){const a=i?RA[i-1]:amLpos(c),b=RA[i];if(!a)continue;const G=amLeg(c,a,b);if(!i&&!(G&&G.mix))continue;if(G&&G.mix)legDraw(G,{mini:1});else if(a.c===A.c&&b.c===A.c)segs([a,b],'amrt')}
    if(R.length){
      const RG=[];R.forEach(r=>{const x=X(r),y=Y(r);const g=STEP?null:RG.find(o=>Math.hypot(o.x-x,o.y-y)<26);if(g){g.m.push(r);r.grp=g.m}else{const m=[r];r.grp=m;RG.push({x,y,m})}});
      RG.forEach(o=>{if(!inV(o.x,o.y,30))return;const nos=o.m.map(r=>r.no);const cu=STEP&&o.m[0]===RA[si];const s1=o.m[0].S&&o.m[0].S[0];const ty=s1?(o.m[0].S.every(x=>!x.mix&&x.type===s1.type)?s1.type:'mix'):'';
        pins+='<button class="amh'+(ty?' t-'+ty:'')+(nos.length>1?' multi':'')+role(o.m[0])+(!STEP&&nos.includes(ui.amhub)?' sel':'')+'" data-amh="'+nos[0]+'" style="left:'+o.x+'px;top:'+o.y+'px">'+nos.join('·')+'</button>'+(cu?'<span class="amhl'+(ty?' t-'+ty:'')+'" style="left:'+o.x+'px;top:'+(o.y+22)+'px">'+(s1?'<b>'+esc(ty==='mix'?'받기·반납':stLbl(s1))+'</b> ':'')+esc(o.m[0].nm)+'</span>':'')})}
    /* 고른 퀘스트 */
    const FO=ui.amq&&amFocus(ui.amq);let chainTot=0,chainN=0;const chainAll=FO?(amChainSteps(FO.q.id)||[]).length:0;
    /* 🔗 연계 전체 동선: 다른 단계는 흐린 선, 단계 번호 동그라미(누르면 그 단계로) */
    /* 화면 밖·다른 대륙에 있는 단계·할 일 → 가장자리 화살표(OFF) · 다른 대륙 표(OCS) */const OFF=[],OCS=[];let chainCS=null,chainCI=-1;
    const ALLC0=!!ui.amchall;let chainCur=0;if(FO){const CS=amChainSteps(FO.q.id);if(CS){const cur=CS.findIndex(x=>x.id===FO.q.id);chainCS=CS;chainCI=cur;chainCur=cur>=0?CS[cur].no:0;let prev=null;const BADG=[];
      /* 2026-12-01 용현 「연계퀘가 정리가 안 된 거 같아」: 기본은 지금 단계와 다음 단계만 — 다른 단계 선·번호표는 「전체 길」을 켤 때만 */const ALLC=ALLC0||cur<0;
      CS.forEach((st2,j)=>{if(!ALLC&&j!==cur&&j!==cur+1){prev=null;return}const P=st2.P.filter(p=>p.c===A.c);if(!P.length){if(st2.P[0]&&j!==cur)OCS.push({c:st2.P[0].c,p:st2.P[0],no:st2.no,t:st2.no+'단계'});prev=null;return}const done=mqDone(c,st2.q);
        const seq=(prev?[prev]:[]).concat(P);const NX1=PVE&&cur>=0&&j===cur+1&&!done;if(j!==cur){for(const g of amNavLegs(seq,A.c)){if(!g.far){chainTot+=g.L}
            /* 2026-12-01 용현 「이 줄이 생기는 이유가 뭐야?」: 다음 단계 길이 다른 지역이면 직선 대신 그리폰·배 길로 */if(NX1&&(g.far||g.est)){const TG=amLeg(c,g.pts[0],g.pts[g.pts.length-1]);if(TG&&TG.mix){legDraw(TG,{mini:1,nx:1});continue}}const pl=g.pts.map(p=>X(p).toFixed(1)+','+Y(p).toFixed(1)).join(' ');
            svg+='<polyline points="'+pl+'" class="amch'+(done?' done':PVE&&cur>=0?(j===cur+1?' nx1':j>cur+1?' lt':''):'')+(g.far?' far':'')+'"/>'}}
        else if(prev&&ALLC){for(const g of amNavLegs([prev,P[0]],A.c)){if(!g.far)chainTot+=g.L;svg+='<polyline points="'+g.pts.map(p=>X(p).toFixed(1)+','+Y(p).toFixed(1)).join(' ')+'" class="amch'+(g.far?' far':'')+'"/>'}}
        chainN++;const g0=P[0];const x=X(g0),y=Y(g0);/* 같은 곳(같은 NPC)에서 받는 단계는 한 표로 묶음 — 예전엔 번호 동그라미를 옆으로 줄줄이 놓아(1 2 3 4 5 6 8 9 10) 무슨 뜻인지 알 수 없었음 */
        let g=BADG.find(b=>Math.abs(b.x-x)<22&&Math.abs(b.y-y)<18);if(!g){g={x,y,S:[],p:g0};BADG.push(g)}g.S.push({no:st2.no,id:st2.id,n:st2.q.n,on:j===cur,done,nx:PVE&&cur>=0&&j===cur+1&&!done});
        /* 다음 단계가 끝나는 곳 이름표(지금 단계 점들과 떨어져 있을 때만) — 누르면 그 단계로 */if(NX1&&cur>=0){const CP=CS[cur].P.filter(p=>p.c===A.c);const KN2={g:'받기',ob:'할 일',r:'반납'};const tg=P.slice().reverse().find(p=>p.kind!=='g'&&CP.every(q=>Math.hypot(X(q)-X(p),Y(q)-Y(p))>44));
          if(tg){const x=X(tg),y=Y(tg);const lb=st2.no+'단계 '+(KN2[tg.kind]||'');/* 폰: 아래 정보 칸에 가리면 가장자리 화살표로 */let vh=H;{const pn=document.getElementById('ampanel');if(pn&&pn.offsetHeight){const R0=el.getBoundingClientRect(),pr=pn.getBoundingClientRect();if(!(pr.width<W*.7&&pr.left>R0.left)&&pr.top>R0.top+120)vh=pr.top-R0.top}}if(inV(x,y,12)&&y<vh-6)pins+='<button class="amnxl" data-amst="'+st2.id+'" style="left:'+x.toFixed(1)+'px;top:'+y.toFixed(1)+'px"><b>'+lb+'</b> '+esc(String(tg.nm||'').split(' · ')[0])+'</button>';else OFF.push({x,y,p:tg,t:lb,z:tg.zone})}}
        prev=P[P.length-1]});
      /* 1,2,3,5 → 「1~3·5」 */const rng=a=>{const o=[];a.forEach(v=>{const l=o[o.length-1];if(l&&v===l[1]+1)l[1]=v;else o.push([v,v])});return o.map(r=>r[0]===r[1]?r[0]:r[0]+'~'+r[1]).join('·')};
      BADG.forEach(g=>{if(!inV(g.x,g.y,20)){if(!g.S.every(t=>t.on))OFF.push({x:g.x,y:g.y,p:g.p,t:rng(g.S.filter(t=>!t.on).map(t=>t.no))+'단계',z:g.p.zone});return}const on=g.S.find(t=>t.on),left=g.S.filter(t=>!t.done||t.on),dn=g.S.filter(t=>t.done&&!t.on);
        /* 누르면: 이 묶음에서 지금 단계 다음(없으면 첫) 단계로 */const ci=g.S.findIndex(t=>t.on);const go=(ci>=0?g.S[ci+1]:null)||g.S.find(t=>!t.on)||g.S[0];
        const txt=g.S.length===1?(dn.length?'✓':String(g.S[0].no)):(left.length?rng(left.map(t=>t.no)):'')+(dn.length?(left.length?' · ':'')+'✓'+rng(dn.map(t=>t.no)):'');
        pins+='<button class="amcs'+(on?' on':'')+(!on&&g.S.some(t=>t.nx)?' nx1':'')+(!left.length?' fin':'')+(g.S.length>1?' grp':'')+'" data-amst="'+go.id+'" style="left:'+g.x+'px;top:'+g.y+'px" title="'+esc(g.S.map(t=>t.no+'단계 「'+t.n+'」'+(t.done?' ✓':'')).join('\n'))+'">'+(g.S.length>1?'🔗 ':'')+txt+(g.S.length>1?'단계':'')+'</button>'})}}
    if(FO){const fp=FO.P.filter(p=>p.c===A.c);const KN={g:'받는 곳',ob:'할 일',r:'반납'};
      fp.forEach(p=>{const x=X(p),y=Y(p);if(!inV(x,y,6))OFF.push({x,y,p,t:KN[p.kind]||'할 일',z:p.zone,me:1})});FO.P.filter(p=>p.c!==A.c).forEach(p=>OCS.push({c:p.c,p,t:KN[p.kind]||'할 일',me:1}));
      /* 아이콘 뜻(지금 고른 퀘스트에 있는 것만): 받기 → 할 일 → 반납 */const KS=new Set(FO.P.map(p=>p.kind));const icoLine=[KS.has('g')?QMK.g+'받기':'',KS.has('ob')?'⚔️할 일':'',KS.has('r')?QMK.r+'반납':''].filter(Boolean).join(' → ');
      /* 할 일 구역: 노란 점선 동그라미 (wythic처럼) */const rr=Math.max(16,Math.min(70,11*2**(A.z-2)));fp.filter(p=>p.kind==='ob').forEach(p=>{const ex=p.rx?Math.max(14,p.rx*s):rr*1.35,ey=p.ry?Math.max(12,p.ry*s):rr;svg+='<ellipse cx="'+X(p)+'" cy="'+Y(p)+'" rx="'+ex+'" ry="'+ey+'" class="amob"/>'});
      /* 🧭 길 안내(내비처럼): 같은 지역 안이면 실제 길·지형 격자로 경로를 그리고, 가운데에 방향 화살표, 위에 거리·시간 */
      /* 지금 자리 → 받는 곳(탈 것이 있을 때만) · 다른 대륙으로 넘어가는 구간 */
      {const LP=amOrigin(c);const sq=(LP?[LP]:[]).concat(FO.P);for(let i=1;i<sq.length;i++){const a=sq[i-1],b=sq[i];if(a.c===b.c&&!a.me)continue;const G=amLeg(c,a,b);if(G&&G.mix)legDraw(G);else if(i===1&&a.me&&ui.amseq&&a.c===b.c&&A.c===a.c)segs([a,b],'amrt')}}
      if(fp.length>1){let tot=0,est=false,anyFar=false;const AR=[];
        for(const g of amNavLegs(fp,A.c)){const pts=g.pts,L=g.L;const TG=(g.far||g.est)?amLeg(c,pts[0],pts[pts.length-1]):null;const far=g.far||!!(TG&&TG.mix);if(!far)tot+=L;else anyFar=true;if(g.est)est=true;
          const pl=pts.map(p=>X(p).toFixed(1)+','+Y(p).toFixed(1)).join(' ');
          if(TG&&TG.mix)legDraw(TG);else if(far)svg+='<polyline points="'+pl+'" class="amfq far"/>';
          else if(pts.length>2)svg+='<polyline points="'+pl+'" class="amnv0"/><polyline points="'+pl+'" class="amnv"/>';
          else svg+='<polyline points="'+pl+'" class="amfq"/>';
          /* 구간 가운데 화살표 */if(!far&&L*s>60){let h=L/2;for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k].x-pts[k-1].x,pts[k].y-pts[k-1].y);if(h<=d||k===pts.length-1){const f=d?Math.min(1,h/d):0,mx=pts[k-1].x+(pts[k].x-pts[k-1].x)*f,my=pts[k-1].y+(pts[k].y-pts[k-1].y)*f;AR.push([(mx-left)*s,(my-top)*s,Math.atan2(pts[k].y-pts[k-1].y,pts[k].x-pts[k-1].x)]);break}h-=d}}}
        AR.forEach(r=>{if(inV(r[0],r[1],10))pins+='<i class="amar" style="left:'+r[0].toFixed(1)+'px;top:'+r[1].toFixed(1)+'px;--a:'+r[2].toFixed(3)+'rad"></i>'});
        /* 거리·시간: 우리 지도 0.48칸 = 1야드, 달리기 7야드/초, 40레벨 탈것(60%) 11.2야드/초 */
        const yd=tot/0.48;{const mn=v=>Math.max(1,Math.round(yd/v/60));const tb=el.querySelector('.amtop');const nTop=tb?Math.max(8,Math.round(tb.getBoundingClientRect().bottom-el.getBoundingClientRect().top)-14):10;const yy=v=>(Math.round(v/10)*10).toLocaleString();
          /* 이번 퀘스트: 같은 대륙에서 걷는 길이면 야드·분, 배·비행·다른 대륙이면 비행·배를 넣은 시간 */const offC=FO.P.some(p=>p.c!==A.c);const qT=(offC||anyFar)?amTrvSum(c,FO.P,'q'+FO.q.id):null;
          const qTxt=qT&&qT.t>0?'약 '+trvMin(qT.t)+(Object.keys(qT.K).length?'('+amTrvK(qT.K)+')':'')+(offC?' · 다른 대륙까지':''):yd>=60?'<b>'+(est?'약 ':'')+yy(yd)+'야드</b> · '+(c.lv>=40?'탈것 '+mn(11.2)+'분':'걸어서 '+mn(7)+'분'):'한자리에서 끝나요';
          if(chainCS&&chainCS.length>1){
            /* 연계: 몇 단계째인지 → 이번 퀘스트(아이콘 뜻) → 번호·점선 뜻 · 남은 단계 이동(비행·배 포함) */const CT=amTrvSum(c,chainCS.slice(Math.max(0,chainCI+1)).reduce((a,st2)=>a.concat(st2.P),FO.P.slice(-1)),'c'+chainCS.map(x=>x.id).join(',')+'|'+chainCI);const left=chainCS.length-Math.max(0,chainCI+1);
            ui._chT={k:chainCS.map(x=>x.id).join(','),left,t:CT.t,K:CT.K};
            pins+='<div class="amnvi amchn one" style="top:'+nTop+'px;left:'+amVisCx(el)+'px">🔗 <b>'+(chainCur||1)+'/'+(chainAll||chainN)+'단계</b> · '+qTxt+'</div>'}
          else if(fp.length>1||offC)pins+='<div class="amnvi amchn one" style="top:'+nTop+'px;left:'+amVisCx(el)+'px">🧭 '+icoLine+' · '+qTxt+'</div>'}}
      const put=[];fp.forEach(p=>{let x=X(p),y=Y(p);const x0=x,y0=y;let k=0;while(put.some(q=>Math.abs(q[0]-x)<30&&Math.abs(q[1]-y)<30)&&k<6){x+=(k%2?-1:1)*(34+17*k);k++}
        /* 받는 NPC=반납 NPC처럼 같은 이름이 바로 옆에 있으면 이름은 한 번만 */const dup=k>0&&put.some(q=>q[2]===p.nm&&Math.abs(q[3]-x0)<4&&Math.abs(q[4]-y0)<4);put.push([x,y,p.nm,x0,y0]);/* 받는 곳=반납처럼 같은 자리면 옆으로 비켜 둘 다 보이게 */
        pins+='<span class="amf k-'+p.kind+(k%2?' up':'')+'" style="left:'+x+'px;top:'+y+'px">'+AMIC[p.kind]()+(dup?'':'<i><b>'+({g:'받기',ob:'할 일',r:'반납'}[p.kind]||'')+'</b> '+esc(p.nm||'')+'</i>')+'</span>'})}
    /* ➜ 화면 밖 단계·할 일: 보이는 지도(옆·아래 칸 빼고) 가장자리에 화살표 표 — 누르면 그쪽으로 옮김. 다른 대륙은 왼쪽 아래 「🌍 칼림도어 · 7단계」 */
    if(OFF.length||OCS.length){const R0=el.getBoundingClientRect();let VW=W,VH=H;const pn=document.getElementById('ampanel');
      if(pn&&pn.offsetHeight){const pr=pn.getBoundingClientRect();if(pr.width<W*.7&&pr.left>R0.left)VW=Math.min(W,pr.left-R0.left);else if(pr.top>R0.top+120)VH=Math.min(H,pr.top-R0.top)}
      const tb=el.querySelector('.amtop');const T0=(tb?tb.getBoundingClientRect().bottom-R0.top:40)+(FO?(VW<600?92:52):6);
      const xL=14,xR=VW-60,yT=Math.min(T0,VH/2-20),yB=VH-14,cx0=(xL+xR)/2,cy0=(yT+yB)/2;const go=p=>p.c+'|'+Math.round(p.x)+'|'+Math.round(p.y);
      const E=[];OFF.forEach(o=>{const dx=o.x-cx0,dy=o.y-cy0;let t=Infinity;if(dx>0)t=Math.min(t,(xR-cx0)/dx);if(dx<0)t=Math.min(t,(xL-cx0)/dx);if(dy>0)t=Math.min(t,(yB-cy0)/dy);if(dy<0)t=Math.min(t,(yT-cy0)/dy);if(!isFinite(t))return;
        const px=cx0+dx*t,py=cy0+dy*t;const e=E.find(q=>Math.hypot(q.x-px,q.y-py)<46);const lb=o.t+(o.z?' · '+o.z:'');if(e){if(!e.l.includes(lb))e.l.push(lb);if(o.me)e.me=1;return}
        E.push({x:px,y:py,a:Math.atan2(dy,dx),l:[lb],p:o.p,me:o.me,sd:px>=xR-1?'r':px<=xL+1?'l':py<=yT+1?'t':'b'})});
      E.forEach(e=>{const tf={r:'translate(-100%,-50%)',l:'translate(0,-50%)',t:'translate(-50%,0)',b:'translate(-50%,-100%)'}[e.sd];
        pins+='<button class="amoff'+(e.me?' me':'')+'" data-amgo="'+go(e.p)+'" style="left:'+e.x.toFixed(0)+'px;top:'+e.y.toFixed(0)+'px;transform:'+tf+'" title="그쪽으로 지도 옮기기"><i style="transform:rotate('+e.a.toFixed(2)+'rad)">➜</i>'+esc(e.l.slice(0,2).join(' / '))+(e.l.length>2?' 외 '+(e.l.length-2):'')+'</button>'});
      const OC={};OCS.forEach(o=>{(OC[o.c]=OC[o.c]||{p:o.p,me:0,L:[]});const g=OC[o.c];if(o.me&&!g.me){g.me=1;g.p=o.p}if(!g.L.includes(o.t))g.L.push(o.t)});
      Object.entries(OC).forEach(([cc,g],i)=>{pins+='<button class="amoff oc'+(g.me?' me':'')+'" data-amgo="'+go(g.p)+'" style="left:'+xL+'px;top:'+(yB-46-i*38)+'px;transform:translate(0,-100%)" title="'+esc(AM_CN[cc]||cc)+' 지도로">🌍 '+esc(AM_CN[cc]||cc)+' · '+esc(g.L.slice(0,3).join(' · '))+(g.L.length>3?' 외 '+(g.L.length-3):'')+'</button>'})}
    /* 지금 보고 있는 지역 (가운데 기준) */let cur='';if(A.z>=1.5){let best=1e9;const ZC=new Set();for(const z in MAPZ){const t=MAPZ[z];const ox=A.c==='ek'?A.cx+8192:A.cx;const px=(ox-t[0])/t[1],py=(A.cy-t[2])/t[3];if(px<0||px>100||py<0||py>100)continue;const q=toAtlas(z,'50,50');if(!q||q.c!==A.c)continue;if(BIGZ.test(z)||ZALIAS[z])continue;ZC.add(z);/* 겹치는 지역 상자 중 가운데 쪽에 더 깊이 들어간 지역 */const sc=-Math.min(px,100-px,py,100-py);if(sc<best){best=sc;cur=z}}
      /* 상자가 겹치면: 가장 가까운 실제 지점(퀘스트 NPC·몹)이 속한 지역 */if(ZC.size>1){const S=zoneSamples();if(S){let bd=1e18,bz='';for(const p of S){if(p[1]!==A.c||!ZC.has(p[0]))continue;const d=(p[2]-A.cx)**2+(p[3]-A.cy)**2;if(d<bd){bd=d;bz=p[0]}}if(bz)cur=bz}}}
    pins+=cur?'<button class="amcur" data-amzi="'+esc(cur)+'">🗺️ '+esc(cur)+' <b>정보 ›</b></button>':'';
    /* 📍 내 지도 메모 */((c.notes&&c.notes.p)||[]).forEach((n,i)=>{if(n.c!==A.c)return;const x=(n.x-left)*s,y=(n.y-top)*s;if(x<-40||y<-40||x>W+40||y>H+40)return;pins+='<button class="amk amnote" data-amnote="'+i+'" style="left:'+x+'px;top:'+y+'px">📍<i>'+esc((n.t||'메모').slice(0,14))+'</i></button>'});
    st.P.innerHTML=(svg?'<svg class="amsvg" width="'+W+'" height="'+H+'">'+svg+'</svg>':'')+pins;st.vis=vis}
  st.draw=draw;draw();
  const zoomAt=(dz,px,py)=>{const A=ui.am,s=2**(A.z-3),W=el.clientWidth,H=el.clientHeight;const ax=A.cx+(px-W/2)/s,ay=A.cy+(py-H/2)/s;A.z+=dz;clamp();const s2=2**(A.z-3);A.cx=ax-(px-W/2)/s2;A.cy=ay-(py-H/2)/s2;draw()};
  st.zoomAt=zoomAt;
  el.addEventListener('pointerdown',e=>{if(e.target.closest('.amctl,#ampanel,.amtop,.ampop,.amexit,.amleg'))return;el.setPointerCapture(e.pointerId);st.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(st.ptr.size===1)st.drag={x:e.clientX,y:e.clientY,dx:0,dy:0,t:e.target};else{const [a,b]=[...st.ptr.values()];const r=el.getBoundingClientRect();st.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),r:1,cx:(a.x+b.x)/2-r.left,cy:(a.y+b.y)/2-r.top};st.drag=null}});
  el.addEventListener('pointermove',e=>{if(!st.ptr.has(e.pointerId))return;st.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(st.pinch&&st.ptr.size>=2){const [a,b]=[...st.ptr.values()];st.pinch.r=Math.hypot(a.x-b.x,a.y-b.y)/st.pinch.d;const o=st.pinch.cx+'px '+st.pinch.cy+'px';st.L.style.transformOrigin=st.P.style.transformOrigin=o;st.L.style.transform=st.P.style.transform='scale('+st.pinch.r+')';return}
    if(st.drag){st.drag.dx=e.clientX-st.drag.x;st.drag.dy=e.clientY-st.drag.y;st.L.style.transform=st.P.style.transform='translate('+st.drag.dx+'px,'+st.drag.dy+'px)'}});
  const up=e=>{if(!st.ptr.has(e.pointerId))return;st.ptr.delete(e.pointerId);const r=el.getBoundingClientRect();
    if(st.pinch){if(st.ptr.size===0){const p=st.pinch;st.pinch=null;st.L.style.transformOrigin=st.P.style.transformOrigin='';zoomAt(Math.log2(Math.max(.2,p.r)),p.cx,p.cy)}return}
    const d=st.drag;st.drag=null;if(!d)return;
    if(Math.abs(d.dx)+Math.abs(d.dy)<6){const nb=d.t.closest&&d.t.closest('[data-amnote]');if(nb){ui.sheet='note:'+nb.dataset.amnote;ui._shAt=Date.now();rerender(true);return}
      if(ui.ampin&&!(d.t.closest&&d.t.closest('.amctl,.amtop,#ampanel,.ampop,.amexit,.amcur,.amleg,.amnvi'))){const A=ui.am,s=2**(A.z-3),W=el.clientWidth,H=el.clientHeight;const ax=A.cx-W/2/s+(e.clientX-r.left)/s,ay=A.cy-H/2/s+(e.clientY-r.top)/s;
        c.notes=c.notes||{};c.notes.p=c.notes.p||[];c.notes.p.push({c:A.c,x:Math.round(ax*10)/10,y:Math.round(ay*10)/10,t:'',at:Date.now()});ui.ampin=false;save();ui.sheet='note:'+(c.notes.p.length-1);ui.noteNew=1;ui._shAt=Date.now();rerender(true);return}
      const k=d.t.closest&&d.t.closest('[data-amk],[data-amz],[data-amh],[data-amzi],[data-amcl],[data-amst],[data-amgo]');
      if(k&&k.dataset.amcl){ui.amcl=+k.dataset.amcl;ui.amsel=null;ui.amhub=null;ui.amzone=null;const o=st.cl[ui.amcl];if(ui.am.z<3.2){zoomAt(Math.min(1,3.4-ui.am.z),o.x,o.y);ui.amcl=null}else{draw();amPanel({kind:'cl',ps:o.m.map(i=>st.vis[i])})}return}
      /* ➜ 화면 밖 표: 그 자리를 보이는 지도 가운데로(옆·아래 칸 빼고) · 다른 대륙이면 대륙도 바꿈 */if(k&&k.dataset.amgo){const [cc,gx,gy]=k.dataset.amgo.split('|');const A=ui.am;if(A.c!==cc){A.c=cc;A.z=Math.min(A.z,2.2)}const s2=2**(A.z-3),W=el.clientWidth,H=el.clientHeight;let VW=W,VH=H;const pn=document.getElementById('ampanel');if(pn&&pn.offsetHeight){const pr=pn.getBoundingClientRect();if(pr.width<W*.7&&pr.left>r.left)VW=Math.min(W,pr.left-r.left);else if(pr.top>r.top+120)VH=Math.min(H,pr.top-r.top)}A.cx=+gx+(W/2-VW/2)/s2;A.cy=+gy+(H/2-VH/2)/s2;draw();return}
      if(k&&k.dataset.amst){ui.amq=+k.dataset.amst;ui.amsel=null;ui.amhub=null;ui.amzone=null;draw();amPanel({kind:'focus'});return}
      if(k&&k.dataset.amzi){ui.amzone=k.dataset.amzi;ui.amsel=null;ui.amhub=null;draw();amPanel({kind:'zone',zone:ui.amzone});return}
      if(k&&k.dataset.amz){const a=toAtlas(k.dataset.amz,'50,50');if(a){ui.am={c:a.c,z:2,cx:a.x,cy:a.y};ui.amsel=null;ui.amzone=k.dataset.amz;draw();amPanel({kind:'zone',zone:ui.amzone})}return}
      if(k&&k.dataset.amh){ui.amzone=null;ui.amsel=null;if(!ui.amall&&!ui.amq){ui.amstep=Math.max(0,st.route.findIndex(x=>x.no===+k.dataset.amh));ui.amhub=null;draw();amPanel(amStepP(st.route));return}ui.amhub=+k.dataset.amh;draw();amPanel(st.route.find(x=>x.no===ui.amhub));return}
      if(k&&k.dataset.amk){ui.amzone=null;ui.amsel=+k.dataset.amk;ui.amhub=null;draw();amPanel(st.vis[ui.amsel]);return}
      const now=Date.now();if(now-st.tap<320){st.tap=0;zoomAt(1,e.clientX-r.left,e.clientY-r.top)}else{st.tap=now;st.L.style.transform=st.P.style.transform=''}return}
    const s=2**(ui.am.z-3);ui.am.cx-=d.dx/s;ui.am.cy-=d.dy/s;draw()};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{if(e.target.closest('#ampanel,.ampop'))return;e.preventDefault();const r=el.getBoundingClientRect();zoomAt(e.deltaY<0?.5:-.5,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  el.querySelectorAll('[data-am]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const r=el.getBoundingClientRect();const k=b.dataset.am;
    if(k==='full'){ui.amfull=!ui.amfull;document.body.classList.toggle('amfull',!!ui.amfull);if(ui.amfull){try{history.pushState({amfull:1},'')}catch(e){}}else if(history.state&&history.state.amfull){try{history.back()}catch(e){}}rerender(true);return}
    if(k==='pin'){ui.ampin=!ui.ampin;b.classList.toggle('on',!!ui.ampin);el.classList.toggle('pinmode',!!ui.ampin);toast(ui.ampin?'📍 메모를 남길 자리를 지도에서 눌러 주세요':'메모 남기기를 껐어요');return}
    if(k==='leg'||k==='legx'){ui.amleg=!ui.amleg;const LB=el.querySelector('.amlegb');if(LB)LB.classList.toggle('on',!!ui.amleg);const L=el.querySelector('.amleg');if(L)L.classList.toggle('on',!!ui.amleg);return}
    if(k==='in')zoomAt(1,r.width/2,r.height/2);else if(k==='out')zoomAt(-1,r.width/2,r.height/2);else{ui.am=amHome(c);ui.amq=null;draw();amPanel(null)}}));
  if(ui.amq)amPanel({kind:'focus'});else if(ui.amzone)amPanel({kind:'zone',zone:ui.amzone});else if(ui.amhub&&st.route.find(x=>x.no===ui.amhub))amPanel(st.route.find(x=>x.no===ui.amhub));else if(ui.amsel!=null&&st.vis&&st.vis[ui.amsel])amPanel(st.vis[ui.amsel]);else if(!ui.amall&&st.route.length&&st.route[0].S)amPanel(amStepP(st.route));else if(ui.amall&&st.route.length&&st.route[0].S)amPanel({kind:'allhint',n:st.route.length})}
/* 한 곳씩 보기 카드: 지금 곳 + 이전·다음 */
function amStepP(R){const i=Math.max(0,Math.min(ui.amstep||0,R.length-1));return Object.assign({},R[i],{grp:null,step:{i,n:R.length}})}
function amRow(c,q,id){return '<div class="amrow"><button class="lhq" data-a="qopen" data-k="'+(id||q.id)+'"><span class="qlv '+lvCls(q.lv,c.lv)+'">'+q.lv+'</span><span class="t"><b>'+esc(q.n||q.nm)+'</b><span>'+esc(((q.o||'').length>60?(q.o||'').slice(0,58)+'…':(q.o||'')))+'</span></span></button>'+(QDB&&QDB.get(id||q.id)?'<button class="amgo" data-a="amq" data-k="'+(id||q.id)+'" title="지도에 할 일 위치 보기">📍</button>':'')+'</div>'}
function amPx(box){const cd=box.querySelector('.card');if(cd&&!cd.querySelector('.ampx'))cd.insertAdjacentHTML('afterbegin','<button class="ampx" data-a="ampx" aria-label="닫기">✕</button>')}
function amPanel(p){const box=document.getElementById('ampanel');if(!box)return;const c=me();if(p!==ui._amp){ui.amdg=null;ui._amp=p}if(!p){box.innerHTML='';const am=document.querySelector('.am');if(am)am.classList.remove('amfoc');return}setTimeout(()=>amPx(box),0);
  {const am=document.querySelector('.am');if(am)am.classList.toggle('amfoc',p.kind==='focus')}
  if(p.kind==='focus'){const FO=amFocus(ui.amq);if(!FO){box.innerHTML='';return}const q=FO.q;
    const refit=()=>{if(!ui.amfit)return;ui.amfit=0;const v=amFitV(FO);if(v&&AM&&AM.draw){ui.am=v;AM.draw()}};
    if((me().amst||'step')==='step'){box.innerHTML=amStepPanel(me(),FO);requestAnimationFrame(refit);return}
    box.innerHTML='<div class="card amcard"><div class="amh2"><b>📍 '+esc(q.n)+'</b>'+amStyleSeg()+'<button class="btn sm ghost" data-a="amq" data-k="">끄기</button></div><p class="mute">'+FO.P.map(x=>AMIC[x.kind]()+' '+esc(x.nm||'')).join(' → ')+'</p>'
     +(FO.P.some(x=>x.kind==='ob')?'':'<p class="mute">할 일 위치 자료가 없어서 받는 곳·반납하는 곳만 보여요.</p>')+'</div>';requestAnimationFrame(refit);return}
  if(p.kind==='cl'){box.innerHTML='<div class="card amcard">'+p.ps.map(x=>'<div class="amh"><b>'+AMIC[x.kind]()+' '+esc(x.nm||'')+'</b><span class="mute">'+esc(x.zone)+'</span></div>'+x.qs.sort((a,b)=>a.lv-b.lv).map(q=>amRow(c,q)).join('')).join('<hr class="amhr">')+'</div>';amPx(box);return}
  if(p.kind==='zone'){box.innerHTML='<div class="card amcard">'+zoneInfo(c,p.zone,{title:1,btn:1})+'</div>';return}
  if(p.kind==='allhint'){box.innerHTML='<div class="card amcard"><div class="amh"><b>레벨업 다음 '+p.n+'곳</b><span class="mute">번호를 누르면 그 곳에서 할 일이 나와요</span></div><div class="amnav"><button class="btn sm pri" data-a="amall">한 곳씩 보기</button></div></div>';return}
  if(p.kind==='hub'&&p.S){const G=(p.grp||[p]);
    let tv='';if(p.step){const RR=(AM&&AM.route)||[];const r=RR[p.step.i];const LG=amLeg(c,p.step.i>0?RR[p.step.i-1]:amLpos(c),r);ui._amLegs=[LG];tv=amTrvStrip(c,LG,0,p.step.i>0?'':'여기서');
      /* 그리폰·배를 타는 구간이면 타는 곳부터 내리는 곳까지 한눈에 — 아래 칸을 그린 뒤에 맞춤(칸 높이만큼 비켜서) */
      if(ui.amfitleg){ui.amfitleg=0;if(r)requestAnimationFrame(()=>{const mix=!!(LG&&LG.mix);const P=[r];if(mix)LG.segs.forEach(sg=>[sg.P0,sg.P1].forEach(q=>{if(q.c===r.c)P.push(q)}));else{const pv=p.step.i>0?RR[p.step.i-1]:null;if(pv&&pv.c===r.c)P.push(pv)}
        /* 걷는 구간도: 앞 곳과 이 곳이 아래 칸에 안 가리게 맞춤 */const v=amFitP(P,2.6,mix?1:0);if(v&&AM&&AM.draw&&ui.am&&!ui.amq){ui.am=v;AM.draw()}})}}
    box.innerHTML='<div class="card amcard"><div class="amh"><b>'+G.map(g=>g.no).join('·')+'. '+esc(p.nm)+'</b><span class="mute">'+esc(p.zone)+' · '+(ui.amdgr&&DG[ui.amdgr]?'🏰 '+esc(dgKo(DG[ui.amdgr]))+' 동선 ':'레벨업 단계 ')+G.flatMap(g=>g.ks).join('·')+'번째</span></div>'+tv
     +(p.step?'<div class="amnav"><button class="btn sm" data-a="amstp" data-k="-1"'+(p.step.i?'':' disabled')+'>◀ 이전</button><b>'+(p.step.i+1)+' / '+p.step.n+'</b><button class="btn sm pri" data-a="amstp" data-k="1"'+(p.step.i<p.step.n-1?'':' disabled')+'>다음 ▶</button><button class="btn sm ghost" data-a="amall">전체 보기</button></div>':(ui.amall&&!ui.amq?'<div class="amnav"><button class="btn sm ghost" data-a="amall">한 곳씩 보기</button></div>':''))
     +(()=>{const IT=G.flatMap(g=>g.S).flatMap(s0=>s0.items.map(it=>[s0,it]));const few=IT.length<=2;return IT.map(([s0,it])=>{const ty=s0.mix?it.type:s0.type;return amRow(c,{n:RST[ty][0]+' · '+it.q.nm,lv:it.q.lv,o:qSum(c,it.q.id,ty)},it.q.id)}).join('')})()
     +'</div>';return}
  if(p.kind==='hub'){const H=p.H;const rows=[...H.turn.filter(x=>!x.done).map(x=>[x,1]),...H.get.filter(x=>!x.done).map(x=>[x,0])];
    box.innerHTML='<div class="card amcard"><div class="amh"><b>'+p.no+'. '+esc(p.nm)+'</b><span class="mute">'+esc(p.zone)+' · '+QMK.g+'받기 '+H.get.filter(x=>!x.done).length+(H.turn.filter(x=>!x.done).length?' · '+QMK.r+'반납 '+H.turn.filter(x=>!x.done).length:'')+'</span></div>'
     +rows.map(([x,t])=>amRow(c,{n:(t?'❓ ':'')+x.q.nm,lv:x.q.lv,o:t?((x.rv||'')+'에게 반납'):''},x.q.id)).join('')+'</div>';return}
  if((p.kind==='dg'||p.kind==='dgd')&&p.ds&&p.ds.length>1&&!ui.amdg){
    box.innerHTML='<div class="card amcard"><div class="amh"><b>🏰 '+esc(p.nm)+'</b><span class="mute">'+esc(p.zone)+' 입구 근처 · 안에 던전 '+p.ds.length+'곳</span></div>'
     +p.ds.map(d=>{const S=dgState(c,d);return '<button class="amdgw" data-a="amdg" data-k="'+d.slug+'"><b>'+esc(d.ko)+'</b><small>Lv '+d.lo+'–'+d.hi+' · '+(S.Q.length?'퀘스트 '+S.done.length+'/'+S.Q.length:'던전 퀘스트 없음')+(S.inLog.length?' · 퀘스트창 '+S.inLog.length:'')+(S.ups.length?' · 내 장비 '+S.ups.length:'')+'</small>'+(S.all?'<span class="dgok">✅</span>':'')+'<i>›</i></button>'}).join('')+'</div>';return}
  if(p.kind==='dg'||p.kind==='dgd'){const d=(ui.amdg&&p.ds&&p.ds.find(x=>x.slug===ui.amdg))||p.d,S=dgState(c,d);
    box.innerHTML='<div class="card amcard"><div class="amh"><b>🏰 '+esc(d.ko)+(S.all?' <span class="dgok">✅ 던전 퀘스트 다 했어요</span>':'')+'</b><span class="mute">Lv '+d.lo+'–'+d.hi+' · '+esc(p.zone)+' 입구 근처 · '+(S.Q.length?'퀘스트 '+S.done.length+'/'+S.Q.length:'던전 퀘스트 없음')+'</span></div>'
     +(S.inLog.length?'<h4 class="amh4">📜 퀘스트창에 있는 것 '+S.inLog.length+'</h4>'+S.inLog.map(q=>amRow(c,{n:((QDB&&QDB.get(q.id))||{}).n||q.nm,lv:q.lv,o:(qpHtml(c,q.id)?'진행 '+((c.qp||{})[q.id]||[]).map(o=>o[0]+'/'+o[1]).join(' · '):'')},q.id)).join(''):'')
     +(!S.all&&S.left.length>S.inLog.length?'<p class="mute">아직 안 받은 던전 퀘스트 '+(S.left.length-S.inLog.length)+'개 — 던전 화면 퀘스트 탭에서 볼 수 있어요</p>':'')
     +(S.ups.length?'<h4 class="amh4">⚔️ 여기서 얻을 내 장비 '+S.ups.length+'</h4>'+S.ups.slice(0,4).map(x=>'<div class="amit">'+itIcon(x.it)+'<span><b>'+itName(x.it)+'</b><small>'+esc(SLOT_KO[x.b.s]||'')+' · +'+(x.b.g>=10?Math.round(x.b.g):x.b.g.toFixed(1))+'</small></span></div>').join(''):'<p class="mute">여기서 바꿀 장비는 없어요</p>')
     +'<div class="amdgb">'+(p.ds&&p.ds.length>1?'<button class="btn sm ghost" data-a="amdg" data-k="">‹ 다른 날개</button>':'')+'<button class="btn sm" data-a="dgo" data-k="'+d.slug+'">던전 공략·템 보기 ›</button></div></div>';return}
  if(p.kind==='mo'||p.kind==='mr'||p.kind==='mrd'){box.innerHTML='<div class="card amcard"><div class="amh"><b>'+AMIC[p.kind]()+' '+esc(p.nm||'')+'</b><span class="mute">📜 내 퀘스트 · '+(p.kind==='mo'?(p.mob&&p.mob!==p.nm?esc(p.mob)+' 잡으면 나와요':'할 일 자리'):p.kind==='mrd'?'다 했어요 · 반납하러 가세요':'반납하는 곳')+' · '+esc(zn(p.zone||''))+'</span></div>'
     +p.qs.map(q=>amRow(c,{n:q.n,lv:q.lv,o:((c.qp||{})[q.id]?'진행 '+((c.qp||{})[q.id]).map(o=>o[0]+'/'+o[1]).join(' · ')+' · ':'')+(q.o||'')},q.id)).join('')+'</div>';return}
  const t=p.kind==='fp'?'🦅 비행 조련사':p.kind==='inn'?'🏠 여관 주인':p.kind==='tr'?AMIC.tr()+' 직업 교관':p.kind==='r'?QMK.r+' 반납하는 곳':QMK.g+' 받는 곳';
  box.innerHTML='<div class="card amcard"><div class="amh"><b>'+esc(p.nm||'')+'</b><span class="mute">'+t+' · '+esc(zn(p.zone))+'</span></div>'
   +(p.qs.length?p.qs.sort((a,b)=>a.lv-b.lv).map(q=>amRow(c,q)).join(''):'<p class="mute">'+(p.kind==='fp'?'처음 가면 말 걸어서 비행 경로를 열어 두세요':p.kind==='tr'?'새 기술을 배우러 오는 곳이에요':'귀환석을 여기 맞출 수 있어요')+'</p>')+'</div>'}

/* ===== 지역 정보: 이 지역에서 얻는 장비(퀘스트 보상·몹 드랍)·이동·사냥터 ===== */
let SRCIT=null;function srcItems(){if(SRCIT)return SRCIT;SRCIT=new Map();ITEMS.forEach(it=>it.src.forEach(i=>{let a=SRCIT.get(i);if(!a)SRCIT.set(i,a=[]);a.push(it)}));return SRCIT}
function zoneItems(c,zone){const L=c.lv;const out=new Map();let nq=0,nd=0;
  const put=(it,how,lv,kind)=>{if(!it||!it.sl||!usable(it,c)||it.ob>L+4)return;if(kind==='q')nq++;else nd++;const b=bestSlot(it,c);const o={it,how,lv:Math.max(lv||0,it.ob||0),g:b?b.g:0,s:b&&b.s,kind};const p=out.get(it.id);if(!p||o.g>p.g)out.set(it.id,o)};
  if(QDB)for(const q of QDB.values()){if(!(zEq(q.z,zone)||(q.g&&zEq(q.g[1],zone)))||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;const r=qRw(q.id);
    for(const x of [...(r.ch||[]),...(r.fx||[])])put(IT.get(x[0]),'퀘스트 「'+q.n+'」',Math.max(q.m||0,(q.lv||0)-3),'q')}
  const nz=(WLD&&WLD.nz)||{};const SI=srcItems();
  SRC.forEach((s,i)=>{if(!s||s.k!==3)return;const m=s.label.match(/\(([^)]+)\)$/);const id=(s.href.match(/npc=(\d+)/)||[])[1];const z=m?m[1]:id?nz[id]:null;if(!zEq(z,zone))return;
    (SI.get(i)||[]).forEach(it=>put(it,s.label.replace(/^드랍 · /,'').replace(/ \([^)]+\)$/,'')+' 처치',0,'d'))});
  return {list:[...out.values()],nq,nd}}
function zoneInfo(c,zone,opt){opt=opt||{};const L=c.lv;
  const qs=QDB?[...QDB.values()].filter(q=>(zEq(q.z,zone)||(q.g&&zEq(q.g[1],zone)))&&qdbOk(c,q)):[];const lv=qs.map(q=>q.lv).filter(x=>x>0).sort((a,b)=>a-b);
  const lo=lv[Math.floor(lv.length*.1)]||0,hi=lv[Math.min(lv.length-1,Math.floor(lv.length*.9))]||0;const left=qs.filter(q=>!mqDone(c,q)).length;
  const now=qs.filter(q=>!mqDone(c,q)&&(q.m||0)<=L&&q.lv>=L-5&&q.lv<=L+3).length;
  const Z=zoneItems(c,zone);const good=Z.list.filter(x=>x.g>.01).sort((a,b)=>b.g-a.g);
  let h=(opt.title?'<div class="amh"><b>'+esc(zone)+(lo?' <small class="mute">Lv '+lo+'–'+hi+'</small>':'')+'</b><span class="mute">'+QMK.g+' 지금 할 퀘 '+now+' · 남은 퀘 '+left+'</span></div>':'');
  h+='<h5 class="zh">⭐ 나한테 좋은 장비 '+(good.length?good.length+'개':'')+'</h5>';
  h+=good.length?good.slice(0,opt.n||6).map(x=>'<button class="zit" data-a="info" data-k="'+x.it.id+'">'+itIcon(x.it)+'<span class="t">'+itName(x.it)+'<span>'+esc(SLOT_KO[x.s]||'')+' · '+esc(x.how)+'</span></span><span class="qlv '+lvCls(x.lv,L)+'">'+(x.lv||'?')+'</span></button>').join('')
    :'<p class="mute">지금 끼고 있는 것보다 좋은 장비는 여기 없어요.</p>';
  h+='<p class="mute zsum">지금 레벨(+4까지)에 이 지역에서 얻는 장비: 퀘스트 보상 '+Z.nq+'개 · 몹 드랍 '+Z.nd+'개 · 내 직업이 쓸 수 있는 것만</p>';
  if(WLD){const f=WLD.fp.find(x=>zEq(x[1],zone)),i=WLD.inn.find(x=>zEq(x[1],zone)),T=(WLD.tr[c.cls]||[]).find(x=>zEq(x[1],zone));
    if(f||i||T)h+='<h5 class="zh">🧭 이동·편의</h5><p class="zmv">'+(f?'🦅 '+esc(f[0])+' '+xyTxt(f[2])+'<br>':'')+(i?'🏠 '+esc(i[0])+' '+xyTxt(i[2])+'<br>':'')+(T?'<img class="qmk" src="img/ui-book.png" alt=""> '+esc(T[0])+' '+xyTxt(T[2]):'')+'</p>';
    const M=(WLD.mob[zone]||WLD.mob[Object.keys(WLD.mob).find(k=>zEq(k,zone))]||[]).filter(m=>m[1]<=L+1&&m[2]>=L-1).slice(0,3);if(M.length)h+='<h5 class="zh">⚔️ 내 레벨 사냥터</h5><p class="zmv">'+M.map(m=>esc(m[0])+' <span class="qlv '+lvCls(m[2],L)+'">'+(m[1]===m[2]?m[1]:m[1]+'–'+m[2])+'</span> '+m[4]+', '+m[5]+' · '+m[3]+'마리쯤').join('<br>')+'</p>'}
  if(opt.btn)h+='<button class="btn sm ghost full" data-a="zq" data-k="'+esc(zone)+'">이 지역 퀘스트 목록 ›</button>';
  return h}

/* ===== 레벨업 도우미: 직업 퀘스트 · 교관 · 던전 · 이동 · 사냥터 ===== */
let WLD=null,WLD_LOAD=false;
function wldLoad(force){if(WLD||WLD_LOAD||!dTry('wld',force))return;WLD_LOAD=true;dGet('data/qdb/world.json?v='+D_VER.world,'json').then(j=>{WLD=j||{fp:[],inn:[],tr:{},mob:{}};delete DERR.wld;/* 홈 마을 칸·직업 탭 교관도 이 자료를 씀 · 열린 툴팁 코드 창(wfr)도 새 동선으로 · 던전 퀘스트 탭 「🧭 이 던전 퀘스트 동선」도(던전 화면에서 새로고침하면 이 자료 없이 먼저 그려져 카드가 빠졌음) */if(me()&&!ui.onb&&(ui.tab==='quest'||ui.tab==='home'||ui.tab==='class'||ui.tab==='dungeon'||ui.sheet==='wfr'))rerender(true)}).catch(()=>{WLD_LOAD=false;DERR.wld=Date.now()})}
const CAPITAL={human:'스톰윈드',dwarf:'아이언포지',gnome:'아이언포지',nightelf:'다르나서스',skyborne:'스톰윈드'};
const xyTxt=xy=>{const p=(xy||'').split(',');return p.length===2?Math.round(+p[0])+', '+Math.round(+p[1]):''};
function clsQuests(c){if(!QDB)return null;const L=c.lv;const dn=id=>{const q=QDB.get(id);return !q||!qdbOk(c,q)||mqDone(c,q)};
  const out=[],seen=new Set();for(const q of QDB.values()){if(!q.cls||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q)||/행사|축제|침공/.test(q.z||''))continue;if((q.m||0)>L+1||(q.lv||0)>L+5||(q.lv||0)<L-10)continue;
    /* 앞 퀘스트: pre는 모두 끝내야, pre1은 그중 하나만 끝내면 받을 수 있음 (preFirst와 같은 규칙) */
    if(q.pre1&&q.pre1.length&&!preGrpOk(c,q.pre1))continue;if(q.pre&&q.pre.length&&!q.pre.every(dn))continue;if(seen.has(q.n))continue;seen.add(q.n);out.push(q)}
  return out.sort((a,b)=>(a.m||0)-(b.m||0)||a.lv-b.lv)}
/* 야영지 전문기술 물건(1단계, 숙련 20) — 블리자드·가이드에 나온 것만 */
const CAMP={'대장기술':['숯돌 바퀴','힘'],'재봉술':['진영 깃발','정신력 (같은 진영)'],'약초채집':['향초','지능'],'연금술':['마나 샘','마나 회복'],'채광':['자석석','근접 전투력'],'무두질':['야영 의자','치명타 2%'],'응급치료':['응급 상자','체력']};
function restHtml(c){const L=c.lv,X=myXp(c);let h='';
  if(X){const pct=Math.round(X.rest/X.max*100);h+='<p><b>휴식 경험치 '+pct+'%</b> '+(pct>=10?'남았어요 — 쓰는 동안 <b>몹 경험치 2배</b> (퀘스트 보상은 그대로)':'거의 없어요 — 여관·대도시에서 접속을 끊으면 8시간마다 레벨의 5%씩, 최대 150%까지 쌓여요')+'</p>'}
  else h+='<p><b>휴식 경험치</b> 여관·대도시에서 접속을 끊으면 8시간마다 레벨의 5%씩(최대 150%) 쌓이고, 쓰는 동안 몹 경험치가 2배예요. 부캐는 여관에 세워 두세요.</p>';
  h+='<p><b>포근한 침낭</b> '+(L>=14?'':'(14레벨부터) ')+'퀘스트로 얻어요. 쉬면 1분마다 경험치 +1%, 최대 +3% · 1시간마다 쓸 수 있어요.</p>';
  h+='<p><b>야영지</b> 모닥불(요리)을 피우고 앉아서 쉬면 1시간 버프. 한 사람이 물건 1개씩, 모닥불 하나에 3개까지 · 직업 버프와는 겹치지 않아요.</p>';
  const mine=(c.profs||[]).filter(p=>CAMP[p]);if(mine.length)h+='<p class="mute">내 전문기술 물건(숙련 20부터): '+mine.map(p=>esc(p)+' → <b>'+CAMP[p][0]+'</b>('+CAMP[p][1]+')').join(' · ')+'</p>';
  else h+='<p class="mute">전문기술 숙련 20이면 야영지 물건을 만들어요: 대장기술 숯돌 바퀴(힘) · 재봉술 진영 깃발(정신력) · 약초채집 향초(지능) · 채광 자석석(전투력) · 무두질 야영 의자(치명타) 등</p>';
  h+='<p><b>요리 음식</b> 능력치 버프 음식을 먹고 나가세요.</p>';return h}
/* 레거시(포에버 계정 진척도): 캐릭터당 16점. 모험 트리 — 충분한 휴식 5 → 재능 5(그 트리 5점 뒤) → 모험의 전율 5.
   재능은 「특성 포인트를 10레벨보다 일찍(랭크마다 1레벨)」 받고 51점은 그대로라, 55레벨 무렵까지 늘 특성이 최대 5점 더 많음(15레벨 넘어서도 이득).
   셋째 줄(단골 승객·재료 경제학·집중 연구)은 그 트리에 10점을 먼저 넣어야 열림 → 16점으로는 레벨업 세 가지와 같이 못 찍음 */
function legacyHtml(c){const L=c.lv;
  const plan=[['충분한 휴식',5,'휴식 경험치가 4%씩 더 빨리, 더 많이 쌓여요(5점이면 20%)'],['재능',5,'특성 포인트를 일찍 받아요. 5점이면 5레벨부터, 55레벨 무렵까지 특성이 늘 5점 더 많아요'],['모험의 전율',5,'몹을 잡을 때마다 생명력·마나 1%씩 회복(5점이면 5%) → 쉬는 시간이 줄어요 (던전 제외)']];
  const sp='<p class="mute">점수 얻는 곳(모두 65점): 직업마다 25·45·60레벨 27점 · 제작 전문기술 18점 · PvP 12점 · 탐험 2점 · 레이드 3점 · 던전 3점 — '+SPELUNK.map(S=>S[1]+' '+S[2].filter(x=>spDone(c,x)).length+'/'+S[2].length).join(' · ')+' (던전 화면에서 확인)</p>';
  let n=0;return sp+'<p>레벨업용으로 이 순서로 찍으세요 (캐릭터당 16점까지):</p>'+plan.map(p=>{n+=p[1];return '<p><b>'+p[0]+' '+p[1]+'점</b> <span class="mute">누적 '+n+'</span><br><span class="mute">'+p[2]+'</span></p>'}).join('')
   +'<p class="mute">재능은 모험 트리에 5점(충분한 휴식)을 먼저 찍어야 열려요. 남는 1점은 아무 첫 줄 특전에 넣어도 돼요. 단골 승객(비행 반값)·재료 경제학은 그 트리에 10점이 먼저 필요해서 이 셋과 같이 못 찍어요.</p>'}
/* 비행 경로를 열었나: 애드온 이름(「마을, 지역」) 지역이 같거나, 직접 표시 */
function fpKnown(c,f){if((c.fpk||{})[f[0]+'|'+f[1]])return 'm';if(!c.taxi)return false;/* 불러온 비행 경로는 띄어쓰기가 지워져 와서(붉은마루산맥) 띄어쓰기 없이 비교 */const sq=s=>{const t=String(s||'').replace(/\s+/g,'');const k=Object.keys(ZALIAS).find(x=>x.replace(/\s+/g,'')===t);return k?ZALIAS[k].replace(/\s+/g,''):t};const z=sq(f[1]);return c.taxi.some(t=>{const p=t.split(/,\s*/);return sq(p[p.length-1])===z||sq(p[0])===z})?'a':false}
/* 몹 이름 → 그 몹이 떨구는 장비 (forg 출처 「드랍 · 몹」) */
let _MDI=null;function mobDropsById(){if(_MDI)return _MDI;_MDI={};ITEMS.forEach(it=>it.src.forEach(i=>{const s=SRC[i];if(s&&s.k===3){const m=(s.href||'').match(/npc=(\d+)/);if(m){const o=_MDI[m[1]]=_MDI[m[1]]||{nm:s.label.replace(/^드랍 · /,'').trim(),its:[]};o.its.push(it)}}}));return _MDI}
let _MD=null;function mobDrops(){if(_MD)return _MD;_MD={};ITEMS.forEach(it=>it.src.forEach(i=>{const s=SRC[i];if(s&&s.k===3){const nm=s.label.replace(/^드랍 · /,'').trim();if(nm&&!/미공개/.test(nm))(_MD[nm]=_MD[nm]||[]).push(it)}}));return _MD}
function lvHelp(c,S,NX){if(!WLD)wldLoad();if(!QDB)qdbLoad();const L=c.lv;const C=D_CLS[c.cls];const zs=S?S.z.split(' · '):[];
  const CKO=(CINFO[c.cls]||[])[0]||'';let rows=[];
  /* 1) 직업 퀘스트 */
  const cq=clsQuests(c);
  if(cq===null)rows.push(['cls',qico('cls'),CKO+' 직업 퀘스트',ldNote('qdb','퀘스트 자료를 불러오는 중…','mute')]);
  else if(cq.length){const now=cq.filter(q=>(q.m||0)<=L),soon=cq.filter(q=>(q.m||0)>L);
    rows.push(['cls',qico('cls'),CKO+' 직업 퀘스트 '+now.length+'개'+(soon.length?' · 곧 '+soon.length+'개':''),
      now.slice(0,4).map(q=>'<button class="lhq" data-a="qopen" data-k="'+q.id+'"><span class="qlv '+lvCls(q.lv,L)+'">'+q.lv+'</span><span class="t"><b>'+esc(q.n)+'</b><span>'+(q.g&&q.g[3]==='item'?'📦 아이템으로 시작 · '+esc(q.z||''):q.g&&q.g[0]?esc(q.g[0])+' · '+esc(q.g[1]||'')+(q.g[2]?' '+xyTxt(q.g[2]):''):'')+(exPeers(c,q).length?' · <b class="ex1">택1: '+exPeers(c,q).slice(0,2).map(x=>esc(x.n)).join('·')+(exPeers(c,q).length>2?' 등':'')+'과 하나만</b>':'')+'</span></span>'+(q.id>=10000?qico('fnew'):'')+'</button>').join('')
      +(now.length>4?'<button class="lhm" data-a="qcls">나머지 '+(now.length-4)+'개는 맵 전체 › 직업에서</button>':'')
      +(soon.length?'<p class="mute">🔒 '+soon.slice(0,3).map(q=>esc(q.n)+' ('+q.m+'레벨)').join(' · ')+'</p>':'')])}
  else{let nm=99,nq=null;for(const q of QDB.values()){if(q.cls&&qdbOk(c,q)&&!mqDone(c,q)&&!exOut(c,q)&&!/행사|축제|침공/.test(q.z||'')&&(q.m||0)>L&&(q.m||0)<nm&&!q.pre1&&!(q.pre&&q.pre.length)){nm=q.m;nq=q}}
    rows.push(['cls',qico('cls'),CKO+' 직업 퀘스트','<p class="mute">지금 레벨에 할 직업 퀘스트는 없어요.'+(nq?' 다음은 <b>'+nm+'레벨</b> 「'+esc(nq.n)+'」('+esc(nq.g&&nq.g[1]||nq.z||'')+')부터예요.':'')+'</p>'])}
  /* 2) 교관 */
  if(C&&C.learns){const from=c.trn!=null?c.trn:L-2;const ls=C.learns.filter(l=>l[0]>from&&l[0]<=L&&(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));
    const nx=C.learns.filter(l=>l[0]>L&&(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const nxL=nx.length?nx[0][0]:0;
    const T=(WLD&&WLD.tr[c.cls])||[];const t=T.find(x=>zs.includes(x[1]))||T.find(x=>x[1]===CAPITAL[c.race])||T[0];
    if(ls.length)rows.push(['trn','<img class="hic" src="img/ui-book.png" alt="">','교관에게 배울 기술 '+ls.length+'개',
      '<div class="lhs">'+ls.map(l=>'<span>'+esc(l[1])+(l[2]>1?' '+l[2]+'단계':'')+(l[3]?' <em>새 기술</em>':'')+'</span>').join('')+'</div>'
      +(t?'<p class="mute">가까운 교관: <b>'+esc(t[0])+'</b> · '+esc(t[1])+' '+xyTxt(t[2])+'</p>':'')
      +'<button class="btn sm ghost" data-a="trn">교관 다녀왔어요</button>']);
    else if(nxL)rows.push(['trn','<img class="hic" src="img/ui-book.png" alt="">','교관','<p class="mute">다음 기술은 <b>'+nxL+'레벨</b>에 배워요 ('+nx.filter(l=>l[0]===nxL).map(l=>esc(l[1])).join(' · ')+')</p>'])}
  /* 3) 던전 */
  const dq=c.dq||{};/* 던전 탭(처음 고르는 던전)과 같은 기준: 지금 레벨 던전 중 알맞은 레벨이 높은 순 — 예전엔 시작 레벨이 낮은 순이라 곧 회색이 될 던전부터 보였음 · 개방 예정 던전은 뺌 */
  const D=dgNow(L).filter(d=>d.lo>=10).sort((a,b)=>b.fit-a.fit).slice(0,3);
  if(D.length)rows.push(['dg','<img class="hic" src="img/eye.png" alt="">','지금 갈 만한 던전',D.map(d=>{const S=dgState(c,d);const n=S.left.filter(q=>{const X=QDB&&QDB.get(+q.id);/* 던전 탭과 같은 기준: 앱 자료·퀘스트 자료 최소 레벨 중 높은 쪽 (예: 마라우돈 「생명의 씨앗」 39 → 45) */return Math.max(q.min||0,X&&!X.mEst?X.m||0:0)<=L&&!dqIsDone(c,q)});
    /* 「들어가기 전에 받아 두세요」는 던전 위 띠·퀘스트 탭과 같은 기준(dqPick) */const nP=n.filter(q=>dqPick(c,d,q)).length;const n2=n.filter(q=>!(c.ql||{})[q.id]);
    return '<button class="lhq" data-a="dgo" data-k="'+d.slug+'"><span class="qlv">'+d.lo+'–'+d.hi+'</span><span class="t"><b>'+esc(d.ko)+'</b><span>'+(nP?'던전 퀘스트 '+nP+'개 · 들어가기 전에 받아 두세요':n2.length?'던전 퀘스트 '+n2.length+'개 · 던전 안에서·끝나고 받아요':n.length?'던전 퀘스트 '+n.length+'개 · 퀘스트창에 있어요':!S.Q.length?'던전 퀘스트 없음':S.all?'✅ 던전 퀘스트 다 했어요':'던전 퀘스트는 레벨을 더 올리면 받아요')+'</span></span></button>'}).join('')]);
  /* 4) 이동: 이 구간 비행 조련사·여관, 구간 끝나면 다음 구간 */
  if(WLD&&zs.length){const fpIn=z=>WLD.fp.find(x=>x[1]===z),innIn=z=>WLD.inn.find(x=>x[1]===z);
    const near=S&&L>=S.b-1&&NX;const tz=near?NX.z.split(' · '):zs;
    const f=tz.map(fpIn).filter(Boolean)[0],i=tz.map(innIn).filter(Boolean)[0];
    if(f||i)rows.push(['mv','🦅',near?'다음 구간 가는 길 ('+esc(tz[0])+')':'이 구간 이동',
      (f?'<p>🦅 비행 조련사 <b>'+esc(f[0])+'</b> · '+esc(f[1])+' '+xyTxt(f[2])+'<br><span class="mute">처음 가면 꼭 말 걸어서 비행 경로를 열어 두세요</span></p>':'')
      +(i?'<p>🏠 귀환석 <b>'+esc(i[0])+'</b> · '+esc(i[1])+' '+xyTxt(i[2])+'<br><span class="mute">'+(near?'옮겨 가면 여기 여관에 귀환석을 맞추세요':'이 구간 동안 여기 여관에 귀환석을 맞춰 두면 반납하러 오기 편해요')+'</span></p>':'')])}
  /* 5) 사냥터 (퀘스트가 모자랄 때) */
  if(WLD&&zs.length){const M=[];zs.forEach(z=>(WLD.mob[z]||[]).forEach(m=>{if(m[1]<=L+1&&m[2]>=L-1)M.push([z,...m])}));M.sort((a,b)=>b[4]-a[4]);
    if(M.length)rows.push(['grd','⚔️','퀘스트가 모자라면 여기서 사냥',M.slice(0,3).map(m=>'<p><b>'+esc(m[1])+'</b> <span class="qlv '+lvCls(m[3],L)+'">'+(m[2]===m[3]?m[2]:m[2]+'–'+m[3])+'</span><br><span class="mute">'+esc(m[0])+' '+m[5]+', '+m[6]+' 근처 · '+m[4]+'마리쯤</span></p>').join('')])}
  /* 비행 경로: 이 구간·다음 구간 지역에서 아직 안 연 곳 */
  if(WLD&&WLD.fp){const zz=[...new Set(zs.concat(NX?NX.z.split(' · '):[]).map(zn))];const F=WLD.fp.filter(f=>zz.includes(zn(f[1])));
    const st0=F.map(f=>({f,k:fpKnown(c,f)}));if(F.length&&st0.some(x=>!x.k)){const st=st0;const un=st.filter(x=>!x.k);
      rows.push(['fp','🦅',un.length?'안 연 비행 경로 '+un.length+'곳':'비행 경로 다 열었어요',
        '<p class="mute">'+(c.taxi?'애드온에서 가져온 비행 경로로 확인했어요.':'애드온(v3.2 이상)으로 가져오면 자동으로 확인해요. 연 곳은 「열었어요」를 눌러 주세요.')+' 지나가는 길에 비행 조련사와 대화하면 열려요.</p>'
        +st.sort((a,b)=>(!!a.k)-(!!b.k)).map(({f,k})=>'<div class="fpr'+(k?' ok':'')+'"><span class="m"><b>'+(k?'✅ ':'🦅 ')+esc(f[1])+'</b><small>'+esc(f[0])+' · '+esc(f[2].replace(',',', '))+'</small></span>'+(k==='m'||!k?'<button class="btn sm '+(k?'ghost':'')+'" data-a="fpk" data-k="'+esc(f[0]+'|'+f[1])+'">'+(k?'취소':'열었어요')+'</button>':'')+'</div>').join('')])}}
  /* 네임드·희귀 몹: 이 구간 지역에서 장비를 떨구는 몹 (자리: 퀘스트 자료의 몹 위치) */
  if(WLD){const zz=zs.map(zn);const out=[];
    if(WLD.np){const M=mobDropsById();for(const id in M){const p=WLD.np[id];if(!p||!zz.includes(zn(p[0])))continue;if(p[5]&&(p[5]<L-4||p[4]>L+5))continue;out.push({z:p[0],m:[p[6]||M[id].nm,p[4],p[5],p[7],p[1],p[2]],rank:p[3],its:M[id].its})}}
    else{const M=mobDrops();zs.forEach(z=>(WLD.mob[z]||WLD.mob[zn(z)]||[]).forEach(m=>{const its=M[m[0]];if(!its||m[2]<L-4||m[1]>L+5)return;out.push({z,m,rank:0,its})}))}
    out.forEach(o=>{o.best=o.its.map(it=>({it,b:usable(it,c)?bestSlot(it,c):null})).sort((x,y)=>((y.b||{}).g||0)-((x.b||{}).g||0))});
    if(out.length){out.sort((a,b)=>(((b.best[0].b||{}).g||0)-((a.best[0].b||{}).g||0))||(a.m[3]-b.m[3]));const top=out.slice(0,6);const nG=out.filter(o=>((o.best[0].b||{}).g||0)>.01).length;
      const RK={1:'정예',2:'희귀 정예',4:'희귀'};
      rows.push(['rare','👑','네임드·희귀 몹 '+out.length+'마리'+(nG?' <small class="lhg">⭐ 좋은 템 '+nG+'</small>':''),
        '<p class="mute">이 구간에서 장비를 떨구는 몹이에요. 희귀 몹은 자주 안 보이니 보이면 잡으세요.</p>'+top.map(({z,m,rank,best})=>'<div class="rmr"><span class="m"><span class="mt"><b>'+esc(m[0])+'</b> <span class="qlv '+lvCls(m[2]||L,L)+'">'+(m[1]===m[2]?m[1]:m[1]+'–'+m[2])+'</span>'+(RK[rank]?' <i class="rk">'+RK[rank]+'</i>':'')+'</span><small>'+esc(z)+' '+m[4]+', '+m[5]+(m[3]&&m[3]<=3&&!RK[rank]?' · 자리 '+m[3]+'곳':'')+'</small></span>'
          +best.slice(0,2).map(x=>'<button class="rmi" data-a="'+(x.b&&x.b.g>.01?'cmpq':'info')+'" data-k="'+(x.b&&x.b.g>.01?x.b.s+':'+x.it.id:x.it.id)+'">'+itIcon(x.it)+'<span class="q'+x.it.q+'">'+esc(x.it.nm)+'</span>'+(x.b&&x.b.g>.01?'<em>+'+Math.round(x.b.g)+'</em>':'')+'</button>').join('')+'</div>').join('')])}}
  /* 몹이 떨구는 퀘스트 시작 아이템 */
  if(QDB){const IQ=[];for(const q of QDB.values()){if(!q.g||q.g[3]!=='item'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;
    /* 던전 안에서 줍는 퀘스트(던전 탭 「안에서 시작」과 같은 기준 dqIn)는 필드 목록에서 뺌 — 예전엔 울다만 「부서진 목걸이」가 황야의 땅, 가시덩굴 우리 「론브로우의 일지」가 버섯구름 봉우리에서 줍는 것처럼 나왔음 */
    {const d=dgOfQ(q.id);const dq=d&&d.q.find(x=>x.id===q.id);if(dq&&dqIn(dq))continue}const z=zn(q.g[1]||q.z);if(!zs.map(zn).includes(z))continue;if((q.m||1)>L+1||(q.lv||L)<L-6)continue;IQ.push(q)}
    if(IQ.length)rows.push(['itq','📜','주워서 시작하는 퀘스트 '+IQ.length+'개',
      '<p class="mute">몹이 떨구거나 바닥에 있는 아이템을 주우면 시작돼요. 보이면 꼭 챙기세요.</p>'+IQ.sort((a,b)=>(a.lv||0)-(b.lv||0)).slice(0,8).map(q=>'<button class="iqr" data-a="qopen" data-k="'+q.id+'"><span class="qlv '+lvCls(q.lv,L)+'">'+(q.lv||'?')+'</span><span class="m"><b>📦 '+esc(q.g[0])+'</b><small>'+(q.g[4]?esc(q.g[4])+'에게서 · ':'')+esc(q.g[1]||'')+(q.g[2]?' '+esc(q.g[2].replace(',',', ')):'')+' → 「'+esc(q.n)+'」</small></span></button>').join('')])}
  /* 6) 사냥 전에 챙길 것 (포에버: 휴식 경험치·침낭·야영지·음식) */
  /* 레벨업 팁: 휴식·야영지·음식 + 레거시 포인트 (한 칸으로) */
  rows.push(['tip','💡','레벨업 팁 · 휴식·레거시','<h4 class="lhh4">💤 사냥 전에 챙길 것</h4>'+restHtml(c)+'<h4 class="lhh4">🏅 레거시 포인트 추천</h4>'+legacyHtml(c)]);
  if(!rows.length)return '';ui.lhopen=ui.lhopen||{};
  {const PR={trn:0,cls:1,dg:2,mv:3,fp:4,rare:5,itq:6,grd:7,tip:9};rows.sort((a,b)=>(PR[a[0]]??8)-(PR[b[0]]??8))}
  const TI={tip:ICO('inv_misc_book_09'),fp:ICO('ability_hunter_pet_wolf'),rare:ICO('inv_misc_head_dragon_01'),itq:ICO('inv_misc_note_02'),rest:ICO('spell_nature_sleep'),leg:ICO('inv_misc_book_07'),cls:ICO('classicon_'+c.cls),trn:ICO('spell_holy_holybolt'),dg:ICO('inv_misc_bone_humanskull_01'),mv:ICO('ability_mount_gryphon_01'),grd:ICO('ability_hunter_snipershot')};
  const sel=ui.lhsel&&rows.some(r=>r[0]===ui.lhsel)?ui.lhsel:null;
  return '<div class="lh2"><div class="lh2h"><b>레벨업 도우미</b><small>'+L+'레벨 · '+esc(CKO)+'</small></div><div class="lh2g">'+rows.map(r=>'<button class="lh2t'+(sel===r[0]?' on':'')+(r[0]==='trn'&&/배울 기술/.test(r[2])?' hot':'')+'" data-a="lhsel" data-k="'+r[0]+'"><span class="ic" style="background-image:url('+TI[r[0]]+')"></span><b>'+r[2]+'</b></button>').join('')+'</div>'
    +(sel?'<div class="lh2b">'+rows.find(r=>r[0]===sel)[3]+'</div>':'')+'</div>'}
/* 퀘스트 보상 중 칸마다 제일 좋은 것으로 고름(q): 예전엔 퀘스트+던전 1위만 봐서, 던전 템이 1위인 칸은 이 구간 퀘스트 보상이 있어도 빠졌음(카드가 아예 안 뜨는 레벨이 많았음) */
function routeGear(c){if(!QDB)return '';const rt=myRoute(c);const U=upgrades(c,Math.min(60,c.lv+3),'q').filter(x=>x.g>.5&&!ownedOf(c,x.it.id));
  const R=[];U.forEach(x=>{const s=srcLeft(x.it,c).find(s=>s.k===1&&onRouteQ(rt,srcQid(s)));if(s)R.push({x,s,q:srcQid(s)})});if(!R.length)return '';R.sort((a,b)=>b.x.g-a.x.g);
  return '<div class="card rtg"><h3>🎁 이 구간 퀘스트로 바뀌는 장비 <small class="mute">'+R.length+'칸</small></h3>'+R.slice(0,ui.rtgm?12:4).map(({x,s,q})=>'<div class="rtgr" data-a="qopen" data-k="'+q+'" role="button" tabindex="0">'+itIcon(x.it)+'<span class="m"><span class="sub">'+esc(SLOT_KO[x.slot])+' · 퀘스트 「'+esc(s.qn)+'」'+((c.ql||{})[q]?' <span class="lkt log">📜 퀘스트창</span>':'')+'</span><span class="nm">'+itName(x.it)+'</span>'+itStats(x.it,c)+'</span><span class="r">'+gainTag(x.g,x.base,x.empty)+'</span></div>').join('')
    +(R.length>4&&!ui.rtgm?'<button class="btn ghost full" data-a="rtgm">'+(R.length-4)+'개 더 보기</button>':'')+'</div>'}
function routeView(c,emb){const L=c.lv;const R=routeOf(c);let prevC=null;const fq=c.fq||{};
  let h='';
  let pastN=0;const rows=R.map(S=>{const zs=S.z.split(' · ');const cs=[...new Set(zs.map(z=>CONT[z]).filter(Boolean))];const now=L>=S.a&&L<=S.b;const past=L>S.b;
    let move='';if(prevC&&cs.length&&!cs.includes(prevC)&&cs.every(x=>x!=='제프라스 섬'))move='<div class="mv">⛵ '+BOAT+'</div>';prevC=cs[cs.length-1]||prevC;
    const cnt=z=>{const qs=S.q.filter(q=>(q.gz||q.sz)===z);return [qs.length,qs.filter(q=>qd(c,z,q)).length]};
    return move+'<div class="rt'+(now?' now':past?' past':'')+'"><div class="rl"><span class="lvb '+(now?'lv-y':past?'lv-x':'')+'">'+S.a+'–'+S.b+'</span>'+(now?'<span class="tag gd">지금</span>':'')+'</div><div class="m">'+zs.map(z=>{const [n,d]=cnt(z);return '<button class="zr" data-a="goz" data-k="'+esc(z)+'"><b>'+esc(z)+'</b> '+contTag(z)+'<span class="sub">퀘스트 '+n+'개'+(d?' · '+d+'개 끝냄':'')+'</span></button>'}).join('')+'</div></div>'});
  R.forEach(S=>{if(L>S.b)pastN++});
  const pastLv=pastN?R[pastN-1].b:0;
  if(pastN){const trail=[];R.slice(0,pastN).forEach(S=>S.z.split(' · ').forEach(z=>{if(trail[trail.length-1]!==z)trail.push(z)}));
    h+='<details class="rpast"><summary><span class="lvb lv-x">1–'+pastLv+'</span> ✓ 지나온 길 '+trail.length+'곳<span class="more">펼치기</span></summary><p class="trail">'+trail.map(esc).join(' → ')+'</p>'+rows.slice(0,pastN).join('')+'</details>'}
  const curS=R.find(S=>L>=S.a&&L<=S.b);const nxS=R.find(S=>S.a>L);const nc=curS?nowCard(c,curS):'';
  if(emb){/* 레벨업 한 화면: 위는 한 단계씩, 여기는 마을별 체크 (접힘) */
    const PS=curS?planStats(c,nowPlan(c,curS)):null;
    if(PVE){ui._qtown=PS?PS.dn+'/'+PS.all:'';h+='<!--Q:town-->'+(nc||'')+'<!--/Q:town--><!--Q:gear-->'+routeGear(c)+'<!--/Q:gear--><!--Q:help-->'+lvHelp(c,curS,nxS)+'<!--/Q:help-->'}
    else h+='<div class="lvx"><div class="lvxl">'+(nc?'<details class="lvhub"'+((ui.lvhub??isPC())?' open':'')+' data-tg="lvhub"><summary><span class="lvhi">📋</span><b>마을별로 한눈에 보기</b><small>'+esc(curS.z.split(' · ')[0])+(PS?' · 퀘스트 '+PS.dn+'/'+PS.all:'')+' · 체크해 가며 보기</small><span class="chev">⌄</span></summary>'+nc+'</details>':'')+'</div><div class="lvxr">'+routeGear(c)+lvHelp(c,curS,nxS)+'</div></div>';
    if(pastN)h=h.replace(/<details class="rpast">[\s\S]*?<\/details>/,'');}
  else h+='<div class="q2">'+nc+'<div class="q2r">'+(isPC()&&curS?routeMapPanel(c):'')+lvHelp(c,curS,nxS)+'</div></div>';
  if(nxS)h+='<div class="nextln"><span class="lvb">'+nxS.a+'–'+nxS.b+'</span><span>다음 구간 · <b>'+esc(nxS.z)+'</b></span></div>';
  h+='<button class="impl" data-a="imp">🧩 게임에서 이미 한 퀘스트 불러오기 <small>애드온</small></button>';
  h+='<details class="rall"><summary>🗺️ 1–60 전체 레벨 루트 보기</summary>'+(emb?rows.join(''):rows.slice(pastN).join(''))+'<p class="note">⛵ 배 타는 곳: '+BOAT+'</p></details>';
  return h}
/* PC(넓은 화면)에서만 옆에 지도 */
const isPC=()=>window.innerWidth>=1240;
/* 지도 같이 보기: 고른 적 없으면 넓은 PC 화면(1240px 이상)에서 기본으로 켬 */
function recMapOn(c){return c.recMap!=null?!!c.recMap:isPC()}
{const bp=()=>window.innerWidth>=1240?2:window.innerWidth>=1000?1:0;let was=bp();addEventListener('resize',()=>{const n=bp();if(n!==was){was=n;try{if(me())rerender(true)}catch(e){}}})}
/* 마을 카드 ↔ 지도 핀 서로 강조 */
document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.st[data-hk],.gp[data-hk]');const k=t?t.dataset.hk:null;if(k===ui._hlk)return;ui._hlk=k;
  document.querySelectorAll('.gp.hl,.st.hlc').forEach(x=>x.classList.remove('hl','hlc'));if(!k)return;
  document.querySelectorAll('[data-hk]').forEach(x=>{if(x.dataset.hk===k)x.classList.add(x.classList.contains('gp')?'hl':'hlc')})});
/* 레벨업 동선 옆 지도: 마을 번호를 지도에 */
function routeMapPanel(c){const L0=ui._rmp||[];if(!L0.length)return '';const zs=[...new Set(L0.map(x=>x.z))];const z=ui.rmz&&zs.includes(ui.rmz)?ui.rmz:L0[0].z;
  const open=Object.entries(ui.hopen||{}).filter(([k,v])=>v).map(([k])=>k).concat(ui.hfocus?[ui.hfocus]:[]);const pins=L0.filter(x=>x.z===z&&x.xy).map(x=>({x:x.xy[0],y:x.xy[1],k:'hub',t:String(x.n),a:'hubgo',id:x.k,hk:x.k,on:open.includes(x.k)||(!open.length&&x.n===L0[0].n),lab:x.n<=6?x.nm.slice(0,12):''}));
  const line=L0.filter(x=>x.z===z&&x.xy).map(x=>x.xy);
  return '<div class="card rmp"><div class="rmph"><b>🗺️ 들를 곳 지도</b>'+gmStyleSeg(c,1)+(zs.length>1?'<span class="rmpz">'+zs.map(x=>'<button class="'+(x===z?'on':'')+'" data-a="rmz" data-k="'+esc(x)+'">'+esc(x)+' <small>'+L0.filter(y=>y.z===x).length+'</small></button>').join('')+'</span>':'')+'</div>'
    +gmapHtml(z,pins.reverse(),line.length>1?line:null,0,0,miniStyle(c)!=='game')+'<p class="note">번호 = 왼쪽 마을 순서 · 핀을 누르면 그 마을이 열려요'+(L0.some(x=>x.z===z&&!x.xy)?' · 좌표 없는 곳은 빠져요':'')+'</p></div>'}
/* ===== 🗺️ 게임 지도 (와우 지역 지도 그림 위에 핀 · wythic처럼) ===== */
const ZID={'엘윈 숲':12,'던 모로':1,'모단 호수':38,'서부 몰락지대':40,'붉은마루 산맥':44,'그늘숲':10,'가시덤불 골짜기':33,'저습지':11,'아라시 고원':45,'힐스브래드 구릉지':267,'알터랙 산맥':36,'황야의 땅':3,'슬픔의 늪':8,'저주받은 땅':4,'이글거리는 협곡':51,'불타는 평원':46,'동부 내륙지':47,'서부 역병지대':28,'동부 역병지대':139,'티리스팔 숲':85,'은빛소나무 숲':130,'스톰윈드':1519,'아이언포지':1537,
 '텔드랏실':141,'다르나서스':1657,'어둠의 해안':148,'잿빛 골짜기':331,'돌발톱 산맥':406,'불모의 땅':17,'잊혀진 땅':405,'버섯구름 봉우리':400,'먼지진흙 습지대':15,'먼지진흙 슾지대':15,'페랄라스':357,'타나리스':440,'운고로 분화구':490,'악령의 숲':361,'여명의 설원':618,'아즈샤라':16,'실리더스':1377,'듀로타':14,'멀고어':215,'달의 숲':493,'오그리마':1637,'썬더 블러프':1638,'언더시티':1497,'죽음의 고개':41,'강물터':16591,'셴드랄라스':16651};
/* 포에버 새 지역(번호 1만 넘음: 강물터·셴드랄라스)은 와우헤드 지도 그림이 없어 우리 지도로 */
const gmUrl=z=>ZID[z]&&ZID[z]<10000?'https://wow.zamimg.com/images/wow/classic/maps/kokr/original/'+ZID[z]+'.jpg':'';
/* 와우헤드 지도 그림이 없는 지역(포에버 신규 등) → 우리 지도 타일을 그 지역 크기로 잘라서 */
function gmAtlasBg(z){const t=MAPZ[ZALIAS[z]||z];if(!t)return null;let x0=t[0];const y0=t[2],w=100*t[1],h=100*t[3];const c=x0>=8192?'ek':'ka';if(c==='ek')x0-=8192;
  let zz=3;while(zz>0&&w*2**(zz-3)>1400)zz--;const span=256*2**(3-zz);const [nx,ny]=AMNT[c][zz];
  let im='';for(let tx=Math.max(0,Math.floor(x0/span));tx<=Math.min(nx-1,Math.floor((x0+w)/span));tx++)for(let ty=Math.max(0,Math.floor(y0/span));ty<=Math.min(ny-1,Math.floor((y0+h)/span));ty++)
    im+='<img class="gt" src="https://assets.wowf.io/world/atlas/'+ATL[c].n+'/'+zz+'/'+tx+'_'+ty+'.webp" style="left:'+((tx*span-x0)/w*100).toFixed(3)+'%;top:'+((ty*span-y0)/h*100).toFixed(3)+'%;width:'+(span/w*100).toFixed(3)+'%;height:'+(span/h*100).toFixed(3)+'%" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">';
  return {im,ar:(w/h).toFixed(3)}}
const lo_=(v,m)=>v-m;
/* ── 길 따라 동선 ──
   data/route/<지역번호>.png = 걷기 비용 격자(지도 3px = 1칸). 1 길·순찰 길, 5~40 걸을 수 있는 땅(비탈일수록 큼), 70 험한 비탈, 150 물(헤엄), 200 깊은 바다, 255 절벽·용암·지역 밖.
   tools/terrain/build_terrain.py 가 포에버 게임 지형(높이·물)으로 만든다(도시는 tools/route/build_grid.py 것 그대로). 지역을 처음 그릴 때 그 지역 것만 받는다. */
const RG={};let rgT=0;
/* 동굴·광산처럼 보이는 하위 지역 이름 (여관·건물 안은 빼려고) */
const CAVE_RE=/광산|동굴|굴|갱도|채석장|지하|무덤|구덩이|은신처|하수도|납골당|소굴|틈새|우물/;
const rgId=z=>{const id=ZID[z]||ZID[zn(z)];return id&&(D_VER.rgz||[]).includes(id)?id:0};
function rgGrid(z){const id=rgId(z);if(!id)return null;const g=RG[id];if(g)return g.c?g:null;
  RG[id]={wait:1};const im=new Image();
  im.onload=()=>{try{const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h).data;const c=new Uint8Array(w*h);for(let i=0;i<c.length;i++)c[i]=Math.max(1,d[i*4]);RG[id]={w,h,c,P:new Map()};clearTimeout(rgT);rgT=setTimeout(rgRedraw,60)}catch(e){RG[id]={bad:1}}};
  im.onerror=()=>{RG[id]={bad:1}};im.src='data/route/'+id+'.png?v='+D_VER.rg;return null}
/* 격자를 받으면 지금 화면의 동선만 다시 그림 */
function rgRedraw(){if(AM&&AM.draw&&document.getElementById('amap'))AM.draw();else if(document.querySelector('.gmap'))rerender(true)}
/* 두 점(지역 % 좌표) 사이 길: A* → 곧게 펴기 → 모서리 다듬기. 산·지역 밖을 꼭 지나야 하거나 너무 돌아가면 far(배·비행으로 보고 흐린 직선) */
function rgPath(z,a,b){const g=rgGrid(z);if(!g)return null;const key=(+a[0]).toFixed(1)+','+(+a[1]).toFixed(1)+'>'+(+b[0]).toFixed(1)+','+(+b[1]).toFixed(1);const hit=g.P.get(key);if(hit)return hit;
  const {w,h}=g;let c=g.c;const gx=v=>Math.max(0,Math.min(w-1,Math.floor(v/100*w))),gy=v=>Math.max(0,Math.min(h-1,Math.floor(v/100*h)));
  const s=gy(a[1])*w+gx(a[0]),t=gy(b[1])*w+gx(b[0]),tx=t%w,ty=(t/w)|0,N=w*h;
  /* 출발·도착점 바로 둘레(4칸)의 절벽·물은 걸을 수 있다고 봄: NPC가 언덕 위·건물 안·물가에 서 있어도 그 둘레 때문에 멀리 돌아가지 않게 */
  /* 격자 크기가 지역마다 달라서(341칸·682칸) 칸 수로 정한 값은 341칸 기준에 맞춰 늘림 */
  const GK=Math.max(1,w/341),RR=Math.round(4*GK);
  [s,t].forEach(e=>{const ex=e%w,ey=(e/w)|0;for(let y=Math.max(0,ey-RR);y<=Math.min(h-1,ey+RR);y++)for(let x=Math.max(0,ex-RR);x<=Math.min(w-1,ex+RR);x++){const j=y*w+x;if(c[j]>=150&&(x-ex)**2+(y-ey)**2<=RR*RR){if(c===g.c)c=g.c.slice();c[j]=8}}});
  const G=new Float32Array(N).fill(1e30),PV=new Int32Array(N).fill(-1),CL=new Uint8Array(N);const HF=[],HI=[];
  const push=(f,i)=>{let k=HF.length;HF.push(f);HI.push(i);while(k>0){const p=(k-1)>>1;if(HF[p]<=f)break;HF[k]=HF[p];HI[k]=HI[p];k=p}HF[k]=f;HI[k]=i};
  const pop=()=>{const top=HI[0],f=HF.pop(),i=HI.pop(),n=HF.length;if(n){let k=0;for(;;){const l=2*k+1;if(l>=n)break;const r=l+1,m=r<n&&HF[r]<HF[l]?r:l;if(HF[m]>=f)break;HF[k]=HF[m];HI[k]=HI[m];k=m}HF[k]=f;HI[k]=i}return top};
  const DX=[1,-1,0,0,1,1,-1,-1],DY=[0,0,1,-1,1,-1,1,-1],DD=[1,1,1,1,1.4142,1.4142,1.4142,1.4142];
  G[s]=0;push(0,s);let ok=false;
  while(HF.length){const i=pop();if(CL[i])continue;CL[i]=1;if(i===t){ok=true;break}const x=i%w,y=(i/w)|0,gi=G[i];
    for(let k=0;k<8;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=w||ny>=h)continue;const j=ny*w+nx;if(CL[j])continue;const ng=gi+DD[k]*(c[i]+c[j])/2;if(ng<G[j]){G[j]=ng;PV[j]=i;push(ng+Math.hypot(tx-nx,ty-ny),j)}}}
  if(!ok){g.P.set(key,null);return null}
  const P=[];for(let i=t;;i=PV[i]){P.push(i);if(i===s||PV[i]<0)break}P.reverse();
  const acc=[0];let blk=0;for(let k=1;k<P.length;k++){const i=P[k-1],j=P[k];acc.push(acc[k-1]+Math.hypot(i%w-j%w,((i/w)|0)-((j/w)|0))*(c[i]+c[j])/2);if(c[j]>=200)blk++}
  const lc=(i,j)=>{const x0=i%w,y0=(i/w)|0,x1=j%w,y1=(j/w)|0,L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(L*2));let sm=0;for(let q=0;q<=n;q++)sm+=c[Math.round(y0+(y1-y0)*q/n)*w+Math.round(x0+(x1-x0)*q/n)];return sm/(n+1)*L};
  /* 곧게 펴기: 직선으로 가도 비용이 거의 같으면 중간 칸을 뺌(격자 계단 모양 없애기) */
  /* 여유를 작게(2% + 0.5): 크면 굽은 길 안쪽 풀밭으로 질러가서 점선이 길에서 벗어나 보임 */
  const K=[P[0]];for(let i=0;i<P.length-1;){let j=P.length-1;while(j>i+1&&lc(P[i],P[j])>(acc[j]-acc[i])*1.02+.5)j-=j-i<40?1:Math.max(1,(j-i)>>3);K.push(P[j]);i=j}
  let Q=K.map(i=>[((i%w)+.5)/w*100,(((i/w)|0)+.5)/h*100]);Q[0]=[+a[0],+a[1]];Q[Q.length-1]=[+b[0],+b[1]];
  /* 모서리 다듬기: 모서리에서 최대 0.6%(약 2칸)까지만 깎음 — 긴 직선 사이 모서리를 크게 깎으면 길에서 벗어남 */
  for(let it=0;it<2&&Q.length>2;it++){const R=[Q[0]];for(let k=0;k<Q.length-1;k++){const p=Q[k],q=Q[k+1],d=Math.hypot(q[0]-p[0],q[1]-p[1]),f=d>0?Math.min(.25,.6/d):.25;R.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f],[q[0]+(p[0]-q[0])*f,q[1]+(p[1]-q[1])*f])}R.push(Q[Q.length-1]);Q=R}
  let len=0;for(let k=1;k<Q.length;k++)len+=Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);const st=Math.hypot(b[0]-a[0],b[1]-a[1]);
  /* 가운데 지점·방향(화살표) */let half=len/2,mid=null;for(let k=1;k<Q.length;k++){const d=Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);if(half<=d||k===Q.length-1){const f=d?Math.min(1,half/d):0;mid=[Q[k-1][0]+(Q[k][0]-Q[k-1][0])*f,Q[k-1][1]+(Q[k][1]-Q[k-1][1])*f,Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]];break}half-=d}
  const r={p:Q,len,mid,far:blk>4*GK||(st>8&&len>st*2.6)};g.P.set(key,r);return r}
function gmapHtml(z,pins,line,big,zoom,ours){const u=ours&&MAPZ[ZALIAS[z]||z]?'':gmUrl(z);const A=u?null:gmAtlasBg(z);
  let tf='',sc=1,TX=0;if(zoom){const xs=pins.map(p=>p.x),ys=pins.map(p=>p.y);if(xs.length){const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);sc=Math.max(1,Math.min(2.6,100/(Math.max(x1-x0,(y1-y0)*1.2)+24)));
    /* 지도 가장자리에 붙은 핀도 반쯤 잘리지 않게 바깥으로 조금(최대 9%) 비켜 보일 수 있게 함 */
    const M=4;/* 가장자리 핀이 반쯤 잘리지 않게 최대 4%만 바깥으로 비킴(빈 바탕이 크게 보이지 않게) */
    let tx=50-(x0+x1)/2*sc,ty=50-(y0+y1)/2*sc;tx=Math.max(lo_(100-100*sc,M),Math.min(M,tx));ty=Math.max(lo_(100-100*sc,M),Math.min(M,ty));
    /* 핀이 모두 화면 안(가로 5~95%, 세로 6~94%)에 들어오게. 예전엔 min/max가 거꾸로라 핀이 한쪽 가장자리로 쏠렸음 */
    tx=Math.min(Math.max(tx,5-x0*sc),95-x1*sc);ty=Math.min(Math.max(ty,6-y0*sc),94-y1*sc);
    TX=tx;if(sc>1.05||y0<5||x0<5||x1>95||y1>95)tf=' style="--s:'+sc.toFixed(2)+';transform:translate('+tx.toFixed(1)+'%,'+ty.toFixed(1)+'%) scale('+sc.toFixed(2)+')"';else{sc=1;TX=0}}}
  /* 이름표가 겹치면 뒤의 것은 숨기기 */
  const lab=[];pins.forEach(p=>{if(!p.lab)return;if(lab.some(q=>Math.abs(q.x-p.x)*sc<16&&Math.abs(q.y-p.y)*sc<7)||lab.some(q=>q.lab===p.lab&&Math.abs(q.x-p.x)*sc<30&&Math.abs(q.y-p.y)*sc<14)||pins.some(q=>q!==p&&(q.x-p.x)*sc>1&&(q.x-p.x)*sc<15&&Math.abs(q.y-p.y)*sc<4))p.lab='';else lab.push(p)});/* 이름표가 오른쪽 다른 핀을 덮어도 숨김 */
  let s='<div class="gmap'+(big?' big':'')+(!u&&!A?' nomap':'')+(A?' atl':'')+'"'+(A?' style="aspect-ratio:'+A.ar+'"':'')+'><div class="gin"'+tf+'>'+(u?'<img src="'+u+'" alt="'+esc(z)+' 지도" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')">':A?A.im:'');
  /* 동선 선: 가는 순서만 보여 주는 직선이라, 먼 이동(산·물을 돌아가거나 배·비행)은 흐리게 + 가운데에 방향 화살표 */
  if(line&&line.length>1){let sv='';const AR=A?+A.ar:1024/683;const arr=[];/* 길 따라 그리기: 우리 지도(아틀라스 바탕)는 좌표가 같아 그대로 씀. 격자를 아직 안 받았으면 직선으로 먼저 그리고, 받으면 다시 그림 */
    for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i];const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<.5)continue;
      const rp=d>=1.5&&!line.noRoute?rgPath(z,a,b):null;
      if(rp&&!rp.far){const pt=rp.p.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');
        sv+='<polyline points="'+pt+'" fill="none" stroke="#2a1a06" stroke-opacity=".7" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><polyline class="grt" points="'+pt+'" fill="none" stroke="#ffd65a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
        if(rp.len>=7&&rp.mid)arr.push([rp.mid[0],rp.mid[1],rp.mid[2],rp.mid[3]]);continue}
      const far=(rp&&rp.far)||d>32;
      sv+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(far?'#ffd65a88':'#ffd65a')+'" stroke-width="'+(far?1.6:2.5)+'" stroke-dasharray="'+(far?'3 6':'7 6')+'" vector-effect="non-scaling-stroke"/>';
      if(d>=7)arr.push([(a[0]+b[0])/2,(a[1]+b[1])/2,b[0]-a[0],b[1]-a[1]])}
    s+='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+sv+'</svg>';
    /* 방향 화살표(가운데) — 지도가 늘어나도 모양이 안 찌그러지게 HTML로 */
    arr.forEach(m=>{s+='<i class="gar" style="left:'+m[0].toFixed(2)+'%;top:'+m[1].toFixed(2)+'%;--a:'+Math.atan2(m[3],m[2]*AR).toFixed(3)+'rad"></i>'})}
  /* 애드온(v3.4)이 기억한 동굴·광산 입구 */
  (DB.ent||[]).forEach(e=>{if(!zEq(e.z,z)||!CAVE_RE.test(e.n||''))return;s+='<span class="gpe" style="left:'+e.x+'%;top:'+e.y+'%" title="'+esc(e.n)+' 입구">'+MKS.gate+(big?'<i>'+esc(e.n)+' 입구</i>':'')+'</span>'});
  pins.forEach(p=>{if(p.rad)s+='<span class="gpa" style="left:'+p.x+'%;top:'+p.y+'%;width:'+2*p.rad+'%;height:'+2*p.rad+'%"></span>'});
  pins.forEach(p=>{s+=(p.k==='o'?'<span class="gpo" style="left:'+p.x+'%;top:'+p.y+'%"></span>':'<button class="gp k-'+p.k+(p.on?' on':'')+'" style="left:'+p.x+'%;top:'+p.y+'%"'+(p.a?' data-a="'+p.a+'" data-k="'+esc(String(p.id))+'"':'')+(p.hk?' data-hk="'+esc(p.hk)+'"':'')+'>'+(p.ic||esc(p.t||''))+(p.more&&p.more.length?'<small class="gpm">·'+p.more.join('·')+'</small>':'')+(p.c>1?'<em>'+p.c+'</em>':'')+'</button>')+(p.lab?'<span class="gl'+(p.x*sc+TX>64?' rt':'')+'" style="left:'+p.x+'%;top:'+p.y+'%">'+esc(p.lab)+'</span>':'')});
  return s+'</div><span class="gz">'+esc(z)+(sc>1?' · 확대':'')+(!u&&!A?' · 지도 그림 없음 (좌표만)':'')+'</span></div>'}
function gmQuests(c,z){if(!QDB)return [];const L=c.lv;return [...QDB.values()].filter(q=>q.z===z&&qdbOk(c,q)&&!mqDone(c,q)&&!exOut(c,q)&&(q.m||0)<=L+1&&(q.lv||0)>=L-6&&(q.lv||0)<=L+5).sort((a,b)=>(a.lv||0)-(b.lv||0))}
/* 작은 동선 지도는 기본 「게임 지도」(우리 지도는 바다 쪽이 검은 네모로 보여서) · 큰 지도는 따로 */
const miniStyle=c=>c.miniStyle||'game';
/* 퀘스트 「지도」 모양: 고른 게 없으면 우리 지도, 다만 지금 구간 지역이 우리 지도에 없으면(스카이본 시작 지역 제프라스 섬) 게임 지도 — 예전엔 던 모로가 설명 없이 나왔음 */
const mapSt=c=>c.mapStyle||(amHome(c).z>.3?'atlas':'game');
function gmStyleSeg(c,mini){const st=mini?miniStyle(c):mapSt(c);return '<span class="gmseg">'+[['game','게임 지도'],['atlas','우리 지도']].map(x=>'<button class="'+(st===x[0]?'on':'')+'" data-a="mapst" data-k="'+x[0]+'"'+(mini?' data-f="mini"':'')+'>'+x[1]+'</button>').join('')+'</span>'}
function gameView(c){if(!QDB){qdbLoad();return ldNote('qdb','퀘스트 자료를 불러오는 중…')}
  const L=c.lv;const fq=ui.amq&&QDB.get(ui.amq);
  const R=routeOf(c);const S=R.find(s=>L>=s.a&&L<=s.b)||R.find(s=>s.a>L);const myZ=(S?S.z.split(' · '):[]);
  let z=fq?((fq.g&&fq.g[1])||fq.z):(ui.gz||myZ[0]||'엘윈 숲');
  const zs=[...new Set([z,...myZ])];
  let h='<div class="gmtop">'+(ui.amback?'<button class="amback" data-a="amback">← 돌아가기</button>':'')+gmStyleSeg(c)+'<div class="gzs">'+zs.map(x=>'<button class="'+(x===z?'on':'')+'" data-a="gz" data-k="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div></div>';
  const list=gmQuests(c,z);
  if(fq){const P=[];const g=xyOf(fq.g&&fq.g[2]);if(g)P.push({x:g[0],y:g[1],k:'g',t:'!',lab:fq.g[0]});
    const d=QD.get(fq.id)||{};const T=tasksOf(d,d.obj||fq.o||'');T.forEach((t,ti)=>{const ms=[...(t.where||'').matchAll(/([\d.]+),\s*([\d.]+)/g)].slice(0,8);ms.forEach((m,j)=>P.push({x:+m[1],y:+m[2],k:'o'}));if(ms[0])P.push({x:+ms[0][1],y:+ms[0][2],k:'d',t:String(ti+1),lab:t.nm})});
    const rz=(fq.r&&fq.r[1])||z;const r=xyOf(fq.r&&fq.r[2]);if(r&&rz===z)P.push({x:r[0],y:r[1],k:'r',t:'?',lab:fq.r[0]});
    const i=list.findIndex(q=>q.id===fq.id);const prev=i>0?list[i-1]:null,next=i>=0&&i<list.length-1?list[i+1]:(i<0&&list[0]?list[0]:null);
    h+='<div class="gmw'+(ui.gfull?' full':'')+'">'+gmapHtml(z,P,null,1,!ui.gall)+'<button class="gmf2" data-a="gall">'+(ui.gall?'퀘스트 쪽 확대':'지역 전체')+'</button><button class="gmf" data-a="gfull">'+(ui.gfull?'작게':'큰 화면')+'</button><div class="gmnav"><button data-a="amq" data-k="'+(prev?prev.id:'')+'"'+(prev?'':' disabled')+'>◀</button><button data-a="amq" data-k="'+(next?next.id:'')+'"'+(next?'':' disabled')+'>▶</button></div><button class="gmx" data-a="'+(ui.amback?'amback':'amq')+'" data-k="">✕</button></div>';
    const lvc=lvCls(fq.lv,L);
    h+='<div class="card gmq"><div class="h"><b>'+esc(fq.n)+'</b><span class="gmlv '+lvc+'">권장 Lv '+(fq.lv||'?')+'</span><small>'+(fq.m||1)+'레벨부터 수락</small></div>'
      +'<p class="obj">'+esc(fq.o||'')+'</p>'
      +'<div class="gst"><span class="k g">! 받는 곳</span><span>'+esc((fq.g&&fq.g[0])||'')+' <small>'+esc((fq.g&&fq.g[1])||'')+(g?' '+g[0]+', '+g[1]:'')+'</small></span></div>'
      +T.slice(0,3).map((t,ti)=>'<div class="gst"><span class="k o">'+(ti+1)+' 할 일</span><span>'+esc(t.nm||'')+' <small>'+esc(t.where||'')+'</small></span></div>').join('')
      +'<div class="gst"><span class="k r">? 반납</span><span>'+esc((fq.r&&fq.r[0])||'')+' <small>'+esc(rz)+(r?' '+r[0]+', '+r[1]:'')+'</small></span></div>'
      +'<div class="gmb"><button class="btn sm ghost" data-a="qopen" data-k="'+fq.id+'">자세히</button><button class="btn sm ghost" data-a="mapst" data-k="atlas">우리 지도에서</button><button class="btn sm" data-a="qldone" data-k="'+fq.id+'">끝냈어요</button></div>'
      +(i>=0?'<p class="note">이 지역 지금 할 만한 퀘스트 '+(i+1)+'/'+list.length+' · ◀ ▶ 로 넘겨 보세요</p>':'')+'</div>';
    return h}
  /* 퀘스트를 안 골랐을 때: 받을 수 있는 곳(!) · 반납할 곳(?) */
  const G=[];list.forEach(q=>{const p=xyOf(q.g&&q.g[2]);if(!p||(q.g[1]&&q.g[1]!==z))return;const o=G.find(x=>Math.hypot(x.x-p[0],x.y-p[1])<3);if(o){o.c++;o.qs.push(q)}else G.push({x:p[0],y:p[1],c:1,qs:[q]})});
  const pins=G.map(o=>({x:o.x,y:o.y,k:'g',t:'!',c:o.c,a:'amq',id:o.qs[0].id}));
  Object.keys(c.ql||{}).forEach(id=>{if(c.ql[id]!==2)return;const q=QDB.get(+id);if(!q||!q.r)return;const p=xyOf(q.r[2]);if(p&&(q.r[1]||q.z)===z)pins.push({x:p[0],y:p[1],k:'r',t:'?',a:'amq',id:q.id})});
  /* 내 퀘스트(아직 진행 중): 할 일 자리 ⚔ · 이 지역 던전 입구 🏰 (다 했으면 ✓) */
  Object.keys(c.ql||{}).forEach(id=>{if(c.ql[id]===2)return;const q=QDB.get(+id);if(!q||mqDone(c,q))return;obPlaces(q).forEach(o=>{if(o.dg||!zEq(o.zone,z))return;const p=xyOf(o.xy);if(p&&!pins.some(x=>x.k==='mo'&&x.id===q.id&&Math.hypot(x.x-p[0],x.y-p[1])<3))pins.push({x:p[0],y:p[1],k:'mo',ic:MKS.swords,a:'amq',id:q.id,lab:o.nm})})});
  {const seen={};DGS.forEach(d=>{const E=DGLOC[d.slug];if(!E||!zEq(E[0],z))return;const p=xyOf(E[1]);if(!p)return;const S=dgState(c,d);const o=seen[E[1]];if(o){o.ds.push(d);o.all=o.all&&S.all;o.n+=S.inLog.length;return}seen[E[1]]={p,ds:[d],all:S.all,n:S.inLog.length}});
    Object.values(seen).forEach(o=>pins.push({x:o.p[0],y:o.p[1],k:o.all?'dgd':'dg',ic:o.all?MKS.check:MKS.gate,c:o.n||0,a:'dgo',id:o.ds[0].slug,lab:dgGroupName(o.ds)}))}
  h+='<div class="gmw'+(ui.gfull?' full':'')+'">'+gmapHtml(z,pins,null,1)+'<button class="gmf" data-a="gfull">'+(ui.gfull?'작게':'큰 화면')+'</button></div><p class="note">! 를 누르면 그 퀘스트를 지도와 함께 보여 줘요 · 숫자 = 같은 곳에서 받는 퀘스트 수'+(Object.values(c.ql||{}).includes(2)?' · ? = 반납할 곳':'')+(pins.some(x=>x.k==='mo')?' · ⚔ = 내 퀘스트 할 일':'')+(pins.some(x=>/^dg/.test(x.k))?' · 🏰 = 던전 입구 (✓ 퀘스트 다 함)':'')+'</p>';
  h+='<div class="gml">'+list.slice(0,8).map(q=>'<button class="lgq" data-a="amq" data-k="'+q.id+'"><span class="lvq2">'+(q.lv||'?')+'</span><span class="m"><b>'+esc(q.n)+'</b><small>'+esc((q.g&&q.g[0])||'')+'</small></span></button>').join('')+(list.length>8?'<p class="note">외 '+(list.length-8)+'개</p>':'')+'</div>';
  return h}

/* ===== ⭐ 추천 레벨업 (계획 · 여정 · 지금 할 일 · 단계) ===== */
const ZIC=[['엘윈','achievement_zone_elwynnforest'],['서부 몰락','achievement_zone_westfall_01'],['붉은마루','achievement_zone_redridgemountains'],['그늘숲','achievement_zone_duskwood'],['가시덤불','achievement_zone_stranglethorn_01'],['던 모로','achievement_zone_dunmorogh'],['모단','achievement_zone_lochmodan'],['저습지','achievement_zone_wetlands_01'],['아라시','achievement_zone_arathihighlands_01'],['힐스브래드','achievement_zone_hillsbradfoothills'],['알터랙','achievement_zone_alteracmountains_01'],['황야의 땅','achievement_zone_badlands_01'],['슬픔의 늪','achievement_zone_swampsorrows_01'],['저주받은','achievement_zone_blastedlands_01'],['이글거리는','achievement_zone_searinggorge_01'],['불타는 평원','achievement_zone_burningsteppes_01'],['동부 내륙','achievement_zone_hinterlands_01'],['서부 역병','achievement_zone_westernplaguelands_01'],['동부 역병','achievement_zone_easternplaguelands'],['티리스팔','achievement_zone_tirisfalglades_01'],['은빛소나무','achievement_zone_silverpine_01'],['텔드랏실','achievement_zone_darnassus'],['어둠의 해안','achievement_zone_darkshore_01'],['잿빛','achievement_zone_ashenvale_01'],['돌발톱','achievement_zone_stonetalon_01'],['불모','achievement_zone_barrens_01'],['잊혀진 땅','achievement_zone_desolace'],['버섯구름','achievement_zone_thousandneedles_01'],['먼지진흙','achievement_zone_dustwallowmarsh'],['페랄라스','achievement_zone_feralas'],['타나리스','achievement_zone_tanaris_01'],['운고로','achievement_zone_ungorocrater_01'],['악령의 숲','achievement_zone_felwood'],['여명의 설원','achievement_zone_winterspring'],['아즈샤라','achievement_zone_azshara_01'],['실리더스','achievement_zone_silithus_01'],['듀로타','achievement_zone_durotar'],['멀고어','achievement_zone_mulgore_01'],['달의 숲','spell_arcane_teleportmoonglade'],['아이언포지','inv_misc_tournaments_banner_dwarf'],['스톰윈드','inv_misc_tournaments_banner_human']];
const zIco=z=>{const f=ZIC.find(x=>String(z||'').includes(x[0]));return f?f[1]:'inv_misc_map_01'};
/* 계획: 앱 추천(기존 루트) · 퀘스트 많은 곳 */
/* 구간 → 지역별 묶음 (퀘스트 줄에 처음 나온 순서). 받는 지역이 빈 줄은 퀘스트 자료의 지역, 그것도 없으면 바로 앞 줄 지역.
   대도시(스톰윈드 등)나 퀘스트 2개 이하인 지역은 앞 지역에 붙임 — 다녀오는 길에 하는 것 */
const CAPZ=new Set(['스톰윈드','아이언포지','다르나서스','오그리마','썬더 블러프','언더시티']);
function secNodes(S){const by=new Map();let prev=S.z.split(' · ')[0];
  for(const q of S.q){const X=QDB&&QDB.get(q.id);let z=(X&&X.z&&MAPZ[zn(X.z)]?X.z:'')||q.gz||prev;if(CAPZ.has(z))z=prev;prev=z;if(!by.has(z))by.set(z,[]);by.get(z).push(q)}
  const E=[...by.entries()];const keep=E.filter(([z,qs])=>qs.length>2);if(!keep.length)return [{z:S.z.split(' · ')[0],a:S.a,b:S.b,S,sq:S.q}];
  const G=keep.map(([z,qs])=>({z,a:S.a,b:S.b,S,sq:qs.slice()}));
  E.forEach(([z,qs],i)=>{if(qs.length>2)return;const before=E.slice(0,i).reverse().find(e=>e[1].length>2);const g=G.find(g=>g.z===(before||keep[0])[0]);g.sq.push(...qs)});
  return G}
function recPlans(c){const L=c.lv;const R=routeOf(c);const out=[];
  const segs=R.filter(S=>S.b>=L).slice(0,3);
  /* 구간 하나에 지역이 여럿(어둠의 해안 → 서부 몰락지대 → 모단 호수)이면 지역마다 따로 — 예전엔 첫 지역 퀘스트만 단계에 나왔음 */
  if(segs.length){const nodes=segs.flatMap(secNodes);const i0=Math.max(0,nodes.findIndex(n=>L>=n.a&&L<=n.b));
    out.push({k:'app',name:'앱 추천 루트',nodes:nodes.slice(i0,i0+5),n:segs.reduce((n,S)=>n+S.q.length,0)})}
  if(QDB){const Z={};for(const q of QDB.values()){if(!q.z||q.c==='던전'||q.c==='기타'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if(/스톰윈드|아이언포지|다르나서스|특별/.test(q.z))continue;if((q.lv||0)<L-2||(q.lv||0)>L+4||(q.m||0)>L)continue;(Z[q.z]=Z[q.z]||[]).push(q)}
    const top=Object.entries(Z).sort((a,b)=>b[1].length-a[1].length).slice(0,3).map(([z,qs])=>{const lv=qs.map(q=>q.lv).sort((a,b)=>a-b);return {z,a:lv[0],b:lv[lv.length-1],qs}}).sort((a,b)=>a.a-b.a);
    if(top.length)out.push({k:'many',name:'퀘스트 많은 곳',nodes:top,n:top.reduce((n,t)=>n+t.qs.length,0)})}
  /* 미리보기: 루트 종류 3가지(사용자 2026-12-01 「아이템파밍 / 레벨업 빠른 / 지역 정리」) — 빠른 레벨업 = 앱 추천 루트 그대로 */
  if(PVE){const A=out.find(p=>p.k==='app');const o2=[];if(A)o2.push(Object.assign({},A,{name:'빠른 레벨업',ic:'⚡',why:'가까운 순서 · 같은 마을은 모아서'}));
    if(QDB){const G=A?gearPlan(c,A.nodes):null;if(G)o2.push(G);const Zp=zonePlan(c,A);if(Zp)o2.push(Zp)}if(o2.length)return o2}
  return out}
/* 퀘스트 보상 중 내게 좋아지는 템(이중 특성이면 둘 중 하나라도) — 장비 탭과 같은 기준(usable · 근접 천 안 권함 · bestSlot) */
let _QUP={k:'',m:new Map()};
function qUpIt(c,id){const k=c.id+'|'+c.lv+'|'+c.spec+'|'+(c.spec2||'')+'|'+gmEff(c)+'|'+JSON.stringify(c.eq||{})+JSON.stringify(c.eqv||{});if(_QUP.k!==k)_QUP={k,m:new Map()};if(_QUP.m.has(id))return _QUP.m.get(id);
  const R=qRw(id);const C2=dgC2(c);let best=null;
  for(const x of [...(R.ch||[]),...(R.fx||[])]){const it=IT.get(x[0]);if(!it||!usable(it,c)||clothNo(c,it))continue;for(const cc of C2?[c,C2]:[c]){const b=bestSlot(it,cc);if(b&&b.g>.01&&(!best||b.g>best.g))best={it,g:b.g,s:b.s,two:cc!==c}}}
  _QUP.m.set(id,best);return best}
/* 🎁 템 파밍: 앞으로 갈 지역마다 보상이 좋아지는 퀘스트만(앞 퀘스트는 단계 짤 때 따라 들어옴) */
function gearPlan(c,nodes){const L=c.lv;const out=[];let tot=0;
  for(const n of nodes){const qs=[];for(const q of QDB.values()){if(!zEq(q.z,n.z)||q.c==='던전'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if((q.lv||0)<L-4||(q.lv||0)>n.b+2||(q.m||0)>Math.max(L,n.a)+1)continue;if(qUpIt(c,q.id))qs.push(q)}
    if(qs.length){out.push({z:n.z,a:n.a,b:n.b,qs,cap:40});tot+=qs.length}}
  return out.length?{k:'gear',name:'템 파밍',ic:'🎁',why:'껴지는 보상만 · 앞 퀘스트 같이',nodes:out,n:tot}:null}
/* 🗺 지역 정리: 지금 지역 먼저, 남은 퀘스트를 낮은 레벨까지 다 */
function zonePlan(c,A){const L=c.lv;const Z={};for(const q of QDB.values()){if(!q.z||q.c==='던전'||q.c==='기타'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if(/스톰윈드|아이언포지|다르나서스|특별|직업/.test(q.z))continue;if((q.lv||0)>L+2||(q.m||0)>L)continue;(Z[q.z]=Z[q.z]||[]).push(q)}
  const cur=(c.lpos&&c.lpos.z)||(A&&A.nodes[0]&&A.nodes[0].z)||'';const near=qs=>qs.filter(q=>(q.lv||0)>=L-6).length;
  const ent=Object.entries(Z).filter(([z,qs])=>qs.length>=3).sort((a,b)=>(zEq(b[0],cur)-zEq(a[0],cur))||(near(b[1])-near(a[1]))||(b[1].length-a[1].length));
  const nodes=ent.slice(0,4).map(([z,qs])=>{const lv=qs.map(q=>q.lv||0).sort((a,b)=>a-b);return {z,a:lv[0],b:lv[lv.length-1],qs,cap:80}});
  return nodes.length?{k:'zone',name:'지역 정리',ic:'🗺',why:'이 지역 남은 것 다 · 낮은 레벨 포함',nodes,n:nodes.reduce((t,x)=>t+x.qs.length,0)}:null}
/* 왜 이 단계? 한 줄 (미리보기) */
let _PRV=null;function qRev(id){if(!_PRV){_PRV=new Map();for(const X of QDB.values())for(const p of [...(X.pre||[]),...(X.pre1||[])]){if(!_PRV.has(p))_PRV.set(p,[]);_PRV.get(p).push(X.id)}}return _PRV.get(id)||[]}
function qLaterUp(c,id){const seen=new Set([id]);let fr=[id];for(let d=0;d<4&&fr.length;d++){const nx=[];for(const i of fr){const later=[];let ch=null;try{ch=chainOf(i)}catch(e){}if(ch&&ch.length>1){const k=ch.findIndex(r=>r[6]===i);ch.slice(k+1).forEach(r=>{if(r[6])later.push(r[6])})}qRev(i).forEach(x=>later.push(x));
      for(const j of later){if(seen.has(j))continue;seen.add(j);const X=QDB.get(j);if(!X||!qdbOk(c,X)||mqDone(c,X))continue;const u=qUpIt(c,j);if(u)return u;nx.push(j)}}fr=nx}return null}
/* 🔗 연계 탭: 이 동선·퀘스트창에 걸린 연계(3단계 넘는 것)를 한 줄씩 — 점 줄(끝냄 · 지금 · 이 동선에 있음) · 지금 단계 · 끝 보상. 누르면 큰 지도에서 그 단계 */
function chainTab(c,ST){ui._chN=0;if(!QDB)return '';const ql=c.ql||{};const seen=new Map(),stPos=new Map();
  ST.forEach((s,si)=>s.items.forEach(it=>{if(!stPos.has(it.q.id))stPos.set(it.q.id,si)}));
  /* 후보: 이 동선 퀘스트 · 퀘스트창 · 하다 만 연계(끝낸 퀘스트 중 지금 레벨 근처) — 동선 자료에 다음 단계가 없어도 시작한 연계가 사라지지 않게 */
  const L=c.lv||1;const mqN=Object.keys(c.mq||{}).map(Number).filter(i=>{const X=QDB.get(i);return X&&(X.lv||0)>=L-6});
  const cand=[...new Set([...stPos.keys(),...Object.keys(ql).filter(k=>ql[k]>=1&&ql[k]<3).map(Number),...mqN])];
  for(const id of cand){let ch=null;try{ch=chainOf(id)}catch(e){}if(!ch)continue;ch=ch.filter(r=>r[6]);if(ch.length<3)continue;const root=ch[0][6];const o=seen.get(root);if(!o||o.ch.length<ch.length)seen.set(root,{ch})}
  const rows=[...seen.values()].map(({ch})=>{const ids=ch.map(r=>r[6]);const dn=ids.map(i=>{const X=QDB.get(i);return !!(X&&mqDone(c,X))});const cur=dn.indexOf(false);if(cur<0)return null;{const X=QDB.get(ids[cur]);if(!X||!qdbOk(c,X)||exOut(c,X))return null}
    const inR=new Set(ids.filter(i=>stPos.has(i)));const pos=Math.min(...ids.map(i=>stPos.has(i)?stPos.get(i):1e9));return {ch,ids,dn,cur,inR,pos,u:qUpIt(c,ids[ids.length-1])}}).filter(Boolean).sort((a,b)=>((b.cur>0)-(a.cur>0))||a.pos-b.pos||a.ids.length-b.ids.length);/* 하다 만 연계 먼저 */
  ui._chN=rows.length;if(!rows.length)return '<p class="empty-st">이 동선엔 3단계 넘는 연계 퀘스트가 없어요.</p>';
  return '<div class="chtab">'+rows.slice(0,12).map(r=>{const cq=QDB.get(r.ids[r.cur]);const z=(cq&&((cq.g&&cq.g[1])||cq.z))||'';
    return '<button class="chr" data-a="mmgo" data-k="'+r.ids[r.cur]+'"><span class="m"><b>'+esc(r.ch[0][1])+'</b><span class="chd">'+r.ids.map((i,j)=>'<i class="'+(r.dn[j]?'f':j===r.cur?'c':'')+(r.inR.has(i)?' r':'')+'"></i>').join('')+'<em>'+(r.cur+1)+'/'+r.ids.length+'</em></span><small>지금 「'+esc(cq?cq.n:r.ch[r.cur][1])+'」'+(z?' · '+esc(z):'')+(r.u?' · 🎁 '+esc(r.u.it.nm):'')+'</small></span><i class="cv">›</i></button>'}).join('')
    +'<p class="chleg"><i class="f"></i>끝냄<i class="c"></i>지금<i class="r"></i>이 동선에 있음</p></div>'}
/* 📋 퀘스트 설명 줄 (2026-12-01 용현 「퀘스트 가시성이 부족해 설명도 부족하고」 → 할 일 한 줄 · 누구·어디 · 보상 · 퀘스트 글 — 지도·레벨업 단계·던전 동선이 같이 씀) */
function qTodoL(id){const X=QDB&&QDB.get(+id);if(!X)return [];let T=[];try{T=tasksOf(QD.get(+id)||{},X.o||'')}catch(e){}
  if(T.length)return T.map(t=>(T_IC[t.type]||'•')+' '+t.nm+(t.cnt?' '+t.cnt:''));
  if(X.r&&X.r[0]&&(!X.g||X.r[0]!==X.g[0]))return ['💬 '+X.r[0]+(X.r[1]&&X.g&&X.r[1]!==X.g[1]?'('+X.r[1]+')':'')+'에게 가기'];return []}
/* 한 줄: 같은 아이콘은 한 번만(⚔️ A 8, B 8) */
function qTodo(id){const L=qTodoL(id);if(!L.length)return '';const G=[];L.slice(0,3).forEach(t=>{const i=t.indexOf(' '),ic=t.slice(0,i),nm=t.slice(i+1);const g=G[G.length-1];if(g&&g[0]===ic)g[1].push(nm);else G.push([ic,[nm]])});return G.map(g=>g[0]+' '+g[1].join(', ')).join(' · ')+(L.length>3?' 외 '+(L.length-3):'')}
function qMobs(id){const X=QDB&&QDB.get(+id);const out=[];((X&&X.t)||[]).forEach(t=>{if(t&&t[0]==='수집'&&Array.isArray(t[2]))t[2].forEach(m=>{let n=m&&m[0];if(!n)return;if(typeof D_NPCKO!=='undefined'&&D_NPCKO[n])n=D_NPCKO[n];if(!out.includes(n))out.push(n)})});
  /* 한글 이름이 있으면 영어로만 남은 이름은 뺌 */const K=out.filter(n=>/[가-힣]/.test(n));return K.length?K:out}
function qRwTxt(c,id){if(typeof rwLoad==='function')rwLoad();const R=RWD.get(+id)||{};const u=qUpIt(c,+id);return [(R.xp?'+'+R.xp.toLocaleString()+' XP':''),(u?'🎁 '+u.it.nm:'')].filter(Boolean).join(' · ')}
const qXy=xy=>{const q=xyOf(xy);return q&&q[0]>=0&&q[1]>=0?' '+Math.round(q[0])+', '+Math.round(q[1]):''};
function qNfRows(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return [];const R=[];
  const td=type==='turn'||o.noTodo?[]:qTodoL(id);if(td.length)R.push(['할 일',o.lite?esc(qTodo(id)):td.slice(0,5).map(esc).join('<br>')+(td.length>5?'<br>외 '+(td.length-5):'')]);
  if(type!=='turn'){const M=qMobs(id);if(M.length)R.push(['얻는 곳',esc(M.slice(0,3).join(', '))+(M.length>3?' 외 '+(M.length-3):'')])}
  const g=X.g,r=X.r;
  if(type==='get'&&g&&g[0])R.push(['받는 곳',esc(g[0])+(g[3]==='item'?' (물건)':'')+'<small>'+esc((g[1]||'')+qXy(g[2]))+'</small>']);
  if(type!=='get'&&r&&r[0])R.push(['반납',esc(r[0])+'<small>'+esc((r[1]||'')+qXy(r[2]))+'</small>']);
  const rw=qRwTxt(c,id);if(rw)R.push(['보상',esc(rw)]);return R}
function qNf(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return '';const R=qNfRows(c,id,type,o);if(!R.length&&!X.o)return '';
  return '<div class="qnf">'+R.map(x=>'<div class="qnr"><i>'+x[0]+'</i><span>'+x[1]+'</span></div>').join('')+(X.o&&!o.noTxt?'<details class="qnt"><summary>퀘스트 글</summary><p>'+esc(X.o)+'</p></details>':'')+'</div>'}
/* 한 줄 요약(글): 받기·하기 = 할 일 · 보상 / 반납 = 누구에게 · 보상 */
function qSum(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return '';const P=[];
  if(type==='turn'){if(X.r&&X.r[0])P.push(X.r[0]+'에게')}
  else if(o.noTodo){const M=qMobs(id);if(M.length)P.push('얻는 곳 '+M.slice(0,2).join(', ')+(M.length>2?' 외 '+(M.length-2):''));if(X.r&&X.r[0])P.push('반납 '+X.r[0])}
  else{const t=qTodo(id);if(t)P.push(t)}
  const rw=qRwTxt(c,id);if(rw)P.push(rw);return P.join(' · ')}
/* 기본은 한 줄, 누르면 펼쳐서 자세히(할 일 · 얻는 곳 · 받는 곳/반납 · 보상 · 퀘스트 글) — pre = 앞에 붙일 표시(레벨·던전·평판 등, HTML) */
function qNd(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return o.pre?'<small>'+o.pre+'</small>':'';const sm=qSum(c,id,type,o);const R=qNfRows(c,id,type,o);if(o.pre)o.pre=String(o.pre).replace(/^\s*·\s*/,'');
  return '<details class="qnd"><summary><span>'+(o.pre||'')+(o.pre&&sm?' · ':'')+esc(sm)+'</span></summary><div class="qnf">'+R.map(x=>'<div class="qnr"><i>'+x[0]+'</i><span>'+x[1]+'</span></div>').join('')+(X.o?'<p class="qno">'+esc(X.o)+'</p>':'')+'</div></details>'}
/* 한 줄짜리(퀘스트가 많은 곳): 할 일 · 누구 좌표 · 보상 */
function qNfLite(c,id,type){const R=qNfRows(c,id,type,{lite:1}).filter(x=>x[0]!=='얻는 곳');return R.length?'<p class="qnl">'+R.map(x=>x[1].replace(/<small>(.*?)<\/small>/,(m,t)=>{const xy=(t.match(/\d+, \d+$/)||[''])[0];return xy?' '+xy:''})).join(' · ')+'</p>':''}
/* 단계 하나의 퀘스트들을 펼쳐 보기 */
function stNf(c,s){const seen=new Set();const L=s.items.filter(it=>{const k=it.type+it.q.id;if(seen.has(k))return false;seen.add(k);return true});
  return '<details class="nxd"><summary aria-label="퀘스트 설명 펼치기"></summary>'+L.map(it=>'<div class="nxq"><b>'+RST[it.type][0]+' · '+esc(it.q.nm)+'</b>'+qNf(c,it.q.id,it.type)+'</div>').join('')+'</details>'}
function stTodo(c,s){const T=[];const seen=new Set();s.items.forEach(it=>{if(it.type!=='do'||seen.has(it.q.id))return;seen.add(it.q.id);const t=qTodo(it.q.id);if(t)T.push(t)});return T.length?'<small class="nxt">'+esc(T.slice(0,2).join(' · '))+(T.length>2?' 외 '+(T.length-2):'')+'</small>':''}
function stUp(c,s,gear){for(const it of s.items){if(it.type==='turn'||(gear&&it.type==='get')){const u=qUpIt(c,it.q.id);if(u)return u}}return null}
function stWhy(c,s,pk){const R=[];const its=s.items;const ups=[];its.forEach(it=>{if(it.type==='turn'||(pk.k==='gear'&&it.type==='get')){const u=qUpIt(c,it.q.id);if(u&&!ups.some(x=>x.it.id===u.it.id))ups.push(u)}});
  if(ups.length)R.push('🎁 '+ups.slice(0,2).map(u=>'「'+u.it.nm+'」').join(' ')+(ups.length>2?' 외 '+(ups.length-2):'')+' 껴요');
  else{/* 뒤 퀘스트(연계 다음 단계 · 이걸 앞 퀘스트로 둔 퀘스트) 보상이 좋으면 그걸 이유로 — 템 파밍에 앞 퀘스트로 들어온 단계 등 */let eu=null;for(const it of its){eu=qLaterUp(c,it.q.id);if(eu)break}
    if(eu)R.push('🎁 「'+eu.it.nm+'」까지 이어져요')}
  if(its.some(it=>it.q.gqi))R.push('🎯 로드맵 템');
  if(its.some(it=>it.q.dg||it.q.dgq))R.push('🏰 던전 준비');
  if(its.some(it=>it.q.rpf))R.push('🏅 평판');
  const n=new Set(its.map(it=>it.q.id)).size;if(n>1)R.push(s.mix?'한 마을에서 '+n+'개':'한곳에서 '+n+'개');
  if(!R.length)R.push(s.trv&&s.trv.t>=.5?'다음으로 가까운 곳 · 약 '+trvMin(s.trv.t):c.lpos&&c.lpos.xy?'가장 가까운 곳':'여기서 시작');
  return '<div class="qwhy"><b>왜?</b> '+R.slice(0,3).map(esc).join(' · ')+'</div>'}
/* ✨ 포에버가 옛 지역에 더한 퀘스트(번호 90000+) — 지역 퀘스트 절반 넘게가 새 것(강물터 등 새 지역)이면 다 새 것이라 안 붙임 */
let _FVZ=null;const fvTag=q=>{if(!PVE||!q||+q.id<90000||!QDB)return '';if(!_FVZ){const T={};for(const X of QDB.values()){if(!X.z)continue;const t=T[X.z]=T[X.z]||[0,0];t[0]++;if(X.id>=90000)t[1]++}_FVZ={};for(const z in T)_FVZ[z]=T[z][1]/T[z][0]}const X=QDB.get(+q.id);const z=X&&X.z;return z&&_FVZ[z]>=.5?'':' · ✨포에버 추가'};
/* 퀘스트 하나 → 받기·하기·반납 위치 */
function recQ(id,z0){const q=(QDB&&QDB.get(id))||(QDB?rqAsQ(id):null);const d=QD.get(id)||{};if(!q&&!d.g)return null;
  const G=(q&&q.g)||d.g||[],R=(q&&q.r)||d.r||[];const t=(d.t||[])[0];const wf=(d.wf&&d.wf.t)||[];const qp=qPlace(q);const txy=t?xyOf(t[2]):null;
  const GO=GOB(id)||{},GG=GQ(id);
  /* 받은 물건을 가져다주기만 하는 퀘스트(전달: 메이벨의 연애 편지 등)도 반납이 곧 할 일 → 위치 없는 「하기」 단계를 만들지 않음 */
  const talk=t&&((t[0]==='대화'&&/반납하는 NPC와 이야기/.test(t[1]||''))||(t[0]==='전달'&&!txy&&(d.t||[]).length===1));
  const gxy=xyOf(G[2])||(GO.g&&zEq(GO.g[0],G[1]||(q&&q.z)||z0)?[GO.g[1],GO.g[2]]:null);
  const rT=GG&&GG.ph==='t'&&GG.o&&zEq(GG.o[0],R[1]||(q&&q.z)||z0)?[GG.o[1],GG.o[2]]:null;const rxy=xyOf(R[2])||rT||(GO.r&&zEq(GO.r[0],R[1]||(q&&q.z)||z0)?[GO.r[1],GO.r[2]]:null);
  let o=talk?null:t&&t[1]?{nm:t[1],xy:txy||(qp&&qp.xy),z:txy?null:qp&&qp.zone}:qp&&!(d.t&&d.t.length)?{nm:qp.nm,xy:qp.xy,z:qp.zone}:null;
  /* 게임이 알려 준 목표 위치가 있으면 그 자리로, 길안내 다음 지점(동굴 입구 등)이 따로 있으면 경유지(via)로 */
  if(o&&GG&&GG.ph==='o'&&GG.o){o={nm:o.nm,xy:[GG.o[1],GG.o[2]],z:GG.o[0]};if(GG.w&&zEq(GG.w[0],GG.o[0])&&Math.hypot(GG.w[1]-GG.o[1],GG.w[2]-GG.o[2])>2.5)o.via=[GG.w[1],GG.w[2]]}
  const qt=(q&&q.o)||'',zq=(q&&q.z)||z0;
  if(o&&o.nm&&!/[가-힣]/.test(o.nm)){const k=qCountObj(qt);if(k)o=Object.assign({},o,{nm:k.replace(/\s\d+(개|마리|명|장)$/,'')})}
  /* 「평판을 유지하면서 …를 처치」는 평판이 조건일 뿐이고 할 일은 따로 있음 → 평판 올리기는 「올리고/높이고」일 때만 */
  const repUp=/평판/.test(qt)&&!/평판을?\s?유지/.test(qt);
  /* 목표 자료가 없는데 글에 할 일(처치·모으기·구출…)이 있으면 글 속 장소로 「하기」 단계를 만듦 (장소 좌표는 그 지역 거점 이름과 맞을 때만) */
  if(!o&&!talk&&qt&&qObjAct(qt)){const pl=qTextPlace(qt,zq);o={nm:pl?pl.nm:'퀘스트 목표',xy:pl&&pl.xy||null,z:zq,tx:1}}
  return {id,nm:(q&&q.n)||'',lv:(q&&q.lv)||0,z:zq,g:[G[0],G[1]||zq,gxy],r:[R[0],R[1]||zq,rxy],o,/* 대화만 하면 끝나는 퀘스트는 '하기' 단계를 만들지 않음 */rep:repUp&&!o,cnt:wf.filter(x=>x[1]>0)}}
/* 게임에서 불러온 기록이 있을 때만: 앞 퀘스트를 아직 안 했으면 「먼저 ○○」 (불러온 적 없으면 끝낸 퀘스트를 몰라서 안 보여 줌) */
/* 「N레벨부터」 — 자료에 없어 어림한 값이면 (추정) */
function mTxt(q){return ((q&&q.m)||1)+'레벨부터'+(q&&q.mEst?' (추정)':'')}
/* 아직 안 한 앞 퀘스트(받을 수 있는 것) 하나 — 목록에 「먼저 「…」」로 */
function preFirst(c,id){const X=QDB&&QDB.get(id);if(!X)return null;const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
  for(const g0 of [...(X.pre||[]).map(p=>[p]),...(X.pre1&&X.pre1.length?[X.pre1]:[]),...(QPAR[id]!=null&&!(X.pre||[]).includes(QPAR[id])?[[QPAR[id]]]:[])]){/* 「이 중 하나」 묶음은 내 직업이 받는 것만 봄 — 예전엔 다른 직업 것을 끝낸 것으로 쳐서 묶음이 늘 끝난 것처럼 보였음(발타라크 「중요한 요소」) */const g=g0.length>1?g0.filter(p=>{const P=QDB.get(p);return !P||qdbOk(c,P)}):g0;if(!g.length||g.some(dn))continue;const P=QDB.get(g.find(p=>QDB.has(p)));if(P)return P}return null}
function preHint(c,id){if(!QDB)return '';const D=QDB.get(id);if(!D)return '';const ql=c.ql||{};
  /* 연계 부모(QPAR)가 이 퀘스트로 보내는 안내 퀘스트(bc)면 앞 퀘스트가 아님 — 안 해도 받을 수 있음(예: 「어둠의 해안에 생긴 문제」 → 「정신 없는 발굴조사단장」) */
  const par=QPAR[id]!=null&&!((QDB.get(QPAR[id])||{}).bc===id&&!(D.pre||[]).length&&!(D.pre1||[]).length)?QPAR[id]:null;
  const P=[...new Set([...(D.pre||[]),...((D.pre1&&D.pre1.length===1)?D.pre1:[]),...(par!=null?[par]:[])])].filter(p=>p!==id);
  for(const p of P){const X=QDB.get(p);if(!X||mqDone(c,X)||(ql[p]||0)>=1)continue;return ' · <b class="prh">먼저 「'+esc(X.n||'')+'」</b>'}return ''}
/* 퀘스트 글에 직접 할 일이 있는지 (처치·모으기·구출·호위… 또는 「6개·8마리」 같은 개수) */
function qObjAct(t){return /(처치|모아|모으|모집|구출|해제|호위|회수|채취|획득|수집|파괴|제거|불태|죽여|잡아|조사해)/.test(t)||/\d+\s?(개|마리|명|장|곳|번)/.test(t)}
/* 글 속 「○○에서·○○ 곳곳·○○ 근처·○○에 있는 (대상)」 장소 → 이름과(그 지역 거점과 맞으면) 좌표. 「…에 있는 ○○에게」처럼 NPC 자리를 말하는 것은 뺌 */
function qTextPlace(t,zone){const H=(typeof QHUB!=='undefined'&&QHUB[zone])||[];const nz=s=>String(s).replace(/\s|의/g,'');
  const re=/((?:[가-힣A-Za-z'’]+\s){0,3}[가-힣A-Za-z'’]+?)(에서|의? 곳곳| 근처에서| 근처| 주위에|에 있는| 밖으로| 안에서)/g;let m;const C=[];
  while((m=re.exec(t))){const after=t.slice(m.index+m[0].length,m.index+m[0].length+18);if(/에게/.test(after)&&!/에게서/.test(after))continue;
    const nm=qLastWords(m[1]);if(!nm||nm.length<2||/에게서$/.test(nm))continue;
    const k=nz(nm);let hit=null;for(const h of H){const hk=nz(h[0]);let p=0;while(p<hk.length&&p<k.length&&hk[p]===k[p])p++;if(k.includes(hk)||hk.includes(k)||p>=3){hit=h;break}}
    C.push({nm,xy:hit?[hit[1],hit[2]]:null})}
  const best=C.find(x=>x.xy)||C[0];if(best)return best;
  /* 장소가 없으면 「도둑맞은 보급품 6개」처럼 할 일 이름으로 */
  const c=qCountObj(t);return c?{nm:c,xy:null}:null}
/* 글 속 「○○ 6개·8마리」가 하나뿐이면 그 이름 */
function qCountObj(t){const M=[...t.matchAll(/([가-힣][가-힣]*(?:\s[가-힣]+){0,2})\s?(\d+)\s?(개|마리|명|장)/g)];if(M.length!==1)return null;const w=qLastWords(M[0][1]);return w?w+' '+M[0][2]+M[0][3]:null}
/* 「○○을 위해 □□」「도구를 사용해 □□」처럼 앞에 붙은 말을 떼고 마지막 이름 덩어리만 */
function qLastWords(x){const w=String(x).trim().split(/\s+/);let i=-1;w.forEach((v,k)=>{if(k<w.length-1&&/(을|를|위해|에게|에게서|하고|하며|면서|해|하여|가서|후|다음|그런|로|으로|에|에서)$/.test(v))i=k});const r=w.slice(i+1);const last=r[r.length-1]||'';if(/(에게서|에게|에|로)$/.test(last))return '';return r.join(' ')}
/* 던전 준비: 지금 레벨 던전(레벨업 화면 「지금 갈 만한 던전」과 같은 3곳) + 「던전 넣기」로 고른 던전의 「들어가기 전에 받기」 퀘스트(dqPick)를 받는 지역별로.
   아직 안 한 앞 퀘스트(필요한 것만, 「이 중 하나」는 받을 수 있는 첫 것)도 받기·하기·반납으로 같이 — 앞 퀘스트를 아직 못 받으면 그 던전 퀘스트는 뺌. 던전 퀘스트 자체는 받기만(go) */
function dgPrepQ(c){if(!QDB)return new Map();const L=c.lv,ql=c.ql||{};
  const ds=[...new Map([...dgNow(L).filter(d=>d.lo>=10).sort((a,b)=>b.fit-a.fit).slice(0,3),...(c.pdg||[]).map(s=>DG[s]).filter(d=>d&&!d.soon)].map(d=>[d.slug,d])).values()];
  const Z=new Map(),seen=new Set(),IT=[];const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
  const put=(id,d,go)=>{if(seen.has(id))return;const r=recQ(id);if(!r||!r.g[1])return;seen.add(id);const o=go?Object.assign({},r,{go:1}):Object.assign({},r);o.dg=d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');IT.push([o,d])};
  /* 앞 퀘스트 모으기 — 받을 수 없는 앞 퀘스트(레벨 모자람 등)가 하나라도 있으면 false → 그 던전 퀘스트는 아직 안 넣음 */
  const need=(id,k,acc)=>{if(k>10)return false;/* 안 한 앞 퀘스트가 10단계 넘게 남았으면(오닉시아 연계 16단계 등) 아직 준비 단계가 아님 — 예전엔 7단계에서 그냥 true라 중간부터 잘린 연계가 앞 퀘스트 없이 들어갔음(「실망」 앞 「치안대장 윈저」 없이). 죽음의 폐광 파괴 작전은 7단계 */const X=QDB.get(id);if(!X)return true;const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(preGrp(c,X.pre1));if(QPAR[id]!=null&&!(X.pre||[]).includes(QPAR[id]))G.push([QPAR[id]]);
    for(const g of G){if(!g.length||g.some(dn))continue;const p=g.find(p=>{const P=QDB.get(p);return P&&(P.m||0)<=L&&!/^장인의 계약서/.test(P.n||'')});if(p==null||!need(p,k+1,acc))return false;if(!acc.includes(p))acc.push(p)}return true};
  for(const d of ds)for(const q of dqOf(c,d)){if(!dqPick(c,d,q))continue;const acc=[];if(!need(+q.id,0,acc))continue;acc.forEach(p=>{if((ql[p]||0)<3)put(p,d,false)});put(+q.id,d,true)}
  /* 앞 퀘스트로 이어진 것끼리는 한 곳에 — 연계의 첫 퀘스트를 받는 지역으로 (데피아즈단: 서부 몰락지대 65 → 붉은마루 132 → 서부 135 → 스톰윈드 141 …).
     예전엔 받는 지역마다 나눠서 붉은마루 단계에 65를 안 끝낸 채 132 받기가 나왔음(QA ca6d8c2 「던전 준비」 22종) */
  const ix=new Map(IT.map(([o],i)=>[o.id,i])),U=IT.map((_,i)=>i);const root=i=>U[i]===i?i:(U[i]=root(U[i]));
  IT.forEach(([o],i)=>{const X=QDB.get(o.id);if(!X)return;[...(X.pre||[]),...(X.pre1||[]),...(QPAR[o.id]!=null?[QPAR[o.id]]:[])].forEach(p=>{const j=ix.get(p);if(j==null)return;const a=root(i),b=root(j);if(a!==b)U[Math.max(a,b)]=Math.min(a,b)})});
  /* 다른 준비 퀘스트의 앞 퀘스트면 받기만(go) 말고 끝내기까지 — 「새끼 악어 가죽」(던전 퀘스트 목록에도 있음) → 「고원 가죽」. 예전엔 먼저 본 던전 퀘스트가 받기만으로 남아 뒤 퀘스트가 빠지거나 앞 퀘스트 없이 나왔음 */
  const dep=new Set();IT.forEach(([o])=>{const X=QDB.get(o.id);if(X)[...(X.pre||[]),...(X.pre1||[]),...(QPAR[o.id]!=null?[QPAR[o.id]]:[])].forEach(p=>{if(p!==o.id&&ix.has(p))dep.add(p)})});
  IT.forEach(x=>{if(x[0].go&&dep.has(x[0].id)){x[0]=Object.assign({},x[0]);delete x[0].go}});
  IT.forEach(([o,d],i)=>{const z=IT[root(i)][0].g[1];if(!Z.has(z))Z.set(z,{z,a:L,b:L,prep:true,items:[],dgs:[],d0:d});const e=Z.get(z);e.items.push(o);if(!e.dgs.includes(o.dg))e.dgs.push(o.dg)});
  return Z}
/* ===== 이동 시간 어림 (미리보기 던전 준비 동선) =====
   걷기(40레벨부터 탈것 · 60레벨 빠른 탈것) · 그리폰(애드온 기록이 있으면 연 비행 경로만, 없으면 다 열었다고 봄) · 배 · 깊은굴 지하철 · 루테란 마을 차원문
   큰 지도(toAtlas) 1칸 ≈ 2.08야드 · 걷는 길은 직선보다 35%(다른 지역으로 넘어가면 70%) 더 · 그리폰 초당 32야드(항로가 돌아서 20% 더) + 타고 내리기 0.6분 · 배는 기다리는 시간까지 5분 */
const TRV_PT={swh:['스톰윈드 항구','스톰윈드','20,30'],men:['메네실 항구','저습지','4.8,60'],aub:['아우버다인','어둠의 해안','32.8,42'],rut:['루테란 마을','텔드랏실','55,97'],rutp:['루테란 마을','텔드랏실','56,90'],dar:['다르나서스','다르나서스','40,50'],
  rat:['톱니항','불모의 땅','63.7,38.6'],bb:['무법항','가시덤불 골짜기','25.8,73.1'],thr:['테라모어','먼지진흙 습지대','71.5,56.3'],ssh:['사우스쇼어','힐스브래드 구릉지','50,60'],swt:['스톰윈드','스톰윈드','64,8'],ift:['아이언포지','아이언포지','76.6,51.2']};
/* [출발, 도착, 종류, 분, 양방향] · 메네실 → 사우스쇼어 → 아우버다인 → 메네실 배는 한쪽으로만 돎(포에버) */
const TRV_LK=[['swh','aub','boat',5,1],['men','ssh','boat',5],['ssh','aub','boat',5],['aub','men','boat',5],['men','thr','boat',5,1],['aub','rut','boat',5,1],['rat','bb','boat',5,1],['rutp','dar','port',.4,1],['swt','ift','tram',3,1]];
const TRV_K={walk:'걸어서',fly:'그리폰',boat:'배',tram:'지하철',port:'차원문'};
const TRV_IC={walk:'<path fill="currentColor" d="M8.2 2.5h5v8.2l5.4 3c1.4.8 2.4 2.2 2.4 3.8V19H3.5v-3.2L6 14.4V4.7c0-1.2 1-2.2 2.2-2.2zM3.5 20.3H21V22H3.5z"/>',
  fly:'<path fill="currentColor" d="M1.8 13.2c3.4.3 6.2-1.3 8.5-4.6L13 4.5l.7 3.6c2.3-1.7 5-2.7 8.5-2.5-1.5 2.5-3.5 4.1-6 5 1.7.3 3.1 1 4.4 1.9-2.7 1.4-5.5 1.6-8.3.7L9.7 18.6H7.1l1.7-4.8c-2.5.7-4.9.6-7-.6z"/>',
  boat:'<path fill="currentColor" d="M11 2.5h1.6v10.2H11zM13.3 3.6c3 2.2 5 5 5.6 8.6h-5.6zM10.3 5.3v6.9H5.2c.9-3 2.6-5.3 5.1-6.9zM2.5 13.9h19l-2.8 5.3c-.3.5-.8.8-1.4.8H6.7c-.6 0-1.1-.3-1.4-.8z"/>',
  tram:'<path fill="currentColor" fill-rule="evenodd" d="M8 2.5h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zm-.6 3v4.8h9.2V5.5zM8.6 12.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm6.8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM8.3 18.4h2.1l-1.6 3.1H6.6zm5.3 0h2.1l1.7 3.1h-2.2z"/>',
  port:'<path fill="currentColor" fill-rule="evenodd" d="M12 2c4 0 7 4.5 7 10s-3 10-7 10-7-4.5-7-10S8 2 12 2zm0 2.4c-2.6 0-4.6 3.4-4.6 7.6s2 7.6 4.6 7.6 4.6-3.4 4.6-7.6-2-7.6-4.6-7.6zm0 3c1.5 0 2.5 2 2.5 4.6s-1 4.6-2.5 4.6-2.5-2-2.5-4.6 1-4.6 2.5-4.6z"/>'};
const trvIco=k=>'<svg class="tvi" viewBox="0 0 24 24" aria-hidden="true">'+(TRV_IC[k]||TRV_IC.walk)+'</svg>';
const trvReg=(z,a)=>/^(텔드랏실|다르나서스)$/.test(z)?'td':a.c;/* 텔드랏실 섬은 걸어서 못 건넘 */
function trvPt(z,xy){if(!z)return null;const p=Array.isArray(xy)?xy.join(','):xy;const a=toAtlas(z,p||'50,50')||(p?toAtlas(z,'50,50'):null);return a?{z,c:a.c,r:trvReg(z,a),x:a.x,y:a.y}:null}
const trvSpd=c=>c.lv>=60?14:c.lv>=40?11.2:7;
const trvWalk=(a,b,spd)=>Math.hypot(a.x-b.x,a.y-b.y)*2.08*(a.z===b.z?1.35:1.7)/spd/60;
let _TRVN=null;
function trvNet(c){const spd=trvSpd(c);const kn=f=>!c.taxi||!!fpKnown(c,f);
  const key=spd+'|'+(c.taxi?c.taxi.join('^'):'all')+'|'+Object.keys(c.fpk||{}).join('^')+'|'+(WLD?WLD.fp.length:0);if(_TRVN&&_TRVN.key===key)return _TRVN;
  const N=[];(WLD&&WLD.fp||[]).forEach(f=>{if(f[1]==='달의 숲')return;const p=trvPt(f[1],f[2]);if(p)N.push(Object.assign(p,{nm:f[0],fp:1,kn:kn(f),zxy:String(f[2]||'')}))});
  const PI={};Object.entries(TRV_PT).forEach(([k,v])=>{const p=trvPt(v[1],v[2]);if(p){PI[k]=N.length;N.push(Object.assign(p,{nm:v[0],zxy:String(v[2]||'')}))}});
  const n=N.length,D=new Float64Array(n*n).fill(Infinity),E=new Float64Array(n*n).fill(Infinity),K=new Array(n*n).fill(''),NX=new Int16Array(n*n).fill(-1);
  const set=(i,j,t,k)=>{if(t<E[i*n+j]){E[i*n+j]=t;K[i*n+j]=k}};
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i===j)continue;const a=N[i],b=N[j];
    if(a.r===b.r)set(i,j,trvWalk(a,b,spd),'walk');
    if(a.fp&&b.fp&&b.kn&&a.c===b.c)set(i,j,Math.hypot(a.x-b.x,a.y-b.y)*2.08*1.2/32/60+.6,'fly')}
  TRV_LK.forEach(([a,b,k,t,both])=>{const i=PI[a],j=PI[b];if(i==null||j==null)return;set(i,j,t,k);if(both)set(j,i,t,k)});
  for(let i=0;i<n*n;i++){D[i]=E[i];if(E[i]<Infinity)NX[i]=i%n}for(let i=0;i<n;i++){D[i*n+i]=0;NX[i*n+i]=i}
  for(let m=0;m<n;m++)for(let i=0;i<n;i++){const im=D[i*n+m];if(im===Infinity)continue;for(let j=0;j<n;j++){const v=im+D[m*n+j];if(v<D[i*n+j]){D[i*n+j]=v;NX[i*n+j]=NX[i*n+m]}}}
  _TRVN={key,N,n,D,E,K,NX,spd,all:!c.taxi};return _TRVN}
/* A → B 가장 빠른 길: {t:분, segs:[{k,a,b,t}]} — 걷기만이면 segs는 걷기 하나 */
function trvGo(net,A,B){if(!A||!B)return null;const {N,n,D,spd}=net;let best=A.r===B.r?trvWalk(A,B,spd):Infinity,bi=-1,bj=-1;const wb=new Float64Array(n);
  for(let j=0;j<n;j++)wb[j]=N[j].r===B.r?trvWalk(N[j],B,spd):Infinity;
  for(let i=0;i<n;i++){if(N[i].r!==A.r)continue;const wa=trvWalk(A,N[i],spd);if(wa>=best)continue;for(let j=0;j<n;j++){const v=wa+D[i*n+j]+wb[j];if(v<best){best=v;bi=i;bj=j}}}
  if(best===Infinity)return null;
  const segs=[];const push=(k,a,b,t,az,bz,pa,pb)=>{const l=segs[segs.length-1];if(k==='walk'&&l&&l.k==='walk'){l.t+=t;l.b=b;l.pb=pb;return}if(k!=='walk'&&t<=0)return;segs.push({k,a,b,t,az,bz,pa,pb})};
  /* pa·pb = 구간 시작·끝 점(지도에 「어디서 그리폰을 타는지」 그리려고) */
  if(bi<0)push('walk',A.z,B.z,best,null,null,A,B);
  else{push('walk',A.z,N[bi].nm,trvWalk(A,N[bi],spd),null,null,A,N[bi]);let u=bi;for(let g=0;u!==bj&&g<n;g++){const v=net.NX[u*n+bj];if(v<0)break;const k=net.K[u*n+v];push(k,N[u].nm,k==='fly'?N[v].z:N[v].nm,net.E[u*n+v],N[u].z,N[v].z,N[u],N[v]);u=v}push('walk',N[bj].nm,B.z,wb[bj],null,null,N[bj],B)}
  return {t:best,from:A.z,segs:segs.filter(s=>s.k!=='walk'||s.t>=.05)}}
const trvMin=t=>t<60?Math.max(1,Math.round(t))+'분':Math.floor(t/60)+'시간'+(Math.round(t%60)?' '+Math.round(t%60)+'분':'');
/* 한 줄 안내: 「그리폰 · 셸라이 브론디르 → 아이언포지 · 3분」 */
function trvTxt(g,c){if(!g)return '';const S=g.segs.filter(s=>s.k!=='walk');if(!S.length)return (c&&c.lv>=40?'탈것':'걸어서')+' '+trvMin(g.t);
  /* 비행 조련사가 지금 있는 지역 밖이면 어느 지역인지 붙임 (예: 돌발톱 산맥에서 잊혀진 땅 바리타나스로 걸어가서 탐) */
  return S.map((s,i)=>TRV_K[s.k]+' '+s.a+(s.k==='fly'&&s.az&&s.az!==(i?S[i-1].bz:g.from)?'('+s.az+')':'')+' → '+s.b).join(' · ')+' · '+trvMin(g.t)}
const trvMain=g=>{const k=g?g.segs.map(s=>s.k):[];return ['boat','port','fly','tram'].find(x=>k.includes(x))||'walk'};
/* 던전 입구 자리 (DGENT에 없는 곳만 여기) */
const PREP_ENT={'붉은십자군 수도원':['티리스팔 숲','82.6,33.8'],'가라앉은 사원':['슬픔의 늪','69.6,53.6']};
function prepEnt(dg){const d=DGS.find(x=>x.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ')===dg);const ko=d?d.ko:dg;const base=ko.split(/:| \(/)[0].trim();
  const E=DGENT[ko]||DGENT[dg]||DGENT[base]||PREP_ENT[base]||(Object.entries(DGENT).find(([k])=>ko.startsWith(k))||[])[1];if(E)return [dg,E[0],E[1]];return d&&MAPZ[d.loc]?[dg,d.loc,'50,50']:null}
const prepEnds=dgs=>dgs.map(prepEnt).filter(Boolean);
/* 레벨업 동선에 던전 퀘스트 버무리기 (사용자 2026-11-29: 「던전 퀘스트 동선도 같이 잘 정리해서 버무려 봐」 → 「지금 구간 동선에 다 섞기」)
   지금 구간 동선 하나에: 다른 마을 던전 준비(던전 퀘스트 받기 · 앞 퀘스트) + 🏰 던전(입구 한 단계 = 안에서 할 퀘스트 모두) + 끝나고 반납.
   예전엔 같은 지역 준비만 섞고, 다른 마을은 여정 줄 「던전 준비」 칸에 따로, 던전 들어가기·끝나고 반납은 동선에 없었음. 언제 다녀올지는 이동 시간으로 정함(lvRoute) */
const dgKo=d=>d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');
/* 지금 구간에 섞은 던전: 켜고 끄기(c.prepOff — 예전 미리보기 던전 준비와 같은 값) · 던전 단계가 몇 번째인지 */
function bdgCard(c,BL,ST){const off=c.prepOff||{};
  const rows=BL.dgs.map(dg=>{const d=DGS.find(x=>dgKo(x)===dg);const qs=BL.all.filter(q=>q.dg===dg);const dq=d?qs.filter(q=>dqOf(c,d).some(x=>+x.id===q.id)):[];const on=!off[dg];
    const k=d?ST.findIndex(s=>s.dgq===d.slug):-1;const gl=d?ST.findIndex(s=>s.items.some(it=>it.q.dg===dg)):-1;
    /* 한 줄 표: 던전 · 퀘스트 수 · 몇 단계에 (예전: 두 줄 + 🏰) */return '<button class="dgtr bdr'+(on?' on':'')+'" data-a="bdg" data-k="'+esc(dg)+'" aria-pressed="'+on+'"><span class="dgck">'+MKS.check+'</span><b class="bn">'+esc(dg)+'</b><span class="bq">퀘스트 '+dq.length+(qs.length>dq.length?' · 앞 '+(qs.length-dq.length):'')+'</span><span class="dt">'+(!on?'뺐어요':k>=0?(k+1)+'단계':gl>=0?(gl+1)+'단계부터':'')+'</span></button>'}).join('');
  return '<div class="card prep2 bdg"><div class="hd"><b>🏰 이 동선에 넣은 던전</b><small>받기 → 던전 → 반납까지 · 누르면 빼기</small></div><div class="bdgt">'+rows+'</div></div>'}
function dgStepLine(c,s){const d=DG[s.dgq];if(!d)return '';const inN=dqOf(c,d).filter(q=>dqIn(q)&&!dqIsDone(c,q)&&!((c.ql||{})[q.id]>=1)).length;
  return '<div class="isl dgst">👥 파티를 모아 들어가요 · 안에서 끝낼 퀘스트 '+s.items.length+'개'+(inN?' · 안에서 받는 퀘스트 '+inN+'개':'')+' <button class="lnk" data-a="dgo" data-k="'+esc(d.slug)+'">던전 공략 ›</button></div>'}
/* 「다 했어요」: 동선 1단계(ST[0])를 기록에 적용 — keepPlan = 던전 동선(레벨업 동선의 예고 순서는 안 건드림) */
/* 단계 안 퀘스트 차례 [번호, 종류] (화면 번호 = 지도 하나씩 차례) · 체크 = c.stChk["종류:번호"] */
function stSeq(s){const o=[];(s&&s.items||[]).forEach(it=>{if(!o.some(x=>x[0]===it.q.id&&x[1]===it.type))o.push([it.q.id,it.type,it.q.nm])});return o}
function stChkOf(c,s){const C=c.stChk||{};return new Set(stSeq(s).map(x=>x[1]+':'+x[0]).filter(k=>C[k]))}
function stDoneApply(c,ST,keepPlan){c.ql=c.ql||{};c.mq=c.mq||{};
    /* 반납 먼저(자리 비움) → 받기는 퀘스트창 남은 칸만큼, 넘치면 안 받은 채로 남겨 둠 (예전엔 40개에서 5개를 더 받아 45개로 저장됐음) */let its=stOrd(c,ST[0]);let left=0;let rest=null;
    /* 몇 개만 체크했으면 그것만 (안 한 것은 다음 1단계로 그 자리에 남김) · 다 체크했거나 하나도 안 했으면 전부 */{const CK=stChkOf(c,ST[0]);if(CK.size&&CK.size<stSeq(ST[0]).length){rest=its.filter(it=>!CK.has(it.type+':'+it.q.id));its=its.filter(it=>CK.has(it.type+':'+it.q.id))}if(c.stChk){stSeq(ST[0]).forEach(x=>delete c.stChk[x[1]+':'+x[0]]);if(!Object.keys(c.stChk).length)delete c.stChk}}
    /* 「이전 단계」로 되돌리려고 바꾸기 전 값을 남김 (사용자 2026-11-28: 다 했어요를 누르면 이전 단계로 못 돌아갔음) */
    const bk={s:stLbl(ST[0])+' · '+ST[0].place,ql:{},mq:{},nq:{},nm:{},lp:c.lpos||null,pl:c.rsPlan||null};const mk=id=>{if(!(id in bk.ql)){bk.ql[id]=c.ql[id]??null;bk.mq[id]=c.mq[id]??null}};
    its.forEach(it=>{const id=it.q.id;if(it.type==='get'){if((c.ql[id]||0)>=1)return;if(qlN(c)>=QL_MAX){left++;return}mk(id);c.ql[id]=1}else if(it.type==='do'){mk(id);c.ql[id]=2}else{mk(id);if(it.q.rpb){/* 반복 반납은 끝냄 표시 대신 그때 가방 개수를 남김 → 다시 불러와 가방이 바뀌면 또 나옴 */const B=rpBag(c,(QDB&&QDB.get(id))||it.q);/* 동선 퀘스트(recQ)엔 모으는 물건 번호가 없음 */bk.rb=bk.rb||{};const R=c.rpbd=c.rpbd||{};if(!(id in bk.rb))bk.rb[id]=R[id]??null;if(B)R[id]=B.have}else c.mq[id]=1;delete c.ql[id]}});
    if(ST[0].xy)c.lpos={z:ST[0].zone,xy:ST[0].xy};
    for(const id in bk.ql){bk.nq[id]=c.ql[id]??null;bk.nm[id]=c.mq[id]??null}
    /* 다음에 다시 짤 때 지금 예고한 순서(2단계부터)를 따라가게 남김 — 폰·PC가 같은 순서를 봄 · 단계마다 「종류+번호」를 쉼표로 */if(!keepPlan)c.rsPlan={o:(rest&&rest.length?[rest.map(it=>it.type+it.q.id).join(',')]:[]).concat(ST.slice(1,81).map(s=>s.items.map(it=>it.type+it.q.id).join(',')))};
    if(Object.keys(bk.ql).length||bk.lp!==c.lpos)c.rsBack=(c.rsBack||[]).concat([bk]).slice(-30);
  return left}
function dgBlend(c){const L=c.lv,ql=c.ql||{};if(!QDB)return {items:[],dgs:[],on:[]};const PR=dgPrepQ(c);const off=c.prepOff||{};
  const S=new Set(),A=[];[...PR.values()].forEach(p=>p.items.forEach(q=>{if(!S.has(q.id)){S.add(q.id);A.push(q)}}));
  /* 이미 받은 던전 퀘스트(퀘스트창): 던전 단계 + 반납 */
  for(const d of DGS){if(d.soon||d.lo>L+3)continue;for(const q of dqOf(c,d)){const id=+q.id,st=ql[id]||0;if(st<1||st>=3||S.has(id)||dqIsDone(c,q))continue;const r=recQ(id);if(!r||!r.r)continue;S.add(id);A.push(Object.assign({},r,{dg:dgKo(d)}))}}
  const dgs=[...new Set(A.map(q=>q.dg).filter(Boolean))];const on=dgs.filter(d=>!off[d]);
  const items=prepKeep(A,on).map(q=>{const o=Object.assign({},q,{bl:1});const d=DGS.find(x=>dgKo(x)===q.dg);const dq=d&&dqOf(c,d).find(x=>+x.id===q.id);if(!dq)return o;/* 앞 퀘스트(던전 퀘스트 아님)는 그대로 */
    const E=prepEnt(q.dg);if(!E)return o;/* 입구를 모르면 예전처럼 받기만 */const xy=String(E[2]).split(',').map(Number);
    if(dq.ind)o.o={nm:q.dg+' 입구',z:E[1],xy,dg:1};delete o.go;o.dgq=d.slug;/* 던전 안에서 해야 하는 것만(q.ind) 던전 단계 — 목표가 밖이면(멸망의 파이론) 보통 「하기」, 목표 없는 전달 퀘스트(클락몰트에게 꼭 필요한 것)는 받기 → 반납 */
    /* 반납 NPC가 던전 안이면(받는 곳 자료가 던전 이름이거나 좌표 없음) 던전 단계 바로 뒤 입구에서 */
    const r=o.r;if(dq.ind&&(!r||!r[1]||!r[2]||zEq(r[1],d.ko)||zEq(r[1],q.dg)||(d.loc&&!zEq(r[1],d.loc)&&!MAPZ[r[1]])))o.r=[(r&&r[0]?r[0]+' (던전 안)':'던전 안에서 반납'),E[1],xy];
    return o});
  return {items,dgs,on,all:A}}
/* ===== 🏅 평판작 추천 — 레벨업 동선 안에서 (레벨업 탭 지금 구간 아래) =====
   세력 이름 = 와우헤드 포에버 한국어 진영 목록(게임 이름) · lv = 할 만한 레벨 · how = 하는 법(퀘스트 자료로 확인한 반복 반납 + 잘 알려진 몹 사냥)
   퀘스트로 받는 평판 = QuestieDB(포에버) reputationReward → quests.jsonl rw · 평판으로 사는 것 = 게임 ItemSparse MinFactionID → D_REPI(build.py)
   도시(스톰윈드·아이언포지 등)·얼라이언스 연합은 퀘스트만 해도 오르니 뺌. 레이드 세력(노즈도르무·잔달라)은 포에버 레이드가 아니라 뺌 */
const FAC={
  2758:{nm:'한밤발톱 드루이드',lv:[8,25],how:'제프라스 섬 그늘돌풍 숲 퀘스트를 끝낸 뒤 알아케스 이교도를 잡아 귀를 모아 베인 문게이즈에게 반복 반납'},
  2779:{nm:'고등 마법원',lv:[1,60],how:'제프라스 섬 퀘스트 · 달라란(알터랙 산맥) 벨라나 윈드베일에게 옷감 기부 — 양모 12 · 비단 26 · 마법 40 · 룬무늬 50레벨부터, 다 내면 룬무늬 옷감 추가 기부 반복'},
  2740:{nm:'키린 토',lv:[24,60],how:'달라란(알터랙 산맥)·알카즈 감옥 퀘스트와 던전 퀘스트 · 48레벨부터 대마법사 셀린드라에게 불안정한 마법의 티끌 반복 반납'},
  2586:{nm:'아제로스 상업 관리국',lv:[10,60],craft:1,how:'장인의 계약서(하루 한 번)를 끝내면 올라요 — 전문기술로 만든 물건을 납품해요'},
  2826:{nm:'준마 형제단',lv:[36,45],how:'강물터 파홀드 요새 쪽 퀘스트 · 반복 퀘스트는 자료에 없어요'},
  2827:{nm:'화약심지',lv:[36,48],how:'강물터 화약심지 항구 퀘스트 · 반복 퀘스트는 자료에 없어요'},
  92:{nm:'켄타우로스 - 겔키스일족',lv:[30,45],how:'잊혀진 땅·셴드랄라스 퀘스트 · 마그람일족을 잡으면 올라요(마그람일족은 내려가요 — 둘 중 하나만)'},
  93:{nm:'켄타우로스 - 마그람일족',lv:[30,45],how:'잊혀진 땅·셴드랄라스 퀘스트 · 겔키스일족을 잡으면 올라요(겔키스일족은 내려가요 — 둘 중 하나만)'},
  470:{nm:'톱니항',lv:[10,30],how:'불모의 땅·강물터 등 톱니항 고블린 퀘스트'},
  21:{nm:'무법항',lv:[25,45],how:'가시덤불 골짜기·강물터 등 무법항 퀘스트'},
  369:{nm:'가젯잔',lv:[38,50],how:'타나리스 등 가젯잔 퀘스트'},
  577:{nm:'눈망루 마을',lv:[45,60],how:'여명의 설원·강물터 등 눈망루 퀘스트'},
  576:{nm:'나무구렁 요새',lv:[45,60],v0:-3000,how:'악령의 숲 마른가지일족·여명의 설원 눈사태일족 퍼볼그를 잡으면 올라요 · 깃털 머리장식·정기의 구슬은 모아서 반복 반납'},
  529:{nm:'은빛 여명회',lv:[50,60],how:'역병지대 언데드를 잡으면 올라요 · 스컬지석을 은빛장교에게 반복 반납 · 서부 역병지대 가마솥 반복 퀘스트'},
  59:{nm:'토륨 대장조합',lv:[45,60],how:'이글거리는 협곡 수석대장장이 버니네이트에게 불꽃 융해촉진제 보급품 반복 반납'},
  589:{nm:'눈호랑이 조련사',lv:[58,60],how:'여명의 설원 리베른 프로스트윈드에게 고기 반복 반납'},
  809:{nm:'셴드랄라',lv:[54,60],how:'혈투의 전장 북쪽 퀘스트'},
  2747:{nm:'나무껍질 땅굴',lv:[54,60],how:'하이잘 산 나무껍질일족 퀘스트 · 브레루파에게 구슬 반복 반납'},
  2765:{nm:'하이잘의 수호자',lv:[54,60],how:'하이잘 산 퀘스트'},
  2819:{nm:'감시자',lv:[60,60],how:'60레벨 레이드 Barrow Deeps — 평판 주는 퀘스트는 자료에 아직 없어요'},
  609:{nm:'세나리온 의회',lv:[55,60],how:'실리더스 퀘스트'},
  890:{nm:'은빛날개 파수대',lv:[10,60],pvp:1,how:'전쟁노래 협곡 전장'},
  509:{nm:'아라소르 연맹',lv:[20,60],pvp:1,how:'아라시 분지 전장'},
  2799:{nm:'테라모어 원정군',lv:[30,60],pvp:1,how:'검은창 공격대와 싸우는 포에버 새 전장'},
  730:{nm:'스톰파이크 경비대',lv:[51,60],pvp:1,how:'알터랙 계곡 전장'}};
/* 반복 표시가 자료에 없는 포에버 반복 반납 — 브레루파를 위한 구슬(나무껍질 땅굴). 그 밖엔 같은 NPC·같은 물건을 다시 내는 뒤 퀘스트로 알아봄(rpIsRep) */
const FAC_RPT=new Set([93925]);
const RAIDZ=/^(낙스라마스|안퀴라즈|줄구룹|검은날개 둥지|화산 심장부|알터랙 계곡|전쟁노래 협곡|아라시 분지)/;
const REC_KO={1:'가죽세공',2:'재봉술',3:'기계공학',4:'대장기술',5:'요리',6:'연금술',7:'응급치료',8:'마법부여',9:'낚시'};
let _FQX=null;
function facQ(fid){if(!QDB)return [];if(!_FQX||_FQX.q!==QDB){const M=new Map();QDB.forEach(q=>(q.rw||[]).forEach(([f,v])=>{if(v>0){if(!M.has(f))M.set(f,[]);M.get(f).push(q)}}));_FQX={q:QDB,m:M}}return _FQX.m.get(+fid)||[]}
const rwOf=(q,fid)=>{const r=((q&&q.rw)||[]).find(x=>x[0]===+fid);return r?r[1]:0};
function rpIsRep(q){if(q.rep||FAC_RPT.has(q.id))return true;const P=[...(q.pre||[]),...(q.pre1||[])];if(P.length!==1||!QDB)return false;const X=QDB.get(P[0]);const t=x=>x&&x.t&&x.t[0]&&x.t[0][0]==='수집'?x.t[0][1]:'';
  return !!(X&&X.g&&q.g&&X.g[0]===q.g[0]&&t(q)&&t(q)===t(X)&&(X.rw||[]).some(r=>rwOf(q,r[0])>0))}
/* 🎒 반복 반납 가방: 모으는 물건(quests.jsonl ti — QuestieDB 아이템 목표 번호) 몇 개 있는지 · 한 번에 몇 개(퀘스트 글 「○○ 5개」, 없으면 앞 퀘스트 글) */
function rpNeed(q){const it=q.t&&q.t[0]&&q.t[0][0]==='수집'?q.t[0][1]:'';if(!it)return 0;const re=new RegExp(it.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[^0-9]{0,6}(\\d+)\\s*개');let m=re.exec(q.o||'');
  if(!m){const P=[...(q.pre||[]),...(q.pre1||[])];const X=P.length===1&&QDB&&QDB.get(P[0]);if(X)m=re.exec(X.o||'')}return m?+m[1]:0}
function rpBag(c,q){if(!c.bag||!q.ti||!q.ti.length)return null;const have=c.bag[q.ti[0]]||0;if(!have)return {have:0,need:0,times:0};/* 물건이 여럿인 반납(가마솥 촉매 3가지)은 첫 물건만 셈 → 몇 번인지는 안 셈 */const need=q.ti.length===1?rpNeed(q):0;return {have,need,times:need?Math.floor(have/need):0}}
/* 가방에 한 번 이상 낼 만큼 있고, 그 NPC 마을이 지금 구간 동선(받기·반납 마을)에 있으면 반납 단계로 넣음 — 따로 가지 않음 */
function rpBagT(c,list){if(!c.bag||!QDB)return [];const L=c.lv,ql=c.ql||{},bd=c.rpbd||{};const T=new Set();list.forEach(q=>[q.g,q.r].forEach(p=>{if(p&&p[1]){const t=townOf(p[1],p[2]);if(t)T.add(t)}}));if(!T.size)return [];
  const out=[],S=new Set(list.map(q=>q.id));
  for(const k in FAC){const F=FAC[k];if(F.pvp)continue;const fid=+k;const cur=repCur(c,fid);const val=cur?cur.val:(F.v0||0);if(cur&&cur.st>=8)continue;
    facQ(fid).forEach(q=>{const lg=ql[q.id]||0;if(S.has(q.id)||!rpIsRep(q)||(q.m||0)>L||!qdbOk(c,q)||skOut(c,q)||(q.rw||[]).some(x=>x[1]<0))return;if(q.rq&&q.rq[0]===fid&&!(val>=q.rq[1]))return;if(preFirst(c,q.id))return;
      const B=rpBag(c,q);if(!B||!B.times)return;if(!lg&&bd[q.id]===B.have)return;/* 「다 했어요」 뒤 가방이 그대로면(다시 불러오기 전) 또 넣지 않음 · 받아 둔 채(퀘스트창)면 반납까지 남김 */
      const t=q.g&&townOf(q.g[1],q.g[2]);if(!t||!T.has(t))return;const r=recQ(q.id);if(!r||!r.g)return;S.add(q.id);out.push(Object.assign({},r,{bl:1,rpf:fid,rpb:B.times,o:null,rep:0}))})}
  return out}
/* 내 평판(애드온) — 예전 불러오기는 음수 평판을 「24500-붉은해적단」처럼 이름에 붙이고 0으로 읽었음 → 읽을 때 고침 */
function repFix(r){if(!r)return r;const m=!r.val&&/^(\d+)-(.+)$/.exec(r.nm||'');return m?Object.assign({},r,{val:-+m[1],nm:m[2].replace(/\s{2,}/g,' ')}):r}
function repCur(c,fid){const r=(c.rep||[]).find(x=>+x.id===+fid);return r?repFix(r):null}
function facNm(fid,c){const F=FAC[fid];if(F)return F.nm;const r=c&&repCur(c,fid);return r?r.nm.replace(/\s{2,}/g,' '):'세력 '+fid}
const repAt=v=>(REP_ST.find(x=>v>=x[2]&&v<x[3])||(v>=42000?REP_ST[7]:REP_ST[0]));
/* 앞 퀘스트 연계를 끝까지 따라가 지금 레벨로 다 받을 수 있는지 (강물터 「타직의 몫」 ← … ← 「밀수업자의 흥정」 38레벨) */
function rpChainOk(c,id,L,M,d){d=d||0;if(d>12)return false;const k=id;if(M&&M.has(k))return M.get(k);const X=QDB.get(id);let ok=true;if(X){const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(X.pre1);const ql=c.ql||{};
  for(const g of G){const P=g.map(p=>QDB.get(p)).filter(P=>P&&qdbOk(c,P));if(!P.length||P.some(x=>mqDone(c,x)||(ql[x.id]||0)>=1))continue;if(!P.some(x=>(x.m||0)<=L&&rpChainOk(c,x.id,L,M,d+1))){ok=false;break}}}if(M)M.set(k,ok);return ok}
let _DGZ=null;const dgZone=z=>(_DGZ||(_DGZ=new Set(DGS.map(d=>d.ko)))).has(z);
/* 세력마다: 지금 평판 · 이 동선 퀘스트로 얻는 것 · 동선 밖에서 지금 받을 수 있는 퀘스트 · 던전 퀘스트 · 반복 반납 · 다음 단계에 열리는 것 */
function rpPlan(c,ST){if(!QDB)return [];const L=c.lv,ql=c.ql||{},on=c.repOn||{};const inR=new Set();(ST||[]).forEach(s=>s.items.forEach(it=>inR.add(it.q.id)));
  const R=[];
  for(const k in FAC){const fid=+k,F=FAC[k];if(L<F.lv[0]-2)continue;const cur=repCur(c,fid);/* 평판을 모르면(애드온으로 안 불러옴) 처음 평판으로 셈: 대부분 중립 0 · 나무구렁 요새는 약간 적대적 -3000 */const val=cur?cur.val:(F.v0||0),st=cur?cur.st:repAt(F.v0||0)[0];if(st>=8)continue;
    const okRq=q=>!q.rq||q.rq[0]!==fid||val>=q.rq[1];/* 이 세력 평판이 모자라 아직 못 받는 반복 퀘스트(눈호랑이 조련사 「눈사태일족의 침략」 등) */
    const Q=facQ(fid).filter(q=>qdbOk(c,q)&&(rpIsRep(q)||!mqDone(c,q)&&(ql[q.id]||0)<3)&&!skOut(c,q)&&!/^장인의 계약서/.test(q.n||'')&&!RAIDZ.test(q.z||''));
    /* 반복 반납 중 다른 세력 평판을 깎는 것(붉은해적단 −500 「붉은 해적단의 배신자」 등 — 평판을 되돌리는 퀘스트)은 추천하지 않음 */
    const one=Q.filter(q=>!rpIsRep(q)),rpt=Q.filter(q=>rpIsRep(q)&&(q.m||0)<=L&&okRq(q)&&!F.pvp&&!(q.rw||[]).some(x=>x[1]<0));
    /* 지금 할 만한 퀘스트 = 받을 수 있고 레벨이 맞는 것(퀘스트 레벨 L-6~L+3) — 예전 지역 회색 퀘스트까지 세면 무법항 58개처럼 온 세상을 돌게 됨 */
    const lvOk=q=>(q.lv||q.m||0)>=L-6&&(q.lv||q.m||0)<=L+3;
    /* 앞 퀘스트가 아직 레벨이 모자라 못 받는 것(밀수업자의 흥정 38레벨 → 아는 사람)은 「곧」으로 */
    const CM=new Map();const pbl=q=>!inR.has(q.id)&&!rpChainOk(c,q.id,L,CM);
    const now=one.filter(q=>(q.m||0)<=L&&okRq(q)&&!pbl(q)),soon=one.filter(q=>(q.m||0)>L&&(q.m||0)<=L+5||(q.m||0)<=L&&okRq(q)&&lvOk(q)&&pbl(q));
    const isDg=q=>dgZone(q.z)||!!(dgOfQ(q.id)||dgOfQ(String(q.id)));
    const rt=now.filter(q=>inR.has(q.id)),dg=now.filter(q=>!inR.has(q.id)&&isDg(q)&&lvOk(q)),ex=F.pvp?[]:now.filter(q=>!inR.has(q.id)&&!isDg(q)&&lvOk(q));
    const sum=a=>a.reduce((t,q)=>t+rwOf(q,fid),0);
    /* 평판으로 사는 것: 장비는 내가 낄 수 있고 좋아지는 것 · 도안은 내 전문기술 · 애완동물·탈것·휘장 */
    const RW={};((typeof D_REPI!=='undefined'&&D_REPI[fid])||[]).forEach(([id,s,cl,sc,rl])=>{if(s<=st)return;const o=RW[s]=RW[s]||{gear:[],rec:0,recM:[],misc:0,mk:{}};const mk=k=>{o.mk[k]=(o.mk[k]||0)+1;o.misc++};
      if(cl===2||cl===4){const it=IT.get(id);if(it){if(usable(it,c,Math.max(L,it.lv))&&(it.lv||rl)<=L+8){const b=bestSlot(it,c);o.gear.push({it,g:b?b.g:0,b})}return}if(cl===4&&!sc)mk('휘장');return}
      if(cl===9){const p=REC_KO[sc];if(p&&myProf(c,p))o.recM.push(p);else o.rec++;return}if(cl===15)mk(sc===2?'애완동물':sc===5?'탈것':'특별한 물건')});
    Object.values(RW).forEach(o=>o.gear.sort((a,b)=>b.g-a.g));
    const gq={};one.forEach(q=>{if(q.rq&&q.rq[0]===fid&&(q.m||0)<=L+5&&!okRq(q)){const s=repAt(q.rq[1])[0];gq[s]=(gq[s]||0)+1}});
    const sts=[...new Set(Object.keys(RW).map(Number).concat(Object.keys(gq).map(Number)))].sort((a,b)=>a-b);
    const good=s=>{const o=RW[s];return !!(gq[s]||o&&(o.gear.some(x=>x.g>.3)||o.recM.length||o.misc))};
    const goal=[...sts].reverse().find(good)||null;
    const R0={fid,F,cur,val,st,inR,rt,rtR:sum(rt),ex,exR:sum(ex),dg,dgR:sum(dg),soon,soonR:sum(soon),rpt,RW,gq,sts,goal,on:!!on[fid]};
    const act=rt.length||ex.length||dg.length||rpt.length;if(!act&&!(F.pvp&&goal))continue;
    const fit=L>=F.lv[0]&&L<=F.lv[1];
    /* 목표의 값어치: 좋아지는 장비·내 전문기술 도안·애완동물·탈것이 클수록, 남은 평판을 지금 할 수 있는 퀘스트로 채울 수 있을수록 위로 (확고한 동맹 휘장 38,000 남음 같은 먼 목표는 낮게) */
    const reach=R0.rtR+R0.exR+R0.dgR;let gv=0;sts.forEach(s=>{const o=RW[s]||{gear:[],recM:[],mk:{}};const v=(gq[s]?300:0)+Math.min(1500,o.gear.reduce((t,x)=>t+Math.max(0,x.g),0)*60)+o.recM.length*150+((o.mk['애완동물']||0)+(o.mk['탈것']||0)+(o.mk['특별한 물건']||0))*250+(o.mk['휘장']||0)*40;if(!v)return;
      const need=Math.max(0,REP_ST.find(x=>x[0]===s)[2]-val);const f=need<=reach?1:rpt.length?.6:need<=reach+6000?.4:.15;gv=Math.max(gv,v*f)});R0.gv=gv;
    R0.score=(F.pvp?-1e5:0)+gv+(fit?800:0)+Math.min(R0.rtR,3000)*.5+Math.min(R0.exR,3000)*.4+Math.min(R0.dgR,2000)*.3+(rpt.length?300:0)+(R0.on?5000:0);
    R.push(R0)}
  return R.sort((a,b)=>b.score-a.score)}
/* 섞어 넣기: 「동선에 넣기」를 누른 세력(c.repOn)의 지금 받을 수 있는 퀘스트(던전·전장·반복 빼고)를 지금 구간 동선에 — 던전처럼 bl(구간을 다 하면 다음 구간으로 같이 옮김) */
function rpBlend(c,skip){const on=c.repOn||{};if(!QDB||!Object.keys(on).length)return [];const L=c.lv,ql=c.ql||{},S=new Set(skip||[]),out=[],CM=new Map();
  for(const k in on){const fid=+k,F=FAC[k];if(!F||F.pvp||F.craft)continue;const cur=repCur(c,fid);const val=cur?cur.val:(F.v0||0);
    facQ(fid).forEach(q=>{const ql0=q.lv||q.m||0;if(S.has(q.id)||rpIsRep(q)||(q.m||0)>L||ql0<L-6||ql0>L+3||!qdbOk(c,q)||mqDone(c,q)||(ql[q.id]||0)>=3||skOut(c,q)||/^장인의 계약서/.test(q.n||'')||RAIDZ.test(q.z||'')||dgZone(q.z)||dgOfQ(q.id)||dgOfQ(String(q.id)))return;
      if(q.rq&&q.rq[0]===fid&&!(val>=q.rq[1]))return;if(!rpChainOk(c,q.id,L,CM))return;/* 앞 퀘스트(연계 끝까지)가 아직 레벨이 모자라면 넣지 않음(넣으면 🔒 막힌 퀘스트 카드만 늘어남) */const r=recQ(q.id);if(!r||!r.g||!r.g[1])return;S.add(q.id);out.push(Object.assign({},r,{bl:1,rpf:fid}))})}
  return out}
/* 단계 줄: 이 퀘스트를 반납하면 오르는 평판(추천 카드에 나온 세력 · 동선에 넣은 세력만) */
function rpTag(c,q){const T=ui._rpT;if(!T||!q)return '';const X=QDB&&QDB.get(q.id);const r=((X&&X.rw)||[]).find(x=>x[1]>0&&T.has(x[0]));return r?' · 🏅 '+esc(facNm(r[0],c))+' +'+r[1].toLocaleString():''}
/* 🏅 평판작 추천 카드 — 세력마다 왼쪽 이름표(받는 것·이 동선·더 하기·던전·반복·나중) + 오른쪽 값의 표 (2026-11-29 용현 「가시성이 떨어진다」: 예전엔 줄마다 이모지+긴 문장) */
function rprCard(c,RP){if(!RP.length)return '';const top=RP.filter(r=>!r.F.pvp).slice(0,3),rest=RP.filter(r=>!top.includes(r));const n=v=>(+v).toLocaleString();
  const stNm=s=>repNm(s)||'';
  const row=r=>{const F=r.F,cur=r.cur;let h='<div class="rpw"><div class="rph"><b>'+esc(F.nm)+'</b>';
    if(cur){const T=REP_ST.find(x=>x[0]===cur.st)||REP_ST[3];const p=Math.max(0,Math.min(1,(cur.val-T[2])/(T[3]-T[2])));h+='<span class="rps">'+esc(T[1])+(cur.st<8?' '+n(Math.max(0,cur.val-T[2]))+'/'+n(T[3]-T[2]):'')+'</span></div><span class="rpb"><i style="width:'+Math.round(p*100)+'%"></i></span>'}
    else h+='<span class="rps mute">지금 평판 모름</span></div>';
    const G=[];const add=(k,v)=>G.push('<dt>'+k+'</dt><dd>'+v+'</dd>');
    /* 받는 것 (두 단계까지, 단계마다 한 줄) */
    const nx=r.sts.filter(s=>{const o=r.RW[s];return r.gq[s]||o&&(o.gear.length||o.recM.length||o.misc)}).slice(0,2);
    if(nx.length)add('받는 것',nx.map(s=>{const o=r.RW[s]||{gear:[],recM:[],misc:0,rec:0,mk:{}};const p=[];
      o.gear.slice(0,2).forEach(x=>p.push('<button class="lnk" data-a="info" data-k="'+x.it.id+'">'+itName(x.it)+'</button>'+(x.g>.3?' <span class="gup">+'+(x.g>=10?Math.round(x.g):x.g.toFixed(1))+'</span>':'')));
      if(o.gear.length>2)p.push('장비 '+(o.gear.length-2)+'개 더');if(o.recM.length)p.push('도안 '+o.recM.length+'('+[...new Set(o.recM)].join('·')+')');Object.entries(o.mk).forEach(([k,v])=>p.push(k+(v>1?' '+v:'')));if(r.gq[s])p.push('퀘스트 '+r.gq[s]+'개');
      const left=cur&&cur.st<s?REP_ST.find(x=>x[0]===s)[2]-cur.val:0;return '<div class="rpl1"><b class="rst">'+esc(stNm(s))+'</b> '+p.join(' · ')+(left>0?' <span class="mute nw">'+n(left)+' 남음</span>':'')+'</div>'}).join(''));
    if(r.rt.length){let t='퀘스트 '+r.rt.length+'개 <b>+'+n(r.rtR)+'</b>';if(cur){const a=repAt(cur.val+r.rtR);if(a[0]>cur.st)t+=' · 끝내면 <b>'+esc(a[1])+'</b>'}add('이 동선',t)}
    /* 넣은 뒤에도 동선 밖에 남은 것 = 위치 자료가 없어 못 넣은 것 */
    if(r.on)add('더 하기','동선에 넣었어요'+(r.ex.length?' <span class="mute">· 못 넣은 '+r.ex.length+'개(위치 자료 없음 등)</span>':'')+' <button class="btn sm ghost" data-a="rpon" data-k="'+r.fid+'">빼기</button>');
    else if(r.ex.length&&!F.pvp)add('더 하기','동선 밖 퀘스트 '+r.ex.length+'개 <b>+'+n(r.exR)+'</b> <button class="btn sm" data-a="rpon" data-k="'+r.fid+'">동선에 넣기</button>');
    if(r.dg.length)add('던전',esc([...new Set(r.dg.map(q=>{const d=dgOfQ(q.id)||dgOfQ(String(q.id));return d?d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 '):q.z}))].slice(0,3).join(' · '))+' '+r.dg.length+'개 <b>+'+n(r.dgR)+'</b>');
    /* 반복 반납: 한 번에 얼마 · 바로 다음 단계까지 몇 번(이 동선 퀘스트로 얻는 만큼 빼고) · 가방 */
    const gl=cur&&cur.st<8?cur.st+1:null;const need=gl?Math.max(0,REP_ST.find(x=>x[0]===gl)[2]-cur.val-r.rtR):0;
    const BG=new Map(r.rpt.map(q=>[q.id,rpBag(c,q)]));const bs=q=>{const B=BG.get(q.id);return B?(B.times?2:B.have?1:0):0};
    const RPS=r.rpt.slice().sort((a,b)=>bs(b)-bs(a)||(!!preFirst(c,a.id)-!!preFirst(c,b.id))||rwOf(b,r.fid)-rwOf(a,r.fid));/* 가방에 낼 게 있는 것 · 바로 할 수 있는 것 · 한 번에 많이 주는 것 먼저, 하나만 */
    RPS.slice(0,1).forEach(q=>{const v=rwOf(q,r.fid);const B=BG.get(q.id);const it=q.t&&q.t[0]&&q.t[0][0]==='수집'?q.t[0][1]:'';const pf=preFirst(c,q.id);
      add('반복','<div class="rpl1"><button class="lnk" data-a="qopen" data-k="'+q.id+'">'+esc(q.n)+'</button>'+(it&&!q.n.includes(it)?' <span class="mute">'+esc(it)+'</span>':'')+' · 한 번 <b>+'+n(v)+'</b>'+(need>0&&v>0?' · '+esc(stNm(gl))+'까지 약 '+Math.ceil(need/v)+'번':'')+'</div>'
        +(B&&B.have?'<div class="rpl1">가방 '+B.have+'개'+(B.need?(B.times?' → 지금 <b>'+B.times+'번 +'+n(B.times*v)+'</b>'+(r.inR.has(q.id)?' · 동선에 반납 넣었어요':''):' · 한 번에 '+B.need+'개라 모자라요'):' <span class="mute">· 한 번에 몇 개인지 자료 없음</span>')+'</div>':'')
        +(pf||RPS.length>1?'<div class="rpl1 mute">'+(pf?'먼저 「'+esc(pf.n)+'」':'')+(pf&&RPS.length>1?' · ':'')+(RPS.length>1?'반복 '+(RPS.length-1)+'개 더':'')+'</div>':''))});
    if(r.soon.length&&!F.pvp)add('나중','레벨 오르면 퀘스트 '+r.soon.length+'개 <b>+'+n(r.soonR)+'</b>');
    G.push('<dt>하는 법</dt><dd class="rpt">'+esc(F.how)+'</dd>');h+='<dl class="rpg">'+G.join('')+'</dl></div>';return h};
  return '<div class="card prep2 rpr2"><div class="hd"><b>🏅 평판작 추천</b><small>'+(c.rep&&c.rep.length?'내 평판 기준':'애드온으로 불러오면 내 평판에 맞춰요')+'</small></div>'
    +top.map(row).join('')
    +(rest.length?'<details class="rpo" data-tg="rpo"'+(ui.rpo?' open':'')+'><summary>다른 평판 '+rest.length+'개 <small class="mute">'+esc(rest.slice(0,4).map(r=>r.F.nm).join(' · '))+'</small></summary>'+rest.map(row).join('')+'</details>':'')+'</div>'}
function prepKeep(items,on){const ids=new Set(items.map(q=>q.id));const keep=new Set(items.filter(q=>on.includes(q.dg)).map(q=>q.id));
  const pres=id=>{const o=QDB&&QDB.get(id);if(!o)return [];const P=new Set(o.pre||[]);(o.pre1||[]).forEach(x=>P.add(x));if(QPAR[id]!=null)P.add(QPAR[id]);return [...P]};
  const st=[...keep];while(st.length){const id=st.pop();for(const p of pres(id))if(ids.has(p)&&!keep.has(p)){keep.add(p);st.push(p)}}
  return items.filter(q=>keep.has(q.id))}
/* 이동 시간 기준 줄 세우기: 받기 → (하기) → 반납 순서를 지키며 전체 시간이 가장 짧게
   단계 15곳까지는 모든 순서를 따져 봄(DP), 더 많으면 가까운 곳부터 고른 뒤 옮겨 보며 줄임. 끝은 켠 던전 입구 중 가까운 곳 */
function prepOrd(c,St,done0,start,ends,fast,X){const net=trvNet(c);X=X||{};
  const its=[];St.forEach((s,si)=>s.items.forEach(it=>its.push({s,si,it,id:it.q.id})));
  const mk=x=>x.it.type==='get'?['g'+x.id]:x.it.type==='do'?['d'+x.id]:['d'+x.id,'t'+x.id];
  const prod=new Map();its.filter(x=>x.it.type!=='turn').concat(its.filter(x=>x.it.type==='turn')).forEach(x=>mk(x).forEach(t=>{if(!prod.has(t))prod.set(t,x)}));
  const needs=x=>x.it.need?[].concat(x.it.need).map(t=>{if(!t.includes('|'))return t;const A=t.split('|');return A.some(y=>done0.has(y))?'':(A.find(y=>prod.has(y))||A[0])}).filter(t=>t&&!done0.has(t)):[];/* 't1|t2'(둘 중 하나)는 이미 끝낸 게 있으면 통과, 아니면 동선에 있는 갈래 */
  const dep=new Map();const depth=x=>{if(dep.has(x))return dep.get(x);dep.set(x,-1);let d=0;for(const t of needs(x)){const p=prod.get(t);if(!p||p===x){d=-1;break}const pd=depth(p);if(pd<0){d=-1;break}d=Math.max(d,pd+1)}dep.set(x,d);return d};
  /* 예전 동선을 따라갈 때(X.seed)는 예전에 따로 들렀던 것끼리는 묶지 않음 — 앞 단계를 끝내면 깊이가 바뀌어 다른 때 들를 곳이 한 곳으로 합쳐져 예전 순서가 흐트러졌음 */
  const srk=x=>{if(!X.seed)return '';const r=X.seed.get(x.it.type+x.id);return r==null?'x':r};
  /* 묶어서 짠 동선이 퀘스트창 40칸을 넘기면(X._split) 퀘스트마다 따로 들를 곳으로 다시 짬 — 여럿을 한 곳에 묶으면 빈칸이 모자랄 때 그 곳 전체를 못 들르거나(받기 5개 · 빈칸 2개),
     묶인 다른 퀘스트를 받아야 하기를 할 수 있어 창이 넘쳐 뒤 퀘스트가 통째로 빠졌음(빈칸 2개로 시작하면 38개 중 24개 빠짐). 같은 자리는 이동 0이라 화면에선 다시 한 단계로 합쳐짐 */
  const tight=!!X._split;
  /* 🏰 던전 단계는 던전마다 한 번에 — 깊이(앞 퀘스트 몇 단계)로 나누면 같은 던전을 두세 번 들어가게 짰음(죽음의 폐광 32·37단계). 같은 던전을 먼저 끝내야 받는 퀘스트만 다음 번(rnd) */
  const RN=new Map();const rnd=(x,g)=>{const k=x;if(!RN.has(g))RN.set(g,new Map());const M=RN.get(g);if(M.has(k))return M.get(k);M.set(k,0);let r=0;for(const t of needs(x)){const p=prod.get(t);if(!p||p===x)continue;r=Math.max(r,rnd(p,g)+(p.it.type==='do'&&p.s.dgq===g?1:0))}M.set(k,r);return r};
  /* 다른 퀘스트도 「던전을 몇 번 끝낸 뒤인지」가 다르면 같은 곳에 묶지 않음 — 묶으면 1번째 던전 전에 받을 것과 1번째 던전 뒤에 받을 것이 한 곳이 돼 고리가 생겨 그 던전이 통째로 빠졌음(검은바위 나락) */
  const DGG=[...new Set(St.filter(s=>s.type==='do'&&s.dgq).map(s=>s.dgq))];const rr=x=>DGG.map(g=>rnd(x,g)).join('');
  const SM=new Map();its.forEach(x=>{const d=depth(x);if(d<0)return;const dgk=x.it.type==='do'&&x.s.dgq;const k=dgk?'dg|'+dgk+'|'+rnd(x,dgk)+'|'+srk(x):x.si+'|'+d+'|'+srk(x)+'|'+rr(x)+(tight?'|'+x.id:'');if(!SM.has(k))SM.set(k,{s:x.s,items:[],xs:[]});const o=SM.get(k);o.items.push(x.it);o.xs.push(x)});
  const P=[...SM.values()],n=P.length;if(!n)return [];
  const ix=new Map();P.forEach((p,i)=>p.xs.forEach(x=>ix.set(x,i)));
  const preL=P.map((p,i)=>[...new Set(p.xs.flatMap(x=>needs(x).map(t=>ix.get(prod.get(t)))))].filter(j=>j!=null&&j!==i));
  /* 🏰 던전 단계는 그 던전 퀘스트를 다 받은 뒤 — 깊이가 더 얕은 받기만(그 던전을 끝내야 받을 수 있는 퀘스트와 고리가 안 생기게) */
  P.forEach((p,i)=>{const g=p.s.type==='do'&&p.s.dgq;if(!g)return;const ri=rnd(p.xs[0],g);P.forEach((p2,j)=>{if(j!==i&&p2.s.type==='get'&&p2.items.some(it=>it.q.dgq===g)&&p2.xs.every(x=>rnd(x,g)<=ri)&&!preL[i].includes(j))preL[i].push(j)})});
  const pt=P.map(p=>trvPt(p.s.zone,p.s.sxy||p.s.xy));const A0=start?trvPt(start.z,start.xy):null;const EP=(ends||[]).map(e=>({e,p:trvPt(e[1],e[2])})).filter(x=>x.p);
  const tt=(a,b,za,zb)=>{if(!a||!b)return za===zb?1:12;const g=trvGo(net,a,b);return g?g.t:30};
  /* 들를 곳끼리 시간표: 곳마다 「비행 경로 어디든 가장 빨리 닿는 시간」을 한 번 구해 두고 짝마다 그걸로 셈 — trvGo와 같은 값, 예전엔 짝마다 비행 경로 전부를 둘씩 맞춰 봐서 들를 곳 150곳(하이잘 산)이면 폰에서 1초 가까이 걸렸음 */
  const NN=net.N,NL=net.n,ND=net.D,sp=net.spd;
  const RWC=new Map();const RW=pt.map(a=>{if(!a)return null;const kk=a.z+'|'+a.x+'|'+a.y;if(RWC.has(kk))return RWC.get(kk);const w=new Float64Array(NL);for(let x=0;x<NL;x++)w[x]=NN[x].r===a.r?trvWalk(a,NN[x],sp):Infinity;const r=new Float64Array(NL).fill(Infinity);
    for(let x=0;x<NL;x++){const wx=w[x];if(wx===Infinity)continue;for(let y=0;y<NL;y++){const v=wx+ND[x*NL+y];if(v<r[y])r[y]=v}}const o={w,r};RWC.set(kk,o);return o});
  const ttij=(i,j)=>{const a=pt[i],b=pt[j];if(!a||!b)return P[i].s.zone===P[j].s.zone?1:12;let best=a.r===b.r?trvWalk(a,b,sp):Infinity;const ri=RW[i].r,wj=RW[j].w;for(let x=0;x<NL;x++){const v=ri[x]+wj[x];if(v<best)best=v}return best===Infinity?30:best};
  const T=new Float64Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){const v=ttij(i,j);T[i*n+j]=v+(X.stop&&v>.25?X.stop:0)}
  /* 레벨업 동선: 다른 곳에 들를 때마다 X.stop분(내리고 말 걸고 다시 타기) — 마을에서 받기·반납을 한 번에 모아 하도록 */
  /* 퀘스트창 한도(X.cap): 받기는 빈칸이 있을 때만 — 순서를 바꿔 볼 때도 지킴 */
  const ql0=c.ql||{};const dl=P.map(p=>p.items.reduce((m,it)=>m+(it.type==='get'?((ql0[it.q.id]||0)>=1?0:1):it.type==='turn'?-1:0),0));const lg0=qlN(c);
  const capOk=o=>{if(!X.cap)return true;let lg=lg0;for(const j of o){if(dl[j]>0&&lg+dl[j]>QL_MAX)return false;lg+=dl[j]}return true};
  const T0=P.map((p,j)=>A0?tt(A0,pt[j],start.z,p.s.zone):0);const TE=P.map((p,i)=>EP.length?Math.min(...EP.map(x=>tt(pt[i],x.p,p.s.zone,x.e[1]))):0);
  const cost=o=>o.reduce((s,j,k)=>s+(k?T[o[k-1]*n+j]:T0[j]),0)+(o.length?TE[o[o.length-1]]:0);
  const valid=o=>{const pos=new Array(n);o.forEach((j,k)=>pos[j]=k);return o.every((j,k)=>preL[j].every(x=>pos[x]<k))&&capOk(o)};
  /* rk(있으면): 예전 동선 순서 — 갈 수 있는 곳 중 예전 순서가 가장 앞인 곳부터(예전에 없던 곳은 가까운 곳) */
  const greedy=(f,rk)=>{const used=new Array(n).fill(false);const o=[f];used[f]=true;let cur=f,lg=lg0+dl[f];for(let k=1;k<n;k++){let bj=-1,bv=Infinity,br=Infinity,fj=-1,fv=Infinity;for(let j=0;j<n;j++){if(used[j]||preL[j].some(x=>!used[x]))continue;const v=T[cur*n+j];if(X.cap&&dl[j]>0&&lg+dl[j]>QL_MAX){if(v<fv){fv=v;fj=j}continue}const r=rk?rk[j]:Infinity;if(r<br||(r===br&&v<bv)){br=r;bv=v;bj=j}}
    if(bj<0)bj=fj;/* 꽉 차서 갈 곳이 받기뿐이면 그대로(recStages가 그 받기를 빼고 몇 개 뺐는지 알려 줌) */if(bj<0)break;used[bj]=true;o.push(bj);cur=bj;lg+=dl[bj]}return o};
  /* 1~5곳 묶음 옮기기: 바뀌는 길(앞뒤 이음 3개)만 셈해 줄어드는 것만 끝까지 확인 — 예전엔 옮길 때마다 전체를 다시 세서 단계 150곳(하이잘 산)이면 1초 가까이 걸렸음 */
  const cc=(u,v)=>u<0?(v<0?0:T0[v]):v<0?TE[u]:T[u*n+v];
  const polish=o=>{for(let pass=0;pass<(fast?4:8);pass++){let imp=false;
    for(let a=0;a<o.length;a++)for(let len=1;len<=5&&a+len<=o.length;len++){const s0=o[a],s1=o[a+len-1],pv=a?o[a-1]:-1,nx=a+len<o.length?o[a+len]:-1;const save=cc(pv,s0)+cc(s1,nx)-cc(pv,nx);
      const rest=o.slice(0,a).concat(o.slice(a+len));let done=false;
      for(let b=0;b<=rest.length&&!done;b++){if(b===a)continue;const u=b?rest[b-1]:-1,v=b<rest.length?rest[b]:-1;const d=cc(u,s0)+cc(s1,v)-cc(u,v)-save;if(d>=-1e-6)continue;
        const t=rest.slice(0,b).concat(o.slice(a,a+len),rest.slice(b));if(valid(t)){o=t;imp=true;done=true}}
      if(done)break}if(!imp)break}return [o,cost(o)]};
  let ord=null;
  if(n<=15){const F=1<<n;const dp=new Float64Array(F*n).fill(Infinity),par=new Int8Array(F*n).fill(-1);const pm=preL.map(l=>l.reduce((m,j)=>m|(1<<j),0));
    for(let j=0;j<n;j++)if(!pm[j])dp[(1<<j)*n+j]=T0[j];
    for(let m=1;m<F;m++)for(let l=0;l<n;l++){const v=dp[m*n+l];if(v===Infinity)continue;for(let j=0;j<n;j++){if((m>>j)&1||(pm[j]&~m))continue;const k=(m|(1<<j))*n+j,w=v+T[l*n+j];if(w<dp[k]){dp[k]=w;par[k]=l}}}
    let bl=-1,bv=Infinity;for(let l=0;l<n;l++){const v=dp[(F-1)*n+l]+TE[l];if(v<bv){bv=v;bl=l}}
    if(bl>=0){ord=[];let m=F-1,l=bl;while(l>=0){ord.push(l);const pl=par[m*n+l];m&=~(1<<l);l=pl}ord.reverse();if(!capOk(ord))ord=null}}
  if(!ord){/* 시작점을 여러 곳으로 바꿔 가며 가까운 곳부터 → 1~5곳 묶음을 다른 자리로 옮겨 보며 줄임 → 가장 짧은 것 */
    const firsts=[...Array(n).keys()].filter(j=>!preL[j].length).sort((a,b)=>T0[a]-T0[b]).slice(0,fast?2:n>40?4:n>25?6:10);let bc=Infinity;
    for(const f of firsts){const g=greedy(f);if(g.length<n)continue;const [o,v]=valid(g)?polish(g):[g,cost(g)+1e4];if(v<bc){bc=v;ord=o}}
    if(!ord)ord=greedy(firsts[0]||0)}
  /* 예전 동선(X.seed: 「다 했어요」 때 남긴 다음 단계 순서)을 따라가도 많이 안 늘면(3분·5% 안) 예전 순서 그대로 — 다 했어요마다 새로 짜면 예고했던 2단계와 다른 곳이 1단계로 나오곤 했음(10~27%) */
  if(X.seed&&ord){const rk=P.map(p=>Math.min(...p.items.map(it=>{const r=X.seed.get(it.type+it.q.id);return r==null?Infinity:r})));
    if(rk.some(r=>r<Infinity)){const av=[...Array(n).keys()].filter(j=>!preL[j].length&&(!X.cap||dl[j]<=0||lg0+dl[j]<=QL_MAX));const f=av.sort((a,b)=>(rk[a]-rk[b])||(T0[a]-T0[b]))[0];
      if(f!=null){const g=greedy(f,rk);if(g.length===n&&valid(g)){const bc=cost(ord),tol=Math.max(3,bc*.05);if(cost(g)<=bc+tol)ord=g;else{const [o,v]=polish(g);if(v<=bc+tol)ord=o}}}}}
  if(X.cap&&!X._split&&!capOk(ord))return prepOrd(c,St,done0,start,ends,fast,Object.assign({},X,{_split:1}));
  let prev=A0;return ord.map(j=>{const p=P[j];const g=prev&&pt[j]?trvGo(net,prev,pt[j]):null;prev=pt[j]||prev;return Object.assign({},p.s,{items:p.items,trv:g})})}
/* 할 일 시간(분): 받기·반납 0.4분 · 하기는 목표 수만큼 (recTime과 같은 어림) */
const prepWork=s=>s.items.reduce((m,it)=>{if(it.type!=='do')return m+.4;const C=it.q.cnt||[];return m+(C.length?C.reduce((a,o)=>a+Math.min(12,Math.min(30,+o[1]||1)*.45)+.5,0):3)},0);
const _PRC=new Map();
/* 미리보기 던전 준비 동선: 전달 퀘스트(목표 없이 다른 NPC에게 가져가기)는 반납까지 넣어야 다음 퀘스트가 열림
   (예: 스톰윈드 「수석땜장이 오버스파크」 → 아이언포지 반납 → 「고장난 첨단로봇 수리」) · 순서는 이동 시간이 가장 짧게(그리폰·배·지하철 포함) */
function prepRoute(c,items,start,ends,fast){if(!WLD)wldLoad();const it=items.map(q=>q.go&&!q.o&&!q.rep?Object.assign({},q,{go:0}):q);const ql=c.ql||{};
  const key=[fast?'f':'',c.id,c.lv,trvNet(c).key,start?start.z+String(start.xy):'',(ends||[]).map(e=>e.join(',')).join(';'),it.map(q=>q.id+':'+(ql[q.id]||0)+(q.go?'g':'')).join(','),qlN(c)].join('|');
  if(_PRC.has(key))return _PRC.get(key);
  const ST=recStages(c,it,start,{ord:(St,done)=>prepOrd(c,St,done,start,ends,fast)});
  const net=trvNet(c);let mv=0,wk=0;ST.forEach(s=>{mv+=s.trv?s.trv.t:0;wk+=prepWork(s)});
  const last=ST[ST.length-1];let end=null;if(last){const lp=trvPt(last.zone,last.sxy||last.xy);(ends||[]).forEach(e=>{const g=lp?trvGo(net,lp,trvPt(e[1],e[2])):null;if(g&&(!end||g.t<end.g.t))end={dg:e[0],z:e[1],g}})}
  ST.mv=mv;ST.wk=wk;ST.tot=mv+wk;ST.end=end;ST.all=net.all;
  if(_PRC.size>40)_PRC.clear();_PRC.set(key,ST);return ST}
/* 던전마다: 퀘스트 수 · 경험치 · 이 던전 때문에 늘어나는 동선 시간(켜면 빼 봤을 때, 끄면 넣어 봤을 때) */
function prepStats(c,node,start){const off=c.prepOff||{};const dgs=node.dgs;const on0=dgs.filter(d=>!off[d]);const on=on0.length?on0:dgs.slice();
  const run=(set,f)=>{const L=prepKeep(node.items,set);return L.length?prepRoute(c,L,start,prepEnds(set),f):[]};const tot=ST=>ST.length?ST.tot:0;
  const base=run(on);
  return {on,base,start,rows:dgs.map(d=>{const isOn=on.includes(d);const R=run(isOn?on.filter(x=>x!==d):on.concat(d),1);/* 비교용은 빠르게(어림) */const qs=node.items.filter(q=>q.dg===d);
    return {dg:d,on:isOn,n:qs.length,xp:qs.reduce((s,q)=>s+((RWD.get(q.id)||{}).xp||0),0),dt:Math.max(0,isOn?tot(base)-tot(R):tot(R)-tot(base))}})}}
/* 지역을 옮길 때 가는 법 한 줄 (배 · 지하철 · 대륙 건너기) — 이동 시간 자료가 없는 단계용 */
function hopTip(za,zb){if(!za||!zb||za===zb)return '';const b=boatTip(za,zb);if(b)return b;
  const T=['스톰윈드','아이언포지','던 모로'];if(T.includes(za)&&T.includes(zb)&&(za==='스톰윈드'||zb==='스톰윈드'))return '스톰윈드 ↔ 아이언포지는 깊은굴 지하철로 오가요.';
  const ca=CONT[za],cb=CONT[zb];const sth=z=>/^(불모의 땅|먼지진흙 습지대|타나리스|버섯구름 봉우리|잊혀진 땅|페랄라스)$/.test(z);
  if(ca&&cb&&ca!==cb&&cb==='칼림도어')return '칼림도어로 배 · 스톰윈드 항구(또는 메네실 항구) → 아우버다인'+(zb==='다르나서스'||zb==='텔드랏실'?' → 루테란 마을 배 → 차원문으로 다르나서스':sth(zb)?' · 남쪽이면 무법항 → 톱니항 배도 있어요':'');
  if(ca&&cb&&ca!==cb&&cb==='동부 왕국')return '동부 왕국으로 배 · '+(sth(za)?'톱니항 → 무법항, 또는 ':'')+'아우버다인 → 스톰윈드 항구(또는 메네실 항구)';
  if(zb==='다르나서스'&&za!=='텔드랏실')return '아우버다인 → 루테란 마을 배 → 차원문으로 다르나서스';
  return ''}
/* 던전 준비 동선 요약: 켤 던전 · 들를 곳 순서(가는 법 아이콘 + 분) · 전체 시간 */
function prepSum(c,node,ST,X){const legs=[];ST.forEach(s=>{const l=legs[legs.length-1];const g=s.type==='get'?s.items.length:0,t=s.type==='turn'?s.items.length:0;if(l&&l.z===s.zone){l.g+=g;l.t+=t}else legs.push({z:s.zone,g,t,trv:s.trv})});
  const nQ=new Set(ST.flatMap(s=>s.items.map(i=>i.q.id))).size;ui._pdgs=X?X.rows.map(r=>r.dg):[];
  const con=g=>{if(!g)return '<span class="pra">›</span>';const k=trvMain(g);return '<span class="prc k-'+k+'" title="'+esc(trvTxt(g,c))+'">'+trvIco(k)+'<b>'+trvMin(g.t)+'</b></span>'};
  const st=X&&X.start?X.start.z:'';const g0=legs[0]&&legs[0].trv;
  let h='<div class="card prep2"><div class="hd"><b>🏰 던전 준비 동선</b><span class="ptt">약 <b>'+Math.max(1,Math.round(ST.tot||0))+'</b>분</span></div>'
   +'<div class="psub">퀘스트 '+nQ+'개 · 들를 곳 '+legs.length+'번 · 이동 '+trvMin(ST.mv||0)+' · 받기·반납 '+trvMin(ST.wk||0)+'</div>'
   +(ST.qcut?'<div class="sxp qlfull">퀘스트창 <b>'+qlN(c)+'/'+QL_MAX+'</b> · 꽉 차서 '+ST.qcut+'개는 동선에서 뺐어요 — 반납하거나 포기하면 다시 나와요</div>':'');
  if(X&&X.rows.length>1)h+='<div class="dgtg">'+X.rows.map(r=>'<button class="dgtr'+(r.on?' on':'')+'" data-a="prepdg" data-k="'+esc(r.dg)+'" aria-pressed="'+r.on+'"><span class="dgck">'+MKS.check+'</span><span class="m"><b>'+esc(r.dg)+'</b><small>퀘스트 '+r.n+'개'+(r.xp?' · 경험치 +'+r.xp.toLocaleString():'')+'</small></span><span class="dt">'+(r.on?(r.dt>=.5?'+'+trvMin(r.dt):'거의 그대로'):'넣으면 +'+trvMin(r.dt))+'</span></button>').join('')+'</div>';
  h+='<div class="prl">'+(g0&&g0.t>=.5&&st?'<span class="prz now"><b>'+esc(st)+'</b><small>'+(c.lpos&&c.lpos.z===st?'지금 여기':'지금 구간')+'</small></span>'+con(g0):'')
   +legs.map((l,i)=>(i?con(l.trv):'')+'<span class="prz"><b>'+esc(l.z)+'</b><small>'+[l.g?'받기 '+l.g:'',l.t?'반납 '+l.t:''].filter(Boolean).join(' · ')+'</small></span>').join('')
   +(ST.end?con(ST.end.g)+'<span class="prz end"><b>'+esc(ST.end.dg)+'</b><small>'+esc(ST.end.z)+' 입구</small></span>':'')+'</div>';
  h+='<p class="note">시간은 어림이에요 · 그리폰·배·지하철을 타는 길로 셌어요'+(ST.all?' (비행 경로는 다 열었다고 봤어요)':' (연 비행 경로만)')+'. 전달 퀘스트는 반납까지 넣었어요.</p></div>';
  return h}
/* 하기 목표 [이름, 지금, 목표, 게임 기록인지] — 게임에서 불러온 진행도(c.qp)와 앱 자료(q.cnt)를 순서대로 맞추고, 손으로 센 것(c.qc)과 큰 쪽.
   예전엔 앱 자료에 목표 개수가 없는 퀘스트(예: 「황야의 땅에서 재료 찾기」)는 게임 진행도가 있어도 숫자를 안 보여 줬음 */
function qObjs(c,q){const g=(c.qp||{})[q.id]||[];const C=q.cnt||[];const T=((typeof QDB!=='undefined'&&QDB&&QDB.get(q.id))||{}).t||[];const n=Math.max(g.length,C.length);const out=[];
  for(let i=0;i<n;i++){const nm=(C[i]&&C[i][0])||(T[i]&&T[i][1])||'목표 '+(i+1);const mx=g[i]?g[i][1]:+(C[i]&&C[i][1])||0;out.push([nm,Math.max(g[i]?g[i][0]:0,(c.qc||{})[q.id+'|'+i]||0),mx,!!g[i]])}return out}
/* 미리보기 다음 단계 줄: 「하기」 진행도 — 예: 대머리수리 모래주머니 3/5 */
function stProg(c,s){const P=[];s.items.forEach(it=>qObjs(c,it.q).forEach(o=>{if(o[1]||o[3])P.push('<span class="'+(o[2]&&o[1]>=o[2]?'dn':'')+'">'+esc(o[0])+' <b>'+o[1]+(o[2]?'/'+o[2]:'')+'</b></span>')}));return P.length?'<span class="stpg">'+P.join('')+'</span>':''}
/* 레벨업 동선도 실제 이동 시간으로 줄 세움 (사용자 2026-11-29: 퀘스티 동선 애드온처럼 업그레이드)
   예전: 받기 → 하기 → 반납을 지키며 지도에서 가까운 곳부터(그리폰·배 모름). 이제: 걷기·그리폰·배·지하철 시간으로 가까운 곳부터 고른 뒤 순서를 옮겨 보며 줄임(prepOrd),
   들를 곳마다 0.7분을 더 쳐서 마을에서 받기·반납을 한 번에 모아 하게 · 퀘스트창 40칸 지킴 · 세계 자료(WLD)가 아직 없으면 예전 방식 */
/* 동선에서 건너뛴 퀘스트(c.rsSkip) 빼기 — 그걸 앞 퀘스트로 둔 퀘스트도 같이 뺌(받을 수 없으니) (사용자 2026-11-29: 단계 건너뛰기) */
function rsSkipF(c,list){const S=c.rsSkip;if(!S||!QDB)return {list,sk:[]};const out=new Set(list.filter(q=>S[q.id]).map(q=>q.id));if(!out.size)return {list,sk:[]};const ql=c.ql||{};
  const dn=p=>{const Y=QDB.get(p);return (ql[p]||0)>=3||(Y&&mqDone(c,Y))};const inl=new Set(list.map(q=>q.id));
  for(let more=true,k=0;more&&k<12;k++){more=false;for(const q of list){if(out.has(q.id)||(ql[q.id]||0)>=1)continue;const X=QDB.get(q.id);if(!X)continue;
    const P=[...(X.pre||[]),...(X.pre1&&X.pre1.length===1?X.pre1:[]),...(QPAR[q.id]!=null?[QPAR[q.id]]:[])];
    const g=X.pre1&&X.pre1.length>1?X.pre1.filter(p=>inl.has(p)):[];
    if(P.some(p=>out.has(p)&&!dn(p))||(g.length&&g.every(p=>out.has(p))&&!X.pre1.some(dn))){out.add(q.id);more=true}}}
  return {list:list.filter(q=>!out.has(q.id)),sk:list.filter(q=>out.has(q.id))}}
const _LVR=new Map();
function lvRoute(c,list,start){if(!WLD){wldLoad();return recStages(c,list,start)}const ql=c.ql||{};
  const key=[c.id,c.lv,trvNet(c).key,start&&start.z?start.z+String(start.xy):'',list.map(q=>q.id+':'+(ql[q.id]||0)+(q.go?'g':'')).join(','),qlN(c),Object.keys(c.mq||{}).length,c.rsPlan?c.rsPlan.o.length+':'+c.rsPlan.o.slice(0,3).join(','):''].join('|');
  if(_LVR.has(key))return _LVR.get(key);
  /* 지금 자리를 모르면(새 캐릭터·게임 기록 없음) 이 구간 첫 퀘스트 받는 곳에서 시작 — 예전 방식과 같은 출발점 */
  const q0=start&&start.z?null:list.find(q=>q.g&&q.g[1]&&q.g[2]&&!((ql[q.id]||0)>=1));const st0=start&&start.z?start:q0?{z:q0.g[1],xy:q0.g[2]}:null;
  const sd=c.rsPlan&&Array.isArray(c.rsPlan.o)?new Map(c.rsPlan.o.flatMap((g,i)=>String(g).split(',').map(k=>[k,i]))):null;
  const ST=recStages(c,list,start,{ord:(St,done)=>prepOrd(c,St,done,st0,[],false,{cap:1,stop:.7,seed:sd}),vis:1});
  if(!(start&&start.z)&&ST[0]&&ST[0].trv)ST[0]=Object.assign({},ST[0],{trv:null});/* 지금 자리를 모르면 1단계 「가는 법」은 안 보여 줌(어림 출발점에서 잰 거라) */
  if(_LVR.size>30)_LVR.clear();_LVR.set(key,ST);return ST}
function recStages(c,list,start,O){const ql=c.ql||{};const St=[];const near=(a,b)=>a&&b&&Math.hypot(a[0]-b[0],a[1]-b[1])<6;
  const add=(type,zone,xy,place,q,need)=>{const dk=type==='do'&&q.dgq&&q.o&&q.o.dg?q.dgq:null;/* 🏰 던전 단계는 던전마다 하나(검은바위 나락·첨탑은 입구가 같아도 따로) */let s0=St.find(s=>s.type===type&&(s.dgq||null)===dk&&s.zone===zone&&((xy&&near(s.xy,xy))||(!xy&&!s.xy&&s.place===place)));if(!s0){s0={type,zone,xy,place,items:[],need:new Set(),dgq:dk};St.push(s0)}if(place&&!s0.place.split(' · ').includes(place)&&s0.place.split(' · ').length<2)s0.place+=' · '+place;s0.items.push({q,type,need});if(need)[].concat(need).forEach(x=>s0.need.add(x));return s0};
  /* 선행 퀘스트가 같은 목록에 있으면 그걸 반납한 뒤에 받기 (예: 은둔자 → 다크샤이어로부터의 보급품) */
  /* 던전 준비 퀘스트(go: 받기만, 반납은 던전 뒤)는 앞 퀘스트로 치지 않음 — 반납 단계가 없어 뒤 퀘스트가 영영 안 나왔음(길잡이 「수석땜장이 오버스파크」 → 「고장난 첨단로봇 수리」) */
  const inL=new Set(list.filter(q=>!q.go).map(q=>q.id));const preOf=id=>{const o=QDB&&QDB.get(id);if(!o)return [];const P=new Set(o.pre||[]);if(o.pre1&&o.pre1.length===1)P.add(o.pre1[0]);if(QPAR[id]!=null)P.add(QPAR[id]);
    const out=[...P].filter(x=>x!==id&&inL.has(x)&&(ql[x]||0)<3).map(x=>'t'+x);
    /* 여럿 중 하나만 끝내면 되는 앞 퀘스트(예: 캠핑 입문 ← 지역별 「드넓은 야외」): 끝낸 갈래가 없으면 이 목록에 있는 갈래 중 하나를 반납한 뒤에 받기 ('t1|t2' = 둘 중 하나) */
    if(o.pre1&&o.pre1.length>1){const g=preGrp(c,o.pre1);if(!g.some(x=>{const X=QDB.get(x);return (ql[x]||0)>=3||(X&&mqDone(c,X))})){const g2=g.filter(x=>x!==id&&inL.has(x)&&(ql[x]||0)<3);if(g2.length)out.push(g2.map(x=>'t'+x).join('|'))}}
    return out};
  list.forEach(q=>{const st=ql[q.id]||0;const hasDo=q.o||q.rep;
    if(st<1){const pr=preOf(q.id);add('get',q.g[1],q.g[2],(q.g[2]?hubOfXY(q.g[1],q.g[2].join(','),q.g[0])[0]:'')||q.g[0]||'받는 곳',q,pr.length?pr:null)}
    if(q.go)return;/* 던전 준비 퀘스트: 받기만 (하기·반납은 던전 안·끝나고) */
    if(st<2&&hasDo){const s0=add('do',(q.o&&q.o.z)||q.z,q.o?q.o.xy:null,q.o?q.o.nm:'평판 올리기',q,'g'+q.id);if(q.o&&q.o.via&&!s0.via)s0.via=q.o.via}
    add('turn',q.r[1],q.r[2],q.r[0]||'반납',q,(hasDo?'d':'g')+q.id)});
  /* 순서: 받기 → 하기 → 반납 조건을 지키며 가까운 곳부터 */
  const done=new Set(Object.keys(ql).flatMap(id=>ql[id]>=2?['g'+id,'d'+id]:ql[id]>=1?['g'+id]:[]));const out=[];const left=St.slice();
  const ok=it=>!it.need||(Array.isArray(it.need)?it.need.every(x=>x.split('|').some(y=>done.has(y))):done.has(it.need));const dist=(a,b)=>a&&b?Math.hypot(a[0]-b[0],a[1]-b[1]):999;
  /* 줄 세울 때만 쓰는 자리: 위치 모르는 「하기」는 그 퀘스트를 받은 곳 근처로 어림(화면·길 안내 좌표는 그대로 「위치 없음」) */
  St.forEach(s=>{if(!s.xy&&s.type==='do'){const g=s.items.map(it=>it.q.g).find(g=>g&&g[2]&&g[1]===s.zone);if(g)s.sxy=g[2]}});
  const AC=new Map();const atl=s=>{const p=s.sxy||s.xy;if(!p)return null;const k=s.zone+'|'+p.join(',');if(!AC.has(k))AC.set(k,toAtlas(s.zone,p.join(',')));return AC.get(k)};
  /* 같은 지역이면 지역 좌표, 다른 지역이면 큰 지도 거리(다른 대륙은 맨 뒤) — 지역마다 좌표 기준이 달라서 그냥 빼면 안 됨 */
  const gap=(a,b)=>{if(a.zone===b.zone)return dist(a.sxy||a.xy,b.sxy||b.xy);const p=atl(a),q=atl(b);if(!p||!q)return 5e5;if(p.c!==q.c)return 1e6;return Math.hypot(p.x-q.x,p.y-q.y)};
  /* 미리보기 던전 준비 동선: 줄 세우기를 이동 시간 기준(prepOrd)으로 — 기본(레벨업 단계)은 아래 가까운 곳부터 그대로 */
  let qcut=0;
  if(O&&O.ord){/* 이동 시간 순서(미리보기 던전 준비)도 퀘스트창 40칸 — 꽉 찬 뒤의 받기는 빼고(그 퀘스트의 하기·반납, 그걸 앞 퀘스트로 둔 받기도) 몇 개 뺐는지 남김. 예전엔 36칸에서 시작하면 51칸까지 받게 짰음(QA ca6d8c2 누적 동선) */
    let lg=qlN(c);const cut=new Set();const hit=it=>it.need&&[].concat(it.need).some(t=>t.split('|').every(y=>cut.has(+y.slice(1))));
    O.ord(St,done).forEach(s=>{const its=s.items.filter(it=>{const id=it.q.id;if(cut.has(id)||hit(it)){if(it.type==='get')cut.add(id);return false}
        if(it.type==='get'){if((ql[id]||0)>=1)return true;if(lg>=QL_MAX){cut.add(id);return false}lg++}else if(it.type==='turn')lg--;return true});
      if(its.length)out.push(its.length===s.items.length?s:Object.assign({},s,{items:its}))});qcut=cut.size}else{
  /* 퀘스트창 40칸: 받기는 빈칸이 있을 때만 — 꽉 차면 반납·하기부터 (예전엔 35개에서 시작하면 중간에 42개까지 받게 짰음).
     반납·하기가 하나도 안 남았는데 꽉 찼으면(다른 지역 퀘스트로 찬 경우) 받기를 그대로 둠 — 단계를 빼 버리지 않게 */
  let lg=qlN(c),relax=false;const okC=it=>ok(it)&&(it.type!=='get'||relax||lg<QL_MAX);
  const pick=(from,S0)=>{relax=false;let av=left.filter(s=>s.items.some(okC));if(!av.length){relax=true;av=left.filter(s=>s.items.some(okC))}const pool=av.length?av:left;const f=from||S0;
    return f?pool.slice().sort((a,b)=>(a.zone!==f.zone)-(b.zone!==f.zone)||gap(f,a)-gap(f,b))[0]:(pool.find(s=>s.type==='get'&&s.items.every(okC))||pool[0])};
  let cur=start&&start.xy?pick(null,{zone:start.z,xy:start.xy}):pick(null,null);let g=0;
  while(cur&&g++<160){const R=[],W=[];let rx=0;cur.items.forEach(it=>{if(okC(it)&&!(relax&&it.type==='get'&&rx++)){R.push(it);if(it.type==='get')lg++;else if(it.type==='turn')lg--}else W.push(it)});/* 꽉 찬 채 받기만 남았으면 한 번에 하나씩만 */
    if(R.length){out.push(Object.assign({},cur,{items:R}));R.forEach(it=>{done.add((it.type==='get'?'g':'d')+it.q.id);if(it.type==='turn')done.add('t'+it.q.id)})}
    left.splice(left.indexOf(cur),1);if(W.length)left.push(Object.assign({},cur,{items:W}));if(!left.length)break;
    cur=pick(cur,null)}}
  /* 붙어 있는 같은 곳·같은 종류는 하나로 */
  /* 레벨업 동선(O.vis): 같은 마을에서 이어지는 반납·받기는 한 번 들르기로 묶음 — 「골드샤이어 · 반납 2 · 받기 3」 (순서는 그대로라 반납해야 열리는 받기도 맞음) */
  const twn=s=>s.xy?townOf(s.zone,s.xy):null;
  const M=[];out.forEach(s=>{const p=M[M.length-1];if(p&&p.type===s.type&&(p.dgq||null)===(s.dgq||null)&&p.zone===s.zone&&(near(p.xy,s.xy)||(!p.xy&&!s.xy&&p.place===s.place)))p.items=p.items.concat(s.items);
    else if(O&&O.vis&&p&&p.type!=='do'&&s.type!=='do'&&p.zone===s.zone&&(near(p.xy,s.xy)||(twn(p)&&twn(p)===twn(s)))){p.items=p.items.concat(s.items);p.mix=1;if(s.place&&!p.place.split(' · ').includes(s.place)&&p.place.split(' · ').length<2)p.place+=' · '+s.place}
    else M.push(s)});if(qcut)M.qcut=qcut;return M}
/* 단계 이름: 받기 · 하기 · 반납, 마을에서 묶은 단계는 「반납 2 · 받기 3」 */
const rsSkipB=q=>' <button class="lnk rsk" data-a="rskip" data-k="'+q.id+'" aria-label="「'+esc(q.nm)+'」 동선에서 건너뛰기">건너뛰기</button>';
/* 단계 처리 순서: 퀘스트창에 이미 있는 퀘스트 반납 먼저(칸 비움) → 나머지는 동선 순서 그대로.
   예전엔 반납을 다 먼저 했는데, 마을에서 묶은 단계(받기 → 바로 반납하는 전달 퀘스트)는 받기 전에 반납돼 끝낸 퀘스트를 다시 받고 칸이 모자랐음 */
function stOrd(c,s){const ql=c.ql||{};const a=s.items.filter(it=>it.type==='turn'&&(ql[it.q.id]||0)>=1),b=s.items.filter(it=>!a.includes(it));return a.concat(b)}
/* 이 단계에서 받을 수 있는 받기 수(퀘스트창 40칸) — 「다 했어요」와 같은 순서로 셈 */
function stTake(c,s){const ql=c.ql||{};let lg=qlN(c),take=0,skip=0;const got=new Set();for(const it of stOrd(c,s)){const id=it.q.id;if(it.type==='get'){if((ql[id]||0)>=1)continue;if(lg>=QL_MAX){skip++;continue}lg++;take++;got.add(id)}else if(it.type==='turn'&&((ql[id]||0)>=1||got.has(id)))lg--}return {take,skip}}
function stLbl(s){if(s.dgq&&s.type==='do')return '🏰 던전';if(!s.mix)return RST[s.type][0];const o=[];s.items.forEach(it=>{const l=o.find(x=>x[0]===it.type);if(l)l[1]++;else o.push([it.type,1])});return o.map(x=>RST[x[0]][0]+' '+x[1]).join(' · ')}
/* 퀘스트창 한도: 와우 포에버는 40개 (일반 클래식 20개의 두 배) — 표시·「다 했어요」가 같은 값을 씀 */
const QL_MAX=40;const qlN=c=>Object.values(c.ql||{}).filter(v=>v>=1&&v<3).length;
const RST={get:['받기','g'],do:['하기','o'],turn:['반납','r']};
/* 📱 옆 화면 모드: 게임하는 동안 폰을 세워 두면 「지금 단계」만 크게 · 화면 안 꺼짐 · 30초마다 PC와 맞춤 */
let sideWL=null,sideIv=null,sideKey='';
async function sideLock(on){try{if(on){if('wakeLock' in navigator&&!document.hidden&&!sideWL){sideWL=await navigator.wakeLock.request('screen');sideWL.addEventListener('release',()=>{sideWL=null;if(ui.side)rerender(true)});if(ui.side)rerender(true)}}else if(sideWL){const w=sideWL;sideWL=null;await w.release()}}catch(e){sideWL=null}}
function sideOn(v){ui.side=!!v;clearInterval(sideIv);sideIv=null;sideKey='';
  if(v){try{history.pushState({side:1},'')}catch(e){}sideLock(true);sideIv=setInterval(()=>{if(ui.side&&!document.hidden){(syOn()?syPull(true):Promise.resolve()).then(()=>{if(ui.side)rerender(true)})}},30e3);if(syOn())syPull(true)}
  else sideLock(false);
  document.body.classList.toggle('sidem',!!v);rerender(true)}
function rsBackBtn(c,cl){const B=c.rsBack||[];const bk=B[B.length-1];return bk?'<button class="'+cl+'" data-a="rsback" title="이전 단계: '+esc(bk.s)+'" aria-label="이전 단계로 돌아가기: '+esc(bk.s)+'">↩ 이전</button>':''}
function sideView(c){if(!QDB){qdbLoad();return '<div class="sdh"><b>📱 옆 화면</b><button class="x" data-a="side" data-k="0">✕</button></div>'+ldNote('qdb','퀘스트 자료를 불러오는 중…')}
  recView(c);const ST=ui._st||[];const s0=ST[0];
  const wl=sideWL?'<span class="ok">화면 켜 둠</span>':'wakeLock' in navigator?'<span class="warn">화면 켜 두기 안 됨 · 화면을 한 번 눌러 주세요</span>':'<span class="warn">이 브라우저는 화면 켜 두기를 못 해요</span>';
  const sy=syOn()?'PC와 맞춤 '+(SY.at?armAgo(SY.at):'준비 중'):'PC와 연동 안 됨';
  let h='<div class="sdh"><b>📱 옆 화면</b><span>'+wl+' · '+sy+'</span><button class="x" data-a="side" data-k="0">✕</button></div>';
  if(!s0)return h+'<div class="sdc"><h1>이 구간 단계를 다 했어요 🎉</h1><p>레벨업 탭에서 다음 구간을 골라 주세요.</p></div>';
  const key=s0.type+'|'+s0.place+'|'+s0.items.map(i=>i.q.id).join(',');const flash=sideKey&&sideKey!==key;if(flash){try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}}sideKey=key;
  const qp=c.qp||{},qc=c.qc||{};
  const li=s0.items.map(it=>{const q=it.q;let o='';
    if(it.type==='do'&&qObjs(c,q).length)o=qObjs(c,q).map(([nm,cur,mx])=>'<span class="'+(mx&&cur>=mx?'dn':'')+'">'+esc(nm)+' <b>'+cur+(mx?'/'+mx:'')+'</b></span>').join('');
    else if(it.type==='turn'){const xp=(RWD.get(q.id)||{}).xp;o=xp?'<span>경험치 <b>+'+xp.toLocaleString()+'</b></span>':''}
    else if(it.type==='get')o='<span>'+esc(q.g&&q.g[0]||'')+'</span>';
    return '<li><b>'+esc(q.nm)+'</b>'+(o?'<div class="so">'+o+'</div>':'')+qnTag(c,q.id)+'</li>'}).join('');
  const sx=s0.items.filter(i=>i.type==='turn').reduce((n,i)=>n+((RWD.get(i.q.id)||{}).xp||0),0);
  h+='<div class="sdc t-'+s0.type+(flash?' flash':'')+'"><div class="sk">1단계 · '+stLbl(s0)+'</div><h1>'+esc(s0.place)+'</h1><div class="sz">'+esc(s0.zone)+(s0.xy?' <b>'+s0.xy[0].toFixed(0)+', '+s0.xy[1].toFixed(0)+'</b>':'')+'</div><ul>'+li+'</ul>'+(sx?'<div class="sxp">이 단계 경험치 <b>+'+sx.toLocaleString()+'</b></div>':'')+(()=>{const tk=stTake(c,s0);return tk.skip?'<div class="sxp qlfull">퀘스트창 <b>'+qlN(c)+'/'+QL_MAX+'</b> · '+(tk.take>0?'앞의 '+tk.take+'개만 받아요':'꽉 차서 못 받아요 — 반납하거나 포기하세요')+'</div>':''})()+'</div>';
  h+='<div class="sdb">'+rsBackBtn(c,'btn ghost bk')+'<button class="btn sdgo" data-a="rsdone">다 했어요 · 다음 단계</button><button class="btn ghost" data-a="mmgo" data-k="'+s0.items[0].q.id+'">지도</button></div>';
  h+='<div class="sdn">'+ST.slice(1,4).map((s,i)=>'<div><span class="n t-'+s.type+'">'+(i+2)+'</span><b>'+stLbl(s)+'</b> '+esc(s.place)+'</div>').join('')+'</div>';
  h+=syOn()?'<p class="sdf">PC에서 게임 파일을 맞추면 30초 안에 이 화면도 저절로 바뀌어요.</p>':'<p class="sdf">PC와 연동하면 PC에서 맞춘 내용이 30초마다 저절로 들어와요 · <button class="lnk" data-a="side" data-k="chars">연동하러 가기</button></p>';
  return h}
/* ⏱ 시간 계획: 단계마다 이동(지도 거리)+할 일 시간을 어림 → 「N분이면 여기까지」·「여기서 레벨업」 */
function recTime(c,ST){const L=c.lv,spd=(L>=40?11.2:7)/1.35;/* 길이 꼬불꼬불해서 직선보다 35% 더 걸림 */
  const at=(z,xy)=>xy?toAtlas(z,xy[0]+','+xy[1]):null;let prev=c.lpos?at(c.lpos.z,c.lpos.xy):null;const M=[],X=[];
  for(const s of ST){const a=at(s.zone,s.xy);let m=0,x=0;
    if(s.trv)m+=s.trv.t;/* 미리보기 던전 준비: 그리폰·배까지 센 이동 시간 */else if(a&&prev){if(a.c!==prev.c)m+=6;else m+=Math.hypot(a.x-prev.x,a.y-prev.y)/0.48/spd/60}
    if(a)prev=a;
    for(const it of s.items){const q=it.q;if(it.type==='turn'){m+=0.4;x+=(RWD.get(q.id)||{}).xp||0}
      else if(it.type==='get')m+=0.4;
      else{const C=(q.cnt||[]);let k=0;if(!C.length){m+=3;k=8}C.forEach(o=>{const n=Math.min(30,+o[1]||1);k+=n;m+=Math.min(12,n*0.45)+0.5});x+=Math.min(40,k)*(45+5*L)}}
    M.push(m);X.push(Math.round(x))}
  const r=jlRate(c)||xpRate(c);let f=1;if(r){const tm=M.reduce((a,b)=>a+b,0),tx=X.reduce((a,b)=>a+b,0);if(tm>5&&tx>0)f=Math.max(0.4,Math.min(2.5,(tx/tm*60)/r))}
  return {M:M.map(v=>v*f),X,cal:f!==1}}
function recTimeCard(c,ST){const T=recTime(c,ST);const B=c.tbud||0;const cum=[];let t=0,x=0;const cx=[];T.M.forEach((m,i)=>{t+=m;x+=T.X[i];cum.push(t);cx.push(x)});
  const mm=v=>v<60?Math.max(1,Math.round(v))+'분':Math.floor(v/60)+'시간'+(Math.round(v%60)?' '+Math.round(v%60)+'분':'');
  const X=myXp(c);let lvI=-1;if(X){const need=X.max-X.cur;lvI=cx.findIndex(v=>v>=need)}
  let cut=-1;if(B){cut=cum.findIndex(v=>v>B);cut=cut<0?ST.length-1:Math.max(0,cut-1)}
  let h='<div class="tplan"><div class="tph"><b>⏱ 시간 계획</b><span>'+[[30,'30분'],[60,'1시간'],[120,'2시간'],[180,'3시간']].map(o=>'<button class="'+(B===o[0]?'on':'')+'" data-a="tbud" data-k="'+(B===o[0]?0:o[0])+'">'+o[1]+'</button>').join('')+'</span></div>';
  if(B){h+=cum[ST.length-1]<=B?'<p>이 구간 '+ST.length+'단계를 다 해도 <b>약 '+mm(cum[ST.length-1])+'</b> · 경험치 <b>+'+cx[ST.length-1].toLocaleString()+'</b></p>'
    :'<p>'+mm(B)+'이면 <b>'+(cut+1)+'단계</b>까지 · 경험치 <b>+'+cx[cut].toLocaleString()+'</b></p>'}
  if(lvI>=0)h+='<p>⬆ '+(c.lv+1)+'레벨은 <b>'+(lvI+1)+'단계</b>쯤 · 약 <b>'+mm(cum[lvI])+'</b> 뒤</p>';
  else if(X)h+='<p>이 구간을 다 하면 경험치 <b>'+Math.round(Math.min(100,(X.cur+cx[ST.length-1])/X.max*100))+'%</b>까지 차요</p>';
  if(!B&&!X)h+='<p class="mute">시간을 고르면 거기까지 할 수 있는 단계를 표시해 줘요.</p>';
  h+='<small>'+(T.cal?'내 사냥 기록 속도에 맞춘 어림이에요':'걷기·사냥 시간을 어림한 값이에요'+(X?'':' · 애드온으로 경험치를 불러오면 레벨업 지점도 보여 줘요'))+'</small></div>';
  return {h,cut:B&&cut<ST.length-1?cut:-1,lvI,mm,cum}}
function recView(c){const L=c.lv;if(!QDB){qdbLoad();return ldNote('qdb','퀘스트 자료를 불러오는 중…')}
  const P=recPlans(c);if(!P.length)return '<p class="empty-st">이 레벨에 맞는 계획을 못 만들었어요.</p>';
  const pk=P.find(p=>p.k===c.plan)||P[0];c.pdg=c.pdg||[];
  let h=PVE?'<div class="plsc rty"><span>루트</span>'+P.map(p=>'<button class="'+(p===pk?'on':'')+'" data-a="plan" data-k="'+p.k+'">'+(p.ic||'')+' '+esc(p.name)+' <small>'+p.n+'</small></button>').join('')+'</div>'+(pk.why?'<p class="rtyw">'+esc(pk.ic||'')+' '+esc(pk.why)+'</p>':'')
    :P.length>1?'<div class="plsc"><span>루트</span>'+P.map(p=>'<button class="'+(p===pk?'on':'')+'" data-a="plan" data-k="'+p.k+'">'+esc(p.name)+' <small>'+p.n+'</small></button>').join('')+'</div>':'';
  /* 여정 줄: 지역 + 넣은 던전 */
  const curN=pk.k==='zone'?pk.nodes[0]:pk.nodes.find(n=>L>=n.a&&L<=n.b)||pk.nodes[0];
  /* 고른 구간: 같은 지역이 여정 줄에 두 번 나올 수 있어서(어둠의 해안 12–17 · 18–22) 지역+시작 레벨로 찾음 */
  const nKey=n=>n.z+'|'+(n.prep?'p':n.a);
  /* 던전 준비 퀘스트: 루트에 있는 지역이면 그 지역 단계에 섞고, 없는 지역이면 여정 줄에 「던전 준비」 칸으로 */
  const PR=dgPrepQ(c);/* 다른 마을 던전 준비는 이제 지금 구간 동선에 섞여서(BL) 여정 줄 「던전 준비」 칸은 안 만듦 */const prepN=[];
  const BL=dgBlend(c);let blendN=curN;/* 던전 준비·던전·반납을 섞을 구간 — 지금 구간 퀘스트를 다 하면 다음 구간으로 옮겨 감 */
  /* 🏅 「동선에 넣기」 한 세력 퀘스트도 같은 구간에 섞음(던전 퀘스트와 겹치면 던전 쪽) */const RB=rpBlend(c,BL.items.map(q=>q.id));/* 🎯 로드맵 템 퀘스트(미리보기) */const GB=gqBlend(c,BL.items.map(q=>q.id).concat(RB.map(q=>q.id)));ui._gqT=PVE&&QDB?rmTargets(c):null;const BLI=RB.length||GB.length?BL.items.concat(RB,GB):BL.items;
  const prepOf=n=>n.prep?n.items:n===blendN?BLI:(([...PR.values()].find(p=>zEq(p.z,n.z))||{}).items||[]);
  const selN0=ui.pz!=null?(pk.nodes.find(n=>nKey(n)===ui.pz)||prepN.find(n=>nKey(n)===ui.pz)||(ui.pz==='prep|p'?prepN[0]:null)||pk.nodes.find(n=>n.z===ui.pz)||null):null;
  /* 미리보기: 「던전 준비」는 들를 마을 전부를 한 동선으로(ALLP) — 예전엔 마을 칩을 하나씩 눌러야 했고, 다른 마을 앞 퀘스트를 반납해야 열리는 퀘스트는 빠졌음 */
  const ALLP=PVE&&prepN.length?{z:'던전 준비',prep:true,all:true,a:L,b:L,items:(()=>{const S=new Set();return [].concat(...prepN.map(n=>n.items)).filter(q=>!S.has(q.id)&&S.add(q.id))})(),dgs:[...new Set([].concat(...prepN.map(n=>n.dgs)))],d0:prepN[0].d0}:null;
  const selN=ALLP&&selN0&&selN0.prep?ALLP:selN0;
  const dgs=c.pdg.map(s=>DG[s]).filter(Boolean);
  const nodes=pk.nodes.map(n=>({t:'z',lv:n.a,n})).concat(dgs.map(d=>({t:'d',lv:Math.max(L,d.lo),d})),prepN.length?[{t:'p',lv:L+.1,n:prepN[0]}]:[]).sort((a,b)=>a.lv-b.lv);
  h+='<div class="jy2">'+nodes.map(x=>x.t==='p'?'<button class="jn2 prep'+(selN&&selN.prep?' sel':'')+'" data-a="pnode" data-k="prep|p"><span class="c" style="background-image:url('+DG_IMG(x.n.d0.slug)+')"></span><span class="nb">준비</span><b>던전 준비</b><small>'+prepN.length+'곳</small></button>':x.t==='z'?'<button class="jn2'+(x.n===curN?' now':'')+(x.n===selN&&selN!==curN?' sel':'')+'" data-a="pnode" data-k="'+esc(nKey(x.n))+'"><span class="c" style="background-image:url('+ICO(zIco(x.n.z))+')"></span>'+(x.n===curN?'<span class="nb">지금</span>':'')+'<b>'+esc(x.n.z)+'</b><small>'+x.n.a+'–'+x.n.b+'</small></button>'
    :'<button class="jn2 dg" data-a="dgo" data-k="'+x.d.slug+'"><span class="c" style="background-image:url('+DG_IMG(x.d.slug)+')"></span><b>'+esc(x.d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 '))+'</b><small>'+x.d.lo+' 던전</small></button>').join('')
    +'<button class="jn2 add" data-a="pdgo"><span class="c">＋</span><b>던전 넣기</b><small>&nbsp;</small></button></div>';
  if(selN&&selN.prep&&!selN.all)h+='<div class="chips prepz">'+prepN.map(n=>'<button class="chip'+(n===selN?' on':'')+'" data-a="pnode" data-k="'+esc(nKey(n))+'"><b>'+esc(n.z)+'</b> <small>'+esc(n.dgs.join(' · '))+' · '+n.items.length+'개</small></button>').join('')+'</div>';
  if(ui.pdgo){const mx=Math.max(...pk.nodes.map(n=>n.b));const cand=DGS.filter(d=>d.lo<=mx&&d.hi>=L).sort((a,b)=>a.lo-b.lo);
    h+='<div class="card pdg"><h3>계획에 던전 넣기 <small class="mute">'+L+'–'+mx+'레벨</small></h3>'+cand.map(d=>{const on=c.pdg.includes(d.slug);const ups=dgUps(c,d).length;return '<button class="pdgr'+(on?' on':'')+'" data-a="pdgt" data-k="'+d.slug+'"><span class="ic" style="background-image:url('+DG_IMG(d.slug)+')"></span><span class="m"><b>'+esc(d.ko)+(d.soon?' <em class="soonm">🚧 개방 예정</em>':'')+'</b><small>'+d.lo+'–'+d.hi+' · 내 템 '+ups+' · 퀘스트 '+dqOf(c,d).length+'</small></span><span class="sw2"></span></button>'}).join('')+'<p class="note">넣은 던전은 여정 줄에 나오고, 누르면 던전 공략으로 가요. 던전 퀘스트는 던전 화면의 퀘스트 탭에서 미리 받아 두세요.</p></div>'}
  /* 편의 칩 */
  const rdy=Object.values(c.ql||{}).filter(v=>v===2).length;const fr=frList(c).map(k=>ARM[k]).filter(A=>A&&Math.abs((A.level||0)-L)<=3);
  h+='<div class="qa2">'+(rdy?'<button data-a="qmode" data-k="log">🎒 반납 가능 <b>'+rdy+'</b></button>':'')+(fr.length?'<span title="'+esc(fr.map(A=>A.name+' '+A.level).join(', '))+'">👥 같은 구간 친구 <b>'+fr.length+'</b> · '+esc(fr.slice(0,3).map(A=>A.name).join(' · '))+'</span>':'')+'</div>';
  /* 지금 지역의 단계 */
  const qsOf=n=>{const z=n.z;if(pk.k==='app'){const seen=new Set();return (n.sq||[]).filter(q=>{if(seen.has(q.id))return false;seen.add(q.id);return q.id&&!qd(c,q.gz||q.sz,q)}).map(q=>recQ(q.id,z)).filter(Boolean)}
    return (n.qs||[]).slice(0,n.cap||18).map(q=>recQ(q.id,z)).filter(Boolean)};
  /* 아직 받을 수 없는 퀘스트(최소 레벨이 내 레벨보다 높음)는 단계에서 빼고 따로 셈 */
  const minLv=q=>{const X=QDB&&QDB.get(q.id);return X?(X.m||0):((RQ.get(q.id)||{}).min||0)};
  /* 장인의 계약서(전문기술로 만든 물건 120개를 내는 퀘스트)는 누구에게나 권하지 않음 */
  const prof=q=>/^장인의 계약서/.test(q.nm||'');
  /* 앞 퀘스트 맞추기(게임 기록을 불러왔을 때): 앞 퀘스트를 안 했고 이 구간에도 없으면 받을 수 있는 앞 퀘스트를 구간에 끌어오고(4단계까지),
     그래도 안 되면 단계에서 빼고 「먼저 「…」」로 알려 줌 — 예: 마이조스는 트롤의 마법·대령 쿠르젠을 끝내야 받을 수 있음 */
  const preFix=(n,list)=>{if(!QDB)return {list,blk:[],unk:[]};const ids=new Set(list.map(q=>q.id)),out=list.slice(),blk=[],unk=[],ql=c.ql||{};
    /* 게임 기록 없이 쓰는 캐릭터도 같은 기준(예전엔 불러온 캐릭터만 → 같은 빈 기록인데 수동은 「한때의 영토」를 앞 퀘스트 없이 권했음).
       기록이 없으면 내 레벨보다 8 넘게 낮은 앞 퀘스트는 했는지 모름 — 예전엔 이미 한 걸로 쳐서 뒤 퀘스트를 그냥 권했음(39레벨 전사에게 「정글 탐험」 없이 「랩터 사냥법 익히기」 등 QA ca6d8c2 수동 39종).
       이제는 지나온 지역으로 되돌려 보내지도, 했다고 치지도 않고 「했는지 몰라요」로 따로 모아 고르게 함(이미 했어요 → 끝냄 표시 · 나중에) */
    const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
    const old=P=>!c.imported&&(P.lv||P.m||0)<L-8&&!((ql[P.id]||0)>=1);
    const groups=id=>{const X=QDB.get(id);if(!X)return [];const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(preGrp(c,X.pre1));return G.filter(g=>g.length&&!g.some(dn))};
    /* 던전 준비로 받기만 하는 퀘스트(go)가 목록의 다른 퀘스트의 앞 퀘스트면 받기만 말고 끝내기까지(하기·반납) — 받기만이면 반납 단계가 없어 앞 퀘스트를 채워 주지 못함 */
    const goI=new Set(list.filter(q=>q.go).map(q=>q.id));const inl=p=>ids.has(p)&&!goI.has(p);
    const promote=p=>{const j=out.findIndex(q=>q.id===p);if(j>=0){out[j]=Object.assign({},out[j]);delete out[j].go}goI.delete(p)};
    /* 1 = 됨 · 0 = 막힘 · 퀘스트 = 했는지 모르는 오래된 앞 퀘스트 */
    const pull=(id,d)=>{for(const g of groups(id)){if(g.some(inl))continue;const gp=g.find(p=>goI.has(p));if(gp!=null){promote(gp);continue}let ok=false,u=null;
        for(const p of g){const P=QDB.get(p);if(!P||goI.has(p))continue;if(old(P)){u=u||P;continue}if((P.m||0)>L||d>4||prof({nm:P.n}))continue;const r0=pull(p,d+1);if(r0!==1){if(r0&&!u)u=r0;continue}const r=recQ(p,n.z);if(!r)continue;out.push(r);ids.add(p);ok=true;break}
        if(!ok)return u||0}return 1};
    for(const q of list){if((ql[q.id]||0)>=1)continue;const r=pull(q.id,0);if(r===1)continue;if(r)unk.push({q,need:r});else{const g=groups(q.id).find(g=>!g.some(inl));blk.push({q,need:g&&QDB.get(g[0])})}}
    /* 앞 퀘스트가 목록에 있어도 그게 막혔으면 이것도 막힘(했는지 모르는 것에 걸렸으면 그 앞 퀘스트 아래로) — 바뀌지 않을 때까지 반복 */
    const B=new Set(blk.concat(unk).map(x=>x.q.id)),UQ=new Map(unk.map(x=>[x.q.id,x.need]));for(let more=true,k=0;more&&k<20;k++){more=false;
      for(const q of out){if(B.has(q.id)||(ql[q.id]||0)>=1)continue;const g=groups(q.id).find(g=>!g.some(p=>inl(p)&&!B.has(p)));if(g){B.add(q.id);const p=g.find(p=>B.has(p));
        if(p!=null&&UQ.has(p)){UQ.set(q.id,UQ.get(p));unk.push({q,need:UQ.get(p)})}else blk.push({q,need:QDB.get(p!=null?p:g[0])});more=true}}}
    return {list:out.filter(q=>!B.has(q.id)),blk,unk}};
  /* 하나만 고르는 퀘스트(ex)는 단계에 하나만: 짝 중 이미 받았거나 끝낸 게 있으면 나머지를 빼고, 아니면 앞에 나온 것만 (예: 제프라스 섬 「헛된 희생」·「불길한 침묵」) */
  const exOne=list=>{if(!QDB)return list;const kept=new Set(),ql=c.ql||{};return list.filter(q=>{const X=QDB.get(q.id);const P=exPeers(c,X).map(x=>x.id);if(!P.length){kept.add(q.id);return true}
      if((ql[q.id]||0)>=1){kept.add(q.id);return true}if(P.some(i=>(ql[i]||0)>=1||mqDone(c,QDB.get(i))||kept.has(i)))return false;kept.add(q.id);return true})};
  const baseOf=n=>exOne(qsOf(n).filter(q=>q.lv<=Math.max(L,n.a)+3&&minLv(q)<=L&&(!QDB||QDB.has(q.id)||RQ.has(q.id))&&!prof(q)));/* RQ: 동선 자료로 채운 새 퀘스트(하이잘·강물터 등) — 예전엔 여기서 빠져 단계에 안 나왔음 */
  /* 일반 목록 + 던전 준비 목록을 합친 뒤 앞 퀘스트를 맞춤 — 예전엔 일반 목록만 맞추고 던전 준비는 그 뒤에 그냥 붙여서, 다른 지역 앞 퀘스트를 안 끝낸 받기가 나왔음 */
  const PF=new Map();const pfOf=n=>{if(!PF.has(n)){const dq=new Set(n===blendN?BL.items.filter(q=>q.dgq).map(q=>q.id):[]);/* 던전 퀘스트는 던전 단계로 짠 쪽을 씀 */const b=(n.prep?[]:baseOf(n)).filter(q=>!dq.has(q.id));const ids=new Set(b.map(q=>q.id));const pl=prepOf(n).filter(q=>!ids.has(q.id));/* 🎒 반복 반납(가방에 있고 그 마을을 지날 때) */const bt=n===blendN&&!n.prep?rpBagT(c,b.concat(pl)).filter(q=>!ids.has(q.id)&&!pl.some(x=>x.id===q.id)):[];const r=preFix(n,b.concat(pl,bt));const f=rsSkipF(c,r.list);PF.set(n,Object.assign(r,{list:f.list,skp:f.sk}))}return PF.get(n)};
  const blkOf=n=>n.all?[]:pfOf(n).blk;const unkOf=n=>n.all?[]:pfOf(n).unk;
  let PST=null;const stOf=n=>{if(n.all){PST=prepStats(c,n,c.lpos&&c.lpos.xy?c.lpos:{z:curN.z,xy:[50,50]});return PST.base}return lvRoute(c,pfOf(n).list,c.lpos)};
  const blkCard=n=>{const bk=blkOf(n);return bk.length?'<div class="card blkq"><p class="note">🔒 <b>앞 퀘스트를 먼저 끝내야 받을 수 있는 퀘스트 '+bk.length+'개</b> — 단계에서 뺐어요.</p><ul>'+bk.slice(0,6).map(x=>'<li><button class="lnk" data-a="qopen" data-k="'+x.q.id+'">「'+esc(x.q.nm)+'」</button>'+(x.need?' ← 먼저 <button class="lnk" data-a="qopen" data-k="'+x.need.id+'">「'+esc(x.need.n)+'」</button> <small class="mute">'+esc(x.need.z||'')+' · '+mTxt(x.need)+'</small>':'')+'</li>').join('')+'</ul></div>':''};
  /* 했는지 모르는 오래된 앞 퀘스트(수동 기록): 앞 퀘스트마다 묶어 접어 둠 — 선행 보기 · 이미 했어요(끝냄 표시 → 뒤 퀘스트가 단계로) · 나중에(이 카드에서만 숨김) */
  const unkCard=n=>{const U=unkOf(n);if(!U.length)return '';const lt=c.unkL||{};const by=new Map();U.forEach(x=>{const k=x.need.id;if(!by.has(k))by.set(k,{P:x.need,qs:[]});by.get(k).qs.push(x.q)});
    const all=[...by.values()],sh=all.filter(g=>!lt[g.P.id]),hid=all.length-sh.length;
    if(!sh.length)return '<p class="note unkh">❔ 앞 퀘스트를 했는지 몰라 뺀 퀘스트 '+U.length+'개는 나중에로 미뤘어요 · <button class="lnk" data-a="unkre">다시 보기</button></p>';
    return '<details class="card blkq unkq"><summary>❔ <b>앞 퀘스트를 했는지 몰라 뺀 퀘스트 '+sh.reduce((t,g)=>t+g.qs.length,0)+'개</b> <small class="mute">눌러서 고르기</small></summary><p class="note">게임 기록이 없어 '+(L-8)+'레벨 밑 앞 퀘스트는 했는지 몰라요.</p><ul>'
      +sh.slice(0,8).map(g=>'<li><b>「'+esc(g.P.n||'')+'」</b> <small class="mute">'+esc(g.P.z||'')+' · '+(g.P.lv||g.P.m||'?')+'레벨</small><br><small>이어지는 퀘스트 '+g.qs.slice(0,3).map(q=>'「'+esc(q.nm)+'」').join(' ')+(g.qs.length>3?' 외 '+(g.qs.length-3)+'개':'')+'</small><div class="unkb"><button class="btn sm" data-a="qopen" data-k="'+g.P.id+'">선행 보기</button><button class="btn sm" data-a="unkok" data-k="'+g.P.id+'">이미 했어요</button><button class="btn sm" data-a="unklt" data-k="'+g.P.id+'">나중에</button></div></li>').join('')+'</ul>'
      +(hid?'<p class="note">나중에로 미룬 앞 퀘스트 '+hid+'개 · <button class="lnk" data-a="unkre">다시 보기</button></p>':'')+'</details>'};
  /* 건너뛴 퀘스트: 접어 두고 하나씩 또는 모두 다시 넣기 */
  const skpCard=n=>{const K=n.all?[]:(pfOf(n).skp||[]);if(!K.length)return '';const S=c.rsSkip||{};
    return '<details class="card blkq skq" data-tg="skq"'+(ui.skq?' open':'')+'><summary>⏭ <b>건너뛴 퀘스트 '+K.length+'개</b> <small class="mute">동선에서 뺐어요 · 눌러서 다시 넣기</small></summary><ul>'
      +K.slice(0,12).map(q=>'<li><button class="lnk" data-a="qopen" data-k="'+q.id+'">「'+esc(q.nm)+'」</button>'+(S[q.id]?' <button class="btn sm" data-a="rsunskip" data-k="'+q.id+'">다시 넣기</button>':' <small class="mute">앞 퀘스트를 건너뛰어서 같이 빠짐</small>')+((c.ql||{})[q.id]>=1?' <small class="mute">· 퀘스트창에 있음</small>':'')+'</li>').join('')+'</ul>'
      +(K.filter(q=>S[q.id]).length>1?'<button class="btn sm ghost" data-a="rsunskip" data-k="all">모두 다시 넣기</button>':'')+'</details>'};
  const lockOf=n=>qsOf(n).filter(q=>q.lv<=Math.max(L,n.a)+3&&minLv(q)>L&&(c.ql||{})[q.id]==null);
  let node=selN||curN,ST=stOf(node),moved=null;
  /* 이 구간 퀘스트를 다 했으면 다음 구간으로 자동으로 넘어감 (레벨을 안 올렸어도) */
  /* 이 구간 퀘스트를 다 했으면(던전 준비·던전·반납만 남아도) 다음 구간으로 — 섞은 던전 일은 그 구간으로 같이 옮김 */
  const zLeft=S=>S.some(s=>s.items.some(it=>!it.q.bl));
  if(!zLeft(ST)&&(!selN||selN===curN)){for(const n of pk.nodes.slice(pk.nodes.indexOf(curN)+1)){blendN=n;PF.delete(n);const st=stOf(n);if(zLeft(st)){moved=node;node=n;ST=st;break}}if(!moved){blendN=curN;if(!ST.length)for(const n of pk.nodes.slice(pk.nodes.indexOf(curN)+1)){PF.delete(n);const st=stOf(n);if(st.length){moved=node;node=n;ST=st;break}}}}
  const z=node.z;ui._st=ST;
  if(moved){const kk=esc(nKey(node));h=h.replace('class="jn2" data-a="pnode" data-k="'+kk+'"','class="jn2 sel" data-a="pnode" data-k="'+kk+'"')}
  /* 레벨이 모자라 아직 못 받는 퀘스트: 「다 했어요」 대신 몇 레벨부터인지 알려 줌 */
  const lk=lockOf(moved||node);const lkMsg=lk.length?' · 남은 '+lk.length+'개는 '+Math.min(...lk.map(minLv))+'레벨부터 받을 수 있어요':'';
  if(!ST.length){/* 곧(2레벨 안) 열리는 퀘스트가 남았으면 다음 구간 대신 여기서 레벨 올릴 사냥감을 알려 줌 (예: 제프라스 섬 3레벨 → 남은 15개는 4레벨부터) */
    const nl=lk.length?Math.min(...lk.map(minLv)):0;const soon=nl&&nl<=L+2;const M=soon&&WLD&&WLD.mob?(WLD.mob[z]||[]).filter(m=>m[1]<=L+1&&m[2]>=L-1).sort((a,b)=>b[3]-a[3]).slice(0,2):[];
    const held=blkOf(node).length+unkOf(node).length;/* 앞 퀘스트에 막혀 뺀 것이 있으면 「다 했어요 🎉」가 아님 — 예전엔 다 막힌 던전 준비 칸이 「다 했어요」로 보이고 막힌 목록도 안 나왔음 */
    return h+'<div class="card"><p class="note">'+esc(z)+' '+node.a+'–'+node.b+(lk.length||held?' 지금 받을 수 있는 퀘스트를 다 했어요'+lkMsg+'. ':' 퀘스트를 다 했어요 🎉 ')+(soon?nl+'레벨이 되면 여기서 이어서 해요.':pk.nodes.indexOf(node)<pk.nodes.length-1?'여정 줄에서 다음 구간을 눌러 보세요.':'이 루트 끝까지 왔어요.')+'</p>'
      +(soon?'<p class="note">⚔️ <b>'+nl+'레벨까지 근처에서 사냥</b>'+(M.length?' · '+M.map(m=>esc(m[0])+' Lv '+(m[1]===m[2]?m[1]:m[1]+'–'+m[2])+' ('+m[4]+', '+m[5]+')').join(' · '):'')+'</p>':'')+'</div>'+unkCard(node)+blkCard(node)}
  let mvN='';if(moved)mvN='<p class="note mvn">✓ '+esc(moved.z)+' '+moved.a+'–'+moved.b+(lk.length?' 지금 받을 수 있는 퀘스트를 다 했어요'+lkMsg:' 퀘스트를 다 했어요')+' · 다음 구간으로 넘어갔어요: <b>'+esc(node.z)+' '+node.a+'–'+node.b+'</b>'+(node.a>L+2?' · 몹 레벨이 조금 높으니 조심하세요':'')+'</p>';
  if(!UI2)h+=mvN;
  /* 1단계(지금 할 일)를 여정 줄 바로 아래에 — 던전·평판·막힌 퀘스트 카드는 그 밑(after) (2026-11-29 용현: 첫 화면에 지금 할 일이 안 보였음) */let after='',afterB='';
  if(node===blendN&&BL.dgs.length)after+=bdgCard(c,BL,ST);
  /* 🏅 평판작 추천: 카드는 1단계 아래, 단계 줄에는 카드에 나온 세력·넣은 세력 평판만 */const RP=node===blendN?rpPlan(c,ST):[];ui._rpT=RP.length||c.repOn?new Set(RP.filter(r=>!r.F.pvp).slice(0,3).map(r=>r.fid).concat(Object.keys(c.repOn||{}).map(Number))):null;
  if(node!==blendN){const pq=prepOf(node).filter(q=>(c.ql||{})[q.id]==null||((c.ql||{})[q.id]||0)<3);if(pq.length){const dn=[...new Set(pq.map(q=>q.dg))];if(node.all)afterB+=prepSum(c,node,ST,PST);else afterB+='<div class="card blkq prepn"><p class="note">🏰 <b>'+(node.prep?esc(node.z)+' · 던전 준비':'던전 준비 퀘스트 '+pq.length+'개를 이 지역 단계에 넣었어요')+'</b> — '+esc(dn.join(' · '))+(node.prep?' 퀘스트를 받으러 들르는 곳이에요. 받기만 하고 하기·반납은 던전에서 해요.':'')+(pq.some(q=>!q.go)?' 먼저 해야 하는 앞 퀘스트도 같이 넣었어요.':'')+'</p></div>'}}
  afterB+=unkCard(moved||node);
  afterB+=blkCard(moved||node);
  afterB+=skpCard(moved||node);
  const s0=ST[0];const xpOf=s=>s.items.filter(i=>i.type==='turn').reduce((n,i)=>n+((RWD.get(i.q.id)||{}).xp||0),0);
  const xy=s=>s.xy?' '+s.xy[0].toFixed(0)+', '+s.xy[1].toFixed(0):'';
  h+='<button class="swrow" data-a="rmap"><span class="sw'+(recMapOn(c)?' on':'')+'"></span><b>지도 같이 보기</b><small>단계 순서를 지도에 길 따라</small></button>';
  /* 시안: 루트 종류 · 여정 줄 · 친구 · 지도 켜기를 한 줄로 접음 — 지금 할 일이 맨 위에 오게 */
  if(UI2){const rdy2=Object.values(c.ql||{}).filter(v=>v===2).length;h='<details class="qhd2"'+(ui.qhd2?' open':'')+' data-tg="qhd2"><summary><b>'+esc((pk.ic?pk.ic+' ':'')+pk.name)+'</b><span>'+esc(node.z)+' '+node.a+'–'+node.b+'</span>'+(rdy2?'<em>🎒 반납 '+rdy2+'</em>':'')+'<i>바꾸기</i></summary>'+h+'</details>'+mvN}
  if(recMapOn(c))h+='<!--RM--><div class="gmrow">'+gmStyleSeg(c,1)+'</div>';
  if(recMapOn(c)){let pts=ST.slice(0,10).filter(s=>s.xy&&s.zone===ST[0].zone);{const k=pts.findIndex((s,i)=>i>=3&&Math.hypot(s.xy[0]-pts[i-1].xy[0],s.xy[1]-pts[i-1].xy[1])>40);if(k>0)pts=pts.slice(0,k)}/* 먼 곳으로 넘어가는 단계는 빼서 지도를 크게 */const P=[];
    const SP={};ui._stp=SP;pts.forEach((s,i)=>{const n=ST.indexOf(s)+1;const j=pts.slice(0,i).findIndex(p=>Math.hypot(p.xy[0]-s.xy[0],p.xy[1]-s.xy[1])<2.5);if(j>=0){SP[n]=SP[ST.indexOf(pts[j])+1];const pp=P.find(x=>x.t===SP[n]);if(pp)(pp.more=pp.more||[]).push(n);return}SP[n]=String(n);P.push({x:s.xy[0],y:s.xy[1],k:'s'+s.type,t:String(n),on:i===0,lab:i<4?s.place.split(' · ')[0].slice(0,12):''})});/* 같은 자리 단계는 한 핀에 「1·2·7」처럼 */
    {const q0=(ST.find(s=>s.items&&s.items[0])||{items:[]}).items[0];h+='<div class="rmap gm'+(q0?' tap':'')+'"'+(q0?' data-a="mmgo" data-k="'+q0.q.id+'"':'')+'>'}h+=gmapHtml(ST[0].zone,P.reverse(),pts.flatMap(s=>s.via?[s.via,s.xy]:[s.xy]),0,1,miniStyle(c)!=='game')+'<div class="rmapf"><span><i style="background:#ffd65a"></i>받기</span><span><i style="background:#ff9a4a"></i>하기</span><span><i style="background:#7ec8ff"></i>반납</span><small class="rmn">선은 걸어가는 길(산·물은 피해서) · 흐린 점선은 배·비행 같은 먼 길</small><button class="btn sm ghost" data-a="mmgo" data-k="'+ST[0].items[0].q.id+'">크게 보기 ›</button></div></div>'}
  else if(recMapOn(c)){const pts=ST.slice(0,10).filter(s=>s.xy&&s.zone===ST[0].zone);const W=366,H=230;const x=v=>8+v/100*(W-16),y=v=>8+v/100*(H-16);
    let m='<svg viewBox="0 0 '+W+' '+H+'" class="rmapsvg"><rect width="'+W+'" height="'+H+'" rx="12" fill="#221c14"/>';
    for(let i=10;i<100;i+=10)m+='<line x1="'+x(i)+'" y1="0" x2="'+x(i)+'" y2="'+H+'" stroke="#2c251b"/><line x1="0" y1="'+y(i)+'" x2="'+W+'" y2="'+y(i)+'" stroke="#2c251b"/>';
    if(pts.length>1)m+='<polyline points="'+pts.map(s=>x(s.xy[0])+','+y(s.xy[1])).join(' ')+'" fill="none" stroke="#e8c06a" stroke-width="2.5" stroke-dasharray="7 6"/>';
    const col={get:'#ffd65a',do:'#ff9a4a',turn:'#7ec8ff'};pts.slice().reverse().forEach(s=>{const i=pts.indexOf(s);const n=ST.indexOf(s)+1;if(i>0&&pts.slice(0,i).some(p=>Math.hypot(p.xy[0]-s.xy[0],p.xy[1]-s.xy[1])<3))return;m+='<circle cx="'+x(s.xy[0])+'" cy="'+y(s.xy[1])+'" r="'+(i?11:14)+'" fill="'+col[s.type]+'" stroke="#1a140a" stroke-width="2.5"/><text x="'+x(s.xy[0])+'" y="'+(y(s.xy[1])+4)+'" text-anchor="middle" font-size="12" font-weight="900" fill="#1a140a">'+n+'</text>'+(i<5?'<text x="'+(x(s.xy[0])+(s.xy[0]>70?-16:16))+'" y="'+(y(s.xy[1])+4)+'" text-anchor="'+(s.xy[0]>70?'end':'start')+'" font-size="10.5" font-weight="700" fill="#fff" style="paint-order:stroke;stroke:#000;stroke-width:3px">'+esc(s.place.split(' · ')[0]).slice(0,12)+'</text>':'')});
    m+='<text x="12" y="'+(H-10)+'" font-size="11" fill="#a59d8c">'+esc(ST[0].zone)+' · 좌표 기준 · 단계 1–'+Math.min(10,ST.length)+'</text></svg>';
    h+='<div class="rmap">'+m+'<div class="rmapf"><span><i style="background:#ffd65a"></i>받기</span><span><i style="background:#ff9a4a"></i>하기</span><span><i style="background:#7ec8ff"></i>반납</span><button class="btn sm ghost" data-a="mmgo" data-k="'+ST[0].items[0].q.id+'">진짜 지도에서 크게 ›</button></div></div>'}
  if(recMapOn(c))h+='<!--/RM-->';
  h+='<div class="scroll2'+(PVE?' qw':'')+'">'+(PVE?'<span class="qwm t-'+s0.type+'"'+(s0.type==='do'?' style="background-image:url('+ICO('inv_sword_04')+')"':'')+'></span>':'')+'<div class="k">1단계 · 지금 할 일 · '+stLbl(s0)+'</div><h3>'+esc(s0.place)+'</h3><div class="wh">'+esc(s0.zone)+xy(s0)+' · '+s0.items.length+'개</div>'+(PVE?stWhy(c,s0,pk):'');
  if(s0.dgq)h+=dgStepLine(c,s0);
  {/* 섬(배로 건너가는 곳) ↔ 뭍 사이를 오갈 때만 알려 주기 — 뭍 선착장은 잊혀진 해안 43, 43(조브린 팬대즐 옆) · 섬 선착장은 31, 39.5(QA 시트 11-25, 지도 자료 31.0, 39.5 ↔ 43.1, 42.8). 예전엔 섬 선착장 좌표를 뭍 것으로 적었고 섬 안에서도 매 단계 떴음 */
   /* 섬(사도르 섬: 페더문 요새·솔라살 폐허)은 좌표로 가림 — 반납 단계는 이름이 NPC라서 이름만으론 못 가림 */const fmXY=xy=>xy[0]<36&&xy[1]>33&&xy[1]<60;
   const fmi=s=>!!(s&&s.zone==='페랄라스'&&(s.xy?fmXY(s.xy):/페더문/.test(s.place||'')));const lp=c.lpos&&c.lpos.z==='페랄라스'&&c.lpos.xy?{zone:'페랄라스',xy:c.lpos.xy}:null;
   const hit=fmi(s0)&&!(lp&&fmi(lp))?'페더문 요새는 섬이에요. 뭍 선착장(43, 43 · 조브린 팬대즐 옆)에서 배를 타고 섬 선착장(31, 39.5)으로 건너요.':!fmi(s0)&&s0.zone==='페랄라스'&&lp&&fmi(lp)?'지금은 섬이에요. 섬 선착장(31, 39.5)에서 배를 타고 뭍(43, 43)으로 건너요.':!fmi(s0)&&fmi(ST[1])?'다음 단계는 섬(페더문 요새)이에요. 뭍 선착장(43, 43 · 조브린 팬대즐 옆)에서 배를 타고 섬 선착장(31, 39.5)으로 가요.':'';
   if(hit)h+='<div class="isl">⛵ '+esc(hit)+'</div>';
   else if(s0.trv&&(PVE?s0.trv.t>=.5:s0.trv.t>=3||trvMain(s0.trv)!=='walk'))h+='<div class="isl trvl">'+trvIco(trvMain(s0.trv))+'<span>가는 법 · '+esc(trvTxt(s0.trv,c))+'</span></div>';
   else{const bt=PVE?(c.lpos&&c.lpos.z&&c.lpos.z!==s0.zone?hopTip(c.lpos.z,s0.zone):'')||hopTip(s0.zone,ST[1]&&ST[1].zone):boatTip(s0.zone,ST[1]&&ST[1].zone);if(bt)h+='<div class="isl">⛵ '+esc(bt)+'</div>'}}
  /* 퀘스트창이 모자라 이 단계에서 다 못 받을 때(다른 지역 퀘스트로 찬 경우) — 옆 화면과 같은 안내 */
  {const tk=stTake(c,s0);if(tk.skip)h+='<div class="isl">퀘스트창 <b>'+qlN(c)+'/'+QL_MAX+'</b> · '+(tk.take>0?'앞의 '+tk.take+'개만 받아요':'꽉 찼어요 — 반납하거나 포기하면 받을 수 있어요')+'</div>'}
  /* 하기 단계인데 지도 위치 자료가 없으면(강물터·셴드랄라스 새 퀘스트, 악령의 숲 오염된 식물 등 62곳) 퀘스트 목표 글로 어디인지 힌트 */
  if(s0.type==='do'&&!s0.xy&&QDB){const o=s0.items.map(it=>(QDB.get(it.q.id)||rqAsQ(it.q.id)||{}).o).find(t=>typeof t==='string'&&t.trim());if(o)h+='<div class="isl">지도 위치 자료가 없어요 · 퀘스트 목표: 「'+esc(o.length>90?o.slice(0,88)+'…':o)+'」</div>'}
  const skS=new Set();const rsSkipB1=q=>skS.has(q.id)?'':(skS.add(q.id),rsSkipB(q));
  /* 2026-12-01 사용자 「1번 2번마다 색이 달라지면서 봐야 되는 거 아니야? 가는 동선도 하나씩 보게」: 퀘스트마다 번호 — 누르면 체크(색 바뀜, 저장) · 📍 = 지도에서 이 퀘스트만(앞 퀘스트 자리에서 오는 길) */
  const SQ=stSeq(s0);const chk=stChkOf(c,s0);const bdg=(it)=>{const i=SQ.findIndex(x=>x[0]===it.q.id&&x[1]===it.type);const on=chk.has(it.type+':'+it.q.id);return '<button class="stn t-'+it.type+(on?' on':'')+'" data-a="stchk" data-k="'+it.type+':'+it.q.id+'" aria-pressed="'+on+'" aria-label="'+(i+1)+'번 「'+esc(it.q.nm)+'」 '+(on?'체크 풀기':(it.type==='get'?'받음':it.type==='turn'?'반납함':'다 함')+' 체크')+'">'+(on?'✓':i+1)+'</button>'};
  const pin=(it)=>{const i=SQ.findIndex(x=>x[0]===it.q.id&&x[1]===it.type);return '<button class="stm" data-a="stmap" data-k="'+i+'" aria-label="지도에서 '+(i+1)+'번만 보기">📍</button>'};
  h+=s0.items.map(it=>{const q=it.q;const O=it.type==='do'?qObjs(c,q):[];const ck=chk.has(it.type+':'+q.id)?' ck':'';if(O.length)return O.map((o,i)=>{const k=q.id+'|'+i;return '<div class="ob4'+(o[2]&&o[1]>=o[2]?' dn':'')+(i===0?ck:'')+'">'+(i===0?bdg(it):'<span class="stn sp"></span>')+'<span class="m">'+esc(o[0])+'<small>'+esc(q.nm)+(o[3]?' · 게임 진행도':'')+(i===0?rsSkipB1(q):'')+'</small>'+(i===0?qnTag(c,q.id):'')+'</span><span class="cn"><button data-a="qcn" data-k="'+k+'" data-d="-1">−</button><b>'+o[1]+(o[2]?'/'+o[2]:'')+'</b><button data-a="qcn" data-k="'+k+'" data-d="1">＋</button></span>'+(i===0?pin(it):'')+'</div>'}).join('')+'<div class="ob4 qx"><span class="m">'+qNd(c,q.id,'do',{noTodo:1})+'</span></div>';
    return '<div class="ob4 q2'+ck+'">'+bdg(it)+'<span class="m"><span class="qhd"><b class="qnm">'+esc(q.nm)+'</b>'+(q.lv>0?'<em class="qlvn" title="퀘스트 레벨">'+q.lv+'</em>':'')+rsSkipB1(q)+pin(it)+'</span>'+qnTag(c,q.id)+qNd(c,q.id,it.type,{pre:(it.type==='get'?''+(q.dg?' · 🏰 '+esc(q.dg)+(q.go||q.dgq?' 퀘스트':' 앞 퀘스트'):'')+(q.rpf?' · 🏅 '+esc(facNm(q.rpf,c))+(q.rpb?' 반복 반납'+(q.rpb>1?' ×'+q.rpb:''):' 평판 퀘스트'):'')+gqTag(c,q)+(PVE&&pk.k==='gear'&&(u=>u?' · 🎁 '+esc(u.it.nm):'')(qUpIt(c,q.id))||'')+fvTag(q)+preHint(c,q.id):it.type==='turn'?'반납'+(q.dgq?' · 🏰 '+esc(q.dg):'')+rpTag(c,q)+gqTag(c,q)+(PVE&&(u=>u?' · 🎁 '+esc(u.it.nm):'')(qUpIt(c,q.id))||'')+fvTag(q):esc(q.o?q.o.nm:'평판 올리기'))})+'</span></div>'}).join('');
  const sx=xpOf(s0);if(sx)h+='<div class="xpl">이 단계 경험치 <b>+'+sx.toLocaleString()+'</b></div>';
  {const nC=SQ.filter(x=>chk.has(x[1]+':'+x[0])).length;const all=nC===SQ.length;h+=(SQ.length>1?'<p class="stck">'+(nC?'<b>'+nC+'/'+SQ.length+'</b> 체크 · '+(all?'다 했어요를 누르면 다음 단계':'다 했어요 = 체크한 것만 · 나머지는 다시 나와요'):'번호를 누르면 하나씩 체크 · 📍 = 지도에서 하나씩')+'</p>':'')
   +'<div class="ft">'+rsBackBtn(c,'q bk')+'<button class="q" data-a="stmap" data-k="0">지도</button><button class="p'+(all&&nC?' all':'')+'" data-a="rsdone">'+(nC&&!all?'체크 '+nC+'개 · 다음 단계':'다 했어요 · 다음 단계')+'</button></div></div>'}
  const more=ui.rsall?ST.slice(1):ST.slice(1,5);
  if(PVE)h+='<!--Q:tools-->';const TC=recTimeCard(c,ST);h+=TC.h;h+='<button class="btn sm ghost full navgo" data-a="side" data-k="1">📱 옆 화면 모드 <small>게임하면서 폰 세워 두기 · 화면 안 꺼짐</small></button>';if(isPC()||FSA)h+='<button class="btn sm ghost full navgo" data-a="wfr">🧭 게임 화면에 이 단계 길 안내 띄우기 <small>애드온 /wfh 추천</small></button>';if(PVE)h+='<!--/Q:tools-->';const h0=h.length;
  h+=(PVE?'<!--Q:next-->':'')+'<div class="nxl3"><div class="hd"><b>다음 단계</b><small>'+(ST.length-1)+'개</small></div>'+more.map((s,i)=>((PVE||s.trv)&&(s.zone!==(i?more[i-1]:s0).zone||(s.trv&&trvMain(s.trv)!=='walk'))?'<div class="nxz"><b>'+esc(s.zone)+'</b>'+(s.trv?'<small class="trv">'+trvIco(trvMain(s.trv))+esc(trvTxt(s.trv,c))+'</small>':(t=>t?'<small>'+esc(t)+'</small>':'')(hopTip((i?more[i-1]:s0).zone,s.zone)))+'</div>':'')+'<div class="nxr3" data-st="'+(i+2)+'"><span class="n t-'+s.type+'">'+(i+2)+'</span><span class="m"><b>'+stLbl(s)+' · '+esc(s.place)+'</b><small>'+esc(s.items.map(it=>it.q.nm).filter((v,j,a)=>a.indexOf(v)===j).slice(0,3).join(' · '))+(s.items.length>3?' 외 '+(s.items.length-3):'')+(PVE?(s.items.map(it=>gqTag(c,it.q)).find(Boolean)||'')+(u=>u?' · 🎁 '+esc(u.it.nm):'')(stUp(c,s,pk.k==='gear')):'')+'</small>'+(PVE&&s.type==='do'?stProg(c,s):'')+'</span>'+(xpOf(s)?'<span class="xv">+'+xpOf(s).toLocaleString()+'</span>':'')+stNf(c,s)+'</div>').join('')
   +(ST.length>5?'<button class="btn ghost sm full" data-a="rsall">'+(ui.rsall?'접기':'모든 단계 보기 ('+(ST.length-1)+')')+'</button>':'')+'</div>'+(PVE?'<!--/Q:next-->':'')+(PVE?'<!--Q:chain-->'+chainTab(c,ST)+'<!--/Q:chain-->':'');
  /* 순서: 1단계 → 시간 계획·도구 → 다음 단계 → 던전 → 평판 → 막힌·모르는·건너뛴 퀘스트 */h+=(UI2?'<!--Q:more-->':'')+after+gqCard(c)+rprCard(c,RP)+afterB+(UI2?'<!--/Q:more-->':'');
  {const mk=(k,t)=>{const a='<div class="nxr3" data-st="'+(k+2)+'"';const p=h.indexOf(a,h0);if(p>0)h=h.slice(0,p)+t+h.slice(p)};
   if(TC.cut>=0)mk(TC.cut,'<div class="tcut">⏱ '+TC.mm(c.tbud)+'이면 여기까지</div>');
   if(TC.lvI>=0&&TC.lvI<ST.length-1)mk(TC.lvI,'<div class="tcut lv">⬆ 여기서 '+(c.lv+1)+'레벨 · 약 '+TC.mm(TC.cum[TC.lvI])+'</div>')}
  /* PC: 단계는 왼쪽, 지도는 오른쪽 */
  if(recMapOn(c)&&isPC()){const a=h.indexOf('<!--RM-->'),b=h.indexOf('<!--/RM-->');if(a>=0&&b>a){const mp=h.slice(a+9,b);h=h.slice(0,a)+'<div class="rec2"><div class="rec2l">'+h.slice(b+10)+'</div><div class="rec2r">'+mp+'</div></div>'}}
  return h}

/* ===== 🎒 지금 퀘스트창 (게임에서 불러온 목록) → 동선 · 목록 ===== */
function xyOf(t){const m=String(t||'').match(/(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/);return m?[+m[1],+m[2]]:null}
function logStops(c,ids){const St=[];const near=(a,b)=>a&&b&&Math.hypot(a[0]-b[0],a[1]-b[1])<6;
  const add=(type,zone,xy,place,q,need)=>{let s0=St.find(s=>s.zone===zone&&((xy&&near(s.xy,xy))||(!xy&&!s.xy&&s.place===place)));if(!s0){s0={type,zone,xy,place,items:[],need:new Set()};St.push(s0)}else{if(s0.type!==type)s0.type='mix';if(place&&!s0.place.split(' · ').includes(place))s0.place+=' · '+place}s0.items.push({q,type});if(need)s0.need.add(need);return s0};
  ids.forEach(id=>{const q=QDB.get(id);if(!q)return;const st=c.ql[id];const d=QD.get(id)||{};const R=q.r||[];const G=q.g||[];
    const rz=R[1]||q.z,rxy=xyOf(R[2]);
    if(st===2){add('turn',rz,rxy,R[0]||'반납',q)}
    else{const t=(d.t||[])[0];const qp=qPlace(q);const txy=t?xyOf(t[2]):null;const oxy=txy||(qp&&qp.xy);const oz=txy?q.z:(qp?qp.zone:q.z);const rep=/평판/.test(q.o||'');if(t&&t[1]||rep||qp&&!(d.t&&d.t.length)){const place=t&&t[1]?t[1]:qp?qp.nm:'평판 올리기 (켄타우로스 등 처치)';add('do',oz,oxy,place,q);add('turn',rz,rxy,R[0]||'반납',q,id)}else add('turn',rz,rxy,R[0]||'가는 곳',q)}});
  /* 가까운 곳부터, 반납은 할 일 끝난 뒤 */
  const byZ={};St.forEach(s=>(byZ[s.zone]=byZ[s.zone]||[]).push(s));
  const dist=(a,b)=>a&&b?Math.hypot(a[0]-b[0],a[1]-b[1]):999;
  return Object.entries(byZ).sort((a,b)=>b[1].length-a[1].length).map(([z,L])=>{const out=[];const doneQ=new Set();const left=L.slice();
    const readyItems=s=>s.items.filter(it=>it.type!=='turn'||!s.need.size||!it.q||!s.need.has(it.q.id)||doneQ.has(it.q.id));
    /* 시작: 지금 반납할 게 제일 많은 곳(보통 지금 있는 마을) */
    let cur=left.filter(s=>s.xy).sort((a,b)=>readyItems(b).filter(i=>i.type==='turn').length-readyItems(a).filter(i=>i.type==='turn').length)[0]||left[0];
    let guard=0;
    while(cur&&guard++<80){const R=readyItems(cur);const W=cur.items.filter(it=>!R.includes(it));
      if(R.length){out.push(Object.assign({},cur,{items:R,type:R.every(i=>i.type==='turn')?'turn':R.every(i=>i.type==='do')?'do':'mix'}));R.forEach(it=>{if(it.type==='do')doneQ.add(it.q.id)})}
      left.splice(left.indexOf(cur),1);
      if(W.length){const rest=Object.assign({},cur,{items:W,type:'turn',need:new Set(W.map(i=>i.q.id))});left.push(rest)}
      if(!left.length)break;
      const avail=left.filter(s=>readyItems(s).length);const pool=avail.length?avail:left;
      cur=pool.slice().sort((a,b)=>dist(cur.xy,a.xy)-dist(cur.xy,b.xy))[0]}
    return [z,out]})}
/* 퀘스트창 목록: 같은 연계끼리 붙여서 단계 순서대로 (연계 없는 건 레벨 순) */
function chInfo(id){let ch=null;try{ch=chainOf(id)}catch(e){}if(!ch||ch.length<2)return null;const r=ch.find(x=>x[6]===id)||ch.find(x=>x[5]);return {root:String(ch[0][6]||ch[0][1]),br:String((ch[1]||ch[0])[6]||''),step:r?r[0]:0,n:ch.length,first:ch[0][1]}}/* 같은 시작 퀘스트끼리, 그 안에서 갈래(둘째 단계)별로 */
function chSort(L){const k=q=>{const I=chInfo(q.id);return I?[String(I.root),I.step]:['~'+String(q.lv||0).padStart(2,'0')+q.id,0]};
  const lvOf={};L.forEach(q=>{const I=chInfo(q.id);const r=I?String(I.root):'x'+q.id;lvOf[r]=Math.min(lvOf[r]??99,q.lv||99)});
  return L.slice().sort((a,b)=>{const A=chInfo(a.id),B=chInfo(b.id);const ra=A?String(A.root):'x'+a.id,rb=B?String(B.root):'x'+b.id;if(ra===rb)return (A.br<B.br?-1:A.br>B.br?1:0)||(A.step-B.step);return (lvOf[ra]-lvOf[rb])||(ra<rb?-1:1)})}
function chRows(L,f){const S=chSort(L);return S.map((q,i)=>{let h=f(q);const A=i?chInfo(S[i-1].id):null,B=chInfo(q.id);if(A&&B&&A.root===B.root)h=h.replace('class="lg3r','class="lg3r lgcont');return h}).join('')}
/* 연계 퀘스트 표시: 🔗 연계 2/5 */
function chTag(id){let ch=null;try{ch=chainOf(id)}catch(e){}if(!ch||ch.length<2){const d=QD.get(id);ch=d&&d.ch&&d.ch.length>1?d.ch:null}if(!ch)return '';const r=ch.find(x=>x[6]===id)||ch.find(x=>x[5]);return '<i class="chtag">🔗 연계'+(r?' '+r[0]+'/'+ch.length:'')+'</i>'}
function logView(c){const ql=c.ql||{};const ids=Object.keys(ql).map(Number);
  if(!ids.length)return '<div class="card lgempty"><h3>🎒 지금 퀘스트창</h3><p class="note">게임 퀘스트창에 있는 퀘스트를 가져오면, 어디서 하고 어디서 반납하는지 <b>동선</b>으로 정리해 줘요.</p><button class="btn" data-a="imp">🧩 게임에서 불러오기</button></div>';
  if(!QDB){qdbLoad();return ldNote('qdb','퀘스트 자료를 불러오는 중…')}
  const rdy=ids.filter(id=>ql[id]===2).length;const known=ids.filter(id=>QDB.has(id));const unk=ids.length-known.length;const v=c.lgRoute?'route':'list';
  const QLMAX=40,free=QLMAX-ids.length;
  /* 다음에 들를 마을에서 받을 퀘스트 수 → 자리 모자라면 경고 */
  const S0=routeOf(c).find(S=>c.lv>=S.a&&c.lv<=S.b);let nextGet=0,nextHub='';/* 레벨업 단계(stHubs)의 첫 받는 곳 — 예전엔 마을 묶음 순서라 레벨업 1단계와 다른 곳을 가리켰음 */const HB=stHubs(c);const hb=HB&&HB.find(x=>x.g);if(HB){if(hb){nextGet=hb.g;nextHub=hb.place.replace(/ \(\d+, \d+\)$/,'')}}else if(S0){const H=nowPlan(c,S0).find(H=>H.get.some(x=>!x.done&&!x.prof&&x.q.min<=c.lv&&!ql[x.q.id]));if(H){nextGet=H.get.filter(x=>!x.done&&!x.prof&&x.q.min<=c.lv&&!ql[x.q.id]).length;nextHub=H.npc?H.npc+' 근처':H.n.replace(/ \(\d+, \d+\)$/,'')}}
  let h='<div class="lgh2 lg3h"><span class="big">'+ids.length+'<small>/'+QLMAX+'</small></span><span class="m"><b>지금 퀘스트창 <i class="lgfree'+(free<=5?' low':'')+'">'+(free>0?free+'칸 남음':'꽉 찼어요')+'</i></b><span class="lgbar"><i style="width:'+Math.min(100,ids.length/QLMAX*100)+'%"></i></span><small>반납 가능 '+rdy+' · 하는 중 '+(ids.length-rdy)+(c.imported?' · '+new Date(c.imported.t).toLocaleDateString('ko-KR')+' 불러옴':'')+'</small></span><button class="btn sm ghost" data-a="imp">다시 불러오기</button></div>';
  if(nextGet)h+='<p class="lgwarn'+(nextGet>free?' bad':'')+'">'+(nextGet>free?'⚠ ':'📥 ')+'다음 갈 곳 <b>'+esc(nextHub)+'</b>에서 받을 퀘스트 '+nextGet+'개 · '+(nextGet>free?'자리가 '+(nextGet-free)+'칸 모자라요. 아래 「정리해도 되는 퀘스트」를 먼저 버려 보세요':'자리는 충분해요')+'</p>';
  h+='<button class="swrow" data-a="lgv"><span class="sw'+(v==='route'?' on':'')+'"></span><b>동선으로 보기</b><small>하는 순서대로 정리</small></button>';
  const qline=(q,type)=>{const st=ql[q.id];return '<button class="lgq" data-a="qopen" data-k="'+q.id+'"><span class="lvq2">'+(q.lv||'?')+'</span><span class="m"><b class="qnb"><span class="qn">'+esc(q.n)+'</span>'+chTag(q.id)+'</b>'+(type?'<small>'+(type==='turn'?'반납'+(st===2?'':' (할 일 끝난 뒤)'):'할 일: '+esc(((QD.get(q.id)||{}).t||[]).map(t=>t[1]).filter(Boolean).slice(0,2).join(' · ')||String(q.o||'').slice(0,40)))+'</small>':'')+'</span>'+(st===2?'<em class="rdy">반납 가능</em>':'')+'</button>'};
  if(v==='route'){
    logStops(c,known).forEach(([z,L])=>{h+='<div class="lgz"><b>'+esc(z)+'</b><small>'+L.length+'곳</small></div><div class="lgr2">'+L.map((s,i)=>'<div class="lgs t-'+s.type+'"><span class="n">'+(i+1)+'</span><div class="b"><div class="h"><span class="k">'+(s.type==='turn'?'반납':s.type==='do'?'하기':'하기·반납')+'</span><b>'+esc(s.place)+'</b><small>'+(s.xy?s.xy[0].toFixed(0)+', '+s.xy[1].toFixed(0):'')+'</small>'+(s.items[0]?'<button class="mp" data-a="mmgo" data-k="'+s.items[0].q.id+'">지도</button>':'')+'</div>'+s.items.map(it=>qline(it.q,it.type)).join('')+'</div></div>').join('')+'</div>'})}
  else{const L=c.lv;const DQ={};DGS.forEach(d=>d.q.forEach(x=>{DQ[x.id]=d}));
    const why=q=>{const d=(q.lv||L)-L;if(d<=-8)return ['old','경험치 거의 없음 ('+q.lv+')'];if(d>=5)return ['hard',d+'레벨 높음 · 나중에'];return null};
    const row=(q,extra,rm)=>{const st=ql[q.id];const d0=QD.get(q.id)||{};const tk=tasksOf(d0,q.o||d0.obj||'').map(t=>t.nm).filter(Boolean).slice(0,2).join(' · ')||objClause(q.o||'');const talk=/반납하는 NPC와 이야기하면 끝나요/.test(tk);
      const r=q.r||[];return '<div class="lg3r'+(st===2?' rdy':'')+'"><button class="lg3m" data-a="qopen" data-k="'+q.id+'"><span class="lvq2 '+lvCls(q.lv||L,L)+'">'+(q.lv||'?')+'</span><span class="m"><b class="qnb"><span class="qn">'+esc(q.n)+'</span>'+chTag(q.id)+'</b><small>'+(st===2||talk?(talk&&st!==2?'대화만 하면 끝 → ':'반납 → ')+esc(r[0]||'?'):'할 일: '+esc(tk))+'</small></span>'+qpHtml(c,q.id)+(extra||'')+'</button><span class="lg3a"><button class="ib" data-a="mmgo" data-k="'+q.id+'" title="지도">📍</button>'+(rm?'<button class="ib rm" data-a="qlrm" data-k="'+q.id+'" title="게임에서 포기했어요">🗑</button>':'<button class="ib ok" data-a="qldone" data-k="'+q.id+'" title="끝냈어요">✓</button>')+'</span></div>'};
    const Q=known.map(id=>QDB.get(id));const used=new Set();const cur=S0?S0.z.split(' · '):[];
    /* 1) 반납하러 가기: 반납할 곳(지역·NPC)별로 */
    const R=Q.filter(q=>ql[q.id]===2);if(R.length){const G={};R.forEach(q=>{const r=q.r||[];const k=(r[1]||q.z);(G[k]=G[k]||[]).push(q);used.add(q.id)});
      h+='<div class="lg3s"><h4>🔔 반납하러 가기 <small>'+R.length+'개 · 한 번에 들르면 좋은 곳끼리</small></h4>'+'<div class="lg3gs">'+Object.entries(G).sort((a,b)=>(cur.includes(b[0])-cur.includes(a[0]))||b[1].length-a[1].length).map(([z,L2])=>'<div class="lg3g"><div class="lg3gh"><b>'+esc(z)+'</b>'+(cur.includes(z)?'<i class="here">지금 구간</i>':'')+'<em>'+L2.length+'개</em></div><div class="lg3l">'+chRows(L2,q=>row(q))+'</div></div>').join('')+'</div></div>'}
    /* 2) 정리해도 되는 퀘스트 (회색 = 경험치 거의 없음 / 너무 높음) */
    const X=Q.filter(q=>!used.has(q.id)&&why(q));X.forEach(q=>used.add(q.id));
    /* 자리가 모자라면: 동선에서 먼 곳 · 경험치 적은 퀘스트도 후보로 (던전 퀘스트 제외) */
    const XW={};if(free<=8){const nxt=new Set(routeOf(c).filter(S=>S.b>=L&&S.a<=L+4).flatMap(S=>S.z.split(' · ')).map(zn));const cc=cur.length?CONT[cur[0]]:null;
      const xs=Q.filter(q=>!used.has(q.id)&&!DQ[q.id]&&ql[q.id]!==2).map(q=>{const z=zn(q.z);const far=!nxt.has(z);const other=cc&&CONT[z]&&CONT[z]!==cc;const x=qxpAt(q,L);return {q,far,other,x}});
      const med=xs.map(o=>o.x).filter(Boolean).sort((a,b)=>a-b)[Math.floor(xs.length/2)]||0;
      xs.filter(o=>o.far||(med&&o.x&&o.x<med*.5)).sort((a,b)=>(b.other-a.other)||(b.far-a.far)||(a.x-b.x)).slice(0,Math.max(3,10-free)).forEach(o=>{XW[o.q.id]=o.other?['far','다른 대륙 ('+zn(o.q.z)+')']:o.far?['far','동선에서 먼 곳 ('+zn(o.q.z)+')']:['old','경험치 적음'+(o.x?' (+'+o.x.toLocaleString()+')':'')];X.push(o.q);used.add(o.q.id)})}
    /* 3) 던전 퀘스트 */
    const D=Q.filter(q=>!used.has(q.id)&&DQ[q.id]);D.forEach(q=>used.add(q.id));
    /* 4) 하는 중: 지역별 */
    const W=Q.filter(q=>!used.has(q.id));const byZ={};/* 할 일 하는 지역 기준 (받은 지역과 다르면 몹 있는 곳) */const doZ=q=>{const o=obPlaces(q).find(o=>!o.dg);return zn(o?o.zone:q.z)};W.forEach(q=>{const z=doZ(q);(byZ[z]=byZ[z]||[]).push(q)});
    if(W.length)h+='<div class="lg3s"><h4>⚔️ 하는 중 <small>'+W.length+'개 · 지역별</small></h4><div class="lg3gs">'+Object.entries(byZ).sort((a,b)=>(cur.includes(b[0])-cur.includes(a[0]))||b[1].length-a[1].length).map(([z,L2])=>'<div class="lg3g"><div class="lg3gh"><b>'+esc(z)+'</b>'+(cur.includes(z)?'<i class="here">지금 구간</i>':'')+'<em>'+L2.length+'개</em></div><div class="lg3l">'+chRows(L2,q=>row(q))+'</div></div>').join('')+'</div></div>';
    /* 던전마다 아직 안 받은 퀘스트도 아래에: 퀘스트창에 있는 던전 + 지금 레벨 던전(받을 게 남은 곳). 받으러 갈 곳 먼저, 던전 안에서 받는 건 뒤로 */
    {const G={};D.forEach(q=>{const d=DQ[q.id];(G[d.slug]=G[d.slug]||{d,L:[]}).L.push(q)});
      /* 같은 던전의 앞 퀘스트를 먼저 해야 하는 연계 다음 단계는 숨김(앞 단계를 끝내면 나옴) · 5레벨 넘게 높은 건 숨김 */
      const todo=d=>{const ids=new Set(dqOf(c,d).map(q=>+q.id));const A=dqOf(c,d).filter(q=>!dqIsDone(c,q)&&!ql[q.id]&&!qGone(c,q.id)).map(q=>{const X=QDB.get(q.id);const m2=X&&!X.mEst?X.m||0:0;const inside=dqIn(q)||/아이템/.test(q.start||'')||!q.start;
        const af=dqAft(c,d,q);return {q,X,inside:inside||!!af,af,mEff:Math.max(q.min||0,m2),pf:preFirst(c,q.id)}}).filter(o=>o.mEff<=L+5);const T=A.filter(o=>!(o.pf&&ids.has(+o.pf.id))).sort((a,b)=>(a.inside-b.inside)||((a.mEff>L||!!a.pf)-(b.mEff>L||!!b.pf))||(a.q.lv-b.q.lv));T.hid=A.length-T.length;return T};
      /* 퀘스트창에 없는 던전은 지금 레벨에 가장 맞는 2곳만 */
      dgNow(L).filter(d=>!G[d.slug]&&todo(d).length).sort((a,b)=>Math.abs((a.fit||a.lo)-L)-Math.abs((b.fit||b.lo)-L)).slice(0,2).forEach(d=>{G[d.slug]={d,L:[],more:1}});
      const stTxt=q=>{let t=startTxt(q.start);const o=QD.get(q.id);if(o&&o.g&&latin(o.g[0])){const k=npcKo(o,'g');if(k&&!latin(k))t=t.split(o.g[0]).join(k)}return t};
      const trow=({q,X,inside,af,mEff,pf})=>{const lock=mEff>L;const good=q.rw.some(id=>{const it=IT.get(id);return it&&usable(it,c)&&((bestSlot(it,c)||{}).g||0)>.01});
        return '<div class="lg3r lgtodo'+(lock||pf?' lock':'')+'"><button class="lg3m" data-a="'+(X?'qopen':'dgo')+'" data-k="'+(X?q.id:DQ[q.id].slug)+'"><span class="lvq2 '+lvCls(q.lv||L,L)+'">'+(q.lv||'?')+'</span><span class="m"><b class="qnb"><span class="qn">'+esc(q.nm)+'</span>'+(X?chTag(q.id):'')+'</b><small>'+esc(stTxt(q))+'</small>'+(af&&!dqIsDone(c,af)?'<small class="lgpre">「'+esc(af.nm)+'」 퀘스트를 던전에서 끝내고 반납한 뒤 받아요</small>':pf?'<small class="lgpre">먼저 「'+esc(pf.n)+'」 끝내야 받아요</small>':lock?'<small class="lgpre hard">'+mEff+'레벨부터 받아요</small>':'')+'</span>'
          +(good?'<span class="qstar" title="나한테 좋은 장비 보상">⭐</span>':'')+'</button>'
          +'<span class="lg3a">'+((!inside||af)&&X?'<button class="ib" data-a="mmgo" data-k="'+q.id+'" title="받는 곳 지도">📍</button>':'')+'</span></div>'};
      const V=Object.values(G).map(o=>Object.assign(o,{T:todo(o.d)})).filter(o=>o.L.length||o.T.length);const nT=V.reduce((a,o)=>a+o.T.length,0);
      if(V.length)h+='<div class="lg3s"><h4>🏰 던전 퀘스트 <small>'+(D.length?'받은 것 '+D.length+'개 · ':'')+(nT?'안 받은 것 '+nT+'개 · ':'')+'던전 갈 때 한꺼번에</small></h4><div class="lg3gs">'+V.map(({d,L:L2,T,more})=>'<div class="lg3g"><div class="lg3gh"><b>'+esc(d.ko)+'</b><small>'+d.lo+'–'+d.hi+'</small>'+(more?'<i class="here">지금 레벨</i>':'')+'<button class="btn sm ghost" data-a="dgo" data-k="'+d.slug+'">던전 공략 ›</button></div><div class="lg3l">'+chRows(L2,q=>row(q))
        +(T.length?'<p class="lgtodoh">📥 아직 안 받은 퀘스트 '+(T.length+(T.hid||0))+'개'+(n=>n?' · 그중 '+n+'개는 던전 가기 전에 받아 두세요':'')(dgState(c,d).Q.filter(q=>dqPick(c,d,q)).length)/* 던전 위 띠와 같은 수 */+(T.hid?' (연계 다음 단계 '+T.hid+'개는 앞 단계를 끝내면 보여요)':'')+'</p>'+T.slice(0,4).map(trow).join('')+(T.length>4?'<details class="lgmore"><summary>나머지 '+(T.length-4)+'개 더 보기</summary><div class="lg3l">'+T.slice(4).map(trow).join('')+'</div></details>':''):'')+'</div></div>').join('')+'</div></div>'}
    if(X.length)h+='<div class="lg3s lg3x"><h4>🗑️ 정리해도 되는 퀘스트 <small>'+X.length+'개 · 자리가 모자랄 때 게임에서 먼저 포기</small></h4><div class="lg3l">'+X.map(q=>{const w=why(q)||XW[q.id];return row(q,'<span class="lgwhy '+w[0]+'">'+w[1]+'</span>',1)}).join('')+'</div><p class="note">앱에서 지워도 게임 퀘스트창은 그대로예요. 게임에서 포기한 뒤 🗑 를 누르면 앱에서도 빠져요 (끝낸 걸로 치지 않아요).</p></div>'}
  if(unk)h+='<p class="note">앱 자료에 없는 퀘스트 '+unk+'개는 빼고 보여 줘요.</p>';
  return h}
/* 미리보기(preview/) 퀘스트 창: 위는 여정 줄 + 지금 할 일, 아래는 탭(다음 단계 · 마을별 · 장비 보상 · 도구) — 정보는 그대로, 한 번에 한 묶음만 펼쳐 스크롤을 줄임 */
function qcut(s,k){const a=s.indexOf('<!--Q:'+k+'-->'),e='<!--/Q:'+k+'-->',b=s.indexOf(e);if(a<0||b<a)return [s,''];return [s.slice(0,a)+s.slice(b+e.length),s.slice(a+k.length+9,b)]}
function qwin(c,A,B){const [a0,tools]=qcut(A,'tools'),[a1,chain]=qcut(a0,'chain'),[a2,next]=qcut(a1,'next'),[b1,town]=qcut(B,'town'),[b2,gear]=qcut(b1,'gear'),[b3,help]=qcut(b2,'help');
  const nN=Math.max(0,(ui._st||[]).length-1),gN=(gear.match(/(\d+)칸<\/small>/)||[])[1]||'';
  const T=[['next','다음 단계',nN?nN+'개':'',next],['chain','연계',ui._chN?ui._chN+'개':'',chain],['town','마을별',ui._qtown||'',town],['gear','장비 보상',gN?gN+'칸':'',gear],['tool','도구','',tools+help]].filter(t=>t[3]);
  if(UI2){/* 시안: 탭 3개 — 다음 · 연계 · 더보기(던전·평판·막힌 퀘스트 / 마을별 / 장비 보상 / 도구를 접어서) */const [a3,more]=qcut(a2,'more');const sec=(k,t,b)=>b&&b.replace(/<!--.*?-->/g,'').trim()?'<details class="mrs"'+(ui['mr_'+k]?' open':'')+' data-tg="mr_'+k+'"><summary>'+t+'</summary>'+b+'</details>':'';
    const M=sec('dg','🏰 던전 · 🏅 평판 · 🔒 막힌 퀘스트',more)+sec('town','🏘 마을별'+(ui._qtown?' <small>'+esc(ui._qtown)+'</small>':''),town)+sec('gear','🎁 장비 보상'+(gN?' <small>'+gN+'칸</small>':''),gear)+sec('tool','🧰 도구 · 시간 계획',tools+help);
    const T2=[['next','다음',nN?nN+'개':'',next],['chain','연계',ui._chN?ui._chN+'개':'',chain],['more','더보기','',M]].filter(t=>t[3]);const k2=T2.some(t=>t[0]===ui.qtab)?ui.qtab:(T2[0]||[])[0];
    return '<div class="qwin">'+a3+(T2.length?'<div class="qwt t3" role="tablist">'+T2.map(t=>'<button role="tab" aria-selected="'+(t[0]===k2)+'" class="'+(t[0]===k2?'on':'')+'" data-a="qtab" data-k="'+t[0]+'"><b>'+t[1]+'</b><small>'+esc(t[2]||' ')+'</small></button>').join('')+'</div><div class="qwp qwp-'+k2+'" role="tabpanel">'+(T2.find(t=>t[0]===k2)||[])[3]+'</div>':'')+'</div>'+b3}
  const k=T.some(t=>t[0]===ui.qtab)?ui.qtab:(T[0]||[])[0];
  return '<div class="qwin">'+a2+(T.length?'<div class="qwt" role="tablist">'+T.map(t=>'<button role="tab" aria-selected="'+(t[0]===k)+'" class="'+(t[0]===k?'on':'')+'" data-a="qtab" data-k="'+t[0]+'"><b>'+t[1]+'</b><small>'+esc(t[2]||' ')+'</small></button>').join('')+'</div><div class="qwp qwp-'+k+'" role="tabpanel">'+(T.find(t=>t[0]===k)||[])[3]+'</div>':'')+'</div>'+b3}
function quest(c){const L=c.lv;if(ui.qmode==='route')ui.qmode='rec';const qm=ui.qmode||'rec';const q0=(ui.qsrch||'').trim();
  let h='<div class="wrap"><div class="qsearch"><span>'+qico('quest')+'</span><input class="inp" placeholder="퀘스트·장비·던전·NPC·지역 이름으로 찾기" value="'+esc(ui.qsrch||'')+'" data-c="qsrch">'+(q0?'<button class="x2" data-a="qsclr">✕</button>':'')+'</div>';
  h+='<div id="qsres">'+(q0?qSearchHtml(c,q0):'')+'</div><div id="qbody"'+(q0?' hidden':'')+'>';
  h+='<div class="chips seg">'+[['rec','레벨업','img/qget.png'],['log','퀘스트창'+(c.ql&&Object.keys(c.ql).length?' '+Object.keys(c.ql).length:''),'img/qturn.png'],['atlas','지도','inv_misc_map_01'],['map','지역 목록','inv_misc_map02']].map(m=>'<button class="chip'+(qm===m[0]?' on':'')+'" data-a="qmode" data-k="'+m[0]+'">'+gic(m[2])+m[1]+'</button>').join('')+'</div>';
  const end='</div></div>';
  if(qm==='rec')return h+(PVE?qwin(c,recView(c),routeView(c,1)):recView(c)+routeView(c,1))+end;
  if(qm==='log')return h+logView(c)+end;
  if(qm==='map')return h+mapView(c)+end;
    if(qm==='atlas')return h+(mapSt(c)==='game'?gameView(c):amView(c))+end;
  ui.qmode='map';return h+mapView(c)+end}
/* 펼치는 퀘스트 한 줄: 접혀 있을 땐 [레벨] 이름만, 누르면 할 일·위치·연계·보상 */
/* 받는 곳 한 줄: NPC · 지역 좌표 (미리보기 던전 퀘스트 줄) */
function gvLine(id){const d=QD.get(id)||{};const X=QDB&&QDB.get(id);const g=d.g&&d.g[0]?d.g:(X&&X.g);if(!g||!g[0])return '';const xy=xyOf(g[2]);let nm=g[0];if(latin(nm)&&d.g){const k=npcKo(d,'g');if(k&&!latin(k))nm=k}return nm+(g[1]?' · '+g[1]:'')+(xy?' '+xy[0].toFixed(0)+', '+xy[1].toFixed(0):'')}
function qFold(o){const open=ui.qopen===o.key;
  return '<details class="qf'+(o.lite?' lite':'')+(o.done?' done':'')+(o.lock?' lock':'')+'"'+(open?' open':'')+' data-k="'+esc(o.key)+'"><summary><span class="qi'+(o.qd?' qck':'')+'"'+(o.qd?' data-qd="'+o.qd+'" title="눌러서 끝냄 표시"':'')+'>'+(o.done?'✓':QMK.g)+'</span><span class="qn">'+(o.lite?'<span class="t1">'+esc(o.nm)+'</span>'+(o.sub?'<span class="t2">'+esc(o.sub)+'</span>':''):'['+o.lv+'] '+esc(o.nm)+(o.sub2?'<span class="t2 gv'+(o.fs?' fs':'')+'">'+esc(o.sub2)+'</span>':'')+(o.sub3?'<span class="t2 shr'+(/안 돼요/.test(o.sub3)?' no':'')+'">'+esc(o.sub3)+'</span>':''))+'</span>'+(o.lite?'<span class="qlv '+lvCls(o.lv,(me()||{}).lv||1)+'">'+o.lv+'</span>':'')
   +(o.side?'<span class="qs">'+o.side+'</span>':'')+'<span class="chev">⌄</span></summary>'+o.body+'</details>'}
function dqCard(c,d,open){const done=dqOf(c,d).filter(q=>dqIsDone(c,q)).length;
  return '<details class="card"'+(open?' open':'')+'><summary style="cursor:pointer;list-style:none"><div class="hd"><h3 style="margin:0">'+esc(d.ko)+'</h3><span class="mute" style="font-size:12px">'+done+'/'+dqOf(c,d).length+' · 권장 '+d.lo+'–'+d.hi+'</span></div></summary>'+dqList(c,d)+'<button class="more" data-a="dgo" data-k="'+d.slug+'">던전 보스·드랍 보기 ›</button></details>'}
/* 던전 퀘스트를 받으려면 먼저 해야 하는 연계 */
/* c가 있으면 그 직업·종족이 받을 수 있는 단계만(발타라크 아뮬렛처럼 연계 자료가 한 직업 길로만 이어진 것) */
function preChain(id,c){if(c)return preChain(id).filter(i=>{const P=QDB&&QDB.get(i);return P&&qdbOk(c,P)});const ch=chainOf(id);if(ch){const i=ch.findIndex(r=>r[6]===id);if(i>0)return ch.slice(0,i).map(r=>r[6]).filter(i=>QDB&&QDB.get(i))}const out=[];let x=id,k=0;while(QPAR[x]!=null&&k++<30){x=QPAR[x];out.unshift(x)}
  if(!out.length){const X=QDB&&QDB.get(id);const p=X&&((X.pre&&X.pre.length===1&&X.pre[0])||(X.pre1&&X.pre1.length===1&&X.pre1[0]));if(p){out.push(p);let y=p,j=0;while(QPAR[y]!=null&&j++<30){y=QPAR[y];out.unshift(y)}}}
  return out.filter(i=>QDB&&QDB.get(i))}
function preChainBox(c,id){const P=preChain(id,c);if(!P.length)return '';const left=P.filter(i=>!mqDone(c,QDB.get(i)));
  return '<div class="pchainbox'+(left.length?'':' ok')+'"><b>'+(left.length?'⚠️ 앞 연계 '+P.length+'개를 먼저 끝내야 받을 수 있어요':'✓ 앞 연계 다 끝냈어요')+'</b>'
   +P.map((i,n)=>{const x=QDB.get(i);const dn=mqDone(c,x);return '<button class="pcb'+(dn?' done':'')+'" data-a="qopen" data-k="'+i+'"><span class="n">'+(dn?'✓':n+1)+'</span><span class="t"><b>['+(x.lv||'?')+'] '+esc(x.n)+'</b><span>'+esc(x.z||'')+(x.g&&x.g[0]?' · '+esc(x.g[0]):'')+'</span></span><span class="cv">›</span></button>'}).join('')+'</div>'}
/* 던전 끝나고 이어서: 밖에서 받는데 앞 단계가 이 던전 안에서 하는 퀘스트(q.ind, build.py _dq_inside)면 첫 판 전엔 못 받음
   (가라앉은 도시 「그물처럼 엉킨 마법」 ← 「가라앉은 도시의 마법」 반납 뒤 · 놈리건 「유일한 치료법」 ← 「폐기물 수집」 반납 뒤). 돌려주는 값 = 가장 가까운 던전 안 앞 단계 */
/* 던전 안에서 시작: 「던전 안」만이 아니라 던전 안에서 줍는 물건(「· 2층」「· 3·4층 일부 구역」「· 던전 곳곳」)도 — 예전엔 이것들이 「던전 가기 전에 받기」에 섞였음 */
function dqIn(q){return q.sin==='i'||/던전 안|던전 곳곳|\d층/.test(q.start||'')}
/* 앞 단계 전부(가까운 것부터): 연계 줄(preChain) + 퀘스트 자료 pre·pre1(「이 중 하나」 갈래 — 발타라크 아뮬렛처럼 연계 줄이 안 잡히는 것) */
function dqAnc(id){const seen=new Set([id]),out=[];const pc=preChain(id).slice().reverse();let Qd=[];const X=QDB&&QDB.get(id);if(X)Qd=[...(X.pre||[]),...(X.pre1||[])];
  const push=i=>{i=+i;if(!seen.has(i)){seen.add(i);out.push(i);return true}return false};pc.forEach(push);let fr=Qd.filter(push);
  for(let k=0;k<10&&fr.length;k++){const nx=[];fr.forEach(i=>{const Y=QDB&&QDB.get(i);if(Y)[...(Y.pre||[]),...(Y.pre1||[])].forEach(j=>{if(push(j))nx.push(+j)})});fr=nx}return out}
/* c가 있으면 그 직업이 받는 퀘스트만 앞 단계로 봄(다른 직업용 왼쪽 조각을 앞 단계로 잡던 것) */
function dqAfter(d,q,c){if(!q.start||dqIn(q))return null;const by=new Map((c?dqOf(c,d):d.q).map(z=>[+z.id,z]));return [...(q.xpre||[]),...dqAnc(+q.id)].map(i=>by.get(i)).find(z=>z&&z.ind&&+z.id!==+q.id)||null}
/* 앞 단계(던전 안 퀘스트)를 이미 끝냈나 — 「이 중 하나만」 짝을 다른 던전에서 끝낸 것도 인정(발타라크 왼쪽 조각을 검은바위 첨탑에서 했으면 스칼로맨스 오른쪽 조각도 받을 수 있음) */
function dqAfDone(c,af){if(!af||dqIsDone(c,af))return true;const X=QDB&&QDB.get(+af.id);return !!(X&&X.ex&&X.ex.some(i=>{const Y=QDB.get(i);return Y&&mqDone(c,Y)}))}
/* 「던전 끝나고 이어서」 칸: 앞 단계를 아직 안 끝냈을 때만 — 끝냈으면 다음 판 「던전 가기 전에 받기」로 (예전엔 끝낸 뒤에도 「첫 판 전에는 못 받아요」로 남았음) */
function dqAft(c,d,q){const af=dqAfter(d,q,c);return af&&!dqAfDone(c,af)?af:null}
/* 지금 밖에서 미리 받아 갈 수 있나 — 던전 위 띠·퀘스트 탭 머리·레벨업 화면·퀘스트창 할 일이 모두 이 기준.
   (끝냄·퀘스트창에 있음·안에서 받음·더는 못 받음(「이 중 하나만」 짝을 함·길잡이)·레벨 모자람·던전 끝나고 받는 것은 빼고) — 예전엔 화면마다 기준이 달라 같은 던전이 5개·6개로 달리 보였음 */
function dqPick(c,d,q){if(dqIsDone(c,q)||(c.ql||{})[q.id]||!q.start||dqIn(q)||qGone(c,+q.id))return false;const X=QDB&&QDB.get(+q.id);if(Math.max(q.min||0,X&&!X.mEst?X.m||0:0)>c.lv)return false;return !dqAft(c,d,q)}
/* 「이 중 하나만」(퀘스트 자료 ex) 다른 던전에 있는 것 — 발타라크 아뮬렛 왼쪽·오른쪽 조각은 네 던전 중 한 곳만 */
function dqExOther(d,q,c){const X=QDB&&QDB.get(+q.id);if(!X||!X.ex||!X.ex.length)return [];const M={};DGS.forEach(z=>(c?dqOf(c,z):z.q).forEach(y=>{M[+y.id]=z}));return [...new Set(X.ex.map(i=>M[+i]).filter(z=>z&&z.slug!==d.slug).map(z=>z.ko))]}
/* 「전사는」·「도적은」: 직업 이름 + 은/는 */
function clsWa(c){const n=(CINFO[c.cls]||[''])[0];if(!n)return '내 직업은';const k=n.charCodeAt(n.length-1)-0xAC00;return n+(k>=0&&k<11172&&k%28?'은':'는')}
/* 반납하는 곳이 이 던전 안인 퀘스트(퀘스트 자료 r[1] = 던전 이름) — 나오기 전에 끝내야 함 */
function dqRetIn(q,d){const o=QDB&&QDB.get(+q.id);return !!(o&&o.r&&d&&o.r[1]===d.ko)}
/* 「던전 가기 전에 받기」를 받는 곳(지역)별로 묶고 직업 퀘스트는 맨 아래 따로 (사용자 2026-11-29: 직업퀘·일반퀘가 받는 곳 상관없이 레벨 순서도 없이 섞여 있었음)
   지역 = 퀘스트 주는 NPC가 있는 곳(gvLine과 같은 자료). 퀘스트 많은 지역부터, 같으면 낮은 레벨부터 · 지역 안에선 같은 NPC끼리 */
/* 연계 퀘스트는 「처음 할 단계」부터 (사용자 2026-11-29: 연퀘 첫 퀘스트를 먼저 보여 줘 — 던전 들어가는 거)
   퀘스트 자료의 바로 앞 단계(preFirst)는 연계 끝 바로 앞이라 「아탈학카르 신전으로」가 「먼저 랩소디의 이야기」(7단계 중 6번째)로 보였음.
   돌려주는 값: 아직 안 끝낸 가장 앞 단계 {x, n(몇 번째), of(전체 단계), lg(퀘스트창 1·2)} · 연계 줄이 없으면 바로 앞 단계 */
function dqFirstStep(c,id){const P=preChain(id,c);for(let i=0;i<P.length;i++){const X=QDB.get(P[i]);if(X&&!mqDone(c,X))return {x:X,n:i+1,of:P.length+1,lg:(c.ql||{})[P[i]]||0}}const f=preFirst(c,id);return f?{x:f,n:0,of:0,lg:(c.ql||{})[f.id]||0}:null}
function dqFsTxt(fs){return '먼저 '+(fs.n?fs.n+'/'+fs.of+' ':'')+'「'+fs.x.n+'」'+(fs.lg===2?' 🔔':fs.lg?' 🎒':'')}
function dqZoneOf(q,fid){if(fid){const X=QDB&&QDB.get(+fid);const d=QD.get(+fid)||{};const g=d.g&&d.g[0]?d.g:(X&&X.g);if(g&&g[1]){let n=g[0];if(n&&latin(n)&&d.g){const k=npcKo(d,'g');if(k&&!latin(k))n=k}return {z:g[1],n:n||''}}}
  const d=QD.get(+q.id)||{};const X=QDB&&QDB.get(+q.id);const g=d.g&&d.g[0]?d.g:(X&&X.g);let z=g&&g[1],n=g&&g[0];
  if(!z){const m=(q.start||'').match(/^(.+?) · (.+?)(?: [\d.]+, [\d.]+)?$/);if(m){n=n||m[1];z=m[2]}}if(n&&latin(n)&&d.g){const k=npcKo(d,'g');if(k&&!latin(k))n=k}/* NPC 없이 물건 이름만(검은바위 첨탑 「블랙핸드의 명령서」): 물건으로 시작 */if(!z&&q.start&&!/ · /.test(q.start))return {z:'물건을 주워서 시작',n:q.start};return {z:z||'그 밖',n:n||''}}
function dqZones(c,qs,row){if(!qs.length)return '';const cq=qs.filter(q=>q.cls),gq=qs.filter(q=>!q.cls);const M=new Map();
  /* 아직 못 받는 연계 끝 퀘스트는 처음 할 단계를 받는 곳으로 묶음 — 거기부터 가야 해서 */const zq=q=>{const fs=!dqIsDone(c,q)&&!(c.ql||{})[q.id]?dqFirstStep(c,+q.id):null;return dqZoneOf(q,fs&&fs.x.id)};
  gq.forEach(q=>{const o=zq(q);if(!M.has(o.z))M.set(o.z,[]);M.get(o.z).push([q,o.n])});
  const nlv=a=>{const L={};a.forEach(([q,n])=>{L[n]=Math.min(L[n]??99,q.lv||0)});return L};
  const srt=a=>{const L=nlv(a);return a.sort((x,y)=>(L[x[1]]-L[y[1]])||x[1].localeCompare(y[1])||((x[0].lv||0)-(y[0].lv||0)))};
  const G=[...M.entries()].map(([z,a])=>[z,srt(a)]).sort((x,y)=>(y[1].length-x[1].length)||(Math.min(...x[1].map(r=>r[0].lv||0))-Math.min(...y[1].map(r=>r[0].lv||0))));
  const hd=(t,n,cl,sub)=>'<div class="dqz'+(cl?' '+cl:'')+'"><b>'+esc(t)+'</b><small>'+n+'개'+(sub?' · '+esc(sub):'')+'</small></div>';
  return G.map(([z,a])=>hd(z,a.length,'',[...new Set(a.map(r=>r[1]).filter(Boolean))].join(', '))+a.map(r=>row(r[0])).join('')).join('')
   +(cq.length?hd(((CINFO[c.cls]||[''])[0]||'내')+' 직업 퀘스트',cq.length,'cls',[...new Set(cq.map(q=>zq(q).z))].join(', '))+cq.slice().sort((x,y)=>(x.lv||0)-(y.lv||0)).map(row).join(''):'')}
function dqList(c,d,flat){const L=c.lv;const dq=c.dq||{};
  const outQ0=dqOf(c,d).filter(q=>!dqIn(q)&&q.start),inQ=dqOf(c,d).filter(q=>dqIn(q)||!q.start);
  const AFT=new Map(outQ0.map(q=>[q,dqAft(c,d,q)]).filter(x=>x[1]));const outQ=outQ0.filter(q=>!AFT.has(q)),aftQ=outQ0.filter(q=>AFT.has(q));
  const nxtOf=q=>aftQ.filter(f=>+AFT.get(f).id===+q.id);
  const row=q=>{const dn=dqIsDone(c,q);const QX=QDB&&QDB.get(+q.id);const m2=QX&&!QX.mEst?QX.m||0:0;const mEff=Math.max(q.min||0,m2);const mDif=m2&&q.min&&m2!==q.min;const lock=mEff>L;const pf=dn||(c.ql||{})[q.id]?null:dqFirstStep(c,+q.id);const lg=dn?0:((c.ql||{})[q.id]||0);const rw=q.rw.map(id=>IT.get(id)).filter(Boolean);
    const pc=preChain(q.id,c),pcl=pc.filter(i=>!mqDone(c,QDB.get(i))).length;
    const af=AFT.get(q),nx=dn?[]:nxtOf(q);
    const exo=dqExOther(d,q,c);const sk=!dn&&QX&&skOut(c,QX)&&!exOut(c,Object.assign({},QX,{sk:null}));const gone=!dn&&!lg&&!sk&&qGone(c,+q.id);const goneBc=gone&&QX&&QX.bc&&((c.ql||{})[QX.bc]||(QDB.get(QX.bc)&&mqDone(c,QDB.get(QX.bc))));/* 직업마다 다른 던전(발타라크 아뮬렛): 내 직업 것만 남았을 때 */const exCls=!exo.length&&q.cls&&dqExOther(d,q).length;
    /* 직업 퀘스트는 줄 오른쪽 「○○ 직업」 표(qcls) — 가라앉은 사원 여덟 직업 퀘스트는 자료에 직업이 비어 표가 안 붙고 다 보였음(build.py가 QuestieDB로 채움) */
    const shT=PVE&&QX?(QX.ns?'<span class="tag nsh">🚫 공유 안 돼요</span>':QX.pa?'<span class="tag gd">👥 파티 같이 받기</span>':QX.sh?'<span class="tag gd">🤝 공유 돼요</span>':''):'';
    const tags=shT+(exCls?'<span class="tag aft">직업마다 가는 던전이 달라요 · '+esc(clsWa(c))+' 여기서 해요</span>':'')+(sk?'<span class="tag">'+esc(SKILL_KO[QX.sk[0]]||'전문기술')+' '+QX.sk[1]+' 필요</span>':'')+(gone?'<span class="tag aft">'+(exo.length?'다른 던전에서 이미 했어요 · '+(exo.length+1)+'곳 중 한 곳만':goneBc?'이제 못 받아요 · 이어지는 퀘스트를 이미 받았어요':'이제 못 받아요 · 같이 못 하는 퀘스트를 이미 했어요')+'</span>':exo.length?'<span class="tag aft">'+(exo.length+1)+'곳 중 한 곳만 해요 · 다른 곳: '+exo.map(esc).join(', ')+'</span>':'')+(af&&!dn?'<span class="tag aft">「'+esc(af.nm)+'」 퀘스트를 던전에서 끝내고 반납한 뒤 받아요'+(q.ind?' · 다시 들어가야 해요':'')+'</span>':'')+(nx.length?'<span class="tag aft">끝내면 이어서 「'+nx.map(f=>esc(f.nm)).join('」·「')+'」</span>':'')+(PV&&!dn&&dqRetIn(q,d)?'<span class="tag rin">던전 안에서 반납 · 나오기 전에</span>':'')+(pf&&!af?'<span class="tag pre">'+esc(dqFsTxt(pf))+'</span>':'')+chainTag(q.id,q)+(lock?'<span class="tag">'+mEff+'레벨부터'+(mDif?' (자료마다 '+Math.min(q.min,m2)+'·'+Math.max(q.min,m2)+')':'')+'</span>':'');
    const inside=dqIn(q)||/아이템/.test(q.start||'')||!q.start;
    /* 퀘스트 설명 자료(forg)가 없는 줄(새로 더한 검은아귀 퀘스트 등): 받는 곳 줄에 「NPC · 지역 좌표」를 바로 — 예전엔 「받는 곳: —」 다음 줄에 따로 나왔음 */const sGv=!(QD.get(q.id)||{}).g&&q.start&&/ · /.test(q.start)&&!/^시작 · /.test(q.start)&&!dqIn(q)?q.start:'';
    const extra=(q.boss.length?'<p class="npc">🎯 던전 안 목표: <b>'+q.boss.map(b=>esc(b.replace(/^(\d+) /,'$1번 '))).join(', ')+'</b></p>':'')+((()=>{const G=(QD.get(q.id)||{}).g;return G&&G[0]&&!inside})()||sGv?'':'<p class="npc">'+esc((()=>{let t=startTxt(q.start,(QX&&QX.g&&QX.g[3])||(/아이템/.test(((QD.get(q.id)||{}).g||[])[0]||'')?'item':''));const o=QD.get(q.id);if(o&&o.g&&latin(o.g[0])){const k=npcKo(o,'g');if(k&&!latin(k))t=t.split(o.g[0]).join(k)}return t})())+'</p>');
    const rwHtml=rw.length?'<div class="rgrid">'+rw.map(it=>'<button class="rt2" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="rn q'+it.q+'">'+esc(it.nm)+'</span></button>').join('')+'</div>':'';
    const body=(chainOf(q.id)||((QD.get(q.id)||{}).ch||[]).length>1?'':preChainBox(c,q.id))+parch(c,q.id,{nm:q.nm,obj:q.obj,place:inside?'던전 안에서 시작':'던전 외부 시작',tags,extra,rwHtml,done:dn,kind:'dq',ck:String(q.id),pre:q.pre,gv:sGv||(!(QD.get(q.id)||{}).g&&!q.start?'시작 아이템':'')});
    return qFold({key:'d'+q.id,done:dn,lock:lock||gone||sk,lv:q.lv,nm:q.nm,body,fs:!!(pf&&!af),sub2:pf&&!af?dqFsTxt(pf)+(gvLine(pf.x.id)?' · '+gvLine(pf.x.id):''):PVE?(af?'「'+af.nm+'」 반납 뒤 · '+gvLine(+q.id):inside?(q.boss.length?'던전 안에서 받아요 · '+q.boss.slice(0,2).map(b=>b.replace(/^(\d+) /,'$1번 ')).join(', '):'던전 안에서 받아요'):gvLine(+q.id)):'',sub3:PVE&&QX&&!dn?(QX.ns?'🚫 공유 안 돼요':QX.pa?'👥 파티 같이 받기':QX.sh?'🤝 공유 돼요':''):'',side:(rw.some(it=>usable(it,c)&&((bestSlot(it,c)||{}).g||0)>.01)?'<span class="qstar" title="나한테 좋은 장비 보상">⭐</span>':'')+(lg?'<span class="dqlg'+(lg===2?' rdy':'')+'">'+(lg===2?'🔔 반납 가능':'🎒 받음')+'</span>':'')+(dn&&(c.mq||{})[q.id]&&!(c.dq||{})[q.id]?'<span class="dqlg gm">🎮 게임에서 끝냄</span>':'')+(pc.length&&!dn&&!lg&&!gone?'<span class="pcw'+(pcl?'':' ok')+'">'+(pcl?'⚠️ 앞 연계 '+pcl+'개':'✓ 연계 끝')+'</span>':'')+(q.cls?'<span class="qcls">'+esc((CINFO[c.cls]||[''])[0])+' 직업</span>':'')})};/* 앱은 얼라이언스 전용이라 「얼라이언스」 표시는 뺌 */
  /* 다른 직업 퀘스트는 목록·던전 준비·보상 추천에서 뺌(dqOf) — 몇 개 뺐는지만 */
  /* 다른 직업 퀘스트는 맨 아래 접힌 칸에만 — 볼 수는 있게 (사용자 2026-11-29: 「굳이 보여야 하나 싶지만 밑에 빼 두는 게 낫겠다」) · 끝냄 표시·⭐·던전 준비·추천엔 안 들어감 */
  const oth=d.q.filter(q=>q.side!=='horde'&&q.cls&&!(q.cls&(CLS_BIT[c.cls]||0)));const ck=Object.keys(CLS_BIT);const cn=q=>ck.filter(k=>q.cls&CLS_BIT[k]).map(k=>(CINFO[k]||[k])[0]).join('·');const ci=q=>ck.findIndex(k=>q.cls&CLS_BIT[k]);
  const othP=oth.length?'<details class="dqoth" data-tg="dqoth"'+(ui.dqoth?' open':'')+'><summary><b>다른 직업 퀘스트 '+oth.length+'개</b><small>내 직업이 아니라 못 받아요 · 보상도 추천에 안 나와요</small><span class="dqoc">⌄</span></summary>'
    +oth.slice().sort((x,y)=>(ci(x)-ci(y))||((x.lv||0)-(y.lv||0))).map(q=>{const rw=q.rw.map(id=>IT.get(id)).filter(Boolean);const n=cn(q);const inside=dqIn(q)||!q.start;
      const rwHtml=rw.length?'<div class="rgrid">'+rw.map(it=>'<button class="rt2" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="rn q'+it.q+'">'+esc(it.nm)+'</span></button>').join('')+'</div>':'';
      return qFold({key:'do'+q.id,lock:true,lv:q.lv,nm:q.nm,body:parch(c,q.id,{nm:q.nm,obj:q.obj,place:inside?'던전 안에서 시작':'던전 외부 시작',tags:'<span class="tag aft">'+esc(n)+' 전용 · '+esc(clsWa(c))+' 못 받아요</span>',extra:'',rwHtml,kind:'dq',ck:String(q.id),pre:q.pre,oth:1}),sub2:PVE?gvLine(+q.id):'',side:'<span class="qcls oth">'+esc(n)+'</span>'})}).join('')+'</details>':'';
  if(flat)return dqOf(c,d).map(row).join('');
  if(PVE)return '<div class="dql3">'+[['1','밖에서 받기','들어가기 전에 받아 두세요',outQ,'o'],['2','던전 안에서 받기','안에서 받고 바로 해요',inQ,'i'],['3','나와서 이어 받기','앞 퀘스트를 반납해야 열려요 · 첫 판 전에는 못 받아요',aftQ,'a']].filter(x=>x[3].length).map(x=>'<div class="dql dql-'+x[4]+'"><div class="dqlh"><span class="n">'+x[0]+'</span><b>'+x[1]+'</b><small>'+x[3].length+'개 · '+x[2]+'</small></div>'+(x[4]==='o'?dqZones(c,x[3],row):x[3].map(row).join(''))+'</div>').join('')+'</div>'+othP;
  return (outQ.length?'<h3>던전 가기 전에 받기</h3>'+dqZones(c,outQ,row):'')+(inQ.length?'<h3>던전 안에서 시작</h3>'+inQ.map(row).join(''):'')
   +(aftQ.length?'<h3>던전 끝나고 이어서</h3><p class="note dqaft">앞 퀘스트를 던전 안에서 끝내고 반납해야 받을 수 있어요. 첫 판 전에는 못 받아요.</p>'+aftQ.map(row).join(''):'')+othP}
function startTxt(s,kind){if(!s)return '아이템을 주워서 시작';/* 「X · 던전 안」: 받는 곳 줄과 겹치지 않게 NPC면 「던전 안 X에게」, 물건이면 「던전 안에서 「X」(으)로」 */{const m=s.match(/^(.+) · 던전 안$/);if(m&&!/^시작$/.test(m[1])&&kind)return kind==='npc'?'던전 안 '+m[1]+'에게 받아요':'던전 안에서 「'+m[1]+'」'+(w=>{const k=w.charCodeAt(w.length-1)-0xAC00;return k<0||k>=11172?'(으)로':k%28===0||k%28===8?'로':'으로'})(m[1])+' 시작해요'}/* NPC·좌표 없이 물건 이름만 있는 받는 곳(「이해의 조약」) — 예전엔 「받는 곳: 이해의 조약」이라 NPC처럼 보였음 */if(s==='아이템에서 시작')return '아이템을 주워서 시작해요';if(!/ · /.test(s))return '「'+s+'」 아이템을 주워서 시작해요';if(/^시작 · 던전 안/.test(s))return '던전 안에서 받아요';const m=s.match(/^시작 (.+) · 던전 안$/);if(m)return '던전 안 '+m[1]+'에게 받아요';if(/^시작 · /.test(s))return s.replace(/^시작 · /,'')+'에서 시작';return '받는 곳: '+s}

/* ===================== 던전 ===================== */
function dgItems(c,d){return ITEMS.filter(it=>it.src.some(i=>SRC[i]&&SRC[i].k===0&&SRC[i].dg===d.slug))}
/* 🎯 이 던전에서 노릴 템: 내 착용 장비보다 좋은 것 + 찜한 것, 점수순 5개 */
function dgTargets(c,d,dt){if(dt==='quest')return '';
  const U=dgUps(c,d).sort((a,b)=>b.b.g-a.b.g);const W=dgItems(c,d).filter(it=>isWish(c,it.id)&&!U.some(x=>x.it.id===it.id)).map(it=>({it,b:usable(it,c)?bestSlot(it,c):null}));
  const L=W.concat(U).slice(0,5);if(!L.length)return '';
  return '<div class="card dgt2"><button class="hd" data-a="dtab" data-k="loot"><span class="ic" style="background-image:url('+ICO('ability_hunter_snipershot')+')"></span><b>여기서 노릴 템</b><small>내 장비보다 좋은 순 '+U.length+'개 ›</small></button><div class="ltg">'
   +L.map(x=>'<button class="lt" data-a="'+(x.b?'cmpq':'info')+'" data-k="'+(x.b?x.b.s+':'+x.it.id:x.it.id)+'">'+itIcon(x.it)+(x.b&&x.b.g>.01?'<em class="g">+'+Math.round(x.b.g)+'</em>':isWish(c,x.it.id)?'<em class="g w">⭐</em>':'')+'<span class="q'+x.it.q+'">'+esc(x.it.nm)+'</span></button>').join('')+'</div></div>'}
/* 🏁 던전 끝나고 정리: 끝낸 퀘스트·얻은 템·다음 던전 */
function dgEndItems(c,d){const its=dgItems(c,d).concat(dqOf(c,d).flatMap(q=>q.rw.map(i=>IT.get(i)).filter(Boolean)));const seen=new Set();
  return its.filter(it=>{if(seen.has(it.id))return false;seen.add(it.id);return usable(it,c)}).map(it=>({it,b:bestSlot(it,c)})).filter(x=>x.b&&x.b.g>.01).sort((a,b)=>b.b.g-a.b.g)}
function dgEndSheet(c,slug){const d=DG[slug];if(!d||!ui.de)return '';const L=c.lv;let h='<div class="sh"><h2>🏁 '+esc(d.ko)+' 정리</h2><button class="x" data-a="close">✕</button></div>';
  const R=ui.de.res;
  if(R){h+='<div class="der"><p>🎉 수고했어요!'+(R.dur?' <b>'+R.dur+'분</b>':'')+' · 보스 <b>'+R.nk+'</b> · 퀘스트 <b>'+R.nq+'개</b> 끝냄'+(R.eqd.length?' · 착용 <b>'+R.eqd.length+'개</b>':'')+'</p>'+(R.eqd.length?'<p class="mute">'+R.eqd.map(esc).join(' · ')+'</p>':'')+'</div>';
    const nx=dgNow(L).filter(x=>x.slug!==slug).map(x=>{const S=dgState(c,x);return {x,S,g:S.ups.length,gl:S.ups.filter(u=>(u.it.lv||0)>L).length,q:S.left.length}}).filter(o=>!o.S.all||o.g).sort((a,b)=>(b.g*2+b.q)-(a.g*2+a.q)).slice(0,3);
    h+='<h3>다음 던전 추천</h3>'+(nx.length?nx.map(({x,g,gl,q})=>'<button class="srow" data-a="dgo" data-k="'+x.slug+'"><span class="qlv '+lvCls(x.fit||x.lo,L)+'">'+x.lo+'</span><span class="t"><b>🏰 '+esc(x.ko)+'</b><span>'+x.lo+'–'+x.hi+'레벨'+(g?' · ⭐ 좋은 템 '+g+(gl?' ('+gl+'개는 레벨 오르면)':''):'')+(q?' · 퀘스트 '+q:'')+'</span></span></button>').join(''):'<p class="note">지금 레벨에 더 갈 던전이 없어요. 퀘스트로 레벨을 올려요.</p>');
    return h+'<button class="btn ghost full" data-a="close">닫기</button>'}
  const kl=killOf(c,slug);const nk=Object.keys(kl).filter(x=>x!=='_s').length;const dur=kl._s?Math.round((Date.now()-kl._s)/60000):0;
  h+='<p class="note">'+(dur?'⏱️ '+dur+'분 · ':'')+'보스 '+nk+'마리 잡음. 끝낸 퀘스트와 얻은 템을 고르고 「정리하기」를 눌러요.</p>';
  const S=dgState(c,d);
  if(S.left.length)h+='<h3>끝낸 던전 퀘스트</h3><div class="dechk">'+S.left.map(q=>'<button class="'+(ui.de.q.has(q.id)?'on':'')+'" data-a="deq" data-k="'+q.id+'"><i>'+(ui.de.q.has(q.id)?'✓':'')+'</i><span>'+esc(q.nm)+((c.ql||{})[q.id]?' <small>퀘스트창에 있음</small>':'')+'</span></button>').join('')+'</div>';
  const U=dgEndItems(c,d).slice(0,12);
  if(U.length)h+='<h3>얻은 템 <small class="mute">고르면 바로 껴요 (칸마다 하나)</small></h3><div class="dechk">'+U.map(({it,b})=>'<button class="'+(ui.de.i.has(it.id)?'on':'')+'" data-a="dei" data-k="'+it.id+'"><i>'+(ui.de.i.has(it.id)?'✓':'')+'</i>'+itIcon(it)+'<span><b class="q'+it.q+'">'+esc(it.nm)+'</b> <small>'+esc(SL_KO[it.sl]||'')+' · +'+Math.round(b.g)+'</small></span></button>').join('')+'</div>';
  return h+'<button class="btn full" data-a="deok" data-k="'+slug+'">정리하기</button><button class="btn ghost full" style="margin-top:6px" data-a="rkclr">체크만 지우기</button>'}
function dgUps(c,d){const L=c.lv;return dgItems(c,d).filter(it=>usable(it,c)&&it.lv<=Math.max(L,d.hi)).map(it=>({it,b:bestSlot(it,c)})).filter(x=>x.b&&x.b.g>.01)}
const DG_NOFORG={'alcaz-prison':16620,'blackmaw-hold':16554,'shapers-terrace':16667};/* forg 로딩 그림이 없는 신규 던전(404 확인) → wythic 그림 */
const DG_IMG=slug=>(typeof DG!=='undefined'&&DG[slug]&&(DG[slug].wy||DG_NOFORG[slug])?'https://wythic.com/dungeons/'+(DG[slug].wy||DG_NOFORG[slug])+'.jpg?v=2':'https://forg.gg/images/wow-forever/dungeons/'+slug+'-loading.webp')/* 신규 던전은 forg 그림이 없어 wythic.com 그림 */;
function dgChips(c,cur){const L=c.lv;
  const near=DGS.filter(d=>L>=d.lo&&L<=d.hi).sort((a,b)=>b.fit-a.fit),up=DGS.filter(d=>d.lo>L).sort((a,b)=>a.fit-b.fit),past=DGS.filter(d=>d.hi<L).sort((a,b)=>b.fit-a.fit);
  const grp=(t,arr)=>arr.length?'<span class="dgl">'+t+'</span>'+arr.map(chip).join(''):'';
  const chip=d=>{const inr=L>=d.lo&&L<=d.hi;return '<button class="dchip'+(d.slug===cur?' on':'')+(inr?' near':'')+'" data-a="dgo" data-k="'+d.slug+'"><img src="'+DG_IMG(d.slug)+'" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{className:\'dno\',textContent:\'🏰\'}))"><span class="t"><b>'+esc(d.ko)+'</b><small>'+d.lo+'–'+d.hi+(d.soon?' · 🚧 개방 예정':inr?' · 지금':'')+(()=>{const S=dgState(c,d);return S.all?' · ✅ 퀘스트 다 함':S.inLog.length?' · 📜 '+S.inLog.length:''})()+'</small></span></button>'};
  return '<div class="dcw"><button class="dcb l" data-a="dcs" data-k="-1" aria-label="왼쪽">‹</button><div class="dchips">'+grp('지금 레벨',near)+grp('다음 던전',up)+grp('지나간 던전',past)+'</div><button class="dcb r" data-a="dcs" data-k="1" aria-label="오른쪽">›</button></div>'}
function dungeon(c){const L=c.lv;
  if(!ui.dg||!DG[ui.dg]){const n=dgNow(L).sort((a,b)=>b.fit-a.fit);ui.dg=(n[0]||DGS.slice().sort((a,b)=>Math.abs(a.fit-L)-Math.abs(b.fit-L))[0]).slug}
  return dgChips(c,ui.dg)+dgDetail(c,DG[ui.dg])}
/* 보스 모습 (wythic.com → 와우헤드 모델 썸네일) */
const BIMG={};{const nz=x=>String(x||'').replace(/[\s:·,'"!.\-]/g,'').replace(/의/g,'');D_BOSS.split('\n').filter(Boolean).forEach(l=>{const [dn,bn,u]=l.split('|');(BIMG[nz(dn)]=BIMG[nz(dn)]||[]).push({n:nz(bn),u})});
  window.bossImg=(d,boss,i)=>{const on=d.old||d.ko;const L=BIMG[nz(d.ko)]||BIMG[nz(on)]||BIMG[nz(on.split(':')[0])]||[];const f=L.find(x=>x.n&&(x.n===nz(boss)||x.n.includes(nz(boss))||nz(boss).includes(x.n)));return f?f.u:(L.length===d.bosses.length&&!on.includes(':')&&L[i]?L[i].u:'')}}
function statTop(it,c,n){const w=wOf(c);return Object.keys(it.st).filter(k=>STAT_KO[k]&&k!=='armor'&&!SHDUP(k,it.st)).sort((a,b)=>(w[b]||0)*it.st[b]-(w[a]||0)*it.st[a]).slice(0,n||3).map(k=>STAT_KO[k].replace('무기 초당 공격력','DPS')+' '+(k==='dps'?it.st[k].toFixed(1):'+'+Math.round(it.st[k]))).join(' · ')}
function dropLine(c,it){const use=usable(it,c);const b=use?bestSlot(it,c):null;
  const g=b&&b.g>.01?'<span class="gp'+(b.g>=20?' hi':'')+'">+'+Math.round(b.g)+'</span>':use?'':'<span class="gp no">못 씀</span>';
  return '<div class="dl"><button class="dlb" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="m"><span class="nm">'+wishMark(c,it.id)+itName(it)+'</span><span class="sub">'+esc((SL_KO[it.sl]||'')+(CS_KO[it.cs]&&!['4.0',''].includes(it.cs)?' '+CS_KO[it.cs]:''))+(!(b&&b.g>.01)&&statTop(it,c)?' · '+esc(statTop(it,c)):'')+'</span>'+(b&&b.g>.01?diffHtml(it,eqIt(c,b.s),c):'')+'</span>'+g+'</button>'+(b&&b.g>.01?'<button class="btn sm eqb" data-a="equip" data-k="'+b.s+'" data-id="'+it.id+'">끼기</button>':'')+'</div>'}
/* ===== 던전 동선·공략 (wowf.io 진행 순서 + forg.gg 보스 기술) ===== */
/* wythic.com 던전 자료: 보스별 우두머리 기술·공략 한 줄, 일반 몹 드랍 (매주 받아 옴) */
const WYID={'deadmines':1581,'hall-of-thanes':16919,'ragefire-chasm':2437,'ruins-of-lordaeron':16611,'wailing-caverns':718,'shadowfang-keep':209,'stockade':717,'blackfathom-deeps':719,'whelgar-excavation':16732,'drowned-city':16550,'kroldok-stronghold':16842,'alcaz-prison':16620,'blackmaw-hold':16554,'shapers-terrace':16667,'gnomeregan':721,'sm-graveyard':90018,'sm-armory':90163,'sm-cathedral':90164,'sm-library':90165,'city-of-dalaran':16544,'razorfen-kraul':491,'razorfen-downs':722,'uldaman':1337,'maraudon':2100,'dire-maul-east':90034,'dire-maul-west':90036,'dire-maul-north':90038,'zul-farrak':1176,'stratholme-live':90040,'stratholme-dead':90274,'temple-of-atal-hakkar':1417,'blackrock-depths':1584,'scholomance':2057,'lower-blackrock-spire':90032,'upper-blackrock-spire':90044};
let WY=null,WY_LOAD=false;
function wyLoad(force){if(WY||WY_LOAD||!D_VER.wy||D_VER.wy==='0'||!dTry('wy',force))return;WY_LOAD=true;dGet('data/wythic/dungeons.json?v='+D_VER.wy,'json').then(j=>{WY={};((j&&j.dungeons)||[]).forEach(x=>WY[x.id]=x);delete DERR.wy;if(ui.tab==='dungeon')dRedraw()}).catch(()=>{WY_LOAD=false;DERR.wy=Date.now()})}
const wnz=x=>String(x||'').replace(/[\s:·,'"!.\-]/g,'').replace(/의/g,'');
function wyOf(d){return WY&&d?WY[WYID[d.slug]||d.wy]:null}
/* 보스 기술 (data/guides/abilities.txt) */
const AB={};{let cu=null,bo=null;(typeof D_AB==='string'?D_AB:'').split('\n').forEach(l=>{if(l[0]==='@'){cu=AB[l.slice(1)]={};return}if(l[0]==='#'){bo=cu[l.slice(1)]=[];return}const f=l.split('|');if(f.length<5||!bo)return;const [t,k]=f[0].split(':');bo.push({t,k:k||'',n:f[1],e:f[2],w:f[3].split(','),x:f[4]})})}
const ABK={dz:'위험',int:'끊기',dis:'해제',av:'피하기',add:'쫄',tk:'탱커',hl:'치유',info:'참고'};
const ABDK={magic:'마법',curse:'저주',poison:'독',disease:'질병',purge:'정화'};
const DISP={magic:['priest','paladin'],curse:['mage','druid'],poison:['druid','paladin','shaman'],disease:['priest','paladin','shaman'],purge:['shaman','priest']};
/* 기술 아이콘: 영어 이름으로 찾고, 없으면 종류별 기본 아이콘 */
const ABICO=[[/cleave|frontal|arcing smash|sweeping/i,'ability_warrior_cleave'],[/fire nova|flame vents|fiery burst|avatar of flame/i,'spell_fire_sealoffire'],[/flamestrike|fire storm|flame spike|combust/i,'spell_fire_immolation'],[/fireball|immolate|flame shock|flame breath|dragon gun/i,'spell_fire_fireball02'],
 [/polymorph|manamorph/i,'spell_nature_polymorph'],[/bloodlust/i,'spell_nature_bloodlust'],[/beast|hound|worg|chomper|ferra|verek|boar/i,'ability_hunter_beastcall'],[/shadow word: pain/i,'spell_shadow_shadowwordpain'],[/curse of weakness|enfeeble/i,'spell_shadow_curseofmannoroth'],[/curse of tongues/i,'spell_shadow_curseoftounges'],[/curse/i,'spell_shadow_curseofsargeras'],
 [/poison|saliva|toxic|venom|mother's milk|acid splash/i,'spell_nature_corrosivebreath'],[/psychic scream|fear|terrify|intimidating|roar/i,'spell_shadow_psychicscream'],[/sleep|slumber/i,'spell_nature_sleep'],[/healing touch|healing wave|holy light|heal|cooking|regeneration|healing ward/i,'spell_nature_healingtouch'],
 [/chain|bolt\b.*chain|megavolt|forked/i,'spell_nature_chainlightning'],[/lightning|thundershock/i,'spell_nature_lightning'],[/frost nova|freeze|chill/i,'spell_frost_frostnova'],[/frostbolt|frost armor|ice tomb|icicle/i,'spell_frost_frostbolt02'],[/amnennar|wrath/i,'spell_frost_frostshock'],
 [/drain life|soul drain|drain vitality|butcher drain|leech/i,'spell_shadow_lifedrain02'],[/shadow bolt|void bolt|mind blast/i,'spell_shadow_shadowbolt'],[/dominate|domination|insanity|possess|hex|arugal's curse/i,'spell_shadow_charm'],[/root|entangle|vines|net\b/i,'spell_nature_stranglevines'],
 [/whirlwind|barrage/i,'ability_whirlwind'],[/charge/i,'ability_warrior_charge'],[/thunderclap|thundercrack/i,'ability_thunderclap'],[/stomp|trample|tremor|slam|knockout/i,'ability_warstomp'],[/knock|uppercut|repulsive/i,'ability_kick'],
 [/divine shield|divine|purity|immun/i,'spell_holy_divineintervention'],[/hammer of justice/i,'spell_holy_sealofmight'],[/shield/i,'spell_holy_powerwordshield'],[/arcane explosion|bounding mana|focal|arcane bolt|arcane blast|counterspell|mass polymorph|detonation|bubble/i,'spell_nature_wispsplode'],
 [/raise dead|skeleton|zombie|spawn|summon|spectre|elemental|guardian|shard|totem|reinforcement|adds?\b|waves?|minion|seven|cronies|horde|golem|broodling|spider|murloc|naga|trainee|warder|illusion/i,'spell_shadow_raisedead'],[/unholy frenzy|frenzy|enrage|rage|howling/i,'ability_druid_challangingroar'],
 [/disarm/i,'ability_warrior_disarm'],[/rend|bite|claw|puncture/i,'ability_gouge'],[/plague|disease/i,'spell_shadow_creepingplague'],[/anti-magic/i,'spell_shadow_antimagicshell'],[/mana burn|debilitate|silence|sand storm|sonic/i,'spell_shadow_manaburn'],[/smoke bomb|bomb/i,'inv_misc_bomb_02'],
 [/teleport|shadow port|portal/i,'spell_shadow_teleport'],[/thorns/i,'spell_nature_thorns'],[/dust|storm/i,'spell_nature_cyclone'],[/acid breath|breath/i,'spell_nature_acid_01'],[/strike|thrash|hits|smash|sunder|mortal/i,'ability_warrior_savageblow'],[/fel timbers|cloud|vent/i,'spell_shadow_corpseexplode'],[/sacrifice/i,'spell_shadow_sacrificialshield'],[/sinister/i,'spell_shadow_ritualofsacrifice'],[/underwater/i,'spell_shadow_demonbreath'],[/shoot|multi-shot|volley|throw/i,'ability_marksmanship']];
const ABDEF={dz:'spell_fire_selfdestruct',int:'ability_kick',av:'ability_rogue_sprint',add:'spell_shadow_raisedead',tk:'ability_warrior_defensivestance',hl:'spell_holy_flashheal',info:'inv_misc_questionmark',magic:'spell_holy_dispelmagic',curse:'spell_nature_removecurse',poison:'spell_nature_nullifypoison',disease:'spell_nature_nullifydisease',purge:'spell_nature_purge'};
function abIco(a){const f=ABICO.find(x=>x[0].test(a.e));return f?f[1]:(a.t==='dis'?ABDEF[a.k]:ABDEF[a.t])||'inv_misc_questionmark'}
const abIc=(a,cl)=>'<span class="ic'+(cl?' '+cl:'')+'" style="background-image:url('+ICO(abIco(a))+')"></span>';
function abOf(d,st){const A=AB[d.slug];if(!A)return null;return A[st.en]||A[st.nm]||null}
/* 직업별로 할 수 있는 것 (클래식 기준 기술 이름) */
const CAN={magic:[['priest','마법 무효화'],['paladin','정화']],curse:[['mage','하급 저주 해제'],['druid','저주 해제']],poison:[['druid','해독'],['paladin','정화'],['shaman','해독']],disease:[['priest','질병 치료'],['paladin','정화'],['shaman','질병 치료']],
 purge:[['shaman','정화'],['priest','마법 무효화']],tranq:[['hunter','평정의 사격']],int:[['warrior','자루 공격'],['rogue','발차기'],['shaman','대지 충격'],['mage','마법 차단'],['paladin','심판의 망치'],['druid','강타(곰)'],['warlock','마법 잠금(지옥사냥개)']],
 fear:[['shaman','진동의 토템'],['warrior','광전사의 격노'],['priest','공포의 수호물']],root:[['paladin','자유의 축복'],['druid','변신으로 풀기']]};
function abKinds(a){const K=[];if(a.t==='dis'&&a.k)K.push(a.k);if(a.t==='int')K.push('int');if(/frenzy|enrage|rage\b/i.test(a.e)&&a.t==='dis')K.push('tranq');if(/fear|scream|terrify|intimidating|roar|psychic/i.test(a.e))K.push('fear');if(/root|entangle|vines|\bnet\b/i.test(a.e))K.push('root');return K}
/* 내 직업 기술은 지금 레벨에 배운 것만(기술 자료 D_CLS learns의 최저 레벨, 진영·종족 거르기는 홈 「배울 기술」과 같게) — 예전엔 20레벨 방어 전사에게 38레벨 「자루 공격」,
   30레벨 사냥꾼에게 60레벨 「평정의 사격」을 「내 일 · 내 기술」로 권했음. 기술 자료에 없는 이름(변신으로 풀기·지옥사냥개 기술)은 그대로 */
const _ABLV={};function abLv(c,sp){const k=c.cls+'|'+c.race+'|'+sp;if(k in _ABLV)return _ABLV[k];const C=typeof D_CLS!=='undefined'&&D_CLS[c.cls];const nm=String(sp).replace(/\(.*\)$/,'').trim();
  const L=(C&&C.learns||[]).filter(l=>l[1]===nm&&(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race)).map(l=>l[0]);return _ABLV[k]=L.length?Math.min(...L):0}
function abCan(a,c){const m=new Map();abKinds(a).forEach(k=>(CAN[k]||[]).forEach(([cl,sp])=>{if(m.has(cl))return;if(c&&cl===c.cls&&abLv(c,sp)>(c.lv||1))return;m.set(cl,sp)}));return m}
function abMine(a,c,me){const can=abCan(a,c);if(a.t==='dis')return can.has(c.cls);return a.w.includes(me)||(can.has(c.cls)&&a.t==='int'&&me!=='hl')||(can.has(c.cls)&&abKinds(a).some(k=>k==='fear'||k==='root'))}
function abClsLine(a,c){const can=abCan(a,c);if(!can.size)return '';const my=can.get(c.cls);
  return '<span class="acl">'+[...can.keys()].map(cl=>'<span class="ic'+(cl===c.cls?' on':'')+'" title="'+CINFO[cl][0]+' · '+esc(can.get(cl))+'" style="background-image:url('+ICO('classicon_'+cl)+')"></span>').join('')+(my?'<em>내 기술: <b>'+esc(my)+'</b></em>':'<em class="no">'+[...can.keys()].map(cl=>CINFO[cl][0]).join('·')+'만 가능</em>')+'</span>'}

function abChips(L){const o=['dz','int','dis','av','add'];const ts=[...new Set(L.map(a=>a.t))].filter(t=>o.includes(t)).sort((a,b)=>o.indexOf(a)-o.indexOf(b)).slice(0,2);return ts.map(t=>'<i class="abk k-'+t+' wi">'+abIc(L.find(a=>a.t===t))+ABK[t]+'</i>').join('')}
function abList(L,c,me){const ord={dz:0,int:2,dis:2,av:3,add:4,tk:5,hl:6,info:7};
  const dz=L.filter(a=>a.t==='dz'),rest=L.filter(a=>a.t!=='dz').map(a=>({a,m:abMine(a,c,me)})).sort((x,y)=>(y.m-x.m)||(ord[x.a.t]-ord[y.a.t]));
  const sp=x=>{const i=x.indexOf('→');return i<0?[x,'']:[x.slice(0,i).trim(),x.slice(i+1).trim()]};
  let h='<div class="abl">';
  h+=dz.map(a=>{const [w,dd]=sp(a.x);return '<div class="abdz">'+abIc(a)+'<div><b>⚠ '+esc(a.n)+'</b><p>'+esc(w)+(dd?'<br><strong>→ '+esc(dd)+'</strong>':'')+'</p>'+abClsLine(a,c)+'</div></div>'}).join('');
  h+=rest.map(({a,m})=>{const [w,dd]=sp(a.x);return '<div class="abr k-'+a.t+(m?' mine':'')+'">'+abIc(a)+'<span class="m"><b>'+esc(a.n)+(m?'<em class="mi">'+ricon(me,'sm')+'내 일</em>':'')+'</b><small>'+esc(w)+(dd?' → <span class="do">'+esc(dd)+'</span>':'')+'</small>'+abClsLine(a,c)+'</span><i class="abk k-'+a.t+'">'+(a.t==='dis'&&a.k?ABDK[a.k]+' 해제':ABK[a.t])+'</i></div>'}).join('');
  return h+'</div>'}
function wyBoss(d,nm){const W=wyOf(d);if(!W)return null;const n=wnz(nm);if(!n)return null;const all=(W.bosses||[]).concat(W.extra||[]);
  return all.find(b=>wnz(b.npc)===n)||all.find(b=>{const m=wnz(b.npc);return m.length>1&&(m.includes(n)||n.includes(m))})||null}
const NOTHUMB=new Set([10997]);/* 와우헤드에 썸네일이 없는 NPC(404 확인) */
const npcThumb=id=>id&&id<200000&&!NOTHUMB.has(id)?'https://wow.zamimg.com/modelviewer/classic/webthumbs/npc/'+(id&255)+'/'+id+'.webp':'';
let DGG=null,DGG_LOAD=false,DGG_ERR=0;
/* 못 받으면(인터넷 끊김) 빈 자료로 굳히지 않고 다시 받을 수 있게 — 예전엔 한 번 실패하면 새로고침 전까지 지도·풀 짜기가 안 나오고 알림도 없었음 */
function dggLoad(force){wyLoad();if(DGG_LOAD||(DGG_ERR&&!force))return;DGG_LOAD=true;DGG_ERR=0;DGG_FLY=1;const gj=dGet('data/forg/dungeon-guide.json?v='+D_VER.dgg,'json').then(j=>{delete DERR.dgg;return j});
  /* 미리보기: 위에서 본 지도(층·핀·쫄·길·풀)는 따로 받아 붙임 */
  /* 위에서 본 지도는 없어도 공략은 보이게(서버 오류면 그것만 나중에 다시) — 예전 고침에선 이 파일 하나가 안 와도 공략 전체가 사라졌음 */
  const m3=PV?dGet('data/guides/dungeon-maps3d.json?v='+(D_VER.m3||''),'json').then(j=>{delete DERR.m3;return j},()=>{DERR.m3=Date.now();return {}}):Promise.resolve({});
  /* 미리보기: 대표 판 재생(워크래프트로그 실제 판, 위에서 본 지도 좌표) */const rp=PV?fetch('data/guides/dungeon-replays.json?v='+(D_VER.rp||'')).then(r=>r.ok?r.json():{}).catch(()=>({})):Promise.resolve({});
  /* 미리보기: FDT(Forever Dungeon Tools) 몹 번호표 — 루트를 FDT 코드로 주고받기 */fdtLoad();
  /* 대표 판 재생(있으면 좋은 자료)은 기다리지 않고 뒤에 붙임 — 예전엔 이 파일이 늦으면 공략·지도까지 「불러오는 중」이었음 */
  Promise.all([gj,m3]).then(([j,m])=>{DGG_FLY=0;DGG=j||{};m3Merge(m);if(ui.tab==='dungeon')dRedraw();
    rp.then(r=>{RPJ=r;if(rpAttach()&&ui.tab==='dungeon'&&!dpmOn())dRedraw()})}).catch(()=>{DGG_FLY=0;if(!DGG)DGG={};DGG_LOAD=false;DGG_ERR=1;DERR.dgg=Date.now();if(ui.tab==='dungeon')rerender(true)})}
/* 위에서 본 지도(f3) 붙이기 · 대표 판 재생 붙이기 — 처음 받을 때와 지도만 다시 받을 때 같이 씀 */
let RPJ=null,M3_LD=0,DGG_FLY=0;
function m3Merge(m){Object.keys(m||{}).forEach(k=>{if(k!=='_'&&DGG[k]&&m[k]&&m[k].floors)DGG[k].f3=m[k].floors})}
function rpAttach(){let n=0;const r=RPJ;Object.keys(r||{}).forEach(k=>{if(DGG[k]&&DGG[k].rp)return;const R=r[k];const F=DGG[k]&&DGG[k].f3&&R&&R.tr&&R.pulls&&DGG[k].f3[R.fl];
      /* 재생 판의 무리 번호가 지금 몹 자료와 맞을 때만(서명 s가 있으면 같아야 함 · 번호가 무리 수 안) — 몹 자료가 바뀐 뒤 「실제 판처럼」이 엉뚱한 무리를 묶지 않게 */
      if(F&&(!R.s||R.s===dgSig(DGG[k].f3))&&F.mob&&(R.mp||[]).every(x=>(x.k||[]).every(i=>i>=0&&i<F.mob.p.length))){DGG[k].rp=R;n++}});return n}
/* 위에서 본 지도만 못 받았을 때: 그 파일만 다시 받아 붙임(받는 중엔 또 받지 않음) — 예전 고침에선 화면을 그릴 때마다 공략·지도·재생을 처음부터 다시 받았음 */
function m3Load(force){if(!PV||!DERR.m3||M3_LD||DGG_FLY||!DGG||DGG_ERR||!dTry('m3',force))return;M3_LD=1;DERR.m3=Date.now();
  dGet('data/guides/dungeon-maps3d.json?v='+(D_VER.m3||''),'json').then(m=>{M3_LD=0;delete DERR.m3;m3Merge(m);rpAttach();if(ui.tab==='dungeon')dRedraw()}).catch(()=>{M3_LD=0;DERR.m3=Date.now()})}
/* 못 받은 자료 다시 받기: 인터넷이 다시 되면(전부) · 화면을 다시 그릴 때(15초에 한 번까지) · 「다시 받기」 */
function dRetry(force){/* 던전 공략: 못 받았거나 위에서 본 지도만 못 받았으면 15초에 한 번까지 다시 */if(DGG_ERR&&DERR.dgg&&!DGG_LOAD&&!DGG_FLY&&dTry('dgg',force)){DERR.dgg=Date.now();dggLoad(true)}else if(DERR.m3&&!DGG_ERR)m3Load(force)
  if(DERR.qd)qdLoad(force);if(DERR.rw)rwLoad(force);if(DERR.qdb)qdbLoad(force);if(DERR.wld)wldLoad(force);if(DERR.wy)wyLoad(force);if(DERR.bag)bagDbLoad(force);if(DERR.fdt)fdtLoad(force)}
addEventListener('online',()=>{if(DGG_ERR)dggLoad(true);dRetry(true);
  /* 못 받은 길찾기 그림(탱 동선·퀘스트 동선)도 다시 */let nb=0;for(const k in NAVC)if(NAVC[k]&&NAVC[k].bad){delete NAVC[k];nb++}for(const k in RG)if(RG[k]&&RG[k].bad){delete RG[k];nb++}if(nb&&me()&&!ui.onb)dRedraw()});
const TAGKO={interrupt:'끊기','dispel-magic':'마법 해제','dispel-curse':'저주 해제','dispel-poison':'독 해제','dispel-disease':'질병 치료','no-dispel':'해제 안 됨',avoid:'피하기',spread:'흩어지기',away:'떨어져 서기',wall:'벽 등지기',front:'정면 공격'};
/* 역할 아이콘: 게임 파티 찾기 둥근 배지처럼 (탱커 파랑 방패 · 딜러 빨강 칼 · 힐러 초록 십자) */
const RIP={tk:'M12 2.5 19.5 5.2V11c0 5-3.2 8.6-7.5 10.3C7.7 19.6 4.5 16 4.5 11V5.2Z',dp:'M18.6 3H21v2.4L11.2 15.2 8.8 12.8ZM5.4 12.6l6 6-1.3 1.3-1.6-1.6-3 3-1.8-1.8 3-3-1.6-1.6Z',hl:'M9.6 3.5h4.8v6.1h6.1v4.8h-6.1v6.1H9.6v-6.1H3.5V9.6h6.1Z',al:'M12 4.5c4.6 0 8 4.4 9 7.5-1 3.1-4.4 7.5-9 7.5S4 15.1 3 12c1-3.1 4.4-7.5 9-7.5Zm0 3.6a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Z'};
const RNM={tk:'탱커',dp:'딜러',hl:'힐러',al:'모두'};
const QMK={g:'<img class="qmk" src="img/qget.png" alt="받기">',r:'<img class="qmk" src="img/qturn.png" alt="반납">'};
const ricon=(r,cl)=>r==='al'?'<img class="ri rimg'+(cl?' '+cl:'')+'" src="img/eye.png" alt="모두" title="모두">':'<img class="ri rimg'+(cl?' '+cl:'')+'" src="img/role-'+r+'.png" alt="'+RNM[r]+'" title="'+RNM[r]+'">';
function myRole(c){if(c&&c.drole)return c.drole;const r=ROLE[(c&&c.cls)+'/'+(c&&c.spec)]||'';return r==='치유'?'hl':r==='탱커'?'tk':'dp'}
function roleSplit(texts,sp){/* 공략 문장을 역할별로: tk 탱커 · dp 딜러 · hl 힐러 · al 모두 · loc 위치 */
  const R={tk:[],dp:[],hl:[],al:[],loc:[],how:[]};const S=[];
  const HOW=/(?:쓰|사용하|걸|누르|가져가|넣|켜|부르|올리|가져오|모으|부수|열|건드리|잡으|처치하)면[^.]*?(?:나옵|나와|나타|등장|순간이동|열립|열려|불러|깨어|내려|올라)|만나려면|불러내야|소환해야|있어야 (?:나|등장|만날)|해야 (?:나|등장|만날)|이벤트|숨은 (?:우두머리|보스)|희귀 우두머리|가끔 나(?:타|오)|만드는 법|준비 칸/;
  /* 두 사이트가 같은 말을 조금 다르게 쓴 문장은 하나로 (영어 괄호·말끝·띄어쓰기 무시하고 글자쌍 비교) */
  const nrm=x=>x.replace(/\([^)]*\)/g,'').replace(/[\s.·,!?「」'"—–-]/g,'').replace(/(?:습니다|니다|어요|아요|해요|예요|이에요|요|다)$/,'');
  const bg=x=>{const b=new Set();for(let i=0;i<x.length-1;i++)b.add(x.slice(i,i+2));return b};
  const sim=(a,b)=>{if(!a.length||!b.length)return 0;if(a.includes(b)||b.includes(a))return 1;const A=bg(a),B=bg(b);let n=0;A.forEach(x=>{if(B.has(x))n++});return n/Math.min(A.size,B.size)};
  const lcs=(a,b)=>{let m=0;for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){let k=0;while(a[i+k]&&a[i+k]===b[j+k])k++;if(k>m)m=k}return m};
  /* 얼라이언스만 보니 호드 쪽 말은 지우거나 빼기 */
  const ally=x=>{if(!/호드/.test(x))return x;if(!/얼라이언스/.test(x))return '';return x.replace(/호드 [^·,()]+ · /,'').replace(/,\s*호드는 '[^']*'/,'').replace(/\(\s*·\s*/,'(')};
  /* 「~고, 탱커는 …」처럼 한 문장에 여러 역할이 섞이면 역할마다 나눔 */
  const SUBJ=/(?:탱커|치유사|힐러|원거리(?: 딜러)?(?:와 (?:힐러|치유사))?|근접(?: 딜러)?|딜러)(?:는|은|가|도) /;
  const endGo=c=>c.replace(/([가-힣])고$/,(m,ch)=>{const code=ch.charCodeAt(0)-0xAC00;return code>=0&&code%28!==0&&code%28!==8?ch+'으세요.':ch+'세요.'});
  const NS=[];const push=x=>{const k=nrm(x);if(k.length<4)return;const j=NS.findIndex(y=>sim(y,k)>=.72);if(j<0){NS.push(k);S.push(x)}else if(/[A-Za-z]{3}/.test(S[j])&&!/[A-Za-z]{3}/.test(x))S[j]=x};
  for(const t of texts){let prev=null;const parts=[];
    for(const s of (t||'').split(/(?<=[.!?])\s+|(?<=(?:니다|어요|아요|세요|해요|워요|져요|돼요|에요|예요))\s+(?=[가-힣「'"])/)){let x=ally(s.trim().replace(/^[—–-]\s*/,''));if(!x)continue;
      if(/^(?:그 뒤로|그 뒤|그동안|그때|그러면|이때|이후|그러니)/.test(x)&&parts.length){parts[parts.length-1]+=' '+x;continue}parts.push(x)}
    for(const x of parts){const cl=x.split(/(?<=[가-힣]고),\s+/);
      if(cl.length>1&&cl.slice(0,-1).every(c=>SUBJ.test(c)&&!/있고$|(?:가|이) [^ ]+ (?:걸|주|하|쓰)고$/.test(c))&&cl.every(c=>c.length>=12)){cl.forEach((c,i)=>push(i<cl.length-1?endGo(c):c))}else push(x)}}
  for(const t of S){if(HOW.test(t)&&!/^(?:잡으면|잡은 뒤|처치하면)/.test(t)){R.how.push(t);continue}let hit=0;const add=k=>{if(!R[k].includes(t))R[k].push(t);hit=1};
    const it=/끊(?:으세요|으면|어 ?주|습니다|고 |기|으며 ?(?:네|잡))|반드시 끊|꼭 끊/.test(t)&&!/(?:가|이) [^ ]*(?:시전을|주문을) 끊/.test(t);
    const healDo=/치유(?:를|는)? ?(?:몰아|넉넉|더 주|하지 마)|탱커 치유|탱커를 챙기|마나를 (?:채|아껴)|치유 마나|힐을 더/.test(t);
    const sub=t.match(new RegExp(SUBJ.source,'g'))||[];
    if(sub.length||healDo){/* 누가 할 일인지 적혀 있으면 그 역할에만 */
      for(const m of sub){if(/^탱커/.test(m)&&!/탱커가 (?:받는|잠들|기절)/.test(t))add('tk');if(/^(?:치유사|힐러)/.test(m)||/(?:와|과) (?:힐러|치유사)/.test(m))add('hl');if(/^원거리/.test(m)){add('dp');if(!/원거리 딜러/.test(m)||/힐러|치유사/.test(m))add('hl')}if(/^(?:근접|딜러)/.test(m))add('dp')}
      if(healDo)add('hl');if(it)add('dp')}
    else{
      if(/탱커|탱이|어그로|위협 수준|위협을|도발|정면|등지|벽을|벽 쪽|밀쳐|날려버리|방어도를 깎|방어구 가르기|생존기|방향을|돌려 세|회전베기|앞쪽(?:에|을|으로)|앞을 (?:치|베)|끌어|끌고 |데려오/.test(t))add('tk');
      if(it||/딜을|근접 공격을 하지|쫄|먼저 잡|부터 잡|부터 정리|점사|광역기로|광역으로|빨리 잡|먼저 마무리|몰아 |부수세요|부숴|근접 공격하는|먼저 처리|부터 처리|부터 치우|바로 정리|정리하세요|나오는 대로 잡|바로 잡/.test(t))add('dp');
      if(/(?<!무장 )해제(?!될)|해독|정화|저주|질병|(?<![가-힣])독(?:을| 피해| 공격|이 )|지속 피해|광역 피해|크게 (?:쳐|아파)|아픕|치유 효과를|출혈/.test(t)&&!(/치유|회복/.test(t)&&it&&!/해제/.test(t)))add('hl')}
    if(!hit){if(/(?:[^수] 있|서 있|돌아다닙|만납)(?:습니다|어요)\.?$|에 있어요|곳에 있습니다/.test(t)&&!/수 있/.test(t)&&t.length<60)R.loc.push(t);else add('al')}}
  /* 모두 칸: 기술 이름만 늘어놓은 문장(아래 기술 칩과 같음)·역할 칸과 겹치는 문장은 뺌 */
  const roleK=[...R.tk,...R.dp,...R.hl].map(nrm);
  R.al=R.al.filter(t=>!((t.match(/\([A-Za-z][^)]*\)/g)||[]).length>=2)&&!/^[^.]*(?:을|를) 씁니다\.?$/.test(t.replace(/\([^)]*\)/g,'').length<40?t:'x')&&(/흩어|피하|벗어나|떨어져|비키/.test(t)||!roleK.some(k=>sim(k,nrm(t))>=.5)));
  const val=t=>(/세요|마세요|주세요/.test(t)?20:0)+(/\([A-Za-z]/.test(t)?0:10)-(/수 있으면|있으면 끊/.test(t)?8:0)+Math.min(t.length,60)/10;
  for(const r of ['tk','dp','hl','al']){const L=R[r];for(let i=L.length-1;i>0;i--)for(let j=0;j<i;j++){const a=nrm(L[i]),b=nrm(L[j]);if(sim(a,b)>=.45||lcs(a,b)>=6||(a.length<15&&b.length<15&&sim(a,b)>=.38)){if(val(L[i])>val(L[j]))L[j]=L[i];L.splice(i,1);break}}}
  if(R.tk.some(t=>/밀쳐|날려|넉백/.test(t))&&!R.tk.some(t=>/벽|등지/.test(t)))R.tk.push('↳ 벽이나 구석을 등지고 잡으면 덜 밀려나요.');
  const has=(k,n)=>R[k].some(t=>t.includes(n));
  for(const s of sp||[]){const tg=(s[2]||'').split(',');const nm='「'+s[0]+'」';
    if(tg.includes('interrupt')&&!has('dp',s[0]))R.dp.push(nm+' 시전은 끊으세요.');
    for(const d of ['dispel-magic','dispel-curse','dispel-poison','dispel-disease'])if(tg.includes(d)&&!has('hl',s[0]))R.hl.push(nm+'은(는) '+TAGKO[d]+'하세요.');
    if((tg.includes('front')||tg.includes('wall'))&&!has('tk',s[0]))R.tk.push(nm+(tg.includes('wall')?' 때문에 벽을 등지고 잡으세요.':' — 보스 얼굴을 파티 반대쪽으로 돌리세요.'));
    if((tg.includes('avoid')||tg.includes('spread')||tg.includes('away'))&&!has('al',s[0]))R.al.unshift(nm+' '+(tg.includes('spread')?'— 흩어져 서세요.':tg.includes('away')?'— 떨어져 서세요.':'— 피하세요.'))}
  /* 할 일(~세요) 먼저, 설명은 뒤로 · 영어 괄호는 지움 */
  const act=t=>/세요|마세요|주세요|조심|↳/.test(t)?0:1;
  for(const r of ['tk','dp','hl','al','how']){R[r]=R[r].map((t,i)=>({t:t.replace(/\s*\((?=[A-Za-z]|\d+% [A-Za-z])[^)]*\)/g,''),i})).sort((a,b)=>act(a.t)-act(b.t)||a.i-b.i).map(x=>x.t)}
  return R}
const RNONE={tk:'공략에 따로 적힌 건 없어요. 보스를 잡고 파티 반대쪽으로 돌려 세우면 돼요.',dp:'공략에 따로 적힌 건 없어요. 탱커가 자리 잡은 뒤 보스에 집중하세요.',hl:'공략에 해제할 것이 따로 없어요. 탱커 체력 위주로 치유하세요.'};
/* 보스 펼침 내용: 기술 → 역할별 할 일(내 역할 강조) → 모두 알아 둘 것 → (안 보인 말만) 더 자세히 */
function bossBody(R,me,AB,c,WB){const shown=[];let h='';
  const nz=x=>String(x||'').replace(/\([^)]*\)/g,'').replace(/[^가-힣a-zA-Z0-9]/g,'');
  const bg=x=>{const b=new Set();for(let i=0;i<x.length-1;i++)b.add(x.slice(i,i+2));return b};
  const seen=t=>{const L=bg(nz(t));if(!L.size)return true;const P=bg(nz(shown.join(' ')));let n=0;L.forEach(x=>{if(P.has(x))n++});return n/L.size>.72};
  if(R.how&&R.how.length){h+='<div class="rb-how"><b>🔑 만나는 법</b><ul>'+R.how.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>';shown.push(...R.how)}
  if(WB&&WB.tip&&WB.full){h+='<div class="rb-wy"><b>⚔️ 실제로 잡은 기록</b><p>'+esc(WB.tip)+'</p><small>wythic.com</small></div>';shown.push(WB.tip)}
  if(AB.length){h+=abList(AB,c,me);AB.forEach(a=>shown.push(a.n+' '+a.x))}
  else if(WB&&WB.tip&&!WB.full){h+='<div class="rb-wy"><b>⚔️ 우두머리 기술 · 공략</b><p>'+esc(WB.tip)+'</p><small>wythic.com</small></div>';shown.push(WB.tip)}
  const doOf=a=>{const i=a.x.indexOf('→');return (i<0?a.x:a.x.slice(i+1)).trim()};
  const fromAB=r=>AB.filter(a=>(a.t==='dis'?(r===me?abCan(a,c).has(c.cls):r==='hl'):r===me?abMine(a,c,me):a.w.includes(r))).map(a=>{const sp=r===me&&abCan(a,c).get(c.cls);return '<b>'+esc(a.n)+'</b> '+(sp?'→ <u>'+esc(sp)+'</u>':esc(doOf(a)))});
  const NONE={tk:'보스를 일행 반대로 돌리고 어그로 유지',dp:'쫄 먼저, 보스는 그다음',hl:'탱커 위주로 치유'};
  const ord=[me,...['tk','dp','hl'].filter(r=>r!==me)];
  /* 역할 칸: 위 기술 목록과 같은 말은 다시 쓰지 않고 이름만, 공략 글에서 새로운 말만 문장으로 */
  const abN=r=>AB.filter(a=>(a.t==='dis'?(r===me?abCan(a,c).has(c.cls):r==='hl'):r===me?abMine(a,c,me):a.w.includes(r)));
  h+='<div class="rtk">'+ord.map(r=>{const mine=r===me;const N=abN(r);const raw=(R[r]||[]).filter(t=>!seen(t)).slice(0,mine?3:2);raw.forEach(t=>shown.push(t));
      const nm=N.length?'<div class="rtn"><span>'+(mine?'위 「내 일」':'위 기술')+'</span>'+N.map(a=>'<i class="abk k-'+a.t+' wi">'+abIc(a)+esc(a.n)+(mine&&abCan(a,c).get(c.cls)?' · '+esc(abCan(a,c).get(c.cls)):'')+'</i>').join('')+'</div>':'';
      return '<div class="rtr'+(mine?' me':'')+'">'+ricon(r)+'<div class="rb-t"><b>'+RNM[r]+(mine?' · 내 할 일':'')+'</b>'+nm+(raw.length?'<ul>'+raw.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':N.length?'':'<p>'+NONE[r]+'</p>')+'</div></div>'}).join('')+'</div>';
  const al=(R.al||[]).filter(t=>!seen(t)).slice(0,3);
  if(al.length){h+='<div class="rtr al">'+ricon('al')+'<div class="rb-t"><b>모두 알아 둘 것</b><ul>'+al.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div></div>';shown.push(...al)}
  /* 위에 안 나온 말만 「더 자세히」로 */
  const ex=[];['tk','dp','hl','al'].forEach(r=>(R[r]||[]).forEach(t=>{if(!seen(t)){ex.push([r,t]);shown.push(t)}}));
  const wy=AB.length&&WB&&WB.tip&&!seen(WB.tip)?WB.tip:'';
  if(ex.length||wy)h+='<details class="more3"><summary>더 자세히 '+(ex.length+(wy?1:0))+'</summary>'+(ex.length?'<ul class="exl">'+ex.map(([r,t])=>'<li>'+ricon(r,'sm')+esc(t)+'</li>').join('')+'</ul>':'')+(wy?'<p class="wyp"><b>wythic</b> '+esc(wy)+'</p>':'')+'</details>';
  return '<div class="rbox">'+h+'</div>'}
function roleBox(R,me){/* 내 역할 먼저, 나머지는 한 줄씩 */
  const ord=[me,...['tk','dp','hl'].filter(r=>r!==me)];let h='<div class="rbox">'+(R.how&&R.how.length?'<div class="rb-how"><b>🔑 만나는 법</b><ul>'+R.how.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>':'');
  for(const r of ord){const L=R[r];const mine=r===me;if(!mine&&!L.length)continue;
    h+='<div class="rb-r'+(mine?' me':'')+'">'+ricon(r)+'<div class="rb-t"><b>'+RNM[r]+(mine?' (나)':'')+'</b>'+(L.length?'<ul>'+L.slice(0,mine?4:2).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+(L.length>(mine?4:2)?'<span class="mute">+'+(L.length-(mine?4:2))+'개 더 (설명 전체 보기)</span>':''):'<p>'+RNONE[r]+'</p>')+'</div></div>'}
  if(R.al.length)h+='<div class="rb-r al">'+ricon('al')+'<div class="rb-t"><b>모두 알아 둘 것</b><ul>'+R.al.slice(0,3).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div></div>';
  return h+'</div>'}
function roleLines(txt,max){/* 문장마다 역할 표시: 🛡️ 탱커 · 💚 힐러 · ⚡ 끊기 · 나머지는 • */
  const S=(txt||'').split(/(?<=[.다요])\s+/).map(t=>t.trim()).filter(Boolean);
  const kind=t=>/탱커|어그로|도발|정면/.test(t)?'tk':/끊/.test(t)?'it':/힐러|독 해제|저주 해제|마법 해제|질병|해독/.test(t)?'hl':'';
  const IC={tk:'🛡️',it:'⚡',hl:'💚','':'•'};const rank={tk:0,it:1,hl:2,'':3};
  let L=S.map((t,i)=>({t,k:kind(t),i}));if(max&&L.length>max)L=L.sort((a,b)=>rank[a.k]-rank[b.k]||a.i-b.i).slice(0,max).sort((a,b)=>a.i-b.i);
  return L.map(x=>'<li class="'+x.k+'"><i>'+IC[x.k]+'</i><span>'+esc(x.t)+'</span></li>').join('')}
/* 단계마다 무엇을 조심할지 아이콘으로 */
function stepFlags(st,fb){if(!/우두머리|희귀/.test(st.type||''))return [];const t=[st.note,st.tip,fb&&fb.tac,...(fb&&fb.sp||[]).map(x=>x[0]+' '+x[1]+' '+(x[2]||''))].join(' ');const F=[];
  if(roleSplit([fb&&fb.tac,st.note],[]).how.length)F.push(['how','🔑','만나는 법 있음']);
  if(/끊(?:으세요|으면|어 ?주|습니다|기|고 )|반드시 끊|꼭 끊|interrupt/.test(t))F.push(['it','⚡','끊기']);
  if(/(?<!무장 )해제(?!될)|해독|dispel|(?<![가-힣])독 |저주|질병/.test(t))F.push(['hl','💚','해제']);
  if(/탱커|기절|정면|어그로|방어도|무장 해제/.test(t))F.push(['tk','🛡️','탱커 주의']);
  if(/쫄|불러(?! 일으)|소환(?!사)|합류|호위병/.test(t)&&!/퀘스트로 불러/.test(t))F.push(['ad','👥','쫄 나옴']);
  if(/피하|바닥 ?(?:불|의 불|에 남|웅덩이|장판)|흩어(?:져|지)|떨어져 서|avoid|spread/.test(t))F.push(['mv','🏃','피하기']);
  return F}
function stepFloor(g){/* 지도 핀 번호로 단계가 몇 층인지 */const m={};(g.floors||[]).forEach(f=>f.pins.forEach(p=>{const n=parseInt(p.t);if(/^\d+!?$/.test(p.t||'')&&!m[n])m[n]=f}));return m}
/* 던전 가는 길: 입구 좌표(/way 복사)·얼라 길·열쇠·고친 내용 (data/guides/dungeon-access.json → acc) */
function dgAcc(g){const a=g&&g.acc;if(!a||!PV)return '';const E=a.ent||[],K=a.key||[],F=a.fix||[];const xy=e=>(+e[2]).toFixed(1)+', '+(+e[3]).toFixed(1);
  const sub=[E[0]?E[0][1]+' '+xy(E[0]):'',K.length?'준비 '+K.length:'',F.length?'고친 내용 '+F.length:''].filter(Boolean).join(' · ');
  return '<details class="acc2"'+(ui.accOpen?' open':'')+'><summary><span class="ic" style="background-image:url('+ICO('inv_misc_map_01')+')"></span><span class="m"><b>가는 길</b><small>'+esc(sub)+'</small></span><i>⌄</i></summary><div class="acb">'
   +(E.length?'<div class="aw">'+E.map(e=>'<button data-a="waycp" data-k="'+esc('/way '+e[1]+' '+(+e[2]).toFixed(1)+' '+(+e[3]).toFixed(1))+'"><span><b>'+esc(e[0])+'</b><small>'+esc(e[1])+' '+xy(e)+'</small></span><em>복사</em></button>').join('')+'</div>':'')
   +(a.go?'<p class="ago">'+esc(a.go)+'</p>':'')+(K.length?'<ul class="akey">'+K.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')
   +(F.length?'<div class="afix"><b>고친 내용</b>'+F.map(f=>'<p><time>'+esc(f[0])+'</time>'+esc(f[1])+'</p>').join('')+'</div>':'')
   +(a.chk?'<p class="achk">확인 전 · '+esc(a.chk)+'</p>':'')
   +'<p class="mute src">복사하면 /way 좌표가 돼요. TomTom 같은 길찾기 애드온이 있으면 채팅창에 붙여 넣어 화살표를 띄워요.</p></div></details>'}
/* 던전에서 나오는 제작법 (data/guides/recipe-drops.json → rcp): 내 전문기술 것을 위로 — 미리보기 */
function dgRcp(g){const R=g&&g.rcp;if(!R||!PV)return '';const c=me();const mine=p=>(c.profs||[]).includes(p)||(c.profLv||{})[p]!=null;
  const S=R.slice().sort((a,b)=>(mine(b[3])-mine(a[3]))||((b[4]||0)-(a[4]||0)));const n=S.filter(r=>mine(r[3])).length;
  return '<details class="rcp2"'+(n?' open':'')+'><summary><span class="m"><b>이 던전 제작법 '+R.length+'</b><small>'+(n?'내 전문기술 '+n+'개':'보스가 떨구는 도면·주문식')+'</small></span><i>⌄</i></summary>'
   +S.map(r=>'<div class="rcr'+(mine(r[3])?' my':'')+'"><span class="m"><b>'+esc(r[2])+'</b><small>'+esc(r[0])+' · '+esc(r[3])+'</small></span><em>'+(r[4]!=null?r[4]+'%':'확률 기록 없음')+'</em></div>').join('')
   +'<p class="mute src">드랍률은 와우헤드 집계라 표본이 작아요 · 와우보초 전문기술 가이드 정리</p></details>'}
function dgPrep(g){if(!g)return '';return (g.prep&&g.prep.length?'<details class="warn2"><summary><span class="ic" style="background-image:url('+ICO('inv_misc_book_09')+')"></span>들어가기 전에 알아 둘 것 '+g.prep.length+'개<i>⌄</i></summary><ul>'+g.prep.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details>':'')+(g.src?'<p class="mute src">📝 '+esc(g.src)+'</p>':'')}
/* 미리보기 던전 지도(와우보초식): 길(입구→보스) · 풀 번호(길 따라 묶은 추정) · 몹마다 종족 그림 · 순찰 움직임 · 확대·크게 보기 */
const MTY={1:'짐승',2:'용족',3:'악마',4:'정령',5:'거인',6:'언데드',7:'인간형',9:'기계',10:'토템'};
/* 풀 색: MDT·FDT 기본 팔레트(High Contrast) 순서 그대로 — 1 자홍 · 2 민트 · 3 빨강 · 4 파랑 · 5 노랑 · 6 초록 · 7 분홍 · 8 하늘 · 9 주황 · 10 남색 · 11 연두 */
const PCOL=['#ff3eff','#3eff9f','#ff3e3e','#3e9fff','#fffc3e','#3eff3e','#ff3e9f','#3effff','#ff9b3e','#6262ff','#a2ff3e'];
const pCol=n=>n?PCOL[(n-1)%PCOL.length]:'#7a756b';
const MGLY={7:'<path d="M12 3.2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6.5 21v-5.2c0-3 2.4-5.3 5.5-5.3s5.5 2.3 5.5 5.3V21z"/>',
 5:'<path d="M12 2.5a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4zM3.5 21l1-6.5C5 11.5 8 9.8 12 9.8s7 1.7 7.5 4.7l1 6.5z"/>',
 1:'<path d="M12 12.6c3 0 5.6 2.7 5.6 5.1 0 2-1.6 2.6-3 2.2-1-.3-1.6-.6-2.6-.6s-1.6.3-2.6.6c-1.4.4-3-.2-3-2.2 0-2.4 2.6-5.1 5.6-5.1zM5.4 7.6a2 2.5 0 1 1 0 5 2 2.5 0 0 1 0-5zm13.2 0a2 2.5 0 1 1 0 5 2 2.5 0 0 1 0-5zM9 3a2 2.6 0 1 1 0 5.2A2 2.6 0 0 1 9 3zm6 0a2 2.6 0 1 1 0 5.2A2 2.6 0 0 1 15 3z"/>',
 6:'<path fill-rule="evenodd" d="M12 3c4.4 0 7.5 3 7.5 7.2 0 2.6-1.3 4.3-3 5.2V19h-2.2v-2h-1.3v2h-2v-2H9.7v2H7.5v-3.6c-1.7-.9-3-2.6-3-5.2C4.5 6 7.6 3 12 3zM9 9.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm6 0a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z"/>',
 4:'<path d="M12 2.5c1 3 4.8 5.3 4.8 10.2A4.8 4.8 0 0 1 12 21.5a4.8 4.8 0 0 1-4.8-4.8c0-2.5 1.3-3.8 2.3-5 .3 1.6 1 2.6 2 3 0-3.6 1.6-7 .5-12.2z"/>',
 3:'<path d="M4 3c.5 3 2 5 4.2 6A6 6 0 0 0 6 13.5C6 17.6 8.7 21 12 21s6-3.4 6-7.5a6 6 0 0 0-2.2-4.5C18 8 19.5 6 20 3c-2 1.8-4.3 2.8-8 2.8S6 4.8 4 3z"/>',
 2:'<path d="M2.5 17.5c3.6-.4 6.4-2.6 8-6L12 21l1.5-9.5c1.6 3.4 4.4 5.6 8 6-2.2-2.2-3.3-5.8-3.3-9.6-1.8 1.6-3.6 2.4-6.2 2.4s-4.4-.8-6.2-2.4c0 3.8-1.1 7.4-3.3 9.6z"/>',
 9:'<path fill-rule="evenodd" d="M10.5 2h3l.5 2.6 2 .8 2.2-1.5 2.1 2.1-1.5 2.2.8 2 2.6.5v3l-2.6.5-.8 2 1.5 2.2-2.1 2.1-2.2-1.5-2 .8-.5 2.6h-3l-.5-2.6-2-.8-2.2 1.5-2.1-2.1 1.5-2.2-.8-2L2 13.5v-3l2.6-.5.8-2-1.5-2.2 2.1-2.1 2.2 1.5 2-.8zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z"/>',
 0:'<path d="M12 5l7 7-7 7-7-7z"/>'};
function mobRk(r){return r===4||r===2?'r':r>=1?'e':'n'}
function conCol(my,lv){const d=lv-my;if(d>=5)return 'c-red';if(d>=3)return 'c-org';if(d>=-2)return 'c-yel';const gr=my<=5?0:my<40?my-Math.floor(my/10)-5:my<60?my-Math.floor(my/5)-1:51;return lv>gr?'c-grn':'c-gry'}
/* 풀 계획: 던전마다 c.dgp[slug]={s:자료 서명,p:[[\'층:무리\',…],…],k:지금 풀,lv:묶기 정도}. 없으면 길 따라 자동(보통) */
let DGX=null;
/* 탱 풀 짜기는 풀 계획이 붙은 위에서 본 지도(DGX.pl)에서만 — 예전 지도엔 길찾기 그림(nav)이 없어 navLoad 오류로 화면이 멈추고, 그 상태에서 누른 무리가 저장된 풀 계획을 바꿨음 */
const dpmOn=()=>!!(ui.dpm&&DGX&&DGX.pl);
const DPS={1:{w:3,g:28,d:14,t:'안전'},2:{w:5,g:42,d:20,t:'보통'},3:{w:8,g:65,d:30,t:'많이'}};
const mRkW=r=>r===4||r===2?1.5:r>=1?1:.4;
function packW(m){return m[7].reduce((s,x)=>s+x[1]*mRkW(x[2]),0)+Math.max(0,m[2]-m[7].reduce((s,x)=>s+x[1],0))*.6}
function packYd(f,a,b){const sx=(f.sc||300)/100,sy=(f.sc||300)*(f.h/f.w)/100;let d=1e9;const A=a[9]&&a[9].length?a[9]:[[a[0],a[1]]],B=b[9]&&b[9].length?b[9]:[[b[0],b[1]]];A.forEach(p=>B.forEach(q=>{d=Math.min(d,Math.hypot((p[0]-q[0])*sx,(p[1]-q[1])*sy))}));return d}
function dgSig(fl){return fl.map(f=>f.mob?f.mob.p.length:0).join('.')}
function dgAuto(fl,lv){const S=DPS[lv]||DPS[2];const C=[];fl.forEach((f,fi)=>f.mob&&f.mob.p.forEach((m,i)=>{if(m.length>10&&m[10]>0)C.push({fi,i,m,pos:m.length>11?m[11]:0})}));
  C.sort((a,b)=>a.fi-b.fi||a.pos-b.pos);const out=[];let cur=null;
  C.forEach(x=>{const w=packW(x.m);const f=fl[x.fi];
    if(cur&&cur.fi===x.fi&&cur.w+w<=S.w+.01&&x.pos-cur.p0<=S.g&&cur.ms.some(m=>packYd(f,m,x.m)<=S.d)){cur.k.push(x.fi+':'+x.i);cur.w+=w;cur.ms.push(x.m)}
    else{cur={fi:x.fi,p0:x.pos,w,k:[x.fi+':'+x.i],ms:[x.m]};out.push(cur)}});
  return out.map(g=>g.k)}
/* 계획 키가 지금 몹 자료에 있는지: 무리 「층:무리」 · 몹 하나 「층:무리:몹」 · 보스 「b:층:번호」 */
function dpKeyOk(fl,k){const q=String(k).split(':');if(q[0]==='b'){const f=fl[+q[1]];return q.length===3&&!!f&&parseInt(q[2])>0}const [fi,i,j]=q.map(Number);const f=fl[fi];const m=f&&f.mob&&f.mob.p[i];if(!m||q.length>3)return false;return q.length<3||(j>=0&&j<((m[9]&&m[9].length)||1))}
/* 몹 자료가 바뀐 계획(저장한 서명 P.s ≠ 지금 dgSig): 층마다 무리 수를 견줘 무리 수가 그대로인 층의 풀·몹과 보스·그림·표식은 살리고, 바뀐 층의 무리 키만 뺀 복사본.
   원본은 건드리지 않음(처음 고칠 때 c.dgpOld에 따로 남김 — dpKeep). 예전엔 서명이 조금만 달라도 빈 계획을 말없이 보여 주고, 몹을 한 번 누르면 예전 계획을 통째로 덮어썼음 */
function dpMigrate(P,fl){const S=String(P.s||'').split('.'),N=dgSig(fl).split('.');const same=fi=>S[fi]!=null&&S[fi]===N[fi];
  const ok=k=>{const q=String(k).split(':');return (q[0]==='b'||same(+q[0]))&&dpKeyOk(fl,k)};let lost=0;const lostF=new Set(),lostP=new Set();
  const Q=Object.assign({},P,{s:N.join('.'),p:P.p.map(ks=>Array.isArray(ks)?ks.filter(k=>{if(ok(k))return true;lost++;const q=String(k).split(':');lostF.add(+q[0]);lostP.add(q[0]+':'+q[1]);return false}):[])});
  if(P.x){Q.x=P.x.filter(ok);if(!Q.x.length)delete Q.x}
  if(P.mk){Q.mk={};for(const k in P.mk){const q=k.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))Q.mk[k]=P.mk[k];else lostF.add(+(q[0]==='b'?q[1]:q[0]))}if(!Object.keys(Q.mk).length)delete Q.mk}
  if(P.o){Q.o=P.o.filter(o=>o&&fl[o.f]);if(!Q.o.length)delete Q.o}
  /* 표식·뺀 몹·그림이 빠진 것도 잃은 것으로(백업·알림) — 풀에 안 든 몹 표식만 빠지면 백업 없이 사라졌음 */const lostMk=Object.keys(P.mk||{}).length-Object.keys(Q.mk||{}).length+(P.x||[]).length-(Q.x||[]).length+(P.o||[]).length-(Q.o||[]).length;
  Q.stale={s:P.s,lost:lost+lostMk,np:lostP.size,mk:lostMk,fl:[...lostF].filter(x=>x>=0).sort((a,b)=>a-b)};return Q}
/* 예전 서명 계획을 처음 바꾸기 전에 원본을 캐릭터 안 c.dgpOld[던전]에 남김(같은 것은 한 번만 · 3개까지) — 연동·백업에 같이 실려 감 */
function dpKeep(c,slug,fl){const R=c&&c.dgp&&c.dgp[slug];if(!R||!Array.isArray(R.p)||R.s===dgSig(fl))return;/* 옮겨도 잃는 게 없으면 남기지 않음(자리만 차지해 정말 필요한 백업을 밀어냈음) */if(!dpMigrate(R,fl).stale.lost)return;const js=JSON.stringify(R);c.dgpOld=c.dgpOld||{};const L=c.dgpOld[slug]=c.dgpOld[slug]||[];
  if(L.some(x=>JSON.stringify(x.p)===js))return;const Rt=dpRoutes(c,slug);L.unshift({s:R.s,n:((Rt.L[Rt.i]||{}).n)||'내 루트',t:Date.now(),p:JSON.parse(js)});L.length=Math.min(L.length,5)}
function dgPlan(c,slug,fl){const sig=dgSig(fl);const P0=c&&c.dgp&&c.dgp[slug];const P=P0&&P0.s!==sig&&Array.isArray(P0.p)?dpMigrate(P0,fl):P0;if(P&&P.s===sig&&Array.isArray(P.p)){
  /* 빈 풀은 탱 풀 짜기에서 지금 고른 빈 풀(＋ 새 풀 등)만 남김 — 예전엔 비워 둔 채 떠난 풀이 저장에 남아 풀 번호가 1,3,4…로 건너뛰고 새로고침 뒤에도 그대로였음.
     복사본을 돌려줌(그릴 때 정하는 지금 풀 k가 저장된 계획에 섞이지 않게) */
  /* 없는 무리·몹을 가리키는 키는 읽을 때부터 뺌(풀 수·지도·내보내기가 같은 키를 보게) — 저장본은 다음에 고칠 때 깨끗해짐 */
  const nw=ui.dpm&&ui.dpNew===slug?(ui.dpkI||0):-1;const ok=k=>dpKeyOk(fl,k);const Q=Object.assign({},P,{p:P.p.map(x=>Array.isArray(x)?x.filter(ok):[]).filter((x,j)=>x.length||j===nw)});
  if(P.x){Q.x=P.x.filter(ok);if(!Q.x.length)delete Q.x}if(P.mk){const M={};for(const k in P.mk){const q=k.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))M[k]=P.mk[k]}Q.mk=M}return Q}
  /* 저장된 계획이 없으면 빈 계획 — 예전엔 자동 추천 번호(1, 2, 3…)가 먼저 붙어 있어 탱이 직접 묶을 수 없었음(용현 「올가미로 자유롭게」). 자동 묶기는 버튼으로만 */
  return {s:sig,p:[],k:0,lv:2,empty:1}}
function dgPlanEdit(fn){if(!DGX||!DGX.pl)return;const c=DGX.c;dpUndoPush();const P=JSON.parse(JSON.stringify(dgPlan(c,DGX.slug,DGX.fl)));delete P.auto;/* 빈 계획 표시는 고치는 순간 없앰(남으면 「모두 지우기」가 안 보였음) */delete P.empty;delete P.stale;delete P.rest;P.k=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1));fn(P);
  /* 빈 풀은 지금 풀만 남김 · 지금 풀 번호 맞춤 */
  /* 몹이 다 빠진 무리 키(몹마다 다른 풀로 옮기거나 다 뺀 무리)는 지움 — 남으면 몹 없는 풀이 목록엔 안 보이면서 번호만 차지했음(1풀 없이 2풀부터) */
  /* 없는 무리·몹·층을 가리키는 키(자료가 바뀐 뒤 남은 것)는 지움 — 남으면 몹 없는 「빈 풀」이 번호를 차지하고 저장에도 계속 남았음 */
  P.p.forEach(ks=>{for(let a=ks.length-1;a>=0;a--)if(!dpKeyOk(DGX.fl,ks[a]))ks.splice(a,1)});if(P.mk)Object.keys(P.mk).forEach(k=>{const q=k.split(':');if(!dpKeyOk(DGX.fl,q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))delete P.mk[k]});
  {const I0=planIdx(P);const X0=new Set(P.x||[]);P.p.forEach(ks=>{for(let a=ks.length-1;a>=0;a--){const q=ks[a].split(':');if(q.length!==2||q[0]==='b')continue;const f=DGX.fl[+q[0]];const m=f&&f.mob&&f.mob.p[+q[1]];if(!m)continue;const n=(m[9]&&m[9].length)||1;let left=0;for(let j=0;j<n;j++){const mk=ks[a]+':'+j;if(I0[mk]==null&&!X0.has(mk))left++}if(!left)ks.splice(a,1)}})}
  if(P.x){const I0=planIdx(P);P.x=P.x.filter(k=>I0[k]==null&&I0[mkPack(k)]!=null);if(!P.x.length)delete P.x}if(P.mk&&!Object.keys(P.mk).length)delete P.mk;
  const keep=[];let nk=P.k;P.p.forEach((x,j)=>{if(x.length||j===P.k)keep.push(x);else if(j<P.k)nk--});P.p=keep;if(!P.p.length)P.p=[[]];P.k=Math.max(0,Math.min(nk,P.p.length-1));ui.dpkI=P.k;ui.dpNew=P.p[P.k].length?null:DGX.slug;delete P.k;
  dpKeep(c,DGX.slug,DGX.fl);c.dgp=c.dgp||{};c.dgp[DGX.slug]=P;save()}
/* 고른 풀이 지금 층에 없으면 그 풀의 층으로 — 「이 풀 지우기」·「앞 풀과 합치기」 뒤 다른 층 풀이 골라져도 지도가 예전 층에 남았음 */
function dpFloor(){if(!DGX||!DGX.pl)return;const P=dgPlan(DGX.c,DGX.slug,DGX.fl);ui.dpkI=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1));const L=planMs(P,ui.dpkI);if(L.length&&!L.some(x=>x[3]===(ui.dfloor||0)))ui.dfloor=L[0][3]}
function planIdx(P){const I={};P.p.forEach((ks,j)=>ks.forEach(k=>{I[k]=j}));return I}
function planNo(fi,i){if(!DGX||!DGX.P)return 0;let j=DGX.I[fi+':'+i];if(j==null&&DGX.IP)j=DGX.IP[fi+':'+i];return j==null?0:j+1}
/* 무리째 j번 풀로(그 무리 몹 키·뺀 표시 모두 정리) */
function dpPackTo(P,k,j){P.p.forEach(x=>{for(let i=x.length-1;i>=0;i--)if(x[i]===k||x[i].startsWith(k+':'))x.splice(i,1)});if(P.x){P.x=P.x.filter(y=>!y.startsWith(k+':'));if(!P.x.length)delete P.x}if(j>=0){(P.p[j]=P.p[j]||[]).push(k)}}
/* 몹 하나 j번 풀로(j<0 = 어느 풀에도 안 넣음) */
function dpMobTo(P,mk,j){const pk=mkPack(mk);P.p.forEach(x=>{const i=x.indexOf(mk);if(i>=0)x.splice(i,1)});P.x=(P.x||[]).filter(y=>y!==mk);const pj=P.p.findIndex(x=>x.includes(pk));
  if(j<0){if(pj>=0)P.x.push(mk)}else if(pj!==j){(P.p[j]=P.p[j]||[]).push(mk);}if(!P.x.length)delete P.x}
function dpMobToggle(mk){dgPlanEdit(P=>{const n=(()=>{const I=planIdx(P);if(I[mk]!=null)return I[mk];if((P.x||[]).includes(mk))return -1;const v=I[mkPack(mk)];return v==null?-1:v})();dpMobTo(P,mk,n===P.k?-1:P.k);delete P.auto2;delete P.rp})}
/* 공격대 표식 8가지(게임 순서 1 별 … 8 해골) */
const RTN=['','별','동그라미','다이아몬드','세모','달','네모','가위표','해골'];
const RTC=['','#ffd200','#ff8c1a','#c35bff','#3fd13f','#cfd8e0','#2f8fff','#ff3b3b','#f4f4f4'];
const RTP=['','M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8Z','M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z','M12 2.5 19.5 12 12 21.5 4.5 12Z','M12 3.5 21 20H3Z','M14.5 3.2a9 9 0 1 0 6.3 13.6A7.5 7.5 0 1 1 14.5 3.2Z','M4.5 4.5h15v15h-15Z','M6.3 3.8 12 9.5l5.7-5.7 2.5 2.5L14.5 12l5.7 5.7-2.5 2.5L12 14.5l-5.7 5.7-2.5-2.5L9.5 12 3.8 6.3Z','M12 3c4.4 0 8 3.2 8 7.2 0 2.5-1.4 4.2-3 5.2V19h-2.2v-2h-1.6v2h-2.4v-2H9.2v2H7v-3.6c-1.6-1-3-2.7-3-5.2C4 6.2 7.6 3 12 3Zm-3 6.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm6 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z'];
const rtIco=n=>n>=1&&n<=8?'<svg viewBox="0 0 24 24" aria-label="'+RTN[n]+'"><path d="'+RTP[n]+'" style="fill:'+RTC[n]+'"/></svg>':'';
/* 몹 하나씩(MDT Ctrl+누르기): 계획 키 「층:무리:몹」, 무리째 든 풀에서 뺀 몹은 P.x, 보스는 「b:층:핀」 */
function planNoP(fi,i,j){if(!DGX||!DGX.P)return 0;const mk=fi+':'+i+':'+j;let v=DGX.I[mk];if(v!=null)return v+1;if(DGX.X&&DGX.X.has(mk))return 0;v=DGX.I[fi+':'+i];return v==null?0:v+1}
function planIdxP(I){const o={};Object.keys(I).forEach(k=>{const a=k.split(':');if(a.length===3&&a[0]!=='b'){const pk=a[0]+':'+a[1];if(o[pk]==null||I[k]<o[pk])o[pk]=I[k]}});return o}
function dgxSet(P){DGX.P=P;DGX.I=planIdx(P);DGX.IP=planIdxP(DGX.I);DGX.X=new Set(P.x||[])}
function mSub(m,js){const T=[],tm={};const q=js.map(j=>{const p=m[9][j];const x=m[7][p[2]]||m[7][0]||['?',1,0,m[5],m[6],0];let ni=tm[p[2]];if(ni==null){ni=tm[p[2]]=T.length;T.push([x[0],0,x[2],x[3],x[4],x[5]])}T[ni][1]++;return [p[0],p[1],ni]});
  const s=m.slice();s[0]=q.reduce((a,p)=>a+p[0],0)/q.length;s[1]=q.reduce((a,p)=>a+p[1],0)/q.length;s[2]=q.length;s[4]=T.reduce((a,x)=>a+(x[2]>=1&&x[2]!==4?x[1]:0),0);s[7]=T;s[9]=q;s._sub=1;return s}
const mkPack=k=>k.split(':').slice(0,2).join(':');
const MODK=typeof navigator!=='undefined'&&/Mac|iPhone|iPad/.test(navigator.platform||'')?'⌘':'Ctrl';
const kFl=k=>{const q=String(k).split(':');return q[0]==='b'?+q[1]:+q[0]};
function planMs(P,j){const L=[];const I=DGX&&DGX.P===P&&DGX.I?DGX.I:planIdx(P);const X=DGX&&DGX.P===P&&DGX.X?DGX.X:new Set(P.x||[]);
  (P.p[j]||[]).forEach(k=>{const a=k.split(':');if(a[0]==='b')return;const fi=+a[0],i=+a[1];const f=DGX.fl[fi];const m=f&&f.mob&&f.mob.p[i];if(!m)return;
    if(a.length>2){const jj=+a[2];if(m[9]&&m[9][jj])L.push([mSub(m,[jj]),i,f,fi,k]);else if(!(m[9]&&m[9].length)&&jj===0)L.push([m,i,f,fi,k]);return}
    if(!(m[9]&&m[9].length)){L.push([m,i,f,fi,k]);return}
    const keep=[];m[9].forEach((q,jj)=>{const mk=k+':'+jj;if(X.has(mk)||I[mk]!=null)return;keep.push(jj)});
    if(keep.length===m[9].length)L.push([m,i,f,fi,k]);else if(keep.length)L.push([mSub(m,keep),i,f,fi,k])});return L}
function planBs(P,j){return (P.p[j]||[]).filter(k=>k.slice(0,2)==='b:').map(k=>{const [,fi,t]=k.split(':');const f=DGX.fl[+fi];const n=parseInt(t);const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];const st=S.find(x=>x.n===n);
  return {k,fi:+fi,t,n,id:f&&f.pid?f.pid[String(n)]:0,nm:st?st.nm:('보스 '+n)}})}
function dangerOf(L,my){let w=0;L.forEach(([m])=>{m[7].forEach(x=>{const hi=x[4]!=null?x[4]:m[6];w+=x[1]*mRkW(x[2])*Math.max(.5,Math.min(2,1+.12*(hi-my)))})});
  return w<=2.5?['쉬움','c-grn',1]:w<=4.5?['보통','c-yel',2]:w<=6.5?['위험','c-org',3]:['매우 위험','c-red',4]}
function selOf(m,fi,i){const n=planNo(fi,i);return n?'p:'+n:'k:'+fi+':'+i}
function mobBar(f){const on=ui.dmob!==0;const PM=dpmOn(),RPm=drpOn();const np=RPm?DGX.rp.mp.length:DGX&&DGX.P?DGX.P.p.filter(x=>x.length).length:0;
  return '<div class="mobtg">'+(DGX&&DGX.pl?'<div class="chips seg dpm"><button class="chip'+(!PM&&!RPm?' on':'')+'" data-a="dpm" data-k="0">지도 보기</button><button class="chip'+(PM?' on':'')+'" data-a="dpm" data-k="1">탱 풀 짜기</button>'+(DGX.rp?'<button class="chip'+(RPm?' on':'')+'" data-a="dpm" data-k="2">실제 판 재생</button>':'')+'</div>':'')
  +(PM||RPm?'':'<button class="chip'+(on?' on':'')+'" data-a="dmob">쫄 '+(on?'보이기':'숨김')+'</button>'+(on&&PVE?'<button class="chip'+(ui.dgrp!==0?' on':'')+'" data-a="dgrp">'+(ui.dgrp!==0?'무리로 보기':'몹 하나씩')+'</button>':''))
  +(RPm?'<span class="mleg"><i class="rtl"></i>풀 순서 길<i class="lgk cu"></i>지금 싸우는 풀<i class="rpe lg"></i>싸우는 몹<i class="mi lg dd"></i>끝낸 풀</span><button class="chip'+(ui.rpAll?' on':'')+'" data-a="rpall">안 잡은 무리도 '+(ui.rpAll?'보임':'숨김')+'</button>':PM?'<span class="mleg"><i class="mi lg off2"></i>가만히 있는 몹<i class="mi lg off2 rmr"></i>로머(파란 테)<i class="lgk"></i>묶은 풀<i class="lgk cu"></i>지금 풀<i class="rtl"></i>탱 동선</span>':on?'<span class="mleg">'+(PM?'<i class="mrt tk"></i>탱 동선':(f.route?'<i class="mrt"></i>길':''))+''+(PVE&&ui.dgrp!==0?'<i class="mgp lg">3</i>마릿수<i class="mgp lg el"></i>정예 있음<i class="mgp lg pt"></i>순찰 무리'+(DGX&&DGX.P&&DGX.P.p.some(x=>x.length)?'<i class="mgp lg off"></i>안 잡아도 됨':''):'<i class="mi lg" style="--c:'+PCOL[0]+'"></i>풀<i class="mi lg" style="--c:#7a756b"></i>안 잡음<i class="mi lg e" style="--c:#cfc6b2"></i>정예')+(f.mob.t.length?'<i class="mln"></i>순찰':'')+'</span>':'')
  +'<span class="mute">'+(np?'풀 '+np+' · ':'')+'무리 '+f.mob.p.length+' · 순찰 '+f.mob.t.length+'</span></div>'}
/* ── 탱 동선: 층 길찾기 칸 그림(data/dgmap/*-nav.png)을 받아 브라우저에서 풀 → 풀 길 찾기 ── */
const NAVC={},SEGC={};
function navLoad(f){const n=f.nav;if(!n)return null;if(NAVC[n.img])return NAVC[n.img]&&NAVC[n.img].ok?NAVC[n.img]:null;NAVC[n.img]={};const im=new Image();
  im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=n.gw;cv.height=n.gh;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,n.gw,n.gh).data;
    const N=n.gw*n.gh,R=new Uint8Array(N),G=new Uint8Array(N),A=new Uint8Array(N);for(let i=0;i<N;i++){R[i]=d[i*4];G[i]=d[i*4+1];A[i]=d[i*4+3]}
    NAVC[n.img]={ok:1,R,G,A,n};if((ui.dpm||ui.drp)&&ui.tab==='dungeon')rrMap(!!ui.dpm)/* 예전엔 rerender라 지도 스크롤이 0,0으로 돌아가 지금 풀이 가장자리에 놓였음 */}catch(e){NAVC[n.img]={bad:1}}};
  im.onerror=()=>{NAVC[n.img]={bad:1}};im.src=n.img;return null}
function navSnap(V,x,y){const n=V.n;const cx=Math.floor(x/n.kx),cy=Math.floor(y/n.ky);let best=-1,bd=1e9;for(let r=0;r<=12&&best<0;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=n.gw||Y>=n.gh)continue;const i=Y*n.gw+X;if(V.A[i]===255){const dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=i}}}return best}
function navPath(V,s,t){const n=V.n,W=n.gw,H=n.gh,N=W*H;const key=n.img+':'+s+':'+t;if(SEGC[key])return SEGC[key];
  const g=new Float64Array(N).fill(Infinity),pr=new Int32Array(N).fill(-1),cl=new Uint8Array(N);const hp=[],hf=[];
  const push=(i,f)=>{hp.push(i);hf.push(f);let k=hp.length-1;while(k>0){const p=(k-1)>>1;if(hf[p]<=hf[k])break;[hp[p],hp[k]]=[hp[k],hp[p]];[hf[p],hf[k]]=[hf[k],hf[p]];k=p}};
  const pop=()=>{const r=hp[0];const li=hp.pop(),lf=hf.pop();if(hp.length){hp[0]=li;hf[0]=lf;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<hp.length&&hf[a]<hf[m])m=a;if(b<hp.length&&hf[b]<hf[m])m=b;if(m===k)break;[hp[m],hp[k]]=[hp[k],hp[m]];[hf[m],hf[k]]=[hf[k],hf[m]];k=m}}return r};
  const tx=t%W,ty=(t/W)|0;const hh=i=>Math.hypot(i%W-tx,((i/W)|0)-ty);const dz=n.dz;
  g[s]=0;push(s,hh(s));const NB=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];let it=0;
  while(hp.length&&it<4e5){it++;const u=pop();if(cl[u])continue;cl[u]=1;if(u===t)break;const ux=u%W,uy=(u/W)|0;
    for(const [dx,dy,L] of NB){const X=ux+dx,Y=uy+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const v=Y*W+X;if(cl[v])continue;
      const au=V.A[u],av=V.A[v];let c;
      if(au===255&&av===255&&Math.abs(V.R[u]-V.R[v])*dz<=1.3*L)c=L*(1+(V.G[u]+V.G[v])/160);else if(au===128||av===128||(au===255&&av===255))c=L*120;else c=L*45;
      const ng=g[u]+c;if(ng<g[v]){g[v]=ng;pr[v]=u;push(v,ng+hh(v))}}}
  let r=null;if(isFinite(g[t])){const P=[];let k=t;while(k>=0){P.push(k);if(k===s)break;k=pr[k]}P.reverse();
    if(g[t]<=45*P.length*.5){let pts=P.map(i=>[(i%W+.5)*n.kx,(((i/W)|0)+.5)*n.ky]);pts=rdpPts(pts,.3);/* 걸음마다 1칸 또는 대각선 √2칸 — 예전엔 칸 수로만 세어 직선거리보다 짧게 나왔음 */let st=0;for(let i=1;i<P.length;i++)st+=(P[i]%W!==P[i-1]%W&&((P[i]/W)|0)!==((P[i-1]/W)|0))?Math.SQRT2:1;r={pts,yd:st*n.cy}}}
  SEGC[key]=r;return r}
function rdpPts(P,e){if(P.length<3)return P;const a=P[0],b=P[P.length-1];const ab=[b[0]-a[0],b[1]-a[1]];const n=Math.hypot(ab[0],ab[1])||1e-9;let mi=0,md=0;
  for(let i=1;i<P.length-1;i++){const d=Math.abs(ab[0]*(P[i][1]-a[1])-ab[1]*(P[i][0]-a[0]))/n;if(d>md){md=d;mi=i}}
  return md>e?rdpPts(P.slice(0,mi+1),e).slice(0,-1).concat(rdpPts(P.slice(mi),e)):[a,b]}
/* 이 층 정류장: 입구 → (계획 순서 풀 사이사이에 길 위치로 보스) */
function tankStops(f,fi){const P=DGX.P;const st=[];const ent=f.pins.find(p=>p.t==='입구');if(ent)st.push({x:ent.x,y:ent.y,k:'e'});
  const pulls=[];P.p.forEach((ks,j)=>{const L=planMs(P,j).filter(x=>x[3]===fi);if(!L.length)return;let sx=0,sy=0,c=0,pos=1e9;L.forEach(([m])=>{(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]).forEach(q=>{sx+=q[0];sy+=q[1];c++});if(m.length>11&&m[11]>=0)pos=Math.min(pos,m[11])});pulls.push({x:sx/c,y:sy/c,k:'p',j,pos})});
  const boss=f.pins.filter(p=>/^\d+!?$/.test(p.t)&&f.rpos&&f.rpos[p.t]!=null).map(p=>({x:p.x,y:p.y,k:'b',t:p.t,pos:f.rpos[p.t]})).sort((a,b)=>a.pos-b.pos);
  let bi=0;pulls.forEach(q=>{while(bi<boss.length&&boss[bi].pos<q.pos){st.push(boss[bi]);bi++}st.push(q)});while(bi<boss.length)st.push(boss[bi++]);return st}
function tankRoute(f,fi){const V=navLoad(f);if(!V)return null;const st=tankStops(f,fi);const segs=[];for(let i=1;i<st.length;i++){const a=navSnap(V,st[i-1].x,st[i-1].y),b=navSnap(V,st[i].x,st[i].y);
    const r=a>=0&&b>=0?navPath(V,a,b):null;const sx=(f.sc||300)/100,sy=sx*(f.h/f.w),stub=(p,q)=>Math.hypot((p.x-q[0])*sx,(p.y-q[1])*sy);/* 정류장 ↔ 가까운 길 칸 토막도 셈(짧은 구간이 직선보다 짧게 나오던 것) */
    segs.push({from:st[i-1],to:st[i],pts:r?[[st[i-1].x,st[i-1].y]].concat(r.pts,[[st[i].x,st[i].y]]):[[st[i-1].x,st[i-1].y],[st[i].x,st[i].y]],yd:r?r.yd+stub(st[i-1],r.pts[0])+stub(st[i],r.pts[r.pts.length-1]):null,ok:!!r})}return segs}
/* 탱 동선: 새로 찾아야 할 길(SEGC에 없는 구간)이 있으면 그 자리에서 찾지 않고 바로 뒤에 한 구간씩 찾은 다음 지도 칸만 다시 그림.
   몹을 누른 순간엔 묶음·번호가 바로 바뀌고 길 선은 다 찾으면 그려짐(찾는 동안엔 바로 전 길을 그대로 보여 줌).
   예전엔 누를 때마다 바뀐 풀 앞뒤 길(A*)을 그 자리에서 찾아, 큰 던전·느린 폰에서 한 번 누르는 데 0.2~0.4초가 더 걸렸음.
   올가미·그리기·지도 밀기·두 손가락 중이면 끝날 때까지 기다림(그리는 중에 지도가 바뀌지 않게) */
const TRL={};let TRQ=0;
/* 글을 쓰는 중(루트 이름·가져오기 코드·메모)·풀 줄을 끄는 중에도 기다림 — 예전 고침에선 지도 칸을 다시 그려 쓰던 글이 지워지고 초점이 빠졌음 */
const mapBusy=()=>!!(LS.on||DR.on||PD.on||GS.on||WZ.p||MBL.t||MD.on||document.querySelector('.dgL input:focus,.dgL textarea:focus,.dgL select:focus'));
function trMiss(V,st){for(let i=1;i<st.length;i++){const a=navSnap(V,st[i-1].x,st[i-1].y),b=navSnap(V,st[i].x,st[i].y);if(a>=0&&b>=0&&!((V.n.img+':'+a+':'+b) in SEGC))return [a,b]}return null}
function tankRouteQ(f,fi){const V=navLoad(f);if(!V)return null;if(!trMiss(V,tankStops(f,fi))){const T=tankRoute(f,fi);TRL[V.n.img+':'+fi]=T;return T}
  if(!TRQ){TRQ=1;requestAnimationFrame(()=>setTimeout(()=>trStep(f,fi),0))}/* 바뀐 묶음을 먼저 화면에 그린 뒤 */const o=TRL[V.n.img+':'+fi];if(!o)return null;const T=o.slice();T.stale=1;return T}
function trStep(f,fi){TRQ=0;if(!dpmOn()||ui.sheet||ui.tab!=='dungeon')return;/* 그새 층·던전이 바뀌었으면 지금 보이는 층으로 — 예전 고침에선 「탱 동선 계산 중…」으로 멈췄음 */{const cf=ui.dfloor||0,F=DGX&&DGX.fl&&DGX.fl[cf];if(!F)return;if(F!==f||cf!==fi){f=F;fi=cf}}if(mapBusy()){TRQ=1;setTimeout(()=>trStep(f,fi),150);return}
  const V=navLoad(f);if(!V)return;const m=trMiss(V,tankStops(f,fi));if(m){navPath(V,m[0],m[1]);TRQ=1;setTimeout(()=>trStep(f,fi),0);return}rrMap()}
/* ── 풀 묶음 도형(raider.io · keystone.guru처럼): 풀마다 몹 얼굴을 감싸는 또렷한 테두리(풀 색)·옅은 채움, 큰 흰 번호.
   30야드 넘게 떨어진 무리는 도형을 따로 그리고 도형끼리 점선으로 이음(체인). 예전 띠는 굵고 흐릿해 「묶인 느낌」이 없었음(용현) ── */
function kzR(W){const v=document.querySelector('.mapv');const z=ui.dz||1;const dw=(v&&v.clientWidth?v.clientWidth:Math.min(innerWidth,1000))*z;const px=((innerWidth>=900||z>1)?19:15)/2+5;return px*W/Math.max(200,dw)}
function kzGeo(f,ix,W,H){const M=f.mob,sx=(f.sc||300)/100,sy=sx*(f.h||100)/(f.w||100),r=kzR(W);
  const P=ix.map(i=>{if(i&&typeof i==='object'){const q=i.q;return {q,c:q.length?[q.reduce((a,v)=>a+v[0],0)/q.length,q.reduce((a,v)=>a+v[1],0)/q.length]:null}}const m=M.p[i];const q=m?(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]):[];return {q,c:q.length?[q.reduce((a,v)=>a+v[0],0)/q.length,q.reduce((a,v)=>a+v[1],0)/q.length]:null}}).filter(p=>p.c);
  if(!P.length)return null;const dd=(a,b)=>Math.hypot((a[0]-b[0])*sx,(a[1]-b[1])*sy);
  const g=P.map((_,i)=>i),fd=i=>g[i]===i?i:(g[i]=fd(g[i]));for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++)if(dd(P[a].c,P[b].c)<=30)g[fd(a)]=fd(b);
  const C={};P.forEach((p,i)=>{(C[fd(i)]=C[fd(i)]||[]).push(p)});
  const cl=Object.values(C).map(L=>{const pts=[];L.forEach(p=>p.q.forEach(v=>{const x=v[0]*W/100,y=v[1]*H/100;for(let k=0;k<12;k++){const a=k*Math.PI/6;pts.push([x+r*Math.cos(a),y+r*Math.sin(a)])}}));const hl=hull(pts);
    let top=hl[0];hl.forEach(q=>{if(q[1]<top[1])top=q});const cx=L.reduce((a,p)=>a+p.c[0],0)/L.length,cy=L.reduce((a,p)=>a+p.c[1],0)/L.length;return {hl,top,c:[cx,cy],n:L.length}});
  cl.sort((a,b)=>b.n-a.n);const links=[];const inT=[0],out=cl.map((_,i)=>i).slice(1);
  while(out.length){let b=null;inT.forEach(a=>out.forEach(o=>{const d=dd(cl[a].c,cl[o].c);if(!b||d<b[0])b=[d,a,o]}));inT.push(b[2]);out.splice(out.indexOf(b[2]),1);links.push([cl[b[1]].c,cl[b[2]].c])}
  return {cl,links,lab:[cl[0].top[0]/W*100,cl[0].top[1]/H*100]}}
function kzSvg(G,col,cls,W,H,n){if(!G)return '';let s='';const dn=n?' data-n="'+n+'"':'';G.links.forEach(([a,b])=>{s+='<line class="kzl '+cls+'"'+dn+' style="--c:'+col+'" x1="'+(a[0]*W/100).toFixed(1)+'" y1="'+(a[1]*H/100).toFixed(1)+'" x2="'+(b[0]*W/100).toFixed(1)+'" y2="'+(b[1]*H/100).toFixed(1)+'"/>'});
  G.cl.forEach(c=>{s+='<path class="kz '+cls+'"'+dn+' style="--c:'+col+'" d="M'+c.hl.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+'Z"/>'});return s}
function mobLayer(f,fi){const RQ=drpOn()&&DGX.rp.fl===fi?DGX.rp:null;if(!(PV&&f.mob&&(ui.dmob!==0||dpmOn()||RQ)))return '';const M=f.mob,W=f.w||100,H=f.h||100,sel=dpmOn()?'p:'+(DGX.P.k+1):RQ?null:ui.dmsel;const PM=dpmOn();const NO=RQ?rpNo:planNo;
  /* 풀 짜기·재생: 지금 풀(금색)·다음 풀(파란색)만 강조 */const FX=PM?planFocus(fi):null;const RS=RQ?rpState(RQ,RP.t):null;if(RQ)rpNo(fi,0);const FCs=new Set(FX?FX.c:[]),FNs=new Set(FX?FX.n:[]);const role=i=>FCs.has(i)?' fc':FNs.has(i)?' fn':'';
  const pt=new Set(M.t.map(t=>t[0]));const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;const GRP=PVE&&!PM&&!RQ&&ui.dgrp!==0;/* 짠 풀이 있을 때만 「안 잡아도 됨」(회색) — 없으면 다 회색이 돼 뜻이 없었음 */const GPL=GRP&&DGX&&DGX.P&&DGX.P.p.some(x=>x.length);
  const P2=q=>(q[0]*W/100).toFixed(1)+','+(q[1]*H/100).toFixed(1);
  let sv='<svg class="mobpat" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs>'+Object.entries(MGLY).map(([k,v])=>'<symbol id="mg'+k+'" viewBox="0 0 24 24">'+v+'</symbol>').join('')+'</defs>';
  /* 풀 묶음 테두리: 같은 풀 몹을 감싸는 둥근 띠(떨어진 무리를 묶으면 사이까지 이어져 체인으로 보임) */
  const PG={};M.p.forEach((m,i)=>{const n=NO(fi,i);if(!n)return;(PG[n]=PG[n]||[]).push(...(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]).map(q=>[q[0]*W/100,q[1]*H/100]))});
  const pad=Math.max(W,H)*.012;
  /* 풀마다 묶음 도형(지도 보기·풀 짜기) — 재생은 rpSvg가 지도 풀마다 그림 */const KZ={};if(!RQ){const IX={};M.p.forEach((m,i)=>{const q=m[9]&&m[9].length?m[9]:null;if(!q){const n=NO(fi,i);if(n)(IX[n]=IX[n]||[]).push(i);return}const G={};q.forEach((p,j)=>{const n=planNoP(fi,i,j);if(n)(G[n]=G[n]||[]).push(p)});Object.entries(G).forEach(([n,pts])=>{(IX[n]=IX[n]||[]).push(pts.length===q.length?i:{q:pts})})});
    if(PM)sv+='<defs>'+fArrow(W,H)+'</defs>';Object.entries(IX).forEach(([n,ix])=>{const G=kzGeo(f,ix,W,H);KZ[n]=G;sv+=kzSvg(G,pCol(+n),PM?(+n===FX.FC?'cu':+n===FX.FN?'nx':''):(sel==='p:'+n?'cu':''),W,H,+n)})}
  /* 길: 보기 = 입구→보스 길(흰 점선) · 풀 짜기 = 탱 동선(풀 → 풀, 금색) */
  if(RQ)sv+=rpSvg(RQ,W,H);else if(PM){const T=tankRouteQ(f,fi);/* 전체 탱 동선은 흐리게, 지금 풀 → 다음 풀(또는 다음 곳)만 진하게 화살표 */if(T)T.forEach(sg=>{const d='M'+sg.pts.map(P2).join('L');const lg=sg.from.k==='p'&&sg.from.j===FX.FC-1;const col=sg.to&&sg.to.k==='p'?pCol(sg.to.j+1):'#e8c170';sv+=(lg?'<path class="tk0" d="'+d+'"/>':'')+'<path class="tkc'+(lg?' cu':'')+(sg.ok?'':' gap')+'" style="stroke:'+col+'"'+(lg?' marker-end="url(#farw)"':'')+' d="'+d+'"/>'});}
  else (f.route||[]).forEach(r=>{const d='M'+r.map(P2).join('L');sv+='<path class="rt0" d="'+d+'"/><path class="rt" d="'+d+'"/>'});
  M.t.forEach(t=>{/* 풀 짜기는 지금·다음 풀 무리의 순찰만, 재생은 실제 몹 점이 있어 순찰 안 그림 */if(RQ)return;const P=t[1].map(q=>[q[0]*W/100,q[1]*H/100]);const d='M'+P.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L');const m=M.p[t[0]];const on=m&&sel===selOf(m,fi,t[0]);
    sv+='<path class="pl'+(on?' on':'')+'" data-p="'+t[0]+'" d="'+d+'"/>';
    const r=Math.max(W,H)*.0085;let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
    const yd=f.sc?L/W*f.sc:L/W*300;const dur=Math.max(6,Math.min(120,yd/2.5*2));
    sv+='<circle class="rm'+(on?' on':'')+'" style="fill:'+pCol(NO(fi,t[0]))+'" r="'+r.toFixed(1)+'" cx="'+(RM?P[0][0].toFixed(1):0)+'" cy="'+(RM?P[0][1].toFixed(1):0)+'">'+(RM?'':'<animateMotion dur="'+dur.toFixed(0)+'s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="'+d+'"/>')+'</circle>'});
  if(!RQ&&DGX&&DGX.P&&DGX.P.o)sv+=drSvg(DGX.P.o,fi,W,H);
  sv+='</svg>';
  let h=sv;const PU={};
  /* 무리 버튼(투명한 원)은 큰 것부터 그려 작은 무리가 위에 오게 — 같은 순서로 그리면 큰 원 안에 든 작은 무리를 어떤 확대에서도 누를 수 없었음 */
  const mR=m=>m[9]&&m[9].length?m[9].reduce((R,q)=>Math.max(R,Math.hypot(q[0]-m[0],(q[1]-m[1])*H/W)),0):-1;
  M.p.map((m,i)=>[i,mR(m)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([i])=>{const m=M.p[i];const k=selOf(m,fi,i);const n=NO(fi,i);if(RQ&&!n&&!ui.rpAll)return;/* 재생: 안 잡은 무리는 숨김 */const on=sel===k;const lab=esc((n?'풀 '+n+': ':'')+m[7].map(x=>x[0]+(x[1]>1?' '+x[1]:'')).join(', '));
    const act=RQ?(n?' data-a="rpj" data-k="'+(n-1)+'"':' tabindex="-1"'):PM?' data-a="dpk" data-k="'+fi+':'+i+'"':' data-a="mobi" data-k="'+k+'"';const DP=(FX?role(i):'')+(RQ?rpPk(RQ,RS,i)+'" data-p="'+i:'');
    if(!(m[9]&&m[9].length)){h+='<button class="mob'+(m[8]?' rr':m[4]?' el':'')+(pt.has(i)?' pt':'')+(on?' on':'')+DP+'" style="left:'+m[0]+'%;top:'+m[1]+'%;--n:'+Math.min(m[2],6)+'"'+act+' aria-label="'+lab+'"></button>';return}
    if(GRP){const nn=m[9].length;const rk=m[7].map(x=>mobRk(x[2]));const cl=rk.includes('r')?' rr':rk.includes('e')?' el':'';h+='<button class="mgp'+cl+(pt.has(i)?' pt':'')+(on?' on':'')+(GPL&&!n?' off':'')+'" style="left:'+m[0]+'%;top:'+m[1]+'%"'+act+' aria-label="'+lab+'">'+nn+'</button>';return}
    let R=0;m[9].forEach(q=>{R=Math.max(R,Math.hypot(q[0]-m[0],(q[1]-m[1])*H/W))});
    h+='<button class="mpk'+(on?' on':'')+(PM?' pm':'')+'" style="left:'+m[0]+'%;top:'+m[1]+'%;width:'+(2*R+1.6).toFixed(2)+'%"'+act+' aria-label="'+lab+(PM?(n?' · 누르면 빼기':' · 누르면 지금 풀에 넣기'):'')+'"></button>';
    h+=m[9].map((q,jj)=>{const x=m[7][q[2]]||[];const nq=RQ?n:planNoP(fi,i,jj);const DQ=RQ?DP:(FX?(nq===FX.FC?' fc':nq===FX.FN?' fn':''):'');const mk=!RQ&&DGX&&DGX.P&&DGX.P.mk?DGX.P.mk[fi+':'+i+':'+jj]:0;return (mk?'<i class="mmk" style="left:'+q[0]+'%;top:'+q[1]+'%">'+rtIco(mk)+'</i>':'')+'<i class="mi '+mobRk(x[2])+(M.id&&M.id[x[0]]?' ph':'')+(pt.has(i)?' rmr':'')+(on?' on':'')+(nq?'':' off')+DQ+'" style="left:'+q[0]+'%;top:'+q[1]+'%;--c:'+pCol(nq)+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x[5]]?x[5]:0)+'"/></svg>'+(M.id&&M.id[x[0]]?'<img src="'+npcThumb(M.id[x[0]])+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</i>'}).join('');
  });
  /* 풀 번호가 겹치면(22·23·24처럼) 비켜 놓기 — 화면 글자 크기를 지도 %로 바꿔 먼저 놓은 번호와 안 겹치는 자리 */
  {const v=document.querySelector('.mapv');const dw=Math.max(200,(v&&v.clientWidth?v.clientWidth:Math.min(innerWidth,1000))*(ui.dz||1));const px=100/dw,py=100*W/(dw*H);const lh=(innerWidth>=900?17:16),put=[];
    const C=[[0,0],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1],[1.6,0],[-1.6,0],[0,1.15],[2.2,-1],[-2.2,-1],[0,-2]];
    Object.keys(KZ).map(Number).sort((a,b)=>a-b).forEach(n=>{const G=KZ[n];if(!G)return;const w=(String(n).length*9+6)*px,h=lh*py;let best=null;
      for(const [cx,cy] of C){const x=G.lab[0]+cx*w*.9,y=G.lab[1]+cy*h;const bx=[x-w/2,y-h,x+w/2,y];if(!put.some(q=>bx[0]<q[2]&&bx[2]>q[0]&&bx[1]<q[3]&&bx[3]>q[1])){best=[x,y,bx];break}}
      if(!best){const x=G.lab[0],y=G.lab[1];best=[x,y,[x-w/2,y-h,x+w/2,y]]}put.push(best[2]);G.lab=[best[0],best[1]]})}
  Object.entries(KZ).forEach(([n,G])=>{if(!G)return;const k='p:'+n;const st=PM?(+n===FX.FC?' on':+n===FX.FN?' nx':''):(sel===k?' on':'');h+='<button class="mpn kz'+st+'" style="left:'+G.lab[0].toFixed(2)+'%;top:'+G.lab[1].toFixed(2)+'%;--c:'+pCol(+n)+'" data-a="'+(PM?'dpsel':'mobi')+'" data-k="'+(PM?(+n-1):k)+'" aria-label="풀 '+n+'">'+n+'</button>'});
  if(!RQ&&DGX&&DGX.P&&DGX.P.o)h+=drNotes(DGX.P.o,fi);
  if(PM&&ui.mbm&&ui.mbm.fi===fi)h+=mbmHtml(f,fi);
  if(RQ)h+=rpMarks(RQ,f,W,H);
  return h}
/* ── 대표 판 재생(미리보기): 워크래프트로그 실제 기록 한 판(플레이어 이름 없이 직업만) — 파티 위치·실제 풀 번호·잡힌 무리 ── */
const drpOn=()=>!!(ui.drp&&!ui.dpm&&DGX&&DGX.rp&&DGX.pl);
const RPC={Warrior:'#c79c6e',Paladin:'#f58cba',Hunter:'#abd473',Rogue:'#fff569',Priest:'#f4f4f4',Shaman:'#2a8cff',Mage:'#69ccf0',Warlock:'#9482c9',Druid:'#ff7d0a'};
const RPK={Warrior:'전사',Paladin:'성기사',Hunter:'사냥꾼',Rogue:'도적',Priest:'사제',Shaman:'주술사',Mage:'마법사',Warlock:'흑마법사',Druid:'드루이드'};
const RP={slug:null,t:0,on:0,sp:30,raf:0,last:0,ck:null,nf:0,dragAt:0};
const RPI={pl:'M7 4.5v15l12.5-7.5z',pa:'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z',pv:'M5.5 5h2.5v14H5.5zM19.5 5v14L9 12z',nx:'M16 5h2.5v14H16zM4.5 5v14L15 12z'};
const rpIco=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+RPI[k]+'"/></svg>';
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function rpNo(fi,i){const R=DGX&&DGX.rp;if(!R||R.fl!==fi)return 0;if(!R._mp){const m={};(R.mp||[]).forEach((p,j)=>p.k.forEach(x=>{if(m[x]==null)m[x]=j}));R._mp=m}const j=R._mp[i];return j==null?0:j+1}
function rpAt(tr,t){const n=tr.length/3;if(!n)return null;if(t<=tr[0])return [tr[1],tr[2]];const L=(n-1)*3;if(t>=tr[L])return [tr[L+1],tr[L+2]];
  let lo=0,hi=n-1;while(hi-lo>1){const m=(lo+hi)>>1;if(tr[m*3]<=t)lo=m;else hi=m}const a=lo*3,b=hi*3,u=(t-tr[a])/Math.max(1e-6,tr[b]-tr[a]);return [tr[a+1]+(tr[b+1]-tr[a+1])*u,tr[a+2]+(tr[b+2]-tr[a+2])*u]}
function rpCur(R,t){let j=-1;for(let i=0;i<R.pulls.length;i++){if(R.pulls[i].t[0]<=t)j=i;else break}return j}
const rpTk=R=>Math.max(0,R.party.findIndex(p=>p.r==='T'));
function rpPts(tr,t,W,H){let s='';const n=tr.length/3;for(let i=0;i<n&&tr[i*3]<=t;i++)s+=(s?'L':'M')+(tr[i*3+1]*W/100).toFixed(1)+','+(tr[i*3+2]*H/100).toFixed(1);const p=rpAt(tr,t);if(p&&t<1e8)s+=(s?'L':'M')+(p[0]*W/100).toFixed(1)+','+(p[1]*H/100).toFixed(1);return s}
/* ── 지금 풀·다음 풀 강조(탱 풀 짜기·실제 판 재생 공통) ──
   지금 풀 = 금색 띠 · 다음 풀 = 파란 띠. 무리끼리 30야드 안이면 한 띠, 떨어진 무리는 띠끼리 굵은 선으로 이어 「같이 끌어오는 체인」으로 보이게.
   예전엔 풀 61개 색·번호·띠·순찰 점선이 한꺼번에 떠서 탱이 무엇을 끌려는지 안 보였음 */
function fBand(f,ix,cls,W,H,col){const cs=col?'--c:'+col+';':'';const M=f.mob,sx=(f.sc||300)/100,sy=sx*(f.h||100)/(f.w||100);
  const P=ix.map(i=>{const m=M.p[i];const q=m?(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]):[];return {q,c:q.length?[q.reduce((a,v)=>a+v[0],0)/q.length,q.reduce((a,v)=>a+v[1],0)/q.length]:null}}).filter(p=>p.c);
  if(!P.length)return '';const dd=(a,b)=>Math.hypot((a[0]-b[0])*sx,(a[1]-b[1])*sy);
  const g=P.map((_,i)=>i),fd=i=>g[i]===i?i:(g[i]=fd(g[i]));for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++)if(dd(P[a].c,P[b].c)<=30)g[fd(a)]=fd(b);
  const C={};P.forEach((p,i)=>{(C[fd(i)]=C[fd(i)]||[]).push(p)});const cl=Object.values(C);
  const cc=cl.map(L=>{let x=0,y=0,n=0;L.forEach(p=>p.q.forEach(v=>{x+=v[0];y+=v[1];n++}));return [x/n,y/n]});
  const pad=Math.max(W,H)*.014;let s='';const inT=[0],out=cl.map((_,i)=>i).slice(1);
  while(out.length){let b=null;inT.forEach(a=>out.forEach(o=>{const d=dd(cc[a],cc[o]);if(!b||d<b[0])b=[d,a,o]}));inT.push(b[2]);out.splice(out.indexOf(b[2]),1);
    s+='<line class="fbl '+cls+'" style="'+cs+'stroke-width:'+(pad*1.1).toFixed(1)+'" x1="'+(cc[b[1]][0]*W/100).toFixed(1)+'" y1="'+(cc[b[1]][1]*H/100).toFixed(1)+'" x2="'+(cc[b[2]][0]*W/100).toFixed(1)+'" y2="'+(cc[b[2]][1]*H/100).toFixed(1)+'"/>'}
  cl.forEach(L=>{const pts=[];L.forEach(p=>p.q.forEach(v=>pts.push([v[0]*W/100,v[1]*H/100])));const hl=hull(pts);
    s+='<path class="fb '+cls+'" style="'+cs+'stroke-width:'+(pad*2).toFixed(1)+'" d="'+(hl.length>1?'M'+hl.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+'Z':'M'+hl[0][0].toFixed(1)+','+hl[0][1].toFixed(1)+'h.1')+'"/>'});
  return s}
const fArrow=(W,H)=>'<marker id="farw" viewBox="0 0 10 10" refX="6" refY="5" markerUnits="userSpaceOnUse" markerWidth="'+(Math.max(W,H)*.022).toFixed(1)+'" markerHeight="'+(Math.max(W,H)*.022).toFixed(1)+'" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6fb7ff" stroke="#0b1a26" stroke-width="1"/></marker>';
/* 풀 짜기: 지금 풀 번호(1부터)·다음 풀 번호, 무리 번호 목록 */
function planFocus(fi){const P=DGX.P,FC=P.k+1,FN=FC<P.p.length?FC+1:0;const ix=n=>n?(P.p[n-1]||[]).filter(x=>+x.split(':')[0]===fi).map(x=>+x.split(':')[1]):[];return {FC,FN,c:ix(FC),n:ix(FN)}}
/* 재생: 싸우는 중이면 그 풀이 지금 풀, 걷는 중이면 지금 풀 없이 다음 풀만 */
/* ── 실제 판 재생(와우보초처럼) ──
   지도: 이 판에서 잡힌 무리만(안 잡은 무리는 숨김, 「안 잡은 무리도」로 보기) · 「지도 풀」(가까운 무리끼리 묶음) 색·번호 = 잡은 순서 · 탱이 걸은 길 흰 점선 하나
   재생: 파티 직업 아이콘 · 싸우는 몹 얼굴(가까이 겹치면 ×숫자) · 지금 싸우는 지도 풀 「N풀」 · 시간 막대에 풀·보스 눈금 */
function rpSeg(tr,a,b,W,H){let s='';const n=tr.length/3;const add=p=>{s+=(s?'L':'M')+(p[0]*W/100).toFixed(1)+','+(p[1]*H/100).toFixed(1)};const pa=rpAt(tr,a);if(pa)add(pa);for(let i=0;i<n;i++){const t=tr[i*3];if(t>a&&t<b)add([tr[i*3+1],tr[i*3+2]])}const pb=rpAt(tr,b);if(pb)add(pb);return s}
/* 몹 하나하나 자리: 처음 맞은 때 ~ 죽은 때(안 죽었으면 마지막으로 보인 뒤 3초) · 기록에 15초 넘게 안 나온 구간(m[6])은 숨김 */
function rpMobAt(m,t){const tr=m[5];if(!tr||!tr.length)return null;const t1=m[3]>=0?m[3]:tr[tr.length-3]+3;if(t<tr[0]||t>t1)return null;if(m[6]&&m[6].some(g=>t>g[0]&&t<g[1]))return null;return rpAt(tr,t)}
/* 지도 풀 상태: 지금 = 그 순간 실제로 싸우는 몹이 있는 풀 · 끝 = 든 무리가 다 죽은 풀 · 다음 = 아직 시작 안 한 첫 풀
   (시작~끝 시각으로 정하면, 같은 자리에서 다른 때 잡은 무리가 섞인 풀이 몇 분째 「싸우는 중」으로 남았음) */
function rpState(R,t){if(!R._mp)rpNo(R.fl,0);const cs=new Set();let t0=1e9;(R.mb||[]).forEach(m=>{if(m[4]<0)return;const j=R._mp[m[4]];if(j==null||!rpMobAt(m,t))return;cs.add(j);t0=Math.min(t0,m[5][0])});
  const cur=[...cs].sort((a,b)=>a-b),done=new Set();let nx=-1;R.mp.forEach((p,j)=>{if(cs.has(j))return;if(p.k.every(i=>R.dead[i]!=null&&R.dead[i]<=t))done.add(j);else if(nx<0&&t<p.t[0])nx=j});return {cur,done,nx,t0}}
const rpLab=js=>{if(!js.length)return '';const a=js.map(j=>j+1);let s=[],i=0;while(i<a.length){let k=i;while(k+1<a.length&&a[k+1]===a[k]+1)k++;s.push(k>i?a[i]+'–'+a[k]:''+a[i]);i=k+1}return s.join(', ')+'풀'};
function rpKz(R,f,W,H){const key=(ui.dz||1)+':'+W;if(R._kz&&R._kz.key===key)return R._kz.g;const g=R.mp.map(p=>kzGeo(f,p.k,W,H));R._kz={key,g};return g}
function rpBands(R,f,st,W,H){const G=rpKz(R,f,W,H);let s='';R.mp.forEach((p,j)=>{s+=kzSvg(G[j],pCol(j+1),st.done.has(j)?'dn':st.cur.includes(j)?'cu':j===st.nx?'nx':'',W,H)});return s}
/* 풀 → 다음 풀 길(keystone.guru처럼 다음 풀 색): 층 길찾기 칸 그림으로, 아직 안 받았거나 못 찾으면 곧은 선 */
function rpLegs(R,f){if(R._legs)return R._legs;const V=navLoad(f);const L=[];for(let j=1;j<R.mp.length;j++){const a=R.mp[j-1],b=R.mp[j];let pts=[[a.x,a.y],[b.x,b.y]],ok=0;
    if(V){const s=navSnap(V,a.x,a.y),t=navSnap(V,b.x,b.y);const r=s>=0&&t>=0?navPath(V,s,t):null;if(r&&r.pts&&r.pts.length){pts=[[a.x,a.y]].concat(r.pts,[[b.x,b.y]]);ok=1}}L.push({j,pts,ok})}
  if(V)R._legs=L;return L}
function rpLegSvg(R,f,st,W,H){return rpLegs(R,f).map(g=>'<path class="rleg'+(st.done.has(g.j)&&st.done.has(g.j-1)?' dn':'')+(g.ok?'':' st')+'" style="stroke:'+pCol(g.j+1)+'" d="M'+g.pts.map(q=>(q[0]*W/100).toFixed(1)+','+(q[1]*H/100).toFixed(1)).join('L')+'"/>').join('')}
function rpSvg(R,W,H){const f=DGX.fl[R.fl],st=rpState(R,RP.t),tr=R.tr[rpTk(R)];
  const nx=st.nx>=0&&!st.cur.length?R.mp[st.nx].t[0]:0;
  return '<defs>'+fArrow(W,H)+'</defs><g id="rpgrp" data-k="'+st.cur.join('.')+'|'+st.nx+'|'+st.done.size+'">'+rpBands(R,f,st,W,H)+'</g><g id="rplegs">'+rpLegSvg(R,f,st,W,H)+'</g><path class="rpnx" id="rpnx" marker-end="url(#farw)" d="'+(nx?rpSeg(tr,RP.t,nx,W,H):'')+'"/>'}
const rpPk=(R,st,i)=>{const j=R._mp[i];return j==null?' off':st.done.has(j)?' mdn':st.cur.includes(j)?' mcu':''};
function rpThumb(gid){const u=npcThumb(gid);return u?'<img src="'+u+'" alt="" loading="lazy" onerror="this.remove()">':''}
function rpMarks(R,f,W,H){const st=rpState(R,RP.t);let h='';const KG=f?rpKz(R,f,W,H):[];const TY={};DGX.fl[R.fl].mob.p.forEach(m=>m[7].forEach(x=>{if(TY[x[0]]==null)TY[x[0]]=x[5]}));
  R.mp.forEach((p,j)=>{const L=KG[j]?KG[j].lab:[p.x,p.y];h+='<button class="mpn kz rpn'+(st.done.has(j)?' dn':st.cur.includes(j)?' on':j===st.nx?' nx':'')+'" id="rpn-'+j+'" style="left:'+L[0].toFixed(2)+'%;top:'+L[1].toFixed(2)+'%;--c:'+pCol(j+1)+'" data-a="rpj" data-k="'+j+'" aria-label="'+(j+1)+'풀: '+esc(p.m.map(x=>x[0]+(x[1]>1?' '+x[1]:'')).join(', '))+'">'+(j+1)+'</button>'});
  (R.mb||[]).forEach((m,k)=>{const ty=TY[R.mn[m[0]]];/* 얼굴 그림이 없는 몹(검은심연 18종 중 10종)은 지도 무리와 같은 종족 그림이 보임 */h+='<span class="rpe r'+m[1]+'" id="rpe-'+k+'" style="display:none"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[ty]?ty:0)+'"/></svg>'+rpThumb((R.mg||[])[m[0]])+'<b></b></span>'});
  R.party.forEach((p,k)=>{const q=rpAt(R.tr[k],RP.t)||[0,0];h+='<i class="rpd'+(p.r==='T'?' tk':'')+'" id="rpd-'+k+'" style="left:'+q[0].toFixed(2)+'%;top:'+q[1].toFixed(2)+'%;--c:'+(RPC[p.c]||'#ccc')+'"><svg viewBox="0 0 24 24"><path d="'+RIP[p.r==='T'?'tk':p.r==='H'?'hl':'dp']+'"/></svg></i>'});return h}
/* 싸우는 몹: 4야드 안에 겹치면 한 얼굴에 ×숫자 */
function rpMobsDraw(R,t){const f=DGX.fl[R.fl],sx=(f.sc||300)/100,sy=sx*(f.h||100)/(f.w||100);const L=[];let n=0;
  (R.mb||[]).forEach((m,k)=>{const e=document.getElementById('rpe-'+k);if(!e)return;const v=rpMobAt(m,t);if(!v){if(e.style.display!=='none')e.style.display='none';return}n++;
    const g=L.find(x=>Math.hypot((x.v[0]-v[0])*sx,(x.v[1]-v[1])*sy)<=4&&(x.m[1]===2)===(m[1]===2));if(g){g.c++;if(e.style.display!=='none')e.style.display='none';return}
    L.push({e,v,m,c:1})});
  L.forEach(x=>{x.e.style.display='';x.e.style.left=x.v[0].toFixed(2)+'%';x.e.style.top=x.v[1].toFixed(2)+'%';const b=x.e.lastChild;const s=x.c>1?'×'+x.c:'';if(b.textContent!==s)b.textContent=s});return n}
function rpMobList(R,js){const A={};js.forEach(j=>R.mp[j].m.forEach(([nm,c])=>{A[nm]=(A[nm]||0)+c}));const B=new Set((R.bk||[]).map(x=>x[1]));
  return '<ul class="rpm">'+Object.entries(A).sort((a,b)=>b[1]-a[1]).map(([nm,c])=>'<li'+(B.has(nm)?' class="bs"':'')+'><b>'+esc(nm)+'</b>'+(c>1?'<span class="cnt">×'+c+'</span>':'')+'</li>').join('')+'</ul>'}
function rpCard(R,st,t,nf){const nP=R.mp.length;
  if(st.cur.length){const t0=st.t0;const pk=st.cur.reduce((a,j)=>a+R.mp[j].k.length,0);
    return '<div class="mch"><span class="fcb">지금</span><b>'+rpLab(st.cur)+'</b><small>/ '+nP+'</small><span>'+(st.cur.length>1?'풀 '+st.cur.length+'개 같이 · ':'')+'무리 '+pk+'개 · <b id="rpel">'+Math.max(0,Math.round(t-t0))+'</b>초째</span></div>'
      +rpMobList(R,st.cur)+'<p class="mute rpnext">싸우는 몹 <b id="rpnf">'+nf+'</b>'+(st.nx>=0?' · <span class="fnb">다음</span> '+(st.nx+1)+'풀':' · 마지막 풀')+'</p>'}
  if(st.nx<0)return '<p class="mute">모든 풀 끝 · 던전 완료</p>';const N=R.mp[st.nx];
  return '<div class="mch"><span class="fnb">다음</span><b>'+(st.nx+1)+'풀</b><small>/ '+nP+'</small><span>탱이 끌러 가는 중 · <b id="rpcd">'+Math.max(0,Math.round(N.t[0]-t))+'</b>초 뒤</span></div>'+rpMobList(R,[st.nx])
    +'<p class="mute">'+(st.done.size?'끝낸 풀 '+st.done.size+' / '+nP:'입구에서 출발')+'</p>'}
/* 시간 막대 눈금: 지도 풀 시작(번호) · 보스 잡은 때(B + 진행 순서 번호) */
function rpTicks(R){const D=R.dur||1;const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];
  return '<div class="rptl" aria-hidden="true">'+R.mp.map((p,j)=>'<i style="left:'+(p.t[0]/D*100).toFixed(2)+'%;--c:'+pCol(j+1)+'"></i>').join('')
    +(R.bk||[]).map(([t,nm])=>{const s=S.find(x=>x.nm===nm);return '<button class="rptb" style="left:'+(t/D*100).toFixed(2)+'%" data-a="rpts" data-k="'+Math.max(0,t-25).toFixed(0)+'" tabindex="-1" title="'+esc(nm)+'">'+(s?'B'+s.n:'B')+'</button>'}).join('')+'</div>'}
function rpPanel(c,f,fi){const R=DGX.rp;const st=rpState(R,RP.t);const nk=R.mp.reduce((a,p)=>a+p.k.length,0),np=f.mob.p.length;
  return '<div class="rpp"><div class="rpc"><button class="btn sm rpb" data-a="rpn" data-k="-1" aria-label="앞 풀">'+rpIco('pv')+'</button><button class="btn sm rpb rpgo" data-a="rpp" aria-label="'+(RP.on?'멈춤':'재생')+'">'+rpIco(RP.on?'pa':'pl')+'</button><button class="btn sm rpb" data-a="rpn" data-k="1" aria-label="다음 풀">'+rpIco('nx')+'</button><button class="btn sm rpb rps10" data-a="rpj10" data-k="-10" aria-label="10초 뒤로">−10초</button><button class="btn sm rpb rps10" data-a="rpj10" data-k="10" aria-label="10초 앞으로">+10초</button>'
    +'<span class="rpt" id="rpt">'+mmss(RP.t)+' / '+mmss(R.dur)+'</span><span class="rpsp" role="group" aria-label="빠르기">'+[10,30,60].map(v=>'<button class="chip'+(RP.sp===v?' on':'')+'" data-a="rps" data-k="'+v+'">×'+v+'</button>').join('')+'</span></div>'
    +'<div class="rprw"><input type="range" class="rpr" id="rpr" data-c="rpt" min="0" max="'+R.dur+'" step="1" value="'+Math.round(RP.t)+'" aria-label="재생 위치">'+rpTicks(R)+'</div>'
    +'<div class="pcard rpcard" id="rpcard">'+rpCard(R,st,RP.t,0)+'</div>'
    +'<div class="pcard rpsd"><div class="chips rpsh" id="rpsh">'+rpSideHead(R,RP.t)+'</div><ul class="rpsl'+((ui.rpTab||'l')==='l'?' lst':'')+'" id="rpsl" data-tab="'+(ui.rpTab||'l')+'">'+rpSide(R,RP.t)+'</ul></div>'
    +'<div class="rpparty">'+R.party.map(p=>'<span><i'+(p.r==='T'?' class="tk"':'')+' style="--c:'+(RPC[p.c]||'#ccc')+'"></i>'+esc(RPK[p.c]||p.c||'?')+(p.r==='T'?' · 탱':'')+'</span>').join('')+'</div>'
    +'<p class="mute rpsrc">워크래프트로그에 올라온 실제 판 한 개 · '+R.party.length+'명 · '+mmss(R.dur)+(R.kill?' · 끝까지 깸':'')+' · 죽음 '+R.pd.length+' · 지도 무리 '+np+'개 중 '+nk+'개를 '+R.mp.length+'풀로 잡음(가까운 무리끼리 묶어 번호 = 잡은 순서). 안 잡은 무리는 숨겼어요. 풀 사이 색 선 = 다음 풀로 가는 길(지도 바닥으로 찾은 길, 점선은 못 찾아 곧게 이은 것). 몹 얼굴이 없는 몹은 종족 그림. 플레이어 이름은 빼고 직업만 보여 줘요.</p></div>'}
function rpDraw(){const R=DGX&&DGX.rp;if(!R||!drpOn())return false;const sv=document.querySelector('.mapw .mobpat');if(!sv||!document.getElementById('rpd-0'))return false;const t=RP.t,vb=sv.viewBox.baseVal,W=vb.width,H=vb.height;
  R.party.forEach((p,k)=>{const e=document.getElementById('rpd-'+k);const q=rpAt(R.tr[k],t);if(e&&q){e.style.left=q[0].toFixed(2)+'%';e.style.top=q[1].toFixed(2)+'%'}});
  const st=rpState(R,t),tr=R.tr[rpTk(R)];const nxp=document.getElementById('rpnx');if(nxp)nxp.setAttribute('d',st.nx>=0&&!st.cur.length?rpSeg(tr,t,R.mp[st.nx].t[0],W,H):'');
  const nf=rpMobsDraw(R,t);
  const fk=st.cur.join('.')+'|'+st.nx+'|'+st.done.size;const gp=document.getElementById('rpgrp');
  if(gp&&gp.dataset.k!==fk){gp.dataset.k=fk;gp.innerHTML=rpBands(R,DGX.fl[R.fl],st,W,H);const lg=document.getElementById('rplegs');if(lg)lg.innerHTML=rpLegSvg(R,DGX.fl[R.fl],st,W,H);
    document.querySelectorAll('.mapw [data-p]').forEach(e=>{const c=rpPk(R,st,+e.dataset.p);e.classList.toggle('mdn',c===' mdn');e.classList.toggle('mcu',c===' mcu')});
    R.mp.forEach((p,j)=>{const e=document.getElementById('rpn-'+j);if(e){e.classList.toggle('dn',st.done.has(j));e.classList.toggle('on',st.cur.includes(j));e.classList.toggle('nx',j===st.nx&&!st.cur.includes(j))}})}
  const r=document.getElementById('rpr');if(r&&Date.now()-RP.dragAt>400)r.value=Math.round(t);const tt=document.getElementById('rpt');if(tt)tt.textContent=mmss(t)+' / '+mmss(R.dur);
  const cd=document.getElementById('rpcard');if(cd&&(RP.ck!==fk||!cd.dataset.k)){RP.ck=fk;cd.dataset.k=fk;cd.innerHTML=rpCard(R,st,t,nf)}
  const set=(id,v)=>{const e=document.getElementById(id);if(e&&e.textContent!==String(v))e.textContent=v};
  if(!RP.on||Date.now()-(RP.sideAt||0)>250){RP.sideAt=Date.now();const sl=document.getElementById('rpsl'),sh=document.getElementById('rpsh');const tab=ui.rpTab||'l';
    /* 풀 목록은 한 번 그리고 상태만 바꿈(얼굴 그림 다시 안 받고 스크롤 그대로), 지금·다음 풀이 목록 안에서 보이게 */
    if(sl){sl.classList.toggle('lst',tab==='l');if(tab==='l'){if(sl.dataset.tab!=='l'){sl.innerHTML=rpSide(R,t);sl.dataset.tab='l';sl.dataset.fk=''}
        if(sl.dataset.fk!==fk){sl.dataset.fk=fk;R.mp.forEach((p,j)=>{const e=document.getElementById('rpl-'+j);if(e){e.classList.toggle('dn',st.done.has(j));e.classList.toggle('on',st.cur.includes(j));e.classList.toggle('nx',j===st.nx&&!st.cur.includes(j))}});
          const fo=document.getElementById('rpl-'+(st.cur.length?st.cur[0]:st.nx));if(fo){const top=fo.offsetTop-sl.offsetTop;if(top<sl.scrollTop||top>sl.scrollTop+sl.clientHeight-fo.offsetHeight)sl.scrollTop=Math.max(0,top-sl.clientHeight/3)}}}
      else{sl.dataset.tab=tab;const x=rpSide(R,t);if(sl.innerHTML!==x)sl.innerHTML=x}}
    if(sh){const x=rpSideHead(R,t);if(sh.innerHTML!==x)sh.innerHTML=x}}
  if(st.cur.length){set('rpel',Math.max(0,Math.round(t-st.t0)));set('rpnf',nf)}else if(st.nx>=0)set('rpcd',Math.max(0,Math.round(R.mp[st.nx].t[0]-t)));
  return true}
function rpFollow(force){const v=document.querySelector('.mapv.zm');const R=DGX&&DGX.rp;const e=R&&document.getElementById('rpd-'+rpTk(R));if(!v||!e)return;const r=e.getBoundingClientRect(),rv=v.getBoundingClientRect();const mx=rv.width*.22,my=rv.height*.22;
  if(force||r.left<rv.left+mx||r.right>rv.right-mx||r.top<rv.top+my||r.bottom>rv.bottom-my){v.scrollLeft+=r.left+r.width/2-(rv.left+rv.width/2);v.scrollTop+=r.top+r.height/2-(rv.top+rv.height/2)}}
/* 재생 옆 칸(와우보초처럼): 싸우는 몹(피 막대) · 파티(피 막대·생존) · 미터(딜량·치유량) */
function rpHp(S,t){if(!S||!S.length)return null;if(t<=S[0])return S[1];const n=S.length/2;if(t>=S[(n-1)*2])return S[(n-1)*2+1];let lo=0,hi=n-1;while(hi-lo>1){const m=(lo+hi)>>1;if(S[m*2]<=t)lo=m;else hi=m}
  const a=lo*2,b=hi*2,u=(t-S[a])/Math.max(1e-6,S[b]-S[a]);return S[a+1]+(S[b+1]-S[a+1])*u}
const rpNum=v=>v>=10000?(v/10000).toFixed(v>=100000?0:1)+'만':Math.round(v).toLocaleString('ko-KR');
function rpMeter(L,t,st){if(!L||!L.length)return 0;const x=t/st;const i=Math.floor(x);if(i>=L.length-1)return L[L.length-1];return L[i]+(L[i+1]-L[i])*(x-i)}
const rpBar=(p,c)=>'<span class="rpbar"><i style="width:'+Math.max(0,Math.min(100,p)).toFixed(0)+'%;background:'+c+'"></i></span>';
/* 풀 목록(keystone.guru 오른쪽 칸처럼): 지도 풀마다 번호·몹 얼굴 ×수, 보스는 잡은 때 자리에 한 줄 — 누르면 그 풀로 */
function rpFace(f,R,nm,c){const id=(f.mob.id||{})[nm]||0;const ty=(()=>{for(const m of f.mob.p)for(const x of m[7])if(x[0]===nm)return x[5];return 0})();
  return '<span class="rpfc" title="'+esc(nm)+(c>1?' ×'+c:'')+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[ty]?ty:0)+'"/></svg>'+(id?'<img src="'+npcThumb(id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+(c>1?'<b>'+c+'</b>':'')+'</span>'}
function rpList(R,st){const f=DGX.fl[R.fl];const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];const rows=R.mp.map((p,j)=>({t:p.t[0],j}));(R.bk||[]).forEach(([t,nm])=>rows.push({t:t-1,b:nm,bt:t}));rows.sort((a,b)=>a.t-b.t);
  return rows.map(r=>{if(r.b){const s=S.find(x=>x.nm===r.b);const pid=s&&f.pid?f.pid[String(s.n)]:0;
      return '<li class="lb"><button data-a="rpts" data-k="'+Math.max(0,r.bt-25).toFixed(0)+'"><span class="lbn">'+(s?'B'+s.n:'B')+'</span><span class="rpfc bs">'+(pid?'<img src="'+npcThumb(pid)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</span><b>'+esc(r.b)+'</b><span class="v">'+mmss(r.bt)+'</span></button></li>'}
    const p=R.mp[r.j];return '<li class="lp'+(st.done.has(r.j)?' dn':st.cur.includes(r.j)?' on':r.j===st.nx?' nx':'')+'" id="rpl-'+r.j+'"><button data-a="rpj" data-k="'+r.j+'" aria-label="'+(r.j+1)+'풀: '+esc(p.m.map(x=>x[0]+(x[1]>1?' '+x[1]:'')).join(', '))+'"><span class="pnum" style="--c:'+pCol(r.j+1)+'">'+(r.j+1)+'</span><span class="rpfs">'+p.m.map(([nm,c])=>rpFace(f,R,nm,c)).join('')+'</span><span class="v">'+mmss(p.t[0])+'</span></button></li>'}).join('')}
function rpSide(R,t){const tab=ui.rpTab||'l';if(tab==='l')return rpList(R,rpState(R,t));let h='';
  if(tab==='m'){const L=[];(R.mb||[]).forEach(m=>{if(rpMobAt(m,t))L.push({nm:R.mn[m[0]],rk:m[1],hp:rpHp(m[7],t)})});
    L.sort((a,b)=>b.rk-a.rk||(a.hp==null?101:a.hp)-(b.hp==null?101:b.hp));
    h=L.length?L.slice(0,8).map(x=>'<li class="'+(x.rk===2?'bs':'')+'"><b>'+esc(x.nm)+'</b>'+rpBar(x.hp==null?100:x.hp,x.rk===2?'#f3cf6a':'#e2574a')+'<span class="v">'+(x.hp==null?'':Math.round(x.hp)+'%')+'</span></li>').join('')+(L.length>8?'<li class="mute">외 '+(L.length-8)+'마리</li>':''):'<li class="mute">지금 싸우는 몹 없음</li>'}
  else if(tab==='p'){h=R.party.map((p,k)=>{const hp=rpHp((R.ph||[])[k],t);const v=hp==null?100:hp;return '<li><i class="rpdi'+(p.r==='T'?' tk':'')+'" style="--c:'+(RPC[p.c]||'#ccc')+'"><svg viewBox="0 0 24 24"><path d="'+RIP[p.r==='T'?'tk':p.r==='H'?'hl':'dp']+'"/></svg></i><b>'+esc(RPK[p.c]||p.c||'?')+(p.r==='T'?' · 탱':p.r==='H'?' · 힐':'')+'</b>'+rpBar(v,v<35?'#e2574a':'#5fbf5a')+'<span class="v">'+Math.round(v)+'%</span></li>'}).join('')}
  else{const W=ui.rpMt==='h'?R.mh:R.md;const st=R.ms||5;const V=R.party.map((p,k)=>({p,v:rpMeter((W||[])[k],t,st)})).sort((a,b)=>b.v-a.v);const mx=Math.max(1,...V.map(x=>x.v)),tot=V.reduce((a,x)=>a+x.v,0)||1;
    h='<li class="rpmt">'+['d','h'].map(k=>'<button class="chip'+((ui.rpMt||'d')===k?' on':'')+'" data-a="rpmt" data-k="'+k+'">'+(k==='d'?'딜량':'치유량')+'</button>').join('')+'</li>'
      +V.map(x=>'<li><i class="rpdi'+(x.p.r==='T'?' tk':'')+'" style="--c:'+(RPC[x.p.c]||'#ccc')+'"><svg viewBox="0 0 24 24"><path d="'+RIP[x.p.r==='T'?'tk':x.p.r==='H'?'hl':'dp']+'"/></svg></i><b>'+esc(RPK[x.p.c]||x.p.c||'?')+'</b>'+rpBar(x.v/mx*100,RPC[x.p.c]||'#ccc')+'<span class="v">'+rpNum(x.v)+' · '+Math.round(x.v/tot*100)+'%</span></li>').join('')}
  return h}
function rpSideHead(R,t){const nf=(R.mb||[]).filter(m=>rpMobAt(m,t)).length;const al=R.party.filter((p,k)=>{const h=rpHp((R.ph||[])[k],t);return h==null||h>0}).length;
  return [['l','풀 목록 '+R.mp.length],['m','싸우는 몹 '+nf],['p','파티 '+al+'/'+R.party.length],['d','미터']].map(([k,l])=>'<button class="chip'+((ui.rpTab||'l')===k?' on':'')+'" data-a="rptab" data-k="'+k+'" id="rptab-'+k+'">'+l+'</button>').join('')}
/* 구역: 층마다 무리·보스를 자리로 나눔(k-평균, 넓이 300야드마다 하나, 최대 4) — 누르면 그 구역만 크게 */
function fRegions(f){if(f._rg)return f._rg;const sx=(f.sc||300)/100,sy=sx*(f.h||100)/(f.w||100);const pins=(f.pins||[]).filter(p=>/^\d+!?$/.test(p.t));
  const P=((f.mob&&f.mob.p)||[]).map(m=>({x:m[0],y:m[1],w:1})).concat(pins.map(p=>({x:p.x,y:p.y,w:4,n:parseInt(p.t)})));if(P.length<6)return f._rg=[];
  const ex=Math.max(Math.max(...P.map(p=>p.x))-Math.min(...P.map(p=>p.x)),(Math.max(...P.map(p=>p.y))-Math.min(...P.map(p=>p.y)))*(f.h/f.w))*sx;const K=Math.max(1,Math.min(4,Math.round(ex/300)));if(K<2)return f._rg=[];
  const d2=(a,c)=>((a.x-c.x)*sx)**2+((a.y-c.y)*sy)**2;const C=[{x:P[0].x,y:P[0].y}];while(C.length<K){let b=null,bd=-1;P.forEach(p=>{const d=Math.min(...C.map(c=>d2(p,c)));if(d>bd){bd=d;b=p}});C.push({x:b.x,y:b.y})}
  let G=[];for(let it=0;it<20;it++){G=C.map(()=>[]);P.forEach(p=>{let k=0,bd=1e18;C.forEach((c,i)=>{const d=d2(p,c);if(d<bd){bd=d;k=i}});G[k].push(p)});G.forEach((g,i)=>{const w=g.reduce((a,p)=>a+p.w,0);if(w){C[i]={x:g.reduce((a,p)=>a+p.x*p.w,0)/w,y:g.reduce((a,p)=>a+p.y*p.w,0)/w}}})}
  const out=G.filter(g=>g.length).map(g=>{const xs=g.map(p=>p.x),ys=g.map(p=>p.y),pad=3;const ns=g.filter(p=>p.n).map(p=>p.n).sort((a,b)=>a-b);
    return {x0:Math.max(0,Math.min(...xs)-pad),x1:Math.min(100,Math.max(...xs)+pad),y0:Math.max(0,Math.min(...ys)-pad),y1:Math.min(100,Math.max(...ys)+pad),ns}});
  out.sort((a,b)=>(a.ns[0]||99)-(b.ns[0]||99));
  out.forEach((r,i)=>{r.lab=r.ns.length?'보스 '+rpLab(r.ns.map(n=>n-1)).replace('풀',''):'구역 '+(i+1)});return f._rg=out}
function regionChips(f){const R=PV&&f.w&&f.h?fRegions(f):[];if(R.length<2)return '';return '<div class="chips seg rgc" role="group" aria-label="구역">'+['<button class="chip'+(ui.drg==null?' on':'')+'" data-a="dzr" data-k="-1">전체</button>'].concat(R.map((r,i)=>'<button class="chip'+(ui.drg===i?' on':'')+'" data-a="dzr" data-k="'+i+'">'+esc(r.lab)+'</button>')).join('')+'</div>'}
function zoomRegion(f,i){const R=fRegions(f);const r=R[i];if(!r){ui.drg=null;ui.dz=1;rrMap();return}
  const v0=document.querySelector('.mapv');const ar=v0?v0.clientWidth/v0.clientHeight:(f.w/f.h);const bw=r.x1-r.x0,bh=(r.y1-r.y0);
  const Z=Math.max(1,Math.min(4,Math.min(100/bw,100/bh)));ui.dz=Math.round(Z*100)/100;ui.drg=i;rrMap();
  const go=()=>{const v=document.querySelector('.mapv');if(!v)return;v.scrollLeft=(r.x0+bw/2)/100*v.scrollWidth-v.clientWidth/2;v.scrollTop=(r.y0+bh/2)/100*v.scrollHeight-v.clientHeight/2};go();const im=document.querySelector('.mapw>img');if(im&&!im.complete)im.addEventListener('load',go,{once:true});RP.nf=Date.now()}
function rpBtn(){document.querySelectorAll('[data-a=rpp]').forEach(b=>{b.innerHTML=rpIco(RP.on?'pa':'pl');b.setAttribute('aria-label',RP.on?'멈춤':'재생')})}
function rpLoop(ts){const R=DGX&&DGX.rp;if(!RP.on||!R){RP.raf=0;return}const dt=RP.last?Math.min(.25,(ts-RP.last)/1000):0;RP.last=ts;RP.t=Math.min(R.dur,RP.t+dt*RP.sp);
  if(!rpDraw()){RP.on=0;RP.raf=0;return}if(RP.t>=R.dur){RP.on=0;rpBtn()}if(Date.now()-RP.nf>4000)rpFollow(false);RP.raf=RP.on?requestAnimationFrame(rpLoop):0}
function rpPlay(on){RP.on=on?1:0;rpBtn();if(RP.on&&!RP.raf){RP.last=0;RP.raf=requestAnimationFrame(rpLoop)}}
/* 재생 중에 지도를 직접 밀면 4초 동안은 따라가지 않음 */
['pointerdown','wheel'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target&&e.target.closest&&e.target.closest('.mapv'))RP.nf=Date.now()},{capture:true,passive:true}));
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.c==='rpt'&&DGX&&DGX.rp){RP.t=+t.value||0;RP.dragAt=Date.now();rpDraw()}});
function hull(P){if(P.length<3)return P.slice();const p=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
  p.forEach(q=>{while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)});for(let i=p.length-1;i>=0;i--){const q=p[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
  up.pop();lo.pop();return lo.concat(up)}
function pullAgg(L){const A={};let n=0,el=0,lo=99,hi=0,pt=0;L.forEach(([m,i,f])=>{n+=m[2];
  /* 정예 수·레벨은 목록에 나오는 몹으로 셈 — 무리 자료의 정예·레벨엔 핀으로 따로 보이는 보스·이름 NPC가 섞여 카드 머리글과 목록이 어긋났음(77·55곳) */
  if(m[7].length)m[7].forEach(x=>{if(x[2]>=1&&x[2]!==4)el+=x[1];lo=Math.min(lo,x[3]!=null?x[3]:m[5]);hi=Math.max(hi,x[4]!=null?x[4]:m[6])});else{el+=m[4]||0;lo=Math.min(lo,m[5]);hi=Math.max(hi,m[6])}if(f.mob.t.some(t=>t[0]===i))pt=1;
  m[7].forEach(x=>{const a=A[x[0]]||(A[x[0]]={nm:x[0],c:0,rk:x[2],lo:x[3]!=null?x[3]:m[5],hi:x[4]!=null?x[4]:m[6],ty:x[5],id:f&&f.mob&&f.mob.id?f.mob.id[x[0]]:0});a.c+=x[1];if(x[2]!=null&&x[2]>(a.rk||0))a.rk=x[2]})});
  return {rows:Object.values(A).sort((a,b)=>b.c-a.c),n,el,lo,hi,pt}}
function mobRows(g,n,my){return g.rows.map(x=>{const rk=x.rk!=null?mobRk(x.rk):'n';return '<li><i class="mi sm '+rk+(x.id?' ph':'')+'" style="--c:'+pCol(n)+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x.ty]?x.ty:0)+'"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</i><b title="'+esc(x.nm)+'">'+esc(x.nm)+'</b>'+(x.c>1?'<span class="cnt">×'+x.c+'</span>':'')+(rk==='e'?'<em class="rk e">정예</em>':rk==='r'?'<em class="rk r">희귀</em>':'')
    +'<span class="lv '+conCol(my,x.hi)+'">'+(x.lo===x.hi?x.lo:x.lo+'–'+x.hi)+'</span>'+(MTY[x.ty]?'<small>'+MTY[x.ty]+'</small>':'')+'</li>'}).join('')}
/* 이 풀 몹 가까이(12야드) 지나가는 다른 순찰 */
function patrolNear(L,P){const out=new Set();L.forEach(([m,i,f,fi])=>{const sx=(f.sc||300)/100,sy=(f.sc||300)*(f.h/f.w)/100;const pts=m[9]&&m[9].length?m[9]:[[m[0],m[1]]];
  /* 순찰 길의 선분까지 거리 — 예전엔 꼭짓점만 봐서 무리 바로 옆을 지나는 순찰을 놓쳤음 */const sd=(p,a,b)=>{const dx=(b[0]-a[0])*sx,dy=(b[1]-a[1])*sy,px=(p[0]-a[0])*sx,py=(p[1]-a[1])*sy,L2=dx*dx+dy*dy,u=L2?Math.max(0,Math.min(1,(px*dx+py*dy)/L2)):0;return Math.hypot(px-u*dx,py-u*dy)};
  f.mob.t.forEach(t=>{if(L.some(x=>x[3]===fi&&x[1]===t[0]))return;if(t[1].some((q,j)=>pts.some(p=>sd(p,j?t[1][j-1]:q,q)<=12))){const n=planNo(fi,t[0]);out.add(n?'풀 '+n:'옆길')}})});return [...out]}
function mobCard(c,f,fi){if(!(PV&&f.mob&&ui.dmob!==0)||dpmOn())return '';const sel=ui.dmsel;if(!sel)return '';const M=f.mob;let L=[],title='',n=0;
  if(sel.startsWith('p:')){n=+sel.slice(2);L=planMs(DGX.P,n-1);title='풀 '+n}
  else{const [,a,b]=sel.split(':');if(+a!==fi)return '';const m=M.p[+b];if(m)L=[[m,+b,f,fi]];title=m&&m[7].some(x=>x[2]===2||x[2]===4)?'희귀 몹':'안 잡는 무리'}
  if(!L.length)return '';const g=pullAgg(L);const my=c.lv||1;const dg=dangerOf(L,my);const pn=patrolNear(L);
  return '<div class="mobcard"><div class="mch">'+(n?'<span class="pnum" style="--c:'+pCol(n)+'">'+n+'</span>':'')+'<b>'+title+' · '+g.n+'마리</b><span>'+(g.lo===g.hi?g.lo:g.lo+'–'+g.hi)+'레벨'+(g.el?' · 정예 '+g.el:'')+'</span><em class="dgr '+dg[1]+'">'+dg[0]+'</em>'+(g.pt?'<em class="ptb">순찰 있음</em>':'')+'<button class="x" data-a="mobx" aria-label="닫기">✕</button></div>'
    +'<ul>'+mobRows(g,n,my)+'</ul>'+(pn.length?'<p class="warn">순찰 몹이 가까이 지나가요('+pn.join(', ')+') — 지나간 뒤 잡거나 같이 묶기</p>':'')+'<p class="mute">레벨 색: 내 캐릭터 '+my+'레벨 기준 · 위험도는 5인 파티 기준 대략</p></div>'}
function pullList(c,f,fi){if(!(PV&&f.mob))return '';if(dpmOn())return planPanel(c,f,fi);if(drpOn())return ui.dfs||DGX.rp.fl!==fi?'':rpPanel(c,f,fi);if(ui.dmob===0)return '';const P=DGX.P;const ns=[];P.p.forEach((ks,j)=>{if(planMs(P,j).some(x=>x[3]===fi))ns.push(j+1)});if(!ns.length)return '';
  const all=ui.dpall;const show=all?ns:ns.slice(0,6);const my=c.lv||1;
  return '<div class="plist"><div class="plh"><b>풀 순서</b><small>'+(P.auto?'길 따라 자동으로 묶은 추천':P.rp?'실제 판처럼 묶음':P.auto2?'자동 묶기('+DPS[P.lv].t+')':'내가 짠 풀')+' · 「탱 풀 짜기」에서 바꿀 수 있어요</small></div><ol>'+show.map(n=>{const L=planMs(P,n-1);const g=pullAgg(L);const dg=dangerOf(L,my);const t=g.rows.slice(0,3).map(x=>esc(x.nm)+(x.c>1?' ×'+x.c:'')).join(', ')+(g.rows.length>3?' 외':'');
    return '<li><button class="'+(ui.dmsel==='p:'+n?'on':'')+'" data-a="mobi" data-k="p:'+n+'"><span class="pnum" style="--c:'+pCol(n)+'">'+n+'</span><span class="pt">'+t+'</span><small>'+g.n+'마리 · <span class="'+dg[1]+'">'+dg[0]+'</span></small></button></li>'}).join('')+'</ol>'
    +(ns.length>6?'<button class="btn sm ghost plm" data-a="dpall">'+(all?'접기':'풀 '+ns.length+'개 모두 보기')+'</button>':'')
    +'<p class="mute">길: 지도 바닥 높이로 찾은 입구→보스 걷는 길 · 풀: 길에서 9야드 안 무리를 길 순서대로 묶은 추천(실제 공략 판 기록 아님) · 회색 = 안 잡는 무리 · 금색 테두리 = 정예 · 몹 그림 = 종족</p></div>'}
/* ── MDT(Mythic Dungeon Tools)처럼 풀 목록: 지도 옆(PC)·지도 바로 밑(폰)에 풀마다 한 줄 — 풀 색 · 번호 · 몹 얼굴 ×수 · 마리 수 · 위험도 점.
   줄을 누르면 그 풀이 지금 풀, 고른 줄엔 위로·아래로·앞 풀과 합치기·지우기. 맨 위에 ◀ 풀 n ▶ · ＋ 새 풀(예전엔 지도 밑 번호 알약 줄이라 어느 풀에 뭐가 있는지 안 보였음, 용현 「mdt 이거야」) ── */
function mdtFace(x){const rk=x.rk!=null?mobRk(x.rk):'n';return '<span class="rpfc mdfc'+(rk==='e'?' e':rk==='r'?' r':'')+'" title="'+esc(x.nm)+(x.c>1?' ×'+x.c:'')+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x.ty]?x.ty:0)+'"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<i>x'+x.c+'</i></span>'}
/* ── FDT(Forever Dungeon Tools, MDT 포에버판) 루트 코드: "!~FDT1~" + LibDeflate.EncodeForPrint(raw deflate(AceSerializer(preset))).
   FDT 소스(Modules/Transmission.lua·libs)를 읽고 같은 방식으로 만듦. 몹 번호는 data/guides/fdt-map.json(tools/fdt/build_map.py) ── */
let FDTM=null,FDT_LD=0;
function fdtLoad(force){if(!PV||FDTM||FDT_LD||!dTry('fdt',force))return;FDT_LD=1;dGet('data/guides/fdt-map.json?v='+(D_VER.fdt||''),'json').then(j=>{FDTM=j||{};FDT_LD=0;delete DERR.fdt;/* 「FDT로 내보내기」 단추가 켜지게 */if(ui.tab==='dungeon'&&ui.dpm)dRedraw()}).catch(()=>{FDT_LD=0;DERR.fdt=Date.now()})}
const LDA='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()';
function ldEnc(u){let s='',i=0;const n=u.length;for(;i+2<n;i+=3){let c=u[i]+u[i+1]*256+u[i+2]*65536;for(let k=0;k<4;k++){s+=LDA[c%64];c=Math.floor(c/64)}}let c=0,b=0;for(;i<n;i++){c+=u[i]*Math.pow(2,b);b+=8}while(b>0){s+=LDA[c%64];c=Math.floor(c/64);b-=6}return s}
function ldDec(s){s=s.replace(/^[\x00-\x20]+|[\x00-\x20]+$/g,'');const R={};for(let i=0;i<64;i++)R[LDA.charCodeAt(i)]=i;const n=s.length;if(n<2)return null;const o=[];let i=0;
  for(;i+3<n;i+=4){const x=[0,1,2,3].map(k=>R[s.charCodeAt(i+k)]);if(x.some(v=>v==null))return null;let c=x[0]+x[1]*64+x[2]*4096+x[3]*262144;o.push(c%256);c=Math.floor(c/256);o.push(c%256);o.push(Math.floor(c/256))}
  let c=0,b=0;for(;i<n;i++){const x=R[s.charCodeAt(i)];if(x==null)return null;c+=x*Math.pow(2,b);b+=6}while(b>=8){o.push(c%256);c=Math.floor(c/256);b-=8}return new Uint8Array(o)}
/* AceSerializer-3.0 (바이트 = UTF-8, 글자 하나 = 바이트 하나) */
const u8s=t=>unescape(encodeURIComponent(t)),su8=t=>{try{return decodeURIComponent(escape(t))}catch(e){return t}};
function aceSer(v){if(typeof v==='string')return '^S'+u8s(v).replace(/[\x00-\x20\x5e\x7e\x7f]/g,ch=>{const n=ch.charCodeAt(0);return n===30?'~z':n<=32?'~'+String.fromCharCode(n+64):n===94?'~}':n===126?'~|':'~{'});
  if(typeof v==='number'){if(!isFinite(v))throw new Error('num');return '^N'+(Number.isInteger(v)?v:+v.toFixed(4))}if(typeof v==='boolean')return v?'^B':'^b';if(v==null)return '^Z';
  let s='^T';if(Array.isArray(v))v.forEach((x,i)=>{s+='^N'+(i+1)+aceSer(x)});else Object.keys(v).forEach(k=>{s+=(/^\d+$/.test(k)?'^N'+k:aceSer(k))+aceSer(v[k])});return s+'^t'}
function aceDe(str){str=str.replace(/[\x00-\x20\x7f]/g,'');if(str.slice(0,2)!=='^1')throw new Error('ace');const T=[];str.slice(2).replace(/\^(.)([^^]*)/g,(m,c,d)=>{T.push([c,d]);return ''});let p=0;
  const val=()=>{const [c,d]=T[p++]||[];if(c==='S')return su8(d.replace(/~./g,e=>{const x=e.charCodeAt(1);return x<122?String.fromCharCode(x-64):x===122?'\x1e':x===123?'\x7f':x===124?'~':'^'}));
    if(c==='N'){const n=Number(d);if(isNaN(n))throw new Error('num');return n}if(c==='F'){const [c2,e]=T[p++]||[];if(c2!=='f')throw new Error('float');return Number(d)*Math.pow(2,Number(e))}
    if(c==='B')return true;if(c==='b')return false;if(c==='Z')return null;
    if(c==='T'){const o={};for(;;){if(!T[p])throw new Error('tbl');if(T[p][0]==='t'){p++;break}const k=val();const v=val();o[k]=v}return o}throw new Error('ctl '+c)};
  return val()}
async function rawDeflate(u){const cs=new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'));return new Uint8Array(await new Response(cs).arrayBuffer())}
async function rawInflate(u){const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(ds).arrayBuffer())}
const fdtOk=()=>!!(FDTM&&DGX&&FDTM[DGX.slug]&&FDTM[DGX.slug].s===dgSig(DGX.fl));
const hex6=c=>String(c||'').replace('#','').toLowerCase().slice(0,6);
/* FDT 번호표: m["층:무리"] = [[적, 클론, 무리 안 몹 j, FDT 층]…] · bs[NPC] = [적, 클론, 층](보스) · w[층] = [xY,x0,yX,y0](세계→FDT 지도) · b[우리 층] = [xmin,xmax,ymin,ymax] */
const r1=v=>Math.round(v*10)/10;
function fdtBossIds(){const o={};const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];DGX.fl.forEach((f,fi)=>{if(!f||!f.pid)return;Object.entries(f.pid).forEach(([n,id])=>{if(id)o[id]='b:'+fi+':'+n})});return o}
function fdtBossKeyId(k){const [,fi,t]=k.split(':');const f=DGX.fl[+fi];return f&&f.pid?f.pid[String(parseInt(t))]:0}
/* 그림 한 점이 FDT 어느 층인지: 우리 층에서 가장 가까운 무리의 FDT 층 */
function fdtSlAt(F,fi,x,y){let bd=1e9,sl=+Object.keys(F.w)[0]||1;const f=DGX.fl[fi];if(!f||!f.mob)return sl;f.mob.p.forEach((m,i)=>{const L=F.m[fi+':'+i];if(!L||!L.length)return;const d=Math.hypot(m[0]-x,m[1]-y);if(d<bd){bd=d;sl=L[0][3]}});return sl}
function fdtToMap(F,fi,sl,x,y){const b=F.b[fi]||F.b[0];const w=F.w[sl];const wy=b[3]-x/100*(b[3]-b[2]),wx=b[1]-y/100*(b[1]-b[0]);return [r1(w[0]*wy+w[1]),r1(w[2]*wx+w[3])]}
function fdtFromMap(F,sl,mx,my){const w=F.w[sl];if(!w)return null;const wy=(mx-w[1])/w[0],wx=(my-w[3])/w[2];
  /* 그 FDT 층 몹이 있는 우리 층 중 범위 안에 드는 곳 */const cand=[];F.b.forEach((b,fi)=>{if(Object.entries(F.m).some(([k,L])=>+k.split(':')[0]===fi&&L.some(q=>q[3]===+sl)))cand.push(fi)});if(!cand.length)cand.push(0);
  let fi=cand.find(f=>{const b=F.b[f];return wx>=b[0]&&wx<=b[1]&&wy>=b[2]&&wy<=b[3]});if(fi==null)fi=cand[0];const b=F.b[fi];return [fi,+((b[3]-wy)/(b[3]-b[2])*100).toFixed(2),+((b[1]-wx)/(b[1]-b[0])*100).toFixed(2)]}
async function fdtExport(name,P){const F=FDTM[DGX.slug];const X=new Set(P.x||[]);const own=new Set();P.p.forEach(ks=>ks.forEach(k=>{if(k.slice(0,2)!=='b:'&&k.split(':').length===3)own.add(k)}));
  let nb=0,nm=0;const pulls=[];let sl0=0;
  P.p.forEach((ks,j)=>{if(!ks.length)return;const o={};const add=(e,c,sl)=>{o[e]=o[e]||[];if(!o[e].includes(c))o[e].push(c);if(!sl0)sl0=sl};
    ks.forEach(k=>{if(k.slice(0,2)==='b:'){const B=F.bs&&F.bs[fdtBossKeyId(k)];if(B){add(B[0],B[1],B[2]);nb++}return}const q=k.split(':');
      if(q.length===3){(F.m[q[0]+':'+q[1]]||[]).forEach(x=>{if(x[2]===+q[2]){add(x[0],x[1],x[3]);nm++}})}
      else (F.m[k]||[]).forEach(x=>{const mk=k+':'+x[2];if(!X.has(mk)&&!own.has(mk))add(x[0],x[1],x[3])})});
    Object.keys(o).forEach(e=>o[e].sort((a,b)=>a-b));if(Object.keys(o).length){o.color=hex6(pCol(j+1));pulls.push(o)}});
  if(!pulls.length)throw new Error('FDT로 보낼 풀이 없어요');let uid='';for(let i=0;i<11;i++)uid+=LDA[Math.floor(Math.random()*64)];
  /* 공격대 표식 = FDT 몹 오른쪽 클릭 표식(enemyAssignments) */const asg={};let nk=0;Object.entries(P.mk||{}).forEach(([k,v])=>{const q=k.split(':');let L=[];
    if(q[0]==='b'){const B=F.bs&&F.bs[fdtBossKeyId(k)];if(B)L=[[B[0],B[1]]]}else L=(F.m[q[0]+':'+q[1]]||[]).filter(x=>x[2]===+q[2]);L.forEach(x=>{(asg[x[0]]=asg[x[0]]||{})[x[1]]=v;nk++})});
  /* 그리기 = FDT 그림(연필·화살표·메모) — 좌표는 우리 지도 % → 세계 → FDT 지도 */const objs=[];const SZ=w=>w<=2?2:w<=4?3:5;
  (P.o||[]).forEach(o=>{if(!F.b[o.f])return;if(o.t==='n'){const sl=fdtSlAt(F,o.f,o.x,o.y);const [mx,my]=fdtToMap(F,o.f,sl,o.x,o.y);objs.push({d:[mx,my,sl,true,String(o.s||'').slice(0,200)],n:true});return}
    if(!o.d||o.d.length<2)return;const sl=fdtSlAt(F,o.f,o.d[0][0],o.d[0][1]);const Q=o.d.map(q=>fdtToMap(F,o.f,sl,q[0],q[1]));const l=[];for(let i=1;i<Q.length;i++)l.push(Q[i-1][0],Q[i-1][1],Q[i][0],Q[i][1]);
    const hx=hex6(o.c||'#ffffff');if(o.t==='a'){const a=Q[Q.length-2],z=Q[Q.length-1];objs.push({d:[SZ(o.w||4)+8,1,sl,true,hx,0],l,t:[+Math.atan2(a[1]-z[1],a[0]-z[0]).toFixed(4)]})}else objs.push({d:[SZ(o.w||4),1.1,sl,true,hx,0,true],l})});
  const value={currentDungeonIdx:F.d,currentPull:1,currentSublevel:sl0||1,pulls,selection:[1]};if(nk)value.enemyAssignments=asg;
  const preset={text:String(name||'와포 도우미 루트').slice(0,40),uid,value,objects:objs};
  const bin=aceSer(preset);const full='^1'+bin+'^^';const U=new Uint8Array(full.length);for(let i=0;i<full.length;i++)U[i]=full.charCodeAt(i)&255;
  return {code:'!~FDT1~'+ldEnc(await rawDeflate(U)),n:pulls.length,b:nb,m:nm,k:nk,o:objs.length}}
async function fdtImport(code){if(!FDTM){fdtLoad(true);throw new Error(DERR.fdt?'FDT 번호표를 못 받았어요 — 인터넷이 되면 다시 해 주세요':'FDT 번호표를 받는 중이에요 — 잠시 뒤 다시')}const raw=ldDec(code.trim().slice(7));if(!raw)throw new Error('FDT 코드를 읽지 못했어요 — 앞뒤 빠진 글자가 없는지 봐 주세요');
  let txt;try{const u=await rawInflate(raw);txt='';for(let i=0;i<u.length;i++)txt+=String.fromCharCode(u[i])}catch(e){throw new Error('FDT 코드를 풀지 못했어요')}
  let o;try{o=aceDe(txt)}catch(e){throw new Error('FDT 코드 내용이 이상해요')}
  if(!o||!o.value||!o.value.pulls)throw new Error('FDT 루트가 아니에요');const di=+o.value.currentDungeonIdx;const sl=Object.keys(FDTM).find(k=>k!=='_'&&FDTM[k].d===di);
  if(!sl)throw new Error('이 앱에 없는 FDT 던전이에요(FDT 번호 '+di+')');if(sl!==DGX.slug){const g=DG[sl];throw new Error('다른 던전 루트예요'+(g&&(g.ko||g.name)?' — '+(g.ko||g.name):''))}
  const F=FDTM[sl];if(F.s!==dgSig(DGX.fl))throw new Error('몹 자료가 바뀌어 이 루트를 못 가져와요');
  const RV={};Object.entries(F.m).forEach(([k,L])=>L.forEach(([e,c,j])=>{RV[e+':'+c]=[k,j]}));const BI=fdtBossIds();const RB={};Object.entries(F.bs||{}).forEach(([id,q])=>{if(BI[id])RB[q[0]+':'+q[1]]=BI[id]});
  /* 풀마다 (무리, 몹 j) 모으기 → 무리 몹이 모두 한 풀에 있으면 무리째, 나뉘었으면 몹 하나씩 */
  let skip=0;const raw2=Object.keys(o.value.pulls).map(Number).sort((a,b)=>a-b).map(i=>{const pl=o.value.pulls[i]||{};const L=[];Object.keys(pl).forEach(e=>{if(!/^\d+$/.test(e))return;Object.values(pl[e]||{}).forEach(c=>{const r=RV[e+':'+c];if(r)L.push(r);else if(RB[e+':'+c])L.push([RB[e+':'+c]]);else skip++})});return L});
  const where={};raw2.forEach((L,pi)=>L.forEach(r=>{if(r.length<2)return;const w=where[r[0]]=where[r[0]]||{};(w[pi]=w[pi]||new Set()).add(r[1])}));
  const whole=k=>{const w=where[k];const ps=Object.keys(w);if(ps.length!==1)return false;const all=new Set(F.m[k].map(q=>q[2]));return [...all].every(j=>w[ps[0]].has(j))};
  const PL=raw2.map(L=>{const ks=[];const seen=new Set();L.forEach(r=>{const key=r.length<2?r[0]:whole(r[0])?r[0]:r[0]+':'+r[1];if(!seen.has(key)){seen.add(key);ks.push(key)}});return ks}).filter(x=>x.length);
  if(!PL.length)throw new Error('묶은 풀이 없는 FDT 루트예요');
  const mk={};Object.entries(o.value.enemyAssignments||{}).forEach(([e,C])=>Object.entries(C||{}).forEach(([c,v])=>{v=+v;if(!(v>=1&&v<=8))return;const r=RV[e+':'+c];if(r)mk[r[0]+':'+r[1]]=v;else if(RB[e+':'+c])mk[RB[e+':'+c]+':0']=v}));
  /* FDT 그림 → 우리 그림(연필·화살표·메모, 숨긴 그림은 뺌) */const O=[];const WD=z=>z<=2?2:z<=3?4:7;const hx=v=>/^[0-9a-f]{6}$/i.test(String(v||''))?'#'+String(v).toLowerCase():'#ffffff';
  Object.keys(o.objects||{}).map(Number).sort((a,b)=>a-b).forEach(i=>{const ob=o.objects[i];if(!ob||!ob.d||ob.d[4]===false)return;const d=ob.d;
    if(ob.n){const q=fdtFromMap(F,d[3],+d[1],+d[2]);if(q)O.push({t:'n',f:q[0],x:q[1],y:q[2],s:String(d[5]||'').slice(0,200)});return}
    const l=Object.keys(ob.l||{}).map(Number).sort((a,b)=>a-b).map(k=>+ob.l[k]);if(l.length<4)return;const arrow=!!ob.t;let cur=null;const flush=()=>{if(cur&&cur.length>=2){const f0=cur[0][0];O.push({t:arrow?'a':'p',f:f0,c:hx(d[5]),w:WD((+d[1]||3)-(arrow?8:0)),d:cur.map(q=>[q[1],q[2]])})}cur=null};
    for(let s=0;s+3<l.length;s+=4){const a=fdtFromMap(F,d[3],l[s],l[s+1]),b=fdtFromMap(F,d[3],l[s+2],l[s+3]);if(!a||!b)continue;
      if(cur){const z=cur[cur.length-1];if(Math.hypot(z[1]-a[1],z[2]-a[2])>.6||z[0]!==a[0])flush()}if(!cur)cur=[a];cur.push(b)}flush()});
  const P={s:dgSig(DGX.fl),p:PL,lv:2};if(Object.keys(mk).length)P.mk=mk;if(O.length)P.o=O.slice(0,300);
  const R=dpRoutesW();R.L.push({n:String(o.text||'FDT 루트').slice(0,24),p:P});dpSwitch(R.L.length-1);return {n:PL.length,skip,k:Object.keys(mk).length,o:O.length}}
/* ── MDT 프리셋처럼 던전마다 루트 여러 개(이름 고르기·새 루트·복사·이름 바꾸기·지우기·내보내기 코드·가져오기). 지금 루트는 c.dgp[slug], 나머지는 c.dgrs[slug].L[j].p ── */
function dpRoutes(c,slug){const R=c.dgrs&&c.dgrs[slug];if(R&&R.L&&R.L.length){R.i=Math.max(0,Math.min(R.i||0,R.L.length-1));return R}return {i:0,L:[{n:'내 루트'}],v:1}}
function dpRoutesW(){const c=DGX.c,sl=DGX.slug;c.dgrs=c.dgrs||{};let R=c.dgrs[sl];if(!R||!R.L||!R.L.length)R=c.dgrs[sl]={i:0,L:[{n:'내 루트'}]};return R}
function dpCurCopy(){const c=DGX.c,sl=DGX.slug;return c.dgp&&c.dgp[sl]?JSON.parse(JSON.stringify(c.dgp[sl])):null}
function dpSwitch(j){const c=DGX.c,sl=DGX.slug;const R=dpRoutesW();if(j===R.i||!R.L[j])return;R.L[R.i].p=dpCurCopy();const nx=R.L[j].p;c.dgp=c.dgp||{};if(nx){dpTidy(nx,-1);c.dgp[sl]=nx}else delete c.dgp[sl];delete R.L[j].p;R.i=j;
  ui.dpkI=0;ui.dpNew=null;if(ui.dpUndo)delete ui.dpUndo[sl];if(ui.dpRedo)delete ui.dpRedo[sl];save();dpFloor()}
function mdtRoute(c){const R=dpRoutes(c,DGX.slug);/* 보관 목록이 빈 채로 남지 않게(캐릭터를 바꿨을 때 등) */const m=ui.dpRt==='old'&&!((c.dgpOld||{})[DGX.slug]||[]).length?'':(ui.dpRt||'');const cur=R.L[R.i]||{n:'내 루트'};
  let h='<div class="mdrt"><span class="mdrl">루트</span><select class="mdrs" aria-label="루트 고르기">'+R.L.map((r,j)=>'<option value="'+j+'"'+(j===R.i?' selected':'')+'>'+esc(r.n||('루트 '+(j+1)))+'</option>').join('')+'</select><button class="btn sm ghost mdrm" data-a="dprt" data-k="m" aria-expanded="'+(m==='m')+'" aria-label="루트 메뉴">⋯</button></div>';
  if(m==='m')h+='<div class="mdrp mdmenu">'+[['new','새 루트'],['dup','지금 루트 복사'],['ren','이름 바꾸기'],['del','이 루트 지우기',R.L.length<=1],['exp','내보내기(코드)'],['imp','가져오기(코드·FDT)'],['fexp','FDT로 내보내기',!fdtOk()],['aexp','와포 도우미 애드온으로']].concat(((c.dgpOld||{})[DGX.slug]||[]).length?[['old','보관한 예전 계획 ('+c.dgpOld[DGX.slug].length+')']]:[]).concat([['x','닫기']]).map(([k,t,d])=>'<button data-a="dprt" data-k="'+k+'"'+(d?' disabled'+(k==='fexp'?' title="FDT 번호표가 지금 지도와 안 맞거나 아직 안 받아져서 지금은 못 써요"':''):'')+'>'+t+'</button>').join('')+'</div>';
  else if(m==='ren')h+='<div class="mdrp"><input class="mdri" maxlength="24" value="'+esc(cur.n||'')+'" aria-label="루트 이름"><button class="btn sm" data-a="dprt" data-k="rensave">저장</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
  else if(m==='del')h+='<div class="mdrp"><p>「'+esc(cur.n||'')+'」 루트를 지울까요? 묶은 풀도 같이 지워져요.</p><button class="btn sm" data-a="dprt" data-k="delok">지우기</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
  else if(m==='exp')h+='<div class="mdrp"><p>이 코드를 친구에게 보내면 「가져오기」로 같은 루트를 받을 수 있어요.</p><textarea class="mdrc" readonly rows="3">'+esc(ui.dpExp||'만드는 중…')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy">코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>';
  else if(m==='fexp')h+='<div class="mdrp"><p>게임에서 <b>/fdt</b> → <b>Import</b>(가져오기)에 붙여 넣으면 FDT에 같은 풀·보스·표식·그림이 들어가요.'+(ui.dpFi?' · 풀 '+ui.dpFi.n+'개'+(ui.dpFi.b?' · 보스 '+ui.dpFi.b:'')+(ui.dpFi.m?' · 따로 뺀 몹 '+ui.dpFi.m:'')+(ui.dpFi.k?' · 표식 '+ui.dpFi.k:'')+(ui.dpFi.o?' · 그림 '+ui.dpFi.o:''):'')+'</p><textarea class="mdrc" readonly rows="4">'+esc(ui.dpExp||'만드는 중…')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy">코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>';
  else if(m==='aexp'){const W=ui.dpAx;h+='<div class="mdrp"><p>게임에서 <b>/wfh 풀 넣기</b>(또는 <b>/wfh 추천</b> 창)에 붙여 넣으면 지금 풀·남은 몹·표식이 화면에 떠요. 포에버는 애드온이 몹 죽음을 못 세서, 한 풀이 끝나면 창의 <b>&gt;</b> 버튼(또는 <b>/wfh 풀 다음</b>)으로 넘겨요.'+(W?' · 풀 '+W.n+'개 · 몹 '+W.m+'마리':'')+' <small>와포 도우미 애드온 v4.0부터</small></p><textarea class="mdrc" readonly rows="3">'+esc(W?W.code:'묶은 풀이 없어요')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy"'+(W?'':' disabled')+'>코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>'}
  else if(m==='old'){const L=(c.dgpOld||{})[DGX.slug]||[];h+='<div class="mdrp mdold"><p>몹 자료가 바뀌기 전에 짠 풀 계획이에요. 꺼내면 새 루트로 들어가요. 몹 자료가 바뀐 층은 몹이 어긋날 수 있어요.</p>'
    +L.map((x,i)=>{const pp=((x.p&&x.p.p)||[]).filter(k=>Array.isArray(k)&&k.length),n=pp.filter(ks=>ks.some(kk=>dpKeyOk(DGX.fl,kk))).length;return '<div class="mdoi"><span><b>'+esc(x.n||'내 루트')+'</b> <small>'+(x.t?new Date(x.t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})+' 보관 · ':'')+'풀 '+n+'개'+(n<pp.length?' (원래 '+pp.length+'개 · '+(n?'나머지는 ':'')+'지금 몹 자료에 없어요)':'')+'</small></span><button class="btn sm" data-a="dprt" data-k="oldget:'+i+'"'+(n?'':' disabled title="지금 몹 자료로는 꺼낼 풀이 없어요"')+'>새 루트로 꺼내기</button><button class="btn sm ghost" data-a="dprt" data-k="olddel:'+i+'">지우기</button></div>'}).join('')+'<button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>'}
  else if(m==='imp')h+='<div class="mdrp"><p>받은 루트 코드(이 앱 WF1… 또는 FDT !~FDT1~…)를 붙여 넣으세요. 새 루트로 들어가요.</p><textarea class="mdrc mdrin" rows="3" placeholder="WF1…"></textarea>'+(ui.dpImpErr?'<p class="warn">'+esc(ui.dpImpErr)+'</p>':'')+'<button class="btn sm" data-a="dprt" data-k="impok">가져오기</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
  return h}
async function dpImport(code){const o=await bkDecode(code);if(!o||o.t!=='route'||!Array.isArray(o.p))throw new Error('루트 코드가 아니에요');
  if(o.d!==DGX.slug){const g=DG[o.d];throw new Error('다른 던전 루트예요'+(g&&(g.ko||g.name)?' — '+(g.ko||g.name):''))}
  const sig=dgSig(DGX.fl);
  /* 몹 자료가 바뀌기 전에 만든 코드: 층마다 견줘 무리 수가 같은 층만 가져옴 — 예전엔 층 하나만 바뀌어도 「못 가져와요」로 통째로 거절했음 */
  let lost=0;if(o.s!==sig){const M=dpMigrate({s:String(o.s||''),p:o.p,x:Array.isArray(o.x)?o.x:undefined,mk:o.mk&&typeof o.mk==='object'?o.mk:undefined},DGX.fl);lost=M.stale.lost;o.p=M.p;o.x=M.x;o.mk=M.mk}
  const ok=k=>dpKeyOk(DGX.fl,k);
  const p=o.p.map(x=>Array.isArray(x)?x.filter(ok):[]).filter(x=>x.length);if(!p.length)throw new Error(o.s!==sig?'몹 자료가 바뀌어 이 루트를 못 가져와요':'묶은 풀이 없는 코드예요');
  const X=Array.isArray(o.x)?o.x.filter(k=>ok(k)&&String(k).split(':').length===3&&String(k)[0]!=='b').map(String):[];const MK={};if(o.mk&&typeof o.mk==='object')Object.entries(o.mk).forEach(([k,v])=>{v=+v;const q=k.split(':');const base=q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k;if(v>=1&&v<=8&&Number.isInteger(v)&&ok(base)&&(q[0]==='b'||q.length===3))MK[k]=v});
  const O=Array.isArray(o.o)?o.o.filter(x=>x&&typeof x==='object'&&(x.t==='n'?isFinite(x.x)&&isFinite(x.y):Array.isArray(x.d))&&DGX.fl[x.f]).slice(0,300).map(x=>x.t==='n'?{t:'n',f:x.f,x:+x.x,y:+x.y,s:String(x.s||'').slice(0,200)}:{t:['p','l','a'].includes(x.t)?x.t:'p',f:x.f,c:/^#[0-9a-f]{6}$/i.test(x.c)?x.c:'#ffffff',w:DRW.includes(+x.w)?+x.w:4,d:x.d.slice(0,400).filter(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])).map(q=>[+q[0],+q[1]])}):[];
  const R=dpRoutesW();R.L.push({n:String(o.n||'가져온 루트').slice(0,24),p:Object.assign({s:sig,p,lv:2},O.length?{o:O}:{},X.length?{x:X}:{},Object.keys(MK).length?{mk:MK}:{})});dpSwitch(R.L.length-1);return {n:p.length,lost}}
/* 와포 도우미 애드온(Pull.lua) 풀 코드: WFP1;N:던전;P:풀/풀…;M:키=이름,… — 몹 = 키*마리[*표식들][!보스], 키 = NPC 번호(36진수) 또는 _번호(이름으로만) */
function wfpCode(P){const NM={},UK={};let un=0;const cl=t=>String(t||'').replace(/[;,=\/*.!\r\n|]/g,'').trim().slice(0,40);
  const key=(id,n)=>{n=cl(n);if(id){const k=(+id).toString(36);if(!NM[k])NM[k]=n;return k}if(!UK[n]){UK[n]='_'+(un++).toString(36);NM[UK[n]]=n}return UK[n]};
  const I=planIdx(P);const X=new Set(P.x||[]);const pullOf=k=>{if(I[k]!=null)return I[k];if(X.has(k))return -1;const v=I[mkPack(k)];return v==null?-1:v};
  const MK={};Object.entries(P.mk||{}).forEach(([k,v])=>{const q=k.split(':');let j,kk;if(q[0]==='b'){const bk=q.slice(0,3).join(':');j=I[bk];const B=planBs({p:[[bk]]},0)[0];kk=B?key(B.id,B.nm):null}
    else{j=pullOf(k);const f=DGX.fl[+q[0]];const m=f&&f.mob&&f.mob.p[+q[1]];const pt=m&&m[9]&&m[9][+q[2]];const ty=m&&m[7]&&m[7][pt?pt[2]:0];kk=ty?key(f.mob.id&&f.mob.id[ty[0]],ty[0]):null}
    if(j==null||j<0||!kk)return;(MK[j+'|'+kk]=MK[j+'|'+kk]||[]).push(v)});
  const out=[];let mobs=0;P.p.forEach((ks,j)=>{const A={},ord=[];planMs(P,j).forEach(([m,i,f])=>m[7].forEach(x=>{const k=key(f.mob.id&&f.mob.id[x[0]],x[0]);if(A[k]==null){A[k]=0;ord.push(k)}A[k]+=x[1]}));
    const E=ord.map(k=>{mobs+=A[k];const mk=MK[j+'|'+k];return k+'*'+A[k]+(mk?'*'+mk.sort().join(''):'')});
    planBs(P,j).forEach(B=>{const k=key(B.id,B.nm);const mk=MK[j+'|'+k];E.push(k+'*1'+(mk?'*'+mk.join(''):'')+'!')});if(E.length)out.push(E.join('.'))});
  if(!out.length)return null;const g=DG[DGX.slug]||{};
  return {code:'WFP1;N:'+cl(g.ko||g.name||'')+';P:'+out.join('/')+';M:'+Object.entries(NM).map(([k,v])=>k+'='+v).join(','),n:out.length,m:mobs}}
/* MDT 풀 오른쪽 클릭 메뉴(폰은 ⋯·꾹 누르기): 위로·아래로·앞에 새 풀·뒤에 새 풀·위 풀과 합치기·아래 풀과 합치기·비우기·지우기·닫기 */
function mdtMenu(P,j,has){const B=(a,k,t,dis)=>'<button data-a="'+a+'"'+(k!=null?' data-k="'+k+'"':'')+(dis?' disabled':'')+'>'+t+'</button>';const last=j>=P.p.length-1;
  return '<div class="mdmenu" role="menu">'+B('dpmv',-1,'▲ 위로',j<=0)+B('dpmv',1,'▼ 아래로',last)+B('dpins',-1,'앞에 새 풀 끼우기')+B('dpins',1,'뒤에 새 풀 끼우기')+B('dpmerge',null,'위 풀과 합치기',j<=0)+B('dpmergd',null,'아래 풀과 합치기',last)+B('dpclr',null,'이 풀 비우기',!has)+B('dpdel',null,'이 풀 지우기',!has&&P.p.length<=1)+B('dpsm',j,'여러 풀 고르기',P.p.length<2)+B('dpmenu',-1,'닫기')+'</div>'}
/* 여러 풀 고르기(MDT: Ctrl/Shift+누르기 · 폰: 풀 메뉴 → 여러 풀 고르기) — 던전·루트가 바뀌면 풂 */
function mdSelOf(P){const S=ui.mdSel;if(!S||S.s!==DGX.slug+'|'+dpRoutes(DGX.c,DGX.slug).i)return null;S.j=S.j.filter(j=>j<P.p.length);return S.j.length?S:null}
function mdtList(c){const P=DGX.P;const my=c.lv||1;const k=P.k;const tot=P.p.filter(x=>x.length).length;const L=planMs(P,k);const SL=mdSelOf(P);const sel=SL&&(SL.m||SL.j.length>1)?SL:null;
  let rows='',mob=0;P.p.forEach((ks,j)=>{const L2=planMs(P,j);const B2=planBs(P,j);if(!L2.length&&!B2.length&&j!==k)return;const g2=pullAgg(L2);mob+=g2.n;const d2=L2.length?dangerOf(L2,my):null;const on=j===k;
    const BF=B2.map(x=>'<span class="rpfc mdfc bs" title="'+esc(x.nm)+'"><svg viewBox="0 0 24 24"><use href="#mg0"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<i>'+x.n+'</i></span>').join('');
    const lab=(j+1)+'번 풀: '+(B2.length?'보스 '+B2.map(x=>x.nm).join(', ')+(L2.length?' + ':''):'')+(L2.length?g2.rows.map(x=>x.nm+(x.c>1?' '+x.c:'')).join(', ')+' · '+g2.n+'마리 · '+d2[0]:'빈 풀');ui._dpRow=ui._dpRow||{};
    /* MDT처럼 얼굴은 많은 몹부터 */const RW=g2.rows.slice().sort((a,b)=>b.c-a.c);const F=RW.slice(0,6).map(mdtFace).join('')+(RW.length>6?'<span class="mdm">+'+(RW.length-6)+'</span>':'')+(RW.length&&RW.length<=2?'<span class="mdnm">'+esc(RW[0].nm)+(RW.length>1?' 외':'')+'</span>':'');
    rows+='<li class="'+(on?'on':'')+(sel&&sel.j.includes(j)?' sel':'')+'" data-n="'+(j+1)+'" data-j="'+j+'" style="--c:'+pCol(j+1)+'"><button class="mdr" data-a="dpsel" data-k="'+j+'" aria-current="'+on+'" aria-label="'+esc(lab)+'"><span class="mdn">'+(j+1)+'</span><span class="mdf">'+((BF+F)||'<em>빈 풀 — 지도에서 몹을 둘러 그리거나 톡 눌러 넣기</em>')+(B2.length&&!L2.length?'<span class="mdnm">'+esc(B2.map(x=>x.nm).join(', '))+'</span>':'')+'</span>'+(L2.length?'<span class="mdc">'+g2.n+'<small>마리</small></span><i class="mdd '+d2[1]+'" title="'+esc(d2[0])+'"></i>':B2.length?'<span class="mdc">보스</span>':'')+'</button>'
      +(on&&!sel?'<div class="mda"><button class="btn sm ghost" data-a="dpmv" data-k="-1"'+(j<=0?' disabled':'')+' aria-label="이 풀 위로">▲</button><button class="btn sm ghost" data-a="dpmv" data-k="1"'+(j>=P.p.length-1?' disabled':'')+' aria-label="이 풀 아래로">▼</button><button class="btn sm ghost" data-a="dpmerge"'+(k<=0?' disabled':'')+' title="앞 풀과 합치기">위와 합치기</button><button class="btn sm ghost" data-a="dpdel"'+(!L.length&&P.p.length<=1?' disabled':'')+'>지우기</button><button class="btn sm ghost mdmb" data-a="dpmenu" data-k="'+j+'" aria-label="풀 '+(j+1)+' 메뉴" aria-expanded="'+(ui.dpMenu===j)+'">⋯</button></div>'
        +(ui.dpMenu===j?mdtMenu(P,j,L.length):''):'')+'</li>'});
  const sbar=sel?'<div class="mdsb" role="toolbar" aria-label="고른 풀"><p><b>'+sel.j.length+'개 고름</b> '+(sel.m?'줄을 눌러 더 고르거나 빼기':MODK+'+누르기 = 하나씩 · Shift+누르기 = 사이 모두')+'</p><button class="btn sm" data-a="dpsmg"'+(sel.j.length<2?' disabled':'')+'>합치기</button><button class="btn sm ghost" data-a="dpscl">비우기</button><button class="btn sm ghost" data-a="dpsdl">지우기</button><button class="btn sm ghost" data-a="dpsx">취소</button></div>':'';
  if(!rows)rows='<li class="mde">아직 묶은 풀이 없어요. 지도에서 몹을 빙 둘러 그리면 1풀이 돼요.</li>';
  return '<div class="mdtw"><div class="mdt">'+mdtRoute(c)+'<div class="mdh pbr"><button class="btn sm" data-a="dpn" data-k="-1"'+(k<=0?' disabled':'')+' aria-label="앞 풀">◀</button><span class="pcur"><span class="pnum" style="--c:'+pCol(k+1)+'">'+(k+1)+'</span><b>풀 '+(k+1)+'</b><small>/ '+Math.max(tot,k+1)+'</small></span><button class="btn sm" data-a="dpn" data-k="1"'+(k>=P.p.length-1?' disabled':'')+' aria-label="다음 풀">▶</button>'
    +'<button class="btn sm mdadd" data-a="dpadd">＋ 새 풀</button></div>'+sbar+'<ol class="mdl">'+rows+'</ol><p class="mdk"><span>풀 '+tot+'개 · 몹 '+mob+'마리</span><span>위험도 <i class="mdd c-grn"></i>쉬움<i class="mdd c-yel"></i>보통<i class="mdd c-org"></i>위험<i class="mdd c-red"></i>매우</span></p></div></div>'}
/* ── MDT처럼 풀 목록 손잡이(번호 칸)를 끌어 순서 바꾸기 · PC 오른쪽 클릭/폰 꾹 누르기 = 풀 메뉴 · 줄에 마우스 올리면 지도에서 그 풀 진하게 ── */
const MD={};
const HOV=typeof matchMedia==='function'&&matchMedia('(hover:hover) and (pointer:fine)').matches;
function mdRows(){return [...document.querySelectorAll('.mdt .mdl li[data-j]')]}
document.addEventListener('pointerdown',e=>{if(!dpmOn())return;const h=e.target.closest&&e.target.closest('.mdt .mdl li[data-j] .mdn');const li=e.target.closest&&e.target.closest('.mdt .mdl li[data-j]');
  if(li&&e.pointerType==='touch'&&!h){clearTimeout(MD.lp);const x0=e.clientX,y0=e.clientY,j=+li.dataset.j;MD.lpx=[x0,y0];MD.lp=setTimeout(()=>{MD.lp=0;ui._mdLpAt=Date.now();ui.dpMenu=j;if(j!==(ui.dpkI||0)){ui.dpkI=j;dpFloor()}rrMap()},520)}
  if(!h||(e.button&&e.button>0))return;const L=mdRows();if(L.length<2)return;MD.on=1;MD.li=h.closest('li');MD.j=+MD.li.dataset.j;MD.y0=e.clientY;MD.id=e.pointerId;MD.drag=0;MD.rows=L.map(r=>{const b=r.getBoundingClientRect();return [+r.dataset.j,b.top,b.bottom]});if(e.pointerType==='touch'&&e.cancelable)e.preventDefault()},true);
document.addEventListener('pointermove',e=>{if(MD.lp&&MD.lpx&&Math.hypot(e.clientX-MD.lpx[0],e.clientY-MD.lpx[1])>8){clearTimeout(MD.lp);MD.lp=0}
  if(!MD.on||e.pointerId!==MD.id)return;const dy=e.clientY-MD.y0;if(!MD.drag){if(Math.abs(dy)<6)return;MD.drag=1;MD.li.classList.add('mdg');document.querySelector('.mdt').classList.add('mdgo')}
  MD.li.style.transform='translateY('+dy+'px)';let t=MD.j;MD.rows.forEach(([j,a,b])=>{const m=(a+b)/2;if(j>MD.j&&e.clientY>m)t=Math.max(t,j);if(j<MD.j&&e.clientY<m)t=Math.min(t,j)});MD.t=t;
  mdRows().forEach(r=>{const j=+r.dataset.j;r.classList.toggle('mdt1',j===t&&t!==MD.j)});const o=document.querySelector('.mdt .mdl');if(o){const R=o.getBoundingClientRect();if(e.clientY<R.top+24)o.scrollTop-=8;else if(e.clientY>R.bottom-24)o.scrollTop+=8}if(e.cancelable)e.preventDefault()},{passive:false});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{clearTimeout(MD.lp);MD.lp=0;if(!MD.on||e.pointerId!==MD.id)return;MD.on=0;if(!MD.drag)return;ui._mdDragAt=Date.now();
  const f=MD.j,t=MD.t==null?f:MD.t;MD.t=null;if(ev==='pointercancel'||t===f){rrMap();return}
  dgPlanEdit(P=>{const x=P.p.splice(f,1)[0];P.p.splice(t,0,x);P.k=t;delete P.auto2;delete P.rp});toast('풀 '+(f+1)+' → '+(t+1)+'번으로 옮겼어요');dpFloor();rrMap(true)},true));
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!dpmOn())return;if(ui.mbm){e.preventDefault();const k=ui.mbm.k,inM=mbInM();ui.mbm=null;rrMap();if(inM)mbBack(k);return}if(ui.mdSel){e.preventDefault();ui.mdSel=null;rrMap();return}
  /* 풀 줄 ⋯ 메뉴도 Esc로 닫고 ⋯ 단추로 초점 */if(ui.dpMenu!=null){e.preventDefault();const j=ui.dpMenu;ui.dpMenu=null;rrMap();const b=document.querySelector('.mdt [data-a="dpmenu"][data-k="'+j+'"]');if(b)try{b.focus({preventScroll:true})}catch(_){}}});
/* 몹 메뉴 초점: 키보드로 열면 메뉴 첫 단추로, 메뉴에서 고르거나 닫으면 그 몹(보스 핀)으로 — 예전엔 메뉴까지 Tab 200번 넘게, 닫으면 맨 위로 */
const mbInM=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('.mbm'))};
function mbBack(k){const q=String(k).split(':');const el=q[0]==='b'?document.querySelector('.mapw .pin.n[data-a="stp"][data-k="'+q[2]+'"]'):document.querySelector('.mapw [data-a="dpk"][data-k="'+q[0]+':'+q[1]+'"]');if(el)try{el.focus({preventScroll:true})}catch(e){}}
/* 끌기·꾹 누르기 뒤 따라오는 클릭은 무시 */
document.addEventListener('click',e=>{if(!e.target.closest)return;if(e.target.closest('.mdt .mdl li')&&(Date.now()-(ui._mdDragAt||0)<400||Date.now()-(ui._mdLpAt||0)<700)){e.stopPropagation();e.preventDefault();return}
  /* 몹을 꾹 눌러 메뉴를 연 손가락을 뗄 때 따라오는 클릭 — 예전엔 이 클릭이 메뉴를 닫힌 것으로 만들어(누르면 아무 일 없음) 「이 몹만」 같은 단추가 대신 눌렸음 */
  const U=ui._mbUp;if(U&&Date.now()-U.t<500&&Math.hypot(e.clientX-U.x,e.clientY-U.y)<14&&e.target.closest('.mapw,.mbm')){ui._mbUp=null;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(!dpmOn())return;const li=e.target.closest&&e.target.closest('.mdt .mdl li[data-j]');if(li){e.preventDefault();const j=+li.dataset.j;ui.dpMenu=j;if(j!==(ui.dpkI||0)){ui.dpkI=j;dpFloor()}rrMap();return}
  if(e.target.closest&&e.target.closest('.mdt .mdl li[data-j]'))e.preventDefault()});
/* 줄에 마우스: 지도에서 그 풀 도형·번호 진하게(MDT) */
document.addEventListener('mouseover',e=>{if(!HOV||!dpmOn()||!e.target.closest)return;const li=e.target.closest('.mdt .mdl li[data-n]');const n=li?li.dataset.n:null;if(n===MD.hv)return;MD.hv=n;
  document.querySelectorAll('.mobpat .hv,.mapw .mpn.hv').forEach(x=>x.classList.remove('hv'));if(!n)return;document.querySelectorAll('.mobpat [data-n="'+n+'"]').forEach(x=>x.classList.add('hv'));const lb=document.querySelector('.mapw .mpn.kz[data-k="'+(n-1)+'"]');if(lb)lb.classList.add('hv')});
/* PC: 몹 무리에 마우스 — MDT 말풍선(몹·레벨·정예·로머·몇 번 풀) + 그 무리 순찰 길 진하게 */
document.addEventListener('mouseover',e=>{if(!HOV||!dpmOn()||!e.target.closest)return;const b=e.target.closest('.mapw [data-a=dpk]');const k=b?b.dataset.k:null;if(k===MD.tk)return;MD.tk=k;
  document.querySelectorAll('.mtip').forEach(x=>x.remove());document.querySelectorAll('.mobpat .pl.hv').forEach(x=>x.classList.remove('hv'));if(!k||LS.on||GS.on)return;
  const [fi,i]=k.split(':').map(Number);const f=DGX.fl[fi];const m=f&&f.mob&&f.mob.p[i];if(!m)return;const n=DGX.I[k]!=null?DGX.I[k]+1:0;const pt=f.mob.t.some(t=>t[0]===i);
  const rows=(m[7]||[]).map(x=>{const rk=mobRk(x[2]);const lo=x[3]!=null?x[3]:m[5],hi=x[4]!=null?x[4]:m[6];return '<li><b>'+esc(x[0])+'</b>'+(x[1]>1?' ×'+x[1]:'')+' <small>'+(lo===hi?lo:lo+'–'+hi)+'레벨'+(rk==='e'?' · 정예':rk==='r'?' · 희귀':'')+'</small></li>'}).join('');
  const t=document.createElement('div');t.className='mtip';t.innerHTML='<ul>'+rows+'</ul><p>'+(n?'<i class="mdd" style="color:'+pCol(n)+'"></i>풀 '+n:'아직 안 묶음')+(pt?' · <span class="mtr">로머(순찰)</span>':'')+'</p><p class="mth">'+(n?'누르면 지금 풀에서 빼기/넣기 · Alt+끌기 = 다른 풀로':'누르면 지금 풀에 넣기 · Shift+누르면 새 풀')+' · '+MODK+'+누르기 = 몹 하나 · 오른쪽 클릭 = 메뉴'+'</p>';
  const bx=b.closest('.mapbox');if(!bx)return;bx.appendChild(t);const r=b.getBoundingClientRect(),R=bx.getBoundingClientRect();let x=r.right-R.left+8,y=r.top-R.top;if(x+t.offsetWidth>R.width-4)x=r.left-R.left-t.offsetWidth-8;t.style.left=Math.max(4,x)+'px';t.style.top=Math.max(4,Math.min(y,R.height-t.offsetHeight-4))+'px';
  document.querySelectorAll('.mobpat .pl[data-p="'+i+'"]').forEach(x=>x.classList.add('hv'))});
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('.mdt .mdrs')||!dpmOn())return;dpSwitch(+t.value);ui.dpRt='';rrMap(true)});
/* 풀 목록 스크롤 자리 지키기 + 고른 줄이 보이게(다시 그릴 때마다 맨 위로 튀었음) */
function mdtKeep(t){const o=document.querySelector('.mdt .mdl');if(!o)return;if(t!=null)o.scrollTop=t;const r=o.querySelector('li.on');if(!r)return;const a=r.offsetTop-o.offsetTop,b=a+r.offsetHeight;/* 메뉴가 열려 줄이 목록보다 크면 줄 머리가 보이게 */if(a<o.scrollTop||r.offsetHeight>o.clientHeight)o.scrollTop=a-4;else if(b>o.scrollTop+o.clientHeight)o.scrollTop=b-o.clientHeight+4}
/* 탱 풀 짜기: 지금 풀에 무리를 눌러 넣고 빼기(떨어진 무리도 묶으면 체인) · 앞 풀과 합치기 · 새 풀 · 자동 묶기 정도 */
function planPanel(c,f,fi){const P=DGX.P;const my=c.lv||1;const k=P.k;const tot=P.p.filter(x=>x.length).length;
  const L=planMs(P,k);const BK=planBs(P,k);const g=pullAgg(L);const dg=L.length?dangerOf(L,my):null;const pn=L.length?patrolNear(L):[];
  let mobs=0,el=0,all=0,skip=0;DGX.fl.forEach((F,FI)=>F.mob&&F.mob.p.forEach((m,i)=>{all++;
    /* 몹 하나씩 묶은 무리: 풀에 든 몹만 셈(예전엔 무리에 하나라도 묶이면 무리 전체를 세어 「잡는 몹」이 목록보다 많았음) */
    if(m[9]&&m[9].length&&m[7]&&m[7].length){let n=0;m[9].forEach((q,j)=>{if(!planNoP(FI,i,j))return;n++;const x=m[7][q[2]]||m[7][0];if(x[2]>=1&&x[2]!==4)el++});mobs+=n;if(!n)skip++;return}
    if(planNo(FI,i)){
    /* 몹·정예 수는 무리 목록에 나오는 몹으로(카드 pullAgg와 같게) — 무리 자료의 정예 수엔 핀으로 따로 보이는 보스·이름 NPC가 섞여 「몹 124마리(정예 125)」처럼 정예가 더 많았음 */
    if(m[7]&&m[7].length)m[7].forEach(x=>{mobs+=x[1];if(x[2]>=1&&x[2]!==4)el+=x[1]});else{mobs+=m[2];el+=m[4]||0}}else skip++}));
  /* 다음 풀까지 거리(이 층 탱 동선에서) */
  let nx='';const T=navLoad(f)?tankRouteQ(f,fi):null;if(T&&!T.stale){const sg=T.find(s=>s.from.k==='p'&&s.from.j===k&&s.to);if(sg){const yd=sg.yd!=null?sg.yd:null;nx='다음 '+(sg.to.k==='p'?'풀 '+(sg.to.j+1):sg.to.k==='b'?'보스 '+sg.to.t.replace('!',''):'곳')+'까지 '+(yd!=null?'약 '+Math.round(yd)+'야드':'길 못 찾음')}}
  else if(f.nav)nx='탱 동선 계산 중…';
  let h='<div class="pplan">'+(P.rest&&P.rest.fl&&!P.stale?'<p class="warn pstale">↩️ 보관한 예전 계획을 꺼낸 루트예요. '+P.rest.fl.map(x=>(x+1)+'층').join('·')+'은 몹 자료가 바뀌어 묶은 몹이 어긋날 수 있으니 지도에서 확인해 주세요.</p>':'')+(P.stale&&P.stale.lost?'<p class="warn pstale">⚠️ 몹 자료가 바뀌어서 '+P.stale.fl.map(x=>(x+1)+'층').join('·')+'에 '+(P.stale.np?'묶어 둔 무리 '+P.stale.np+'개'+(P.stale.mk?'와 표식 등 '+P.stale.mk+'개':''):'표식 등 '+P.stale.mk+'개')+'가 지금 지도와 안 맞아 뺐어요. '+(P.p.some(x=>x.length)?'다른 층 풀과 보스·그림은 그대로예요.':'다시 묶어 주세요.')+' 예전 계획은 지우지 않고 기록에 남겨 뒀어요.</p>':'')
    +'<p class="mute ptip">'+(ui.dpTool!=='pan'?'<b>올가미</b>: 한 손가락으로 몹을 빙 둘러 그리면 <b>다음 풀</b>(지금 풀 몹까지 두르면 <b>지금 풀에 더하기</b>). 그리는 동안 잡힐 몹이 하얗게 보여요. 몹 톡 = 지금 풀(<b style="color:#f0c25a">'+(k+1)+'</b>)에 넣고 빼기. <b>두 손가락</b>으로 지도 밀기·벌려서 확대 · 마우스: <b>오른쪽 버튼 끌기</b> = 지도 이동, <b>Ctrl+휠</b>(크게 보기에선 휠) = 확대.':'<b>이동</b>: 지도를 밀어 움직여요. 몹을 톡 누르면 지금 풀에 넣고 빼기. 묶으려면 오른쪽 위 「이동」을 눌러 「올가미」로.')+'</p>'
    +'<div class="pcard">'+(BK.length?'<p class="pbs"><b>보스</b> '+BK.map(x=>esc(x.nm)).join(', ')+(L.length?'':' — 이 풀은 보스만')+'</p>':'')+(L.length?'<div class="mch"><b>'+g.n+'마리</b><span>'+(g.lo===g.hi?g.lo:g.lo+'–'+g.hi)+'레벨'+(g.el?' · 정예 '+g.el:'')+'</span><em class="dgr '+dg[1]+'">'+dg[0]+'</em>'+(g.pt?'<em class="ptb">순찰 있음</em>':'')+'</div><ul>'+mobRows(g,k+1,my)+'</ul>'
      +(pn.length?'<p class="warn">순찰 몹이 가까이 지나가요('+pn.join(', ')+') — 지나간 뒤 잡거나 같이 묶기</p>':''):BK.length?'':'<p class="mute">'+(tot?'빈 풀이에요. 지도에서 몹을 올가미로 둘러 그리거나 톡 눌러 넣어 주세요.':'아직 묶은 풀이 없어요. 지도에서 처음 끌 몹들을 '+(HOV?'마우스로':'손가락으로')+' 빙 둘러 그려 보세요 → 1풀')+'</p>')
    +(nx?'<p class="mute pnx">'+nx+'</p>':'')+'</div>'
    +'<div class="pauto"><span>자동으로 묶기</span>'+[1,2,3].map(v=>'<button class="chip'+((P.auto||P.auto2)&&!P.rp&&P.lv===v?' on':'')+'" data-a="dpauto" data-k="'+v+'">'+DPS[v].t+'</button>').join('')+(DGX.rp&&DGX.rp.mp?'<button class="chip'+(P.rp?' on':'')+'" data-a="dprp" title="워크래프트로그 실제 판의 지도 풀 순서 그대로">실제 판처럼</button>':'')+(P.empty?'':'<button class="chip ghost" data-a="dpreset">모두 지우기</button>')+'</div>'
    +'<p class="mute psum">풀 '+tot+'개 · 잡는 몹 '+mobs+'마리(정예 '+el+') · 안 잡는 무리 '+skip+' / '+all+(P.empty?' · 아직 묶은 풀 없음':P.auto?' · 자동 추천(보통) 그대로':P.rp?' · 실제 판처럼 묶음 저장됨':P.auto2?' · 자동 묶기('+DPS[P.lv].t+') 저장됨':' · 내가 고친 계획 저장됨')+'</p>';
  h+='</div>';
  return h}
/* 자료가 늦게 와서 화면 전체를 다시 그릴 때: 풀 짜기·재생 중이면 지도 밀어 둔 자리를 지킴 — 예전엔 폰에서 지도가 왼쪽 위로 튀었음 */
function dRedraw(){if(!me()||ui.onb)return;if(ui.tab==='dungeon'&&document.querySelector('.mapv')){if(mapBusy()){setTimeout(dRedraw,150);return}rrMap(false,true)}else rerender(true)}
function rrMap(center,full){const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;const ml=document.querySelector('.mdt .mdl');const mt=ml?ml.scrollTop:null;if(full||!dgMapOnly())rerender(true);mdtKeep(mt);requestAnimationFrame(dnFit);const v2=document.querySelector('.mapv');if(!v2)return;v2.scrollLeft=sx;v2.scrollTop=sy;
  if(center&&v2.classList.contains('zm')){const cen=()=>{const t=v2.querySelector('.mpn.on');if(t){const r=t.getBoundingClientRect(),rv=v2.getBoundingClientRect();v2.scrollLeft+=r.left+r.width/2-(rv.left+rv.width/2);v2.scrollTop+=r.top+r.height/2-(rv.top+rv.height/2)}};cen();
    /* 처음 보는 층은 그림이 아직 안 받아져 자리가 틀림 → 받으면 다시 가운데로 */const im=v2.querySelector('.mapw>img');if(im&&!im.complete)im.addEventListener('load',cen,{once:true})}}
/* ── 탱 풀 짜기 올가미: 지도에서 손가락·마우스로 몹을 빙 둘러 그리면 안에 든 무리가 다음 번호 풀이 됨(다른 풀에 있던 무리는 옮겨 옴).
   올가미를 그릴 때마다 1풀 → 2풀 → 3풀. 「이동」으로 바꾸면 지도를 밀어 움직임. 예전엔 무리를 하나씩 눌러야만 묶을 수 있었음(용현) ── */
const LS={on:0};
const lsoOn=()=>dpmOn()&&ui.dpTool!=='pan'&&!ui.drT;
const drOn=()=>dpmOn()&&!!ui.drT;
function lsoInside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function lsoDraw(){if(!LS.svg)return;LS.svg.firstChild.setAttribute('d','M'+LS.pts.map(q=>q[0].toFixed(2)+','+q[1].toFixed(2)).join('L')+'Z')}
/* 올가미에 든 무리: 몹 점이 안에 있거나 그린 선에서 손가락 폭(폰 18px·마우스 10px) 안이면 — 예전엔 몹 그림 가운데가 정확히 안에 들어야만 잡혀서
   선이 몹 그림 위로 지나가면 빠졌음(용현 「원하는 만큼 안 묶여」) */
function lsoPick(P){const f=DGX.fl[ui.dfloor||0];if(!f||!f.mob||!LS.w)return [];const r=LS.w.getBoundingClientRect();const sx=r.width/100,sy=r.height/100;const tol=LS.touch?18:10;
  const Q=P.map(q=>[q[0]*sx,q[1]*sy]);const n=Q.length;const near=(x,y)=>{for(let i=0;i<n;i++){const a=Q[i],b=Q[(i+1)%n];const dx=b[0]-a[0],dy=b[1]-a[1];const L=dx*dx+dy*dy;let t=L?((x-a[0])*dx+(y-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));if(Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)<=tol)return true}return false};
  const fi=ui.dfloor||0,ks=[];f.mob.p.forEach((m,i)=>{const q=m[9]&&m[9].length?m[9]:[[m[0],m[1]]];if(q.some(v=>{const x=v[0]*sx,y=v[1]*sy;return lsoInside(Q,x,y)||near(x,y)}))ks.push(fi+':'+i)});return ks}
/* 지금 풀 무리가 하나라도 올가미에 들면 지금 풀에 더하기, 아니면 다음 풀 */
function lsoMode(ks){const P=DGX.P;const cur=P.p[P.k]||[];return cur.length&&ks.some(k=>cur.includes(k)||cur.some(y=>y.startsWith(k+':')))?'add':'new'}
/* 그리는 동안: 잡힐 무리 하얗게 + 위에 「무리 3 · 7마리 → 새 풀 5」 */
function lsoPrev(){LS.raf=0;if(!LS.on||!LS.drag)return;const ks=lsoPick(LS.pts);const S=new Set(ks);
  document.querySelectorAll('.mapw [data-a=dpk].lsi').forEach(e=>{if(!S.has(e.dataset.k))e.classList.remove('lsi')});ks.forEach(k=>{const e=document.querySelector('.mapw [data-a=dpk][data-k="'+k+'"]');if(e)e.classList.add('lsi')});
  let b=LS.v.parentNode.querySelector('.lsoc');if(!b){b=document.createElement('div');b.className='lsoc';LS.v.parentNode.appendChild(b)}
  if(!ks.length){b.textContent='몹을 빙 둘러 그려 주세요';return}const f=DGX.fl[ui.dfloor||0];let n=0;ks.forEach(k=>{const m=f.mob.p[+k.split(':')[1]];n+=m?m[2]:0});
  const P=DGX.P;const md=lsoMode(ks);b.textContent='무리 '+ks.length+' · '+n+'마리 → '+(md==='add'?'지금 풀 '+(P.k+1)+'에 더하기':(P.p[P.k]&&P.p[P.k].length?'새 풀 '+(P.k+2):'풀 '+(P.k+1)))}
function lsoClear(){if(LS.svg)LS.svg.remove();LS.svg=null;document.querySelectorAll('.mapw [data-a=dpk].lsi').forEach(e=>e.classList.remove('lsi'));document.querySelectorAll('.lsoc').forEach(e=>e.remove());if(LS.raf){cancelAnimationFrame(LS.raf);LS.raf=0}}
function lsoEnd(){const P=LS.pts;const ks=P.length>=3?lsoPick(P):[];lsoClear();if(P.length<3)return;const f=DGX.fl[ui.dfloor||0];if(!f||!f.mob)return;
  if(!ks.length){toast('올가미 안에 몹이 없어요 — 몹을 빙 둘러 그려 주세요');return}
  const md=lsoMode(ks);let add=0;dgPlanEdit(Q=>{const cur=Q.p[Q.k];if(md==='add'){const nw=ks.filter(k=>!cur.includes(k)||Q.p.some(x=>x.some(y=>y.startsWith(k+':')))||(Q.x||[]).some(y=>y.startsWith(k+':')));add=nw.length;nw.forEach(k=>dpPackTo(Q,k,Q.k))}
    else{ks.forEach(k=>dpPackTo(Q,k,-1));if(cur&&!cur.length){cur.push(...ks)}else{Q.p.splice(Q.k+1,0,ks.slice());Q.k=Q.k+1}}delete Q.auto2;delete Q.rp});
  const P2=dgPlan(DGX.c,DGX.slug,DGX.fl);const j=ui.dpkI||0;const n=(P2.p[j]||[]).length;toast(md==='add'?(j+1)+'풀에 무리 '+add+'개 더함 · 모두 '+n+'개':(j+1)+'풀: 무리 '+n+'개 묶음 — 또 그리면 다음 풀');rrMap()}
/* 두 손가락: 지도 밀기 + 벌리고 오므려 확대(1–4배) — 올가미 그리던 중 두 번째 손가락이 닿으면 올가미는 취소 */
const GS={p:new Map(),on:0};
function gsMid(){const a=[...GS.p.values()];return [(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)]}
function gsEnd(){GS.on=0;ui._lsoAt=Date.now();ui.drg=null;rrMap()}
document.addEventListener('pointerdown',e=>{if(!(lsoOn()||drOn())||(e.button&&e.button>0))return;if(e.altKey&&e.pointerType==='mouse'&&lsoOn()&&e.target.closest&&e.target.closest('.mapw [data-a=dpk]'))return;const v=e.target.closest&&e.target.closest('.mapv');if(!v||e.target.closest('.mz,.drbar,.dnpop,.dnote'))return;
  const w=v.querySelector('.mapw');if(!w)return;
  if(e.pointerType==='touch'){GS.p.set(e.pointerId,{x:e.clientX,y:e.clientY});if(GS.p.size>=2){if(LS.on){LS.on=0;lsoClear()}if(DR.on){DR.on=0;drClear()}if(!GS.on){const [mx,my,d]=gsMid();const r=v.getBoundingClientRect();GS.on=1;GS.v=v;GS.w=w;GS.d0=Math.max(20,d);GS.z0=ui.dz||1;GS.z=GS.z0;GS.m=[mx,my];
      GS.fx=(v.scrollLeft+mx-r.left)/Math.max(1,w.offsetWidth);GS.fy=(v.scrollTop+my-r.top)/Math.max(1,w.offsetHeight)}if(e.cancelable)e.preventDefault();return}if(GS.on)return}
  if(drOn()){drStart(e,v,w);return}
  LS.on=1;LS.v=v;LS.w=w;LS.pts=[];LS.id=e.pointerId;LS.x0=e.clientX;LS.y0=e.clientY;LS.drag=0;LS.touch=e.pointerType==='touch'},true);
document.addEventListener('pointermove',e=>{
  if(GS.p.has(e.pointerId)){GS.p.set(e.pointerId,{x:e.clientX,y:e.clientY});if(GS.on&&GS.p.size>=2){const [mx,my,d]=gsMid();const z=Math.max(1,Math.min(4,GS.z0*d/GS.d0));const v=GS.v,w=GS.w,r=v.getBoundingClientRect();
      if(Math.abs(z-GS.z)>.01){GS.z=z;ui.dz=Math.round(z*100)/100;w.style.width=(z*100)+'%'}
      v.scrollLeft=GS.fx*w.offsetWidth-(mx-r.left);v.scrollTop=GS.fy*w.offsetHeight-(my-r.top);if(e.cancelable)e.preventDefault();return}}
  if(!LS.on||e.pointerId!==LS.id)return;if(!LS.drag){if(Math.hypot(e.clientX-LS.x0,e.clientY-LS.y0)<(LS.touch?6:8))return;LS.drag=1;try{LS.v.setPointerCapture(e.pointerId)}catch(_){}
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','lso');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('preserveAspectRatio','none');s.innerHTML='<path/>';LS.w.appendChild(s);LS.svg=s;
    const r0=LS.w.getBoundingClientRect();LS.pts.push([(LS.x0-r0.left)/r0.width*100,(LS.y0-r0.top)/r0.height*100])}
  const r=LS.w.getBoundingClientRect();const q=[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];const l=LS.pts[LS.pts.length-1];if(!l||Math.hypot((q[0]-l[0])*r.width/100,(q[1]-l[1])*r.height/100)>=3)LS.pts.push(q);lsoDraw();
  if(!LS.raf)LS.raf=requestAnimationFrame(lsoPrev);if(e.cancelable)e.preventDefault()},{passive:false});
/* PC: 지도 그림을 마우스로 끌면 브라우저가 그림 끌어 옮기기를 시작해 올가미가 끊김 → 막음 */document.addEventListener('dragstart',e=>{if((lsoOn()||drOn())&&e.target.closest&&e.target.closest('.mapv'))e.preventDefault()},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{
  if(GS.p.has(e.pointerId)){GS.p.delete(e.pointerId);if(GS.on){if(GS.p.size<2)gsEnd();return}}
  if(!LS.on||e.pointerId!==LS.id)return;LS.on=0;if(LS.drag){ui._lsoAt=Date.now();if(ev==='pointerup')lsoEnd();else lsoClear()}},true));
/* ── MDT 지도 조작(PC): 휠 = 커서 자리 기준 확대·축소(크게 보기 안에선 그냥 휠, 페이지에선 Ctrl+휠·트랙패드 벌리기), 오른쪽 버튼 끌기 = 지도 이동 ── */
const WZ={};
function wzApply(v,w,z,cx,cy){const r=v.getBoundingClientRect();const fx=(v.scrollLeft+cx-r.left)/Math.max(1,w.offsetWidth),fy=(v.scrollTop+cy-r.top)/Math.max(1,w.offsetHeight);ui.dz=Math.round(z*100)/100;ui.drg=null;w.style.width=(z*100)+'%';v.classList.toggle('zm',z>1);v.scrollLeft=fx*w.offsetWidth-(cx-r.left);v.scrollTop=fy*w.offsetHeight-(cy-r.top)}
document.addEventListener('wheel',e=>{if(!dpmOn()||!e.target.closest)return;const v=e.target.closest('.mapv');if(!v)return;const fs=!!v.closest('.mapbox.fs');if(!(fs||e.ctrlKey||e.metaKey))return;const w=v.querySelector('.mapw');if(!w)return;
  e.preventDefault();e.stopPropagation();const z0=ui.dz||1;const z=Math.max(1,Math.min(4,z0*Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0016))));if(Math.abs(z-z0)<.005)return;wzApply(v,w,z,e.clientX,e.clientY);clearTimeout(WZ.t);WZ.t=setTimeout(()=>rrMap(),260)},{passive:false,capture:true});
document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='mouse'||e.button!==2||!e.target.closest)return;const v=e.target.closest('.mapv');if(!v)return;WZ.p={v,x:e.clientX,y:e.clientY,sl:v.scrollLeft,st:v.scrollTop,mv:0,id:e.pointerId};try{v.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()},true);
document.addEventListener('pointermove',e=>{const P=WZ.p;if(!P||e.pointerId!==P.id)return;const dx=e.clientX-P.x,dy=e.clientY-P.y;if(!P.mv&&Math.hypot(dx,dy)<4)return;P.mv=1;P.v.classList.add('pann');P.v.scrollLeft=P.sl-dx;P.v.scrollTop=P.st-dy},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{const P=WZ.p;if(!P||e.pointerId!==P.id)return;WZ.p=null;P.v.classList.remove('pann');if(P.mv)WZ.noCtx=Date.now();else if(P.ctx&&ev==='pointerup'){const el=document.querySelector('.mapw [data-a="'+P.ctx.a+'"][data-k="'+P.ctx.k+'"]');if(el)mbOpen(el,P.ctx.x,P.ctx.y)}},true));
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.mapv')&&dpmOn()){e.preventDefault()}},true);
/* ── MDT 그리기 도구(Toolbar.lua·PresetObjects.lua 보고 만듦): 펜·선·화살표·메모(번호)·지우개, 색 5가지, 굵기 3가지. 그림은 루트 계획에 같이 저장(P.o), 되돌리기·다시 하기 같이 됨 ── */
const DR={on:0};const DRC=['#ffffff','#ff4d4d','#ffd84a','#4dff88','#4db8ff'];const DRW=[2,4,7];
const drPct=(w,e)=>{const r=w.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
function drClear(){if(DR.svg)DR.svg.remove();DR.svg=null;document.querySelectorAll('.mapw .dro.dre').forEach(x=>x.classList.remove('dre'))}
function drStart(e,v,w){DR.on=1;DR.t=ui.drT;DR.v=v;DR.w=w;DR.id=e.pointerId;DR.x0=e.clientX;DR.y0=e.clientY;DR.pts=[drPct(w,e)];DR.er=new Set();DR.mv=0;
  if(DR.t==='erase'){drErase(e);if(e.cancelable)e.preventDefault();return}if(DR.t==='note')return;
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','drs');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('preserveAspectRatio','none');s.innerHTML='<path/>';w.appendChild(s);DR.svg=s;
  s.firstChild.setAttribute('style','stroke:'+(ui.drC||DRC[0])+';stroke-width:'+((ui.drW||DRW[1])+(DR.t==='arrow'?2:0))+'px');if(e.cancelable)e.preventDefault()}
function drErase(e){document.elementsFromPoint(e.clientX,e.clientY).forEach(el=>{const o=el.closest&&el.closest('[data-o]');if(o&&o.closest('.mapw')===DR.w){DR.er.add(+o.dataset.o);o.classList.add('dre')}})}
document.addEventListener('pointermove',e=>{if(!DR.on||e.pointerId!==DR.id)return;if(Math.hypot(e.clientX-DR.x0,e.clientY-DR.y0)>4)DR.mv=1;
  if(DR.t==='erase'){drErase(e);if(e.cancelable)e.preventDefault();return}if(!DR.svg)return;const q=drPct(DR.w,e);const r=DR.w.getBoundingClientRect();
  if(DR.t==='pen'){const l=DR.pts[DR.pts.length-1];if(Math.hypot((q[0]-l[0])*r.width/100,(q[1]-l[1])*r.height/100)>=3&&DR.pts.length<400)DR.pts.push(q)}else DR.pts[1]=q;
  DR.svg.firstChild.setAttribute('d','M'+DR.pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join('L'));if(e.cancelable)e.preventDefault()},{passive:false});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(!DR.on||e.pointerId!==DR.id)return;DR.on=0;ui._lsoAt=Date.now();const t=DR.t,pts=DR.pts,er=[...DR.er];drClear();if(ev==='pointercancel')return;const fi=ui.dfloor||0;
  if(t==='erase'){if(!er.length)return;dgPlanEdit(P=>{P.o=(P.o||[]).filter((o,i)=>!er.includes(i))});toast('그림 '+er.length+'개 지움');rrMap();return}
  if(t==='note'){if(DR.mv)return;const [x,y]=pts[0];let at=0;dgPlanEdit(P=>{P.o=P.o||[];P.o.push({t:'n',f:fi,x:+x.toFixed(2),y:+y.toFixed(2),s:''});at=P.o.length-1});ui.dnPop=at;ui.dnNew=1;rrMap();const ta=document.querySelector('.dnpop textarea');if(ta)ta.focus();return}
  if(pts.length<2)return;const r=DR.w.getBoundingClientRect();let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot((pts[i][0]-pts[i-1][0])*r.width/100,(pts[i][1]-pts[i-1][1])*r.height/100);if(L<6)return;
  dgPlanEdit(P=>{P.o=P.o||[];P.o.push({t:t==='pen'?'p':t==='line'?'l':'a',f:fi,c:ui.drC||DRC[0],w:ui.drW||DRW[1],d:pts.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)])})});rrMap()},true));
/* 지도에 그림 그리기(mobLayer 안 SVG) — 지도 보기·풀 짜기 둘 다 */
function drSvg(O,fi,W,H){if(!O||!O.length)return '';const v=document.querySelector('.mapv');const dw=Math.max(200,(v&&v.clientWidth?v.clientWidth:Math.min(innerWidth,1000))*(ui.dz||1));const pu=W/dw;let s='<g class="drg">';
  O.forEach((o,i)=>{if(o.f!==fi||o.t==='n'||!o.d||o.d.length<2)return;const P=o.d.map(q=>[q[0]*W/100,q[1]*H/100]);const w=(o.w||4)+(o.t==='a'?2:0);
    s+='<path class="dro" data-o="'+i+'" style="stroke:'+esc(o.c||'#fff')+';stroke-width:'+w+'px" d="M'+P.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+'"/>';
    if(o.t==='a'){const a=P[P.length-2],b=P[P.length-1];const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);const L=(w*3+6)*pu;const p1=[b[0]-L*Math.cos(ang-.45),b[1]-L*Math.sin(ang-.45)],p2=[b[0]-L*Math.cos(ang+.45),b[1]-L*Math.sin(ang+.45)];
      s+='<path class="dro dra" data-o="'+i+'" style="fill:'+esc(o.c||'#fff')+'" d="M'+b.map(x=>x.toFixed(1)).join(',')+'L'+p1.map(x=>x.toFixed(1)).join(',')+'L'+p2.map(x=>x.toFixed(1)).join(',')+'Z"/>'}});return s+'</g>'}
function drNotes(O,fi){if(!O||!O.length)return '';let n=0,h='';O.forEach((o,i)=>{if(o.t!=='n')return;n++;if(o.f!==fi)return;
  h+='<button class="dnote" data-o="'+i+'" data-a="dnote" data-k="'+i+'" style="left:'+o.x+'%;top:'+o.y+'%" aria-label="메모 '+n+(o.s?': '+esc(o.s):'')+'">'+n+'</button>';
  if(ui.dnPop===i){const ed=dpmOn();h+='<div class="dnpop" style="left:'+o.x+'%;top:'+o.y+'%">'+(ed?'<textarea rows="3" maxlength="200" placeholder="예: 여기서 시야 끊고 당기기">'+esc(o.s||'')+'</textarea><div><button class="btn sm" data-a="dnsave" data-k="'+i+'">저장</button><button class="btn sm ghost" data-a="dndel" data-k="'+i+'">지우기</button><button class="btn sm ghost" data-a="dnote" data-k="-1">닫기</button></div>':'<p>'+(o.s?esc(o.s):'(빈 메모)')+'</p><button class="btn sm ghost" data-a="dnote" data-k="-1">닫기</button>')+'</div>'}});return h}
/* 메모 창이 지도 보이는 칸 밖으로 나가면 위·왼쪽·오른쪽으로 돌림 */
/* ── MDT 몹 오른쪽 클릭 메뉴(폰 꾹 누르기): 무리/이 몹 · 지금 풀에 넣기·빼기 · 다른 풀로 · 표식 8가지 · 몹 정보, 보스 핀도 풀에 넣기 ── */
const TYKO={1:'야수',2:'용족',3:'악마',4:'정령',5:'거인',6:'언데드',7:'인간형',8:'동물',9:'기계',10:'알 수 없음',11:'토템',12:'애완동물'};
function mbmHtml(f,fi){const B=ui.mbm;const P=DGX.P;const cur=P.k;let h='',x=0,y=0;const N=P.p.length;
  const chips=(at)=>'<div class="mbch"><span>옮기기</span>'+P.p.map((ks,j)=>(ks.length||j===cur)?'<button data-a="mbto" data-k="'+j+'" style="--c:'+pCol(j+1)+'"'+(j===at?' class="on" disabled':'')+'>'+(j+1)+'</button>':'').join('')+'<button data-a="mbto" data-k="new" title="지금 풀 뒤에 새 풀">＋</button></div>';
  if(B.k.slice(0,2)==='b:'){const pin=f.pins.find(p=>String(parseInt(p.t))===B.t);if(!pin)return '';x=pin.x;y=pin.y;const at=DGX.I[B.k];const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];const st=S.find(z=>z.n===+B.t);
    h='<p class="mbh"><b>'+esc(st?st.nm:'보스 '+B.t)+'</b><small>보스 '+B.t+(at!=null?' · 풀 '+(at+1):' · 아직 풀에 없음')+'</small></p><div class="mbr">'+(at===cur?'<button class="btn sm ghost" data-a="mbout">지금 풀('+(cur+1)+')에서 빼기</button>':'<button class="btn sm" data-a="mbin">지금 풀('+(cur+1)+')에 넣기</button>')+(at!=null&&at!==cur?'<button class="btn sm ghost" data-a="mbout">풀에서 빼기</button>':'')+'</div>'+chips(at==null?-1:at)}
  else{const [,i]=B.k.split(':').map(Number);const m=f.mob.p[i];if(!m)return '';const q=m[9]&&m[9].length?m[9]:[[m[0],m[1],0]];const j=Math.max(0,Math.min(B.j||0,q.length-1));const mk=B.k+':'+j;x=q[j][0];y=q[j][1];
    const multi=q.length>1;const sc=multi&&B.sc==='mob'?'mob':'pack';const pn=planNo(fi,i),mn=planNoP(fi,i,j);const x7=m[7][q[j][2]]||m[7][0]||[];const pt=f.mob.t.some(t=>t[0]===i);
    const lv=(a)=>{const lo=a[3]!=null?a[3]:m[5],hi=a[4]!=null?a[4]:m[6];return lo===hi?lo:lo+'–'+hi};const rk=a=>{const r=mobRk(a[2]);return r==='e'?' · 정예':r==='r'?' · 희귀':''};
    const whole=P.p[cur]&&P.p[cur].includes(B.k)&&!P.p.some(z=>z.some(w=>w.startsWith(B.k+':')))&&!(P.x||[]).some(w=>w.startsWith(B.k+':'));
    h='<p class="mbh"><b>'+esc(x7[0]||'')+'</b><small>'+lv(x7)+'레벨'+rk(x7)+(pt?' · <span class="mtr">로머</span>':'')+' · '+(mn?'풀 '+mn:'안 묶음')+(multi?' · 무리 '+q.length+'마리':'')+'</small></p>'
      +(multi?'<div class="mbsc"><button data-a="mbsc" data-k="pack"'+(sc==='pack'?' class="on"':'')+'>무리 전체('+q.length+')</button><button data-a="mbsc" data-k="mob"'+(sc==='mob'?' class="on"':'')+'>이 몹만</button></div>':'')
      +'<div class="mbr">'+(sc==='pack'?(whole?'<button class="btn sm ghost" data-a="mbout">무리를 지금 풀('+(cur+1)+')에서 빼기</button>':'<button class="btn sm" data-a="mbin">무리를 지금 풀('+(cur+1)+')에 넣기</button>')+(pn&&!whole?'<button class="btn sm ghost" data-a="mbout">무리를 풀에서 빼기</button>':'')
        :(mn===cur+1?'<button class="btn sm ghost" data-a="mbout">이 몹을 지금 풀에서 빼기</button>':'<button class="btn sm" data-a="mbin">이 몹만 지금 풀('+(cur+1)+')에</button>')+(mn&&mn!==cur+1?'<button class="btn sm ghost" data-a="mbout">이 몹을 풀에서 빼기</button>':''))+'</div>'
      +chips(sc==='pack'?(pn?pn-1:-1):(mn?mn-1:-1))
      +'<div class="mbmk"><span>표식</span>'+[1,2,3,4,5,6,7,8].map(n=>'<button data-a="mbmk" data-k="'+n+'" title="'+RTN[n]+'"'+((P.mk||{})[mk]===n?' class="on"':'')+'>'+rtIco(n)+'</button>').join('')+'<button data-a="mbmk" data-k="0" title="표식 없음">✕</button></div>'
      +(ui.mbInfo?'<div class="mbinfo">'+m[7].map(a=>'<p><b>'+esc(a[0])+'</b> ×'+a[1]+' · '+lv(a)+'레벨'+rk(a)+' · '+(TYKO[a[5]]||'')+(f.mob.id&&f.mob.id[a[0]]?' · NPC '+f.mob.id[a[0]]:'')+'</p>').join('')+(pt?'<p class="mtr">이 무리는 순찰해요 — 지나간 뒤 잡거나 같이 묶기</p>':'')+'</div>':'')}
  return '<div class="mbm" data-x="'+x+'" data-y="'+y+'" style="left:'+x+'%;top:'+y+'%" role="dialog" aria-label="몹 메뉴">'+h+'<div class="mbr mbf">'+(B.k.slice(0,2)!=='b:'?'<button class="btn sm ghost" data-a="mbinfo">'+(ui.mbInfo?'정보 접기':'몹 정보')+'</button>':'')+'<button class="btn sm ghost" data-a="mbx">닫기</button></div></div>'}
/* 몹 메뉴 자리: 폰은 화면 아래 판(지도가 낮아 말풍선이 잘렸음), PC는 보이는 지도 안에서 몹 아래·위·옆 중 들어가는 곳(넘치면 안에서 밀기) */
function mbFit(){const m=document.querySelector('.mapw .mbm');if(!m)return;const v=m.closest('.mapv');if(!v)return;
  if(innerWidth<700){m.classList.add('sheet');const t=document.querySelector('.tabs');const tr=t&&getComputedStyle(t).display!=='none'?t.getBoundingClientRect():null;const tb=tr&&tr.height>0&&tr.top<innerHeight?tr.top:innerHeight;m.style.bottom=Math.max(8,innerHeight-tb+8)+'px';m.style.maxHeight=Math.max(200,Math.min(innerHeight*.62,tb-80))+'px';return}
  const op=m.offsetParent||m.parentElement;const W=op.getBoundingClientRect(),V=v.getBoundingClientRect();m.style.maxHeight=Math.max(160,V.height-16)+'px';m.style.transform='none';
  const pw=m.offsetWidth,ph=m.offsetHeight;const ax=parseFloat(m.dataset.x)/100*W.width,ay=parseFloat(m.dataset.y)/100*W.height;const x0=V.left-W.left+8,y0=V.top-W.top+8,x1=V.right-W.left-8,y1=V.bottom-W.top-8;
  const cx=v=>Math.max(x0,Math.min(x1-pw,v)),cy=v=>Math.max(y0,Math.min(y1-ph,v));let L,T;
  if(ay+18+ph<=y1){T=ay+18;L=cx(ax-pw/2)}else if(ay-18-ph>=y0){T=ay-18-ph;L=cx(ax-pw/2)}else if(ax+18+pw<=x1){L=ax+18;T=cy(ay-ph/2)}else if(ax-18-pw>=x0){L=ax-18-pw;T=cy(ay-ph/2)}else{L=cx(ax-pw/2);T=cy(ay+18)}
  m.style.left=L+'px';m.style.top=T+'px'}
function dnFit(){mbFit();['.mapw .dnpop'].forEach(sel=>{const p=document.querySelector(sel);if(!p)return;if(!p)return;const v=p.closest('.mapv');if(!v)return;const V=v.getBoundingClientRect();let r=p.getBoundingClientRect();
  if(r.bottom>V.bottom-4)p.classList.add('up');r=p.getBoundingClientRect();if(r.left<V.left+4)p.classList.add('lf');else if(r.right>V.right-4)p.classList.add('rt')})}
function drBar(){const t=ui.drT||'',c=ui.drC||DRC[0],w=ui.drW||DRW[1];const T=[['pen','펜','M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.42l-2.33-2.33a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83Z'],['line','선','M4 19 19 4l1.4 1.4L5.4 20.4Z'],['arrow','화살표','M5 19 16 8h-5V6h9v9h-2v-5L6.4 20.4Z'],['note','메모','M5 3h14v12l-4 4H5V3Zm2 2v12h7v-3h3V5H7Z'],['erase','지우개','m15.1 3.6 5.3 5.3-9.9 9.9H6.3l-3-3 11.8-12.2ZM8 17h1.7l7.3-7.3-2-2L7.2 15.3 8 17Z']];
  return '<div class="drbar">'+T.map(([k,l,d])=>'<button class="drt'+(t===k?' on':'')+'" data-a="drt" data-k="'+k+'" aria-pressed="'+(t===k)+'" title="'+l+'"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg><span>'+l+'</span></button>').join('')
    +'<span class="drsep"></span>'+DRC.map(x=>'<button class="drc'+(x===c?' on':'')+'" data-a="drc" data-k="'+x+'" style="--c:'+x+'" aria-label="색 '+x+'"></button>').join('')
    +'<span class="drsep"></span>'+DRW.map((x,i)=>'<button class="drw'+(x===w?' on':'')+'" data-a="drw" data-k="'+x+'" aria-label="굵기 '+['가늘게','보통','굵게'][i]+'"><i style="height:'+x+'px"></i></button>').join('')
    +'<button class="drx" data-a="drclr" title="그림 다 지우기">다 지우기</button></div>'}
function mbOpen(el,cx,cy){const fi=ui.dfloor||0;if(el.dataset.a==='dpk'){const k=el.dataset.k;const [,i]=k.split(':').map(Number);const m=DGX.fl[fi].mob.p[i];let j=0;
    if(m&&m[9]&&m[9].length>1){const w=el.closest('.mapw').getBoundingClientRect();let bd=1e9;m[9].forEach((q,jj)=>{const d=Math.hypot(q[0]/100*w.width+w.left-cx,q[1]/100*w.height+w.top-cy);if(d<bd){bd=d;j=jj}})}
    ui.mbm={k,fi,j,sc:'pack'}}else{const t=String(parseInt(el.dataset.k));ui.mbm={k:'b:'+fi+':'+t,fi,t}}ui.mbInfo=0;ui.dnPop=null;rrMap()}
const MBL={};
document.addEventListener('contextmenu',e=>{if(!dpmOn()||!e.target.closest)return;const SEL='.mapw [data-a=dpk],.mapw .pin.n[data-a=stp]';let el=e.target.closest(SEL);
  /* 오른쪽 버튼 끌기(지도 밀기)가 포인터를 먼저 잡으면 메뉴 이벤트가 몹이 아니라 지도에 옴(리눅스·맥 크롬) → 누른 자리의 몹으로. 예전엔 오른쪽 클릭으로 메뉴가 안 열렸음 */
  if(!el&&e.target.closest('.mapv')&&!e.target.closest('.mbm')&&document.elementsFromPoint){/* 위에서부터 보다가 열린 몹 메뉴를 만나면 멈춤(메뉴 밑의 몹으로 바뀌지 않게) */for(const x of document.elementsFromPoint(e.clientX,e.clientY)){if(!x.closest)continue;if(x.closest('.mbm'))break;const y=x.closest(SEL);if(y){el=y;break}}}
  if(!el)return;e.preventDefault();e.stopPropagation();/* 끌어서 지도를 민 뒤 뗀 자리(윈도: 뗄 때 메뉴 이벤트)는 메뉴 안 엶 */if(Date.now()-(WZ.noCtx||0)<400)return;
  /* 오른쪽 버튼을 누르고 있는 동안(리눅스·맥: 누를 때 이 이벤트)은 바로 열지 않고, 끌지 않고 뗄 때 엶 — 바로 열면 지도를 다시 그려 오른쪽 끌기 지도 밀기가 안 됐음 */if(WZ.p){WZ.p.ctx={k:el.dataset.k,a:el.dataset.a,x:e.clientX,y:e.clientY};return}
  const kb=fVis(el);mbOpen(el,e.clientX,e.clientY);if(kb){const f=document.querySelector('.mbm button');if(f)try{f.focus({preventScroll:true})}catch(_){}}},true);
document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='touch'||!e.target.closest)return;const el=e.target.closest('.mapw [data-a=dpk],.mapw .pin.n[data-a=stp]');if(!el)return;clearTimeout(MBL.t);MBL.x=e.clientX;MBL.y=e.clientY;MBL.id=e.pointerId;
  MBL.t=setTimeout(()=>{MBL.t=0;if(GS.on||(DR&&DR.on&&DR.mv))return;if(LS.on){LS.on=0;lsoClear()}if(DR&&DR.on){DR.on=0;drClear()}ui._lsoAt=Date.now();MBL.fired=1;mbOpen(el,MBL.x,MBL.y)},520)},true);
document.addEventListener('pointermove',e=>{if(MBL.t&&e.pointerId===MBL.id&&Math.hypot(e.clientX-MBL.x,e.clientY-MBL.y)>8){clearTimeout(MBL.t);MBL.t=0}},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(MBL.t&&e.pointerId===MBL.id){clearTimeout(MBL.t);MBL.t=0}if(MBL.fired&&e.pointerId===MBL.id){MBL.fired=0;/* 뗀 자리·시각 — 바로 그 자리에 따라오는 클릭 하나만 무시(그 뒤 메뉴 단추 누르기는 그대로) */ui._mbUp={t:Date.now(),x:e.clientX,y:e.clientY}}},true));
/* 보스 핀: 풀 짜기에서 누르면 단계 펼치기 대신 메뉴(오른쪽 클릭·꾹 누르기와 같음)는 하지 않음 — 그대로 단계 펼침 */
/* PC: Alt+끌기 = 몹 무리를 다른 풀로(MDT처럼) — 목록 줄·다른 풀 몹·「＋ 새 풀」 위에 놓기 · Ctrl+Alt = 누른 몹 하나만 · 폰은 꾹 눌러 메뉴의 「옮기기」 */
const PD={};
function pdNear(b,x,y){const [fi,i]=b.dataset.k.split(':').map(Number);const m=DGX.fl[fi]&&DGX.fl[fi].mob.p[i];if(!m||!m[9]||m[9].length<2)return 0;const w=b.closest('.mapw').getBoundingClientRect();let bj=0,bd=1e9;m[9].forEach((q,j)=>{const d=Math.hypot(w.left+q[0]/100*w.width-x,w.top+q[1]/100*w.height-y);if(d<bd){bd=d;bj=j}});return bj}
function pdTarget(x,y){const el=document.elementFromPoint(x,y);if(!el||!el.closest||el.closest('nav.tabs'))return null;if(el.closest('.mdt .mdadd'))return {t:'new',el:el.closest('.mdadd')};const li=el.closest('.mdt .mdl li[data-j]');if(li)return {t:+li.dataset.j,el:li};
  const b=el.closest('.mapw [data-a=dpk]');if(b&&b.dataset.k!==PD.k){const [fi,i]=b.dataset.k.split(':').map(Number);const n=planNoP(fi,i,pdNear(b,x,y));if(n)return {t:n-1,el:null,n}}return null}
document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='mouse'||e.button!==0||!e.altKey||!e.target.closest)return;const b=e.target.closest('.mapw [data-a=dpk]');if(!b)return;
  const k=b.dataset.k;const one=e.ctrlKey||e.metaKey;PD.on=1;PD.k=k;PD.mk=one?k+':'+pdNear(b,e.clientX,e.clientY):null;PD.id=e.pointerId;PD.x=e.clientX;PD.y=e.clientY;PD.mv=0;PD.t=null;e.preventDefault();e.stopPropagation()},true);
document.addEventListener('pointermove',e=>{if(!PD.on||e.pointerId!==PD.id)return;if(!PD.mv){if(Math.hypot(e.clientX-PD.x,e.clientY-PD.y)<5)return;PD.mv=1;const [fi,i]=PD.k.split(':').map(Number);const m=DGX.fl[fi].mob.p[i];
    const g=document.createElement('div');/* 끌기 이름표 — 「계획에 던전 넣기」 카드(.card.pdg)와 이름이 겹쳐 카드가 position:fixed·pointer-events:none이 됐었음 */g.className='pdgh';g.textContent=PD.mk?'몹 1':((m&&m[2])||1)+'마리';document.body.appendChild(g);PD.g=g;document.documentElement.classList.add('pdgo')}
  PD.g.style.left=e.clientX+'px';PD.g.style.top=e.clientY+'px';PD.cx=e.clientX;PD.cy=e.clientY;
  /* 창이 좁으면 풀 목록이 지도 밑(아래 메뉴에 가려짐) — 위·아래 끝에 대고 있으면 화면이 저절로 내려가고 올라감(예전엔 놓을 줄이 안 보여 못 옮겼음) */
  {const tb=document.querySelector('.tabs');const tr=tb&&getComputedStyle(tb).display!=='none'?tb.getBoundingClientRect():null;/* PC에선 같은 .tabs가 왼쪽 옆 메뉴 — 화면 아래쪽에 붙어 있을 때만 아래 메뉴로 봄 */const bot=tr&&tr.height>0&&tr.top>innerHeight*.5&&tr.top<innerHeight?tr.top:innerHeight;
   PD.sy=e.clientY>bot-56?Math.min(1,(e.clientY-(bot-56))/56)*.75+.25:e.clientY<90?-(Math.min(1,(90-e.clientY)/90)*.75+.25):0;if(PD.sy&&!PD.raf){const st=()=>{if(!PD.on||!PD.sy){PD.raf=0;return}scrollBy(0,PD.sy>0?Math.max(2,Math.round(PD.sy*12)):Math.min(-2,Math.round(PD.sy*12)));const T2=pdTarget(PD.cx,PD.cy);PD.t=T2?T2.t:null;document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));if(T2&&T2.el)T2.el.classList.add('pdt');if(PD.g)PD.g.dataset.t=T2?(T2.t==='new'?'새 풀':'풀 '+(T2.t+1)):'';PD.raf=requestAnimationFrame(st)};PD.raf=requestAnimationFrame(st)}}
  const T=pdTarget(e.clientX,e.clientY);PD.t=T?T.t:null;document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));if(T&&T.el)T.el.classList.add('pdt');
  PD.g.dataset.t=T?(T.t==='new'?'새 풀':'풀 '+(T.t+1)):'';e.preventDefault()},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(!PD.on||e.pointerId!==PD.id)return;PD.on=0;PD.sy=0;const mv=PD.mv,t=PD.t;if(PD.g)PD.g.remove();PD.g=null;document.documentElement.classList.remove('pdgo');document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));
  if(!mv)return;ui._lsoAt=Date.now();if(ev==='pointercancel'||t==null)return;const k=PD.k,mk=PD.mk;
  dgPlanEdit(P=>{let j=t;if(t==='new'){j=P.k+1;P.p.splice(j,0,[]);P.k=j}if(mk)dpMobTo(P,mk,j);else dpPackTo(P,k,j);delete P.auto2;delete P.rp});
  /* 옮긴 뒤 빈 풀이 정리되면 번호가 당겨지므로 저장된 계획에서 다시 찾음(예전엔 「3번 풀로」인데 목록은 2번) */const P2=dgPlan(DGX.c,DGX.slug,DGX.fl);const nj=P2.p.findIndex(ks=>ks.includes(mk||k));const nn=nj>=0?nj+1:(t==='new'?ui.dpkI+1:t+1);
  toast((mk?'몹 하나를':'무리를')+' '+(t==='new'?'새 풀('+nn+'번)':nn+'번 풀')+'로 옮겼어요');rrMap()},true));
/* 되돌리기: 풀 짜기 바꾼 것을 한 단계씩(이 던전, 이 화면에서만 기억) */
function dpSnap(){const c=DGX.c;return {p:c.dgp&&c.dgp[DGX.slug]?JSON.stringify(c.dgp[DGX.slug]):null,k:ui.dpkI||0}}
function dpStk(n){ui[n]=ui[n]||{};return ui[n][DGX.slug]=ui[n][DGX.slug]||[]}
/* 새로 고치면 다시 하기 목록은 비움(MDT처럼 되돌리기·다시 하기) */
function dpUndoPush(){if(!DGX||!DGX.c)return;const L=dpStk('dpUndo');L.push(dpSnap());if(L.length>40)L.shift();dpStk('dpRedo').length=0}
/* 빈 풀은 지금 풀(k)만 남기고 지움 → 새 지금 풀 번호 */
function dpTidy(P,k){if(!P||!Array.isArray(P.p))return 0;const keep=[];let nk=k;P.p.forEach((x,j)=>{if(x.length||j===k)keep.push(x);else if(j<k)nk--});P.p=keep.length?keep:[[]];return Math.max(0,Math.min(nk,P.p.length-1))}
function dpApply(u){const c=DGX.c;let k=u.k;if(u.p){const P=JSON.parse(u.p);k=dpTidy(P,u.k);c.dgp=Object.assign(c.dgp||{},{[DGX.slug]:P});ui.dpNew=P.p[k]&&!P.p[k].length?DGX.slug:null}else{if(c.dgp)delete c.dgp[DGX.slug];ui.dpNew=null;k=0}save();ui.dpkI=k}
function mapZoomBtns(f){if(!(PV&&f.w&&f.h))return '';const z=ui.dz||1;const LT=dpmOn()?'<button class="lsob'+(ui.dpTool!=='pan'?' on':'')+'" data-a="dptool" aria-pressed="'+(ui.dpTool!=='pan')+'" aria-label="'+(ui.dpTool!=='pan'?'올가미로 묶는 중 — 누르면 지도 이동':'지도 이동 중 — 누르면 올가미')+'">'+(ui.dpTool!=='pan'?'<svg viewBox="0 0 24 24"><path d="M12 4c-4.6 0-8 2.2-8 5s3.4 5 8 5 8-2.2 8-5-3.4-5-8-5Zm0 2c3.6 0 6 1.6 6 3s-2.4 3-6 3-6-1.6-6-3 2.4-3 6-3Zm-5.3 7.6-1.4 1.1c.7.9.6 2.2-.3 3l-1 .8 1.2 1.6 1-.8c1.7-1.4 2-3.9.5-5.7Z"/></svg><span>올가미</span>':'<svg viewBox="0 0 24 24"><path d="M12 2l3 3h-2v4h4V7l3 3-3 3v-2h-4v4h2l-3 3-3-3h2v-4H7v2l-3-3 3-3v2h4V5H9l3-3Z"/></svg><span>이동</span>')+'</button>':'';const nU=dpmOn()?dpStk('dpUndo').length:0,nR=dpmOn()?dpStk('dpRedo').length:0;const UR=dpmOn()?'<button class="mzu" data-a="dpundo" aria-label="되돌리기" title="되돌리기"'+(nU?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M9 5 3 10.5 9 16v-3.6c4.6 0 7.7 1.3 10 4.6-.8-4.8-3.6-8.6-10-9.4V5Z"/></svg></button><button class="mzu" data-a="dpredo" aria-label="다시 하기" title="다시 하기"'+(nR?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M15 5l6 5.5-6 5.5v-3.6c-4.6 0-7.7 1.3-10 4.6.8-4.8 3.6-8.6 10-9.4V5Z"/></svg></button><button class="mzu mzd'+(ui.drOpen?' on':'')+'" data-a="drt" data-k="bar" aria-pressed="'+!!ui.drOpen+'" aria-label="그리기 도구" title="그리기 도구"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.42l-2.33-2.33a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"/></svg></button>':'';return (UR?'<div class="mz mzl">'+UR+'</div>'+(ui.drOpen?drBar():''):'')+'<div class="mz">'+LT+'<button data-a="dfs" aria-label="'+(ui.dfs?'크게 보기 닫기':'크게 보기')+'">'+(ui.dfs?'✕':'⛶')+'</button><button data-a="dzm" data-k="1" aria-label="확대"'+(z>=4?' disabled':'')+'>+</button><button data-a="dzm" data-k="-1" aria-label="축소"'+(z<=1?' disabled':'')+'>−</button></div>'}
/* 자료를 못 받았으면 위에 알림 + 다시 받기(아래는 받은 만큼 — wythic 공략 등) */
/* 던전 지도 칸(층 칩·지도·몹·풀 목록) — 탱 풀 짜기에서 몹을 누를 때마다 이 칸만 다시 그림(rrMap → dgMapOnly).
   예전엔 화면 전체(위 던전 칩의 던전마다 상태 계산·보스 동선까지)를 다시 그려 큰 던전·느린 폰에서 한 번 누르는 데 0.7~1초 걸렸음 */
/* 보스 동선 단계(자료만 보고 정해지는 값이라 던전 자료마다 한 번만 만듦) */const DSC=new WeakMap();
function dgSteps(d,g){const o=DSC.get(g.steps);if(o)return o;const B=g.boss||{};const fbOf=st=>B[st.nm]||Object.values(B).find(b=>b.en&&b.en===st.en);
  const r=g.steps.map(st=>{const fb=fbOf(st);return {st,fb,F:stepFlags(st,fb),AB:abOf(d,st),kind:/우두머리/.test(st.type)?'boss':/희귀/.test(st.type)?'rare':'obj'}});DSC.set(g.steps,r);return r}
function dgMapBlock(c,d,g,G3,S,KL){if(!(g.floors&&g.floors.length))return '';let h='';const fi=Math.min(ui.dfloor||0,g.floors.length-1);const f=g.floors[fi];if(PV&&G3&&g.floors===G3.f3){const P=dgPlan(c,d.slug,g.floors);P.k=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1));DGX={c,slug:d.slug,fl:g.floors,P,I:planIdx(P),pl:1,rp:g.rp||null};dgxSet(P)}else DGX={c,slug:d.slug,fl:g.floors,P:{p:[],k:0,auto:1},I:{}};
    h+='<div class="rmap2">'+(G3?'<div class="chips seg m3"><button class="chip'+(ui.d3!==0?' on':'')+'" data-a="d3" data-k="1">위에서 본 지도</button><button class="chip'+(ui.d3===0?' on':'')+'" data-a="d3" data-k="0">예전 지도</button></div>':'')+(g.floors.length>1?'<div class="chips seg fl">'+g.floors.map((x,i)=>'<button class="chip'+(i===fi?' on':'')+'" data-a="dfl" data-k="'+i+'">'+(i+1)+'층 '+esc(x.name)+'</button>').join('')+'</div>':'')
     +(PV&&f.mob?mobBar(f)+regionChips(f):'')
     +(()=>{const Z=PV&&f.w&&f.h?(ui.dz||1):1;return (PV&&dpmOn()?'<div class="pmw">':'')+(PV&&f.mob?'<button class="skipmap" data-a="dskip">'+(dpmOn()?'지도 건너뛰고 풀 목록으로':'지도 건너뛰고 보스 동선으로')+'</button>':'')+'<div class="mapbox'+(PV&&ui.dfs?' fs':'')+(PV&&dpmOn()?' pm':'')+'"><div class="mapv'+(Z>1?' zm':'')+(PV&&lsoOn()?' lsom':'')+(PV&&drOn()?' drm':'')+'"'+(PV&&f.w&&f.h?' style="aspect-ratio:'+f.w+'/'+f.h+';--ar:'+(f.w/f.h).toFixed(4)+'"':'')+'><div class="mapw'+(PV&&!dpmOn()&&ui.dmsel&&ui.dmob!==0?' sel':'')+(PV&&dpmOn()?' fx':'')+(PV&&drOn()&&ui.drT==='erase'?' drE':'')+(PV&&drpOn()?' rpx':'')+'"'+(()=>{/* 지도 높이를 그림이 아니라 지도 크기(가로:세로)로 정함 — 폰에서 다시 그릴 때 그림이 늦게 풀리면 높이가 잠깐 0이 되어, 밀어 둔 자리가 맨 위로 튀었음(이동·올가미 뒤 「순간이동」) */
       const st=(Z>1?'width:'+(Z*100)+'%;':'')+(PV&&f.w&&f.h?'aspect-ratio:'+f.w+'/'+f.h:'');return st?' style="'+st+'"':''})()+'><img src="'+esc(f.img)+'" alt="" loading="lazy" onerror="this.parentNode.classList.add(\''+(PV&&f.w&&f.h?'noimg3':'noimg')+'\')">'})()
     +mobLayer(f,fi)
     +f.pins.map(p=>{const num=/^\d+!?$/.test(p.t||'');const n=parseInt(p.t);const x=num?S.find(y=>y.st.n===n):null;
        if(num){const pf=PV&&f.pid&&f.pid[String(n)]?npcThumb(f.pid[String(n)]):'';
           /* 풀에 넣은 보스: 핀 테가 풀 색 + 풀 번호 · 정한 표식(예전엔 메뉴로 넣어도 지도엔 아무 표시가 없었음) */const bk='b:'+fi+':'+n;const bj=PV&&DGX&&DGX.pl&&DGX.I?DGX.I[bk]:null;const bmk=PV&&DGX&&DGX.pl&&DGX.P&&DGX.P.mk?DGX.P.mk[bk+':0']:0;
           return '<button class="pin n '+(pf?'pf ':'')+(x?'k-'+x.kind:'')+(p.w===2?' ap':'')+(/!/.test(p.t)?' q':'')+(x&&x.kind!=='obj'&&KL[x.st.nm]?' kd':'')+(ui.stopen[n]?' on':'')+(bj!=null?' bp':'')+'" style="left:'+p.x+'%;top:'+p.y+'%'+(pf?';background-image:url('+pf+')':'')+(bj!=null?';--c:'+pCol(bj+1):'')+'" data-a="stp" data-k="'+n+'">'+(pf?'<b>'+n+'</b>':n)+(bj!=null?'<i class="bpn">'+(bj+1)+'</i>':'')+(bmk?'<i class="bmk">'+rtIco(bmk)+'</i>':'')+'</button>'}
        const t=(p.t||'').replace(/\d+$/,'');const to=t.match(/→\s*(.+)$/);return '<span class="pin l" style="left:'+p.x+'%;top:'+p.y+'%">'+esc(to?'↗ '+to[1]:t.replace(/←.*$/,'↙ 들어옴'))+'</span>'}).join('')+'</div></div>'+mapZoomBtns(f)+(PV&&ui.dfs?mobCard(c,f,fi)+(drpOn()&&DGX.rp.fl===fi?rpPanel(c,f,fi):'')+(dpmOn()?mdtList(c):''):'')+'</div>'+(PV&&dpmOn()?(ui.dfs?'':mdtList(c))+'</div>':'')+(PV&&ui.dfs?'':mobCard(c,f,fi))+pullList(c,f,fi)+'<p class="mute src">번호를 누르면 아래 그 단계가 펼쳐져요 · 지도: '+(G3&&g.floors===G3.f3?'포에버 게임 모델로 그림 · 점선 번호는 예전 지도에서 옮긴 대략 자리':'wowf.io')+(PV&&f.mob?' · 몹 자리 CMaNGOS 클래식 자료(GPL)':'')+'</p></div>';
  return h}
/* 지도 칸만 다시 그리기: 던전 공략 탭이 그대로 떠 있을 때만(창·다른 탭·던전이 바뀌었으면 화면 전체를 다시 그림) */
function dgMapOnly(){const c=me();if(!c||ui.onb||ui.sheet||ui.tab!=='dungeon'||(ui.dtab||'route')!=='route'||!DGG||DGG_ERR)return false;const d=DG[ui.dg];if(!d||ui.dmD!==d.slug)return false;
  const box=document.querySelector('#app .dg2>.dgL');if(!box||box.dataset.dg!==d.slug)return false;
  let g=DGG[d.slug];const G3=PV&&g&&g.f3&&g.f3.length?g:null;if(G3&&ui.d3!==0)g=Object.assign({},g,{floors:g.f3});if(!g||!(g.steps&&g.steps.length)||!(g.floors&&g.floors.length))return false;
  /* 키보드로 누른 단추(풀 목록·메뉴)는 다시 그린 뒤에도 같은 단추에 초점 — 예전엔 누를 때마다 초점이 사라져 Tab을 처음부터 다시 눌러야 했음 */
  const ae=document.activeElement,fk0=box.contains(ae)?fKey(ae):null,ct=fk0?(ae.closest('.mdt')?'.mdt ':ae.closest('.pplan')?'.pplan ':ae.closest('.mapw')?'.mapw ':''):'',fk=fk0?ct+fk0:null,fi=fk?[...box.querySelectorAll(fk)].indexOf(ae):0;
  {const t=document.querySelector('.ttip');if(t)t.style.display='none'}box.innerHTML=hIco(dgMapBlock(c,d,g,G3,dgSteps(d,g),killOf(c,d.slug)));fitsCheck();
  /* 같은 칸(풀 목록·지도) 안의 같은 순서 단추로 — 지도 풀 번호표도 같은 data-a·k라 목록에서 누르면 지도로 갔었음 */if(fk){const L=box.querySelectorAll(fk);const n=L[Math.max(0,fi)]||L[0];if(n)try{n.focus({preventScroll:true})}catch(e){}}return true}
function dgRoute(c,d,tg){const r=dgRoute0(c,d,tg);return DGG_ERR?'<div class="note dgerr"><p>던전 공략·지도 자료를 못 받았어요. 인터넷이 다시 되면 저절로 받아요.</p><button class="btn sm" data-a="dggretry">다시 받기</button></div>'+r:r}
function dgRoute0(c,d,tg){if(!DGG){dggLoad();return '<p class="note">동선 자료를 불러오는 중…</p>'}
  let g=DGG[d.slug];if(ui.dmD!==d.slug){ui.dmD=d.slug;ui.dmsel=null;ui.dz=1;ui.dfs=false;ui.dpall=false;ui.dpkI=0;ui.dpNew=null;ui.drp=0;RP.on=0;RP.t=0;RP.ck=null;ui.drg=null;ui.dpRt='';ui.dpExp=null;ui.dpImpErr=null}
  /* 미리보기: 게임 모델로 그린 위에서 본 지도(f3 — 핀·쫄 자리가 게임 좌표 그대로) */const G3=PV&&g&&g.f3&&g.f3.length?g:null;if(G3&&ui.d3!==0)g=Object.assign({},g,{floors:g.f3});if(!g||!(g.steps&&g.steps.length)){
    const W2=wyOf(d);if(!(g&&g.boss)&&W2&&W2.bosses&&W2.bosses.length){/* 신규 던전: wythic.com 공략(입구·보스 순서·기술 한 줄) */const its=dgItems(c,d);
      return dgAcc(g)+dgRcp(g)+'<div class="card"><p class="note">'+esc(W2.sum||'')+'</p><p class="mute src">자료: wythic.com 공략 · 지도 위치는 추정일 수 있어요</p><ol class="route">'
        +W2.bosses.map((b,i)=>{const n=its.filter(it=>it.src.some(x=>SRC[x]&&SRC[x].k===0&&SRC[x].dg===d.slug&&SRC[x].boss===b.npc)).length;return '<li class="rs boss"><span class="no">'+(i+1)+'</span><div class="rb2"><div class="rt3"><b>'+esc(b.npc)+'</b>'+(b.opt?' <small class="mute">선택</small>':'')+(n?' <small class="mute">드랍 '+n+'</small>':'')+'</div>'+(b.tip?'<p class="bt">'+esc(b.tip)+'</p>':'')+'</div></li>'}).join('')+'</ol></div>'}
    if(!(g&&g.boss)&&d.bosses.length){/* 신규·개방 예정 던전: wowf.io 보스 순서만 */const its=dgItems(c,d);if(!WY)wyLoad();
      return (tg||'')+dgAcc(g)+dgRcp(g)+dgPrep(g)+'<div class="card">'+(g&&g.sum?'<p>'+esc(g.sum)+'</p>':'')+'<p class="note">'+(g&&g.prep&&g.prep.length?'보스 순서는 아직 정리된 곳이 없어서 게임 목록 순서로 보여 줘요. 길이 여러 갈래라 순서는 파티와 정하세요.':d.soon?'🚧 아직 열리지 않은 던전이에요. 열리면 동선·보스 기술을 채울게요. 지금은 wowf.io에 나온 <b>보스 순서</b>와 드랍만 보여 줘요.':'진행 순서 자료가 아직 없어요. 보스 순서와 드랍만 보여 줘요.')+'</p><ol class="route">'
        +d.bosses.map((b,i)=>{const n=its.filter(it=>it.src.some(x=>SRC[x]&&SRC[x].k===0&&SRC[x].dg===d.slug&&SRC[x].boss===b.nm)).length;const rare=/^mob-/.test(b.slug);return '<li class="rs boss"><span class="no">'+(rare?'◆':i+1)+'</span><div class="rb2"><div class="rt3"><b>'+esc(b.nm)+'</b>'+(rare?' <small class="mute">희귀몹</small>':'')+(n?' <small class="mute">드랍 '+n+'</small>':'')+'</div></div></li>'}).join('')+'</ol></div>'}
    return dgAcc(g)+dgRcp(g)+'<p class="empty-st">이 던전 진행 순서 자료가 아직 없어요. 보스 공략만 보여 줘요.</p>'+(g&&g.boss?bossTacOnly(g):'')}
  const B=g.boss||{};const items=dgItems(c,d);ui.stopen=ui.stopen||{};const me=myRole(c);
  const C2=dgC2(c);const gOk=(it,cc)=>{if(!usable(it,cc))return false;const b=bestSlot(it,cc);return !!(b&&b.g>.01)};/* 이중 특성이면 두 특성 중 하나라도 좋은 템 */
  const goodOf=nm=>items.filter(it=>it.src.some(i=>{const s=SRC[i];return s&&s.k===0&&s.dg===d.slug&&s.boss===nm})&&(gOk(it,c)||(C2&&gOk(it,C2)))).length;
  const KL=killOf(c,d.slug);const BL=S0=>S0.filter(x=>x.kind!=='obj');
  const S=dgSteps(d,g);
  const cnt=k=>S.filter(x=>x.F.some(f=>f[0]===k)).length;
  const nBoss=S.filter(x=>x.kind==='boss').length,nSkip=S.filter(x=>x.st.skip).length,nQ=S.filter(x=>x.st.q&&x.st.q.length).length;
  const B2=BL(S);const nk=B2.filter(x=>KL[x.st.nm]).length;const on=!!KL._s;
  let h='<div class="card ready2"><div class="ready"><div class="roles">'+['tk','dp','hl'].map(r=>'<button class="'+(r===me?'on':'')+'" data-a="drole" data-k="'+r+'" aria-label="'+RNM[r]+'">'+ricon(r)+'</button>').join('')+'</div>'
   +(on?'<div class="prog2'+(nk===B2.length?' all':'')+'"><span>보스 <b>'+nk+'/'+B2.length+'</b>'+(nk===B2.length?' 🎉':'')+'</span><span class="bar"><i style="width:'+Math.round(nk/Math.max(1,B2.length)*100)+'%"></i></span><button class="btn sm '+(nk===B2.length?'':'ghost')+'" data-a="rkend">끝내고 정리</button></div>'
       :'<button class="go" data-a="rkgo"><span class="ic" style="background-image:url('+ICO('ability_warrior_charge')+')"></span>던전 시작</button>')+'</div>'
   +(on?'':'<p class="rhint">'+RNM[me]+' 기준으로 보여 줘요 · 시작하면 보스 잡을 때마다 ✓'+(()=>{const r=(c.dgRuns||[]).filter(x=>x.d===d.slug);return r.length?' · 지난번 '+new Date(r[0].t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})+(r[0].m?' '+r[0].m+'분':'')+(r.length>1?' (모두 '+r.length+'번)':''):''})()+'</p>')+'</div>';
  h+=tg||'';
  h+=dgAcc(g)+dgRcp(g)+dgPrep(g)+dgMust(S);
  if(g.sum)h+='<details class="card sum2"><summary><p>'+esc(g.sum)+'</p><span class="more">더 보기 ›</span></summary><p>'+esc(g.sum)+'</p></details>';
  h+='<div class="dg2"><div class="dgL" data-dg="'+d.slug+'">';
  /* 지도: 기본으로 1층만 펼쳐 둠, 핀 누르면 그 단계로 */
  const FL=stepFloor(g);
  h+=dgMapBlock(c,d,g,G3,S,KL);
  h+='</div><div class="dgR">';
  /* 진행 순서: 한 줄씩, 누르면 펼침 */
  let lastF=null;
  {const nO=S.filter(x=>x.kind==='obj').length;h+='<div class="tlh"><b>보스 동선</b><small>보스 '+B2.length+(nO?' · 물건 '+nO:'')+'</small><button class="btn sm ghost" data-a="stall" data-k="'+(S.some(x=>!ui.stopen[x.st.n])?1:0)+'">'+(S.some(x=>!ui.stopen[x.st.n])?'모두 펼치기':'모두 접기')+'</button></div><p class="legend ableg">'+['dz','int','dis','av','add'].map(t=>'<i class="abk k-'+t+'">'+ABK[t]+'</i>').join('')+'</p>'}
  h+='<div class="rlist tl2">'+S.map(x=>{const st=x.st,fb=x.fb;let r='';const f=FL[st.n];
    if(f&&f!==lastF&&g.floors.length>1){const fi=g.floors.indexOf(f);r+='<div class="rfl"><span class="fln"><b>'+(fi+1)+'</b>층</span><span class="flt"><b>'+esc(f.name)+'</b><small>'+(()=>{const on=S.filter(y=>FL[y.st.n]===f);const nb=on.filter(y=>y.kind==='boss').length,nr=on.filter(y=>y.kind==='rare').length,no=on.filter(y=>y.kind==='obj').length;return [nb?'우두머리 '+nb:'',nr?'희귀 '+nr:'',no?'물건·NPC '+no:''].filter(Boolean).join(' · ')||(fi+1)+' / '+g.floors.length+'층'})()+'</small></span><i></i></div>';lastF=f}
    const open=!!ui.stopen[st.n];const good=x.kind==='boss'?goodOf(st.nm):0;
    const kd=x.kind!=='obj'&&KL[st.nm];const ckOn=KL._s&&x.kind!=='obj';
    r+='<div class="rr k-'+x.kind+(st.skip?' skip':'')+(open?' open':'')+(kd?' kd':'')+'" id="stp-'+st.n+'"><div class="rrw">'+(ckOn?'<button class="rck'+(kd?' on':'')+'" data-a="rk" data-k="'+esc(st.nm)+'" aria-label="잡음 표시">'+(kd?'✓':'')+'</button>':'')+'<button class="rrh" data-a="stp" data-k="'+st.n+'">'+(x.kind==='obj'?'<span class="no">'+st.n+'</span>':(()=>{const bi=d.bosses.findIndex(b=>b.nm===st.nm);const im=bossImg(d,st.nm,bi)||npcThumb((wyBoss(d,st.nm)||{}).id);return '<span class="por"'+(im?' style="background-image:url('+im+'),url('+ICO('inv_misc_bone_humanskull_01')+')"':'')+'>'+(im?'':'👹')+'<span class="no">'+st.n+'</span></span>'})())+'<span class="t"><b>'+esc(st.nm)+'</b><span>'+(st.lv?'Lv '+st.lv+' · ':'')+esc(st.type)+(st.skip?' · 건너뛰어도 됨':'')+(good?' · '+good+'개 내 템':'')+'</span></span><span class="fl2">'+(x.AB&&x.AB.length?abChips(x.AB):x.F.map(f=>(f[0]==='tk'?ricon('tk','sm'):f[0]==='hl'?ricon('hl','sm'):'<i class="f-'+f[0]+'" title="'+f[2]+'">'+f[1]+'</i>')).join(''))+(st.q&&st.q.length?qico('dg','퀘스트 목표'):'')+'</span><span class="cv">'+(open?'⌃':'⌄')+'</span></button></div>';
    if(open){const RS=roleSplit([fb&&fb.tac,st.note],fb&&fb.sp);
      if(RS.how.some(t=>/준비 칸|만드는 법/.test(t))&&g.prep){/* 준비 칸에서 같은 물건 얘기를 찾아 같이 보여 줌 */const W=(RS.how.join(' ').match(/[가-힣]{2,}/g)||[]).map(w=>w.replace(/(?:에서|으로|을|를|이|가|은|는|의|에|로)$/,'')).filter(w=>w.length>=2&&!(d.ko||'').includes(w)&&!/^(희귀|우두머리|입니다|나옵니다|하수도|작은|원형|의식진|쓰면|만드는|법은|준비|칸|있습니다|위)$/.test(w));
        g.prep.filter(x=>W.some(w=>x.includes(w))).forEach(x=>{if(!RS.how.includes(x))RS.how.push(x)});RS.how=RS.how.filter(t=>!/위 준비 칸에 있/.test(t)||RS.how.length===1)}const full=[fb&&fb.tac,st.note!==(fb&&fb.tac)?st.note:''].filter(Boolean);
      const WB=x.kind!=='obj'?wyBoss(d,st.nm):null;
      r+='<div class="rrb">'+(RS.loc.length?'<p class="rloc">📍 '+esc(RS.loc.join(' '))+'</p>':'')+(x.kind==='obj'?(full.length?'<p class="onote">'+esc(full.join(' '))+'</p>':''):bossBody(RS,me,x.AB||[],c,WB&&st.wy?Object.assign({},WB,{full:1}):WB))
      +(!(x.AB&&x.AB.length)&&fb&&fb.sp&&fb.sp.length?'<div class="spl">'+fb.sp.map(y=>'<span class="sp" title="'+esc(y[1])+'">'+esc(y[0])+(y[2]?y[2].split(',').map(t=>'<em class="t-'+t+'">'+(TAGKO[t]||t)+'</em>').join(''):'')+'</span>').join('')+'</div>':'')
      +(st.q||[]).map(q=>'<button class="rq" data-a="qopen" data-k="'+q[0]+'">'+qico('dg')+' '+esc(q[1])+'</button>').join('')
      +(good?'<button class="rgood" data-a="dtab" data-k="loot">'+qico('gear')+' 이 보스 내 템 '+good+'개 보기 ›</button>':'')+'</div>'}
    return r+'</div>'}).join('')+'</div>';
  h+='<p class="mute src">초록 「내 일」 = 내 역할·직업이 할 일 · 보스 기술: method.gg·warcrafttavern·wow.gg·wythic 모음(오리지널 던전은 클래식 자료로 보충) · 공략: wowf.io 진행 순서 · forg.gg 보스 기술 (패치로 달라졌을 수 있어요)</p>';
  h+='</div></div>';
  return h}
/* ⚠️ 꼭 알아야 할 것: 던전 기믹(진행 순서의 「해야 할 일」) 한 줄씩 — 예전엔 접힌 단계 안에 있어 못 찾았음(사용자 2026-12-01 가라앉은 사원 석상 순서) */
function mustLine(t){const S=String(t||'').split(/(?<=[다요]\.|\)\.)\s+/).map(x=>x.trim()).filter(Boolean);if(!S.length)return '';
  const sc=x=>(/[가-힣]+쪽,\s*[가-힣]+쪽/.test(x)?6:0)+(/순서/.test(x)?3:0)+(/[가-힣]야\s/.test(x)?2:0)+(/열립니다|사라집니다|나타나|깨어납니다|나옵니다|시작합니다|엽니다/.test(x)?2:0)+(/건드리면|함께|한꺼번에|기절|몰려/.test(x)?1:0)-(/^(그러면|그 뒤|이때|그래서)/.test(x)?3:0);
  let a=S.reduce((b,x,i)=>sc(x)+(i?0:.5)>sc(b.x)+(b.i?0:.5)?{x,i}:b,{x:S[0],i:0}).x;
  const m=a.match(/^(.*?)\s*((?:[가-힣]+쪽,\s*)+[가-힣]+쪽)\s*순서로\s*(.+?)\.?$/);
  if(m){a=m[2].split(/,\s*/).map(x=>x.replace(/쪽$/,'')).join(' → ')+' 순서로 '+m[3].replace(/세요$/,'기');if(S.some(x=>/순서를 지키면/.test(x)))a+=' · 순서를 지켜야 보스가 나와요'}
  return a.length>110?a.slice(0,108)+'…':a}
function dgMust(S){if(!PVE)return '';const L=S.filter(x=>x.st.type==='해야 할 일'&&x.st.note);if(!L.length)return '';
  return '<div class="card dmust"><b>⚠️ 꼭 알아야 할 것</b>'+L.map(x=>'<button class="dmr" data-a="dmust" data-k="'+x.st.n+'"><span class="no">'+x.st.n+'</span><span class="m"><b>'+esc(x.st.nm)+'</b><small>'+esc(mustLine(x.st.note))+'</small></span><i>›</i></button>').join('')+'</div>'}
/* 🧭 이 던전 퀘스트 동선 — 던전 탭에서 따로(사용자 2026-12-01 「던전 퀘스트들은 레벨업 동선보단 그냥 동선으로」 · 레벨업 동선에 섞는 것도 그대로 둠)
   받기(앞 연계 포함) → 🏰 던전 → 반납. 레벨업 동선과 같은 방식(dgBlend 항목 → lvRoute)이라 그리폰·배 시간으로 줄 세움. 「다 했어요」는 같은 기록(ql·mq)에 적용 */
function dgOwnRoute(c,d){if(!QDB||!WLD||!d)return null;const nm=dgKo(d);const c2=Object.assign({},c,{pdg:[...new Set([...(c.pdg||[]),d.slug])],prepOff:{}});
  const L0=dgBlend(c2).items.filter(q=>q.dg===nm);
  /* 물건으로 시작(던전 안에서 줍는 명령서 등)·던전 안 NPC 퀘스트와 그걸 앞 퀘스트로 둔 퀘스트는 밖에서 받을 수 없어 뺌(이미 받은 건 둠) */
  const ql=c.ql||{};const rm=new Set(L0.filter(q=>{if((ql[q.id]||0)>=1)return false;const X=QDB.get(+q.id);return (X&&X.g&&X.g[3]==='item')||(q.g&&dgZone(q.g[1]))}).map(q=>+q.id));
  for(let k=0,more=true;more&&k<6;k++){more=false;for(const q of L0){const X=QDB.get(+q.id);if(!X||rm.has(+q.id)||(ql[q.id]||0)>=1)continue;if((X.pre||[]).some(p=>rm.has(p))||(X.pre1&&X.pre1.length&&X.pre1.every(p=>rm.has(p)))){rm.add(+q.id);more=true}}}
  const L=L0.filter(q=>!rm.has(+q.id));if(!L.length)return null;const St=lvRoute(c,L,c.lpos);if(!St.length)return null;St._in=rm.size;return St}
const dgPickRoute=dgOwnRoute;
/* 가는 법 한 줄(글): 🚶 1분 🦅 A → B 5분 */
function trvChips(g,c){if(!g||!g.segs)return '';const S=g.segs.filter(sg=>sg.k!=='walk'||sg.t>=1);if(!S.length||!S.some(sg=>sg.k!=='walk'))return '';
  return '<span class="tvs">'+S.map(sg=>'<i class="k-'+sg.k+'">'+TRVI[sg.k]+' '+(sg.k==='walk'?trvMin(sg.t):(sg.k==='fly'?'':TRV_K[sg.k]+' ')+esc(sg.a)+' → '+esc(sg.b)+' '+trvMin(sg.t))+'</i>').join('')+'</span>'}
function dgPickCard(c,d){if(!WLD){wldLoad();return ''}const St=dgOwnRoute(c,d);if(!St)return '';const tot=St.reduce((t,s)=>t+((s.trv&&s.trv.t)||0),0);
  const row=(s,i)=>{const nm=[...new Set(s.items.map(it=>it.q.nm))];
    return '<div class="dpr'+(i?'':' now')+'"><button class="dprh" data-a="dgrmap" data-k="'+d.slug+':'+i+'" aria-label="'+(i+1)+'번째 곳을 지도에서 보기"><span class="no t-'+s.type+'">'+(i+1)+'</span><span class="m"><b>'+esc(stLbl(s))+' · '+esc(s.place)+'</b><small>'+esc(s.zone)+' · '+esc(nm.slice(0,2).join(' · '))+(nm.length>2?' 외 '+(nm.length-2):'')+'</small>'+trvChips(s.trv,c)+'</span><i class="cv">🗺</i></button>'+stNf(c,s)
      +(i?'':(s.dgq?'<p class="dprn">👥 파티를 모아 들어가요 · 안에서 끝낼 퀘스트 '+s.items.length+'개</p>':'')+'<div class="dprb">'+rsBackBtn(c,'btn sm ghost')+'<button class="btn sm" data-a="dgrsdone" data-k="'+d.slug+'">다 했어요 · 다음</button></div>')+'</div>'};
  const N=ui.dgrall?St.length:6;
  return '<div class="card dpick"><div class="dpkh"><b>🧭 이 던전 퀘스트 동선</b><small>'+St.length+'곳'+(tot>=1?' · 이동 약 '+trvMin(tot):'')+'</small></div>'+St.slice(0,N).map(row).join('')
    +(St.length>6?'<button class="btn ghost sm full" data-a="dgrall">'+(ui.dgrall?'접기':'모두 보기 ('+St.length+'곳)')+'</button>':'')+(St._in?'<p class="mute">던전 안에서 받는 퀘스트 '+St._in+'개는 들어가서 받아요</p>':'')+'</div>'}
function bossTacOnly(g){return '<ol class="route">'+Object.entries(g.boss).map(([nm,b],i)=>'<li class="rs boss"><span class="no">'+(i+1)+'</span><div class="rb2"><div class="rt3"><b>'+esc(nm)+'</b></div>'+(b.tac?'<ul class="roles">'+roleLines(b.tac)+'</ul>':'')+'</div></li>').join('')+'</ol>'}
/* 포에버 던전 경험치: 10/1 던전 퀘스트의 추가 경험치 절반으로 · 10/8 몹 +20% · 11/8 핫픽스 몹 +50% (블리자드) → 그래도 퀘스트 먼저 받고 가기 */
/* 「먼저 받고 가세요」의 수 = 지금 밖에서 받아 갈 수 있는 것만(안에서 받는 것·던전 끝나고 받는 것 빼고) — 예전엔 다 세서 「안 받은 퀘스트 7개」인데 받을 건 5개였음 */
function dgQBanner(c,d){const S=dgState(c,d);if(!S.Q.length)return '';const notTaken=S.Q.filter(q=>dqPick(c,d,q)).length;
  if(S.all)return '<div class="dqb done"><b>✅ 던전 퀘스트 '+S.Q.length+'개를 다 했어요</b><small>11월 9일 핫픽스로 던전 몹 경험치가 50% 올라서 다시 돌아도 경험치를 꽤 받아요. 다만 파티원 한 명에게라도 회색인 몹은 경험치가 0이에요(11/13).</small></div>';
  return '<div class="dqb"><b>'+(notTaken>0?'📜 퀘스트 먼저 받고 가세요':'📜 던전 퀘스트')+'</b><span>던전 퀘스트 '+S.done.length+'/'+S.Q.length+' 했어요'+(S.inLog.length?' · 퀘스트창에 '+S.inLog.length+'개':'')+(notTaken>0?' · <em>미리 받아 갈 퀘스트 '+notTaken+'개 남음</em>':'')+'</span><small>던전 퀘스트 경험치가 커서 받고 가는 게 좋아요 · 11월 9일부터 던전 몹 경험치 +50% · 파티원 한 명에게라도 회색인 몹은 모두 경험치 0(11/13).</small>'+(notTaken>0&&ui.dtab!=='quest'?'<button class="btn sm" data-a="dtab" data-k="quest">받아 갈 퀘스트 보기 ›</button>':'')+'</div>'}
/* 유산(Legacy) 던전 도전: 목록의 던전마다 마지막 보스를 잡으면 인정, 도전마다 1점 (allthings.how 던전별 정리, 게임 문구 「Complete the following dungeons」) */
const SPELUNK=[['Novice Spelunker','초급',['hall-of-thanes','ruins-of-lordaeron','deadmines','wailing-caverns','shadowfang-keep','whelgar-excavation']],
 ['Experienced Spelunker','중급',['blackfathom-deeps','razorfen-kraul','gnomeregan','city-of-dalaran','sm-graveyard','sm-library','sm-armory','sm-cathedral','drowned-city','kroldok-stronghold']],
 ['Master Spelunker','고급',['razorfen-downs','uldaman','zul-farrak','maraudon','temple-of-atal-hakkar','alcaz-prison','blackrock-depths','lower-blackrock-spire','upper-blackrock-spire','dire-maul-east','dire-maul-north','dire-maul-west','scholomance','stratholme-live','stratholme-dead','blackmaw-hold','shapers-terrace']]];
function spDone(c,slug){return !!((c.legDg&&c.legDg[slug])||(c.dgRuns||[]).some(r=>r.d===slug&&r.k>0))}
function spOf(slug){return SPELUNK.find(x=>x[2].includes(slug))}
function spCard(c,d){const S=spOf(d.slug);if(!S)return '';const n=S[2].filter(x=>spDone(c,x)).length,me=spDone(c,d.slug);
  return '<details class="legsp'+(n===S[2].length?' all':'')+'"><summary><span class="ic" style="background-image:url('+ICO('achievement_dungeon_gloryofthehero')+'),url('+IC_Q+')"></span><span class="m"><b>유산 1점 · '+S[0]+'</b><small>'+S[1]+' 던전 '+S[2].length+'곳 중 <b>'+n+'</b>곳 · 이 던전 '+(me?'✓ 깼음':'아직')+'</small></span><i class="cv"></i></summary>'
   +'<p class="mute">목록의 던전마다 마지막 보스를 잡으면 인정돼요. 「끝내고 정리」로 기록한 던전은 자동으로 ✓, 앱 밖에서 깬 던전은 아래 버튼으로 표시하세요. 실제 점수는 게임 유산 창(Y)이 기준이에요.</p>'
   +'<div class="lspc">'+S[2].map(x=>DG[x]?'<button class="lsp'+(spDone(c,x)?' on':'')+(x===d.slug?' cur':'')+'" data-a="dgo" data-k="'+x+'">'+(spDone(c,x)?'✓ ':'')+esc(DG[x].ko)+'</button>':'').join('')+'</div>'
   +((c.dgRuns||[]).some(r=>r.d===d.slug&&r.k>0)?'':'<button class="btn sm ghost" data-a="legdg" data-k="'+d.slug+'">'+(me?'↩ 깼음 표시 지우기':'✓ 이 던전 깼어요')+'</button>')+'</details>'}
function dgDetail(c,d){const L=c.lv;const items=dgItems(c,d);
  const byBoss={};items.forEach(it=>{const s=it.src.map(i=>SRC[i]).find(s=>s&&s.k===0&&s.dg===d.slug);const b=s&&s.boss?s.boss:'기타'/* 보스 이름이 빈 출처(던전 이름만 적힌 드랍)는 「보스 외 드랍」 칸으로 — 예전엔 이름 없는 칸이 따로 생겼음 */;(byBoss[b]=byBoss[b]||[]).push(it)});
  const order=d.bosses.map(b=>b.nm);Object.keys(byBoss).forEach(b=>{if(!order.includes(b))order.push(b)});
  /* 이중 특성(40레벨, 둘째 특성 고름): 두 특성 점수를 따로 매겨 템 탭을 특성별 칸으로 — 예전엔 첫째 특성 것만 보였음 */
  const C2=dgC2(c);const upsOf=cc=>items.filter(it=>usable(it,cc)).map(it=>({it,b:bestSlot(it,cc)})).filter(x=>x.b&&x.b.g>.01);
  const myUps=upsOf(c),myUps2=C2?upsOf(C2):[];
  /* 템마다 특성별 점수(좋으면 bestSlot, 아니면 null) — 보스 드랍뿐 아니라 던전 퀘스트 보상 템도 같은 기준 */const gc=new Map();const gs=(it,k)=>{const key=k+':'+it.id;if(!gc.has(key)){const cc=k===1?c:C2;let b=null;if(cc&&usable(it,cc)){b=bestSlot(it,cc);if(!(b&&b.g>.01))b=null}gc.set(key,b)}return gc.get(key)};
  /* 「⭐ 내게 좋은 것 N」·탭 「템 ⭐N」은 보스 드랍 + 던전 퀘스트 보상 칸의 좋은 템(같은 거르기에서 보이는 것) — 예전엔 보스 드랍만 세서 보이는 수보다 적었음 */
  const qrUps=[];{const S=new Set();dqOf(c,d).forEach(q=>(q.rw||[]).forEach(id=>{const it=IT.get(id);if(!it||S.has(id))return;S.add(id);if(gs(it,1)||(C2&&gs(it,2)))qrUps.push({it})}))}
  const nU=new Set([...myUps,...myUps2,...qrUps].map(x=>x.it.id)).size;
  /* ⚠ 앞 연계 수 = 줄마다 ⚠️가 붙는 것과 같은 기준(끝냄·퀘스트창에 있음·더는 못 받음 빼고) */const DS=dgState(c,d);const pcN=DS.left.filter(q=>!(c.ql||{})[q.id]&&preChain(q.id,c).some(i=>!mqDone(c,QDB.get(i)))).length;
  let h='<div class="wrap"><div class="dhero2"><img src="'+DG_IMG(d.slug)+'" alt="" onerror="this.remove()"><div class="dt"><h2>'+esc(d.ko)+'</h2><small>'+esc(d.en)+'</small><div class="meta"><span class="pill lvp">Lv '+d.lo+'–'+d.hi+'</span>'+(d.soon?'<span class="pill soonp">🚧 개방 예정</span>':'')+(d.loc?'<span class="pill"><span class="ic" style="background-image:url('+ICO('inv_misc_map_01')+')"></span>'+esc(d.loc)+'</span>':'')+'<span class="pill"><span class="ic" style="background-image:url('+ICO('inv_misc_bone_humanskull_01')+')"></span>보스 '+/* 보스 목록(공략 탭) 수 — 드랍 칸(보스 외 드랍·희귀 드랍·선택 보스)까지 세서 예전엔 목록보다 많았음 */(d.bosses.length||order.filter(x=>x!=='기타').length)+'</span></div></div></div>';
  const dt=ui.dtab||'route';h+=dgQBanner(c,d)+spCard(c,d);
  h+='<div class="tabs3">'+[['route','inv_misc_map02','공략',''],['loot','inv_misc_bag_10','템',nU?'⭐'+nU:''],['quest','inv_misc_note_01','퀘스트',(()=>{const lf=DS.left.length;/* 「⚠6」이 경고 6개처럼 읽혀서: 남은 수와 앞 연계 수를 따로 */return !DS.Q.length?'':!lf?'✓':'<span class="bl">남은 </span>'+lf+(pcN?' · ⚠'+pcN:'')})(),(()=>{const lf=DS.left.length;return lf?'남은 퀘스트 '+lf+'개'+(pcN?' · 앞 연계가 필요한 퀘스트 '+pcN+'개':''):''})()]].map(x=>'<button class="'+(dt===x[0]?'on':'')+'" data-a="dtab" data-k="'+x[0]+'"><span class="ic" style="background-image:url('+ICO(x[1])+')"></span>'+x[2]+(x[3]!==''?' <em'+(x[4]?' title="'+x[4]+'"':'')+'>'+x[3]+'</em>':'')+'</button>').join('')+'</div>';
  if(dt==='route')return h+dgRoute(c,d,dgTargets(c,d,dt))+'</div>';
  /* 1. 퀘스트 */
  if(dt==='quest'){const outN=DS.Q.filter(q=>dqPick(c,d,q)).length;const inN=DS.left.filter(q=>(dqIn(q)||!q.start)&&!(c.ql||{})[q.id]).length;const dn=DS.done.length;const nLg=dqOf(c,d).filter(q=>!dqIsDone(c,q)&&(c.ql||{})[q.id]).length,nRd=dqOf(c,d).filter(q=>!dqIsDone(c,q)&&(c.ql||{})[q.id]===2).length;
    if(dqOf(c,d).length)h+='<div class="qtop"><span class="ic" style="background-image:url('+ICO('inv_misc_note_01')+')"></span><span class="m"><b>'+(outN?'미리 받아 갈 퀘스트 '+outN+'개':DS.all?'던전 퀘스트 다 했어요':inN?'던전 안에서 받는 퀘스트':'지금 미리 받아 갈 퀘스트는 없어요')+'</b><small>'+[outN?'던전 들어가기 전에 받아 두세요':DS.all?'':inN?'들어가서 받아요':'',pcN?'⚠ 앞 연계가 필요한 퀘스트 '+pcN+'개':'',PV?(n=>n?'안에서 반납 '+n+'개(나오기 전에)':'')(dqOf(c,d).filter(q=>!dqIsDone(c,q)&&dqRetIn(q,d)).length):'',nLg?'🎒 퀘스트창에 '+nLg+'개'+(nRd?'(반납 가능 '+nRd+')':''):''].filter(Boolean).join(' · ')+'</small></span><span class="ok">끝냄 '+dn+'/'+DS.Q.length+'</span></div>'+(c.imported?'<p class="dqsync">🎮 게임에서 불러온 기록으로 표시했어요 · '+armAgo(c.imported.t)+' 불러옴</p>':'');
    h+=(dqOf(c,d).length?dgPickCard(c,d):'')+(dqOf(c,d).length?'<div class="card">'+dqList(c,d)+'</div>':'<p class="empty-st">이 던전 퀘스트가 없어요.</p>');return h+'</div>'}
  if(false)h+='<div class="card"><h3>📜 퀘스트 '+d.q.length+'개</h3>'+dqList(c,d)+'</div>';
  /* 2. 템: 맨 위 최고 템 → 거르기 → 보스별 2칸 */
  const lf=ui.lf||'good';const why=(it,b,cc)=>{cc=cc||c;const cur=eqIt(cc,b.s);const w=wOf(cc);return Object.keys(it.st).filter(k=>STAT_KO[k]&&(w[k]||0)>0&&!SHDUP(k,it.st)).map(k=>[k,(it.st[k]||0)-((cur&&cur.st[k])||0)]).filter(x=>x[1]>0).sort((x,y)=>y[1]*(w[y[0]]||0)-x[1]*(w[x[0]]||0)).slice(0,2).map(([k,v])=>STAT_KO[k].replace('무기 초당 공격력','DPS')+' +'+(k==='dps'?v.toFixed(1):Math.round(v))).join(' · ')};
  const top=myUps.slice().sort((x,y)=>y.b.g-x.b.g)[0];const bossOf=it=>{const s2=it.src.map(i=>SRC[i]).find(z=>z&&z.k===0&&z.dg===d.slug);return s2?s2.boss:''};
  const top2=C2?myUps2.slice().sort((x,y)=>y.b.g-x.b.g)[0]:null;const spN=id=>(((D_CLS[c.cls]||{}).specs||[]).find(x=>x.id===id)||{}).name||id;
  const lsum=(t,cc,lab)=>'<button class="lsum" data-a="cmpq" data-k="'+t.b.s+':'+t.it.id+(C2?':'+cc.spec:'')+'">'+itIcon(t.it)+'<span class="m"><b class="q'+t.it.q+'">'+esc(t.it.nm)+'</b><small>'+esc(lab)+' · '+esc(bossOf(t.it)||'몹 드랍')+' · '+esc(SL_KO[t.it.sl]||'')+((t.it.lv||0)>cc.lv?' · '+t.it.lv+'레벨부터':'')+'</small>'+(why(t.it,t.b,cc)?'<small class="why">'+esc(why(t.it,t.b,cc))+' 덕분</small>':'')+'</span><span class="g">+'+Math.round(t.b.g)+'</span></button>';
  if(top)h+=lsum(top,c,C2?(top2&&top2.it.id===top.it.id?'두 특성 다 이 던전 최고':spN(c.spec)+' 최고'):'이 던전 최고');
  if(top2&&!(top&&top2.it.id===top.it.id))h+=lsum(top2,C2,spN(C2.spec)+' 최고');
  h+='<div class="flt2">'+[['good',(C2?'⭐ 두 특성 좋은 것 ':'⭐ 내게 좋은 것 ')+nU+(()=>{/* 지금 낄 수 있는 것과 레벨 오르면 낄 것을 나눠 셈 (예: 46레벨 마라우돈 11개 중 7개는 48·49레벨부터) */const n=new Set([...myUps,...myUps2,...qrUps].filter(x=>(x.it.lv||0)>c.lv).map(x=>x.it.id)).size;return n&&n<nU?' (지금 '+(nU-n)+')':n&&n===nU?' (다 레벨 오르면)':''})()],['all','전부 '+items.length]].map(x=>'<button class="'+(lf===x[0]?'on':'')+'" data-a="lf" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
  const tile=(it,cc)=>{if(C2&&!cc)return tileD(it);cc=cc||c;const use=usable(it,cc);const b=use?bestSlot(it,cc):null;const gd=b&&b.g>.01;const wy=why(it,b||{s:''},cc);
    return '<button class="ci'+(gd&&top&&top.it.id===it.id&&cc===c?' best':'')+(use?'':' no')+'" data-a="'+(gd?'cmpq':'info')+'" data-k="'+(gd?b.s+':'+it.id+(C2?':'+cc.spec:''):it.id)+'">'+itIcon(it)+'<span class="m"><b class="q'+it.q+'">'+wishMark(c,it.id)+esc(it.nm)+'</b><small>'+esc((SL_KO[it.sl]||'')+(use?((it.lv||0)>cc.lv?' · '+it.lv+'레벨부터 착용':(it.ob||it.lv)>0?' · Lv '+(it.ob||it.lv):''):' · 못 씀'))+'</small>'+(gd&&wy?'<small class="why">'+esc(wy)+'</small>':'')+'</span>'+(gd?'<em class="g">+'+Math.round(b.g)+'</em>':'')+'</button>'};
  /* 두 특성 다 좋은 템: 점수 두 개를 같이(큰 숫자는 더 좋은 쪽), 누르면 더 좋은 쪽 특성으로 비교 */
  const tileD=it=>{const b1=gs(it,1),b2=gs(it,2);if(!b1&&!b2)return tile(it,c);if(!b2)return tile(it,c);if(!b1)return tile(it,C2);const hi=b2.g>b1.g?[b2,C2]:[b1,c];
    return '<button class="ci" data-a="cmpq" data-k="'+hi[0].s+':'+it.id+':'+hi[1].spec+'">'+itIcon(it)+'<span class="m"><b class="q'+it.q+'">'+wishMark(c,it.id)+esc(it.nm)+'</b><small>'+esc((SL_KO[it.sl]||'')+((it.ob||it.lv)>0?' · Lv '+(it.ob||it.lv):''))+'</small><small class="why">'+esc(spN(c.spec)+' +'+Math.round(b1.g)+' · '+spN(C2.spec)+' +'+Math.round(b2.g))+'</small></span><em class="g">+'+Math.round(hi[0].g)+'</em></button>'};
  /* 특성별 칸: 두 특성 다 · 첫째만 · 둘째만 */
  const grpH=list=>{if(!C2)return list.map(it=>tile(it)).join('');const A=list.filter(it=>gs(it,1)&&gs(it,2)),P=list.filter(it=>gs(it,1)&&!gs(it,2)),S2=list.filter(it=>gs(it,2)&&!gs(it,1));
    return [['🔁 두 특성 다',A,null],[spN(c.spec)+'용',P,c],[spN(C2.spec)+'용',S2,C2]].filter(x=>x[1].length).map(x=>'<p class="dspg">'+esc(x[0])+' <span>'+x[1].length+'</span></p><div class="dgg2">'+x[1].map(it=>x[2]?tile(it,x[2]):tileD(it)).join('')+'</div>').join('')};
  const isG=it=>!!(gs(it,1)||gs(it,2));
  const gB=it=>Math.max((gs(it,1)||{g:0}).g,(gs(it,2)||{g:0}).g);
  const B=order.map((nm,i)=>{const its=byBoss[nm]||[];const good=its.filter(isG).sort((x,y)=>gB(y)-gB(x));return {nm,i,its,good}});
  h+=B.map(x=>{const show=lf==='all'?x.its.slice().sort((p,q)=>(x.good.includes(q)-x.good.includes(p))||(usable(q,c)-usable(p,c))):x.good;
    const bi=d.bosses.findIndex(b=>b.nm===x.nm);const im=x.nm==='기타'?'':(bossImg(d,x.nm,bi)||npcThumb((wyBoss(d,x.nm)||{}).id));
    return '<div class="bs2"><div class="h"><span class="por"'+(im?' style="background-image:url('+im+'),url('+ICO('inv_misc_bone_humanskull_01')+')"':'')+'>'+(im?'':'👹')+'</span><span class="m"><b>'+esc(x.nm==='기타'?'보스 외 드랍':x.nm)+(killOf(c,d.slug)[x.nm]?' <em class="kdm">✓ 잡음</em>':'')+'</b><small>'+(bi>=0?(bi+1)+'번째 보스 · ':'')+'드랍 '+x.its.length+'</small></span><span class="cnt'+(x.good.length?'':' none')+'">'+(x.good.length?'좋은 템 '+x.good.length:'좋은 템 없음')+'</span></div>'
     +(show.length?(lf==='all'||!C2?'<div class="dgg2">'+show.map(it=>tile(it)).join('')+'</div>':grpH(show)):'')+'</div>'}).join('');
  /* 던전 퀘스트 보상 템 (보스 드랍과 따로) */
  {const QR=dqOf(c,d).map(q=>({q,its:q.rw.map(id=>IT.get(id)).filter(Boolean),oth:q.rw.filter(id=>!IT.get(id)&&D_RWNM[id]).map(id=>D_RWNM[id])})).filter(x=>x.its.length||x.oth.length);
   if(QR.length){const gd=it=>{if(C2)return isG(it)?gB(it):0;if(!usable(it,c))return 0;const b=bestSlot(it,c);return b&&b.g>.01?b.g:0};const nG=QR.reduce((n,x)=>n+x.its.filter(gd).length,0);
    h+='<div class="bs2 dqr"><div class="h"><span class="por">📜</span><span class="m"><b>던전 퀘스트 보상</b><small>퀘스트 '+QR.length+'개 · 하나 골라 받는 건 「택1」</small></span><span class="cnt'+(nG?'':' none')+'">'+(nG?'좋은 템 '+nG:'좋은 템 없음')+'</span></div>'
     +QR.map(x=>{const show=lf==='all'?x.its:x.its.filter(gd);if(!show.length&&!(lf==='all'&&x.oth.length))return '';return '<p class="dqrn">'+(dqIsDone(c,x.q)?'✅ ':'')+esc(x.q.nm)+(x.q.choose&&x.its.length+x.oth.length>1?' <em>택1</em>':'')+(x.q.lv>0?' <span class="mute">Lv '+x.q.lv+'</span>':'')+'</p>'+(show.length?(lf==='all'||!C2?'<div class="dgg2">'+show.map(it=>tile(it)).join('')+'</div>':grpH(show)):'')+(x.oth.length?'<p class="dqro">🎁 '+x.oth.map(esc).join(' · ')+'</p>':'')}).join('')+'</div>'}}
  const W=wyOf(d);if(!WY)wyLoad();
  if(W&&W.trash&&W.trash.length){const T=W.trash;
    h+='<details class="trash2"><summary>🗡️ 그 밖의 몹 드랍 '+T.length+'<span class="ics">'+T.slice(0,4).map(t=>{const it=IT.get(t[0]);return it?itIcon(it):''}).join('')+'</span><i>›</i></summary><div class="sb">'+T.map(t=>{const it=IT.get(t[0]);return it?dropLine(c,it)+(t[6]?'<p class="wysrc">↳ '+esc(t[6])+'</p>':''):'<div class="wyit q'+t[4]+'"><b>'+esc(t[1])+'</b><span>'+esc([t[2],t[3]?'iLv '+t[3]:'',t[6]].filter(Boolean).join(' · '))+'</span></div>'}).join('')+'</div></details>'}
  h+='<p class="note"><a href="https://forg.gg/forever/dungeons/'+d.slug+'" target="_blank" rel="noopener">forg.gg에서 지도·보스 공략 보기 ↗</a>'+(W?' · <a href="https://wythic.com/ko/forever/dungeons/'+W.id+'" target="_blank" rel="noopener">wythic.com에서 보기 ↗</a>':'')+'</p>';
  return h+'</div>'}

/* ===== 보스 잡음 표시 (던전마다, 다시 돌 때 지우기) ===== */
function killOf(c,slug){c.dk=c.dk||{};return c.dk[slug]||{}}
/* ===================== 직업 ===================== */
const CSEC=[['tal','','특성'],['rot','inv_misc_pocketwatch_01','운영 순서'],['learn','img/ui-book.png','기술 습득'],['prof','img/ui-prof.png','전문기술']];
const RLIC={'치유':'hl','탱커':'tk','원거리 딜':'dp','근접 딜':'dp'};
const RLEMO=new Proxy({},{get:(o,k)=>RLIC[k]?'<img class="rli" src="img/role-'+RLIC[k]+'.png" alt="">':''});
const PICON={alch:'trade_alchemy',bs:'trade_blacksmithing',ench:'trade_engraving',eng:'trade_engineering',lw:'trade_leatherworking',tail:'trade_tailoring',cook:'inv_misc_food_15',fa:'spell_holy_sealofsacrifice',mine:'trade_mining',herb:'trade_herbalism',skin:'inv_misc_pelt_wolf_01',fish:'trade_fishing'};
const pIco=id=>'<span class="pic" style="background-image:url('+ICO(PICON[id]||'inv_misc_questionmark')+')"></span>';
/* 전문기술: 이름 → 아이콘 (만드는 것·재료) */
const pnm=t=>String(t||'').trim().replace(/\s+[+]?\d+(?:~\d+)?(?:\s*등)?$/,'');
function picoOf(t){const P=(typeof PICO!=='undefined'&&PICO)||{};return P[pnm(t)]||''}
function pMade(name){const parts=String(name).split(/\s*→\s*/);return parts.map(p=>{const ic=picoOf(p.replace(/\s*\(.*$/,''));return (ic?'<span class="pic sm" style="background-image:url('+ICO(ic)+')"></span>':'')+'<b>'+esc(p)+'</b>'}).join('<i class="par">→</i>')}
function pMat1(t){t=t.trim();const _c=me();const ex=(t.match(/\s*(\(.*\))$/)||[])[1]||'';t=t.replace(/\s*\(.*\)$/,'');const m=t.match(/^(.*?)\s+(\d+(?:~\d+)?)(\s*등)?$/);const nm=m?m[1]:t,q=m?m[2]:'';const ic=picoOf(nm)||picoOf(nm.replace(/\s*(꽃잎|잎사귀)$/,''));
  const mid=(typeof D_MATID!=='undefined'&&(D_MATID[nm]||D_MATID[nm.replace(/\s*(꽃잎|잎사귀)$/,'')]))||0;const have=mid&&_c?((_c.bag||{})[mid]||0)+((_c.bank||{})[mid]||0):0;
  return '<span class="pmat'+(have?' have':'')+'">'+(ic?'<span class="pic xs" style="background-image:url('+ICO(ic)+')"></span>':'')+esc(nm)+(q?'<em>×'+q+'</em>':'')+(ex?'<small>'+esc(ex)+'</small>':'')+(have?'<b class="hv" title="게임에서 불러온 가방·은행">가진 것 '+have+'</b>':'')+'</span>'}
function pMats(txt){return String(txt||'').split(/\s*,\s*/).filter(Boolean).map(t=>t.split(/\s+\/\s+|\//).map(pMat1).join('<i class="por">또는</i>')).join('')}
const PEMO={alch:'⚗️',bs:'🔨',ench:'✨',eng:'⚙️',lw:'👜',tail:'🧵',cook:'🍳',fa:'🩹',mine:'⛏️',herb:'🌿',skin:'🔪',fish:'🎣'};
const PGRP=[['제작',['alch','bs','ench','eng','lw','tail']],['채집',['herb','mine','skin']],['보조',['cook','fa','fish']]];
const ROTEMO=[[/항상/,'♾️'],[/전투 ?전|직전|당기기/,'⏳'],[/시작|여는/,'▶️'],[/이어서|다음/,'➡️'],[/레벨부터|이후/,'🔓'],[/던전|파티/,'🏰'],[/채우|마나|회복/,'💧'],[/다치|위급|생존|급하/,'🩹'],[/광역|여럿|다수/,'💥'],[/단일|하나/,'🎯'],[/마무리|처형|끝/,'🏁'],[/펫|소환수|하수인/,'🐾'],[/쿨|폭딜|강화/,'🔥']];
const rotEmo=t=>{for(const [re,e] of ROTEMO)if(re.test(t))return e;return '•'};
function talRow(C,s,L){const t=C.talents[s[1]]||[s[1],'',1];return '<div class="tl'+(s[0]===L?' now':s[0]<L?' done':'')+'"><span class="lvb '+lvCls(s[0],L)+'">'+s[0]+'</span><span class="m"><b>'+esc(t[0])+'</b> <span class="mute">'+s[2]+'/'+t[2]+' · '+esc(t[1])+'</span>'+(t[4]&&s[0]>=L-1&&s[0]<=L+1?'<span class="sub">'+esc(t[4])+'</span>':'')+'</span></div>'}
function rotHtml(C,txt,L){return esc(txt).replace(/\[([^\]@*]+)(?:@(\d+))?(\*)?\]/g,(m,n,lv,t)=>{const icon=abIcon(n,C);const no=lv&&+lv>L;return '<span class="ab'+(no?' no':'')+'">'+(icon?'<span class="ic" style="background-image:url('+TICO(icon)+')"></span>':'')+n+(lv?' <span class="l">'+lv+'</span>':'')+(t?' <span class="l">특성</span>':'')+'</span>'})}
/* 이중 특성(40레벨~): 장비 탭과 같은 특성 1·2 고르기(ui.dsp). 2를 보면 둘째 특성(spec2)·둘째 특성 페이지(tal2)로 그림 */
function klass(c0){if((c0.lv||1)>=40&&ui.dsp==='2'&&!dspOn(c0)){const r=c0;return '<div class="wrap"><div class="khead" style="--cc:'+CINFO[r.cls][1]+'">'+clsIcon(r.cls,1)+'<div class="kt"><b>'+esc(CINFO[r.cls][0])+'</b><span>이중 특성 · 레벨 '+r.lv+'</span></div></div><div class="gopt">'+dspSeg(r)+'</div>'+dspPick(r)+'</div>'}
  const c=dspView(c0);const C=D_CLS[c.cls],sp=specOf(c),L=c.lv,sec=ui.csec;
  const role=ROLE[c.cls+'/'+c.spec]||'';
  let h='<div class="wrap"><div class="khead" style="--cc:'+CINFO[c.cls][1]+'">'+clsIcon(c.cls,1)+'<div class="kt"><b>'+esc(CINFO[c.cls][0])+'</b><span>'+esc(sp.name)+' · '+(RLEMO[role]||'')+' '+esc(role)+' · 레벨 '+L+'</span></div></div>';
  if((c0.lv||1)>=40)h+='<div class="gopt kdsp">'+dspSeg(c)+(c0.dsAct&&dspOn(c0)?'<small class="mute">게임에서 지금 쓰는 특성: '+c0.dsAct+'번</small>':'')+'</div>';
  h+='<div class="kspec">'+C.specs.map(s=>{const r=ROLE[c.cls+'/'+s.id]||'';return '<button class="'+(s.id===c.spec?'on':'')+'" data-a="spec" data-k="'+s.id+'"><span class="ic" style="background-image:url('+ICO(s.icon)+')"></span><b>'+esc(s.name)+'</b><small>'+(RLEMO[r]||'')+' '+esc(r)+'</small></button>'}).join('')+'</div>';
  h+='<div class="ksec">'+CSEC.map(x=>'<button class="'+(sec===x[0]?'on':'')+'" data-a="csec" data-k="'+x[0]+'">'+gic(x[0]==='tal'?((sp&&sp.icon)||'ability_marksmanship'):x[1],'lg')+'<span>'+x[2]+'</span></button>').join('')+'</div>';
  if(sec==='tal')h+=talView(c,C,sp,L);
  if(sec==='rot'){const blk=(t,arr,sub)=>arr.length?'<div class="card krot"><h3>'+t+'</h3>'+(sub?'<p class="note">'+sub+'</p>':'')+arr.map(r=>'<div class="rot2"><div class="w"><i>'+rotEmo(r[0])+'</i>'+esc(r[0])+'</div><div class="v">'+rotHtml(C,r[1],L)+'</div></div>').join('')+'</div>':'';
    /* 딜 사이클 여는 법: 보스 앞 준비 → 순서대로 → 큰 기술 겹치기 (data/guides/openers.json) */
    const op=sp.open;const opH=op&&op.open&&op.open.length?'<div class="card krot kopen"><h3>'+(role==='치유'?'💚 보스전 치유 순서':role==='탱커'?'🛡️ 보스전 탱킹 여는 법':'⚔️ 딜 사이클 여는 법')+' <small>보스 · 60레벨 기준'+(L<60&&/\[[^\]@]+@(\d+)/.test(op.open.join(' ')+(op.pre||'')+(op.cd||''))&&[op.pre||'',op.cd||''].concat(op.open).some(t=>[...t.matchAll(/@(\d+)/g)].some(m=>+m[1]>L))?' · 흐린 기술은 '+L+'레벨엔 아직 없어요':'')+'</small></h3>'+(op.pre?'<p class="kpre"><b>시작 전</b> '+rotHtml(C,op.pre,L)+'</p>':'')+'<ol class="kop">'+op.open.map(t=>'<li>'+rotHtml(C,t,L)+'</li>').join('')+'</ol>'+(op.cd?'<p class="kcd"><b>큰 기술</b> '+rotHtml(C,op.cd,L)+'</p>':'')+(op.src?'<p class="mute src">'+esc(op.src)+'</p>':'')+'</div>':'';
    /* 포에버에서 달라진 점·레벨업 팁 (data/guides/spec-tips.json) — 미리보기 */
    const tp=PV&&sp.tips;const tpH=tp?'<div class="card ktip"><h3>포에버에서 달라진 점</h3><ul>'+(tp.ch||[]).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+((tp.tip||[]).length?'<h4>'+(L>=60?'알아 두면 좋은 것':'레벨업 팁')+'</h4><ul>'+tp.tip.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+'<p class="mute src">와우헤드 포에버 직업 가이드(10월~11월 갱신) 정리 · 패치로 바뀔 수 있어요</p></div>':'';
    /* 레벨업 카드 2개: 가이드(sp.lvg, leveling.json)가 있으면 그 가이드의 레벨 구간을 부제로 */
    const lg=sp.lvg;const esub=lg?(lg.esub||'혼자 사냥하며 올릴 때')+' · 레벨업 가이드':'혼자 사냥하며 올릴 때',rsub=lg?(lg.rsub||'던전·만렙까지 쓰는 기본 순서')+' · 레벨업 가이드':'던전·만렙까지 쓰는 기본 순서';
    h+='<p class="note kn">흐린 기술은 아직 못 배운 거예요 · 작은 숫자는 배우는 레벨</p>'+tpH+(L>=40?opH:'')+(L<30?blk('🌱 초반 (레벨업)',sp.early,esub)+blk('🔁 기본 운영',sp.rot,rsub):blk('🔁 기본 운영',sp.rot,rsub)+blk('🌱 초반 (레벨업)',sp.early,esub))+blk('🏰 후반',sp.late,'60레벨·레이드')+(L<40?opH:'')}
  if(sec==='learn')h+=learnView(c,C,L);
  if(sec==='prof')h+=PVE?pfView(c):profView(c);
  /* 60 빌드(sp.bsrc)·보스전 순서와 후반(sp.open.src, openers.json)은 Method·Icy Veins — 나머지만 forg */
  const osrc=sp&&sp.open&&sp.open.src;
  h+='<p class="note kn">출처: '+(sec==='rot'&&osrc?'보스전 순서·후반 = '+esc(osrc)+' · 기본 운영·초반 = '+(sp.lvg?esc(sp.lvg.src):'forg.gg 직업 가이드'):sec==='tal'&&sp&&sp.bsrc?'60 완성 빌드 = 위 안내에 적힌 가이드 · 그 밖은 forg.gg 직업 가이드':'forg.gg 직업 가이드 (Wowhead·Mobalytics 빌드 정리)')+' · 게임 업데이트로 바뀔 수 있어요</p>';
  return h+'</div>'}

/* ===== 직업: 특성 칸 (게임 특성 창처럼 3개 트리, 칸·선행 화살표) ===== */
const TICO=n=>/^\d+$/.test(String(n))?'https://forg.gg/wow/forever/icons/'+n+'.jpg':ICO(n);
/* 직접 찍기: 트리 포인트 5개마다 다음 줄, 선행 특성, 최대 51 */
function talOk(C,M){const T=C.talents;for(const k in M){const r=M[k];if(!r)continue;const v=T[k];if(!v)return false;if(r>v[2])return false;
    const low=Object.keys(M).filter(j=>T[j]&&T[j][1]===v[1]&&T[j][5]<v[5]).reduce((a,j)=>a+M[j],0);if(low<(v[5]-1)*5)return false;
    if(v[7]&&(M[v[7][0]]||0)<v[7][1])return false}
  return Object.values(M).reduce((a,x)=>a+x,0)<=51}
function talCan(C,M,k){const v=C.talents[k];const r=M[k]||0;if(r>=v[2])return false;const N=Object.assign({},M);N[k]=r+1;return talOk(C,N)}
function talGrid(c,C,sp,L){const st=sp.steps.filter(s=>s[0]<=60);const GM=c.tal&&/^(game|armory)/.test(c.tal.src||'')&&c.tal.cls===c.cls;/* 불러온 특성을 고친 것(game-edit·armory-edit)도 「내 특성」 — 예전엔 한 칸 고치면 새로고침 뒤 가이드 보기로 돌아갔음 */const ME=ui.tlv==='me'||(ui.tlv==null&&GM);const V=ui.tlv==='60'?60:L;
  const rk=lv=>{const m={};st.forEach(s=>{if(s[0]<=lv)m[s[1]]=Math.max(m[s[1]]||0,s[2])});return m};
  /* 그리기만으로 캐릭터 tal 을 바꾸지 않음(다음 저장 때 다른 직업 tal 이 지워졌음) — 찍기 버튼(tadd 등)이 스스로 만듦 */const M=(c.tal&&c.tal.cls===c.cls?c.tal:{cls:c.cls,r:{}}).r;
  const R=ME?M:rk(V),F=ME?M:rk(60);const used=Object.values(M).reduce((a,x)=>a+x,0);
  const T=Object.entries(C.talents);const pts=t=>T.filter(([k,v])=>v[1]===t).reduce((a,[k])=>a+(R[k]||0),0);
  const finPts=t=>T.filter(([k,v])=>v[1]===t).reduce((a,[k])=>a+(F[k]||0),0);
  let main=ui.ttree;if(!C.trees.includes(main))main=C.trees.slice().sort((a,b)=>finPts(b)-finPts(a))[0];
  const P=58,CS=44,O=7;const nowIds=ME?new Set():new Set(st.filter(s=>s[0]>=L&&s[0]<=L+1).map(s=>s[1]));
  let h='<div class="card talsum"><h3>🌳 '+esc(sp.name)+' 특성</h3>'
    +(ME&&GM?(()=>{const g=rk(L);const ks=new Set([...Object.keys(g),...Object.keys(M)]);const df=[...ks].filter(k=>(g[k]||0)!==(M[k]||0)).length;return '<p class="tgame">'+(/^armory/.test(c.tal.src)?'⚔️ <b>전투정보실에서 불러온 내 특성</b> · ':'🎮 <b>게임에서 불러온 내 특성</b> · ')+used+'점'+(c.tal.at?' · '+((d=>(d.getMonth()+1)+'/'+d.getDate())(new Date(c.tal.at)))+' 불러옴':'')+'<br><small>'+(df?'가이드(Lv '+L+')와 다른 칸 <b>'+df+'개</b> · 「지금 Lv '+L+'」 버튼으로 비교해 보세요':'가이드와 똑같이 찍었어요 ✓')+' · 칸을 누르면 고칠 수 있어요</small></p>'})()
     :ME?'<p class="note">칸을 누르면 1포인트씩 찍혀요 · 쓴 포인트 <b>'+used+'</b>/51 · 필요 레벨 <b>'+(used?used+9:'-')+'</b>'+(used>Math.max(0,L-9)?' <span class="warn">(지금 Lv '+L+'보다 높아요)</span>':'')+'</p>'
      :'<p class="note">레벨 '+V+' · 특성 포인트 <b>'+Math.max(0,V-9)+'개</b>'+(V<10?' (10레벨부터 1개씩 생겨요)':'')+' · 가이드대로 찍은 모습'+(V!==L?' <span class="mute">(지금은 Lv '+L+')</span>':'')+(sp.bsrc?'<br><span class="mute">60 완성 = '+esc(sp.bsrc)+'</span>':'')+'</p>')
    +'<div class="chips seg tlv"><button class="chip'+(!ME&&V===L?' on':'')+'" data-a="tlv" data-k="now">지금 Lv '+L+'</button><button class="chip'+(!ME&&V===60?' on':'')+'" data-a="tlv" data-k="60">60 완성</button><button class="chip'+(ME?' on':'')+'" data-a="tlv" data-k="me">'+(GM?'🎮 내 특성':'✏️ 직접 찍기')+'</button></div>'
    +(ME?'<div class="tcbtn"><button class="btn sm ghost" data-a="tfill" data-k="'+L+'">가이드대로 Lv '+L+'까지 채우기</button><button class="btn sm ghost" data-a="tfill" data-k="60">가이드 60 완성으로</button><button class="btn sm ghost" data-a="tclr">모두 지우기</button></div>':'')
    +'<div class="chips seg ttabs">'+C.trees.map((t,i)=>'<button class="chip'+(t===main?' on':'')+'" data-a="ttree" data-k="'+esc(t)+'"><img src="'+TICO(C.tic&&C.tic[i])+'" alt="" onerror="this.remove()">'+esc(t)+' <b>'+pts(t)+'</b></button>').join('')+'</div>';
  h+='<div class="tgr">'+C.trees.map((t,i)=>{const L2=T.filter(([k,v])=>v[1]===t&&v[5]);if(!L2.length)return '';const rows=Math.max(7,...L2.map(([k,v])=>v[5]));const W=4*P,H=rows*P;const pos={};L2.forEach(([k,v])=>pos[k]=v);
    let svg='';L2.forEach(([k,v])=>{const q=v[7];if(!q||!pos[q[0]])return;const s0=pos[q[0]];const on=(R[q[0]]||0)>=q[1];const col=on?'#e8c06a':'#6b6457';
      const x1=(s0[6]-1)*P+O+CS/2,y1=(s0[5]-1)*P+O+CS/2,x2=(v[6]-1)*P+O+CS/2,y2=(v[5]-1)*P+O+CS/2;let d,hd;
      if(s0[6]===v[6]){d='M'+x1+' '+(y1+CS/2)+'V'+(y2-CS/2-6);hd=[x2,y2-CS/2,'v']}
      else if(s0[5]===v[5]){const dir=x2>x1?1:-1;d='M'+(x1+dir*CS/2)+' '+y1+'H'+(x2-dir*(CS/2+6));hd=[x2-dir*CS/2,y2,dir>0?'r':'l']}
      else{const dir=x2>x1?1:-1;d='M'+(x1+dir*CS/2)+' '+y1+'H'+x2+'V'+(y2-CS/2-6);hd=[x2,y2-CS/2,'v']}
      const [hx,hy,o]=hd;const tri=o==='v'?[hx-6,hy-8,hx+6,hy-8,hx,hy]:o==='r'?[hx-8,hy-6,hx-8,hy+6,hx,hy]:[hx+8,hy-6,hx+8,hy+6,hx,hy];
      svg+='<path d="'+d+'" stroke="'+col+'" stroke-width="3" fill="none"/><polygon points="'+tri.join(',')+'" fill="'+col+'"/>'});
    let cells=L2.map(([k,v])=>{const r=R[k]||0,f=F[k]||0;const cls=(r?' has':'')+(r>=v[2]?' max':'')+(!ME&&f>r?' plan':'')+(ME&&!r&&talCan(C,M,k)?' av':'')+(V===L&&nowIds.has(k)?' now':'')+(ui.tsel===k?' sel':'');
      return '<button class="tcl'+cls+'" style="left:'+((v[6]-1)*P+O)+'px;top:'+((v[5]-1)*P+O)+'px" data-a="'+(ME?'tadd':'tsel')+'" data-k="'+esc(k)+'" title="'+esc(v[0])+'"><img src="'+TICO(v[3])+'" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><span class="trk">'+r+'/'+v[2]+'</span></button>'}).join('');
    let info='';const sel=ui.tsel&&pos[ui.tsel]?ui.tsel:null;
    if(sel){const v=C.talents[sel];const lvs=st.filter(s=>s[1]===sel).map(s=>s[0]);const q=v[7]&&C.talents[v[7][0]];
      info='<div class="tinfo"><div class="tih"><img src="'+TICO(v[3])+'" alt=""><b>'+esc(v[0])+'</b><span class="rk">'+(R[sel]||0)+'/'+v[2]+'</span><button class="x" data-a="tsel" data-k="">✕</button></div>'+(v[4]?'<p>'+esc(v[4])+'</p>':'')
        +(q?'<p class="mute">선행: '+esc(q[0])+' '+v[7][1]+'포인트</p>':'')
        +(ME?'<div class="tpm"><button class="btn sm ghost" data-a="tsub" data-k="'+esc(sel)+'">− 빼기</button><b>'+(R[sel]||0)+'/'+v[2]+'</b><button class="btn sm" data-a="tadd" data-k="'+esc(sel)+'">+ 찍기</button></div>':'')+'<p class="tlvs">'+(lvs.length?'📌 가이드: Lv '+lvs.join(', ')+'에 찍어요'+(lvs.every(x=>x<=L)?' · 다 찍음 ✓':''):'가이드에서는 안 찍어요')+'</p></div>'}
    return '<div class="tt3'+(t===main?' main':'')+'"><div class="tth"><img src="'+TICO(C.tic&&C.tic[i])+'" alt="" onerror="this.remove()"><b>'+esc(t)+'</b><span class="tp">'+pts(t)+'</span></div><div class="tbox" style="width:'+W+'px;height:'+H+'px"><svg width="'+W+'" height="'+H+'">'+svg+'</svg>'+cells+'</div>'+info+'</div>'}).join('')+'</div>';
  h+=ME?'<p class="legend"><span class="lg has"></span>찍음 <span class="lg max"></span>다 찍음 <span class="lg av"></span>지금 찍을 수 있음 · 빼려면 칸을 누른 뒤 아래 「− 빼기」</p>'
    :'<p class="legend"><span class="lg has"></span>찍음 <span class="lg max"></span>다 찍음 <span class="lg plan"></span>나중에 찍을 것'+(V===L?' <span class="lg now"></span>이번 레벨':'')+' · 칸을 누르면 설명</p>';
  return h+'</div>'}
/* ===== 직업: 특성 ===== */
function talView(c,C,sp,L){const pts=Math.max(0,L-9);const st=sp.steps.filter(s=>s[0]<=60);
  const by=lv=>{const m={};st.filter(s=>s[0]<=lv).forEach(s=>{const t=C.talents[s[1]];if(t)m[t[1]]=(m[t[1]]||0)+1});return m};
  const now=by(L),fin=by(60);
  const row=(s,big,rep)=>{const t=C.talents[s[1]]||[s[1],'',1,'',''];const st_=s[0]<L?'done':s[0]===L?'now':'soon';
    return '<div class="tr2 '+st_+(big?' big':'')+'"><span class="lvb '+lvCls(s[0],L)+'">'+s[0]+'</span><span class="m"><span class="l1"><b>'+esc(t[0])+'</b><span class="rk">'+s[2]+'/'+t[2]+'</span><span class="tt">'+esc(t[1])+'</span>'+(st_==='done'?'<span class="ok">✓</span>':st_==='now'?'<span class="nw">지금</span>':'')+'</span>'+(t[4]&&!rep?'<span class="d">'+esc(t[4])+'</span>':'')+'</span></div>'};
  const rows=(a,big)=>a.map((s,i)=>row(s,big,i>0&&a[i-1][1]===s[1])).join('');
  let h=talGrid(c,C,sp,L);
  const cur=st.filter(s=>s[0]>=L-1&&s[0]<=L+3);
  if(L>=9&&cur.length)h+='<div class="card"><h3>📌 지금 찍을 특성</h3>'+rows(cur,1)+'</div>';
  const grp={};st.forEach(s=>{const k=Math.floor(s[0]/10)*10;(grp[k]=grp[k]||[]).push(s)});
  h+='<div class="card"><h3>📜 10~60 레벨별 순서</h3>'+Object.entries(grp).map(([k,arr])=>{const open=L>=+k&&L<+k+10;return '<details class="tg"'+(open?' open':'')+'><summary><b>'+(+k>=60?'60레벨':k+'~'+(+k+9)+'레벨')+'</b><span class="mute">'+arr.length+'개'+(arr.every(s=>s[0]<L)?' · 다 찍음 ✓':'')+'</span></summary>'+rows(arr,0)+'</details>'}).join('')
   +'<p class="note"><a href="https://forg.gg/forever/classes/'+c.cls+'?spec='+sp.id+'" target="_blank" rel="noopener">forg.gg에서 특성 트리로 보기 ↗</a></p></div>';
  return h}
/* ===== 직업: 기술 습득 (교관 다녀온 레벨 기준) ===== */
function learnView(c,C,L){if(!WLD)wldLoad();const R=rotSet(specOf(c));const ls=C.learns.filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=c.trn!=null?c.trn:L-2;
  const todo=ls.filter(l=>l[0]>from&&l[0]<=L);const T=(WLD&&WLD.tr[c.cls])||[];const S=routeOf(c).find(S=>L>=S.a&&L<=S.b);const zs=S?S.z.split(' · '):[];
  const t=T.find(x=>zs.includes(x[1]))||T.find(x=>x[1]===CAPITAL[c.race])||T[0];
  let h='<div class="card lnow'+(todo.length?'':' ok')+'"><h3>'+(todo.length?'🧑‍🏫 교관에게 배울 기술 '+todo.length+'개':'✅ 지금 배울 기술은 다 배웠어요')+'</h3>'
   +(todo.length?groupBy(todo,l=>l[0]).map(([lv,arr])=>skRow(lv,arr,L,R,'now')).join(''):'')
   +(t?'<p class="note">📍 가까운 교관: <b>'+esc(t[0])+'</b> · '+esc(t[1])+' '+xyTxt(t[2])+'</p>':'')
   +(todo.length?'<button class="btn sm" data-a="trn">교관 다녀왔어요 ✓</button>':'<p class="mute">'+(c.trn!=null?c.trn+'레벨에 교관에 다녀왔다고 표시돼 있어요.':'')+'</p>')+'</div>';
  const G=groupBy(ls,l=>l[0]);const nextG=G.filter(([lv])=>lv>L).slice(0,3);const doneG=G.filter(([lv])=>lv<=from);
  const nextNew=G.find(([lv,arr])=>lv>L&&arr.some(l=>l[3]));
  h+='<div class="card"><h3>📅 앞으로 배울 기술</h3>'
   +(nextNew?'<p class="sknext">✨ 다음 새 기술: <b>'+nextNew[0]+'레벨</b> '+esc(nextNew[1].filter(l=>l[3]).map(l=>l[1]).join(', '))+'</p>':'')
   +(nextG.length?nextG.map(([lv,arr])=>skRow(lv,arr,L,R)).join(''):'<p class="note">더 배울 기술이 없어요.</p>')
   +'<p class="note">랭크 올리기는 교관에서 전부 배우면 돼요 · <span class="myk">금테</span> = 내 운영에 쓰는 기술</p>'
   +(doneG.length?'<details class="fold"><summary>✓ 지난 레벨에 배운 기술</summary>'+doneG.slice().reverse().map(([lv,arr])=>skRow(lv,arr,L,R,'done')).join('')+'</details>':'')
   +'<details class="fold"><summary>1~60 전체 보기</summary>'+G.map(([lv,arr])=>skRow(lv,arr,L,R)).join('')+'</details></div>';
  return h}
/* 기술 한 레벨 줄: 새 기술은 크게(아이콘+이름), 랭크 올리기는 「랭크↑ N개」+아이콘만 — 누르면 이름 펼침. 내 운영에 쓰는 기술은 금테 */
function rotSet(sp){if(!sp)return new Set();const t=[].concat(sp.rot||[],sp.early||[],sp.late||[]).map(r=>r[1]).join(' ');return new Set([...t.matchAll(/\[([^\]@*]+)/g)].map(m=>m[1].trim()))}
function skRow(lv,arr,L,R,cls){const nw=arr.filter(l=>l[3]),rk=arr.filter(l=>!l[3]);const dim=lv>L;ui.skx=ui.skx||{};const op=!!ui.skx[lv];
  rk.sort((a,b)=>(R.has(b[1])?1:0)-(R.has(a[1])?1:0));const mine=rk.filter(l=>R.has(l[1])).length;
  return '<div class="sk2 '+(cls||'')+(dim?' later':'')+'"><span class="lvb '+lvCls(lv,L)+'">'+lv+'</span><div class="m">'
   +nw.map(l=>'<span class="skn'+(R.has(l[1])?' my':'')+'">'+(l[5]?'<span class="ic" style="background-image:url('+ICO(l[5])+')"></span>':'')+'<b>'+esc(l[1])+'</b><small>새 기술</small></span>').join('')
   +(rk.length?'<button class="skr'+(op?' on':'')+'" data-a="skx" data-k="'+lv+'"><span class="skl">랭크↑ '+rk.length+'개'+(mine?' · 내 기술 '+mine:'')+'</span><span class="ics">'+rk.slice(0,window.innerWidth<400?3:5).map(l=>'<span class="ic'+(R.has(l[1])?' my':'')+'" style="background-image:url('+ICO(l[5]||'inv_misc_questionmark')+')"></span>').join('')+(rk.length>(window.innerWidth<400?3:5)?'<em>+'+(rk.length-(window.innerWidth<400?3:5))+'</em>':'')+'</span><span class="cv">'+(op?'⌃':'⌄')+'</span></button>'
     +(op?'<div class="skrl">'+rk.map(l=>'<span'+(R.has(l[1])?' class="my"':'')+'>'+esc(l[1])+' <small>'+l[2]+'</small></span>').join('')+'</div>':''):'')
   +'</div></div>'}
function profView(c){const sel=PROFS.find(p=>p.id===ui.pf)||PROFS[0];
  let h='<div class="kprof">'+PGRP.map(([g,ids])=>'<div class="kpg"><span class="kpl">'+g+'</span><div class="kpb">'+ids.map(id=>PROFS.find(p=>p.id===id)).filter(Boolean).map(p=>'<button class="'+(p===sel?'on':'')+'" data-a="pf" data-k="'+p.id+'">'+pIco(p.id)+esc(p.ko)+((c.profs||[]).includes(p.ko)?' ★':'')+'</button>').join('')+'</div></div>').join('')+'</div>';
  const myp=(c.profs||[]).includes(sel.ko);h+='<div class="card"><h3 class="pht">'+pIco(sel.id)+esc(sel.ko)+'<button class="btn sm '+(myp?'':'ghost')+' mypb" data-a="myprof" data-k="'+esc(sel.ko)+'">'+(myp?'★ 내 전문기술':'☆ 내 전문기술로')+'</button></h3>'+(sel.pair?'<p class="note">🤝 같이 하면 좋은 기술: <b>'+esc(sel.pair)+'</b></p>':'');
  h+='<div class="kranks">'+PROF_RANK.map(r=>'<span><b>'+r[0]+'</b>'+r[1]+'–'+r[2]+'<small>'+esc(r[3])+'</small></span>').join('')+'</div>';
  const myR=((c.profLv||{})[sel.ko]||[])[0];if(myR!=null)h+='<p class="pmy">내 숙련도 <b>'+myR+'</b> / '+(((c.profLv||{})[sel.ko]||[])[1]||'?')+' <small>게임에서 불러옴 · 지금 할 단계에 표시</small></p>';
  if(sel.steps)h+=sel.steps.map(s=>'<div class="pr2'+(myR!=null&&myR>=+s[0]&&myR<+s[1]?' now':'')+'"><span class="pl">'+s[0]+'<i>→</i>'+s[1]+'</span><span class="m"><span class="l1 pmk">'+pMade(s[2])+'<span class="cnt">'+esc(s[3])+'번</span>'+(s[5]?'<span class="nt">'+esc(s[5])+'</span>':'')+'</span><span class="pmats"><span class="pml">1번에</span>'+pMats(s[4])+'</span></span></div>').join('');
  if(sel.gather)h+=sel.gather.map((g,gi,GA)=>'<div class="pr2'+(myR!=null&&+g[0]<=myR&&!(GA[gi+1]&&+GA[gi+1][0]<=myR)?' now':'')+'"><span class="pl">'+g[0]+'</span><span class="m"><span class="l1"><b>'+esc(g[1])+'</b></span><span class="rg">'+esc(g[2])+'</span></span></div>').join('');
  if(sel.tips)h+='<h3>💡 팁</h3>'+sel.tips.map(t=>'<p class="note">• '+esc(t)+'</p>').join('');
  return h+'<p class="note"><a href="'+esc(sel.src)+'" target="_blank" rel="noopener">원본 가이드 ↗</a></p></div>'}

/* ===== 🧪 미리보기 전문기술 창: 지금 만들 것 · 단계 · 장보기 · 배우는 곳 · 포에버 =====
   긴 1~300 목록 대신 「지금 할 단계」를 위에, 나머지는 탭으로. 재료는 남은 횟수만큼 합쳐서(중간 재료는 원재료로 풀어서) 장보기 목록으로 */
const PF_CAP=[75,150,225,300];
const PF_REQ=[[5,0],[10,50],[20,125],[35,200]];/* 등급마다 [캐릭터 레벨, 숙련도] */
/* 상인에게 사는 재료 → 상인 종류 (D_PTR.sv 이름) */
const PF_VN={'굵은 실타래':'재봉 용품','가는 실타래':'재봉 용품','비단 실타래':'재봉 용품','큰 비단 실타래':'재봉 용품','룬문자 실타래':'재봉 용품','적색 염료':'재봉 용품','주황색 염료':'재봉 용품','녹색 염료':'재봉 용품',
  '유리 약병':'연금술 용품','가연 약병':'연금술 용품','수정 약병':'연금술 용품','약한 융해촉진제':'대장 용품','강한 융해촉진제':'대장 용품','소금':'가죽세공 용품',
  '부드러운 양념':'요리 재료','매운 양념':'요리 재료','독특한 양념':'요리 재료','빈 양피지':'기계공학 용품','기술자의 잉크':'기계공학 용품','큰지렁이':'낚시 용품','피노 누아 와인':'여관','썬더 에일 맥주':'여관'};
const PF_VID={'수정 약병':8925};/* 이름이 같은 다른 아이템과 번호가 겹치는 것 */
/* 다른 전문기술로 만드는 재료 */
const PF_OTHER={'지혜의 비약':'연금술','철제 죔쇠':'대장기술','룬무늬 두루마리':'재봉술','정제된 깊은바다 소금':'소금 분쇄기(가죽세공)'};
/* 단계에는 없지만 이 전문기술로 만들어 쓰는 중간 재료 (1번에 드는 원재료) */
const PF_SUB={tail:{'양모 두루마리':[['양모 옷감',3]],'비단 두루마리':[['비단 옷감',4]]},bs:{'일반 연마석':[['일반 암석',2]],'단단한 연마석':[['큰 암석',3]],'견고한 연마석':[['견고한 암석',4]],'강도 높은 연마석':[['강도 높은 암석',4]]}};
const PF_HERB=/^(평온초|평화꽃|은엽수잎?|뱀뿌리|마법초( 꽃잎)?|쇠풀|찔레가시|갈래물풀|생채기풀|야생 철쭉|무덤이끼|왕꽃잎풀|토끼엉겅퀴풀|생명의 뿌리|흐린 나뭇잎|황금가시|카드가의 수염|화염꽃|보라 연꽃|태양풀|그롬의 피|유령버섯|황금 산삼|꿈풀|역병초|은초롱이끼|얼음송이)$/;
function pfSrc(nm,P){if(PF_VN[nm])return ['v',PF_VN[nm]];if(PF_OTHER[nm]&&!(PF_OTHER[nm]===P.ko))return ['x',PF_OTHER[nm]];
  if(/옷감$/.test(nm))return ['g','몹에게서'];if(/주괴$|암석$|^은괴$|흑요석 파편$/.test(nm))return ['g','채광'];if(/가죽$|통가죽$|등딱지$|가죽 조각$/.test(nm))return ['g','무두질'];
  if(PF_HERB.test(nm))return ['g','약초채집'];if(/아귀$|퉁돔$|물고기$|뱀장어$|송어$|놀래기$|연어$|대구$/.test(nm))return ['g','낚시'];if(/고기$|조갯살$|룬툼 줄기$/.test(nm))return ['g','사냥'];
  if(P.id==='ench'&&/가루$|정수$|티끌$|결정$/.test(nm))return ['g','마법부여 추출'];if(/정수$|원소$|심장$|핵$|진주$|눈알$|지느러미$|수액$|용액 상자$|타닌$/.test(nm))return ['g','몹·지역에서'];return ['g','경매장']}
function pfMats(t){return String(t||'').split(/\s*,\s*/).filter(Boolean).map(x=>{const m=x.trim().match(/^(.*?)\s+(\d+)(?:~(\d+))?(?:\s*등)?$/);return m?[m[1],+(m[3]||m[2])]:[x.trim(),1]})}
const pfId=nm=>PF_VID[nm]||(typeof D_MATID!=='undefined'&&D_MATID[nm])||0;
function pfHave(c,nm){const id=pfId(nm);return id?((c.bag||{})[id]||0)+((c.bank||{})[id]||0):0}
function pfSk(c,P){const L=(c.profLv||{})[P.ko];const g=Array.isArray(L)?+L[0]||0:+L||0;const mx=Array.isArray(L)?+L[1]||0:0;const m=+((c.pfSk||{})[P.ko])||0;const v=Math.max(g,m);return {v:v||(g||m?v:null),g,m,mx,has:!!(g||m)}}
/* 게임 기록(최대 숙련)이 없으면 75·150·225에 딱 닿았을 때 아직 다음 등급을 안 배운 걸로 봄 */
function pfCap(s,mx){return mx&&mx>=s?mx:PF_CAP.find(x=>x>=Math.max(1,s))||300}
/* 남은 단계: 숙련 sk부터 to까지 몇 번씩 (단계 중간이면 남은 비율만큼) */
function pfRem(P,sk,to){return (P.steps||[]).map((s,i)=>{const a=+s[0],b=+s[1];const lo=Math.max(a,sk),hi=Math.min(b,to);const f=hi>lo?(hi-lo)/(b-a):0;return {s,i,a,b,n:f>0?Math.max(1,Math.ceil(s[3]*f)):0}})}
function pfShop(P,sk,to){const R=pfRem(P,sk,to).filter(x=>x.n);const need=new Map(),made=new Map();const add=(nm,q)=>need.set(nm,(need.get(nm)||0)+q);
  R.forEach(x=>{pfMats(x.s[4]).forEach(([nm,q])=>add(nm,q*x.n));made.set(x.s[2],(made.get(x.s[2])||0)+x.n)});
  const REC=Object.assign({},PF_SUB[P.id]||{});(P.steps||[]).forEach(s=>{if(!REC[s[2]])REC[s[2]]=pfMats(s[4])});
  const inter=new Map();for(let g=0;g<5;g++){let ch=false;for(const [nm,q] of [...need]){const rc=REC[nm];if(!rc||PF_OTHER[nm]&&PF_OTHER[nm]!==P.ko)continue;const mk=made.get(nm)||0;const ex=Math.max(0,q-mk);
    const o=inter.get(nm)||{need:0,made:mk,ex:0};o.need+=q;o.ex+=ex;inter.set(nm,o);need.delete(nm);if(ex>0)rc.forEach(([m,k])=>add(m,k*ex));ch=true}if(!ch)break}
  return {R,need,inter,n:R.reduce((a,x)=>a+x.n,0)}}
const pfWay=(z,xy)=>{const [x,y]=String(xy||'').split(',').map(Number);return isFinite(x)&&isFinite(y)?'/way '+z+' '+x.toFixed(1)+' '+y.toFixed(1):''};
function pfNpc(r,cls){const w=pfWay(r[1],r[2]);return '<button class="pfnp'+(cls?' '+cls:'')+'"'+(w?' data-a="waycp" data-k="'+esc(w)+'"':'')+'><b>'+esc(r[0])+'</b><small>'+esc(r[1])+(r[4]&&r[4]!==r[1]?' · '+esc(r[4]):'')+(r[2]?' · '+esc(String(r[2]).replace(',',', ')):'')+'</small></button>'}
/* 등급 rank(1~4)을 가르치는 교관 — 지금 지역 → 대도시 순 */
function pfTr(c,P,rank){const L=((typeof D_PTR!=='undefined'&&D_PTR.tr)||{})[P.id]||[];const here=c.lpos&&c.lpos.z;const BIG=['스톰윈드','아이언포지','다르나서스'];
  const o=r=>(r[1]===here?0:BIG.includes(r[1])?1+BIG.indexOf(r[1]):9);return L.filter(r=>(P.k==='g'?4:r[3])>=rank).slice().sort((a,b)=>o(a)-o(b))}
function pfBook(P,rank){return (((typeof D_PTR!=='undefined'&&D_PTR.book)||{})[P.id]||[]).find(b=>b[0]===rank)}
const pfLearn=l=>!l?'':l==='a'?'처음부터 알아요':l[0]==='t'?'교관'+(l.length>1?' · 숙련 '+l.slice(1)+'쯤':''):'도안 필요'+(l.length>1?' · 숙련 '+l.slice(1):'');
/* 던전 보스 도안 (DG[slug].rcp) 중 이 전문기술 것 */
function pfDgRcp(P){const out=[];if(typeof DG==='undefined'||!DG)return out;Object.entries(DG).forEach(([slug,g])=>(g.rcp||[]).forEach(r=>{if(r[3]===P.ko)out.push({slug,dg:g.ko,boss:r[0],nm:r[2],p:r[4]})}));return out}
const pfBare=n=>String(n||'').replace(/^(도면|도안|조제법|제조법|주문식|설계도|요리법): /,'');
function pfView(c){const P=PROFS.find(p=>p.id===ui.pf)||PROFS.find(p=>(c.profs||[]).includes(p.ko))||PROFS[0];
  const mine=PROFS.filter(p=>(c.profs||[]).includes(p.ko)||pfSk(c,p).has);
  let h='<div class="kprof">'+PGRP.map(([g,ids])=>'<div class="kpg"><span class="kpl">'+g+'</span><div class="kpb">'+ids.map(id=>PROFS.find(p=>p.id===id)).filter(Boolean).map(p=>{const S=pfSk(c,p);return '<button class="'+(p===P?'on':'')+'" data-a="pf" data-k="'+p.id+'">'+pIco(p.id)+esc(p.ko)+(S.has?'<em class="pfn">'+S.v+'</em>':(c.profs||[]).includes(p.ko)?' ★':'')+'</button>'}).join('')+'</div></div>').join('')+'</div>';
  const S=pfSk(c,P);const sk=S.v||0;const cap=pfCap(sk,S.mx);const ri=PF_CAP.indexOf(cap);const RK=PROF_RANK[Math.max(0,ri)];const myp=(c.profs||[]).includes(P.ko);
  /* 창 머리: 이름 · 등급 · 숙련 막대(75·150·225 눈금) · 내 숙련 고치기 */
  h+='<div class="qwin pfw"><div class="pfh">'+pIco(P.id)+'<span class="m"><b>'+esc(P.ko)+'</b><small>'+(S.has?esc(RK[0])+' 등급 · '+(S.g&&S.g>=S.m?'게임에서 불러옴':'직접 넣음'):'숙련도를 넣으면 지금 할 단계를 골라 줘요')+'</small></span>'
   +'<button class="btn sm '+(myp?'':'ghost')+' mypb" data-a="myprof" data-k="'+esc(P.ko)+'">'+(myp?'★ 내 것':'☆ 내 것으로')+'</button></div>'
   +'<div class="pfbar"><i style="width:'+(sk/3).toFixed(1)+'%"></i>'+PF_CAP.slice(0,3).map(x=>'<u style="left:'+(x/3).toFixed(1)+'%"></u>').join('')+'</div><div class="pfbl">'+PROF_RANK.map((r,i)=>'<span class="'+(i===ri?'on':i<ri?'done':'')+'">'+r[0]+'<small>'+r[2]+'</small></span>').join('')+'</div>'
   +'<div class="pfsk"><span>내 숙련도</span><button data-a="pfsk" data-k="-5" aria-label="5 내리기">−5</button><input type="number" inputmode="numeric" min="0" max="300" value="'+(S.has?sk:'')+'" placeholder="0" data-c="pfsk" data-k="'+esc(P.ko)+'"><button data-a="pfsk" data-k="+5" aria-label="5 올리기">+5</button><small>/ '+cap+'</small></div>';
  /* 지금 할 일 (양피지) */
  h+=P.k==='g'||P.gather?pfNowG(c,P,sk,cap):pfNowC(c,P,sk,cap);
  /* 탭 */
  const sh=P.steps?pfShop(P,sk,ui.pft==='300'?300:ui.pft==='225'?Math.max(225,sk):cap):null;const fv=pfFv(c,P);
  const T=[['step','단계',(P.steps||P.gather||[]).length+'개'],P.steps?['shop','장보기',sh.need.size+'가지']:null,['learn','배우는 곳',''],['fv','포에버',fv.n?fv.n+'개':'']].filter(Boolean);
  const k=T.some(t=>t[0]===ui.pftab)?ui.pftab:'step';
  h+='<div class="qwt" role="tablist">'+T.map(t=>'<button role="tab" aria-selected="'+(t[0]===k)+'" class="'+(t[0]===k?'on':'')+'" data-a="pftab" data-k="'+t[0]+'"><b>'+t[1]+'</b><small>'+esc(t[2]||' ')+'</small></button>').join('')+'</div><div class="qwp" role="tabpanel">';
  h+=k==='shop'?pfShopH(c,P,sk,cap,sh):k==='learn'?pfLearnH(c,P,sk,cap):k==='fv'?fv.h:pfStepsH(c,P,sk,cap);
  return h+'</div></div><p class="note"><a href="'+esc(P.src)+'" target="_blank" rel="noopener">원본 루트 ↗</a> · 횟수는 실패까지 넣은 어림이에요 · 교관 위치는 Warcraft Tavern 포에버 정리</p>'}
/* 제작: 지금 단계 · 남은 횟수 · 남은 만큼의 재료 · 다음 단계 · 등급 알림 */
function pfNowC(c,P,sk,cap){const R=pfRem(P,sk,300);const cur=R.find(x=>x.n&&x.a<=Math.max(sk,1)&&sk<x.b)||R.find(x=>x.n);let h='<div class="scroll2 pfnow">';
  if(!cur)return h+'<div class="k">다 올렸어요</div><h3>'+esc(P.ko)+' 300</h3><div class="wh">이제 포에버 탭에서 캠프 물건·던전 도안을 보세요</div></div>';
  const S=cur.s;const stop=sk<cap&&cap<cur.b?cap:cur.b;const n=Math.max(1,Math.ceil(S[3]*(stop-Math.max(sk,cur.a))/(cur.b-cur.a)));const nx=R.find(x=>x.n&&x.a>=cur.b&&x.i>cur.i);
  h+='<div class="k">지금 만들 것 · 숙련 '+cur.a+'–'+cur.b+(S[6]?' · '+esc(pfLearn(S[6])):'')+'</div><h3>'+pMade(S[2])+'</h3><div class="wh">'+(sk>cur.a?'남은 '+n+'번 · ':''+n+'번 · ')+(stop<cur.b?stop+'까지(등급 상한)':cur.b+'까지')+(S[5]?' · '+esc(S[5]):'')+'</div>';
  h+='<div class="pfmn"><span class="pml">'+n+'번에</span>'+pfMats(S[4]).map(([nm,q])=>{const t=q*n,hv=pfHave(c,nm);return '<span class="pmat'+(hv>=t?' have':'')+'">'+(picoOf(nm)?'<span class="pic xs" style="background-image:url('+ICO(picoOf(nm))+')"></span>':'')+esc(nm)+'<em>×'+t+'</em>'+(hv?'<b class="hv">가진 것 '+hv+'</b>':'')+'</span>'}).join('')+'</div>';
  /* 등급 상한에 가까우면 다음 등급 배우러 가기 */
  if(cap<300&&sk>=cap-25){const r=PF_CAP.indexOf(cap)+2;const rq=PF_REQ[r-1];const bk=pfBook(P,r);const tr=bk?null:pfTr(c,P,r)[0];const lvOk=c.lv>=rq[0];
    h+='<div class="pfup'+(sk>=cap?' hit':'')+'"><b>'+(sk>=cap?cap+'에서 멈춰요 — ':'')+esc(PROF_RANK[r-1][0])+' 등급 배우기</b><small>'+(lvOk?'레벨 '+rq[0]+' · 숙련 '+rq[1]+'부터':'레벨 '+rq[0]+'부터 (지금 '+c.lv+')')+' · '+(bk?esc(bk[4])+' — '+esc(bk[1])+' ('+esc(bk[2])+(bk[5]?' '+esc(bk[5]):'')+')':tr?esc(tr[0])+' ('+esc(tr[1])+(tr[4]?' '+esc(tr[4]):'')+')':'교관')+'</small></div>'}
  if(nx)h+='<div class="pfnx">다음 · <b>'+esc(nx.s[2].replace(/\s*\(.*$/,''))+'</b> '+nx.a+'–'+nx.b+' · '+nx.n+'번'+(nx.s[6]&&nx.s[6][0]==='i'?' · <em>도안 필요</em>':'')+'</div>';
  return h+'</div>'}
/* 채집: 지금 캘 것 · 갈 곳 · 다음에 열리는 것 */
function pfNowG(c,P,sk,cap){const G=P.gather||[];let i=G.length-1;while(i>0&&+G[i][0]>sk)i--;const g=G[i],nx=G[i+1];
  let h='<div class="scroll2 pfnow"><div class="k">지금 '+(P.id==='fish'?'낚시할 곳':P.id==='skin'?'벗길 몹':'캘 것')+' · 숙련 '+g[0]+'부터</div><h3>'+esc(g[1])+'</h3><div class="wh">'+esc(g[2])+'</div>';
  if(cap<300&&sk>=cap-25){const r=PF_CAP.indexOf(cap)+2;const rq=PF_REQ[r-1];const bk=pfBook(P,r);const tr=bk?null:pfTr(c,P,r)[0];
    h+='<div class="pfup'+(sk>=cap?' hit':'')+'"><b>'+(sk>=cap?cap+'에서 멈춰요 — ':'')+esc(PROF_RANK[r-1][0])+' 등급 배우기</b><small>레벨 '+rq[0]+' · 숙련 '+rq[1]+'부터 · '+(bk?esc(bk[4])+' — '+esc(bk[1])+' ('+esc(bk[2])+')':tr?esc(tr[0])+' ('+esc(tr[1])+')':'교관')+'</small></div>'}
  if(nx)h+='<div class="pfnx">숙련 '+nx[0]+'부터 · <b>'+esc(nx[1])+'</b> · '+esc(nx[2])+'</div>';
  return h+'</div>'}
/* 단계 탭: 끝낸 단계는 접고, 지금 단계부터 */
function pfStepsH(c,P,sk,cap){let h='';
  if(P.steps){const R=pfRem(P,sk,300);const done=R.filter(x=>!x.n);const row=x=>{const S=x.s;const now=x.n&&x.a<=Math.max(sk,1)&&sk<x.b;
      return '<div class="pr2 pfr'+(now?' now':'')+(x.n?'':' done')+'"><span class="pl">'+x.a+'<i>–</i>'+x.b+'</span><span class="m"><span class="l1 pmk">'+pMade(S[2])+'<span class="cnt">'+(x.n&&x.n<S[3]?'남은 '+x.n+' / ':'')+S[3]+'번</span>'+(S[6]&&S[6][0]==='i'?'<span class="nt">도안</span>':'')+(S[5]?'<span class="nt">'+esc(S[5])+'</span>':'')+'</span><span class="pmats"><span class="pml">1번에</span>'+pMats(S[4])+'</span></span></div>'};
    if(done.length)h+='<details class="pfdone"><summary>끝낸 단계 '+done.length+'개<i>⌄</i></summary>'+done.map(row).join('')+'</details>';
    const L=R.filter(x=>x.n);h+=L.slice(0,4).map(row).join('');if(L.length>4)h+='<details class="pfdone pflater"><summary>그 뒤 단계 '+(L.length-4)+'개 · '+L[4].a+'–300<i>⌄</i></summary>'+L.slice(4).map(row).join('')+'</details>'}
  if(P.gather)h+=P.gather.map((g,i,GA)=>'<div class="pr2 pfr'+(+g[0]<=sk&&!(GA[i+1]&&+GA[i+1][0]<=sk)?' now':'')+'"><span class="pl">'+g[0]+'</span><span class="m"><span class="l1"><b>'+esc(g[1])+'</b></span><span class="rg">'+esc(g[2])+'</span></span></div>').join('');
  if(P.tips)h+='<div class="pftip">'+P.tips.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>';
  return h}
/* 장보기 탭: 목표(다음 등급 / 225 / 300)까지 모자란 재료 — 상인 · 모으기 · 다른 전문기술 · 직접 만드는 중간 재료 */
function pfShopH(c,P,sk,cap,sh){const tg=ui.pft==='300'?300:ui.pft==='225'?Math.max(225,sk):cap;
  let h='<div class="flt2 pft">'+[['rank','다음 등급 '+cap],['225','225까지'],['300','300까지']].filter((x,i,A)=>!(x[0]==='225'&&(cap>=225||sk>=225))).map(x=>'<button class="'+((ui.pft||'rank')===x[0]?'on':'')+'" data-a="pft" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>';
  if(!sh.n)return h+'<p class="note">이 구간은 다 올렸어요.</p>';
  const G={v:[],g:[],x:[]};[...sh.need].sort((a,b)=>b[1]-a[1]).forEach(([nm,q])=>{const s=pfSrc(nm,P);G[s[0]].push([nm,Math.ceil(q),s[1]])});
  /* 💰 경매장 시세가 있으면 줄마다 개당 값과 모자란 만큼 사는 값(어림), 위에 합계 — 상인 재료는 상인 값이라 빼고 셈 */
  const AHP=ahPick(c);let ahTot=0,ahNo=0,ahShort=0,ahN=0;
  const row=([nm,q,src],gk)=>{const hv=pfHave(c,nm);const left=Math.max(0,q-hv);const buy=c.bag?left:q;const id=gk!=='v'&&AHP?pfId(nm):0;const A=id?ahGet(c,id):null;const C=A&&!A.none&&buy>0?ahCost(A,buy):null;
    if(C){ahTot+=C.cost;ahN++;if(C.short)ahShort++}else if(A&&A.none&&buy>0)ahNo++;
    return '<div class="pfi'+(c.bag&&!left?' ok':'')+'">'+(picoOf(nm)?'<span class="pic sm" style="background-image:url('+ICO(picoOf(nm))+')"></span>':'<span class="pic sm"></span>')+'<span class="m"><b>'+esc(nm)+'</b><small>'+esc(src)+(A&&!A.none?' · 경매장 개당 '+ahG(A.u):A&&A.none?' · 경매장에 매물 없음':'')+'</small></span><span class="q"><b>'+q.toLocaleString()+'</b>'+(c.bag?'<small>'+(left?'더 '+left.toLocaleString():'다 있어요')+'</small>':'')+(C?'<small class="ahc">약 '+ahG(C.cost)+(C.short?' · '+C.got.toLocaleString()+'개만 있어요':'')+'</small>':'')+'</span></div>'};
  const RV=G.v.map(r=>row(r,'v')).join(''),RG=G.g.map(r=>row(r,'g')).join(''),RX=G.x.map(r=>row(r,'x')).join('');
  h+='<p class="pfsum">'+sk+' → '+tg+' · 만들기 <b>'+sh.n.toLocaleString()+'</b>번 · 재료 '+sh.need.size+'가지'+(c.bag?' · 가방·은행과 비교':'')+'</p>';
  if(AHP&&(ahN||ahNo))h+='<div class="ahsum"><b>'+(c.bag?'모자란 재료':'재료')+'를 경매장에서 사면 약 '+ahG(ahTot)+'</b><small>'+[ahNo?'매물 없는 것 '+ahNo+'가지':'',ahShort?'매물이 모자란 것 '+ahShort+'가지':'',G.v.length?'상인 재료 '+G.v.length+'가지는 빼고':''].filter(Boolean).join(' · ')+'</small></div>';
  h+=ahNote(c);
  if(G.v.length){const types=[...new Set(G.v.map(r=>r[2]))];h+='<h4 class="pfg">상인에게 사요</h4>'+RV
    +'<div class="pfwh">'+types.map(t=>{const L=((typeof D_PTR!=='undefined'&&D_PTR.sv)||{})[t]||[];return '<p><b>'+esc(t)+'</b> '+(t==='여관'?'<small>여관 주인·음식 상인</small>':L.slice(0,3).map(r=>pfNpc(r,'sm')).join(''))+'</p>'}).join('')+'</div>'}
  if(G.g.length)h+='<h4 class="pfg">모으거나 경매장</h4>'+RG;
  if(G.x.length)h+='<h4 class="pfg">다른 전문기술로 만드는 것</h4>'+RX;
  if(sh.inter.size)h+='<h4 class="pfg">직접 만들어 쓰는 것 <small>원재료는 위에 넣었어요</small></h4><div class="pfin">'+[...sh.inter].map(([nm,o])=>'<p>'+(picoOf(nm)?'<span class="pic xs" style="background-image:url('+ICO(picoOf(nm))+')"></span>':'')+'<b>'+esc(nm)+'</b> '+Math.ceil(o.need)+'개 <small>'+(o.made?'단계에서 '+o.made+'개'+(o.ex>0?' + '+Math.ceil(o.ex)+'개 더 만들기':''):'만들어 쓰기')+'</small></p>').join('')+'</div>';
  const txt=P.ko+' '+sk+'→'+tg+' 장보기: '+[...G.v,...G.g,...G.x].map(r=>r[0]+' '+r[1]).join(', ');
  return h+'<div class="pfcp"><button class="btn sm ghost" data-a="pfcopy" data-k="'+esc(txt)+'">목록 복사</button></div>'}
/* 배우는 곳 탭: 등급마다 레벨·숙련 조건과 교관(책·퀘스트) · 도안이 필요한 단계 */
function pfLearnH(c,P,sk,cap){let h='';
  PROF_RANK.forEach((r,i)=>{const rank=i+1;const rq=PF_REQ[i];const bk=pfBook(P,rank);const T=bk?[]:pfTr(c,P,rank);const st=sk>=+r[2]?'done':cap===+r[2]||(i===0&&!sk)?'on':'';
    h+='<div class="pfrk '+st+'"><div class="pfrh"><b>'+r[0]+'</b><span>'+r[1]+'–'+r[2]+'</span><small>레벨 '+rq[0]+(rq[1]?' · 숙련 '+rq[1]+'부터':'')+(c.lv<rq[0]?' · <em>지금 '+c.lv+'</em>':'')+'</small></div>'
     +(bk?'<p class="pfbk">'+esc(bk[4])+'</p>'+pfNpc([bk[1],bk[2],bk[3],0,bk[5]]):'')+(T.length?'<div class="pfnps">'+T.slice(0,ui.pfall?99:4).map(t=>pfNpc(t)).join('')+'</div>'+(T.length>4&&!ui.pfall?'<button class="lnk" data-a="pfall">교관 '+T.length+'명 다 보기</button>':''):bk?'':'<p class="note">이 등급 교관 자료가 없어요</p>')+'</div>'});
  if(P.k==='g')h+='<p class="note">채집 기술은 시작 지역 밖 교관이면 모든 등급을 가르쳐요.</p>';
  const IT=(P.steps||[]).filter(s=>s[6]&&s[6][0]==='i');
  if(IT.length){const D=pfDgRcp(P);h+='<h4 class="pfg">도안이 필요한 단계</h4>'+IT.map(s=>{const d=D.find(x=>pfBare(x.nm)===s[2]);return '<div class="pfi"><span class="m"><b>'+esc(s[2])+'</b><small>숙련 '+s[0]+'–'+s[1]+(s[6].length>1?' · 배우는 숙련 '+s[6].slice(1):'')+'</small></span><span class="q"><small>'+(d?'<button class="lnk" data-a="dgo" data-k="'+d.slug+'">'+esc(d.dg)+'</button> '+esc(d.boss)+(d.p!=null?' '+d.p+'%':''):'경매장·상인·드랍')+'</small></span></div>'}).join('')}
  return h}
/* 포에버 탭: 캠프 물건 · 납품 호의 제작법 · 던전 보스 도안 · 이 루트의 포에버 신규 */
function pfFv(c,P){const sk=pfSk(c,P).v||0;let h='',n=0;const DGN=s=>{const d=DG&&DG[s];return d?d.ko:s};
  const CP=(typeof D_CAMP!=='undefined'&&D_CAMP.profs||[]).find(p=>p.p===P.ko);
  if(CP){n+=CP.t.length;h+='<h4 class="pfg">캠프 물건 <small>모닥불 옆에 놓으면 1시간 버프'+(CP.ov?' · 같이 안 걸리는 버프: '+esc(CP.ov):'')+'</small></h4>'+CP.t.map(t=>'<div class="pfi'+(sk>=t.sk?' ok':'')+'"><span class="pfl2">'+t.sk+'</span><span class="m"><b>'+esc(t.nm)+'</b><small>'+esc(t.fx)+' · '+(t.drop?'도면 <button class="lnk" data-a="dgo" data-k="'+t.drop[0]+'">'+esc(DGN(t.drop[0]))+'</button> '+esc(t.drop[1])+' 약 '+t.drop[2]+'%':'교관·퀘스트')+'</small><small>재료 '+esc(t.mat.filter(m=>m[2]>0).map(m=>m[1]+' '+m[2]).join(' · '))+'</small></span><span class="q"><small>'+(sk>=t.sk?'만들 수 있어요':'앞으로 '+(t.sk-sk))+'</small></span></div>').join('')}
  const DL=(typeof D_DLV!=='undefined'&&D_DLV.rows||[]).filter(r=>r[4]===P.ko);
  const DLR=r=>'<div class="pfi'+((c.fav||0)>=r[3]?' ok':'')+'"><span class="pfl2">'+(r[5]||'')+'</span><span class="m"><b>'+esc(r[2])+'</b><small>'+[r[6]||'',r[5]?'숙련 '+r[5]:''].filter(Boolean).join(' · ')+'</small></span><span class="q"><b>'+r[3].toLocaleString()+'</b><small>호의</small></span></div>';
  if(DL.length){n+=DL.length;const L=DL.slice().sort((a,b)=>Math.abs((a[5]||0)-sk)-Math.abs((b[5]||0)-sk)||a[3]-b[3]);/* 내 숙련도에 가까운 것부터 5개, 나머지는 접어 둠 */
    h+='<h4 class="pfg">납품 호의로 사는 제작법 <small>가진 호의 '+(c.fav||0).toLocaleString()+' · 내 숙련에 가까운 것부터</small></h4>'+L.slice(0,5).map(DLR).join('')+(L.length>5?'<details class="pfdone"><summary>제작법 '+(L.length-5)+'개 더<i>⌄</i></summary>'+L.slice(5).map(DLR).join('')+'</details>':'')}
  const DR=pfDgRcp(P);if(DR.length){n+=DR.length;h+='<h4 class="pfg">던전 보스 도안</h4>'+DR.slice().sort((a,b)=>(b.p||0)-(a.p||0)).map(d=>'<div class="pfi"><span class="m"><b>'+esc(d.nm)+'</b><small><button class="lnk" data-a="dgo" data-k="'+d.slug+'">'+esc(d.dg)+'</button> · '+esc(d.boss)+'</small></span><span class="q"><small>'+(d.p!=null?d.p+'%':'확률 기록 없음')+'</small></span></div>').join('')}
  /* 유산: 이 전문기술 도전(계정 — 앱의 모든 캐릭터 숙련으로 자동 ✓) · 전문 기술 나무에서 이 기술에 도움 되는 특전 */
  const LG=typeof D_LEG!=='undefined'?D_LEG:null;if(LG&&LG.ch){const CH=LG.ch.filter(x=>x.g==='prof'&&x.prof===P.ko);const TR=(LG.tree||[]).find(t=>t.t==='전문 기술');
    const want=P.id==='cook'?['초과 근무','수석요리사','물물교환']:P.id==='fish'?['초과 근무','미끼의 대가']:P.k==='g'?['초과 근무','풍족한 수확']:['초과 근무','물물교환','성과 보너스'];const TN=LG.tierNeed||[0,5,10];
    if(CH.length||TR){n+=CH.length;h+='<h4 class="pfg">유산 <small>계정 전체 · 도전마다 1점</small></h4>'+CH.map(x=>{const d=legDone(c,x);return '<div class="pfi'+(d?' ok':'')+'"><span class="pfl2">'+x.sk+'</span><span class="m"><b>'+esc(x.ko)+'</b><small>'+esc(x.d)+'</small></span><span class="q"><small>'+(d?'했어요':'앞으로 '+Math.max(0,x.sk-sk))+'</small></span></div>'}).join('')
      +(TR?'<div class="pfin">'+TR.n.filter(x=>want.includes(x[0])).map(x=>'<p><b>'+esc(x[0])+'</b> '+x[2]+'랭크 <small>'+esc(x[3])+(x[1]?' · 나무에 '+TN[x[1]]+'점 넣은 뒤':'')+'</small></p>').join('')+'</div>':'')}}
  const NW=(P.steps||[]).filter(s=>/포에버/.test(s[5]||''));if(NW.length)h+='<h4 class="pfg">이 루트에 나오는 포에버 새것</h4><div class="pfin">'+NW.map(s=>'<p><b>'+esc(s[2])+'</b> <small>'+s[0]+'–'+s[1]+' · '+esc(s[5])+'</small></p>').join('')+'</div>';
  if(!h)h='<p class="note">이 전문기술의 포에버 자료가 아직 없어요.</p>';
  return {h,n}}

/* ===================== 캐릭터 관리 시트 ===================== */
/* ===== 🧩 게임에서 불러오기 (애드온 코드 붙여넣기) ===== */
/* 애드온 코드: WFH1(퀘스트만) / WFH2(+ 진행도 · 장비 · 전문기술 · 특성 · 경험치) 둘 다 읽어요 */
const GSTAT={STRENGTH:'str',AGILITY:'agi',STAMINA:'sta',INTELLECT:'int',SPIRIT:'spi',ATTACK_POWER:'ap',RANGED_ATTACK_POWER:'ap',SPELL_POWER:'sp',SPELL_DAMAGE_DONE:'sp',SPELL_HEALING_DONE:'heal',MANA_REGENERATION:'mp5',POWER_REGEN0:'mp5',DEFENSE_SKILL_RATING:'def',BLOCK_VALUE:'block',DAMAGE_PER_SECOND:'dps'};
const INV_SLOT={1:'head',2:'neck',3:'shoulder',15:'back',5:'chest',9:'wrist',10:'hands',6:'waist',7:'legs',8:'feet',11:'ring1',12:'ring2',13:'trink1',14:'trink2',16:'main',17:'off',18:'ranged'};
/* 애드온 무기 숙련 이름 → 무기 종류 번호 (한글·영어, 띄어쓰기 없이 와요) */
function wskCs(n){n=String(n||'');const two=/양손|Two-?Handed/i.test(n);const R=[[/석궁|Crossbow/i,18],[/마법봉|Wand/i,19],[/투척|Thrown/i,16],[/단검|Dagger/i,15],[/장착|Fist/i,13],[/지팡이|Stav|Staff/i,10],[/장창|Polearm/i,6],[/총|Gun/i,3],[/활|Bow/i,2],[/도끼|Axe/i,two?1:0],[/둔기|Mace/i,two?5:4],[/검|Sword/i,two?8:7]];
  for(const [r,v] of R)if(r.test(n))return v;return null}
function impParse(txt){/* 코드를 두 번 붙여 넣었으면 마지막 코드만 — 예전엔 머리는 앞 코드, 칸은 뒤 코드로 섞였음 */const all=[...(txt||'').matchAll(/WFH([12]);/g)];const m=all[all.length-1];if(!m)return null;const ver=+m[1];
  /* 서버 이름에 띄어쓰기가 있을 수 있어서(예: CAMWOW KR 서버 1 PvE) 칸(;)으로 먼저 나누고, 숫자 부분만 공백·줄바꿈을 지움 */
  const f=txt.slice(m.index).split(';').map(x=>x.trim());if(f.length<9)return null;if(!f[1]&&!(+f[4]>0))return null;/* 이름·레벨이 다 빈 건 깨진 코드 */
  const sec={};let lastK='';f.slice(7).forEach(x=>{const y=x.replace(/\s+/g,'');const k=y.match(/^([A-Z]):/);if(!k)return;lastK=k[1];let v=y.slice(2);if('DLEKBTXSGU'.includes(k[1]))v=v.replace(/[^0-9a-zA-Z.*:,~\-].*$/,'');sec[k[1]]=v});
  const d=[];let cur=0;(sec.D||'').split('.').filter(Boolean).forEach(x=>{if(x[0]==='~'){const n=parseInt(x.slice(1),36)||0;for(let k=0;k<n;k++){cur+=1;d.push(cur)}return}const v=parseInt(x,36);if(!isNaN(v)){cur+=v;d.push(cur)}});
  const l=(sec.L||'').split('.').filter(Boolean).map(x=>{const [a,ob]=x.split(':');const id=parseInt(a.replace('*',''),36);
    return {id,done:a.endsWith('*'),obj:ob?ob.split(',').map(o=>o.split('-').map(Number)).filter(o=>o.length===2&&!isNaN(o[1])):[]}}).filter(x=>!isNaN(x.id));
  const eq=(sec.E||'').split('.').filter(Boolean).map(x=>{const [sl,id]=x.split('-');return [INV_SLOT[+sl],parseInt(id,36)]}).filter(x=>x[0]&&x[1]>0);
  const pf=(sec.P||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return [a[0],+a[1]||0,+a[2]||0]}).filter(x=>x[0]);
  /* v3.5: 게임이 읽은 착용 장비 능력치(값×10) · 무작위 옵션 이름(띄어쓰기는 _) */
  const eqv=sec.V==null?null:{};(sec.V||'').split('.').filter(Boolean).forEach(x=>{const [sl,id,nm,ss]=x.split('~');const s=INV_SLOT[+sl];const n=parseInt(id,36);if(!s||!(n>0))return;const st={};(ss||'').split(',').forEach(p=>{const [k,v]=p.split(':');const m=GSTAT[k];if(m&&+v)st[m]=+((st[m]||0)+ +v/10).toFixed(2)});eqv[s]={id:n,nm:(nm||'').replace(/_/g,' '),st}});
  const tl=sec.T?sec.T.split('-').map(Number).filter(x=>!isNaN(x)):[];
  const tuP=t=>(t||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return {t:+a[0],r:+a[1],c:+a[2],k:+a[3],ic:a[4]&&a[4]!=='0'?parseInt(a[4],36):0}}).filter(x=>x.t>0&&x.r>0&&x.k>0);const tu=tuP(sec.U);
  /* v4.1: 이중 특성 — Z = 게임에서 지금 쓰는 특성 번호~다른 특성 트리별 점수(-)~다른 특성 하나하나(.) */
  const zz=(sec.Z||'').split('~');const z=sec.Z&&zz.length>=3?{act:+zz[0]||1,tl:zz[1].split('-').map(Number).filter(x=>!isNaN(x)),tu:tuP(zz[2])}:null;
  const xp=sec.X?sec.X.split('-').map(Number):null;
  const items=t=>{const o={};(t||'').split('.').filter(Boolean).forEach(x=>{const [a,b]=x.split('-');const id=parseInt(a,36);if(id>0)o[id]=(o[id]||0)+(+b||1)});return o};
  const S=sec.S?sec.S.split('-').map(Number):null;
  const rp=(sec.R||'').split('.').filter(Boolean).map(x=>{/* 세력-단계-평판-이름 · 평판이 음수면(적대적인 세력: 붉은해적단 -24500, 나무구렁 요새 -3000) 「87-1--24500-…」 — 예전엔 「-」로 나눠 평판 0 · 이름 「24500-붉은해적단」으로 읽었음 */const m=/^(\d+)-(\d+)-(-?\d+)-(.*)$/.exec(x);if(m)return {id:+m[1],st:+m[2],val:+m[3],nm:m[4].replace(/_/g,' ').replace(/\s{2,}/g,' ')};const a=x.split('-');return {id:+a[0]||0,st:+a[1]||0,val:+a[2]||0,nm:(a.slice(3).join('-')||'').replace(/_/g,' ')}}).filter(r=>r.nm&&r.st);
  const ws=(sec.W||'').split(',').filter(Boolean).map(x=>{const a=x.split(':');return [wskCs(a[0]),+a[1]||0,+a[2]||0,a[0]]}).filter(x=>x[0]!=null);
  const al=(sec.A||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return {name:a[0],cls:(a[1]||'').toLowerCase(),lv:+a[2]||1,race:(a[3]||'').toLowerCase()}}).filter(a=>a.name&&CINFO[a.cls]);
  /* v3.4: 게임이 알려 준 퀘스트 위치(Q) · 동굴 입구(N) · 받은/반납한 자리(O) · 지도 번호=이름(M). 좌표는 천분율(412 = 41.2%) */
  const MN={};(sec.M||'').split('^').filter(Boolean).forEach(x=>{const i=x.indexOf('=');if(i>0)MN[x.slice(0,i)]=x.slice(i+1).replace(/_/g,' ')});
  const gp=t=>{const a=(t||'').split(',');if(a.length<3||!MN[a[0]])return null;const x=+a[1]/10,y=+a[2]/10;return x>0&&x<100&&y>0&&y<100?[zn(MN[a[0]]),+x.toFixed(1),+y.toFixed(1)]:null};
  const gq=(sec.Q||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');return {id:parseInt(a[0],36),ph:a[1]==='t'?'t':'o',o:gp(a[2]),w:gp(a[3]),t:(a[4]||'').replace(/_/g,' ').replace(/\uFFFD+$/,'').trim()/* 애드온이 60바이트에서 한글을 잘라 끝에 깨진 글자(�)가 옴 */}}).filter(x=>x.id>0&&(x.o||x.w));
  const ent=(sec.N||'').split('.').filter(Boolean).map(e=>{const i=e.indexOf('-');if(i<0)return null;const p=gp(e.slice(0,i));const c=+(e.slice(0,i).split(',')[3])||1;return p?{z:p[0],x:p[1],y:p[2],c,n:e.slice(i+1).replace(/_/g,' ')}:null}).filter(Boolean);
  const obs=(sec.O||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');const id=parseInt(a[0],36);const p=gp(a[2]);return id>0&&p&&(a[1]==='g'||a[1]==='r')?{id,k:a[1],p}:null}).filter(Boolean);
  /* v3.8: Y = 퀘스트를 받을 수 있었던 레벨(번호36-레벨) · J = 목표 진행도가 오른 자리(번호36-목표순서-지도,x,y-…) */
  const qlv={};(sec.Y||'').split('.').filter(Boolean).forEach(e=>{const a=e.split('-');const id=parseInt(a[0],36),lv=+a[1];if(id>0&&lv>0&&lv<=60)qlv[id]=Math.min(qlv[id]||99,lv)});
  const qop=(sec.J||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');const id=parseInt(a[0],36),j=+a[1];const pts=a.slice(2).map(gp).filter(Boolean);return id>0&&j>0&&pts.length?{id,j,pts}:null}).filter(Boolean);
  /* 애드온 v3.7~3.8.0이 접속 종료 순간에 저장한 코드: 게임이 경험치·장비·가방·돈을 이미 비운 상태 → 빈 칸으로 앱 기록을 지우지 않음 */
  const thin=sec.X!=null&&!(xp&&xp[1]>0)&&!eq.length;
  return {ver:sec.S||sec.B||sec.R?3:ver,name:f[1],realm:f[2],cls:(f[3]||'').toLowerCase(),lv:+f[4]||0,race:(f[5]||'').toLowerCase(),fac:f[6],done:d,log:l,eq,eqv,pf,tl,tu,z,xp:xp&&xp.length>=2&&xp[1]>0?{cur:xp[0],max:xp[1],rest:xp[2]||0}:null,
    sess:S&&S.length>=4?sessFix({xp:S[0],secs:S[1],hx:S[2],hs:S[3]}):null,gold:sec.G&&!(thin&&+sec.G===0)?+sec.G:null,bag:sec.B!=null&&!(thin&&!sec.B)?items(sec.B):null,bank:sec.K?items(sec.K):null,rep:rp,alts:al,wsk:sec.W!=null&&!(thin&&!ws.length)?ws:null,thin,tuSeen:sec.U!=null,/* 복사하다 잘린 코드: WFH2는 v2부터 경험치 칸(X)까지는 늘 있어서 마지막 칸이 D·L·E·P·T·U면 잘림. 특성 칸(U, v3.3~)이 있으면 마지막 칸은 F(v3.3)·M(v3.4)·V(v3.5~3.7)·J(v3.8~) 중 하나, Y(v3.8)가 있으면 J까지 */cut:ver===2&&('DLEPTU'.includes(lastK)||(sec.U!=null&&!'FMVJ'.includes(lastK))||(sec.Y!=null&&sec.J==null)||/* v4.1부터 Z가 늘 있고 마지막은 J */(sec.Z!=null&&sec.J==null)),taxi:sec.F!=null?sec.F.split('^').filter(Boolean):null,gq,ent,obs,qlv,qop}}
/* 특성 칸 순서 → 앱 특성 (드루이드는 야성이 둘이라 지금 고른 쪽 유지) */
/* 게임 특성(트리-줄-칸-랭크-아이콘) → 앱 특성 번호. 줄·칸이 같은 칸, 없으면 같은 트리에서 아이콘이 같은 칸 */
function impTal(cls,tu){const C=D_CLS[cls];if(!C||!tu||!tu.length)return null;const T=Object.entries(C.talents);const M={};let miss=0;
  tu.forEach(x=>{const tree=C.trees[x.t-1];let e=T.find(([k,v])=>v[1]===tree&&v[5]===x.r&&v[6]===x.c);if(!e&&x.ic)e=T.find(([k,v])=>v[1]===tree&&String(v[3])===String(x.ic));if(!e){miss++;return}M[e[0]]=Math.min(e[1][2],x.k)});
  return {r:M,miss,n:Object.values(M).reduce((a,b)=>a+b,0)}}
function impSpec(c,P){if(!P.tl||!P.tl.length)return null;const tot=P.tl.reduce((a,b)=>a+b,0);if(tot<10)return null;const i=P.tl.indexOf(Math.max(...P.tl));const C=D_CLS[c.cls];if(!C)return null;
  if(c.cls==='druid'){if(i===1)return /^feral/.test(c.spec)?c.spec:'feral-cat';return [C.specs[0].id,null,C.specs[3]&&C.specs[3].id][i]||null}
  return C.specs[i]?C.specs[i].id:null}
function impPreview(c){const P=ui.imp;if(!P)return ui.impraw?'<p class="note warn">코드를 못 읽었어요. 게임 창의 글자를 처음부터 끝까지 다 복사했는지 봐 주세요 (WFH1; 또는 WFH2; 로 시작해요).</p>':'';
  const known=P.done.filter(id=>QDB&&QDB.has(id)).length;const ld=P.log.filter(x=>x.done).length;const nObj=P.log.reduce((n,x)=>n+x.obj.length,0);
  const eqK=P.eq.filter(([s,id])=>IT.has(id)).length;const same=!P.cls||P.cls===c.cls;const sp=same?impSpec(c,P):null;const spN=sp&&(D_CLS[c.cls].specs.find(x=>x.id===sp)||{}).name;
  if(ui.impEq==null)ui.impEq=true;if(ui.impSp==null)ui.impSp=true;
  return '<div class="impok"><b>'+esc(P.name)+'</b> · '+(CINFO[P.cls]?CINFO[P.cls][0]:esc(P.cls))+' '+P.lv+'레벨'+(P.realm?' · '+esc(P.realm):'')+(P.ver===1?' <span class="tag sm">옛 애드온</span>':'')
   +'<ul><li>끝낸 퀘스트 <b>'+P.done.length+'개</b>'+(QDB?' (앱 자료에 있는 것 '+known+'개)':'')+'</li><li>지금 퀘스트 목록 <b>'+P.log.length+'개</b>'+(ld?' · 다 해서 반납만 남은 것 '+ld+'개':'')+(nObj?' · 목표 진행도 '+nObj+'개':'')+'</li>'
   +(P.lv&&P.lv!==c.lv?'<li>레벨을 <b>'+c.lv+' → '+P.lv+'</b>'+(/[036]$/.test(String(P.lv))?'으로':'로')+' 맞춰요</li>':'')
   +(P.xp?'<li>경험치 <b>'+Math.round(P.xp.cur/P.xp.max*100)+'%</b>'+(P.xp.rest?' · 휴식 '+Math.round(P.xp.rest/P.xp.max*100)+'%':'')+'</li>':'')
   +(P.pf.length?'<li>전문기술 '+P.pf.map(p=>'<b>'+esc(p[0])+'</b> '+p[1]+'/'+p[2]).join(' · ')+'</li>':'')
   +(P.sess&&P.sess.hs>=600?'<li>사냥 기록 · 시간당 약 <b>'+Math.round(P.sess.hx/P.sess.hs*3600).toLocaleString()+'</b> 경험치</li>':'')
   +(P.gold!=null?'<li>골드 '+goldTxt(P.gold)+'</li>':'')
   +(P.bag?'<li>가방 '+Object.keys(P.bag).length+'종'+(P.bank?' · 은행 '+Object.keys(P.bank).length+'종':' · 은행은 게임에서 한 번 열어야 담겨요')+'</li>':'')
   +(P.rep.length?'<li>평판 '+P.rep.length+'개</li>':'')
   +(P.gq&&(P.gq.length||P.ent.length||P.obs.length)?'<li>게임이 알려 준 퀘스트 위치 <b>'+P.gq.length+'개</b>'+(P.ent.length?' · 동굴·광산 입구 <b>'+P.ent.length+'곳</b>':'')+(P.obs.length?' · 받은·반납한 자리 '+P.obs.length+'개':'')+'</li>':'')+'</ul>'
   +(P.alts.length?'<label class="impck"><input type="checkbox" data-c="impAlt"'+(ui.impAlt!==false?' checked':'')+'> 부캐 '+P.alts.length+'명도 앱에 넣기 <small>'+P.alts.map(a=>esc(a.name)+' '+a.lv).join(' · ')+' · 이미 있으면 레벨만 맞춰요</small></label>':'')
   +(P.eq.length?'<label class="impck"><input type="checkbox" data-c="impEq"'+(ui.impEq?' checked':'')+'> 장비 칸을 게임 장비로 바꾸기 <small>'+P.eq.length+'칸'+(eqK<P.eq.length?' · 앱 자료에 없는 '+(P.eq.length-eqK)+'개는 빼요':'')+'</small></label>':'')
   +(sp?'<label class="impck"><input type="checkbox" data-c="impSp"'+(ui.impSp?' checked':'')+'> 특성을 <b>'+esc(spN||sp)+'</b>(으)로 맞추기 <small>특성 '+P.tl.join('/')+(sp===c.spec?' · 지금과 같아요':sp===c.spec2&&(c.lv||1)>=40?' · 둘째 특성이에요 — 둘째 칸에 넣어요':'')+'</small></label>':'')
   +(()=>{if(!same)return '';const T=impTal(c.cls,P.tu);return T&&T.n?'<label class="impck"><input type="checkbox" data-c="impTl"'+(ui.impTl!==false?' checked':'')+'> 찍은 특성 <b>'+T.n+'점</b>을 직업 탭 「내 특성」으로 불러오기'+(T.miss?' <small>앱 자료와 안 맞는 칸 '+T.miss+'개는 빼요</small>':'')+'</label>':(P.tl.length&&!P.tu.length&&!P.tuSeen?'<p class="note">애드온을 v3.3으로 바꾸면 찍은 특성 하나하나도 불러와요.</p>':'')})()
   +(P.cls&&P.cls!==c.cls?'<p class="warn">⚠ 지금 캐릭터('+CINFO[c.cls][0]+')와 직업이 달라요. 맞는 캐릭터를 골랐는지 확인해 주세요.</p>':'')+(P.fac==='Horde'||HORDE_RC.test(P.race)?'<p class="warn">⚠ 호드 캐릭터 코드예요. 이 앱은 얼라이언스 퀘스트·지역 기준이라 끝낸 퀘스트·동선이 맞지 않을 수 있어요.</p>':'')
   +(P.cut?'<p class="warn">⚠ 코드 끝부분이 없어요 — 복사하다 잘린 것 같아요. 애드온 창(<code>/wfh</code>)에서 다시 끝까지 복사해 주세요. 이대로 적용하면 끝낸 퀘스트만 더하고 장비·퀘스트창은 지금 그대로 둬요.</p>':'')+(P.thin?'<p class="note warn">게임을 끝낼 때 저장된 코드라 장비·가방·돈·경험치가 비어 있어요. 그 칸은 지금 앱 기록을 그대로 둬요. 애드온을 새로 받으면(v3.8.1) 다 담겨요.</p>':'')
   +(P.ver===1?'<p class="note">새 애드온(v2)을 쓰면 퀘스트 진행도·장비·전문기술·특성·경험치도 같이 옮겨져요.</p>':'')
   +'<button class="btn full" data-a="impgo">이 캐릭터에 적용하기</button><p class="note">이미 체크한 건 그대로 두고, 끝낸 것만 더해요.</p></div>'}
/* 애드온 코드 적용 (붙여 넣기·PC 파일·자동 맞춤이 같이 씀) */
function impApply(c,P,o){o=o||{};const U={eq:o.eq!=null?o.eq:ui.impEq,sp:o.sp!=null?o.sp:ui.impSp,tl:o.tl!=null?o.tl:ui.impTl,alt:o.alt!=null?o.alt:ui.impAlt};
    if(P.realm)c.realm=P.realm;/* 경매장 시세를 서버에 맞춰 고름(ahPick) */
    c.mq=c.mq||{};c.dq=c.dq||{};let n=0;const dqIds=new Set(DGS.flatMap(d=>d.q.map(q=>+q.id)));P.done.forEach(id=>{if(!c.mq[id]){c.mq[id]=1;n++}if(dqIds.has(id))c.dq[id]=1});
    if(P.cut){c.imported=Object.assign({},c.imported||{},{t:Date.now(),n:P.done.length,v:P.ver});return {n,extra:[]}}/* 잘린 코드: 안내대로 끝낸 퀘스트만 더함 */
    if(!P.cut&&(!P.thin||P.log.length)){c.ql={};c.qp={};P.log.forEach(x=>{c.ql[x.id]=x.done?2:1;if(x.obj.length)c.qp[x.id]=x.obj})}if(P.lv>0&&P.lv<=60)c.lv=P.lv;c.imported={t:Date.now(),n:P.done.length,v:P.ver};if(P.tuSeen&&!P.tu.length&&!P.thin&&P.lv>=10)c.imported.nt=1;
    const extra=[];if(P.eq.length&&U.eq&&!P.cut){const ne={};P.eq.forEach(([sl,id])=>{if(IT.has(id))ne[sl]=id});c.eq=ne;extra.push('장비 '+Object.keys(ne).length+'칸');
      if(P.eqv){c.eqv={};for(const sl in ne){const v=P.eqv[sl];if(v&&v.id===ne[sl]&&varDiff(IT.get(v.id),v.nm,v.st))c.eqv[sl]={id:v.id,nm:v.nm||undefined,st:v.st}}const nv=Object.keys(c.eqv).length;if(nv)extra.push('게임 능력치로 맞춘 장비 '+nv+'칸')}}
    if(!P.cls||P.cls===c.cls){/* 다른 직업 코드면 특성·전문화는 건너뜀(그 직업 트리를 지금 직업 칸으로 바꿔 넣었음) · 이중 특성(40레벨~): 게임에서 지금 쓰는 특성이 둘째 특성이면 둘째 칸(spec2·tal2)에 — 예전엔 첫째 특성을 둘째 것으로 덮었음.
        애드온 v4.1이 보낸 다른 특성(P.z)은 나머지 칸에 */
     const act=impSpec(c,P),oth=P.z?impSpec(c,{tl:P.z.tl}):null;const L2=Math.max(c.lv||1,P.lv||1)>=40;
     const pg2=L2&&act&&act!==c.spec&&((c.spec2&&act===c.spec2)||(oth&&oth===c.spec));
     const Ta=U.tl!==false?impTal(c.cls,P.tu):null,To=U.tl!==false&&P.z?impTal(c.cls,P.z.tu):null;const now=Date.now();
     if(pg2){if(U.sp&&act!==c.spec2){c.spec2=act;extra.push('둘째 특성')}if(Ta&&Ta.n){c.tal2={cls:c.cls,r:Ta.r,src:'game',at:now};ui.tlv='me';extra.push('둘째 특성 '+Ta.n+'점')}if(To&&To.n){c.tal={cls:c.cls,r:To.r,src:'game',at:now};extra.push('첫째 특성 '+To.n+'점')}c.dsAct=2}
     else{if(U.sp&&act&&act!==c.spec){c.spec=act;extra.push('특성')}if(Ta&&Ta.n){c.tal={cls:c.cls,r:Ta.r,src:'game',at:now};ui.tlv='me';extra.push('내 특성 '+Ta.n+'점')}
       if(L2&&oth&&oth!==c.spec){if(U.sp&&c.spec2!==oth){c.spec2=oth;extra.push('둘째 특성')}if(To&&To.n&&c.spec2===oth){c.tal2={cls:c.cls,r:To.r,src:'game',at:now};extra.push('둘째 특성 '+To.n+'점')}}
       if(L2&&c.spec2)c.dsAct=1}}
    if(P.wsk&&P.wsk.length){/* W 칸이 비면(포에버는 숙련을 못 읽음) 알던 숙련을 지우지 않음 */c.wsk={};P.wsk.forEach(w=>{c.wsk[w[0]]=[w[1],w[2]]});extra.push('무기 숙련 '+P.wsk.length+'개')}else if(P.wsk&&!c.wsk)c.wsk={};
    if(P.taxi&&P.taxi.length){c.taxi=P.taxi;extra.push('비행 경로 '+P.taxi.length+'곳')}
    if(P.gq&&P.gq.length){DB.gq=DB.gq||{};P.gq.forEach(x=>{DB.gq[x.id]={ph:x.ph,o:x.o,w:x.w,t:x.t,at:Date.now()}});extra.push('게임 퀘스트 위치 '+P.gq.length+'개')}
    if(P.ent&&P.ent.length){DB.ent=DB.ent||[];P.ent.forEach(e=>{const o=DB.ent.find(y=>y.z===e.z&&y.n===e.n&&Math.hypot(y.x-e.x,y.y-e.y)<4);if(o){o.c=Math.max(o.c||1,e.c)}else DB.ent.push(e)});if(DB.ent.length>400)DB.ent=DB.ent.slice(-400);extra.push('동굴 입구 '+P.ent.length+'곳')}
    if(P.obs&&P.obs.length){DB.gobs=DB.gobs||{};P.obs.forEach(o=>{(DB.gobs[o.id]=DB.gobs[o.id]||{})[o.k]=o.p})}
    if(P.qlv&&Object.keys(P.qlv).length){DB.gql=DB.gql||{};let n=0;for(const id in P.qlv){if(!(DB.gql[id]<=P.qlv[id])){DB.gql[id]=P.qlv[id];n++}}if(n)extra.push('받을 수 있었던 레벨 '+n+'개');gObsApply()}
    if(P.qop&&P.qop.length){DB.gjp=DB.gjp||{};P.qop.forEach(o=>{(DB.gjp[o.id]=DB.gjp[o.id]||{})[o.j]=o.pts.slice(0,3)});extra.push('목표 자리 '+P.qop.length+'개')}
    if(P.pf.length){const ok=new Set(PROFS.map(p=>p.ko));c.profLv={};P.pf.forEach(p=>{if(ok.has(p[0]))c.profLv[p[0]]=[p[1],p[2]]});c.profs=Object.keys(c.profLv);extra.push('전문기술 '+c.profs.length+'개')}
    if(P.xp){c.xp=Object.assign({lv:P.lv,t:Date.now()},P.xp);extra.push('경험치')}
    if(P.sess)c.sess=Object.assign({t:Date.now()},P.sess);if(P.gold!=null)c.gold=P.gold;if(P.bag)c.bag=P.bag;if(P.bank)c.bank=P.bank;if(P.rep.length){c.rep=P.rep;extra.push('평판')}
    if(P.alts.length&&U.alt!==false){let na=0,ua=0,nh=0;P.alts.forEach(a=>{/* 같은 서버 호드 캐릭터는 넣지 않음(이 앱은 얼라이언스 기준) */if(HORDE_RC.test(a.race)){nh++;return}const x=DB.list.find(y=>y.name===a.name);if(x){if(x.lv!==a.lv){x.lv=a.lv;x._t=Date.now();ua++}}else{
      /* 모르는 종족: 지금 캐릭터 종족이 그 직업을 할 수 있으면 그것, 아니면 그 직업이 되는 첫 종족 — 예전엔 늘 지금 종족이라 「인간 주술사」가 생김 */
      const ok=r=>(RACE_CLS[r]||[]).includes(a.cls);const race=RACES.some(r=>r[0]===a.race)?a.race:/sky/i.test(a.race)?'skyborne':ok(c.race)?c.race:(Object.keys(RACE_CLS).find(ok)||c.race);
      DB.list.push({id:newId(),name:a.name,race,cls:a.cls,spec:D_CLS[a.cls].specs[0].id,lv:a.lv,eq:{},fq:{},dq:{},_t:Date.now()});na++}});if(na||ua)extra.push('부캐 '+(na?na+'명 추가':'')+(na&&ua?' · ':'')+(ua?ua+'명 레벨':''));if(nh)extra.push('호드 부캐 '+nh+'명은 뺐어요')}
    
    jlAdd(c,P);
    return {n,extra}}
/* 📂 PC에서 애드온 저장 파일 바로 읽기 (크롬·엣지 PC: 폴더를 한 번 고르면 다음부터 버튼 하나)
   게임은 /reload·접속 종료 때 WTF/Account/계정/서버/캐릭터/SavedVariables/WowfHelper.lua 에 「last」 코드를 저장함 */
const FSA=typeof window.showDirectoryPicker==='function'&&!/Android|iPhone|iPad/i.test(navigator.userAgent);
function idbH(op,val){return new Promise(res=>{try{const r=indexedDB.open(LSK('wfh-fs'),1);r.onupgradeneeded=()=>r.result.createObjectStore('h');
  r.onsuccess=()=>{try{const tx=r.result.transaction('h',op==='get'?'readonly':'readwrite');const st=tx.objectStore('h');const q=op==='get'?st.get('wtf'):op==='del'?st.delete('wtf'):st.put(val,'wtf');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)}catch(e){res(null)}})}
const FS_SKIP=/^(Interface|Data|Cache|Logs|Errors|Screenshots|Fonts|Utils|WebCache|BlizzardBrowser.*|_retail_|_ptr_|_beta_|_xptr_|Textures|Movies|Sounds?)$/i;
function luaStr(t){return t.replace(/\\(\d{1,3}|.)/g,(m,e)=>/^\d/.test(e)?String.fromCharCode(+e):e==='n'?'\n':e==='t'?'\t':e)}
async function fsScan(root){const out=[];let seen=0;
  const walk=async(d,path,depth)=>{if(depth>7||seen>30000)return;for await(const [n,e] of d.entries()){seen++;
      if(e.kind==='directory'){if(!FS_SKIP.test(n))await walk(e,path.concat(n),depth+1)}
      else if(n==='WowfHelper.lua'&&path[path.length-1]==='SavedVariables'&&path.length>=3&&path[path.length-3]!=='Account'){const f=await e.getFile();const t=await f.text();
        const m=t.match(/\["last"\]\s*=\s*"((?:[^"\\]|\\[\s\S])*)"/);if(m){const code=luaStr(m[1]);if(/^WFH[12];/.test(code)){const F=code.split(';');out.push({name:F[1]||path[path.length-2].split('-')[0],realm:F[2]||'',code,t:f.lastModified,fh:e})}}}}};
  await walk(root,[root.name],0);return out.sort((a,b)=>b.t-a.t)}
async function fsLoad(repick,silent){try{let h=repick?null:await idbH('get');
    if(!h){h=await window.showDirectoryPicker({id:'wfh-wtf',mode:'read'});await idbH('put',h)}
    if(h.queryPermission&&(await fsTO(h.queryPermission({mode:'read'}),4000))!=='granted'&&(await h.requestPermission({mode:'read'}))!=='granted'){toast('폴더를 읽게 허락해 주세요');return}
    toast('애드온 파일 찾는 중…');const L=await fsTO(fsScan(h),30000);ui.fsList=L;ui.fsDir=h.name;
    if(!L.length){ui.sheet='imp';ui.fsMsg='「'+h.name+'」 폴더에서 애드온 저장 파일을 못 찾았어요. 내 PC의 와우 설치 폴더(배틀넷 앱 → 와우 → 톱니바퀴 → 「탐색기에서 보기」로 찾을 수 있어요)나 그 안의 WTF 폴더를 골라 주세요. 게임에서 /reload 를 한 번 해야 파일이 생겨요.';rerender(true);return}
    fsAutoSet(true);ui.fsNeed=false;
    const c=me();if(silent){await fsAuto(true);rerender(true);return}const nm=c&&(c.fsName||c.name);const i=Math.max(0,L.findIndex(x=>nm&&x.name===nm));fsPick(i)}
  catch(e){if(e&&e.name==='AbortError')return;if(e&&e.name==='FsTimeout'){ui.fsList=null;ui.fsNeed='stuck';rerender(true);toast('와우 폴더가 응답하지 않아요 · 위 버튼으로 폴더를 다시 골라 주세요');return}toast('파일을 못 읽었어요: '+((e&&e.message)||e))}}
function fsPick(i){const x=(ui.fsList||[])[i];if(!x)return;ui.fsCur=i;ui.fsMsg='';ui.fsPickCode=x.code;ui.fsPickT=x.t;ui.sheet='imp';ui.impraw=x.code;ui.imp=impParse(x.code);if(!QDB)qdbLoad();rerender(true)}
/* 🔄 PC 자동 맞춤: 게임에서 /reload·접속 종료 → 브라우저로 돌아오면 저장 파일이 바뀌었는지 보고 저절로 불러옴 */
const fsAutoOn=()=>{if(QA)return false;try{return localStorage.getItem('wowf_fsauto')!=='0'}catch(e){return true}};
function fsAutoSet(v){if(QA)return;try{localStorage.setItem('wowf_fsauto',v?'1':'0')}catch(e){}}
let fsBusy=false,fsLastChk=0;
/* 저장해 둔 와우 폴더가 응답을 안 할 때가 있음(크롬이 그 폴더를 다시 못 잡으면 queryPermission·entries가 끝나지 않음 — 11/24 사용자 크롬에서 재현).
   그러면 fsBusy가 영영 풀리지 않아 자동 맞춤이 조용히 멈췄음 → 정해진 시간이 넘으면 「멈춤」으로 보고 폴더를 다시 고르게 함 */
const fsTO=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(Object.assign(new Error('폴더가 응답하지 않아요'),{name:'FsTimeout'})),ms))]);
async function fsAuto(force){if(!FSA||!fsAutoOn()||fsBusy||(ui.fsNeed==='stuck'&&!force))return;let c=me();if(!c||!(c.fsName||c.name)||ui.sheet==='imp')return;
  if(!force&&Date.now()-fsLastChk<2500)return;fsLastChk=Date.now();fsBusy=true;
  try{let L=ui.fsList;
    if(!L||!L.length){const h=await idbH('get');if(!h)return;
      const st=h.queryPermission?await fsTO(h.queryPermission({mode:'read'}),4000):'granted';
      if(st!=='granted'){if(!ui.fsNeed){ui.fsNeed=true;rerender(true)}return}
      L=await fsTO(fsScan(h),30000);ui.fsList=L;ui.fsDir=h.name}
    const nm=c.fsName||c.name;const x=L.find(y=>y.name===nm);if(!x||!x.fh)return;
    const f=await fsTO(x.fh.getFile(),4000);if(f.lastModified<=(c.fsT||0))return;
    const t=await fsTO(f.text(),4000);const m=t.match(/\["last"\]\s*=\s*"((?:[^"\\]|\\[\s\S])*)"/);if(!m)return;
    /* 읽는 사이 다른 탭이 저장해 기록이 바뀌었을 수 있어 지금 기록의 같은 캐릭터를 다시 잡음 */c=DB.list.find(y=>y.id===c.id);if(!c)return;
    const code=luaStr(m[1]);x.code=code;x.t=f.lastModified;const P=impParse(code);if(!P||P.name!==nm){c.fsT=f.lastModified;return}
    const snap=JSON.stringify(DB);const lv0=c.lv;
    const r=impApply(c,P,{eq:true,sp:false});c.fsT=f.lastModified;save();rerender(true);
    const got=[];if(c.lv>lv0)got.push(c.lv+'레벨');if(r.n)got.push('끝낸 퀘스트 +'+r.n);if(!P.thin||P.log.length)got.push('퀘스트창 '+P.log.length+'개');
    toastUndo('🎮 게임 파일에서 맞췄어요 · '+got.join(' · '),()=>{const o=JSON.parse(snap);Object.keys(DB).forEach(k=>delete DB[k]);Object.assign(DB,o);save();rerender(true);toast('되돌렸어요')})}
  catch(e){if(e&&e.name==='FsTimeout'){ui.fsList=null;if(ui.fsNeed!=='stuck'){ui.fsNeed='stuck';rerender(true)}}}finally{fsBusy=false}}
function fsNeedBar(){return FSA&&ui.fsNeed==='stuck'&&fsAutoOn()?'<button class="fsneed" data-a="fsload" data-k="reauto">🔄 게임 파일 자동 맞춤이 멈췄어요 — 와우 폴더를 한 번 다시 골라 주세요 <small>World of Warcraft 폴더를 고르면 다음부터 다시 저절로 맞춰요</small></button>':FSA&&ui.fsNeed&&fsAutoOn()?'<button class="fsneed" data-a="fsload" data-k="auto">🔄 게임 파일 자동 맞춤을 다시 켜려면 눌러 주세요 <small>브라우저를 새로 열면 한 번 허락이 필요해요</small></button>':''}
function fsBox(){if(!FSA)return '';const L=ui.fsList||[];let h='<div class="card fsimp"><h3>📂 PC에서 바로 불러오기 <small class="mute">크롬·엣지</small></h3>';
  h+='<p class="note">처음 한 번 <b>내 PC의 와우 설치 폴더</b>(보통 <b>C:\\Program Files (x86)\\World of Warcraft</b> · 다른 곳에 깔았으면 배틀넷 앱 → 와우 → 톱니바퀴 → 「탐색기에서 보기」)를 고르면, 다음부터는 버튼 하나로 불러와요. 계정·서버·캐릭터 폴더는 알아서 찾아요. 고른 폴더는 이 브라우저에만 기억돼요. 복사·붙여 넣기 필요 없어요. 게임에서 <code>/reload</code> 하거나 접속을 끝내면 새 내용이 저장돼요.</p>';
  h+='<div class="bkb"><button class="btn sm" data-a="fsload">📂 '+(L.length?'다시 읽기':'불러오기')+'</button>'+(ui.fsDir?'<button class="btn sm ghost" data-a="fsload" data-k="re">다른 폴더 고르기</button>':'')+'</div>';
  if(ui.fsDir||L.length)h+='<label class="impck"><input type="checkbox" data-c="fsauto"'+(fsAutoOn()?' checked':'')+'> 🔄 게임에서 돌아오면 자동으로 맞추기 <small>/reload·접속 종료 뒤 이 창으로 오면 저절로 불러와요 · 바로 「되돌리기」도 돼요</small></label>';
  if(ui.fsMsg)h+='<p class="note warn">'+esc(ui.fsMsg)+'</p>';
  if(L.length){const x=L[ui.fsCur||0];h+='<p class="note">「'+esc(ui.fsDir||'')+'」에서 <b>'+esc(x.name)+'</b> 파일을 읽었어요 · 게임이 저장한 때 '+new Date(x.t).toLocaleString('ko-KR')+(Date.now()-x.t>3*3600e3?' <b>(오래됐어요 · 게임에서 /reload)</b>':'')+'</p>';
    if(L.length>1)h+='<div class="chips wr">'+L.map((y,i)=>'<button class="chip'+(i===(ui.fsCur||0)?' on':'')+'" data-a="fspick" data-k="'+i+'">'+esc(y.name)+'</button>').join('')+'</div>'}
  return h+'</div>'}
function impSheet(c){let h='<div class="sh"><h2>🧩 게임에서 불러오기</h2><button class="x" data-a="close">✕</button></div>';
  h+='<p class="note">애드온으로 게임 안의 <b>끝낸 퀘스트 · 퀘스트 목록(진행도) · 장비 · 전문기술 · 특성 · 경험치</b>를 한 번에 옮겨요. 인터넷으로 보내는 건 없고, 게임에 뜬 글자를 직접 복사해서 붙여 넣는 방식이에요. PC에서 하는 게 편해요.</p>';
  h+='<ol class="imps"><li><b>애드온 받기</b> <a class="btn sm" href="addon/WowfHelper.zip" download>WowfHelper.zip 받기</a><br><small>압축을 풀어 나온 <b>WowfHelper</b> 폴더를 와우 포에버 설치 폴더의 <b>Interface/AddOns</b> 안에 넣어요. 캐릭터 고르는 화면의 「애드온」에 안 보이면 「오래된 애드온 불러오기」를 켜 주세요.</small></li>'
   +'<li><b>게임에서</b> 채팅창에 <code>/wfh</code> 입력 → 코드 창이 떠요 (이미 글자가 다 골라져 있어요)<br><small>잘 되는지 보려면 <code>/wfh 점검</code> → 담긴 개수가 채팅창에 나와요. 레벨업·퀘스트 반납 때 「앱 코드가 바뀌었어요」 알림도 떠요.</small></li><li><b>Ctrl+C</b>로 복사 → 아래 칸에 붙여 넣기</li></ol>';
  h+=fsBox();
  h+=addonOffHtml();
  h+='<textarea class="inp impta" rows="4" placeholder="여기에 붙여 넣기 (WFH2; 로 시작)" data-c="impta">'+esc(ui.impraw||'')+'</textarea><div id="impres">'+impPreview(c)+'</div>';
  if(c.imported)h+='<p class="note">마지막으로 불러온 때: '+new Date(c.imported.t).toLocaleString('ko-KR')+' · 끝낸 퀘스트 '+c.imported.n+'개</p>';
  return h}
function charsSheet(){const c=me();let h='<div class="sh"><h2>내 캐릭터</h2><button class="x" data-a="close">✕</button></div>';
  h+=DB.list.map(x=>{const sp=specOf(x);return '<div class="row">'+clsIcon(x.cls)+'<span class="m"><span class="nm" style="color:'+CINFO[x.cls][1]+'">'+esc(x.name||CINFO[x.cls][0])+(x.id===DB.cur?' <span class="tag gd">지금</span>':'')+'</span><span class="sub">'+esc((sp?sp.name+' ':'')+CINFO[x.cls][0])+' · 레벨 '+x.lv+'</span></span>'+(x.id===DB.cur?'':'<button class="btn sm" data-a="pick" data-k="'+x.id+'">이 캐릭터로</button>')+'</div>'}).join('');
  h+='<button class="btn full" style="margin-top:10px" data-a="add">＋ 부캐 추가</button>';
  if(c){h+='<h3>지금 캐릭터 고치기</h3><label class="flab">캐릭터 이름</label><input class="inp" maxlength="12" value="'+esc(c.name)+'" placeholder="비우면 「'+esc(CINFO[c.cls][0])+'」로 보여요" data-c="cname"><label class="flab">종족</label><div class="chips wr">'+RACES.map(r=>'<button class="chip'+(c.race===r[0]?' on':'')+'" data-a="crace" data-k="'+r[0]+'">'+r[1]+'</button>').join('')+'</div>';
    h+='<label class="flab">직업</label><div class="chips wr">'+CL.map(k=>'<button class="chip'+(c.cls===k?' on':'')+'" data-a="ccls" data-k="'+k+'">'+CINFO[k][0]+'</button>').join('')+'</div><p class="note">직업을 바꾸면 장비 칸이 비워져요.</p>';
    if(D_CLS[c.cls])h+='<label class="flab">전문화</label><div class="chips wr">'+D_CLS[c.cls].specs.map(s=>'<button class="chip'+(c.spec===s.id?' on':'')+'" data-a="spec" data-k="'+s.id+'">'+esc(s.name)+'</button>').join('')+'</div><p class="note">전문화에 따라 장비 추천·특성·운영 순서가 바뀌어요.</p>';
    h+='<div class="card">'+armBox(c)+'</div>';
    /* (개발용 「최근 화면 이동 기록」은 정리함) */
    if(PVE){const m=hlpMode();const ns=Object.keys(hlpGet().seen||{}).length;h+='<div class="card"><h3>💡 기본 설명</h3><p class="note">몹 색깔·파티 구성 같은 설명 · 이 기기만</p><div class="chips wr">'+[['once','처음만'],['always','늘 보기'],['off','안 보기']].map(([v,t])=>'<button class="chip'+(m===v?' on':'')+'" data-a="hlpm" data-k="'+v+'">'+t+'</button>').join('')+'</div>'+(m==='once'&&ns?'<button class="btn sm ghost" style="margin-top:8px" data-a="hlprs">다시 처음처럼</button>':'')+'</div>'}
    h+='<div class="card"><h3>🔠 글씨 크기</h3><p class="note">이 기기에서만 바뀌어요.</p><div class="chips wr">'+FS_OPT.map(o=>'<button class="chip'+(Math.abs(fsGet()-o[0])<.01?' on':'')+'" data-a="fs" data-k="'+o[0]+'" style="font-size:'+Math.round(13*o[0])+'px">'+o[1]+'</button>').join('')+'</div></div>';
    h+='<div class="card"><h3>🧩 게임에서 불러오기</h3><p class="note">애드온 코드를 붙여 넣으면 게임에서 끝낸 퀘스트가 한 번에 체크돼요.</p><div class="bkb"><button class="btn sm" data-a="imp">불러오기 열기</button>'+(FSA?'<button class="btn sm" data-a="fsload">📂 PC 파일에서 바로</button>':'')+'</div></div>';
    h+=syncBox();
    h+='<div class="card bk2"><h3>💾 기록 백업</h3><p class="note">캐릭터·장비·끝낸 퀘스트는 이 휴대폰 브라우저에만 저장돼요. 캐시를 지우거나 폰을 바꾸기 전에 내보내 두세요.</p>'
      +'<div class="bkb"><button class="btn sm" data-a="bkout">📤 내보내기 (코드 복사)</button><button class="btn sm ghost" data-a="bklink">🔗 링크로 옮기기</button></div>'
      +(ui.bkcode?'<textarea class="inp bkta" readonly rows="3">'+esc(ui.bkcode)+'</textarea>':'')
      +'<textarea class="inp bkta" rows="2" placeholder="받은 백업 코드를 붙여 넣으세요" data-c="bkin"></textarea><div class="bkb"><button class="btn sm" data-a="bkin" data-k="merge">📥 불러오기 (합치기)</button><button class="btn sm ghost" data-a="bkin" data-k="replace">전부 바꾸기</button></div></div>';
    h+='<button class="btn danger full" style="margin-top:14px" data-a="del">'+(ui.delAsk===c.id?'정말 지울까요? 한 번 더 누르면 지워져요':'이 캐릭터 지우기')+'</button>'}
  return h}

/* ===== 기록 백업: 내보내기·불러오기 (압축 지원하면 압축) ===== */
async function bkEncode(obj){const js=JSON.stringify(obj);try{if(window.CompressionStream){const cs=new Blob([js]).stream().pipeThrough(new CompressionStream('deflate-raw'));const buf=new Uint8Array(await new Response(cs).arrayBuffer());let b='';buf.forEach(x=>b+=String.fromCharCode(x));return 'WF1z'+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}}catch(e){}
  return 'WF1j'+btoa(unescape(encodeURIComponent(js))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function bkDecode(code){code=(code||'').trim().replace(/^.*#?bk=/,'');if(!/^WF1[zj][A-Za-z0-9_-]+$/.test(code))throw new Error('bad');const kind=code.slice(0,4),b=code.slice(4).replace(/-/g,'+').replace(/_/g,'/');const raw=atob(b+'==='.slice((b.length+3)%4));
  if(kind==='WF1z'){const u=new Uint8Array([...raw].map(ch=>ch.charCodeAt(0)));const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(ds).text())}
  if(kind==='WF1j')return JSON.parse(decodeURIComponent(escape(raw)));throw new Error('코드 모양이 달라요')}
async function bkImport(code,mode){try{const o=await bkDecode(code);if(!o||!Array.isArray(o.list))throw new Error('캐릭터 자료가 없어요');
    /* 앱이 모르는 직업(예: 다른 버전 자료)은 빼고 — 넣으면 화면이 「불러오는 중…」에서 멈췄음 */const n0=o.list.length;o.list=o.list.filter(x=>x&&x.id&&CINFO[x.cls]);if(n0&&!o.list.length)throw new Error('캐릭터 자료가 없어요');eqFix(o.list);
    if(mode==='replace'){DB.list=o.list;DB.cur=o.cur||(o.list[0]||{}).id}else{for(const x of o.list){const i=DB.list.findIndex(y=>y.id===x.id);
      /* 같은 캐릭터: 더 늦게 고친 쪽을 남기고 다른 쪽 진행(끝낸 퀘스트·일지 등)만 더함 — 연동과 같은 규칙 (예전엔 옛 백업이 지금 레벨·퀘스트 진행을 덮었음) */
      if(i>=0){const y=DB.list[i];if((x._t||0)>(y._t||0)){const w=JSON.parse(JSON.stringify(x));syFold(w,y);DB.list[i]=w}else syFold(y,x)}else DB.list.push(x)}if(!DB.cur)DB.cur=o.cur}
    /* 지웠던 캐릭터를 백업으로 되살리면 지운 기록을 풀고 지금 시각으로 — 연동 때 다시 지워지지 않게 */
    if(DB.del)for(const x of o.list)if(DB.del[x.id]){delete DB.del[x.id];const z=DB.list.find(y=>y.id===x.id);if(z)z._t=Date.now()}
    /* 고르던 캐릭터가 목록에 없으면 첫 캐릭터로 — 「새 캐릭터 만들기」 화면에 갇혔음 */if(!DB.list.some(x=>x.id===DB.cur))DB.cur=(DB.list[0]||{}).id||null;
    save();ui.bkcode='';ui.onb=null;toast('기록을 불러왔어요 ('+o.list.length+'명)');render();return true}catch(e){toast('불러오지 못했어요. 코드를 처음부터 끝까지 다 복사했는지 확인해 주세요');return false}}
/* 백업 링크(#bk=): 처음 열 때 + 앱이 이미 열린 탭에 링크를 붙여 넣었을 때(주소 끝 #만 바뀌어 새로 안 읽음 — 예전엔 아무 일도 안 일어나 「옮겼는데 기록이 없다」) */
const bkHash=()=>{if(!location.hash.startsWith('#bk='))return;const code=location.hash.slice(1);history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{ui.bkpend=code;ui.sheet='bkask';render()},300)};
bkHash();addEventListener('hashchange',bkHash);
function bkAskSheet(){return '<div class="sh"><h2>기록 불러오기</h2><button class="x" data-a="close">✕</button></div><p class="note">링크에 다른 기기의 캐릭터 기록이 들어 있어요. 이 기기에 불러올까요?</p><div class="bkb"><button class="btn" data-a="bkpend" data-k="merge">합치기 (지금 기록 유지)</button><button class="btn ghost" data-a="bkpend" data-k="replace">전부 바꾸기</button></div>'}
/* ===================== 그리기 ===================== */
/* 🧾 화면 이동 기록: 탭이 저절로 바뀌는 일이 생기면 원인을 볼 수 있게 (이 탭에만, 최근 30개) */
let NAVW='처음',NAVP=null;
function navLog(){const k=ui.tab+(ui.tab==='quest'?'/'+(ui.qmode||''):ui.tab==='dungeon'&&ui.dg?'/'+ui.dg:'');if(k===NAVP)return;
  try{const L=JSON.parse(sessionStorage.getItem(LSK('wfh_nav'))||'[]');L.push([new Date().toTimeString().slice(0,8),NAVP||'-',k,NAVW]);sessionStorage.setItem(LSK('wfh_nav'),JSON.stringify(L.slice(-30)));
    sessionStorage.setItem(LSK('wfh_view'),JSON.stringify({tab:ui.tab,qmode:ui.qmode,dg:ui.dg}))}catch(e){}
  NAVP=k;NAVW='?'}
function render(){if(ui.sheet!=='chars')ui.delAsk=0;/* 지우기 「한 번 더」는 캐릭터 창이 열려 있는 동안만 */{const c0=me();if(c0&&ui._ifc!==c0.id){/* 다른 캐릭터로 바뀌면(첫 그리기는 빼고) 앞 캐릭터가 보던 화면 상태를 비움 — 예전엔 둘째 특성 보기·특성 보기 칩·고른 특성 칸·비교 점수 기준·열린 장비 칸·얻는 곳 칩·여정에서 고른 지역·퀘스트 지도 위치/고른 퀘스트가 다른 캐릭터로 넘어갔음 */if(ui._ifc!=null){ui.dsp=null;ui.tlv=null;ui.tsel=null;ui.cmpsp=null;ui.gslot=null;ui.upf=null;ui.pz=null;ui.am=null;ui.amq=null;ui.amstep=0;ui.amseq=null;ui.amsel=null;ui.amzone=null;ui.amhub=null}ui._ifc=c0.id;ui.ifil=c0.ifil||'ok'}/* 캐릭터나 레벨이 바뀌면 지도·옆 화면이 쓰는 동선(ui._st)도 새로 — 예전엔 다른 캐릭터로 바꿔도 지도에 예전 캐릭터 동선이 남았음 */if(c0){const k=c0.id+':'+c0.lv+':'+c0.race+':'+c0.cls;if(ui._stk!==k){ui._stk=k;ui._st=null}}}const app=$('#app');{const t=document.querySelector('.ttip');if(t)t.style.display='none'}const c=me();app.className='t-'+(c&&!ui.onb?ui.tab:'onb')+(ui.tab==='quest'?' q-'+(ui.qmode||'route'):'');if(ui._tin){app.className+=' tin-'+ui._tin;ui._tin=null}
  if(ui.onb||!c){if(!ui.onb)ui.onb={name:'',race:'',cls:'',spec:'',lv:1};setTabs(false);app.innerHTML=onboard()+(ui.sheet==='bkask'?'<div class="sheet-bg" data-a="bg"><div class="sheet"><div class="grab"></div>'+bkAskSheet()+'</div></div>':'');return}
  dRetry();let v='';if(ui.tab==='home')v=home(c);else if(ui.tab==='gear')v=gear(dspView(c));else if(ui.tab==='quest')v=quest(c);else if(ui.tab==='dungeon')v=dungeon(c);else v=klass(c);
  app.innerHTML=hIco(topBar(c)+(PVP&&!QA?'<div class="pvbar"><b>🧪 새 화면 미리보기</b><span>여기서 바꾼 건 실제 앱에 안 들어가요</span><button class="lnk" data-a="pvreset">실제 기록 다시 가져오기</button><a href="./">실제 앱 ›</a></div>':QA?'<div class="pvbar qa"><b>🧪 시험용 칸</b><span>실제 기록·기기 연동과 따로 저장돼요</span><button class="lnk" data-a="qareset">처음 상태로</button><a href="./">실제 앱 ›</a></div>':'')+fsNeedBar()+v+'<p class="foot">자료: <a href="https://forg.gg/forever" target="_blank" rel="noopener">forg.gg</a> (와우헤드 포에버·Questie 정리) · 입력한 내용은 이 기기에만 저장돼요<br><span class="bld">사이트 업데이트 '+BUILD+'</span></p>'
    +(ui.sheet?'<div class="sheet-bg" data-a="bg"><div class="sheet"><div class="grab"></div>'+(ui.sheet==='chars'?charsSheet():ui.sheet==='stuck'?stuckSheet(c):ui.sheet==='imp'?impSheet(c):ui.sheet==='wfr'?wfrSheet(c):ui.sheet.startsWith('note:')?noteSheet(c,ui.sheet.slice(5)):ui.sheet==='bkask'?bkAskSheet():ui.sheet.startsWith('info:')?infoSheet(c,ui.sheet.slice(5)):ui.sheet.startsWith('q:')?questSheet(c,ui.sheet.slice(2)):ui.sheet.startsWith('dgend:')?dgEndSheet(c,ui.sheet.slice(6)):ui.sheet.startsWith('cmp:')?cmpSheet(c,ui.sheet.split(':')[1],ui.sheet.split(':')[2]):slotSheet(c,ui.sheet.slice(5)))+'</div></div>':''))
  setTabs(true);
  if(ui.side&&c)app.insertAdjacentHTML('beforeend','<div class="sidev">'+sideView(c)+'</div>');
  if(ui.tab==='quest'&&ui.qmode==='atlas')amInit();if(me()&&!ui.onb)navLog();fitsCheck();mmFix()}
/* 작은 지도: 가장자리 핀의 이름표가 칸 밖으로 잘리면 안쪽으로 밀기 */
function mmFix(){requestAnimationFrame(()=>document.querySelectorAll('.mm').forEach(m=>{const R=m.getBoundingClientRect();if(!R.width)return;m.querySelectorAll('.mmp b').forEach(b=>{b.style.transform='';const r=b.getBoundingClientRect();let d=0;if(r.right>R.right-4)d=R.right-4-r.right;else if(r.left<R.left+4)d=R.left+4-r.left;if(d)b.style.transform='translateX('+Math.round(d)+'px)'})}))}
document.addEventListener('toggle',()=>mmFix(),true);
function fitsCheck(){requestAnimationFrame(()=>{const d=document.documentElement;d.classList.toggle('fits',d.scrollHeight<=window.innerHeight+2)})}
addEventListener('resize',()=>fitsCheck());
/* iOS 사파리: 키보드가 닫히거나 내용이 짧아져 문서 끝보다 더 내려간 채로 남으면 아래 탭바가 화면 중간에 떠 있는 문제 → 스크롤을 끝에 맞추고 다시 그리게 함 */
function vpFix(){requestAnimationFrame(()=>{const d=document.documentElement;const max=Math.max(0,d.scrollHeight-window.innerHeight);if(window.scrollY>max)window.scrollTo(0,max);else window.scrollTo(window.scrollX,window.scrollY);const t=document.querySelector('.tabs');if(t){t.style.bottom='1px';requestAnimationFrame(()=>{t.style.bottom=''})}})}
addEventListener('focusout',e=>{if(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))setTimeout(vpFix,60)});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(vpFix,60));
addEventListener('pageshow',vpFix);
/* 폰: 아래에서 올라온 창(시트)은 맨 위에서 아래로 끌어내리면 닫힘 */
{let d=null;
 document.addEventListener('touchstart',e=>{d=null;if(e.touches.length!==1||window.innerWidth>=1000)return;const sh=e.target.closest&&e.target.closest('.sheet');if(!sh||sh.scrollTop>2)return;
   if(e.target.closest('input,textarea,select,[data-swslot] .tgr'))return;d={sh,y:e.touches[0].clientY,x:e.touches[0].clientX,t:Date.now(),dy:0,on:false}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0];const dy=t.clientY-d.y,dx=t.clientX-d.x;
   if(!d.on){if(dy>10&&dy>Math.abs(dx)*1.3&&d.sh.scrollTop<=2){d.on=true;d.sh.style.transition='none'}else if(Math.abs(dx)>10||dy<-6){d=null;return}else return}
   e.preventDefault();d.dy=Math.max(0,dy);d.sh.style.transform='translateY('+d.dy+'px)'},{passive:false});
 document.addEventListener('touchend',()=>{if(!d)return;const o=d;d=null;if(!o.on)return;const v=o.dy/Math.max(1,Date.now()-o.t);o.sh.style.transition='transform .18s ease-out';
   if(o.dy>110||(o.dy>45&&v>.5)){o.sh.style.transform='translateY(100%)';setTimeout(()=>{noteClean(me());ui.sheet=null;ui.delAsk=0;rerender(true)},170)}else o.sh.style.transform=''},{passive:true})}
/* 폰: 화면을 좌우로 밀어 옆 탭으로 (지도·가로로 넘기는 줄·창 안에서는 안 함) */
{let sx=0,sy=0,st=0,ok=false;
 const blocked=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.matches&&e.matches('input,textarea,select,.sheet,.sheet-bg,.spanel,.gmap,.amap,.mapw,.rmap2,.dchips,.chips,.tgr,.tg,.dgg2,.cmpc,.csl,.cbars,.cmpt,.doll,.gL,.ltg,.lgr2,[data-noswipe]'))return true;const cs=getComputedStyle(e);if((cs.overflowX==='auto'||cs.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+4)return true}return false};
 document.addEventListener('touchstart',e=>{if(e.touches.length!==1||window.innerWidth>=1000||!me()||ui.onb||ui.sheet||(ui.tab==='quest'&&ui.qmode==='atlas')){ok=false;return}const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();ok=!blocked(e.target)&&sx>18&&sx<window.innerWidth-18},{passive:true});
 document.addEventListener('touchend',e=>{if(!ok)return;ok=false;const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Date.now()-st>650||Math.abs(dx)<80||Math.abs(dy)>Math.abs(dx)*.45)return;
   const i=TABS.findIndex(x=>x[0]===ui.tab);const n=i+(dx<0?1:-1);if(i<0||n<0||n>=TABS.length)return;const b=document.querySelector('.tabs [data-a="tab"][data-k="'+TABS[n][0]+'"]');if(b){NAVW='밀기';b.click()}},{passive:true})}
/* 아래 탭 줄은 화면을 다시 그려도 그대로 두고(폰에서 내리다가 탭 줄이 가운데 뜨는 현상 막기) 고른 탭만 바꿈 */
function setTabs(on){let tb=document.getElementById('tabbar');if(!tb){tb=document.createElement('div');tb.id='tabbar';document.body.appendChild(tb)}
  const k=on?ui.tab:'';if(tb.dataset.k===k)return;tb.dataset.k=k;if(!on){tb.innerHTML='';return}
  const nav=tb.querySelector('.tabs');if(nav){nav.querySelectorAll('button[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===ui.tab))}else tb.innerHTML=tabs()}
/* 키보드 초점 되살리기: 화면을 다시 그려도(#app을 통째로 새로 씀) 누른 단추·체크·접는 줄에 초점이 남게 — 예전엔 누를 때마다 초점이 사라져 다음 Tab이 맨 위로 갔음.
   키보드로 연 창(시트)은 창의 ✕로, 닫으면 연 단추로. 글 칸은 되살리지 않음(폰 자판이 다시 뜨지 않게) */
function fKey(el){if(!el||el===document.body||!el.closest||!el.closest('#app'))return null;const E=x=>typeof CSS!=='undefined'&&CSS.escape?CSS.escape(x):String(x).replace(/["\\]/g,'\\$&');const t=el.tagName;
  if(t==='SUMMARY'){const d=el.parentElement;return d&&d.dataset&&d.dataset.k?'details[data-k="'+E(d.dataset.k)+'"]>summary':null}
  if((t==='BUTTON'||el.getAttribute('role')==='button')&&el.dataset.a)return '[data-a="'+E(el.dataset.a)+'"]'+(el.dataset.k!=null?'[data-k="'+E(el.dataset.k)+'"]':':not([data-k])');
  if(t==='INPUT'&&/^(checkbox|radio)$/.test(el.type)&&el.dataset.c)return 'input[data-c="'+E(el.dataset.c)+'"]'+(el.dataset.k!=null?'[data-k="'+E(el.dataset.k)+'"]':'');return null}
const fVis=el=>{try{return el.matches(':focus-visible')}catch(e){return false}};
function fGo(sel,i){const L=document.querySelectorAll('#app '+sel);const n=L[i]||L[0];if(n)try{n.focus({preventScroll:true})}catch(e){}return !!n}
function rerender(keepScroll){const y=window.scrollY;const sh=document.querySelector('.sheet');const sy=sh?sh.scrollTop:0;const ae=document.activeElement;const fk=fKey(ae);const fi=fk?[...document.querySelectorAll('#app '+fk)].indexOf(ae):0;const kb=fk&&fVis(ae);
  render();if(keepScroll){window.scrollTo(0,y);vpFix()}const s2=document.querySelector('.sheet');if(s2&&keepScroll)s2.scrollTop=sy;
  if(s2&&!sh){if(kb){ui._fOpen=[fk,fi];const x=s2.querySelector('.x,button');if(x)try{x.focus({preventScroll:true})}catch(e){}}}else if(!s2&&sh&&ui._fOpen){const o=ui._fOpen;ui._fOpen=null;if(!fk||!fGo(fk,fi))fGo(o[0],o[1])}else if(fk&&document.activeElement===document.body)fGo(fk,Math.max(0,fi))}
function setLv(c,v){v=Math.max(1,Math.min(60,parseInt(v,10)||c.lv));if(v!==c.lv){c.lv=v;save()}}

/* ===================== 이벤트 ===================== */
function isrchUpd(){const box=document.getElementById('isres');const c=me();if(!box||!c||!ui.sheet||!ui.sheet.startsWith('slot:')){return}
  const tmp=document.createElement('div');tmp.innerHTML=slotSheet(c,ui.sheet.slice(5));const nb=tmp.querySelector('#isres');if(nb)box.innerHTML=nb.innerHTML}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=b.dataset.k;const c=me();if(a!=='dpmenu'&&/^dp/.test(a))ui.dpMenu=null;if(ui.mbm&&!/^mb/.test(a)&&!b.closest('.mbm'))ui.mbm=null;if(ui._shAt&&Date.now()-ui._shAt<450&&b.closest('.sheet,.sheet-bg'))return;/* 지도에서 손가락을 떼며 연 메모 창: 뒤따라 오는 click이 배경·✕에 맞아 바로 닫히던 것 */NAVW='누름 '+a+(k?':'+String(k).slice(0,20):'');
  /* 지도에서 손가락을 떼며 연 메모 창은 뒤따라 오는 터치 click이 배경에 맞아 바로 닫히고 빈 핀이 지워졌음 → 연 직후 잠깐은 배경 누름 무시 */
  if(a==='bg'){if(e.target===b&&!(ui._shAt&&Date.now()-ui._shAt<450)){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true)}return}
  if(a==='close'){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true);return}
  if(a==='bkpend'){const code=ui.bkpend;ui.bkpend=null;ui.sheet=null;bkImport(code,k);return}
  if(a==='sypaste'){syPaste();return}
  /* 연동 코드 직접 넣기 — 캐릭터가 아직 없는 첫 화면(홈 화면 앱)에서도 되게 위로 옮김 */
  if(a==='syjn'){const t=document.querySelector('[data-c=syjoin]');const v=t&&t.value.trim();if(!v){toast('연동 코드를 먼저 넣어 주세요');return}toast('연결하는 중…');syJoin(v).then(ok=>{if(ok)ui.onb=null;toast(ok?'연결됐어요! 기록을 맞췄어요':(SY.err||'연결하지 못했어요'));render()});return}
  if(a==='fsload'){fsLoad(k==='re'||k==='reauto',k==='auto'||k==='reauto');return}
  if(a==='fspick'){fsPick(+k);return}
  if(a==='fs'){const v=+k||1;try{localStorage.setItem(FS_KEY,String(v))}catch(e){}fsApply(v);render();toast('글씨 크기를 바꿨어요');return}
  /* 시작 화면 */
  const o=ui.onb;
  if(a==='onb-race'){o.race=k;if(o.cls&&!RACE_CLS[k].includes(o.cls)){o.cls='';o.spec=''}rerender(true);return}
  if(a==='onb-cls'){o.cls=k;o.spec='';rerender(true);return}
  if(a==='onb-spec'){o.spec=k;rerender(true);return}
  if(a==='onb-lv-'||a==='onb-lv+'){o.lv=Math.max(1,Math.min(60,(+o.lv||1)+(a==='onb-lv+'?1:-1)));rerender(true);return}
  if(a==='onb-x'){ui.onb=null;rerender();return}
  if(a==='onb-arm'){const A=ARM[k];if(A){o.arm=k;o.name=A.name;if(CL.includes(A.cls)){o.cls=A.cls;o.spec=''}const ar=armRace(A.race);/* 모르는 종족이거나 그 직업이 안 되는 종족이면 비워 두고 고르게 */o.race=ar&&(!o.cls||(RACE_CLS[ar]||[]).includes(o.cls))?ar:'';o.lv=+A.level||o.lv}rerender(true);return}
  if(a==='onb-go'){if(!(o.race&&o.cls&&o.spec)||!(RACE_CLS[o.race]||[]).includes(o.cls))return;const n={id:newId(),name:(o.name||'').trim(),race:o.race,cls:o.cls,spec:o.spec,lv:Math.max(1,Math.min(60,+o.lv||1)),eq:{},fq:{},dq:{}};DB.list.push(n);DB.cur=n.id;if(o.arm){n.arm=o.arm;armApply(n,true);n.spec=o.spec}save();ui.onb=null;ui.tab='home';ui.sheet=null;render();window.scrollTo(0,0);toast('캐릭터를 만들었어요');return}
  if(!c)return;
  if(a==='cmpopen'){ui.cmpopen=ui.cmpopen===+k?null:+k;rerender(true);return}
  /* 막혔어요 창의 바로 가기 단추: 창을 닫고 그 화면으로 */if(ui.sheet==='stuck'&&/^(tab|goc|dgo|htab)$/.test(a)&&b.closest('.sheet')){ui.sheet=null;if(a==='htab'){ui.tab='home';ui.htab=k;render();setTimeout(()=>{const e=document.querySelector('.pvtab');if(e)e.scrollIntoView({block:'start'})},50);return}}
  if(a==='tab'){{const o=TABS.findIndex(t=>t[0]===ui.tab),n=TABS.findIndex(t=>t[0]===k);if(o>=0&&n>=0&&o!==n)ui._tin=n>o?'l':'r'}ui.tab=k;ui.amback=null;if(ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}if(k==='quest'||k==='dungeon')qdbLoad();if(k==='dungeon')dggLoad();if(k!=='dungeon')ui.dg=null;render();window.scrollTo(0,0);const dc=document.querySelector('.dchips');if(dc){const on=dc.querySelector('.on');if(on)dc.scrollLeft=on.offsetLeft-20}return}
  if(a==='lv-'||a==='lv+'){setLv(c,c.lv+(a==='lv+'?1:-1));rerender(true);return}
  if(a==='chars'){ui.sheet='chars';rerender(true);return}
  if(a==='imp'){ui.sheet='imp';rerender(true);if(!QDB)qdbLoad();return}
  if(a==='plan'){c.plan=k;ui.pz=null;save();rerender(true);return}
  if(a==='pnode'){ui.pz=k;rerender(true);return}
  if(a==='pdgo'){ui.pdgo=!ui.pdgo;rerender(true);return}
  if(a==='pdgt'){c.pdg=c.pdg||[];const i=c.pdg.indexOf(k);if(i>=0)c.pdg.splice(i,1);else c.pdg.push(k);save();rerender(true);return}
  if(a==='rsall'){ui.rsall=!ui.rsall;rerender(true);return}
  if(a==='qcn'){c.qc=c.qc||{};const [qi,oi]=String(k).split('|');const g=((c.qp||{})[qi]||[])[+oi];let v=Math.max(0,Math.max(c.qc[k]||0,g?g[0]:0)+(+b.dataset.d||0));/* 목표 수(게임 진행도 또는 퀘스트 자료 수)를 넘지 않게 — 예전엔 ＋를 더 누르면 「4/1」로 저장됐음 */{let O=null;try{O=qObjs(c,recQ(+qi)||{id:+qi})[+oi]}catch(e){}if(O&&O[2])v=Math.min(O[2],v)}c.qc[k]=v;save();rerender(true);return}
  if(a==='rsback'){const B=c.rsBack||[];const bk=B.pop();if(!bk){rerender(true);return}c.ql=c.ql||{};c.mq=c.mq||{};let n=0;
    /* 그 뒤에 게임 파일·퀘스트 목록에서 따로 바뀐 퀘스트는 건드리지 않음 — 「다 했어요」가 넣은 값 그대로일 때만 되돌림 */
    for(const id in bk.ql){if((c.ql[id]??null)!==bk.nq[id]||(c.mq[id]??null)!==bk.nm[id])continue;if(bk.ql[id]==null)delete c.ql[id];else c.ql[id]=bk.ql[id];if(bk.mq[id]==null)delete c.mq[id];else c.mq[id]=bk.mq[id];n++}
    if(bk.rb){const R=c.rpbd=c.rpbd||{};for(const id in bk.rb){if(bk.rb[id]==null)delete R[id];else R[id]=bk.rb[id]}if(!Object.keys(R).length)delete c.rpbd}
    if(bk.lp)c.lpos=bk.lp;else delete c.lpos;if(bk.pl)c.rsPlan=bk.pl;else delete c.rsPlan;if(!B.length)delete c.rsBack;else c.rsBack=B;save();toast(n||!Object.keys(bk.ql).length?'↩ 이전 단계로 돌아왔어요 · '+bk.s:'그 뒤에 게임에서 바뀌어서 위치만 되돌렸어요');rerender(true);return}
  if(a==='rsdone'){const P=recPlans(c);const pk=P.find(p=>p.k===c.plan)||P[0];if(!pk)return;/* 지금 단계 다시 계산해서 적용 */
    const html=recView(c);const ST=ui._st;if(!ST||!ST[0])return;const left=stDoneApply(c,ST);
    save();toast(left?'퀘스트창이 꽉 차서 '+left+'개는 안 받았어요 ('+qlN(c)+'/'+QL_MAX+') · 반납하거나 포기하면 다시 나와요':'✓ '+stLbl(ST[0])+' 끝 · 다음 단계로');rerender(true);return}
  if(a==='dgrall'){ui.dgrall=!ui.dgrall;rerender(true);return}
  if(a==='stchk'){c.stChk=c.stChk||{};if(c.stChk[k])delete c.stChk[k];else c.stChk[k]=1;if(!Object.keys(c.stChk).length)delete c.stChk;save();if(ui.qmode==='atlas'&&AM&&AM.draw&&ui.amq){amPanel({kind:'focus'})}else rerender(true);return}
  if(a==='stmap'){const ST=ui._st;const L=ST&&ST[0]?stSeq(ST[0]):[];if(!L.length)return;const i=Math.max(0,Math.min(L.length-1,+k||0));ui.amseq={L,i,lp:c.lpos||null};ui._seqGo=1;const t=document.createElement('button');t.dataset.a='mmgo';t.dataset.k=String(L[i][0]);document.body.appendChild(t);t.click();t.remove();return}
  if(a==='amseq'){const S=ui.amseq;if(!S)return;const j=S.i+(+k);if(j<0||j>=S.L.length)return;S.i=j;ui.amq=S.L[j][0];ui.amfit=1;const FO=amFocus(ui.amq);if(FO&&FO.P[0])ui.am=amFit(FO);if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}else rerender(true);return}
  if(a==='dgrsdone'){const d=DG[k];const ST=d&&dgOwnRoute(c,d);if(!ST||!ST[0])return;const lb=stLbl(ST[0]);const left=stDoneApply(c,ST,1);
    save();toast(left?'퀘스트창이 꽉 차서 '+left+'개는 안 받았어요 ('+qlN(c)+'/'+QL_MAX+')':'✓ '+lb+' 끝 · 다음으로');rerender(true);return}
  if(a==='dgrmap'){/* 던전 동선을 큰 지도에서 한 곳씩 */const [sl,i]=String(k).split(':');if(!DG[sl])return;ui.amback={tab:ui.tab,qmode:ui.qmode,dg:ui.dg,dtab:ui.dtab,y:window.scrollY,dgr:1};try{history.pushState({amback:1},'')}catch(e){}
    ui.amdgr=sl;ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=null;ui.amall=0;ui.am=null;const R=amRoute(c);ui.amstep=Math.max(0,R.findIndex(r=>r.ks.includes(+i+1)));if(window.innerWidth<1000){ui.amfull=true;document.body.classList.add('amfull')}render();window.scrollTo(0,0);return}
  if(a==='mapst'&&b.dataset.f==='mini'){c.miniStyle=k;save();rerender(true);return}
  if(a==='mapst'){c.mapStyle=k;save();rerender(true);if(ui.qmode==='atlas'&&k==='atlas')setTimeout(()=>{try{amInit()}catch(e){}},30);return}
  if(a==='gz'){ui.gz=k;ui.amq=null;rerender(true);return}
  if(a==='rmap'){c.recMap=!recMapOn(c);save();rerender(true);return}
  if(a==='lhsel'){ui.lhsel=ui.lhsel===k?null:k;rerender(true);return}
  if(a==='side'&&k==='chars'){ui.side=false;sideLock(false);clearInterval(sideIv);sideIv=null;document.body.classList.remove('sidem');ui.sheet='chars';rerender(true);return}
  if(a==='side'){if(k==='0'&&history.state&&history.state.side){try{history.back();return}catch(e){}}sideOn(k!=='0');return}
  if(a==='pindel'){const L=(c.notes&&c.notes.p)||[];const i=+k;const n=L[i];if(!n)return;L.splice(i,1);pinGone(c,n,true);save();ui.sheet=null;ui.noteNew=0;rerender(true);toastUndo('지도 메모를 지웠어요',()=>{const M=c.notes.p=c.notes.p||[];M.splice(Math.min(i,M.length),0,n);pinGone(c,n,false);save();rerender(true)});return}
  if(a==='nall'){ui.nAll=!ui.nAll;rerender(true);return}
  if(a==='notego'){const n=((c.notes&&c.notes.p)||[])[+k];if(!n)return;ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=null;ui.am={c:n.c,z:2.6,cx:n.x,cy:n.y};render();return}
  if(a==='townall'){ui.townAll=!ui.townAll;rerender(true);return}
  if(a==='chgall'){ui.chgAll=!ui.chgAll;rerender(true);return}
  if(a==='htab'){ui.htab=k;rerender(true);return}
  if(a==='bagk'){ui.bagk=k;rerender(true);return}
  if(a==='townk'){ui.townk=ui.townk===k?null:k;rerender(true);return}
  if(a==='gobag'){ui.tab='gear';ui.gsub='bag';ui.gslot=null;render();window.scrollTo(0,0);return}
  if(a==='qareset'){if(!QA)return;DB=QA_DB();saveRaw();toast('시험용 칸을 처음 상태로 돌렸어요');rerender();return}
  if(a==='pvreset'){if(!PVP||QA)return;try{const o=JSON.parse(localStorage.getItem('wowf2'));if(o&&o.list){DB=o;saveRaw();toast('실제 앱 기록을 다시 가져왔어요');rerender()}else toast('실제 앱 기록이 없어요')}catch(e){toast('가져오지 못했어요')}return}
  if(a==='jlall'){ui.jlAll=!ui.jlAll;rerender(true);return}
  if(a==='tbud'){c.tbud=+k||0;save();rerender(true);return}
  if(a==='rwpick'){const [q,i]=k.split(':').map(Number);c.rwPick=c.rwPick||{};const back=c.rwPick[q]===i;if(back)delete c.rwPick[q];else c.rwPick[q]=i;save();toast(back?'앱 추천으로 되돌렸어요':'고를 템으로 정했어요 · 게임 툴팁 코드를 다시 넣으면 반영돼요');rerender(true);return}
  if(a==='fpk'){c.fpk=c.fpk||{};if(c.fpk[k])delete c.fpk[k];else c.fpk[k]=1;save();rerender(true);return}
  if(a==='lgv'){c.lgRoute=!c.lgRoute;save();rerender(true);return}
  if(a==='qlrm'){if(c.ql){const was=c.ql[+k];delete c.ql[+k];save();rerender(true);toastUndo('퀘스트창에서 뺐어요 (포기)',()=>{const cc=me();cc.ql=cc.ql||{};cc.ql[+k]=was;save();rerender(true)})}return}
  /* 했는지 모르는 앞 퀘스트: 이미 했어요(끝냄 표시 · 되돌리기) · 나중에 · 다시 보기 */
  if(a==='specfix'){const was=c.spec;const C=D_CLS[c.cls];if(!C||!C.specs.some(x=>x.id===k))return;c.spec=k;delete c.specAck;save();const S=C.specs.find(x=>x.id===k);toastUndo((S?S.name:k)+' 기준으로 추천해요',()=>{const cc=me();if(!cc)return;cc.spec=was;save();rerender(true)});rerender(true);return}
  if(a==='specack'){c.specAck=k;save();rerender(true);return}
  if(a==='hitt'){c.hitT=k==='boss'?'boss':'mob';save();rerender(true);return}
  if(a==='unkok'){c.mq=c.mq||{};const id=+k,was=c.mq[id];const X=QDB&&QDB.get(id);c.mq[id]=1;if(c.unkL)delete c.unkL[id];save();toastUndo('「'+((X&&X.n)||'')+'」 끝냄으로 표시 · 이어지는 퀘스트를 단계에 넣었어요',()=>{const cc=me();if(!cc)return;if(was)cc.mq[id]=was;else delete cc.mq[id];save();rerender(true)});rerender(true);return}
  if(a==='unklt'){c.unkL=c.unkL||{};c.unkL[+k]=1;save();rerender(true);return}
  if(a==='unkre'){delete c.unkL;save();rerender(true);return}
  if(a==='rskip'){const id=+k;const X=QDB&&QDB.get(id);c.rsSkip=c.rsSkip||{};c.rsSkip[id]=Date.now();save();
    toastUndo('「'+((X&&X.n)||id)+'」 건너뛰었어요 · 동선을 다시 짰어요',()=>{const cc=me();if(!cc||!cc.rsSkip)return;delete cc.rsSkip[id];if(!Object.keys(cc.rsSkip).length)delete cc.rsSkip;save();rerender(true)});rerender(true);return}
  if(a==='rsunskip'){if(!c.rsSkip)return;if(k==='all')delete c.rsSkip;else{delete c.rsSkip[k];if(!Object.keys(c.rsSkip).length)delete c.rsSkip}save();toast('↩ 다시 넣었어요 · 동선을 다시 짰어요');rerender(true);return}
  if(a==='qldone'){c.mq=c.mq||{};c.mq[+k]=1;if(c.ql)delete c.ql[+k];save();toast('끝냄으로 표시하고 퀘스트창에서 뺐어요');rerender(true);return}
  if(a==='impgo'){const P=ui.imp;if(!P)return;const {n,extra}=impApply(c,P);if(ui.fsPickCode&&ui.impraw===ui.fsPickCode){c.fsT=ui.fsPickT;c.fsName=P.name}
    ui.impExtra=extra.join(' · ');ui.imp=null;ui.impraw='';ui.sheet=null;if(P.log.length){ui.tab='quest';ui.qmode='log'}const t0=Date.now();save();if(SAVE_ERR>=t0)toast('⚠ 저장 공간이 모자라 불러온 기록을 저장하지 못했어요 · 새로고침하면 사라져요');else toast('✓ 끝낸 퀘스트 '+P.done.length+'개를 불러왔어요 (새로 '+n+'개)'+(ui.impExtra?' · '+ui.impExtra:''));ui.impEq=null;ui.impSp=null;rerender(true);return}
  if(a==='pick'){DB.cur=k;save();ui.sheet=null;ui.dg=null;ui.qz=null;render();window.scrollTo(0,0);toast('캐릭터를 바꿨어요');return}
  if(a==='add'){ui.sheet=null;ui.onb={name:'',race:c.race,cls:'',spec:'',lv:1};render();window.scrollTo(0,0);return}
  if(a==='del'){/* 한 번 더 누르기는 같은 캐릭터에서만 (창 안에서 다른 캐릭터로 바꾸면 처음부터) */if(ui.delAsk!==c.id){ui.delAsk=c.id;rerender(true);return}DB.del=DB.del||{};DB.del[c.id]=Date.now();DB.list=DB.list.filter(x=>x.id!==c.id);DB.cur=DB.list[0]?DB.list[0].id:null;save();ui.delAsk=0;ui.sheet=null;render();toast('지웠어요');return}
  if(a==='crace'){c.race=k;save();rerender(true);return}
  if(a==='armlink'){c.arm=k;armApply(c,false,true);rerender(true);return}
  if(a==='armnow'){armApply(c);rerender(true);return}
  if(a==='armoff'){delete c.arm;save();rerender(true);return}
  if(a==='ccls'){if(c.cls!==k){c.cls=k;c.spec=D_CLS[k].specs[0].id;c.spec2=null;c.tal2=null;c.eq={};save()}rerender(true);return}
  if(a==='spec'){/* 둘째 특성을 보고 있으면 둘째 특성을 바꿈. 다른 쪽과 같은 특성을 고르면 1·2를 맞바꿈(특성 페이지도 같이) */const two=ui.dsp==='2'&&dspOn(c);const mine=two?'spec2':'spec',oth=two?'spec':'spec2';
    if(c[oth]===k&&(c.lv||1)>=40&&c.spec2){const s1=c.spec,t1=c.tal;c.spec=c.spec2;c.tal=c.tal2;c.spec2=s1;c.tal2=t1}else c[mine]=k;save();rerender(true);return}
  if(a==='csec'){ui.csec=k;rerender(true);return}
  if(a==='tlv'){ui.tlv=k;rerender(true);return}
  if(a==='ttree'){ui.ttree=k;ui.tsel=null;rerender(true);return}
  if(a==='tsel'){ui.tsel=ui.tsel===k?null:k;rerender(true);return}
  if(a==='tadd'||a==='tsub'){const C=D_CLS[c.cls];const TK=tpgK(c);if(!c[TK]||c[TK].cls!==c.cls)c[TK]={cls:c.cls,r:{}};if(c[TK].src==='game'||c[TK].src==='armory')c[TK].src=c[TK].src+'-edit';ui.tlv='me';const M=c[TK].r;const v=C.talents[k];ui.tsel=k;
    if(a==='tadd'){if(talCan(C,M,k)){M[k]=(M[k]||0)+1}else{const r=M[k]||0;const low=Object.keys(M).filter(j=>C.talents[j]&&C.talents[j][1]===v[1]&&C.talents[j][5]<v[5]).reduce((x,j)=>x+M[j],0);
        toast(r>=v[2]?'이미 다 찍었어요':Object.values(M).reduce((x,y)=>x+y,0)>=51?'포인트 51개를 다 썼어요':low<(v[5]-1)*5?v[1]+'에 '+((v[5]-1)*5-low)+'포인트 더 찍어야 열려요':v[7]?'먼저 '+C.talents[v[7][0]][0]+' '+v[7][1]+'포인트가 필요해요':'찍을 수 없어요')}}
    else{const r=M[k]||0;if(r){const N=Object.assign({},M);N[k]=r-1;if(!N[k])delete N[k];if(talOk(C,N)){c[TK].r=N}else toast('이 특성이 있어야 하는 다른 특성이 있어서 못 빼요')}}
    save();rerender(true);return}
  if(a==='tfill'){const C=D_CLS[c.cls];const TK=tpgK(c);const sp=specOf(TK==='tal2'?dspView(c):c);const M={};sp.steps.forEach(s=>{if(s[0]<=+k&&C.talents[s[1]])M[s[1]]=Math.max(M[s[1]]||0,s[2])});c[TK]={cls:c.cls,r:M};save();toast('가이드대로 채웠어요');rerender(true);return}
  if(a==='tclr'){c[tpgK(c)]={cls:c.cls,r:{}};ui.tsel=null;save();toast('다 지웠어요');rerender(true);return}
  if(a==='stuck'){ui.sheet='stuck';if(k)ui.stk=k;rerender(true);return}
  if(a==='stk'){ui.stk=k;rerender(true);return}
  if(a==='hlpo'){ui.hlpOpen=ui.hlpOpen||{};ui.hlpOpen[k]=1;rerender(true);return}
  if(a==='hlpm'){const H=hlpGet();H.m=k;hlpPut(H);ui.hlpOpen={};rerender(true);toast(k==='off'?'기본 설명을 안 보여 줘요':k==='always'?'기본 설명을 늘 펼쳐 둬요':'기본 설명은 처음만 펼쳐요');return}
  if(a==='hlprs'){const H=hlpGet();H.seen={};hlpPut(H);ui.hlpOpen={};rerender(true);toast('기본 설명을 다시 처음처럼 펼쳐요');return}
  if(a==='lvseen'){c.seenLv=c.lv;save();rerender(true);return}
  if(a==='skx'){ui.skx=ui.skx||{};ui.skx[k]=!ui.skx[k];rerender(true);return}
  if(a==='goc'){ui.tab='class';ui.csec=k;render();window.scrollTo(0,0);return}
  if(a==='pf'){ui.pf=k;rerender(true);return}
  if(a==='qmode'){ui.qmode=k;if(ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}rerender(true);return}
  if(a==='qz'){ui.qz=k;rerender(true);return}
  if(a==='mc'){ui.mc=k;ui.mz=null;rerender(true);return}
  /* 레벨업 「나머지는 맵 전체 › 직업에서」: 직업 목록으로 — 예전엔 지역 목록(지금 대륙)이 나왔음 */if(a==='qcls'){ui.qmode='map';ui.mc='직업';ui.mz=null;rerender(true);window.scrollTo(0,0);return}
  if(a==='mz'){ui.mz=k||null;ui.mf=ui.mf||'near';render();window.scrollTo(0,0);return}
  if(a==='mf'){ui.mf=k;rerender(true);return}
  if(a==='stp'){ui.stopen=ui.stopen||{};ui.stopen[k]=!ui.stopen[k];rerender(true);if(ui.stopen[k]){const e=document.getElementById('stp-'+k);if(e&&b.classList.contains('pin'))e.scrollIntoView({block:'center',behavior:'smooth'})}return}
  if(a==='stall'){const d=DG[ui.dg];const g=DGG&&d&&DGG[d.slug];ui.stopen={};if(k==='1'&&g)g.steps.forEach(x=>ui.stopen[x.st?x.st.n:x.n]=1);rerender(true);return}
  if(a==='dfl'){ui.dfloor=+k;ui.dmsel=null;ui.drg=null;ui.dz=1;rerender(true);return}
  if(a==='tmode'){c.tmode=k;save();rerender(true);toast({def:'생존 위주(덜 맞고 안 죽게)로 추천해요',bal:'생존·위협 균형으로 추천해요',off:'위협(TPS) 위주로 추천해요 — 적중·치명타·힘을 먼저 봐요'}[k]);return}
  if(a==='wset'){c.wset=k;save();rerender(true);toast((k==='2h'?'양손 무기 하나로 추천해요':'한손 무기 둘(쌍수)로 추천해요')+((c.lv||1)<DWLV.warrior?' · 쌍수는 '+DWLV.warrior+'레벨에 배워서 그 전엔 둘 다 봐요':''));return}
  if(a==='gmode'){c.gmode=k;save();rerender(true);toast(k==='solo'?'사냥용 기준으로 추천해요':'힐 위주 기준으로 추천해요');return}
  if(a==='bkout'||a==='bklink'){bkEncode({v:1,cur:DB.cur,list:DB.list}).then(code=>{const txt=a==='bklink'?location.origin+location.pathname+(QA?'?qa':'')+'#bk='+code:code;ui.bkcode=txt;rerender(true);
      (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast(a==='bklink'?'링크를 복사했어요. 다른 기기에서 열면 돼요':'백업 코드를 복사했어요')).catch(()=>toast('아래 칸을 길게 눌러 복사하세요'))});return}
  if(a==='syon'){const t=document.querySelector('[data-c=sytok]');const v=t&&t.value.trim();if(!v){toast('토큰을 먼저 붙여 넣으세요');return}toast('연결하는 중…');syConnect(v).then(ok=>{toast(ok?'연결됐어요! 다른 기기에도 같은 토큰을 넣어 주세요':'연결하지 못했어요');rerender(true)});return}
  if(a==='sygo'){if(SBX){toast(SBX_SY);return}toast('맞추는 중…');syPull().then(()=>{toast(SY.err?SY.err:'맞췄어요');rerender(true)});return}
  if(a==='syoff'){SY={};_syK=null;sySave();toast('연결을 끊었어요');rerender(true);return}
  if(a==='symk'){if(SBX){toast(SBX_SY);return}toast('연동 코드를 만드는 중…');syMake().then(ok=>{ui.syqr=ok&&isPC();toast(ok?'만들었어요! 다른 기기에서 링크를 열거나 QR을 찍어 주세요':'만들지 못했어요');rerender(true)});return}
  if(a==='armrq'){const n=(document.querySelector('[data-c=armrqn]')||{}).value||'',rg=(document.querySelector('[data-c=armrgn]')||{}).value||'kr';ui.armreqOpen=1;armReq(rg,n).then(m=>{toast(m);rerender(true)});return}
  if(a==='sycp'){const t=syLink();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('링크를 복사했어요 · 다른 기기에서 열면 연결돼요'),()=>{prompt('이 링크를 복사하세요',t)});return}
  if(a==='syqr'){ui.syqr=!ui.syqr;rerender(true);return}
  if(a==='bkin'){const t=document.querySelector('[data-c=bkin]');if(t&&t.value.trim())bkImport(t.value,k);else toast('코드를 먼저 붙여 넣으세요');return}
  if(a==='dtab'){ui.dtab=k;rerender(true);return}
  if(a==='lf'){ui.lf=k;rerender(true);return}
  if(a==='legdg'){c.legDg=c.legDg||{};if(c.legDg[k])delete c.legDg[k];else c.legDg[k]=Date.now();save();toast(c.legDg[k]?'✓ 깼음으로 표시했어요':'표시를 지웠어요');rerender(true);return}
  if(a==='rk'){c.dk=c.dk||{};const m=c.dk[ui.dg]=c.dk[ui.dg]||{};if(!m._s)m._s=Date.now();if(m[k])delete m[k];else{m[k]=Date.now();toast('✓ '+k+' 잡음')}save();rerender(true);return}
  if(a==='rkgo'){c.dk=c.dk||{};c.dk[ui.dg]={_s:Date.now()};save();toast('시작! 보스 잡으면 ✓ 눌러 주세요');rerender(true);return}
  if(a==='rkend'){const d=DG[ui.dg];if(!d)return;const S=dgState(c,d);const ups=dgEndItems(c,d);
    ui.de={q:new Set(S.left.filter(q=>(c.ql||{})[q.id]).map(q=>q.id)),i:new Set(),res:null};ui.sheet='dgend:'+d.slug;rerender(true);return}
  if(a==='rkclr'){if(c.dk)delete c.dk[ui.dg];save();ui.sheet=null;toast('체크를 지웠어요');rerender(true);return}
  if(a==='deq'||a==='dei'){const S=a==='deq'?ui.de.q:ui.de.i;const v=+k;if(S.has(v))S.delete(v);else{if(a==='dei'){const it=IT.get(v);const bs=bestSlot(it,c);[...S].forEach(o=>{const b2=bestSlot(IT.get(o),c);if(b2&&bs&&b2.s===bs.s)S.delete(o)})}S.add(v)}rerender(true);return}
  if(a==='deok'){const d=DG[k];if(!d)return;const kl=killOf(c,d.slug);const nk=Object.keys(kl).filter(x=>x!=='_s').length;const dur=kl._s?Math.round((Date.now()-kl._s)/60000):0;
    c.dq=c.dq||{};ui.de.q.forEach(id=>{c.dq[id]=1;if(c.ql)delete c.ql[id]});const eqd=[];c.eq=c.eq||{};
    ui.de.i.forEach(id=>{const it=IT.get(id);const b2=it&&bestSlot(it,c);if(b2){c.eq[b2.s]=id;if(b2.s==='main'&&it.sl==='2h')delete c.eq.off;eqd.push(it.nm)}});
    c.dgRuns=c.dgRuns||[];c.dgRuns.unshift({d:d.slug,t:Date.now(),m:dur,k:nk,q:ui.de.q.size,i:eqd.length});c.dgRuns=c.dgRuns.slice(0,30);if(c.dk)delete c.dk[d.slug];save();
    ui.de.res={d:d.slug,dur,nk,nq:ui.de.q.size,eqd};rerender(true);return}
  if(a==='nch'){ui.nch=ui.nch||{};ui.nch[k]=!ui.nch[k];rerender(true);return}
  if(a==='chx'){ui.chopen=ui.chopen||{};ui.chopen[k]=b.dataset.f?false:true;rerender(true);return}
  if(a==='mmgo'&&ui.side){ui.side=false;sideLock(false);clearInterval(sideIv);sideIv=null;document.body.classList.remove('sidem');ui._sideRet=1}
  if(a==='mmgo'&&QDB&&QDB.get(+k)&&!amFocus(+k)){ui.sheet='q:'+k;render();toast('이 지역은 큰 지도가 없어서 퀘스트 창 지도로 보여 줘요');return}
  if(a==='mmgo'){const sq=!!ui._seqGo;if(ui._seqGo)ui._seqGo=0;else ui.amseq=null;ui.amback={seq:sq?1:0,side:ui._sideRet?1:0,sheet:ui.sheet,tab:ui.tab,qmode:ui.qmode,dg:ui.dg,dtab:ui.dtab,y:window.scrollY,id:+k};try{history.pushState({amback:1},'')}catch(e){}ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=+k;ui.amall=0;ui.ampmin=0;ui.amfit=1;if(window.innerWidth<1000){ui.amfull=true;document.body.classList.add('amfull')}/* 폰: 「크게 보기」는 화면 가득 */const FO=amFocus(+k);if(FO&&FO.P[0])ui.am=amFit(FO);render();window.scrollTo(0,0);return}
  if(a==='zq'){ui.qmode='map';ui.mz='?|'+k;ui.mf='now';render();window.scrollTo(0,0);return}
  if(a==='dcs'){const dc=document.querySelector('.dchips');if(dc)dc.scrollBy({left:(+k)*dc.clientWidth*.8,behavior:'smooth'});return}
  if(a==='amc'){if(ui.am&&ui.am.c!==k)ui.am={c:k,z:0,cx:ATL[k].w/2,cy:ATL[k].h/2};ui.amsel=null;rerender(true);return}
  if(a==='amfo'){ui.amfo=!ui.amfo;rerender(true);return}
  if(a==='amtv'){const [li,si]=String(k).split(':').map(Number);const G=(ui._amLegs||[])[li];const sg=G&&G.segs[si];if(!sg||!AM||!ui.am)return;const cc=[sg.P0,sg.P1].some(q=>q.c===ui.am.c)?ui.am.c:sg.P0.c;const P=[sg.P0,sg.P1].filter(q=>q.c===cc);const v=amFitP(P,3,1);if(v){ui.am=v;AM.draw()}return}
  if(a==='amstp'){const R=(AM&&AM.route)||[];if(!R.length)return;ui.amstep=Math.max(0,Math.min((ui.amstep||0)+(+k),R.length-1));const r=R[ui.amstep];if(ui.am&&r)ui.am={c:r.c,z:Math.max(ui.am.z||0,2.6),cx:r.x,cy:r.y};
    ui.amfitleg=1;ui.amhub=null;ui.amsel=null;ui.amzone=null;rerender(true);return}
  if(a==='amall'){ui.amall=!ui.amall;ui.amhub=null;rerender(true);return}
  if(a==='amlv2'){ui.amf=Object.assign({},AMF0,ui.amf||{});ui.amf.lv=k;ui.amsel=null;rerender(true);return}
  if(a==='amback'){amBack(true);return}
  if(a==='ampx'){ui.amsel=null;ui.amhub=null;ui.amzone=null;ui.amq=null;ui.amcl=null;if(AM&&AM.draw)AM.draw();amPanel(null);return}
  if(a==='amdg'){ui.amdg=k||null;if(ui._amp)amPanel(ui._amp);return}
  if(a==='amst'){c.amst=k;save();if(AM&&AM.draw){AM.draw();amPanel(ui.amq?{kind:'focus'}:null)}else rerender(true);return}
  if(a==='amchain'){const cc=me();cc.amchain=amChainOn()?0:1;save();ui.amfit=1;const FO=ui.amq&&amFocus(ui.amq);if(FO&&FO.P[0])ui.am=amFit(FO);if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}return}
  if(a==='amall'){ui.amall=ui.amall?0:1;if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}return}
  if(a==='ampmin'){ui.ampmin=ui.ampmin?0:1;ui.amfit=1;if(AM&&AM.draw)amPanel({kind:'focus'});return}
  if(a==='amchall'){ui.amchall=ui.amchall?0:1;const cc=me();if(!amChainOn()){cc.amchain=1;save()}if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}return}
  if(a==='amstep'){if(!k)return;ui.amseq=null;ui.amq=+k;ui.amfit=1;const FO=amFocus(ui.amq);if(FO&&FO.P[0])ui.am=amFit(FO);if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}else rerender(true);return}
  if(a==='gall'){ui.gall=!ui.gall;rerender(true);return}
  if(a==='gfull'){ui.gfull=!ui.gfull;rerender(true);return}
  if(a==='amq'&&mapSt(me())==='game'&&ui.qmode==='atlas'){ui.amq=k?+k:null;rerender(true);return}
  if(a==='amq'){ui.amq=k?+k:null;ui.amfit=1;ui.amall=0;if(ui.amq){const FO=amFocus(ui.amq);if(FO&&FO.P[0])ui.am=amFit(FO)}if(AM&&AM.draw){AM.draw();amPanel(ui.amq?{kind:'focus'}:null)}return}
  if(a==='amf'){ui.amf=Object.assign({},AMF0,ui.amf||{});ui.amf[k]=ui.amf[k]?0:1;ui.amsel=null;rerender(true);return}
  if(a==='amlv'){ui.amf=Object.assign({},AMF0,ui.amf||{});ui.amf.lv=ui.amf.lv==='all'?'now':'all';ui.amsel=null;rerender(true);return}
  if(a==='armref'){toast('전투정보실 자료 확인 중…');armFetch(true).then(n=>{const A=ARM[c.arm];toast(n<0?'자료를 못 받았어요. 잠시 뒤 다시 해 보세요':n>0?'새 자료로 맞췄어요 (레벨 '+(A&&A.level||'?')+')':'바뀐 게 없어요 · 마지막 갱신 '+armAgo(A&&A.checked))});return}
  if(a==='lh'){ui.lhopen=ui.lhopen||{};const cur=b.closest('.lhr').classList.contains('open');ui.lhopen[k]=!cur;rerender(true);return}
  if(a==='dsp'){ui.dsp=k;rerender(true);return}
  if(a==='dsp2'){c.spec2=k||null;ui.dsp='2';save();if(k)toast('둘째 특성을 정했어요');rerender(true);return}
  if(a==='msok'){c.ms=c.ms||{};c.ms[k]=c.ms[k]?0:1;save();if(c.ms[k])toast('했어요로 표시했어요');rerender(true);return}
  if(a==='trn'){c.trn=c.lv;save();toast('교관에서 배운 걸로 표시했어요');rerender(true);return}
  if(a==='drole'){c.drole=k;save();rerender(true);return}
  if(a==='bo'){ui.bopen=ui.bopen||{};const cur=b.closest('.st').classList.contains('open');ui.bopen[k]=!cur;rerender(true);return}
  if(a==='mh'){ui.mhopen=ui.mhopen||{};const cur=b.closest('.st').classList.contains('open');ui.mhopen[k]=!cur;rerender(true);return}
  if(a==='myprof'){c.profs=c.profs||[];const i=c.profs.indexOf(k);if(i>=0)c.profs.splice(i,1);else{c.profs.push(k);if(c.profs.length>2&&!['요리','응급치료','낚시'].includes(k)){const pri=c.profs.filter(x=>!['요리','응급치료','낚시'].includes(x));if(pri.length>2)c.profs.splice(c.profs.indexOf(pri[0]),1)}}
    const d=b.closest('details.prf');if(d){ui.prfo=ui.prfo||{};ui.prfo[d.dataset.k]=1}save();rerender(true);toast(c.profs.length?'내 전문기술: '+c.profs.join(' · '):'전문기술 선택을 지웠어요');return}
  if(a==='hgo'){ui.tab='quest';ui.qmode=k;rerender(true);window.scrollTo(0,0);return}
  if(a==='rmz'){ui.rmz=k;rerender(true);return}
  if(a==='hubgo'){ui.hopen={};ui.hfocus=k;
    const r=(ui._rmp||[]).find(x=>x.k===k);if(r&&ui.hall!==true&&r.n>3)ui.hall=true;rerender(true);
    setTimeout(()=>{const el=[...document.querySelectorAll('.st[data-hk]')].find(e=>e.dataset.hk===k);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},50);return}
  if(a==='hmore'){ui.hmore=ui.hmore||{};ui.hmore[k]=1;rerender(true);return}
  if(a==='rz'){ui.rz=k||null;ui.hall=false;rerender(true);return}
  if(a==='hubok'){const it=(ui._hubs||{})[k]||[];c.fq=c.fq||{};c.mq=c.mq||{};const prev=it.map(([fk,id])=>[fk,id,c.fq[fk],id?c.mq[id]:undefined]);it.forEach(([fk,id])=>{c.fq[fk]=1;if(id)c.mq[id]=1});ui.hopen=ui.hopen||{};const ho=ui.hopen[k];ui.hopen[k]=false;ui.hfocus=null;save();rerender(true);
    toastUndo(it.length+'개 끝냄으로 표시했어요',()=>{const cc=me();if(!cc)return;prev.forEach(([fk,id,a1,a2])=>{if(a1)cc.fq[fk]=a1;else delete cc.fq[fk];if(id){if(a2)cc.mq[id]=a2;else delete cc.mq[id]}});ui.hopen[k]=ho==null?true:ho;save();rerender(true);toast('되돌렸어요')});return}
  if(a==='hall'){ui.hall=!ui.hall;rerender(true);return}
  if(a==='qsclr'){ui.qsrch='';render();return}
  if(a==='hub'){ui.hopen=ui.hopen||{};const st=b.closest('.st');const cur=st?st.classList.contains('open'):!!ui.hopen[k];ui.hopen[k]=!cur;rerender(true);return}
  if(a==='mzgo'){ui.tab='quest';ui.qmode='map';ui.mc=k.split('|')[0];ui.mz=k;ui.mf='all';ui.sheet=null;render();window.scrollTo(0,0);return}
  if(a==='goz'){ui.tab='quest';ui.qmode='map';ui.mz='?|'+k;ui.mc=null;ui.mf='near';ui.sheet=null;render();window.scrollTo(0,0);return}
  if(a==='dgo'){const fromChip=b.classList.contains('dchip');const sx=fromChip?document.querySelector('.dchips').scrollLeft:0;ui.tab='dungeon';if(ui.dg!==k){ui.stopen={};ui.dfloor=0}ui.dg=k;ui.sheet=null;render();window.scrollTo(0,0);const dc=document.querySelector('.dchips');if(dc){if(fromChip)dc.scrollLeft=sx;else{const on=dc.querySelector('.on');if(on)dc.scrollLeft=on.offsetLeft-20}}return}
  if(a==='dgback'){ui.dg=null;render();window.scrollTo(0,0);return}
  if(a==='dgf'){ui.dgf=k;rerender(true);return}
  if(a==='upf'){ui.upf=k||null;rerender(true);return}
  if(a==='qtab'){ui.qtab=k;rerender(true);return}
  if(a==='pftab'){ui.pftab=k;rerender(true);return}
  if(a==='pft'){ui.pft=k;rerender(true);return}
  if(a==='ahh'){const c=me();if(!c)return;if(!k){ui.ahPk=!ui.ahPk;rerender(true);return}c.ahH=k;ui.ahPk=false;save();ahFetch(true);rerender(true);return}
  if(a==='pfall'){ui.pfall=1;rerender(true);return}
  if(a==='pfcopy'){(navigator.clipboard?navigator.clipboard.writeText(k):Promise.reject()).then(()=>toast('장보기 목록을 복사했어요'),()=>toast('복사를 못 했어요'));return}
  if(a==='pfsk'){const P=PROFS.find(p=>p.id===ui.pf)||PROFS.find(p=>(c.profs||[]).includes(p.ko))||PROFS[0];const v=Math.max(0,Math.min(300,(pfSk(c,P).v||0)+(+k||0)));c.pfSk=c.pfSk||{};c.pfSk[P.ko]=v;save();rerender(true);return}
  if(a==='gqon'){if(c.gearOn)delete c.gearOn;else c.gearOn=1;save();toast(c.gearOn?'🎯 로드맵 템 퀘스트를 지금 구간 동선에 넣었어요':'🎯 로드맵 템 퀘스트를 동선에서 뺐어요');rerender(true);return}
  if(a==='rpon'){const O=c.repOn=c.repOn||{};const was=!!O[k];if(was)delete O[k];else O[k]=1;if(!Object.keys(O).length)delete c.repOn;save();toast(was?'🏅 '+facNm(+k,c)+' 퀘스트를 동선에서 뺐어요':'🏅 '+facNm(+k,c)+' 퀘스트를 지금 구간 동선에 넣었어요 · 이동 시간으로 순서를 다시 짰어요');rerender(true);return}
  if(a==='bdg'){const O=c.prepOff=c.prepOff||{};const was=!!O[k];if(was)delete O[k];else O[k]=1;if(!Object.keys(O).length)delete c.prepOff;save();toast(was?'🏰 '+k+' 던전을 동선에 다시 넣었어요':'🏰 '+k+' 던전을 동선에서 뺐어요 · 다시 누르면 넣어요');rerender(true);return}
  if(a==='prepdg'){const O=c.prepOff=c.prepOff||{};if(O[k])delete O[k];else{if(!(ui._pdgs||[]).some(d=>d!==k&&!O[d])){toast('던전 하나는 남겨 두세요');return}O[k]=1}save();rerender(true);return}
  if(a==='rtgm'){ui.rtgm=1;rerender(true);return}
  if(a==='gsub'){ui.gsub=k;ui.gslot=null;ui.gmore=0;rerender(true);return}
  if(a==='gmore'){ui.gmore=1;rerender(true);return}
  if(a==='cmpadd'){const id=+k;c.cmp=c.cmp||[];const i=c.cmp.indexOf(id);if(i>=0){c.cmp.splice(i,1);toast('비교에서 뺐어요')}else{c.cmp.push(id);if(c.cmp.length>3)c.cmp.shift();toast('⚖ 비교에 담았어요 ('+c.cmp.length+'/3) · 장비 › 비교')}save();rerender(true);return}
  if(a==='cmpgo'){ui.sheet=null;ui.tab='gear';ui.gsub='cmp';ui.gslot=null;render();window.scrollTo(0,0);return}
  if(a==='cmpsp'){ui.cmpsp=k;rerender(true);return}
  if(a==='cmpq'){const P=String(k).split(':');/* 셋째 칸 = 점수 기준 특성(던전 템 탭 특성별 칸) · 장비 탭 둘째 특성 화면에서 열면 둘째 특성 — 예전엔 첫째 특성 점수로 열렸음 */if(P[2])ui.cmpsp=P[2];else if(ui.tab==='gear'&&dspOn(me()))ui.cmpsp=dspView(me()).spec;ui.sheet='cmp:'+P[0]+':'+P[1];rerender(true);return}
  if(a==='cmpslot'){ui.cmpslot=k;const own=c.bag?bagAll(c).filter(x=>x.ok&&fits(x.it,k,c)&&x.g>.5).map(x=>x.it.id):[];const rec=bestFor(c,k,c.lv,ui.ifil).map(x=>x.it.id).filter(id=>!own.includes(id));
    c.cmp=own.slice(0,1).concat(rec).slice(0,3);if(!c.cmp.length){const cur=eqIt(c,k);const alt=cands(c,k,c.lv,ui.ifil).filter(x=>!cur||x.it.id!==cur.id).sort((a,b)=>b.s-a.s).slice(0,2).map(x=>x.it.id);c.cmp=alt.length?alt:(cur?[cur.id]:[]);toast(SLOT_KO[k]+' · 지금 게 제일 좋아요 👍 '+(alt.length?'다음 후보와 견줘요':''))}save();rerender(true);
    setTimeout(()=>{const t=document.querySelector('.cmpc .cmpt,.cmpc table');if(t&&t.getBoundingClientRect().top>innerHeight-80)t.scrollIntoView({behavior:'smooth',block:'start'})},30);return}
  if(a==='fro'){ui.fropen=ui.fropen||{};ui.fropen[k]=!ui.fropen[k];rerender(true);return}
  if(a==='frsp'){const [kk,sp]=k.split('|');c.frsp=c.frsp||{};c.frsp[kk]=sp;save();rerender(true);return}
  if(a==='frmore'){ui.frmore=k;rerender(true);return}
  if(a==='libck'){c.lib=c.lib||{};if(c.lib[k])delete c.lib[k];else c.lib[k]=1;save();rerender(true);return}
  if(a==='dmob'){ui.dmob=ui.dmob===0?1:0;rerender(true);return}
  if(a==='dgrp'){ui.dgrp=ui.dgrp===0?1:0;rerender(true);return}
  if(a==='dpkgo'){const d=DG[k];if(!d)return;c.pdg=c.pdg||[];if(!c.pdg.includes(k))c.pdg.push(k);const nm=d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');if(c.prepOff&&c.prepOff[nm])delete c.prepOff[nm];save();ui.tab='quest';ui.qmode='rec';ui.pz=null;ui.sheet=null;rerender(true);window.scrollTo(0,0);toast('레벨업 동선에 '+nm+' 받을 퀘스트를 넣었어요');return}
  if(a==='dmust'){ui.stopen=ui.stopen||{};ui.stopen[k]=1;rerender(true);setTimeout(()=>{const e=document.getElementById('stp-'+k);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})},60);return}
  if(a==='d3'){ui.d3=+k;ui.dfloor=0;ui.dmsel=null;ui.drg=null;rerender(true);return}
  if(a==='mobi'){ui.dmsel=ui.dmsel===k?null:k;const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;rerender(true);const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=sx;v2.scrollTop=sy;
      /* 확대 중이면 고른 풀·무리가 지도 가운데 오게 */
      const t=ui.dmsel&&v2.classList.contains('zm')&&v2.querySelector('.mpn.on,.mpk.on');if(t){const r=t.getBoundingClientRect(),rv=v2.getBoundingClientRect();v2.scrollLeft+=r.left+r.width/2-(rv.left+rv.width/2);v2.scrollTop+=r.top+r.height/2-(rv.top+rv.height/2)}}if(ui.dmsel){const e=document.querySelector('.mobcard');if(e&&e.getBoundingClientRect().bottom>innerHeight)e.scrollIntoView({block:'nearest',behavior:'smooth'})}return}
  if(a==='mobx'){ui.dmsel=null;const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;rerender(true);const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=sx;v2.scrollTop=sy}return}
  if(a==='dggretry'){dggLoad(true);rerender(true);return}
  /* 지도 건너뛰기(키보드): 몹 단추 150여 개를 Tab으로 지나가지 않고 풀 목록·보스 동선으로 */if(a==='dskip'){/* 지금 풀 줄 → 첫 풀 줄 → 풀 카드 단추 순서로(보스 동선은 첫 단계) */const t=(dpmOn()?['.mdt .mdl li.on [data-a="dpsel"]','.mdt .mdl [data-a="dpsel"]','.pplan button']:['.dgR .rrh','.dgR button']).map(q=>document.querySelector(q)).find(Boolean);if(t)try{t.focus()}catch(_){}return}
  if(a==='dretry'){dRetry(true);toast('다시 받는 중이에요…');rerender(true);return}
  /* 크게 보기: 폰 뒤로 가기·Esc로 닫힘(퀘스트 지도 「크게 보기」와 같게) — 예전엔 뒤로 가기를 누르면 앱을 나가 버렸음 */
  if(a==='dfs'){ui.dfs=!ui.dfs;if(ui.dfs){try{history.pushState({dfs:1},'')}catch(e){}}else if(history.state&&history.state.dfs){try{history.back()}catch(e){}}rerender(true);return}
  if(a==='dpall'){ui.dpall=!ui.dpall;rerender(true);return}
  if(a==='dpm'){ui.dpm=k==='1';ui.drp=k==='2'?1:0;if(!ui.drp)rpPlay(0);ui.dmsel=null;
    if(ui.drp){if(DGX&&DGX.rp){ui.dfloor=DGX.rp.fl;if(innerWidth<700&&(ui.dz||1)<2.5)ui.dz=2.5}RP.ck=null;rrMap();setTimeout(()=>rpFollow(true),60);return}
    /* 이 층에 풀이 하나도 없으면 지금 풀이 있는 층으로 */
    if(ui.dpm&&DGX&&DGX.P){const fi=ui.dfloor||0;const has=DGX.P.p.some((x,j)=>planMs(DGX.P,j).some(y=>y[3]===fi));const L=planMs(DGX.P,Math.min(ui.dpkI||0,DGX.P.p.length-1));if(!has&&L.length)ui.dfloor=L[0][3]}if(ui.dpm&&innerWidth<700&&(ui.dz||1)<2.5)ui.dz=2.5;rrMap(true);setTimeout(()=>rrMap(true),400);return}
  if(a==='dpk'){if(Date.now()-(ui._lsoAt||0)<450)return;/* 올가미를 끝낸 손가락이 몹 위에서 떨어지며 생기는 클릭 */const fi=+k.split(':')[0];const P0=DGX&&DGX.pl?DGX.P:null;const c0=P0&&P0.p[P0.k]||[];
    /* MDT처럼 Ctrl(⌘)+누르기 = 누른 자리에서 가장 가까운 몹 하나만 */if(e&&(e.ctrlKey||e.metaKey)){const [fi2,i2]=k.split(':').map(Number);const m2=DGX.fl[fi2].mob.p[i2];if(m2&&m2[9]&&m2[9].length>1){const w=b.closest('.mapw').getBoundingClientRect();const px=(e.clientX-w.left)/w.width*100,py=(e.clientY-w.top)/w.height*100;let bj=0,bd=1e9;m2[9].forEach((q,j)=>{const d=Math.hypot((q[0]-px)*w.width,(q[1]-py)*w.height);if(d<bd){bd=d;bj=j}});dpMobToggle(k+':'+bj);rrMap();return}}
    /* MDT처럼 Shift+누르기 = 이 무리로 다음 새 풀(안 묶인 무리만) */if(e&&e.shiftKey&&DGX.I[k]==null){dgPlanEdit(P=>{const cur=P.p[P.k];if(cur&&!cur.length)cur.push(k);else{P.p.splice(P.k+1,0,[k]);P.k=P.k+1}delete P.auto2;delete P.rp});rrMap();return}
    /* 지금 풀이 다른 층에만 있으면: 이미 풀에 든 무리는 그 풀을 고르고, 아니면 이 층에 새 풀을 만들어 넣음 — 예전엔 풀 없는 층(놈리건 1층 등)에서 누른 무리가 다른 층의 지금 풀에 말없이 붙어 층을 넘는 풀이 됐음 */
    if(c0.length&&!c0.some(x=>kFl(x)===fi)){const own=DGX.I[k];if(own!=null){ui.dpkI=own;rrMap();return}
      dgPlanEdit(P=>{const fl0=ks=>ks.length?Math.min(...ks.map(kFl)):1e9;let ins=-1;P.p.forEach((ks,j)=>{if(ks.some(x=>kFl(x)===fi))ins=j+1});if(ins<0){ins=P.p.findIndex(ks=>fl0(ks)>fi&&fl0(ks)<1e9);if(ins<0)ins=P.p.length}P.p.splice(ins,0,[k]);P.k=ins;delete P.auto2;delete P.rp});rrMap();return}
    dgPlanEdit(P=>{const cur=P.p[P.k]||(P.p[P.k]=[]);const at=cur.indexOf(k);const split=P.p.some(x=>x.some(y=>y.startsWith(k+':')))||(P.x||[]).some(y=>y.startsWith(k+':'));if(at>=0&&!split)cur.splice(at,1);else dpPackTo(P,k,P.k);delete P.auto2;delete P.rp});rrMap();return}
  if(a==='dpsel'&&DGX&&DGX.P){const P=DGX.P;const j=+k;const S0=mdSelOf(P);const md=e&&(e.ctrlKey||e.metaKey),sh=e&&e.shiftKey;
    if(md||sh||(S0&&S0.m)){const cur=ui.dpkI||0;const S=S0||{s:DGX.slug+'|'+dpRoutes(DGX.c,DGX.slug).i,j:[cur],a:cur};if(S0&&S0.m&&!md&&!sh){const i=S.j.indexOf(j);if(i>=0)S.j.splice(i,1);else S.j.push(j)}
      else if(sh){const a0=S.a!=null?S.a:cur;S.j=[];for(let x=Math.min(a0,j);x<=Math.max(a0,j);x++)S.j.push(x)}else{const i=S.j.indexOf(j);if(i>=0&&S.j.length>1)S.j.splice(i,1);else if(i<0)S.j.push(j);S.a=j}
      S.j.sort((x,y)=>x-y);ui.mdSel=S.j.length||S.m?S:null;ui.dpMenu=null;rrMap();return}
    if(S0)ui.mdSel=null}
  if(a==='dpsm'){ui.mdSel={s:DGX.slug+'|'+dpRoutes(DGX.c,DGX.slug).i,j:[+k],a:+k,m:1};ui.dpMenu=null;rrMap();return}
  if(a==='dpsx'){ui.mdSel=null;rrMap();return}
  if(a==='dpsmg'||a==='dpscl'||a==='dpsdl'){const P0=DGX&&DGX.P;const S=P0&&mdSelOf(P0);if(!S)return;const J=S.j.slice();ui.mdSel=null;
    dgPlanEdit(P=>{if(a==='dpsmg'){const t=J[0];J.slice(1).forEach(j=>{P.p[t]=P.p[t].concat(P.p[j])});J.slice(1).reverse().forEach(j=>P.p.splice(j,1));P.k=t}
      else if(a==='dpscl'){J.forEach(j=>{P.p[j]=[]});P.k=J[0]}else{J.slice().reverse().forEach(j=>P.p.splice(j,1));P.k=Math.max(0,Math.min(J[0],P.p.length-1))}delete P.auto2;delete P.rp});
    toast(a==='dpsmg'?'풀 '+J.map(j=>j+1).join('·')+'을 '+(J[0]+1)+'번 풀 하나로 합쳤어요':a==='dpscl'?'풀 '+J.length+'개를 비웠어요':'풀 '+J.length+'개를 지웠어요');dpFloor();rrMap(true);return}
  if(a==='dpn'||a==='dpsel'){const P=DGX&&DGX.P;if(!P)return;const cur=ui.dpkI||0;let j=a==='dpn'?cur+(+k):+k;
    /* 비워 둔 지금 풀(＋ 새 풀)을 떠나면 저장에서도 빼고 뒤 번호를 하나 당김 */if(j!==cur&&DGX.pl&&P.p.length>1&&P.p[cur]&&!P.p[cur].length){if(j>cur)j--;j=Math.max(0,Math.min(j,P.p.length-2));dgPlanEdit(Q=>{Q.p.splice(Q.k,1);Q.k=j})}
    else ui.dpkI=Math.max(0,Math.min(j,P.p.length-1));dpFloor();rrMap(true);return}
  if(a==='rpp'){const R=DGX&&DGX.rp;if(!R)return;if(!RP.on&&RP.t>=R.dur-1)RP.t=0;rpPlay(!RP.on);return}
  if(a==='rpn'||a==='rpj'||a==='rpts'){const R=DGX&&DGX.rp;if(!R)return;let t;
    if(a==='rpts')t=+k;else if(a==='rpj')t=R.mp[+k]?R.mp[+k].t[0]-3:0;
    else{const T=R.mp.map(p=>p.t[0]-3);if(+k>0){const j=T.findIndex(x=>x>RP.t+1);t=j<0?R.dur:T[j]}else{let j=-1;T.forEach((x,i)=>{if(x<RP.t-2)j=i});t=j<0?0:T[j]}}
    RP.t=Math.max(0,Math.min(R.dur,t));rpDraw();rpFollow(true);return}
  if(a==='rpall'){ui.rpAll=!ui.rpAll;rrMap();return}
  if(a==='rpj10'){const R=DGX&&DGX.rp;if(!R)return;RP.t=Math.max(0,Math.min(R.dur,RP.t+(+k)));rpDraw();rpFollow(false);return}
  if(a==='rptab'){ui.rpTab=k;RP.sideAt=0;rpDraw();return}
  if(a==='rpmt'){ui.rpMt=k;RP.sideAt=0;rpDraw();return}
  if(a==='dzr'){const f=DGX&&DGX.fl&&DGX.fl[ui.dfloor||0];if(!f)return;if(+k<0){ui.drg=null;ui.dz=1;rrMap();return}zoomRegion(f,+k);return}
  if(a==='rps'){RP.sp=+k||30;document.querySelectorAll('[data-a=rps]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));return}
  if(a==='dpadd'){dgPlanEdit(P=>{P.p.splice(P.k+1,0,[]);P.k=P.k+1;delete P.auto2;delete P.rp});rrMap();return}
  if(a==='dpmerge'){dgPlanEdit(P=>{if(P.k>0){P.p[P.k-1]=P.p[P.k-1].concat(P.p[P.k]);P.p.splice(P.k,1);P.k--}delete P.auto2;delete P.rp});dpFloor();rrMap(true);return}
  if(/^mb/.test(a)&&ui.mbm){const B=ui.mbm;
    const inM=mbInM();if(a==='mbx'){ui.mbm=null;ui.mbInfo=0;rrMap();if(inM)mbBack(B.k);return}if(a==='mbinfo'){ui.mbInfo=!ui.mbInfo;rrMap();return}if(a==='mbsc'){B.sc=k;rrMap();return}
    const boss=B.k.slice(0,2)==='b:';const f=DGX.fl[B.fi];const m=!boss&&f.mob.p[+B.k.split(':')[1]];const multi=m&&m[9]&&m[9].length>1;const scm=multi&&B.sc==='mob';const mk=B.k+':'+(B.j||0);
    if(a==='mbmk'){const tk=multi?mk:B.k+':0';dgPlanEdit(P=>{P.mk=P.mk||{};const I=planIdx(P);const pullOf=x=>{if(I[x]!=null)return I[x];if((P.x||[]).includes(x))return -1;const v=I[mkPack(x)];return v==null?-1:v};const tp=pullOf(tk);
      /* 같은 풀 안에서는 표식 하나에 몹 하나(게임에서도 표식은 한 마리에만) */Object.keys(P.mk).forEach(x=>{if(+k&&x!==tk&&P.mk[x]===+k&&tp>=0&&pullOf(x)===tp)delete P.mk[x]});if(+k)P.mk[tk]=+k;else delete P.mk[tk]});ui.mbm=null;rrMap();if(inM)mbBack(B.k);return}
    const to=a==='mbin'?'cur':a==='mbout'?-1:k;
    dgPlanEdit(P=>{let j=to==='cur'?P.k:to==='new'?-9:+to;if(j===-9){P.p.splice(P.k+1,0,[]);P.k=P.k+1;j=P.k}
      if(boss){P.p.forEach(x=>{const i=x.indexOf(B.k);if(i>=0)x.splice(i,1)});if(j>=0)(P.p[j]=P.p[j]||[]).push(B.k)}
      else if(scm)dpMobTo(P,mk,j);else dpPackTo(P,B.k,j);if(a==='mbto'&&j>=0)P.k=j;delete P.auto2;delete P.rp});
    ui.mbm=null;toast(a==='mbout'?'뺐어요':a==='mbin'?'지금 풀에 넣었어요':'풀 '+((ui.dpkI||0)+1)+'로 옮겼어요');dpFloor();rrMap();if(inM)mbBack(B.k);return}
  if(a==='drt'){if(k==='bar'){ui.drOpen=!ui.drOpen;if(!ui.drOpen)ui.drT=null;else if(!ui.drT)ui.drT='pen';rrMap();return}ui.drT=ui.drT===k?null:k;ui.dnPop=null;rrMap();if(ui.drT)toast({pen:'펜: 지도에 끌어 그리기',line:'선: 처음과 끝을 이어 끌기',arrow:'화살표: 끌어서 방향 그리기',note:'메모: 놓을 자리를 톡',erase:'지우개: 지울 그림을 톡 또는 문지르기'}[ui.drT]+' · 두 손가락으로 지도 밀기');return}
  if(a==='drc'){ui.drC=k;if(!ui.drT||ui.drT==='erase'||ui.drT==='note')ui.drT='pen';rrMap();return}
  if(a==='drw'){ui.drW=+k;if(!ui.drT||ui.drT==='erase'||ui.drT==='note')ui.drT='pen';rrMap();return}
  if(a==='drclr'){const P=DGX&&DGX.P;if(!P||!(P.o||[]).length){toast('지운 그림이 없어요');return}dgPlanEdit(Q=>{Q.o=[]});toast('그림을 다 지웠어요 — 되돌리기로 살릴 수 있어요');rrMap();return}
  if(a==='dnote'){if(Date.now()-(ui._lsoAt||0)<300)return;ui.dnPop=+k<0||ui.dnPop===+k?null:+k;ui.dnNew=0;rrMap();return}
  if(a==='dnsave'){const t=document.querySelector('.dnpop textarea');const v=(t&&t.value||'').slice(0,200);dgPlanEdit(P=>{if(P.o&&P.o[+k])P.o[+k].s=v});ui.dnPop=null;ui.dnNew=0;rrMap();return}
  if(a==='dndel'){dgPlanEdit(P=>{if(P.o)P.o.splice(+k,1)});ui.dnPop=null;rrMap();return}
  if(a==='dprt'){const R=dpRoutesW();ui.dpImpErr=null;
    if(k==='m'){ui.dpRt=ui.dpRt==='m'?'':'m';rrMap();return}if(k==='x'){ui.dpRt='';rrMap();return}
    if(k==='new'){R.L.push({n:'루트 '+(R.L.length+1)});dpSwitch(R.L.length-1);ui.dpRt='';toast('새 루트를 만들었어요 — 지도에서 몹을 둘러 그려 묶으세요');rrMap();return}
    if(k==='dup'){const cp=dpCurCopy();R.L.push({n:((R.L[R.i]||{}).n||'루트')+' 복사',p:cp});dpSwitch(R.L.length-1);ui.dpRt='';toast('지금 루트를 복사했어요');rrMap();return}
    if(k==='ren'||k==='del'||k==='imp'){ui.dpRt=k;rrMap();if(k!=='del'){const t=document.querySelector(k==='ren'?'.mdri':'.mdrin');if(t){t.focus();if(k==='ren')t.select()}}return}
    if(k==='rensave'){const t=document.querySelector('.mdri');const v=(t&&t.value||'').trim().slice(0,24);if(v){R.L[R.i].n=v;save()}ui.dpRt='';rrMap();return}
    if(k==='delok'){if(R.L.length>1){const nm=R.L[R.i].n;R.L.splice(R.i,1);const j=Math.max(0,R.i-1);const nx=R.L[j].p;if(nx)DGX.c.dgp[DGX.slug]=nx;else if(DGX.c.dgp)delete DGX.c.dgp[DGX.slug];delete R.L[j].p;R.i=j;ui.dpkI=0;if(ui.dpUndo)delete ui.dpUndo[DGX.slug];if(ui.dpRedo)delete ui.dpRedo[DGX.slug];save();dpFloor();toast('「'+nm+'」 루트를 지웠어요')}ui.dpRt='';rrMap();return}
    if(k==='exp'){ui.dpRt='exp';ui.dpExp=null;rrMap();const P=dgPlan(DGX.c,DGX.slug,DGX.fl);bkEncode({t:'route',v:1,d:DGX.slug,s:dgSig(DGX.fl),n:(R.L[R.i]||{}).n||'루트',p:P.p.filter(x=>x.length),o:(P.o||[]).length?P.o:undefined,x:(P.x||[]).length?P.x:undefined,mk:P.mk&&Object.keys(P.mk).length?P.mk:undefined}).then(code=>{ui.dpExp=code;const t=document.querySelector('.mdrc');if(t)t.value=code});return}
    /* 보관한 예전 계획: 새 루트로 꺼내기(지금 몹 자료에 없는 키만 빼고 그대로 — 바뀐 층은 몹이 어긋날 수 있어 알림) · 지우기 */
    if(k==='old'){ui.dpRt='old';rrMap();return}
    if(/^old(get|del):\d+$/.test(k)){const i=+k.split(':')[1];const L=(DGX.c.dgpOld||{})[DGX.slug]||[];const x=L[i];if(!x){ui.dpRt='';rrMap();return}
      if(k.startsWith('olddel')){/* 두 번 눌림(더블클릭·빠른 두 번 탭)에 다음 칸까지 지워지던 것 막기 + 되돌리기 */if(ui._odAt&&Date.now()-ui._odAt<700)return;ui._odAt=Date.now();const c0=DGX.c,sl=DGX.slug,x0=L.splice(i,1)[0];if(!L.length)delete c0.dgpOld[sl];save();ui.dpRt=L.length?'old':'';rrMap();
        toastUndo('보관한 예전 계획을 지웠어요',()=>{c0.dgpOld=c0.dgpOld||{};const L2=c0.dgpOld[sl]=c0.dgpOld[sl]||[];L2.splice(Math.min(i,L2.length),0,x0);save();if(DGX&&DGX.slug===sl&&ui.dpRt==='old')rrMap()});return}
      const fl=DGX.fl,sig=dgSig(fl),S=String(x.s||'').split('.'),N=sig.split('.');const ok=kk=>dpKeyOk(fl,kk);const P0=JSON.parse(JSON.stringify(x.p||{}));
      const P={s:sig,p:(P0.p||[]).map(ks=>Array.isArray(ks)?ks.filter(ok):[]).filter(ks=>ks.length),lv:P0.lv||2};if(Array.isArray(P0.x)){const X=P0.x.filter(ok);if(X.length)P.x=X}
      if(P0.mk){const M={};for(const kk in P0.mk){const q=kk.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):kk))M[kk]=P0.mk[kk]}if(Object.keys(M).length)P.mk=M}if(Array.isArray(P0.o)){const O=P0.o.filter(o=>o&&fl[o.f]);if(O.length)P.o=O}
      if(!P.p.length&&!P.x&&!P.mk&&!P.o){toast('몹 자료가 바뀌어 이 계획에서 꺼낼 풀이 없어요');return}
      /* 알림은 바뀐 층 중 꺼낸 몹이 실제로 있는 층만 */const usd=new Set();[...P.p.flat(),...(P.x||[]),...Object.keys(P.mk||{})].forEach(kk=>{kk=String(kk);if(kk[0]!=='b')usd.add(+kk.split(':')[0])});
      const chg=N.map((n,fi)=>S[fi]===n||!usd.has(fi)?-1:fi).filter(fi=>fi>=0);if(chg.length)P.rest={fl:chg};if(!P.p.length)P.p=[[]];
      const Rt=dpRoutesW();Rt.L.push({n:String(x.n||'내 루트').slice(0,19)+' (예전)',p:P});dpSwitch(Rt.L.length-1);ui.dpRt='';dpFloor();
      toast('예전 계획을 새 루트로 꺼냈어요'+(chg.length?' — '+chg.map(fi=>(fi+1)+'층').join('·')+'은 몹 자료가 바뀌어 어긋날 수 있어요':''));rrMap(true);return}
    if(k==='aexp'){ui.dpRt='aexp';ui.dpAx=wfpCode(dgPlan(DGX.c,DGX.slug,DGX.fl));rrMap();return}
    if(k==='fexp'){if(!fdtOk())return;ui.dpRt='fexp';ui.dpExp=null;ui.dpFn=0;ui.dpFi=null;rrMap();const P=dgPlan(DGX.c,DGX.slug,DGX.fl);fdtExport((R.L[R.i]||{}).n,P).then(r=>{ui.dpExp=r.code;ui.dpFn=r.n;ui.dpFi=r;if(ui.dpRt==='fexp')rrMap()},er=>{ui.dpExp=(er&&er.message)||'만들지 못했어요';rrMap()});return}
    if(k==='copy'){const t=document.querySelector('.mdrc');const v=t&&t.value;if(!v||!/^(WF1|WFP1;|!~FDT1~)/.test(v))return;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('루트 코드를 복사했어요'),()=>{t.select();toast('코드를 길게 눌러 복사하세요')});return}
    if(k==='impok'){const t=document.querySelector('.mdrin');const v=(t&&t.value||'').trim();if(!v){ui.dpImpErr='코드를 붙여 넣어 주세요';rrMap();return}
      if(/^!~FDT1~/.test(v)){fdtImport(v).then(r=>{ui.dpRt='';toast('FDT 루트를 가져왔어요 · 풀 '+r.n+'개'+(r.k?' · 표식 '+r.k:'')+(r.o?' · 그림 '+r.o:'')+(r.skip?' (이 앱 지도에 없는 몹 '+r.skip+'마리는 뺐어요)':''));rrMap()},er=>{ui.dpRt='imp';ui.dpImpErr=(er&&er.message)||'FDT 코드를 읽지 못했어요';rrMap();const t2=document.querySelector('.mdrin');if(t2)t2.value=v});return}
      dpImport(v).then(r=>{ui.dpRt='';toast('루트를 가져왔어요 · 풀 '+r.n+'개'+(r.lost?' (몹 자료가 바뀐 층의 몹 '+r.lost+'개는 뺐어요)':''));rrMap()},er=>{ui.dpRt='imp';ui.dpImpErr=er&&er.message&&!/bad|JSON|atob|Unexpected|token/i.test(er.message)?er.message:'코드를 읽지 못했어요 — 앞뒤 빠진 글자가 없는지 봐 주세요';rrMap();const t2=document.querySelector('.mdrin');if(t2)t2.value=v});return}
    return}
  if(a==='dpmenu'){ui.dpMenu=+k<0||ui.dpMenu===+k?null:+k;if(ui.dpMenu!=null&&ui.dpMenu!==(ui.dpkI||0)){ui.dpkI=ui.dpMenu;dpFloor()}rrMap();return}
  if(a==='dpins'){dgPlanEdit(P=>{const at=+k<0?P.k:P.k+1;P.p.splice(at,0,[]);P.k=at;delete P.auto2;delete P.rp});rrMap();return}
  if(a==='dpmergd'){dgPlanEdit(P=>{if(P.k<P.p.length-1){P.p[P.k]=P.p[P.k].concat(P.p[P.k+1]);P.p.splice(P.k+1,1)}delete P.auto2;delete P.rp});rrMap(true);return}
  if(a==='dpclr'){dgPlanEdit(P=>{P.p[P.k]=[];delete P.auto2;delete P.rp});toast('풀을 비웠어요 — 지도에서 몹을 둘러 그리거나 눌러 다시 채우세요');rrMap();return}
  if(a==='dpmv'){dgPlanEdit(P=>{const j=P.k+(+k);if(j<0||j>=P.p.length)return;const t=P.p[j];P.p[j]=P.p[P.k];P.p[P.k]=t;P.k=j;delete P.auto2;delete P.rp});dpFloor();rrMap(true);return}
  if(a==='dpdel'){dgPlanEdit(P=>{P.p.splice(P.k,1);P.k=Math.max(0,P.k-1);delete P.auto2;delete P.rp});dpFloor();rrMap(true);return}
  if(a==='dpauto'){const v=+k;dgPlanEdit(P=>{P.p=dgAuto(DGX.fl,v);P.lv=v;P.auto2=1;delete P.rp;delete P.x;P.k=0});/* 1풀이 있는 층으로 */dpFloor();toast('자동 묶기: '+DPS[v].t+' — 지도에서 눌러 더 고칠 수 있어요');rrMap();return}
  if(a==='dprp'){const R=DGX&&DGX.rp;if(!R||!R.mp)return;dgPlanEdit(P=>{P.p=R.mp.map(mp=>mp.k.map(i=>R.fl+':'+i));P.rp=1;delete P.auto2;delete P.x;P.k=0});ui.dfloor=R.fl;toast('실제 판처럼: 지도 풀 '+R.mp.length+'개를 잡은 순서대로 넣었어요 — 지도에서 눌러 더 고칠 수 있어요');rrMap(true);return}
  if(a==='dpreset'){if(DGX&&c.dgp&&c.dgp[DGX.slug]){dpUndoPush();dpKeep(c,DGX.slug,DGX.fl);delete c.dgp[DGX.slug];save()}ui.dpkI=0;toast('풀을 모두 지웠어요 — 「되돌리기」로 되살릴 수 있어요');rrMap();return}
  if(a==='dpundo'||a==='dpredo'){if(!DGX||!DGX.c)return;const F=dpStk(a==='dpundo'?'dpUndo':'dpRedo'),T=dpStk(a==='dpundo'?'dpRedo':'dpUndo');const u=F.pop();if(!u)return;T.push(dpSnap());dpApply(u);dpFloor();toast(a==='dpundo'?'되돌렸어요':'다시 했어요');rrMap(true);return}
  if(a==='dptool'){ui.dpTool=ui.dpTool==='pan'?'lasso':'pan';rrMap();return}
  if(a==='dzm'){const v=document.querySelector('.mapv');const fx=v&&v.scrollWidth>v.clientWidth?(v.scrollLeft+v.clientWidth/2)/v.scrollWidth:.5,fy=v&&v.scrollHeight>v.clientHeight?(v.scrollTop+v.clientHeight/2)/v.scrollHeight:.5;
    /* 구역 칩이 정한 확대(예: 2.37배)에서도 ＋는 더 크게, −는 더 작게 */const L=[1,1.6,2.5,4];const z=ui.dz||1;let j;if(+k>0){j=L.findIndex(x=>x>z+.01);if(j<0)j=L.length-1}else{j=-1;L.forEach((x,i)=>{if(x<z-.01)j=i});if(j<0)j=0}ui.dz=L[j];ui.drg=null;rerender(true);
    const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=fx*v2.scrollWidth-v2.clientWidth/2;v2.scrollTop=fy*v2.scrollHeight-v2.clientHeight/2}return}
  if(a==='fvs'){ui.fvs=k;rerender(true);return}
  if(a==='legg'){ui.legg=k;rerender(true);return}
  if(a==='legck'){/* 계정 도전: 어느 캐릭터에서 했어도 ✓라서, 풀 때는 모든 캐릭터에서 풂(고친 시각도 올려 연동에서 이기게) */const on=DB.list.some(ch=>(ch.legC||{})[k]);if(on){DB.list.forEach(ch=>{if(ch.legC&&ch.legC[k]){delete ch.legC[k];ch._t=Date.now()}})}else{c.legC=c.legC||{};c.legC[k]=1}save();rerender(true);return}
  if(a==='legclr'){c.legP={};save();rerender(true);return}
  if(a==='legrec'){c.legP={'1-0':5,'1-3':5,'1-1':5};save();toast('충분한 휴식 5 · 재능 5 · 모험의 전율 5 — 1점 남아요');rerender(true);return}
  if(a==='legp'){const [t,i]=k.split('-').map(Number);const T=D_LEG.tree[t],nd=T.n[i];c.legP=c.legP||{};const P=c.legP;const cur=P[k]||0;
    if(legLow(c,t,nd[1])<D_LEG.tierNeed[nd[1]]){toast('이 줄은 '+T.t+' 트리 앞줄에 '+D_LEG.tierNeed[nd[1]]+'점을 먼저 넣어야 열려요');return}
    if(cur>=nd[2]){P[k]=0;[1,2].forEach(tier=>{if(legLow(c,t,tier)<D_LEG.tierNeed[tier])T.n.forEach((m,j)=>{if(m[1]===tier)P[t+'-'+j]=0})})}
    else{const used=Object.values(P).reduce((s,v)=>s+(v||0),0);if(used>=D_LEG.cap){toast('한 캐릭터는 '+D_LEG.cap+'점까지예요');return}P[k]=cur+1}
    Object.keys(P).forEach(x=>{if(!P[x])delete P[x]});save();rerender(true);return}
  if(a==='dvp'){ui.dvp=k;rerender(true);return}
  if(a==='libf'){ui.libf=k;rerender(true);return}
  if(a==='waycp'){(navigator.clipboard?navigator.clipboard.writeText(k):Promise.reject()).then(()=>toast('복사했어요 · '+k),()=>toast(k));return}
  if(a==='frcopy'){const t=frText(k);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('복사했어요 · 디스코드·카톡에 붙여 넣으세요')).catch(()=>{ui.sheet=null;prompt('복사해서 쓰세요',t)});return}
  if(a==='nogo'){const id=+k;c.nogo=c.nogo||[];if(!c.nogo.includes(id))c.nogo.push(id);const it=IT.get(id);toast('🚫 '+(it?it.nm:'')+' 뺐어요 · 다음 추천을 넣었어요');save();rerender(true);return}
  if(a==='nogoclr'){c.nogo=k==='*'?[]:(c.nogo||[]).filter(id=>{const it=IT.get(id);return !(it&&fits(it,k,c))});toast('뺀 장비를 다시 넣었어요');save();rerender(true);return}
  if(a==='wish'){const id=+k;c.wish=c.wish||[];const i=c.wish.indexOf(id);if(i>=0){c.wish.splice(i,1);toast('찜에서 뺐어요')}else{c.wish.push(id);toast('⭐ 찜했어요 · 장비 › 찜·비교')}save();rerender(true);return}
  if(a==='dgt'){ui.dgt=ui.dgt||{};ui.dgt[k]=ui.dgt[k]===false;rerender(true);return}
  if(a==='cmpdel'){c.cmp=(c.cmp||[]).filter(x=>x!==+k);save();rerender(true);return}
  if(a==='cmpclr'){c.cmp=[];save();rerender(true);return}
  if(a==='ifil'){ui.ifil=k;c.ifil=k;ui._ifc=c.id;save();rerender(true);return}
  if(a==='slot'){ui.sheet='slot:'+k;ui.isrch='';rerender(true);return}
  if(a==='repall'){ui.repAll=!ui.repAll;rerender(true);return}
  if(a==='wfr'){ui.sheet='wfr';rerender(true);return}
  if(a==='wfrcp'){const t=document.querySelector('.sheet textarea');if(t){t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('복사했어요 · 게임에서 /wfh 추천'),()=>{document.execCommand('copy');toast('복사했어요')})}catch(e){document.execCommand('copy');toast('복사했어요')}}return}
  if(a==='slotnav'){slotGo(k);return}
  if(a==='gsel'){ui.gslot=k||null;rerender(true);if(k)requestAnimationFrame(()=>{const p=document.querySelector('.spanel');if(!p)return;const tb=document.querySelector('.tabs');const tr=tb&&getComputedStyle(tb).position==='fixed'?tb.getBoundingClientRect():null;const bot=tr&&tr.top>window.innerHeight/2?tr.top:window.innerHeight;/* 아래 고정 탭 막대 위까지만 보이는 것으로 셈(폰·태블릿) — 넓은 화면(1000px~)의 .tabs는 왼쪽 세로 막대라 빼지 않음 */const tp=document.querySelector('.top');const off=tp?Math.max(0,tp.getBoundingClientRect().bottom):0;/* 위 고정 머리줄 밑에 비교 칸 제목·✕가 깔리지 않게 */const pt=p.getBoundingClientRect().top;if(pt<off||pt>bot-120)window.scrollTo({top:window.scrollY+pt-off-8,behavior:'smooth'})/* 넓은 화면(1240px~)은 인형이 따라와서 아래로 내린 뒤 누르면 비교 칸 머리가 화면 위로 올라가 있었음 → 그때도 머리줄 아래로 */});return}
  if(a==='gopanel'){ui.tab='gear';ui.gslot=k;render();const p=document.querySelector('.spanel');if(p)p.scrollIntoView({block:'start'});return}
  if(a==='qopen'){ui.qch=b.dataset.ch?b.dataset.ch.split('.').map(Number):null;ui.sheet='q:'+k;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
  if(a==='info'){ui.sheet='info:'+k;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
  if(a==='gsort'){ui.gsort=k;rerender(true);return}
  if(a==='autofill'){let n=0;/* 「바꿀 것」 목록의 빈 칸 추천을 그대로 끼움(fillPlan) — 예전엔 칸마다 따로 골라 같은 무기를 두 손에, 「하나 고르기」 보상을 두 칸에 끼웠음 */
    c.eq=c.eq||{};const FP=fillPlan(c);n=fillN(c,FP);for(const [s,id] of FP){if(id==null)delete c.eq[s];else c.eq[s]=id}if(FP.length)save();/* 채운 게 없으면 저장값(_t)도 그대로 */rerender(true);toast(n?n+'칸을 추천 장비로 채웠어요':'채울 빈 칸이 없어요');return}
  /* 🧩 티어 세트: 칸마다 세트 / 다른 템 (c.setPick[세트 이름] = 세트로 낄 칸들) */
  if(a==='setpk'){const i=k.lastIndexOf('|');const nm=k.slice(0,i),sl=k.slice(i+1);const R=rmPlan(c,ui.ifil||'ok');const so=R.SO.get(nm);if(!so)return;c.setPick=c.setPick||{};const cur=new Set(Array.isArray(c.setPick[nm])?c.setPick[nm]:so.use.map(p=>p.sl));if(cur.has(sl))cur.delete(sl);else cur.add(sl);c.setPick[nm]=[...cur];save();rerender(true);return}
  if(a==='setpk0'){if(c.setPick){delete c.setPick[k];if(!Object.keys(c.setPick).length)delete c.setPick}save();rerender(true);toast('자동 추천으로 돌렸어요');return}
  if(a==='equip'){const id=+b.dataset.id;const it=IT.get(id);c.eq=c.eq||{};/* 고유 장착 묶음이 다른 칸 템과 같으면 게임처럼 못 낌 */if(uqClash(c,id,k)){toast('다른 칸에 같은 고유 장착 템을 끼고 있어서 같이 못 껴요');return}const was={main:c.eq.main,off:c.eq.off,[k]:c.eq[k]};c.eq[k]=id;if(k==='main'&&it&&it.sl==='2h')delete c.eq.off;
    /* 양손 무기 위에 보조를 끼면 게임처럼 양손 무기가 빠짐 (예전엔 둘 다 남아 보조 능력치가 같이 셈) */if(k==='off'&&c.eq.main&&IT.get(c.eq.main)&&IT.get(c.eq.main).sl==='2h')delete c.eq.main;
    save();ui.sheet=null;rerender(true);toastUndo((it?it.nm:'장비')+' 착용',()=>{const cc=me();cc.eq=cc.eq||{};for(const s in was){if(was[s])cc.eq[s]=was[s];else delete cc.eq[s]}save();rerender(true);toast('되돌렸어요')});return}
  /* 📐 실제 수치: 후보 세트 B 조작(화면만 · 저장 안 함) · 기술·주문·등급 고르기 */
  if(a==='gcop'){if(!ui.gcop)return;if(k==='reset')ui.gcop.ops=[];else ui.gcop.ops.push(k);rerender(true);return}
  if(a==='gcsk'){ui.gcsk=k;rerender(true);return}
  if(a==='gcsp'){ui.gcsp=k;ui.gcrk=null;rerender(true);return}
  if(a==='gcrk'){if(k)ui.gcrk=+k;rerender(true);return}
  if(a==='unequip'){delete c.eq[k];save();rerender(true);return}
});
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('qf')){if(t.open)ui.qopen=t.dataset.k;else if(ui.qopen===t.dataset.k)ui.qopen=null}},true);
document.addEventListener('change',e=>{const t=e.target;const f=t.dataset.c;if(!f)return;const c=me();
  if(f==='gcin'&&c){const k=t.dataset.k;const v=String(t.value||'').trim();c.gcIn=c.gcIn||{};if(v==='')delete c.gcIn[k];else c.gcIn[k]=k==='def'?v.replace(/[^\d.,\s]/g,''):(isFinite(+v)?+v:v);save();rerender(true);return}
  if(f==='onb-name'){ui.onb.name=t.value;return}
  if(f==='onb-lv'){ui.onb.lv=Math.max(1,Math.min(60,parseInt(t.value)||1));rerender(true);return}
  if(!c)return;
  if(f==='fav'){c.fav=Math.max(0,Math.min(99999,parseInt(t.value)||0));save();rerender(true);return}
  if(f==='pfsk'){c.pfSk=c.pfSk||{};const v=parseInt(t.value);if(isNaN(v))delete c.pfSk[t.dataset.k];else c.pfSk[t.dataset.k]=Math.max(0,Math.min(300,v));save();rerender(true);return}
  if(f==='lv'){setLv(c,t.value);rerender(true);return}
  if(f==='cname'){c.name=t.value.trim();save();rerender(true);return}
  if(f==='qnote'){const v=t.value.trim();c.notes=c.notes||{};c.notes.q=c.notes.q||{};c.notes.q[t.dataset.k]=v;save();return}
  if(f==='pinTxt'){const n=((c.notes&&c.notes.p)||[])[+t.dataset.k];if(n){n.t=t.value.trim();save()}return}
  if(f==='fsauto'){if(QA){t.checked=false;toast('시험용 칸에서는 자동 맞춤이 꺼져 있어요');return}fsAutoSet(t.checked);toast(t.checked?'자동 맞춤을 켰어요':'자동 맞춤을 껐어요');return}
  if(f==='impEq'){ui.impEq=t.checked;return}
  if(f==='impAlt'){ui.impAlt=t.checked;return}
  if(f==='impSp'){ui.impSp=t.checked;return}
  if(f==='impTl'){ui.impTl=t.checked;return}
  if(f==='fq'){c.fq=c.fq||{};c.mq=c.mq||{};const qi=t.dataset.id;if(t.checked){c.fq[t.dataset.k]=1;if(qi)c.mq[qi]=1}else{delete c.fq[t.dataset.k];if(qi)delete c.mq[qi]}save();rerender(true);return}
  if(f==='mq'){c.mq=c.mq||{};c.fq=c.fq||{};if(t.checked)c.mq[t.dataset.k]=1;else{delete c.mq[t.dataset.k];if(c.dq)delete c.dq[t.dataset.k];const f0=questById(+t.dataset.k);if(f0)delete c.fq[f0.z+'|'+f0.q.nm]}save();rerender(true);return}
  if(f==='dq'){c.dq=c.dq||{};if(t.checked)c.dq[t.dataset.k]=1;else{delete c.dq[t.dataset.k];if(c.mq)delete c.mq[t.dataset.k]}save();rerender(true);return}
});
let srchT=null;
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.c==='cmpslot'){const c=me();if(!c||!t.value)return;ui.cmpslot=t.value;c.cmp=bestFor(c,t.value,c.lv,ui.ifil).slice(0,3).map(x=>x.it.id);save();rerender(true)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.c==='onb-name'){ui.onb.name=t.value;return}
  if(t.dataset.c==='impta'){ui.impraw=t.value;ui.imp=impParse(t.value);const b=document.getElementById('impres');const c=me();if(b&&c)b.innerHTML=impPreview(c);return}
  if(t.dataset.c==='qsrch'){ui.qsrch=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const box=document.getElementById('qsres'),bd=document.getElementById('qbody');const c=me();if(!box||!c)return;const q=ui.qsrch.trim();box.innerHTML=q?qSearchHtml(c,q):'';if(bd)bd.hidden=!!q},250);return}
  if(t.dataset.c==='csrch'){ui.csrch=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const b=document.getElementById('csres');const c=me();if(b&&c)b.innerHTML=cmpSearch(c)},250);return}
  if(t.dataset.c==='isrch'){ui.isrch=t.value;clearTimeout(srchT);srchT=setTimeout(isrchUpd,250)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&(e.target.dataset.c==='lv'||e.target.dataset.c==='onb-lv'))e.target.blur()});
/* 단추처럼 쓰는 칸(role=button: 레벨업 「이 구간 퀘스트로 바뀌는 장비」 줄 등)도 Enter·스페이스로 누름 */
document.addEventListener('keydown',e=>{const t=e.target;if((e.key!=='Enter'&&e.key!==' ')||!t||!t.getAttribute||t.getAttribute('role')!=='button'||!t.dataset||!t.dataset.a||/^(BUTTON|A|INPUT|TEXTAREA|SELECT|SUMMARY)$/.test(t.tagName))return;e.preventDefault();t.click()});
try{const v=JSON.parse(sessionStorage.getItem(LSK('wfh_view'))||'null');if(v&&['home','gear','quest','dungeon','class'].includes(v.tab)){ui.tab=v.tab;if(v.qmode)ui.qmode=v.qmode;if(v.tab==='dungeon'&&v.dg)ui.dg=v.dg;NAVW='새로고침 복원';if(v.tab==='quest'||v.tab==='dungeon')qdbLoad();if(v.tab==='dungeon')dggLoad()}}catch(e){}
/* 앱 아이콘 꾹 눌러 바로가기(manifest shortcuts): ./?go=rec|side|gear|imp */
{const go=new URLSearchParams(location.search).get('go');if(go){try{/* go만 지움 — ?qa(시험용 칸)는 남겨 새로고침해도 시험 칸 */history.replaceState(null,'',location.pathname+location.search.replace(/([?&])go=[^&#]*&?/,'$1').replace(/[?&]$/,'')+location.hash)}catch(e){}
  if(me()){if(go==='rec'||go==='side'){ui.tab='quest';ui.qmode='rec';ui.sheet=null}else if(go==='gear'){ui.tab='gear';ui.sheet=null}else if(go==='imp'){ui.sheet='imp'}
    if(go==='side')setTimeout(()=>{if(!QDB)qdbLoad();sideOn(true)},400)}}}
render();
/* 기기 연동: 열 때 · 다시 돌아올 때 · 켜 둔 동안 2분마다 다른 기기 기록 가져오기 */
{/* 받은 연동 링크(#sync=코드)로 열면 바로 연결 */
  /* 앱이 이미 열려 있는 탭으로 링크가 들어오면 새로 읽지 않고 주소 끝(#)만 바뀜 → hashchange도 봄 */
  const syHash=()=>{const hm=decodeURIComponent(location.hash||'').match(/#sync=([A-Za-z0-9]+-[2-9A-Z]{10})/);if(!hm)return;history.replaceState(null,'',location.pathname+location.search);if(SBX){toast(SBX_SY);return}
    if(SY.bid&&SY.key&&syCode()===hm[1]){toast('이미 연결된 코드예요 · 기록을 맞추는 중…');syPull(true).then(()=>{toast(SY.err||'맞췄어요');render()});return}
    toast('연동 코드로 연결하는 중…');syJoin(hm[1]).then(ok=>{toast(ok?'연결됐어요! 다른 기기에서 보던 캐릭터를 가져왔어요':(SY.err||'연결하지 못했어요'));render()})};
  syHash();window.addEventListener('hashchange',syHash);
  /* 홈 화면 앱을 처음 열었는데 연동이 안 돼 있으면: 사파리에서 넘어온 쿠키의 연동 코드로 연결 (한 번만 시도) */
  if(!SBX&&!(SY.bid&&SY.key)&&!SY.tok&&!location.hash){/* 시험용 칸은 쿠키를 읽지도 wfh_sc_try를 쓰지도 않음 */const ck=syCookieGet();let tried='';try{tried=localStorage.getItem('wfh_sc_try')||''}catch(e){}
    if(ck&&/^[A-Za-z0-9]+-[2-9A-Z]{10}$/.test(ck)&&tried!==ck){try{localStorage.setItem('wfh_sc_try',ck)}catch(e){}toast('사파리에서 쓰던 기록을 가져오는 중…');
      syJoin(ck).then(ok=>{if(ok)ui.onb=null;toast(ok?'사파리에서 쓰던 기록을 가져왔어요':(SY.err||'가져오지 못했어요 · 연동 코드를 직접 넣어 주세요'));render()})}}
  else syCookie();
  setTimeout(()=>syPull(),1500);let syLast=Date.now();
  document.addEventListener('visibilitychange',()=>{if(!syOn())return;if(!document.hidden&&Date.now()-syLast>20e3){syLast=Date.now();syPull()}else if(document.hidden&&syT){clearTimeout(syT);syPush()}});
  setInterval(()=>{if(syOn()&&!document.hidden&&!document.querySelector('input:focus,textarea:focus')){syLast=Date.now();syPull(true)}},120e3)}

/* 옆으로 넘기는 줄(던전·바꿀 것·지역 칩 등, 스크롤바 숨김): PC 마우스 휠·끌기로도 넘기기.
   스크롤바를 숨긴 줄은 마우스로 옆으로 갈 방법이 없어서(터치만 됨) 모든 가로 줄에 같이 적용 */
const hsOf=t=>{for(let el=t&&t.nodeType===1?t:t&&t.parentElement;el&&el.id!=='app'&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+1&&el.scrollHeight<=el.clientHeight+2){const ox=getComputedStyle(el).overflowX;if(ox==='auto'||ox==='scroll')return el}}return null};
document.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(e.target.closest&&e.target.closest('#amap'))return;const dc=hsOf(e.target);if(!dc)return;
  const max=dc.scrollWidth-dc.clientWidth;/* 끝까지 갔으면 원래대로 화면이 위아래로 */if((e.deltaY>0&&dc.scrollLeft>=max-1)||(e.deltaY<0&&dc.scrollLeft<=0))return;
  e.preventDefault();dc.scrollLeft+=e.deltaMode===1?e.deltaY*32:e.deltaY},{passive:false});
{let dd=null;document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;if(e.target.closest&&e.target.closest('#amap,input,textarea,select'))return;/* 풀 짜기 올가미·그리기 중엔 지도를 끌어도 옆으로 밀리지 않게 */if((lsoOn()||drOn())&&e.target.closest('.mapv'))return;const dc=hsOf(e.target);if(dc)dd={dc,x:e.clientX,sl:dc.scrollLeft,moved:false}});
 document.addEventListener('pointermove',e=>{if(!dd)return;const dx=e.clientX-dd.x;if(!dd.moved&&Math.abs(dx)>5){dd.moved=true;dd.dc.classList.add('drag')}if(dd.moved)dd.dc.scrollLeft=dd.sl-dx});
 document.addEventListener('pointerup',()=>{if(dd&&dd.moved){const dc=dd.dc;setTimeout(()=>dc.classList.remove('drag'),0);const stop=ev=>{ev.stopPropagation();ev.preventDefault()};dc.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>dc.removeEventListener('click',stop,{capture:true}),50)}dd=null})}

/* 퀘스트 줄 왼쪽 ❗ 누르면 바로 끝냄 표시 (펼치지 않고) */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-qd]');if(!t)return;e.preventDefault();e.stopPropagation();const c=me();if(!c)return;
  const id=+t.dataset.qd;const q=QDB&&QDB.get(id);c.mq=c.mq||{};if(q&&mqDone(c,q)){delete c.mq[id];if(c.dq)delete c.dq[id];if(c.fq)delete c.fq[q.z+'|'+q.n]}else c.mq[id]=1;save();rerender(true);toast(c.mq[id]?'끝냄으로 표시했어요':'끝냄 표시를 뺐어요')},true);
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('acc2'))ui.accOpen=t.open},true);
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('zinfo')){const was=!!ui.zinfo;ui.zinfo=t.open;if(t.open&&!was)rerender(true)}},true);

/* 전체 화면 지도: 뒤로 가기·Esc로도 작게 */
if(FSA){window.addEventListener('focus',()=>fsAuto());document.addEventListener('visibilitychange',()=>{if(!document.hidden)fsAuto()});setTimeout(()=>fsAuto(true),1200)}
window.addEventListener('popstate',()=>{if(ui.side)sideOn(false)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.side){sideLock(true);if(syOn())syPull(true)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.side){if(history.state&&history.state.side){try{history.back()}catch(x){sideOn(false)}}else sideOn(false)}});
window.addEventListener('popstate',()=>{if(ui.amfull){ui.amfull=false;document.body.classList.remove('amfull');rerender(true)}});
window.addEventListener('popstate',()=>{if(ui.dfs){ui.dfs=false;rerender(true)}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!ui.dfs||e.defaultPrevented)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;ui.dfs=false;if(history.state&&history.state.dfs){try{history.back()}catch(x){}}rerender(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.amfull){ui.amfull=false;document.body.classList.remove('amfull');if(history.state&&history.state.amfull){try{history.back()}catch(x){}}rerender(true)}});

/* 퀘스트 창 → 「지도에서 크게」 → 다시 보던 퀘스트 창으로 (버튼·뒤로 가기) */
function amBack(fromBtn){const b=ui.amback;if(!b)return;ui.amback=null;ui.amq=null;ui.amseq=null;ui.amfull=false;document.body.classList.remove('amfull');
  if(b.dgr||ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}
  ui.tab=b.tab;ui.qmode=b.qmode;ui.dg=b.dg;ui.dtab=b.dtab;ui.sheet=b.side||b.dgr||b.seq?null:(b.sheet||('q:'+b.id));ui._sideRet=0;render();window.scrollTo(0,b.y||0);if(b.side)setTimeout(()=>sideOn(true),0);
  if(fromBtn&&history.state&&history.state.amback){try{history.back()}catch(e){}}}
window.addEventListener('popstate',()=>{if(history.state&&history.state.amback)return;if(ui.amback){NAVW='뒤로가기';amBack(false)}});
/* ⌨️ 단축키 (PC): 1~5 탭 · / 검색 · Esc 닫기 */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const t=e.target;if(t&&t.tagName==='SELECT')return;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)){if(e.key==='Escape')t.blur();return}
  const c=me();if(!c||ui.onb)return;
  const TB={'1':'home','2':'gear','3':'quest','4':'dungeon','5':'class'};
  if(TB[e.key]){e.preventDefault();NAVW='단축키 '+e.key;ui.tab=TB[e.key];noteClean(c);ui.sheet=null;ui.amback=null;if(ui.tab==='quest'||ui.tab==='dungeon')qdbLoad();if(ui.tab==='dungeon')dggLoad();render();window.scrollTo(0,0);return}
  if(e.key==='/'){e.preventDefault();if(ui.tab!=='quest'){ui.tab='quest';render()}setTimeout(()=>{const i=document.querySelector('.qsearch input');if(i){i.focus();i.select()}},30);return}
  if(e.key==='Escape'){if(ui.gfull){ui.gfull=false;rerender(true);return}if(ui.sheet){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true);return}if(ui.amq&&ui.qmode==='atlas'&&!ui.amfull){ui.amq=null;rerender(true)}return}
  if(e.key==='?'){toast('단축키: 1~5 탭 이동 · / 퀘스트 찾기 · Esc 닫기');return}});
/* 접는 칸 열림 상태 기억 (다시 그려도 그대로) */
document.addEventListener('toggle',e=>{const t=e.target;if(t.dataset&&t.dataset.tg){ui[t.dataset.tg]=t.open;/* 세트 비교는 열 때 셈(무거워서) */if(t.dataset.tg==='setcmp'&&t.open&&!t.dataset.full)rerender(true);/* 📐 실제 수치·엑셀 기본값 재현도 열 때 그림(gcCard는 닫혀 있으면 제목만) — 예전엔 처음 펼치면 빈 칸 · 내용이 이미 있으면 다시 그리지 않음 */if((t.dataset.tg==='gcx'||t.dataset.tg==='gcself')&&t.open&&!t.querySelector(':scope>:not(summary)'))rerender(true)}},true);

/* 추천 레벨업: 「다음 단계」 줄을 누르거나(폰) 올리면(PC) 지도에서 그 번호 핀이 빛나요 */
function stGlow(n,on){const map=document.querySelector('.rmap');if(!map)return;const t=(ui._stp||{})[n]||String(n);
  map.querySelectorAll('.gp.hl').forEach(x=>x.classList.remove('hl'));document.querySelectorAll('.nxr3.sel').forEach(x=>x.classList.remove('sel'));if(!on)return;
  const pin=[...map.querySelectorAll('.gp')].find(b=>b.textContent.trim().replace(/\d+$/,m=>m)===t||b.firstChild&&b.firstChild.textContent===t);
  const row=document.querySelector('.nxr3[data-st="'+n+'"]');if(row)row.classList.add('sel');
  if(pin){pin.classList.add('hl');const r=map.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)map.scrollIntoView({block:'center',behavior:'smooth'})}
  else if(on==='tap'&&!(ui._stp||{})[n])toast('이 단계는 지금 지도(같은 지역) 밖이에요')}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(!r)return;const n=r.dataset.st;ui._stsel=ui._stsel===n?null:n;stGlow(ui._stsel||0,ui._stsel?'tap':false)});
document.addEventListener('mouseover',e=>{if(!isPC())return;const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(r)stGlow(r.dataset.st,'hover')});
document.addEventListener('mouseout',e=>{if(!isPC())return;const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(r&&!(e.relatedTarget&&r.contains(e.relatedTarget)))stGlow(ui._stsel||0,ui._stsel?'hover':false)});
