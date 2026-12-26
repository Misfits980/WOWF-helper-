/* v2b6613 @12/26 13:25 */
const SIM_KO={Moonkin:'조화 · 달빛야수',Bear:'야성 · 곰',Cat:'야성 · 표범',BM:'야수',"MM Weave":'사격',"SV Weave":'생존',Arcane:'비전',Fire:'화염',Default:'보호',"Shadow Testing":'암흑',"Asn Muti":'암살',"Combat SS":'전투',"Subtlety Hemo":'잠행',Testing:'정기',"SM/Ruin":'고통',"Demo (Shadow Brand)":'악마',Destro:'파괴',Arms:'무기',Fury:'분노',Protection:'방어'};
const PVP=typeof WFH_PV!=='undefined'&&!!WFH_PV;const PVE=true;
const QA=typeof location!=='undefined'&&/[?&]qa(=|&|$)/.test(location.search);
const SBX=PVP||QA;
let MORE=0,MOREW=0,MOREC=null;const MOREQ=[];const onMore=f=>{if(MORE)f();else MOREQ.push(f)};const MOREP=new Promise(r=>onMore(r));
function MORE_OK(){if(MORE)return;MORE=1;MOREQ.splice(0).forEach(f=>{try{f()}catch(e){setTimeout(()=>{throw e})}})}
function moreLoad(n){const s=document.createElement('script');s.src=window.WFH_MORE;s.onerror=()=>{s.remove();if((n||0)<4)setTimeout(()=>moreLoad((n||0)+1),1500);else{const d=document.createElement('div');d.className='note';d.innerHTML='나머지 화면을 못 받았어요 · 인터넷을 확인한 뒤 <button class="btn sm" onclick="location.reload()">다시 열기</button>';document.getElementById('app').prepend(d)}};document.head.appendChild(s)}
window.addEventListener('click',e=>{if(MORE)return;const b=e.target.closest&&e.target.closest('[data-a],[data-qd]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();const f=!MOREC;MOREC=b;if(f)onMore(()=>{const x=MOREC;MOREC=null;const t=x.isConnected?x:[...document.querySelectorAll('[data-a]')].find(y=>y.dataset.a===x.dataset.a&&y.dataset.k===x.dataset.k);if(t)t.click()})},true);
const UI2=typeof location!=='undefined'&&/[?&]v2(=|&|$)/.test(location.search);if(UI2&&typeof document!=='undefined')document.documentElement.classList.add('ui2');
const LSK=k=>QA?'qa_'+k:k;
const FS_KEY=LSK('wowf_fs'),FS_OPT=[[0.92,'작게'],[1,'보통'],[1.12,'크게'],[1.25,'아주 크게']];function fsGet(){try{return +localStorage.getItem(FS_KEY)||1}catch(e){return 1}}function fsApply(v){document.documentElement.style.setProperty('--fs',String(v));document.documentElement.classList.toggle('fsbig',v>1)}fsApply(fsGet());
{const m=typeof location!=='undefined'&&/[?&]sat=(\d{1,3})/.exec(location.search);if(m)document.documentElement.style.setProperty('--sat',m[1]+'px')}
const BUILD='12/26 13:25';
'use strict';
const CL=['warrior','paladin','hunter','rogue','priest','shaman','mage','warlock','druid'];
const CINFO={warrior:['전사','#C79C6E'],paladin:['성기사','#F58CBA'],hunter:['사냥꾼','#ABD473'],rogue:['도적','#FFF569'],priest:['사제','#FFFFFF'],shaman:['주술사','#2a8cff'],mage:['마법사','#69CCF0'],warlock:['흑마법사','#9482C9'],druid:['드루이드','#FF7D0A']};
const RACES=[['human','인간','achievement_character_human_male'],['dwarf','드워프','achievement_character_dwarf_male'],['gnome','노움','achievement_character_gnome_male'],['nightelf','나이트엘프','achievement_character_nightelf_male'],['skyborne','고등 마법원 스카이본','spell_nature_cyclone']];
const RACE_START={human:'human',dwarf:'dwarf-gnome',gnome:'dwarf-gnome',nightelf:'nightelf',skyborne:'skyborne-alliance'};
const HORDE_RC=/^(orc|troll|tauren|scourge|undead|bloodelf|goblin)$/;
const RACE_CLS={human:['warrior','paladin','hunter','rogue','priest','mage','warlock'],dwarf:['warrior','paladin','hunter','rogue','priest','shaman'],nightelf:['warrior','hunter','rogue','priest','druid'],gnome:['warrior','rogue','priest','mage','warlock'],skyborne:['warrior','hunter','rogue','mage','druid']};
const DW=new Set(['warrior','rogue','hunter']);
const DWLV={rogue:10,warrior:20,hunter:20};
const STAT_KO={fap:'변신 전투력',pcrit:'소환수 치명타 %',spen:'주문 관통',hpr:'5초당 생명력',rhit:'원거리 적중 %',hcrit:'신성 주문 극대화 %',kcws:'천벌·별빛섬광 치명타 %',kchw:'치유의 물결 치명타 %',kclhw:'하급 치유의 물결 극대화 %',kclb:'번개 화살 치명타 %',kcfol:'빛의 섬광 치명타 %',kchs:'신성 충격 치명타 %',exp:'회피·막기 당할 확률 감소 %',rap:'원거리 전투력',crit:'치명타 %',hit:'적중 %',scrit:'치명타 %',shit:'적중 %',dodge:'회피 %',parry:'무기 막기 %',blockp:'방패 막기 %',str:'힘',agi:'민첩',sta:'체력',int:'지능',spi:'정신력',sp:'주문력',heal:'치유량',mp5:'5초당 마나',ap:'전투력',dps:'무기 초당 공격력',def:'방어 숙련',block:'방패 막기',armor:'방어도',fire:'화염 주문력',frost:'냉기 주문력',nature:'자연 주문력',shadow:'암흑 주문력',arcane:'비전 주문력',holy:'신성 주문력'};
const SLOTS=[['head','머리',['he']],['neck','목',['ne']],['shoulder','어깨',['sh']],['back','등',['ba']],['chest','가슴',['ch']],['wrist','손목',['wr']],['hands','손',['ha']],['waist','허리',['wa']],['legs','다리',['le']],['feet','발',['fe']],['ring1','반지 1',['fi']],['ring2','반지 2',['fi']],['trink1','장신구 1',['tr']],['trink2','장신구 2',['tr']],['main','주무기',['2h','mh','1h']],['off','보조',['oh','ho','1h']],['ranged','원거리',['ra']]];
const SLOT_KO=Object.fromEntries(SLOTS.map(s=>[s[0],s[1]]));
const TIPK=new Set(['fap','pcrit','spen','hpr','rhit','hcrit','kcws','kchw','kclhw','kclb','kcfol','kchs']);
const SL_KO={he:'머리',ne:'목',sh:'어깨',ba:'등',ch:'가슴',wr:'손목',ha:'손',wa:'허리',le:'다리',fe:'발',fi:'반지',tr:'장신구','2h':'양손 무기',mh:'주장비 무기','1h':'한손 무기',oh:'보조 장비',ho:'보조 손',ra:'원거리'};
const CS_KO={'4.1':'천','4.2':'가죽','4.3':'사슬','4.4':'판금','4.6':'방패','2.0':'한손 도끼','2.1':'양손 도끼','2.2':'활','2.3':'총','2.4':'한손 둔기','2.5':'양손 둔기','2.6':'장창','2.7':'한손 검','2.8':'양손 검','2.10':'지팡이','2.13':'장착 무기','2.15':'단검','2.18':'석궁','2.19':'마법봉','2.20':'낚싯대'};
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
for(const c in W)for(const s in W[c]){const w=W[c][s];const r=ROLE[c+'/'+s];
if(c==='hunter')Object.assign(w,{crit:10,hit:9});
else if(r==='근접 딜')Object.assign(w,{crit:10,hit:9,rdps:.05});
else if(r==='탱커')Object.assign(w,{dodge:12,parry:10,blockp:6,hit:4,crit:3,rdps:.03});
else if(r==='치유')Object.assign(w,{scrit:6,rdps:Math.min(w.rdps||.35,.35)});
else Object.assign(w,{scrit:9,shit:8,crit:c==='druid'&&s.startsWith('feral')?10:0})}
if(W.druid){Object.assign(W.druid['feral-cat'],{crit:10,hit:9});Object.assign(W.druid['feral-bear'],{dodge:12,hit:4,crit:3})}
const WHY={rogue:'주무기 DPS가 딜을 가장 크게 정해요. 그다음 적중(8%까지)과 「회피·막기 당할 확률 감소」(6.5%까지, 특성 숙련 포함)가 같은 값, 그 뒤로 민첩 > 치명타 > 힘이에요(Method). 원거리는 당기기용이라 점수에 안 넣어요.',
warrior:{arms:'양손 무기 DPS가 딜을 정해요. 그다음 적중(8%까지) > 치명타 > 가속 > 힘 > 민첩이에요(Method).',fury:'무기 DPS 다음으로 적중(8%까지) > 치명타 > 가속 > 힘 > 민첩, 8% 넘는 적중은 그 뒤예요(Method).',protection:'체력 > 회피·막기 감소(6.5%까지) > 적중(8%까지) > 방어 숙련(440까지) > 방어도 순이에요(Method).'},
hunter:'원거리 무기 공격력이 딜 대부분이에요. 그다음 민첩 = 지능 > 힘이에요 — 「신중한 조준」 특성으로 지능이 전투력이 돼요(Method).',priest:{discipline:'치유량 > 5초당 마나 > 정신력 > 지능 > 치명타 순이에요. 정신력이 지능보다 앞서는 건 긴 싸움이고, 짧게 몰아치는 싸움은 마나 통이 큰 지능이 나아요(Icy Veins). 마법봉은 레벨업 사냥용이에요.',holy:'치유량 ≥ 정신력 > 5초당 마나 > 지능 > 체력 > 치명타 순이에요(Method). 마법봉은 레벨업 사냥용이에요.','shadow-magic':'적중(17%까지) > 주문력 > 치명타 > 지능 > 정신력 순이에요(Method). 마법봉은 마나 아끼는 용도예요.'},
mage:'적중(17%까지) > 주문력 > 치명타 순이고, 그다음 가속·주문 관통·지능이에요(Method). 마법봉은 마나 아끼는 용도예요.',warlock: {affliction:'적중(17%까지)·주문력이 먼저예요. 고통은 그다음 암흑 주문력이에요(Method). 체력도 생명력 전환에 좋아요.',demonology:'적중(17%까지)·주문력이 먼저예요. 악마는 그다음 화염·암흑 주문력이에요(Method). 체력도 생명력 전환에 좋아요.',destruction:'적중(17%까지) > 주문 관통(저항 0까지) > 주문력 > 가속 > 화염 > 암흑 주문력 순이에요(Method). 체력도 생명력 전환에 좋아요.'},
paladin:{holy:'치유량 > 지능 > 치명타 > 5초당 마나 > 정신력 순이에요(Method).',protection:'방어 숙련 > 체력 > 적중 > 회피·막기 감소 > 주문력 > 방패 막기 순이에요(Method).',retribution:'양손 무기 DPS 다음 적중 > 회피·막기 감소 > 주문력 > 힘·전투력 > 지능 순이에요(Method). 포에버는 「빛의 용사」 특성으로 지능이 주문력이 돼요.'},
shaman:{'elemental-combat':'적중(17%까지) > 주문력 > 가속 > 치명타 > 지능 > 5초당 마나 순이에요(Method).',enhancement:'느리고 센 양손 무기가 먼저예요. 그다음 적중 8%(주문 때문에 17%까지도 도움) > 힘 > 지능 > 치명타·민첩 순이에요(Method). 지능은 고양 특성 「교묘한 정신」으로 전투력이 돼요(11월 10일 핫픽스로 100%).',restoration:'치유량 > 치명타 > 지능 > 5초당 마나 > 정신력 순이에요(Method).'},
druid:{balance:'주문 관통 > 적중(17%까지) > 가속 > 주문력 > 치명타 > 비전·자연 주문력 순이에요(Method).','feral-cat':'포에버에서는 표범도 무기 DPS가 점수에 들어가요(발톱 공격이 무기 DPS로 정해짐, Method). 무기 DPS·회피·막기 감소·적중·민첩·힘 순이에요.','feral-bear':'체력·민첩·방어 숙련 순이에요. 곰 변신은 장비 방어도를 크게 올려서(40레벨부터 4.6배) 가죽 방어도도 많이 쳐요. 포에버는 곰도 무기 DPS가 점수에 들어가요(한손·양손 같은 값).',restoration:'치유량 > 지능 > 정신력 > 5초당 마나 > 치명타 > 가속 순이에요(Method).'}};
const FB={str:{str:1,agi:.6,ap:.5,sta:.25},agi:{agi:1,str:.5,ap:.5,sta:.2},tank:{str:1,agi:.6,ap:.5,sta:.6,def:.4,armor:.01,block:.2},heal:{heal:1,int:.6,spi:.5,mp5:1.5,sta:.1,dpsWand:.5},cast:{sp:1,int:.5,spi:.3,sta:.15,dpsWand:1},ranged:{agi:1,ap:.4,int:.3,sta:.2,dpsRanged:2.5}};
const FL={dpsMain:1.5,dpsOff:.75};
const FS={warrior:{arms:['str',{dps2h:2}],fury:['str',FL],protection:['tank',{dps1h:1.2}]},paladin:{holy:['heal',{scrit:8,mp5:1.22}],protection:['tank',{str:.7,agi:.35,sp:.55,int:.3,sta:1,def:.6,armor:.02,block:.3,dps1h:.7}],retribution:['str',{agi:.5,int:.35,sp:.3,holy:.3,sta:.2,dps2h:2}]},
hunter:{'beast-mastery':['ranged'],marksmanship:['ranged'],survival:['ranged']},rogue:{assassination:['agi',FL],combat:['agi',FL],subtlety:['agi',FL]},
priest:{discipline:['heal',{spi:.65,int:.5,mp5:1.6}],holy:['heal',{spi:.65,int:.5,sta:.5}],'shadow-magic':['cast',{shadow:.9}]},shaman:{'elemental-combat':['cast',{spi:.1,mp5:1,nature:.6,fire:.4}],enhancement:['str',{agi:.5,int:.35,sp:.12,sta:.2,dps2h:2}],restoration:['heal',{spi:.2,mp5:1.25}]},
mage:{arcane:['cast',{arcane:.9}],fire:['cast',{fire:1}],frost:['cast',{frost:.8}]},warlock:{affliction:['cast',{sta:.3,shadow:.9}],demonology:['cast',{sta:.3,shadow:.8,fire:.2}],destruction:['cast',{sta:.3,shadow:.7,fire:.3}]},
druid:{balance:['cast',{dpsWand:0,nature:.5,arcane:.5}],'feral-cat':['str',{agi:.8,dps2h:2}],'feral-bear':[null,{str:1,agi:.8,ap:.5,sta:.5,armor:.02,def:.4,dps2h:2}],restoration:['heal',{dpsWand:0,mp5:1}]}};
const WSRC={};
const HGD={'paladin/holy':'Method','priest/holy':'Method','priest/discipline':'Icy Veins','shaman/restoration':'Method','druid/restoration':'Method'};
const wsKo=n=>((typeof D_WSEP!=='undefined'&&D_WSEP.ko)||{})[n]||SIM_KO[n]||n;
const WREF={main:2.5,off:2.5,ranged:3};
function simU(sim){const u=Object.assign({},sim.unscored||{});if(u.crit&&u.hit!=null&&u.hit<u.crit*.3)u.hit=u.crit;return u}
for(const c in FS)for(const s in FS[c]){if(!W[c]||!W[c][s])continue;const [b,ex]=FS[c][s];let w=Object.assign({},b?FB[b]:{},ex||{});const role=b==='tank'||s==='feral-bear'?'tank':b==='heal'?'heal':b==='cast'?'cast':'phys';
const sim=(typeof D_SIMW!=='undefined'&&D_SIMW.specs||{})[c+'/'+s];let src='forg 기본표';
const wse=(typeof D_WSEP!=='undefined'&&D_WSEP.specs||{})[c+'/'+s];
if(wse&&role!=='tank'&&role!=='heal'){const keep={sta:Math.max(w.sta||0,wse.w.sta||0)};if(w.dpsWand!=null)keep.dpsWand=w.dpsWand;w=Object.assign({},wse.w,keep);src='wowsims 포에버 Current EP ('+wsKo(wse.preset)+')'}
else if(sim&&role!=='tank'){const keep={sta:w.sta||0}; if(w.dpsWand!=null)keep.dpsWand=w.dpsWand;w=Object.assign({},sim.weights,keep);const u=simU(sim);
if(role==='cast'){w.scrit=u.crit||0;w.shit=u.hit||0}else{w.crit=u.crit||0;w.hit=u.hit||0}src='포에버 시뮬레이터 ('+(SIM_KO[sim.preset]||sim.preset)+')'}
else if(role==='tank'){const u=sim?simU(sim):{};Object.assign(w,{dodge:12,hit:(u.hit||14)*.4,crit:(u.crit||12)*.25});if(s!=='feral-bear')Object.assign(w,{parry:10,blockp:6})}
else if(role==='heal'){w.scrit=(ex&&ex.scrit)||6;if(HGD[c+'/'+s])src='forg 기본표 · 순서는 '+HGD[c+'/'+s]+'에 맞춤'}
else if(role==='cast')Object.assign(w,{scrit:10,shit:15});
else Object.assign(w,{crit:13,hit:15});
if((role==='phys'||role==='tank')&&!(wse&&w.exp!=null))w.exp=(w.hit||0)*(c==='rogue'||s==='feral-cat'?1.1:.85);if(c==='hunter'&&w.rap==null)w.rap=w.ap??.5; if(c==='hunter'&&wse&&wse.w.rap!=null)w.ap=Math.round(((wse.w.ap||0)+(wse.w.rap||0))*1e4)/1e4;
if(c==='shaman'&&s==='restoration')w.scrit=10;
if(c==='druid'&&s==='feral-cat'&&w.dps2h)w.dps1h=w.dps2h;
if(c==='warlock'&&s==='destruction'){w.scrit=Math.max(w.scrit||0,12);w.shit=Math.min(w.shit||9,9)}
w.dps=(w.dpsMain??w.dps2h??w.dps1h??0)+(w.avgMain||0)*WREF.main;w.rdps=(w.dpsRanged??w.dpsWand??0)+(w.avgRanged||0)*WREF.ranged;
W[c][s]=w;WSRC[c+'/'+s]=src}
const avgW=(it,slot,w)=>{const a=slot==='ranged'?w.avgRanged:slot==='off'?w.avgOff:w.avgMain;if(!a)return 0;const sp=mhSpd(it);return sp>0?a*sp:0};
function wpnK(it,slot,w){if(!it||!/^2\./.test(it.cs||''))return 0;const sp=mhSpd(it);if(!(sp>0))return 0;
if(slot==='ranged')return w.apsRanged?w.apsRanged*(1/sp-1/WREF.ranged):0;const k=slot==='off'?w.spdOff:w.spdMain;return k?k*(sp-(slot==='off'?WREF.off:WREF.main)):0}
function dpsW(it,slot,w){if(slot==='ranged')return (it.cs==='2.19'?(w.dpsWand??0):(w.dpsRanged??0))+(it.cs==='2.19'?0:avgW(it,slot,w));
if(slot==='off')return (w.dpsOff??((w.dpsMain??w.dps1h??0)*.35))+avgW(it,slot,w);
if(it.sl==='2h')return (w.dps2h??w.dpsMain??w.dps1h??0)*mhSpdF(it,w)+avgW(it,slot,w);
return (w.dpsMain??w.dps1h??(w.dps2h!=null?w.dps2h*.6:0))*mhSpdF(it,w)+avgW(it,slot,w)}
let _wspdM=null;function wSpdMed(cs){if(!_wspdM){const A={};WDM.forEach((d,id)=>{const it=IT.get(id);if(it&&/^(1h|mh|oh|2h)$/.test(it.sl)&&d.spd>0)(A[it.cs]=A[it.cs]||[]).push(d.spd)});_wspdM={};for(const k in A){const a=A[k].sort((x,y)=>x-y);_wspdM[k]=a[Math.floor(a.length/2)]}}return _wspdM[cs]||0}
function mhSpd(it){const d=WDM.get(it.id);return d&&d.spd>0?d.spd:wSpdMed(it.cs)}
function mhSpdF(it,w){const ref=w&&w.mhRef;if(!ref||!it)return 1;const sp=mhSpd(it);if(!(sp>0))return 1;const T=w.mhT||3.5;return (1+sp/T)/(1+ref/T)}

const PRIO_G={"rogue/combat": ["dps", "hit=exp", "agi", "crit", "str"], "rogue/assassination": ["dps", "hit=exp", "agi", "crit", "str"], "rogue/subtlety": ["dps", "hit=exp", "agi", "crit", "str"], "shaman/enhancement": ["dps", "hit", "str", "int", "crit=agi"], "shaman/elemental-combat": ["~적중 % (17%까지)", "sp", "~가속", "scrit", "int", "mp5"], "shaman/restoration": ["heal", "scrit", "int", "mp5", "spi"], "druid/balance": ["spen", "~적중 % (17%까지)", "~가속", "sp", "scrit", "arcane=nature"], "druid/restoration": ["heal", "int", "spi", "mp5", "scrit", "~가속"], "hunter/beast-mastery": ["rdps", "agi=int", "str"], "hunter/marksmanship": ["rdps", "agi=int", "str"], "hunter/survival": ["rdps", "agi=int", "str"], "mage/arcane": ["~적중 % (17%까지)", "sp", "scrit", "spen", "~가속", "int"], "mage/fire": ["~적중 % (17%까지)", "sp", "scrit", "~가속", "spen", "int"], "mage/frost": ["~적중 % (17%까지)", "sp", "scrit", "~가속", "int", "spen"], "paladin/holy": ["heal", "int", "scrit", "mp5", "spi", "~가속"], "paladin/protection": ["def", "sta", "hit", "exp", "sp", "blockp"], "paladin/retribution": ["dps", "hit", "exp", "sp", "str=ap", "int"], "priest/holy": ["~치유량 ≥ 정신력", "mp5", "int", "sta", "scrit"], "priest/discipline": ["heal", "mp5", "spi", "int", "scrit"], "priest/shadow-magic": ["~적중 % (17%까지)", "sp", "scrit", "int", "spi"], "warlock/affliction": ["~적중 % (17%까지)", "sp", "shadow", "spen", "scrit", "int"], "warlock/demonology": ["~적중 % (17%까지)", "sp", "fire=shadow", "spen", "scrit", "~가속"], "warlock/destruction": ["~적중 % (17%까지)", "spen", "sp", "~가속", "fire", "shadow"], "warrior/arms": ["dps", "~적중 % (8%까지)", "crit", "~가속", "str", "agi"], "warrior/fury": ["dps", "~적중 % (8%까지)", "crit", "~가속", "str", "agi"], "warrior/protection": ["sta", "~회피·막기 당할 확률 감소 % (6.5%까지)", "~적중 % (8%까지)", "~방어 숙련 (440까지)", "armor", "crit"]};
const BCOST={str:1.017,agi:.978,sta:1,int:.935,spi:.967,heal:.42,sp:.64,mp5:2.065,scrit:13.16,crit:13.16,hit:10.26,shit:10.26,ap:.507,def:1.267};



const _typ=new Map();
const SRC=D_SRC.split('\n').filter(Boolean).map((l,i)=>{const [k,label,href,fl]=l.split('~');const o={k:+k,label,href:href||''}; if(o.k>=6&&o.k<=9&&/^(상인 · |평판 보상|PvP)/.test(label||''))o.k=5;if(fl==='r')o.raid=1;if(fl==='p')o.pvp=1;if(fl==='e')o.ev=1; if(typeof D_SRCREP!=='undefined'&&D_SRCREP[i])o.rp=D_SRCREP[i];
if(o.k===0){o.dg=(href||'').replace('dg:','').split('#')[0];const p=label.split(' · ');o.dn=p[0];o.boss=p.slice(1).join(' · ')}
if(o.k===1)o.qn=label.replace(/^퀘스트 · /,'');
return o});
function normST(st){const h=Math.max(st.hit||0,st.shit||0),c=Math.max(st.crit||0,st.scrit||0);if(h){st.hit=st.shit=h}if(c){st.crit=st.scrit=c}return st}
const ITEMS=D_ITEMS.split('\n').filter(Boolean).map(l=>{const f=l.split('|');const st={};for(const tok of (f[5]||'').split(' ')){const m=tok.match(/^(mp5|[a-z]+)(-?[\d.]+)$/);if(m)st[m[1]]=+m[2]}normST(st);{ const o={13965:'scrit',13968:'crit'}[+f[0]];if(o)delete st[o]}
return {id:+f[0],lv:parseInt(f[1])||1,est:/\?/.test(f[1]),nr:/!/.test(f[1]) ,sl:f[2],cs:f[3],q:f[4]||'c',st,eff:f[6]==='1'&&!D_EFF0.has(+f[0]),src:f[7]?f[7].split(';').map(Number):[],mask:+f[8],ph:f[9]||'',allow:f[10]?f[10].split(','):null,prof:f[11]||'',nm:f[12],ic:f[13]||''}}).filter(i=>i.lv<=60);
const IT=new Map(ITEMS.map(i=>[i.id,i]));
const WDM=new Map();if(typeof D_WDMG==='string')D_WDMG.split(';').forEach(x=>{if(!x)return;const f=x.split(',');WDM.set(+f[0],{lo:+f[1],hi:+f[2],spd:+f[3],src:f[4]})});
const ICO=n=>n?'https://wow.zamimg.com/images/wow/icons/medium/'+String(n).toLowerCase()+'.jpg':'';
const H_ICO={'🧹':'inv_misc_bag_08','🎒':'inv_misc_bag_08','🧩':'trade_engineering','📱💻':'inv_misc_enggizmos_19','📜':'inv_misc_note_06','📌':'inv_misc_pocketwatch_02','📅':'img/ui-book.png','💾':'inv_misc_book_11','💡':'inv_misc_book_09','🏳️':'inv_shirt_guildtabard_01','🏰':'img/ui-eye.png','🎁':'inv_misc_gift_01','⭐':'img/ui-target.png','⬆️':'img/ui-shield.png','⚖️':'inv_misc_gear_01','⚔️':'inv_sword_04','⏱️':'inv_misc_pocketwatch_01'};
const H_RE=new RegExp('<h3([^>]*)>('+Object.keys(H_ICO).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\s*','g');
const EMI=(()=>{const o={};'inv_sword_04 ⚔|inv_scroll_03 📜|img/ui-target.png 🎯|img/ui-eye.png 🏰|inv_misc_map_01 📍|inv_misc_bag_08 🎒🗂📂|inv_misc_lockbox_1 🔒|inv_misc_key_03 🔑🗝|inv_misc_key_04 🔓|inv_misc_book_09 📘|inv_misc_book_02 📕|inv_misc_book_05 📙|inv_misc_book_07 📗|inv_misc_book_08 📖📒|inv_misc_book_11 📚💾|inv_misc_spyglass_03 🧭|trade_engineering 🧩|inv_misc_head_dragon_01 🐉|inv_misc_gift_01 🎁🎄|inv_wand_01 ✨🪄|inv_potion_51 🧪|inv_potion_27 🧴|inv_jewelry_talisman_07 🏅🎖🥇|inv_misc_grouplooking 👥🧑👤🧙|inv_misc_pocketwatch_01 ⏱🕒🕘⏰|inv_misc_pocketwatch_02 ⏳📌|achievement_reputation_01 🤝|inv_misc_questionmark ❓❔🤷|inv_misc_coin_01 💰🪙|inv_misc_coin_05 💸|inv_crate_04 🛒|inv_crate_01 🧺🛍|spell_frost_chainsofice 🔗|inv_shield_06 🛡|inv_misc_book_06 🎓🧑‍🏫|inv_misc_note_03 📋🧾|inv_misc_ticket_darkmoon_01 🎟🎪|spell_nature_lightning ⚡|inv_box_01 📦|inv_misc_trophy_argent 🏆|ability_mount_gryphon_01 🦅|inv_misc_gem_diamond_01 💎|inv_misc_enggizmos_19 📱💻🖥📲|trade_blacksmithing 🔨⚒|inv_misc_wrench_01 🛠🔧🧰|inv_misc_spyglass_02 🔎🔍👀📷|inv_letter_02 💬|inv_letter_15 ✉📨📮📭📤📥|inv_misc_lantern_01 💡|inv_misc_bag_07 🗑🧹|inv_misc_missilesmall_red 🎉🚀|inv_misc_map02 🗺|inv_misc_gear_02 🚧|inv_misc_dice_01 🎲|inv_misc_orb_03 🌍|inv_misc_enggizmos_15 🎮|inv_banner_02 🏁|inv_banner_03 🚩|inv_shirt_guildtabard_01 🏳🔰|spell_nature_reincarnation 🔄🔁🔀|inv_misc_note_05 📝✍✏|inv_misc_note_02 📰|inv_misc_ornatebox 🏦|spell_holy_sealofvalor 👍|inv_misc_anchor ⛵|inv_weapon_shortblade_05 🗡|inv_misc_gear_01 ⚖⚙📐|ability_stealth 🙈|inv_misc_eye_01 👁|spell_holy_flashheal 💚|inv_potion_54 ❤|trade_fishing 🎣|inv_misc_bell_01 🔔🔕|inv_misc_stonetablet_05 📈📊|inv_misc_rune_01 🏠🏘|ability_warrior_battleshout 🙋|inv_gauntlets_17 🧤|inv_helmet_03 🎩🪖|inv_chest_chain_04 🥋👕🦺🎽|inv_pants_02 👖|inv_boots_05 🥾👢|inv_jewelry_necklace_01 📿|inv_jewelry_ring_03 💍|inv_misc_cape_02 🧣|inv_bracer_07 ⌚|inv_misc_bag_10 👜|inv_fabric_silk_01 🧵|ability_rogue_sprint 🚶🏃|inv_misc_bone_humanskull_01 👹💀|inv_misc_ahnqirajtrinket_03 🐞|img/qget.png ❗|spell_fire_fire 🔥|img/ui-book.png 📅|inv_misc_shell_01 🌴🏝|spell_nature_protectionformnature 🌳🌲|inv_misc_herb_01 🌿🌱|inv_misc_herb_07 🌾|spell_holy_sealofprotection ✋|spell_fire_selfdestruct 💥|inv_crown_01 👑|spell_nature_sleep 💤|inv_misc_bandage_08 🩹|spell_frost_summonwaterelemental 🌊💧|spell_nature_forceofnature 🦉|ability_racial_bearform 🐻|ability_mount_ridinghorse 🐎🐴|spell_holy_prayerofhealing 🆘|inv_ingot_02 🧱|inv_gizmo_02 🚇|spell_arcane_portalironforge 🌀|spell_nature_strength 💪|inv_weapon_bow_07 🏹|inv_misc_orb_01 🔮|inv_misc_food_15 🍖🍳|inv_misc_key_11 🚪|trade_alchemy ⚗|inv_pick_02 ⛏|inv_misc_pelt_wolf_01 🔪|ability_hunter_beastcall 🐾|inv_drink_05 🍺|spell_frost_frostnova 🧊|spell_nature_timestop ♾'.split('|').forEach(l=>{const i=l.indexOf(' ');for(const e of l.slice(i+1).match(/\p{Extended_Pictographic}(?:\u200d\p{Extended_Pictographic})*/gu)||[])o[e]=l.slice(0,i)});return o})();
const EMG={'✅':['ok','✓'],'❌':['no','✕'],'🚫':['no','✕'],'⭐':['st','★'],'⚠':['wn','!'],'🆕':['nw','새것'],'🔜':['sn','곧'],'⬆':['up','↑'],'⬇':['no','↓'],'➡':['','→'],'🔹':['','·'],'🟡':['st','●'],'🔠':['',''],'🔤':['','']};
const EMI_RE=/(?:📱💻|\p{Extended_Pictographic}\ufe0f?(?:\u200d\p{Extended_Pictographic}\ufe0f?)*)(?![^<>]*>)/gu;
const cutTx=(t,n)=>{t=String(t||'');if(t.length<=n)return t;const k=t.lastIndexOf(' ',n);return t.slice(0,k>n*.6?k:n)+'…'};
const EMI_H={};
const EM_TR=/^(?:🚶|🦅|⛵|🚇|🐎)/u;
function emHead(h,off,end){let p=off;while(h[p-1]===' ')p--;if(h[p-1]!=='>')return p===0&&(end>=h.length||h[end]==='<');
const alone=h[end]==='<'&&h[end+1]==='/'||end>=h.length;
let sp=0;for(let n=0;n<4&&h[p-1]==='>';n++){const b=h.lastIndexOf('<',p-1);const t=h.slice(b+1,p-1);if(t[0]==='/'||/^(br|img)\b/.test(t))return false;if(alone)return !/^(p|small)\b/.test(t);if(/^button\b/.test(t)&&/class="[^"]*\bbtn\b/.test(t))return false;if(/^summary\b/.test(t)&&sp)return false;if(/^(h[1-6]|button|summary)\b/.test(t))return true;if(/^span\b/.test(t))sp=1;if(!/^(b|span|i)\b/.test(t))return false;p=b;while(h[p-1]===' ')p--}
return false}
function emI(h){return h.replace(EMI_RE,(m,off)=>{const k=m==='📱💻'?'📱':m.replace(/\ufe0f/g,'');const g=EMG[k],n=EMI[k];if(!g&&!n)return m;if(g&&!g[1])return '\u0001';const b=h.lastIndexOf('<',off);if(b>=0&&/^<(?:option|textarea|text|title|tspan)\b/.test(h.substr(b,10)))return m;
if(!g&&!EM_TR.test(m)&&!emHead(h,off,off+m.length)){if(window.__EML)window.__EML(h,off,m);return '\u0001'}
return EMI_H[k]||(EMI_H[k]=g?'<x-i class="emg'+(g[0]?' '+g[0]:'')+'">'+g[1]+'</x-i>':'<x-i class="emi" style="background-image:url('+(/^img\//.test(n)?n:ICO(n))+')"></x-i>' )}).replace(/(^|[(>「])\u0001 ?/g,'$1').replace(/ \u0001(?=[ )<]|$)/g,'').replace(/\u0001 ?/g,'')}
const emBox=el=>{if(el&&!el._em){el._em=1;const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(el,'innerHTML',{configurable:true,get(){return d.get.call(this)},set(v){d.set.call(this,emI(String(v)))}})}return el};
function hIco(h){return emI(h.replace(H_RE,(m,a,e)=>'<h3'+a+'>'+gic(H_ICO[e],'h')))}
const gic=(n,cls)=>n?'<span class="gic'+(cls?' '+cls:'')+'" style="background-image:url('+(/^img\//.test(n)?n:ICO(n))+')"></span>':'';
const DGS=D_DGL.split('\n').filter(Boolean).map(l=>{const [slug,ko,en,loc,fit,rg,cnt,st,wy,old]=l.split('|');const r=(rg||'').split(/[–-]/).map(Number);return {slug,ko,en,loc,fit:+fit||r[0]||0,lo:r[0]||+fit,hi:r[1]||r[0]||+fit,cnt,bosses:[],q:[],soon:st==='soon',wy:+wy||0,old:old||''}}).filter(d=>!/오그리마|언더시티|썬더 블러프/.test(d.loc));
const DG=Object.fromEntries(DGS.map(d=>[d.slug,d]));
D_DQ.split('\n').filter(Boolean).forEach(l=>{const f=l.split('|');const d=DG[f[1]];if(!d)return;
if(f[0]==='B'){d.bosses=(f[2]||'').split(';').filter(Boolean).map(x=>{const i=x.indexOf('=');return {slug:x.slice(0,i),nm:x.slice(i+1)}});return}
if(f[3]==='horde')return;
d.q.push({id:+f[2],side:f[3],lv:+f[4],min:+f[5],nm:f[6],obj:f[7],start:f[8],pre:+f[9]||0,rw:(f[10]||'').split(',').filter(Boolean).map(Number),boss:(f[11]||'').split(';').filter(Boolean),choose:f[12]==='1',kind:f[13],cls:+f[14]||0,ind:f[15]==='1',sin:f[16]||'',xpre:f[17]?f[17].split(',').map(Number):[]})});
DGS.forEach(d=>d.q.sort((a,b)=>a.lv-b.lv));
const QGM={};if(typeof D_QGAME!=='undefined')for(const [id,lv,m] of D_QGAME)if(m>0)QGM[id]=m;
const ROUTE={};{let cur=null,sec=null;for(const l of D_LVL.split('\n')){if(!l)continue;
if(l[0]==='@'){cur=ROUTE[l.slice(1)]=[];continue}
if(l[0]==='#'){const [a,b,z]=l.slice(1).split('|');sec={a:+a,b:+b,z,q:[]};cur.push(sec);continue}
const f=l.split('|');if(!sec)continue;sec.q.push({lv:+f[0],min:+f[1]||Math.max(1,+f[0]-5),nm:f[2],gz:f[3],gv:f[4],xy:f[5],ch:+f[6]||0,pre:+f[7]||0,obj:f[8]||'',id:+f[9]||0,sz:sec.z.split(' · ')[0]});const r=sec.q[sec.q.length-1];if(QGM[r.id])r.min=QGM[r.id]}}
const RQ=new Map();for(const k in ROUTE)for(const S of ROUTE[k])for(const x of S.q)if(x.id&&!RQ.has(x.id))RQ.set(x.id,x);
function rqAsQ(id){const x=RQ.get(id);if(!x)return null;return {id,n:x.nm,lv:x.lv,m:x.min,z:x.gz||x.sz,o:x.obj,g:(x.gv||x.xy)?[x.gv||'',x.gz||x.sz,x.xy||'','npc']:null,r:null,t:[],rt:1}}
{const QMIN={};for(const k in ROUTE)for(const S of ROUTE[k])for(const q of S.q){if(QMIN[q.nm]==null||q.min<QMIN[q.nm])QMIN[q.nm]=q.min}
const RW={};DGS.forEach(d=>d.q.forEach(q=>q.rw.forEach(id=>{RW[id]=Math.min(RW[id]??99,Math.max(q.min,d.lo))})));
const DGKO={};DGS.forEach(d=>{DGKO[d.ko]=d;if(d.old)DGKO[d.old]=d});
for(const it of ITEMS){let ob=99;
if(RW[it.id]!=null)ob=Math.min(ob,RW[it.id]);
for(const i of it.src){const s=SRC[i];if(!s)continue;let v=it.lv;
if(s.k===0&&DG[s.dg])v=DG[s.dg].lo;
else if(s.k===1){const m=s.qn.match(/^(.+?) · 퀘스트 보상$/);const qm=(s.href||'').match(/(?:quest=|\/quest\/)(\d+)/); if(m&&DGKO[m[1]])v=Math.max(DGKO[m[1]].lo,RW[it.id]??0);else if(qm&&typeof D_QLV!=='undefined'&&D_QLV[qm[1]]!=null)v=Math.max(it.lv,D_QLV[qm[1]]);else if(QMIN[s.qn]!=null)v=QMIN[s.qn]}
ob=Math.min(ob,v);(it._sv=it._sv||[]).push([s,v])}
it.ob=Math.max(it.lv,ob===99?it.lv:ob);
if(it._sv&&it._sv.length<2)delete it._sv;else if(RW[it.id]!=null)it._rw=RW[it.id];
if(it.ob<=1){const t=it.st;const S=['str','agi','sta','int','spi'].reduce((a,k)=>a+(t[k]||0),0)+Math.max(t.sp||0,t.heal||0)*.45+(t.ap||0)*.5+(t.dps||0)*.6+(t.mp5||0)*2+((t.crit||0)+(t.hit||0)+(t.scrit||0)+(t.shit||0))*8;
if(S>8){it.ob=Math.min(60,Math.round(S*(it.sl==='2h'?.6:.85)));it.lv=it.ob;it.est=true}}}}
const CONT={};'엘윈 숲,던 모로,서부 몰락지대,모단 호수,붉은마루 산맥,그늘숲,저습지,은빛소나무 숲,힐스브래드 구릉지,아라시 고원,가시덤불 골짜기,저주받은 땅,황야의 땅,슬픔의 늪,알터랙 산맥,동부 내륙지,이글거리는 협곡,불타는 평원,서부 역병지대,동부 역병지대,티리스팔 숲,스톰윈드,아이언포지'.split(',').forEach(z=>CONT[z]='동부 왕국');
'텔드랏실,어둠의 해안,잿빛 골짜기,돌발톱 산맥,불모의 땅,먼지진흙 습지대,잊혀진 땅,페랄라스,버섯구름 봉우리,타나리스,아즈샤라,악령의 숲,운고로 분화구,여명의 설원,실리더스,다르나서스'.split(',').forEach(z=>CONT[z]='칼림도어');CONT['제프라스 섬']='제프라스 섬';
const CONT_IC={'동부 왕국':'🏰','칼림도어':'🌴','제프라스 섬':'🏝️'};
const contTag=z=>CONT[z]?'<span class="tag ct">'+CONT_IC[CONT[z]]+' '+CONT[z]+'</span>':'';
const BOAT='동부 왕국 ↔ 칼림도어: <b>스톰윈드 항구</b>에서 어둠의 해안 <b>아우버다인</b>으로 바로 가는 배가 생겼어요(포에버). 저습지 <b>메네실 항구</b> 배는 <b>사우스쇼어</b>(힐스브래드)를 거쳐 아우버다인으로 돌아요(한쪽 방향). 메네실 ↔ 테라모어 배도 그대로예요.';
const BOATS=[[['힐스브래드 구릉지'],['저습지','어둠의 해안','가시덤불 골짜기','스톰윈드','엘윈 숲'],'사우스쇼어(힐스브래드)는 저습지 메네실 항구에서 배를 타면 바로 가요(메네실 → 사우스쇼어 → 아우버다인 순서로 도는 배).'],
[['강물터'],['타나리스'],'강물터 화약심지 항구 ↔ 타나리스 스팀휘들 항구 사이에 배가 있어요(양 진영).'],
[['어둠의 해안','텔드랏실','잿빛 골짜기'],['스톰윈드','엘윈 숲','서부 몰락지대','붉은마루 산맥','그늘숲'],'스톰윈드 항구 ↔ 아우버다인(어둠의 해안) 배가 새로 생겼어요.'],
[['가시덤불 골짜기'],['불모의 땅','먼지진흙 습지대','타나리스'],'가시덤불 골짜기 무법항 ↔ 불모의 땅 톱니항 배를 타면 빨라요.']];
function boatTip(za,zb){if(!za||!zb||za===zb)return '';for(const [A,B,t] of BOATS)if((A.includes(za)&&B.includes(zb))||(A.includes(zb)&&B.includes(za)))return t;return ''}
const PV=true;
const KEY=QA?'wowf2_qa':PVP?'wowf2_pv':'wowf2';
const QABAR='<div class="pvbar qa"><b>🧪 시험용 칸</b><span>실제 기록·기기 연동과 따로 저장돼요</span><button class="lnk" data-a="qareset">처음 상태로</button><a href="./">실제 앱 ›</a></div>';
const QA_DB=()=>({cur:'qa1',list:[{id:'qa1',name:'시험 캐릭터',race:'human',cls:'warrior',spec:'protection',lv:30,eq:{},fq:{},dq:{}}]});
const C_OBJ='eq eqv mq dq fq ql qp bag bank profLv pfSk notes dk fxQ rpbd dgpOld dgp dgrs qc stChk ahtm ahw ahbuy rwPick fpk unkL rsSkip t1q legDg legC legP ms rprep repOn prepOff frsp lib gcIn setPick bisPick imported sess xp wsk tal tal2 _f'.split(' '),
C_ARR='jl gl pdg wish dgRuns profs cmp nogo rep rsBack taxi'.split(' '),DB_OBJ='del gq gobs gql gjp frsp frpin frown'.split(' ');
const isMap=v=>!!v&&typeof v==='object'&&!Array.isArray(v),hasK=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const txC=t=>t.replace(/</g,'‹').replace(/>/g,'›').replace(/"/g,'”');
function txFix(v){if(typeof v==='string')return txC(v);if(Array.isArray(v)){for(let i=0;i<v.length;i++)v[i]=txFix(v[i]);return v}
if(v&&typeof v==='object')for(const k of Object.keys(v)){const n=txC(k),x=txFix(v[k]);if(n!==k)delete v[k];v[n]=x}return v}
function dbFix(o){if(!isMap(o)||!Array.isArray(o.list))return null;
if(/[<>]|\\"/.test(JSON.stringify(o))){const K=o.list.map(c=>{const n=isMap(c)&&isMap(c.notes)?c.notes:null;return n?[isMap(n.q)?{...n.q}:null,Array.isArray(n.p)?n.p.map(x=>x&&x.t):null]:null});txFix(o);
o.list.forEach((c,i)=>{const k=K[i];if(!k)return;const n=c.notes;if(k[0])for(const id in k[0])if(typeof k[0][id]==='string'&&hasK(n.q,id))n.q[id]=k[0][id];if(k[1])n.p.forEach((x,j)=>{if(x&&typeof k[1][j]==='string')x.t=k[1][j]})})}
o.list=o.list.filter(c=>{if(!isMap(c)||!c.id||!hasK(CINFO,c.cls))return false;
c.id=String(c.id);if(c.name!=null&&typeof c.name!=='string')c.name=typeof c.name==='object'?'':String(c.name);if(!RACES.some(r=>r[0]===c.race))c.race='human';
if(typeof c.lv!=='number'||!(c.lv>=1&&c.lv<=60))c.lv=Math.max(1,Math.min(60,parseInt(c.lv)||1));if(typeof c._t!=='number')delete c._t;if(typeof c.armTs==='string')c.armTs=c.armTs.replace(/”/g,'"');
const cut=k=>{if(c[k]!=null){c._cut=1;if(isMap(c._f))for(const q in c._f)if(q==='*'||q===k||q.startsWith(k+'.'))delete c._f[q]}delete c[k]};
C_OBJ.forEach(k=>{if(k in c&&!isMap(c[k])&&!(c[k]===null&&k.startsWith('tal')))cut(k)});C_ARR.forEach(k=>{if(k in c&&!Array.isArray(c[k]))cut(k);else if(c[k])c[k]=c[k].filter(x=>x!=null)});if(!c.eq)c.eq={};
if(c.notes){if(!isMap(c.notes.q))delete c.notes.q;['p','x'].forEach(k=>{if(k in c.notes&&!Array.isArray(c.notes[k]))delete c.notes[k]});if(c.notes.p)c.notes.p=c.notes.p.filter(isMap)}
if(c.jl)c.jl=c.jl.filter(isMap);if(c._f)for(const k in c._f)if(typeof c._f[k]!=='number')delete c._f[k];return true});
DB_OBJ.forEach(k=>{if(k in o&&!isMap(o[k]))delete o[k]});if('ent' in o)if(Array.isArray(o.ent))o.ent=o.ent.filter(isMap);else delete o.ent;
if(!o.list.some(c=>c.id===o.cur))o.cur=o.list[0]?o.list[0].id:null;return o}
let LASTJS=null;
let DB=(()=>{let s=null;try{s=localStorage.getItem(KEY)||(PVP&&!QA?localStorage.getItem('wowf2'):null)}catch(e){}
if(s){let o=null;try{o=JSON.parse(s)}catch(e){}const n0=o&&Array.isArray(o.list)?o.list.length:-1,r=dbFix(o);if(!r||r.list.length<n0)try{localStorage.setItem(KEY+'_bad',s)}catch(e){}if(r){LASTJS=JSON.stringify(r);return r}}
return QA?QA_DB():{cur:null,list:[]}})();
const badRec=()=>{try{return localStorage.getItem(KEY+'_bad')||''}catch(e){return ''}};
const badBox=k=>badRec()?'<div class="'+(k||'')+'card"><h3>⚠ 읽지 못한 예전 기록이 있어요</h3><p class="note">저장된 기록이 깨져서 다 읽지 못했어요. 원본은 지우지 않고 이 기기에 따로 뒀어요. 기기 연동을 쓰고 있었다면 다른 기기 기록을 다시 가져와요.</p><div class="bkb"><button class="btn sm" data-a="badcp">📋 원본 복사</button><button class="btn sm ghost" data-a="baddel">안내 지우기</button></div></div>':'';
DB.list.forEach(c=>{if(c&&typeof c.lv!=='number')c.lv=Math.max(1,Math.min(60,parseInt(c.lv)||1))});
function eqFix(L){(L||[]).forEach(c=>{if(c&&(!c.eq||typeof c.eq!=='object'))c.eq={}})}eqFix(DB.list);
DB.list.forEach(c=>{if(!c)return;if(c.sess&&!(c.sess.secs<=259200)){delete c.sess;if(c.gold===0)delete c.gold}(c.jl||[]).forEach(e=>{if(e.ss>259200){e.ss=0;e.sx=0}})});
let LOOK=0;const LOOKC={low:['사냥꾼','hunter','beast-mastery','nightelf',14],mid:['전사','warrior','protection','human',35],max:['사제','priest','holy','dwarf',60]};
const LOOKBAR='<div class="pvbar look"><b>👀 둘러보는 중</b><span>바꾼 것은 저장되지 않아요</span><button class="btn sm" data-a="lookend">내 캐릭터 만들기</button></div>';


const LOOKX=/^(imp|impgo|bkin|bkout|bklink|bkpend|sy[a-z]+|fsload|fspick|armlink|armrq)$/;
let SAVE_ERR=0;const saveRaw=()=>{if(LOOK)return;try{const js=JSON.stringify(DB);localStorage.setItem(KEY,js);LASTJS=js}catch(e){ SAVE_ERR=Date.now();try{toast('저장 공간이 모자라 저장하지 못했어요')}catch(_){}}};
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{const o=dbFix(JSON.parse(e.newValue));if(!o)return;if(LOOK){if(!o.list.length)return;LOOK=0;ui.sheet=null}const cur=DB.cur;DB=o;LASTJS=JSON.stringify(o);
if(cur&&DB.list.some(x=>x.id===cur))DB.cur=cur;else if(!DB.list.some(x=>x.id===DB.cur))DB.cur=DB.list[0]?DB.list[0].id:null;stRe()}catch(_){}});

const save=()=>{const c=DB.list.find(x=>x.id===DB.cur);if(c)ftStamp(c);saveRaw();syQueue()};
const FT_NO=new Set('id _t _f _cut jl gl notes fxT fxQ bag bank gold rep repT repSrc ql qp xp sess imported fsT fsName fsRedo realm seenLv arm armAt armG armTs'.split(' ')),FT_SET=new Set(['mq','dq','fq']);
function ftStamp(c){const t=c._t=Math.max(Date.now(),(c._t||0)+1);let p=null;try{p=(JSON.parse(LASTJS||'null')||{list:[]}).list.find(x=>x&&x.id===c.id)}catch(e){}if(!p)return;
const F=isMap(c._f)?c._f:{},J=v=>JSON.stringify(v);
for(const k of new Set([...Object.keys(p),...Object.keys(c)])){if(FT_NO.has(k))continue;const a=p[k],b=c[k];if(a===b)continue;
if((isMap(a)||a==null)&&(isMap(b)||b==null)&&(a||b)){const A=a||{},B=b||{},D=[...new Set([...Object.keys(A),...Object.keys(B)])].filter(x=>J(A[x])!==J(B[x]));if(!D.length)continue;
if(FT_SET.has(k)){ const X=D.filter(x=>!hasK(B,x)),N=D.filter(x=>hasK(B,x));
if(X.length>40){for(const q in F)if(q.startsWith(k+'.'))delete F[q];F[k]=t}else X.forEach(x=>{F[k+'.'+x]=t});N.forEach(x=>{if(N.length<=40||F[k+'.'+x]||F[k])F[k+'.'+x]=t})}
else if(D.length>40)F[k]=t;else D.forEach(x=>{F[k+'.'+x]=t})}
else if(J(a)!==J(b))F[k]=t}
const nq=x=>(x.notes&&x.notes.q)||{},np=x=>new Map(((x.notes&&x.notes.p)||[]).map(n=>[String(n.at),J(n)]));{const A=nq(p),B=nq(c);for(const x of new Set([...Object.keys(A),...Object.keys(B)]))if(A[x]!==B[x])F['nq.'+x]=t;const C=np(p);np(c).forEach((v,x)=>{if(C.has(x)&&C.get(x)!==v)F['np.'+x]=t})}
const K=Object.keys(F);if(K.length>600)K.filter(x=>x!=='*').sort((x,y)=>F[x]-F[y]).slice(0,K.length-600).forEach(x=>{delete F[x]});if(K.length)c._f=F}
function ftFold(w,o,W0){const a=isMap(W0._f)?W0._f:{},b=isMap(o._f)?o._f:{},T={};const add=(k,x)=>{if(!FT_NO.has(k)&&k!=='nq'&&k!=='np')(T[k]=T[k]||new Set()).add(x)};
[a,b].forEach(F=>{for(const q in F)if(q!=='*'){const i=q.indexOf('.');add(i<0?q:q.slice(0,i),i<0?'':q.slice(i+1))}});
if(a['*']||b['*'])[...Object.keys(W0),...Object.keys(o)].forEach(k=>add(k,''));
const iw=impT(W0),io=impT(o),cp=v=>JSON.parse(JSON.stringify(v));
for(const k in T){const g=SY_IMP.includes(k),at=(F,i,x)=>Math.max(F['*']||0,F[k]||0,(x!=null&&F[k+'.'+x])||0,g?i:0),A=W0[k],B=o[k];
if((isMap(A)||A==null)&&(isMap(B)||B==null)&&(A||B)){const X=T[k];if(X.has('')){Object.keys(A||{}).forEach(x=>X.add(x));Object.keys(B||{}).forEach(x=>X.add(x));X.delete('')}
for(const x of X){const ta=at(a,iw,x),tb=at(b,io,x);if(ta===tb)continue;const S=ta>tb?A:B,M=w[k]=isMap(w[k])?w[k]:{};if(hasK(S,x))M[x]=cp(S[x]);else delete M[x]}}
else{const ta=at(a,iw),tb=at(b,io);if(ta===tb)continue;const v=ta>tb?A:B;if(v===undefined)delete w[k];else w[k]=cp(v)}}
for(const q of new Set([...Object.keys(a),...Object.keys(b)])){const m=/^n([qp])\.(.*)$/.exec(q);if(!m)continue;const ta=a[q]||0,tb=b[q]||0;if(ta===tb)continue;const S=((ta>tb?W0:o).notes)||{},N=w.notes=isMap(w.notes)?w.notes:{};
if(m[1]==='q'){N.q=N.q||{};if(hasK(S.q,m[2]))N.q[m[2]]=S.q[m[2]];else delete N.q[m[2]]}else{const n=(S.p||[]).find(x=>x&&String(x.at)===m[2]),i=(N.p||[]).findIndex(x=>x&&String(x.at)===m[2]);if(n&&i>=0)N.p[i]=cp(n)}}
const F=w._f=isMap(w._f)?w._f:{};for(const q in b)if(b[q]>(F[q]||0))F[q]=b[q]}
const SYNC_K='wfh_sync',SYNC_DESC='wowf-helper sync (와포 도우미 기록)',SYNC_F='wowf-helper.json';
let SY=(()=>{if(SBX)return {};try{return JSON.parse(localStorage.getItem(SYNC_K))||{}}catch(e){return {}}})();
const SYC_K='wfh_sc',SYC_P=location.pathname.replace(/[^/]*$/,'');
function syCookie(){if(SBX)return;try{const v=SY.bid&&SY.key?SY.bid+'-'+SY.key:'';document.cookie=SYC_K+'='+(v?encodeURIComponent(v)+'; Max-Age=34560000':'; Max-Age=0')+'; Path='+SYC_P+'; Secure; SameSite=Strict'}catch(e){}}
const syCookieGet=()=>{try{const m=document.cookie.match(new RegExp('(?:^|; )'+SYC_K+'=([^;]+)'));return m?decodeURIComponent(m[1]):''}catch(e){return ''}};
const sySave=()=>{if(SBX)return;try{localStorage.setItem(SYNC_K,JSON.stringify(SY))}catch(e){}syCookie()};
let syT=null,syBusy=false,syHold=0;
const syOn=()=>!SBX&&!LOOK&&(!!(SY.bid&&SY.key)||!!(SY.tok&&SY.gid));const SBX_SY='시험용 칸에서는 기기 연동이 꺼져 있어요';
function syQueue(){if(!syOn())return;clearTimeout(syT);syT=setTimeout(()=>syPush(),Math.max(4000,syHold-Date.now()+300))}
async function syGh(path,opt){const r=await fetch('https://api.github.com'+path,Object.assign({cache:'no-store'},opt||{},{headers:{'Authorization':'Bearer '+SY.tok,'Accept':'application/vnd.github+json','Content-Type':'application/json'}}));
if(!r.ok){const e=new Error(String(r.status));e.status=r.status;throw e}return r.status===204?null:r.json()}
const syBody=()=>JSON.stringify({v:1,t:Date.now(),cur:DB.cur,list:DB.list,del:DB.del||{},gq:DB.gq||{},ent:DB.ent||[],gobs:DB.gobs||{},gql:DB.gql||{},gjp:DB.gjp||{},frsp:DB.frsp||{},frpin:DB.frpin||{},frown:DB.frown||{}});
function syMergeGame(R){let local=false,remote=false;
const A=DB.gq||{},B=R.gq||{},q={...A};
for(const id in B){const a=A[id],b=B[id];if(b&&(!a||(b.at||0)>(a.at||0))){q[id]=b;local=true}}
for(const id in A){const b=B[id];if(!b||(A[id].at||0)>(b.at||0))remote=true}
if(Object.keys(q).length)DB.gq=q;
const GA=DB.gobs||{},GB=R.gobs||{},go=JSON.parse(JSON.stringify(GA));
for(const id in GB){go[id]=go[id]||{};for(const k in GB[id])if(go[id][k]===undefined){go[id][k]=GB[id][k];local=true}}
for(const id in GA)for(const k in GA[id])if(!GB[id]||GB[id][k]===undefined)remote=true;
if(Object.keys(go).length)DB.gobs=go;
{const LA=DB.gql||{},LB=R.gql||{},lo={...LA};for(const id in LB){if(!(lo[id]<=LB[id])){lo[id]=LB[id];local=true}}for(const id in LA)if(!(LB[id]<=LA[id]))remote=true;if(Object.keys(lo).length){DB.gql=lo;if(local)gObsApply()}}
{const JA=DB.gjp||{},JB=R.gjp||{},jo=JSON.parse(JSON.stringify(JA));for(const id in JB){jo[id]=jo[id]||{};for(const j in JB[id])if(!jo[id][j]){jo[id][j]=JB[id][j];local=true}}for(const id in JA)for(const j in JA[id])if(!JB[id]||!JB[id][j])remote=true;if(Object.keys(jo).length)DB.gjp=jo}
const EA=DB.ent||[],EB=Array.isArray(R.ent)?R.ent:[],eo=EA.map(e=>({...e}));const same=(x,y)=>x.z===y.z&&x.n===y.n&&Math.hypot(x.x-y.x,x.y-y.y)<4;
EB.forEach(e=>{const o=eo.find(y=>same(y,e));if(o){if((e.c||1)>(o.c||1)){o.c=e.c;local=true}}else{eo.push({...e});local=true}});
EA.forEach(e=>{const o=EB.find(y=>same(y,e));if(!o||(e.c||1)>(o.c||1))remote=true});
if(eo.length)DB.ent=eo.slice(-400);
{const FA=DB.frsp||{},FB=R.frsp&&typeof R.frsp==='object'?R.frsp:{},fo={...FA};for(const k in FB){const b=FB[k];if(b&&b.s&&(!fo[k]||(b.t||0)>(fo[k].t||0))){fo[k]=b;local=true}}for(const k in FA){const b=FB[k];if(!b||(FA[k].t||0)>(b.t||0))remote=true}if(Object.keys(fo).length)DB.frsp=fo}
{const FA=DB.frpin||{},FB=R.frpin&&typeof R.frpin==='object'?R.frpin:{},fo={...FA};for(const k in FB){const b=FB[k];if(b&&typeof b.t==='number'&&(!fo[k]||b.t>(fo[k].t||0))){fo[k]={p:b.p?1:0,t:b.t};local=true}}for(const k in FA){const b=FB[k];if(!b||(FA[k].t||0)>(b.t||0))remote=true}if(Object.keys(fo).length)DB.frpin=fo}
{const FA=DB.frown||{},FB=R.frown&&typeof R.frown==='object'?R.frown:{},fo={};const ks=o=>Array.isArray(o&&o.k)?o.k.filter(K=>K&&K.x&&K.d):[];
for(const k of new Set([...Object.keys(FA),...Object.keys(FB)])){const a=FA[k],b=FB[k];const A=ks(a),B=ks(b);const K=A.slice();B.forEach(x=>{if(!K.some(y=>y.x===x.x))K.push(x)});
const w=(b&&(b.t||0)>((a&&a.t)||0))?b:(a||b);fo[k]={k:K.slice(0,4),t:(w&&w.t)||0,x:w&&w.x?1:0};
if(!a||K.length>A.length||(b&&(b.t||0)>(a.t||0)))local=true;if(!b||A.some(x=>!B.some(y=>y.x===x.x))||(a&&b&&(a.t||0)>(b.t||0)))remote=true}
if(Object.keys(fo).length)DB.frown=fo}
return {local,remote}}
const SY_IMP=['eq','eqv','bag','bank','gold','rep','repT','repSrc','ql','qp','lv','tal','wsk','taxi','sess','xp','profLv','profs','imported','spec','fsT','fsName','realm'];
const impT=c=>(c&&c.imported&&c.imported.t)||0;
function syFold(w,o){const W0=isMap(w._f)||isMap(o._f)?JSON.parse(JSON.stringify(w)):null;const ch=syFold0(w,o);if(!W0)return ch;ftFold(w,o,W0);return JSON.stringify(w)!==JSON.stringify(W0)}
function syFold0(w,o){let ch=false;
if(impT(o)>impT(w)){SY_IMP.forEach(k=>{if(k in o&&JSON.stringify(w[k])!==JSON.stringify(o[k])){w[k]=JSON.parse(JSON.stringify(o[k]));ch=true}})}
const fw=w.fxT||0,fo=o.fxT||0;
if(fo>fw){const X=o.fxQ||{};['mq','dq'].forEach(k=>{const A=w[k]||{},B=JSON.parse(JSON.stringify(o[k]||{}));for(const id in A)if(A[id]&&!B[id]&&!X[id])B[id]=A[id];w[k]=B});
const oj=Array.isArray(o.jl)?o.jl:[],ot=new Set(oj.map(x=>x&&x.t));w.jl=JSON.parse(JSON.stringify(oj)).concat((Array.isArray(w.jl)?w.jl:[]).filter(x=>x&&x.t>fo&&!ot.has(x.t))).sort((x,y)=>x.t-y.t).slice(-300);
const og=Array.isArray(o.gl)?o.gl:[],last=og.length?og[og.length-1][0]:0;w.gl=JSON.parse(JSON.stringify(og)).concat((Array.isArray(w.gl)?w.gl:[]).filter(x=>Array.isArray(x)&&x[0]*1e3>fo&&x[0]>last)).slice(-500);
w.fxT=fo;w.fxQ=JSON.parse(JSON.stringify(X));ch=true}
const fxS=fw>fo?(w.fxQ||{}):{};
['mq','dq','fq'].forEach(k=>{const A=o[k];if(!A||typeof A!=='object')return;const B=w[k]=w[k]||{};for(const id in A)if(A[id]&&!B[id]&&!(k!=='fq'&&fxS[id])){B[id]=A[id];ch=true}});
if(Array.isArray(o.jl)&&o.jl.length){const A=w.jl=Array.isArray(w.jl)?w.jl:[];const has=new Set(A.map(x=>x&&x.t));const add=o.jl.filter(x=>x&&!has.has(x.t)&&!(fw>fo&&x.t<=fw));
if(add.length){w.jl=A.concat(JSON.parse(JSON.stringify(add))).sort((x,y)=>x.t-y.t).slice(-300);ch=true}}
if(o.notes&&typeof o.notes==='object'){const a=o.notes,N=w.notes=w.notes&&typeof w.notes==='object'?w.notes:{};
if(a.q&&typeof a.q==='object'){N.q=N.q||{};for(const id in a.q)if(!(id in N.q)){N.q[id]=a.q[id];ch=true}}
const X=new Set([...(N.x||[]),...(a.x||[])]);if(X.size>(N.x||[]).length){N.x=[...X].slice(-300);ch=true}
const P=N.p=Array.isArray(N.p)?N.p:[];for(let i=P.length-1;i>=0;i--)if(P[i]&&X.has(P[i].at)){P.splice(i,1);ch=true}
(Array.isArray(a.p)?a.p:[]).forEach(n=>{if(n&&n.at&&!X.has(n.at)&&!P.some(y=>y&&y.at===n.at)){P.push(JSON.parse(JSON.stringify(n)));ch=true}})}
return ch}
const gameNm=c=>String((c&&(c.fsName||c.name))||'').trim();
const syNm=c=>{const n=gameNm(c).toLowerCase();return n?n+'|'+((c&&c.cls)||''):''};
const CF_SKIP=new Set(['id','name','_t','_f','_cut','dk','notes','jl','mq','dq','fq','fxT','fxQ']);
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
function charFill(w,o){let ch=false;for(const k of Object.keys(o)){if(CF_SKIP.has(k)||SY_IMP.includes(k)||(k==='gl'&&(w.fxT||0)!==(o.fxT||0)))continue;const a=w[k],b=o[k];if(b==null)continue;
if(a==null||a===''||(Array.isArray(a)&&!a.length&&Array.isArray(b)&&b.length)||(isObj(a)&&!Object.keys(a).length&&isObj(b))){w[k]=JSON.parse(JSON.stringify(b));ch=ch||JSON.stringify(a)!==JSON.stringify(b);continue}
if(isObj(a)&&isObj(b))for(const s2 in b)if(!(s2 in a)){a[s2]=JSON.parse(JSON.stringify(b[s2]));ch=true}}
return ch}
const cfSz=c=>{let n=0;for(const k in c)if(!SY_IMP.includes(k)&&!CF_SKIP.has(k))n+=JSON.stringify(c[k]||'').length;['mq','dq','fq'].forEach(k=>{n+=Object.keys(c[k]||{}).length*8});return n};
function charDedup(list,del){const grp={};list.forEach(c=>{const k=syNm(c);if(k)(grp[k]=grp[k]||[]).push(c)});
const drop=new Set();let curTo=null;const now=Date.now();
Object.values(grp).forEach(g=>{if(g.length<2)return;g.sort((a,b)=>(cfSz(b)-cfSz(a))||(impT(b)-impT(a))||((b._t||0)-(a._t||0)));const keep=g[0];
const gn=(g.find(x=>x.fsName)||{}).fsName;let n=0;
g.slice(1).forEach(x=>{if(keep.realm&&x.realm&&keep.realm!==x.realm)return;
syFold(keep,x);charFill(keep,x); if(x.dk&&typeof x.dk==='object'){for(const sl in x.dk)if(x.dk[sl]&&typeof x.dk[sl]==='object'&&!(keep.dk&&keep.dk[sl])&&!(Array.isArray(keep.dgRuns)&&keep.dgRuns.some(r=>r&&r.d===sl&&(r.t||0)>=(x.dk[sl]._s||0))) ){keep.dk=keep.dk&&typeof keep.dk==='object'?keep.dk:{};keep.dk[sl]=JSON.parse(JSON.stringify(x.dk[sl]))}try{if(ui.dgRun&&ui.dgRun[x.id]&&!ui.dgRun[keep.id])ui.dgRun=Object.assign({},ui.dgRun,{[keep.id]:ui.dgRun[x.id]})}catch(e){}}
if(!keep.arm&&x.arm)keep.arm=x.arm;
drop.add(x.id);del[x.id]=Math.max(del[x.id]||0,x._t||0,now);if(x.id===DB.cur)curTo=keep.id;n++});
if(!n)return;if(gn){keep.name=gn;keep.fsName=gn} keep._t=Math.max(now,...g.map(x=>x._t||0)) });
return {list:drop.size?list.filter(c=>!drop.has(c.id)):list,drop,curTo}}
function charDedupNow(){if(!Array.isArray(DB.list))return 0;DB.del=DB.del||{};const r=charDedup(DB.list,DB.del);if(!r.drop.size)return 0;DB.list=r.list;if(r.curTo)DB.cur=r.curTo;if(!DB.list.some(x=>x.id===DB.cur))DB.cur=DB.list[0]?DB.list[0].id:null;saveRaw();syQueue();return r.drop.size}

function syMerge(R,join){if(!R||!Array.isArray(R.list))return {local:false,remote:false};
const del=Object.assign({},DB.del||{});for(const k in R.del||{})del[k]=Math.max(del[k]||0,R.del[k]);
const tt=x=>x._cut?0:x._t||0;const rm={};R.list.forEach(x=>{rm[x.id]=x});const out=[];let local=false,remote=false;const seen=new Set();
DB.list.forEach(l=>{seen.add(l.id);const r=rm[l.id];
if(r&&(tt(r)>tt(l)||(l._cut&&!r._cut))){const w=JSON.parse(JSON.stringify(r));if(syFold(w,l))remote=true;out.push(w);local=true}
else{const ch=!!r&&syFold(l,r);out.push(l);if(ch)local=true;if(r&&r._cut||l._cut){delete l._cut;local=remote=true} if(!r||(l._t||0)>(r._t||0)||ch||impT(l)>impT(r)||syFold(JSON.parse(JSON.stringify(r)),l) )remote=true}});
R.list.forEach(r=>{if(!seen.has(r.id)){delete r._cut;out.push(r);local=true}});
out.forEach(c=>{if(c&&typeof c.lv!=='number')c.lv=Math.max(1,Math.min(60,parseInt(c.lv)||1))});
let list=out.filter(x=>{const dd=del[x.id];if(dd&&dd>=(x._t||0)){if(rm[x.id])remote=true;if(DB.list.some(y=>y.id===x.id))local=true;return false}return true});
let curTo=null;{const r=charDedup(list,del);if(r.drop.size){list=r.list;curTo=r.curTo;local=true;remote=true}}
if(JSON.stringify(del)!==JSON.stringify(R.del||{}))remote=true;
DB.list=list;DB.del=del;if(curTo)DB.cur=curTo;
{const gm=syMergeGame(R);if(gm.local)local=true;if(gm.remote)remote=true}
if(join&&R.cur&&list.some(x=>x.id===R.cur)&&DB.cur!==R.cur){DB.cur=R.cur;local=true}
if(!DB.cur||!list.some(x=>x.id===DB.cur))DB.cur=(list.find(x=>x.id===R.cur)||list[0]||{}).id||null;
return {local,remote}}
const JB='https://jsonblob.com/api/jsonBlob';
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
let _syK=null;async function syCK(){if(_syK&&_syK.k===SY.key+SY.bid)return _syK.c;const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(SY.key),'PBKDF2',false,['deriveKey']);
const c=await crypto.subtle.deriveKey({name:'PBKDF2',salt:new TextEncoder().encode('wfh-sync:'+SY.bid),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);_syK={k:SY.key+SY.bid,c};return c}
async function syZip(txt,zip){if(typeof CompressionStream==='undefined')return null;const s=new Blob([txt]).stream().pipeThrough(zip?new CompressionStream('gzip'):new DecompressionStream('gzip'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function syEnc(txt){const iv=crypto.getRandomValues(new Uint8Array(12));const z=await syZip(txt,true);const data=z||new TextEncoder().encode(txt);
const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await syCK(),data);return {v:1,z:z?1:0,iv:b64(iv),d:b64(ct)}}
async function syDec(o){if(!o||!o.d)return null;const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(o.iv)},await syCK(),unb64(o.d));
return JSON.parse(o.z?new TextDecoder().decode(await syZip(new Blob([pt]),false)):new TextDecoder().decode(pt))}
const syWhy=e=>!e?'알 수 없는 오류':e.name==='AbortError'?'저장 서비스가 답이 없어요':e.status?('저장 서비스 응답 '+e.status+(e.status===403||e.status===429?' (요청이 막혔어요)':'')):e.message==='noid'?'저장 번호를 못 받았어요':e.name==='TypeError'?'저장 서비스에 접속하지 못했어요 ('+(e.message||'').slice(0,40)+')':(e.name+': '+(e.message||'')).slice(0,60);
const syErr=(e,mode)=>e&&e.name==='OperationError'?'연동 코드가 맞지 않아요 · 다시 넣어 주세요':e&&e.status===404?'연동 기록이 사라졌어요 · 「새 연동 코드」를 만들어 주세요':e&&e.status===401?'토큰이 맞지 않거나 만료됐어요':'인터넷 연결을 확인해 주세요 · '+syWhy(e);
const TD='https://textdb.dev/api/data/';
let ARMRQ=(()=>{try{const a=JSON.parse(localStorage.getItem(LSK('wfh_armrq'))||'[]');return (Array.isArray(a)?a:[]).map(x=>typeof x==='string'?{n:x,rg:'kr',t:0,c:1}:x).filter(x=>x&&x.n)}catch(e){return []}})();
const armRqSave=()=>{if(SBX&&!QA)return;try{localStorage.setItem(LSK('wfh_armrq'),JSON.stringify(ARMRQ.slice(-10)))}catch(e){}};
const ARMQ_N=16;const armQKey=line=>{let h=0;for(const ch of line.toLowerCase())h=(h*31+ch.codePointAt(0))>>>0;const i=h%ARMQ_N;return i?'wfh-armreq-'+i:'wfh-armreq'};
const armNm=raw=>String(raw||'').trim().replace(/\s+/g,'').replace(/[–—]/g,'-');
const armNmOk=n=>/^[^\s|/\\-]{1,12}-[^\s|/\\]{2,24}$/.test(n);
async function armQPut(line){const K=TD+armQKey(line);const lk=line.toLowerCase();const has=t=>String(t||'').split('\n').some(x=>x.trim().toLowerCase()===lk);const nap=ms=>new Promise(z=>setTimeout(z,ms));
for(let i=0;i<4;i++){try{const r=await fetch(K,{cache:'no-store'});const t=r.ok?(await r.text()):'';
if(!has(t)){const L=t.split('\n').map(x=>x.trim()).filter(Boolean);L.push(line);const w=await fetch(K,{method:'POST',headers:{'Content-Type':'text/plain'},body:L.slice(-200).join('\n')});if(!w.ok)throw new Error(w.status)}
await nap(1200+Math.random()*800);const r2=await fetch(K,{cache:'no-store'});if(r2.ok&&has(await r2.text()))return true}catch(e){}
await nap(700+Math.random()*1500*(i+1))}
return false}

let ARMRS=null,ARMRS_AT=0;
function armRqSt(x){const rg=x.rg||'kr';const lk=(rg+'|'+x.n).toLowerCase();if(ARM[rg+'/'+x.n.toLowerCase()])return 'in';const r=ARMRS&&ARMRS[lk];
if(r){if(r[0]==='ok'||r[0]==='have')return 'soon';if(r[0]==='nf'||r[0]==='bad')return Date.parse(r[1])>=(x.t||0)-2*3600e3?r[0]:'wait';if(r[0]==='full')return 'full'}return 'wait'}
const armRqLive=()=>ARMRQ.some(x=>{const s=armRqSt(x);return s==='wait'||s==='soon'||s==='full'});
function armRqFetch(force){if(SBX||!(ARMRQ.length||ARMDQ.length||admKey()))return Promise.resolve();if(!force&&Date.now()-ARMRS_AT<90e3)return Promise.resolve();ARMRS_AT=Date.now();
return fetch('data/armory/req.json?t='+Math.floor(Date.now()/60e3),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.r)ARMRS=j.r;if(j&&j.r){ARMD=j.d||{};ARMA=j.a||{};ARMM=j.m||{}}const c1=armDqTidy(!!(j&&j.r));armRqTidy(!!(j&&j.r),c1)}).catch(()=>{})}
let ARMRQ_SIG='';
function armRqTidy(gotRes,c1){let ch=0;const now=Date.now();
ARMRQ=ARMRQ.filter(x=>{const s=armRqSt(x);if(s==='in'){if(x.t)toast('✅ '+x.n+' 친구 칸에 들어갔어요');ch=1;return false}if((s==='nf'||s==='bad')&&now-(x.t||0)>7*864e5){ch=1;return false}return true});
if(gotRes&&!SBX)for(const x of ARMRQ){if(armRqSt(x)==='wait'&&x.t&&now-x.t>35*60e3&&(x.c||1)<4){x.t=now;x.c=(x.c||1)+1;ch=1;armRegLine(x.rg||'kr',x.n).then(armQPut)}}
if(ch)armRqSave();const sig=ARMRQ.map(x=>x.n+armRqSt(x)).join(',')+'|'+ARMDQ.map(x=>x.a+x.k+armDqSt(x)).join(',')+'|'+Object.keys(ARMA||{}).join(',')+(ADMCK?ADMCK.s+ADMCK.t:'');if(sig!==ARMRQ_SIG){const had=ARMRQ_SIG!=='';ARMRQ_SIG=sig;if(had||ch||c1)armSoftRender()}}const isTD=()=>/^t/.test(SY.bid||'');
const syF=(u,o)=>{if(typeof AbortController==='undefined')return fetch(u,o);const a=new AbortController();setTimeout(()=>a.abort(),25e3);return fetch(u,Object.assign({},o,{signal:a.signal}))};
let syBad=0;const syGet=async()=>{const R=await syGet0();return R?dbFix(R)||null:null};
async function syGet0(){if(SBX)throw new Error('sbx');if(SY.bid&&isTD()){const r=await syF(TD+'wfh-'+SY.bid,{cache:'no-store'});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}const t=(await r.text()).trim();if(!t)return null; let o;try{o=JSON.parse(t);syBad=0}catch(e){if(++syBad>=4){syBad=0;return null}throw e}return await syDec(o)}
if(SY.bid){const r=await syF(JB+'/'+SY.bid,{cache:'no-store',headers:{Accept:'application/json'}});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}const ex=r.headers.get('X-jsonblob-expires-at');if(ex)SY.exp=ex;return await syDec(await r.json())}
const g=await syGh('/gists/'+SY.gid);const f=g.files&&g.files[SYNC_F];let txt=f?f.content:'';if(f&&f.truncated)txt=await (await fetch(f.raw_url,{cache:'no-store'})).text();return txt?JSON.parse(txt):null}
async function syPut(){if(SBX)throw new Error('sbx');if(SY.bid&&isTD()){const r=await syF(TD+'wfh-'+SY.bid,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(await syEnc(syBody()))});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}return}
if(SY.bid){const r=await syF(JB+'/'+SY.bid,{method:'PUT',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(await syEnc(syBody()))});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}return}
await syGh('/gists/'+SY.gid,{method:'PATCH',body:JSON.stringify({files:{[SYNC_F]:{content:syBody()}}})})}
async function syPull(quiet,join){if(!syOn()||syBusy)return;syBusy=true;
try{const R=await syGet();const m=syMerge(R||{list:[]},join);SY.at=SY.dn=Date.now();SY.err=null;sySave();
if(m.local){ if(ARM_OK)armAuto();saveRaw();if(!quiet)toast('다른 기기의 기록을 가져왔어요');if(DB.list.length&&ui.onb){ui.onb=null;render()}else rerender(true)}
syBusy=false;if(m.remote||!R)await syPush(true)}
catch(e){syBusy=false;SY.err=syErr(e);sySave()}}
let syFail=0;
async function syPush(fresh){if(!syOn())return;if(syBusy){clearTimeout(syT);syT=setTimeout(()=>syPush(),2500);return}if(Date.now()<syHold){clearTimeout(syT);syT=setTimeout(()=>syPush(),syHold-Date.now()+300);return}syBusy=true;
try{if(!fresh){const R=await syGet();if(R&&Array.isArray(R.list)){const m=syMerge(R);if(m.local){if(ARM_OK)armAuto();saveRaw();if(!document.querySelector('input:focus,textarea:focus'))rerender(true)}}}
await syPut();SY.at=SY.up=Date.now();SY.err=null;syFail=0}catch(e){SY.err=e&&e.status===404?syErr(e):'올리지 못했어요 · '+syWhy(e)+' · 잠시 뒤 다시 해요';
if(!(e&&e.status===404)){syFail++;clearTimeout(syT);syT=setTimeout(()=>syPush(),Math.min(600e3,30e3*2**(syFail-1)))}}
syBusy=false;sySave()}

const syCode=()=>SY.bid?SY.bid+'-'+SY.key:'';
const syLink=()=>location.origin+location.pathname+(QA?'?qa':'')+'#sync='+syCode();
const isApp=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};

async function syJoin(code){if(SBX){SY={err:SBX_SY};return false} const m=String(code||'').trim().replace(/^.*#sync=/,'').match(/^([A-Za-z0-9]+)-([2-9A-Z]{10})$/);if(!m){toast('코드 모양이 달라요. 처음부터 끝까지 넣어 주세요');return false}
clearTimeout(syT);for(let i=0;i<120&&syBusy;i++)await new Promise(z=>setTimeout(z,250));
const old=SY,had=syOn();SY={bid:m[1],key:m[2]};_syK=null;const back=er=>{SY=had?Object.assign({},old,{err:er+' · 전에 쓰던 연동은 그대로예요'}):{err:er};_syK=null;sySave();return false};
syBusy=true;let R=null,er='';try{R=await syGet();if(!R)er='이 코드로 올라온 기록이 없어요 · 코드를 다시 보거나, 원래 기기에서 앱을 한 번 연 뒤 다시 해 주세요'}catch(e){er=syErr(e)}syBusy=false;if(er)return back(er);
sySave();await syPull(true,true);if(SY.err)return back(SY.err);return true}
function syAskSheet(){const n=DB.list.length;return '<div class="sh"><h2>기기 연동 연결하기</h2><button class="x" data-a="close">✕</button></div><p class="note">연동 링크로 앱을 열었어요. 연결하면'+(n?' 이 기기의 캐릭터 '+n+'명이 그쪽 기록과 합쳐지고,':'')+' 그 코드를 아는 사람은 내 기록을 볼 수 있어요.'+(syOn()?' <b>지금 쓰는 연동은 끊기고 이 코드로 바뀌어요.</b>':'')+'</p><p class="adw">⚠ 내 다른 기기에서 만든 링크일 때만 연결하세요.</p><div class="bkb"><button class="btn" data-a="syaskgo">내 링크예요 · 연결하기</button><button class="btn ghost" data-a="close">그만두기</button></div>'}
const syGo=code=>{toast('연동 코드로 연결하는 중…');return syJoin(code).then(ok=>{if(ok)ui.onb=null;toast(ok?'연결됐어요! 다른 기기에서 보던 캐릭터를 가져왔어요':(SY.err||'연결하지 못했어요'));render()})};




const me=()=>DB.list.find(c=>c.id===DB.cur)||null;
const newId=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function specOf(c){const C=D_CLS[c.cls];return (C&&C.specs.find(s=>s.id===c.spec))||(C&&C.specs[0])}
const SOLO={priest:{sp:1,shadow:.6,holy:.4,int:.6,spi:.6,mp5:.6,sta:.25,heal:.3,dpsWand:1.2,scrit:8,shit:10},
paladin:{str:1,agi:.5,ap:.5,sta:.3,int:.3,heal:.2,dps2h:2.2,dpsMain:1.6,crit:13,hit:15},
shaman:{str:.8,agi:.4,ap:.4,int:.5,sp:.5,nature:.3,heal:.2,sta:.25,dps2h:1.8,dpsMain:1.4,crit:10,hit:12},
druid:{sp:1,nature:.5,arcane:.5,int:.5,spi:.3,heal:.25,sta:.2,scrit:8,shit:10}};
const _wc={};
const RATEK=['hit','crit','scrit','shit','dodge','parry','exp'];const rateF=L=>1;
const RACEW={human:{spi:1.1},gnome:{int:1.03}};const _wr={};
function wRace(w,c){const m=RACEW[c.race];if(!m)return w;const k=c.race+'|'+c.cls+'/'+c.spec+'/'+gmEff(c)+'/'+(c.lv||60);if(_wr[k]&&_wr[k].b===w)return _wr[k].r;const r=Object.assign({},w);for(const x in m)if(r[x]&&(x!=='int'||r.int>=.2))r[x]=+(r[x]*m[x]).toFixed(3);_wr[k]={b:w,r};return r}
const RACE_HIT={dwarf:1};let _hc={k:'',v:null};
const TALHIT={mage:{'frost-elemental-precision':[2,'s']},warlock:{'affliction-suppression':[1,'s']},priest:{'shadow-magic-shadow-focus':[1,'s']},druid:{'balance-natures-reach':[2,'s']},
paladin:{'protection-precision':[1,'p']},rogue:{'combat-precision':[1,'p']},hunter:{'survival-surefooted':[1,'p']}};
const TALEXP={rogue:{'combat-weapon-expertise':1}};
function talExp(c,L){const T=TALEXP[c.cls];if(!T)return 0;const R=talR(c,L);let e=0;for(const k in T)if(R[k])e+=R[k]*T[k];return e}
function talR(c,L){if(c.tal&&c.tal.cls===c.cls&&c.tal.r&&Object.keys(c.tal.r).length)return c.tal.r;const sp=specOf(c);const R={};(sp&&sp.steps||[]).forEach(s=>{if(s[0]<=L)R[s[1]]=Math.max(R[s[1]]||0,s[2])});return R}
function talHit(c,L,cast){const T=TALHIT[c.cls];if(!T)return 0;const R=talR(c,L);
let h=0;for(const k in T)if(R[k]&&(T[k][1]==='s')===cast)h+=R[k]*T[k][0];return h}
const hitBoss=c=>c.hitT?c.hitT==='boss':(c.lv||60)>=58;
function hitInfo(c){const k=(c.eq?Object.values(c.eq).join(','):'')+'|'+c.lv+'|'+c.race+'|'+c.cls+'|'+c.spec+'|'+JSON.stringify(c.tal&&c.tal.r||'')+'|'+(c.hitT||'')+'|'+SETV;if(_hc.k===k)return _hc.v;
const w=wOf0(c);const cast=(w.shit||0)>(w.hit||0);const L=c.lv||60;const f=rateF(L);const tot={};SLOTS.forEach(([s])=>{const it=eqIt(c,s);if(it){for(const x of ['hit','exp'])if(it.st[x])tot[x]=(tot[x]||0)+it.st[x]; if(c.cls==='hunter'&&it.st.rhit)tot.hit=(tot.hit||0)+it.st.rhit}});{const ss=setActSt(c);const sh=Math.max(ss.hit||0,ss.shit||0);if(sh)tot.hit=(tot.hit||0)+sh;if(ss.exp)tot.exp=(tot.exp||0)+ss.exp}
const th=talHit(c,L,cast);const end=hitBoss(c);const v={cast,th,hit:+((tot.hit||0)*f+(RACE_HIT[c.race]||0)+th).toFixed(1),cap:cast?(end?17:5):(end?8:6),exp:+((tot.exp||0)*f+talExp(c,L)).toFixed(1),te:talExp(c,L),ecap:end?6.5:5,phys:!cast&&!w.heal};_hc={k,v};return v}
const capF=(cur,cap)=>cur>=cap?.15:cur>=cap-1?.6:1;
const DW_HITF=.45;
const isDW=c=>c.cls==='rogue'&&(c.lv||60)>=DWLV.rogue||wsetOf(c)==='dw';
const dwCap=c=>hitBoss(c)?27:25;
function hitF(h,c){const f=capF(h.hit,h.cap);if(f===1||!h.phys||!isDW(c))return f;const dc=dwCap(c);return h.hit>=dc?.15:h.hit>=dc-1?Math.max(f,.6*DW_HITF):Math.max(f,DW_HITF)}
const OFFT={'rogue/combat':[['combat-dual-wield-specialization',2,.5]],'warrior/fury':[['fury-dual-wield-specialization',5,.25],['fury-furious-precision',3,.1]]};
function offF(c){const T=OFFT[c.cls+'/'+c.spec];if(!T)return 1;const R=talR(c,c.lv||60);let f=1;for(const [k,mx,b] of T){const r=Math.min(R[k]||0,mx);f*=(1+b*r/mx)/(1+b)}return +f.toFixed(3)}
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
const _wcap={};function wOf_(c){const w=wRace(talW(wOf1(c),c),c); const h=hitInfo(c);const fh=hitF(h,c),fe=h.phys?capF(h.exp,h.ecap):1,fo=w.dpsOff?offF(c):1;if(fh===1&&fe===1&&fo===1)return w;
const k=fh+'|'+fe+'|'+fo;if(_wcap.b===w&&_wcap.k===k)return _wcap.r;const r=Object.assign({},w);if(fh<1){if(r.hit)r.hit*=fh;if(r.shit)r.shit*=fh}if(fe<1&&r.exp)r.exp*=fe;if(fo<1)r.dpsOff=+(r.dpsOff*fo).toFixed(3);_wcap.b=w;_wcap.k=k;_wcap.r=r;return r}
const _wl={};
function wOf1(c){const w=wOf0(c);if((c.lv||60)>=58||w.def)return w;const L=c.lv||60;const k=c.cls+'/'+c.spec+'/'+gmEff(c)+'/'+L;if(_wl[k]&&_wl[k].b===w)return _wl[k].r;
const r=Object.assign({},w,{sta:Math.max(w.sta||0,.4)});if(w.sp>=1||w.heal>=1)r.spi=Math.max(w.spi||0,.3);const f=rateF(L);RATEK.forEach(x=>{if(r[x])r[x]=+(r[x]*f).toFixed(2)});_wl[k]={b:w,r};return r}
const TW={
'warrior/protection':{def:{sta:1,def:.9,armor:.03,agi:.6,dodge:14,parry:12,block:.25,blockp:6,str:.4,ap:.2,hit:6,crit:3,dps1h:1},
bal:{sta:1,hit:15,def:.6,armor:.02,str:.7,ap:.35,agi:.45,dodge:9,parry:8,crit:8,blockp:4,block:.2,dps1h:1.5},
off:{hit:30,crit:17,str:1,ap:.5,sta:.6,agi:.4,dps1h:2.5,def:.3,armor:.01,dodge:5,parry:5,blockp:2,block:.1}},
'paladin/protection':{def:{sta:1,def:.9,armor:.03,agi:.5,blockp:7,block:.3,sp:.5,holy:.5,dodge:12,parry:10,str:.2,hit:5,int:.1,dps1h:.6},
bal:{sta:1,sp:.9,holy:.9,hit:18,def:.6,armor:.02,agi:.35,blockp:4,block:.2,dodge:8,parry:7,crit:8,str:.15,int:.1,dps1h:.8},
off:{sp:1,holy:1,hit:21,crit:12,sta:.6,str:.15,agi:.2,def:.3,armor:.01,blockp:2,dodge:4,parry:4,int:.1,dps1h:1}},
'druid/feral-bear':{def:{sta:1,def:.8,armor:.14,agi:.9,dodge:12,str:.4,ap:.2,hit:5,crit:2,dps2h:1.9,dps1h:1.9},
bal:{sta:1,agi:.8,str:.7,ap:.35,armor:.09,def:.5,hit:12,crit:6,dodge:9,dps2h:2.9,dps1h:2.9},
off:{hit:25,str:1,agi:.7,ap:.5,crit:12,sta:.6,armor:.046,def:.2,dodge:4,dps2h:4.8,dps1h:4.8}}};
const TWSRC={};{const T=(typeof D_WSEP!=='undefined'&&D_WSEP.tank)||{};for(const k in T)for(const m in T[k])if(TW[k]&&T[k][m].w&&T[k][m].w.def){TW[k][m]=Object.assign({},T[k][m].w);TWSRC[k+'/'+m]=T[k][m].preset}}
const F2H=(typeof D_WSEP!=='undefined'&&D_WSEP.fury2h)||null;
const TMODE=[['def','생존','안 죽게','ability_warrior_defensivestance'],['bal','균형','처음엔 이것','inv_shield_06'],['off','위협','어그로·TPS','ability_warrior_sunder']];
const isTank=c=>!!TW[c.cls+'/'+c.spec];
const shieldTank=c=>c.spec==='protection'&&(c.cls==='warrior'||c.cls==='paladin');

const _tw={};function tankW(c){const bear=c.spec==='feral-bear',lo=bear&&(c.lv||60)<40;const k=c.cls+'/'+c.spec+'/'+(c.tmode||'bal')+(lo?'/lo':'');if(_tw[k])return _tw[k];const w=Object.assign({},TW[c.cls+'/'+c.spec][c.tmode||'bal']);if(lo)w.armor=+(w.armor*2.8/4.6).toFixed(3);w.dps=w.dps1h||w.dps2h||0;w.rdps=.03;return _tw[k]=w}
const WSET=[['dw','쌍수','한손 무기 둘','ability_dualwield'],['2h','양손','양손 무기 하나','inv_axe_09']];
function isHealSp(cls,sp){return !!((W[cls]||{})[sp]&&W[cls][sp].heal)}
function gmOther(c){if(!SOLO[c.cls]||!isHealSp(c.cls,c.spec))return null;const s1=c._spec1||c.spec;if(!((c.lv||1)>=40&&c.spec2&&c.spec2!==s1))return null;const o=c.spec===s1?c.spec2:s1;return isHealSp(c.cls,o)?null:o}
function gmEff(c){if(!SOLO[c.cls]||!isHealSp(c.cls,c.spec))return '';if(gmOther(c))return 'heal';return c.gmode==='solo'?'solo':'heal'}
function wsetOf(c,lv){if(!c||c.cls!=='warrior'||c.spec!=='fury')return null;if(Math.max(lv||0,c.lv||1)<DWLV.warrior)return null;return c.wset==='2h'?'2h':'dw'}
function wOf0(c){if(isTank(c))return tankW(c);const w=(W[c.cls]||{})[c.spec]||Object.values(W[c.cls]||{})[0]||{};
if(wsetOf(c)==='2h'){const k='warrior/fury/2h';return _wc[k]&&_wc[k].b===w?_wc[k].r:(_wc[k]={b:w,r:Object.assign({},w,F2H?F2H.w:{dps2h:w.dpsMain??1.5},{dpsOff:0})}).r}
if(!w.heal||!SOLO[c.cls])return w;const m=gmEff(c)==='solo'?'solo':'heal';const k=c.cls+'/'+c.spec+'/'+m;if(_wc[k])return _wc[k];
let r;if(m==='heal'){r=Object.assign({},w,{dpsWand:0,rdps:0})}else{r=Object.assign({},SOLO[c.cls]);r.dps=r.dpsMain??r.dps2h??0;r.rdps=r.dpsWand??0}
return _wc[k]=r}
let ARM={};let ARM_OK=false;
const ARM_SLOT={HEAD:'head',NECK:'neck',SHOULDER:'shoulder',BACK:'back',CHEST:'chest',WRIST:'wrist',HANDS:'hands',WAIST:'waist',LEGS:'legs',FEET:'feet',FINGER_1:'ring1',FINGER_2:'ring2',TRINKET_1:'trink1',TRINKET_2:'trink2',MAIN_HAND:'main',OFF_HAND:'off',RANGED:'ranged'};
const ARM_INV={CLOAK:'ba',CHEST:'ch',ROBE:'ch',FEET:'fe',HAND:'ha',HEAD:'he',FINGER:'fi',LEGS:'le',SHOULDER:'sh',WAIST:'wa',WRIST:'wr',NECK:'ne',TRINKET:'tr',TWOHWEAPON:'2h',WEAPON:'1h',WEAPONMAINHAND:'mh',WEAPONOFFHAND:'oh',SHIELD:'oh',HOLDABLE:'ho',RANGED:'ra',RANGEDRIGHT:'ra',THROWN:'ra',RELIC:'ra'};
const ARM_RATE={HIT_RATING:['hit',10],CRIT_RATING:['crit',14],CRITICAL_STRIKE_RATING:['crit',14],DODGE_RATING:['dodge',12],PARRY_RATING:['parry',15]};
const ARM_STAT={SPELL_DAMAGE_DONE:'sp',SPELL_HEALING_DONE:'heal',STRENGTH:'str',AGILITY:'agi',STAMINA:'sta',INTELLECT:'int',SPIRIT:'spi',SPELL_POWER:'sp',BONUS_HEALING:'heal',SPELL_HEALING:'heal',HEALING:'heal',MANA_REGENERATION:'mp5',ATTACK_POWER:'ap',RANGED_ATTACK_POWER:'ap',DEFENSE_SKILL_RATING:'def',DEFENSE:'def',BLOCK_VALUE:'block',FIRE_SPELL_POWER:'fire',FROST_SPELL_POWER:'frost',NATURE_SPELL_POWER:'nature',SHADOW_SPELL_POWER:'shadow',ARCANE_SPELL_POWER:'arcane',HOLY_SPELL_POWER:'holy'};
const ARM_Q={POOR:'p',COMMON:'c',UNCOMMON:'u',RARE:'r',EPIC:'e',LEGENDARY:'l'};
function armRace(r){r=String(r||'').toLowerCase();return /night|나이트/.test(r)?'nightelf':/gnome|노움/.test(r)?'gnome':/dwarf|드워프/.test(r)?'dwarf':/human|인간/.test(r)?'human':/sky|스카이/.test(r)?'skyborne':null}
function armSt(g){const st={};(g.stats||[]).forEach(([k,v])=>{const m=ARM_STAT[k];if(m)st[m]=(st[m]||0)+v;const r=ARM_RATE[k];if(r)st[r[0]]=+((st[r[0]]||0)+v/r[1]).toFixed(2)});
(g.spells||[]).forEach(t=>{let m=t.match(/치유량이 최대 (\d+)/);if(m)st.heal=(st.heal||0)+ +m[1];m=t.match(/피해와 치유량이 최대 (\d+)/);if(m)st.sp=(st.sp||0)+ +m[1];m=t.match(/5초마다 (\d+)의 마나/);if(m)st.mp5=(st.mp5||0)+ +m[1]});
if(g.dps)st.dps=g.dps;return normST(st)}
function armItem(g){let it=IT.get(g.id);if(it)return it;const st=armSt(g);
it={id:g.id,lv:g.req||1,est:false,sl:ARM_INV[g.inv]||'',cs:g.cls+'.'+g.sub,q:ARM_Q[g.q]||'c',st,eff:false,src:[],mask:511,ph:'',allow:null,prof:'',nm:g.nm,ic:'',icUrl:g.icon,ob:g.req||1,arm:true};
ITEMS.push(it);IT.set(it.id,it);return it}
function armTalM(A){const C=D_CLS[A.cls];const M={};if(!C||!A.tal)return M;const T=Object.entries(C.talents);
A.tal.forEach(tr=>{const tree=C.trees.includes(tr.name)?tr.name:null;(tr.t||[]).forEach(([nm,rk,ic])=>{let e=T.find(([k,v])=>(!tree||v[1]===tree)&&v[0]===nm);if(!e&&ic)e=T.find(([k,v])=>(!tree||v[1]===tree)&&String(v[3])===String(ic));if(e&&rk>0)M[e[0]]=Math.min(e[1][2],rk)})});return M}
function armFixable(c,A){if((RACE_CLS[c.race]||[]).includes(c.cls))return false;const ar=(A.race||A.raceName)?armRace(A.race||A.raceName):null;return !!ar&&(RACE_CLS[ar]||[]).includes(A.cls||c.cls)}
const talTreePts=(C,M)=>C.trees.map(n=>Object.keys(M).reduce((s,k)=>s+(C.talents[k][1]===n?M[k]:0),0));
const armGear=A=>{const o={};for(const g of Object.values(A.gear||{})){const s=ARM_SLOT[g.slot];if(s)o[s]=g.id}return o};
const armTalSig=A=>JSON.stringify((A.tal||[]).map(t=>[t.name,(t.t||[]).filter(x=>x[1]>0).map(x=>x[0]+'/'+x[1])]));
const ARM_FAC={stormwind:72,ironforge:47,darnassus:69,'gnomeregan-exiles':54,orgrimmar:76,'thunder-bluff':81,undercity:68,'darkspear-trolls':530,'booty-bay':21,ratchet:470,gadgetzan:369,everlook:577,'steamwheedle-cartel':169,
'timbermaw-hold':576,'argent-dawn':529,'thorium-brotherhood':59,'wintersaber-trainers':589,'cenarion-circle':609,'silverwing-sentinels':890,'league-of-arathor':509,'stormpike-guard':730,'frostwolf-clan':729,'warsong-outriders':889,'the-defilers':510,
'zandalar-tribe':270,'brood-of-nozdormu':910,'hydraxian-waterlords':749,'bloodsail-buccaneers':87,ravenholdt:349,shendralar:809,'shen-dralar':809,syndicate:70,'wildhammer-clan':471,'gelkis-clan-centaur':92,'magram-clan-centaur':93,'darkmoon-faire':909,
alliance:469,horde:67,'alliance-forces':891,'horde-forces':892,powderfuse:2827};
function armFid(c,s,nm){if(ARM_FAC[s])return ARM_FAC[s];const k=Object.keys(FAC).find(k=>FAC[k].nm===nm);if(k)return +k;const r=(c.rep||[]).find(x=>x.nm===nm);return r?r.id:s}
const armRepT=A=>Date.parse((A&&A.upd)||'')||Date.parse((A&&A.checked)||'')||0;
const armRepNew=(c,A)=>!!(A&&Array.isArray(A.rep)&&A.rep.length)&&armRepT(A)>(c.repT||impT(c)||0);
function armRep(c,A){if(!armRepNew(c,A))return false;const R=(c.rep||[]).map(r=>Object.assign({},repFix(r)));
A.rep.forEach(([s,nm,g,st,v])=>{st=+st;if(!(st>=1&&st<=8))return;const id=armFid(c,s,nm);const val=REP_ST[st-1][2]+(+v||0);
const r=R.find(x=>String(x.id)===String(id))||R.find(x=>x.nm===nm);if(r){r.st=st;r.val=val}else R.push({id,st,val,nm})});
c.rep=R;c.repT=armRepT(A);c.repSrc='armory';return true}
function armApply(c,silent,link,auto){const A=ARM[c.arm];if(!A||!A.gear)return false;
const nc=A.cls&&CL.includes(A.cls)&&c.cls!==A.cls;const full=!auto||nc||!c.armAt; const G=armGear(A);const P=c.armG;let chg=false;
const put=(s,g)=>{const base=IT.get(g.id);armItem(g);c.eq[s]=g.id;delete c.eqv[s];if(base){const gs=armSt(g);if(varDiff(base,g.nm,gs))c.eqv[s]={id:g.id,nm:g.nm,st:gs}}};
const byS={};for(const g of Object.values(A.gear)){const s=ARM_SLOT[g.slot];if(s)byS[s]=g}
if(full){c.eq={};c.eqv={};for(const s in byS)put(s,byS[s]);chg=true}
else{c.eq=c.eq||{};c.eqv=c.eqv||{};
if(P&&!(impT(c)>(Date.parse(A.checked)||0)))for(const s of new Set([...Object.keys(G),...Object.keys(P)])){if(G[s]===P[s])continue;
if(byS[s]){if(c.eq[s]!==G[s]){put(s,byS[s]);chg=true}}else if(c.eq[s]===P[s]){delete c.eq[s];delete c.eqv[s];chg=true}}}
c.armG=G;
if(A.level){const L=+A.level||c.lv;if(full?c.lv!==L:L>c.lv){c.lv=L;chg=true}}
if(nc){const s1o=c.spec,s2o=c.spec2;c.cls=A.cls;c.spec=D_CLS[A.cls].specs[0].id; c.spec2=null;c.tal2=null;rmgSp(c,s1o,s2o)}
const bad=armFixable(c,A);
{const ar=(A.race||A.raceName)?armRace(A.race||A.raceName):null;if(ar&&(RACE_CLS[ar]||[]).includes(c.cls)&&(nc||link||bad)&&c.race!==ar){c.race=ar;chg=true}}
const ts=armTalSig(A);
if(A.tal&&A.tal.length&&c.cls===A.cls&&(full||link||bad||ts!==c.armTs)){const C=D_CLS[c.cls];const M=armTalM(A);
const asp=impSpec(c,{tl:talTreePts(C,M)});const p2=!nc&&(c.lv||1)>=40&&asp&&c.spec2&&asp===c.spec2&&asp!==c.spec;
if((nc||link||bad)&&!p2){if(asp)c.spec=asp}
const at=Date.parse(A.checked)||Date.now();const TK=p2?'tal2':'tal';if(Object.keys(M).length&&!(c[TK]&&c[TK].src==='game'&&c[TK].at>at)){c[TK]={cls:c.cls,r:M,src:'armory',at};chg=true}}
if(armRep(c,A))chg=true;
c.armTs=ts;c.armAt=A.checked;
if(auto){saveRaw();syQueue()}else save();if(!silent)toast('전투정보실에서 불러왔어요');return auto?chg:true}
function armAuto(){let ch=charFix();if(ch)charDedupNow();DB.list.forEach(c=>{const A=c&&ARM[c.arm];if(A&&A.checked&&A.gear&&(A.checked!==c.armAt||!c.armG||armFixable(c,A)||armRepNew(c,A))&&armApply(c,true,false,true))ch++});return ch}
function charFix(L){L=L||ui.fsList||[];let n=0;const msg=[];const list=(DB.list||[]).filter(c=>c&&CINFO[c.cls]);
const owns=(y,nm)=>{const B=y.arm&&ARM[y.arm],im=y.imported||{};return String(y.name||'').trim()===nm||!!(B&&B.cls===y.cls&&B.name===nm)||(im.cls===y.cls&&im.nm===nm)};
const oc=(c,y)=>!!(y&&y.cls&&y.cls!==c.cls);
const plan=new Map();
list.forEach(c=>{ if(c.arm&&(!ARM_OK||(ARML[c.arm]&&ARML[c.arm].ng>0&&!armHasFull(c.arm)&&ARMFX[c.arm]!==ARML[c.arm].checked )))return;const A=c.arm?ARM[c.arm]:null;const AA=A&&A.cls===c.cls?A:null;const own=AA&&AA.name?String(AA.name).trim():'';
const others=list.filter(y=>y!==c&&oc(c,y));let bad=false,wrong=false;
const fn=String(c.fsName||'').trim();const im=c.imported||{};
if(fn&&fn!==own&&!L.some(x=>x.name===fn&&x.cls===c.cls) ){
wrong=others.some(y=>owns(y,fn)&&(!y.realm||!c.realm||y.realm===c.realm))||Object.values(ARML||{}).some(a=>oc(c,a)&&a.name===fn&&a.realm&&c.realm&&a.realm===c.realm)||L.some(x=>oc(c,x)&&x.name===fn)||(im.nm===fn&&oc(c,im));
if(wrong)bad=true}
const E=c.eq||{};const trust=im.cls===c.cls&&im.nm&&im.nm===gameNm(c)&&!wrong;
const G={},byS={};if(AA&&AA.gear)for(const g of Object.values(AA.gear)){const s=ARM_SLOT[g.slot];if(s){byS[s]=g;G[s]=g.id}}
const no=s=>{const it=IT.get(E[s]);return !!it&&!usable(it,c,60)&&E[s]!==G[s]};
if(!trust&&Object.keys(E).some(no))bad=true;
if(bad)plan.set(c,{own,others,wrong,G,byS,no})});
plan.forEach((p,c)=>{const {own,others,wrong,G,byS}=p;
if(wrong){let nm=own;if(!nm){const mine=L.filter(x=>x.cls===c.cls&&!list.some(y=>y!==c&&y.cls===c.cls&&gameNm(y)===x.name));if(mine.length===1)nm=mine[0].name}
if(nm)c.fsName=nm;else delete c.fsName}
c.fsT=0;c.fsRedo=1;
const E=c.eq=c.eq||{};const no=s=>{const it=IT.get(E[s]);return !!it&&!usable(it,c,60)&&E[s]!==G[s]};
const clean=others.filter(y=>!plan.has(y));
let gone=0;
{const oth=new Set();clean.forEach(y=>{Object.values(y.eq||{}).forEach(i=>oth.add(+i))});others.forEach(y=>{const B=y.arm&&ARM[y.arm];if(B&&B.cls===y.cls&&B.gear)Object.values(B.gear).forEach(g=>oth.add(+g.id))});
c.eqv=c.eqv||{};for(const s of Object.keys(E)){if(no(s)||(oth.has(+E[s])&&E[s]!==G[s])){delete E[s];delete c.eqv[s];gone++}}
for(const s in byS){if(E[s])continue;if(s==='off'&&E.main&&(IT.get(E.main)||{}).sl==='2h')continue;const g=byS[s];const base=IT.get(g.id);const it=armItem(g);if(!usable(it,c,60))continue;E[s]=g.id;delete c.eqv[s];if(base){const gs=armSt(g);if(varDiff(base,g.nm,gs))c.eqv[s]={id:g.id,nm:g.nm,st:gs}}}
if(G.main&&IT.get(G.main)&&IT.get(G.main).sl==='2h'&&E.main===G.main)delete E.off}
['bag','bank','gold'].forEach(k=>{const v=c[k];if(v==null||(typeof v==='object'&&!Object.keys(v).length)||(typeof v==='number'&&!v))return;if(clean.some(y=>JSON.stringify(y[k])===JSON.stringify(v)))c[k]=null});
const AA=c.arm&&ARM[c.arm]&&ARM[c.arm].cls===c.cls?ARM[c.arm]:null;if(AA&&+AA.level>0)c.lv=Math.max(1,Math.min(60,+AA.level));
c.imported=Object.assign({},c.imported||{},{t:impT(c)+1,cls:c.cls,nm:gameNm(c)});
n++;msg.push(gameNm(c)+(gone?' 장비 '+gone+'칸':''))});
if(n){saveRaw();syQueue();setTimeout(()=>toast('🧹 '+msg.join(' · ')+' — 다른 직업 캐릭터 기록이 섞여 있어서 바로잡았어요'),900)}
return n}
function armAgo(t){if(!t)return '';const m=Math.round((Date.now()-new Date(t))/60000);return m<1?'방금':m<60?m+'분 전':m<1440?Math.round(m/60)+'시간 전':Math.round(m/1440)+'일 전'}
let ARM_AT=0;let ARML={},ARMF={},ARMSETS=null,ARM_V=0;const ARMFQ={},ARMFX={};
const armHasFull=k=>!!(ARMF[k]&&ARMF[k].gear);
function armMerge(){const o={};for(const k in ARML)o[k]=ARMF[k]||ARML[k];ARM=o;ARM_V++}
function armLite(A){const g=A.gear||{};const i=String(A.slug||'').indexOf('-');return {key:A.key,region:A.region,slug:A.slug,name:A.name,level:A.level,race:A.race,raceName:A.raceName,cls:A.cls,clsName:A.clsName,spec:A.spec||'',checked:A.checked,ng:Object.keys(g).length,realm:A.realm||(i>0?String(A.slug).slice(i+1):''),upd:A.upd,at:A.at,err:A.err}}
function armFetchOld(t,opt){return fetch('data/armory/chars.json?t='+t,opt).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{j=j||{};const L={},F={};for(const [k,A] of Object.entries(j)){if(!A)continue;F[k]=A;L[k]=armLite(A)}ARML=L;ARMF=F;ARMSETS=null;return 1})}
function armFull(keys){const L=[...new Set(keys)].filter(k=>{const x=ARML[k];return x&&x.f&&x.ng>0&&!ARMFQ[k]&&ARMFX[k]!==x.checked&&!(ARMF[k]&&ARMF[k]._t===x.checked)});if(!L.length)return Promise.resolve(0);
let i=0,got=0;const one=()=>{if(i>=L.length)return Promise.resolve();const k=L[i++];const x=ARML[k];ARMFQ[k]=1;
return fetch('data/armory/c/'+x.f+'.json?t='+encodeURIComponent(x.checked||''),{cache:'default'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.key===k){j._t=x.checked;ARMF[k]=j;got++;if(j.gear)Object.values(j.gear).forEach(armItem)}else ARMFX[k]=x.checked}).catch(()=>{ARMFX[k]=x.checked}).then(()=>{delete ARMFQ[k];return one()})};
return Promise.all([one(),one(),one(),one()]).then(()=>{if(got)armMerge();return got})}

let ARM_FS=null;function armFullSoon(keys){if(!keys.length)return;ARM_FS=(ARM_FS||[]).concat(keys);setTimeout(()=>{const K=ARM_FS;ARM_FS=null;if(K)armFull(K).then(n=>{if(n)armSoftRender()})},0)}
let ARM_RT=0;function armSoftRender(){clearTimeout(ARM_RT);ARM_RT=setTimeout(()=>{if(document.querySelector('input:focus,textarea:focus,select:focus'))frPaint();else rerender(true)},150)}
function armSetsAll(){if(ARMSETS)return ARMSETS;const L={};for(const A of Object.values(ARM||{}))for(const [k,g] of Object.entries((A&&A.sets)||{}))if(g&&Array.isArray(g.it)&&g.it.length)(L[k]=L[k]||[]).push(g);for(const k in L)L[k].sort((a,b)=>b.it.length-a.it.length);return L}
const armSG=()=>{const S=armSetsAll();return JSON.stringify(Object.keys(S).sort().map(k=>k+':'+S[k].map(g=>g.it.length).join('/')))};
function armFetch(manual,fine){ARM_AT=Date.now();const t=manual?Date.now():Math.floor(Date.now()/(fine?60e3:300e3));const opt={cache:manual?'no-store':'default'};
return fetch('data/armory/list.json?t='+t,opt).then(r=>{if(r.status===404)return armFetchOld(t,opt);if(!r.ok)throw new Error('HTTP '+r.status);return r.json().then(j=>{if(!j||!j.c)throw new Error('bad');ARML=j.c;ARMSETS=j.sets||{};return 1})})
.then(()=>{armMerge();ARM_OK=true;ARM_ERR=0;
return armFull(DB.list.map(c=>c&&c.arm).filter(Boolean)).then(()=>{
const ch=armAuto();
DB.list.forEach(c=>{const A=ARM[c.arm];if(A&&A.gear)Object.values(A.gear).forEach(armItem)});
armRqFetch(manual||fine);
{const sg=armSG();if(sg!==ARM_SG){const had=ARM_SG!=='';ARM_SG=sg;_SETS=null;SETV++;if(had||sg.length>40)return rrSoon(),ch}}
if(manual||ch)render();return ch})})
.catch(()=>{ ARM_OK=true;ARM_ERR=1;return -1})}
let ARM_ERR=0;let ARM_SG='';
onMore(()=>armFetch().then(()=>rrSoon()));
let GSETS=null;
function gsFetch(){return MOREP.then(()=>fetch('data/game-sets.json?t='+Math.floor(Date.now()/36e5))).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(j=>{if(!j||!j.s||(GSETS&&GSETS.t===j.t))return;GSETS=j;_SETS=null;SETV++;rrSoon()}).catch(()=>{})}
setTimeout(gsFetch,300);
setInterval(()=>{if(!document.hidden)armFetch()},10*60e3);
setInterval(()=>{if(!document.hidden&&((ARMRQ.length&&armRqLive())||armDqLive()))armFetch(false,true)},120e3);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-ARM_AT>5*60e3)armFetch()});
setTimeout(()=>ahFetch(),1500);setInterval(()=>{if(!document.hidden)ahFetch()},30*60e3);
let AHTMRD=null;setInterval(()=>{if(document.hidden)return;const c=me();if(!c||!c.ahtm)return;const now=Date.now();
document.querySelectorAll('[data-tm]').forEach(el=>{const e=c.ahtm[el.dataset.tm];if(!e)return;const S=ahTmSt(e,now);if(el.textContent!==S.t)el.textContent=S.t;const b=el.closest('.ahtmc');if(b&&!b.classList.contains(S.c))b.className='ahtmc '+S.c});
document.querySelectorAll('[data-tmp]').forEach(el=>{const e=c.ahtm[el.dataset.tmp];if(!e)return;const S=ahTmSt(e,now);if(S.p>=0)el.style.width=S.p.toFixed(0)+'%'});
const R=ahTmReady(c).map(x=>x[0]);const rk=R.slice().sort().join(',');
if(AHTMRD!==null&&rk!==AHTMRD){const was=AHTMRD.split(',');const nw=R.filter(x=>!was.includes(x));if(nw.length){const e=c.ahtm[nw[0]];toast('⏱️ '+(e.n||'타이머')+(e.w==='s'?' 도안이 다시 채워졌을 거예요':' 리젠 시간이에요'))}
if(!document.querySelector('input:focus,textarea:focus'))rerender(true)}
AHTMRD=rk},30e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ahFetch()});
const armOkK=k=>{const A=ARM[k];return !!A&&((A.gear&&Object.keys(A.gear).length>0)||A.ng>0)};
function armPickChips(act,q,on){const K=Object.keys(ARM).filter(armOkK);const qq=String(q||'').replace(/\s+/g,'').toLowerCase();
const vis=k=>!frHid(k)||String(ARM[k].name||'').toLowerCase()===qq||k.split('/')[1]===qq;
let L=(K.length>12?(qq?K.filter(k=>String(ARM[k].name||'').toLowerCase().includes(qq)||k.includes(qq)):[]):K).filter(vis).slice(0,K.length>12?8:99);if(on&&ARM[on]&&!L.includes(on))L=[on].concat(L);
if(!L.length)return '<p class="note">'+(qq?'「'+esc(q)+'」 캐릭터가 명단에 없어요 · 아래에서 넣을 수 있어요':'캐릭터 이름을 넣으면 찾아 줘요 (명단 '+K.length+'명)')+'</p>';
return '<div class="chips" style="flex-wrap:wrap">'+L.map(k=>'<button class="chip'+(on===k?' on':'')+'" data-a="'+act+'" data-k="'+esc(k)+'">'+esc(ARM[k].name)+' <span class="n">Lv'+(ARM[k].level||'?')+' '+esc(ARM[k].clsName||'')+(K.length>12&&ARM[k].realm?' · '+esc(ARM[k].realm):'')+'</span></button>').join('')+'</div>'}
function armPick(act,on){const n=Object.keys(ARM).filter(armOkK).length;ui.armfq=ui.armfq||{};const q=ui.armfq[act]||'';
return (n>12?'<input class="inp armfind" maxlength="24" autocomplete="off" placeholder="내 캐릭터 이름 찾기" value="'+esc(q)+'" data-c="armfind" data-k="'+act+'">':'')+'<div id="armpk-'+act+'">'+armPickChips(act,q,on)+'</div>'}

function armRqIn(){if(!ARMRQ.length)return '';const now=Date.now();
return '<div class="armrqs">'+ARMRQ.slice().reverse().map(x=>{const s=armRqSt(x);const m=Math.max(0,Math.round((now-(x.t||now))/60e3));
const T={in:['ok','✅','친구 칸에 들어갔어요'],soon:['ok','⏳','확인됐어요 · 장비 읽는 중'],nf:['bad','❔','전투정보실에서 못 찾았어요 · 이름·서버 확인'],bad:['bad','⚠️','모양이 틀렸어요'],full:['wait','📦','명단이 꽉 차 기다리는 중'],wait:['wait','🔄','확인 기다리는 중'+(x.t?' · '+(m<1?'방금':m+'분 전')+' 보냄':'')]}[s];
return '<span class="armrqi '+T[0]+'"><i>'+T[1]+'</i><b>'+esc(x.n)+'</b><small>'+T[2]+'</small></span>'}).join('')+'</div>'}

const frB64=u=>{let s='';const a=new Uint8Array(u);for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
async function frKeyNew(){const p=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);const j=await crypto.subtle.exportKey('jwk',p.privateKey);return {x:j.x,y:j.y,d:j.d}}
async function frSign(K,msg){const key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:K.x,y:K.y,d:K.d,ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['sign']);return frB64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,new TextEncoder().encode(msg)))}
async function admMac(key,msg){const K=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return frB64(await crypto.subtle.sign('HMAC',K,new TextEncoder().encode(msg)))}
const armLk=k=>String(k).replace('/','|');
const frKeys=k=>{const o=DB.frown&&DB.frown[k];return o&&!o.x&&Array.isArray(o.k)?o.k.filter(K=>K&&K.x&&K.y&&K.d):[]};
const frMineK=k=>{if(QA&&frKeys(k).length)return true ;const L=ARML[k];const O=L&&Array.isArray(L.o)?L.o:[];return O.length>0&&frKeys(k).some(K=>O.includes(K.x.slice(0,8)))};
const frHid=k=>!!(ARML[k]&&ARML[k].h);
async function frOwnKey(k){DB.frown=DB.frown||{};let o=DB.frown[k];
if(!o||!Array.isArray(o.k)||!o.k.length){o={k:[await frKeyNew()],t:Date.now(),x:0};DB.frown[k]=o;save()}else if(o.x){o.x=0;o.t=Date.now();save()}
return o.k[0]}
async function armRegLine(rg,n){const k=rg+'/'+n.toLowerCase();const line=rg+'|'+n;try{const K=frKeys(k)[0]||await frOwnKey(k);return line+'|o='+K.x+'.'+K.y}catch(e){return line}}
const admKey=()=>{try{return localStorage.getItem(LSK('wfh_admk'))||''}catch(e){return ''}};
let ARMDQ=(()=>{try{const a=JSON.parse(localStorage.getItem(LSK('wfh_armdq'))||'[]');return Array.isArray(a)?a.filter(x=>x&&x.a):[]}catch(e){return []}})();
const armDqSave=()=>{try{localStorage.setItem(LSK('wfh_armdq'),JSON.stringify(ARMDQ.slice(-30)))}catch(e){}};
let ARMD=null,ARMA=null,ARMM=null;
let ADMCK=(()=>{try{return JSON.parse(localStorage.getItem(LSK('wfh_admck'))||'null')}catch(e){return null}})();
async function armDqLine(x){const lk=armLk(x.k);const t=Date.now();
if(x.a==='del'||x.a==='hid'||x.a==='shw'){const S=[];for(const K of frKeys(x.k).slice(0,4))S.push(await frSign(K,x.a+'|'+lk+'|'+t));if(!S.length)return null;return {line:x.a+'|'+lk+'|t='+t+'|s='+S.join(','),t}}
if(x.a==='ask')return {line:'ask|'+lk,t};
const K=admKey();if(!K)return null;
if(x.a==='adp'){const m=await admMac(K,'ping|'+t);return {line:'adp|t='+t+'|m='+m,t,m:m.slice(0,12)}}
const m=await admMac(K,(x.a==='adm'?'del|':'keep|')+lk+'|'+t);return {line:x.a+'|'+lk+'|t='+t+'|m='+m,t,m:m.slice(0,12)}}

function armDqSt(x){if(x.sim)return 'sim';const lk=armLk(x.k); const after=v=>v&&v[1]!==x.p&&Date.parse(v[1])>=(x.t||0)-10*60e3;
if(x.a==='del'||x.a==='hid'||x.a==='shw'){const d=ARMD&&ARMD[lk];return after(d)&&(d[0]===x.a||/^(deny|old|gone)$/.test(d[0]))?d[0]:'wait'}
if(x.a==='ask'){if(!ARML[x.k])return 'gone';const q=ARMA&&ARMA[lk];return after(q)?'asked':'wait'}
const r=ARMM&&x.m&&ARMM[x.m];return r?r[0]:'wait'}
const armDqLive=()=>ARMDQ.some(x=>!x.sim&&x.a!=='ask'||armDqSt(x)==='wait');
function armDqTidy(gotRes){if(!gotRes)return 0;let ch=0;const now=Date.now();const nm=k=>(ARM[k]&&ARM[k].name)||k.split('/')[1];
ARMDQ=ARMDQ.filter(x=>{if(x.sim)return now-(x.t||0)<864e5;const s=armDqSt(x);
if(x.a==='adp'){if(s==='wait')return true;ADMCK={s,t:now};try{localStorage.setItem(LSK('wfh_admck'),JSON.stringify(ADMCK))}catch(e){}ch=1;return false}
if(s==='del'||(x.a==='adm'&&s==='ok')||(s==='gone'&&x.a!=='ask')){if(ARML[x.k]&&s!=='gone')return true
if(DB.frown&&DB.frown[x.k]){DB.frown[x.k].x=1;DB.frown[x.k].t=now;save()}toast('🗑 '+nm(x.k)+' 친구 칸에서 뺐어요');ch=1;return false}
if(s==='hid'){if(!frHid(x.k))return true;toast('🙈 '+nm(x.k)+' 숨겼어요 · 다른 사람 친구 칸에 안 보여요');ch=1;return false}
if(s==='shw'){if(frHid(x.k))return true;toast('👁 '+nm(x.k)+' 다시 보여요');ch=1;return false}
if(x.a==='adk'&&s==='ok'){ch=1;return false}
if(s==='deny'){toast('🔒 '+nm(x.k)+' · 이 기기 열쇠가 깃허브에 적힌 것과 달라요');ch=1;return false}
if(s==='old'){toast('⏰ 시간이 너무 지난 요청이라 안 받았어요 · 다시 해 주세요');ch=1;return false}
if(s==='bad'||s==='none'){toast(s==='bad'?'🛡 앱 주인 열쇠가 깃허브 것과 달라요':'🛡 깃허브에 앱 주인 열쇠가 아직 없어요');ch=1;return false}
if(x.a==='ask'){if(s==='gone'){toast('🗑 '+nm(x.k)+' 친구 칸에서 빠졌어요');ch=1;return false}return now-(x.t||0)<7*864e5}
if(s==='wait'&&now-(x.t||0)>35*60e3&&(x.c||1)<4){x.t=now;x.c=(x.c||1)+1;ch=1;armDqLine(x).then(L=>{if(!L)return;x.t=L.t;if(L.m)x.m=L.m;armDqSave();armQPut(L.line)}).catch(()=>{})}
return true});
if(ch)armDqSave();return ch}




const QD=new Map();let QD_OK=false;
const ZKO={"Temple of Ahn'Qiraj":'안퀴라즈 사원','Azeroth':'아제로스'};
function qdFill(q){const d=QD.get(q.id);if(!d){QD.set(q.id,qdbToQD(q));return}if(!(d.ch&&d.ch.length>1)&&q._ch)d.ch=q._ch;if(!(d.t&&d.t.length)&&q.t&&q.t.length)d.t=qdbToQD(q).t;if(q.r&&q.r[0]){if(!(d.r&&d.r[0]))d.r=qdbToQD(q).r; else if(!d.r[1]&&!d.r[3]&&q.r[1]&&(q.r[0]===d.r[0]||(/[A-Za-z]{3}/.test(d.r[0])&&!/[가-힣]/.test(d.r[0]))))d.r=[d.r[0],q.r[1],q.r[2]||'',d.r[3]] }}
const DERR={};
function dGet(u,t){const o=typeof AbortSignal!=='undefined'&&AbortSignal.timeout?{signal:AbortSignal.timeout(150e3)}:{};return fetch(u,o).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return t==='json'?r.json():r.text()}).then(x=>MOREP.then(()=>{ DGT=1;setTimeout(()=>{DGT=0},0);return x}))}
let DGT=0,RRT=0; const rrSoon=()=>{if(!RRT)RRT=setTimeout(()=>{RRT=0;rerender(true)},performance.now()<8000?320:60)};
const dTry=(k,force)=>force||!DERR[k]||Date.now()-DERR[k]>15e3;
const DKO={qdb:'퀘스트',qd:'퀘스트 설명',rw:'경험치·보상',wld:'교관·비행 경로',wy:'던전 보스',bag:'아이템',fdt:'FDT 번호표'};

let QD_LD=0;
function qdLoad(force){if(QD_OK||QD_LD||!dTry('qd',force))return;QD_LD=1;dGet('data/forg/quests.jsonl?v='+D_VER.fq).then(t=>{t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);QD.set(o.id,o)}catch(e){}});if(QDB&&QDB.size)QDB.forEach(q=>qdFill(q));QD_OK=true;QD_LD=0;delete DERR.qd; QIX=null;if(me()&&(ui.tab==='quest'||ui.tab==='dungeon'))dRedraw()}).catch(()=>{QD_LD=0;DERR.qd=Date.now()})}
qdLoad();
const RWD=new Map();
let RW_OK=false,RW_LD=0;
function rwLoad(force){if(RW_OK||RW_LD||!dTry('rw',force))return;RW_LD=1;dGet('data/forg/rewards.jsonl?v='+D_VER.rw).then(t=>{t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);RWD.set(o.id,o)}catch(e){}});RW_OK=true;RW_LD=0;delete DERR.rw;if(me()&&(ui.tab==='quest'||ui.tab==='dungeon'||ui.tab==='gear'||ui.sheet))dRedraw()}).catch(()=>{RW_LD=0;DERR.rw=Date.now()})}
rwLoad();
const QIC={gear:'inv_shield_06',chain:'inv_scroll_05',xp:'inv_misc_book_09',dg:'inv_misc_key_03',fnew:'spell_holy_holybolt',cls:'spell_holy_sealofmight',quest:'inv_misc_map_01'};
const QIC_KO={gear:'내 장비 보상',chain:'연계 퀘스트',xp:'경험치 많음',dg:'던전 퀘스트',fnew:'포에버 신규',cls:'직업 퀘스트',quest:'퀘스트'};
const qico=(k,t)=>'<i class="qico" title="'+esc(t||QIC_KO[k])+'" style="background-image:url('+ICO(QIC[k])+')"></i>';
let QDB=null,QDB_LOAD=false;
const CLS_BIT={warrior:1,paladin:2,hunter:4,rogue:8,priest:16,shaman:64,mage:128,warlock:256,druid:1024};
const RACE_BIT={human:1,dwarf:4,nightelf:8,gnome:64,skyborne:4294967296};
const SKILL_KO={164:'대장기술',165:'가죽세공',171:'연금술',182:'약초채집',185:'요리',186:'채광',197:'재봉술',202:'기계공학',333:'마법부여',393:'무두질',129:'응급치료',356:'낚시'};
function skOut(c,q){if(!q||!q.sk||!c.profLv)return false;const nm=SKILL_KO[q.sk[0]];if(!nm)return false;const v=c.profLv[nm];return !v||(+v[0]||0)<(q.sk[1]||0)}
function exOut(c,q){if(!q)return false;const gone=id=>{if((c.ql||{})[id])return true;const X=QDB&&QDB.get(id);return !!(X&&mqDone(c,X))};
return !!((q.ex&&q.ex.some(id=>{const X=QDB&&QDB.get(id); return !(X&&!qdbOk(c,X))&&gone(id)}))||(q.bc&&gone(q.bc))||skOut(c,q))}
function preGrp(c,g){return g.length>1?g.filter(p=>{const P=QDB.get(p);return P&&qdbOk(c,P)}):g}

function qdbOk(c,q){if(q.cls&&!(q.cls&(CLS_BIT[c.cls]||0)))return false;if(q.rc){const b=RACE_BIT[c.race]||0;if(b&&Math.floor(q.rc/b)%2===0)return false}return true}
function qdbLoad(force){if(QDB||QDB_LOAD||!dTry('qdb',force))return;QDB_LOAD=true;
dGet('data/qdb/quests.jsonl?v='+D_VER.qdb).then(t=>{const M=new Map();
t.split('\n').forEach(l=>{if(!l)return;try{const o=JSON.parse(l);for(const k of ['g','r'])if(o[k]&&NPC_KO[o[k][0]])o[k][0]=NPC_KO[o[k][0]];M.set(o.id,o)}catch(e){}});
if(typeof D_QCR!=='undefined')for(const k in D_QCR){const v=D_QCR[k],o=M.get(+k);if(o&&!o.cls&&v&&v[0]>0)o.cls=v[0]}
const lat=t=>/[A-Za-z]{3}/.test(t||'')&&!/[가-힣]/.test(t||'');
for(const [id,o] of M){if(lat(o.n)&&lat(o.o)){M.delete(id);continue}
for(const k of ['g','r'])if(o[k]&&o[k][2]&&/-/.test(String(o[k][2])))o[k][2]='';
for(const k of ['pre','pre1'])if(Array.isArray(o[k])){const n0=o[k].length;o[k]=o[k].filter(x=>M.has(x));if(!o[k].length){delete o[k];if(n0)o.plost=1 }}
if(o.nx&&!M.has(o.nx))delete o.nx;if(o.m>o.lv&&o.lv>0)o.lv=o.m;
if(!o.m&&o.lv>1){o.m=Math.max(1,o.lv-5);o.mEst=1}}
if(typeof D_QGAME!=='undefined')for(const [id,lv,m,ob] of D_QGAME){const o=M.get(id);if(!o)continue;if(lv>0)o.lv=lv;if(m>0){o.m=m;delete o.mEst}
if(ob){let t=ob.replace(/\$B/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const nums=(o.o||'').match(/\d+/g)||[];let ok=true;
t=t.replace(/\$(\d+)oa/g,(x,k)=>{const v=nums[+k-1];if(v==null)ok=false;return v||''});if(ok&&t&&!/\$/.test(t)){o.o=t;o.og=1}}}
{const K=Object.assign({},typeof D_NPCKO!=='undefined'?D_NPCKO:{},NPC_KO);const ks=Object.keys(K).filter(k=>/^[A-Z]/.test(k)&&/[가-힣]/.test(K[k])&&(k.includes(' ')||k.length>=5)).sort((a,b)=>b.length-a.length);
if(ks.length){const re=new RegExp('(^|[^A-Za-z(’\'])('+ks.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z])','g');
for(const o of M.values())if(o.o&&/[가-힣]/.test(o.o)&&/[A-Z][a-z]/.test(o.o))o.o=o.o.replace(re,(m,a,k)=>a+K[k])}}
{const HZ=/^(듀로타|멀고어|티리스팔 숲|은빛소나무 숲|오그리마|언더시티|썬더 블러프)$/;const byN=new Map();for(const o of M.values()){const k=o.n+'|'+o.z;if(!byN.has(k))byN.set(k,[]);byN.get(k).push(o)}
for(const L of byN.values()){if(L.length<2)continue;const ok=L.filter(o=>!(o.g&&HZ.test(o.g[1]||'')));if(ok.length&&ok.length<L.length)L.forEach(o=>{if(!ok.includes(o))M.delete(o.id)})}}
QDB=M;qdbChains();
DGS.forEach(d=>{let ch=0;d.q.forEach(q=>{if(!q.lv){const X=M.get(+q.id);if(X&&X.lv){q.lv=X.lv;ch=1}}});if(ch)d.q.sort((a,b)=>a.lv-b.lv)});
for(const d of DGS)for(const q of d.q){const X=M.get(+q.id);if(X&&X.mEst&&q.min>0){X.m=q.min;delete X.mEst}
if(X){if(lat(q.nm)&&!lat(X.n))q.nm=X.n;if((!q.obj||lat(q.obj))&&X.o&&!lat(X.o))q.obj=X.o;
if(X.g&&X.g[0]&&X.g[1]&&X.g[3]!=='item'&&!/^(동부 왕국|칼림도어)$/.test(X.g[1])&&(!(q.start||'').trim()||/언더시티|오그리마|썬더 블러프/.test(q.start||'')))q.start=X.g[0]+' · '+X.g[1]+(X.g[2]?' '+String(X.g[2]).replace(',',', '):'')}}
try{gObsApply()}catch(e){}
for(const d of DGS){const dep=new Map(d.q.map(q=>[q.id,preChain(+q.id).length]));d.q.sort((a,b)=>dep.get(a.id)-dep.get(b.id)||(a.lv||0)-(b.lv||0))}
for(const q of M.values())qdFill(q)
delete DERR.qdb;if(ui.tab==='quest'||ui.tab==='home'||ui.tab==='gear'||ui.tab==='dungeon'||ui.sheet)dRedraw()}).catch(e=>{QDB_LOAD=false;if(QDB)return; DERR.qdb=Date.now();rerender(true)})}
let QKIDS={},QPAR={};
function qchRow(id,i){const o=QDB.get(id);const t=o.t&&o.t[0];return [i+1,o.n,o.lv,t?t[0]+' '+(t[1]||''):'',o.g?o.g[0]+(o.g[1]?' · '+o.g[1]+(o.g[2]?' ('+o.g[2].replace(',',', ')+')':''):''):'',0,id]}
function qdbChains(){const P={};const K={};const add=(a,b)=>{if(a===b||!QDB.has(a)||!QDB.has(b))return;if(P[b]!=null)return;{const la=QDB.get(a).lv||0,lb=QDB.get(b).lv||0;if(la>0&&lb>0&&la-lb>=8)return} P[b]=a;(K[a]=K[a]||[]).push(b)};
for(const q of QDB.values()){const pp=(q.pre&&q.pre.length===1)?q.pre[0]:(q.pre1&&q.pre1.length===1)?q.pre1[0]:null;if(pp)add(pp,q.id)}
for(const q of QDB.values())if(q.nx)add(q.id,q.nx);
for(const q of QDB.values())if(q.bc&&!P[q.bc]&&!K[q.id])add(q.id,q.bc);
for(const id in P){let x=+id,k=0;const seen=new Set();while(P[x]!=null&&k++<40){if(seen.has(x)){delete P[id];break}seen.add(x);x=P[x]}}
for(const a in K){K[a]=K[a].filter(b=>P[b]===+a).sort((x,y)=>(QDB.get(x).lv-QDB.get(y).lv)||x-y);if(!K[a].length)delete K[a]}
QKIDS=K;QPAR=P;
const row=qchRow;
for(const q of QDB.values()){delete q._ch;delete q._root;
const back=[q.id];let x=q.id,k=0;while(P[x]!=null&&k++<30){x=P[x];back.unshift(x)}
const nxOf=x=>{const ks=K[x];if(!ks)return null;if(ks.length===1)return ks[0];const n=QDB.get(x).n;const same=ks.filter(b=>QDB.get(b).n===n);return same.length===1?same[0]:null};
const fwd=[];x=q.id;k=0;let y;while((y=nxOf(x))!=null&&k++<30){x=y;fwd.push(x)}
const ids=[...back,...fwd];q._root=back[0];
if(ids.length>1||K[q.id])q._ch=ids.length>1?ids.map(row):null}}
function qdbToQD(q){const drop=t=>{const L=(t[2]||[]).filter(x=>x&&x[0]);const K=L.some(x=>/[가-힣]/.test(x[0]))?L.filter(x=>/[가-힣]/.test(x[0])):L;return K.length?K.map(x=>x[0]+(x[1]?' (Lv '+x[1]+')':'')).join(', '):''};
return {id:q.id,src:'qdb',obj:q.o,g:q.g?[q.g[0],q.g[1]||'',q.g[2]||'','']:null,
r:q.r?[q.r[0],q.r[1]||'',q.r[2]||'',q.g&&q.r[0]===q.g[0]&&q.r[2]===q.g[2]?'same':'']:null,
t:(q.t||[]).map(t=>[t[0],t[1],'',drop(t)]),ch:q._ch||null}}
const MC_ORDER=['동부 왕국','칼림도어','리버글레이드','제프라스 섬','직업','기타'];
const MC_IC={'동부 왕국':'🏰','칼림도어':'🌴','리버글레이드':'🌊','제프라스 섬':'🏝️','던전':'⚔️','직업':'🎓','기타':'🎉'};
let FQG=null,FQG_N=-1;
function fqHit(c,z,n,id){if(!(c.fq||{})[z+'|'+n])return false;if(!QDB)return true;
if(FQG_N!==QDB.size){FQG=new Map();FQG_N=QDB.size;for(const q of QDB.values()){const k=q.z+'|'+q.n;if(!FQG.has(k))FQG.set(k,[]);FQG.get(k).push(q)}for(const L of FQG.values())L.sort((a,b)=>(a.lv||0)-(b.lv||0)||a.id-b.id)}
const G=FQG.get(z+'|'+n);if(!G||G.length<2||!id)return true;const mq=c.mq||{};
if(G.some(q=>mq[q.id]))return !!mq[id];return G[0].id===+id}
function qd(c,z,q){return !!(fqHit(c,z,q.nm,q.id)||(q.id&&(c.mq||{})[q.id]))}
function mqDone(c,q){return !!((c.mq||{})[q.id]||(c.dq||{})[q.id]||fqHit(c,q.z,q.n,q.id))}
const QK=[['new','🆕','새로 들어옴'],['zone','🗺️','지역'],['dun','⚔️','던전'],['raid','🐉','레이드·전장'],['rep','🤝','평판'],['cls','🎓','내 직업'],['prof','🛠️','전문기술'],['etc','🎉','축제·기타']];
const QK_NOTE={zone:'지역마다 모았어요. ⚡ 빠른 레벨업 루트에 없는 퀘스트도 다 있어요.',dun:'던전을 누르면 선행 퀘스트 → 받는 곳 → 던전 안 → 반납 순서와 파티 공유 되는지를 한눈에 봐요. 아래엔 받는 지역마다 묶은 목록도 있어요.',raid:'레이드와 전장 퀘스트예요.',rep:'평판을 올려 주는 퀘스트를 세력마다 모았어요.',cls:'',prof:'전문기술 퀘스트와 장인의 계약서(제작)예요.',etc:'축제·행사, 야영, 특별 퀘스트 같은 것들이에요.'};
const qkOf=q=>{const k=q.k||(q.c==='직업'?'cls':q.c==='던전'?'dun':q.c==='기타'?'etc':'zone');return k==='pvp'?'raid':k==='event'?'etc':k};
const qAdd=id=>(typeof D_QNEW!=='undefined'&&D_QNEW[id])||'';
const qAddNew=id=>{const d=qAdd(id);return d&&Date.now()-new Date(d+'T00:00:00+09:00').getTime()<15*864e5?d:''};
const qMD=d=>(+d.slice(5,7))+'/'+(+d.slice(8,10));
const qAddTag=id=>{const d=qAddNew(id);return d?'<span class="qadd" title="'+(+d.slice(5,7))+'월 '+(+d.slice(8,10))+'일에 새로 들어온 퀘스트">새 '+qMD(d)+'</span>':''};
const qPend=()=>typeof D_QPEND!=='undefined'?D_QPEND:[];







function exPeers(c,q){if(!q||!q.ex||!q.ex.length||!QDB)return [];return q.ex.map(i=>QDB.get(i)).filter(x=>x&&x.id!==q.id&&x.id!==q.bc&&x.bc!==q.id&&qdbOk(c,x))}


(window.requestIdleCallback||((f)=>setTimeout(f,1)))(()=>setTimeout(qdbLoad,4000));


const latin=x=>/[A-Za-z]{3}/.test(x||'');
function objPairs(obj){const out=[];if(!obj)return out;const re=/(\d+)\s*(마리|개|명)/g;let m;
while((m=re.exec(obj))){const bf=obj.slice(0,m.index).trim().split(/\s+/);const nm=[];
for(let i=bf.length-1;i>=0&&nm.length<4;i--){const w=bf[i];if(/\d/.test(w)||/[,.]$/.test(w))break;
if(/(에서|에게|위해|해서|하여|으로|을|를|에|과|와|및)$/.test(w))break;if(nm.length&&w.length>=3&&/[가이]$/.test(w))break;nm.unshift(w)}
while(nm.length&&/^(그리고|또|각각)$/.test(nm[0]))nm.shift();
if(nm.length)out.push([nm.join(' '),+m[1],m[2]])}
return out}
const objClause=o=>{const raw=(o||'').replace(/<[^>]+>/g,'');let c=raw.split(/ 다음|,|\.|\n/)[0].trim();if(/[은는]$/.test(c)&&raw.includes(c+' 다음'))c+=' 뒤 …';return c.length>28?c.slice(0,27)+'…':c};
const ITEM_KO={'Unstudied Artifact':'연구되지 않은 유물',"Explorers' League Mining Helmet":'탐험가 연맹 채굴용 안전모','Pristine Mattock':'온전한 곡괭이'};
function npcKoL(s){const K=typeof D_NPCKO!=='undefined'?D_NPCKO:{},seen=new Set();return String(s||'').split(/,\s*(?![^()]*\))/).map(p=>{const m=p.match(/^(.*?)(\s*\(Lv [\d\-]+\))?$/);const n=(m[1]||'').trim();return (K[n]||n)+(m[2]||'')}).filter(p=>{const k=p.replace(/\s*\(Lv [\d\-]+\)$/,'');if(!k||seen.has(k))return false;seen.add(k);return true}).join(', ')}
const CAPT={'Crown Guard':'산마루 경비탑','Eastwall':'동부방벽 경비탑','Northpass':'북부관문 경비탑','Plaguewood':'역병의 숲 경비탑'};
function tasksOf(d,obj){const cap=(d.t||[]).map(t=>((t&&t[1]||'').match(/^<TXT>(.+) Capture Quest Doodad$/)||[])[1]).filter(Boolean);if(cap.length)return cap.map(x=>({type:'점령',nm:CAPT[x]||x,cnt:0,where:'',drop:''}));const T=tasksOfK(d,obj);T.forEach(t=>{if(ITEM_KO[t.nm])t.nm=ITEM_KO[t.nm];if(typeof D_NPCKO!=='undefined'&&D_NPCKO[t.nm])t.nm=D_NPCKO[t.nm];if(t.drop){ const more=(t.drop.match(/ ?그 밖 (\d+종)$/)||[])[1];const L=[...new Set(npcKoL(t.drop.replace(/ ?그 밖 (지역|\d+종)$/,'').trim()).split(/,\s*(?![^()]*\))/))].filter(x=>x&&!/^(Heavy )?Fel Iron Chest|^Adamantite Bound Chest|^Felsteel Chest|^Khorium Lockbox|^Adamantite Lockbox|^Fel Iron Lockbox/.test(x));const K=L.filter(x=>/[가-힣]/.test(x));t.drop=(K.length?K:L).join(', ')+(more?' 외 '+more:'')}const nm=(t.nm||'').replace(/<[^>]+>/g,'');if(nm&&!/[가-힣]/.test(nm)&&obj&&/[가-힣]/.test(obj)){t.nm=objClause(obj);t.cnt=0;t.en=nm}});return T}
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
const NPC_KO2={'Lorekeeper Nok':'현자 노크','Mason Connery':'메이슨 코너리' ,'Fennar Mossmane':'펜나르 모스메인','Dala Fairmaw':'달라 페어모','Locked Chest':'잠긴 상자','An Empty Jar':'빈 항아리','Twilight Tome':'황혼의 고서','Hidden Shrine':'숨겨진 제단','Beached Sea Creature':'해변으로 올라온 바다 생물','Wanted: ORCS!':'현상수배: 오크!','Mysterious Deadmines Chest':'수상한 죽음의 폐광 상자','Mysterious Wailing Caverns Chest':'수상한 통곡의 동굴 상자','Battered Tackle Box':'낡은 낚시 도구함','Crystalline Tear':'수정 눈물','Sandy Cookbook':'모래투성이 요리책','Strange Orb':'이상한 구슬','Spear of Mannoroth':'만노로스의 창','Shattered Orb':'부서진 구슬','Alonso':'알론소',"Illari's Loot Cache":'일라리의 전리품 상자','Essene Villard':'에센 빌라드','Ketharas':'케타라스','Fraxinus':'프락시누스','Tiala Whitemane':'티알라 화이트메인','Unmarked Grave':'표시 없는 무덤','Sefira Everbright':'세피라 에버브라이트','Daythor Brellan':'데이소르 브렐란',"Zet'gan":'제트간','Eluneth':'엘루네스','Thisalee Crow':'티살리 크로우','Barkskin Matriarch':'나무껍질 우두머리','Osi Mistpaw':'오시 미스트포','Elder Mistpaw':'장로 미스트포','Hyacinth':'히아신스','Curious Crow':'호기심 많은 까마귀','Skylord Omnuron':'하늘군주 옴누론','Thylaen':'틸라엔','Kaylaena Springwhisper':'케일라에나 스프링위스퍼','Nami':'나미','Johun "Punchy" Dillas':'"주먹" 조훈 딜라스','Marn Euhorn':'마른 유혼','Fenwick Togglespring':'펜윅 토글스프링','Veteran of the Third War':'3차 대전쟁 참전 용사','Embroidered Scabbard':'수놓은 칼집','Carving':'조각','Brerufa':'브레루파','Phoebe Highfeather':'피비 하이페더','Marrosis':'마로시스','Renalard':'레날라드','Commander Truesong':'사령관 트루송','Hnaz Blunderflame':'흐나즈 블런더플레임','Toron Rockhoof':'토론 락후프','Halea':'할레아','Quintus Wainworth':'퀸투스 웨인워스','WANTED!':'현상수배 게시판','Groundskeeper Lomar':'관리인 로마르','Elaena Moonwhisper':'엘라에나 문위스퍼','Ancient Hilt':'고대의 칼자루','Khan Jehn':'칸 젠','Sebelia':'세벨리아','Personal Survival Pack':'개인 생존 꾸러미','Rhylin Stonethorn':'릴린 스톤손','Fayran Elthas':'파이란 엘타스','Vindael':'빈다엘','Weathered Anchor':'낡은 닻','Bookshelf':'책장','Quolga the Wise':'현자 콜가',"Shalla'kal":'샬라칼',"Kala'th":'칼라스','Suma Mossmane':'수마 모스메인','Elder Pinespeaker':'장로 파인스피커','Thobon Sapclaw':'토본 샙클로',"Sos'mol":'소스몰','Cowardly Peon':'겁쟁이 일꾼','Battered Trunk':'낡은 궤짝','Grembly':'그렘블리','Hekshi':'헥시','Scout Raroul':'정찰병 라룰','Durganon':'두르가논','Mukomonji':'무코몬지','Juo':'주오','Hastings':'헤이스팅스','Brazier of the Dormant Flame':'잠든 불꽃의 화로','Loose Cog':'헐거운 톱니','Cedric Dalton':'세드릭 돌턴','Apprentice Claire':'견습생 클레어','Robbie Holmsby':'로비 홈스비','Dunston Willis':'던스턴 윌리스',"Krol'dok Moulding":'크롤독 조각','Alphonse Dumas':'알퐁스 뒤마','Melanie Sable':'멜라니 세이블','Watcher Fredericks':'감시관 프레드릭스','Sully McCleary':'설리 매클리어리','Felflick':'펠플릭','Venture Co. Ledger':'투자개발회사 장부','Tessa Dawnbright':'테사 던브라이트','Odd Totem':'이상한 토템',"Kal'tinzan":'칼틴잔','Witherbeard':'위더비어드','Abra Cadabra':'아브라 카다브라','Wanted':'현상수배 게시판','Wheatley':'휘틀리','Brother Lowley':'로울리 수사','Lisbael Highfeather':'리스바엘 하이페더','Bone Pile':'뼈 더미','Corrupted Growth':'타락한 덩굴','Velician':'벨리시안','Ghostly Attendant':'유령 시종','Broken Warhammer':'부러진 전투망치','Slain Scarlet Crusader':'쓰러진 붉은십자군','Battle Cache':'전투 보급 상자','Mirt':'미르트','Syndicate Footlocker':'비밀결사단 사물함','Orphan Matron Aria':'고아원장 아리아','Lieutenant Connar':'부관 코나르','Sergeant Danneth':'하사관 다네스','Wizzik Dustfizz':'위직 더스트피즈','Jereman':'제레만','Yashiro':'야시로','Galvinquam Leafsyre':'갈빈쾀 리프사이어','Maerion Thaelemaches':'마에리온 탈레마케스','"Flipfin"':'"지느러미"','Ekkal':'에칼','Dorgaron':'도르가론','Argent Medic':'은빛십자군 의무병','Brelinda McFarry':'브렐린다 맥패리'};
Object.assign(NPC_KO,NPC_KO2);
function npcKo(d,which){const a=which==='g'?d.g:d.r;const nm0=a&&a[0];const nm=NPC_KO[nm0]||nm0;if((!nm||latin(nm))&&d.wf&&d.wf[which]&&!latin(d.wf[which]))return d.wf[which];
if(nm&&latin(nm)&&d.id&&QDB){const X=QDB.get(d.id);const k=X&&(which==='g'?X.g:X.r);if(k&&k[0]&&!latin(k[0]))return k[0]}return nm}

let QNAME=null,QNAME_N=0;const nkey=n=>String(n||'').replace(/\s/g,'');
function qByName(n){if(!QDB)return null;if(!QNAME||QNAME_N!==QDB.size){QNAME=new Map();QNAME_N=QDB.size;for(const q of QDB.values())[q.n].concat(q.na||[]).forEach(nm=>{const k=nkey(nm);if(!QNAME.has(k))QNAME.set(k,[]);QNAME.get(k).push(q.id)})}return QNAME.get(nkey(n))}

const AMNT={ek:[[3,5],[5,10],[10,19],[20,38]],ka:[[4,6],[7,12],[13,23],[25,40]]};


function chainOf0(id){const d=QD.get(id);if(d&&d.ch&&d.ch.length>1)return d.ch;for(const o of QD.values())if(o.ch&&o.ch.length>1&&o.ch.some(r=>r[6]===id))return o.ch.map(r=>{r=r.slice();r[5]=r[6]===id?1:0;return r});return null}
const brL=i=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]||String(i+1);
function chainOf(id){const X=QDB&&QDB.get(id);if(X){const b=X._ch;return b?chFit(b.map(r=>{r=r.slice();r[5]=r[6]===id?1:0;return r}),id):(QKIDS[id]?null:(X._root!==id?null:null))}return chainOf0(id)}
function chFit(rows,id){const c=me();if(!c||!QDB)return rows;let ch=false;const out=[];
for(const r of rows){const y=r[6]&&QDB.get(r[6]);if(!y||r[6]===id||qdbOk(c,y)){out.push(r);continue}ch=true;
const alt=(qByName(y.n)||[]).map(i=>QDB.get(i)).find(z=>z&&z.id!==y.id&&qdbOk(c,z)&&!rows.some(q=>q[6]===z.id));
if(alt){const n=qchRow(alt.id,0);n[5]=0;out.push(n)}}
if(!ch)return rows;if(out.length<2)return null;out.forEach((r,i)=>r[0]=i+1);return out}

let _QRI=null,_QRI0=null;function qRwItems(id){if(!_QRI){if(!QDB&&_QRI0)return _QRI0.get(id)||[];const M=new Map();for(const it of IT.values())for(const i of it.src||[]){const s=SRC[i];if(!s||s.k!==1)continue;const q=srcQid(s);if(q){if(!M.has(q))M.set(q,[]);if(!M.get(q).includes(it.id))M.get(q).push(it.id)}}if(!QDB){_QRI0=M;return M.get(id)||[]}_QRI=M}return _QRI.get(id)||[]}
function qRw(id){let R=RWD.get(id)||{};
{const dd=dgOfQ(id);const dq=dd&&dd.q.find(x=>x.id===id);if(dq&&dq.rw.length){const pick=dq.choose&&dq.rw.length>1;const have=new Set([...(R.ch||[]),...(R.fx||[])].map(x=>x[0]));const its=dq.rw.filter(i=>!have.has(i)).map(i=>IT.get(i)).filter(Boolean).map(it=>[it.id,it.nm,it.ic,it.q,1]);
if(its.length){R=Object.assign({},R);if(pick){ const ids=new Set(dq.rw);const mv=(R.fx||[]).filter(x=>ids.has(x[0]));R.fx=(R.fx||[]).filter(x=>!ids.has(x[0]));R.ch=(R.ch||[]).concat(mv,its)}else R.fx=(R.fx||[]).concat(its)}}}
{const have=new Set([...(R.ch||[]),...(R.fx||[])].map(x=>x[0]));const its=qRwItems(id).filter(i=>!have.has(i)).map(i=>IT.get(i)).filter(Boolean).map(it=>[it.id,it.nm,it.ic,it.q,1]);
if(its.length){R=Object.assign({},R);if(R.ch&&R.ch.length)R.ch=R.ch.concat(its);else if(R.fx&&R.fx.length||its.length<2)R.fx=(R.fx||[]).concat(its);else R.ch=its}}
{const A=[...(R.fx||[]),...(R.ch||[])];const xx=x=>{const i=IT.get(x[0]);if(i)return i.ph==='x'; return A.some(y=>y!==x&&y[1]===x[1]&&IT.has(y[0])&&IT.get(y[0]).ph!=='x')};if(A.some(xx)&&A.some(x=>IT.has(x[0])&&!xx(x))){R=Object.assign({},R);if(R.fx)R.fx=R.fx.filter(x=>!xx(x));if(R.ch)R.ch=R.ch.filter(x=>!xx(x))}}
return R}



const T_IC={'점령':'🚩','처치':'⚔️','수집':'📦','사용':'✋','대화':'💬','탐험':'🧭','획득':'📦','호위':'🛡️','상호작용':'✋','전달':'📨','파괴':'💥','조사':'🔍'};
const T_KO={'점령':'점령하기','처치':'잡기','수집':'모으기','사용':'사용하기','대화':'대화하기','탐험':'찾아가기','획득':'얻기','호위':'호위하기','상호작용':'눌러서 조사','전달':'전달하기','파괴':'부수기','조사':'조사하기'};

const ui={tab:'home',sheet:null,qz:null,qmode:'rec',dg:null,csec:'tal',srch:'',onb:null,isrch:'',ifil:'ok',pf:null};
const cutAt=(t,re)=>String(t||'').replace(re,'$1\u0001').split('\u0001');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
function toastUndo(t,fn,allChars){syHold=Date.now()+6000;document.querySelectorAll('.toast.undo').forEach(e=>e.remove());const cid=allChars?null:DB.cur;const e=document.createElement('div');e.className='toast undo';if(cid!=null)e.dataset.cid=cid;e.innerHTML='<span></span><button type="button">되돌리기</button>';e.firstChild.textContent=t;const b=e.querySelector('button');b.onclick=ev=>{ev.stopPropagation();e.remove();syHold=0;if(cid!=null&&DB.cur!==cid){toast('캐릭터가 바뀌어 되돌리지 않았어요');return}fn()};document.body.appendChild(e);setTimeout(()=>e.remove(),6000)}
function toast(t){document.querySelectorAll('.toast:not(.undo)').forEach(e=>e.remove());const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),1600)}
const ci=c=>CL.indexOf(c.cls);
const WPN={warrior:[0,1,2,3,4,5,6,7,8,10,13,15,16,18],paladin:[0,1,4,5,6,7,8],hunter:[0,1,2,3,6,7,8,10,13,15,16,18], rogue:[0,2,3,4,7,13,15,16,18],priest:[4,10,15,19],shaman:[0,1,4,5,10,13,15],mage:[7,10,15,19],warlock:[7,10,15,19],druid:[4,5,6,10,13,15]};
const ARMOR={warrior:[3,4],paladin:[3,4],hunter:[2,3],shaman:[2,3],rogue:[2,2],druid:[2,2],priest:[1,1],mage:[1,1],warlock:[1,1]};
const SHIELD=new Set(['warrior','paladin','shaman']);
function profOk(it,cls,lv){const [a,b]=(it.cs||'').split('.').map(Number);
if(a===2)return b!==20&&WPN[cls].includes(b);
if(a===4){if(b===6)return SHIELD.has(cls);if(b>=1&&b<=4){if(it.sl==='ba')return true;const m=ARMOR[cls];return b<=(lv>=40?m[1]:m[0])}}
return true}
function usable(it,c,lv){if(!(it.mask&(1<<ci(c))))return false;if(it.allow&&!it.allow.includes(c.cls))return false;return profOk(it,c.cls,Math.max(lv||c.lv,it.lv))}
function fits(it,slot,c,lv){const S=SLOTS.find(s=>s[0]===slot);if(!S||!S[2].includes(it.sl))return false;
if(slot==='main'&&it.sl==='2h'&&c&&shieldTank(c))return false;
{const ws=wsetOf(c,lv);if(ws==='dw'&&slot==='main'&&it.sl==='2h')return false;if(ws==='2h'&&(slot==='off'||slot==='main'&&it.sl!=='2h'))return false}
if(slot==='off'&&c&&shieldTank(c)&&it.cs!=='4.6')return false;
if(c&&c.cls==='rogue'&&(slot==='main'&&(c.spec==='assassination'||c.spec==='subtlety')||slot==='off'&&c.spec==='assassination')&&it.cs!=='2.15')return false;
if(slot==='off'){if(it.sl==='1h'||(it.sl==='oh'&&it.cs!=='4.6'))return DW.has(c.cls)&&DWLV[c.cls]<=Math.max(lv||0,c.lv||1);return true}
return true}
function slotsFor(it,c){return SLOTS.filter(s=>fits(it,s[0],c)).map(s=>s[0])}
function capInt(fac,br,a,b){if(a===b)return 0;const lo=Math.min(a,b),hi=Math.max(a,b);const P=[lo,...br.filter(x=>x>lo&&x<hi).sort((x,y)=>x-y),hi];let v=0;for(let i=1;i<P.length;i++)v+=(P[i]-P[i-1])*fac((P[i]+P[i-1])/2);return b<a?-v:v}
const hitBr=(h,c)=>h.phys&&isDW(c)?[h.cap-1,h.cap,dwCap(c)-1,dwCap(c)]:[h.cap-1,h.cap];
const setHx=o=>!!o&&(o.hx!=null?o.hx:(o.hx=o.bon.some(b=>b[2]&&(b[2].hit||b[2].shit||b[2].exp))));
const setHE=eq=>{const t=setActSt({eq});return [Math.max(t.hit||0,t.shit||0),t.exp||0]};
function capAdj(c,it,slot,w){if(!c.eq||c.eq[slot]===it.id)return 0;const V0=(w.hit||0)+(w.shit||0),X0=w.exp||0;if(!V0&&!X0)return 0;const hun=c.cls==='hunter';const hv=x=>x?(x.st.hit||0)+(hun?x.st.rhit||0:0):0,ev=x=>x&&x.st.exp||0;
const cur=eqIt(c,slot),off=slot==='main'&&it.sl==='2h'?eqIt(c,'off'):null;let dh=hv(it)-hv(cur)-hv(off),de=ev(it)-ev(cur)-ev(off);
if(setHx(setOfIt(it))||setHx(setOfIt(cur))||off&&setHx(setOfIt(off))){const e=Object.assign({},c.eq,{[slot]:it.id});if(off)delete e.off;const A=setHE(c.eq),B=setHE(e);dh+=B[0]-A[0];de+=B[1]-A[1]}
if(!dh&&!de)return 0;const f=rateF(c.lv||60),h=hitInfo(c);let r=0;
if(dh&&V0){const B=h.b||(h.b={br:hitBr(h,c),f0:hitF(h,c)});const x0=h.hit,x1=h.hit+dh*f,lo=Math.min(x0,x1),hi=Math.max(x0,x1); if(B.br.some(x=>x>=lo-1e-9&&x<=hi+1e-9))r+=V0/B.f0*(capInt(p=>hitF(Object.assign({},h,{hit:p}),c),B.br,x0,x1)/f-B.f0*dh)}
if(de&&X0&&h.phys){const e0=capF(h.exp,h.ecap);r+=X0/e0*(capInt(p=>capF(p,h.ecap),[h.ecap-1,h.ecap],h.exp,h.exp+de*f)/f-e0*de)}
return Math.abs(r)<.005?0:r}
const EFT=180,EFC=360;
const effU=it=>{if(!it||!it.eff)return false;const E=D_EFFS[it.id];return !E||E[E.length-1]>0};
function effAvg(it,w,lv,slot){const E=D_EFFS[it.id];if(!E||E.length<2)return null;const heal=!!w.heal&&!(w.sp>=1&&!w.heal),cast=!heal&&(w.sp||0)>=.9,phys=!heal&&!cast;const out=[];
for(const e of E){if(typeof e==='number')continue;const [k,V,dur,x,icd,est]=e;let n;
if(k==='u'){ n=.8*(lv>=58?(x<=EFC?Math.max(1,.5+EFT/x):EFC/x)*60/EFT:60/x)}
else{if(k==='m'&&!phys&&!V.sp&&!V.heal||k==='r'&&!cast||k==='h'&&!heal||k==='s'&&phys||k==='w'&&!phys)continue;
const sp=mhSpd(it)||0,hits=phys?(it.sl==='2h'?26:it.sl==='ra'?30:it.sl==='tr'||!sp?(w.dpsOff||w.avgOff?75:45):60/sp*1.3):26;
n=k==='w'?60/(sp||2.5)*1.3:x>=0?x:hits*-x/100;if(icd)n=Math.min(n,60/icd)}
const up=Math.min(1,k==='u'?n*dur/60:1-Math.exp(-n*dur/60)),st={};let dps=0;
for(const q in V){const v=V[q];
if(q==='mana')st.mp5=(st.mp5||0)+v*n/12;
else if(q==='free')st.mp5=(st.mp5||0)+v*Math.floor(dur/2.1)*n/12;
else if(q==='dmg')dps+=v*n/60;
else if(q==='atk')dps+=v*n/60*(lv*lv*.04)*(sp0(it)||2.6);
else st[q]=(st[q]||0)+v*up}
out.push({k,st,dps,est,n,dur,x})}
return out.length?{L:out,heal,cast,phys}:null}
function effTxt(it,c){const m=c||me(),w=wOf(m),lv=m.lv||60;if(!it||!it.eff)return '';const A=effAvg(it,w,lv),U=effU(it);if(!A)return U?'점수에 못 넣은 효과가 있어요':D_EFFS[it.id].length>1?'이 효과는 내 특성에는 도움이 안 돼요':'';const v=effSc(it,w,m);
const T=A.L.map(e=>{const P=[],S=e.st;const n1=x=>x>=10?Math.round(x):+x.toFixed(1);for(const q in S){if(q==='shit'&&S.hit||q==='scrit'&&S.crit||q==='sp'&&S.heal)continue;const nm=q==='mp5'?'5초당 마나':q==='hasteA'?'공격 속도 %':q==='hasteC'?'시전 속도 %':q==='heal'&&S.sp?'주문 공격력·치유량':q==='crit'?'치명타 %':STAT_KO[q]||q;P.push(nm+' +'+n1(S[q]))}if(e.dps&&!A.heal)P.push('1초에 피해 +'+n1(e.dps));
return P.length?P.join(' · ')+' ('+(e.k==='u'?(lv>=58?'보스전 3분에 '+(e.n*3/.8>=1.45?'두 번쯤':e.n*3/.8<.95?'한 번이 안 되게(재사용이 길어요)':'한 번')+' 쓸 때':'재사용될 때마다 쓸 때'):e.k==='w'?'때릴 때마다':'1분에 '+n1(e.n)+'번 발동'+(e.est?', 횟수는 어림':''))+')':''}).filter(Boolean);
if(!T.length)return U?'점수에 못 넣은 효과가 있어요':'';return '효과를 평균으로 쳐서 점수에 넣었어요: '+T.join(' · ')+' → +'+gNum(v)+'점'+(U?' · 나머지 효과는 못 넣었어요':'')}
const sp0=it=>/^2\./.test(it.cs||'')?mhSpd(it):0;
function effSc(it,w,c,slot){const m=c||(typeof me==='function'?me():null),lv=(m&&m.lv)||60;const A=effAvg(it,w,lv,slot);if(!A)return 0;let s=0;
for(const e of A.L){for(const q in e.st){const v=e.st[q];if(q==='hasteA'){ if(A.phys)s+=v*hasteW(w)*.6*((it.st||{}).dps&&(m||{}).cls!=='druid'?Math.min(1,it.st.dps/(lv*.9))**2:1);continue}if(q==='hasteC'){if(!A.phys)s+=v*hasteW(w);continue}
s+=v*(w[q]||0)*(q==='hit'||q==='shit'?.5:1)}
if(e.dps&&!A.heal)s+=e.dps*(A.cast?1.4*(w.sp||0):4*(w.ap||0))}
return s}
function sc(it,slot,w,c){if(!it)return 0;let s=(c?setGain(c,it,slot,w)+capAdj(c,it,slot,w):0)+(it.eff&&D_EFFS[it.id]?effSc(it,w,c,slot):0);for(const k in it.st){const v=it.st[k]; if(k==='bar'||k==='bare'){s+=v*(w.armor||0);continue}if(k==='armor'&&(it.st.bar!=null||it.st.bare!=null))continue; if(k==='ap'&&it.sl==='ra'&&!(w.dpsRanged>0)&&/^2\.(2|3|18|16)$/.test(it.cs||''))continue; if(k==='dps'){s+=v*dpsW(it,slot,w)+wpnK(it,slot,w);continue}s+=v*(w[k]||0)}return s}
const GPRI=['str','agi','sta','int','spi'];
function mergeGameSt(db,g){const r=Object.assign({},db||{});GPRI.forEach(k=>{if(g[k])r[k]=g[k];else delete r[k]});for(const k in g)if(!GPRI.includes(k))r[k]=g[k];const D=db||{},one=!g.crit&&!g.scrit&&(D.crit>0)!==(D.scrit>0)?(D.crit>0?'scrit':'crit'):'';normST(r);if(one)delete r[one];return r}
function varDiff(it,nm,g){if(!it)return false;if(nm&&nm!==it.nm)return true;const m=mergeGameSt(it.st,g);return [...new Set([...Object.keys(m),...Object.keys(it.st||{})])].some(k=>Math.abs((m[k]||0)-((it.st||{})[k]||0))>.5)}
const VARC=new WeakMap();
function eqIt(c,slot){const id=c.eq&&c.eq[slot];if(!id)return null;const it=IT.get(id);const v=c.eqv&&c.eqv[slot];if(!it||!v||v.id!==id)return it||null;
let r=VARC.get(v);if(!r){r=Object.assign({},it,{nm:v.nm||it.nm,st:mergeGameSt(it.st,v.st||{}),gv:1});VARC.set(v,r)}return r}
function swapG(c,it,sl,w){const base=sc(eqIt(c,sl),sl,w,c)+(sl==='main'&&it.sl==='2h'?sc(eqIt(c,'off'),'off',w,c):0);return {g:sc(it,sl,w,c)-base,base}}
function bestSlot(it,c){const w=wOf(c);let best=null;
for(const s of slotsFor(it,c)){let base;
if(s==='main'&&it.sl==='2h')base=sc(eqIt(c,'main'),'main',w,c)+sc(eqIt(c,'off'),'off',w,c);
else if(s==='off'&&eqIt(c,'main')&&eqIt(c,'main').sl==='2h')continue;
else base=sc(eqIt(c,s),s,w,c);
const g=sc(it,s,w,c)-base;const empty=!eqIt(c,s);
if(!best||g>best.g)best={s,g,base,empty}}
return best}
const srcSure=s=>!!s&&!(s.k===0&&DG[s.dg]&&DG[s.dg].soon)&&(s.k===0||s.k===1||s.k===5||(s.k===3&&!/미공개/.test(s.label||'')));
const IT_Q={};DGS.forEach(d=>d.q.forEach(q=>q.rw.forEach(id=>{(IT_Q[id]=IT_Q[id]||[]).push(q.id)})));
const srcQid=s=>{const m=(s.href||'').match(/(?:quest=|\/quest\/)(\d+)/);if(m)return +m[1]; const n=QDB&&s.qn?qByName(s.qn):null;if(n&&n.length)return n[0]; if(!QDB&&s.qn&&typeof D_QN!=='undefined'){const i=D_QN[nkey(s.qn)];if(i)return i}return 0};
let _HQ=null;const hordeQ=q=>(_HQ||(_HQ=new Set(typeof D_HQ!=='undefined'?D_HQ:[]))).has(q);
let _QX=null;const nolistQ=q=>(_QX||(_QX=new Set(typeof D_QX!=='undefined'?D_QX:[]))).has(q);
function qGone(c,q){if(!q)return false;if(hordeQ(q))return true;if(!QDB){ const r=typeof D_QCR!=='undefined'&&D_QCR[q];if(r&&r[0]===-1)return !(dgOfQ(q)||nolistQ(q)); return r?!qdbOk(c,{cls:r[0],rc:r[1]}):false}const X=QDB.get(q);if(!X)return !(dgOfQ(q)||nolistQ(q));return !qdbOk(c,X)||exOut(c,X)}
function srcLeft(it,c){const S=it.src.map(i=>SRC[i]).filter(Boolean);if(!c)return S; const done=id=>{if((c.mq||{})[id]||(c.dq||{})[id])return true;const X=QDB&&QDB.get(id);if(X)return mqDone(c,X);const r=c.fq&&RQ.get(id);return !!(r&&fqHit(c,r.gz||r.sz,r.nm,id))};
return S.filter(s=>{if(s.k!==1)return true;const q=srcQid(s);if(q)return !done(q)&&!qGone(c,q);if(/^dg:/.test(s.href||'')){const qs=IT_Q[it.id]||[];return !qs.length||qs.some(x=>!done(x))}return true})}
const questDoneOnly=(it,c)=>it.src.length>0&&srcLeft(it,c).length===0;
const inLogQ=(it,c)=>{const ql=c.ql||{};return srcLeft(it,c).some(s=>s.k===1&&(ql[srcQid(s)]||(IT_Q[it.id]||[]).some(x=>ql[x])))};
function srcKind(it,c){const S=c?srcLeft(it,c):it.src.map(i=>SRC[i]).filter(Boolean);if(!S.length)return 'none';if(S.some(s=>srcSure(s)&&!s.raid&&!s.pvp&&!s.ev))return 'sure';if(S.some(s=>s.raid&&srcSure(s)))return 'raid';if(S.some(s=>s.ev))return 'ev';if(S.some(s=>s.pvp))return 'pvp';if(S.some(s=>s.k===0&&DG[s.dg]&&DG[s.dg].soon))return 'soon';if(S.some(s=>s.k===4))return 'ah';if(S.some(s=>s.k===2))return 'world';return 'unknown'}
const repNm=st=>(REP_ST.find(x=>x[0]===st)||[0,''])[1];
function repGate(it,c){if(!it)return null;let g=null; const ir=typeof D_IREP!=='undefined'&&D_IREP[it.id];if(ir)g={fac:ir[0],st:ir[1]};else{if(!it.src||!it.src.length)return null;for(const i of it.src){const s=SRC[i];if(!s)continue;if(!s.rp)return null;if(!g||s.rp[1]<g.st)g={fac:s.rp[0],st:s.rp[1]}}}
if(!g)return null;const r=((c&&c.rep)||[]).find(x=>x.nm===g.fac);return Object.assign(g,{cur:r?r.st:null,ok:!!r&&r.st>=g.st})}
const repTag=(it,c)=>{const g=repGate(it,c);return g&&!g.ok?'<span class="lkt rep">🏅 '+(g.st>=7?'장기 목표 · ':'')+esc(g.fac)+' '+repNm(g.st)+' 필요'+(g.cur?' (지금 '+repNm(g.cur)+')':' · 내 평판 확인 필요')+'</span>':''};
const goldShort=cp=>{cp=Math.max(0,Math.round(cp||0));return cp>=9950 ?(cp>=1e5?Math.round(cp/1e4).toLocaleString('en-US'):Math.round(cp/1e3)/10)+'골드':cp>=99.5?Math.round(cp/100)+'실버':cp+'코퍼'};
const luckAh=()=>'';
const luckTag=(it,c)=>{if(c&&ownedOf(c,it.id))return '';if(c&&inLogQ(it,c))return '<span class="lkt log">📜 퀘스트창에 있어요</span>';const k=srcKind(it,c);return repTag(it,c)+(k==='sure'?'':'<span class="lkt '+k+'">'+({raid:'⚔️ 레이드',pvp:'🏳️ 명예·전장 평판 상인',ev:'🎪 행사 때만 (다크문 축제·투기장)',soon:'🚧 개방 예정 던전',ah:bindOf(it)==='p'?'🔨 직접 제작':'💰 경매장·제작',world:'🎲 아무 몹에서 (운)',unknown:'❓ 나오는 곳 몰라요',none:'❓ 얻는 곳 정보 없음'})[k]+luckAh(it,c,k)+'</span>')+ahTagIt(it,c)};
let DQSET=null;const dqSet=()=>DQSET||(DQSET=new Set(DGS.flatMap(d=>d.q.map(q=>+q.id))));
const DGNM=new Set(DGS.flatMap(d=>[d.ko,d.old].filter(Boolean)));
function srcCat(s){if(!s||s.raid||s.pvp||s.ev)return '';if(s.k===0)return DG[s.dg]&&!DG[s.dg].soon?'dg':'';
if(s.k===1){const m=(s.qn||'').match(/^(.+?) · 퀘스트 보상$/);if(m&&DGNM.has(m[1]))return 'dg';const q=srcQid(s);return q&&dqSet().has(q)?'dg':'q'}return ''}
const lvUnknown=it=>it.est&&it.src.every(i=>!SRC[i]||/미공개/.test(SRC[i].label||''));
const myProf=(c,p)=>!!p&&!!c&&(((c.profs||[]).includes(p))||(c.profLv||{})[p]!=null);
const crGet=(it,s,c)=>s&&s.k===4&&(bindOf(it)!=='p'||!c||myProf(c,craftProf(s)));
const crOnlyNo=(it,c)=>c&&it.src.length>0&&it.src.every(i=>SRC[i]&&SRC[i].k===4)&&!it.src.some(i=>crGet(it,SRC[i],c));
function srcOk(it,mode,c){if(c&&questDoneOnly(it,c))return false;if(lvUnknown(it))return false;
if(mode==='all')return !crOnlyNo(it,c);
if(mode==='q'||mode==='dg'){const S=c?srcLeft(it,c):it.src.map(i=>SRC[i]).filter(Boolean);return S.some(s=>srcCat(s)===mode)}
const k=srcKind(it,c);if(k==='sure'||(mode==='rd'&&k==='raid'))return true;
return mode==='cr'&&it.src.some(i=>crGet(it,SRC[i],c))}
function guideHas(c,id,L){const G=(typeof D_GUIDE!=='undefined'&&D_GUIDE[c.cls+'/'+c.spec])||null;if(!G)return false;L=L||c.lv;return (L<=27&&(G['20']||[]).includes(id))||(L>=22&&L<=40&&(G['30']||[]).includes(id))}
const WSK0={rogue:[15,16],priest:[4,19],mage:[10,19],warlock:[15,19],druid:[4,10],paladin:[4,5],shaman:[4,10]};
const WTR={0:'불리위프 스톤헤드 (아이언포지)',1:'불리위프 스톤헤드 (아이언포지)',4:'불리위프 스톤헤드 (아이언포지)',5:'불리위프 스톤헤드 (아이언포지)',3:'불리위프 스톤헤드 (아이언포지)',13:'불리위프 스톤헤드 (아이언포지) · 일예니아 문파이어 (다르나서스)',
7:'우 핑 (스톰윈드)',8:'우 핑 (스톰윈드)',6:'우 핑 (스톰윈드)',10:'우 핑 (스톰윈드) · 일예니아 문파이어 (다르나서스)',15:'우 핑 (스톰윈드) · 빅시 와블봉크 (아이언포지) · 일예니아 문파이어 (다르나서스)',18:'우 핑 (스톰윈드) · 빅시 와블봉크 (아이언포지)',2:'일예니아 문파이어 (다르나서스)',16:'빅시 와블봉크 (아이언포지)'};
const wskNeed=(it,c)=>{const [a,b]=(it.cs||'').split('.').map(Number);if(a!==2||!WTR[b])return null;
if(c.wsk&&Object.keys(c.wsk).length){const k=c.wsk[b];if(k)return k[1]&&k[0]<k[1]*.7?{ko:CS_KO[it.cs]||'무기',at:WTR[b],low:k}:null;return {ko:CS_KO[it.cs]||'무기',at:WTR[b]}}
if(!WSK0[c.cls]||WSK0[c.cls].includes(b))return null;return {ko:CS_KO[it.cs]||'무기',at:WTR[b],guess:1}};
const skTag=(it,c)=>{const n=wskNeed(it,c);if(!n)return '';if(n.low)return ' <span class="lkt sk" title="숙련도 '+n.low[0]+'/'+n.low[1]+'">🎓 '+esc(n.ko)+' 숙련 '+n.low[0]+'/'+n.low[1]+'</span>';return ' <span class="lkt sk" title="'+esc(n.ko)+' 숙련은 '+esc(n.at)+'에게 배워요">🎓 '+esc(n.ko)+' 숙련 필요</span>'};
const guideTag=(it,c)=>wclTag(it,c)+(guideHas(c,it.id)?' <span class="lkt gd" title="Wowhead WoW Forever 직업 가이드 추천">📘 공략 추천</span>':'');
const WSL={he:'head',ne:'neck',sh:'shoulder',ba:'back',ch:'chest',wr:'wrist',ha:'hands',wa:'waist',le:'legs',fe:'feet',fi:'ring',tr:'trink',ra:'ranged',mh:'main','2h':'main','1h':'main',oh:'off',ho:'off'};
function wclPc(it,c){if(!it||(c.lv||1)<55)return 0;wclLoad();const W=wclOf(c.cls,c.spec);if(!W)return 0;let v=0;for(const k of it.sl==='1h'?['main','off']:[WSL[it.sl]]){const x=(W.g[k]||[]).find(y=>y[0]===it.id);if(x&&x[1]>v)v=x[1]}return v}
let SIM=null,SIM_LD=false;
function simLoad(force){if(SIM||SIM_LD||!D_VER.sim||D_VER.sim==='0'||!dTry('sim',force))return;SIM_LD=true;dGet('data/sim.json?v='+D_VER.sim,'json').then(j=>{SIM=j&&j.s?j:{s:{},x:{}};SIM_LD=false;delete DERR.sim;if(me())rerender(true)}).catch(()=>{SIM_LD=false;DERR.sim=Date.now()})}
const simOf=(cls,sp)=>(SIM&&SIM.s[cls+'/'+sp])||null;
function simHas(it,c){if(!it||(c.lv||1)<55)return '';simLoad();const L=simOf(c.cls,c.spec);if(!L)return '';let r='';for(const x of L)if(x.e.some(y=>y[1]===it.id)){if(x.k==='pre')return 'pre';r='raid'}return r}
const simTag=(it,c)=>{const k=simHas(it,c);return k?' <i class="enwhy ensim" title="wowsims 포에버가 이 특성에 넣어 둔 한 벌에 든 템">심스 추천</i>':''};
const wclTag=(it,c)=>{const v=wclPc(it,c);return simTag(it,c)+(v>=5?' <i class="enwhy enwwc" title="와우로그 레이드 상위권 중 낀 사람">상위권 '+v+'%</i>':'')};
function wclSlotBox(c,slot){if((c.lv||1)<55)return '';wclLoad();const W=wclOf(c.cls,c.spec);const L=W&&W.g[wclSl(slot)];if(!L||offLocked(c,slot))return '';const w=wOf(c),cur=eqIt(c,slot);const b0=it=>slot==='main'&&it.sl==='2h'?sc(cur,'main',w,c)+sc(eqIt(c,'off'),'off',w,c):sc(cur,slot,w,c);
const R=L.map(([id,pc])=>({it:IT.get(id),pc})).filter(x=>x.it&&usable(x.it,c)&&(SLOTS.find(z=>z[0]===slot)||[0,0,[]])[2].includes(x.it.sl)).slice(0,5);if(!R.length)return '';
return '<div class="card wsb"><h3>레이드 상위권이 낀 것 <small>상위 '+W.n+'명 · '+wclAt()+'</small></h3>'+R.map(({it,pc})=>{const on=cur&&cur.id===it.id;const g=on?0:sc(it,slot,w,c)-b0(it);return '<button class="wsr" data-a="cmpq" data-k="'+slot+':'+it.id+'">'+itIcon(it)+'<span class="m"><b>'+itName(it)+'</b><small><u style="width:'+Math.max(4,pc)+'%"></u></small></span><span class="p">'+pc+'%</span><span class="g '+(on?'':g>.05?'up':'dn')+'">'+(on?'착용 중':(g>=0?'+':'−')+gNum(Math.abs(g)))+'</span></button>'}).join('')+'</div>'}
const clothNo=(c,it)=>it.cs==='4.1'&&it.sl!=='ba'&&(['warrior','rogue','hunter'].includes(c.cls)||/근접 딜|탱커/.test(ROLE[c.cls+'/'+c.spec]||''))&&!['priest','mage','warlock'].includes(c.cls);
function obOf(it,m){if(!it._sv||m==='all')return it.ob;if(!it.obm){const M={};for(const [s,v] of it._sv)for(const k of ['q','dg','ok','rd','cr']){const hit=k==='ok'?srcSure(s)&&!s.raid&&!s.pvp&&!s.ev:k==='rd'?srcSure(s)&&!s.pvp&&!s.ev:k==='cr'?(srcSure(s)&&!s.raid&&!s.pvp&&!s.ev)||s.k===4:srcCat(s)===k;if(hit)M[k]=Math.min(M[k]??99,k!=='q'&&it._rw!=null?Math.min(v,it._rw):v)}
it.obm={};for(const k in M)it.obm[k]=Math.max(it.ob,M[k])}return it.obm[m]||it.ob}
let _SLI=null;function slotItems(c,slot){if(!_SLI||_SLI.n!==ITEMS.length)_SLI={n:ITEMS.length,M:{}};const k=c.cls+'|'+slot;let a=_SLI.M[k];if(!a){const S=SLOTS.find(x=>x[0]===slot);a=_SLI.M[k]=S?ITEMS.filter(it=>S[2].includes(it.sl)&&usable(it,c,60)):[]}return a}
function cands(c,slot,maxLv,mode){const w=wOf(c);return slotItems(c,slot).filter(it=>obOf(it,mode)<=maxLv&&usable(it,c)&&fits(it,slot,c,maxLv)&&!clothNo(c,it)&&(srcOk(it,mode,c)||ownedOf(c,it.id))&&it.ph!=='x').map(it=>({it,s:sc(it,slot,w,c),g:guideHas(c,it.id,maxLv)})).filter(x=>x.s>0).sort((a,b)=>(b.s*(b.g?1.04:1))-(a.s*(a.g?1.04:1)))}
function p1Out(c){const eqQ=new Set(SLOTS.map(([s])=>eqIt(c,s)).filter(Boolean).map(pickOneQ).filter(Boolean));const rp=c.rwPick||{};const hasRp=Object.keys(rp).length>0;
return it=>{if(!eqQ.size&&!hasRp)return false;const q=pickOneQ(it);return !!q&&(eqQ.has(q)||(rp[q]&&rp[q]!==it.id&&rwChoices(q).includes(rp[q])))}}
const uqOf=id=>typeof D_UNIQ!=='undefined'&&D_UNIQ[id]||null;
function uqClash(c,id,slot){const g=uqOf(id);if(!g)return false;return Object.keys(c.eq||{}).some(s=>s!==slot&&c.eq[s]&&uqOf(c.eq[s])===g)}
function upgrades(c,L,mode,minLv,ex){const out=[];const w=wOf(c);const ng=new Set(c.nogo||[]);if(ex)ex.forEach(i=>ng.add(i));
const s0=eqScore(c);const net=(slot,it)=>{const e=c.eq||(c.eq={});const sv=Object.assign({},e);e[slot]=it.id;if(slot==='main'&&it.sl==='2h')delete e.off;const v=eqScore(c)-s0;for(const k of Object.keys(e))delete e[k];Object.assign(e,sv);return v};
const p1No=p1Out(c);
for(const [slot] of SLOTS){if(slot==='ring2'||slot==='trink2')continue;
const pair=slot==='ring1'?['ring1','ring2']:slot==='trink1'?['trink1','trink2']:[slot];
const curS=Math.min(...pair.map(p=>sc(eqIt(c,p),p,w,c)));const tgt=pair.reduce((a,p)=>sc(eqIt(c,p),p,w,c)<=sc(eqIt(c,a),a,w,c)?p:a,pair[0]);
let base=curS;if(slot==='main')base=sc(eqIt(c,'main'),'main',w,c)+(0);
if(slot==='off'&&eqIt(c,'main')&&eqIt(c,'main').sl==='2h')continue;
const have=new Set(pair.map(p=>c.eq[p]).filter(Boolean));
const tgOf=id=>!uqClash(c,id,tgt)?tgt:(pair.find(p=>p!==tgt&&!uqClash(c,id,p))||null);
const list=cands(c,slot,L,mode).filter(x=>!have.has(x.it.id)&&tgOf(x.it.id)&&!ng.has(x.it.id)&&!p1No(x.it)&&(minLv==null||obOf(x.it,mode)>=minLv)&&!(slot==='off'&&out.some(o=>o.slot==='main'&&o.it.id===x.it.id))
&&!(slot==='off'&&x.it.id===c.eq.main&&!out.some(o=>o.slot==='main'))&&!(slot==='main'&&x.it.id===c.eq.off));
{let best=null;for(const x of list.slice(0,6)){const t=tgOf(x.it.id);const g=net(t,x.it);if(g>.01&&(!best||g>best.g+1e-9))best={x,g,t}}
if(best){const x=best.x,t=best.t;out.push({slot:t,it:x.it,g:best.g,base:slot==='main'&&x.it.sl==='2h'?sc(eqIt(c,'main'),'main',w,c)+sc(eqIt(c,'off'),'off',w,c):t===tgt?base:sc(eqIt(c,t),t,w,c),empty:!eqIt(c,t)});
const o2=pair.length>1&&!pair.some(p=>c.eq[p])?pair.find(p=>p!==t):null;
if(o2){const e=c.eq,sv=Object.assign({},e),g1=uqOf(x.it.id);let b2=null;e[t]=x.it.id;const s1=eqScore(c);
for(const y of list.filter(y=>y.it.id!==x.it.id&&(!g1||uqOf(y.it.id)!==g1)&&!uqClash(c,y.it.id,o2)).slice(0,6)){e[o2]=y.it.id;const g=eqScore(c)-s1;delete e[o2];if(g>.01&&(!b2||g>b2.g+1e-9))b2={y,g}}
for(const k of Object.keys(e))delete e[k];Object.assign(e,sv);
if(b2)out.push({slot:o2,it:b2.y.it,g:b2.g,base:sc(eqIt(c,o2),o2,w,c),empty:!eqIt(c,o2)})}}}}
const mi=out.findIndex(o=>o.slot==='main'&&o.it.sl==='2h'),oi=out.findIndex(o=>o.slot==='off');
if(mi>=0&&oi>=0){const m=out[mi],o=out[oi];const two=m.base+m.g;const offS=o.base+o.g;
const m1=cands(c,'main',L,mode).find(x=>x.it.sl!=='2h'&&x.it.id!==o.it.id&&!ng.has(x.it.id)&&!p1No(x.it)&&(minLv==null||obOf(x.it,mode)>=minLv));const curM=eqIt(c,'main');
const oneS=Math.max(m1?m1.s:0,curM&&curM.sl!=='2h'?sc(curM,'main',w,c):0);
if(two>=oneS+offS)out.splice(oi,1);
else{if(m1&&(!curM||m1.s>sc(curM,'main',w,c)+.01)){const b0=sc(curM,'main',w,c);out[mi]={slot:'main',it:m1.it,g:m1.s-b0,base:b0,empty:!curM}}else out.splice(mi,1)}}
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
function rbOf(s){if(!s||s.k!==3||!s.raid)return null;if(s._rb!==undefined)return s._rb;const m=(s.label||'').match(/^드랍 · (.+) \(([^()]+)\)$/);const RR=typeof D_METH!=='undefined'&&D_METH.raid&&D_METH.raid.r||[];const ri=m?RR.findIndex(r=>r.n===m[2]):-1;
return s._rb=ri<0?null:{b:m[1],r:RR[ri],ri,bi:(RR[ri].b||[]).findIndex(b=>b.n===m[1])}}
const rbTxt=B=>B.r.n+' '+(B.r.p?B.r.p+'인 ':'')+'레이드 · '+B.b;
const t1SrcTxt=qn=>{const m=(qn||'').match(/증표: (.*?)(?: · ([^·]+))?$/)||[];const b=m[1]&&m[1]!=='-'?m[1]:'',sl=(m[2]||'').trim();return 'T1 '+(sl?sl+' ':'')+'증표 교환 · '+(b||'증표가 아직 안 나와요')};
function srcTxt(it,n){if(!it.src.length)return '출처 정보 없음';return it.src.slice(0,n||2).map(i=>{const s=SRC[i];if(!s)return '';
if(s.k===0)return (DG[s.dg]?DG[s.dg].ko:s.dn)+(s.boss?' · '+s.boss:'');if(s.k===1&&/^T1 증표 교환/.test(s.qn||''))return t1SrcTxt(s.qn);if(s.k===1)return / · 퀘스트 보상$/.test(s.qn)?s.qn:'퀘스트 「'+s.qn+'」'+(hordeQ(srcQid(s))?' (호드)':'');if(s.k===2)return '월드 드랍 (경매장)';if(s.pvp)return (s.k===1?'퀘스트 「'+s.qn+'」':s.label.replace(/^PvP · /,'').replace(/^상인 · /,'상인 '))+' (PvP)';if(s.k===3&&rbOf(s))return rbTxt(rbOf(s));if(s.k===3)return /미공개/.test(s.label)?'몹 드랍 (어디서 나오는지 아직 몰라요)':/^드랍 · 숨은 물건: /.test(s.label)?s.label.replace('드랍 · 숨은 물건: ','숨은 물건 「')+'」에서 얻기':s.label.replace('드랍 · ','')+' 처치';if(s.k===4){ const pf=craftProf(s),bd=bindOf(it);return bd==='p'?pf+' 직접 제작':pf+' 제작 · '+(bd==='e'?'경매장에도 있어요':'경매장')}if(s.k===5)return s.label.replace('상인 · ','상인 ');return s.label}).filter((x,j,A)=>x&&A.indexOf(x)===j).join(' / ')}

const effLines=it=>{const t=it&&typeof D_EFFT!=='undefined'?D_EFFT[it.id]:'';return t?t.split('\n'):[]};

const BIND=(()=>{const m=new Map();if(typeof D_BIND==='undefined')return m;for(const k of ['p','e']){let p=0;for(const x of String(D_BIND[k]||'').split(',')){if(!x)continue;p+=parseInt(x,36);m.set(p,k)}}return m})();
const bindOf=it=>it&&BIND.get(it.id)||'';
let RCP=null,RCP_LD=false;
let TIPD=null,TIP_LD=false;
function tipLoad(force){if(TIPD||TIP_LD||!dTry('tip',force))return;TIP_LD=true;dGet('data/tip.json?v='+D_VER.tip,'json').then(j=>{TIPD=j&&j.t?j:{t:[],i:{}};TIP_LD=false;delete DERR.tip;if(me()&&(ui.sheet||ui.tab==='gear'))dRedraw()}).catch(()=>{TIP_LD=false;DERR.tip=Date.now()})}
function gameLines(it){const r=TIPD&&TIPD.i[it.id];if(!r)return null;return r.map(e=>{if(typeof e==='number')return TIPD.t[e]||'';let k=0;return (TIPD.t[e[0]]||'').replace(/#/g,()=>String(e[++k]))})}

const GSL={he:'머리',ne:'목',sh:'어깨',ba:'등',ch:'가슴',wr:'손목',ha:'손',wa:'허리',le:'다리',fe:'발',fi:'손가락',tr:'장신구','1h':'한손 장비','2h':'양손 장비',mh:'주장비',oh:'보조장비',ho:'보조장비',ra:'원거리 장비'};
const GCS={'2.0':'도끼','2.1':'도끼','2.2':'활','2.3':'총','2.4':'둔기','2.5':'둔기','2.6':'장창류','2.7':'도검','2.8':'도검','2.10':'지팡이','2.13':'장착 무기','2.15':'단검','2.16':'투척 무기','2.18':'석궁','2.19':'마법봉','4.1':'천','4.2':'가죽','4.3':'사슬','4.4':'판금','4.6':'방패','4.7':'성서','4.8':'우상','4.9':'토템'};
const GBASE=[['str','힘'],['agi','민첩성'],['sta','체력'],['int','지능'],['spi','정신력']];
const GSCH={shadow:'암흑',fire:'화염',frost:'냉기',arcane:'비전',holy:'신성'};
const gN=v=>Math.round(v).toLocaleString('en-US');
function gTipLines(it,c){const st=it.st||{};const L=[];const P=(t,k)=>L.push([t,k||'']);
const bd=bindOf(it);if(bd)P(bd==='p'?'획득 시 귀속':'착용 시 귀속');
P([it.sl==='ra'&&it.cs==='2.16'?'투척':it.sl==='ra'&&/^4\.[789]$/.test(it.cs)?'성물':GSL[it.sl]||SL_KO[it.sl]||'',it.sl==='ba'?'':GCS[it.cs]||''],'m');
if(st.dps)P('(초당 공격력 '+st.dps.toFixed(1)+')');
const ar=Math.round(st.bar||st.armor||0);
if(ar>0)P('방어도 '+gN(ar));else if(st.bare)P('방어도 약 '+gN(st.bare));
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
const GTI=n=>n?'<img class="gki" src="https://wow.zamimg.com/images/wow/icons/small/'+n+'.jpg" alt="" loading="lazy" onerror="this.style.display=\'none\'">':'';
const GT_ST={'힘':'spell_nature_strength','민첩성':'spell_holy_blessingofagility','체력':'spell_holy_wordfortitude','지능':'spell_holy_magicalsentry','정신력':'spell_holy_divinespirit',
'화염 저항력':'spell_fire_firearmor','자연 저항력':'spell_nature_resistnature','냉기 저항력':'spell_frost_frostward','암흑 저항력':'spell_shadow_antishadow','비전 저항력':'spell_nature_starfall','모든 저항력':'spell_holy_prayerofshadowprotection'};
const GT_EL={'암흑':'spell_shadow_shadowbolt','화염':'spell_fire_fireball02','냉기':'spell_frost_frostbolt02','비전':'spell_nature_starfall','신성':'spell_holy_holybolt','자연':'spell_nature_lightning'};
function gtFxOf(t){const s=t.replace(/^착용 효과: /,'');let m;
if(s!==t){
if(m=s.match(/모든 마법 주문 및 효과에 의한 치유량이 최대 ([\d,]+)만큼, 주문 공격력이 최대 ([\d,]+)만큼/))return [['spell_holy_flashheal','치유 +'+m[1]],['spell_fire_flamebolt','주문 피해 +'+m[2]]];
if(m=s.match(/^마법 주문 및 효과로 입히는 피해와 치유량이 최대 ([\d,]+)만큼 증가/))return [['spell_holy_holybolt','피해·치유 +'+m[1]]];
if(m=s.match(/^마법 주문(?:과|및) 효과에 의한 치유량이 최대 ([\d,]+)만큼 증가/))return [['spell_holy_flashheal','치유 +'+m[1]]];
if(m=s.match(/^마법 주문(?:과|및) 효과에 의한 공격력이 최대 ([\d,]+)만큼 증가/))return [['spell_fire_flamebolt','주문 피해 +'+m[1]]];
if(m=s.match(/^(암흑|화염|냉기|비전|신성|자연) 주문(?:과| 및) 효과(?:에 의한|의) 공격력이 최대 ([\d,]+)만큼 증가/))return [[GT_EL[m[1]],m[1]+' 피해 +'+m[2]]];
if(m=s.match(/^치명타 및 극대화율이 ([\d.]+)%만큼 증가/))return [['ability_criticalstrike','치명타 +'+(+m[1])+'%']];
if(m=s.match(/^(?:주문의 )?극대화율이 ([\d.]+)%만큼 증가/))return [['spell_fire_flamebolt','주문 극대화 +'+(+m[1])+'%']];
if(m=s.match(/^적중률이 ([\d.]+)%만큼 증가/))return [['ability_marksmanship','적중 +'+(+m[1])+'%']];
if(m=s.match(/^(?:근접 )?공격이 회피(?:되거나|당하거나) 무기 막기에 막힐 확률이 ([\d.]+)%만큼 감소/))return [['ability_warrior_innerrage','숙련 +'+(+m[1])+'%']];
if(m=s.match(/^(?:주문의 )?주문 적중률이 ([\d.]+)%만큼 증가/))return [['ability_marksmanship','주문 적중 +'+(+m[1])+'%']];
if(m=s.match(/^전투력이 ([\d,]+)만큼 증가/))return [['ability_warrior_battleshout','전투력 +'+m[1]]];
if(m=s.match(/^원거리 전투력이 ([\d,]+)만큼 증가/))return [['inv_weapon_bow_02','원거리 전투력 +'+m[1]]];
if(m=s.match(/^(\d+)초마다 ([\d,]+)의 마나를 회복/))return [['spell_magic_managain',m[1]+'초당 마나 +'+m[2]]];
if(m=s.match(/^(\d+)초마다 ([\d,]+)의 생명력을 회복/))return [['spell_nature_rejuvenation',m[1]+'초당 생명력 +'+m[2]]];
if(m=s.match(/^방어 숙련도가 ([\d,]+)만큼 증가/))return [['ability_warrior_defensivestance','방어 숙련 +'+m[1]]];
if(m=s.match(/^공격을 회피할 확률이 ([\d.]+)%만큼 증가/))return [['spell_nature_invisibilty','회피 +'+(+m[1])+'%']];
if(m=s.match(/^무기 막기 확률이 ([\d.]+)%만큼 증가/))return [['ability_parry','무기 막기 +'+(+m[1])+'%']];
if(m=s.match(/^방패 막기 확률이 ([\d.]+)%만큼 증가/))return [['ability_defend','방패 막기 +'+(+m[1])+'%']];
if(m=s.match(/^방패의 피해 방어량이 ([\d,]+)만큼 증가/))return [['inv_shield_06','방패 피해 방어 +'+m[1]]];
if(m=s.match(/^주문이 마법 저항력을 ([\d,]+)만큼 관통/))return [['spell_nature_starfall','주문 관통 +'+m[1]]];
}
if(m=t.match(/^방어도 \+([\d,]+)$/))return [['spell_holy_devotionaura','방어도 +'+m[1]]];
return null}
function gtCard(c,it,L,o){o=o||{};const H=[],CH=[],TL=[],FX=[],GL=[],SET=[],FT=[],Q=[];let lvSeen=0;
for(const [t,k] of L){
if(k==='m'){if(/공격력/.test(t[0]))CH.push('<span class="gkc">'+GTI('inv_sword_04')+esc(t[0])+(t[1]?' · '+esc(t[1]):'')+'</span>');else H.push([t[0],t[1]].filter(Boolean).join(' · '));continue}
if(k==='set'){SET.push(t);continue}
if(k==='q'){Q.push(t);continue}
if(k.startsWith('c#')){FT.push('<span style="color:#'+k.slice(2)+'">'+esc(t)+'</span>');continue}
let m=t.match(/^\(초당 공격력 ([\d.,]+)\)$/);if(m){CH.push('<span class="gkc">초당 공격력 <b>'+m[1]+'</b></span>');continue}
m=t.match(/^방어도 ([\d,]+)$/);if(m){CH.push('<span class="gkc">'+GTI('spell_holy_devotionaura')+'방어도 <b>'+m[1]+'</b></span>');continue}
m=t.match(/^방어도 약 ([\d,]+)/);if(m){CH.push('<span class="gkc es" title="게임 자료에 아직 없는 템이라 같은 종류·등급 템으로 어림한 값">'+GTI('spell_holy_devotionaura')+'방어도 약 <b>'+m[1]+'</b></span>');continue}
m=t.match(/^방패 막기 ([\d,]+)$/);if(m){CH.push('<span class="gkc">'+GTI('ability_defend')+'방패 막기 <b>'+m[1]+'</b></span>');continue}
m=t.match(/^최소 요구 레벨 (\d+)( \(어림\))?$/);if(m){lvSeen=1;CH.push('<span class="gkc'+(k==='bad'?' bad':'')+(m[2]?' es':'')+'">'+(m[2]?'약 ':'')+'<b>'+m[1]+'</b>레벨부터 착용</span>');continue}
m=t.match(/^(힘|민첩성|체력|지능|정신력|(?:화염|자연|냉기|암흑|비전|모든) 저항력) ([+-][\d,]+)$/);if(m){TL.push('<span class="gkt'+(m[2][0]==='-'?' neg':'')+(/저항/.test(m[1])?' rs':'')+'">'+GTI(GT_ST[m[1]])+'<i>'+esc(m[1].replace(' 저항력',' 저항'))+'</i><b>'+esc(m[2])+'</b></span>');continue}
if(k==='g'){const f=gtFxOf(t);if(f)f.forEach(([ic,s])=>FX.push('<span class="gkf">'+GTI(ic)+esc(s)+'</span>'));else GL.push(t);continue}
if(/^(획득 시|착용 시|사용 시) 귀속$|^고유|^직업: |^요구 사항: |^내구도 /.test(t)){FT.push('<span'+(k==='bad'?' class="bad"':'')+'>'+esc(t)+'</span>');continue}
if(k==='bad'){FT.push('<span class="bad">'+esc(t)+'</span>');continue}
GL.push(t)}
if(!lvSeen&&(it.nr||it.lv<=1))CH.push('<span class="gkc ok">착용 레벨 제한 없음</span>');
return '<div class="gkh">'+(o.ic&&(it.ic||it.icUrl)?'<span class="ic gkic q-'+it.q+'" style="background-image:url('+(it.icUrl||ICO(it.ic))+')"></span>':o.ic&&o.ph?'<span class="ic gkic gkph q-'+it.q+'" aria-hidden="true">'+o.ph+'</span>':'')+'<span class="gkn"><b class="tt-n q'+it.q+'">'+esc(it.nm)+'</b>'+(H.length?'<small>'+esc(H[0])+'</small>':'')+'</span></div>'
+(CH.length?'<div class="gkcs">'+CH.join('')+'</div>':'')
+(TL.length?'<div class="gkts">'+TL.join('')+'</div>':'')
+(FX.length?'<div class="gkfs">'+FX.join('')+'</div>':'')
+GL.map(t=>'<div class="tt-g gkl">'+esc(t)+'</div>').join('')
+SET.map(t=>'<div class="tt-set">🧩 '+esc(t)+'</div>').join('')
+(FT.length?'<div class="gkft">'+FT.join('<em>·</em>')+'</div>':'')
+Q.map(t=>'<div class="tt-q">'+esc(t)+'</div>').join('')}
let _P2=null;const isP2=id=>(_P2||(_P2=new Set(typeof D_P2!=='undefined'?D_P2:[]))).has(id);

const craftProf=s=>(s&&s.label||'').split(' · ')[1]||'';
const MAT_KO={craft:'제작',drop:'몹 드랍',vendor:'상인',skin:'무두질',de:'마력 추출',quest:'퀘스트',mine:'채광',herb:'약초채집',object:'채집',pickpocket:'소매치기',fish:'낚시'};
const QN='pcurel';

const rcpBrief=R=>{const w=rcpWhere(R)[0];return w?(w[0]==='상인'&&w[1]!=='호드 상인만 팔아요'?'상인 '+w[1]+(w[2]?' ('+w[2].split(' · ').pop().replace(/ [\d.]+, [\d.]+$/,'')+')':''):w[0]==='교관'?'교관':w[1]):'배우는 곳 정보 없음'};

const TIP_BASE=['str','agi','sta','int','spi'];
function itemTipHtml(c,it,slot){const st=it.st||{};const QC={p:'qp',c:'qc',u:'qu',r:'qr',e:'qe',l:'ql'}[it.q]||'qc';
const eqd=slot&&c.eq&&c.eq[slot]===it.id;const cur=slot&&!eqd?eqIt(c,slot):null;
if(!TIPD)tipLoad();const G=gameLines(it);
let h='<div class="gcard">'+gtCard(c,it,G?gTipGame(G,it,c):gTipLines(it,c),{ic:1})+'</div>'+(eqd?'<div class="tt-eq">지금 끼고 있어요</div>':'');
if(fstOf(it))h+='<div class="tt-lv">능력치는 forg 자료예요 · 게임 툴팁엔 아직 방어도만 보여요</div>';
if(it.eff){const t=effTxt(it,c);if(t)h+='<div class="tt-lv">'+esc(t)+'</div>'}
if((it.lv<=1||it.nr)&&it.ob>1)h+='<div class="tt-lv">보통 '+it.ob+'레벨쯤 얻어요</div>';
if(cur){const d=diffHtml(it,cur,c);h+='<div class="tt-cmp"><div class="tt-ch">지금 낀 것과 비교 <small>'+esc(cur.nm)+'</small></div>'+(d||'<span class="dif">달라지는 능력치 없음</span>')+'</div>'}
else if(slot&&!c.eq?.[slot])h+='<div class="tt-cmp"><div class="tt-ch">이 칸은 비어 있어요</div></div>';
if(eqd){const b=bestFor(c,slot,c.lv,ui.ifil||'ok')[0];if(b&&b.it&&b.it.id!==it.id)h+='<div class="tt-cmp"><div class="tt-ch">추천으로 바꾸면 <small>'+esc(b.it.nm)+'</small></div>'+(diffHtml(b.it,it,c)||'')+'</div>'}
h+='<div class="tt-src">얻는 곳: '+esc(srcTxt(it,3))+'</div>';
return h}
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
cur=el;if(!tip){tip=document.createElement('div');tip.className='ttip';document.body.appendChild(tip);emBox(tip)}
tip.innerHTML=html;tip.style.display='block';
const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=r.right+10,y=r.top;if(x+tw>innerWidth-8)x=r.left-tw-10;if(x<8)x=8;if(y+th>innerHeight-8)y=innerHeight-th-8;if(y<8)y=8;tip.style.left=x+'px';tip.style.top=y+'px'});
document.addEventListener('scroll',hide,true);document.addEventListener('click',hide,true)})();
function itIcon(it,cls){return it&&(it.ic||it.icUrl)?'<span class="ic '+(cls||'')+' q-'+it.q+'" data-tip="'+it.id+'" style="background-image:url('+(it.icUrl||ICO(it.ic))+')"></span>':'<span class="ic empty '+(cls||'')+'">–</span>'}
function itName(it){return '<span class="q'+it.q+'">'+esc(it.nm)+'</span>'}




function infoBtn(it){return '<button class="ib" data-a="info" data-k="'+it.id+'" aria-label="어디서 얻는지 보기">ⓘ</button>'}
const isWish=(c,id)=>((c&&c.wish)||[]).includes(id);
const wishMark=(c,id)=>isWish(c,id)?'<span class="wsh">⭐</span>':'';





const jIG=w=>{const ch=String(w||'').trim().slice(-1).charCodeAt(0);return ch>=0xAC00&&ch<=0xD7A3?((ch-0xAC00)%28?'이':'가'):'이(가)'};
const stSum=L=>{const r={};L.forEach(it=>{for(const k in it.st)r[k]=(r[k]||0)+it.st[k]});return r};
const cmpFam=s=>s?String(s).replace(/[12]$/,''):s;






function frList(c){return Object.keys(ARM).filter(k=>k!==c.arm&&armOkK(k)&&CL.includes(ARM[k].cls)&&!frHid(k))}
function frGuessL(L){const C=D_CLS[L.cls];if(!C)return null;const tl=L.tl||[];let tsp=null;
if(tl.length){const P=C.trees.map(n=>{const t=tl.find(x=>x[0]===n)||tl.find(x=>String(x[0]).startsWith(n)||n.startsWith(String(x[0])));return t?+t[1]||0:0});tsp=impSpec({cls:L.cls,spec:''},{tl:P});if(tsp&&!/^feral/.test(tsp))return tsp}
const role=L.rl||'';if(tsp)return role==='탱커'?'feral-bear':'feral-cat';
const S=C.specs.find(x=>ROLE[L.cls+'/'+x.id]===role)||C.specs.find(x=>/딜/.test(role)&&/딜/.test(ROLE[L.cls+'/'+x.id]||''))||C.specs[0];return S.id}
function frSpec(k){const A=ARM[k];const L=ARML[k];return frSpOf(k,A.cls)||(L&&L.tl?frGuessL(L):A.gear?frGuess(A):frGuessL(L||A))}
const frPinned=k=>!!(DB.frpin&&DB.frpin[k]&&DB.frpin[k].p);
const frNew=L=>!!(L&&L.at&&Date.now()-Date.parse(L.at)<3*864e5);
const rlN=x=>String(x||'').replace(/\s+/g,'').toLowerCase();
const frRealm=k=>(ARML[k]&&ARML[k].realm)||(ARM[k]&&ARM[k].realm)||'';
function frGuess(A){const C=D_CLS[A.cls];let tsp=null;if(A.tal&&A.tal.length){tsp=impSpec({cls:A.cls,spec:''},{tl:talTreePts(C,armTalM(A))});if(tsp&&!/^feral/.test(tsp))return tsp}const t={};Object.values(A.gear).forEach(g=>{const it=armItem(g);for(const k in it.st)t[k]=(t[k]||0)+it.st[k]});
const role=(t.heal||0)>=8?'치유':((t.def||0)+(t.dodge||0)+(t.parry||0)+(t.block||0))>=6?'탱커':((t.int||0)+(t.sp||0)+(t.shadow||0)+(t.fire||0)+(t.frost||0)+(t.arcane||0)+(t.nature||0))>((t.str||0)+(t.agi||0)+(t.ap||0))?'원거리 딜':'근접 딜';
if(tsp)return role==='탱커'?'feral-bear':'feral-cat';
const S=C.specs.find(x=>ROLE[A.cls+'/'+x.id]===role)||C.specs.find(x=>/딜/.test(role)&&/딜/.test(ROLE[A.cls+'/'+x.id]||''))||C.specs[0];return S.id}
function frSpOf(k,cls){const ok=x=>!!x&&!!D_CLS[cls]&&D_CLS[cls].specs.some(s=>s.id===x);const d=(DB.frsp||{})[k];if(d&&ok(d.s))return d.s;const c=me();if(c&&c.frsp&&ok(c.frsp[k]))return c.frsp[k];const o=DB.list.find(x=>x&&x.frsp&&ok(x.frsp[k]));return o?o.frsp[k]:null}
function frChar(k){ const A=ARMF[k]&&ARMF[k].gear?ARMF[k]:ARM[k];const spec=frSpec(k);const eq={},eqv={};Object.values(A.gear||{}).forEach(g=>{const s=ARM_SLOT[g.slot];if(s){const base=IT.get(g.id);armItem(g);eq[s]=g.id;if(base){const gs=armSt(g);if(varDiff(base,g.nm,gs))eqv[s]={id:g.id,nm:g.nm,st:gs}}}});
return {cls:A.cls,spec,lv:A.level||1,race:(A.race||A.raceName)?armRace(A.race||A.raceName):A.race,eq,eqv,gmode:'heal',name:A.name,key:k}}
function eqScore(c){const w=wOf(c);const eq={};SLOTS.forEach(([sl])=>{const it=eqIt(c,sl);if(it&&!offLocked(c,sl))eq[sl]=it.id});return SLOTS.reduce((a,[sl])=>a+(offLocked(c,sl)?0:sc(eqIt(c,sl),sl,w)),0)+setScoreEq(eq,w)+hitFix(c,w)}
function hitFix(c,w){const h=hitInfo(c),f=rateF(c.lv||60);
let I=0,Ia=0,X=0,Xa=0;SLOTS.forEach(([sl])=>{const it=eqIt(c,sl);if(!it)return;const on=!offLocked(c,sl),v=(it.st.hit||0)+(c.cls==='hunter'?it.st.rhit||0:0),e=it.st.exp||0;Ia+=v;Xa+=e;if(on){I+=v;X+=e}});
{const [sh,se]=setHE(c.eq||{});I+=sh;Ia+=sh;X+=se;Xa+=se}
const fh=hitF(h,c),fe=h.phys?capF(h.exp,h.ecap):1;
const seg=(val,cur,fac,br,unit,I,Ia)=>{if(!(I>0)||!(val>0)||!(unit>0))return 0;const B=cur-Ia*f;return val/unit*capInt(fac,br,B,B+I*f)/f-val*I};
return (fh===1&&h.hit<h.cap-1?0:seg((w.hit||0)+(w.shit||0),h.hit,p=>hitF(Object.assign({},h,{hit:p}),c),hitBr(h,c),fh,I,Ia))+(!h.phys||h.exp<h.ecap-1?0:seg(w.exp||0,h.exp,p=>capF(p,h.ecap),[h.ecap-1,h.ecap],fe,X,Xa))}
function frScore(fc){return eqScore(fc)}
let ENCH=null,ENCH_LD=false;
let WCL=null,WCL_LD=false;
function wclLoad(force){if(WCL||WCL_LD||!D_VER.wcl||D_VER.wcl==='0'||!dTry('wcl',force))return;WCL_LD=true;dGet('data/wcl.json?v='+D_VER.wcl,'json').then(j=>{WCL=j&&j.s?j:{s:{}};for(const W of Object.values(WCL.s)){const K=W.kr&&W.kr.t&&W.kr.t.top[0];if(K&&!W.t.top.some(x=>x[2]))W.t.top.push([K[0],K[1],'kr'])}WCL_LD=false;delete DERR.wcl;if(me())rerender(true)}).catch(()=>{WCL_LD=false;DERR.wcl=Date.now()})}
const WCSP={'shadow-magic':'shadow','elemental-combat':'elemental'};const wclOf=(cls,sp)=>(WCL&&WCL.s[cls+'/'+(WCSP[sp]||sp)])||null;
const wclAt=()=>{const m=String((WCL&&WCL.at)||'').split('-');return m[2]?(+m[1])+'/'+(+m[2]):''};
const wclSrc=()=>'<a href="https://www.warcraftlogs.com" target="_blank" rel="noopener">Warcraft Logs</a> 공개 순위 · '+esc(((WCL&&WCL.boss)||[]).join('·'))+' · '+wclAt()+' 기준';
const wclSl=s=>/^ring/.test(s)?'ring':/^trink/.test(s)?'trink':s;
const wclIt=(c,slot,id)=>{const W=wclOf(c.cls,c.spec);const L=W&&W.g[wclSl(slot)];const x=L&&L.find(y=>y[0]===id);return x?x[1]:0};


const EN_TAB=[['rec','⭐','추천'],['src','📍','얻는 곳'],['how','🛠️','하는 법']];
const EN_ORG={de:'추출',herb:'약초',mine:'채광',drop:'몹',vendor:'상인',craft:'제작',object:'상자',skin:'무두질',quest:'퀘스트'};
const enIsEn=c=>(c.profs||[]).includes('마법부여')||(c.profLv||{})['마법부여']!=null;
const enOk=e=>e.c!=null||(e.rc||[]).some(r=>!r.x);
const enOld=e=>e.c==null&&(e.rc||[]).length>0&&e.rc.every(r=>r.x);


const enProc=c=>/근접 딜|탱커/.test(ROLE[c.cls+'/'+c.spec]||'')&&c.cls!=='hunter'&&!/^feral/.test(c.spec||'');
const enBy=i=>(ENCH.by||(ENCH.by=Object.fromEntries(ENCH.e.map(e=>[e.i,e]))))[i];
const enKit=k=>(ENCH.mk||[])[+String(k).slice(1)]||['','',''];

const enMSl=S=>S.k==='main'?'w':S.k==='off'?(S.g[0]==='sd'?'sd':S.g[0]==='oh'?'oh':'ow'):S.g[0];

function enWcl(c,S){wclLoad();const W=wclOf(c.cls,c.spec);const L=W&&W.e[S.k];if(!L)return [];const ok=L.filter(x=>{const e=enBy(x[0]);return e&&S.g.includes(e.s)});const all=L.reduce((n,x)=>n+x[2],0),mine=ok.reduce((n,x)=>n+x[2],0);const f=S.wp&&mine>0&&all>mine?Math.min(all,100)/mine:1;return ok.map(x=>[x[0],Math.min(100,Math.round(x[2]*f))])}


const enWkit=(c,k,min)=>{const W=wclOf(c.cls,c.spec);const D=WCL&&WCL.k||{};return ((W&&W.e[k])||[]).filter(x=>x[1]&&x[2]>=(min||10)&&D[x[1]]).sort((a,b)=>b[2]-a[2]).map(x=>({id:x[1],pc:x[2],n:D[x[1]][0],ic:D[x[1]][1],st:D[x[1]][2],tx:D[x[1]][3]}))};
const enKRow=(c,S,x,top)=>{const e={st:Object.keys(x.st||{}).length?x.st:null};const v=e.st?enSc(c,e,wOf(c),S):0;const fx=[x.tx,e.st?enFx(e):''].filter(Boolean).join(' · ');
return '<button class="enrow enkw'+(top?' on':'')+'" data-a="pfah" data-k="'+x.id+'"><span class="pic sm" style="background-image:url('+ICO(x.ic)+')"></span><span class="m"><b>'+esc(x.n)+'</b><small><i class="enwhy enwwc">상위권 '+x.pc+'%</i>'+esc(fx)+'</small></span><span class="r">'+(v>.05?'<b class="gp">+'+gNum(v)+'</b><small>점</small>':'<b class="enp">시세 ›</b>')+'</span>'+(top?'<i class="enbd">⭐ 추천</i>':'')+'</button>'};
const enIc=e=>'<span class="enic'+(e.x&&e.x[0]==='p'?' p':'')+'"></span>';
const enTag=e=>(e.w===1?'<i class="entg new">포에버 새 마부</i>':'');
const enHorde=c=>HORDE_RC.test(c.race||'');





const enWhy=x=>x.m===4?'<i class="enwhy enwwc">상위권 '+x.pc+'%</i>'+(x.mt?'<i class="enwhy enwmt">📘 메소드도 추천</i>':''):x.m===1?'<i class="enwhy enwmt">📘 메소드 추천</i>':x.m===2?'<i class="enwhy enwmt">📘 메소드 대안</i>':x.m===3?'<i class="enwhy enwmt">📘 '+esc(x.lb)+'</i>':x.m===0?'<i class="enwhy">📊 점수 기준'+(x.nu?' · 상위권은 거의 안 써요':'')+'</i>':x.p?'<i class="enwhy">⚔️ 근접 무기 기본</i>':'';

const enEun=w=>{const k=String(w||'').trim().slice(-1).charCodeAt(0)-0xAC00;return k<0||k>=11172?'은(는)':k%28?'은':'는'};
const enOldWhere=e=>[...new Set((e.rc||[]).flatMap(r=>(r.d||[]).map(d=>d[0])).filter(Boolean))].join('·')||'포에버에 없는 레이드';



function frBase(c,all,skip){if(all.length<=FR_BAR)return all.slice();if(all.length<=FR_CLS)skip='cl';const q=rlN(ui.frq);const sv=ui.frsv||'';const f=ui.frf||'';return all.filter(k=>{const A=ARM[k];
if(q&&!rlN(A.name).includes(q)&&!k.includes(q))return false;if(sv&&rlN(frRealm(k))!==rlN(sv))return false;
if(f==='pin'&&!frPinned(k))return false;if(f==='new'&&!frNew(ARML[k]||A))return false;
if(skip!=='cl'&&ui.frcl&&A.cls!==ui.frcl)return false;
if(skip!=='cl'&&skip!=='ro'&&ui.frro){const sp=frSpec(k);if(ui.frcl?sp!==ui.frro:(ROLE[A.cls+'/'+sp]||'')!==ui.frro)return false}
return true})}
const frFiltOn=()=>!!(ui.frq||ui.frsv||ui.frf||ui.frcl||ui.frro);
const FR_BAR=6,FR_CLS=8;

function frChips(c,all){let h='';const B=frBase(c,all,'cl');const nPin=all.filter(frPinned).length,nNew=all.filter(k=>frNew(ARML[k]||ARM[k])).length;
h+='<div class="chips frchips"><button class="chip'+(!ui.frf?' on':'')+'" data-a="frf" data-k="">전체 <span class="n">'+all.length+'</span></button><button class="chip'+(ui.frf==='pin'?' on':'')+'" data-a="frf" data-k="pin">⭐ 즐겨찾기 <span class="n">'+nPin+'</span></button>'+(nNew?'<button class="chip'+(ui.frf==='new'?' on':'')+'" data-a="frf" data-k="new">🆕 새로 온 <span class="n">'+nNew+'</span></button>':'')+'</div>';
if(all.length<=FR_CLS)return h;
const CN={};B.forEach(k=>{const x=ARM[k].cls;CN[x]=(CN[x]||0)+1});
h+='<div class="frcls">'+CL.filter(x=>CN[x]||ui.frcl===x).map(x=>'<button class="frcl'+(ui.frcl===x?' on':'')+'" data-a="frcl" data-k="'+x+'" title="'+CINFO[x][0]+'">'+clsIcon(x)+'<small>'+(CN[x]||0)+'</small></button>').join('')+'</div>';
const B2=frBase(c,all,'ro');
if(ui.frcl){const C=D_CLS[ui.frcl];const SN={};B2.forEach(k=>{const sp=frSpec(k);SN[sp]=(SN[sp]||0)+1});
h+='<div class="chips frchips">'+C.specs.map(x=>'<button class="chip'+(ui.frro===x.id?' on':'')+'" data-a="frro" data-k="'+x.id+'">'+(RLEMO[ROLE[ui.frcl+'/'+x.id]]||'')+esc(x.name)+' <span class="n">'+(SN[x.id]||0)+'</span></button>').join('')+'</div>'}
else{const RN={};B2.forEach(k=>{const r=ROLE[ARM[k].cls+'/'+frSpec(k)]||'';RN[r]=(RN[r]||0)+1});
h+='<div class="chips frchips">'+['탱커','치유','근접 딜','원거리 딜'].map(r=>'<button class="chip'+(ui.frro===r?' on':'')+'" data-a="frro" data-k="'+r+'">'+(RLEMO[r]||'')+r+' <span class="n">'+(RN[r]||0)+'</span></button>').join('')+'</div>'}
return h}
function frSort(c,K){const so=ui.frso||'rec';const mine=rlN(ahRealm(c));const T=k=>Date.parse((ARML[k]||ARM[k]).upd||'')||0;const at=k=>Date.parse((ARML[k]||ARM[k]).at||'')||0;const lv=k=>+ARM[k].level||0;
return K.slice().sort((a,b)=>(frPinned(b)-frPinned(a))||(so==='rec'?((rlN(frRealm(b))===mine)-(rlN(frRealm(a))===mine))||(T(b)-T(a)):so==='upd'?T(b)-T(a):so==='lv'?(lv(b)-lv(a))||(T(b)-T(a)):so==='new'?at(b)-at(a):String(ARM[a].name||'').localeCompare(String(ARM[b].name||''),'ko')))}
function frListHtml(c){const all=frList(c);const K=frSort(c,frBase(c,all));const n=Math.max(12,ui.frn||12);const pg=K.slice(0,n);
let h='<p class="note frcnt">'+(K.length===all.length?'친구 '+all.length+'명':'친구 '+all.length+'명 중 <b>'+K.length+'명</b>')+' · 점수는 각자 직업·전문화 기준이라 같은 직업·전문화끼리 견줘야 정확해요 · 전투정보실은 로그아웃할 때 바뀌어요</p>';
if(!K.length)return h+'<div class="card"><p class="note">조건에 맞는 친구가 없어요 '+(frFiltOn()?'<button class="btn ghost sm" data-a="frclr">거르기 풀기</button>':'')+'</p></div>';
h+=pg.map(k=>frCard(c,k)).join('');
if(K.length>n)h+='<button class="btn ghost full frpg" data-a="frpg">'+(K.length-n)+'명 더 보기</button>';
armFullSoon(pg.filter(k=>!armHasFull(k)));frBadgeSoon();
return h}
const FRM=new Map();const frMKey=k=>k+'|'+((ARMF[k]||{})._t||'')+'|'+frSpec(k)+'|'+SETV ;
function frMemo(k,needU){const key=frMKey(k);let m=FRM.get(key);if(!m){const fc=frChar(k);m={fc,tot:frScore(fc),U:null};if(FRM.size>400)FRM.clear();FRM.set(key,m)}if(needU&&!m.U)m.U=upgrades(m.fc,m.fc.lv,'ok');return m}
const frBadge=U=>U.length?'<span class="tbg" title="바꾸면 좋은 칸">'+U.length+'</span>':'<span class="tok">✓</span>';
let FRB_T=0;function frBadgeSoon(){clearTimeout(FRB_T);FRB_T=setTimeout(function step(){const e=[...document.querySelectorAll('.frbq[data-frb]')][0];if(!e)return;const k=e.dataset.frb;if(!armHasFull(k)){e.removeAttribute('data-frb');FRB_T=setTimeout(step,0);return}
const M=frMemo(k,true);document.querySelectorAll('.frbq[data-frb]').forEach(x=>{if(x.dataset.frb===k)x.outerHTML=frBadge(M.U)});FRB_T=setTimeout(step,30)},60)}
function frPaint(){const c=me();if(!c)return;const box=document.getElementById('frlist');if(box)box.innerHTML=frListHtml(c);const ch=document.getElementById('frchw');if(ch)ch.innerHTML=frChips(c,frList(c));document.querySelectorAll('.armrqw').forEach(e=>{e.innerHTML=armRqIn()})}
function frCard(c,k){const A=ARM[k];const L=ARML[k]||A;const full=armHasFull(k);const op=!!ui.fropen[k];const pin=frPinned(k);
const cls=A.cls;const C=D_CLS[cls];const spec=frSpec(k);const sp=C.specs.find(x=>x.id===spec);const role=ROLE[cls+'/'+spec]||'';const rl=frRealm(k);const ago=L.upd?armAgo(L.upd):A.checked?armAgo(A.checked):'';
let fc=null,U=null,tot=0;if(full){const M=frMemo(k,op);fc=M.fc;U=M.U;tot=M.tot}
let r='<div class="card frc'+(op?' open':'')+(pin?' frpn':'')+'"><div class="frhw"><button class="frh" data-a="fro" data-k="'+esc(k)+'">'+clsIcon(cls)+'<span class="m"><b style="color:'+CINFO[cls][1]+'">'+esc(A.name||k)+(frNew(L)?' <em class="frnw">NEW</em>':'')+'</b><span>'+(A.level||'?')+' · '+esc(sp?sp.name:'')+' '+esc(CINFO[cls][0])+' '+(RLEMO[role]||'')+(rl?' · '+esc(rl):'')+(ago?' · '+ago:'')+'</span></span>'
+'<span class="frs"><b>'+(full?Math.round(tot):'…')+'</b><small>장비 점수</small></span>'+(full?(U?frBadge(U):'<span class="frbq" data-frb="'+esc(k)+'"></span>'):'')+'<span class="cv">'+(op?'⌃':'⌄')+'</span></button>'
+'<button class="frpin'+(pin?' on':'')+'" data-a="frpin" data-k="'+esc(k)+'" aria-label="'+(pin?'즐겨찾기 빼기':'즐겨찾기')+'" title="'+(pin?'즐겨찾기 빼기':'즐겨찾기 — 맨 위에 보여요')+'">'+(pin?'★':'☆')+'</button></div>';
if(op&&!full){r+='<p class="note">장비 불러오는 중…</p>';return r+'</div>'}
if(op){
const mine=Object.entries(fc.eq).map(([s,id])=>{const it=IT.get(id); if(!it||!usable(it,c)||(!it.nr&&(it.lv||1)>c.lv))return null;const b=bestSlot(it,c);return b&&b.g>.5?{it,b}:null}).filter(Boolean).sort((a,b)=>b.b.g-a.b.g);
r+='<div class="cmpsp frsp">'+C.specs.map(x=>'<button class="'+(x.id===fc.spec?'on':'')+'" data-a="frsp" data-k="'+esc(k)+'|'+x.id+'">'+(RLEMO[ROLE[fc.cls+'/'+x.id]]||'')+esc(x.name)+'</button>').join('')+'</div>';
r+='<h4>⬆️ '+esc(A.name)+'님이 바꾸면 좋은 칸 '+(U.length?U.length+'개':'')+'</h4>'+(U.length?U.slice(0,ui.frmore===k?20:4).map(x=>{const cur=eqIt(fc,x.slot);return '<div class="frr"><span class="sl">'+SLOT_KO[x.slot]+'</span><span class="m"><span class="fo">'+(cur?esc(cur.nm):'비어 있음')+' →</span><b>'+itName(x.it)+'</b><small>'+esc(srcTxt(x.it,1))+'</small></span>'+gainTag(x.g,x.base,!cur)+'</div>'}).join('')+(U.length>4&&ui.frmore!==k?'<button class="btn ghost sm" data-a="frmore" data-k="'+esc(k)+'">'+(U.length-4)+'개 더</button>':''):'<p class="note">지금 레벨에서 바꿀 게 없어요 👍</p>');
r+='<h4>🎁 내가 끼면 좋은 '+esc(A.name)+'님 템</h4>'+(mine.length?mine.slice(0,3).map(x=>'<div class="frr tap" data-a="cmpq" data-k="'+x.b.s+':'+x.it.id+'"><span class="sl">'+SLOT_KO[x.b.s]+'</span><span class="m"><b>'+itName(x.it)+'</b><small>나한테 '+(eqIt(c,x.b.s)?esc(eqIt(c,x.b.s).nm)+'보다':'빈 칸에')+'</small></span>'+gainTag(x.b.g,x.b.base,x.b.empty)+'</div>').join(''):'<p class="note">'+esc(A.name)+'님 템 중 나한테 더 좋은 건 없어요.</p>');
r+='<div class="cmpa"><button class="btn sm" data-a="frcopy" data-k="'+esc(k)+'">📋 추천 목록 복사</button>'+(admKey()?(ARMDQ.some(x=>x.k===k&&x.a==='adm')?'<span class="frst wait"><i>⏳</i>빼는 중</span>':ui.frcf==='adm|'+k?'<button class="btn sm danger on" data-a="admdel" data-k="'+esc(k)+'">정말 뺄까요?</button>':'<button class="btn sm ghost" data-a="admdel" data-k="'+esc(k)+'">🛡 명단에서 빼기</button>'):'')+'</div>'}
return r+'</div>'}


let _SETS=null;var SETV=0; function setsIdx(){if(_SETS)return _SETS;const byNm={};ITEMS.forEach(it=>{(byNm[it.nm]=byNm[it.nm]||[]).push(it)});const S=[];const of={};
const ofn={};(typeof D_SETS!=='undefined'?D_SETS:[]).forEach(([n,parts,bon,tot,al])=>{const ps=parts.map(pn=>{const a=byNm[pn]||[];return a.sort((x,y)=>y.lv-x.lv)[0]||null});
if(al)(al.r||[]).forEach((id,i)=>{ps[i]=IT.get(id)||null});
if(!ps.some(Boolean))return;const o={n,parts,ps,bon,tot,N:Math.max(tot||0,parts.length) ,pk:new Map()};S.push(o);ps.forEach(it=>{if(it)of[it.id]=o});parts.forEach(pn=>{ofn[pn]=o});
if(al){o.t1=1;ps.forEach((it,i)=>{if(it)o.pk.set(it.id,i)});for(const k in al.c||{})if(IT.has(+k)){of[k]=o;o.pk.set(+k,al.c[k])}}});
setBlk(S,of,ofn);setGame(S,of,ofn,byNm);setHid(S);setLive(S);
_SETS={S,of,ofn,byNm};return _SETS}
function setLive(S){const dead=o=>{const p=o.ps.filter(Boolean);return p.length>0&&p.every(x=>x.ph==='x')};
for(const o of S){if(!o.ps.some(x=>x&&x.ph==='x'))continue;const va=o.ps.map(()=>[]);for(const [id,i] of o.pk){const it=IT.get(+id);if(it&&it.ph!=='x'&&va[i])va[i].push(it)}
if(!va.some(a=>a.length))continue;o.va=va;va.forEach((A,i)=>{if(A.length){o.ps[i]=A[0];o.parts[i]=A[0].nm}})}
for(let j=S.length-1;j>=0;j--)if(dead(S[j])&&S.some(o=>o!==S[j]&&o.n===S[j].n&&!dead(o)))S.splice(j,1)}
function setsFor(c){const X=setsIdx();if(!c||!c.cls)return X;const k=[c.cls,c.spec,c.gmode,c.tmode,SETV].join('/');if(X.vk===k)return X;X.vk=k;const w=wOf(c);
for(const o of X.S)if(o.va)o.va.forEach((A,i)=>{if(A.length<2||!usable(A[0],Object.assign({},c,{lv:60})))return;let b=null,bv=-1e9;for(const it of A){const v=sc(it,slOf2(it),w,c);if(v>bv){bv=v;b=it}}if(b){o.ps[i]=b;o.parts[i]=b.nm}});
return X}
const SET_HID={2098:'sp',2099:'ap',2100:'sp',2101:'ap',2102:'ap',2105:'sp',2106:'ap',2110:'ap',2111:'sp',2114:'sp',2115:'ap'};
const SET_HID_NM={'마나섬광 예복':2098,'섬뜩하게 꿰맨 방어구':2099,'악마심장 의복':2100,'야생추적자 방어구':2101,'영광의 전투장비':2102,'신념의 의복':2105,'정의의 전투장비':2106,'영혼소환사의 분노':2110,'영혼소환사의 폭풍':2111,'숲지기의 일식':2114,'숲지기의 야성':2115};
function setHid(S){for(const o of S){const id=o.gid&&SET_HID[o.gid]?o.gid:o.t1?SET_HID_NM[o.n]:0;const k=id&&SET_HID[id];if(!k)continue;
const add=k==='ap'?[4,'전투력 +24 (게임 툴팁엔 안 보이고 Wowhead·wowsims엔 있는 효과)',{ap:24}]:[4,'모든 주문 및 효과에 의한 피해와 치유량이 최대 14만큼 증가합니다. (게임 툴팁엔 안 보이고 Wowhead·wowsims엔 있는 효과)',{sp:14,heal:14}];
if(o.bon.some(b=>b[0]===4&&b[2]&&(k==='ap'?b[2].ap:b[2].sp&&b[2].heal)))continue;o.bon=o.bon.concat([add]).sort((a,b)=>a[0]-b[0])}}
function setBlk(S,of,ofn){const pre=o=>{let p=o.parts[0]||'';for(const pn of o.parts)while(p&&!pn.startsWith(p))p=p.slice(0,-1);const k=p.lastIndexOf(' ');return k>=2?p.slice(0,k+1):''};
const A=new Map();for(const a of ITEMS){const o=a.id>=200000&&ofn[a.nm];if(o){if(!A.has(o))A.set(o,[]);A.get(o).push(a)}}
const done=new Set();for(const [o,L] of A){const P=pre(o);if(!P||/^최고급/.test(P))continue; const slOf=o.parts.map((pn,i)=>(o.ps[i]||{}).sl||'');
for(const a of L){if(done.has(a.id))continue;const blk=[a],sls=new Set([a.sl]);
for(const d of [-1,1]){let gap=0;for(let id=a.id+d;Math.abs(id-a.id)<=12;id+=d){const x=IT.get(id);if(!x){if(++gap>2)break;continue}gap=0;
if(!x.nm.startsWith(P)||x.cs!==a.cs)break;const xo=ofn[x.nm];if(xo&&xo!==o)break;if(sls.has(x.sl))break;sls.add(x.sl);blk.push(x)}}
blk.forEach(x=>done.add(x.id));const got=new Set(blk.filter(x=>ofn[x.nm]===o).map(x=>o.parts.indexOf(x.nm)));
for(const x of blk){if(ofn[x.nm]===o)continue;const k=slOf.findIndex((s,i)=>s&&s===x.sl&&!got.has(i));if(k<0)continue;got.add(k);of[x.id]=o;o.pk.set(x.id,k)}}}}
function setGame(S,of,ofn,byNm){const G={};
if(typeof GSETS!=='undefined'&&GSETS&&GSETS.s){const xs=new Set(Object.entries(GSETS.x||{}).filter(([id])=>IT.has(+id)).map(([,sid])=>String(sid)));for(const [k,v] of Object.entries(GSETS.s)){const it=(v[1]||[]).map(x=>[+x[0],x[1]||'']).filter(x=>x[0]);if(it.some(x=>IT.has(x[0]))||xs.has(k))G[k]={n:v[0],it,fx:v[2]||[],api:1,xt:[]}}}
if(typeof ARM!=='undefined'&&ARM){ const L=armSetsAll();
for(const [k,gs] of Object.entries(L)){let b=G[k];if(!b){const g=gs[0];b=G[k]={n:g.n,it:g.it.map(x=>[+x[0],x[1]||'']).filter(x=>x[0]),fx:g.fx||[],xt:[]}}
for(const g of gs)for(const x of g.it){const id=+x[0];if(id&&!b.it.some(y=>y[0]===id)&&!b.xt.some(y=>y[0]===id))b.xt.push([id,x[1]||''])}}}
if(typeof D_SETX!=='undefined')for(const k in D_SETX){const b=G[k];if(b)for(const id of D_SETX[k])if(IT.has(id)&&!b.it.some(y=>y[0]===id)&&!b.xt.some(y=>y[0]===id))b.xt.push([id,''])}
if(G[1667]&&!G[1667].fx.some(f=>+f[0]===6&&/전투력/.test(f[1])))G[1667].fx=G[1667].fx.concat([[6,'세트 효과: 전투력 +40']]);
if(!Object.keys(G).length)return;const T=new Map();S.forEach(o=>o.bon.forEach(b=>{if(b[2]&&Object.keys(b[2]).length)T.set(setTx(b[1]),b[2])}));
const lw=n=>String(n||'').trim().split(/\s+/).pop();
const slotIx=(o,it)=>{let i=o.ps.findIndex(p=>p&&p.sl&&p.sl===it.sl);if(i<0)i=o.parts.findIndex((pn,j)=>!o.ps[j]&&lw(pn)===lw(it.nm));return i};
const gone=[],GS=[];
for(const [k,g] of Object.entries(G)){const parts=g.it.map(x=>x[1]||('#'+x[0]));const ps=g.it.map(x=>IT.get(x[0])||(g.api?null:(byNm[x[1]]||[])[0])||null);
const bon=(g.fx||[]).map(([n,t])=>{const tx=setTx(t);const m=String(t).match(/^\((\d+)\)/);return [+n||(m?+m[1]:0),tx,T.get(tx)||setStJs(tx)]}).filter(b=>b[0]>0).sort((a,b)=>a[0]-b[0]);
const o={n:g.n||parts[0],parts,ps,bon,tot:parts.length,N:parts.length,pk:new Map(),g:1,gid:+k};
for(let j=S.length-1;j>=0;j--)if(!S[j].g&&S[j].n===o.n&&!(S[j].t1&&!S[j].ps.some(p=>p&&g.it.some(x=>x[0]===p.id))) ){gone.push(S[j]);S.splice(j,1)}
S.push(o);GS.push(o);g.it.forEach((x,i)=>{of[x[0]]=o;o.pk.set(x[0],i)});
for(const [id] of g.xt){const it=IT.get(id);if(!it||of[id]===o)continue;let i=slotIx(o,it);if(i<0){ if(typeof D_SETX==='undefined'||!(D_SETX[k]||[]).includes(id))continue;i=o.parts.push(it.nm)-1;o.ps.push(it);o.tot=o.N=o.parts.length}of[id]=o;o.pk.set(id,i)}}
if(gone.length){const D=new Set(gone);for(const pn in ofn)if(D.has(ofn[pn]))delete ofn[pn];
for(const id in of){const d=of[id];if(!D.has(d))continue;delete of[id];const it=IT.get(+id);if(!it)continue;
const C=GS.filter(o=>o.n===d.n);let best=null,bd=1e9;for(const o of C){const dd=Math.min(...[...o.pk.keys()].map(x=>Math.abs(x-it.id)));if(dd<bd){bd=dd;best=o}}
if(best){const i=slotIx(best,it);if(i>=0){of[id]=best;best.pk.set(it.id,i)}}}}
GS.slice().sort((a,b)=>b.gid-a.gid).forEach(o=>o.parts.forEach(pn=>{if(pn&&!ofn[pn])ofn[pn]=o}));
if(typeof GSETS!=='undefined'&&GSETS){const byG=new Map(GS.map(o=>[o.gid,o]));
for(const [id,sid] of Object.entries(GSETS.x||{})){const it=IT.get(+id),o=byG.get(+sid);if(!it||!o||of[id]===o)continue;const i=slotIx(o,it);if(i>=0){of[id]=o;o.pk.set(it.id,i)}}
const armIn=new Set();for(const gs of Object.values(typeof ARM!=='undefined'&&ARM?armSetsAll():{}))for(const g of gs)(g.it||[]).forEach(x=>armIn.add(+x[0]));
for(const a of Object.values(typeof D_SETX!=='undefined'?D_SETX:{}))a.forEach(id=>armIn.add(id));
for(const id of GSETS.no||[])if(!armIn.has(+id))of[id]=null }}
const setTx=t=>String(t||'').replace(/^\(\d+\)\s*/,'').replace(/^세트(?:\s*효과)?\s*:\s*/,'').replace(/-(\d+(?:\.\d+)?)\s*(초|분|%)만큼 감소/g,(m,n,u)=>(+n)+u+' 감소').replace(/(\d+)\.0(초|분)/g,'$1$2').trim();
function setStJs(t){t=String(t||'');const st={};if(/확률로|초 동안|적중 시|공격 시|시전 시|사용 시|발동|활성화|동안|에 대한 |\S+ 주문의 /.test(t))return st;let m;
const PR={'힘':'str','민첩성':'agi','민첩':'agi','체력':'sta','지능':'int','정신력':'spi'};
if((m=t.match(/^(힘|민첩성|민첩|체력|지능|정신력)(?:이|가) (\d+)만큼 증가/)||t.match(/^(힘|민첩성|민첩|체력|지능|정신력) \+(\d+)$/)))st[PR[m[1]]]=+m[2];
else if((m=t.match(/^\+(\d+) (힘|민첩성|민첩|체력|지능|정신력)$/)))st[PR[m[2]]]=+m[1];
if((m=t.match(/^모든 능력치(?:가|이) (\d+)만큼 증가/)))['str','agi','sta','int','spi'].forEach(k=>{st[k]=+m[1]});
if((m=t.match(/^방어(?:가|이) (\d+)만큼 증가/)))st.def=+m[1];
if((m=t.match(/^방어도(?:가|이) (\d+)만큼 증가/)||t.match(/^방어도 \+(\d+)$/)||t.match(/^\+(\d+) 방어도$/)))st.armor=+m[1];
if((m=t.match(/치유량이 최대 (\d+)만큼,\s*(?:주문 및 효과의 |주문 )?공격력(?:은|이)? 최대 (\d+)/))){st.heal=+m[1];st.sp=+m[2]}
else if((m=t.match(/피해와 치유량이 최대 (\d+)/))){st.sp=+m[1];st.heal=+m[1]}
else if((m=t.match(/치유량이 최대 (\d+)/)))st.heal=+m[1];
else if((m=t.match(/(?:주문|마법).*공격력이 최대 (\d+)/)))st.sp=+m[1];
if((m=t.match(/^(?:원거리 )?전투력(?:이|가)? (\d+)만큼 증가/)||t.match(/^전투력 \+(\d+)$/)||t.match(/^\+(\d+) 전투력$/)))st.ap=+m[1];
if((m=t.match(/5초마다 (\d+)의 마나/)))st.mp5=+m[1];
if((m=t.match(/([\d.]+)%만큼 증가/))){const v=+m[1]; if(/^(?:모든 공격의 )?치명타/.test(t))st.crit=v;else if(/^주문(?:이 |의 ).*(?:치명타|극대화)/.test(t)){st.crit=0;st.scrit=v}else if(/^근접 (?:및 원거리 )?공격의 치명타/.test(t)){st.crit=v;st.scrit=0}else if(/^(?:모든 공격의 |공격의 )?적중률/.test(t))st.hit=v}
return st}
const setOfIt=it=>{if(!it)return null;const X=setsIdx(),o=X.of[it.id];return o!==undefined?o:(X.ofn[it.nm]||null)} ;
const setPi=(o,it)=>{if(!it)return -1;const i=o.pk&&o.pk.get(it.id);return i!=null?i:o.parts.indexOf(it.nm)};
function setOwnP(o,ids){const P=new Set();for(const id of ids){const it=IT.get(+id);if(!it||setOfIt(it)!==o)continue;const i=setPi(o,it);if(i>=0)P.add(i)}return P}
const setEqIds=c=>Object.values(c.eq||{}).filter(Boolean);
const setAllIds=c=>[...setEqIds(c),...Object.keys(c.bag||{}).filter(k=>c.bag[k]),...Object.keys(c.bank||{}).filter(k=>c.bank[k])];
function setActSt(c){const ids=SLOTS.map(([s])=>(c.eq||{})[s]).filter(Boolean);const st={};const seen=new Set();
for(const id of ids){const o=setOfIt(IT.get(+id));if(!o||seen.has(o))continue;seen.add(o);const n=setOwnP(o,ids).size;for(const b of o.bon)if(n>=b[0]&&b[2])for(const k in b[2])st[k]=(st[k]||0)+b[2][k]}return st}
function setEst(t){let m=String(t||'').match(/공격 속도와 시전 속도가 ([\d.]+)%/);if(m)return {haste:+m[1]};m=String(t||'').match(/주문 시전 시 ([\d.]+)%의 확률로 (\d+)의 마나를 회복/);if(m)return {mp5:Math.round(+m[1]*+m[2]*2/10)/10};return null}
const hasteW=w=>w.crit?w.crit:w.heal&&!w.sp?(w.scrit||0):2*(w.scrit||0);
const setBonSt=b=>b[2]&&Object.keys(b[2]).length?b[2]:setEst(b[1]);
function setBonV(b,w){const st=setBonSt(b);if(!st)return 0;const o=Object.assign({},st);let v=0;if(o.haste){v+=o.haste*hasteW(w);delete o.haste}return v+(Object.keys(o).length?sc({st:'crit' in o&&'scrit' in o?o:normST(o) ,sl:'',cs:''},'',w):0)}
function setScoreEq(eq,w){const cnt=new Map();for(const id of Object.values(eq||{})){const it=IT.get(+id);const o=setOfIt(it);if(!o)continue;if(!cnt.has(o))cnt.set(o,new Set());const i=setPi(o,it);cnt.get(o).add(i>=0?i:it.nm)}
let s=0;cnt.forEach((nms,o)=>{for(const b of o.bon)if(nms.size>=b[0])s+=setBonV(b,w)});return s}
let _scm={k:'',v:null};


function setGain(c,it,slot,w){if(!c||!setOfIt(it))return 0;const e0=Object.assign({},c.eq||{});delete e0[slot];const e1=Object.assign({},e0,{[slot]:it.id});return setScoreEq(e1,w)-setScoreEq(e0,w)}
const setOf=id=>setsIdx().of[id]||null;
const ownSet=(c,it)=>{if(!it)return false;const o=setOfIt(it);if(o)return setOwnP(o,setAllIds(c)).has(setPi(o,it));return setAllIds(c).some(id=>+id===it.id||(IT.get(+id)||{}).nm===it.nm) };




const fstOf=it=>!!it&&typeof D_FST!=='undefined'&&D_FST.includes(it.id);


const gvHtml=v=>v?'<div class="gvd '+v.k+'"><b>'+esc(v.t)+'</b><span>'+v.s.split(' · ').map(x=>/^경매장 최저 /.test(x)?x:esc(x)).join(' · ')+'</span></div>':'';


function clsIcon(cls,big){return '<span class="ic '+(big?'lg':'')+'" style="background-image:url('+ICO('classicon_'+cls)+')"></span>'}
function topBar(c){const sp=specOf(c);const C=CINFO[c.cls];
return '<header class="top"><button class="who" data-a="chars">'+clsIcon(c.cls)+'<span class="t"><b style="color:'+C[1]+'">'+esc(c.name||C[0])+'</b><small>'+esc((sp?sp.name+' ':'')+C[0])+' · '+esc((RACES.find(r=>r[0]===c.race)||['',''])[1])+' ▾</small></span></button>'+gsBtn()
+'<div><div class="lvlab">내 레벨</div><div class="lvbox'+(c.lv>=60?' mx':'')+'"><button data-a="lv-">−</button><input type="number" inputmode="numeric" min="1" max="60" value="'+c.lv+'" data-c="lv" aria-label="내 레벨"><button data-a="lv+">+</button></div></div></header>'}
const TABS=[['home','<img src="img/ui-banner.png" alt="">','홈'],['gear','<img src="img/ui-shield.png" alt="">','장비'],['quest','<img src="img/ui-quest.png" alt="">','퀘스트'],['dungeon','<img src="img/ui-eye.png" alt="">','던전'],['class','<img src="img/ui-book.png" alt="">','특성'], ['prof','<img src="img/ui-prof.png" alt="">','전문기술'],['ah','<img src="img/ui-coin.png" alt="">','경매장']];
function tabs(){let wh=0;try{wh=ahWHits(me()).length+ahTmReady(me()).length}catch(e){}
return '<nav class="tabs"><div class="in">'+TABS.map(t=>'<button class="'+(ui.tab===t[0]?'on':'')+'" data-a="tab" data-k="'+t[0]+'"><span class="e">'+t[1]+'</span>'+t[2]+(t[0]==='ah'&&wh?'<i class="tbd" aria-label="목표 값에 닿은 것 '+wh+'가지">'+wh+'</i>':'')+'</button>').join('')+'</div></nav>'}
function onboard(){const d=ui.onb;const C=d.cls?D_CLS[d.cls]:null;const first=!DB.list.length;
let h='<div class="hero"><div class="logo">⚔️</div><h1>와포 도우미</h1><p>와우 포에버 얼라이언스 레벨업·장비·퀘스트·던전 도우미</p></div>';
if(!first)h='<header class="top"><button class="x" data-a="onb-x" aria-label="닫기">✕</button><b style="flex:1">새 캐릭터 만들기</b></header>';
if(first)h+=badBox('step ');
if(first)h+='<div class="step card onblk"><b>👀 먼저 둘러볼래요?</b><span>캐릭터를 안 만들어도 돼요</span><div class="lkb">'+Object.keys(LOOKC).map(k=>'<button class="chip" data-a="look" data-k="'+k+'">'+clsIcon(LOOKC[k][1])+'<span>'+LOOKC[k][0]+'<small>레벨 '+LOOKC[k][4]+'</small></span></button>').join('')+'</div></div>';if(first)h+='<details class="step card onbsy" data-tg="onbsy"'+(ui.onbsy?' open':'')+'><summary class="q">📱💻 다른 기기에서 쓰던 기록 가져오기<i class="cv"></i></summary><p class="note">다른 기기의 「내 캐릭터 → 휴대폰·컴퓨터 자동 연동」에서 <b>🔗 링크 복사</b>를 누른 뒤(카톡 「나와의 채팅」으로 받아 복사해도 돼요) 아래 버튼을 누르면 캐릭터·장비·끝낸 퀘스트를 그대로 가져와요.</p><button class="btn full" data-a="sypaste">📋 복사한 코드로 연결</button><input style="margin-top:6px" class="inp" autocomplete="off" autocapitalize="characters" placeholder="또는 연동 코드 직접 넣기 (예: t1234…-7K3Q…)" data-c="syjoin"><button class="btn ghost full" style="margin-top:6px" data-a="syjn">코드로 연결</button></details>';
if(Object.keys(ARM).some(armOkK)) h+='<details class="step card onbsy" data-tg="onbar"'+(ui.onbar||d.arm?' open':'')+'><summary class="q">⚔️ 내 캐릭터 불러오기<i class="cv"></i></summary><p class="note">친구 칸에 올린 적이 있는 캐릭터면 누르기만 하면 종족·직업·레벨·장비가 채워져요. 전문화만 골라 주세요.</p>'+armPick('onb-arm',d.arm)+'</details>';
h+='<div class="step"><div class="q"><span>1</span>캐릭터 이름 <small class="mute">(안 써도 돼요)</small></div><input class="inp" maxlength="12" placeholder="예: 용현사제" value="'+esc(d.name)+'" data-c="onb-name"></div>';
h+='<div class="step"><div class="q"><span>2</span>종족</div><div class="grid2">'+RACES.map(r=>'<button class="pick'+(d.race===r[0]?' on':'')+'" data-a="onb-race" data-k="'+r[0]+'"><span class="ic sm" style="background-image:url('+ICO(r[2])+')"></span>'+r[1]+'</button>').join('')+'</div><p class="note">종족에 따라 1~11레벨 시작 지역(엘윈 숲 · 던 모로 · 텔드랏실 · 제프라스 섬) 퀘스트가 달라지고, 고를 수 있는 직업도 달라요.</p></div>';
const okc=d.race?RACE_CLS[d.race]:CL;h+='<div class="step"><div class="q"><span>3</span>직업</div><div class="grid3">'+CL.map(k=>{const ok=okc.includes(k);return '<button class="pick'+(d.cls===k?' on':'')+'"'+(ok?' data-a="onb-cls" data-k="'+k+'"':' disabled style="opacity:.3"')+'>'+clsIcon(k)+'<span style="color:'+CINFO[k][1]+'">'+CINFO[k][0]+'</span>'+(ok?'':'<small>이 종족 불가</small>')+'</button>'}).join('')+'</div></div>';
if(C)h+='<div class="step"><div class="q"><span>4</span>전문화 (특성)</div><div class="grid2">'+C.specs.map(s=>'<button class="pick'+(d.spec===s.id?' on':'')+'" data-a="onb-spec" data-k="'+s.id+'"><span class="ic sm" style="background-image:url('+ICO(s.icon)+')"></span>'+esc(s.name)+'<small>'+(ROLE[d.cls+'/'+s.id]||'')+'</small></button>').join('')+'</div><p class="note">장비 추천과 특성 순서가 이걸 기준으로 바뀌어요. 나중에 바꿀 수 있어요.</p></div>';
h+='<div class="step"><div class="q"><span>'+(C?5:4)+'</span>지금 레벨</div><div class="lvpick"><button data-a="onb-lv-">−</button><input type="number" inputmode="numeric" min="1" max="60" value="'+d.lv+'" data-c="onb-lv"><button data-a="onb-lv+">+</button></div></div>';
const ok=d.race&&d.cls&&d.spec;
h+='<div class="step"><button class="btn full" data-a="onb-go"'+(ok?'':' disabled style="opacity:.5"')+'>'+(ok?'시작하기':'종족·직업·전문화를 골라 주세요')+'</button><p class="note" style="text-align:center">입력한 내용은 이 기기 브라우저에만 저장돼요. 다른 사람과 섞이지 않아요.</p></div>';
return h}
const _RTC={};function routeOf(c){const k=RACE_START[c.race]||'dwarf-gnome';const R=ROUTE[k]||[];const N=QDB?QDB.size:0;
const key=k+'|'+c.race+'|'+c.cls+'|'+N;if(_RTC[key])return _RTC[key];
return _RTC[key]=R.map(S=>{let ch=0;const q=[];for(const x0 of S.q){const x=x0.id&&hordeQ(x0.id)?rqAlly(c,x0):x0;if(x!==x0)ch=1;if(!x)continue;const X=N&&x.id&&QDB.get(x.id);if(X&&!qdbOk(c,X)){ch=1;continue}q.push(x)}return ch?Object.assign({},S,{q}):S})}
function rqAlly(c,x){if(!QDB)return null;const z=x.gz||x.sz;const a=(qByName(x.nm)||[]).map(i=>QDB.get(i)).find(X=>X&&!hordeQ(X.id)&&qdbOk(c,X)&&X.g&&zEq(X.g[1],z));return a?Object.assign({},x,{id:a.id}):null}
function dgNow(L){return DGS.filter(d=>!d.soon&&L>=d.lo&&L<=d.hi).sort((a,b)=>a.fit-b.fit)}
function playCard(c){const r=xpRate(c);const X=myXp(c);const S=sessFix(c.sess)||{};if(!r&&c.gold==null)return '';
let h='<div class="card plc"><div class="hd"><h3>⏱️ 사냥 기록 <small>'+(S.t?armAgo(S.t)+' 불러옴':'')+'</small></h3></div><div class="plg">';
if(r)h+='<div><small>시간당 경험치</small><b>약 '+Math.round(r).toLocaleString()+'</b><span>최근 접속 '+Math.round(S.hs/60)+'분 기준</span></div>';
if(r&&X)h+='<div><small>다음 레벨까지</small><b>약 '+Math.max(1,Math.round((X.max-X.cur)/r*60))+'분</b><span>'+(X.max-X.cur).toLocaleString()+' 남음'+(X.rest?' · 휴식 경험치 있음':'')+'</span></div>';
if(S.secs>=60)h+='<div><small>이번 접속</small><b>'+Math.round(S.secs/60)+'분</b><span>경험치 '+(S.xp||0).toLocaleString()+'</span></div>';
if(c.gold!=null)h+='<div><small>가진 돈</small><b class="gld">'+goldTxt(c.gold)+'</b><span>'+(c.lv<40?((c.cls==='paladin'||c.cls==='warlock')?'40레벨 탈것은 직업 퀘스트로 받아요(종족 탈것 100골드는 안 사도 돼요)':c.gold>=1000000?'40레벨 탈것 100골드 준비됐어요':'40레벨 탈것은 100골드 · '+Math.min(99,Math.floor(c.gold/10000))+'% 모았어요'):c.lv>=58&&c.lv<60?'60레벨 빠른 탈것 훈련은 1,000골드예요':'불러온 때 기준')+'</span></div>';
return h+'</div></div>'}
function noteClean(c){if(!c||!ui.sheet||!String(ui.sheet).startsWith('note:'))return;const ta=document.querySelector('textarea[data-c=pinTxt]');const L=(c.notes&&c.notes.p)||[];const i=+ui.sheet.slice(5);if(ta&&L[i])L[i].t=ta.value.trim(); if(L[i]&&!L[i].t){pinGone(c,L[i],true);L.splice(i,1)}ui.noteNew=0;save()}
function pinGone(c,n,on){if(!n||!n.at)return;const N=c.notes=c.notes||{};const X=(N.x||[]).filter(t=>t!==n.at);if(on)X.push(n.at);N.x=X.slice(-300)}
function qnTag(c,id){const t=qNote(c,id);return t?'<em class="qnt">📝 '+esc(t.length>40?t.slice(0,38)+'…':t)+'</em>':''}
function qNote(c,id){return ((c.notes&&c.notes.q)||{})[id]||''}


function notesList(c){const Q=Object.entries((c.notes&&c.notes.q)||{}).filter(([,t])=>t);if(Q.length&&!QDB)qdbLoad();const P=((c.notes&&c.notes.p)||[]).map((n,i)=>[i,n]).filter(([,n])=>n.t);if(!Q.length&&!P.length)return '';
return '<div class="card nlist"><div class="hd"><h3>📝 내 메모 <small>'+(Q.length+P.length)+'개</small></h3></div>'
+Q.slice(0,ui.nAll?99:5).map(([id,t])=>{const X=QDB&&QDB.get(+id);return '<button class="nrow" data-a="qopen" data-k="'+id+'"><b>'+esc(X?X.n:'퀘스트 '+id)+'</b><span>'+esc(t)+'</span></button>'}).join('')
+P.slice(0,ui.nAll?99:5).map(([i,n])=>'<button class="nrow" data-a="notego" data-k="'+i+'"><b>📍 '+esc(ATL[n.c]?ATL[n.c].ko:'')+' 지도</b><span>'+esc(n.t)+'</span></button>').join('')
+((Q.length>5||P.length>5)?'<button class="btn ghost sm full" data-a="nall">'+(ui.nAll?'접기':'전부 보기')+'</button>':'')+'</div>'}
function jlAdd(c,P){const X=c.xp&&c.xp.max>0?Math.round(c.xp.cur/c.xp.max*1000)/10:null;
const e={t:Date.now(),lv:c.lv,xp:X,mq:Object.keys(c.mq||{}).length,ss:P.sess?P.sess.secs||0:0,sx:P.sess?P.sess.xp||0:0};
const L=c.jl=c.jl||[];const b=L[L.length-1];
if(b&&b.lv===e.lv&&b.xp===e.xp&&b.mq===e.mq&&e.t-b.t<30*60e3)return;
L.push(e);if(L.length>300)L.splice(0,L.length-300)}
function jlDays(c){const L=(c.jl||[]).slice().sort((a,b)=>a.t-b.t);const D=new Map();const key=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let prevMq=null,prev=null;
for(const e of L){const k=key(e.t);let d=D.get(k);if(!d){d={k,t:e.t,lv0:prev?prev.lv:e.lv,xp0:prev?prev.xp:e.xp,mq0:prevMq!=null?prevMq:e.mq,secs:0,xpg:0,_s:null,_x:0,_ss:0};D.set(k,d)}
if(d._s!=null&&e.ss<d._s){d.secs+=d._ss;d.xpg+=d._x;d._ss=0;d._x=0}
d._s=e.ss;d._ss=Math.max(d._ss,e.ss);d._x=Math.max(d._x,e.sx);d.lv1=e.lv;d.xp1=e.xp;d.mq1=e.mq;d.t1=e.t;prevMq=e.mq;prev=e}
return [...D.values()].map(d=>Object.assign(d,{secs:d.secs+d._ss,xpg:d.xpg+d._x})).sort((a,b)=>b.t-a.t)}
function jlRate(c){const W=jlDays(c).filter(d=>Date.now()-d.t1<7*864e5);const s=W.reduce((n,d)=>n+d.secs,0),x=W.reduce((n,d)=>n+d.xpg,0);return s>=1800&&x>0?x/s*3600:0}
function jlCard(c){const W=jlDays(c);if(!W.length)return '';const hm=s=>s<3600?Math.max(1,Math.round(s/60))+'분':Math.floor(s/3600)+'시간 '+Math.round(s%3600/60)+'분';
const row=d=>{const dt=new Date(d.t);const lu=d.lv1>d.lv0;const mq=Math.max(0,(d.mq1||0)-(d.mq0||0));const ch=[];
ch.push('<i class="'+(lu?'up':'')+'">'+(lu?'⬆ '+d.lv0+'→'+d.lv1:d.lv1+'레벨')+(d.xp1!=null&&d.lv1<60?' · '+d.xp1+'%':'')+'</i>');
if(mq)ch.push('<i>📜 +'+mq+'</i>');if(d.secs>=60)ch.push('<i>⏱ '+hm(d.secs)+'</i>');if(d.secs>=600&&d.xpg&&d.lv1<60)ch.push('<i>⚡ 시간당 '+(Math.round(d.xpg/d.secs*3600/100)/100)+'만</i>');
return '<div class="jlr"><b>'+(dt.getMonth()+1)+'/'+dt.getDate()+'</b><span class="jlch">'+ch.join('')+'</span></div>'};
const wk=Date.now()-7*864e5;let R=W.filter(d=>d.t1>=wk).slice(0,5);if(!R.length)R=W.slice(0,1);const O=W.filter(d=>!R.includes(d));
const r=c.lv<60&&jlRate(c);
return '<div class="card jlc"><div class="hd"><h3>📒 플레이 일지 <small>최근 '+R.length+'일</small></h3></div>'+R.map(row).join('')
+(O.length?'<button class="jlold" data-a="jlall" aria-expanded="'+!!ui.jlAll+'">🗂 예전 기록 '+(ui.jlAll?'접기':'보기')+' <small>'+O.length+'일</small><i>⌄</i></button>'+(ui.jlAll?'<div class="jlop">'+O.slice(0,30).map(row).join('')+(O.length>30?'<p class="mute mp">더 예전 '+(O.length-30)+'일은 줄였어요</p>':'')+'</div>':''):'')
+(r?'<p class="note">최근 7일 시간당 약 <b>'+Math.round(r).toLocaleString()+'</b> 경험치 · 퀘스트 탭 「시간 계획」에 써요</p>':'')+'</div>'}
function repCard(c){const R=(c.rep||[]).map(repFix).filter(r=>r.st<8&&r.st>=3);if(!R.length)return '';
const L=R.map(r=>{const T=REP_ST.find(x=>x[0]===r.st)||REP_ST[3];const nx=REP_ST.find(x=>x[0]===r.st+1);const span=T[3]-T[2];const p=Math.max(0,Math.min(1,(r.val-T[2])/span));return {r,T,nx,p,left:T[3]-r.val}}).filter(x=>x.p>0||x.r.st>4).sort((a,b)=>b.p-a.p); const A=L;
const rt=c.repT||impT(c);
return '<div class="card repc"><div class="hd"><h3>🏳️ 평판'+(rt?' <small class="rpw">'+(c.repSrc==='armory'?'전투정보실':'게임')+' · '+armAgo(rt)+'</small>':'')+'</h3>'+(A.length>4?'<button class="more" data-a="repall">'+(ui.repAll?'접기':'전체 '+A.length+'개')+' ›</button>':'')+'</div>'
+A.slice(0,ui.repAll?30:4).map(x=>'<div class="rpr"><span class="m"><b>'+esc(facNm(x.r.id,c))+'</b><small>'+x.T[1]+(x.nx?' → '+x.nx[1]+'까지 '+x.left.toLocaleString():'')+'</small></span><span class="rpb"><i style="width:'+Math.round(x.p*100)+'%"></i></span></div>').join('')+'</div>'}
const ADDON_FEAT=[['📜','퀘스트','진행도(3/8)까지'],['🛡️','장비','17칸 자동 입력'],['🌳','특성','찍은 칸 그대로 「내 특성」'],['⚒️','전문기술','숙련도 · 지금 단계'],['⚔️','무기 숙련','배운 무기 · 숙련도'],['🦅','비행 경로','연 곳 · 안 연 곳'],['⏱️','사냥 기록','시간당 경험치'],['🎒','가방·은행','더 좋은 템 · 재료'],['💰','골드','가진 돈'],['🏳️','평판','다음 등급까지'],['👥','부캐','앱에 자동 추가'],['🎮','툴팁 추천','게임 툴팁에 표시'],['🐉','보스 공략 창','보스 기술 요약'],['🔔','알림','레벨업·반납 때'],['📍','목표 자리','몹 잡고 물건 주운 곳 · 받을 수 있었던 레벨']];
const ADDON_CMD=[['/wfh','코드 창 열기'],['/wfh 다음','앱 동선의 다음 갈 곳 보기'],['/wfh 도움','명령어 모두 보기'],['/wfh 점검','담긴 개수 확인'],['/wfh 추천','툴팁 추천 · 보상 고르기 · 동선 넣기','wfr']].concat(PV?[['/wfh 풀','던전 풀 따라가기 창 · 풀 짜기 루트 메뉴의 「와포 도우미 애드온으로」 코드']]:[]);
const ADDON_OFF=[['/wfh 공략','보스 공략 창 끄기 · 켜기'],['/wfh 알림','알림 · 접속 인사 끄기 · 켜기'],['/wfh 추천 지우기','툴팁 추천 지우기'],['/wfh 설정','지금 켜고 끈 상태 보기']];
function addonCmdTable(title,rows,foot){return '<div class="acmd">'+(title?'<div class="acmh">'+title+'</div>':'')+'<div class="acmg">'+rows.map(r=>'<code>'+r[0]+'</code><span>'+r[1]+(r[2]?' <button class="lnk" data-a="'+r[2]+'">코드 만들기</button>':'')+'</span>').join('')+'</div>'+(foot?'<p class="acmf">'+foot+'</p>':'')+'</div>'}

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
[60,'raid60','레이드 준비','레이드 3곳 열려 있어요 · 던전 장비 모으기·적중 상한(근접 8%·주문 17%) 맞추기']];
MS.sort((a,b)=>a[0]-b[0]);
function msRows(c){const L=c.lv||1,ms=c.ms||{};const mine=MS.filter(m=>!m[4]||m[4].includes(c.cls));
const due0=mine.filter(m=>m[0]<=L&&!ms[m[1]]&&m[0]>=L-15);const top=due0.reduce((a,m)=>Math.max(a,m[0]),0);const cur=due0.filter(m=>m[0]===top).slice(0,3);const old=due0.filter(m=>!cur.includes(m));const due=cur.concat(ui.msOld?old:[]).slice(0,ui.msOld?12:3);const nx=mine.find(m=>m[0]>L);
let h=due.map(m=>'<div class="trow ms">'+(PV?'<span class="ti lvk">'+m[0]+'</span>':'<span class="ti">📌</span>')+'<span class="m"><b>'+esc(m[2])+(PV?'':' <small>'+m[0]+'레벨</small>')+'</b><span>'+esc(m[3])+'</span></span><button class="btn sm tbtn" data-a="msok" data-k="'+m[1]+'">했어요</button></div>').join('');
if(old.length)h+='<button class="msold" data-a="msold" aria-expanded="'+!!ui.msOld+'">🗂 지난 할 일 '+old.length+'개 '+(ui.msOld?'접기':'보기')+' <small>'+old.map(m=>m[0]).filter((x,i,A)=>A.indexOf(x)===i).join('·')+'레벨</small><i>⌄</i></button>';
if(nx&&nx[0]<=L+2)h+='<div class="trow soon">'+(PV?'<span class="ti lvk soon">'+nx[0]+'</span>':'<span class="ti">🔜</span>')+'<span class="m"><b>'+(PV?'':nx[0]+'레벨 · ')+esc(nx[2])+(PV?' <small>'+nx[0]+'레벨에</small>':'')+'</b><span>'+esc(nx[3])+'</span></span></div>';return h}
function addonCard(c){const im=c.imported;const ago=im?armAgo(im.t):'';
let h='<div class="card adc"><div class="hd"><h3>🧩 게임 애드온 <small>와포 도우미 v4.1.1</small></h3>'+(im?'<button class="more" data-a="imp">다시 가져오기 ›</button>':'')+'</div>';
if(im){const got=['끝낸 퀘스트 '+(im.n||0)+'개'];if(c.ql&&Object.keys(c.ql).length)got.push('퀘스트창 '+Object.keys(c.ql).length+'개');if(c.qp&&Object.keys(c.qp).length)got.push('진행도');if((im.v||1)>=2){if(c.eq&&Object.keys(c.eq).length)got.push('장비');if(c.profLv)got.push('전문기술');if(c.xp)got.push('경험치')}if((im.v||1)>=3){if(c.bag)got.push('가방');if(c.rep)got.push('평판');if(c.gold!=null)got.push('골드');if(c.wsk&&Object.keys(c.wsk).length)got.push('무기 숙련');if(c.tal&&/^game/.test(c.tal.src||''))got.push('내 특성')}
h+='<p class="adl"><b>'+ago+'</b>에 가져왔어요 · '+got.join(' · ')+'</p>';
if((im.v||1)<3)h+='<p class="adw">'+((im.v||1)<2?'옛 애드온':'v2 애드온')+' 코드예요. 새 애드온(v3)을 받으면 아래 기능을 모두 쓸 수 있어요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
else if(c.eq&&Object.keys(c.eq).length&&c.eqv===undefined)h+='<p class="adw">새 애드온(v3.5)은 <b>끼고 있는 장비의 실제 능력치</b>도 가져와요. 「산적의 ○○」 같은 무작위 옵션 장비나 포에버에서 능력치가 바뀐 장비도 점수가 맞게 나와요. 새로 받아 <code>/wfh</code> 코드를 다시 넣어 주세요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
else if(!DB.gq&&c.eqv===undefined) h+='<p class="adw">새 애드온(v3.4)은 <b>게임이 알려 주는 퀘스트 위치</b>(목표·반납·동굴 입구 같은 길안내 지점)도 가져와요. 지도 동선이 게임과 같아져요. 새로 받아 <code>/wfh</code> 코드를 다시 넣어 주세요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
else if(!(c.tal&&/^game/.test(c.tal.src||''))&&c.lv>=10&&!im.nt)h+='<p class="adw">새 애드온(v3.3)은 <b>찍은 특성</b>도 가져와요. 특성 탭에 「🎮 내 특성」으로 나오고 가이드와 다른 칸을 알려 줘요. <a class="lnk" href="addon/WowfHelper.zip" download>새로 받기</a></p>';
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
h=im?h0+'<details class="adsec adall"><summary><b>📖 애드온 안내</b><small>할 수 있는 것 · 명령어 · 끄는 방법</small><i>⌄</i></summary><div class="adsb">'+h+'</div></details>':h0+h;
return h+'</div>'}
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
const days=[...new Set(L.map(x=>x[0]))];const show=ui.chgAll?days:days.slice(0,2);const more=L.filter(x=>!show.includes(x[0])).length;
const tx=t=>{const m=t.match(/^([^:·—]{2,14}): (.+)$/);return m?'<b>'+esc(m[1])+'</b> '+esc(m[2]):esc(t)};
const chip=x=>x[1]==='*'?'':'<em class="ctag" style="--cc:'+((CINFO[x[1]]||[])[1]||'#e8c06a')+'">'+esc((CINFO[x[1]]||[''])[0])+'</em>';
let h='<div class="card town chgc"><div class="hd"><h3>📰 최근 직업·게임 변경 <small class="mute">'+(mine.length?esc(CINFO[c.cls][0])+' '+mine.length+' · ':'')+'전체 '+L.length+'</small></h3>'+(more||ui.chgAll?'<button class="more" data-a="chgall">'+(ui.chgAll?'접기':'더 보기 ('+more+')')+'</button>':'')+'</div>';
h+=show.map(d=>{const R=L.filter(x=>x[0]===d).sort((a,b)=>(a[1]==='*')-(b[1]==='*'));
return '<div class="twn"><b class="tn">'+d.slice(5).replace('-','/')+'</b><ul>'+R.map(x=>'<li><span class="ti">'+(x[1]==='*'?'🌍':'⚔️')+'</span><span>'+chip(x)+tx(x[3])+'</span></li>').join('')+'</ul></div>'}).join('');
return h+'<p class="note chgn">블리자드는 화요일 점검 때 직업을 조정해요 · 원문: 공식 포럼 「WoW: Forever Hotfixes」</p></div>'}
const pvHm=m=>m<60?m+'분':Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'');
const FV_SUB=[['raid','일정'],['road','레이드까지'],['zone','새 지역'],['lib','도서관 책'],['camp','캠핑'],['dlv','납품·호의'],['leg','유산']];
function dDay(ds){const t=new Date();const a=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate());const [y,m,d]=ds.split('-').map(Number);return Math.round((Date.UTC(y,m-1,d)-a)/864e5)}
function fvCard(c){const k=FV_SUB.some(x=>x[0]===ui.fvs)?ui.fvs:'raid';const F={road:methRoad,raid:schedCard,zone:zoneCard,lib:libCard,camp:campCard,dlv:dlvCard,leg:legCard}[k];
const ev=(typeof D_SCHED!=='undefined'&&D_SCHED.ev||[]).filter(e=>e.d&&dDay(e.d)>=0).sort((a,b)=>a.d.localeCompare(b.d))[0];
return '<div class="flt2 fvs" role="tablist">'+FV_SUB.map(([x,t])=>'<button role="tab" aria-selected="'+(x===k)+'" class="'+(x===k?'on':'')+'" data-a="fvs" data-k="'+x+'">'+t+(x==='raid'&&ev?' <small>'+(dDay(ev.d)?'D-'+dDay(ev.d):'오늘')+'</small>':'')+'</button>').join('')+'</div>'+(F?F(c):'')}
function schedCard(c){const D=typeof D_SCHED!=='undefined'?D_SCHED:null;if(!D||!D.ev)return ''; const E=D.ev.filter(e=>e.soon||(e.e?dDay(e.e)>=0:dDay(e.d)>=-7)).sort((a,b)=>(a.soon?1:0)-(b.soon?1:0)||(a.d||'').localeCompare(b.d||''));if(!E.length)return '<div class="card schc"><p class="note">다가오는 일정이 아직 없어요.</p></div>';
return '<div class="card schc">'+E.map(e=>{const md=x=>{const [,m,d]=x.split('-').map(Number);return m+'월 '+d+'일'};const n=e.soon?1:dDay(e.d);return '<div class="sche'+(e.soon?' sn':n<=0?' on':'')+'"><div class="schd"><b>'+(e.soon?'예정':n>0?'D-'+n:e.e?'진행 중':n===0?'오늘':'열림')+'</b><small>'+(e.soon?esc(e.soon):n<=0&&e.e?md(e.e)+'까지':md(e.d))+'</small></div><div class="m"><h3>'+esc(e.t)+'</h3>'+(e.items||[]).map(x=>'<p><b>'+esc(x[0])+'</b> <span class="mute">'+esc(x[1])+'</span></p>').join('')+(e.note?'<p class="mute">'+esc(e.note)+'</p>':'')+'</div></div>'}).join('')+'<p class="mute src">'+esc(D.src)+'</p></div>'}






const LGT=['전문 기술','모험','지혜'];







function pvTabs(c){if(FV_SUB.some(x=>x[0]===ui.htab)){ui.fvs=ui.htab;ui.htab='fv'} if(ui.htab==='play'||ui.htab==='jl')ui.htab='rec';let T=[['town','마을 할 일',()=>townCard(c)],['fv','포에버 콘텐츠',()=>fvCard(c)], ['chg','최근 변경',()=>chgCard(c)],['rec','기록',()=>playCard(c)+jlCard(c)],['note','메모',()=>notesList(c)],['rep','평판',()=>repCard(c)],['addon','애드온',()=>addonCard(c)]]
.map(([k,t,f])=>{let x='';try{x=f()}catch(e){} x=x.replace(/(<h3[^>]*>)\s*(?:\p{Extended_Pictographic}\uFE0F?\s*)+/gu,'$1');return [k,t,x]}).filter(x=>x[2]);if(!T.length)return '';
if(c.lv>=60){const O=['fv','rep','town','rec','note','chg','addon'];T=T.slice().sort((a,b)=>O.indexOf(a[0])-O.indexOf(b[0]))}
const on=T.find(x=>x[0]===ui.htab)||(ui.htab==null&&window.innerWidth>=1000?T[0]:null);const isOn=k=>!!on&&k===on[0];
return '<div class="card pvtab hsc'+(on?' open':'')+'"><div class="hscg" role="tablist">'+T.map(([k,t])=>'<button role="tab" aria-selected="'+isOn(k)+'" aria-expanded="'+isOn(k)+'" class="'+(isOn(k)?'on':'')+'" data-a="hsc" data-k="'+k+'">'+gic(HSC_ICO[k]||'inv_misc_questionmark','hsi')+'<span>'+t+'</span></button>').join('')+'</div>'
+(on?'<div class="pvtp">'+on[2]+'<button class="hscx" data-a="hsc" data-k="'+on[0]+'">접기 ⌃</button></div>':'')+'</div>'}
const HSC_ICO={fv:'inv_misc_map_01',rep:'inv_shirt_guildtabard_01',town:'ability_townwatch',rec:'inv_misc_book_11',note:'inv_misc_note_01',chg:'inv_misc_pocketwatch_01',addon:'trade_engineering'};
const LVT_CAP={human:'스톰윈드',dwarf:'아이언포지',gnome:'아이언포지',nightelf:'다르나서스'};
const lvtNext=(S,N)=>{if(!N)return '';const cz=new Set(S?S.z.split(' · '):[]);const z=N.z.split(' · ');return z.find(x=>!cz.has(x))||(S?'':z[0])};
function lvTodo(c,raw){const L=c.lv;const C=D_CLS[c.cls];if(!C)return '';if(!WLD)wldLoad();
const up=c.seenLv!=null&&L>c.seenLv;const rows=[];
const R=raw?(ic,t,sub,a,k,right,dim)=>({ic,t,s:sub,a,k,r:right,dim}):(ic,t,sub,a,k,right,dim)=>'<div class="lvc'+(dim?' dim':'')+(right?' wb':'')+'"'+(a?' data-a="'+a+'" data-k="'+k+'"':'')+'><img class="ti" src="'+ic+'" alt="" onerror="this.style.visibility=\'hidden\'"><span class="m"><b>'+t+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+(right||'')+'</div>';
{const ls=C.learns.filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=Math.max(1,c.trn!=null?c.trn:L-2); const todo=ls.filter(l=>l[0]>from&&l[0]<=L);const nx=ls.find(l=>l[0]>L);
if(todo.length){let who='';if(WLD){ const RT0=routeOf(c);const S0=RT0.find(S=>L>=S.a&&L<=S.b);const zs=new Set(S0?S0.z.split(' · '):[]);if(c.lpos&&c.lpos.z)zs.add(c.lpos.z);const T=(WLD.tr||{})[c.cls]||[];const cap=LVT_CAP[c.race]||'스톰윈드';const t=T.find(t=>zs.has(t[1]))||T.find(t=>t[1]===cap)||T.find(t=>TOWN_CAP.has(t[1]));if(t)who=(townOf(t[1],t[2])||t[1]).split(' · ')[0]}
const nm=[...new Set(todo.map(l=>l[1]))];
rows.push(R('img/ui-book.png','기술 '+nm.length+'개',esc((who||'직업')+' 교관'),'goc','learn','<button class="btn sm tbtn" data-a="trn">배웠어요</button>'))}
else rows.push(R('img/ui-book.png','기술 다 배움',nx?'다음 '+nx[0]+'레벨':'','goc','learn','',1))}
if(L>=10){const sp=specOf(c);const M=c.tal&&c.tal.cls===c.cls&&c.tal.r&&Object.keys(c.tal.r).length?c.tal.r:null;const st=(sp&&sp.steps)||[];
const tn=k=>C.talents[k]?C.talents[k][0]:'';const ti=k=>C.talents[k]?TICO(C.talents[k][3]):'img/ui-target.png';
if(M){const free=L-9-Object.values(M).reduce((a,b)=>a+b,0);const nx=st.find(s=>s[0]<=L&&(M[s[1]]||0)<s[2]&&C.talents[s[1]]);
rows.push(free>0?R(nx?ti(nx[1]):'img/ui-target.png','특성 '+free+'점 남음',nx?'추천 '+esc(tn(nx[1])):'','goc','tal')
:R('img/ui-target.png','특성 다 찍음','','goc','tal','',1))}
else{const s1=st.filter(s=>s[0]===L&&C.talents[s[1]]);
rows.push(s1.length?R(ti(s1[0][1]),'특성 1점','추천 '+esc(tn(s1[0][1])),'goc','tal'):R('img/ui-target.png','특성 1점','가이드대로','goc','tal'))}}
else if(L>=8&&hlpState('tal10')==='open')rows.push(R('img/ui-target.png','특성은 10레벨부터','','','','',1));
if(L<60){const RT=routeOf(c);const S=RT.find(S=>L>=S.a&&L<=S.b);const N=S?RT[RT.indexOf(S)+1]:RT.find(S=>S.a>L);
const cz=new Set(S?S.z.split(' · '):[]);const nz=lvtNext(S,N);const soon=S&&N&&L>=N.a-1;
let go='';if(N&&WLD&&(soon||!S)){const q0=N.q.find(x=>x.gz===nz&&x.xy)||N.q.find(x=>x.gz&&x.xy);const s0=S&&S.q.slice().reverse().find(x=>x.gz&&x.xy&&cz.has(x.gz));const A=c.lpos&&c.lpos.z?trvPt(c.lpos.z,[c.lpos.x,c.lpos.y]):s0?trvPt(s0.gz,s0.xy):null;
if(q0&&A&&q0.gz!==A.z){const g=trvGo(trvNet(c),A,trvPt(q0.gz,q0.xy));if(g&&g.t>=1){ const ks=g.segs.filter(x=>x.k!=='walk').map(x=>TRV_K[x.k]).filter((x,i,A)=>x!==A[i-1]);go=(ks.length?ks.join(' → '):(c.lv>=40?'탈것':'걸어서'))+' · 약 '+trvMin(g.t)}}}
if(soon&&nz)rows.push(R('img/ui-quest.png','곧 '+esc(nz),esc(N.a+'레벨'+(go?' · '+go:'')),'tab','quest'));
else if(S){const zz=S.z.split(' · ');rows.push(R('img/ui-quest.png','지금 '+esc(zz[0])+(zz.length>1?' 외 '+(zz.length-1):''),esc(S.a+'–'+S.b+'레벨'+(N&&nz?' · 다음 '+nz+' '+N.a:'')),'tab','quest'))}
else if(N)rows.push(R('img/ui-quest.png','다음 '+esc(nz),esc(N.a+'레벨'+(go?' · '+go:'')),'tab','quest'))}
{let WH=[],TM=[];try{WH=ahWHits(c);TM=ahTmReady(c)}catch(e){}
if(WH.length||TM.length){const nm=WH.map(id=>ahNm(id)).concat(TM.map(([,e])=>e&&e.r?ahNm(e.r):(e&&e.n)||'타이머'));
rows.push(R('img/ui-coin.png','경매장'+(WH.length?' 🎯 '+WH.length:'')+(TM.length?' ⏱️ '+TM.length:''),esc(nm.slice(0,2).join(' · ')+(nm.length>2?' 외 '+(nm.length-2):'')),'mgo','ah:watch'))}}
if(raw)return {rows,up};
return '<div class="card lvt lvcmp"><div class="hd"><h3>'+(up?'🎉 레벨 '+L+'!':'레벨 '+L+' 할 일')+'</h3><button class="lvstk" data-a="stuck">막혔어요?</button>'+(up?'<button class="btn sm" data-a="lvseen">확인</button>':L<60?'<button class="btn sm ghost lvb" data-a="lv+">레벨 올랐어요</button>':'')+'</div>'
+'<div class="lvcs">'+rows.join('')+'</div></div>'}
const STK=[['q','퀘스트 없음'],['mob','몹이 셈'],['die','죽었어요'],['bag','가방 꽉 참'],['gold','돈 없음'],['dg','던전 가기']];
const HLP_K=LSK('wowf_help');


const hlpMode=()=>({once:1,always:1,off:1})[hlpGet().m]?hlpGet().m:'once';



function home(c){const L=c.lv;const C=D_CLS[c.cls];let h='<div class="wrap">\u0002',HX='',HERO='';
if(c.seenLv==null||c.seenLv>L)c.seenLv=L;const up=L>c.seenLv;
if(PV){const X=myXp(c),r=xpRate(c);const pc=X?Math.round(X.cur/X.max*100):0,rp=X&&X.rest?Math.min(100-pc,Math.round(X.rest/X.max*100)):0;const left=X&&r?Math.max(1,Math.round((X.max-X.cur)/r*60)):0;
const mx=L>=60;const xa=X&&X.t&&Date.now()-X.t>30*60e3?' · '+armAgo(X.t):'';
if(X)HX='<div class="pvst"><b>레벨 '+L+'</b><span class="pvx'+(mx?' mx':'')+'" role="progressbar" aria-label="경험치" aria-valuenow="'+(mx?100:pc)+'"><i style="width:'+(mx?100:pc)+'%"></i>'+(rp&&!mx?'<u style="left:'+pc+'%;width:'+rp+'%"></u>':'')+'<em>'+(mx?'만렙 · 경험치는 더 안 쌓여요':X?'경험치 '+pc+'%'+(rp?' · 휴식 +'+rp+'%':'')+xa:'게임에서 불러오면 경험치가 보여요')+'</em></span>'+(left?'<small>다음 레벨<br><b>약 '+pvHm(left)+'</b></small>':'')+'</div>'}
else if(L<60&&myXp(c)){const X=myXp(c),pc=Math.round(X.cur/X.max*100);HX='<div class="hxl" title="게임에서 불러온 경험치"><i style="width:'+pc+'%"></i><span>경험치 '+pc+'%'+(X.rest?' · 휴식 '+Math.round(X.rest/X.max*100)+'%':'')+'</span></div>'}
const wide=window.innerWidth>=1000;
if(PVE){}else if(up)h+='<div class="lvup"><b>🎉 레벨 '+L+' 달성!</b><button class="btn sm" data-a="lvseen">확인</button></div>';
const sec=L<60&&routeOf(c).find(S=>L>=S.a&&L<=S.b);const i1=h.length;
let QW='';if(L>=60)QW=endWin(c);
else if(sec){const P=nowPlan(c,sec);const PS=planStats(c,P);const all=PS.all,dn=PS.dn;
const ql=c.ql||{};const gOk=y=>!y.done&&!y.prof&&y.q.min<=L&&!ql[y.q.id],tOk=y=>!y.done&&!y.prof;const HB=stHubs(c);
const next=HB?HB.slice(0,3).map(x=>({nm:x.place.replace(/ \(\d+, \d+\)$/,''),sub:x.zone,again:x.again,g:x.g,t:x.t}))
:P.filter(x=>x.get.some(gOk)||x.turn.some(tOk)).slice(0,3).map(x=>{const m=x.n.match(/^(.*?) \((\d+), (\d+)\)$/);return {nm:x.npc?x.npc+' 근처':m?m[1]:x.n,sub:x.z+(x.npc?' '+x.n:''),again:x.again,g:x.get.filter(gOk).length,t:x.turn.filter(tOk).length}});
const lk=x=>(x.g?'<span class="wqx"><img src="img/qget.png" alt="받기">'+x.g+'</span>':'')+(x.t?'<span class="wqx"><img src="img/qturn.png" alt="반납">'+x.t+'</span>':'');const x0=next[0];
QW=wwin({c:'hqw',p:icBg(ICO('inv_misc_map_01'),'wwp'),t:'지금 할 일',r:all?dn+' / '+all:'',b:(HX||'')+(x0?wPar({i:x0.g?'':'<img class="qm" src="img/qturn.png" alt="">',t:esc(x0.nm),s:esc(x0.sub)+(x0.again?' · 다시 들르기':'')+' '+lk(x0),b:['퀘스트 보기','tab','quest']}):wPar({t:'이 구간 퀘스트 끝',s:'레벨을 올리면 다음 지역이 열려요',b:['퀘스트 보기','tab','quest']}))
+(next.length>1?'<div class="wnxt">'+next.slice(1).map((x,i)=>'<button data-a="tab" data-k="quest"><i>'+(i+2)+'</i><span class="m"><b>'+esc(x.nm)+'</b><small>'+esc(x.sub)+(x.again?' · 다시 들르기':'')+'</small></span>'+lk(x)+'</button>').join('')+'</div>':'')})}
else QW=wwin({c:'hqw',p:icBg(ICO('inv_misc_map_01'),'wwp'),t:'지금 할 일',b:(HX||'')+wPar({t:'레벨 '+L,s:'이 레벨 동선 자료가 없어요 · 퀘스트 탭 지도에서 찾아보세요',b:['퀘스트 보기','tab','quest']})});
const ls=(C?C.learns:[]).filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=c.trn!=null?c.trn:L-2;const todo=ls.filter(l=>l[0]>from&&l[0]<=L);const nextLearn=ls.find(l=>l[0]>L);
const U=upRowsOf(c,upgrades(c,L,ui.ifil||'ok'),[]).rows;
const D=dgRank(c);
const tip=[[5,'전문기술(수습)을 배울 수 있어요'],[10,'전문기술 숙련 등급과 특성이 열려요'],[20,'전문기술 전문 등급을 배울 수 있어요'],[35,'전문기술 장인 등급을 배울 수 있어요'],[40,(c.cls==='paladin'||c.cls==='warlock')?'직업 탈것 퀘스트와 이중 특성이 열려요':'탈것(훈련 100골드, 말 함께 받음)과 이중 특성이 열려요'],[60,'만렙! 빠른 탈것 훈련은 1,000골드 · 던전 장비와 레이드 준비']].find(t=>t[0]>=L&&t[0]<=L+3);
const row=(ic,t,sub,a,k,right,dim)=>'<div class="trow'+(dim?' dim':'')+'" data-a="'+a+'" data-k="'+k+'"><img class="ti" src="'+ic+'" alt=""><span class="m"><b>'+t+'</b><span>'+sub+'</span></span>'+(right||'')+'<span class="r">›</span></div>';
const tile=(ic,t,big,sub,a,k,btn,dim)=>'<div class="htile'+(dim?' dim':'')+'" data-a="'+a+'" data-k="'+k+'"><span class="hth"><img src="'+ic+'" alt=""><b>'+t+'</b></span><span class="hbig">'+big+'</span><small>'+sub+'</small>'+(btn||'')+'</div>';
const PT=pfHomeTile(c),LD=lvTodo(c,1);const i2=h.length;const RW=[];const cnt=(n,u)=>'<span class="cn">'+n+'<i>'+u+'</i></span>';
if(U.length)RW.push(trk({i:itIcon(U[0].it),t:'장비 바꾸기',s:'<span class="q'+U[0].it.q+'">'+esc(U[0].it.nm)+'</span> <em>+'+gNum(U[0].g)+'</em>',a:'tab',k:'gear',r:cnt(U.length,'칸')}));
if(D.length)RW.push(trk({i:icBg('img/eye.png','rd'),t:'던전 가기',s:esc(D[0].ko)+(D[0]._v.g?(D[0]._v.g1?' · 좋은 템 <em>'+D[0]._v.g1+'개</em>':' · 둘째 특성 템 <em>'+D[0]._v.g+'개</em>'):''),a:'dgo',k:D[0].slug,r:cnt(D.length,'곳')}));
LD.rows.filter(x=>!x.dim).forEach(x=>RW.push(trk({i:icBg(x.ic,/^img\//.test(x.ic)?'rd':''),t:x.t,s:x.s,a:x.a,k:x.k,r:x.r})));
if(PT)RW.push(trk({i:PT.k?pIco(PT.k):icBg('img/ui-prof.png','rd'),t:'전문기술',s:PT.sub,a:'mgo',k:'prof'+(PT.k?':'+PT.k:''),r:PT.dim?'':'<span class="cn">'+PT.big+'</span>',dim:PT.dim}));
{const ms=msRows(c);if(ms)RW.push('<details class="msf" data-tg="msf"'+(ui.msf?' open':'')+'><summary>'+icBg(ICO('inv_misc_pocketwatch_02'))+'<span class="m"><b>레벨 '+L+' 준비물</b><small>탈것·레이드처럼 한 번만 하면 되는 것</small></span><i class="wgo dn"></i></summary>'+ms+'</details>')}
let RP='';if(PVE&&L>=58){wclLoad();const W=wclOf(c.cls,c.spec);const T0=c.tal&&c.tal.cls===c.cls&&Object.keys(c.tal.r||{}).length?c.tal.r:null;const B=W&&W.t.top[0]?W.t.top[0][1]:null;
const df=B&&T0?[...new Set([...Object.keys(B),...Object.keys(T0)])].filter(k=>(B[k]||0)!==(T0[k]||0)).length:-1;const dc=dopeCost(c);
const m=(ic,t,v,k)=>'<button data-a="rprep" data-k="'+k+'">'+icBg(ICO(ic),'rd')+'<b>'+t+'</b><small>'+v+'</small></button>';
RP='<div class="wrp"><span class="wrph">레이드 준비</span>'+m('inv_potion_54','도핑',dc!=null?(dc>0?'살 것 <em>'+ahShortG(dc)+'</em>':'✓ 다 챙김'):'목록과 값','buy')
+m('inv_misc_book_11','상위권 특성',df<0?(W?W.t.top[0][0]+'%가 찍음':'빌드 보기'):df?'<em>'+df+'칸</em> 달라요':'✓ 똑같아요','tal')+m('trade_engraving','마부',W?'상위권 것 보기':'추천 보기','ench')+'</div>'}
const TW=wwin({c:'hts',p:icBg(ICO('inv_misc_note_06'),'wwp'),t:LD.up?'레벨 '+L+' 달성!':'할 일',r:LD.up?'<button class="btn sm" data-a="lvseen">확인</button>':(L<60?'<button class="btn sm ghost" data-a="lv+">레벨 올랐어요</button>':'')+'<button class="btn sm ghost" data-a="stuck">막혔어요?</button>',b:'<div class="wtrks">'+RW.join('')+'</div>'+RP});
if(!PV)try{h+=townCard(c)}catch(e){}
const i3=h.length;const adC=(PV?pvTabs(c):chgCard(c)+playCard(c)+jlCard(c)+notesList(c)+repCard(c)+addonCard(c))+'<button class="syl'+(syOn()?' on':'')+'" data-a="chars">'+(SBX?'📱💻 시험용 칸 · 기기 연동 꺼짐':syOn()?'📱💻 기기 연동 켜짐'+(SY.bid?' · 코드 끝 '+esc(SY.bid.slice(-4).toUpperCase()):'')+(SY.err?' · ⚠ '+esc(SY.err):SY.at?' · '+armAgo(SY.at)+' 맞춤':''):'📱💻 휴대폰·컴퓨터 자동 연동 켜기')+' ›</button>';
if(window.innerWidth>=1000){const hq=h.slice(i1,i2),td=h.slice(i2,i3);h=h.slice(0,i1);let qlC='',gC='',dC='';const ql=c.ql||{};const ids=Object.keys(ql).map(Number);
if(ids.length&&QDB){const R=ids.filter(id=>ql[id]===2&&QDB.has(id)).map(id=>QDB.get(id));const G={};R.forEach(q=>{const z=(q.r&&q.r[1])||q.z;G[z]=(G[z]||0)+1});
qlC+='<div class="card hpc"><div class="hd"><h3>🎒 퀘스트창</h3><button class="more" data-a="hgo" data-k="log"><b>'+ids.length+'/'+QL_MAX+'</b> 보기 ›</button></div><p class="note">반납 가능 <b>'+R.length+'</b>개 · 하는 중 '+(ids.length-R.length)+'개</p>'
+(R.length?'<div class="hpz">'+Object.entries(G).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([z,n])=>'<span>'+esc(z)+' <b>'+n+'</b></span>').join('')+'</div>':'')+'</div>'}
else qlC+='<div class="card hpc"><div class="hd"><h3>🎒 퀘스트창</h3></div><p class="note">게임 퀘스트창을 가져오면 반납할 곳·정리할 퀘스트를 알려 줘요.</p><button class="btn sm ghost" data-a="imp">🧩 게임에서 불러오기</button></div>';
if(U.length)gC+=wwin({c:'np hgw',t:'바꾸면 좋은 장비',r:'<button class="btn sm ghost" data-a="tab" data-k="gear">'+U.length+'칸 모두</button>',b:'<div class="wtrks">'+U.slice(0,5).map(x=>trk({i:itIcon(x.it),t:'<span class="q'+x.it.q+'">'+esc(x.it.nm)+'</span>',s:SLOT_KO[x.slot]+' · '+esc(srcTxtF(x.it,c)),a:'cmpq',k:x.slot+':'+x.it.id,r:'<span class="cn up">+'+gNum(x.g)+'</span>'})).join('')+'</div>'});
if(D.length)dC+=wwin({c:'np hdw',t:'지금 갈 만한 던전',r:'<button class="btn sm ghost" data-a="tab" data-k="dungeon">던전 보기</button>',b:'<div class="wtrks">'+D.map(d=>[d,dgState(c,d)]).sort((x,y)=>x[1].all-y[1].all).slice(0,4).map(([d,S])=>trk({i:'<span class="ic" style="background-image:url('+DG_IMG(d.slug)+'),url(img/eye.png)"></span>',t:esc(d.ko),s:d.lo+'–'+d.hi+'레벨'+(S.Q.length?' · 퀘스트 '+S.done.length+'/'+S.Q.length:'')+(S.inLog.length?' · 퀘스트창 '+S.inLog.length:''),a:'dgo',k:d.slug,r:d._v&&d._v.g?'<span class="cn up">'+(d._v.g1||d._v.g)+'<i>개 '+(d._v.g1?'좋은 템':'둘째 특성')+'</i></span>':''})).join('')+'</div>'});
h+='<div class="hcols"><div>'+QW+hq+qlC+dC+'</div><div>'+TW+td+gC+adC+'</div></div>'}
else h=h.slice(0,i1)+QW+TW+h.slice(i1,i3)+adC;
return h.replace('\u0002',()=>HERO)+'</div>'}
function dopeCost(c){try{if(!WCL||!AHS.idx)return null;const H=ahHouse(c);const B=H&&AHS.hs[H.k];if(!B||!B.s)return null;const M=ahMap(H.k),S=ahStats(H.k),Q=c.ahbuy&&typeof c.ahbuy==='object'?c.ahbuy:{};let t=0;
ahBuyList(c.cls,c.spec).core.forEach(([id,d])=>{const n=Q[id]!=null?Math.max(0,+Q[id]||0):d;const nd=Math.max(0,n-((c.bag||{})[id]||0)-((c.bank||{})[id]||0));if(!nd)return;const cu=M.get(id),st=S.get(id);if(cu){const C=ahCost(cu,nd);t+=C.cost+(C.short?C.short*cu.p[cu.p.length-1]:0)}else if(st)t+=(ahRef(st)||0)*nd});return t}catch(e){return null}}
const ahShortG=cp=>cp>=1e4?Math.round(cp/1e4)+'<i>골드</i>':Math.max(1,Math.round(cp/100))+'<i>실버</i>';
function pfHomeTile(c){if(typeof PROFS==='undefined'||c.lv<5)return null;
const A=PROFS.filter(p=>(c.profs||[]).includes(p.ko)||pfSk(c,p).has).map(p=>{const S=pfSk(c,p);const sk=S.v||0;return {p,sk,cap:pfCap(sk,S.mx)}});
if(!A.length)return {k:'',big:'–',sub:'배울 전문기술 고르기',dim:1};
const T=A.filter(x=>x.sk<300).sort((a,b)=>a.sk-b.sk)[0];
if(!T)return {k:A[0].p.id,big:'✓',sub:esc(A.map(x=>x.p.ko).join(' · '))+' 300',dim:1};
let now='';try{const P=pfRoute(T.p);
if(T.sk>=T.cap&&T.cap<300)now='다음 등급 배우기';
else if(P.k==='g'){const G=P.gather||[];let i=G.length-1;while(i>0&&+G[i][0]>T.sk)i--;if(G[i])now=G[i][1]}
else{const R=pfRem(P,T.sk,300);const cur=R.find(x=>x.n&&x.a<=Math.max(T.sk,1)&&T.sk<x.b)||R.find(x=>x.n);if(cur)now=String(cur.s[2]).split(/\s*→\s*/).pop().replace(/\s*\(.*$/,'')}}catch(e){}
return {k:T.p.id,big:T.sk+'<i>/'+T.cap+'</i>',sub:esc(T.p.ko)+(now?'<span class="wd"> · '+esc(now)+'</span>':'')}}
function endSteps(c){const R=typeof D_METH!=='undefined'&&D_METH.road;if(!QDB)qdbLoad();const S=[];const pr=p=>p?[p[0],p[1]]:null;
if(R&&QDB){const ub=mQp(c,R.ubrs.q),on=mQp(c,R.ony.q),X=mT1(c),P=c.t1q||{};const ok=p=>!!p&&p[0]===p[1];
const qs=(p,lv)=>!p?lv+'레벨부터':ok(p)?'끝냈어요':p[0]+'/'+p[1]+' 끝냄'+(p[2]?' · 다음 「'+esc(p[3])+'」':'');
S.push([ok(ub),'inv_misc_key_08','상층 열쇠 「승천의 인장」',qs(ub,R.ubrs.lv),'상층 열쇠',pr(ub)]);
S.push([ok(on),'inv_misc_head_dragon_01','오닉시아 입장 「비룡불꽃 아뮬렛」',qs(on,R.ony.lv),'오닉시아',pr(on)]);
S.push([false,'inv_chest_cloth_03','0.5티어 연계','0티어 세트를 내고 바꾸는 4부 연계','0.5티어',null]);
if(X&&X.T.q){const N=X.T.q.length,n=X.T.q.filter(r=>(P[r[0]]|0)===3).length;S.push([!!N&&n===N,'inv_helmet_10','T1 부위 퀘스트'+(X.st?' 「'+esc(((typeof t1Var==='function'&&t1SetOf(t1Var(c.cls,c.spec)))||{}).n||X.st[0])+'」':''),n+'/'+N+' 받음','T1 부위',[n,N]])}}
return S}
function wwin(o){return '<section class="ww'+(o.c?' '+o.c:'')+'"><header class="wwt">'+(o.p||'')+'<b>'+o.t+'</b>'+(o.r?'<span class="wwr">'+o.r+'</span>':'')+'</header><div class="wwb">'+o.b+'</div></section>'}
function trk(o){return '<div class="wtrk'+(o.dim?' dim':'')+'"'+(o.a?' data-a="'+o.a+'" data-k="'+o.k+'"':'')+'>'+o.i+'<span class="m"><b>'+o.t+'</b>'+(o.s?'<small>'+o.s+'</small>':'')+'</span>'+(o.r||(o.a?'<i class="wgo"></i>':''))+'</div>'}
const icBg=(u,c)=>'<span class="ic'+(c?' '+c:'')+'" style="background-image:url('+u+')"></span>';
function medRow(L,on,a,cls){return '<div class="med n'+L.length+(cls?' '+cls:'')+'">'+L.map(x=>'<button class="'+(on===x[0]?'on':'')+'" data-a="'+a+'" data-k="'+x[0]+'"'+(x[4]?' title="'+x[4]+'"':'')+'>'+gic(x[1],'lg')+'<span>'+x[2]+'</span>'+(x[3]!==''&&x[3]!=null?'<b class="medn">'+x[3]+'</b>':'')+'</button>').join('')+'</div>'}
function miniHero(o){return '<section class="hhero sm"><p class="hk">'+o.k+'</p><div class="hr">'+(o.i||'')+'<div class="ht"><h2>'+o.t+'</h2>'+(o.s?'<p class="hs">'+o.s+'</p>':'')+'</div>'+(o.b?'<button class="btn hgo" data-a="'+o.b[1]+'" data-k="'+o.b[2]+'">'+o.b[0]+'</button>':'')+'</div>'+(o.p&&o.p[1]?'<div class="hp"><i style="width:'+Math.round(o.p[0]/o.p[1]*100)+'%"></i></div>'+(o.pt?'<p class="hpt">'+o.pt+'</p>':''):'')+'</section>'}
function homeHero(o){return '<section class="hhero"><p class="hk">'+(o.k||'지금 할 일 · 레벨 '+me().lv)+'</p><h2>'+o.t+'</h2>'+(o.s?'<p class="hs">'+o.s+'</p>':'')+(o.p&&o.p[1]?'<div class="hp" role="progressbar" aria-valuenow="'+o.p[0]+'" aria-valuemax="'+o.p[1]+'"><i style="width:'+Math.round(o.p[0]/o.p[1]*100)+'%"></i></div>':'')+(o.b?'<button class="btn hgo" data-a="'+o.b[1]+'" data-k="'+o.b[2]+'">'+o.b[0]+'</button>':'')+(o.x||'')+'</section>'}
function wPar(o){return '<div class="wpar">'+(o.i||'<img class="qm" src="img/qget.png" alt="">')+'<div class="m"><h2>'+o.t+'</h2>'+(o.s?'<p>'+o.s+'</p>':'')+(o.p&&o.p[1]?'<div class="wpb"><i style="width:'+Math.round(o.p[0]/o.p[1]*100)+'%"></i><span>'+o.p[0]+' / '+o.p[1]+'</span></div>':'')+'</div>'+(o.b?'<button class="btn" data-a="'+o.b[1]+'" data-k="'+o.b[2]+'">'+o.b[0]+'</button>':'')+'</div>'}
function endWin(c){const S=endSteps(c),nx=S.findIndex(x=>!x[0]),x=S[nx],dn=S.filter(x=>x[0]).length;const port=icBg(ICO('inv_misc_head_dragon_01'),'wwp');
if(!S.length)return wwin({c:'hqw',p:port,t:'만렙 여정',b:'<p class="note">퀘스트 자료를 불러오는 중이에요…</p>'});
const m=x&&x[2].match(/^(.*?)\s*「(.*)」$/);
return wwin({c:'hqw',p:port,t:'만렙 여정',r:dn+' / '+S.length,b:'<div class="jny">'+S.map((x,i)=>'<button class="jn3'+(x[0]?' dn':i===nx?' nx':'')+'" data-a="mgo" data-k="quest:eff" title="'+x[2]+'"><span class="rg" style="--p:'+(x[0]?100:x[5]&&x[5][1]?Math.round(x[5][0]/x[5][1]*100):0)+'"><span class="ic" style="background-image:url('+ICO(x[1])+')"></span></span><b>'+x[4]+'</b><small>'+(x[0]?'끝냄':x[5]?x[5][0]+'/'+x[5][1]:'4부')+'</small></button>').join('')+'</div>'
+(x?wPar({t:x[4]||x[2],s:/다음 /.test(x[3])?'다음 '+x[3].replace(/^.*?다음 /,''):(m?'「'+m[2]+'」 · ':'')+x[3],p:x[5],b:['이어서 하기','mgo','quest:eff']}):wPar({t:'레이드 준비 끝',s:'남은 건 레이드 장비예요',b:['로드맵 보기','mgo','gear:rm']}))
+'<div class="wwf"><button class="lnk" data-a="mgo" data-k="gear:rm">레이드 장비 로드맵</button><button class="lnk" data-a="mgo" data-k="quest:rec">남은 레벨업 퀘스트</button></div>'})}
function endHero(c){const S=endSteps(c),x=S.find(x=>!x[0]);if(!S.length)return homeHero({k:'만렙',t:'만렙 할 일',s:'퀘스트 자료를 불러오는 중이에요'});if(!x)return homeHero({k:'만렙',t:'레이드 준비 끝',s:'남은 건 레이드 장비예요',b:['장비 로드맵 보기','mgo','gear:rm']});
const m=x[2].match(/^(.*?)\s*「(.*)」$/);return homeHero({t:x[4]||x[2],s:(m&&!/다음 /.test(x[3])?'「'+m[2]+'」 · ':'')+x[3],p:x[5],b:['이어서 하기','mgo','quest:eff']})}
function endHome(c){const S=endSteps(c);
const dn=S.filter(x=>x[0]).length,nx=S.findIndex(x=>!x[0]);
let h='<div class="card hq hend"><div class="hd"><h3>만렙 여정</h3><button class="more" data-a="mgo" data-k="quest:eff">'+(S.length?'<b>'+dn+'/'+S.length+'</b> ':'')+'전부 ›</button></div>';
if(!S.length)return h+'<p class="note">퀘스트 자료를 불러오는 중이에요…</p></div>';
h+='<div class="jny">'+S.map((x,i)=>'<button class="jn3'+(x[0]?' dn':i===nx?' nx':'')+'" data-a="mgo" data-k="quest:eff" title="'+x[2]+'"><span class="rg" style="--p:'+(x[0]?100:x[5]&&x[5][1]?Math.round(x[5][0]/x[5][1]*100):0)+'"><span class="ic" style="background-image:url('+ICO(x[1])+')"></span></span><b>'+x[4]+'</b><small>'+(x[0]?'끝냄':x[5]?x[5][0]+'/'+x[5][1]:'4부')+'</small></button>').join('')+'</div>'
+'<div class="hendf"><button class="lnk" data-a="mgo" data-k="gear:rm">레이드 장비 로드맵 ›</button><button class="lnk mute" data-a="mgo" data-k="quest:rec">남은 레벨업 퀘스트 ›</button></div>';
return h+'</div>'}



const ownedOf=(c,id)=>c.bag&&c.bag[id]?'bag':c.bank&&c.bank[id]?'bank':null;
const ownTag=(c,id)=>{const o=ownedOf(c,id);return o?'<span class="owt">'+(o==='bag'?'🎒 가방에 있어요':'🏦 은행에 있어요')+'</span>':''};

const TOWN_CAP=new Set(['스톰윈드','아이언포지','다르나서스']);
function townOf(zone,xy){if(!zone)return null;if(TOWN_CAP.has(zone))return zone;if(!xy)return null;const x=Array.isArray(xy)?xy[0]+','+xy[1]:String(xy);const h=qHub(zone,{xy:x,gz:zone,gv:''});return h&&h[1]<50?h[0]+' · '+zone:null}
function townCard(c){if(!QDB){qdbLoad();return ''}if(!WLD)wldLoad();const L=c.lv;const T=new Map();const add=(town,k,v)=>{if(!town)return;let t=T.get(town);if(!t){t={town,cap:TOWN_CAP.has(town),e:{}};T.set(town,t)}(t.e[k]=t.e[k]||[]).push(v)};
const rt=myRoute(c);const here=new Set(rt.zs);if(c.lpos&&c.lpos.z)here.add(c.lpos.z);
for(const [id,v] of Object.entries(c.ql||{})){if(v!==2)continue;const X=QDB.get(+id);if(!X||!X.r||!X.r[2])continue;add(townOf(X.r[1]||X.z,X.r[2]),'turn',{id:+id,nm:X.n})}
if(L<60){if(!ui._st)try{recView(c)}catch(e){}(ui._st||[]).slice(0,12).forEach(s=>{if(s.type!=='get')return;const tw=townOf(s.zone,s.xy);s.items.forEach(it=>add(tw,'get',{id:it.q.id,nm:it.q.nm}))})}
{const C=D_CLS[c.cls];const ls=(C?C.learns:[]).filter(l=>(!l[4]||l[4]==='alliance')&&(!l[7]||l[7]===c.race));const from=c.trn!=null?c.trn:L-2;const todo=ls.filter(l=>l[0]>from&&l[0]<=L);
if(todo.length&&WLD)((WLD.tr||{})[c.cls]||[]).forEach(t=>{const tw=townOf(t[1],t[2]);if(tw&&(here.has(t[1])||TOWN_CAP.has(t[1])))add(tw,'learn',{n:new Set(todo.map(l=>l[1])).size ,who:t[0],names:[...new Set(todo.map(l=>l[1]))]})})}
{const up=Object.entries(c.profLv||{}).filter(([,v])=>v&&v[1]<300&&v[0]>=v[1]-5);if(up.length)TOWN_CAP.forEach(z=>up.forEach(([nm,v])=>add(z,'prof',{nm,cur:v[0],max:v[1]})))}
{const R=c.bag&&BAGDB?bagSort(c):null;if(c.bag&&!BAGDB)bagDbLoad();if(R){const sb=R.G.sell.concat(R.G.done.filter(x=>x.I.sell>0)).filter(x=>x.where==='bag');const bk=R.G.bank.filter(x=>x.where==='bag');
if(bk.length)TOWN_CAP.forEach(z=>add(z,'bank',{n:bk.length}));ui._townSell=sb.length?{n:sb.length,sum:sb.reduce((n,x)=>n+x.I.sell*x.n,0)}:null}}
const W={turn:3,get:2,learn:3,prof:2,bank:1,sell:0};
let L2=[...T.values()].map(t=>{let sc=0;for(const k in t.e)sc+=W[k]*(k==='learn'||k==='bank'?1:t.e[k].length);if(t.e.learn)t.e.learn=[t.e.learn[0]];const zn=t.town.split(' · ').pop();return Object.assign(t,{sc,near:here.has(zn)})}).filter(t=>t.sc>0);
const own=CAPITAL[c.race]||'스톰윈드';L2.sort((a,b)=>(b.near-a.near)||(b.sc-a.sc)||((b.town===own)-(a.town===own)));
['learn','prof','bank'].forEach(k=>{let on=0;L2.forEach(t=>{if(t.e[k]){if(on)delete t.e[k];on=1}})});L2=L2.filter(t=>Object.keys(t.e).length);const nT=L2.length;
if(!ui.townAll){const nr=L2.filter(t=>t.near&&!t.cap).slice(0,2);const cp=L2.filter(t=>t.cap).sort((a,b)=>b.sc-a.sc)[0];const rest=L2.filter(t=>!nr.includes(t)&&t!==cp);L2=nr.concat(cp?[cp]:[]);while(L2.length<3&&rest.length)L2.push(rest.shift())}else L2=L2.slice(0,8);
if(!L2.length&&!ui._townSell)return '';
if(ui._townSell&&L2[0])L2[0].e.sell=[ui._townSell];
if(!L2.length)return '';
const qa=L=>L.slice(0,3).map(x=>'<button class="lnk" data-a="qopen" data-k="'+x.id+'">'+esc(x.nm)+'</button>').join(PV?'<i class="sep">·</i>':', ')+(L.length>3?' 외 '+(L.length-3)+'개':'');
const line=(ic,txt)=>'<li><span class="ti">'+ic+'</span><span>'+txt+'</span></li>';
const lk=(k,lab,n,txt)=>'<li class="tk"><span class="k k-'+k+'">'+lab+'</span><b class="c">'+n+'</b><span class="v">'+txt+'</span></li>';
let h='<div class="card town"><div class="hd"><h3>🏘️ 마을 들를 때 할 일</h3>'+(nT>3?'<button class="more" data-a="townall">'+(ui.townAll?'접기':'더 보기')+'</button>':'')+'</div>';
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
else if(op==='learn'){const l=e.learn[0];x='<p class="tkx"><b>'+esc(l.who)+'</b>에게 배울 기술'+(t.cap?' <small class="mute">다른 대도시 교관도 똑같이 가르쳐요</small>':'')+'</p><div class="tkc">'+l.names.map(n=>'<span>'+esc(n)+'</span>').join('')+'</div><button class="tkb" data-a="goc" data-k="learn">특성 탭 「기술 습득」에서 보기 ›</button>'}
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
let BAGDB=null,BAGL=false;

let FPN=null;

let _RGN=null;



let QIX=null,QIX_SRC=null;


const iqCmp=(a,b)=>{const rk=s=>s===1||s===2?0:s===0?1:2;return rk(a.s)-rk(b.s)||(a.X.lv||0)-(b.X.lv||0)||String(a.X.n).localeCompare(String(b.X.n),'ko',{numeric:true})};

const IC_Q='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#2a241b"/><text x="16" y="23" font-size="20" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8a7a5a">?</text></svg>');



function myRoute(c){const L=c.lv;const R=routeOf(c);const S=R.find(S=>L>=S.a&&L<=S.b)||R.find(S=>S.a>L);const N=S?R[R.indexOf(S)+1]:null;
const zs=new Set([].concat(S?S.z.split(' · '):[],N&&N.a<=L+3?N.z.split(' · '):[]));const q=new Set([].concat(S?S.q.map(x=>x.id):[],N&&N.a<=L+3?N.q.map(x=>x.id):[]));
return {zs,q,dg:new Set(c.pdg||[])}}
const onRouteQ=(rt,q)=>!!q&&(rt.q.has(q)||(QDB&&QDB.get(q)&&rt.zs.has(QDB.get(q).z)));

function bagUps(c){const w=wOf(c);const out=[];const seen=new Set();
[['bag',c.bag||{}],['bank',c.bank||{}]].forEach(([where,B])=>Object.keys(B).forEach(k=>{const id=+k;const it=IT.get(id);if(!it||seen.has(id)||!usable(it,c)||(it.lv>c.lv&&!it.est&&!it.nr) ||Object.values(c.eq||{}).includes(id))return;
let best=null;SLOTS.forEach(([sl])=>{if(!fits(it,sl,c)||offLocked(c,sl))return;const cur=eqIt(c,sl);if(cur&&cur.id===id)return;const {g,base}=swapG(c,it,sl,w);if(g>.5&&(!best||g>best.g))best={it,slot:sl,g,base,where}});
if(best){seen.add(id);out.push(best)}}));
return out.sort((a,b)=>b.g-a.g)}

function stCur(c){if(!QDB)return null;if(ui.tab==='quest'&&ui.qmode==='rec'&&ui._st&&ui.pz==null)return ui._st;const pz=ui.pz;ui.pz=null;ui._st=null;try{recView(c)}catch(e){}finally{ui.pz=pz}return ui._st||null}
function stHubs(c){const ST=stCur(c);if(!ST)return null;const H=[],seen=new Set();const put=(s,g,t)=>{const k=s.zone+'|'+s.place;const l=H[H.length-1];if(l&&l.k===k){l.g+=g;l.t+=t;l.n+=s.items.length;l.xy=l.xy||s.xy||null;return}H.push({k,place:s.place,zone:s.zone,g,t,n:s.items.length,xy:s.xy||null,again:seen.has(k)});seen.add(k)};
ST.forEach(s=>{const g=s.items.filter(it=>it.type==='get').length,t=s.items.filter(it=>it.type==='turn').length;if(g||t)put(s,g,t)});if(!H.length)ST.forEach(s=>put(s,0,0));return H}


function pickOneQ(it){const S=(it.src||[]).map(i=>SRC[i]).filter(Boolean);if(!S.length||S.some(s=>s.k!==1))return 0; const qs=[...new Set(S.flatMap(s=>{const q=srcQid(s);return q?[q]:/^dg:/.test(s.href||'')?(IT_Q[it.id]||[]):[]}))];if(qs.length!==1)return 0;const ch=rwChoices(qs[0]);return ch.length>=2&&ch.includes(it.id)?qs[0]:0}
function rwChoices(id){const R=qRw(id);if(R&&R.ch&&R.ch.length)return R.ch.map(x=>x[0]);const d=dgOfQ(id);const q=d&&d.q.find(x=>x.id===id);return q&&q.choose&&q.rw.length>1?q.rw:[]}



const dif2=(a,b,c)=>b?diffHtml(a,b,c).replace('<span class="dif">','<span class="dif"><em>지금보다</em> '):'';
const SHDUP=(k,st)=>(k==='shit'&&Math.abs((st.hit||0)-(st.shit||0))<.01)||(k==='scrit'&&Math.abs((st.crit||0)-(st.scrit||0))<.01);
const dupSH=(k,st,w)=>(k==='shit'&&st.hit===st.shit&&(w.hit||0)>=(w.shit||0))||(k==='hit'&&st.hit===st.shit&&(w.shit||0)>(w.hit||0))||(k==='scrit'&&st.crit===st.scrit&&(w.crit||0)>=(w.scrit||0))||(k==='crit'&&st.crit===st.scrit&&(w.scrit||0)>(w.crit||0))||(w.heal&&!(w.sp>0)?(k==='sp'&&st.heal>=st.sp):(k==='heal'&&st.sp>=st.heal));

function itStats(it,c){if(!it||!it.st)return '';const w=wOf(c);const st=w.armor&&it.st.bar?Object.assign({},it.st,{armor:it.st.bar}):it.st;const ks=Object.keys(st).filter(k=>STAT_KO[k]&&st[k]&&!dupSH(k,st,w)&&!(k==='armor'&&!w.armor&&it.cs!=='4.6'));
if(!ks.length)return '';ks.sort((a,b)=>((w[b]||0)*Math.abs(st[b])+(b==='dps'?99:0))-((w[a]||0)*Math.abs(st[a])+(a==='dps'?99:0)));
return '<span class="its">'+ks.map(k=>{const v=st[k];const pct=/ %$/.test(STAT_KO[k]);const nm=k==='dps'?'초당 공격력':pct?STAT_KO[k].slice(0,-2):STAT_KO[k];const use=(w[k]||(k==='dps'&&(w.dps||w.rdps)))?'':' class="dim"';
return '<i'+use+'>'+nm+' '+(v<0?'−':'')+(k==='dps'||(pct&&Math.abs(v)%1)?Math.abs(v).toFixed(1):Math.round(Math.abs(v)))+(pct?'%':'')+'</i>'}).join('')+'</span>'}
function upRowsOf(c,nowU,soonU,farU){const BU=bagUps(c);const bagBy={};BU.forEach(x=>{if(!bagBy[x.slot])bagBy[x.slot]=x});
const soonBy={};soonU.forEach(x=>{soonBy[x.slot]=x});const farBy={};(farU||[]).forEach(x=>{farBy[x.slot]=x});
const nxOf=x=>{const ok=s=>s&&s.it.id!==x.it.id&&s.g>x.g+1;return ok(soonBy[x.slot])?soonBy[x.slot]:ok(farBy[x.slot])?farBy[x.slot]:null};
let rows=[];const used=new Set();
nowU.forEach(x=>{const b=bagBy[x.slot];if(b&&b.g>=x.g*.7){rows.push(Object.assign({bag:1},b));used.add(x.slot);return}rows.push(Object.assign({},x,{nx:nxOf(x)}));used.add(x.slot)});
BU.forEach(b=>{if(!used.has(b.slot)){rows.push(Object.assign({bag:1},b));used.add(b.slot)}});
rows.sort((a,b)=>(b.bag||0)-(a.bag||0)||(b.empty-a.empty)||b.g-a.g);
const later=soonU.filter(x=>!used.has(x.slot)).concat((farU||[]).filter(x=>!used.has(x.slot)&&!soonBy[x.slot])).sort((a,b)=>b.g-a.g);return {rows,later}}


function srcTxtF(it,c){const m=ui.ifil;if((m==='q'||m==='dg')&&it.src.length){const S=new Set(c?srcLeft(it,c):[]);const i=it.src.find(i=>SRC[i]&&srcCat(SRC[i])===m&&(!c||S.has(SRC[i])));if(i!=null)return srcTxt(Object.assign({},it,{src:[i]}),1)}return srcTxt(it,1)}

function upRow(c,x){const cur=eqIt(c,x.slot);return '<div class="row tap" data-a="cmpq" data-k="'+x.slot+':'+x.it.id+'">'+itIcon(x.it)+'<span class="m"><span class="sub">'+SLOT_KO[x.slot]+(cur?' · 지금: '+esc(cur.nm):'')+'</span><span class="nm">'+wishMark(c,x.it.id)+itName(x.it)+ownTag(c,x.it.id)+luckTag(x.it,c)+guideTag(x.it,c)+skTag(x.it,c)+bothTag(x.it)+(x.it.id>=200000?' <span class="tag fv" title="와우 포에버에서 새로 생긴 템">포에버 신규</span>':'')+((x.it.ob||x.it.lv)>=c.lv-1&&(x.it.ob||x.it.lv)<=c.lv?' <span class="tag new">🆕</span>':'')+'</span>'+itStats(x.it,c)+dif2(x.it,cur,c)+'<span class="sub">'+esc(srcTxtF(x.it,c))+' · '+(x.it.ob>x.it.lv||x.it.nr&&x.it.ob>1?x.it.ob+'레벨쯤 얻음':x.it.nr?'착용 레벨 제한 없음':'Lv '+x.it.lv)+'</span></span><span class="r">'+gainTag(x.g,x.base,x.empty)+'<br>'+infoBtn(x.it)+'</span></div>'}
const IFIL=[['q','퀘스트만','던전 없이 퀘스트 보상만'],['dg','던전만','던전 보스·던전 퀘스트만'],['ok','퀘스트+던전','퀘스트·던전·상인 (기본)'],['cr','제작 포함','퀘스트+던전에 제작템까지 — 경매장에서 살 수 있는 것, 직접 만들어야 하는 건 내 전문기술일 때만'],['rd','레이드','퀘스트·던전에 포에버 레이드(하이잘 정상·지하굴·오닉시아) 템까지 (만렙)'],['all','전체','경매장·제작·월드 드랍·명예 상인까지']];
const DOLL_L=['head','neck','shoulder','back','chest','wrist'],DOLL_R=['hands','waist','legs','feet','ring1','ring2','trink1','trink2'],DOLL_B=['main','off','ranged'];
const HEALER_NOTE={paladin:1,shaman:1,druid:1};
function offLocked(c,s){return s==='off'&&(!!(eqIt(c,'main')&&eqIt(c,'main').sl==='2h')||wsetOf(c)==='2h'&&!eqIt(c,'off'))}
function bestFor(c,slot,L,mode){const w=wOf(c);const cur=eqIt(c,slot);const other=slot==='ring1'?'ring2':slot==='ring2'?'ring1':slot==='trink1'?'trink2':slot==='trink2'?'trink1':null;const skip=other?c.eq[other]:slot==='off'?c.eq.main:slot==='main'?c.eq.off:null;
const base=slot==='main'?sc(cur,'main',w,c):sc(cur,slot,w,c);
const ng=c.nogo||[];const p1No=p1Out(c);return cands(c,slot,L,mode).filter(x=>x.it.id!==(cur&&cur.id)&&x.it.id!==skip&&!uqClash(c,x.it.id,slot)&&!ng.includes(x.it.id)&&!p1No(x.it)).map(x=>{const b=slot==='main'&&x.it.sl==='2h'?sc(cur,'main',w,c)+sc(eqIt(c,'off'),'off',w,c):base;return {it:x.it,s:x.s,g:x.s-b,base:b}}).filter(x=>x.g>.01).sort((a,b)=>b.g-a.g)}
const gNum=g=>g>=10?Math.round(g):g.toFixed(1);


function recChar(c,RL){const e=Object.assign({},c.eq||{});RL.rows.forEach(x=>{e[x.slot]=x.it.id});const m=e.main&&IT.get(+e.main);if(m&&m.sl==='2h')delete e.off;return Object.assign({},c,{eq:e})}
function dollWin(c,o){const rec=ui.gdm==='rec'&&o.RL.rows.length;const C=CINFO[c.cls];const r1=o.RL.rows.length?recChar(c,o.RL):c;const rS=r1===c?o.myS:Math.round(eqScore(r1)),rG=rS-o.myS;ui._rl=[c.id,Object.fromEntries(o.RL.rows.map(x=>[x.slot,x]))];const rc=rec?r1:c;const chg=rec?SLOTS.filter(([s])=>eqIt(rc,s)&&(!eqIt(c,s)||eqIt(c,s).id!==eqIt(rc,s).id)).length:0;let T=o.tot;if(rec){T=statTotals(rc);const ss=normST(setActSt(rc));for(const k in ss)if(k!=='armor')T[k]=(T[k]||0)+ss[k]}
const cell=s=>{const it=eqIt(c,s),lock=offLocked(rc,s),b=o.bb[s];const x=rec?eqIt(rc,s):it;const nw=rec?!!x&&(!it||it.id!==x.id):b&&!b.soon;
return '<button class="dc'+(x?'':' empty')+(rec&&!nw?' keep':'')+(rec&&nw?' new':'')+'" data-a="gtt" data-k="'+s+'"'+(lock?' disabled':'')+' aria-label="'+SLOT_KO[s]+(x?' '+esc(x.nm):' 비어 있음')+'">'
+(x?'<span class="ic lg q-'+x.q+'" data-tip="'+x.id+'" style="background-image:url('+(x.icUrl||ICO(x.ic))+')"></span>':'<span class="ic lg empty">'+(lock?'2H':SLOT_KO[s].replace(/ \d/,''))+'</span>')
+(nw&&!rec?'<i class="ua" aria-label="더 좋은 것 있음"></i>':nw&&rec&&b&&b.it.id===x.id?'<span class="up">+'+gNum(b.g)+'</span>':'')+'</button>'};
const v=(T,k)=>{const n=T[k]||0;return /%$/.test(STAT_KO[k])?Math.round(n*10)/10:Math.round(n)};const nm=k=>STAT_KO[k].replace(' 주문력','').replace('신성 주문 극대화','신성 극대화').replace('회피·막기 당할 확률 감소','숙련').replace('천벌·별빛섬광','천벌·별빛');
const S0=k=>{const hi=k==='hit'&&!isTank(c)&&!rec?hitInfo(c):null;return hi&&!hi.cast?hi.hit:v(T,k)};
const st=o.keys.map(k=>{const a=S0(k),d=rec?Math.round((v(T,k)-v(o.tot,k))*10)/10:0;return '<div><dt>'+nm(k)+'</dt><dd>'+a+(d?'<em class="'+(d>0?'p':'n')+'">'+(d>0?'+':'−')+Math.abs(d)+'</em>':'')+'</dd></div>'}).join('');
return wwin({c:'cw np'+(rec?' rec':''),t:'<span style="color:'+C[1]+'">'+esc(c.name||C[0])+'</span>',r:'<span class="wsp">'+esc(o.sp?o.sp.name:'')+' '+c.lv+'</span>',
b:'<div class="dsw" role="tablist"><button role="tab" class="'+(rec?'':'on')+'" data-a="gdm" data-k="now"><span>지금 장비</span><b>'+o.myS+'</b></button><button role="tab" class="'+(rec?'on':'')+'" data-a="gdm" data-k="rec"'+(o.RL.rows.length?'':' disabled')+'><span>추천 장비</span><b>'+rS+'</b>'+(rG>=1?'<em>+'+rG+'</em>':'')+'</button></div>'
+'<div class="armory"><div class="acol">'+DOLL_L.map(cell).join('')+'</div><div class="amid"><span class="crest" style="background-image:url('+ICO('classicon_'+c.cls)+')"></span><dl class="sts">'+st+'</dl></div><div class="acol">'+DOLL_R.map(cell).join('')+'</div></div><div class="abot">'+DOLL_B.map(cell).join('')+'</div>'
+(rec?'<p class="dnt">밝은 칸 '+chg+'개를 바꾼 모습이에요 · 누르면 비교</p>':o.RL.rows.length?'<p class="dnt"><i class="ua"></i> 더 좋은 것이 있는 칸 '+o.RL.rows.length+'개 · 누르면 비교</p>':'<p class="dnt">지금 장비가 제일 좋아요</p>')
+(o.nEq<o.nAll&&o.nFill?'<button class="btn sm ghost full" data-a="autofill">추천으로 빈 칸 채우기 ('+o.nFill+'칸)</button>':'')+(rec?'':hitCapHtml(c))})}
function whereWin(c,RL){const rows=RL.rows;if(!rows.length)return '';const P=upPlaces(c,rows.filter(x=>!x.bag));const used=new Set();const L=[];const bag=rows.filter(x=>x.bag);if(bag.length){bag.forEach(x=>used.add(x.slot));L.push({nm:'내 가방·은행',ic:gic('inv_misc_bag_08','pi'),a:'gsub',k:'bag',its:bag})}
P.map(g=>g).sort((a,b)=>b.g-a.g).forEach(g=>{const its=g.its.filter(x=>!used.has(x.slot));if(!its.length)return;its.forEach(x=>used.add(x.slot));const dg=g.a==='dgo';L.push({nm:g.nm.replace(/ · \d+–\d+$/,'').replace(/^퀘스트 「(.+)」.*$/,'$1'),sub:dg?'던전':g.a==='qopen'?'퀘스트':'',ic:dg?'<span class="ic pi" style="background-image:url('+DG_IMG(g.k)+'),url(img/eye.png)"></span>':g.a==='qopen'?icBg('img/qget.png','pi q'):gic('inv_misc_map_01','pi'),a:g.a,k:g.k,its})});
const rest=rows.filter(x=>!used.has(x.slot));if(rest.length)L.push({nm:'그 밖에',ic:gic('inv_misc_questionmark','pi'),its:rest});
L.forEach(g=>g.g=g.its.reduce((a,x)=>a+x.g,0));
const line=g=>'<div class="wplc"><div class="pis">'+g.its.slice(0,3).map(x=>'<button data-a="gtt" data-k="'+x.slot+'" aria-label="'+esc(x.it.nm)+' 비교">'+itIcon(x.it)+'</button>').join('')+(g.its.length>3?'<b>+'+(g.its.length-3)+'</b>':'')+'</div><'+(g.a?'button class="wph" data-a="'+g.a+'" data-k="'+esc(String(g.k))+'"':'div class="wph"')+'><span class="m"><b>'+esc(g.nm)+'</b><small>'+[g.sub,g.its.map(x=>SLOT_KO[x.slot].replace(/ \d/,'')).join('·')].filter(Boolean).join(' · ')+'</small></span><em>+'+gNum(g.g)+'</em>'+(g.a?'<i class="wgo"></i></button>':'<i class="wgo no"></i></div>')+'</div>';
const N=L.length>6?5:L.length;return wwin({c:'whw np',t:'어디서 얻나요',r:L.length+'곳 · '+rows.length+'칸',b:L.slice(0,N).map(line).join('')+(L.length>N?'<details class="mrp" data-tg="mrp"'+(ui.mrp?' open':'')+'><summary>나머지 '+(L.length-N)+'곳 더 보기<i class="wgo dn"></i></summary>'+L.slice(N).map(line).join('')+'</details>':'')})}
function ttBox(c,it,tag){if(!it)return '<div class="gtt empty"><small class="tgl">'+tag+'</small><p>비어 있어요</p></div>';if(!TIPD)tipLoad();const G=gameLines(it);const L=G?gTipGame(G,it,c):gTipLines(it,c);
return '<div class="gtt"><small class="tgl">'+tag+'</small><div class="th">'+itIcon(it)+'<b class="q'+it.q+'">'+esc(it.nm)+'</b></div>'+L.map(([t,k])=>k==='m'?'<div class="tm"><span>'+esc(t[0]||'')+'</span><span>'+esc(t[1]||'')+'</span></div>':'<div class="'+(k==='g'?'g':k==='bad'?'bad':k==='q'||k==='set'?'y':'')+'"'+(String(k).startsWith('c#')?' style="color:#'+k.slice(2)+'"':'')+'>'+esc(t)+'</div>').join('')+'</div>'}
function tipSheet(c,slot){const cur=eqIt(c,slot);const b=bestFor(c,slot,c.lv,ui.ifil||'ok')[0]; const r=ui.tab==='gear'&&ui._rl&&ui._rl[0]===c.id&&ui._rl[1][slot];const x=r||(b&&(b.g>.01||!cur)?b:null);
let h='<div class="sh" data-swslot="1"><h2>'+SLOT_KO[slot]+'</h2>'+slotNav(c,slot)+'<button class="x" data-a="close">✕</button></div>';
h+='<div class="tt2'+(x?'':' one')+'">'+ttBox(c,cur,'지금')+(x?ttBox(c,x.it,'추천'):'')+'</div>';
if(x)h+='<div class="ttr"><b>+'+gNum(x.g)+'점</b>'+dif2(x.it,cur,c)+'</div><div class="ttw">'+gic('inv_misc_map_01','pi')+'<span class="m"><small>얻는 곳</small><b>'+esc(srcTxt(x.it,1))+'</b></span><button class="btn sm ghost" data-a="wish" data-k="'+x.it.id+'">'+(isWish(c,x.it.id)?'찜함':'찜하기')+'</button></div><button class="btn full" data-a="equip" data-k="'+slot+'" data-id="'+x.it.id+'">얻었어요 · 착용으로 바꾸기</button>';
else h+='<p class="note" style="text-align:center">'+(cur?'이 칸은 지금 것이 제일 좋아요':'추천할 장비를 못 찾았어요')+'</p>';
return h+'<div class="ttb"><button class="btn ghost" data-a="slot" data-k="'+slot+'">다른 후보</button>'+(x?'<button class="btn ghost" data-a="cmpq" data-k="'+slot+':'+x.it.id+'">능력치 비교표</button>':'')+'</div>'}


const _wtip=new WeakMap();
function wTipW(w,c){if(!w||!c)return w;const k=c.cls+'/'+c.spec;const m=_wtip.get(w);if(m&&m.k===k)return m.r;const S=w.scrit||w.crit||0;const sp=c.spec||'';
const r=Object.assign({},w,{fap:/^feral/.test(sp)?(w.ap||0):0,hcrit:(c.cls==='priest'&&w.heal>0)||(c.cls==='paladin'&&sp==='holy')?S:0,kcws:c.cls==='druid'&&sp==='balance'?S:0,
kchw:c.cls==='shaman'&&sp==='restoration'&&w.heal>0?S:0,kclb:c.cls==='shaman'&&sp==='elemental-combat'?S:0,rhit:c.cls==='hunter'?(w.hit||0):0,
mhRef:c.cls==='rogue'&&sp==='combat'?2.8:c.cls==='shaman'&&sp==='enhancement'?4.0:c.cls==='warrior'&&sp==='arms'?3.8:0,mhT:c.cls==='shaman'?5.7:c.cls==='warrior'?3.0:3.5});_wtip.set(w,{k,r});return r}
function wOf(c){return wTipW(wOf_(c),c)}
function dspOn(c){return (c.lv||1)>=40&&c.spec2&&c.spec2!==c.spec}


const tpgK=c=>ui.dsp==='2'&&dspOn(c)?'tal2':'tal';

function dgRunOf(c){const s=c&&(ui.dgRun||{})[c.id];return s&&DG[s]&&((c.dk||{})[s]||{})._s?s:null}

function dgC2(c){return dspOn(c)?Object.assign({},c,{spec:c.spec2,tal:c.tal2||null,_dsp:2,_spec1:c.spec}):null}



const bothTag=it=>ui._both&&ui._both.has(it.id)?' <span class="lkt both" title="다른 특성에도 바꾸면 좋은 템이에요">🔁 두 특성 다</span>':'';
const RM_B=[10,15,20,25,30,35,40,45,50,55,58,60];
const SLC=Object.fromEntries(SLOTS.flatMap(s=>s[2].map(k=>[k,s[1].replace(/ \d$/,'')])));SLC['2h']='양손';SLC['1h']='한손';
function rmBands(L){const B=[];let a=Math.max(1,Math.min(60,L||1));for(const b of RM_B){if(b>a){B.push([a,b-1]);a=b}}B.push([60,60]);return B}
let _RMQ=null;
function rmUpQ(){if(_RMQ)return _RMQ;const M=new Map();if(!QDB)return M;const gear=new Set(ITEMS.filter(i=>i.sl).map(i=>i.nm));
for(const it of ITEMS){if(!it.sl||it.ph==='x'||!it.src||!it.src.length)continue;const S=it.src.map(i=>SRC[i]).filter(Boolean);if(!S.length||S.some(s=>s.k!==1))continue;
for(const s of S){const m=/quest[=\/](\d+)/.exec(s.href||'');const q=m&&QDB.get(+m[1]);if(!q||!q.t)continue;const need=q.t.filter(t=>t[0]==='수집'&&gear.has(t[1])).map(t=>t[1]);
if(need.length){const R0=q.r||q.g; M.set(it.id,{need,lv:Math.max(q.m||0,q.lv?q.lv-2:0),who:R0?R0[0]+(R0[1]?' · '+R0[1]:''):'',q:q.id,cls:q.cls||0});break}}}
{const G=new Set([...M.values()].map(u=>(u.who||'').split(' · ')[0]).filter(Boolean));const dl=[...M.values()].find(u=>/^델리아나/.test(u.who||''));if(dl)['Deliana','모크바르','Mokvar'].forEach(n=>G.add(n));
for(const it of ITEMS){if(!it.sl||M.has(it.id)||!it.src||!it.src.length)continue;const S=it.src.map(i=>SRC[i]);if(S.some(x=>!x||x.k!==1))continue;
if(S.every(x=>{const m=/^(.+)의 퀘스트$/.exec(x.label||x.qn||'');return m&&G.has(m[1])})){ const w0=it.nm.split(' ')[0];const sib=[...M.entries()].find(([id,u])=>u.cls&&IT.get(id)&&IT.get(id).nm.split(' ')[0]===w0);M.set(it.id,{need:[],lv:58,who:dl?dl.who:'',q:0,cls:sib?sib[1].cls:0})}}}
for(const o of setsIdx().S){const k=o.ps.find(it=>it&&M.has(it.id));if(!k)continue;const u=M.get(k.id);for(const it of o.ps)if(it&&!M.has(it.id)&&(it.src||[]).every(i=>SRC[i]&&SRC[i].k===1))M.set(it.id,{need:[],lv:60,who:u.who,q:0,cls:u.cls||0})}
return _RMQ=M}

const rmCls=(u,c)=>!u||!u.cls||!!(u.cls&(CLS_BIT[c.cls]||0));
let RMP=null;
const RM_SKIP=new Set(['bstd','t1q','bisPick','setPick2','gcIn','ql','mq','dq','fq','lpos','notes','dgp','qp','dk','trn','xp','rsSkip','pdg','dgpOld','rsPlan','taxi','prepOff','repOn','pfSk','enPlan','pfPlan','legDg','dgRuns','unkL','seenLv','qc','legP','legB','fpk','dgrs','sess','rsBack','rpbd','ms','lib','legC','jl','fsT','fsName','fav','ahH','_dsp','tbud','recMap','plan','lgRoute','frsp','miniStyle','mapStyle','dsAct','amst','_t','gearOn','rmgAdd','imported','armAt','armTs','gold','cmp', 'drole']);
const rmKey=(c,mode)=>JSON.stringify([Object.keys(c).filter(k=>!RM_SKIP.has(k)).sort().map(k=>[k,c[k]]),mode,!!QDB,ITEMS.length,RWD.size,QD.size]);
function rmPlan(c,mode){const key=rmKey(c,mode);if(RMP&&RMP[0]===key)return RMP[1];
const UQ=rmUpQ();const byNm=new Map();ITEMS.forEach(i=>{if(i.sl&&!byNm.has(i.nm))byNm.set(i.nm,i)});
const eff=new Map();UQ.forEach((u,id)=>{let lv=u.lv||60;for(const n of u.need){const x=byNm.get(n);if(x)lv=Math.max(lv,obOf(x,'all')||0)}eff.set(id,Math.min(60,lv))});
const t=Object.assign({},c,{eq:Object.assign({},c.eq||{})});const bands=[];
for(const [a,e] of rmBands(c.lv)){const pre=Object.assign({},t.eq);t.lv=e; const ex=[...eff].filter(([id,lv])=>lv>e||!rmCls(UQ.get(id),c)).map(([id])=>id);const picks=new Map();
for(let i=0;i<4;i++){const U=upgrades(t,e,mode,null,ex).filter(x=>x.g>=.5);if(!U.length)break;
for(const x of U){if(x.slot==='main'&&x.it.sl==='2h'){delete t.eq.off;picks.delete('off')}t.eq[x.slot]=x.it.id;picks.set(x.slot,x.it)}}
const P=SLOTS.map(([sl])=>sl).filter(sl=>picks.has(sl)).map(sl=>({slot:sl,it:picks.get(sl)}));
bands.push({a,e,picks:P,pre})}
const SO=new Map();{t.lv=60;const w=wOf(t);const {S}=setsFor(t);const slOf=it=>{const x=SLOTS.find(s=>s[2].includes(it.sl));return x?x[0]:null};const ARM=new Set(['head','shoulder','back','chest','wrist','hands','waist','legs','feet','neck']);
const nmIt=new Map();ITEMS.forEach(i=>{if(i.sl)(nmIt.get(i.nm)||nmIt.set(i.nm,[]).get(i.nm)).push(i)});
const inNm=new Set(Object.values(t.eq).map(id=>IT.get(id)&&IT.get(id).nm).concat(bands.flatMap(b=>b.picks.map(p=>p.it.nm))));
const run=(t,UPK,SO)=>{const okIt=i=>usable(i,t,60)&&rmCls(UQ.get(i.id),c)&&(srcOk(i,mode,t)||eff.has(i.id)||ownedOf(t,i.id))&&(eff.get(i.id)||obOf(i,mode)||0)<=60&&i.ph!=='x';
const LK=new Set(),XN=new Set();const S2=S.filter(o=>Array.isArray(UPK[o.n])).concat(S.filter(o=>!Array.isArray(UPK[o.n])));
for(const o of S2){if(o.ps.some(it=>it&&UQ.has(it.id)&&!rmCls(UQ.get(it.id),c)))continue;if(!Array.isArray(UPK[o.n])&&!o.parts.some(pn=>inNm.has(pn))&&!o.ps.some(it=>it&&eff.has(it.id)&&usable(it,t,60)))continue;const P=[];
for(const pn of o.parts){const its=(nmIt.get(pn)||[]).filter(okIt);if(!its.length)continue;const sl=slOf(its[0]);if(!sl||!ARM.has(sl)||LK.has(sl))continue;
const it=its.find(i=>t.eq[sl]===i.id)||its.sort((x,y)=>sc(y,sl,w,null)-sc(x,sl,w,null))[0];if(P.some(p=>p.sl===sl))continue;
const alt=cands(t,sl,60,mode).find(x=>!o.parts.includes(x.it.nm)&&!XN.has(x.it.nm)&&!(eff.get(x.it.id)>60)&&rmCls(UQ.get(x.it.id),c));P.push({sl,it,alt:alt?alt.it:null,d:sc(it,sl,w,null)-(alt?sc(alt.it,sl,w,null):0)})}
if(P.length<2)continue;P.sort((x,y)=>(y.alt?y.d:1e9)-(x.alt?x.d:1e9));const base=Object.assign({},t.eq);P.forEach(p=>{if(p.alt)base[p.sl]=p.alt.id;else delete base[p.sl]});
let auto=null;for(let k=0;k<=P.length;k++){const eq=Object.assign({},base);P.slice(0,k).forEach(p=>{eq[p.sl]=p.it.id});const v=eqScore(Object.assign({},t,{eq}));if(!auto||v>auto.v+.01)auto={k,v,eq}}
const pk=UPK[o.n];let best=auto,user=false;
if(Array.isArray(pk)){const ks=new Set(pk);const eq=Object.assign({},base);P.forEach(p=>{if(ks.has(p.sl))eq[p.sl]=p.it.id});best={k:P.filter(p=>ks.has(p.sl)).length,v:eqScore(Object.assign({},t,{eq})),eq};user=true}
const cur=eqScore(t);const use=user?P.filter(p=>pk.includes(p.sl)):P.slice(0,best.k),skip=P.filter(p=>!use.includes(p)&&p.alt);
SO.set(o.n,{o,k:best.k,n:P.length,use,skip,P,user,v:best.v,av:auto.v,ak:auto.k,auto:P.slice(0,auto.k).map(p=>p.sl),adopt:user||best.v>cur+.5});
if(user||best.v>cur+.5)Object.assign(t.eq,best.eq);if(user){use.forEach(p=>LK.add(p.sl)); o.parts.forEach(n=>XN.add(n))}}
SO.forEach(so=>{so.fin=so.P.filter(p=>{const x=IT.get(t.eq[p.sl]);return x&&x.nm===p.it.nm}).map(p=>p.sl);so.fp=so.user?so.use:so.P.filter(p=>so.fin.includes(p.sl))})};
const eq0=Object.assign({},t.eq);const UPK=c.setPick||{};
const tA0=Object.assign({},t,{eq:Object.assign({},eq0)});const SA0=new Map();run(tA0,{},SA0);
if(!S.some(o=>Array.isArray(UPK[o.n]))){t.eq=keepNow(c,tA0.eq,new Set()); const inF=p=>{const x=IT.get(t.eq[p.sl]);return x&&x.nm===p.it.nm};SA0.forEach((a,n)=>{const use=a.P.filter(inF);SO.set(n,Object.assign({},a,{use,skip:a.P.filter(p=>!use.includes(p)&&p.alt&&t.eq[p.sl]===p.alt.id)}))})}
else{ const SU=new Map();run(Object.assign({},t,{eq:Object.assign({},eq0)}),UPK,SU);
const put=PK=>{const eq=Object.assign({},tA0.eq);const claim=new Set();S.forEach(o=>{const pk=PK[o.n],so=SU.get(o.n);if(!Array.isArray(pk)||!so)return;
so.P.forEach(p=>{if(claim.has(p.sl))return;const x=IT.get(eq[p.sl]);if(pk.includes(p.sl)){if(!(x&&x.nm===p.it.nm))eq[p.sl]=p.it.id;claim.add(p.sl);return}if(x&&o.parts.includes(x.nm)){if(p.alt)eq[p.sl]=p.alt.id;else delete eq[p.sl]}})});return eq};
{const lk=new Set();SU.forEach((so,n)=>{if(Array.isArray(UPK[n]))so.P.forEach(p=>lk.add(p.sl))});t.eq=keepNow(c,put(UPK),lk)} const inF=p=>{const x=IT.get(t.eq[p.sl]);return x&&x.nm===p.it.nm};S.forEach(o=>{const u=Array.isArray(UPK[o.n])&&SU.get(o.n);if(u)SO.set(o.n,u);else if(SA0.has(o.n)){const a=SA0.get(o.n);const use=a.P.filter(inF);SO.set(o.n,Object.assign({},a,{use,skip:a.P.filter(p=>!use.includes(p)&&p.alt&&t.eq[p.sl]===p.alt.id)}))}});
const vF=eqScore(t);SO.forEach((so,n)=>{if(!so.user)return;const U2=Object.assign({},UPK);delete U2[n];const eA=put(U2);so.av=eqScore(Object.assign({},t,{eq:eA}));so.ak=so.P.filter(p=>{const x=IT.get(eA[p.sl]);return x&&x.nm===p.it.nm}).length;so.v=vF;so.skip=so.P.filter(p=>!so.use.includes(p)&&p.alt&&t.eq[p.sl]===p.alt.id)})}
SO.forEach(so=>{so.fin=so.P.filter(p=>{const x=IT.get(t.eq[p.sl]);return x&&x.nm===p.it.nm}).map(p=>p.sl);so.fp=so.user?so.use:so.P.filter(p=>so.fin.includes(p.sl))});
const b60=bands[bands.length-1];if(b60&&b60.e===60)b60.picks=SLOTS.map(([sl])=>sl).filter(sl=>t.eq[sl]&&t.eq[sl]!==b60.pre[sl]&&IT.get(t.eq[sl])).map(sl=>({slot:sl,it:IT.get(t.eq[sl])}))}
const r={bands:bands.filter(b=>b.picks.length),final:Object.assign({},t.eq),eff,SO};RMP=[key,r,c.id,mode,c._dsp===2?2:1];return r}
let RMT=0,RMT_IN=0;
function rmPlanSoon(c,mode){if(RMP&&RMP[0]===rmKey(c,mode))return RMP[1];
const sp=c._dsp===2?2:1;
if(!RMT_IN&&RMP&&RMP[2]===c.id&&RMP[3]===mode&&RMP[4]===sp){clearTimeout(RMT);RMT=setTimeout(()=>{RMT=0;let c2=me();if(!c2||ui.onb||!QDB)return;if(sp===2&&dspOn(c2))c2=Object.assign({},c2,{spec:c2.spec2,tal:c2.tal2||null,setPick:c2.setPick2,_dsp:2,_spec1:c2.spec});RMT_IN=1;try{rmPlan(c2,mode);if(ui.tab==='home'||ui.tab==='quest')rerender(true)}finally{RMT_IN=0}},300);return RMP[1]}
return rmPlan(c,mode)}

const slOf2=it=>{const x=SLOTS.find(s=>s[2].includes(it.sl));return x?x[0]:''};
let _QIT=null;function rmQIT(){if(_QIT)return _QIT;const M=new Map();for(const it of ITEMS){if(!it.sl||!it.src)continue;for(const i of it.src){const s=SRC[i];const m=s&&s.k===1&&/quest[=\/](\d+)/.exec(s.href||'');if(m){const q=+m[1];(M.get(q)||M.set(q,[]).get(q)).push(it.id)}}}return _QIT=M}
function rmTargets(c){if(!QDB)return new Set();const R=rmPlanSoon(c,ui.ifil||'ok');const T=new Set(Object.values(R.final));R.bands.forEach(b=>b.picks.forEach(p=>T.add(p.it.id)));R.SO.forEach(so=>{so.use.forEach(p=>T.add(p.it.id));so.skip.forEach(p=>p.alt&&T.add(p.alt.id))});
Object.values(rmGoals(c,R)).forEach(g=>{if(!g.keep)T.add(g.it.id)});
const have=id=>Object.values(c.eq||{}).includes(id)||!!ownedOf(c,id);return new Set([...T].filter(id=>!have(id)))}
function chMy(c,ids){return ids.map((id,i)=>{const x=QDB.get(id);if(!x||qdbOk(c,x))return id;const nx=ids[i+1],N=nx&&QDB.get(nx);
const alt=(qByName(x.n)||[]).map(j=>QDB.get(j)).find(z=>z&&z.id!==x.id&&qdbOk(c,z)&&!hordeQ(z.id)&&(N?(z.nx===nx||(N.pre||[]).includes(z.id)||(N.pre1||[]).includes(z.id)):z.nx===x.nx));return alt?alt.id:null}).filter(Boolean)}
function rmQuestLine(c,all,tag){if(!QDB)return [];const T=rmTargets(c);const Q=rmQIT();const L=c.lv;const out=[];const seen=new Map();const CM=new Map();
const {byNm}=setsIdx();const TN=new Map();T.forEach(id=>{const x=IT.get(id);if(x&&x.sl&&(byNm[x.nm]||[]).length>1&&!TN.has(x.nm+'|'+x.sl))TN.set(x.nm+'|'+x.sl,x)});
let Qm=Q;if(RWD.size){const UQ=rmUpQ();const RN=new Map();T.forEach(id=>{const x=IT.get(id);if(x&&x.sl&&UQ.has(id)&&!RN.has(x.nm))RN.set(x.nm,x)});
if(RN.size){Qm=new Map(Q);RWD.forEach((o,qid)=>{[...(o.fx||[]),...(o.ch||[])].forEach(f=>{const x=f&&!IT.has(f[0])&&RN.get(f[1]);if(x){const a=Qm.get(qid)||[];if(!a.includes(x.id))Qm.set(qid,a.concat([x.id]))}})})}}
Qm.forEach((ids,qid)=>{const its=ids.map(i=>IT.get(i)).filter(Boolean); const IS=[...new Set(its.filter(i=>T.has(i.id)).concat(its.map(i=>TN.get(i.nm+'|'+i.sl)).filter(Boolean)))];const it=IS[0];if(!it)return;const q=QDB.get(qid);if(!q||!qdbOk(c,q)||mqDone(c,q))return;
let ch=chMy(c,q._ch&&q._ch.length?q._ch.map(x=>x[6]).filter(Boolean):[qid]);{const e=ch.indexOf(qid);if(e>=0)ch=ch.slice(0,e+1)}const k=ch.findIndex(id=>{const x=QDB.get(id);return x&&!mqDone(c,x)});if(k<0)return;const cq=QDB.get(ch[k]);if(!cq)return;
if(q.rq&&!((repCur(c,q.rq[0])||{}).val>=q.rq[1]))return;
if(tag)ch.forEach((id,j)=>{if(j<k)return;const x=QDB.get(id);if(x&&j>k&&mqDone(c,x))return;const d=ch.length-1-j,o=tag.get(id);if(!o||o.d>d)tag.set(id,{it,d})});
const d=ch.length-1-k,o=!all&&seen.get(cq.id);if(o&&o.d<=d)return;
const ok=(cq.m||0)<=L&&(cq.lv||cq.m||0)<=L+4&&rpChainOk(c,cq.id,L,CM);if(all){seen.set(cq.id,{d});IS.forEach(it=>out.push({q:cq,it,step:k+1,n:ch.length,last:q,ok}));return}
const row={q:cq,it,step:k+1,n:ch.length,last:q,ok};if(o){out[o.i]=row;o.d=d}else{seen.set(cq.id,{i:out.length,d});out.push(row)}});
return out.sort((a,b)=>(b.ok-a.ok)||((a.q.lv||a.q.m||0)-(b.q.lv||b.q.m||0)))}
let _RWN=null;
function gqS(c){const r=c.rmgAdd;return c.gearOn&&r&&r.s===2&&(c.lv||1)>=40&&c.spec2&&c.spec2!==(c._spec1||c.spec)?2:1}
function gqView(c){return c._dsp||gqS(c)!==2?c:Object.assign({},c,{spec:c.spec2,tal:c.tal2||null,setPick:c.setPick2,_dsp:2,_spec1:c.spec})}
const gqDg=q=>dgZone(q.z)||dgOfQ(q.id)||dgOfQ(String(q.id));
function gqFit(c,x){const q=x.q;if(!x.ok||(c.ql||{})[q.id]>=3||skOut(c,q)||RAIDZ.test(q.z||'')||gqDg(q))return false;if(!((c.ql||{})[q.id]>=1)&&!gqPreOk(c,q.id,0))return false;const r=recQ(q.id);return !!(r&&r.g&&r.g[1])}
function gqPreOk(c,id,d,B){const X=QDB.get(id);if(!X)return true;B=B||gqBase(c);const L=c.lv,ql=c.ql||{};const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(preGrp(c,X.pre1));
return G.filter(g=>g.length&&!g.some(dn)).every(g=>g.some(p=>B.has(p))||g.some(p=>{const P=QDB.get(p);if(!P||!c.imported&&(P.lv||P.m||0)<L-8&&!((ql[p]||0)>=1)||(P.m||0)>L||d>4||/^장인의 계약서/.test(P.n||'')||!((ql[p]||0)>=1)&&exPeers(c,P).some(e=>g.includes(e.id)&&(ql[e.id]||0)>=1))return false;return gqPreOk(c,p,d+1,B)&&!!recQ(p)}))}
function gqSkp(c,id,M){const S=c.rsSkip;if(!S||!QDB)return false;if(S[id])return true;M=M||new Map();if(M.has(id))return M.get(id);M.set(id,false);const ql=c.ql||{};if((ql[id]||0)>=1)return false;const X=QDB.get(id);if(!X)return false;
const dn=p=>{const Y=QDB.get(p);return (ql[p]||0)>=3||!!(Y&&(!qdbOk(c,Y)||mqDone(c,Y)))};const sk=p=>!dn(p)&&gqSkp(c,p,M);const par=QPAR[id];
let r=[...(X.pre||[]),...(X.pre1&&X.pre1.length===1?X.pre1:[])].some(sk)||(par!=null&&gqBase(c).has(par)&&sk(par));
const g=!r&&X.pre1&&X.pre1.length>1?preGrp(c,X.pre1):[];
if(g.length&&!X.pre1.some(p=>{const Y=QDB.get(p);return (ql[p]||0)>=3||!!(Y&&mqDone(c,Y))})){const B=gqBase(c),O=[...B],L=c.lv,tk=p=>(ql[p]||0)>=1;
let I=g.filter(p=>B.has(p)&&(tk(p)||!exPeers(c,QDB.get(p)).some(e=>tk(e.id)||mqDone(c,e)||B.has(e.id)&&O.indexOf(e.id)<O.indexOf(p))));
if(!g.some(p=>B.has(p))){const f=g.find(p=>{const P=QDB.get(p);return P&&(c.imported||tk(p)||(P.lv||P.m||0)>=L-8)&&(P.m||0)<=L&&!/^장인의 계약서/.test(P.n||'')&&(tk(p)||!exPeers(c,P).some(e=>g.includes(e.id)&&tk(e.id)))&&gqPreOk(c,p,1,B)&&!!recQ(p)});I=f!=null?[f]:[]}
r=I.length>0&&I.every(p=>gqSkp(c,p,M))}
M.set(id,r);return r}
let GQB=null;function gqBase(c){ const k=gqMk(c)+'|'+c.spec;if(GQB&&GQB[0]===k)return GQB[1];const S=new Set();try{const P=recPlans(c);const pk=P.find(p=>p.k===c.plan)||P[0];if(pk){const L=c.lv;const n=pk.k==='zone'?pk.nodes[0]:pk.nodes.find(n=>L>=n.a&&L<=n.b)||pk.nodes[0];if(n)(pk.k==='app'?n.sq||[]:(n.qs||[]).slice(0,n.cap||18)).forEach(q=>q&&q.id&&S.add(q.id))}dgBlend(c).items.forEach(q=>S.add(q.id)); rpBlend(c,[]).forEach(q=>S.add(q.id))}catch(e){}GQB=[k,S];return S}
function gqBlend(c,skip){if(!PVE||!c.gearOn||!QDB)return [];c=gqView(c);const S=new Set(skip||[]);const out=[];
for(const x of rmQuestLine(c)){const q=x.q;if(S.has(q.id)||!gqFit(c,x))continue;const r=recQ(q.id);S.add(q.id);out.push(Object.assign({},r,{bl:1,gqi:x.it.id}))}
return out}
const tgUp=(t,u)=>t+(u&&u.it&&t!==' · 🎯 '+esc(u.it.nm)?' · 🎁 '+esc(u.it.nm):'');
function gqIt(c,q){if(!PVE||!q||!QDB)return null; if(q.gqi&&IT.get(q.gqi))return IT.get(q.gqi);
let M=ui._gqMk===gqMk(c)?ui._gqM:null;if(!M){const v=gqView(c),f=ui.ifil||'ok';if(RMP&&RMP[0]===rmKey(v,f)){M=new Map();rmQuestLine(v,0,M);ui._gqM=M;ui._gqMk=gqMk(c)}}
const x=M&&M.get(q.id);return x?x.it:null}
let GQK=null;const gqMk=c=>{const f=ui.ifil||'ok';if(GQK&&GQK[0]===c&&GQK[1]===f&&GQK[2]===c._t)return GQK[3];const k=c.id+'|'+(c._t||0)+'|'+f+'|'+rmKey(gqView(c),f);if(!GQK)Promise.resolve().then(()=>{GQK=null});GQK=[c,f,c._t,k];return k};
function gqTag(c,q){const it=gqIt(c,q);return it?' · 🎯 '+esc(it.nm):''}
function gqCard(c,full){if(!PVE||!QDB)return '';const X=rmQuestLine(c);if(!X.length)return ''; const vs=c._dsp===2?2:1,ms=gqS(c);const on=!!c.gearOn&&ms===vs,oth=!!c.gearOn&&!on;const spN=id=>((D_CLS[c.cls]||{specs:[]}).specs.find(x=>x.id===id)||{}).name||''; const SM=new Map();const fitN=x=>gqFit(c,x)&&!gqSkp(c,x.q.id,SM);const nOk=new Set(X.filter(fitN).map(x=>x.q.id)).size; const nSk=new Set(X.filter(x=>gqFit(c,x)&&gqSkp(c,x.q.id,SM)).map(x=>x.q.id)).size;const M=full?8:4;
const rows=X.slice(0,M).map(x=>{const q=x.q;const lv=q.lv||q.m||0;return '<button class="grmr" data-a="qopen" data-k="'+q.id+'">'+itIcon(x.it)+'<span class="m"><b>'+itName(x.it)+'</b><span>'+esc((SLOT_KO[slOf2(x.it)]||'').replace(/ \d$/,''))+' · 「'+esc(q.n)+'」'+(x.n>1?' '+x.step+'/'+x.n+'단계':'')+' · '+esc(q.z||'')+'</span></span><em>'+(x.ok?gqDg(q)?'던전에서':fitN(x)?'':'동선 밖':lv)+'</em></button>'}).join('');
return '<div class="card grmq"><div class="grmsh"><b>🎯 로드맵 템 퀘스트</b>'+(oth?'<button class="btn sm" data-a="gqsp" data-k="'+vs+'">이 특성으로 바꾸기</button>':nOk||on||nSk?'<button class="btn sm'+(on?' ghost':'')+'" data-a="gqon">'+(on?'동선에서 빼기':'동선에 넣기'+(nOk?' ('+nOk+')':''))+'</button>':'')+'</div><p class="note">'+(oth?'지금 동선엔 특성 '+ms+'('+esc(spN(ms===2?c.spec2:(c._spec1||c.spec)))+') 퀘스트가 들어가 있어요 · 이 특성('+esc(spN(c.spec))+')은 '+X.length+'개':on?'지금 할 수 있는 '+nOk+'개를 이 구간 동선에 넣었어요'+(nSk?' · 건너뛴 '+nSk+'개는 퀘스트 탭 「⏭ 건너뛴 퀘스트」에서 다시 넣기':''):'퀘스트로 얻는 로드맵 템 '+X.length+'개 · 숫자 = 받을 수 있는 레벨')+'</p>'+rows+(X.length>M?'<p class="note grmx">'+(X.length-M)+'개 더 · 장비 탭 로드맵에서</p>':'')+'</div>'}
function keepNow(c,E,lock){const now=c.eq||{},w=wOf(c);const tot=e=>eqScore(Object.assign({},c,{eq:e,lv:60}));const two=id=>(IT.get(id)||{}).sl==='2h';
E=Object.assign({},E);let S=tot(E);const ok=sl=>!lock.has(sl)&&now[sl]&&IT.get(now[sl])&&now[sl]!==E[sl];
const hands=e=>{if(lock.has('main')||lock.has('off')||!now.main)return null;const n=Object.assign({},e,{main:now.main});if(now.off&&!two(now.main))n.off=now.off;else delete n.off;return n};
const tryAll=()=>{let n=Object.assign({},E);for(const [sl] of SLOTS)if(sl!=='main'&&sl!=='off'&&ok(sl))n[sl]=now[sl];n=hands(n)||n;return n};
const uq=e=>{const v=Object.values(e);{const G=v.map(id=>uqOf(+id)).filter(Boolean);if(new Set(G).size!==G.length)return false}return new Set(v).size===v.length||(e.main&&e.main===e.off&&new Set(v).size===v.length-1)};
{const n=tryAll();if(uq(n)){const v=tot(n);if(v>S+.05){E=n;S=v}}}
for(let r=0;r<20;r++){let b=null;const go=(n,t)=>{if(!n||!uq(n))return;const v=tot(n);if(v>=S-(t||.05)&&(!b||v>b.v))b={n,v}};
for(const [sl] of SLOTS){if(!ok(sl))continue;if((sl==='main'||sl==='off')&&(two(E.main)||two(now.main)))continue;go(Object.assign({},E,{[sl]:now[sl]}),sc(IT.get(now[sl]),sl,w,null)>sc(IT.get(E[sl]),sl,w,null)+1&&!setOfIt(IT.get(E[sl]))?S*.01:0)}
if((two(E.main)||two(now.main))&&now.main!==E.main)go(hands(E));
if(!b)break;E=b.n;S=b.v}
return E}
function rmGoals(c,R){const w=wOf(c);const UQ=rmUpQ();const out={};const used=new Set();
const W=[...new Set((c.wish||[]).map(Number))].map(id=>IT.get(id)).filter(it=>it&&it.sl&&usable(it,c,60)&&rmCls(UQ.get(it.id),c));
const ok=(it,sl)=>{const S=SLOTS.find(s=>s[0]===sl);if(!S[2].includes(it.sl))return false;if(sl==='off'&&(it.sl==='1h'||it.sl==='oh'&&it.cs!=='4.6'))return DW.has(c.cls);return true};
const pr={ring1:'ring2',ring2:'ring1',trink1:'trink2',trink2:'trink1'};
const BP=c.bisPick||{};
for(const [sl] of SLOTS){if(sl==='off'&&out.main&&out.main.it.sl==='2h')continue;
{const pk=BP[sl]&&IT.get(+BP[sl]);if(pk&&!used.has(pk.id)&&ok(pk,sl)&&usable(pk,c,60)){out[sl]={it:pk,wish:1};used.add(pk.id);continue}}
const x=W.length&&BP[sl]!==0?W.filter(it=>!used.has(it.id)&&ok(it,sl)).map(it=>({it,s:sc(it,sl,w,null)})).sort((a,b)=>b.s-a.s)[0]:null;
if(x){out[sl]={it:x.it,wish:1};used.add(x.it.id);continue}
const f=[R.final[sl],pr[sl]&&R.final[pr[sl]]].map(id=>id&&IT.get(id)).find(it=>it&&!used.has(it.id));if(f){out[sl]={it:f,wish:0};used.add(f.id)}}
{const E={},lock=new Set();for(const [sl] of SLOTS)if(out[sl]){E[sl]=out[sl].it.id;if(out[sl].wish)lock.add(sl)}const E2=keepNow(c,E,lock);for(const [sl] of SLOTS){if(lock.has(sl))continue;const it=E2[sl]&&IT.get(E2[sl]);if(it)out[sl]={it,wish:0,keep:(c.eq||{})[sl]===it.id?1:0};else delete out[sl]}}
return out}

function setShare(it,w){const o=setOfIt(it);if(!o)return 0;const P=o.ps.filter(Boolean);if(!P.length)return 0;return setScoreEq(Object.fromEntries(P.map((p,i)=>['s'+i,p.id])),w)/P.length}
function nowBetter(c,it,s,any){ if(!it||!it.sl||effU(it)&&!setOfIt(it))return 0;const b=s?null:bestSlot(it,c);s=s||(b&&b.s);const me=s&&eqIt(c,s);if(!me)return 0;const w=wOf(c),m=sc(me,s,w,c)+(s==='main'&&it.sl==='2h'?sc(eqIt(c,'off'),'off',w,c):0),v=sc(it,s,w,c),d=m-(setOfIt(it)?Math.max(v,v-setGain(c,it,s,w)+setShare(it,w)):v);return d>=(any?.05:Math.max(1,Math.abs(m)*.03))?d:0}
function cmpNow(c,it){const lo=nowBetter(c,it);if(lo)return ' <small class="nowb">지금 것이 +'+gNum(lo)+'점 좋아요</small>';const b=bestSlot(it,c);return b&&eqIt(c,b.s)&&b.g>=1&&!effU(eqIt(c,b.s))?' <small class="up">+'+gNum(b.g)+'</small>':''}

const rmgRec=c=>{const r=c.rmgAdd;return r&&(r.g||(r.d&&r.d.length)||r.s===2||r.p)?r:null};
const rmgBtn=c=>{const r=c.rmgAdd;return !!(r&&(r.g||(r.d&&r.d.length)||r.p))};
const rmgForget=(c,g,s)=>{const r=c.rmgAdd;if(!r)return;if(g){r.g=0;delete r.s;delete r.p}if(s&&Array.isArray(r.d))r.d=r.d.filter(x=>x!==s);if(!rmgRec(c))delete c.rmgAdd};
function rmgSp(c,s1,s2){const sw=s1!==s2&&c.spec===s2&&c.spec2===s1; if(!c.rmgAdd&&c.gearOn&&sw)c.rmgAdd={g:0,d:[]};const r=c.rmgAdd;if(!r)return;if(sw){if(r.s===2)delete r.s;else if(rmgRec(c)||c.gearOn)r.s=2;if(r.p)r.p=3-r.p}else if(c.spec2!==s2){if(r.s===2)delete r.s;if(r.p===2)delete r.p}if(!rmgRec(c))delete c.rmgAdd}
const rmgIn=(c,X,cv)=>!!(X.q||X.dg.length)&&(!X.q||(!!c.gearOn&&gqS(c)===((cv&&cv._dsp)||1)))&&X.dg.every(s=>(c.pdg||[]).includes(s));


let _RMTI=null;





const SLOT_ORDER=()=>DOLL_L.concat(DOLL_R,DOLL_B);
function slotStep(c,slot,d){const O=SLOT_ORDER().filter(s=>!offLocked(c,s));let i=O.indexOf(slot);if(i<0)i=0;return O[(i+d+O.length)%O.length]}

function slotGo(d){const c=me();if(!c)return;const dd=+d;ui.swd=dd>0?'l':'r';
if(ui.sheet&&ui.sheet.startsWith('slot:')){ui.sheet='slot:'+slotStep(c,ui.sheet.slice(5),dd);ui.isrch='';rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
if(ui.sheet&&ui.sheet.startsWith('gs:')){ui.sheet='gs:'+slotStep(c,ui.sheet.slice(3),dd);rerender(true);return}
if(ui.gslot){ui.gslot=slotStep(c,ui.gslot,dd);rerender(true)}}
{let sx=0,sy=0,on=false;
document.addEventListener('touchstart',e=>{const t=e.target.closest&&e.target.closest('.spanel,.sheet');if(!t||!t.querySelector('[data-swslot]')&&!t.matches('[data-swslot]')){on=false;return}
let p=e.target;while(p&&p!==t){if(p.scrollWidth>p.clientWidth+4&&/auto|scroll/.test(getComputedStyle(p).overflowX)){on=false;return}p=p.parentElement}
on=true;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)slotGo(dx<0?1:-1)},{passive:true})}


const RELIC_CL={paladin:'성서',shaman:'토템',druid:'우상'};






function impOf(c,q,ctx){const B=[];const R=qRw(q.id);
const its=[...(R.ch||[]),...(R.fx||[])].map(x=>IT.get(x[0])).filter(it=>it&&usable(it,c));
if(its.some(it=>{const b=bestSlot(it,c);return b&&b.g>.01}))B.push(['gear','⭐ 내 장비']);
const ch=chainOf(q.id);if(ch){const st=(ch.find(r=>r[6]===q.id)||[0])[0];if(st===1)B.push(['chain','🔗 연계 시작 ('+ch.length+'단계)'])}
if(ctx.dq.has(q.id))B.push(['dg','🏰 던전']);
if(R.xp&&ctx.xpHi&&R.xp>=ctx.xpHi)B.push(['xp','✨ 경험치 많음']);
return B}
function hubOfXY(zone,xy,gv){return qHub(zone,{xy,gv:gv||'',gz:zone})}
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
const RV=new Map();
for(const h of L.slice()){const keep=[];for(const t of h.turn){const gi=L.indexOf(t.gh),ti=L.indexOf(h);if(gi>ti&&!h.k.endsWith('#다시')){const k=h.k+'#다시';let r=RV.get(k);if(!r){r={k,z:h.z,n:h.n,again:1,i:h.i,o:h.o,get:[],turn:[],same:0};RV.set(k,r);L.splice(gi+1,0,r)}else{const ri=L.indexOf(r);if(gi>ri){L.splice(ri,1);L.splice(L.indexOf(t.gh)+1,0,r)}}r.turn.push(t)}else keep.push(t)}h.turn=keep}
const DIR=/^(중앙|(북|남)?(동|서)?(북|남)?쪽?)( 끝| 해안| 길)?$/;
for(const h of L){if(!DIR.test(h.n)||h.i>=97)continue;const cnt={};const xs=[];h.get.concat(h.turn).forEach(x=>{const d=QD.get(x.q.id)||{};const nm=h.get.includes(x)?(x.q.gv||npcKo(d,'g')):x.rv;if(nm&&!latin(nm)){const n1=nm.split('/')[0].trim();cnt[n1]=(cnt[n1]||0)+1}const p=xyOf(h.get.includes(x)?(x.q.xy||(d.g&&d.g[2])):(d.r&&d.r[2]));if(p)xs.push(p)});
const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(top&&top[0]){h.npc=top[0];if(xs.length)h.xy=[Math.round(xs.reduce((n,p)=>n+p[0],0)/xs.length),Math.round(xs.reduce((n,p)=>n+p[1],0)/xs.length)]}}
for(const h of L){if(!/^\s*근처/.test(h.n)||h.npc)continue;for(const x of h.get.concat(h.turn)){const X=QDB&&QDB.get(x.q.id);const d=QD.get(x.q.id)||{};const nm=(h.get.includes(x)?((X&&X.g&&X.g[0])||npcKo(d,'g')):x.rv)||'';if(nm&&!latin(nm)){h.npc=nm.split('/')[0].trim();break}}
if(!h.npc){const m=h.n.match(/\((\d+), (\d+)\)$/);h.npc='이름 없는 곳';if(m)h.xy=[+m[1],+m[2]]}else{const m=h.n.match(/\((\d+), (\d+)\)$/);if(m)h.xy=[+m[1],+m[2]]}}
for(const h of L){if(h.xy||h.i>=97)continue;const m=h.n.match(/\((\d+), (\d+)\)$/);if(m){h.xy=[+m[1],+m[2]];continue}const xs=[];h.get.forEach(x=>{const d=QD.get(x.q.id)||{};const p=xyOf(x.q.xy||(d.g&&d.g[2]));if(p)xs.push(p)});h.turn.forEach(x=>{const d=QD.get(x.q.id)||{};const p=xyOf(d.r&&d.r[2]);if(p)xs.push(p)});
if(xs.length){xs.sort((a,b)=>a[0]-b[0]);const md=xs[Math.floor(xs.length/2)];const near=xs.filter(p=>Math.hypot(p[0]-md[0],p[1]-md[1])<8);h.xy=[Math.round(near.reduce((n,p)=>n+p[0],0)/near.length),Math.round(near.reduce((n,p)=>n+p[1],0)/near.length)]}}
return L.filter(h=>h.get.length||h.turn.length)}
const wa=w=>{const ch=(w||'').trim().slice(-1).charCodeAt(0);return ch>=0xAC00&&ch<=0xD7A3&&(ch-0xAC00)%28?'과':'와'};


const goldTxt=cp=>{cp=Math.max(0,Math.floor(cp||0));const g=Math.floor(cp/10000),sv=Math.floor(cp%10000/100),cu=cp%100;return (g?'<b class="gg">'+g+'</b>골드 ':'')+(g||sv?'<b class="gs">'+sv+'</b>실버 ':'')+(g?'':'<b class="gc">'+cu+'</b>코퍼')};
const AH_DEMO=typeof location!=='undefined'&&/[?&]ahdemo(=|&|$)/.test(location.search);
const AH_URL=AH_DEMO?'data/ah-demo/':'https://raw.githubusercontent.com/Misfits980/WOWF-helper-/ah-data/';
const AH_K=[1,5,20,50,100,200,500,1000],AH_OLD=6*36e5;
let AHS=(()=>{if(AH_DEMO)return {idx:null,hs:{}};try{const v=JSON.parse(localStorage.getItem(LSK('wowf_ahsv'))||'null');return v&&typeof v==='object'&&v.hs?v:{idx:null,hs:{}}}catch(e){return {idx:null,hs:{}}}})();
let AH_AT=0,AH_BUSY=false,AH_ERR=0,AH_NONE=0;
const ahSave=()=>{if(AH_DEMO)return;try{localStorage.setItem(LSK('wowf_ahsv'),JSON.stringify(AHS))}catch(e){}};
const ahRealm=c=>{if(!c)return '';if(c.realm)return c.realm;const a=String(c.arm||'').split('/')[1]||'';const i=a.indexOf('-');return i>0?a.slice(i+1):''};
function ahHouse(c){const I=AHS.idx;if(!I||!Array.isArray(I.h)||!I.h.length)return null;
if(c&&c.ahH){const x=I.h.find(h=>h.k===c.ahH);if(x)return x}
const A=I.h.filter(h=>h.f==='a'),rl=nkey(ahRealm(c));
if(I.v>=2)return A.find(h=>h.rs==='normal'&&h.n>0)||A.filter(h=>h.n>0).sort((a,b)=>b.n-a.n)[0]||A.find(h=>h.rs==='normal')||A[0]||null;
if(rl){const x=A.find(h=>(h.rl||[]).some(n=>nkey(n)===rl));if(x)return x}
return A.length===1?A[0]:null}
async function ahFetch(force){if(AH_BUSY||(!force&&Date.now()-AH_AT<10*60e3))return;AH_BUSY=true;AH_AT=Date.now();let ch=false;await MOREP;
try{const r=await fetch(AH_URL+'index.json?t='+Math.floor(Date.now()/6e5),{cache:'no-store'});if(!r.ok){AH_NONE=r.status===404?1:0;throw new Error('HTTP '+r.status)}const I=await r.json();if(!I||!Array.isArray(I.h))throw new Error('index');AH_NONE=0;
if(!AHS.idx||AHS.idx.t!==I.t)ch=true;AHS.idx=I;
const want=new Set();DB.list.forEach(x=>{const H=ahHouse(x);if(H)want.add(H.k)});
for(const k of want){const H=I.h.find(h=>h.k===k);const B=AHS.hs[k];if(!H||(B&&B.t===H.t))continue;
const r2=await fetch(AH_URL+'h-'+k+'.txt?t='+H.t);if(!r2.ok)continue;const s=(await r2.text()).trim();if(!s)continue;AHS.hs[k]={t:H.t,s};ch=true}
Object.keys(AHS.hs).forEach(k=>{if(!want.has(k))delete AHS.hs[k]});AH_ERR=0;ahSave()}
catch(e){ if(!AH_ERR)ch=true;AH_ERR=Date.now()}finally{AH_BUSY=false}
if(ch)(force?rerender(true):rrSoon());return ch}
const ahRo=w=>{const ch=(w||'').charCodeAt(w.length-1)-0xAC00;if(ch<0||ch>11171)return '(으)로';const j=ch%28;return j===0||j===8?'로':'으로'};
const p36=v=>v?parseInt(v,36)||0:0;
const AHC=new Map();
function ahMap(k){const B=AHS.hs[k];const C=AHC.get(k);if(C&&B&&C.t===B.t)return C.M;const M=new Map();
if(B&&B.s)B.s.split('|').forEach(x=>{const a=x.split(':');if(a.length<3)return;const id=parseInt(a[0],36);if(!id)return;const pv=a[2].split(',').map(v=>parseInt(v,36)||0).filter(v=>v>0); if(pv.length)M.set(id,{q:parseInt(a[1],36)||0,p:pv,n:p36(a[3]),mx:p36(a[4]),mv:p36(a[5])||pv[0]})});
AHC.set(k,{t:B&&B.t,M});return M}
function ahPick(c){const H=ahHouse(c);if(!H){if(!AHS.idx)ahFetch();return null}const B=AHS.hs[H.k];if(!B||!B.s){ahFetch(!AH_ERR);return null}return {k:H.k,H,e:{t:B.t,nt:H.f==='n',ni:H.ni}}}
function ahGet(c,id){const P=ahPick(c);if(!P||!id)return null;const x=ahMap(P.k).get(+id);return x?{q:x.q,p:x.p,u:x.p[0],n:x.n,mx:x.mx,mv:x.mv,t:P.e.t,nt:P.e.nt}:{none:true,t:P.e.t,nt:P.e.nt}}
const AH_RS={normal:'일반',pvp:'PvP',hc:'하드코어',rp:'RP',rppvp:'RP-PvP'},AH_FN={a:'얼라이언스',h:'호드',n:'검은바다'};
const ahHName=h=>AHS.idx&&AHS.idx.v>=2?([AH_RS[h.rs],AH_FN[h.f]].filter(Boolean).join(' · ')||h.nm||'경매장 '+h.k):(h.rl&&h.rl.length?h.rl.slice(0,3).join('·')+(h.rl.length>3?' 외 '+(h.rl.length-3):''):'서버 '+h.k.split('-')[0])+(h.f==='n'?' 중립':'');


let BAGN=null;


const ahG=cp=>{cp=Math.max(0,Math.round(cp||0));const g=Math.floor(cp/10000),sv=Math.floor(cp%10000/100),cu=cp%100;const P=[];if(g)P.push('<b class="gg">'+g.toLocaleString()+'</b>골드');if(sv&&g<100)P.push('<b class="gs">'+sv+'</b>실버');if(!g&&(cu||!P.length))P.push('<b class="gc">'+cu+'</b>코퍼');return '<span class="ahp">'+P.join(' ')+'</span>'};
const ahAge=t=>{const h=(Date.now()-t)/36e5;return h<1?Math.max(1,Math.round(h*60))+'분 전':h<48?Math.round(h)+'시간 전':Math.round(h/24)+'일 전'};
const ahChoices=()=>{const I=AHS.idx;const L=(I&&I.h||[]).filter(h=>h.f==='a'||(I.v>=2&&h.f==='n'));const R=['normal','pvp','rp','rppvp','hc'];return I&&I.v>=2?L.filter(h=>h.n>0).sort((a,b)=>(a.f==='n')-(b.f==='n')||R.indexOf(a.rs)-R.indexOf(b.rs)):L};

const AHST=new Map();let AHSL='';


let AHCR=null,AHCRL=false,AHRC=new Map(),AHWR=[],AHCRI=null,AHWRW=null,AHVN=new Map(),AHNS=[];
const ahQx=v=>{if(!v)return null;const g=v.split('~');return +g[0]?{id:+g[0],nm:g[1]||'',npc:g[2]||'',zn:g[3]||'',xy:(g[4]||'').trim().replace(/\s+/,','),rp:g[5]?g[5].split('.').map(Number):null}:null};
const ahRcIc=x=>!x?'inv_scroll_03':/^s\d$/.test(x)?'inv_scroll_0'+x.slice(1):x;

const AH_QC=['qp','qc','qu','qr','qe','ql'];
let AHKO=null,AHKOV='',AHMM=null,AHMB=null;

const ahIt=id=>{if(!AHMM||AHMB!==BAGDB){AHMM=new Map();AHMB=BAGDB}if(AHMM.has(id))return AHMM.get(id);
const b=BAGDB&&BAGDB.get(id)||null,K=AHKO&&AHKO.get(id);let r=b;
if(K&&(!b||!/[가-힣]/.test(b.nm)))r=b?Object.assign({},b,{nm:K.nm,ic:b.ic||K.ic,sell:b.sell||K.sell}):{nm:K.nm,q:K.q,cls:K.cls,sell:K.sell,ic:K.ic};
if(!r||!/[가-힣]/.test(r.nm)){const C=AHRC.get(id);if(C&&C.nm)r=r?Object.assign({},r,{nm:C.nm,ic:r.ic||C.ic}):{nm:C.nm,q:C.q,cls:9,sell:0,ic:C.ic}}
if((!r||!/[가-힣]/.test(r.nm))&&AHWRW){const W=AHWRW.get(id);if(W&&W.nm)r=r?Object.assign({},r,{nm:'장인의 계약서: '+W.nm}):{nm:'장인의 계약서: '+W.nm,q:3,cls:12,sell:0,ic:'inv_misc_note_01'}}
AHMM.set(id,r);return r};
const ahNm=id=>{const b=ahIt(id);return b?b.nm:'아이템 '+id};
const ahIcU=ic=>/^https:\/\/render\.worldofwarcraft\.com\/[a-z0-9-]+\/icons\/\d+\/[a-z0-9_]+\.(jpg|png)$/i.test(ic)?ic:/^[a-z0-9_]+$/i.test(ic)&&!/^\d+$/.test(ic)?ICO(ic):'';
const ahIco=id=>{const b=ahIt(id);const u=b&&b.ic?ahIcU(b.ic):'';return '<span class="ahic '+(b?AH_QC[b.q]||'qc':'qc')+'"'+(u?' style="background-image:url('+u+')"':'')+'></span>'};
const ahVend=id=>{const b=ahIt(id);return b&&b.sell>0?b.sell*4:0};
const ahRef=st=>st?(st.tm||st.ty):0;
const ahLone=x=>!!x&&x.mv>0&&x.p&&x.p[0]<x.mv*.5;
const ahNowV=(cu,st)=>cu?(st&&st.tm?cu.mv||cu.p[0]:cu.p[0]):0;





const AH_RSRC={2:'몹 드랍',4:'퀘스트',5:'상인',16:'낚시',21:'소매치기'};


const ahPayN=(X,x)=>x&&x.p>0&&X&&!X.miss&&X.pr>0?Math.ceil(x.p/(X.pr/X.R.y)):0;
const ahMyH=c=>HORDE_RC.test(c&&c.race||'');
const AH_BIG=['스톰윈드','아이언포지','다르나서스'];

const ahPfP=pf=>typeof PROFS!=='undefined'?PROFS.find(p=>p.ko===pf)||null:null;
const ahTrRk=lv=>lv>=225?4:lv>=150?3:lv>=75?2:1;


const ahLrnTag=(X,Ln,c)=>{if(!Ln)return '<i class="ahlrn unk">❔ 배우는 곳 확인 못 함</i>';
if(Ln.t){const T=c?ahTrs(c,X.R):null;const z=T&&(T.T[0]?T.T[0][1]:T.bk?T.bk[2]:'');return '<i class="ahlrn t">🎓 교관'+(z?' · '+esc(z):'')+'</i>'}
if(Ln.q)return '<i class="ahlrn w wqs">📜 퀘스트 · '+esc(Ln.q.nm)+'</i>';
const b=Ln.best,n=ahPayN(X,b),x0=b||Ln.L[0];const W=x0&&c?ahWhereTag(c,x0.R):null;
return '<i class="ahlrn r">📜 도안'+(b?' '+goldShort(b.p)+(b.w==='v'?' 상인':''):Ln.L.some(x=>x.R.s.includes(5))?'':' · 경매장에 없음')+'</i>'+(W?'<i class="ahlrn w '+W[0]+'">'+esc(W[1])+'</i>':'')+(n?'<i class="ahlrn pb">'+n+'개 팔면 본전</i>':'')};
const ahPct=r=>Math.round(r*100);
const ahSold=st=>!st||st.sd<0?'':st.sd>=10?Math.round(st.sd)+'':st.sd>=1?(Math.round(st.sd*10)/10)+'':st.sd>0?'1 미만':'0';
const ahHot=st=>!st||st.sd<0?null:st.sd>=20?['h3','아주 잘 팔림']:st.sd>=5?['h2','잘 팔림']:st.sd>=1?['h1','가끔 팔림']:['h0','잘 안 팔림'];

const AHG=new Map();

const ahPc=v=>v==null?'':(v>0?'▲ ':v<0?'▼ ':'')+Math.abs(v)+'%';
const ahUD=v=>v==null?'':v>=1?'ahup':v<=-1?'ahdn':'ahfl';
const AH_CFN=['자료 적음','보통','높음','아주 높음'];
const ahDots=cf=>'<i class="ahdots c'+(cf||0)+'" aria-label="정확도 '+AH_CFN[cf||0]+'"><u></u><u></u><u></u></i>';


const AH_GR=[['d','하루',864e5],['w','1주',7*864e5],['m','한 달',31*864e5]];
const ahDT=(t,span)=>{const d=new Date(t);return span<=864e5?d.getHours()+'시':(d.getMonth()+1)+'/'+d.getDate()};



function ahTag(c,id,tradable,pre){if(!c||!id)return '';const A=ahGet(c,id);if(!A)return '';
if(A.none)return tradable?'<span class="ahx none" title="'+ahAge(A.t)+' 경매장 시세">매물 없음</span>':'';
const lone=ahLone(A);return '<span class="ahx" title="'+ahAge(A.t)+' 경매장 '+(lone?'시장가 · 혼자 싼 매물 '+goldShort(A.u)+'은 뺐어요':'최저')+' · 매물 '+A.q.toLocaleString()+'개"><i></i>'+(pre||'')+goldShort(lone?A.mv:A.u)+'</span>'}
const ahTagIt=(it,c)=>!it||bindOf(it)==='p'?'':ahTag(c,it.id,bindOf(it)==='e');
let AHNI=null,AHNB=null,AHNK=null;

const ahGoX=(h,id)=>h?h.replace('<span class="ahx','<span data-a="pfah" data-k="'+id+'" class="ahxg ahx'):'';
const ahTagNm=(c,nm)=>{if(!AHS.idx||!c)return '';ahKoLoad();const id=ahIdOf(nm);if(!id)return '';const bd=BIND.get(id)||'';return bd==='p'?'':ahGoX(ahTag(c,id,true),id)};
const ahTagGo=(c,id)=>{if(!AHS.idx||!c||!id)return '';ahKoLoad();return (BIND.get(id)||'')==='p'?'':ahGoX(ahTag(c,id,true),id)};

const ahPfQ=(id,kd)=>{const R=kd==='r'&&AHRC&&AHRC.get(id);return R&&R.nm?R.nm:ahNm(id)};
const xBack=(a,ic,t)=>'<button class="xback" data-a="'+a+'"><span class="xba">‹</span>'+ic+'<b>'+esc(t)+'</b></button>';




const ahTml=c=>c&&c.ahtm&&typeof c.ahtm==='object'?c.ahtm:{};
const ahTmK=(w,i,r)=>w+i+(w==='s'?'-'+r:'');
function ahDurT(sec){sec=Math.max(0,Math.round(sec));if(sec<60)return '1분 안';const m=Math.round(sec/60);if(m<60)return m+'분';const h=Math.floor(m/60),mm=m%60;if(h<24)return h+'시간'+(mm?' '+mm+'분':'');const d=Math.floor(h/24),hh=h%24;return d+'일'+(hh?' '+hh+'시간':'')}
function ahTmSt(e,now){const el=((now||Date.now())-e.t)/1e3;
if(!e.a)return {c:'up',t:(e.w==='m'?'잡은 지 ':'확인한 지 ')+ahDurT(el)+' · 리젠 시간은 자료가 없어요',p:-1};
if(el>=e.b)return {c:'ok',t:e.w==='s'?'✅ 다시 채워졌을 거예요':'✅ 다시 나왔을 거예요',p:100,rd:1};
if(el>=e.a)return {c:'mid',t:'🟡 지금 나올 수 있어요 · 늦어도 '+ahDurT(e.b-el)+' 뒤',p:Math.min(100,el/e.b*100),rd:1};
return {c:'wait',t:(e.w==='s'?'다시 채워지기까지 약 ':'리젠까지 약 ')+ahDurT(e.a-el)+(e.b>e.a?' ~ '+ahDurT(e.b-el):''),p:Math.max(2,el/e.a*100)}}
const ahTmReady=c=>Object.entries(ahTml(c)).filter(([,e])=>e&&e.t&&ahTmSt(e).rd);
const ahTmEvery=(a,b)=>!a?'리젠 시간 자료 없음':a===b?'약 '+ahDurT(a)+'마다':'약 '+ahDurT(a)+' ~ '+ahDurT(b);
const ahTmRk=rk=>rk===4?'<i class="ahtmrk r">💎 희귀</i>':rk===2?'<i class="ahtmrk r">💎 희귀 정예</i>':rk===1?'<i class="ahtmrk e">⚔️ 정예</i>':'';
const ahTmG='<i class="ahtmg" title="옛 와우 자료 기준이라 포에버에선 조금 다를 수 있어요">어림</i>';






const ahMats=X=>'<p class="ahml">'+X.ms.map(([mid,q,B])=>'<span'+(DRP&&(DRP.m[mid]||DRP.w[mid])?' class="tapm" data-a="matw" data-k="'+mid+'" role="button" tabindex="0"':'')+'>'+ahIco(mid)+esc(ahNm(mid))+(q>1?' ×'+q:'')+' <em>'+(B?goldShort(B.c)+(B.w==='v'?' 상인':''):'값 모름')+'</em></span>').join('')+'</p>';

const ahWide=()=>ui.tab==='ah'&&window.innerWidth>=1000;



const AH_GRP=[['see','시세',['find','move','hot','when']],['raid','레이드 도핑',['buy']],['earn','돈 벌기',['flip','craft','writ','fake']],['make','만들기',['prof','skill']],['mine','내 것',['watch','bag','gold']]];
const ahGrpOf=v=>AH_GRP.find(g=>g[2].includes(v))||AH_GRP[0];
const AH_SEG=[['find','시세'],['move','가격 변화'],['when','언제 팔까'],['hot','잘 팔림'],['flip','되팔기'],['fake','허위매물'],['writ','계약서'],['watch','관심'],['bag','내 가방'],['gold','골드 기록'],['buy','장보기'],['prof','전문기술'],['craft','팔면 이득'],['skill','숙련 비용']];
const AH_DUR=[[2,.05,'2시간'],[8,.2,'8시간'],[24,.6,'24시간']];
const ahHk=k=>(AHS.idx&&AHS.idx.h||[]).find(h=>h.k===k)||null;
const ahFee=k=>{const H=ahHk(k);const n=!!H&&H.f==='n';return {cut:n?.15:.05,dm:n?5:1,n}};
const ahDurOf=()=>AH_DUR.find(d=>d[0]===+ui.ahdur)||AH_DUR[1];
const ahFeeTxt=k=>'수수료 '+Math.round(ahFee(k).cut*100)+'%·보증금 어림('+ahDurOf()[2]+' 올림)';
const ahDurSeg=()=>{const D=ahDurOf();return '<span class="ahsg ahdur" title="경매장에 올려 두는 시간 · 길수록 보증금이 커요">'+AH_DUR.map(d=>'<button class="'+(d===D?'on':'')+'" data-a="ahdur" data-k="'+d[0]+'">'+d[2]+'</button>').join('')+'</span>'};


const ahWl=c=>c&&c.ahw&&typeof c.ahw==='object'?c.ahw:{};
const ahWV=cu=>cu?(ahLone(cu)?cu.mv:cu.p[0]):0;
const ahWHit=(w,v)=>!!w&&v>0&&w.t>0&&(w.m==='s'?v>=w.t:v<=w.t);
function ahWHits(c){if(!c||!c.ahw||!AHS.idx)return [];const H=ahHouse(c);const B=H&&AHS.hs[H.k];if(!B||!B.s)return [];const M=ahMap(H.k);const W=ahWl(c);const out=[];
for(const id in W)if(ahWHit(W[id],ahWV(M.get(+id))))out.push(+id);return out}






const AHBUY={
str:{nm:'근접 딜 · 힘',core:[[13452,3],[9206,3],[12820,2],[20452,2],[12404,4],[13446,5]],ext:[[13510,1],[5634,1],[13457,3],[8410,2],[9187,2]]},
agi:{nm:'근접 딜 · 민첩',core:[[13452,3],[13928,2],[12404,4],[13446,5]],ext:[[9187,2],[13510,1],[5634,1],[13457,3],[8412,2]]},
hunt:{nm:'원거리 딜 · 사냥꾼',core:[[13452,3],[13928,2],[13444,4],[13446,3]],ext:[[9187,2],[13510,1],[12662,2],[13457,3]]},
tank:{nm:'탱커',core:[[13445,3],[9088,2],[21023,2],[13455,3],[13446,6]],ext:[[13506,1],[13452,2],[3825,2],[5634,1],[13457,3]]},
cast:{nm:'원거리 딜 · 주문',core:[[13454,3],[18254,2],[20749,1],[13444,5],[12662,3]],ext:[[13512,1],[9179,2],[13446,2],[13457,3]]},
heal:{nm:'치유',core:[[9179,2],[13931,2],[20748,1],[13444,6],[12662,4]],ext:[[13511,1],[20007,2],[20520,2],[13446,2],[13457,3]]}};
const AHBK={p:[13446,13444,13443,18253,13442,13455,5634,9030,13457,13456,13458,13459,13461,20007,20004],f:[13928,13931,20452,21023,13813,13810,18254,12218,21217,18045,12820,21151,7676],w:[12404,18262,12643,20749,20748,23123,23122]};
const AHBC=[['e','비약·영약','#c9a24a'],['p','물약','#d9574a'],['f','음식·술','#5fd16b'],['w','무기 강화','#7fb2ff']];
const ahBkOf=id=>AHBK.p.includes(id)?'p':AHBK.f.includes(id)?'f':AHBK.w.includes(id)?'w':'e';

function wclBuy(cls,sp){const W=wclOf(cls,sp);if(!W||!(W.c.n>=8||W.u.n>=8))return null;const H=Math.max(1,(WCL.hours||2.5));const me0=me();const A=me0&&ahPick(me0);const M=A?ahMap(A.k):null;const S=A?ahStats(A.k):null;
const cheap=L=>{let b=null;for(const id of L){if((BIND.get(id)||'')==='p')continue;const cu=M&&M.get(id),st=S&&S.get(id);const v=cu?ahWV(cu):st?ahRef(st)*1.0001:0;if(!b||(v&&(!b.v||v<b.v)))b={id,v}}return b?b.id:L[0]};
const T=id=>((WCL.i||{})[id]||[0])[0];const R=new Map();const add=(L,pc,n,kd)=>{if(!L||!L.length)return;const key=L.slice().sort().join();const o=R.get(key);if(o){o.pc=Math.max(o.pc,pc);if(n)o.n=Math.max(o.n||0,n);return}R.set(key,{L,pc,n,kd})};
W.c.b.forEach(([L,pc])=>add(L,pc,0,'b'));W.c.w.forEach(([L,pc])=>add(L,pc,0,'w'));W.u.l.forEach(([L,pc,av])=>add(L,pc,Math.max(1,Math.round(av)),'u'));
const out=[...R.values()].filter(x=>x.pc>=10).map(x=>{const id=cheap(x.L),t=x.kd==='w'?6:T(x.L[0]);const d=t===2?Math.ceil(H/2):t===6?Math.ceil(H*2):t===1?2:Math.ceil(H);return {id,n:Math.max(x.n||0,t===1&&x.n?0:d),pc:x.pc,L:x.L}}).sort((a,b)=>b.pc-a.pc);
const seen=new Set();const U=out.filter(x=>!seen.has(x.id)&&seen.add(x.id));return {n:Math.max(W.c.n,W.u.n),core:U.filter(x=>x.pc>=40).map(x=>[x.id,x.n,x.pc]),ext:U.filter(x=>x.pc<40).slice(0,10).map(x=>[x.id,x.n,x.pc])}}
function consSc(id,w){const x=((WCL&&WCL.i)||{})[id];if(!x)return 0;let s=0;for(const k in x[1]){const v=x[1][k];s+=k==='hp'?v/10*(w.sta||0):k==='mana'?v/120*(w.mp5||0):k==='crit'?v*Math.max(w.crit||0,w.scrit||0):k==='hit'?v*Math.max(w.hit||0,w.shit||0):v*(w[k]||0)}return s}
function consAlt(c,k,S,id,w){const I=(WCL&&WCL.i)||{},M=ahMap(k);const pv=i=>{const cu=M.get(i),st=S.get(i);return cu?ahWV(cu):st?ahRef(st):0};const g=t=>t===2||t===11?'e':t===3?'f':t===6?'w':'';const me1=I[id];if(!me1||!g(me1[0]))return null;const s0=consSc(id,w),p0=pv(id);if(!(s0>0)||!(p0>0))return null;
const top=o=>{let b='',bv=0;for(const x in o){const v=consSc1(x,o[x],w);if(v>bv){bv=v;b=x}}return b};const t0=top(me1[1]);let best=null;
for(const i in I){if(+i===+id||g(I[i][0])!==g(me1[0])||top(I[i][1])!==t0||(BIND.get(+i)||'')==='p')continue;const p=pv(+i),s=consSc(i,w);if(!(p>0)||s<s0*.5||p>p0*.6||s/p<=s0/p0)continue;if(!best||s/p>best.s/best.p)best={id:+i,s,p}}
return best?Object.assign(best,{s0,p0}):null}
const consSc1=(k,v,w)=>k==='hp'?v/10*(w.sta||0):k==='mana'?v/120*(w.mp5||0):k==='crit'?v*Math.max(w.crit||0,w.scrit||0):k==='hit'?v*Math.max(w.hit||0,w.shit||0):v*(w[k]||0);


const ahBkOf2=id=>{const t=(((WCL&&WCL.i)||{})[id]||[0])[0];return t===1?'p':t===3?'f':t===6?'w':t===2||t===11||t===4?'e':ahBkOf(id)};
const AH_WD=['일','월','화','수','목','금','토'],AH_WO=[1,2,3,4,5,6,0],AH_HB=['0~4시','4~8시','8~12시','12~16시','16~20시','20~24시'];
const ahCell=t=>{const d=new Date(t+9*36e5);return d.getUTCDay()*6+Math.floor(d.getUTCHours()/4)};
const ahCellNm=i=>AH_WD[Math.floor(i/6)]+'요일 '+AH_HB[i%6];






const ahSrch=()=>'<label class="ahsrch"><span class="ahic s" style="background-image:url('+ICO('inv_misc_spyglass_02')+')"></span><input type="search" enterkeyhint="search" placeholder="아이템 이름 (예: 비단 옷감)" value="'+esc(ui.ahq||'')+'" data-c="ahq" autocomplete="off"></label>';
const ahSxHead=V=>{const T=(AH_SEG.find(x=>x[0]===V)||[0,'원래 칸'])[1];const ch=T.slice(-1).charCodeAt(0)-0xAC00,j=ch>=0&&ch<11172&&ch%28&&ch%28!==8?'으로':'로';return '<p class="ahsxh"><span>🔎 찾은 아이템</span><button data-a="ahqx">✕ 「'+esc(T)+'」'+j+' 돌아가기</button></p>'};




const AH_RKC=['#7fb2ff','#5fd16b','#c9a24a','#d9574a'];



const ahFlipFn=()=>'<p class="ahfn">어림이에요 · 평소 값의 80% 밑 매물만 · 기록 5일 넘고 정확도 보통 이상 · 하루 2개 넘게 팔리는 것만 · 사는 개수는 사흘 동안 팔릴 만큼까지 · 1주 새 30% 넘게 떨어진 건 뺐어요 · 다시 올렸다 안 팔리면 보증금을 잃어요</p>';

function goldLog(c,t,g){if(!c)return;g=Math.max(0,Math.round(+g||0));const s=Math.round((+t||Date.now())/1000);const L=Array.isArray(c.gl)?c.gl:(c.gl=[]);const z=L[L.length-1];
if(z){if(s<z[0])return;if(s-z[0]<600){z[0]=s;z[1]=g;return}if(z[1]===g&&s-z[0]<21600)return}L.push([s,g]);if(L.length>500)L.splice(0,L.length-500)}
const ahGlOf=c=>(Array.isArray(c&&c.gl)?c.gl:[]).filter(x=>Array.isArray(x)&&x[0]>0&&x[1]>=0);
const ahGlAt=(L,s)=>{let v=null;for(const x of L){if(x[0]<=s)v=x;else break}return v||L[0]||null};
const ahSgn=v=>v>=0?'+'+goldShort(v):'−'+goldShort(-v);

const ahGlDemo=c=>{const ns=Math.floor(Date.now()/1000);const gl=[];for(let i=0;i<25;i++)gl.push([ns-Math.round((30-i*1.25)*86400),Math.round((800+i*26+Math.sin(i*1.7)*60)*1e4)]);return Object.assign({},c,{gl,gold:gl[gl.length-1][1],gGoal:c.gGoal!=null?c.gGoal:2e7})};

const AH_WT={175:['숙련','w1','10레벨부터','1골드'],225:['전문','w2','20레벨부터','2골드 50실버'],300:['장인','w3','35레벨부터','6골드'],50:['은빛 여명회','wd']};
const ahCrI=()=>{if(!AHCRI||AHCRI.src!==AHCR){const M=new Map();(AHCR||[]).forEach(R=>{const a=M.get(R.id);if(a)a.push(R);else M.set(R.id,[R])});AHCRI={src:AHCR,M}}return AHCRI.M};
const ahWpf=w=>{const R=ahCrI().get(w.pid);return R&&R[0]?R[0].pf:/뱀장어|철갑어|물고기|생선/.test(w.nm)?'낚시':'기타'};
const ahPfLv=(c,pf)=>{const L=(c.profLv||{})[pf];const g=Array.isArray(L)?+L[0]||0:+L||0;const m=+((c.pfSk||{})[pf])||0;const v=Math.max(g,m);return v||null};


const ahWnpc=w=>w.npc?esc((typeof NPC_KO!=='undefined'&&NPC_KO[w.npc])||(typeof NPC_KO2!=='undefined'&&NPC_KO2[w.npc])||w.npc):'지도에 표시된 고객';
const ahWtTag=w=>{const T=AH_WT[w.rep]||['계약서','w1'];return '<i class="ahwtg '+T[1]+'">'+(w.f==='d'?'🛡 ':'')+'+'+w.rep+' '+T[0]+'</i>'};
const ahPfIc=pf=>{const P=typeof PROFS!=='undefined'&&PROFS.find(p=>p.ko===pf);return P?pIco(P.id):pf==='낚시'?pIco('fish'):'<span class="pic"></span>'};



const AH_CT={mat:x=>x===7||x===5,gear:x=>x===2||x===4,use:x=>x===0,etc:x=>![0,2,4,5,7].includes(x)};
const ahCatF=cat=>'<div class="flt2">'+[['all','전체'],['mat','재료'],['gear','장비'],['use','소모품'],['etc','기타']].map(([x,t])=>'<button class="'+(x===cat?'on':'')+'" data-a="ahcat" data-k="'+x+'">'+t+'</button>').join('')+'</div>';


const SESS_MAX=3*86400;
function sessFix(s){const ok=v=>Number.isFinite(v)&&v>=0;if(!s||!ok(s.secs)||!ok(s.xp)||s.secs>SESS_MAX)return null;
return ok(s.hs)&&ok(s.hx)&&s.hs>=s.secs&&s.hs<=5*SESS_MAX&&s.hx>=s.xp?s:Object.assign({},s,{hx:s.xp,hs:s.secs})}
const xpRate=c=>{const s=sessFix(c.sess);return s&&s.hs>=600?s.hx/s.hs*3600:0};
const REP_ST=[[1,'적대',-42000,-6000],[2,'적대적',-6000,-3000],[3,'약간 적대적',-3000,0],[4,'중립',0,3000],[5,'약간 우호적',3000,9000],[6,'우호적',9000,21000],[7,'매우 우호적',21000,42000],[8,'확고한 동맹',42000,42999]];
const myXp=c=>c.xp&&c.xp.lv===c.lv&&c.xp.max>0?c.xp:null;
const qpHtml=(c,id)=>{const P=(c.qp||{})[id];if(!P||!P.length||!(c.ql||{})[id])return '';return '<span class="qpg'+(P.every(o=>o[0]>=o[1])?' ok':'')+'">'+P.map(o=>o[0]+'/'+o[1]).join(' · ')+'</span>'};
const XPT=[0,400,900,1400,2100,2800,3600,4500,5400,6500,7600,8800,10100,11400,12900,14400,16000,17700,19400,21300,23200,25200,27300,29400,31700,34000,36400,38900,41400,44300,47400,50800,54500,58600,62800,67100,71600,76100,80800,85700,90700,95800,101000,106300,111800,117500,123200,129100,135100,141200,147500,153900,160400,167100,173900,180800,187900,195000,202300,209800];
const qxpAt=(q,L)=>{const x=(RWD.get(q.id)||{}).xp||0;if(!x)return 0;const d=L-(q.lv||L);return Math.round(x*(d<=5?1:d===6?.8:d===7?.6:d===8?.4:d===9?.2:.1))};
const xpPct=(xp,L)=>L>=60||!XPT[L]?0:Math.round(xp/XPT[L]*100);
function planStats(c,P){const QK=new Map();P.forEach(h=>h.get.concat(h.turn).forEach(x=>{if(x.prof)return;const k=x.q.id||x.z+'|'+x.q.nm;QK.set(k,(QK.get(k)||0)||x.done)}));return {all:QK.size,dn:[...QK.values()].filter(Boolean).length}}


const MAPZ={'그늘숲':[9543.8,12.96,7040.3,8.635],'타나리스':[2080.5,33.131,8515.3,22.092],'엘윈 숲':[9206.6,16.666,6186.9,11.112],'서부 몰락지대':[8495.7,16.808,6888,11.199],'붉은마루 산맥':[10750.7,10.426,6492.2,6.946],'모단 호수':[10900.9,13.242,4530,8.829],'황야의 땅':[10941.6,11.946,5203.3,7.952],'썬더 블러프':[1727.7,5.015,6104,3.34],'달의 숲':[2637.9,11.103,1620.1,7.383],'스톰윈드':[9117,8.338,6214.2,5.559],'가시덤불 골짜기':[8878.1,30.622,7736.9,20.421],'저습지':[10130.7,19.857,3407.1,13.229],'다르나서스':[565.3,5.089,781.4,3.39],'던 모로':[9078.9,23.643,4236.8,15.763],'서부 역병지대':[9743.5,20.65,760.3,13.757],'잊혀진 땅':[-55.9,21.58,5479.2,14.386],'아이언포지':[10286.4,3.8,4569.2,2.535],'텔드랏실':[144.8,24.444,16.9,16.289],'동부 내륙지':[10699.8,18.49,1672.2,12.313],'아라시 고원':[10359.9,17.28,2440,11.518],'힐스브래드 구릉지':[9432.3,15.352,2183.6,10.243],'알터랙 산맥':[9567.9,13.443,1656.5,8.951],'먼지진흙 습지대':[2444.4,25.196,6672,16.797],'어둠의 해안':[564.6,31.425,1696.1,20.958],'불모의 땅':[715.8,48.659,4921.8,32.438],'잿빛 골짜기':[1160.1,27.675,3452.8,18.454],'악령의 숲':[1187.9,27.602,2272,18.403],'여명의 설원':[2128.4,34.075,1600.1,22.719],'운고로 분화구':[1719.8,17.765,8560.3,11.836],'돌발톱 산맥':[418.8,23.426,4296.1,15.629],'페랄라스':[-636.2,33.36,6831.9,22.243],'버섯구름 봉우리':[2185.3,21.101,7599.4,14.089],'실리더스':[758,16.72,8556.2,11.146],'슬픔의 늪':[11011.1,11.008,6994.2,7.336],'저주받은 땅':[10538.7,16.104,7448.3,10.712],'멀고어':[786.9,29.517,5567.5,19.699],'오그리마':[3742.5,6.733,4604.4,4.492],'언더시티':[9523.9,4.622,1474.7,3.07],'아즈샤라':[3548.6,24.349,3132.2,16.226],'이글거리는 협곡':[10099.1,10.707,5304.2,7.137],'불타는 평원':[10072.6,14.051,5750.8,9.375],'티리스팔 숲':[8486.6,21.72,535.7,14.433],'동부 역병지대':[11026.6,20.657,604,13.763],'듀로타':[2921.6,25.31,4828.3,16.905],'은빛소나무 숲':[8287.4,20.169,1573.2,13.5],'셴드랄라스':[1004.4,9.84,6607.6,6.569],'강물터':[10852.1,23.271,5478.4,15.542],'죽음의 고개':[10343.8,12,7111.8,8]};
const ZALIAS={'먼지진흙 슾지대':'먼지진흙 습지대'};const zn=z=>ZALIAS[z]||z;const zEq=(a,b)=>!!a&&zn(a)===zn(b);
const ATL={ek:{n:'eastern-kingdoms',w:5120,h:9728,ko:'동부 왕국'},ka:{n:'kalimdor',w:6400,h:10240,ko:'칼림도어'}};
Object.assign(MAPZ,{'하이잘 산':[2418.4,16.68,2671,11.09],'동부 왕국':[8192,51.2,0,97.28]});
const DGENT={'크롤도크 보루':['강물터','37.5,37.2'],'검은바위 나락':['불타는 평원','29.2,38.2'],'검은바위 첨탑':['불타는 평원','29.2,38.2'],'화산 심장부':['불타는 평원','29.2,38.2'],'검은날개 둥지':['불타는 평원','29.2,38.2'],
'혈투의 전장':['페랄라스','59.0,44.8'],'줄구룹':['가시덤불 골짜기','53.9,17.6'],'놈리건':['던 모로','24.4,39.8'],'울다만':['황야의 땅','42.6,10.8'],'스트라솔름':['동부 역병지대','27.0,11.5'],'스트라솔룸':['동부 역병지대','27.0,11.5'],
'스칼로맨스':['서부 역병지대','69.7,73.2'],'아탈학카르 신전':['슬픔의 늪','69.6,53.6'],'가시덩굴 구릉':['불모의 땅','49.0,93.9'],'가시덩굴 우리':['불모의 땅','42.3,89.9'],'죽음의 폐광':['서부 몰락지대','42.6,71.8'],
'검은심연의 나락':['잿빛 골짜기','14.1,13.9'],'검은심연 나락':['잿빛 골짜기','14.1,13.9'],'마라우돈':['잊혀진 땅','29.1,62.6'],'줄파락':['타나리스','38.7,20.0'],'통곡의 동굴':['불모의 땅','46.0,36.5'],'로데론의 폐허':['티리스팔 숲','61.9,72.0'],
'영주의 전당':['아이언포지','40.0,55.0'],'깊은굴 지하철':['아이언포지','76.6,51.2'],'오닉시아의 둥지':['먼지진흙 습지대','52.5,76.6'],'안퀴라즈':['실리더스','28.6,92.4'],'안퀴라즈 폐허':['실리더스','36.5,93.5'],"Temple of Ahn'Qiraj":['실리더스','28.6,92.4'],
'낙스라마스':['동부 역병지대','39.9,25.8'],'그림자송곳니 성채':['은빛소나무 숲','44.8,67.8'],'스톰윈드 지하감옥':['스톰윈드','50.5,66.3']};
function toAtlas(zone,xy){const E=DGENT[zone];if(E&&!MAPZ[zone])return toAtlas(E[0],E[1]);const t=MAPZ[ZALIAS[zone]||zone];if(!t||!xy)return null;const p=String(xy).split(',').map(Number);if(p.length<2||isNaN(p[0]))return null;
let x=t[0]+t[1]*p[0],y=t[2]+t[3]*p[1];const c=x>=8192?'ek':'ka';if(c==='ek')x-=8192;return {c,x,y}}

const AMF0={g:1,r:0,rt:1,tr:0,fp:0,inn:0,my:1,dg:1,lv:'now'};
const amF=()=>Object.assign({},AMF0,ui.amf||{});
const MKS={gate:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.5 21V11a7.5 7.5 0 0 1 15 0v10h-3.6v-9.2a3.9 3.9 0 0 0-7.8 0V21z"/><path fill="currentColor" d="M2.5 20.2h19v1.9h-19z"/><circle cx="12" cy="5.6" r="1.1" fill="currentColor"/></svg>',
check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.6 4.6L19.5 7"/></svg>',
swords:'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M5 4.5l10.5 10.5M19 4.5L8.5 15"/><path d="M13 17.5l4.5-4.5M6.5 13l4.5 4.5"/><path d="M16.8 16.8l2.4 2.4M7.2 16.8l-2.4 2.4"/></svg>'};
const mk=(k,svg)=>'<span class="mk mk-'+k+'">'+svg+'</span>';
const AMIC={g:()=>QMK.g,r:()=>QMK.r,fp:()=>'🦅',inn:()=>'🏠',tr:()=>'<img class="qmk" src="img/ui-book.png" alt="교관">',ob:()=>'⚔️',mo:()=>mk('mo',MKS.swords),mr:()=>QMK.r,mrd:()=>QMK.r,dg:()=>mk('dg',MKS.gate),dgd:()=>mk('dgd',MKS.check)};
const DGLOC={'hall-of-thanes':['아이언포지','40,55'],'ruins-of-lordaeron':['티리스팔 숲','61.9,72'],'wailing-caverns':['불모의 땅','46,36.5'],'deadmines':['서부 몰락지대','42.6,71.8'],'shadowfang-keep':['은빛소나무 숲','44.8,67.8'],
'blackfathom-deeps':['잿빛 골짜기','14.1,13.9'],'stockade':['스톰윈드','50.5,66.3'],'whelgar-excavation':['저습지','38.5,48.5'],'city-of-dalaran':['알터랙 산맥','17.5,66'],'gnomeregan':['던 모로','24.4,39.8'],
'razorfen-kraul':['불모의 땅','42.3,89.9'],'sm-graveyard':['티리스팔 숲','82.6,33.8'],'sm-library':['티리스팔 숲','82.6,33.8'],'sm-armory':['티리스팔 숲','82.6,33.8'],'sm-cathedral':['티리스팔 숲','82.6,33.8'],
'razorfen-downs':['불모의 땅','49,93.9'],'uldaman':['황야의 땅','42.6,10.8'],'zul-farrak':['타나리스','38.7,20'],'maraudon':['잊혀진 땅','29.1,62.6'],'temple-of-atal-hakkar':['슬픔의 늪','69.6,53.6'],
'blackrock-depths':['불타는 평원','29.2,38.2'],'lower-blackrock-spire':['불타는 평원','29.2,38.2'],'upper-blackrock-spire':['불타는 평원','29.2,38.2'],'dire-maul-east':['페랄라스','59,44.8'],'dire-maul-north':['페랄라스','59,44.8'],'dire-maul-west':['페랄라스','59,44.8'],
'scholomance':['서부 역병지대','69.7,73.2'],'stratholme-live':['동부 역병지대','27,11.5'],'stratholme-dead':['동부 역병지대','43.7,19.4'],'drowned-city':['가시덤불 골짜기','21,28'],'alcaz-prison':['먼지진흙 습지대','75.5,13.7'],
'blackmaw-hold':['아즈샤라','38.7,33.4'],'shapers-terrace':['운고로 분화구','48.1,6.1'],'kroldok-stronghold':['강물터','37.5,37.2']};


const dqIsDone=(c,q)=>!!((c.dq||{})[q.id]||(c.mq||{})[q.id]);
const dgGroupName=ds=>{if(ds.length<2)return ds[0].ko;const a=ds.map(d=>d.ko.split(/[:：(（]/)[0].trim());return a.every(x=>x===a[0])?a[0]:ds[0].ko.replace(/\s*(하층|상층|동쪽|서쪽|북쪽)$/,'')}
const dqOf=(c,d)=>d.q.filter(q=>q.side!=='horde'&&(!q.cls||(q.cls&(CLS_BIT[c.cls]||0))));
function dgState(c,d){ const Q=dqOf(c,d).filter(q=>{if(dqIsDone(c,q)||(c.ql||{})[q.id]||!qGone(c,+q.id))return true; const X=QDB&&QDB.get(+q.id);return !!(X&&skOut(c,X)&&!exOut(c,Object.assign({},X,{sk:null})))}); const done=Q.filter(q=>dqIsDone(c,q));const inLog=Q.filter(q=>(c.ql||{})[q.id]&&!dqIsDone(c,q));
const ups=dgUps(c,d).filter(x=>!ownedOf(c,x.it.id)).sort((a,b)=>b.b.g-a.b.g);return {Q,done,inLog,left:Q.filter(q=>!dqIsDone(c,q)),ups,all:Q.length>0&&done.length===Q.length}}


const gItemNote=g=>g&&g[3]==='item'?(g[4]&&g[4]!==g[0]?' · '+g[4]+'에게서 얻음':' · 아이템을 주우면 시작'):'';
const BIGZ=/^(동부 왕국|칼림도어)$/;
let _ZCT=null;let _ZS=null;
let _DGQ=null;const dgOfQ=id=>(_DGQ||(_DGQ=new Map(DGS.flatMap(d=>d.q.map(q=>[q.id,d])))) ).get(id);




const GQ=id=>DB.gq&&DB.gq[id]||null;
const GOB=id=>DB.gobs&&DB.gobs[id]||null;
const GQL=id=>DB.gql&&DB.gql[id]||0;
function gObsApply(){if(!QDB||!DB.gql)return;for(const id in DB.gql){const q=QDB.get(+id);const lv=DB.gql[id];if(q&&lv>0&&lv<(q.m||99)){q.m=lv;q.mObs=1;delete q.mEst}}}
const GJP=(id,j)=>{const g=DB.gjp&&DB.gjp[id];if(!g)return null;if(j)return g[j]||null;const k=Object.keys(g).sort()[0];return k?g[k]:null};
function qPlace(q){const G=q&&GQ(q.id);if(G&&G.ph==='o'&&G.o)return {zone:G.o[0],xy:[G.o[1],G.o[2]],nm:'게임 표시 목표',r:3,gm:1};for(const t of (q&&q.t)||[]){const P=t[3];if(!P||!P[0])continue; const c=P[1];if(c)return {zone:P[0],xy:[c[0],c[1]],nm:t[1],r:c[2]}}const J=q&&GJP(q.id);if(J&&J[0])return {zone:J[0][0],xy:[J[0][1],J[0][2]],nm:'내가 목표를 한 곳',r:3,gm:1};return null}







const amChainOn=()=>me()&&(me().amchain===undefined?true:!!me().amchain);








let AM=null;
const _AMT=new Map();const amTp=p=>({z:p.zone||'',c:p.c,r:trvReg(p.zone||'',p),x:p.x,y:p.y});

const _AML=new Map();const TRVI={walk:'🚶',fly:'🦅',boat:'⛵',tram:'🚇',port:'🌀'};




const amTrvK=K=>Object.entries(K).map(([k,n])=>TRV_K[k]+' '+n+'번').join('·');
const AM_CN={ek:'동부 왕국',ka:'칼림도어'};





let SRCIT=null;


let WLD=null,WLD_LOAD=false;
function wldLoad(force){if(WLD||WLD_LOAD||!dTry('wld',force))return;WLD_LOAD=true;dGet('data/qdb/world.json?v='+D_VER.world,'json').then(j=>{WLD=j||{fp:[],inn:[],tr:{},mob:{}};delete DERR.wld; ui._st=null; if(me()&&!ui.onb&&(ui.tab==='quest'||ui.tab==='home'||ui.tab==='class'||ui.tab==='dungeon'||ui.sheet==='wfr')){const t=document.activeElement; if(ui.tab==='dungeon'&&t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))ui._rpLate=1;else rerender(true)}}).catch(()=>{WLD_LOAD=false;DERR.wld=Date.now()})}
const CAPITAL={human:'스톰윈드',dwarf:'아이언포지',gnome:'아이언포지',nightelf:'다르나서스',skyborne:'스톰윈드'};
const xyTxt=xy=>{const p=(xy||'').split(',');return p.length===2?Math.round(+p[0])+', '+Math.round(+p[1]):''};

const CAMP={'대장기술':['숯돌 바퀴','힘'],'재봉술':['진영 깃발','정신력 (같은 진영)'],'약초채집':['향초','지능'],'연금술':['마나 샘','마나 회복'],'채광':['자석석','근접 전투력'],'무두질':['야영 의자','치명타 2%'],'응급치료':['응급 상자','체력']};


function fpKnown(c,f){if((c.fpk||{})[f[0]+'|'+f[1]])return 'm';if(!c.taxi)return false; const sq=s=>{const t=String(s||'').replace(/\s+/g,'');const k=Object.keys(ZALIAS).find(x=>x.replace(/\s+/g,'')===t);return k?ZALIAS[k].replace(/\s+/g,''):t};const z=sq(f[1]);return c.taxi.some(t=>{const p=t.split(/,\s*/);return sq(p[p.length-1])===z||sq(p[0])===z})?'a':false}
let _MDI=null;
let _MD=null;



const isPC=()=>window.innerWidth>=1240;
function recMapOn(c){return c.recMap!=null?!!c.recMap:isPC()}
{const bp=()=>window.innerWidth>=1240?2:window.innerWidth>=1000?1:0;let was=bp();addEventListener('resize',()=>{const n=bp();if(n!==was){was=n;try{if(me())rerender(true)}catch(e){}}})}
document.addEventListener('mouseover',e=>{const t=e.target.closest&&e.target.closest('.st[data-hk],.gp[data-hk]');const k=t?t.dataset.hk:null;if(k===ui._hlk)return;ui._hlk=k;
document.querySelectorAll('.gp.hl,.st.hlc').forEach(x=>x.classList.remove('hl','hlc'));if(!k)return;
document.querySelectorAll('[data-hk]').forEach(x=>{if(x.dataset.hk===k)x.classList.add(x.classList.contains('gp')?'hl':'hlc')})});

const ZID={'엘윈 숲':12,'던 모로':1,'모단 호수':38,'서부 몰락지대':40,'붉은마루 산맥':44,'그늘숲':10,'가시덤불 골짜기':33,'저습지':11,'아라시 고원':45,'힐스브래드 구릉지':267,'알터랙 산맥':36,'황야의 땅':3,'슬픔의 늪':8,'저주받은 땅':4,'이글거리는 협곡':51,'불타는 평원':46,'동부 내륙지':47,'서부 역병지대':28,'동부 역병지대':139,'티리스팔 숲':85,'은빛소나무 숲':130,'스톰윈드':1519,'아이언포지':1537,
'텔드랏실':141,'다르나서스':1657,'어둠의 해안':148,'잿빛 골짜기':331,'돌발톱 산맥':406,'불모의 땅':17,'잊혀진 땅':405,'버섯구름 봉우리':400,'먼지진흙 습지대':15,'먼지진흙 슾지대':15,'페랄라스':357,'타나리스':440,'운고로 분화구':490,'악령의 숲':361,'여명의 설원':618,'아즈샤라':16,'실리더스':1377,'듀로타':14,'멀고어':215,'달의 숲':493,'오그리마':1637,'썬더 블러프':1638,'언더시티':1497,'죽음의 고개':41,'강물터':16591,'셴드랄라스':16651};
const gmUrl=z=>ZID[z]&&ZID[z]<10000?'https://wow.zamimg.com/images/wow/classic/maps/kokr/original/'+ZID[z]+'.jpg':'';

const lo_=(v,m)=>v-m;
const RG={};let rgT=0;
const CAVE_RE=/광산|동굴|굴|갱도|채석장|지하|무덤|구덩이|은신처|하수도|납골당|소굴|틈새|우물/;
const rgId=z=>{const id=ZID[z]||ZID[zn(z)];return id&&(D_VER.rgz||[]).includes(id)?id:0};
function rgGrid(z){const id=rgId(z);if(!id)return null;const g=RG[id];if(g)return g.c?g:null;
RG[id]={wait:1};const im=new Image();
im.onload=()=>{try{const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h).data;const c=new Uint8Array(w*h);for(let i=0;i<c.length;i++)c[i]=Math.max(1,d[i*4]);RG[id]={w,h,c,P:new Map()};clearTimeout(rgT);rgT=setTimeout(rgRedraw,60)}catch(e){RG[id]={bad:1}}};
im.onerror=()=>{RG[id]={bad:1}};im.src='data/route/'+id+'.png?v='+D_VER.rg;return null}
function rgRedraw(){if(AM&&AM.draw&&document.getElementById('amap'))AM.draw();else if(document.querySelector('.gmap'))rerender(true)}
function rgPath(z,a,b){const g=rgGrid(z);if(!g)return null;const key=(+a[0]).toFixed(1)+','+(+a[1]).toFixed(1)+'>'+(+b[0]).toFixed(1)+','+(+b[1]).toFixed(1);const hit=g.P.get(key);if(hit)return hit;
const {w,h}=g;let c=g.c;const gx=v=>Math.max(0,Math.min(w-1,Math.floor(v/100*w))),gy=v=>Math.max(0,Math.min(h-1,Math.floor(v/100*h)));
const s=gy(a[1])*w+gx(a[0]),t=gy(b[1])*w+gx(b[0]),tx=t%w,ty=(t/w)|0,N=w*h;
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
const K=[P[0]];for(let i=0;i<P.length-1;){let j=P.length-1;while(j>i+1&&lc(P[i],P[j])>(acc[j]-acc[i])*1.02+.5)j-=j-i<40?1:Math.max(1,(j-i)>>3);K.push(P[j]);i=j}
let Q=K.map(i=>[((i%w)+.5)/w*100,(((i/w)|0)+.5)/h*100]);Q[0]=[+a[0],+a[1]];Q[Q.length-1]=[+b[0],+b[1]];
for(let it=0;it<2&&Q.length>2;it++){const R=[Q[0]];for(let k=0;k<Q.length-1;k++){const p=Q[k],q=Q[k+1],d=Math.hypot(q[0]-p[0],q[1]-p[1]),f=d>0?Math.min(.25,.6/d):.25;R.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f],[q[0]+(p[0]-q[0])*f,q[1]+(p[1]-q[1])*f])}R.push(Q[Q.length-1]);Q=R}
let len=0;for(let k=1;k<Q.length;k++)len+=Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);const st=Math.hypot(b[0]-a[0],b[1]-a[1]);
let half=len/2,mid=null;for(let k=1;k<Q.length;k++){const d=Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);if(half<=d||k===Q.length-1){const f=d?Math.min(1,half/d):0;mid=[Q[k-1][0]+(Q[k][0]-Q[k-1][0])*f,Q[k-1][1]+(Q[k][1]-Q[k-1][1])*f,Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]];break}half-=d}
const r={p:Q,len,mid,far:blk>4*GK||(st>8&&len>st*2.6)};g.P.set(key,r);return r}
function gmapHtml(z,pins,line,big,zoom,ours){const u=ours&&MAPZ[ZALIAS[z]||z]?'':gmUrl(z);const A=u?null:gmAtlasBg(z);
let tf='',sc=1,TX=0;if(zoom){const xs=pins.map(p=>p.x),ys=pins.map(p=>p.y);if(xs.length){const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);sc=Math.max(1,Math.min(2.6,100/(Math.max(x1-x0,(y1-y0)*1.2)+24)));
const M=4;
let tx=50-(x0+x1)/2*sc,ty=50-(y0+y1)/2*sc;tx=Math.max(lo_(100-100*sc,M),Math.min(M,tx));ty=Math.max(lo_(100-100*sc,M),Math.min(M,ty));
tx=Math.min(Math.max(tx,5-x0*sc),95-x1*sc);ty=Math.min(Math.max(ty,6-y0*sc),94-y1*sc);
TX=tx;if(sc>1.05||y0<5||x0<5||x1>95||y1>95)tf=' style="--s:'+sc.toFixed(2)+';transform:translate('+tx.toFixed(1)+'%,'+ty.toFixed(1)+'%) scale('+sc.toFixed(2)+')"';else{sc=1;TX=0}}}
const lab=[];pins.forEach(p=>{if(!p.lab)return;if(lab.some(q=>Math.abs(q.x-p.x)*sc<16&&Math.abs(q.y-p.y)*sc<7)||lab.some(q=>q.lab===p.lab&&Math.abs(q.x-p.x)*sc<30&&Math.abs(q.y-p.y)*sc<14)||pins.some(q=>q!==p&&(q.x-p.x)*sc>1&&(q.x-p.x)*sc<15&&Math.abs(q.y-p.y)*sc<4))p.lab='';else lab.push(p)});
let s='<div class="gmap'+(big?' big':'')+(!u&&!A?' nomap':'')+(A?' atl':'')+'"'+(A?' style="aspect-ratio:'+A.ar+'"':'')+'><div class="gin"'+tf+'>'+(u?'<img src="'+u+'" alt="'+esc(z)+' 지도" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')">':A?A.im:'');
if(line&&line.length>1){let sv='';const AR=A?+A.ar:1024/683;const arr=[];
for(let i=1;i<line.length;i++){const a=line[i-1],b=line[i];const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<.5)continue;
const rp=d>=1.5&&!line.noRoute?rgPath(z,a,b):null;
if(rp&&!rp.far){const pt=rp.p.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');
sv+='<polyline points="'+pt+'" fill="none" stroke="#2a1a06" stroke-opacity=".7" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><polyline class="grt" points="'+pt+'" fill="none" stroke="#ffd65a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
if(rp.len>=7&&rp.mid)arr.push([rp.mid[0],rp.mid[1],rp.mid[2],rp.mid[3]]);continue}
const far=(rp&&rp.far)||d>32;
sv+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(far?'#ffd65a88':'#ffd65a')+'" stroke-width="'+(far?1.6:2.5)+'" stroke-dasharray="'+(far?'3 6':'7 6')+'" vector-effect="non-scaling-stroke"/>';
if(d>=7)arr.push([(a[0]+b[0])/2,(a[1]+b[1])/2,b[0]-a[0],b[1]-a[1]])}
s+='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+sv+'</svg>';
arr.forEach(m=>{s+='<i class="gar" style="left:'+m[0].toFixed(2)+'%;top:'+m[1].toFixed(2)+'%;--a:'+Math.atan2(m[3],m[2]*AR).toFixed(3)+'rad"></i>'})}
(DB.ent||[]).forEach(e=>{if(!zEq(e.z,z)||!CAVE_RE.test(e.n||''))return;s+='<span class="gpe" style="left:'+e.x+'%;top:'+e.y+'%" title="'+esc(e.n)+' 입구">'+MKS.gate+(big?'<i>'+esc(e.n)+' 입구</i>':'')+'</span>'});
pins.forEach(p=>{if(p.rad)s+='<span class="gpa" style="left:'+p.x+'%;top:'+p.y+'%;width:'+2*p.rad+'%;height:'+2*p.rad+'%"></span>'});
pins.forEach(p=>{s+=(p.k==='o'?'<span class="gpo" style="left:'+p.x+'%;top:'+p.y+'%"></span>':'<button class="gp k-'+p.k+(p.on?' on':'')+'" style="left:'+p.x+'%;top:'+p.y+'%"'+(p.a?' data-a="'+p.a+'" data-k="'+esc(String(p.id))+'"':'')+(p.hk?' data-hk="'+esc(p.hk)+'"':'')+'>'+(p.ic||esc(p.t||''))+(p.more&&p.more.length?'<small class="gpm">·'+p.more.join('·')+'</small>':'')+(p.c>1?'<em>'+p.c+'</em>':'')+'</button>')+(p.lab?'<span class="gl'+(p.x*sc+TX>64?' rt':'')+'" style="left:'+p.x+'%;top:'+p.y+'%">'+esc(p.lab)+'</span>':'')});
return s+'</div><span class="gz">'+esc(z)+(sc>1?' · 확대':'')+(!u&&!A?' · 지도 그림 없음 (좌표만)':'')+'</span></div>'}

const miniStyle=c=>c.miniStyle||'game';
const mapSt=c=>ui.amForce&&ui.tab==='quest'&&ui.qmode==='atlas'?'atlas':c.mapStyle||(amHome(c).z>.3?'atlas':'game');
function gmStyleSeg(c,mini){const st=mini?miniStyle(c):mapSt(c);return '<span class="gmseg">'+[['game','게임 지도'],['atlas','우리 지도']].map(x=>'<button class="'+(st===x[0]?'on':'')+'" data-a="mapst" data-k="'+x[0]+'"'+(mini?' data-f="mini"':'')+'>'+x[1]+'</button>').join('')+'</span>'}

const ZIC=[['엘윈','achievement_zone_elwynnforest'],['서부 몰락','achievement_zone_westfall_01'],['붉은마루','achievement_zone_redridgemountains'],['그늘숲','achievement_zone_duskwood'],['가시덤불','achievement_zone_stranglethorn_01'],['던 모로','achievement_zone_dunmorogh'],['모단','achievement_zone_lochmodan'],['저습지','achievement_zone_wetlands_01'],['아라시','achievement_zone_arathihighlands_01'],['힐스브래드','achievement_zone_hillsbradfoothills'],['알터랙','achievement_zone_alteracmountains_01'],['황야의 땅','achievement_zone_badlands_01'],['슬픔의 늪','achievement_zone_swampsorrows_01'],['저주받은','achievement_zone_blastedlands_01'],['이글거리는','achievement_zone_searinggorge_01'],['불타는 평원','achievement_zone_burningsteppes_01'],['동부 내륙','achievement_zone_hinterlands_01'],['서부 역병','achievement_zone_westernplaguelands_01'],['동부 역병','achievement_zone_easternplaguelands'],['티리스팔','achievement_zone_tirisfalglades_01'],['은빛소나무','achievement_zone_silverpine_01'],['텔드랏실','achievement_zone_darnassus'],['어둠의 해안','achievement_zone_darkshore_01'],['잿빛','achievement_zone_ashenvale_01'],['돌발톱','achievement_zone_stonetalon_01'],['불모','achievement_zone_barrens_01'],['잊혀진 땅','achievement_zone_desolace'],['버섯구름','achievement_zone_thousandneedles_01'],['먼지진흙','achievement_zone_dustwallowmarsh'],['페랄라스','achievement_zone_feralas'],['타나리스','achievement_zone_tanaris_01'],['운고로','achievement_zone_ungorocrater_01'],['악령의 숲','achievement_zone_felwood'],['여명의 설원','achievement_zone_winterspring'],['아즈샤라','achievement_zone_azshara_01'],['실리더스','achievement_zone_silithus_01'],['듀로타','achievement_zone_durotar'],['멀고어','achievement_zone_mulgore_01'],['달의 숲','spell_arcane_teleportmoonglade'],['아이언포지','inv_misc_tournaments_banner_dwarf'],['스톰윈드','inv_misc_tournaments_banner_human']];
const zIco=z=>{const f=ZIC.find(x=>String(z||'').includes(x[0]));return f?f[1]:'inv_misc_map_01'};
const CAPZ=new Set(['스톰윈드','아이언포지','다르나서스','오그리마','썬더 블러프','언더시티']);
function secNodes(S){const by=new Map();let prev=S.z.split(' · ')[0];
for(const q of S.q){const X=QDB&&QDB.get(q.id);let z=(X&&X.z&&MAPZ[zn(X.z)]?X.z:'')||q.gz||prev;if(CAPZ.has(z))z=prev;prev=z;if(!by.has(z))by.set(z,[]);by.get(z).push(q)}
const E=[...by.entries()];const keep=E.filter(([z,qs])=>qs.length>2);if(!keep.length)return [{z:S.z.split(' · ')[0],a:S.a,b:S.b,S,sq:S.q}];
const G=keep.map(([z,qs])=>({z,a:S.a,b:S.b,S,sq:qs.slice()}));
E.forEach(([z,qs],i)=>{if(qs.length>2)return;const before=E.slice(0,i).reverse().find(e=>e[1].length>2);const g=G.find(g=>g.z===(before||keep[0])[0]);g.sq.push(...qs)});
return G}
const _so={};function segOrd(c,segs,R){const i0=R.indexOf(segs[0]);const last=S=>{const N=secNodes(S);return N[N.length-1].z};let prev=(c.lpos&&MAPZ[zn(c.lpos.z)]&&c.lpos.z)||(i0>0?last(R[i0-1]):segs[0].z.split(' · ')[0]);
const key=[c.race,c.cls,c.lv>=60?3:c.lv>=40?2:1,prev,i0,QDB?QDB.size:0].join('|');if(_so.k===key)return _so.v;let net=null;const out=[];
const dt=(a,b)=>{if(a===b)return 0;try{net=net||trvNet(c);const g=trvGo(net,trvPt(a),trvPt(b));return g?g.t:99}catch(e){return 99}};
for(const S of segs){const N=secNodes(S);if(N.length<2||N.length>4){out.push(...N);prev=N[N.length-1].z;continue}
let best=null;const go=(p,rest,t,ord)=>{if(best&&t>=best.t-.5)return;if(!rest.length){best={t,ord};return}for(const n of rest)go(n.z,rest.filter(x=>x!==n),t+dt(p,n.z),ord.concat(n))};go(prev,N,0,[]);
const O=best?best.ord:N;out.push(...O);prev=O[O.length-1].z}
_so.k=key;_so.v=out;return out}
function recPlans(c){const L=c.lv;const R=routeOf(c);const out=[];
const segs=R.filter(S=>S.b>=L).slice(0,3);
if(segs.length){const nodes=segOrd(c,segs,R);const i0=Math.max(0,nodes.findIndex(n=>L>=n.a&&L<=n.b));
out.push({k:'app',name:'앱 추천 루트',nodes:nodes.slice(i0,i0+5),n:segs.reduce((n,S)=>n+S.q.length,0)})}
if(QDB){const Z={};for(const q of QDB.values()){if(!q.z||q.c==='던전'||q.c==='기타'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if(/스톰윈드|아이언포지|다르나서스|특별/.test(q.z))continue;if((q.lv||0)<L-2||(q.lv||0)>L+4||(q.m||0)>L)continue;(Z[q.z]=Z[q.z]||[]).push(q)}
const top=Object.entries(Z).sort((a,b)=>b[1].length-a[1].length).slice(0,3).map(([z,qs])=>{const lv=qs.map(q=>q.lv).sort((a,b)=>a-b);return {z,a:lv[0],b:lv[lv.length-1],qs}}).sort((a,b)=>a.a-b.a);
if(top.length)out.push({k:'many',name:'퀘스트 많은 곳',nodes:top,n:top.reduce((n,t)=>n+t.qs.length,0)})}
if(PVE){const A=out.find(p=>p.k==='app');const o2=[];if(A)o2.push(Object.assign({},A,{name:'빠른 레벨업',ic:'⚡',why:'가까운 순서 · 같은 마을은 모아서'}));
if(QDB){const G=A?gearPlan(c,A.nodes):null;if(G)o2.push(G);const Zp=zonePlan(c,A);if(Zp)o2.push(Zp)}if(o2.length)return o2}
return out}
let _QUP={k:'',m:new Map()};
function qUpIt(c,id){const k=c.id+'|'+c.lv+'|'+c.spec+'|'+(c.spec2||'')+'|'+gmEff(c)+'|'+JSON.stringify(c.eq||{})+JSON.stringify(c.eqv||{});if(_QUP.k!==k)_QUP={k,m:new Map()};if(_QUP.m.has(id))return _QUP.m.get(id);
const R=qRw(id);const C2=dgC2(c);let best=null;
for(const x of [...(R.ch||[]),...(R.fx||[])]){const it=IT.get(x[0]);if(!it||!usable(it,c)||clothNo(c,it))continue;for(const cc of C2?[c,C2]:[c]){const b=bestSlot(it,cc);if(b&&b.g>.01&&(!best||b.g>best.g))best={it,g:b.g,s:b.s,two:cc!==c}}}
_QUP.m.set(id,best);return best}
function gearPlan(c,nodes){const L=c.lv;const out=[];let tot=0;
for(const n of nodes){const qs=[];for(const q of QDB.values()){if(!zEq(q.z,n.z)||q.c==='던전'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if((q.lv||0)<L-4||(q.lv||0)>n.b+2||(q.m||0)>Math.max(L,n.a)+1)continue;if(qUpIt(c,q.id))qs.push(q)}
if(qs.length){out.push({z:n.z,a:n.a,b:n.b,qs,cap:40});tot+=qs.length}}
return out.length?{k:'gear',name:'템 파밍',ic:'🎁',why:'껴지는 보상만 · 앞 퀘스트 같이',nodes:out,n:tot}:null}
function zonePlan(c,A){const L=c.lv;const Z={};for(const q of QDB.values()){if(!q.z||q.c==='던전'||q.c==='기타'||!qdbOk(c,q)||mqDone(c,q)||exOut(c,q))continue;if(/스톰윈드|아이언포지|다르나서스|특별|직업/.test(q.z))continue;if((q.lv||0)>L+2||(q.m||0)>L)continue;(Z[q.z]=Z[q.z]||[]).push(q)}
const cur=(c.lpos&&c.lpos.z)||(A&&A.nodes[0]&&A.nodes[0].z)||'';const near=qs=>qs.filter(q=>(q.lv||0)>=L-6).length;
const ent=Object.entries(Z).filter(([z,qs])=>qs.length>=3).sort((a,b)=>(zEq(b[0],cur)-zEq(a[0],cur))||(near(b[1])-near(a[1]))||(b[1].length-a[1].length));
const nodes=ent.slice(0,4).map(([z,qs])=>{const lv=qs.map(q=>q.lv||0).sort((a,b)=>a-b);return {z,a:lv[0],b:lv[lv.length-1],qs,cap:80}});
return nodes.length?{k:'zone',name:'지역 정리',ic:'🗺',why:'이 지역 남은 것 다 · 낮은 레벨 포함',nodes,n:nodes.reduce((t,x)=>t+x.qs.length,0)}:null}
let _PRV=null;function qRev(id){if(!_PRV){_PRV=new Map();for(const X of QDB.values())for(const p of [...(X.pre||[]),...(X.pre1||[])]){if(!_PRV.has(p))_PRV.set(p,[]);_PRV.get(p).push(X.id)}}return _PRV.get(id)||[]}
function qLaterUp(c,id){const seen=new Set([id]);let fr=[id];for(let d=0;d<4&&fr.length;d++){const nx=[];for(const i of fr){const later=[];let ch=null;try{ch=chainOf(i)}catch(e){}if(ch&&ch.length>1){const k=ch.findIndex(r=>r[6]===i);ch.slice(k+1).forEach(r=>{if(r[6])later.push(r[6])})}qRev(i).forEach(x=>later.push(x));
for(const j of later){if(seen.has(j))continue;seen.add(j);const X=QDB.get(j);if(!X||!qdbOk(c,X)||mqDone(c,X))continue;const u=qUpIt(c,j);if(u)return u;nx.push(j)}}fr=nx}return null}
function chainTab(c,ST){ui._chN=0;if(!QDB)return '';const ql=c.ql||{};const seen=new Map(),stPos=new Map();
ST.forEach((s,si)=>s.items.forEach(it=>{if(!stPos.has(it.q.id))stPos.set(it.q.id,si)}));
const L=c.lv||1;const mqN=Object.keys(c.mq||{}).map(Number).filter(i=>{const X=QDB.get(i);return X&&(X.lv||0)>=L-6});
const cand=[...new Set([...stPos.keys(),...Object.keys(ql).filter(k=>ql[k]>=1&&ql[k]<3).map(Number),...mqN])];
for(const id of cand){let ch=null;try{ch=chainOf(id)}catch(e){}if(!ch)continue;ch=ch.filter(r=>r[6]);if(ch.length<3)continue;const root=ch[0][6];const o=seen.get(root);if(!o||o.ch.length<ch.length)seen.set(root,{ch})}
const rows=[...seen.values()].map(({ch})=>{const ids=ch.map(r=>r[6]);const dn=ids.map(i=>{const X=QDB.get(i);return !!(X&&mqDone(c,X))});const cur=dn.indexOf(false);if(cur<0)return null;{const X=QDB.get(ids[cur]);if(!X||!qdbOk(c,X)||exOut(c,X))return null}
const inR=new Set(ids.filter(i=>stPos.has(i)));const pos=Math.min(...ids.map(i=>stPos.has(i)?stPos.get(i):1e9));return {ch,ids,dn,cur,inR,pos,u:qUpIt(c,ids[ids.length-1])}}).filter(Boolean).sort((a,b)=>((b.cur>0)-(a.cur>0))||a.pos-b.pos||a.ids.length-b.ids.length);
ui._chN=rows.length;if(!rows.length)return '<p class="empty-st">이 동선엔 3단계 넘는 연계 퀘스트가 없어요.</p>';
return '<div class="chtab">'+rows.slice(0,12).map(r=>{const cq=QDB.get(r.ids[r.cur]);const z=(cq&&((cq.g&&cq.g[1])||cq.z))||'';
return '<button class="chr" data-a="mmgo" data-k="'+r.ids[r.cur]+'"><span class="m"><b>'+esc(r.ch[0][1])+'</b><span class="chd">'+r.ids.map((i,j)=>'<i class="'+(r.dn[j]?'f':j===r.cur?'c':'')+(r.inR.has(i)?' r':'')+'"></i>').join('')+'<em>'+(r.cur+1)+'/'+r.ids.length+'</em></span><small>지금 「'+esc(cq?cq.n:r.ch[r.cur][1])+'」'+(z?' · '+esc(z):'')+(r.u?' · 🎁 '+esc(r.u.it.nm):'')+'</small></span><i class="cv">›</i></button>'}).join('')
+'<p class="chleg"><i class="f"></i>끝냄<i class="c"></i>지금<i class="r"></i>이 동선에 있음</p></div>'}
function qTodoL(id){const X=QDB&&QDB.get(+id);if(!X)return [];let T=[];try{T=tasksOf(QD.get(+id)||{},X.o||'')}catch(e){}
if(T.length)return T.map(t=>(T_IC[t.type]||'•')+' '+t.nm+(t.cnt?' '+t.cnt:''));
if(X.r&&X.r[0]&&(!X.g||X.r[0]!==X.g[0]))return ['💬 '+X.r[0]+(X.r[1]&&X.g&&X.r[1]!==X.g[1]?'('+X.r[1]+')':'')+'에게 가기'];return []}
function qTodo(id){const L=qTodoL(id);if(!L.length)return '';const G=[];L.slice(0,3).forEach(t=>{const i=t.indexOf(' '),ic=t.slice(0,i),nm=t.slice(i+1);const g=G[G.length-1];if(g&&g[0]===ic)g[1].push(nm);else G.push([ic,[nm]])});return G.map(g=>g[0]+' '+g[1].join(', ')).join(' · ')+(L.length>3?' 외 '+(L.length-3):'')}
function qMobs(id){const X=QDB&&QDB.get(+id);const out=[];((X&&X.t)||[]).forEach(t=>{if(t&&t[0]==='수집'&&Array.isArray(t[2]))t[2].forEach(m=>{let n=m&&m[0];if(!n)return;if(typeof D_NPCKO!=='undefined'&&D_NPCKO[n])n=D_NPCKO[n];if(!out.includes(n))out.push(n)})});
const K=out.filter(n=>/[가-힣]/.test(n));return K.length?K:out}
function qRwTxt(c,id,gi){if(typeof rwLoad==='function')rwLoad();const R=RWD.get(+id)||{};const u=qUpIt(c,+id);return [(R.xp?'+'+R.xp.toLocaleString()+' XP':''),(gi?'🎯 '+gi.nm:''),(u&&!(gi&&gi.nm===u.it.nm)?'🎁 '+u.it.nm:'')].filter(Boolean).join(' · ')}
const qXy=xy=>{const q=xyOf(xy);return q&&q[0]>=0&&q[1]>=0?' '+Math.round(q[0])+', '+Math.round(q[1]):''};
function qNfRows(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return [];const R=[];
const td=type==='turn'||o.noTodo?[]:qTodoL(id);if(td.length)R.push(['할 일',o.lite?esc(qTodo(id)):td.slice(0,5).map(esc).join('<br>')+(td.length>5?'<br>외 '+(td.length-5):'')]);
if(type!=='turn'){const M=qMobs(id);if(M.length)R.push(['얻는 곳',esc(M.slice(0,3).join(', '))+(M.length>3?' 외 '+(M.length-3):'')])}
const g=X.g,r=X.r;
if(type==='get'&&g&&g[0])R.push(['받는 곳',esc(g[0])+(g[3]==='item'?' (물건)':'')+'<small>'+esc((g[1]||'')+qXy(g[2]))+'</small>']);
if(type!=='get'&&r&&r[0])R.push(['반납',esc(r[0])+'<small>'+esc((r[1]||'')+qXy(r[2]))+'</small>']);
const rw=qRwTxt(c,id,o.gi);if(rw)R.push(['보상',esc(rw)]);return R}
function qNf(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return '';const R=qNfRows(c,id,type,o);if(!R.length&&!X.o)return '';
return '<div class="qnf">'+R.map(x=>'<div class="qnr"><i>'+x[0]+'</i><span>'+x[1]+'</span></div>').join('')+(X.o&&!o.noTxt?'<details class="qnt"><summary>퀘스트 글</summary><p>'+esc(X.o)+'</p></details>':'')+'</div>'}
function qSum(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return '';const P=[];
if(type==='turn'){if(X.r&&X.r[0])P.push(X.r[0]+'에게')}
else if(o.noTodo){const M=qMobs(id);if(M.length)P.push('얻는 곳 '+M.slice(0,2).join(', ')+(M.length>2?' 외 '+(M.length-2):''));if(X.r&&X.r[0])P.push('반납 '+X.r[0])}
else{const t=qTodo(id);if(t)P.push(t)}
const rw=qRwTxt(c,id);if(rw)P.push(rw);return P.join(' · ')}
function qNd(c,id,type,o){o=o||{};const X=QDB&&QDB.get(+id);if(!X)return o.pre?'<small>'+o.pre+'</small>':'';const sm=qSum(c,id,type,o);const R=qNfRows(c,id,type,o);if(o.pre)o.pre=String(o.pre).replace(/^\s*·\s*/,'');
return '<details class="qnd"><summary><span>'+(o.pre||'')+(o.pre&&sm?' · ':'')+esc(sm)+'</span></summary><div class="qnf">'+R.map(x=>'<div class="qnr"><i>'+x[0]+'</i><span>'+x[1]+'</span></div>').join('')+(X.o?'<p class="qno">'+esc(X.o)+'</p>':'')+'</div></details>'}

function stNf(c,s){const seen=new Set();const L=s.items.filter(it=>{const k=it.type+it.q.id;if(seen.has(k))return false;seen.add(k);return true});
return '<details class="nxd"><summary aria-label="퀘스트 설명 펼치기"></summary>'+L.map(it=>'<div class="nxq"><b>'+RST[it.type][0]+' · '+esc(it.q.nm)+'</b>'+qNf(c,it.q.id,it.type,PVE?{gi:gqIt(c,it.q)}:{})+'</div>').join('')+'</details>'}

function stUp(c,s,gear){for(const it of s.items){if(it.type==='turn'||(gear&&it.type==='get')){const u=qUpIt(c,it.q.id);if(u)return u}}return null}
function stWhy(c,s,pk){const R=[];const its=s.items;const ups=[];its.forEach(it=>{if(it.type==='turn'||(pk.k==='gear'&&it.type==='get')){const u=qUpIt(c,it.q.id);if(u&&!ups.some(x=>x.it.id===u.it.id))ups.push(u)}});
if(ups.length)R.push('🎁 '+ups.slice(0,2).map(u=>'「'+u.it.nm+'」').join(' ')+(ups.length>2?' 외 '+(ups.length-2):'')+' 껴요');
else{ let eu=null;for(const it of its){eu=qLaterUp(c,it.q.id);if(eu)break}
if(eu)R.push('🎁 「'+eu.it.nm+'」까지 이어져요')}
if(its.some(it=>it.q.gqi))R.push('🎯 로드맵 템');
if(its.some(it=>it.q.dg||it.q.dgq))R.push('🏰 던전 준비');
if(its.some(it=>it.q.rpf))R.push('🏅 평판');
const n=new Set(its.map(it=>it.q.id)).size;if(n>1)R.push(s.mix?'한 마을에서 '+n+'개':'한곳에서 '+n+'개');
if(!R.length)R.push(s.trv&&s.trv.t>=.5?'다음으로 가까운 곳 · 약 '+trvMin(s.trv.t):c.lpos&&c.lpos.xy?'가장 가까운 곳':'여기서 시작');
return '<div class="qwhy"><b>왜?</b> '+R.slice(0,3).map(esc).join(' · ')+'</div>'}
let _FVZ=null;const fvTag=q=>{if(!PVE||!q||+q.id<90000||!QDB)return '';if(!_FVZ){const T={};for(const X of QDB.values()){if(!X.z)continue;const t=T[X.z]=T[X.z]||[0,0];t[0]++;if(X.id>=90000)t[1]++}_FVZ={};for(const z in T)_FVZ[z]=T[z][1]/T[z][0]}const X=QDB.get(+q.id);const z=X&&X.z;return z&&_FVZ[z]>=.5?'':' · ✨포에버 추가'};
function recQ(id,z0){if(hordeQ(+id))return null; const q=(QDB&&QDB.get(id))||(QDB?rqAsQ(id):null);const d=QD.get(id)||{};if(!q&&!d.g)return null;
const G=(q&&q.g)||d.g||[],R=(q&&q.r)||d.r||[];const t=(d.t||[])[0];const wf=(d.wf&&d.wf.t)||[];const qp=qPlace(q);const txy=t?xyOf(t[2]):null;
const GO=GOB(id)||{},GG=GQ(id);
const talk=t&&((t[0]==='대화'&&/반납하는 NPC와 이야기/.test(t[1]||''))||(t[0]==='전달'&&!txy&&(d.t||[]).length===1));
const gxy=xyOf(G[2])||(GO.g&&zEq(GO.g[0],G[1]||(q&&q.z)||z0)?[GO.g[1],GO.g[2]]:null);
const rT=GG&&GG.ph==='t'&&GG.o&&zEq(GG.o[0],R[1]||(q&&q.z)||z0)?[GG.o[1],GG.o[2]]:null;const rxy=xyOf(R[2])||rT||(GO.r&&zEq(GO.r[0],R[1]||(q&&q.z)||z0)?[GO.r[1],GO.r[2]]:null);
let o=talk?null:t&&t[1]?{nm:t[1],xy:txy||(qp&&qp.xy),z:txy?null:qp&&qp.zone}:qp&&!(d.t&&d.t.length)?{nm:qp.nm,xy:qp.xy,z:qp.zone}:null;
if(o&&GG&&GG.ph==='o'&&GG.o){o={nm:o.nm,xy:[GG.o[1],GG.o[2]],z:GG.o[0]};if(GG.w&&zEq(GG.w[0],GG.o[0])&&Math.hypot(GG.w[1]-GG.o[1],GG.w[2]-GG.o[2])>2.5)o.via=[GG.w[1],GG.w[2]]}
const qt=(q&&q.o)||'',zq=(q&&q.z)||z0;
if(o&&o.nm&&!/[가-힣]/.test(o.nm)){const k=qCountObj(qt);if(k)o=Object.assign({},o,{nm:k.replace(/\s\d+(개|마리|명|장)$/,'')})}
const repUp=/평판/.test(qt)&&!/평판을?\s?유지/.test(qt);
if(!o&&!talk&&qt&&qObjAct(qt)){const pl=qTextPlace(qt,zq);o={nm:pl?pl.nm:'퀘스트 목표',xy:pl&&pl.xy||null,z:zq,tx:1}}
return {id,nm:(q&&q.n)||'',lv:(q&&q.lv)||0,z:zq,g:[G[0],G[1]||zq,gxy],r:[R[0],R[1]||zq,rxy],o, rep:repUp&&!o,cnt:wf.filter(x=>x[1]>0)}}
function mTxt(q){return ((q&&q.m)||1)+'레벨부터'+(q&&q.mEst?' (추정)':'')}
function preFirst(c,id){const X=QDB&&QDB.get(id);if(!X)return null;const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
for(const g0 of [...(X.pre||[]).map(p=>[p]),...(X.pre1&&X.pre1.length?[X.pre1]:[]),...(QPAR[id]!=null&&!(X.pre||[]).includes(QPAR[id])?[[QPAR[id]]]:[])]){ const g=g0.length>1?g0.filter(p=>{const P=QDB.get(p);return !P||qdbOk(c,P)}):g0;if(!g.length||g.some(dn))continue;const P=QDB.get(g.find(p=>QDB.has(p)));if(P)return P}return null}
function preHint(c,id){if(!QDB)return '';const D=QDB.get(id);if(!D)return '';const ql=c.ql||{};
const par=QPAR[id]!=null&&!((QDB.get(QPAR[id])||{}).bc===id&&!(D.pre||[]).length&&!(D.pre1||[]).length)?QPAR[id]:null;
const P=[...new Set([...(D.pre||[]),...((D.pre1&&D.pre1.length===1)?D.pre1:[]),...(par!=null?[par]:[])])].filter(p=>p!==id);
for(const p of P){const X=QDB.get(p);if(!X||mqDone(c,X)||(ql[p]||0)>=1)continue;return ' · <b class="prh">먼저 「'+esc(X.n||'')+'」</b>'}return ''}
function qObjAct(t){return /(처치|모아|모으|모집|구출|해제|호위|회수|채취|획득|수집|파괴|제거|불태|죽여|잡아|조사해)/.test(t)||/\d+\s?(개|마리|명|장|곳|번)/.test(t)}
function qTextPlace(t,zone){const H=(typeof QHUB!=='undefined'&&QHUB[zone])||[];const nz=s=>String(s).replace(/\s|의/g,'');
const re=/((?:[가-힣A-Za-z'’]+\s){0,3}[가-힣A-Za-z'’]+?)(에서|의? 곳곳| 근처에서| 근처| 주위에|에 있는| 밖으로| 안에서)/g;let m;const C=[];
while((m=re.exec(t))){const after=t.slice(m.index+m[0].length,m.index+m[0].length+18);if(/에게/.test(after)&&!/에게서/.test(after))continue;
const nm=qLastWords(m[1]);if(!nm||nm.length<2||/에게서$/.test(nm))continue;
const k=nz(nm);let hit=null;for(const h of H){const hk=nz(h[0]);let p=0;while(p<hk.length&&p<k.length&&hk[p]===k[p])p++;if(k.includes(hk)||hk.includes(k)||p>=3){hit=h;break}}
C.push({nm,xy:hit?[hit[1],hit[2]]:null})}
const best=C.find(x=>x.xy)||C[0];if(best)return best;
const c=qCountObj(t);return c?{nm:c,xy:null}:null}
function qCountObj(t){const M=[...t.matchAll(/([가-힣][가-힣]*(?:\s[가-힣]+){0,2})\s?(\d+)\s?(개|마리|명|장)/g)];if(M.length!==1)return null;const w=qLastWords(M[0][1]);return w?w+' '+M[0][2]+M[0][3]:null}
function qLastWords(x){const w=String(x).trim().split(/\s+/);let i=-1;w.forEach((v,k)=>{if(k<w.length-1&&/(을|를|위해|에게|에게서|하고|하며|면서|해|하여|가서|후|다음|그런|로|으로|에|에서)$/.test(v))i=k});const r=w.slice(i+1);const last=r[r.length-1]||'';if(/(에게서|에게|에|로)$/.test(last))return '';return r.join(' ')}
function dgPrepQ(c){if(!QDB)return new Map();const L=c.lv,ql=c.ql||{};
const ds=[...new Map([...dgNow(L).filter(d=>d.lo>=10).sort((a,b)=>b.fit-a.fit).slice(0,3),...(c.pdg||[]).map(s=>DG[s]).filter(d=>d&&!d.soon)].map(d=>[d.slug,d])).values()];
const Z=new Map(),seen=new Set(),IT=[];const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
const put=(id,d,go)=>{if(seen.has(id))return;const r=recQ(id);if(!r||!r.g[1])return;seen.add(id);const o=go?Object.assign({},r,{go:1}):Object.assign({},r);o.dg=d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');IT.push([o,d])};
const need=(id,k,acc)=>{if(k>10)return false; const X=QDB.get(id);if(!X)return true;const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(preGrp(c,X.pre1));if(QPAR[id]!=null&&!(X.pre||[]).includes(QPAR[id]))G.push([QPAR[id]]);
for(const g of G){if(!g.length||g.some(dn))continue;const p=g.find(p=>{const P=QDB.get(p);return P&&(P.m||0)<=L&&!/^장인의 계약서/.test(P.n||'')});if(p==null||!need(p,k+1,acc))return false;if(!acc.includes(p))acc.push(p)}return true};
for(const d of ds)for(const q of dqOf(c,d)){if(!dqPick(c,d,q))continue;const acc=[];if(!need(+q.id,0,acc))continue;acc.forEach(p=>{if((ql[p]||0)<3)put(p,d,false)});put(+q.id,d,true)}
const ix=new Map(IT.map(([o],i)=>[o.id,i])),U=IT.map((_,i)=>i);const root=i=>U[i]===i?i:(U[i]=root(U[i]));
IT.forEach(([o],i)=>{const X=QDB.get(o.id);if(!X)return;[...(X.pre||[]),...(X.pre1||[]),...(QPAR[o.id]!=null?[QPAR[o.id]]:[])].forEach(p=>{const j=ix.get(p);if(j==null)return;const a=root(i),b=root(j);if(a!==b)U[Math.max(a,b)]=Math.min(a,b)})});
const dep=new Set();IT.forEach(([o])=>{const X=QDB.get(o.id);if(X)[...(X.pre||[]),...(X.pre1||[]),...(QPAR[o.id]!=null?[QPAR[o.id]]:[])].forEach(p=>{if(p!==o.id&&ix.has(p))dep.add(p)})});
IT.forEach(x=>{if(x[0].go&&dep.has(x[0].id)){x[0]=Object.assign({},x[0]);delete x[0].go}});
IT.forEach(([o,d],i)=>{const z=IT[root(i)][0].g[1];if(!Z.has(z))Z.set(z,{z,a:L,b:L,prep:true,items:[],dgs:[],d0:d});const e=Z.get(z);e.items.push(o);if(!e.dgs.includes(o.dg))e.dgs.push(o.dg)});
return Z}
const TRV_PT={swh:['스톰윈드 항구','스톰윈드','20,30'],men:['메네실 항구','저습지','4.8,60'],aub:['아우버다인','어둠의 해안','32.8,42'],rut:['루테란 마을','텔드랏실','55,97'],rutp:['루테란 마을','텔드랏실','56,90'],dar:['다르나서스','다르나서스','40,50'],
rat:['톱니항','불모의 땅','63.7,38.6'],bb:['무법항','가시덤불 골짜기','25.8,73.1'],thr:['테라모어','먼지진흙 습지대','71.5,56.3'],ssh:['사우스쇼어','힐스브래드 구릉지','50,60'],swt:['스톰윈드','스톰윈드','64,8'],ift:['아이언포지','아이언포지','76.6,51.2']};
const TRV_LK=[['swh','aub','boat',5,1],['men','ssh','boat',5],['ssh','aub','boat',5],['aub','men','boat',5],['men','thr','boat',5,1],['aub','rut','boat',5,1],['rat','bb','boat',5,1],['rutp','dar','port',.4,1],['swt','ift','tram',3,1]];
const TRV_K={walk:'걸어서',fly:'그리폰',boat:'배',tram:'지하철',port:'차원문'};
const TRV_IC={walk:'<path fill="currentColor" d="M8.2 2.5h5v8.2l5.4 3c1.4.8 2.4 2.2 2.4 3.8V19H3.5v-3.2L6 14.4V4.7c0-1.2 1-2.2 2.2-2.2zM3.5 20.3H21V22H3.5z"/>',
fly:'<path fill="currentColor" d="M1.8 13.2c3.4.3 6.2-1.3 8.5-4.6L13 4.5l.7 3.6c2.3-1.7 5-2.7 8.5-2.5-1.5 2.5-3.5 4.1-6 5 1.7.3 3.1 1 4.4 1.9-2.7 1.4-5.5 1.6-8.3.7L9.7 18.6H7.1l1.7-4.8c-2.5.7-4.9.6-7-.6z"/>',
boat:'<path fill="currentColor" d="M11 2.5h1.6v10.2H11zM13.3 3.6c3 2.2 5 5 5.6 8.6h-5.6zM10.3 5.3v6.9H5.2c.9-3 2.6-5.3 5.1-6.9zM2.5 13.9h19l-2.8 5.3c-.3.5-.8.8-1.4.8H6.7c-.6 0-1.1-.3-1.4-.8z"/>',
tram:'<path fill="currentColor" fill-rule="evenodd" d="M8 2.5h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zm-.6 3v4.8h9.2V5.5zM8.6 12.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm6.8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zM8.3 18.4h2.1l-1.6 3.1H6.6zm5.3 0h2.1l1.7 3.1h-2.2z"/>',
port:'<path fill="currentColor" fill-rule="evenodd" d="M12 2c4 0 7 4.5 7 10s-3 10-7 10-7-4.5-7-10S8 2 12 2zm0 2.4c-2.6 0-4.6 3.4-4.6 7.6s2 7.6 4.6 7.6 4.6-3.4 4.6-7.6-2-7.6-4.6-7.6zm0 3c1.5 0 2.5 2 2.5 4.6s-1 4.6-2.5 4.6-2.5-2-2.5-4.6 1-4.6 2.5-4.6z"/>'};
const trvIco=k=>'<svg class="tvi" viewBox="0 0 24 24" aria-hidden="true">'+(TRV_IC[k]||TRV_IC.walk)+'</svg>';
const trvReg=(z,a)=>/^(텔드랏실|다르나서스)$/.test(z)?'td':a.c;
function trvPt(z,xy){if(!z)return null;const p=Array.isArray(xy)?xy.join(','):xy;const a=toAtlas(z,p||'50,50')||(p?toAtlas(z,'50,50'):null);return a?{z,c:a.c,r:trvReg(z,a),x:a.x,y:a.y}:null}
const trvSpd=c=>c.lv>=60?14:c.lv>=40?11.2:7;
const trvWalk=(a,b,spd)=>Math.hypot(a.x-b.x,a.y-b.y)*2.08*(a.z===b.z?1.35:1.7)/spd/60;
let _TRVN=null;
function trvNet(c){const spd=trvSpd(c); const all=!c.taxi&&!c.fpk;const kn=f=>all||!!fpKnown(c,f);
const key=spd+'|'+(c.taxi?c.taxi.join('^'):all?'all':'fpk')+'|'+Object.keys(c.fpk||{}).join('^')+'|'+(WLD?WLD.fp.length:0);if(_TRVN&&_TRVN.key===key)return _TRVN;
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
_TRVN={key,N,n,D,E,K,NX,spd,all};return _TRVN}
function trvGo(net,A,B){if(!A||!B)return null;const {N,n,D,spd}=net;let best=A.r===B.r?trvWalk(A,B,spd):Infinity,bi=-1,bj=-1;const wb=new Float64Array(n);
for(let j=0;j<n;j++)wb[j]=N[j].r===B.r?trvWalk(N[j],B,spd):Infinity;
for(let i=0;i<n;i++){if(N[i].r!==A.r)continue;const wa=trvWalk(A,N[i],spd);if(wa>=best)continue;for(let j=0;j<n;j++){const v=wa+D[i*n+j]+wb[j];if(v<best){best=v;bi=i;bj=j}}}
if(best===Infinity)return null;
const segs=[];const push=(k,a,b,t,az,bz,pa,pb)=>{const l=segs[segs.length-1];if(k==='walk'&&l&&l.k==='walk'){l.t+=t;l.b=b;l.pb=pb;return}if(k!=='walk'&&t<=0)return;segs.push({k,a,b,t,az,bz,pa,pb})};
if(bi<0)push('walk',A.z,B.z,best,null,null,A,B);
else{push('walk',A.z,N[bi].nm,trvWalk(A,N[bi],spd),null,null,A,N[bi]);let u=bi;for(let g=0;u!==bj&&g<n;g++){const v=net.NX[u*n+bj];if(v<0)break;const k=net.K[u*n+v];push(k,N[u].nm,k==='fly'?N[v].z:N[v].nm,net.E[u*n+v],N[u].z,N[v].z,N[u],N[v]);u=v}push('walk',N[bj].nm,B.z,wb[bj],null,null,N[bj],B)}
return {t:best,from:A.z,segs:segs.filter(s=>s.k!=='walk'||s.t>=.05)}}
const trvMin=t=>t<60?Math.max(1,Math.round(t))+'분':Math.floor(t/60)+'시간'+(Math.round(t%60)?' '+Math.round(t%60)+'분':'');
function trvTxt(g,c){if(!g)return '';const S=g.segs.filter(s=>s.k!=='walk');if(!S.length)return (c&&c.lv>=40?'탈것':'걸어서')+' '+trvMin(g.t);
return S.map((s,i)=>TRV_K[s.k]+' '+s.a+(s.k==='fly'&&s.az&&s.az!==(i?S[i-1].bz:g.from)?'('+s.az+')':'')+' → '+s.b).join(' · ')+' · '+trvMin(g.t)}
const trvMain=g=>{const k=g?g.segs.map(s=>s.k):[];return ['boat','port','fly','tram'].find(x=>k.includes(x))||'walk'};
const PREP_ENT={'붉은십자군 수도원':['티리스팔 숲','82.6,33.8'],'가라앉은 사원':['슬픔의 늪','69.6,53.6']};
function prepEnt(dg){const d=DGS.find(x=>x.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ')===dg);const ko=d?d.ko:dg;const base=ko.split(/:| \(/)[0].trim();
const E=DGENT[ko]||DGENT[dg]||DGENT[base]||PREP_ENT[base]||(Object.entries(DGENT).find(([k])=>ko.startsWith(k))||[])[1];if(E)return [dg,E[0],E[1]];return d&&MAPZ[d.loc]?[dg,d.loc,'50,50']:null}
const prepEnds=dgs=>dgs.map(prepEnt).filter(Boolean);
const dgKo=d=>d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');
function bdgCard(c,BL,ST){const off=c.prepOff||{};
const rows=BL.dgs.map(dg=>{const d=DGS.find(x=>dgKo(x)===dg);const qs=BL.all.filter(q=>q.dg===dg);const dq=d?qs.filter(q=>dqOf(c,d).some(x=>+x.id===q.id)):[];const on=!off[dg];
const k=d?ST.findIndex(s=>s.dgq===d.slug):-1;const gl=d?ST.findIndex(s=>s.items.some(it=>it.q.dg===dg)):-1;
return '<button class="dgtr bdr'+(on?' on':'')+'" data-a="bdg" data-k="'+esc(dg)+'" aria-pressed="'+on+'"><span class="dgck">'+MKS.check+'</span><b class="bn">'+esc(dg)+'</b><span class="bq">퀘스트 '+dq.length+(qs.length>dq.length?' · 앞 '+(qs.length-dq.length):'')+'</span><span class="dt">'+(!on?'뺐어요':k>=0?(k+1)+'단계':gl>=0?(gl+1)+'단계부터':'')+'</span></button>'}).join('');
return '<div class="card prep2 bdg"><div class="hd"><b>🏰 이 동선에 넣은 던전</b><small>받기 → 던전 → 반납까지 · 누르면 빼기</small></div><div class="bdgt">'+rows+'</div></div>'}

function stSeq(s){const o=[];(s&&s.items||[]).forEach(it=>{if(!o.some(x=>x[0]===it.q.id&&x[1]===it.type))o.push([it.q.id,it.type,it.q.nm])});return o}
function stChkOf(c,s){const C=c.stChk||{};return new Set(stSeq(s).map(x=>x[1]+':'+x[0]).filter(k=>C[k]))}

function dgBlend(c){const L=c.lv,ql=c.ql||{};if(!QDB)return {items:[],dgs:[],on:[]};const PR=dgPrepQ(c);const off=c.prepOff||{};
const S=new Set(),A=[];[...PR.values()].forEach(p=>p.items.forEach(q=>{if(!S.has(q.id)){S.add(q.id);A.push(q)}}));
for(const d of DGS){if(d.soon||d.lo>L+3)continue;for(const q of dqOf(c,d)){const id=+q.id,st=ql[id]||0;if(st<1||st>=3||S.has(id)||dqIsDone(c,q))continue;const r=recQ(id);if(!r||!r.r)continue;S.add(id);A.push(Object.assign({},r,{dg:dgKo(d)}))}}
const dgs=[...new Set(A.map(q=>q.dg).filter(Boolean))];const on=dgs.filter(d=>!off[d]);
const items=prepKeep(A,on).map(q=>{const o=Object.assign({},q,{bl:1});const d=DGS.find(x=>dgKo(x)===q.dg);const dq=d&&dqOf(c,d).find(x=>+x.id===q.id);if(!dq)return o;
const E=prepEnt(q.dg);if(!E)return o; const xy=String(E[2]).split(',').map(Number);
if(dq.ind)o.o={nm:q.dg+' 입구',z:E[1],xy,dg:1};delete o.go;o.dgq=d.slug;
const r=o.r;if(dq.ind&&(!r||!r[1]||!r[2]||zEq(r[1],d.ko)||zEq(r[1],q.dg)||(d.loc&&!zEq(r[1],d.loc)&&!MAPZ[r[1]])))o.r=[(r&&r[0]?r[0]+' (던전 안)':'던전 안에서 반납'),E[1],xy];
return o});
return {items,dgs,on,all:A}}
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
2765:{nm:'하이잘의 수호자',lv:[54,60],how:'하이잘 산 평판 퀘스트(대부분 150) · 60레벨 레이드 하이잘 정상 우두머리마다 275 · 보급관 릴린 스톤쏜·아이사라 나이트메도우 · 제작 T1(어깨·손·다리·발)에 이 평판이 필요해요 (Method 12/10)'},
2819:{nm:'감시자',lv:[60,60],how:'60레벨 레이드 지하굴 앞 우두머리 다섯마다 770 · 일반 몹은 약간 우호적까지 · 흠없는 작은 올빼미 조각상 반납 1500 · 보급관 넬란나 킨아이(여명의 설원 켈테릴 호수) · 단계마다 반지가 올라가고 확고한 동맹에 탈것 Gray Warden Saber (Method 12/11)'},
609:{nm:'세나리온 의회',lv:[55,60],how:'실리더스 퀘스트'},
890:{nm:'은빛날개 파수대',lv:[10,60],pvp:1,how:'전쟁노래 협곡 전장'},
509:{nm:'아라소르 연맹',lv:[20,60],pvp:1,how:'아라시 분지 전장'},
2799:{nm:'테라모어 원정군',lv:[30,60],pvp:1,how:'검은창 공격대와 싸우는 포에버 새 전장'},
730:{nm:'스톰파이크 경비대',lv:[51,60],pvp:1,how:'알터랙 계곡 전장'}};
const FAC_RPT=new Set([93925]);
const RAIDZ=/^(낙스라마스|안퀴라즈|줄구룹|검은날개 둥지|화산 심장부|알터랙 계곡|전쟁노래 협곡|아라시 분지)/;
const REC_KO={1:'가죽세공',2:'재봉술',3:'기계공학',4:'대장기술',5:'요리',6:'연금술',7:'응급치료',8:'마법부여',9:'낚시'};
let _FQX=null;
function facQ(fid){if(!QDB)return [];if(!_FQX||_FQX.q!==QDB){const M=new Map();QDB.forEach(q=>(q.rw||[]).forEach(([f,v])=>{if(v>0){if(!M.has(f))M.set(f,[]);M.get(f).push(q)}}));_FQX={q:QDB,m:M}}return _FQX.m.get(+fid)||[]}
const rwOf=(q,fid)=>{const r=((q&&q.rw)||[]).find(x=>x[0]===+fid);return r?r[1]:0};
function rpIsRep(q){if(q.rep||FAC_RPT.has(q.id))return true;const P=[...(q.pre||[]),...(q.pre1||[])];if(P.length!==1||!QDB)return false;const X=QDB.get(P[0]);const t=x=>x&&x.t&&x.t[0]&&x.t[0][0]==='수집'?x.t[0][1]:'';
return !!(X&&X.g&&q.g&&X.g[0]===q.g[0]&&t(q)&&t(q)===t(X)&&(X.rw||[]).some(r=>rwOf(q,r[0])>0))}

function rpBag(c,q){if(!c.bag||!q.ti||!q.ti.length)return null;const have=c.bag[q.ti[0]]||0;if(!have)return {have:0,need:0,times:0}; const need=q.ti.length===1?rpNeed(q):0;return {have,need,times:need?Math.floor(have/need):0}}
function rpBagT(c,list){if(!c.bag||!QDB)return [];const L=c.lv,ql=c.ql||{},bd=c.rpbd||{};const T=new Set();list.forEach(q=>[q.g,q.r].forEach(p=>{if(p&&p[1]){const t=townOf(p[1],p[2]);if(t)T.add(t)}}));if(!T.size)return [];
const out=[],S=new Set(list.map(q=>q.id));
for(const k in FAC){const F=FAC[k];if(F.pvp)continue;const fid=+k;const cur=repCur(c,fid);const val=cur?cur.val:(F.v0||0);if(cur&&cur.st>=8)continue;
facQ(fid).forEach(q=>{const lg=ql[q.id]||0;if(S.has(q.id)||!rpIsRep(q)||(q.m||0)>L||!qdbOk(c,q)||skOut(c,q)||(q.rw||[]).some(x=>x[1]<0))return;if(q.rq&&q.rq[0]===fid&&!(val>=q.rq[1]))return;if(preFirst(c,q.id))return;
const B=rpBag(c,q);if(!B||!B.times)return;if(!lg&&bd[q.id]===B.have)return;
const t=q.g&&townOf(q.g[1],q.g[2]);if(!t||!T.has(t))return;const r=recQ(q.id);if(!r||!r.g)return;S.add(q.id);out.push(Object.assign({},r,{bl:1,rpf:fid,rpb:B.times,o:null,rep:0}))})}
return out}
function repFix(r){if(!r)return r;const m=!r.val&&/^(\d+)-(.+)$/.exec(r.nm||'');return m?Object.assign({},r,{val:-+m[1],nm:m[2].replace(/\s{2,}/g,' ')}):r}
function repCur(c,fid){const r=(c.rep||[]).find(x=>+x.id===+fid);return r?repFix(r):null}

const repAt=v=>(REP_ST.find(x=>v>=x[2]&&v<x[3])||(v>=42000?REP_ST[7]:REP_ST[0]));
function rpChainOk(c,id,L,M,d){d=d||0;if(d>12)return false;const k=id;if(M&&M.has(k))return M.get(k);const X=QDB.get(id);let ok=true;if(X){const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(X.pre1);const ql=c.ql||{};
for(const g of G){const P=g.map(p=>QDB.get(p)).filter(P=>P&&qdbOk(c,P));if(!P.length||P.some(x=>mqDone(c,x)||(ql[x.id]||0)>=1))continue;if(!P.some(x=>(x.m||0)<=L&&rpChainOk(c,x.id,L,M,d+1))){ok=false;break}}}if(M)M.set(k,ok);return ok}
let _DGZ=null;const dgZone=z=>(_DGZ||(_DGZ=new Set(DGS.map(d=>d.ko)))).has(z);
function rpPlan(c,ST){if(!QDB)return [];const L=c.lv,ql=c.ql||{},on=c.repOn||{};const inR=new Set();(ST||[]).forEach(s=>s.items.forEach(it=>inR.add(it.q.id)));
const R=[];
for(const k in FAC){const fid=+k,F=FAC[k];if(L<F.lv[0]-2)continue;const cur=repCur(c,fid); const val=cur?cur.val:(F.v0||0),st=cur?cur.st:repAt(F.v0||0)[0];if(st>=8)continue;
const okRq=q=>!q.rq||q.rq[0]!==fid||val>=q.rq[1];
const Q=facQ(fid).filter(q=>qdbOk(c,q)&&(rpIsRep(q)||!mqDone(c,q)&&(ql[q.id]||0)<3)&&!skOut(c,q)&&!/^장인의 계약서/.test(q.n||'')&&!RAIDZ.test(q.z||''));
const one=Q.filter(q=>!rpIsRep(q)),rpt=Q.filter(q=>rpIsRep(q)&&(q.m||0)<=L&&okRq(q)&&!F.pvp&&!(q.rw||[]).some(x=>x[1]<0));
const lvOk=q=>(q.lv||q.m||0)>=L-6&&(q.lv||q.m||0)<=L+3;
const CM=new Map();const pbl=q=>!inR.has(q.id)&&!rpChainOk(c,q.id,L,CM);
const now=one.filter(q=>(q.m||0)<=L&&okRq(q)&&!pbl(q)),soon=one.filter(q=>(q.m||0)>L&&(q.m||0)<=L+5||(q.m||0)<=L&&okRq(q)&&lvOk(q)&&pbl(q));
const isDg=q=>dgZone(q.z)||!!(dgOfQ(q.id)||dgOfQ(String(q.id)));
const rt=now.filter(q=>inR.has(q.id)),dg=now.filter(q=>!inR.has(q.id)&&isDg(q)&&lvOk(q)),ex=F.pvp?[]:now.filter(q=>!inR.has(q.id)&&!isDg(q)&&lvOk(q));
const sum=a=>a.reduce((t,q)=>t+rwOf(q,fid),0);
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
const reach=R0.rtR+R0.exR+R0.dgR;let gv=0;sts.forEach(s=>{const o=RW[s]||{gear:[],recM:[],mk:{}};const v=(gq[s]?300:0)+Math.min(1500,o.gear.reduce((t,x)=>t+Math.max(0,x.g),0)*60)+o.recM.length*150+((o.mk['애완동물']||0)+(o.mk['탈것']||0)+(o.mk['특별한 물건']||0))*250+(o.mk['휘장']||0)*40;if(!v)return;
const need=Math.max(0,REP_ST.find(x=>x[0]===s)[2]-val);const f=need<=reach?1:rpt.length?.6:need<=reach+6000?.4:.15;gv=Math.max(gv,v*f)});R0.gv=gv;
R0.score=(F.pvp?-1e5:0)+gv+(fit?800:0)+Math.min(R0.rtR,3000)*.5+Math.min(R0.exR,3000)*.4+Math.min(R0.dgR,2000)*.3+(rpt.length?300:0)+(R0.on?5000:0);
R.push(R0)}
return R.sort((a,b)=>b.score-a.score)}
function rpBlend(c,skip){const on=c.repOn||{};if(!QDB||!Object.keys(on).length)return [];const L=c.lv,ql=c.ql||{},S=new Set(skip||[]),out=[],CM=new Map();
for(const k in on){const fid=+k,F=FAC[k];if(!F||F.pvp||F.craft)continue;const cur=repCur(c,fid);const val=cur?cur.val:(F.v0||0);
facQ(fid).forEach(q=>{const ql0=q.lv||q.m||0;if(S.has(q.id)||rpIsRep(q)||(q.m||0)>L||ql0<L-6||ql0>L+3||!qdbOk(c,q)||mqDone(c,q)||(ql[q.id]||0)>=3||skOut(c,q)||/^장인의 계약서/.test(q.n||'')||RAIDZ.test(q.z||'')||dgZone(q.z)||dgOfQ(q.id)||dgOfQ(String(q.id)))return;
if(q.rq&&q.rq[0]===fid&&!(val>=q.rq[1]))return;if(!rpChainOk(c,q.id,L,CM))return; const r=recQ(q.id);if(!r||!r.g||!r.g[1])return;S.add(q.id);out.push(Object.assign({},r,{bl:1,rpf:fid}))})}
return out}

function rprCard(c,RP){if(!RP.length)return '';const top=RP.filter(r=>!r.F.pvp).slice(0,3),rest=RP.filter(r=>!top.includes(r));const n=v=>(+v).toLocaleString();
const stNm=s=>repNm(s)||'';
const row=r=>{const F=r.F,cur=r.cur;let h='<div class="rpw"><div class="rph"><b>'+esc(F.nm)+'</b>';
if(cur){const T=REP_ST.find(x=>x[0]===cur.st)||REP_ST[3];const p=Math.max(0,Math.min(1,(cur.val-T[2])/(T[3]-T[2])));h+='<span class="rps">'+esc(T[1])+(cur.st<8?' '+n(Math.max(0,cur.val-T[2]))+'/'+n(T[3]-T[2]):'')+'</span></div><span class="rpb"><i style="width:'+Math.round(p*100)+'%"></i></span>'}
else h+='<span class="rps mute">지금 평판 모름</span></div>';
const G=[];const add=(k,v)=>G.push('<dt>'+k+'</dt><dd>'+v+'</dd>');
const nx=r.sts.filter(s=>{const o=r.RW[s];return r.gq[s]||o&&(o.gear.length||o.recM.length||o.misc)}).slice(0,2);
if(nx.length)add('받는 것',nx.map(s=>{const o=r.RW[s]||{gear:[],recM:[],misc:0,rec:0,mk:{}};const p=[];
o.gear.slice(0,2).forEach(x=>p.push('<button class="lnk" data-a="info" data-k="'+x.it.id+'">'+itName(x.it)+'</button>'+(x.g>.3?' <span class="gup">+'+(x.g>=10?Math.round(x.g):x.g.toFixed(1))+'</span>':'')));
if(o.gear.length>2)p.push('장비 '+(o.gear.length-2)+'개 더');if(o.recM.length)p.push('도안 '+o.recM.length+'('+[...new Set(o.recM)].join('·')+')');Object.entries(o.mk).forEach(([k,v])=>p.push(k+(v>1?' '+v:'')));if(r.gq[s])p.push('퀘스트 '+r.gq[s]+'개');
const left=cur&&cur.st<s?REP_ST.find(x=>x[0]===s)[2]-cur.val:0;return '<div class="rpl1"><b class="rst">'+esc(stNm(s))+'</b> '+p.join(' · ')+(left>0?' <span class="mute nw">'+n(left)+' 남음</span>':'')+'</div>'}).join(''));
if(r.rt.length){let t='퀘스트 '+r.rt.length+'개 <b>+'+n(r.rtR)+'</b>';if(cur){const a=repAt(cur.val+r.rtR);if(a[0]>cur.st)t+=' · 끝내면 <b>'+esc(a[1])+'</b>'}add('이 동선',t)}
if(r.on)add('더 하기','동선에 넣었어요'+(r.ex.length?' <span class="mute">· 못 넣은 '+r.ex.length+'개(위치 자료 없음 등)</span>':'')+' <button class="btn sm ghost" data-a="rpon" data-k="'+r.fid+'">빼기</button>');
else if(r.ex.length&&!F.pvp)add('더 하기','동선 밖 퀘스트 '+r.ex.length+'개 <b>+'+n(r.exR)+'</b> <button class="btn sm" data-a="rpon" data-k="'+r.fid+'">동선에 넣기</button>');
if(r.dg.length)add('던전',esc([...new Set(r.dg.map(q=>{const d=dgOfQ(q.id)||dgOfQ(String(q.id));return d?d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 '):q.z}))].slice(0,3).join(' · '))+' '+r.dg.length+'개 <b>+'+n(r.dgR)+'</b>');
const gl=cur&&cur.st<8?cur.st+1:null;const need=gl?Math.max(0,REP_ST.find(x=>x[0]===gl)[2]-cur.val-r.rtR):0;
const BG=new Map(r.rpt.map(q=>[q.id,rpBag(c,q)]));const bs=q=>{const B=BG.get(q.id);return B?(B.times?2:B.have?1:0):0};
const RPS=r.rpt.slice().sort((a,b)=>bs(b)-bs(a)||(!!preFirst(c,a.id)-!!preFirst(c,b.id))||rwOf(b,r.fid)-rwOf(a,r.fid));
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
function prepOrd(c,St,done0,start,ends,fast,X){const net=trvNet(c);X=X||{};
const its=[];St.forEach((s,si)=>s.items.forEach(it=>its.push({s,si,it,id:it.q.id})));
const mk=x=>x.it.type==='get'?['g'+x.id]:x.it.type==='do'?['d'+x.id]:['d'+x.id,'t'+x.id];
const prod=new Map();its.filter(x=>x.it.type!=='turn').concat(its.filter(x=>x.it.type==='turn')).forEach(x=>mk(x).forEach(t=>{if(!prod.has(t))prod.set(t,x)}));
const needs=x=>x.it.need?[].concat(x.it.need).map(t=>{if(!t.includes('|'))return t;const A=t.split('|');return A.some(y=>done0.has(y))?'':(A.find(y=>prod.has(y))||A[0])}).filter(t=>t&&!done0.has(t)):[];
const dep=new Map();const depth=x=>{if(dep.has(x))return dep.get(x);dep.set(x,-1);let d=0;for(const t of needs(x)){const p=prod.get(t);if(!p||p===x){d=-1;break}const pd=depth(p);if(pd<0){d=-1;break}d=Math.max(d,pd+1)}dep.set(x,d);return d};
const srk=x=>{if(!X.seed)return '';const r=X.seed.get(x.it.type+x.id);return r==null?'x':r};
const tight=!!X._split;
const RN=new Map();const rnd=(x,g)=>{const k=x;if(!RN.has(g))RN.set(g,new Map());const M=RN.get(g);if(M.has(k))return M.get(k);M.set(k,0);let r=0;for(const t of needs(x)){const p=prod.get(t);if(!p||p===x)continue;r=Math.max(r,rnd(p,g)+(p.it.type==='do'&&p.s.dgq===g?1:0))}M.set(k,r);return r};
const DGG=[...new Set(St.filter(s=>s.type==='do'&&s.dgq).map(s=>s.dgq))];const rr=x=>DGG.map(g=>rnd(x,g)).join('');
const SM=new Map();its.forEach(x=>{const d=depth(x);if(d<0)return;const dgk=x.it.type==='do'&&x.s.dgq;const k=dgk?'dg|'+dgk+'|'+rnd(x,dgk)+'|'+srk(x):x.si+'|'+d+'|'+srk(x)+'|'+rr(x)+(tight?'|'+x.id:'');if(!SM.has(k))SM.set(k,{s:x.s,items:[],xs:[]});const o=SM.get(k);o.items.push(x.it);o.xs.push(x)});
const P=[...SM.values()],n=P.length;if(!n)return [];
const ix=new Map();P.forEach((p,i)=>p.xs.forEach(x=>ix.set(x,i)));
const preL=P.map((p,i)=>[...new Set(p.xs.flatMap(x=>needs(x).map(t=>ix.get(prod.get(t)))))].filter(j=>j!=null&&j!==i));
P.forEach((p,i)=>{const g=p.s.type==='do'&&p.s.dgq;if(!g)return;const ri=rnd(p.xs[0],g);P.forEach((p2,j)=>{if(j!==i&&p2.s.type==='get'&&p2.items.some(it=>it.q.dgq===g)&&p2.xs.every(x=>rnd(x,g)<=ri)&&!preL[i].includes(j))preL[i].push(j)})});
const pt=P.map(p=>trvPt(p.s.zone,p.s.sxy||p.s.xy));const A0=start?trvPt(start.z,start.xy):null;const EP=(ends||[]).map(e=>({e,p:trvPt(e[1],e[2])})).filter(x=>x.p);
const tt=(a,b,za,zb)=>{if(!a||!b)return za===zb?1:12;const g=trvGo(net,a,b);return g?g.t:30};
const NN=net.N,NL=net.n,ND=net.D,sp=net.spd;
const RWC=new Map();const RW=pt.map(a=>{if(!a)return null;const kk=a.z+'|'+a.x+'|'+a.y;if(RWC.has(kk))return RWC.get(kk);const w=new Float64Array(NL);for(let x=0;x<NL;x++)w[x]=NN[x].r===a.r?trvWalk(a,NN[x],sp):Infinity;const r=new Float64Array(NL).fill(Infinity);
for(let x=0;x<NL;x++){const wx=w[x];if(wx===Infinity)continue;for(let y=0;y<NL;y++){const v=wx+ND[x*NL+y];if(v<r[y])r[y]=v}}const o={w,r};RWC.set(kk,o);return o});
const ttij=(i,j)=>{const a=pt[i],b=pt[j];if(!a||!b)return P[i].s.zone===P[j].s.zone?1:12;let best=a.r===b.r?trvWalk(a,b,sp):Infinity;const ri=RW[i].r,wj=RW[j].w;for(let x=0;x<NL;x++){const v=ri[x]+wj[x];if(v<best)best=v}return best===Infinity?30:best};
const T=new Float64Array(n*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){const v=ttij(i,j);T[i*n+j]=v+(X.stop&&v>.25?X.stop:0)}
const ql0=c.ql||{};const dl=P.map(p=>p.items.reduce((m,it)=>m+(it.type==='get'?((ql0[it.q.id]||0)>=1?0:1):it.type==='turn'?-1:0),0));const lg0=qlN(c);
const capOk=o=>{if(!X.cap)return true;let lg=lg0;for(const j of o){if(dl[j]>0&&lg+dl[j]>QL_MAX)return false;lg+=dl[j]}return true};
const T0=P.map((p,j)=>A0?tt(A0,pt[j],start.z,p.s.zone):0);const TE=P.map((p,i)=>EP.length?Math.min(...EP.map(x=>tt(pt[i],x.p,p.s.zone,x.e[1]))):0);
const cost=o=>o.reduce((s,j,k)=>s+(k?T[o[k-1]*n+j]:T0[j]),0)+(o.length?TE[o[o.length-1]]:0);
const valid=o=>{const pos=new Array(n);o.forEach((j,k)=>pos[j]=k);return o.every((j,k)=>preL[j].every(x=>pos[x]<k))&&capOk(o)};
const greedy=(f,rk)=>{const used=new Array(n).fill(false);const o=[f];used[f]=true;let cur=f,lg=lg0+dl[f];for(let k=1;k<n;k++){let bj=-1,bv=Infinity,br=Infinity,fj=-1,fv=Infinity;for(let j=0;j<n;j++){if(used[j]||preL[j].some(x=>!used[x]))continue;const v=T[cur*n+j];if(X.cap&&dl[j]>0&&lg+dl[j]>QL_MAX){if(v<fv){fv=v;fj=j}continue}const r=rk?rk[j]:Infinity;if(r<br||(r===br&&v<bv)){br=r;bv=v;bj=j}}
if(bj<0)bj=fj; if(bj<0)break;used[bj]=true;o.push(bj);cur=bj;lg+=dl[bj]}return o};
const cc=(u,v)=>u<0?(v<0?0:T0[v]):v<0?TE[u]:T[u*n+v];
const sucL=P.map(()=>[]);preL.forEach((l,j)=>l.forEach(x=>sucL[x].push(j)));
const polish=o=>{const pos=new Int32Array(n),mark=()=>{for(let k=0;k<o.length;k++)pos[o[k]]=k};mark();
for(let pass=0;pass<(fast?4:8);pass++){let imp=false;
for(let a=0;a<o.length;a++){let lo,hi;for(let len=1;len<=5&&a+len<=o.length;len++){const s0=o[a],s1=o[a+len-1],pv=a?o[a-1]:-1,nx=a+len<o.length?o[a+len]:-1;const save=cc(pv,s0)+cc(s1,nx)-cc(pv,nx);
lo=0;hi=o.length-len;for(let k=a;k<a+len;k++){for(const x of preL[o[k]]){const q=pos[x];if(q<a&&q+1>lo)lo=q+1}for(const x of sucL[o[k]]){const q=pos[x];if(q>=a+len&&q-len<hi)hi=q-len}}
const rs=b=>b<a?o[b]:o[b+len],rl=o.length-len;let done=false;
for(let b=lo;b<=hi&&!done;b++){if(b===a)continue;const u=b?rs(b-1):-1,v=b<rl?rs(b):-1;const d=cc(u,s0)+cc(s1,v)-cc(u,v)-save;if(d>=-1e-6)continue;
const rest=o.slice(0,a).concat(o.slice(a+len));const t=rest.slice(0,b).concat(o.slice(a,a+len),rest.slice(b));if(capOk(t)){o=t;mark();imp=true;done=true}}
if(done)break}}if(!imp)break}return [o,cost(o)]};
let ord=null;
if(n<=15){const F=1<<n;const dp=new Float64Array(F*n).fill(Infinity),par=new Int8Array(F*n).fill(-1);const pm=preL.map(l=>l.reduce((m,j)=>m|(1<<j),0));
for(let j=0;j<n;j++)if(!pm[j])dp[(1<<j)*n+j]=T0[j];
for(let m=1;m<F;m++)for(let l=0;l<n;l++){const v=dp[m*n+l];if(v===Infinity)continue;for(let j=0;j<n;j++){if((m>>j)&1||(pm[j]&~m))continue;const k=(m|(1<<j))*n+j,w=v+T[l*n+j];if(w<dp[k]){dp[k]=w;par[k]=l}}}
let bl=-1,bv=Infinity;for(let l=0;l<n;l++){const v=dp[(F-1)*n+l]+TE[l];if(v<bv){bv=v;bl=l}}
if(bl>=0){ord=[];let m=F-1,l=bl;while(l>=0){ord.push(l);const pl=par[m*n+l];m&=~(1<<l);l=pl}ord.reverse();if(!capOk(ord))ord=null}}
if(!ord){
const firsts=[...Array(n).keys()].filter(j=>!preL[j].length).sort((a,b)=>T0[a]-T0[b]).slice(0,fast?2:n>40?4:n>25?6:10);let bc=Infinity;
for(const f of firsts){const g=greedy(f);if(g.length<n)continue;const [o,v]=valid(g)?polish(g):[g,cost(g)+1e4];if(v<bc){bc=v;ord=o}}
if(!ord)ord=greedy(firsts[0]||0)}
if(X.seed&&ord){const rk=P.map(p=>Math.min(...p.items.map(it=>{const r=X.seed.get(it.type+it.q.id);return r==null?Infinity:r})));
if(rk.some(r=>r<Infinity)){const av=[...Array(n).keys()].filter(j=>!preL[j].length&&(!X.cap||dl[j]<=0||lg0+dl[j]<=QL_MAX));const f=av.sort((a,b)=>(rk[a]-rk[b])||(T0[a]-T0[b]))[0];
if(f!=null){const g=greedy(f,rk);if(g.length===n&&valid(g)){const bc=cost(ord),tol=Math.max(3,bc*.05);if(cost(g)<=bc+tol)ord=g;else{const [o,v]=polish(g);if(v<=bc+tol)ord=o}}}}}
if(X.cap&&!X._split&&!capOk(ord))return prepOrd(c,St,done0,start,ends,fast,Object.assign({},X,{_split:1}));
let prev=A0;return ord.map(j=>{const p=P[j];const g=prev&&pt[j]?trvGo(net,prev,pt[j]):null;prev=pt[j]||prev;return Object.assign({},p.s,{items:p.items,trv:g})})}
const prepWork=s=>s.items.reduce((m,it)=>{if(it.type!=='do')return m+.4;const C=it.q.cnt||[];return m+(C.length?C.reduce((a,o)=>a+Math.min(12,Math.min(30,+o[1]||1)*.45)+.5,0):3)},0);
const _PRC=new Map();


function hopTip(za,zb){if(!za||!zb||za===zb)return '';const b=boatTip(za,zb);if(b)return b;
const T=['스톰윈드','아이언포지','던 모로'];if(T.includes(za)&&T.includes(zb)&&(za==='스톰윈드'||zb==='스톰윈드'))return '스톰윈드 ↔ 아이언포지는 깊은굴 지하철로 오가요.';
const ca=CONT[za],cb=CONT[zb];const sth=z=>/^(불모의 땅|먼지진흙 습지대|타나리스|버섯구름 봉우리|잊혀진 땅|페랄라스)$/.test(z);
if(ca&&cb&&ca!==cb&&cb==='칼림도어')return '칼림도어로 배 · 스톰윈드 항구(또는 메네실 항구) → 아우버다인'+(zb==='다르나서스'||zb==='텔드랏실'?' → 루테란 마을 배 → 차원문으로 다르나서스':sth(zb)?' · 남쪽이면 무법항 → 톱니항 배도 있어요':'');
if(ca&&cb&&ca!==cb&&cb==='동부 왕국')return '동부 왕국으로 배 · '+(sth(za)?'톱니항 → 무법항, 또는 ':'')+'아우버다인 → 스톰윈드 항구(또는 메네실 항구)';
if(zb==='다르나서스'&&za!=='텔드랏실')return '아우버다인 → 루테란 마을 배 → 차원문으로 다르나서스';
return ''}

function qObjs(c,q){const g=(c.qp||{})[q.id]||[];const C=q.cnt||[];const T=((typeof QDB!=='undefined'&&QDB&&QDB.get(q.id))||{}).t||[];const n=Math.max(g.length,C.length);const out=[];
for(let i=0;i<n;i++){const nm=(C[i]&&C[i][0])||(T[i]&&T[i][1])||'목표 '+(i+1);const mx=g[i]?g[i][1]:+(C[i]&&C[i][1])||0;out.push([nm,Math.max(g[i]?g[i][0]:0,(c.qc||{})[q.id+'|'+i]||0),mx,!!g[i]])}return out}
function stProg(c,s){const P=[];s.items.forEach(it=>qObjs(c,it.q).forEach(o=>{if(o[1]||o[3])P.push('<span class="'+(o[2]&&o[1]>=o[2]?'dn':'')+'">'+esc(o[0])+' <b>'+o[1]+(o[2]?'/'+o[2]:'')+'</b></span>')}));return P.length?'<span class="stpg">'+P.join('')+'</span>':''}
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
const q0=start&&start.z?null:list.find(q=>q.g&&q.g[1]&&q.g[2]&&!((ql[q.id]||0)>=1));const st0=start&&start.z?start:q0?{z:q0.g[1],xy:q0.g[2]}:null;
const sd=c.rsPlan&&Array.isArray(c.rsPlan.o)?new Map(c.rsPlan.o.flatMap((g,i)=>String(g).split(',').map(k=>[k,i]))):null;
const ST=recStages(c,list,start,{ord:(St,done)=>prepOrd(c,St,done,st0,[],false,{cap:1,stop:.7,seed:sd}),vis:1});
if(!(start&&start.z)&&ST[0]&&ST[0].trv)ST[0]=Object.assign({},ST[0],{trv:null});
if(_LVR.size>30)_LVR.clear();_LVR.set(key,ST);return ST}
function recStages(c,list,start,O){const ql=c.ql||{};const St=[];const near=(a,b)=>a&&b&&Math.hypot(a[0]-b[0],a[1]-b[1])<6;
const add=(type,zone,xy,place,q,need)=>{const dk=type==='do'&&q.dgq&&q.o&&q.o.dg?q.dgq:null; let s0=St.find(s=>s.type===type&&(s.dgq||null)===dk&&s.zone===zone&&((xy&&near(s.xy,xy))||(!xy&&!s.xy&&s.place===place)));if(!s0){s0={type,zone,xy,place,items:[],need:new Set(),dgq:dk};St.push(s0)}if(place&&!s0.place.split(' · ').includes(place)&&s0.place.split(' · ').length<2)s0.place+=' · '+place;s0.items.push({q,type,need});if(need)[].concat(need).forEach(x=>s0.need.add(x));return s0};
const inL=new Set(list.filter(q=>!q.go).map(q=>q.id));const preOf=id=>{const o=QDB&&QDB.get(id);if(!o)return [];const P=new Set(o.pre||[]);if(o.pre1&&o.pre1.length===1)P.add(o.pre1[0]);if(QPAR[id]!=null)P.add(QPAR[id]);
const out=[...P].filter(x=>x!==id&&inL.has(x)&&(ql[x]||0)<3).map(x=>'t'+x);
if(o.pre1&&o.pre1.length>1){const g=preGrp(c,o.pre1);if(!g.some(x=>{const X=QDB.get(x);return (ql[x]||0)>=3||(X&&mqDone(c,X))})){const g2=g.filter(x=>x!==id&&inL.has(x)&&(ql[x]||0)<3);if(g2.length)out.push(g2.map(x=>'t'+x).join('|'))}}
return out};
list.forEach(q=>{const st=ql[q.id]||0;const hasDo=q.o||q.rep;
if(st<1){const pr=preOf(q.id);add('get',q.g[1],q.g[2],(q.g[2]?hubOfXY(q.g[1],q.g[2].join(','),q.g[0])[0]:'')||q.g[0]||'받는 곳',q,pr.length?pr:null)}
if(q.go)return;
if(st<2&&hasDo){const s0=add('do',(q.o&&q.o.z)||q.z,q.o?q.o.xy:null,q.o?q.o.nm:'평판 올리기',q,'g'+q.id);if(q.o&&q.o.via&&!s0.via)s0.via=q.o.via}
add('turn',q.r[1],q.r[2],q.r[0]||'반납',q,(hasDo?'d':'g')+q.id)});
const done=new Set(Object.keys(ql).flatMap(id=>ql[id]>=2?['g'+id,'d'+id]:ql[id]>=1?['g'+id]:[]));const out=[];const left=St.slice();
const ok=it=>!it.need||(Array.isArray(it.need)?it.need.every(x=>x.split('|').some(y=>done.has(y))):done.has(it.need));const dist=(a,b)=>a&&b?Math.hypot(a[0]-b[0],a[1]-b[1]):999;
St.forEach(s=>{if(!s.xy&&s.type==='do'){const g=s.items.map(it=>it.q.g).find(g=>g&&g[2]&&g[1]===s.zone);if(g)s.sxy=g[2]}});
const AC=new Map();const atl=s=>{const p=s.sxy||s.xy;if(!p)return null;const k=s.zone+'|'+p.join(',');if(!AC.has(k))AC.set(k,toAtlas(s.zone,p.join(',')));return AC.get(k)};
const gap=(a,b)=>{if(a.zone===b.zone)return dist(a.sxy||a.xy,b.sxy||b.xy);const p=atl(a),q=atl(b);if(!p||!q)return 5e5;if(p.c!==q.c)return 1e6;return Math.hypot(p.x-q.x,p.y-q.y)};
let qcut=0;
if(O&&O.ord){
let lg=qlN(c);const cut=new Set();const hit=it=>it.need&&[].concat(it.need).some(t=>t.split('|').every(y=>cut.has(+y.slice(1))));
O.ord(St,done).forEach(s=>{const its=s.items.filter(it=>{const id=it.q.id;if(cut.has(id)||hit(it)){if(it.type==='get')cut.add(id);return false}
if(it.type==='get'){if((ql[id]||0)>=1)return true;if(lg>=QL_MAX){cut.add(id);return false}lg++}else if(it.type==='turn')lg--;return true});
if(its.length)out.push(its.length===s.items.length?s:Object.assign({},s,{items:its}))});qcut=cut.size}else{
let lg=qlN(c),relax=false;const okC=it=>ok(it)&&(it.type!=='get'||relax||lg<QL_MAX);
const pick=(from,S0)=>{relax=false;let av=left.filter(s=>s.items.some(okC));if(!av.length){relax=true;av=left.filter(s=>s.items.some(okC))}const pool=av.length?av:left;const f=from||S0;
return f?pool.slice().sort((a,b)=>(a.zone!==f.zone)-(b.zone!==f.zone)||gap(f,a)-gap(f,b))[0]:(pool.find(s=>s.type==='get'&&s.items.every(okC))||pool[0])};
let cur=start&&start.xy?pick(null,{zone:start.z,xy:start.xy}):pick(null,null);let g=0;
while(cur&&g++<160){const R=[],W=[];let rx=0;cur.items.forEach(it=>{if(okC(it)&&!(relax&&it.type==='get'&&rx++)){R.push(it);if(it.type==='get')lg++;else if(it.type==='turn')lg--}else W.push(it)});
if(R.length){out.push(Object.assign({},cur,{items:R}));R.forEach(it=>{done.add((it.type==='get'?'g':'d')+it.q.id);if(it.type==='turn')done.add('t'+it.q.id)})}
left.splice(left.indexOf(cur),1);if(W.length)left.push(Object.assign({},cur,{items:W}));if(!left.length)break;
cur=pick(cur,null)}}
const twn=s=>s.xy?townOf(s.zone,s.xy):null;
const M=[];out.forEach(s=>{const p=M[M.length-1];if(p&&p.type===s.type&&(p.dgq||null)===(s.dgq||null)&&p.zone===s.zone&&(near(p.xy,s.xy)||(!p.xy&&!s.xy&&p.place===s.place)))p.items=p.items.concat(s.items);
else if(O&&O.vis&&p&&p.type!=='do'&&s.type!=='do'&&p.zone===s.zone&&(near(p.xy,s.xy)||(twn(p)&&twn(p)===twn(s)))){p.items=p.items.concat(s.items);p.mix=1;if(s.place&&!p.place.split(' · ').includes(s.place)&&p.place.split(' · ').length<2)p.place+=' · '+s.place}
else M.push(s)});if(qcut)M.qcut=qcut;return M}
const rsSkipB=q=>' <button class="lnk rsk" data-a="rskip" data-k="'+q.id+'" aria-label="「'+esc(q.nm)+'」 동선에서 건너뛰기">건너뛰기</button>';
function stOrd(c,s){const ql=c.ql||{};const a=s.items.filter(it=>it.type==='turn'&&(ql[it.q.id]||0)>=1),b=s.items.filter(it=>!a.includes(it));return a.concat(b)}
function stTake(c,s){const ql=c.ql||{};let lg=qlN(c),take=0,skip=0;const got=new Set();for(const it of stOrd(c,s)){const id=it.q.id;if(it.type==='get'){if((ql[id]||0)>=1)continue;if(lg>=QL_MAX){skip++;continue}lg++;take++;got.add(id)}else if(it.type==='turn'&&((ql[id]||0)>=1||got.has(id)))lg--}return {take,skip}}
function stLbl(s){if(s.dgq&&s.type==='do')return '🏰 던전';if(!s.mix)return RST[s.type][0];const o=[];s.items.forEach(it=>{const l=o.find(x=>x[0]===it.type);if(l)l[1]++;else o.push([it.type,1])});return o.map(x=>RST[x[0]][0]+' '+x[1]).join(' · ')}
const QL_MAX=40;const qlN=c=>Object.values(c.ql||{}).filter(v=>v>=1&&v<3).length;
const RST={get:['받기','g'],do:['하기','o'],turn:['반납','r']};
let sideWL=null,sideIv=null,sideKey='';
async function sideLock(on){try{if(on){if('wakeLock' in navigator&&!document.hidden&&!sideWL){sideWL=await navigator.wakeLock.request('screen');sideWL.addEventListener('release',()=>{sideWL=null;if(ui.side)rerender(true)});if(ui.side)rerender(true)}}else if(sideWL){const w=sideWL;sideWL=null;await w.release()}}catch(e){sideWL=null}}
function sideOn(v){ui.side=!!v;clearInterval(sideIv);sideIv=null;sideKey='';
if(v){try{history.pushState({side:1},'')}catch(e){}sideLock(true);sideIv=setInterval(()=>{if(ui.side&&!document.hidden){(syOn()?syPull(true):Promise.resolve()).then(()=>{if(ui.side)rerender(true)})}},30e3);if(syOn())syPull(true)}
else sideLock(false);
document.body.classList.toggle('sidem',!!v);rerender(true)}
function rsBackBtn(c,cl){const B=c.rsBack||[];const bk=B[B.length-1];return bk?'<button class="'+cl+'" data-a="rsback" title="이전 단계: '+esc(bk.s)+'" aria-label="이전 단계로 돌아가기: '+esc(bk.s)+'">↩ 이전</button>':''}

function recTime(c,ST){const L=c.lv,spd=(L>=40?11.2:7)/1.35;
const at=(z,xy)=>xy?toAtlas(z,xy[0]+','+xy[1]):null;let prev=c.lpos?at(c.lpos.z,c.lpos.xy):null;const M=[],X=[];
for(const s of ST){const a=at(s.zone,s.xy);let m=0,x=0;
if(s.trv)m+=s.trv.t; else if(a&&prev){if(a.c!==prev.c)m+=6;else m+=Math.hypot(a.x-prev.x,a.y-prev.y)/0.48/spd/60}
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
const curN=pk.k==='zone'?pk.nodes[0]:pk.nodes.find(n=>L>=n.a&&L<=n.b)||pk.nodes[0];
const nKey=n=>n.z+'|'+(n.prep?'p':n.a);
const PR=dgPrepQ(c); const prepN=[];
const BL=dgBlend(c);let blendN=curN;
const RB=rpBlend(c,BL.items.map(q=>q.id)); const GB=gqBlend(c,BL.items.map(q=>q.id).concat(RB.map(q=>q.id)));ui._gqT=PVE&&QDB?rmTargets(gqView(c)):null;ui._gqM=PVE&&QDB?(m=>(rmQuestLine(gqView(c),0,m),m))(new Map()):null;ui._gqMk=gqMk(c);const BLI=RB.length||GB.length?BL.items.concat(RB,GB):BL.items;
const prepOf=n=>n.prep?n.items:n===blendN?BLI:(([...PR.values()].find(p=>zEq(p.z,n.z))||{}).items||[]);
const selN0=ui.pz!=null?(pk.nodes.find(n=>nKey(n)===ui.pz)||prepN.find(n=>nKey(n)===ui.pz)||(ui.pz==='prep|p'?prepN[0]:null)||pk.nodes.find(n=>n.z===ui.pz)||null):null;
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
const rdy=Object.values(c.ql||{}).filter(v=>v===2).length;const fr=frList(c).map(k=>ARM[k]).filter(A=>A&&Math.abs((A.level||0)-L)<=3);
h+='<div class="qa2">'+(rdy?'<button data-a="qmode" data-k="log">🎒 반납 가능 <b>'+rdy+'</b></button>':'')+(fr.length?'<span title="'+esc(fr.map(A=>A.name+' '+A.level).join(', '))+'">👥 같은 구간 친구 <b>'+fr.length+'</b> · '+esc(fr.slice(0,3).map(A=>A.name).join(' · '))+'</span>':'')+'</div>';
const qsOf=n=>{const z=n.z;if(pk.k==='app'){const seen=new Set();return (n.sq||[]).filter(q=>{if(seen.has(q.id))return false;seen.add(q.id);return q.id&&!qd(c,q.gz||q.sz,q)}).map(q=>recQ(q.id,z)).filter(Boolean)}
return (n.qs||[]).slice(0,n.cap||18).map(q=>recQ(q.id,z)).filter(Boolean)};
const minLv=q=>{const X=QDB&&QDB.get(q.id);return X?(X.m||0):((RQ.get(q.id)||{}).min||0)};
const prof=q=>/^장인의 계약서/.test(q.nm||'');
const preFix=(n,list)=>{if(!QDB)return {list,blk:[],unk:[]};const ids=new Set(list.map(q=>q.id)),out=list.slice(),blk=[],unk=[],ql=c.ql||{};
const dn=p=>{const P=QDB.get(p);return !P||!qdbOk(c,P)||mqDone(c,P)};
const old=P=>!c.imported&&(P.lv||P.m||0)<L-8&&!((ql[P.id]||0)>=1);
const groups=id=>{const X=QDB.get(id);if(!X)return [];const G=(X.pre||[]).map(p=>[p]);if(X.pre1&&X.pre1.length)G.push(preGrp(c,X.pre1));return G.filter(g=>g.length&&!g.some(dn))};
const goI=new Set(list.filter(q=>q.go).map(q=>q.id));const inl=p=>ids.has(p)&&!goI.has(p);
const promote=p=>{const j=out.findIndex(q=>q.id===p);if(j>=0){out[j]=Object.assign({},out[j]);delete out[j].go}goI.delete(p)};
const pull=(id,d)=>{for(const g of groups(id)){if(g.some(inl))continue;const gp=g.find(p=>goI.has(p));if(gp!=null){promote(gp);continue}let ok=false,u=null;
for(const p of g){const P=QDB.get(p);if(!P||goI.has(p))continue;if(old(P)){u=u||P;continue}if((P.m||0)>L||d>4||prof({nm:P.n})||!((ql[p]||0)>=1)&&exPeers(c,P).some(e=>g.includes(e.id)&&(ql[e.id]||0)>=1))continue; const r0=pull(p,d+1);if(r0!==1){if(r0&&!u)u=r0;continue}const r=recQ(p,n.z);if(!r)continue;out.push(r);ids.add(p);ok=true;break}
if(!ok)return u||0}return 1};
for(const q of list){if((ql[q.id]||0)>=1)continue;const r=pull(q.id,0);if(r===1)continue;if(r)unk.push({q,need:r});else{const g=groups(q.id).find(g=>!g.some(inl));blk.push({q,need:g&&QDB.get(g[0])})}}
const B=new Set(blk.concat(unk).map(x=>x.q.id)),UQ=new Map(unk.map(x=>[x.q.id,x.need]));for(let more=true,k=0;more&&k<20;k++){more=false;
for(const q of out){if(B.has(q.id)||(ql[q.id]||0)>=1)continue;const g=groups(q.id).find(g=>!g.some(p=>inl(p)&&!B.has(p)));if(g){B.add(q.id);const p=g.find(p=>B.has(p));
if(p!=null&&UQ.has(p)){UQ.set(q.id,UQ.get(p));unk.push({q,need:UQ.get(p)})}else blk.push({q,need:QDB.get(p!=null?p:g[0])});more=true}}}
return {list:out.filter(q=>!B.has(q.id)),blk,unk}};
const exOne=list=>{if(!QDB)return list;const kept=new Set(),ql=c.ql||{};return list.filter(q=>{const X=QDB.get(q.id);const P=exPeers(c,X).map(x=>x.id);if(!P.length){kept.add(q.id);return true}
if((ql[q.id]||0)>=1){kept.add(q.id);return true}if(P.some(i=>(ql[i]||0)>=1||mqDone(c,QDB.get(i))||kept.has(i)))return false;kept.add(q.id);return true})};
const baseOf=n=>exOne(qsOf(n).filter(q=>q.lv<=Math.max(L,n.a)+3&&minLv(q)<=L&&(!QDB||QDB.has(q.id)||RQ.has(q.id))&&!prof(q)));
const PF=new Map();const pfOf=n=>{if(!PF.has(n)){const dq=new Set(n===blendN?BL.items.filter(q=>q.dgq).map(q=>q.id):[]); const b=(n.prep?[]:baseOf(n)).filter(q=>!dq.has(q.id));const ids=new Set(b.map(q=>q.id));const pl=prepOf(n).filter(q=>!ids.has(q.id)); const bt=n===blendN&&!n.prep?rpBagT(c,b.concat(pl)).filter(q=>!ids.has(q.id)&&!pl.some(x=>x.id===q.id)):[];const r=preFix(n,b.concat(pl,bt));const f=rsSkipF(c,r.list);PF.set(n,Object.assign(r,{list:f.list,skp:f.sk}))}return PF.get(n)};
const blkOf=n=>n.all?[]:pfOf(n).blk;const unkOf=n=>n.all?[]:pfOf(n).unk;
let PST=null;const stOf=n=>{if(n.all){PST=prepStats(c,n,c.lpos&&c.lpos.xy?c.lpos:{z:curN.z,xy:[50,50]});return PST.base}return lvRoute(c,pfOf(n).list,c.lpos)};
const blkCard=n=>{const bk=blkOf(n);return bk.length?'<div class="card blkq"><p class="note">🔒 <b>앞 퀘스트를 먼저 끝내야 받을 수 있는 퀘스트 '+bk.length+'개</b> — 단계에서 뺐어요.</p><ul>'+bk.slice(0,6).map(x=>'<li><button class="lnk" data-a="qopen" data-k="'+x.q.id+'">「'+esc(x.q.nm)+'」</button>'+(x.need?' ← 먼저 <button class="lnk" data-a="qopen" data-k="'+x.need.id+'">「'+esc(x.need.n)+'」</button> <small class="mute">'+esc(x.need.z||'')+' · '+mTxt(x.need)+'</small>':'')+'</li>').join('')+'</ul></div>':''};
const unkCard=n=>{const U=unkOf(n);if(!U.length)return '';const lt=c.unkL||{};const by=new Map();U.forEach(x=>{const k=x.need.id;if(!by.has(k))by.set(k,{P:x.need,qs:[]});by.get(k).qs.push(x.q)});
const all=[...by.values()],sh=all.filter(g=>!lt[g.P.id]),hid=all.length-sh.length;
if(!sh.length)return '<p class="note unkh">❔ 앞 퀘스트를 했는지 몰라 뺀 퀘스트 '+U.length+'개는 나중에로 미뤘어요 · <button class="lnk" data-a="unkre">다시 보기</button></p>';
return '<details class="card blkq unkq"><summary>❔ <b>앞 퀘스트를 했는지 몰라 뺀 퀘스트 '+sh.reduce((t,g)=>t+g.qs.length,0)+'개</b> <small class="mute">눌러서 고르기</small></summary><p class="note">게임 기록이 없어 '+(L-8)+'레벨 밑 앞 퀘스트는 했는지 몰라요.</p><ul>'
+sh.slice(0,8).map(g=>'<li><b>「'+esc(g.P.n||'')+'」</b> <small class="mute">'+esc(g.P.z||'')+' · '+(g.P.lv||g.P.m||'?')+'레벨</small><br><small>이어지는 퀘스트 '+g.qs.slice(0,3).map(q=>'「'+esc(q.nm)+'」').join(' ')+(g.qs.length>3?' 외 '+(g.qs.length-3)+'개':'')+'</small><div class="unkb"><button class="btn sm" data-a="qopen" data-k="'+g.P.id+'">선행 보기</button><button class="btn sm" data-a="unkok" data-k="'+g.P.id+'">이미 했어요</button><button class="btn sm" data-a="unklt" data-k="'+g.P.id+'">나중에</button></div></li>').join('')+'</ul>'
+(hid?'<p class="note">나중에로 미룬 앞 퀘스트 '+hid+'개 · <button class="lnk" data-a="unkre">다시 보기</button></p>':'')+'</details>'};
const skpCard=n=>{const K=n.all?[]:(pfOf(n).skp||[]);if(!K.length)return '';const S=c.rsSkip||{};
return '<details class="card blkq skq" data-tg="skq"'+(ui.skq?' open':'')+'><summary>⏭ <b>건너뛴 퀘스트 '+K.length+'개</b> <small class="mute">동선에서 뺐어요 · 눌러서 다시 넣기</small></summary><ul>'
+K.slice(0,12).map(q=>'<li><button class="lnk" data-a="qopen" data-k="'+q.id+'">「'+esc(q.nm)+'」</button>'+(S[q.id]?' <button class="btn sm" data-a="rsunskip" data-k="'+q.id+'">다시 넣기</button>':' <small class="mute">앞 퀘스트를 건너뛰어서 같이 빠짐</small>')+((c.ql||{})[q.id]>=1?' <small class="mute">· 퀘스트창에 있음</small>':'')+'</li>').join('')+'</ul>'
+(K.filter(q=>S[q.id]).length>1?'<button class="btn sm ghost" data-a="rsunskip" data-k="all">모두 다시 넣기</button>':'')+'</details>'};
const lockOf=n=>qsOf(n).filter(q=>q.lv<=Math.max(L,n.a)+3&&minLv(q)>L&&(c.ql||{})[q.id]==null);
let node=selN||curN,ST=stOf(node),moved=null;
const zLeft=S=>S.some(s=>s.items.some(it=>!it.q.bl));
if(!zLeft(ST)&&(!selN||selN===curN)){for(const n of pk.nodes.slice(pk.nodes.indexOf(curN)+1)){blendN=n;PF.delete(n);const st=stOf(n);if(zLeft(st)){moved=node;node=n;ST=st;break}}if(!moved){blendN=curN;if(!ST.length)for(const n of pk.nodes.slice(pk.nodes.indexOf(curN)+1)){PF.delete(n);const st=stOf(n);if(st.length){moved=node;node=n;ST=st;break}}}}
let lfN='';if(QDB&&(!selN||selN===curN)){const nl=qlN(c);if(!ST.length||c.rsLf&&nl>24){const old=[],L0=[];for(const id of Object.keys(c.ql||{})){const v=c.ql[id];if(!(v>=1))continue;const q=QDB.get(+id);if(!q||mqDone(c,q)||!qdbOk(c,q)||prof({nm:q.n}))continue;if(v===2||(q.lv||0)>=L-7&&q.c!=='던전')L0.push(q);else if((q.lv||0)<L-7)old.push(q)}
const st=L0.length&&(nl>=QL_MAX-2||c.rsLf)?lvRoute(c,L0.map(q=>recQ(q.id,q.z)).filter(Boolean),c.lpos):[];
if(st.length){ST=st;moved=null;c.rsLf=1;lfN='<p class="note mvn">퀘스트창 <b>'+nl+'/'+QL_MAX+'</b> — 새로 받을 자리가 없어서 남은 퀘스트부터 끝내요.'+(old.length?' 레벨이 지난 '+old.length+'개는 버려도 돼요.':'')+' <button class="lnk" data-a="qmode" data-k="log">퀘스트창 보기</button></p>'}else delete c.rsLf}else delete c.rsLf}
const z=node.z;ui._st=ST;
if(moved){const kk=esc(nKey(node));h=h.replace('class="jn2" data-a="pnode" data-k="'+kk+'"','class="jn2 sel" data-a="pnode" data-k="'+kk+'"')}
const lk=lockOf(moved||node);const lkMsg=lk.length?' · 남은 '+lk.length+'개는 '+Math.min(...lk.map(minLv))+'레벨부터 받을 수 있어요':'';
if(!ST.length){
const nl=lk.length?Math.min(...lk.map(minLv)):0;const soon=nl&&nl<=L+2;const M=soon&&WLD&&WLD.mob?(WLD.mob[z]||[]).filter(m=>m[1]<=L+1&&m[2]>=L-1).sort((a,b)=>b[3]-a[3]).slice(0,2):[];
const held=blkOf(node).length+unkOf(node).length;
return h+'<div class="card"><p class="note">'+esc(z)+' '+node.a+'–'+node.b+(lk.length||held?' 지금 받을 수 있는 퀘스트를 다 했어요'+lkMsg+'. ':' 퀘스트를 다 했어요 🎉 ')+(soon?nl+'레벨이 되면 여기서 이어서 해요.':pk.nodes.indexOf(node)<pk.nodes.length-1?'여정 줄에서 다음 구간을 눌러 보세요.':'이 루트 끝까지 왔어요.')+'</p>'
+(soon?'<p class="note">⚔️ <b>'+nl+'레벨까지 근처에서 사냥</b>'+(M.length?' · '+M.map(m=>esc(m[0])+' Lv '+(m[1]===m[2]?m[1]:m[1]+'–'+m[2])+' ('+m[4]+', '+m[5]+')').join(' · '):'')+'</p>':'')+'</div>'+unkCard(node)+blkCard(node)}
let mvN='';if(moved)mvN='<p class="note mvn">✓ '+esc(moved.z)+' '+moved.a+'–'+moved.b+(lk.length?' 지금 받을 수 있는 퀘스트를 다 했어요'+lkMsg:' 퀘스트를 다 했어요')+' · 다음 구간으로 넘어갔어요: <b>'+esc(node.z)+' '+node.a+'–'+node.b+'</b>'+(node.a>L+2?' · 몹 레벨이 조금 높으니 조심하세요':'')+'</p>';
mvN+=lfN;if(!UI2)h+=mvN;
let after='',afterB='';
if(node===blendN&&BL.dgs.length)after+=bdgCard(c,BL,ST);
const RP=node===blendN?rpPlan(c,ST):[];ui._rpT=RP.length||c.repOn?new Set(RP.filter(r=>!r.F.pvp).slice(0,3).map(r=>r.fid).concat(Object.keys(c.repOn||{}).map(Number))):null;
if(node!==blendN){const pq=prepOf(node).filter(q=>(c.ql||{})[q.id]==null||((c.ql||{})[q.id]||0)<3);if(pq.length){const dn=[...new Set(pq.map(q=>q.dg))];if(node.all)afterB+=prepSum(c,node,ST,PST);else afterB+='<div class="card blkq prepn"><p class="note">🏰 <b>'+(node.prep?esc(node.z)+' · 던전 준비':'던전 준비 퀘스트 '+pq.length+'개를 이 지역 단계에 넣었어요')+'</b> — '+esc(dn.join(' · '))+(node.prep?' 퀘스트를 받으러 들르는 곳이에요. 받기만 하고 하기·반납은 던전에서 해요.':'')+(pq.some(q=>!q.go)?' 먼저 해야 하는 앞 퀘스트도 같이 넣었어요.':'')+'</p></div>'}}
afterB+=unkCard(moved||node);
afterB+=blkCard(moved||node);
afterB+=skpCard(moved||node);
const s0=ST[0];const xpOf=s=>s.items.filter(i=>i.type==='turn').reduce((n,i)=>n+((RWD.get(i.q.id)||{}).xp||0),0);
const xy=s=>s.xy?' '+s.xy[0].toFixed(0)+', '+s.xy[1].toFixed(0):'';
h+='<button class="swrow" data-a="rmap"><span class="sw'+(recMapOn(c)?' on':'')+'"></span><b>지도 같이 보기</b><small>단계 순서를 지도에 길 따라</small></button>';
if(UI2){const rdy2=Object.values(c.ql||{}).filter(v=>v===2).length;h='<details class="qhd2"'+(ui.qhd2?' open':'')+' data-tg="qhd2"><summary><b>'+esc((pk.ic?pk.ic+' ':'')+pk.name)+'</b><span>'+esc(node.z)+' '+node.a+'–'+node.b+'</span>'+(rdy2?'<em>🎒 반납 '+rdy2+'</em>':'')+'<i>바꾸기</i></summary>'+h+'</details>'+mvN}
if(recMapOn(c))h+='<!--RM--><div class="gmrow">'+gmStyleSeg(c,1)+'</div>';
if(recMapOn(c)){let pts=ST.slice(0,10).filter(s=>s.xy&&s.zone===ST[0].zone);{const k=pts.findIndex((s,i)=>i>=3&&Math.hypot(s.xy[0]-pts[i-1].xy[0],s.xy[1]-pts[i-1].xy[1])>40);if(k>0)pts=pts.slice(0,k)} const P=[];
const SP={};ui._stp=SP;pts.forEach((s,i)=>{const n=ST.indexOf(s)+1;const j=pts.slice(0,i).findIndex(p=>Math.hypot(p.xy[0]-s.xy[0],p.xy[1]-s.xy[1])<2.5);if(j>=0){SP[n]=SP[ST.indexOf(pts[j])+1];const pp=P.find(x=>x.t===SP[n]);if(pp)(pp.more=pp.more||[]).push(n);return}SP[n]=String(n);P.push({x:s.xy[0],y:s.xy[1],k:'s'+s.type,t:String(n),on:i===0,lab:i<4?s.place.split(' · ')[0].slice(0,12):''})});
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
{
const fmXY=xy=>xy[0]<36&&xy[1]>33&&xy[1]<60;
const fmi=s=>!!(s&&s.zone==='페랄라스'&&(s.xy?fmXY(s.xy):/페더문/.test(s.place||'')));const lp=c.lpos&&c.lpos.z==='페랄라스'&&c.lpos.xy?{zone:'페랄라스',xy:c.lpos.xy}:null;
const hit=fmi(s0)&&!(lp&&fmi(lp))?'페더문 요새는 섬이에요. 뭍 선착장(43, 43 · 조브린 팬대즐 옆)에서 배를 타고 섬 선착장(31, 39.5)으로 건너요.':!fmi(s0)&&s0.zone==='페랄라스'&&lp&&fmi(lp)?'지금은 섬이에요. 섬 선착장(31, 39.5)에서 배를 타고 뭍(43, 43)으로 건너요.':!fmi(s0)&&fmi(ST[1])?'다음 단계는 섬(페더문 요새)이에요. 뭍 선착장(43, 43 · 조브린 팬대즐 옆)에서 배를 타고 섬 선착장(31, 39.5)으로 가요.':'';
if(hit)h+='<div class="isl">⛵ '+esc(hit)+'</div>';
else if(s0.trv&&(PVE?s0.trv.t>=.5:s0.trv.t>=3||trvMain(s0.trv)!=='walk'))h+='<div class="isl trvl">'+trvIco(trvMain(s0.trv))+'<span>가는 법 · '+esc(trvTxt(s0.trv,c))+'</span></div>';
else{const bt=PVE?(c.lpos&&c.lpos.z&&c.lpos.z!==s0.zone?hopTip(c.lpos.z,s0.zone):'')||hopTip(s0.zone,ST[1]&&ST[1].zone):boatTip(s0.zone,ST[1]&&ST[1].zone);if(bt)h+='<div class="isl">⛵ '+esc(bt)+'</div>'}}
{const tk=stTake(c,s0);if(tk.skip)h+='<div class="isl">퀘스트창 <b>'+qlN(c)+'/'+QL_MAX+'</b> · '+(tk.take>0?'앞의 '+tk.take+'개만 받아요':'꽉 찼어요 — 반납하거나 포기하면 받을 수 있어요')+'</div>'}
if(s0.type==='do'&&!s0.xy&&QDB){const o=s0.items.map(it=>(QDB.get(it.q.id)||rqAsQ(it.q.id)||{}).o).find(t=>typeof t==='string'&&t.trim());if(o)h+='<div class="isl">지도 위치 자료가 없어요 · 퀘스트 목표: 「'+esc(o.length>90?o.slice(0,88)+'…':o)+'」</div>'}
const skS=new Set();const rsSkipB1=q=>skS.has(q.id)?'':(skS.add(q.id),rsSkipB(q));
const SQ=stSeq(s0);const chk=stChkOf(c,s0);const bdg=(it)=>{const i=SQ.findIndex(x=>x[0]===it.q.id&&x[1]===it.type);const on=chk.has(it.type+':'+it.q.id);return '<button class="stn t-'+it.type+(on?' on':'')+'" data-a="stchk" data-k="'+it.type+':'+it.q.id+'" aria-pressed="'+on+'" aria-label="'+(i+1)+'번 「'+esc(it.q.nm)+'」 '+(on?'체크 풀기':(it.type==='get'?'받음':it.type==='turn'?'반납함':'다 함')+' 체크')+'">'+(on?'✓':i+1)+'</button>'};
const pin=(it)=>{const i=SQ.findIndex(x=>x[0]===it.q.id&&x[1]===it.type);return '<button class="stm" data-a="stmap" data-k="'+i+'" aria-label="지도에서 '+(i+1)+'번만 보기">📍</button>'};
h+=s0.items.map(it=>{const q=it.q;const O=it.type==='do'?qObjs(c,q):[];const ck=chk.has(it.type+':'+q.id)?' ck':'';if(O.length)return O.map((o,i)=>{const k=q.id+'|'+i;return '<div class="ob4'+(o[2]&&o[1]>=o[2]?' dn':'')+(i===0?ck:'')+'">'+(i===0?bdg(it):'<span class="stn sp"></span>')+'<span class="m">'+esc(o[0])+'<small>'+esc(q.nm)+(o[3]?' · 게임 진행도':'')+(i===0?rsSkipB1(q):'')+'</small>'+(i===0?qnTag(c,q.id):'')+'</span><span class="cn"><button data-a="qcn" data-k="'+k+'" data-d="-1">−</button><b>'+o[1]+(o[2]?'/'+o[2]:'')+'</b><button data-a="qcn" data-k="'+k+'" data-d="1">＋</button></span>'+(i===0?pin(it):'')+'</div>'}).join('')+'<div class="ob4 qx"><span class="m">'+qNd(c,q.id,'do',{noTodo:1})+'</span></div>';
return '<div class="ob4 q2'+ck+'">'+bdg(it)+'<span class="m"><span class="qhd"><b class="qnm">'+esc(q.nm)+'</b>'+(q.lv>0?'<em class="qlvn" title="퀘스트 레벨">'+q.lv+'</em>':'')+rsSkipB1(q)+pin(it)+'</span>'+qnTag(c,q.id)+qNd(c,q.id,it.type,{pre:(it.type==='get'?''+(q.dg?' · 🏰 '+esc(q.dg)+(q.go||q.dgq?' 퀘스트':' 앞 퀘스트'):'')+(q.rpf?' · 🏅 '+esc(facNm(q.rpf,c))+(q.rpb?' 반복 반납'+(q.rpb>1?' ×'+q.rpb:''):' 평판 퀘스트'):'')+tgUp(gqTag(c,q),PVE&&pk.k==='gear'&&qUpIt(c,q.id))+fvTag(q)+preHint(c,q.id):it.type==='turn'?'반납'+(q.dgq?' · 🏰 '+esc(q.dg):'')+rpTag(c,q)+tgUp(gqTag(c,q),PVE&&qUpIt(c,q.id))+fvTag(q):esc(q.o?q.o.nm:'평판 올리기'))})+'</span></div>'}).join('');
const sx=xpOf(s0);if(sx)h+='<div class="xpl">이 단계 경험치 <b>+'+sx.toLocaleString()+'</b></div>';
{const nC=SQ.filter(x=>chk.has(x[1]+':'+x[0])).length;const all=nC===SQ.length;h+=(SQ.length>1?'<p class="stck">'+(nC?'<b>'+nC+'/'+SQ.length+'</b> 체크 · '+(all?'다 했어요를 누르면 다음 단계':'다 했어요 = 체크한 것만 · 나머지는 다시 나와요'):'번호를 누르면 체크 · 오른쪽 그림은 지도에서 하나씩')+'</p>':'')
+'<div class="ft">'+rsBackBtn(c,'q bk')+'<button class="q" data-a="stmap" data-k="0">지도</button><button class="p'+(all&&nC?' all':'')+'" data-a="rsdone">'+(nC&&!all?'체크 '+nC+'개 · 다음 단계':'다 했어요 · 다음 단계')+'</button></div></div>'}
const more=ui.rsall?ST.slice(1):ST.slice(1,5);
if(PVE)h+='<!--Q:tools-->';const TC=recTimeCard(c,ST);h+=TC.h;h+='<button class="btn sm ghost full navgo" data-a="side" data-k="1">📱 옆 화면 모드 <small>게임하면서 폰 세워 두기 · 화면 안 꺼짐</small></button>';if(isPC()||FSA)h+='<button class="btn sm ghost full navgo" data-a="wfr">🧭 게임 화면에 이 단계 길 안내 띄우기 <small>애드온 /wfh 추천</small></button>';if(PVE)h+='<!--/Q:tools-->';const h0=h.length;
h+=(PVE?'<!--Q:next-->':'')+'<div class="nxl3"><div class="hd"><b>다음 단계</b><small>'+(ST.length-1)+'개</small></div>'+more.map((s,i)=>((PVE||s.trv)&&(s.zone!==(i?more[i-1]:s0).zone||(s.trv&&trvMain(s.trv)!=='walk'))?'<div class="nxz"><b>'+esc(s.zone)+'</b>'+(s.trv?'<small class="trv">'+trvIco(trvMain(s.trv))+esc(trvTxt(s.trv,c))+'</small>':(t=>t?'<small>'+esc(t)+'</small>':'')(hopTip((i?more[i-1]:s0).zone,s.zone)))+'</div>':'')+'<div class="nxr3" data-st="'+(i+2)+'"><span class="n t-'+s.type+'">'+(i+2)+'</span><span class="m"><b>'+stLbl(s)+' · '+esc(s.place)+'</b><small>'+esc(s.items.map(it=>it.q.nm).filter((v,j,a)=>a.indexOf(v)===j).slice(0,3).join(' · '))+(s.items.length>3?' 외 '+(s.items.length-3):'')+(PVE?tgUp(s.items.map(it=>gqTag(c,it.q)).find(Boolean)||'',stUp(c,s,pk.k==='gear')):'')+'</small>'+(PVE&&s.type==='do'?stProg(c,s):'')+'</span>'+(xpOf(s)?'<span class="xv">+'+xpOf(s).toLocaleString()+'</span>':'')+stNf(c,s)+'</div>').join('')
+(ST.length>5?'<button class="btn ghost sm full" data-a="rsall">'+(ui.rsall?'접기':'모든 단계 보기 ('+(ST.length-1)+')')+'</button>':'')+'</div>'+(PVE?'<!--/Q:next-->':'')+(PVE?'<!--Q:chain-->'+chainTab(c,ST)+'<!--/Q:chain-->':'');
h+=(UI2?'<!--Q:more-->':'')+after+gqCard(gqView(c))+rprCard(c,RP)+afterB+(UI2?'<!--/Q:more-->':'');
{const mk=(k,t)=>{const a='<div class="nxr3" data-st="'+(k+2)+'"';const p=h.indexOf(a,h0);if(p>0)h=h.slice(0,p)+t+h.slice(p)};
if(TC.cut>=0)mk(TC.cut,'<div class="tcut">⏱ '+TC.mm(c.tbud)+'이면 여기까지</div>');
if(TC.lvI>=0&&TC.lvI<ST.length-1)mk(TC.lvI,'<div class="tcut lv">⬆ 여기서 '+(c.lv+1)+'레벨 · 약 '+TC.mm(TC.cum[TC.lvI])+'</div>')}
if(recMapOn(c)&&isPC()){const a=h.indexOf('<!--RM-->'),b=h.indexOf('<!--/RM-->');if(a>=0&&b>a){const mp=h.slice(a+9,b);h=h.slice(0,a)+'<div class="rec2"><div class="rec2l">'+h.slice(b+10)+'</div><div class="rec2r">'+mp+'</div></div>'}}
return h}
function xyOf(t){const m=String(t||'').match(/(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/);return m?[+m[1],+m[2]]:null}






function qcut(s,k){const a=s.indexOf('<!--Q:'+k+'-->'),e='<!--/Q:'+k+'-->',b=s.indexOf(e);if(a<0||b<a)return [s,''];return [s.slice(0,a)+s.slice(b+e.length),s.slice(a+k.length+9,b)]}

const EF_NO=/안퀴라즈|퀴라지/;
const efLate=q=>{if((q.lv||0)<58)return false;const i=q.id,z=q.z||'';if(z==='동부 역병지대')return i>=9000&&i<10000;if(z==='실리더스'||z==='타나리스')return i>=8500&&i<8900;return false};























function preChain(id,c){if(c)return preChain(id).filter(i=>{const P=QDB&&QDB.get(i);return P&&qdbOk(c,P)});const ch=chainOf(id);if(ch){const i=ch.findIndex(r=>r[6]===id);if(i>0)return ch.slice(0,i).map(r=>r[6]).filter(i=>QDB&&QDB.get(i))}const out=[];let x=id,k=0;while(QPAR[x]!=null&&k++<30){x=QPAR[x];out.unshift(x)}
if(!out.length){const X=QDB&&QDB.get(id);const p=X&&((X.pre&&X.pre.length===1&&X.pre[0])||(X.pre1&&X.pre1.length===1&&X.pre1[0]));if(p){out.push(p);let y=p,j=0;while(QPAR[y]!=null&&j++<30){y=QPAR[y];out.unshift(y)}}}
return out.filter(i=>QDB&&QDB.get(i))}

function dqIn(q){return q.sin==='i'||/던전 안|던전 곳곳|\d층/.test(q.start||'')}
function dqAnc(id){const seen=new Set([id]),out=[];const pc=preChain(id).slice().reverse();let Qd=[];const X=QDB&&QDB.get(id);if(X)Qd=[...(X.pre||[]),...(X.pre1||[])];
const push=i=>{i=+i;if(!seen.has(i)){seen.add(i);out.push(i);return true}return false};pc.forEach(push);let fr=Qd.filter(push);
for(let k=0;k<10&&fr.length;k++){const nx=[];fr.forEach(i=>{const Y=QDB&&QDB.get(i);if(Y)[...(Y.pre||[]),...(Y.pre1||[])].forEach(j=>{if(push(j))nx.push(+j)})});fr=nx}return out}
function dqAfter(d,q,c){if(!q.start||dqIn(q))return null;const by=new Map((c?dqOf(c,d):d.q).map(z=>[+z.id,z]));return [...(q.xpre||[]),...dqAnc(+q.id)].map(i=>by.get(i)).find(z=>z&&z.ind&&+z.id!==+q.id)||null}
function dqAfDone(c,af){if(!af||dqIsDone(c,af))return true;const X=QDB&&QDB.get(+af.id);return !!(X&&X.ex&&X.ex.some(i=>{const Y=QDB.get(i);return Y&&mqDone(c,Y)}))}
function dqAft(c,d,q){const af=dqAfter(d,q,c);return af&&!dqAfDone(c,af)?af:null}
function dqPick(c,d,q){if(dqIsDone(c,q)||(c.ql||{})[q.id]||!q.start||dqIn(q)||qGone(c,+q.id))return false;const X=QDB&&QDB.get(+q.id);if(Math.max(q.min||0,X&&!X.mEst?X.m||0:0)>c.lv)return false;return !dqAft(c,d,q)}












const DQ_SH={s:['🤝','공유 돼요'],p:['👥','파티 같이 받기'],n:['🚫','공유 안 돼요'],u:['❓','공유 자료 없음']};











let _DGI=null;function dgItems(c,d){if(!_DGI||_DGI.n!==ITEMS.length)_DGI={n:ITEMS.length,M:{}};return (_DGI.M[d.slug]||(_DGI.M[d.slug]=ITEMS.filter(it=>it.src.some(i=>SRC[i]&&SRC[i].k===0&&SRC[i].dg===d.slug)))).slice()}



function dgGood(c,d){const C2=dgC2(c),M=new Map(),L=c.lv;const put=(it,q)=>{if(!it||M.has(it.id))return;let b=null,s2=0; [c,C2].forEach((cc,i)=>{if(b||!cc||!usable(it,cc))return;const x=bestSlot(it,cc);if(x&&x.g>.01){b=x;s2=i}});if(b)M.set(it.id,{it,b,q,s2})};
dgItems(c,d).forEach(it=>put(it));dqOf(c,d).forEach(q=>(q.rw||[]).forEach(id=>put(IT.get(id),q)));return [...M.values()]}
function dgRank(c){const L=c.lv;return dgNow(L).map(d=>{const S=dgState(c,d);const G=dgGood(c,d).filter(x=>!ownedOf(c,x.it.id)&&!(x.q&&dqIsDone(c,x.q)));const qg=G.filter(x=>x.q).length,B=G.filter(x=>!x.q),nNow=B.filter(x=>(x.it.lv||0)<=L).length;d._v={g:G.length,g1:G.filter(x=>!x.s2).length ,now:nNow,later:B.length-nNow,qg,q:S.left.length,all:S.all};return d}).sort((a,b)=>(a._v.all-b._v.all)||(b._v.g*2+b._v.q)-(a._v.g*2+a._v.q)||(a.fit-b.fit))}
function dgUps(c,d){const L=c.lv;return dgItems(c,d).filter(it=>usable(it,c)&&it.lv<=Math.max(L,d.hi)).map(it=>({it,b:bestSlot(it,c)})).filter(x=>x.b&&x.b.g>.01)}
const DG_NOFORG={'alcaz-prison':16620,'blackmaw-hold':16554,'shapers-terrace':16667};
const DG_IMG=slug=>(typeof DG!=='undefined'&&DG[slug]&&(DG[slug].wy||DG_NOFORG[slug])?'https://wythic.com/dungeons/'+(DG[slug].wy||DG_NOFORG[slug])+'.jpg?v=2':'https://forg.gg/images/wow-forever/dungeons/'+slug+'-loading.webp') ;

const MCLS={warrior:'전사',paladin:'성기사',hunter:'사냥꾼',rogue:'도적',priest:'사제',shaman:'주술사',mage:'마법사',warlock:'흑마법사',druid:'드루이드'};



const RL_W=['검','도끼','둔기','단검','장창','지팡이','주먹','활','석궁','총','투척','마법봉','방패','성서','토템','우상'];
const RL_OK={warrior:'검 도끼 둔기 단검 장창 지팡이 주먹 활 석궁 총 투척 방패',paladin:'검 도끼 둔기 장창 방패 성서',hunter:'검 도끼 단검 장창 지팡이 주먹 활 석궁 총 투척',rogue:'검 둔기 단검 주먹 활 석궁 총 투척',priest:'둔기 단검 지팡이 마법봉',shaman:'도끼 둔기 단검 지팡이 주먹 방패 토템',mage:'검 단검 지팡이 마법봉',warlock:'검 단검 지팡이 마법봉',druid:'둔기 단검 지팡이 주먹 우상'};
const RL_ORD=['T1 증표','머리','목','어깨','등','가슴','손목','손','허리','다리','발','반지','장신구','무기','기타'];






function simBody(c,cls,sp,own,mine){simLoad();if(!SIM)return '<p class="note">'+(DERR.sim?'심스 자료를 못 받았어요 (인터넷 확인)':'심스 자료를 불러오는 중…')+'</p>';
const L=simOf(cls,sp);if(!L)return '<div class="empty-st"><b>심스에 이 특성 한 벌이 아직 없어요</b><br><small>wowsims 포에버가 회복 드루이드·회복 주술사 계산기를 아직 안 만들었어요. 대신 옆 「BiS」와 「로그 상위권」을 보세요.</small></div>';
ui.simi=ui.simi&&ui.simi.k===cls+'/'+sp?ui.simi:{k:cls+'/'+sp,i:0};const i=Math.min(ui.simi.i,L.length-1),S=L[i];const cc=mine?c:null;
const EQ={};S.e.forEach(x=>{const it=IT.get(x[1]);if(it)EQ[x[0]]=it.id});const have=id=>Object.values(c.eq||{}).includes(id)?'eq':ownedOf(c,id);const HV={eq:'✓ 착용',bag:'✓ 가방',bank:'✓ 은행'};
let h='<div class="chips wr simch">'+L.map((x,j)=>'<button class="chip'+(j===i?' on':'')+'" data-a="simi" data-k="'+cls+'/'+sp+'|'+j+'" aria-pressed="'+(j===i)+'">'+(x.k==='pre'?'⚔️ ':'🐉 ')+esc(x.n)+'</button>').join('')+'</div>';
if(cc){const me0=eqScore(c),c2=Object.assign({},c,{eq:EQ,eqv:null}),sm=eqScore(c2),mx=Math.max(1,me0,sm),d=sm-me0;
h+='<div class="simsc"><span><em>내 장비</em><i class="dbar"><i style="width:'+Math.max(3,me0/mx*100).toFixed(0)+'%"></i></i><b>'+Math.round(me0)+'</b></span><span class="s"><em>이 한 벌</em><i class="dbar"><i style="width:'+Math.max(3,sm/mx*100).toFixed(0)+'%"></i></i><b>'+Math.round(sm)+'</b></span><small>'+(d>.5?'이 한 벌로 맞추면 점수 <b class="up">+'+Math.round(d)+'</b>':d<-.5?'지금 내 장비가 <b class="up">'+Math.round(-d)+'점</b> 더 좋아요':'점수가 같아요')+'</small></div>'}
const need=S.e.map(x=>x[1]).filter(id=>IT.get(id)&&!have(id)&&IT.get(id).ph!=='x'&&!(cc&&nowBetter(c,IT.get(id),null,1))),allW=need.length&&need.every(id=>isWish(c,id));
if(own&&need.length)h+='<button class="btn sm'+(allW?' ghost':'')+' full" data-a="simw" data-k="'+cls+'/'+sp+'|'+i+'">'+(allW?'찜한 '+need.length+'개 빼기':'⭐ 안 가진 '+need.length+'개 전부 찜하기')+'</button>';
const w=cc?wOf(c):null;
const row=x=>{const it=IT.get(x[1]),u=SIM.x&&SIM.x[x[1]];const ench=x[2]?'<small class="ske">✨ '+esc(x[2])+'</small>':'';const lb='<b class="mlv">'+esc((SLOT_KO[x[0]]||'').replace(/ /g,''))+'</b>';
if(!it)return '<li class="far">'+lb+'<span class="krbi"><span class="men">'+esc(u?u[0]:'이름 모르는 템')+'</span></span><i></i><small class="mute krs">'+esc(u?u[1]:'')+'</small>'+ench+'</li>';
const hv=own&&have(it.id),p2=isP2(it.id),no=it.ph==='x';let g='';if(cc&&!hv&&!no){const pr={ring1:'ring2',ring2:'ring1',trink1:'trink2',trink2:'trink1'}[x[0]],d=Math.max(swapG(c,it,x[0],w).g,pr?swapG(c,it,pr,w).g:-1e9); if(Math.abs(d)>.05)g=' <small class="'+(d>0?'up':'dn')+'">'+(d>0?'+':'−')+gNum(Math.abs(d))+'</small>'}
return '<li'+(hv?' class="own"':no?' class="far"':'')+'>'+lb+'<span class="krbi">'+rpItem(it.id,it.nm)+(hv?' <small class="mtag">'+HV[hv]+'</small>':'')+g+'</span>'+(own&&!hv&&!no?'<button class="krst'+(isWish(c,it.id)?' on':'')+'" data-a="wish" data-k="'+it.id+'" aria-pressed="'+isWish(c,it.id)+'" aria-label="장비 목표로 찜">⭐</button>':'<i></i>')
+'<small class="mute krs">'+(p2?'🔒 아직 안 열린 2페이즈 템':no?'지금 포에버에선 못 얻어요':esc(srcTxt(it,1))+drpTag(it.id))+'</small>'+ench+'</li>'};
const G=[['방어구',['head','shoulder','chest','wrist','hands','waist','legs','feet']],['목 · 등 · 반지 · 장신구',['neck','back','ring1','ring2','trink1','trink2']],['무기',['main','off','ranged']]];
h+=G.map(([t,ks])=>{const R=ks.map(k=>S.e.find(x=>x[0]===k)).filter(Boolean);return R.length?'<h4>'+t+'</h4><ul class="mlist krb simb">'+R.map(row).join('')+'</ul>':''}).join('');
return h+'<p class="mute src">wowsims 포에버(심스)가 특성마다 넣어 둔 한 벌이에요 · '+esc(SIM.at)+' 기준 · 심스 만든 사람들이 고른 본보기라, 계산기를 돌려 찾은 하나뿐인 정답은 아니에요 · <a href="https://wowsims.com/forever/" target="_blank" rel="noopener">wowsims ↗</a></p>'}
const BSTG=[['lv','레벨업 중','1~59레벨'],['pre','레이드 전','60 · 프리비스'],['raid','레이드','60 · 1페이즈']];
const BSRC=[['app','앱 추천'],['method','메소드'],['sim','와우심스'],['wh','와우헤드'],['log','로그 상위권']];
const BS_MS={'머리':'head','목':'neck','어깨':'shoulder','등':'back','가슴':'chest','손목':'wrist','손':'hands','허리':'waist','다리':'legs','발':'feet','주장비':'main','한손':'main','양손':'main','보조장비':'off','방패':'off','원거리':'ranged','마법봉':'ranged','우상':'ranged','성서':'ranged','토템':'ranged'};
const BS_WHU={'priest/holy':'https://www.wowhead.com/forever/guide/classes/priest/holy/bis-gear','priest/discipline':'https://www.wowhead.com/forever/guide/classes/priest/discipline/bis-gear'};
const bsHave=(c,id)=>Object.values(c.eq||{}).map(Number).includes(+id)?'eq':ownedOf(c,+id);
function bsPick(c){const p=String(c.bstd||'').split('/');let st=BSTG.some(x=>x[0]===p[0])?p[0]:''; if(ui.bslv===c.id&&(c.lv||1)>=60)st='lv';else if(!st||st==='lv'&&(c.lv||1)>=60)st=(c.lv||1)>=58?'pre':'lv';return [st,BSRC.some(x=>x[0]===p[1])?p[1]:'']}
function bsMeth(rows){const eq={},n={r:0,t:0};(rows||[]).forEach(r=>{let sl=BS_MS[r[0]];if(r[0]==='반지')sl='ring'+Math.min(2,++n.r);else if(r[0]==='장신구')sl='trink'+Math.min(2,++n.t);if(!sl||!r[1])return;(eq[sl]=eq[sl]||[]).push({id:r[1],en:r[2],src:r[3],memo:r[4],k:r[0]})});
const M=eq.main||[];if(M.some(e=>e.k==='양손')&&M.some(e=>e.k!=='양손')){M.forEach(e=>{e.memo=(e.k==='양손'?'양손 무기':'한손 무기 · 보조 장비와 같이')+(e.memo?' · '+e.memo:'')});if(M[0].k==='양손')(eq.off||[]).forEach(e=>{e.memo='한손 무기와 같이 낄 때'+(e.memo?' · '+e.memo:'')})}return eq}
function bsSets(c,st,RL,want){const k=c.cls+'/'+c.spec,B=typeof D_METH!=='undefined'&&D_METH.bis,E=B&&B.s&&B.s[k],O={};const ALL=LGL.concat(LGR,['ranged']);
const one=id=>id&&IT.get(+id)?[{id:+id}]:null,ofEq=q=>{const eq={};ALL.forEach(sl=>{const x=one(q&&q[sl]);if(x)eq[sl]=x});return eq};
const only60='60레벨 한 벌만 있어요 · 위에서 「레이드 전」을 눌러 보세요';
if(st==='lv')O.app={ok:1,V:[{n:'',eq:ofEq(RL&&RL.rows.length?recChar(c,RL).eq:c.eq)}],src:'지금 레벨('+(c.lv||1)+')에서 얻을 수 있는 것 가운데 앱 점수가 가장 높은 한 벌이에요 · 「장비」 칸의 추천 장비와 같아요'};
else if(st==='pre'){const md=ui.ifil||'ok';if(!QDB){qdbLoad();O.app={ok:0,why:'퀘스트 자료를 불러오는 중이에요…'}}else if(want!=='app'&&!(RMP&&RMP[0]===rmKey(c,md))) O.app={ok:1,lazy:1};else{const F=rmPlan(c,md).final;O.app={ok:1,V:[{n:'',eq:ofEq(F)}],src:'앱이 고른 60레벨 목표 한 벌이에요(받기 기준: '+((IFIL.find(x=>x[0]===md)||IFIL[2])[1])+') · 「로드맵」의 60 목표와 같아요'}}}
else O.app={ok:0,why:'앱 추천은 「레벨업 중」·「레이드 전」에서 봐요 · 레이드 템은 능력치가 아직 다 공개되지 않아 앱이 한 벌을 못 골라요'};
if(!E)O.method={ok:0,why:'이 특성의 메소드 자료가 아직 없어요'};
else if(st==='lv')O.method={ok:0,why:'메소드 비스 표는 '+only60};
else{const by=E.by||'Method',rb=st==='raid';const rows=rb?E.rb:E.r;
if(!rows||!rows.length)O.method={ok:0,why:by+' 글의 1페이즈 레이드 비스 표가 아직 「작성 중」이에요 · 채워지면 넣을게요',u:E.u,ul:by+' 원문'};
else O.method={ok:1,V:[{n:'',eq:bsMeth(rows)}],src:by+' 「'+(rb?'1페이즈 레이드 BiS':(E.tb||'레이드 전 BiS'))+'」 표 · '+E.d+' 갱신'+(by==='Method'?'':' (메소드에 글이 없어 대신 씀)'),u:E.u,ul:by+' 원문',wish:['bisw',k+(rb?'|rb':'')]}}
simLoad();{const L=SIM?simOf(c.cls,c.spec):null;
if(!SIM)O.sim={ok:0,why:DERR.sim?'심스 자료를 못 받았어요 (인터넷 확인)':'심스 자료를 불러오는 중…'};
else if(st==='lv')O.sim={ok:0,why:'와우심스는 '+only60};
else{const W=(L||[]).map((x,i)=>({x,i})).filter(o=>o.x.k===(st==='raid'?'raid':'pre'));
if(!W.length)O.sim={ok:0,why:!L?'와우심스가 이 특성 계산기를 아직 안 만들었어요':st==='raid'?'와우심스에 이 특성의 레이드 한 벌이 아직 없어요':'와우심스에 이 특성의 레이드 전 한 벌이 없어요'};
else O.sim={ok:1,V:W.map(o=>{const eq={};o.x.e.forEach(e=>{(eq[e[0]]=eq[e[0]]||[]).push({id:e[1],memo:e[2]?'마부: '+e[2]:''})});return {n:o.x.n,eq,i:o.i}}),src:'wowsims 포에버가 특성마다 넣어 둔 본보기 한 벌 · '+SIM.at+' 기준',u:'https://wowsims.com/forever/',ul:'wowsims',wishF:v=>['simw',k+'|'+v.i]}}}
{const G=(typeof D_GUIDE!=='undefined'&&D_GUIDE[k])||null;
if(st!=='lv')O.wh={ok:0,why:'와우헤드 60레벨 비스 표는 아직 앱에 못 넣었어요 · 지금은 「레벨업 중」의 20·30레벨 공략 템만 있어요',u:BS_WHU[k],ul:'와우헤드 비스 글'};
else if(!G)O.wh={ok:0,why:'이 특성의 와우헤드 레벨업 자료가 없어요'};
else{const L=c.lv||1,br=L<25&&G['20']?'20':G['30']?'30':'20',w=wOf(c),eq={};const its=(G[br]||[]).map(i=>IT.get(i)).filter(it=>it&&it.ph!=='x'&&usable(it,c,Math.max(L,+br)));
ALL.forEach(sl=>{const A=its.filter(it=>fits(it,sl,c,Math.max(L,+br))).map(it=>({it,s:sc(it,sl,w,c)})).sort((a,b)=>b.s-a.s).map(x=>({id:x.it.id}));if(A.length)eq[sl]=A});
['ring','trink'].forEach(p=>{const a=eq[p+'1'];if(a&&a.length>1)eq[p+'2']=a.slice(1).concat(a.slice(0,1));else delete eq[p+'2']});{const m=eq.main&&IT.get(eq.main[0].id);if(m&&m.sl==='2h')delete eq.off}
O.wh={ok:Object.keys(eq).length>0,why:'와우헤드 공략에 이 특성이 낄 템이 안 적혀 있어요',V:[{n:'',eq}],src:'와우헤드 포에버 직업 공략 「'+br+'레벨 개요」에 나온 템 · 2026-11-13에 모음 · 칸마다 앱 점수 높은 순'+(L>40?' · 와우헤드 레벨업 공략은 30레벨 글까지만 있어요':'')}}}
wclLoad();{const Q=WCL?wclOf(c.cls,c.spec):null;
if(!WCL)O.log={ok:0,why:DERR.wcl?'로그 자료를 못 받았어요 (인터넷 확인)':'로그 자료를 불러오는 중…'};
else if(st!=='raid')O.log={ok:0,why:'로그 상위권은 레이드 기록이라 「레이드」 단계에서 봐요'};
else if(!Q||!Q.g)O.log={ok:0,why:'이 특성의 로그 자료가 아직 없어요'};
else{const eq={};ALL.forEach(sl=>{let A=((Q.g||{})[lgWk(sl)]||[]).filter(x=>IT.get(x[0])&&IT.get(x[0]).ph!=='x').map(x=>({id:x[0],pct:x[1]}));if(/2$/.test(sl)&&A.length>1)A=A.slice(1).concat(A.slice(0,1));if(A.length)eq[sl]=A.slice(0,5)});
O.log={ok:Object.keys(eq).length>0,why:'이 특성의 로그 자료가 아직 없어요',V:[{n:'',eq}],src:'와우로그 레이드 상위권이 칸마다 가장 많이 낀 것(%는 낀 사람 비율) · '+(WCL.at||'')+' 기준 · 자세한 건 특성 탭 「로그 분석」'}}}
return O}
function bsNm(id,en){const B=(typeof D_METH!=='undefined'&&D_METH.bis)||{},rk=B.rk&&B.rk[id],r2=typeof D_METH!=='undefined'&&D_METH.raid&&D_METH.raid.ko&&D_METH.raid.ko[id],u=SIM&&SIM.x&&SIM.x[id];
return {nm:(rk&&rk[0])||(r2&&r2[0])||(B.ko&&B.ko[id])||(u&&u[0])||en||'이름 모르는 템',ic:(rk&&rk[1])||(r2&&r2[1])||'',src:(u&&u[1])||''}}
function bsRow(c,e,tag){const it=IT.get(+e.id),HV={eq:'✓ 내가 낀 것',bag:'✓ 가방에 있어요',bank:'✓ 은행에 있어요'};
if(!it){const x=bsNm(e.id,e.en);return '<div class="lgo bsx"><span class="ic q-e" style="background-image:url('+ICO(x.ic||'inv_misc_questionmark')+')"></span>'+'<span class="m"><b>'+esc(x.nm)+'</b><small>'+esc(e.src||x.src||'앱 장비 자료에 아직 없는 템이에요')+'</small></span>'+(tag?'<em class="bst">'+tag+'</em>':'')+'</div>'}
const hv=bsHave(c,it.id),no=it.ph==='x'?'지금 포에버에선 못 얻어요':isP2(it.id)?'아직 안 열린 2페이즈 템':'';
return '<button class="lgo" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="m"><b class="q'+it.q+'">'+esc(it.nm)+'</b><small>'+esc(no||e.src||srcTxt(it,1))+'</small>'+(e.memo?'<small>'+esc(e.memo)+'</small>':'')+(hv?'<small class="up">'+HV[hv]+'</small>':'')+'</span>'+(e.pct?'<em>'+e.pct+'%</em>':tag?'<em class="bst">'+tag+'</em>':'')+'</button>'}
function bsView(c,RL){const [st,sv]=bsPick(c),O=bsSets(c,st,RL,sv);const sp=specOf(c),cn=(CINFO[c.cls]||[''])[0];
const def=st==='lv'?['app','wh']:st==='pre'?['method','sim','app']:['method','sim','log'];const src=sv&&O[sv]&&(O[sv].ok||ui.bsx===sv)?sv:(def.find(x=>O[x].ok&&!O[x].lazy)||def[0]);const S=O[src];
const kk=c.id+'/'+c.spec+'/'+st+'/'+src;if(!ui.bsv||ui.bsv.k!==kk)ui.bsv={k:kk,i:0};const V=S.ok?S.V[Math.min(ui.bsv.i,S.V.length-1)]:null;
const nOf=o=>o.lazy?'보기':o.ok?Object.keys(o.V[0].eq).length+'칸':/불러오는 중/.test(o.why||'')?'…':'없음';
let h='<div class="card ktip kmeth krp bsw"><h3>📚 비스 기준 <small class="mute">'+esc((sp?sp.name+' ':'')+cn)+'</small></h3>'
+'<div class="krtab" role="tablist">'+BSTG.map(t=>'<button class="krtb'+(t[0]===st?' on':'')+'" data-a="bsstg" data-k="'+t[0]+'" role="tab" aria-selected="'+(t[0]===st)+'"><span>'+t[2]+'</span><b>'+t[1]+'</b></button>').join('')+'</div>'
+'<div class="chips wr bsc">'+BSRC.map(([id,nm])=>'<button class="chip'+(id===src?' on':'')+(O[id].ok?'':' off')+'" data-a="bssrc" data-k="'+id+'" aria-pressed="'+(id===src)+'">'+nm+' <small>'+nOf(O[id])+'</small></button>').join('')+'</div>'
+'<p class="note bsn">'+{lv:'레벨업 중엔 장비가 금방 바뀌어요. 앱 추천만 따라가도 충분하고, 와우헤드 공략이 짚은 템도 볼 수 있어요.',pre:'60레벨이 되면 레이드 가기 전에 던전·퀘스트·제작으로 맞추는 한 벌(프리비스)이에요. 기준마다 고른 것이 조금씩 달라요.',raid:'레이드에서 얻는 템까지 넣은 한 벌이에요. 새 레이드라 기준마다 자료가 아직 덜 찬 곳이 있어요.'}[st]+' <span class="mute">보기만 하는 칸이라 내 점수·추천은 안 바뀌어요.</span></p>';
const foot=o=>'<p class="mute src">'+esc(o.src||'')+(o.u?(o.src?' · ':'')+mLink(o.u,(o.ul||'원문')+' ↗'):'')+'</p>';
if(!V)return h+'<div class="empty-st bse"><b>'+esc(BSRC.find(x=>x[0]===src)[1])+' · '+esc(BSTG.find(x=>x[0]===st)[1])+'</b><br><small>'+esc(S.why||'자료가 없어요')+'</small>'+(S.u?'<br>'+mLink(S.u,(S.ul||'원문')+' ↗'):'')+'</div></div>';
const ALL=LGL.concat(LGR,['ranged']).filter(sl=>V.eq[sl]);const top=sl=>V.eq[sl]&&V.eq[sl][0];const hvN=ALL.filter(sl=>IT.get(+top(sl).id)&&bsHave(c,top(sl).id)).length;
const sel=ui.bssl&&V.eq[ui.bssl]?ui.bssl:(ALL.find(sl=>IT.get(+top(sl).id)&&!bsHave(c,top(sl).id))||ALL[0]);
const cell=sl=>{const e=top(sl);if(!e)return '<span class="lgd none"><span class="ic empty">–</span><small>'+LGKO[sl]+'</small></span>';const it=IT.get(+e.id),x=it?null:bsNm(e.id,e.en),hv=it&&bsHave(c,it.id);
return '<button class="lgd'+(sel===sl?' on':'')+(hv?' st-same':'')+'" data-a="bsslot" data-k="'+sl+'" aria-pressed="'+(sel===sl)+'" aria-label="'+LGKO[sl]+' '+esc(it?it.nm:x.nm)+(hv?' · 가지고 있어요':'')+'">'+(it?itIcon(it):'<span class="ic q-e" style="background-image:url('+ICO(x.ic||'inv_misc_questionmark')+')"></span>')+(hv?'<i class="ck"></i>':'')+'<small>'+LGKO[sl]+'</small></button>'};
const snm=BSRC.find(x=>x[0]===src)[1];const me=eqIt(c,sel);
const oth=BSRC.filter(([id])=>id!==src&&O[id].ok&&!O[id].lazy).map(([id,nm])=>{const o=O[id],v=o.V[id===src?ui.bsv.i:0],e=v.eq[sel]&&v.eq[sel][0];return e?[nm,e]:null}).filter(Boolean);
const wish=S.wishF?S.wishF(V):S.wish;let wb='';if(wish){const ids=[...new Set(Object.values(V.eq).flat().map(e=>+e.id))] .filter(id=>IT.get(id)&&IT.get(id).ph!=='x'&&!bsHave(c,id)&&!nowBetter(c,IT.get(id),null,1));const allW=ids.length&&ids.every(id=>isWish(c,id));if(ids.length)wb='<button class="btn sm'+(allW?' ghost':'')+' full" data-a="'+wish[0]+'" data-k="'+esc(wish[1])+'">'+(allW?'찜한 '+ids.length+'개 빼기':'⭐ 안 가진 '+ids.length+'개 전부 찜하기')+'</button><p class="note">찜하면 로드맵 「부위별 목표 템」에 들어가요</p>'}
h+=(S.V.length>1?'<div class="chips wr bsvr">'+S.V.map((v,i)=>'<button class="chip'+(v===V?' on':'')+'" data-a="bsvar" data-k="'+i+'" aria-pressed="'+(v===V)+'">'+esc(v.n)+'</button>').join('')+'</div>':'')
+'<div class="lgc bsd"><div class="lghd"><b class="bsh">'+esc(snm)+' 한 벌'+(V.n?' <small>'+esc(V.n)+'</small>':'')+'</b><span class="lgpill'+(hvN<ALL.length?' go':'')+'">'+(hvN===ALL.length?'다 가졌어요':ALL.length+'칸 중 '+hvN+'칸 가짐')+'</span></div>'
+'<div class="lgdoll"><div class="cl">'+LGL.map(cell).join('')+'</div><div class="md"><h4>'+LGKO[sel]+'</h4><small class="tt">'+esc(snm)+' 기준</small>'+V.eq[sel].slice(0,5).map(e=>bsRow(c,e)).join('')
+(oth.length?'<small class="tt bso">다른 기준은</small>'+oth.map(([nm,e])=>bsRow(c,e,+e.id===+top(sel).id?nm+' · 같아요':nm)).join(''):'')
+'<div class="mine"><small>내가 낀 것</small>'+(me?'<button class="lgo" data-a="info" data-k="'+me.id+'">'+itIcon(me)+'<span class="m"><b class="q'+me.q+'">'+esc(me.nm)+'</b><small>'+esc(srcTxt(me,1))+'</small></span></button>':'<p class="note">비어 있어요</p>')+'</div>'
+'</div><div class="cl">'+LGR.map(cell).join('')+'</div>'+(V.eq.ranged?'<div class="bt">'+cell('ranged')+'</div>':'')+'</div></div>'
+wb+foot(S);
return h+'</div>'}

const RP_ARM=['천','가죽','사슬','판금'];
const RP_SLOT8=['머리','어깨','가슴','손목','손','허리','다리','발'];

const T1PH={he:'🪖',ch:'🥋',sh:'🦺',ha:'🧤',le:'👖',fe:'🥾'};
function t1Var(cls,sp){const V=(typeof D_T1!=='undefined'&&D_T1[cls])||[];return V.find(v=>v[0].includes(sp))||V.find(v=>v[0].includes('*'))||V[0]||null}
function t1SetOf(v){if(!v)return null;for(const [r] of v[2]){const o=r&&setOfIt(IT.get(r));if(o)return o}return null}


function mT1(c){const T=typeof D_METH!=='undefined'&&D_METH.t1;if(!T||!T.sets)return null;const g=Object.keys(T.sets).find(k=>(T.sets[k][1]||[]).includes(c.cls))||'';const S=(T.spec||{})[c.cls];const st=S?(S[c.spec]||S['*']||Object.values(S)[0]):null;return {T,g,gn:g?T.sets[g][0]:'',st}}
const T1S=['○ 아직','🎟 증표 있음','📜 퀘스트 중','✓ 받았어요'];
const CL_ARMOR={mage:'천',priest:'천',warlock:'천',rogue:'가죽',druid:'가죽',hunter:'사슬',shaman:'사슬',warrior:'판금',paladin:'판금'};
function qNo(q,Q){const S=(Q||[]).filter(x=>x&&x.n===q.n);return q.n+(S.length>1?' ('+(S.indexOf(q)+1)+'/'+S.length+')':'')}
function mQp(c,ids){if(!QDB)return null;const Q=(ids||[]).map(i=>QDB.get(i)).filter(Boolean);if(!Q.length)return null;const nd=Q.filter(q=>!mqDone(c,q));return [Q.length-nd.length,Q.length,nd[0]||null,nd[0]?qNo(nd[0],Q):'']}











addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('mfold')){ui.mfo=ui.mfo||{};ui.mfo[t.dataset.k]=t.open;
if(t.open&&(t.classList.contains('mbx')&&!t.querySelector('.mbb')||t.dataset.k==='mbraid'&&!t.querySelector('.mbx,.note')))rerender(true)}},true);


const BIMG={};{const nz=x=>String(x||'').replace(/[\s:·,'"!.\-]/g,'').replace(/의/g,'');D_BOSS.split('\n').filter(Boolean).forEach(l=>{const [dn,bn,u]=l.split('|');(BIMG[nz(dn)]=BIMG[nz(dn)]||[]).push({n:nz(bn),u})});
window.bossImg=(d,boss,i)=>{const on=d.old||d.ko;const L=BIMG[nz(d.ko)]||BIMG[nz(on)]||BIMG[nz(on.split(':')[0])]||[];const f=L.find(x=>x.n&&(x.n===nz(boss)||x.n.includes(nz(boss))||nz(boss).includes(x.n)));return f?f.u:(L.length===d.bosses.length&&!on.includes(':')&&L[i]?L[i].u:'')}}


const WYID={'deadmines':1581,'hall-of-thanes':16919,'ragefire-chasm':2437,'ruins-of-lordaeron':16611,'wailing-caverns':718,'shadowfang-keep':209,'stockade':717,'blackfathom-deeps':719,'whelgar-excavation':16732,'drowned-city':16550,'kroldok-stronghold':16842,'alcaz-prison':16620,'blackmaw-hold':16554,'shapers-terrace':16667,'gnomeregan':721,'sm-graveyard':90018,'sm-armory':90163,'sm-cathedral':90164,'sm-library':90165,'city-of-dalaran':16544,'razorfen-kraul':491,'razorfen-downs':722,'uldaman':1337,'maraudon':2100,'dire-maul-east':90034,'dire-maul-west':90036,'dire-maul-north':90038,'zul-farrak':1176,'stratholme-live':90040,'stratholme-dead':90274,'temple-of-atal-hakkar':1417,'blackrock-depths':1584,'scholomance':2057,'lower-blackrock-spire':90032,'upper-blackrock-spire':90044};
let WY=null,WY_LOAD=false;
function wyLoad(force){if(WY||WY_LOAD||!D_VER.wy||D_VER.wy==='0'||!dTry('wy',force))return;WY_LOAD=true;dGet('data/wythic/dungeons.json?v='+D_VER.wy,'json').then(j=>{WY={};((j&&j.dungeons)||[]).forEach(x=>WY[x.id]=x);delete DERR.wy;if(ui.tab==='dungeon')dRedraw()}).catch(()=>{WY_LOAD=false;DERR.wy=Date.now()})}
const wnz=x=>String(x||'').replace(/[\s:·,'"!.\-]/g,'').replace(/의/g,'');

const AB={};{let cu=null,bo=null;(typeof D_AB==='string'?D_AB:'').split('\n').forEach(l=>{if(l[0]==='@'){cu=AB[l.slice(1)]={};return}if(l[0]==='#'){bo=cu[l.slice(1)]=[];return}const f=l.split('|');if(f.length<5||!bo)return;const [t,k]=f[0].split(':');bo.push({t,k:k||'',n:f[1],e:f[2],w:f[3].split(','),x:f[4]})})}
const ABK={dz:'위험',int:'끊기',dis:'해제',av:'피하기',add:'쫄',tk:'탱커',hl:'치유',info:'참고'};
const ABDK={magic:'마법',curse:'저주',poison:'독',disease:'질병',purge:'정화'};
const DISP={magic:['priest','paladin'],curse:['mage','druid'],poison:['druid','paladin','shaman'],disease:['priest','paladin','shaman'],purge:['shaman','priest']};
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

const abIc=(a,cl)=>'<span class="ic'+(cl?' '+cl:'')+'" style="background-image:url('+ICO(abIco(a))+')"></span>';
function abOf(d,st){const A=AB[d.slug];if(!A)return null;return A[st.en]||A[st.nm]||null}
const CAN={magic:[['priest','마법 무효화'],['paladin','정화']],curse:[['mage','하급 저주 해제'],['druid','저주 해제']],poison:[['druid','해독'],['paladin','정화'],['shaman','해독']],disease:[['priest','질병 치료'],['paladin','정화'],['shaman','질병 치료']],
purge:[['shaman','정화'],['priest','마법 무효화']],tranq:[['hunter','평정의 사격']],int:[['warrior','자루 공격'],['rogue','발차기'],['shaman','대지 충격'],['mage','마법 차단'],['paladin','심판의 망치'],['druid','강타(곰)'],['warlock','마법 잠금(지옥사냥개)']],
fear:[['shaman','진동의 토템'],['warrior','광전사의 격노'],['priest','공포의 수호물']],root:[['paladin','자유의 축복'],['druid','변신으로 풀기']]};

const _ABLV={};






const NOTHUMB=new Set([10997]);
const npcThumb=id=>id&&id<200000&&!NOTHUMB.has(id)?'https://wow.zamimg.com/modelviewer/classic/webthumbs/npc/'+(id&255)+'/'+id+'.webp':'';
let DGG=null,DGG_LOAD=false,DGG_ERR=0;
function dggLoad(force){wyLoad();if(DGG_LOAD||(DGG_ERR&&!force))return;DGG_LOAD=true;DGG_ERR=0;DGG_FLY=1;const gj=dGet('data/forg/dungeon-guide.json?v='+D_VER.dgg,'json').then(j=>{delete DERR.dgg;return j});
const m3=PV?dGet('data/guides/dungeon-maps3d.json?v='+(D_VER.m3||''),'json').then(j=>{delete DERR.m3;return j},()=>{DERR.m3=Date.now();return {}}):Promise.resolve({});
const rp=PV?fetch('data/guides/dungeon-replays.json?v='+(D_VER.rp||'')).then(r=>r.ok?r.json():{}).catch(()=>({})):Promise.resolve({});
fdtLoad();
Promise.all([gj,m3]).then(([j,m])=>{DGG_FLY=0;DGG=j||{};m3Merge(m);if(ui.tab==='dungeon')dRedraw();
rp.then(r=>{RPJ=r; if(rpAttach()&&ui.tab==='dungeon'){const t=document.activeElement;if(dpmOn()&&t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))ui._rpLate=1;else dRedraw()}})}).catch(()=>{DGG_FLY=0;if(!DGG)DGG={};DGG_LOAD=false;DGG_ERR=1;DERR.dgg=Date.now();if(ui.tab==='dungeon')rerender(true)})}
let RPJ=null,M3_LD=0,DGG_FLY=0;
function m3Merge(m){Object.keys(m||{}).forEach(k=>{if(k!=='_'&&DGG[k]&&m[k]&&m[k].floors)DGG[k].f3=m[k].floors})}
function rpAttach(){let n=0;const r=RPJ;Object.keys(r||{}).forEach(k=>{if(DGG[k]&&DGG[k].rp)return;const R=r[k];const F=DGG[k]&&DGG[k].f3&&R&&R.tr&&R.pulls&&DGG[k].f3[R.fl];
if(F&&(!R.s||R.s===dgSig(DGG[k].f3))&&F.mob&&(R.mp||[]).every(x=>(x.k||[]).every(i=>i>=0&&i<F.mob.p.length))){DGG[k].rp=R;n++}});return n}

function dRetry(force){ if(DGG_ERR&&DERR.dgg&&!DGG_LOAD&&!DGG_FLY&&dTry('dgg',force)){DERR.dgg=Date.now();dggLoad(true)}else if(DERR.m3&&!DGG_ERR)m3Load(force)
if(DERR.qd)qdLoad(force);if(DERR.drop)drpLoad(force);if(DERR.sim)simLoad(force);if(DERR.rw)rwLoad(force);if(DERR.qdb)qdbLoad(force);if(DERR.wld)wldLoad(force);if(DERR.wy)wyLoad(force);if(DERR.bag)bagDbLoad(force);if(DERR.fdt)fdtLoad(force)}
addEventListener('online',()=>{if(DGG_ERR)dggLoad(true);dRetry(true);
let nb=0;for(const k in NAVC)if(NAVC[k]&&NAVC[k].bad){delete NAVC[k];nb++}for(const k in RG)if(RG[k]&&RG[k].bad){delete RG[k];nb++}if(nb&&me()&&!ui.onb)dRedraw()});
const TAGKO={interrupt:'끊기','dispel-magic':'마법 해제','dispel-curse':'저주 해제','dispel-poison':'독 해제','dispel-disease':'질병 치료','no-dispel':'해제 안 됨',avoid:'피하기',spread:'흩어지기',away:'떨어져 서기',wall:'벽 등지기',front:'정면 공격'};
const RIP={tk:'M12 2.5 19.5 5.2V11c0 5-3.2 8.6-7.5 10.3C7.7 19.6 4.5 16 4.5 11V5.2Z',dp:'M18.6 3H21v2.4L11.2 15.2 8.8 12.8ZM5.4 12.6l6 6-1.3 1.3-1.6-1.6-3 3-1.8-1.8 3-3-1.6-1.6Z',hl:'M9.6 3.5h4.8v6.1h6.1v4.8h-6.1v6.1H9.6v-6.1H3.5V9.6h6.1Z',al:'M12 4.5c4.6 0 8 4.4 9 7.5-1 3.1-4.4 7.5-9 7.5S4 15.1 3 12c1-3.1 4.4-7.5 9-7.5Zm0 3.6a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Z'};
const RNM={tk:'탱커',dp:'딜러',hl:'힐러',al:'모두'};
const QMK={g:'<img class="qmk" src="img/qget.png" alt="받기">',r:'<img class="qmk" src="img/qturn.png" alt="반납">'};
const ricon=(r,cl)=>r==='al'?'<img class="ri rimg'+(cl?' '+cl:'')+'" src="img/eye.png" alt="모두" title="모두">':'<img class="ri rimg'+(cl?' '+cl:'')+'" src="img/role-'+r+'.png" alt="'+RNM[r]+'" title="'+RNM[r]+'">';

function roleSplit(texts,sp){
const R={tk:[],dp:[],hl:[],al:[],loc:[],how:[]};const S=[];
const HOW=/(?:쓰|사용하|걸|누르|가져가|넣|켜|부르|올리|가져오|모으|부수|열|건드리|잡으|처치하)면[^.]*?(?:나옵|나와|나타|등장|순간이동|열립|열려|불러|깨어|내려|올라)|만나려면|불러내야|소환해야|있어야 (?:나|등장|만날)|해야 (?:나|등장|만날)|이벤트|숨은 (?:우두머리|보스)|희귀 우두머리|가끔 나(?:타|오)|만드는 법|준비 칸/;
const nrm=x=>x.replace(/\([^)]*\)/g,'').replace(/[\s.·,!?「」'"—–-]/g,'').replace(/(?:습니다|니다|어요|아요|해요|예요|이에요|요|다)$/,'');
const bg=x=>{const b=new Set();for(let i=0;i<x.length-1;i++)b.add(x.slice(i,i+2));return b};
const sim=(a,b)=>{if(!a.length||!b.length)return 0;if(a.includes(b)||b.includes(a))return 1;const A=bg(a),B=bg(b);let n=0;A.forEach(x=>{if(B.has(x))n++});return n/Math.min(A.size,B.size)};
const lcs=(a,b)=>{let m=0;for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){let k=0;while(a[i+k]&&a[i+k]===b[j+k])k++;if(k>m)m=k}return m};
const ally=x=>{if(!/호드/.test(x))return x;if(!/얼라이언스/.test(x))return '';return x.replace(/호드 [^·,()]+ · /,'').replace(/,\s*호드는 '[^']*'/,'').replace(/\(\s*·\s*/,'(')};
const SUBJ=/(?:탱커|치유사|힐러|원거리(?: 딜러)?(?:와 (?:힐러|치유사))?|근접(?: 딜러)?|딜러)(?:는|은|가|도) /;
const endGo=c=>c.replace(/([가-힣])고$/,(m,ch)=>{const code=ch.charCodeAt(0)-0xAC00;return code>=0&&code%28!==0&&code%28!==8?ch+'으세요.':ch+'세요.'});
const NS=[];const push=x=>{const k=nrm(x);if(k.length<4)return;const j=NS.findIndex(y=>sim(y,k)>=.72);if(j<0){NS.push(k);S.push(x)}else if(/[A-Za-z]{3}/.test(S[j])&&!/[A-Za-z]{3}/.test(x))S[j]=x};
for(const t of texts){let prev=null;const parts=[];
for(const s of cutAt(cutAt(t,/([.!?])\s+/g).join('\u0001'),/(니다|어요|아요|세요|해요|워요|져요|돼요|에요|예요)\s+(?=[가-힣「'"])/g)){let x=ally(s.trim().replace(/^[—–-]\s*/,''));if(!x)continue;
if(/^(?:그 뒤로|그 뒤|그동안|그때|그러면|이때|이후|그러니)/.test(x)&&parts.length){parts[parts.length-1]+=' '+x;continue}parts.push(x)}
for(const x of parts){const cl=cutAt(x,/([가-힣]고),\s+/g);
if(cl.length>1&&cl.slice(0,-1).every(c=>SUBJ.test(c)&&!/있고$|(?:가|이) [^ ]+ (?:걸|주|하|쓰)고$/.test(c))&&cl.every(c=>c.length>=12)){cl.forEach((c,i)=>push(i<cl.length-1?endGo(c):c))}else push(x)}}
for(const t of S){if(HOW.test(t)&&!/^(?:잡으면|잡은 뒤|처치하면)/.test(t)){R.how.push(t);continue}let hit=0;const add=k=>{if(!R[k].includes(t))R[k].push(t);hit=1};
const it=/끊(?:으세요|으면|어 ?주|습니다|고 |기|으며 ?(?:네|잡))|반드시 끊|꼭 끊/.test(t)&&!/(?:가|이) [^ ]*(?:시전을|주문을) 끊/.test(t);
const healDo=/치유(?:를|는)? ?(?:몰아|넉넉|더 주|하지 마)|탱커 치유|탱커를 챙기|마나를 (?:채|아껴)|치유 마나|힐을 더/.test(t);
const sub=t.match(new RegExp(SUBJ.source,'g'))||[];
if(sub.length||healDo){
for(const m of sub){if(/^탱커/.test(m)&&!/탱커가 (?:받는|잠들|기절)/.test(t))add('tk');if(/^(?:치유사|힐러)/.test(m)||/(?:와|과) (?:힐러|치유사)/.test(m))add('hl');if(/^원거리/.test(m)){add('dp');if(!/원거리 딜러/.test(m)||/힐러|치유사/.test(m))add('hl')}if(/^(?:근접|딜러)/.test(m))add('dp')}
if(healDo)add('hl');if(it)add('dp')}
else{
if(/탱커|탱이|어그로|위협 수준|위협을|도발|정면|등지|벽을|벽 쪽|밀쳐|날려버리|방어도를 깎|방어구 가르기|생존기|방향을|돌려 세|회전베기|앞쪽(?:에|을|으로)|앞을 (?:치|베)|끌어|끌고 |데려오/.test(t))add('tk');
if(it||/딜을|근접 공격을 하지|쫄|먼저 잡|부터 잡|부터 정리|점사|광역기로|광역으로|빨리 잡|먼저 마무리|몰아 |부수세요|부숴|근접 공격하는|먼저 처리|부터 처리|부터 치우|바로 정리|정리하세요|나오는 대로 잡|바로 잡/.test(t))add('dp');
if((/해제(?!될)/.test(t.replace(/무장 해제/g,''))||/해독|정화|저주|질병|(?:^|[^가-힣])독(?:을| 피해| 공격|이 )|지속 피해|광역 피해|크게 (?:쳐|아파)|아픕|치유 효과를|출혈/.test(t))&&!(/치유|회복/.test(t)&&it&&!/해제/.test(t)))add('hl')}
if(!hit){if(/(?:[^수] 있|서 있|돌아다닙|만납)(?:습니다|어요)\.?$|에 있어요|곳에 있습니다/.test(t)&&!/수 있/.test(t)&&t.length<60)R.loc.push(t);else add('al')}}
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
const act=t=>/세요|마세요|주세요|조심|↳/.test(t)?0:1;
for(const r of ['tk','dp','hl','al','how']){R[r]=R[r].map((t,i)=>({t:t.replace(/\s*\((?=[A-Za-z]|\d+% [A-Za-z])[^)]*\)/g,''),i})).sort((a,b)=>act(a.t)-act(b.t)||a.i-b.i).map(x=>x.t)}
return R}
const RNONE={tk:'공략에 따로 적힌 건 없어요. 보스를 잡고 파티 반대쪽으로 돌려 세우면 돼요.',dp:'공략에 따로 적힌 건 없어요. 탱커가 자리 잡은 뒤 보스에 집중하세요.',hl:'공략에 해제할 것이 따로 없어요. 탱커 체력 위주로 치유하세요.'};



function stepFlags(st,fb){if(!/우두머리|희귀/.test(st.type||''))return [];const t=[st.note,st.tip,fb&&fb.tac,...(fb&&fb.sp||[]).map(x=>x[0]+' '+x[1]+' '+(x[2]||''))].join(' ');const F=[];
if(roleSplit([fb&&fb.tac,st.note],[]).how.length)F.push(['how','🔑','만나는 법 있음']);
if(/끊(?:으세요|으면|어 ?주|습니다|기|고 )|반드시 끊|꼭 끊|interrupt/.test(t))F.push(['it','⚡','끊기']);
if(/해제(?!될)/.test(t.replace(/무장 해제/g,''))||/해독|dispel|(?:^|[^가-힣])독 |저주|질병/.test(t))F.push(['hl','💚','해제']);
if(/탱커|기절|정면|어그로|방어도|무장 해제/.test(t))F.push(['tk','🛡️','탱커 주의']);
if(/쫄|불러(?! 일으)|소환(?!사)|합류|호위병/.test(t)&&!/퀘스트로 불러/.test(t))F.push(['ad','👥','쫄 나옴']);
if(/피하|바닥 ?(?:불|의 불|에 남|웅덩이|장판)|흩어(?:져|지)|떨어져 서|avoid|spread/.test(t))F.push(['mv','🏃','피하기']);
return F}



const DDQ='pcurel',DDP={'연금술':'alch','대장기술':'bs','마법부여':'ench','기계공학':'eng','가죽세공':'lw','재봉술':'tail','요리':'cook','응급치료':'fa','채광':'mine','약초채집':'herb','무두질':'skin','낚시':'fish'};
const DDK={b:'👹',r:'⭐',n:'🗡️',o:'📦',a:'🗡️'};
const nkt=n=>typeof D_NKT!=='undefined'&&D_NKT[n]||n;

const ddLn=(lb,h)=>h?'<span class="ddln"><i>'+lb+'</i><span class="dds">'+h+'</span></span>':'';





const MTY={1:'짐승',2:'용족',3:'악마',4:'정령',5:'거인',6:'언데드',7:'인간형',9:'기계',10:'토템'};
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
let DGX=null;
const dpmOn=()=>!!(ui.dpm&&DGX&&DGX.pl);
const DPS={1:{w:3,g:28,d:14,t:'안전'},2:{w:5,g:42,d:20,t:'보통'},3:{w:8,g:65,d:30,t:'많이'}};
const mRkW=r=>r===4||r===2?1.5:r>=1?1:.4;


function dgSig(fl){return fl.map(f=>f.mob?f.mob.p.length:0).join('.')}

function dpKeyOk(fl,k){const q=String(k).split(':');if(q[0]==='b'){const f=fl[+q[1]];return q.length===3&&!!f&&parseInt(q[2])>0}const [fi,i,j]=q.map(Number);const f=fl[fi];const m=f&&f.mob&&f.mob.p[i];if(!m||q.length>3)return false;return q.length<3||(j>=0&&j<((m[9]&&m[9].length)||1))}
function dpMigrate(P,fl){const S=String(P.s||'').split('.'),N=dgSig(fl).split('.');const same=fi=>S[fi]!=null&&S[fi]===N[fi];
const ok=k=>{const q=String(k).split(':');return (q[0]==='b'||same(+q[0]))&&dpKeyOk(fl,k)};let lost=0;const lostF=new Set(),lostP=new Set();
const Q=Object.assign({},P,{s:N.join('.'),p:P.p.map(ks=>Array.isArray(ks)?ks.filter(k=>{if(ok(k))return true;lost++;const q=String(k).split(':');lostF.add(+q[0]);lostP.add(q[0]+':'+q[1]);return false}):[])});
if(P.x){Q.x=P.x.filter(ok);if(!Q.x.length)delete Q.x}
if(P.mk){Q.mk={};for(const k in P.mk){const q=k.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))Q.mk[k]=P.mk[k];else lostF.add(+(q[0]==='b'?q[1]:q[0]))}if(!Object.keys(Q.mk).length)delete Q.mk}
if(P.o){Q.o=P.o.filter(o=>o&&fl[o.f]);if(!Q.o.length)delete Q.o}
const lostMk=Object.keys(P.mk||{}).length-Object.keys(Q.mk||{}).length+(P.x||[]).length-(Q.x||[]).length+(P.o||[]).length-(Q.o||[]).length;
Q.stale={s:P.s,lost:lost+lostMk,np:lostP.size,mk:lostMk,fl:[...lostF].filter(x=>x>=0).sort((a,b)=>a-b)};return Q}
function dpKeep(c,slug,fl){const R=c&&c.dgp&&c.dgp[slug];if(!R||!Array.isArray(R.p)||R.s===dgSig(fl))return; if(!dpMigrate(R,fl).stale.lost)return;const js=JSON.stringify(R);c.dgpOld=c.dgpOld||{};const L=c.dgpOld[slug]=c.dgpOld[slug]||[];
if(L.some(x=>JSON.stringify(x.p)===js))return;const Rt=dpRoutes(c,slug);L.unshift({s:R.s,n:((Rt.L[Rt.i]||{}).n)||'내 루트',t:Date.now(),p:JSON.parse(js)});L.length=Math.min(L.length,5)}
function dgPlan(c,slug,fl){const sig=dgSig(fl);const P0=c&&c.dgp&&c.dgp[slug];const P=P0&&P0.s!==sig&&Array.isArray(P0.p)?dpMigrate(P0,fl):P0;if(P&&P.s===sig&&Array.isArray(P.p)){
const nw=ui.dpm&&ui.dpNew===slug?(ui.dpkI||0):-1;const ok=k=>dpKeyOk(fl,k);const Q=Object.assign({},P,{p:P.p.map(x=>Array.isArray(x)?x.filter(ok):[]).filter((x,j)=>x.length||j===nw)});
if(P.x){Q.x=P.x.filter(ok);if(!Q.x.length)delete Q.x}if(P.mk){const M={};for(const k in P.mk){const q=k.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))M[k]=P.mk[k]}Q.mk=M}return Q}
return {s:sig,p:[],k:0,lv:2,empty:1}}
function dgPlanEdit(fn){if(!DGX||!DGX.pl)return;const c=DGX.c;dpUndoPush();const P=JSON.parse(JSON.stringify(dgPlan(c,DGX.slug,DGX.fl)));delete P.auto; delete P.empty;delete P.stale;delete P.rest;P.k=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1)); const mkIn=Q=>{const I=planIdx(Q),X=new Set(Q.x||[]);return x=>!X.has(x)&&(I[x]!=null||I[mkPk(x)]!=null)};const mk0=P.mk?(()=>{const f=mkIn(P);return new Set(Object.keys(P.mk).filter(f))})():null;fn(P);
P.p.forEach(ks=>{for(let a=ks.length-1;a>=0;a--)if(!dpKeyOk(DGX.fl,ks[a]))ks.splice(a,1)});if(P.mk)Object.keys(P.mk).forEach(k=>{const q=k.split(':');if(!dpKeyOk(DGX.fl,q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):k))delete P.mk[k]});
{const I0=planIdx(P);const X0=new Set(P.x||[]);P.p.forEach(ks=>{for(let a=ks.length-1;a>=0;a--){const q=ks[a].split(':');if(q.length!==2||q[0]==='b')continue;const f=DGX.fl[+q[0]];const m=f&&f.mob&&f.mob.p[+q[1]];if(!m)continue;const n=(m[9]&&m[9].length)||1;let left=0;for(let j=0;j<n;j++){const mk=ks[a]+':'+j;if(I0[mk]==null&&!X0.has(mk))left++}if(!left)ks.splice(a,1)}})}
if(P.x){const I0=planIdx(P);P.x=P.x.filter(k=>I0[k]==null&&I0[mkPack(k)]!=null);if(!P.x.length)delete P.x}if(mk0&&mk0.size&&P.mk){const f=mkIn(P);mk0.forEach(x=>{if(P.mk[x]!=null&&!f(x))delete P.mk[x]})}if(P.mk&&!Object.keys(P.mk).length)delete P.mk;
if(P.mk){const I=planIdx(P);const X=new Set(P.x||[]);const at=x=>{if(X.has(x))return null;let k2=x,j=I[x];if(j==null){k2=mkPk(x);j=I[k2]}return j==null?null:[j,P.p[j].indexOf(k2)]};const seen={};
Object.keys(P.mk).map(x=>[x,at(x)]).filter(r=>r[1]).sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1]||a[0].localeCompare(b[0],undefined,{numeric:true})).forEach(([x,[j]])=>{const g=j+':'+P.mk[x];if(seen[g])delete P.mk[x];else seen[g]=1})}
const keep=[];let nk=P.k;P.p.forEach((x,j)=>{if(x.length||j===P.k)keep.push(x);else if(j<P.k)nk--});P.p=keep;if(!P.p.length)P.p=[[]];P.k=Math.max(0,Math.min(nk,P.p.length-1));ui.dpkI=P.k;ui.dpNew=P.p[P.k].length?null:DGX.slug;delete P.k;
dpKeep(c,DGX.slug,DGX.fl);c.dgp=c.dgp||{};c.dgp[DGX.slug]=P;save()}
function dpFloor(){if(!DGX||!DGX.pl)return;const P=dgPlan(DGX.c,DGX.slug,DGX.fl);ui.dpkI=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1));const L=planMs(P,ui.dpkI);if(L.length){if(!L.some(x=>x[3]===(ui.dfloor||0)))ui.dfloor=L[0][3]}else{ const B=(P.p[ui.dpkI]||[]).map(k=>k.split(':')).filter(a=>a[0]==='b'&&DGX.fl[+a[1]]);if(B.length&&!B.some(a=>+a[1]===(ui.dfloor||0)))ui.dfloor=+B[0][1]}}
function planIdx(P){const I={};P.p.forEach((ks,j)=>ks.forEach(k=>{I[k]=j}));return I}
function planNo(fi,i){if(!DGX||!DGX.P)return 0;let j=DGX.I[fi+':'+i];if(j==null&&DGX.IP)j=DGX.IP[fi+':'+i];return j==null?0:j+1}
function dpPackTo(P,k,j){P.p.forEach(x=>{for(let i=x.length-1;i>=0;i--)if(x[i]===k||x[i].startsWith(k+':'))x.splice(i,1)});if(P.x){P.x=P.x.filter(y=>!y.startsWith(k+':'));if(!P.x.length)delete P.x}if(j>=0){(P.p[j]=P.p[j]||[]).push(k)}}
function dpMobTo(P,mk,j){const pk=mkPack(mk);P.p.forEach(x=>{const i=x.indexOf(mk);if(i>=0)x.splice(i,1)});P.x=(P.x||[]).filter(y=>y!==mk);const pj=P.p.findIndex(x=>x.includes(pk));
if(j<0){if(pj>=0)P.x.push(mk)}else if(pj!==j){(P.p[j]=P.p[j]||[]).push(mk);}if(!P.x.length)delete P.x}

const RTN=['','별','동그라미','다이아몬드','세모','달','네모','가위표','해골'];
const RTC=['','#ffd200','#ff8c1a','#c35bff','#3fd13f','#cfd8e0','#2f8fff','#ff3b3b','#f4f4f4'];
const RTP=['','M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8Z','M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z','M12 2.5 19.5 12 12 21.5 4.5 12Z','M12 3.5 21 20H3Z','M14.5 3.2a9 9 0 1 0 6.3 13.6A7.5 7.5 0 1 1 14.5 3.2Z','M4.5 4.5h15v15h-15Z','M6.3 3.8 12 9.5l5.7-5.7 2.5 2.5L14.5 12l5.7 5.7-2.5 2.5L12 14.5l-5.7 5.7-2.5-2.5L9.5 12 3.8 6.3Z','M12 3c4.4 0 8 3.2 8 7.2 0 2.5-1.4 4.2-3 5.2V19h-2.2v-2h-1.6v2h-2.4v-2H9.2v2H7v-3.6c-1.6-1-3-2.7-3-5.2C4 6.2 7.6 3 12 3Zm-3 6.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm6 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z'];
const rtIco=n=>n>=1&&n<=8?'<svg viewBox="0 0 24 24" aria-label="'+RTN[n]+'"><path d="'+RTP[n]+'" style="fill:'+RTC[n]+'"/></svg>':'';
function planNoP(fi,i,j){if(!DGX||!DGX.P)return 0;const mk=fi+':'+i+':'+j;let v=DGX.I[mk];if(v!=null)return v+1;if(DGX.X&&DGX.X.has(mk))return 0;v=DGX.I[fi+':'+i];return v==null?0:v+1}
function planIdxP(I){const o={};Object.keys(I).forEach(k=>{const a=k.split(':');if(a.length===3&&a[0]!=='b'){const pk=a[0]+':'+a[1];if(o[pk]==null||I[k]<o[pk])o[pk]=I[k]}});return o}
function dgxSet(P){DGX.P=P;DGX.I=planIdx(P);DGX.IP=planIdxP(DGX.I);DGX.X=new Set(P.x||[])}
function mSub(m,js){const T=[],tm={};const q=js.map(j=>{const p=m[9][j];const x=m[7][p[2]]||m[7][0]||['?',1,0,m[5],m[6],0];let ni=tm[p[2]];if(ni==null){ni=tm[p[2]]=T.length;T.push([x[0],0,x[2],x[3],x[4],x[5]])}T[ni][1]++;return [p[0],p[1],ni]});
const s=m.slice();s[0]=q.reduce((a,p)=>a+p[0],0)/q.length;s[1]=q.reduce((a,p)=>a+p[1],0)/q.length;s[2]=q.length;s[4]=T.reduce((a,x)=>a+(x[2]>=1&&x[2]!==4?x[1]:0),0);s[7]=T;s[9]=q;s._sub=1;return s}
const mkPack=k=>k.split(':').slice(0,2).join(':');
function mkPk(k){return k.slice(0,2)==='b:'?k.split(':').slice(0,3).join(':'):mkPack(k)}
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
const NAVC={},SEGC={};
function navLoad(f){const n=f.nav;if(!n)return null;if(NAVC[n.img])return NAVC[n.img]&&NAVC[n.img].ok?NAVC[n.img]:null;NAVC[n.img]={};const im=new Image();
im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=n.gw;cv.height=n.gh;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,n.gw,n.gh).data;
const N=n.gw*n.gh,R=new Uint8Array(N),G=new Uint8Array(N),A=new Uint8Array(N);for(let i=0;i<N;i++){R[i]=d[i*4];G[i]=d[i*4+1];A[i]=d[i*4+3]}
NAVC[n.img]={ok:1,R,G,A,n};if((ui.dpm||ui.drp)&&ui.tab==='dungeon')rrMap(!!ui.dpm) }catch(e){NAVC[n.img]={bad:1}}};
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
if(g[t]<=45*P.length*.5){let pts=P.map(i=>[(i%W+.5)*n.kx,(((i/W)|0)+.5)*n.ky]);pts=rdpPts(pts,.3); let st=0;for(let i=1;i<P.length;i++)st+=(P[i]%W!==P[i-1]%W&&((P[i]/W)|0)!==((P[i-1]/W)|0))?Math.SQRT2:1;r={pts,yd:st*n.cy}}}
SEGC[key]=r;return r}
function rdpPts(P,e){if(P.length<3)return P;const a=P[0],b=P[P.length-1];const ab=[b[0]-a[0],b[1]-a[1]];const n=Math.hypot(ab[0],ab[1])||1e-9;let mi=0,md=0;
for(let i=1;i<P.length-1;i++){const d=Math.abs(ab[0]*(P[i][1]-a[1])-ab[1]*(P[i][0]-a[0]))/n;if(d>md){md=d;mi=i}}
return md>e?rdpPts(P.slice(0,mi+1),e).slice(0,-1).concat(rdpPts(P.slice(mi),e)):[a,b]}
function tankStops(f,fi){const P=DGX.P;const st=[];const ent=f.pins.find(p=>p.t==='입구');if(ent)st.push({x:ent.x,y:ent.y,k:'e'});
const pulls=[];P.p.forEach((ks,j)=>{const L=planMs(P,j).filter(x=>x[3]===fi);if(!L.length)return;let sx=0,sy=0,c=0,pos=1e9;L.forEach(([m])=>{(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]).forEach(q=>{sx+=q[0];sy+=q[1];c++});if(m.length>11&&m[11]>=0)pos=Math.min(pos,m[11])});pulls.push({x:sx/c,y:sy/c,k:'p',j,pos})});
const boss=f.pins.filter(p=>/^\d+!?$/.test(p.t)&&f.rpos&&f.rpos[p.t]!=null).map(p=>({x:p.x,y:p.y,k:'b',t:p.t,pos:f.rpos[p.t]})).sort((a,b)=>a.pos-b.pos);
let bi=0;pulls.forEach(q=>{while(bi<boss.length&&boss[bi].pos<q.pos){st.push(boss[bi]);bi++}st.push(q)});while(bi<boss.length)st.push(boss[bi++]);return st}
function tankRoute(f,fi){const V=navLoad(f);if(!V)return null;const st=tankStops(f,fi);const segs=[];for(let i=1;i<st.length;i++){const a=navSnap(V,st[i-1].x,st[i-1].y),b=navSnap(V,st[i].x,st[i].y);
const r=a>=0&&b>=0?navPath(V,a,b):null;const sx=(f.sc||300)/100,sy=sx*(f.h/f.w),stub=(p,q)=>Math.hypot((p.x-q[0])*sx,(p.y-q[1])*sy);
segs.push({from:st[i-1],to:st[i],pts:r?[[st[i-1].x,st[i-1].y]].concat(r.pts,[[st[i].x,st[i].y]]):[[st[i-1].x,st[i-1].y],[st[i].x,st[i].y]],yd:r?r.yd+stub(st[i-1],r.pts[0])+stub(st[i],r.pts[r.pts.length-1]):null,ok:!!r})}return segs}
const TRL={};let TRQ=0;
const mapBusy=()=>!!(LS.on||DR.on||PD.on||GS.on||WZ.p||MBL.t||MD.on||document.querySelector('.dgL input:focus,.dgL textarea:focus,.dgL select:focus'));
function trMiss(V,st){for(let i=1;i<st.length;i++){const a=navSnap(V,st[i-1].x,st[i-1].y),b=navSnap(V,st[i].x,st[i].y);if(a>=0&&b>=0&&!((V.n.img+':'+a+':'+b) in SEGC))return [a,b]}return null}
function tankRouteQ(f,fi){const V=navLoad(f);if(!V)return null;if(!trMiss(V,tankStops(f,fi))){const T=tankRoute(f,fi);TRL[V.n.img+':'+fi]=T;return T}
if(!TRQ){TRQ=1;requestAnimationFrame(()=>setTimeout(()=>trStep(f,fi),0))} const o=TRL[V.n.img+':'+fi];if(!o)return null;const T=o.slice();T.stale=1;return T}
function trStep(f,fi){TRQ=0;if(!dpmOn()||ui.sheet||ui.tab!=='dungeon')return; {const cf=ui.dfloor||0,F=DGX&&DGX.fl&&DGX.fl[cf];if(!F)return;if(F!==f||cf!==fi){f=F;fi=cf}}if(mapBusy()){TRQ=1;setTimeout(()=>trStep(f,fi),150);return}
const V=navLoad(f);if(!V)return;const m=trMiss(V,tankStops(f,fi));if(m){navPath(V,m[0],m[1]);TRQ=1;setTimeout(()=>trStep(f,fi),0);return}rrMap()}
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
const FX=PM?planFocus(fi):null;const RS=RQ?rpState(RQ,RP.t):null;if(RQ)rpNo(fi,0);const FCs=new Set(FX?FX.c:[]),FNs=new Set(FX?FX.n:[]);const role=i=>FCs.has(i)?' fc':FNs.has(i)?' fn':'';
const pt=new Set(M.t.map(t=>t[0]));const RM=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;const GRP=PVE&&!PM&&!RQ&&ui.dgrp!==0; const GPL=GRP&&DGX&&DGX.P&&DGX.P.p.some(x=>x.length);
const P2=q=>(q[0]*W/100).toFixed(1)+','+(q[1]*H/100).toFixed(1);
let sv='<svg class="mobpat" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true"><defs>'+Object.entries(MGLY).map(([k,v])=>'<symbol id="mg'+k+'" viewBox="0 0 24 24">'+v+'</symbol>').join('')+'</defs>';
const PG={};M.p.forEach((m,i)=>{const n=NO(fi,i);if(!n)return;(PG[n]=PG[n]||[]).push(...(m[9]&&m[9].length?m[9]:[[m[0],m[1]]]).map(q=>[q[0]*W/100,q[1]*H/100]))});
const pad=Math.max(W,H)*.012;
const KZ={};if(!RQ){const IX={};M.p.forEach((m,i)=>{const q=m[9]&&m[9].length?m[9]:null;if(!q){const n=NO(fi,i);if(n)(IX[n]=IX[n]||[]).push(i);return}const G={};q.forEach((p,j)=>{const n=planNoP(fi,i,j);if(n)(G[n]=G[n]||[]).push(p)});Object.entries(G).forEach(([n,pts])=>{(IX[n]=IX[n]||[]).push(pts.length===q.length?i:{q:pts})})});
if(PM)sv+='<defs>'+fArrow(W,H)+'</defs>';Object.entries(IX).forEach(([n,ix])=>{const G=kzGeo(f,ix,W,H);KZ[n]=G;sv+=kzSvg(G,pCol(+n),PM?(+n===FX.FC?'cu':+n===FX.FN?'nx':''):(sel==='p:'+n?'cu':''),W,H,+n)})}
if(RQ)sv+=rpSvg(RQ,W,H);else if(PM){const T=tankRouteQ(f,fi); if(T)T.forEach(sg=>{const d='M'+sg.pts.map(P2).join('L');const lg=sg.from.k==='p'&&sg.from.j===FX.FC-1;const col=sg.to&&sg.to.k==='p'?pCol(sg.to.j+1):'#e8c170';sv+=(lg?'<path class="tk0" d="'+d+'"/>':'')+'<path class="tkc'+(lg?' cu':'')+(sg.ok?'':' gap')+'" style="stroke:'+col+'"'+(lg?' marker-end="url(#farw)"':'')+' d="'+d+'"/>'});}
else (f.route||[]).forEach(r=>{const d='M'+r.map(P2).join('L');sv+='<path class="rt0" d="'+d+'"/><path class="rt" d="'+d+'"/>'});
M.t.forEach(t=>{ if(RQ)return;const P=t[1].map(q=>[q[0]*W/100,q[1]*H/100]);const d='M'+P.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L');const m=M.p[t[0]];const on=m&&sel===selOf(m,fi,t[0]);
sv+='<path class="pl'+(on?' on':'')+'" data-p="'+t[0]+'" d="'+d+'"/>';
const r=Math.max(W,H)*.0085;let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
const yd=f.sc?L/W*f.sc:L/W*300;const dur=Math.max(6,Math.min(120,yd/2.5*2));
sv+='<circle class="rm'+(on?' on':'')+'" style="fill:'+pCol(NO(fi,t[0]))+'" r="'+r.toFixed(1)+'" cx="'+(RM?P[0][0].toFixed(1):0)+'" cy="'+(RM?P[0][1].toFixed(1):0)+'">'+(RM?'':'<animateMotion dur="'+dur.toFixed(0)+'s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="'+d+'"/>')+'</circle>'});
if(!RQ&&DGX&&DGX.P&&DGX.P.o)sv+=drSvg(DGX.P.o,fi,W,H);
sv+='</svg>';
let h=sv;const PU={};
const mR=m=>m[9]&&m[9].length?m[9].reduce((R,q)=>Math.max(R,Math.hypot(q[0]-m[0],(q[1]-m[1])*H/W)),0):-1;
M.p.map((m,i)=>[i,mR(m)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([i])=>{const m=M.p[i];const k=selOf(m,fi,i);const n=NO(fi,i);if(RQ&&!n&&!ui.rpAll)return; const on=sel===k;const lab=esc((n?'풀 '+n+': ':'')+m[7].map(x=>x[0]+(x[1]>1?' '+x[1]:'')).join(', '));
const act=RQ?(n?' data-a="rpj" data-k="'+(n-1)+'"':' tabindex="-1"'):PM?' data-a="dpk" data-k="'+fi+':'+i+'"':' data-a="mobi" data-k="'+k+'"';const DP=(FX?role(i):'')+(RQ?rpPk(RQ,RS,i)+'" data-p="'+i:'');
if(!(m[9]&&m[9].length)){h+='<button class="mob'+(m[8]?' rr':m[4]?' el':'')+(pt.has(i)?' pt':'')+(on?' on':'')+DP+'" style="left:'+m[0]+'%;top:'+m[1]+'%;--n:'+Math.min(m[2],6)+'"'+act+' aria-label="'+lab+'"></button>';return}
if(GRP){const nn=m[9].length;const rk=m[7].map(x=>mobRk(x[2]));const cl=rk.includes('r')?' rr':rk.includes('e')?' el':'';h+='<button class="mgp'+cl+(pt.has(i)?' pt':'')+(on?' on':'')+(GPL&&!n?' off':'')+'" style="left:'+m[0]+'%;top:'+m[1]+'%"'+act+' aria-label="'+lab+'">'+nn+'</button>';return}
let R=0;m[9].forEach(q=>{R=Math.max(R,Math.hypot(q[0]-m[0],(q[1]-m[1])*H/W))});
h+='<button class="mpk'+(on?' on':'')+(PM?' pm':'')+'" style="left:'+m[0]+'%;top:'+m[1]+'%;width:'+(2*R+1.6).toFixed(2)+'%"'+act+' aria-label="'+lab+(PM?(n?' · 누르면 빼기':' · 누르면 지금 풀에 넣기'):'')+'"></button>';
h+=m[9].map((q,jj)=>{const x=m[7][q[2]]||[];const nq=RQ?n:planNoP(fi,i,jj);const DQ=RQ?DP:(FX?(nq===FX.FC?' fc':nq===FX.FN?' fn':''):'');const mk=!RQ&&DGX&&DGX.P&&DGX.P.mk?DGX.P.mk[fi+':'+i+':'+jj]:0;return (mk?'<i class="mmk" style="left:'+q[0]+'%;top:'+q[1]+'%">'+rtIco(mk)+'</i>':'')+'<i class="mi '+mobRk(x[2])+(M.id&&M.id[x[0]]?' ph':'')+(pt.has(i)?' rmr':'')+(on?' on':'')+(nq?'':' off')+DQ+'" style="left:'+q[0]+'%;top:'+q[1]+'%;--c:'+pCol(nq)+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x[5]]?x[5]:0)+'"/></svg>'+(M.id&&M.id[x[0]]?'<img src="'+npcThumb(M.id[x[0]])+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</i>'}).join('');
});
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

const rpTk=R=>Math.max(0,R.party.findIndex(p=>p.r==='T'));


const fArrow=(W,H)=>'<marker id="farw" viewBox="0 0 10 10" refX="6" refY="5" markerUnits="userSpaceOnUse" markerWidth="'+(Math.max(W,H)*.022).toFixed(1)+'" markerHeight="'+(Math.max(W,H)*.022).toFixed(1)+'" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6fb7ff" stroke="#0b1a26" stroke-width="1"/></marker>';
function planFocus(fi){const P=DGX.P,FC=P.k+1,FN=FC<P.p.length?FC+1:0;const ix=n=>n?(P.p[n-1]||[]).filter(x=>+x.split(':')[0]===fi).map(x=>+x.split(':')[1]):[];return {FC,FN,c:ix(FC),n:ix(FN)}}
function rpSeg(tr,a,b,W,H){let s='';const n=tr.length/3;const add=p=>{s+=(s?'L':'M')+(p[0]*W/100).toFixed(1)+','+(p[1]*H/100).toFixed(1)};const pa=rpAt(tr,a);if(pa)add(pa);for(let i=0;i<n;i++){const t=tr[i*3];if(t>a&&t<b)add([tr[i*3+1],tr[i*3+2]])}const pb=rpAt(tr,b);if(pb)add(pb);return s}
function rpMobAt(m,t){const tr=m[5];if(!tr||!tr.length)return null;const t1=m[3]>=0?m[3]:tr[tr.length-3]+3;if(t<tr[0]||t>t1)return null;if(m[6]&&m[6].some(g=>t>g[0]&&t<g[1]))return null;return rpAt(tr,t)}
function rpState(R,t){if(!R._mp)rpNo(R.fl,0);const cs=new Set();let t0=1e9;(R.mb||[]).forEach(m=>{if(m[4]<0)return;const j=R._mp[m[4]];if(j==null||!rpMobAt(m,t))return;cs.add(j);t0=Math.min(t0,m[5][0])});
const cur=[...cs].sort((a,b)=>a-b),done=new Set();let nx=-1;R.mp.forEach((p,j)=>{if(cs.has(j))return;if(p.k.every(i=>R.dead[i]!=null&&R.dead[i]<=t))done.add(j);else if(nx<0&&t<p.t[0])nx=j});return {cur,done,nx,t0}}
const rpLab=js=>{if(!js.length)return '';const a=js.map(j=>j+1);let s=[],i=0;while(i<a.length){let k=i;while(k+1<a.length&&a[k+1]===a[k]+1)k++;s.push(k>i?a[i]+'–'+a[k]:''+a[i]);i=k+1}return s.join(', ')+'풀'};
function rpKz(R,f,W,H){const key=(ui.dz||1)+':'+W;if(R._kz&&R._kz.key===key)return R._kz.g;const g=R.mp.map(p=>kzGeo(f,p.k,W,H));R._kz={key,g};return g}
function rpBands(R,f,st,W,H){const G=rpKz(R,f,W,H);let s='';R.mp.forEach((p,j)=>{s+=kzSvg(G[j],pCol(j+1),st.done.has(j)?'dn':st.cur.includes(j)?'cu':j===st.nx?'nx':'',W,H)});return s}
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
(R.mb||[]).forEach((m,k)=>{const ty=TY[R.mn[m[0]]]; h+='<span class="rpe r'+m[1]+'" id="rpe-'+k+'" style="display:none"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[ty]?ty:0)+'"/></svg>'+rpThumb((R.mg||[])[m[0]])+'<b></b></span>'});
R.party.forEach((p,k)=>{const q=rpAt(R.tr[k],RP.t)||[0,0];h+='<i class="rpd'+(p.r==='T'?' tk':'')+'" id="rpd-'+k+'" style="left:'+q[0].toFixed(2)+'%;top:'+q[1].toFixed(2)+'%;--c:'+(RPC[p.c]||'#ccc')+'"><svg viewBox="0 0 24 24"><path d="'+RIP[p.r==='T'?'tk':p.r==='H'?'hl':'dp']+'"/></svg></i>'});return h}

function rpMobList(R,js){const A={};js.forEach(j=>R.mp[j].m.forEach(([nm,c])=>{A[nm]=(A[nm]||0)+c}));const B=new Set((R.bk||[]).map(x=>x[1]));
return '<ul class="rpm">'+Object.entries(A).sort((a,b)=>b[1]-a[1]).map(([nm,c])=>'<li'+(B.has(nm)?' class="bs"':'')+'><b>'+esc(nm)+'</b>'+(c>1?'<span class="cnt">×'+c+'</span>':'')+'</li>').join('')+'</ul>'}
function rpCard(R,st,t,nf){const nP=R.mp.length;
if(st.cur.length){const t0=st.t0;const pk=st.cur.reduce((a,j)=>a+R.mp[j].k.length,0);
return '<div class="mch"><span class="fcb">지금</span><b>'+rpLab(st.cur)+'</b><small>/ '+nP+'</small><span>'+(st.cur.length>1?'풀 '+st.cur.length+'개 같이 · ':'')+'무리 '+pk+'개 · <b id="rpel">'+Math.max(0,Math.round(t-t0))+'</b>초째</span></div>'
+rpMobList(R,st.cur)+'<p class="mute rpnext">싸우는 몹 <b id="rpnf">'+nf+'</b>'+(st.nx>=0?' · <span class="fnb">다음</span> '+(st.nx+1)+'풀':' · 마지막 풀')+'</p>'}
if(st.nx<0)return '<p class="mute">모든 풀 끝 · 던전 완료</p>';const N=R.mp[st.nx];
return '<div class="mch"><span class="fnb">다음</span><b>'+(st.nx+1)+'풀</b><small>/ '+nP+'</small><span>탱이 끌러 가는 중 · <b id="rpcd">'+Math.max(0,Math.round(N.t[0]-t))+'</b>초 뒤</span></div>'+rpMobList(R,[st.nx])
+'<p class="mute">'+(st.done.size?'끝낸 풀 '+st.done.size+' / '+nP:'입구에서 출발')+'</p>'}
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


function rpHp(S,t){if(!S||!S.length)return null;if(t<=S[0])return S[1];const n=S.length/2;if(t>=S[(n-1)*2])return S[(n-1)*2+1];let lo=0,hi=n-1;while(hi-lo>1){const m=(lo+hi)>>1;if(S[m*2]<=t)lo=m;else hi=m}
const a=lo*2,b=hi*2,u=(t-S[a])/Math.max(1e-6,S[b]-S[a]);return S[a+1]+(S[b+1]-S[a+1])*u}
const rpNum=v=>v>=10000?(v/10000).toFixed(v>=100000?0:1)+'만':Math.round(v).toLocaleString('ko-KR');
function rpMeter(L,t,st){if(!L||!L.length)return 0;const x=t/st;const i=Math.floor(x);if(i>=L.length-1)return L[L.length-1];return L[i]+(L[i+1]-L[i])*(x-i)}
const rpBar=(p,c)=>'<span class="rpbar"><i style="width:'+Math.max(0,Math.min(100,p)).toFixed(0)+'%;background:'+c+'"></i></span>';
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




['pointerdown','wheel'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target&&e.target.closest&&e.target.closest('.mapv'))RP.nf=Date.now()},{capture:true,passive:true}));
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.c==='rpt'&&DGX&&DGX.rp){RP.t=+t.value||0;RP.dragAt=Date.now();rpDraw()}});
function hull(P){if(P.length<3)return P.slice();const p=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
p.forEach(q=>{while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)});for(let i=p.length-1;i>=0;i--){const q=p[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
up.pop();lo.pop();return lo.concat(up)}
function pullAgg(L){const A={};let n=0,el=0,lo=99,hi=0,pt=0;L.forEach(([m,i,f])=>{n+=m[2];
if(m[7].length)m[7].forEach(x=>{if(x[2]>=1&&x[2]!==4)el+=x[1];lo=Math.min(lo,x[3]!=null?x[3]:m[5]);hi=Math.max(hi,x[4]!=null?x[4]:m[6])});else{el+=m[4]||0;lo=Math.min(lo,m[5]);hi=Math.max(hi,m[6])}if(f.mob.t.some(t=>t[0]===i))pt=1;
m[7].forEach(x=>{const a=A[x[0]]||(A[x[0]]={nm:x[0],c:0,rk:x[2],lo:x[3]!=null?x[3]:m[5],hi:x[4]!=null?x[4]:m[6],ty:x[5],id:f&&f.mob&&f.mob.id?f.mob.id[x[0]]:0});a.c+=x[1];if(x[2]!=null&&x[2]>(a.rk||0))a.rk=x[2]})});
return {rows:Object.values(A).sort((a,b)=>b.c-a.c),n,el,lo,hi,pt}}
function mobRows(g,n,my){return g.rows.map(x=>{const rk=x.rk!=null?mobRk(x.rk):'n';return '<li><i class="mi sm '+rk+(x.id?' ph':'')+'" style="--c:'+pCol(n)+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x.ty]?x.ty:0)+'"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</i><b title="'+esc(x.nm)+'">'+esc(x.nm)+'</b>'+(x.c>1?'<span class="cnt">×'+x.c+'</span>':'')+(rk==='e'?'<em class="rk e">정예</em>':rk==='r'?'<em class="rk r">희귀</em>':'')
+'<span class="lv '+conCol(my,x.hi)+'">'+(x.lo===x.hi?x.lo:x.lo+'–'+x.hi)+'</span>'+(MTY[x.ty]?'<small>'+MTY[x.ty]+'</small>':'')+'</li>'}).join('')}
function patrolNear(L,P){const out=new Set();L.forEach(([m,i,f,fi])=>{const sx=(f.sc||300)/100,sy=(f.sc||300)*(f.h/f.w)/100;const pts=m[9]&&m[9].length?m[9]:[[m[0],m[1]]];
const sd=(p,a,b)=>{const dx=(b[0]-a[0])*sx,dy=(b[1]-a[1])*sy,px=(p[0]-a[0])*sx,py=(p[1]-a[1])*sy,L2=dx*dx+dy*dy,u=L2?Math.max(0,Math.min(1,(px*dx+py*dy)/L2)):0;return Math.hypot(px-u*dx,py-u*dy)};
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
function mdtFace(x){const rk=x.rk!=null?mobRk(x.rk):'n';return '<span class="rpfc mdfc'+(rk==='e'?' e':rk==='r'?' r':'')+'" title="'+esc(x.nm)+(x.c>1?' ×'+x.c:'')+'"><svg viewBox="0 0 24 24"><use href="#mg'+(MGLY[x.ty]?x.ty:0)+'"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<i>x'+x.c+'</i></span>'}
let FDTM=null,FDT_LD=0;
function fdtLoad(force){if(!PV||FDTM||FDT_LD||!dTry('fdt',force))return;FDT_LD=1;dGet('data/guides/fdt-map.json?v='+(D_VER.fdt||''),'json').then(j=>{FDTM=j||{};FDT_LD=0;delete DERR.fdt; if(ui.tab==='dungeon'&&ui.dpm)dRedraw()}).catch(()=>{FDT_LD=0;DERR.fdt=Date.now()})}
const LDA='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()';


const u8s=t=>unescape(encodeURIComponent(t)),su8=t=>{try{return decodeURIComponent(escape(t))}catch(e){return t}};




const fdtOk=()=>!!(FDTM&&DGX&&FDTM[DGX.slug]&&FDTM[DGX.slug].s===dgSig(DGX.fl));
const hex6=c=>String(c||'').replace('#','').toLowerCase().slice(0,6);
const r1=v=>Math.round(v*10)/10;







function dpRoutes(c,slug){const R=c.dgrs&&c.dgrs[slug];if(R&&R.L&&R.L.length){R.i=Math.max(0,Math.min(R.i||0,R.L.length-1));return R}return {i:0,L:[{n:'내 루트'}],v:1}}



function mdtRoute(c){const R=dpRoutes(c,DGX.slug); const m=ui.dpRt==='old'&&!((c.dgpOld||{})[DGX.slug]||[]).length?'':(ui.dpRt||'');const cur=R.L[R.i]||{n:'내 루트'};
let h='<div class="mdrt"><span class="mdrl">루트</span><select class="mdrs" aria-label="루트 고르기">'+R.L.map((r,j)=>'<option value="'+j+'"'+(j===R.i?' selected':'')+'>'+esc(r.n||('루트 '+(j+1)))+'</option>').join('')+'</select><button class="btn sm ghost mdrm" data-a="dprt" data-k="m" aria-expanded="'+(m==='m')+'" aria-label="루트 메뉴">⋯</button></div>';
if(m==='m')h+='<div class="mdrp mdmenu">'+[['new','새 루트'],['dup','지금 루트 복사'],['ren','이름 바꾸기'],['del','이 루트 지우기',R.L.length<=1],['exp','내보내기(코드)'],['imp','가져오기(코드·FDT)'],['fexp','FDT로 내보내기',!fdtOk()],['aexp','와포 도우미 애드온으로']].concat(((c.dgpOld||{})[DGX.slug]||[]).length?[['old','보관한 예전 계획 ('+c.dgpOld[DGX.slug].length+')']]:[]).concat([['x','닫기']]).map(([k,t,d])=>'<button data-a="dprt" data-k="'+k+'"'+(d?' disabled'+(k==='fexp'?' title="FDT 번호표가 지금 지도와 안 맞거나 아직 안 받아져서 지금은 못 써요"':''):'')+'>'+t+'</button>').join('')+'</div>';
else if(m==='ren')h+='<div class="mdrp"><input class="mdri" maxlength="24" value="'+esc(cur.n||'')+'" aria-label="루트 이름"><button class="btn sm" data-a="dprt" data-k="rensave">저장</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
else if(m==='del')h+='<div class="mdrp"><p>「'+esc(cur.n||'')+'」 루트를 지울까요? 묶은 풀도 같이 지워져요.</p><button class="btn sm" data-a="dprt" data-k="delok">지우기</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
else if(m==='exp')h+='<div class="mdrp"><p>이 코드를 친구에게 보내면 「가져오기」로 같은 루트를 받을 수 있어요.</p><textarea class="mdrc" readonly rows="3">'+esc(ui.dpExp||'만드는 중…')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy">코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>';
else if(m==='fexp')h+='<div class="mdrp"><p>게임에서 <b>/fdt</b> → <b>Import</b>(가져오기)에 붙여 넣으면 FDT에 같은 풀·보스·표식·그림이 들어가요.'+(ui.dpFi?' · 풀 '+ui.dpFi.n+'개'+(ui.dpFi.b?' · 보스 '+ui.dpFi.b:'')+(ui.dpFi.m?' · 따로 뺀 몹 '+ui.dpFi.m:'')+(ui.dpFi.k?' · 표식 '+ui.dpFi.k:'')+(ui.dpFi.o?' · 그림 '+ui.dpFi.o:''):'')+'</p><textarea class="mdrc" readonly rows="4">'+esc(ui.dpExp||'만드는 중…')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy">코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>';
else if(m==='aexp'){const W=ui.dpAx;h+='<div class="mdrp"><p>게임에서 <b>/wfh 풀 넣기</b>(또는 <b>/wfh 추천</b> 창)에 붙여 넣으면 지금 풀·남은 몹·표식이 화면에 떠요. 포에버는 애드온이 몹 죽음을 못 세서, 한 풀이 끝나면 창의 <b>&gt;</b> 버튼(또는 <b>/wfh 풀 다음</b>)으로 넘겨요. 표식도 게임이 애드온에 막아 두어, 창에 나온 표식을 보고 손으로 달아요(대상 초상화 오른쪽 클릭).'+(W?' · 풀 '+W.n+'개 · 몹 '+W.m+'마리':'')+' <small>와포 도우미 애드온 v4.0부터</small></p><textarea class="mdrc" readonly rows="3">'+esc(W?W.code:'묶은 풀이 없어요')+'</textarea><button class="btn sm" data-a="dprt" data-k="copy"'+(W?'':' disabled')+'>코드 복사</button><button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>'}
else if(m==='old'){const L=(c.dgpOld||{})[DGX.slug]||[];h+='<div class="mdrp mdold"><p>몹 자료가 바뀌기 전에 짠 풀 계획이에요. 꺼내면 새 루트로 들어가요. 몹 자료가 바뀐 층은 몹이 어긋날 수 있어요.</p>'
+L.map((x,i)=>{const pp=((x.p&&x.p.p)||[]).filter(k=>Array.isArray(k)&&k.length),n=pp.filter(ks=>ks.some(kk=>dpKeyOk(DGX.fl,kk))).length;return '<div class="mdoi"><span><b>'+esc(x.n||'내 루트')+'</b> <small>'+(x.t?new Date(x.t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})+' 보관 · ':'')+'풀 '+n+'개'+(n<pp.length?' (원래 '+pp.length+'개 · '+(n?'나머지는 ':'')+'지금 몹 자료에 없어요)':'')+'</small></span><button class="btn sm" data-a="dprt" data-k="oldget:'+i+'"'+(n?'':' disabled title="지금 몹 자료로는 꺼낼 풀이 없어요"')+'>새 루트로 꺼내기</button><button class="btn sm ghost" data-a="dprt" data-k="olddel:'+i+'">지우기</button></div>'}).join('')+'<button class="btn sm ghost" data-a="dprt" data-k="x">닫기</button></div>'}
else if(m==='imp')h+='<div class="mdrp"><p>받은 루트 코드(이 앱 WF1… 또는 FDT !~FDT1~…)를 붙여 넣으세요. 새 루트로 들어가요.</p><textarea class="mdrc mdrin" rows="3" placeholder="WF1…"></textarea>'+(ui.dpImpErr?'<p class="warn">'+esc(ui.dpImpErr)+'</p>':'')+'<button class="btn sm" data-a="dprt" data-k="impok">가져오기</button><button class="btn sm ghost" data-a="dprt" data-k="x">취소</button></div>';
return h}


function mdtMenu(P,j,has){const B=(a,k,t,dis)=>'<button data-a="'+a+'"'+(k!=null?' data-k="'+k+'"':'')+(dis?' disabled':'')+'>'+t+'</button>';const last=j>=P.p.length-1;
return '<div class="mdmenu" role="menu">'+B('dpmv',-1,'▲ 위로',j<=0)+B('dpmv',1,'▼ 아래로',last)+B('dpins',-1,'앞에 새 풀 끼우기')+B('dpins',1,'뒤에 새 풀 끼우기')+B('dpmerge',null,'위 풀과 합치기',j<=0)+B('dpmergd',null,'아래 풀과 합치기',last)+B('dpclr',null,'이 풀 비우기',!has)+B('dpdel',null,'이 풀 지우기',!has&&P.p.length<=1)+B('dpsm',j,'여러 풀 고르기',P.p.length<2)+B('dpmenu',-1,'닫기')+'</div>'}
function mdSelK(){return dpSK()+'|'+dpRoutes(DGX.c,DGX.slug).i}
function mdSelOf(P){const S=ui.mdSel;if(!S||S.s!==mdSelK())return null;S.j=S.j.filter(j=>j<P.p.length);return S.j.length?S:null}
function mdtList(c){const P=DGX.P;const my=c.lv||1;const k=P.k;const tot=P.p.filter(x=>x.length).length;const L=planMs(P,k);const SL=mdSelOf(P);const sel=SL&&(SL.m||SL.j.length>1)?SL:null;
let rows='',mob=0;P.p.forEach((ks,j)=>{const L2=planMs(P,j);const B2=planBs(P,j);if(!L2.length&&!B2.length&&j!==k)return;const g2=pullAgg(L2);mob+=g2.n;const d2=L2.length?dangerOf(L2,my):null;const on=j===k;
const BF=B2.map(x=>'<span class="rpfc mdfc bs" title="'+esc(x.nm)+'"><svg viewBox="0 0 24 24"><use href="#mg0"/></svg>'+(x.id?'<img src="'+npcThumb(x.id)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<i>'+x.n+'</i></span>').join('');
const lab=(j+1)+'번 풀: '+(B2.length?'보스 '+B2.map(x=>x.nm).join(', ')+(L2.length?' + ':''):'')+(L2.length?g2.rows.map(x=>x.nm+(x.c>1?' '+x.c:'')).join(', ')+' · '+g2.n+'마리 · '+d2[0]:'빈 풀');ui._dpRow=ui._dpRow||{};
const RW=g2.rows.slice().sort((a,b)=>b.c-a.c);const F=RW.slice(0,6).map(mdtFace).join('')+(RW.length>6?'<span class="mdm">+'+(RW.length-6)+'</span>':'')+(RW.length&&RW.length<=2?'<span class="mdnm">'+esc(RW[0].nm)+(RW.length>1?' 외':'')+'</span>':'');
rows+='<li class="'+(on?'on':'')+(sel&&sel.j.includes(j)?' sel':'')+'" data-n="'+(j+1)+'" data-j="'+j+'" style="--c:'+pCol(j+1)+'"><button class="mdr" data-a="dpsel" data-k="'+j+'" aria-current="'+on+'" aria-label="'+esc(lab)+'"><span class="mdn">'+(j+1)+'</span><span class="mdf">'+((BF+F)||'<em>빈 풀 — 지도에서 몹을 둘러 그리거나 톡 눌러 넣기</em>')+(B2.length&&!L2.length?'<span class="mdnm">'+esc(B2.map(x=>x.nm).join(', '))+'</span>':'')+'</span>'+(L2.length?'<span class="mdc">'+g2.n+'<small>마리</small></span><i class="mdd '+d2[1]+'" title="'+esc(d2[0])+'"></i>':B2.length?'<span class="mdc">보스</span>':'')+'</button>'
+(on&&!sel?'<div class="mda"><button class="btn sm ghost" data-a="dpmv" data-k="-1"'+(j<=0?' disabled':'')+' aria-label="이 풀 위로">▲</button><button class="btn sm ghost" data-a="dpmv" data-k="1"'+(j>=P.p.length-1?' disabled':'')+' aria-label="이 풀 아래로">▼</button><button class="btn sm ghost" data-a="dpmerge"'+(k<=0?' disabled':'')+' title="앞 풀과 합치기">위와 합치기</button><button class="btn sm ghost" data-a="dpdel"'+(!L.length&&P.p.length<=1?' disabled':'')+'>지우기</button><button class="btn sm ghost mdmb" data-a="dpmenu" data-k="'+j+'" aria-label="풀 '+(j+1)+' 메뉴" aria-expanded="'+(ui.dpMenu===j)+'">⋯</button></div>'
+(ui.dpMenu===j?mdtMenu(P,j,L.length):''):'')+'</li>'});
const sbar=sel?'<div class="mdsb" role="toolbar" aria-label="고른 풀"><p><b>'+sel.j.length+'개 고름</b> '+(sel.m?'줄을 눌러 더 고르거나 빼기':MODK+'+누르기 = 하나씩 · Shift+누르기 = 사이 모두')+'</p><button class="btn sm" data-a="dpsmg"'+(sel.j.length<2?' disabled':'')+'>합치기</button><button class="btn sm ghost" data-a="dpscl">비우기</button><button class="btn sm ghost" data-a="dpsdl">지우기</button><button class="btn sm ghost" data-a="dpsx">취소</button></div>':'';
if(!rows)rows='<li class="mde">아직 묶은 풀이 없어요. 지도에서 몹을 빙 둘러 그리면 1풀이 돼요.</li>';
return '<div class="mdtw"><div class="mdt">'+mdtRoute(c)+'<div class="mdh pbr"><button class="btn sm" data-a="dpn" data-k="-1"'+(k<=0?' disabled':'')+' aria-label="앞 풀">◀</button><span class="pcur"><span class="pnum" style="--c:'+pCol(k+1)+'">'+(k+1)+'</span><b>풀 '+(k+1)+'</b><small>/ '+P.p.length+'</small></span><button class="btn sm" data-a="dpn" data-k="1"'+(k>=P.p.length-1?' disabled':'')+' aria-label="다음 풀">▶</button>'
+'<button class="btn sm mdadd" data-a="dpadd">＋ 새 풀</button></div>'+sbar+'<ol class="mdl">'+rows+'</ol><p class="mdk"><span>풀 '+tot+'개 · 몹 '+mob+'마리</span><span>위험도 <i class="mdd c-grn"></i>쉬움<i class="mdd c-yel"></i>보통<i class="mdd c-org"></i>위험<i class="mdd c-red"></i>매우</span></p></div></div>'}
const MD={};
const HOV=typeof matchMedia==='function'&&matchMedia('(hover:hover) and (pointer:fine)').matches;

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
document.addEventListener('keydown',e=>{const t=e.target;if(!t||!t.classList||!t.classList.contains('mdri'))return;if(e.key==='Enter'&&!e.isComposing){e.preventDefault();const b=document.querySelector('[data-a="dprt"][data-k="rensave"]');if(b)b.click()}else if(e.key==='Escape'){e.preventDefault();ui.dpRt='';rrMap()}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!dpmOn())return;if(ui.mbm){e.preventDefault();const k=ui.mbm.k,inM=mbInM();ui.mbm=null;rrMap();if(inM)mbBack(k);return}if(ui.mdSel){e.preventDefault();ui.mdSel=null;rrMap();return}
if(ui.dpMenu!=null){e.preventDefault();const j=ui.dpMenu;ui.dpMenu=null;rrMap();const b=document.querySelector('.mdt [data-a="dpmenu"][data-k="'+j+'"]');if(b)try{b.focus({preventScroll:true})}catch(_){}}});
const mbInM=()=>{const a=document.activeElement;return !!(a&&a.closest&&a.closest('.mbm'))};

document.addEventListener('click',e=>{if(!e.target.closest)return;if(e.target.closest('.mdt .mdl li')&&(Date.now()-(ui._mdDragAt||0)<400||Date.now()-(ui._mdLpAt||0)<700)){e.stopPropagation();e.preventDefault();return}
const U=ui._mbUp;if(U&&Date.now()-U.t<500&&Math.hypot(e.clientX-U.x,e.clientY-U.y)<14&&e.target.closest('.mapw,.mbm')){ui._mbUp=null;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(!dpmOn())return;const li=e.target.closest&&e.target.closest('.mdt .mdl li[data-j]');if(li){e.preventDefault();const j=+li.dataset.j;ui.dpMenu=j;if(j!==(ui.dpkI||0)){ui.dpkI=j;dpFloor()}rrMap();return}
if(e.target.closest&&e.target.closest('.mdt .mdl li[data-j]'))e.preventDefault()});
document.addEventListener('mouseover',e=>{if(!HOV||!dpmOn()||!e.target.closest)return;const li=e.target.closest('.mdt .mdl li[data-n]');const n=li?li.dataset.n:null;if(n===MD.hv)return;MD.hv=n;
document.querySelectorAll('.mobpat .hv,.mapw .mpn.hv').forEach(x=>x.classList.remove('hv'));if(!n)return;document.querySelectorAll('.mobpat [data-n="'+n+'"]').forEach(x=>x.classList.add('hv'));const lb=document.querySelector('.mapw .mpn.kz[data-k="'+(n-1)+'"]');if(lb)lb.classList.add('hv')});
document.addEventListener('mouseover',e=>{if(!HOV||!dpmOn()||!e.target.closest)return;const b=e.target.closest('.mapw [data-a=dpk]');const k=b?b.dataset.k:null;if(k===MD.tk)return;MD.tk=k;
document.querySelectorAll('.mtip').forEach(x=>x.remove());document.querySelectorAll('.mobpat .pl.hv').forEach(x=>x.classList.remove('hv'));if(!k||LS.on||GS.on)return;
const [fi,i]=k.split(':').map(Number);const f=DGX.fl[fi];const m=f&&f.mob&&f.mob.p[i];if(!m)return;const n=DGX.I[k]!=null?DGX.I[k]+1:0;const pt=f.mob.t.some(t=>t[0]===i);
const rows=(m[7]||[]).map(x=>{const rk=mobRk(x[2]);const lo=x[3]!=null?x[3]:m[5],hi=x[4]!=null?x[4]:m[6];return '<li><b>'+esc(x[0])+'</b>'+(x[1]>1?' ×'+x[1]:'')+' <small>'+(lo===hi?lo:lo+'–'+hi)+'레벨'+(rk==='e'?' · 정예':rk==='r'?' · 희귀':'')+'</small></li>'}).join('');
const t=document.createElement('div');t.className='mtip';t.innerHTML='<ul>'+rows+'</ul><p>'+(n?'<i class="mdd" style="color:'+pCol(n)+'"></i>풀 '+n:'아직 안 묶음')+(pt?' · <span class="mtr">로머(순찰)</span>':'')+'</p><p class="mth">'+(n?'누르면 지금 풀에서 빼기/넣기 · Alt+끌기 = 다른 풀로':'누르면 지금 풀에 넣기 · Shift+누르면 새 풀')+' · '+MODK+'+누르기 = 몹 하나 · 오른쪽 클릭 = 메뉴'+'</p>';
const bx=b.closest('.mapbox');if(!bx)return;bx.appendChild(t);const r=b.getBoundingClientRect(),R=bx.getBoundingClientRect();let x=r.right-R.left+8,y=r.top-R.top;if(x+t.offsetWidth>R.width-4)x=r.left-R.left-t.offsetWidth-8;t.style.left=Math.max(4,x)+'px';t.style.top=Math.max(4,Math.min(y,R.height-t.offsetHeight-4))+'px';
document.querySelectorAll('.mobpat .pl[data-p="'+i+'"]').forEach(x=>x.classList.add('hv'))});
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('.mdt .mdrs')||!dpmOn())return;dpSwitch(+t.value);ui.dpRt='';rrMap(true)});
function mdtKeep(t){const o=document.querySelector('.mdt .mdl');if(!o)return;if(t!=null)o.scrollTop=t;const r=o.querySelector('li.on');if(!r)return;const a=r.offsetTop-o.offsetTop,b=a+r.offsetHeight; if(a<o.scrollTop||r.offsetHeight>o.clientHeight)o.scrollTop=a-4;else if(b>o.scrollTop+o.clientHeight)o.scrollTop=b-o.clientHeight+4}
function planPanel(c,f,fi){const P=DGX.P;const my=c.lv||1;const k=P.k;const tot=P.p.filter(x=>x.length).length;
const L=planMs(P,k);const BK=planBs(P,k);const g=pullAgg(L);const dg=L.length?dangerOf(L,my):null;const pn=L.length?patrolNear(L):[];
let mobs=0,el=0,all=0,skip=0;DGX.fl.forEach((F,FI)=>F.mob&&F.mob.p.forEach((m,i)=>{all++;
if(m[9]&&m[9].length&&m[7]&&m[7].length){let n=0;m[9].forEach((q,j)=>{if(!planNoP(FI,i,j))return;n++;const x=m[7][q[2]]||m[7][0];if(x[2]>=1&&x[2]!==4)el++});mobs+=n;if(!n)skip++;return}
if(planNo(FI,i)){
if(m[7]&&m[7].length)m[7].forEach(x=>{mobs+=x[1];if(x[2]>=1&&x[2]!==4)el+=x[1]});else{mobs+=m[2];el+=m[4]||0}}else skip++}));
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
let DRT=0;function dRedraw(){if(!me()||ui.onb)return;if(DGT){ if(!DRT)DRT=setTimeout(()=>{DRT=0;dRedraw()},performance.now()<8000?320:60);return}if(ui.tab==='dungeon'&&document.querySelector('.mapv')){if(mapBusy()){setTimeout(dRedraw,150);return}rrMap(false,true)}else rerender(true)}
function rrMap(center,full){if(ui._rpLate){ui._rpLate=0;full=true}const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;const ml=document.querySelector('.mdt .mdl');const mt=ml?ml.scrollTop:null;if(full||!dgMapOnly())rerender(true);mdtKeep(mt);requestAnimationFrame(dnFit);const v2=document.querySelector('.mapv');if(!v2)return;v2.scrollLeft=sx;v2.scrollTop=sy;
if(center&&v2.classList.contains('zm')){const cen=()=>{const t=v2.querySelector('.mpn.on');if(t){const r=t.getBoundingClientRect(),rv=v2.getBoundingClientRect();v2.scrollLeft+=r.left+r.width/2-(rv.left+rv.width/2);v2.scrollTop+=r.top+r.height/2-(rv.top+rv.height/2)}};cen();
const im=v2.querySelector('.mapw>img');if(im&&!im.complete)im.addEventListener('load',cen,{once:true})}}
const LS={on:0};
const lsoOn=()=>dpmOn()&&ui.dpTool!=='pan'&&!ui.drT;
const drOn=()=>dpmOn()&&!!ui.drT;
function lsoInside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}

function lsoPick(P){const f=DGX.fl[ui.dfloor||0];if(!f||!f.mob||!LS.w)return [];const r=LS.w.getBoundingClientRect();const sx=r.width/100,sy=r.height/100;const tol=LS.touch?18:10;
const Q=P.map(q=>[q[0]*sx,q[1]*sy]);const n=Q.length;const near=(x,y)=>{for(let i=0;i<n;i++){const a=Q[i],b=Q[(i+1)%n];const dx=b[0]-a[0],dy=b[1]-a[1];const L=dx*dx+dy*dy;let t=L?((x-a[0])*dx+(y-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));if(Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)<=tol)return true}return false};
const fi=ui.dfloor||0,ks=[];f.mob.p.forEach((m,i)=>{const q=m[9]&&m[9].length?m[9]:[[m[0],m[1]]];if(q.some(v=>{const x=v[0]*sx,y=v[1]*sy;return lsoInside(Q,x,y)||near(x,y)}))ks.push(fi+':'+i)});return ks}
function lsoMode(ks){const P=DGX.P;const cur=P.p[P.k]||[];return cur.length&&ks.some(k=>cur.includes(k)||cur.some(y=>y.startsWith(k+':')))?'add':'new'}

function lsoClear(){if(LS.svg)LS.svg.remove();LS.svg=null;document.querySelectorAll('.mapw [data-a=dpk].lsi').forEach(e=>e.classList.remove('lsi'));document.querySelectorAll('.lsoc').forEach(e=>e.remove());if(LS.raf){cancelAnimationFrame(LS.raf);LS.raf=0}}
function lsoEnd(){const P=LS.pts;const ks=P.length>=3?lsoPick(P):[];lsoClear();if(P.length<3)return;const f=DGX.fl[ui.dfloor||0];if(!f||!f.mob)return;
if(!ks.length){toast('올가미 안에 몹이 없어요 — 몹을 빙 둘러 그려 주세요');return}
const md=lsoMode(ks);let add=0;dgPlanEdit(Q=>{const cur=Q.p[Q.k];if(md==='add'){const nw=ks.filter(k=>!cur.includes(k)||Q.p.some(x=>x.some(y=>y.startsWith(k+':')))||(Q.x||[]).some(y=>y.startsWith(k+':')));add=nw.length;nw.forEach(k=>dpPackTo(Q,k,Q.k))}
else{ks.forEach(k=>dpPackTo(Q,k,-1));if(cur&&!cur.length){cur.push(...ks)}else{Q.p.splice(Q.k+1,0,ks.slice());Q.k=Q.k+1}}delete Q.auto2;delete Q.rp});
const P2=dgPlan(DGX.c,DGX.slug,DGX.fl);const j=ui.dpkI||0;const n=(P2.p[j]||[]).length;toast(md==='add'?(j+1)+'풀에 무리 '+add+'개 더함 · 모두 '+n+'개':(j+1)+'풀: 무리 '+n+'개 묶음 — 또 그리면 다음 풀');rrMap()}
const GS={p:new Map(),on:0};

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
document.addEventListener('dragstart',e=>{if((lsoOn()||drOn())&&e.target.closest&&e.target.closest('.mapv'))e.preventDefault()},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{
if(GS.p.has(e.pointerId)){GS.p.delete(e.pointerId);if(GS.on){if(GS.p.size<2)gsEnd();return}}
if(!LS.on||e.pointerId!==LS.id)return;LS.on=0;if(LS.drag){ui._lsoAt=Date.now();if(ev==='pointerup')lsoEnd();else lsoClear()}},true));
const WZ={};

document.addEventListener('wheel',e=>{if(!dpmOn()||!e.target.closest)return;const v=e.target.closest('.mapv');if(!v)return;const fs=!!v.closest('.mapbox.fs');if(!(fs||e.ctrlKey||e.metaKey))return;const w=v.querySelector('.mapw');if(!w)return;
e.preventDefault();e.stopPropagation();const z0=ui.dz||1;const z=Math.max(1,Math.min(4,z0*Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0016))));if(Math.abs(z-z0)<.005)return;wzApply(v,w,z,e.clientX,e.clientY);clearTimeout(WZ.t);WZ.t=setTimeout(()=>rrMap(),260)},{passive:false,capture:true});
document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='mouse'||!e.target.closest)return;const lp=e.button===0&&ui.dpTool==='pan'&&!ui.drT&&!e.target.closest('input,textarea,select,.dnpop,.mbm');if(e.button!==2&&!lp)return;const v=e.target.closest('.mapv');if(!v)return;WZ.p={v,x:e.clientX,y:e.clientY,sl:v.scrollLeft,st:v.scrollTop,mv:0,id:e.pointerId,lp}; if(!lp)try{v.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()},true);
document.addEventListener('pointermove',e=>{const P=WZ.p;if(!P||e.pointerId!==P.id)return;const dx=e.clientX-P.x,dy=e.clientY-P.y;if(!P.mv&&Math.hypot(dx,dy)<4)return;if(!P.mv&&P.lp)try{P.v.setPointerCapture(P.id)}catch(_){}P.mv=1;P.v.classList.add('pann');P.v.scrollLeft=P.sl-dx;P.v.scrollTop=P.st-dy},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{const P=WZ.p;if(!P||e.pointerId!==P.id)return;WZ.p=null;P.v.classList.remove('pann');if(P.mv){WZ.noCtx=Date.now();if(P.lp){const v=P.v,stop=ev=>{ev.stopPropagation();ev.preventDefault()};v.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>v.removeEventListener('click',stop,{capture:true}),50)}}else if(P.ctx&&ev==='pointerup'){const el=document.querySelector('.mapw [data-a="'+P.ctx.a+'"][data-k="'+P.ctx.k+'"]');if(el)mbOpen(el,P.ctx.x,P.ctx.y)}},true));
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.mapv')&&dpmOn()){e.preventDefault()}},true);
const DR={on:0};const DRC=['#ffffff','#ff4d4d','#ffd84a','#4dff88','#4db8ff'];const DRW=[2,4,7];
const drPct=(w,e)=>{const r=w.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
function drClear(){if(DR.svg)DR.svg.remove();DR.svg=null;document.querySelectorAll('.mapw .dro.dre').forEach(x=>x.classList.remove('dre'))}


document.addEventListener('pointermove',e=>{if(!DR.on||e.pointerId!==DR.id)return;if(Math.hypot(e.clientX-DR.x0,e.clientY-DR.y0)>4)DR.mv=1;
if(DR.t==='erase'){drErase(e);if(e.cancelable)e.preventDefault();return}if(!DR.svg)return;const q=drPct(DR.w,e);const r=DR.w.getBoundingClientRect();
if(DR.t==='pen'){const l=DR.pts[DR.pts.length-1];if(Math.hypot((q[0]-l[0])*r.width/100,(q[1]-l[1])*r.height/100)>=3&&DR.pts.length<400)DR.pts.push(q)}else DR.pts[1]=q;
DR.svg.firstChild.setAttribute('d','M'+DR.pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join('L'));if(e.cancelable)e.preventDefault()},{passive:false});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(!DR.on||e.pointerId!==DR.id)return;DR.on=0;ui._lsoAt=Date.now();const t=DR.t,pts=DR.pts,er=[...DR.er];drClear();if(ev==='pointercancel')return;const fi=ui.dfloor||0;
if(t==='erase'){if(!er.length)return;dgPlanEdit(P=>{P.o=(P.o||[]).filter((o,i)=>!er.includes(i))});toast('그림 '+er.length+'개 지움');rrMap();return}
if(t==='note'){if(DR.mv)return;const [x,y]=pts[0];let at=0;dgPlanEdit(P=>{P.o=P.o||[];P.o.push({t:'n',f:fi,x:+x.toFixed(2),y:+y.toFixed(2),s:''});at=P.o.length-1});ui.dnPop=at;ui.dnNew=1;{const U=dpStk('dpUndo');ui.dnNewU=U[U.length-1]||null}rrMap();const ta=document.querySelector('.dnpop textarea');if(ta)ta.focus();return}
if(pts.length<2)return;const r=DR.w.getBoundingClientRect();let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot((pts[i][0]-pts[i-1][0])*r.width/100,(pts[i][1]-pts[i-1][1])*r.height/100);if(L<6)return;
dgPlanEdit(P=>{P.o=P.o||[];P.o.push({t:t==='pen'?'p':t==='line'?'l':'a',f:fi,c:ui.drC||DRC[0],w:ui.drW||DRW[1],d:pts.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)])})});rrMap()},true));
function drSvg(O,fi,W,H){if(!O||!O.length)return '';const v=document.querySelector('.mapv');const dw=Math.max(200,(v&&v.clientWidth?v.clientWidth:Math.min(innerWidth,1000))*(ui.dz||1));const pu=W/dw;let s='<g class="drg">';
O.forEach((o,i)=>{if(o.f!==fi||o.t==='n'||!o.d||o.d.length<2)return;const P=o.d.map(q=>[q[0]*W/100,q[1]*H/100]);const w=(o.w||4)+(o.t==='a'?2:0);
s+='<path class="dro" data-o="'+i+'" style="stroke:'+esc(o.c||'#fff')+';stroke-width:'+w+'px" d="M'+P.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L')+'"/>';
if(o.t==='a'){const a=P[P.length-2],b=P[P.length-1];const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);const L=(w*3+6)*pu;const p1=[b[0]-L*Math.cos(ang-.45),b[1]-L*Math.sin(ang-.45)],p2=[b[0]-L*Math.cos(ang+.45),b[1]-L*Math.sin(ang+.45)];
s+='<path class="dro dra" data-o="'+i+'" style="fill:'+esc(o.c||'#fff')+'" d="M'+b.map(x=>x.toFixed(1)).join(',')+'L'+p1.map(x=>x.toFixed(1)).join(',')+'L'+p2.map(x=>x.toFixed(1)).join(',')+'Z"/>'}});return s+'</g>'}
function drNotes(O,fi){if(!O||!O.length)return '';let n=0,h='';O.forEach((o,i)=>{if(o.t!=='n')return;n++;if(o.f!==fi)return;
h+='<button class="dnote" data-o="'+i+'" data-a="dnote" data-k="'+i+'" style="left:'+o.x+'%;top:'+o.y+'%" aria-label="메모 '+n+(o.s?': '+esc(o.s):'')+'">'+n+'</button>';
if(ui.dnPop===i){const ed=dpmOn();h+='<div class="dnpop" style="left:'+o.x+'%;top:'+o.y+'%">'+(ed?'<textarea rows="3" maxlength="200" placeholder="예: 여기서 시야 끊고 당기기">'+esc(o.s||'')+'</textarea><div><button class="btn sm" data-a="dnsave" data-k="'+i+'">저장</button><button class="btn sm ghost" data-a="dndel" data-k="'+i+'">지우기</button><button class="btn sm ghost" data-a="dnote" data-k="-1">닫기</button></div>':'<p>'+(o.s?esc(o.s):'(빈 메모)')+'</p><button class="btn sm ghost" data-a="dnote" data-k="-1">닫기</button>')+'</div>'}});return h}
const TYKO={1:'야수',2:'용족',3:'악마',4:'정령',5:'거인',6:'언데드',7:'인간형',8:'동물',9:'기계',10:'알 수 없음',11:'토템',12:'애완동물'};
function mbmHtml(f,fi){const B=ui.mbm;const P=DGX.P;const cur=P.k;let h='',x=0,y=0;const N=P.p.length;
const chips=(at)=>'<div class="mbch"><span>옮기기</span>'+P.p.map((ks,j)=>(ks.length||j===cur)?'<button data-a="mbto" data-k="'+j+'" style="--c:'+pCol(j+1)+'"'+(j===at?' class="on" disabled':'')+'>'+(j+1)+'</button>':'').join('')+'<button data-a="mbto" data-k="new" title="지금 풀 뒤에 새 풀">＋</button></div>';
if(B.k.slice(0,2)==='b:'){const pin=f.pins.find(p=>String(parseInt(p.t))===B.t);if(!pin)return '';x=pin.x;y=pin.y;const at=DGX.I[B.k];const S=(DGG&&DGG[DGX.slug]&&DGG[DGX.slug].steps)||[];const st=S.find(z=>z.n===+B.t);
h='<p class="mbh"><b>'+esc(st?st.nm:'보스 '+B.t)+'</b><small>보스 '+B.t+(at!=null?' · 풀 '+(at+1):' · 아직 풀에 없음')+'</small></p><div class="mbr">'+(at===cur?'<button class="btn sm ghost" data-a="mbout">지금 풀('+(cur+1)+')에서 빼기</button>':'<button class="btn sm" data-a="mbin">지금 풀('+(cur+1)+')에 넣기</button>')+(at!=null&&at!==cur?'<button class="btn sm ghost" data-a="mbout">풀에서 빼기</button>':'')+'</div>'+chips(at==null?-1:at)
+'<div class="mbmk"><span>표식</span>'+[1,2,3,4,5,6,7,8].map(n=>'<button data-a="mbmk" data-k="'+n+'" title="'+RTN[n]+'"'+((P.mk||{})[B.k+':0']===n?' class="on"':'')+'>'+rtIco(n)+'</button>').join('')+'<button data-a="mbmk" data-k="0" title="표식 없음">✕</button></div>'}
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
if(!el&&e.target.closest('.mapv')&&!e.target.closest('.mbm')&&document.elementsFromPoint){ for(const x of document.elementsFromPoint(e.clientX,e.clientY)){if(!x.closest)continue;if(x.closest('.mbm'))break;const y=x.closest(SEL);if(y){el=y;break}}}
if(!el)return;e.preventDefault();e.stopPropagation(); if(Date.now()-(WZ.noCtx||0)<400)return;
if(WZ.p){WZ.p.ctx={k:el.dataset.k,a:el.dataset.a,x:e.clientX,y:e.clientY};return}
const kb=fVis(el);mbOpen(el,e.clientX,e.clientY);if(kb){const f=document.querySelector('.mbm button');if(f)try{f.focus({preventScroll:true})}catch(_){}}},true);
document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='touch'||!e.target.closest)return;const el=e.target.closest('.mapw [data-a=dpk],.mapw .pin.n[data-a=stp]');if(!el)return;clearTimeout(MBL.t);MBL.x=e.clientX;MBL.y=e.clientY;MBL.id=e.pointerId;
MBL.t=setTimeout(()=>{MBL.t=0;if(GS.on||(DR&&DR.on&&DR.mv))return;if(LS.on){LS.on=0;lsoClear()}if(DR&&DR.on){DR.on=0;drClear()}ui._lsoAt=Date.now();MBL.fired=1;mbOpen(el,MBL.x,MBL.y)},520)},true);
document.addEventListener('pointermove',e=>{if(MBL.t&&e.pointerId===MBL.id&&Math.hypot(e.clientX-MBL.x,e.clientY-MBL.y)>8){clearTimeout(MBL.t);MBL.t=0}},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(MBL.t&&e.pointerId===MBL.id){clearTimeout(MBL.t);MBL.t=0}if(MBL.fired&&e.pointerId===MBL.id){MBL.fired=0; ui._mbUp={t:Date.now(),x:e.clientX,y:e.clientY}}},true));
const PD={};


document.addEventListener('pointerdown',e=>{if(!dpmOn()||e.pointerType!=='mouse'||e.button!==0||!e.altKey||!e.target.closest)return;const b=e.target.closest('.mapw [data-a=dpk]');if(!b)return;
const k=b.dataset.k;const one=e.ctrlKey||e.metaKey;PD.on=1;PD.k=k;PD.mk=one?k+':'+pdNear(b,e.clientX,e.clientY):null;PD.id=e.pointerId;PD.x=e.clientX;PD.y=e.clientY;PD.mv=0;PD.t=null;e.preventDefault();e.stopPropagation()},true);
document.addEventListener('pointermove',e=>{if(!PD.on||e.pointerId!==PD.id)return;if(!PD.mv){if(Math.hypot(e.clientX-PD.x,e.clientY-PD.y)<5)return;PD.mv=1;const [fi,i]=PD.k.split(':').map(Number);const m=DGX.fl[fi].mob.p[i];
const g=document.createElement('div'); g.className='pdgh';g.textContent=PD.mk?'몹 1':((m&&m[2])||1)+'마리';document.body.appendChild(g);PD.g=g;document.documentElement.classList.add('pdgo')}
PD.g.style.left=e.clientX+'px';PD.g.style.top=e.clientY+'px';PD.cx=e.clientX;PD.cy=e.clientY;
{const tb=document.querySelector('.tabs');const tr=tb&&getComputedStyle(tb).display!=='none'?tb.getBoundingClientRect():null; const bot=tr&&tr.height>0&&tr.top>innerHeight*.5&&tr.top<innerHeight?tr.top:innerHeight;
PD.sy=e.clientY>bot-56?Math.min(1,(e.clientY-(bot-56))/56)*.75+.25:e.clientY<90?-(Math.min(1,(90-e.clientY)/90)*.75+.25):0;if(PD.sy&&!PD.raf){const st=()=>{if(!PD.on||!PD.sy){PD.raf=0;return}scrollBy(0,PD.sy>0?Math.max(2,Math.round(PD.sy*12)):Math.min(-2,Math.round(PD.sy*12)));const T2=pdTarget(PD.cx,PD.cy);PD.t=T2?T2.t:null;document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));if(T2&&T2.el)T2.el.classList.add('pdt');if(PD.g)PD.g.dataset.t=T2?(T2.t==='new'?'새 풀':'풀 '+(T2.t+1)):'';PD.raf=requestAnimationFrame(st)};PD.raf=requestAnimationFrame(st)}}
const T=pdTarget(e.clientX,e.clientY);PD.t=T?T.t:null;document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));if(T&&T.el)T.el.classList.add('pdt');
PD.g.dataset.t=T?(T.t==='new'?'새 풀':'풀 '+(T.t+1)):'';e.preventDefault()},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(!PD.on||e.pointerId!==PD.id)return;PD.on=0;PD.sy=0;const mv=PD.mv,t=PD.t;if(PD.g)PD.g.remove();PD.g=null;document.documentElement.classList.remove('pdgo');document.querySelectorAll('.mdt .pdt').forEach(x=>x.classList.remove('pdt'));
if(!mv)return;ui._lsoAt=Date.now();if(ev==='pointercancel'||t==null)return;const k=PD.k,mk=PD.mk;
dgPlanEdit(P=>{let j=t;if(t==='new'){j=P.k+1;P.p.splice(j,0,[]);P.k=j}if(mk)dpMobTo(P,mk,j);else dpPackTo(P,k,j);delete P.auto2;delete P.rp});
const P2=dgPlan(DGX.c,DGX.slug,DGX.fl);const nj=P2.p.findIndex(ks=>ks.includes(mk||k));const nn=nj>=0?nj+1:(t==='new'?ui.dpkI+1:t+1);
toast((mk?'몹 하나를':'무리를')+' '+(t==='new'?'새 풀('+nn+'번)':nn+'번 풀')+'로 옮겼어요');rrMap()},true));
function dpSnap(){const c=DGX.c;return {p:c.dgp&&c.dgp[DGX.slug]?JSON.stringify(c.dgp[DGX.slug]):null,k:ui.dpkI||0}}
function dpSK(){return (DGX.c&&DGX.c.id)+'|'+DGX.slug}
function dpStk(n){ui[n]=ui[n]||{};const K=dpSK();return ui[n][K]=ui[n][K]||[]}
function dpUndoPush(){if(!DGX||!DGX.c)return;const L=dpStk('dpUndo');L.push(dpSnap());if(L.length>40)L.shift();dpStk('dpRedo').length=0}



function mapZoomBtns(f){if(!(PV&&f.w&&f.h))return '';const z=ui.dz||1;const LT=dpmOn()?'<button class="lsob'+(ui.dpTool!=='pan'?' on':'')+'" data-a="dptool" aria-pressed="'+(ui.dpTool!=='pan')+'" aria-label="'+(ui.dpTool!=='pan'?'올가미로 묶는 중 — 누르면 지도 이동':'지도 이동 중 — 누르면 올가미')+'">'+(ui.dpTool!=='pan'?'<svg viewBox="0 0 24 24"><path d="M12 4c-4.6 0-8 2.2-8 5s3.4 5 8 5 8-2.2 8-5-3.4-5-8-5Zm0 2c3.6 0 6 1.6 6 3s-2.4 3-6 3-6-1.6-6-3 2.4-3 6-3Zm-5.3 7.6-1.4 1.1c.7.9.6 2.2-.3 3l-1 .8 1.2 1.6 1-.8c1.7-1.4 2-3.9.5-5.7Z"/></svg><span>올가미</span>':'<svg viewBox="0 0 24 24"><path d="M12 2l3 3h-2v4h4V7l3 3-3 3v-2h-4v4h2l-3 3-3-3h2v-4H7v2l-3-3 3-3v2h4V5H9l3-3Z"/></svg><span>이동</span>')+'</button>':'';const nU=dpmOn()?dpStk('dpUndo').length:0,nR=dpmOn()?dpStk('dpRedo').length:0;const UR=dpmOn()?'<button class="mzu" data-a="dpundo" aria-label="되돌리기" title="되돌리기"'+(nU?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M9 5 3 10.5 9 16v-3.6c4.6 0 7.7 1.3 10 4.6-.8-4.8-3.6-8.6-10-9.4V5Z"/></svg></button><button class="mzu" data-a="dpredo" aria-label="다시 하기" title="다시 하기"'+(nR?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M15 5l6 5.5-6 5.5v-3.6c-4.6 0-7.7 1.3-10 4.6.8-4.8 3.6-8.6 10-9.4V5Z"/></svg></button><button class="mzu mzd'+(ui.drOpen?' on':'')+'" data-a="drt" data-k="bar" aria-pressed="'+!!ui.drOpen+'" aria-label="그리기 도구" title="그리기 도구"><svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.42l-2.33-2.33a1 1 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"/></svg></button>':'';return (UR?'<div class="mz mzl">'+UR+'</div>'+(ui.drOpen?drBar():''):'')+'<div class="mz">'+LT+'<button data-a="dfs" aria-label="'+(ui.dfs?'크게 보기 닫기':'크게 보기')+'">'+(ui.dfs?'✕':'⛶')+'</button><button data-a="dzm" data-k="1" aria-label="확대"'+(z>=4?' disabled':'')+'>+</button><button data-a="dzm" data-k="-1" aria-label="축소"'+(z<=1?' disabled':'')+'>−</button></div>'}
const DSC=new WeakMap();
function dgSteps(d,g){const o=DSC.get(g.steps);if(o)return o;const B=g.boss||{};const fbOf=st=>B[st.nm]||Object.values(B).find(b=>b.en&&b.en===st.en);
const r=g.steps.map(st=>{const fb=fbOf(st);return {st,fb,F:stepFlags(st,fb),AB:abOf(d,st),kind:/우두머리/.test(st.type)?'boss':/희귀/.test(st.type)?'rare':'obj'}});DSC.set(g.steps,r);return r}
function dgMapBlock(c,d,g,G3,S,KL){if(!(g.floors&&g.floors.length))return '';let h='';const fi=Math.min(ui.dfloor||0,g.floors.length-1);const f=g.floors[fi];if(PV&&G3&&g.floors===G3.f3){const P=dgPlan(c,d.slug,g.floors);P.k=Math.max(0,Math.min(ui.dpkI||0,P.p.length-1));DGX={c,slug:d.slug,fl:g.floors,P,I:planIdx(P),pl:1,rp:g.rp||null};dgxSet(P)}else DGX={c,slug:d.slug,fl:g.floors,P:{p:[],k:0,auto:1},I:{}};
h+='<div class="tlh"><b>던전 지도</b></div><div class="rmap2">'+(G3?'<div class="chips seg m3"><button class="chip'+(ui.d3!==0?' on':'')+'" data-a="d3" data-k="1">위에서 본 지도</button><button class="chip'+(ui.d3===0?' on':'')+'" data-a="d3" data-k="0">예전 지도</button></div>':'')+(g.floors.length>1?'<div class="chips seg fl">'+g.floors.map((x,i)=>'<button class="chip'+(i===fi?' on':'')+'" data-a="dfl" data-k="'+i+'">'+(i+1)+'층 '+esc(x.name)+'</button>').join('')+'</div>':'')
+(PV&&f.mob?mobBar(f)+regionChips(f):'')
+(()=>{const Z=PV&&f.w&&f.h?(ui.dz||1):1;return (PV&&dpmOn()?'<div class="pmw">':'')+(PV&&f.mob?'<button class="skipmap" data-a="dskip">'+(dpmOn()?'지도 건너뛰고 풀 목록으로':'지도 건너뛰고 보스 동선으로')+'</button>':'')+'<div class="mapbox'+(PV&&ui.dfs?' fs':'')+(PV&&dpmOn()?' pm':'')+'"><div class="mapv'+(Z>1?' zm':'')+(PV&&lsoOn()?' lsom':'')+(PV&&drOn()?' drm':'')+'"'+(PV&&f.w&&f.h?' style="aspect-ratio:'+f.w+'/'+f.h+';--ar:'+(f.w/f.h).toFixed(4)+'"':'')+'><div class="mapw'+(PV&&!dpmOn()&&ui.dmsel&&ui.dmob!==0?' sel':'')+(PV&&dpmOn()?' fx':'')+(PV&&drOn()&&ui.drT==='erase'?' drE':'')+(PV&&drpOn()?' rpx':'')+'"'+(()=>{
const st=(Z>1?'width:'+(Z*100)+'%;':'')+(PV&&f.w&&f.h?'aspect-ratio:'+f.w+'/'+f.h:'');return st?' style="'+st+'"':''})()+'><img src="'+esc(f.img)+'" alt="" loading="lazy" onerror="this.parentNode.classList.add(\''+(PV&&f.w&&f.h?'noimg3':'noimg')+'\')">'})()
+mobLayer(f,fi)
+f.pins.map(p=>{const num=/^\d+!?$/.test(p.t||'');const n=parseInt(p.t);const x=num?S.find(y=>y.st.n===n):null;
if(num){const pf=PV&&f.pid&&f.pid[String(n)]?npcThumb(f.pid[String(n)]):'';
const bk='b:'+fi+':'+n;const bj=PV&&DGX&&DGX.pl&&DGX.I?DGX.I[bk]:null;const bmk=PV&&DGX&&DGX.pl&&DGX.P&&DGX.P.mk?DGX.P.mk[bk+':0']:0;
return '<button class="pin n '+(pf?'pf ':'')+(x?'k-'+x.kind:'')+(p.w===2?' ap':'')+(/!/.test(p.t)?' q':'')+(x&&x.kind!=='obj'&&KL[x.st.nm]?' kd':'')+(ui.stopen[n]?' on':'')+(bj!=null?' bp':'')+'" style="left:'+p.x+'%;top:'+p.y+'%'+(pf?';background-image:url('+pf+')':'')+(bj!=null?';--c:'+pCol(bj+1):'')+'" data-a="stp" data-k="'+n+'">'+(pf?'<b>'+n+'</b>':n)+(bj!=null?'<i class="bpn">'+(bj+1)+'</i>':'')+(bmk?'<i class="bmk">'+rtIco(bmk)+'</i>':'')+'</button>'}
const t=(p.t||'').replace(/\d+$/,'');const to=t.match(/→\s*(.+)$/);return '<span class="pin l" style="left:'+p.x+'%;top:'+p.y+'%">'+esc(to?'↗ '+to[1]:t.replace(/←.*$/,'↙ 들어옴'))+'</span>'}).join('')+'</div></div>'+mapZoomBtns(f)+(PV&&ui.dfs?mobCard(c,f,fi)+(drpOn()&&DGX.rp.fl===fi?rpPanel(c,f,fi):'')+(dpmOn()?mdtList(c):''):'')+'</div>'+(PV&&dpmOn()?(ui.dfs?'':mdtList(c))+'</div>':'')+(PV&&ui.dfs?'':mobCard(c,f,fi))+pullList(c,f,fi)+'<p class="mute src">번호를 누르면 아래 그 단계가 펼쳐져요 · 지도: '+(G3&&g.floors===G3.f3?'포에버 게임 모델로 그림 · 점선 번호는 예전 지도에서 옮긴 대략 자리':'wowf.io')+(PV&&f.mob?' · 몹 자리 CMaNGOS 클래식 자료(GPL)':'')+'</p></div>';
return h}
function dgMapOnly(){const c=me();if(!c||ui.onb||ui.sheet||ui.tab!=='dungeon'||(ui.dtab||'route')!=='route'||!DGG||DGG_ERR)return false;const d=DG[ui.dg];if(!d||ui.dmD!==d.slug)return false;
const box=document.querySelector('#app .dg2>.dgL');if(!box||box.dataset.dg!==d.slug)return false;
let g=DGG[d.slug];const G3=PV&&g&&g.f3&&g.f3.length?g:null;if(G3&&ui.d3!==0)g=Object.assign({},g,{floors:g.f3});if(!g||!(g.steps&&g.steps.length)||!(g.floors&&g.floors.length))return false;
const ae=document.activeElement,fk0=box.contains(ae)?fKey(ae):null,ct=fk0?(ae.closest('.mdt')?'.mdt ':ae.closest('.pplan')?'.pplan ':ae.closest('.mapw')?'.mapw ':''):'',fk=fk0?ct+fk0:null,fi=fk?[...box.querySelectorAll(fk)].indexOf(ae):0;
{const t=document.querySelector('.ttip');if(t)t.style.display='none'}box.innerHTML=hIco(dgMapBlock(c,d,g,G3,dgSteps(d,g),killOf(c,d.slug)));fitsCheck();
if(fk){const L=box.querySelectorAll(fk);const n=L[Math.max(0,fi)]||L[0];if(n)try{n.focus({preventScroll:true})}catch(e){}}return true}




function dgOwnRoute(c,d){if(!QDB||!WLD||!d)return null;const nm=dgKo(d);const c2=Object.assign({},c,{pdg:[...new Set([...(c.pdg||[]),d.slug])],prepOff:{}});
const L0=dgBlend(c2).items.filter(q=>q.dg===nm);
const ql=c.ql||{};const rm=new Set(L0.filter(q=>{if((ql[q.id]||0)>=1)return false;const X=QDB.get(+q.id);return (X&&X.g&&X.g[3]==='item')||(q.g&&dgZone(q.g[1]))}).map(q=>+q.id));
for(let k=0,more=true;more&&k<6;k++){more=false;for(const q of L0){const X=QDB.get(+q.id);if(!X||rm.has(+q.id)||(ql[q.id]||0)>=1)continue;if((X.pre||[]).some(p=>rm.has(p))||(X.pre1&&X.pre1.length&&X.pre1.every(p=>rm.has(p)))){rm.add(+q.id);more=true}}}
const L=L0.filter(q=>!rm.has(+q.id));if(!L.length)return null;const St=lvRoute(c,L,c.lpos);if(!St.length)return null;St._in=rm.size;return St}
const dgPickRoute=dgOwnRoute;


let MB=null,MB_LOAD=false;

const mbHas=slug=>typeof D_MBS!=='undefined'&&!!D_MBS.dg&&D_MBS.dg[slug]>0;
const mbNz=x=>String(x||'').toLowerCase().replace(/의/g,'').replace(/[^a-z0-9가-힣]/g,'');
const mbDay=s=>{const m=String(s||'').match(/^\d{4}-(\d\d)-(\d\d)$/);return m?(+m[1])+'/'+(+m[2]):''};



const MBK={magic:'마법 해제',curse:'저주 해제',poison:'독 해제',disease:'질병 해제',purge:'정화',int:'끊기',fear:'공포 막기',root:'묶임 풀기',tranq:'광폭 풀기'};
const MBKO={'흑마법사':'warlock','전사':'warrior','성기사':'paladin','사냥꾼':'hunter','도적':'rogue','사제':'priest','주술사':'shaman','마법사':'mage','드루이드':'druid'};


const mbRoles=me=>'<div class="roles">'+['tk','dp','hl'].map(r=>'<button class="'+(r===me?'on':'')+'" data-a="drole" data-k="'+r+'" aria-label="'+RNM[r]+'">'+ricon(r)+'</button>').join('')+'</div>';
const mbErr=()=>'<div class="note dgerr"><p>우두머리 공략 자료를 못 받았어요. 인터넷이 다시 되면 받아요.</p><button class="btn sm" data-a="mbretry">다시 받기</button></div>';


const MBRN={'hyjal-summit':['하이잘 정상','Hyjal Summit'],'barrow-deeps':['지하굴','Barrow Deeps'],'onyxias-lair':['오닉시아의 둥지',"Onyxia's Lair"]};

const RB_ICO={"Chillhowl":"spell_frost_icestorm","Elder Tangleclaw":"spell_nature_stoneclawtotem","Khalith the Dreadspinner":"ability_hunter_pet_spider","Well of Sorrow":"spell_frost_summonwaterelemental","Amethrax":"inv_misc_gem_amethyst_02","Del'lynar Songwood":"spell_arcane_blast","Ravus and Darlissa":"spell_shadow_charm","Sonya Darkhallow":"ability_rogue_shadowstrikes","Umbrinoth":"spell_shadow_summoninfernal","Bandalar":"spell_nature_stranglevines","Ancient of Decay":"ability_creature_disease_05","Time-Lost Battalion":"spell_holy_borrowedtime","Sylvestris Dusksong":"inv_weapon_bow_08","Old Gloomlurker":"spell_shadow_twilight","Gharalis the Abyssal":"ability_creature_poison_05","Kathris the Haunted":"spell_shadow_possession","Anara Chillwind":"spell_arcane_starfire","Elder Minderel":"ability_druid_catform","Tracker Stillwind":"ability_dualwield","Council of Thorns":"spell_nature_thorns","Nythus the Dreambound":"inv_misc_head_dragon_green","The Wild King":"inv_crown_02","Onyxia":"inv_misc_head_dragon_black"};const rbPor=b=>{const n=RB_ICO[b.en];return n?ICO(n):''};
const RD_ICO={'hyjal-summit':'spell_nature_tranquility','barrow-deeps':'inv_misc_gem_amethyst_02','onyxias-lair':'inv_misc_head_dragon_01'};







const RD_KI={저항:'🛡️',소모품:'🧪',구성:'👥',버프:'✨',기타:'💡'};
const RP_ROLE=[['str','💪','힘 근접'],['agi','🗡️','민첩 근접'],['hunt','🏹','사냥꾼'],['cast','🔮','캐스터'],['heal','💚','힐러'],['tank','🛡️','탱커']];
const RP_KIND=[['flask','🧪','영약','2시간 · 죽어도 남아요'],['elixir','🧴','비약','1시간 · 죽으면 사라져요'],['food','🍖','음식','배부름 15분'],['pot','❤️','물약·룬','물약끼리 재사용 2분'],['res','🔥','저항 물약','이 레이드 우두머리용'],['wep','⚔️','무기 강화','']];
const RP_CLS={warrior:'전사',paladin:'성기사',hunter:'사냥꾼',rogue:'도적',priest:'사제',shaman:'주술사',mage:'마법사',warlock:'흑마법사',druid:'드루이드'};






let DRP=null,DRP_LD=false;
function drpLoad(force){if(DRP||DRP_LD||!D_VER.drop||D_VER.drop==='0'||!dTry('drop',force))return;DRP_LD=true;dGet('data/drop.json?v='+D_VER.drop,'json').then(j=>{DRP=j&&j.w?j:{w:{},r:{},m:{}};DRP_LD=false;delete DERR.drop;if(me())rerender(true)}).catch(()=>{DRP_LD=false;DERR.drop=Date.now()})}
const drpF=p=>p>=99.5?'꼭':p>=10?Math.round(p)+'%':p>=1?p.toFixed(1).replace(/\.0$/,'')+'%':p>=.1?p.toFixed(1)+'%':p.toFixed(2)+'%';
function drpOf(id){if(!DRP)drpLoad();const w=DRP&&DRP.w[id];if(w)return {p:w[0],s:'w',m:w[1]||''};const d=rdDr(id);if(d&&d[0]!=null)return {p:d[0],s:'m',m:''};const r=DRP&&DRP.r[id];if(r&&r.length)return {p:r[0][1],s:'r',m:r[0][0],L:r};return null}
function drpTag(id){const x=drpOf(id);if(!x)return '';return '<i class="drp '+(x.p>=15?'hi':x.p>=5?'md':'lo')+(x.s==='r'?' ref':'')+'" title="'+(x.s==='r'?'클래식 공개 자료 참고값':'와우헤드 포에버')+' · 떨어질 확률">🎲 '+drpF(x.p)+(x.s==='r'?' 참고':'')+'</i>'}
const drpN=(p,q)=>p>=100?1:Math.max(1,Math.ceil(Math.log(1-q)/Math.log(1-p/100)));
function drpBox(it){const x=drpOf(it.id);if(!x)return '';const n5=drpN(x.p,.5),n9=drpN(x.p,.9),rare=x.p<1;
return '<div class="src drpb"><b>🎲 떨어질 확률</b><div class="drpg"><span class="big '+(x.p>=15?'hi':x.p>=5?'md':'lo')+'">'+drpF(x.p)+'</span><span class="bars"><span><em>반반</em><i class="dbar"><i style="width:'+Math.max(4,Math.min(100,n5/n9*100)).toFixed(0)+'%"></i></i><b>'+n5.toLocaleString()+'번</b></span><span><em>거의 확실</em><i class="dbar"><i style="width:100%"></i></i><b>'+n9.toLocaleString()+'번</b></span></span></div>'
+(x.m?'<div class="sub">'+esc(x.m)+(rare?' 등 여러 몹':'')+'에게서'+(x.L&&x.L.length>1?' · '+x.L.slice(1,5).map(y=>esc(y[0])+' '+drpF(y[1])).join(' · '):'')+'</div>':'')
+'<div class="sub mute">'+(x.s==='r'?'와우헤드 포에버에 아직 확률이 없어 클래식 공개 자료 값을 참고로 적었어요':x.s==='w'?'와우헤드 포에버 기준 · 기록이 쌓이면 조금씩 바뀌어요':'레이드 전리품 표 기준')+'</div></div>'}
const DRK={1:'정예',2:'희귀',3:'우두머리'};
function matDrop(c,id){if(!DRP)drpLoad();const w=DRP&&DRP.w[id],M=(DRP&&DRP.m[id])||[];if(!w&&!M.length)return '';const mx=Math.max(1,...M.map(m=>m[4]),w?w[0]:0);
const row=(ic,nm,sub,p,tg)=>'<div class="mdr"><span class="mic">'+ic+'</span><span class="m"><b>'+esc(nm)+'</b><small>'+sub+'</small></span><span class="dbar"><i style="width:'+Math.max(4,p/mx*100).toFixed(0)+'%"></i></span><b class="dp">'+drpF(p)+(tg?'<small>'+tg+'</small>':'')+'</b></div>';
return '<div class="mdrs"><p class="mdh"><b>⚔️ 떨구는 몹</b><small>한 번 잡을 때 나올 확률</small></p>'
+(w&&w[1]?row('⚔️',w[1],'<i class="mdw">와우헤드</i>',w[0],''):'')
+M.filter(m=>!(w&&w[1]===m[0])).map(m=>row(m[6]?'🔪':'⚔️',m[0],'<span class="lvb '+lvCls(+String(m[1]).split('-').pop(),c.lv)+'">'+esc(m[1])+'</span> '+esc(m[2])+(m[3]?' · '+m[3]+'마리':' · 던전')+(m[5]?' · '+DRK[m[5]]:'')+(m[6]?' · 무두질':''),m[4],'')).join('')
+(M.length?'<p class="mdn">와우헤드 포에버엔 재료 확률이 거의 없어서, 클래식 공개 자료 값을 <b>참고</b>로 적었어요. 자리와 레벨은 포에버 자료예요.</p>':'')+'</div>'}
function matSheet(c,id){if(!BAGDB)bagDbLoad();const A=ahGet(c,id),D=matDrop(c,id),bag=((c.bag||{})[id]||0)+((c.bank||{})[id]||0);
return '<div class="sh"><h2>'+ahIco(id)+' '+esc(ahNm(id))+'</h2><button class="x" data-a="close">✕</button></div>'
+'<div class="mtop"><span><small>경매장 최저</small><b>'+(A&&!A.none?ahG(A.u):'매물 없음')+'</b></span><span><small>매물</small><b>'+(A&&!A.none?A.q.toLocaleString()+'개':'0개')+'</b></span><span><small>내 가방·은행</small><b>'+bag+'개</b></span></div>'
+(D||'<p class="note">'+(DRP?'몹이 떨구는 재료가 아니거나 자료가 아직 없어요. 약초·광석은 채집, 염료·실은 상인에게서 구해요.':'떨구는 몹 자료를 불러오는 중…')+'</p>')
+'<button class="btn sm ghost" data-a="gsah" data-k="'+id+'|">경매장 시세 자세히 ›</button>'}
const rdDr=id=>{const D=D_METH.raid&&D_METH.raid.dr;return D&&D[id]||null};
const rdPct=id=>{const w=DRP&&DRP.w[id];if(w)return w[0];const d=rdDr(id);return d&&d[0]!=null?d[0]:-1};
const rdPf=p=>p>=10?String(Math.round(p)):p.toFixed(1).replace(/\.0$/,'');
const rdDrTag=id=>{const wt=drpTag(id);if(wt)return wt;const d=rdDr(id);if(!d)return '';if(d[0]!=null){const p=d[0];return '<i class="drp '+(p>=15?'hi':p>=8?'md':'lo')+'">🎲 '+rdPf(p)+'%</i>'}return d[1]==='c'?'<i class="drp c">📦 상자</i>':''};
const RDS=['T1 증표','머리','목','어깨','등','가슴','손목','손','허리','다리','발','반지','장신구','무기','기타'];
const RDS_OF={he:'머리',ne:'목',sh:'어깨',ba:'등',ch:'가슴',wr:'손목',ha:'손',wa:'허리',le:'다리',fe:'발',fi:'반지',tr:'장신구'};

const RDST=[['dps','DPS'],['str','힘'],['agi','민첩'],['sta','체력'],['int','지능'],['spi','정신력'],['heal','치유'],['sp','주문력'],['ap','전투력'],['rap','원거리 전투력'],['crit','치명타'],['hit','적중'],['exp','숙련'],['mp5','5초당 마나'],['def','방어 숙련'],['dodge','회피'],['parry','무기 막기'],['blockp','방패 막기'],['block','피해 방어'],['fire','화염'],['frost','냉기'],['shadow','암흑'],['arcane','비전'],['nature','자연'],['holy','신성']];
const RDPC=new Set(['crit','hit','exp','dodge','parry','blockp']);









const SPELUNK=[['초급 던전 탐험','초급',['hall-of-thanes','ruins-of-lordaeron','deadmines','wailing-caverns','shadowfang-keep','whelgar-excavation']],
['중급 던전 탐험','중급',['blackfathom-deeps','razorfen-kraul','gnomeregan','city-of-dalaran','sm-graveyard','sm-library','sm-armory','sm-cathedral','drowned-city','kroldok-stronghold']],
['고급 던전 탐험','고급',['razorfen-downs','uldaman','zul-farrak','maraudon','temple-of-atal-hakkar','alcaz-prison','blackrock-depths','lower-blackrock-spire','upper-blackrock-spire','dire-maul-east','dire-maul-north','dire-maul-west','scholomance','stratholme-live','stratholme-dead','blackmaw-hold','shapers-terrace']]];




function killOf(c,slug){c.dk=c.dk||{};return c.dk[slug]||{}}

const CSEC=[['tal','','특성'],['rot','inv_misc_pocketwatch_01','운영 순서'],['learn','img/ui-book.png','기술 습득'],['log','inv_misc_spyglass_03','로그 분석']];
const RLIC={'치유':'hl','탱커':'tk','원거리 딜':'dp','근접 딜':'dp'};
const RLEMO=new Proxy({},{get:(o,k)=>RLIC[k]?'<img class="rli" src="img/role-'+RLIC[k]+'.png" alt="">':''});
const PICON={alch:'trade_alchemy',bs:'trade_blacksmithing',ench:'trade_engraving',eng:'trade_engineering',lw:'trade_leatherworking',tail:'trade_tailoring',cook:'inv_misc_food_15',fa:'spell_holy_sealofsacrifice',mine:'trade_mining',herb:'trade_herbalism',skin:'inv_misc_pelt_wolf_01',fish:'trade_fishing'};
const pIco=id=>'<span class="pic" style="background-image:url('+ICO(PICON[id]||'inv_misc_questionmark')+')"></span>';
const pnm=t=>String(t||'').trim().replace(/\s+[+]?\d+(?:~\d+)?(?:\s*등)?$/,'');


function matTap(nm){const M=typeof D_MATID!=='undefined'?D_MATID:{},mid=M[nm]||M[String(nm).replace(/\s*(꽃잎|잎사귀)$/,'')];if(!DRP)drpLoad();return mid&&DRP&&(DRP.m[mid]||DRP.w[mid])?' tapm" data-a="matw" data-k="'+mid+'" role="button" tabindex="0':''}


const PEMO={alch:'⚗️',bs:'🔨',ench:'✨',eng:'⚙️',lw:'👜',tail:'🧵',cook:'🍳',fa:'🩹',mine:'⛏️',herb:'🌿',skin:'🔪',fish:'🎣'};
const PGRP=[['제작',['alch','bs','ench','eng','lw','tail']],['채집',['herb','mine','skin']],['보조',['cook','fa','fish']]];
const ROTEMO=[[/항상/,'♾️'],[/전투 ?전|직전|당기기/,'⏳'],[/시작|여는/,'▶️'],[/이어서|다음/,'➡️'],[/레벨부터|이후/,'🔓'],[/던전|파티/,'🏰'],[/채우|마나|회복/,'💧'],[/다치|위급|생존|급하/,'🩹'],[/광역|여럿|다수/,'💥'],[/단일|하나/,'🎯'],[/마무리|처형|끝/,'🏁'],[/펫|소환수|하수인/,'🐾'],[/쿨|폭딜|강화/,'🔥']];
const rotEmo=t=>{for(const [re,e] of ROTEMO)if(re.test(t))return e;return '•'};






const LGS=[['hit','적중 %'],['crit','치명타 %'],['exp','숙련 %'],['sp','주문력'],['heal','치유량'],['ap','전투력'],['str','힘'],['agi','민첩'],['int','지능'],['spi','정신력'],['mp5','5초당 마나'],['sta','체력'],['def','방어 숙련'],['armor','방어도']];
const RGN={US:'북미',EU:'유럽',KR:'한국',TW:'대만',CN:'중국'};
function lgMine(c){const t=statTotals(c);let a=0;SLOTS.forEach(([s])=>{const it=eqIt(c,s);if(it)a+=(+it.st.bar||0)+(+it.st.armor||0)});t.armor=a;return t}
const lgN=v=>Math.abs(v)>=100?Math.round(v).toLocaleString():String(Math.round(v*10)/10);
const LGTB=[['sum','한눈에'],['gear','장비'],['cast','기술'],['rank','순위']];
const LGL=['head','neck','shoulder','back','chest','wrist','main','off'],LGR=['hands','waist','legs','feet','ring1','ring2','trink1','trink2'];
const LGKO={head:'머리',neck:'목',shoulder:'어깨',back:'등',chest:'가슴',wrist:'손목',main:'주무기',off:'보조',hands:'손',waist:'허리',legs:'다리',feet:'발',ring1:'반지',ring2:'반지',trink1:'장신구',trink2:'장신구',ranged:'원거리'};
const LGST={empty:'비어 있는 칸이에요',same:'상위권과 같은 템이에요',near:'상위권 템과 점수가 거의 같아요',best:'가장 많이 끼는 것보다 내 것이 좋아요',chg:'바꾸면 점수가 오르는 것이 있어요',low:'상위권 템보다 낮아요 · 다른 칸부터 바꿔요',eff:'효과가 있는 칸이라 점수로 못 견줘요'};
const lgWk=s=>s.startsWith('ring')?'ring':s.startsWith('trink')?'trink':s;
const lgThr=v=>Math.max(1,Math.abs(v)*.03);
function lgGain(c,s,it,w){if(!slotsFor(it,c).includes(s))return 0;const me=eqIt(c,s),b0=sc(me,s,w,c)+(s==='main'&&it.sl==='2h'?sc(eqIt(c,'off'),'off',w,c):0),g=sc(it,s,w,c)-b0;
if(g<lgThr(b0))return 0;if(effU(me)&&(/^trink/.test(s)||g<b0*.25))return 0;return g}
function lgSlots(c,Q){const own=new Set(Object.values(c.eq||{}).map(Number)),w=wOf(c),used=new Set(),mn=eqIt(c,'main');
const L=LGL.concat(LGR,['ranged']).map(s=>{const A=((Q.g||{})[lgWk(s)]||[]).filter(x=>IT.get(x[0])&&IT.get(x[0]).ph!=='x'); if(!A.length)return null;const me=eqIt(c,s),i=me?A.findIndex(x=>x[0]===me.id):-1;
const x={s,A,me,pc:i>=0?A[i][1]:0,top:A[/2$/.test(s)&&A[1]?1:0],T:IT.get((A.find(y=>usable(IT.get(y[0]),c,60))||A[0])[0])};x.df=me?-(sc(x.T,s,w,c)-sc(me,s,w,c)-(s==='main'&&x.T.sl==='2h'&&me.sl!=='2h'?sc(eqIt(c,'off'),'off',w,c):0)):0;
x.same=i>=0&&(i<3||A[i][1]>=10);x.two=s==='off'&&!me&&!!mn&&mn.sl==='2h';if(x.same)x.top=A[i];return x}).filter(Boolean);
const ups=[];for(const x of L){if(x.two)continue;for(const y of x.A){if(y[1]<5||own.has(y[0]))continue;const it=IT.get(y[0]);if(!usable(it,c,60)||uqClash(c,y[0],x.s))continue; const g=lgGain(c,x.s,it,w);if(g>0)ups.push({x,y,g})}}
const ug=new Set(),ugOk=id=>{const q=uqOf(id);return !q||!ug.has(q)},ugAdd=id=>{const q=uqOf(id);if(q)ug.add(q)};
ups.sort((a,b)=>b.g-a.g).forEach(u=>{if(!u.x.up&&!used.has(u.y[0])&&ugOk(u.y[0])){u.x.up=u;used.add(u.y[0]);ugAdd(u.y[0])}});
for(const x of L){if(!x.me&&!x.two&&!x.up){const y=x.A.find(y=>!own.has(y[0])&&!used.has(y[0])&&usable(IT.get(y[0]),c,60)&&!uqClash(c,y[0],x.s)&&ugOk(y[0]));if(y){x.up={x,y,g:0};used.add(y[0]);ugAdd(y[0])}}
const t=lgThr(x.me?sc(x.me,x.s,w,c):0);x.st=x.two?'two':!x.me?'empty':x.up?'chg':x.same?'same':effU(x.me)||(effU(x.T)&&!(x.df>=t&&!/^trink/.test(x.s)))?'eff':x.df>=t?'best':x.df>-t?'near':'low'}
return L}
function lgGearSum(SL){const n=k=>SL.filter(x=>x.st===k).length,a=n('same')+n('near'),b=n('best'),e=n('eff'),g=n('chg')+n('empty')+n('low');
return {go:g>0,pill:g?'바꿀 칸 '+g+'개':'바꿀 칸이 없어요',h:'<i class="lgbar" aria-hidden="true">'+[['a',a],['b',b],['e',e],['c',g]].filter(x=>x[1]).map(x=>'<u class="'+x[0]+'" style="flex:'+x[1]+'"></u>').join('')+'</i><p class="lgleg">'+[['a','상위권 수준',a],['b','내 것이 더 좋음',b],['e','효과로 견줄 칸',e],['c','바꿀 칸',g]].filter(x=>x[2]).map(x=>'<span class="'+x[0]+'">'+x[1]+' <b>'+x[2]+'</b></span>').join('')+'</p>'}}
function lgStats(c,Q,role,L){if(!Q.S)return [];const hl=role==='치유',tank=role==='탱커',M=L>=55&&Object.keys(c.eq||{}).length?lgMine(c):null,w=wOf(c);const wt=k=>w[k]||(k==='hit'?w.shit||w.rhit:k==='crit'?w.scrit:0)||0;
return LGS.filter(([k])=>Q.S[k]&&Q.S[k][1]>0&&(wt(k)>0||k==='sta'||(tank&&(k==='armor'||k==='def'))||(k==='int'&&(hl||w.sp>0))||(k==='mp5'&&hl))&&!(k==='sp'&&hl)&&!(k==='heal'&&!hl)&&!(k==='armor'&&!tank)).slice(0,9).map(([k,l])=>{const [a,m]=Q.S[k],me=M?(M[k]||0):null;return {k,l,m,me,st:me==null?'':me>=m*.97?'ok':me>=a?'md':'lo'}})}
function lgCasts(W){const nm=id=>(WCL.ab[id]||['',''])[0],by={};for(const x of (W.dmg&&W.dmg.a)||[]){const n=nm(x[0]);if(n)by[n]={n,ic:WCL.ab[x[0]][1],p:x[1],c:0,u:100}}
for(const x of (W.cast&&W.cast.a)||[]){const n=nm(x[0]);if(!n)continue;const b=by[n]||(by[n]={n,ic:WCL.ab[x[0]][1],p:0,c:0,u:100});b.c=x[1];b.u=x[2];if(!b.ic)b.ic=WCL.ab[x[0]][1]}
const lo=W.dmg&&!W.dmg.f?5:1.5;const L=Object.values(by);for(const x of L)if(x.p<lo)x.p=0;const main=L.filter(x=>x.p>0).sort((a,b)=>b.p-a.p);return {main,rest:Math.max(0,100-Math.round(main.reduce((a,x)=>a+x.p,0))),etc:L.filter(x=>!x.p&&x.c>0).sort((a,b)=>b.c-a.c)}}
function lgStatH(R){const mine=R.some(x=>x.me!=null);return '<div class="lgst">'+R.map(x=>'<div class="lgq '+x.st+'"><small>'+x.l+'</small><b>'+lgN(mine?x.me:x.m)+'</b>'+(mine?'<i class="g"><u style="width:'+Math.max(3,Math.min(100,x.me/x.m*100)).toFixed(0)+'%"></u></i><em>'+(x.st==='ok'?'충분해요':lgN(x.m-x.me)+' 부족')+'</em>':'<em>상위권</em>')+'</div>').join('')+'</div>'}
const RT_SKIP=/^(자동 공격|자동 사격|발사|사격)$|해제|정화|해독|도발|태세$|변신$|질병 치료/;
function rotLog(c,C,sp){wclLoad();const W=wclOf(c.cls,c.spec),A=W&&W.cast&&W.cast.a;if(!A||!A.length)return '';const LN=new Set((C.learns||[]).map(l=>l[1]).concat(Object.values(C.talents||{}).map(v=>v[0]))),by=new Map();
for(const [id,n,p] of A){const a=WCL.ab[id];if(!a||RT_SKIP.test(a[0])||!LN.has(a[0]))continue;const o=by.get(a[0]);if(o){o.c+=n;o.p=Math.max(o.p,p)}else by.set(a[0],{n:a[0],ic:a[1],c:n,p})}
const txt=JSON.stringify([sp.open&&[sp.open.pre,sp.open.open,sp.open.cd],sp.late,sp.rot]);const L=[...by.values()].filter(x=>x.p>=50&&x.c>=.4).sort((a,b)=>b.c-a.c).slice(0,8);if(L.length<2)return '';
L.forEach(x=>{x.no=!txt.includes('['+x.n+'@')&&!txt.includes('['+x.n+']')&&!txt.includes('['+x.n+'*')});const no=L.filter(x=>x.no),mx=L[0].c;
return '<div class="card lgc rtl"><div class="lghd"><h3>상위권이 실제로 누르는 기술 <small>1분에 몇 번</small></h3><button class="lnk" data-a="csec" data-k="log">로그 분석 ›</button></div><div class="lgsk">'+L.map(x=>'<div class="lgk1'+(x.no?' no':'')+'">'+gic(x.ic)+'<span class="m"><b>'+esc(x.n)+'<em>'+lgN(x.c)+'번</em></b><i class="g"><u style="width:'+Math.max(4,x.c/mx*100).toFixed(0)+'%"></u></i><small>상위권 '+x.p+'%가 써요'+(x.no?' · <strong>위 순서엔 없어요</strong>':'')+'</small></span></div>').join('')+'</div>'
+(no.length?'<p class="note">위 순서는 '+(c.cls==='priest'&&c.spec==='discipline'?'Icy Veins':'메소드')+' 가이드예요. 표시한 '+no.length+'가지는 가이드 순서엔 없지만 상위권 절반 넘게 써요.</p>':'')+'</div>'}
function lgSkH(L){const mx=Math.max(1,...L.map(x=>x.p));return '<div class="lgsk">'+L.map(x=>'<div class="lgk1">'+(x.ic?gic(x.ic):'<span class="gic"></span>')+'<span class="m"><b>'+esc(x.n)+'<em>'+lgN(x.p)+'%</em></b><i class="g"><u style="width:'+Math.max(4,x.p/mx*100).toFixed(0)+'%"></u></i><small>'+(x.c?'1분에 '+lgN(x.c)+'번 써요':'저절로 나가요')+'</small></span></div>').join('')+'</div>'}
const lgSp=k=>{const [a,b]=k.split('/'),z=Object.keys(WCSP).find(y=>WCSP[y]===b)||b;const S=((D_CLS[a]||{}).specs||[]).find(x=>x.id===z||x.id===b);return {cls:a,sp:z,nm:(S?S.name:'')+' '+(CINFO[a]||[a])[0],ic:S&&S.icon,cc:(CINFO[a]||[])[1]||'#ccc',h:ROLE[a+'/'+z]==='치유'}};
function lgRank(e,met){const T=(WCL.tier||{})[e],B=(WCL.bt||{})[e]||{};return T?Object.entries(T).filter(([k])=>lgSp(k).h===(met==='h')).map(([k,v])=>[k,v[0]]).sort((a,b)=>b[1]-a[1]):((met==='h'?B.hps:B.dps)||[]).map(x=>[x[0],x[1]])}
function lgView(c,C,sp,L){wclLoad();if(!WCL)return '<div class="card"><p class="note">'+(DERR.wcl?'로그 자료를 못 받았어요 (인터넷 확인)':'로그 자료를 불러오는 중…')+'</p></div>';
const W=wclOf(c.cls,c.spec);if(!W)return '<div class="card"><p class="empty-st">이 특성은 로그 자료가 아직 없어요.</p></div>';
const kr=ui.lgk==='kr'&&W.kr,Q=kr?W.kr:W,nm=esc(sp.name)+' '+esc(CINFO[c.cls][0]),role=ROLE[c.cls+'/'+c.spec]||'',hl=role==='치유',tb=LGTB.some(x=>x[0]===ui.lgtb)?ui.lgtb:'sum';
const go=(k,t)=>'<button class="lnk" data-a="lgtab" data-k="'+k+'">'+t+' ›</button>',hd=(t,s,r)=>'<div class="lghd"><h3>'+t+(s?' <small>'+s+'</small>':'')+'</h3>'+(r||'')+'</div>';
let h='<div class="lgtop"><div class="t"><b>'+nm+' 상위권</b><small>'+(W.rg?Object.entries(W.rg).sort((a,b)=>b[1]-a[1]).map(([r,n])=>(RGN[r]||r)+' '+n).join(' · '):wclAt())+'</small></div><div class="lgwho">'+[['all','전체',W.n],['kr','한국',W.kr?W.kr.n:0]].map(x=>'<button class="'+((kr?'kr':'all')===x[0]?'on':'')+'" data-a="lgk" data-k="'+x[0]+'" aria-pressed="'+((kr?'kr':'all')===x[0])+'"'+(x[2]?'':' disabled')+'>'+x[1]+' <small>'+x[2]+'명</small></button>').join('')+'</div></div>'
+'<div class="lgtabs" role="tablist">'+LGTB.map(x=>'<button role="tab" aria-selected="'+(tb===x[0])+'" class="'+(tb===x[0]?'on':'')+'" data-a="lgtab" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>'+(L<58?'<p class="note kn">60레벨 레이드 기준이에요. 지금은 구경만 하고, 58레벨쯤부터 맞춰 가면 돼요.</p>':'');
const SL=lgSlots(c,Q),geared=L>=50&&SL.some(x=>x.me),GS=lgGearSum(SL);
const own=new Set(Object.values(c.eq||{}).map(Number)),mk=id=>own.has(+id)?'<em class="ok">✓ 착용</em>':ownedOf(c,+id)?'<em class="ok">✓ 가짐</em>':'';
if(tb==='sum'){const R=lgStats(c,Q,role,L),K=lgCasts(W),ok=R.filter(x=>x.st==='ok').length;h+='<div class="lgsum">';
if(R.length)h+='<div class="card lgc">'+hd(R[0].me!=null?'내 능력치':'상위권 능력치',R[0].me!=null?'상위권 가운데 값까지':'가운데 값',R[0].me!=null?'<span class="lgpill">'+ok+' / '+R.length+' 충분</span>':'')+lgStatH(R)+(R[0].me!=null?'<p class="note">장비에 붙은 값만 셌어요. 상위권 값에는 마부도 들어 있어서 조금 높아요.</p>':'')+'</div>';
{const N=geared?SL.filter(x=>x.up).sort((a,b)=>b.up.g-a.up.g).slice(0,3):SL.slice().sort((a,b)=>b.top[1]-a.top[1]).slice(0,3);
h+='<div class="card lgc">'+hd('장비','',geared?'<span class="lgpill'+(GS.go?' go':'')+'">'+GS.pill+'</span>':'')+(geared?GS.h:'')
+(N.length?'<p class="lgsb">'+(geared?'바꾸면 점수가 오르는 칸':'가장 많이 끼는 것')+'</p>'+N.map(x=>{const y=geared?x.up.y:x.top,it=IT.get(y[0]);return '<button class="lgn" data-a="info" data-k="'+it.id+'">'+(geared&&x.me?itIcon(x.me)+'<i class="ar">›</i>':'')+itIcon(it)+'<span class="m"><b class="q'+it.q+'">'+esc(it.nm)+'</b><small>'+LGKO[x.s]+' · '+esc(srcTxt(it,1))+'</small></span><em>'+(geared?'<b class="up">'+(x.up.g>0?'+'+gNum(x.up.g)+'점':'빈 칸')+'</b><small>'+y[1]+'%가 껴요</small>':y[1]+'%')+'</em></button>'}).join(''):'<p class="note">상위권이 많이 끼는 것 가운데 지금보다 점수가 높은 것이 없어요 ✓</p>')+go('gear','칸마다 보기')+'</div>'}
if(K.main.length)h+='<div class="card lgc">'+hd(hl?'치유량이 나오는 곳':'피해가 나오는 곳')+lgSkH(K.main.slice(0,4))+go('cast','기술 모두 보기')+'</div>';
{const e=Object.keys(WCL.tier||{}).includes('3349')?'3349':Object.keys(WCL.tier||{})[0];const T=Q.t&&Q.t.top&&Q.t.top[0],spl=b=>C.trees.map(t=>Object.keys(b).reduce((n,k)=>n+(C.talents[k]&&C.talents[k][1]===t?b[k]:0),0));
if(e){const A=lgRank(e,hl?'h':'d'),i=A.findIndex(x=>x[0]===c.cls+'/'+(WCSP[c.spec]||c.spec));h+='<div class="card lgc">'+hd('특성과 순위')+'<div class="lg2">'+(T?'<button class="lgbx" data-a="csec" data-k="tal"><small>가장 많이 찍는 특성</small><b>'+spl(T[1]).join(' / ')+'</b><em>'+T[0]+'%가 찍어요 ›</em></button>':'')+(i>=0?'<button class="lgbx" data-a="lgtab" data-k="rank"><small>'+esc(((WCL.bt||{})[e]||{}).n||'')+' '+(hl?'치유':'피해')+' 순위</small><b>'+(i+1)+'위</b><em>'+A.length+'개 특성 가운데 ›</em></button>':'')+'</div></div>'}}
h+='</div>'}
if(tb==='gear'){const S0=SL.find(x=>x.s===ui.lgsl)||(geared?SL.filter(x=>x.up).sort((a,b)=>b.up.g-a.up.g)[0]:null)||SL[0];
const cell=s=>{const x=SL.find(y=>y.s===s);if(!x)return '<span class="lgd none"><span class="ic empty">–</span><small>'+LGKO[s]+'</small></span>';const st=geared?x.st:'',mi=/^(same|near|best|eff|low)$/.test(st),it=mi?x.me:IT.get(x.top[0]),tx=mi?(x.pc?x.pc+'%':'내 것'):x.top[1]+'%';return '<button class="lgd st-'+st+(S0&&S0.s===s?' on':'')+'" data-a="lgslot" data-k="'+s+'" aria-pressed="'+(S0&&S0.s===s)+'" aria-label="'+LGKO[s]+' '+esc(it.nm)+' '+tx+(LGST[st]?' · '+LGST[st]:'')+'">'+itIcon(it)+(LGST[st]?'<i class="ck"></i>':'')+'<small>'+tx+'</small></button>'};
const two=/^(main|off)$/.test(S0?S0.s:''),wt=wOf(c);const dT=it=>{if(!geared||!S0.me||own.has(it.id))return '';const g=lgGain(c,S0.s,it,wt);if(g>0)return '<small class="up">바꾸면 +'+gNum(g)+'점</small>';if(effU(it)||effU(S0.me))return '<small class="ef">효과가 있어 점수로 못 견줘요</small>';if(two)return '';const d=sc(it,S0.s,wt,c)-sc(S0.me,S0.s,wt,c);return d<=-lgThr(sc(S0.me,S0.s,wt,c))?'<small class="dn">내 것보다 −'+gNum(-d)+'점</small>':'<small class="dn">점수가 거의 같아요</small>'};
const row=x=>{const it=IT.get(x[0]);return '<button class="lgo" data-a="info" data-k="'+it.id+'">'+itIcon(it)+'<span class="m"><b class="q'+it.q+'">'+esc(it.nm)+'</b><i class="g"><u style="width:'+Math.max(4,Math.min(100,x[1]))+'%"></u></i><small>'+esc(srcTxt(it,1))+'</small>'+(own.has(it.id)?'<small class="up">✓ 내가 낀 것</small>':dT(it))+'</span><em>'+x[1]+'%</em></button>'};
h+='<div class="lggear">';if(S0){const me=S0.me;
h+='<div class="card lgc">'+hd('상위권 장비창',geared?'':'칸을 눌러 보세요',geared?'<span class="lgpill'+(GS.go?' go':'')+'">'+GS.pill+'</span>':'')+(geared?GS.h:'')+'<div class="lgdoll"><div class="cl">'+LGL.map(cell).join('')+'</div><div class="md"><h4>'+LGKO[S0.s]+'</h4>'
+(geared?'<div class="mine"><small>내가 낀 것</small>'+(me?'<button class="lgo" data-a="info" data-k="'+me.id+'">'+itIcon(me)+'<span class="m"><b class="q'+me.q+'">'+esc(me.nm)+'</b><small>'+(S0.pc?'상위권 '+S0.pc+'%가 껴요':'상위권은 거의 안 껴요')+'</small>'+(LGST[S0.st]?'<small class="s-'+S0.st+'">'+LGST[S0.st]+(S0.st==='best'?' (+'+gNum(S0.df)+'점)':'')+'</small>':'')+'</span></button>':'<p class="note">비어 있어요</p>')+'</div>':'')+'<small class="tt">상위권이 낀 것</small>'+S0.A.slice(0,5).map(row).join('')+'</div><div class="cl">'+LGR.map(cell).join('')+'</div>'+(SL.some(x=>x.s==='ranged')?'<div class="bt">'+cell('ranged')+'</div>':'')+'</div></div>'}
const SE=[];[...new Set((Q.se||[]).map(x=>x[0]))].forEach(n=>{let l=-9;(Q.se||[]).filter(x=>x[0]===n).sort((a,b)=>b[1]-a[1]).forEach(x=>{if(x[2]>=5&&x[2]-l>=8){SE.push(x);l=x[2]}})});SE.sort((a,b)=>b[2]-a[2]);SE.splice(4);
const it2=id=>{const i=IT.get(+id);return i&&i.ph!=='x'?i:null},pr=(t,A)=>{const Z=(A||[]).filter(x=>it2(x[0])).slice(0,3);return Z.length?'<div class="lgcb"><h4>'+t+'</h4>'+Z.map(x=>{const a=it2(x[0]),b=x[1]&&it2(x[1]);return '<div class="lgp"><button data-a="info" data-k="'+a.id+'" aria-label="'+esc(a.nm)+'">'+itIcon(a)+'</button>'+(b?'<button data-a="info" data-k="'+b.id+'" aria-label="'+esc(b.nm)+'">'+itIcon(b)+'</button>':'')+'<span>'+esc(a.nm)+(b?'<br>'+esc(b.nm):x[1]?'<br>호드만 얻는 템':'')+'</span><em>'+x[2]+'%</em></div>'}).join('')+'</div>':''};
const cb=(SE.length?'<div class="lgcb"><h4>세트</h4>'+SE.map(x=>'<div class="lgse"><b>'+x[1]+'개</b><span>'+esc(x[0])+'<i class="g"><u style="width:'+Math.max(3,x[2])+'%"></u></i></span><em>'+x[2]+'%</em></div>').join('')+'</div>':'')+pr('장신구 짝',Q.tr)+pr('무기 짝',Q.wp);
if(cb)h+='<div class="card lgc">'+hd('같이 끼는 조합')+'<div class="lgcbs">'+cb+'</div></div>';h+='</div>'}
if(tb==='cast'){const K=lgCasts(W);h+='<div class="card lgc">'+hd(hl?'치유량이 나오는 곳':'피해가 나오는 곳','레이드 기록 '+((W.dmg||W.cast||{}).n||0)+'명')+(kr?'<p class="note">기술은 한국만 따로 셀 만큼 기록이 없어서 전체로 보여요.</p>':'')+(K.main.length?lgSkH(K.main)+(K.rest>2?'<p class="lgrest"><span>나머지 기술 모두 더해서</span><b>'+K.rest+'%</b></p>':''):'<p class="note">자료가 아직 없어요.</p>')+'</div>'
+(K.etc.length?'<div class="card lgc">'+hd('그 밖에 누르는 기술','1분에 몇 번')+'<div class="lget">'+K.etc.map(x=>'<div>'+(x.ic?gic(x.ic):'<span class="gic"></span>')+'<span class="m"><b>'+esc(x.n)+'</b>'+(x.u<60?'<small>'+x.u+'%만 써요</small>':'')+'</span><em>'+lgN(x.c)+'번</em></div>').join('')+'</div></div>':'')}
if(tb==='rank'){const B=WCL.bt||{},T=WCL.tier||{},E=[...new Set(Object.keys(B).concat(Object.keys(T)))].filter(e=>B[e]).sort((a,b)=>+a-+b);const Z=['하이잘 정상','지하굴','오닉시아의 둥지'].filter(z=>E.some(e=>B[e].z===z));
if(E.length){const e=E.includes(ui.lgb)?ui.lgb:E.includes('3349')?'3349':E[0],z=B[e].z,Ez=E.filter(x=>B[x].z===z),i=Ez.indexOf(e),met=ui.lgh==null?(hl?'h':'d'):ui.lgh,R=lgRank(e,met),pct=!T[e],mx=Math.max(1,...R.map(x=>x[1])),mkk=c.cls+'/'+(WCSP[c.spec]||c.spec),mi=R.findIndex(x=>x[0]===mkk),D=B[e].dur||(WCL.dur||{})[e];const nv=d=>Ez[(i+d+Ez.length)%Ez.length];const f=v=>pct?v+'%':Math.round(v).toLocaleString();
const N=ui.lgt?R.length:7,ln=(x,j)=>{const s=lgSp(x[0]);return '<div class="lgrk'+(x[0]===mkk?' me':'')+'" style="--cc:'+s.cc+'"><em>'+(j+1)+'</em>'+(s.ic?gic(s.ic):'<span class="gic"></span>')+'<span class="m"><b>'+esc(s.nm)+'</b><i class="g"><u style="width:'+Math.max(3,x[1]/mx*100).toFixed(0)+'%"></u></i></span><b class="v">'+f(x[1])+'</b></div>'};
h+='<div class="card lgc"><div class="lgseg">'+Z.map(x=>'<button class="'+(x===z?'on':'')+'" data-a="lgb" data-k="'+(E.filter(y=>B[y].z===x).find(y=>T[y])||E.find(y=>B[y].z===x))+'">'+esc(x)+'</button>').join('')+'</div>'
+'<div class="lgboss">'+(Ez.length>1?'<button data-a="lgb" data-k="'+nv(-1)+'" aria-label="앞 우두머리">‹</button>':'')+'<button class="n" data-a="lgbo" data-k="1" aria-expanded="'+!!ui.lgbo+'"'+(Ez.length>1?'':' disabled')+'><b>'+esc(B[e].n)+'</b><small>'+(D?'보통 '+Math.floor(D/60)+'분 '+(Math.round(D)%60)+'초':'')+(Ez.length>1?' · '+(i+1)+' / '+Ez.length+' ▾':'')+'</small></button>'+(Ez.length>1?'<button data-a="lgb" data-k="'+nv(1)+'" aria-label="다음 우두머리">›</button>':'')+'</div>'
+(ui.lgbo&&Ez.length>1?'<div class="lgbs">'+Ez.map(x=>'<button class="'+(x===e?'on':'')+'" data-a="lgb" data-k="'+x+'">'+esc(B[x].n)+'</button>').join('')+'</div>':'')+'</div>'
+'<div class="card lgc">'+hd('특성 순위',pct?'100명 안에 든 비율':'초당 '+(met==='h'?'치유량':'피해량'),'<div class="lgwho">'+[['d','딜·탱'],['h','치유']].map(x=>'<button class="'+(met===x[0]?'on':'')+'" data-a="lgh" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>')
+(mi>=0?'<div class="lgme"><b>'+(mi+1)+'위</b><span>'+nm+'<small>'+(mi===0?'이 우두머리에서 가장 높아요':'1위 '+esc(lgSp(R[0][0]).nm)+' '+f(R[0][1])+' · 나 '+f(R[mi][1]))+'</small></span></div>':'')
+(R.length?R.slice(0,N).map(ln).join('')+(mi>=N?'<p class="lgdot">⋯</p>'+ln(R[mi],mi):''):'<p class="note">이 우두머리는 아직 기록이 적어요.</p>')
+(R.length>7?'<button class="lnk" data-a="lgt" data-k="1">'+(ui.lgt?'접기':R.length+'개 특성 모두 보기')+'</button>':'')+'<p class="note">잘하는 사람들끼리 견준 값이에요. 특성을 고르는 기준보다는 참고로 봐 주세요.</p></div>'}}
return h+'<p class="mute src">'+wclAt()+' 와우로그 공개 순위 · 지역마다 많아야 100명, 한국은 특성마다 5명 · 이름과 서버는 저장하지 않아요 · 매주 목요일 새벽에 새로 받아요 · <a href="https://forever.warcraftlogs.com/" target="_blank" rel="noopener">Warcraft Logs ↗</a></p>'}

const TICO=n=>/^\d+$/.test(String(n))?'https://forg.gg/wow/forever/icons/'+n+'.jpg':ICO(n);


function wclTalHead(c,C,sp,W,bi,M,used){const spl=b=>C.trees.map(t=>Object.keys(b).reduce((n,k)=>n+(C.talents[k]&&C.talents[k][1]===t?b[k]:0),0)).join('/');const B=W.t.top[bi][1];
const df=used?[...new Set([...Object.keys(B),...Object.keys(M)])].filter(k=>C.talents[k]&&(B[k]||0)!==(M[k]||0)).length:0;
return '<p class="note">레이드 상위 <b>'+W.t.n+'명</b>이 실제로 찍은 특성이에요.'+(used?df?' 내 특성과 다른 칸 <b>'+df+'개</b>':' <b>내 특성과 똑같아요 ✓</b>':'')+'<br><small class="mute">'+wclSrc()+'</small></p>'
+'<div class="wtb">'+W.t.top.map((x,i)=>'<button class="'+(i===bi?'on':'')+'" data-a="tlb" data-k="'+i+'"><small>'+(x[2]?'한국 '+W.kr.n+'명':i?(i+1)+'위 빌드':'가장 많이')+'</small><b>'+spl(x[1])+'</b><span>'+x[0]+'%</span>'+(i?'<em>1위와 '+[...new Set([...Object.keys(x[1]),...Object.keys(W.t.top[0][1])])].filter(k=>(x[1][k]||0)!==(W.t.top[0][1][k]||0)).length+'칸 달라요</em>':'<em>기준</em>')+'</button>').join('')+'</div>'
+'<div class="tcbtn"><button class="btn sm ghost" data-a="tlbc">이 빌드를 직접 찍기로 옮기기</button></div>'}




const skKey=(lv,l)=>lv+'|'+l[1]+'|'+l[2];



const PF_CAP=[75,150,225,300];
const PF_REQ=[[5,0],[10,50],[20,125],[35,200]];
const PF_VN={'굵은 실타래':'재봉 용품','가는 실타래':'재봉 용품','비단 실타래':'재봉 용품','큰 비단 실타래':'재봉 용품','룬문자 실타래':'재봉 용품','적색 염료':'재봉 용품','주황색 염료':'재봉 용품','녹색 염료':'재봉 용품',
'유리 약병':'연금술 용품','가연 약병':'연금술 용품','수정 약병':'연금술 용품','약한 융해촉진제':'대장 용품','강한 융해촉진제':'대장 용품','소금':'가죽세공 용품',
'부드러운 양념':'요리 재료','매운 양념':'요리 재료','독특한 양념':'요리 재료','빈 양피지':'기계공학 용품','기술자의 잉크':'기계공학 용품','큰지렁이':'낚시 용품','피노 누아 와인':'여관','썬더 에일 맥주':'여관',
'마법의 티끌':'마법부여 용품','구리마법막대':'마법부여 용품'};
const PF_VID={'수정 약병':8925};
const PF_OTHER={'지혜의 비약':'연금술','철제 죔쇠':'대장기술','룬무늬 두루마리':'재봉술','정제된 깊은바다 소금':'소금 분쇄기(가죽세공)','은마법막대':'대장기술','금마법막대':'대장기술','진은마법막대':'대장기술','아케이나이트 마법막대':'대장기술'};
const PF_SUB={tail:{'양모 두루마리':[['양모 옷감',3]],'비단 두루마리':[['비단 옷감',4]]},bs:{'일반 연마석':[['일반 암석',2]],'단단한 연마석':[['큰 암석',3]],'견고한 연마석':[['견고한 암석',4]],'강도 높은 연마석':[['강도 높은 암석',4]]}};
const PF_HERB=/^(평온초|평화꽃|은엽수잎?|뱀뿌리|마법초( 꽃잎)?|쇠풀|찔레가시|갈래물풀|생채기풀|야생 철쭉|무덤이끼|왕꽃잎풀|토끼엉겅퀴풀|생명의 뿌리|흐린 나뭇잎|황금가시|카드가의 수염|화염꽃|보라 연꽃|태양풀|그롬의 피|유령버섯|황금 산삼|꿈풀|역병초|은초롱이끼|얼음송이)$/;


const pfId=nm=>PF_VID[nm]||(typeof D_MATID!=='undefined'&&D_MATID[nm])||0;


function pfSk(c,P){const L=(c.profLv||{})[P.ko];const g=Array.isArray(L)?+L[0]||0:+L||0;const mx=Array.isArray(L)?+L[1]||0:0;const m=+((c.pfSk||{})[P.ko])||0;const v=Math.max(g,m);return {v:v||(g||m?v:null),g,m,mx,has:!!(g||m)}}

let PFRT=null,PFRTL=false,PFRTC={};


const pfP=(co,k)=>!co||k>=co[3]?0:k<co[1]?1:(co[3]-k)/(co[3]-co[1]);
const pfCol=(co,k)=>!co?'':k<co[1]?'o':k<co[2]?'y':k<co[3]?'g':'x';


let PFUC=null;


const PF_SK=['wh','wt','iv','wp','m','mb'];













const pfWay=(z,xy)=>{const [x,y]=String(xy||'').split(',').map(Number);return isFinite(x)&&isFinite(y)&&x>0&&y>0&&x<100&&y<100?'/way '+z+' '+x.toFixed(1)+' '+y.toFixed(1):''};

const PF_HOME={human:'스톰윈드',dwarf:'아이언포지',gnome:'아이언포지',nightelf:'다르나서스'};


const pfLearn=(l,k)=>!l?'':l==='a'?'처음부터 알아요':l[0]==='t'?'교관'+(l.length>1?' · 숙련 '+l.slice(1)+'쯤':''):(k||'도안')+' 필요'+(l.length>1?' · 숙련 '+l.slice(1):'');
const pfKn=(P,S)=>(S&&S[7]&&S[7].k)||(P&&P.id==='ench'?'주문식':'도안');



const pfBare=n=>String(n||'').replace(/^(도면|도안|조제법|제조법|주문식|설계도|요리법): /,'');
const pfGc=cp=>cp>=1e5?Math.round(cp/1e4).toLocaleString()+'골드':cp>=1e4?(cp/1e4).toFixed(1).replace(/\.0$/,'')+'골드':Math.max(1,Math.round(cp/100))+'실버';
const PFRSC=new WeakMap();




function pfFirst(c){if(!c||!c.cls)return '';const cl=['priest','mage','warlock'].includes(c.cls),pl=['warrior','paladin'].includes(c.cls);
const A=cl?['tail','ench','천 옷을 만들어 입고, 남는 옷은 마력 추출로 마부 재료가 돼요']:pl?['mine','bs','캔 광석으로 판금과 무기를 만들어요']:['skin','lw','잡은 짐승 가죽으로 내 옷을 만들어요'];
const B=['herb',pl||cl?'mine':'skin','캐서 경매장에 팔아요 · 재료비가 안 들어 첫 말값 모으기 좋아요'];
const nm=id=>PROFS.find(p=>p.id===id);const card=(t,X)=>{const a=nm(X[0]),b=nm(X[1]);if(!a||!b)return '';return '<div class="pff1"><small>'+t+'</small><div>'+[a,b].map(p=>'<button data-a="pf" data-k="'+p.id+'">'+pIco(p.id)+esc(p.ko)+'</button>').join('<i>+</i>')+'</div><p>'+X[2]+'</p></div>'};
return '<div class="card pff"><h3>처음이면 이 조합</h3><p class="note">주 전문기술은 두 개까지예요. 요리·응급치료·낚시는 따로 다 배울 수 있어요.</p><div class="pffg">'+card('내 장비 만들기',A)+card('돈 모으기',B)+'</div></div>'}










let PFRC=null;
const PF_RS=[['t','🎓','교관'],['v','🛒','상인'],['d','⚔️','드롭'],['w','🌍','월드 드롭'],['r','🤝','평판'],['q','📜','퀘스트'],['o','🎣','낚시·소매치기'],['c','🛠️','다른 기술로 제작'],['u','❔','안 알려짐']];
const PF_XSU=['https://conquestcapped.com/guides/wow-forever/wow-forever-new-recipes/','https://www.method.gg/wow-forever/all-engineering-recipes-and-best-engineering-items-in-wow-forever','https://www.magicgameworld.com/?p=149598','https://www.warcrafttavern.com/forever/guides/feast-of-winter-veil/','https://warcraft.wiki.gg/wiki/Master_Craftsman_Omarion','https://warcraft.wiki.gg/wiki/Recipe:_Thistle_Tea'];
const PF_XSN=['conquestcapped','Method','magicgameworld','Warcraft Tavern','warcraft.wiki','warcraft.wiki'];
const PF_XS={273113:['d','골렘 군주 아젤마크 · 검은바위 나락 · 약 4%',0],249519:['d','모르 그레이후프 · 검은바위 첨탑 상층 · 약 17%',0],273116:['d','나나야 · 구체자의 정원 · 약 4%',0],
264213:['d','어둠괴철로단 지질학자',1],264210:['d','투자개발회사 광부',1],264212:['d','돌주먹일족 주술사',1],264214:['d','검은무쇠 지질학자',1],273117:['d','에즈라 그림 · 스트라솔름 · 약 4%',0],
18235:['d','검은바위 나락 제작소 · 골렘 군주 아젤마크 근처 바닥에서 줍기 (한 곳에서만 확인)',2],
34262:['v','겨울맞이 축제 상인 · 50실버',3],34261:['v','겨울맞이 축제 상인(호드) · 50실버',3],34319:['v','겨울맞이 축제 상인(얼라이언스)',3],
22698:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],22697:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],22695:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],22694:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],22684:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],22687:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 매우 우호적',4],
22696:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 확고한 동맹',4],22692:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 확고한 동맹',4],22685:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 확고한 동맹',4],22686:['r','거장 오마리온 · 빛의 희망 예배당 · 은빛 여명회 확고한 동맹',4],
273124:['d','남작부인 아나스타리 · 스트라솔름 · 약 7%',0],254140:['d','독고름 누더기골렘 · 스트라솔름 · 약 4%',0],7678:['q','도적 퀘스트 「클라벤의 탑」 보상(얼라이언스)',5],
273115:['d','병참장교 지그리스 · 검은바위 첨탑 하층 · 약 4.5%',0],273118:['d','학자 테올렌 크라스티노브 · 스칼로맨스 · 약 3.7%',0],273097:['d','유물 수호자 · 발굴 현장: 저습지 · 약 7%',0],
273122:['d','사자 화염채찍 · 검은바위 나락 · 약 3.6% (사이트가 짐작으로 적음)',0]};
const PF_XK={d:['wdr','⚔️','드롭','kdr'],r:['wqs','🤝','평판','krp'],v:['wv','🎄','축제 상인','kv'],q:['wqs','📜','퀘스트','kqs']};
const pfXsTag=R=>{const X=R&&PF_XS[R.id];if(!X)return null;const k=PF_XK[X[0]];return [k[0],k[1]+' '+X[1].split(' · ').slice(0,X[0]==='r'?1:2).join(' · ')]};
const pfXsSrc=X=>'<a href="'+PF_XSU[X[2]]+'" target="_blank" rel="noopener">'+PF_XSN[X[2]]+' ↗</a>';
const pfRcOn=P=>P&&(P.k!=='g'&&P.id!=='fish'||P.id==='mine');
const pfCur=c=>PROFS.find(p=>p.id===ui.pf)||PROFS.find(p=>(c.profs||[]).includes(p.ko))||PROFS[0];



const pfXFv=x=>x.ns?x.sid>=1000000:x.id>=200000;
const pfMkNm=(id,R)=>{const b=ahIt(id);return b&&b.nm&&/[가-힣]/.test(b.nm)?b.nm:String(R&&R.nm||'').replace(/^[^:：]+[:：]\s*/,'')||ahNm(id)};
const pfXNm=(x,R)=>x.ns?x.nm:x.sn||pfMkNm(x.id,R);
const pfXIco=x=>{if(!x.ns)return ahIco(x.id);const u=x.ic&&x.ic!=='temp'?ahIcU(x.ic):'';return '<span class="ahic qc"'+(u?' style="background-image:url('+u+')"':'')+'></span>'};
const pfXQc=x=>{const b=!x.ns&&ahIt(x.id);return b?AH_QC[b.q]||'qc':'qc'};
const pfRcKey=s=>String(s||'').toLowerCase().replace(/\s+/g,'');
const pfHi=()=>ui.pfsort!=='lo';
const pfSortBy=(L,lv)=>L.slice().sort((a,b)=>pfHi()?lv(b)-lv(a):lv(a)-lv(b));
const pfSortBtn=()=>'<button class="pfsort" data-a="pfsort">'+(pfHi()?'⬇️ 높은 숙련부터':'⬆️ 낮은 숙련부터')+'<small>바꾸기</small></button>';
const pfRcF=(L,o)=>L.filter(x=>(!o.f||o.f==='all'||(o.f==='rare'?x.rare:!x.rare))&&(!o.fv||x.fv)&&(!o.s||o.s==='all'||x.K.has(o.s))&&(!o.mine||o.PL[x.key])&&(!o.rec||pfMine(o.c,x)));
const pfRcNm=x=>x.kd==='r'?x.R.nm||ahNm(x.rid):pfXNm(x.x,null);
const pfRcHay=x=>pfRcKey(pfRcNm(x)+' '+x.mk.map(m=>pfXNm(m,x.R)+(m.ns?'':' '+pfMkNm(m.id,x.R))).join(' ')+' '+(x.x.m||[]).map(([id])=>ahNm(id)).join(' '));
let PFREC=null;

const pfSpNm=k=>{const [cl,sp]=String(k).split('/');const cn=(typeof CINFO!=='undefined'&&CINFO[cl]||[cl])[0];if(!sp)return cn;const S=(typeof D_CLS!=='undefined'&&D_CLS[cl]||{specs:[]}).specs.find(x=>x.id===sp);return (S?S.name+' ':'')+cn};
const pfRecOf=x=>{const R=pfRecMap(),o=[];x.mk.forEach(m=>{if(!m.ns)(R.get(m.id)||[]).forEach(r=>{if(!o.some(y=>y.k===r.k&&y.m===r.m))o.push(r)})});return o};
const pfMine=(c,x)=>{if(!c||!c.cls)return null;const R=pfRecOf(x);return R.find(r=>r.m===1&&r.k===c.cls+'/'+c.spec)||R.find(r=>r.m===2&&r.k===c.cls)||null};
const pfPl=c=>c&&c.pfPlan&&typeof c.pfPlan==='object'?c.pfPlan:{};
const PF_BR=[[225,'225–300','장인','👑'],[150,'150–224','전문','🎖️'],[75,'75–149','숙련','🛠️'],[1,'1–74','수습','🔰']];
const pfBrOf=lv=>Math.max(0,PF_BR.findIndex(b=>(lv||1)>=b[0]));

const pfSrcChip=W=>'<i class="pfsc ahlrn w '+W[0]+'" title="'+esc(W[1])+'">'+esc(String(W[1]).split(' · ')[0].replace('얻는 곳 아직 안 알려짐','안 알려짐'))+'</i>';
const pfPrChip=h=>h&&!/ none"/.test(h)?h:'';
const pfMatIco=(ic,nm,q)=>'<span class="pfmi" title="'+esc(nm)+' ×'+q+'">'+ic+'<em>'+q+'</em></span>';
const pfMatsI=m=>(m||[]).length?'<span class="pfmis">'+m.slice(0,5).map(([id,q])=>pfMatIco(ahIco(id),ahNm(id),q)).join('')+'</span>':'';
const pfGOpen=(gk,d)=>{const o=(ui.pfgo||{})[gk];return o==null?d:!!o};








const pfEnSeg=()=>ui.pfrseg==='it'?'it':'en';


const EN_SL={ne:'목',ba:'망토',ch:'가슴',wr:'손목',ha:'손',fe:'발',w1:'무기',w2:'양손 무기',sd:'방패',oh:'보조장비'};
const EN_SLO=['ne','ba','ch','wr','ha','fe','w1','w2','sd','oh'];
const EN_RS=[['t','🎓','교관'],['v','🛒','상인'],['d','⚔️','드롭'],['w','🌍','월드 드롭'],['r','🤝','평판'],['q','📜','퀘스트'],['o','🎣','낚시·소매치기'],['x','🚫','못 얻음'],['u','❔','안 알려짐']];
const enPl=c=>c&&c.enPlan&&typeof c.enPlan==='object'?c.enPlan:{};


let ENPL=null;

let ENRC=null;
const enSpNm=(k,lb)=>k==='priest/discipline'?'수양 사제':String(lb||'').replace(/\([^)]*없어요\)/,'').trim();

const enRecOf=e=>(enRecMap().get(e.i)||[]);
const enMyKey=c=>c&&c.cls&&c.spec?c.cls+'/'+c.spec:'';
const enMyNm=c=>{const v=(ENCH.ms||{})[enMyKey(c)];return v?enSpNm(enMyKey(c),v[1]):''};
const enMine=(c,e)=>enRecOf(e).find(x=>x.k===enMyKey(c))||null;
const EN_SLI={ne:'📿',ba:'🧣',ch:'👕',wr:'⌚',ha:'🧤',fe:'👢',w1:'🗡️',w2:'⚔️',sd:'🛡️',oh:'📖'};

const enMIc=m=>'<span class="pic xs"'+(m&&m[1]?' style="background-image:url('+ICO(m[1])+')"':'')+'></span>';



const enPfF=(L,o)=>L.filter(x=>(!o.f||o.f==='all'||(o.f==='rare'?x.rare:!x.rare))&&(!o.s||o.s==='all'||x.K.has(o.s))&&(!o.sl||o.sl==='all'||x.e.s===o.sl)&&(!o.mine||o.PL[x.e.i])&&(!o.rec||enMine(o.c,x.e)));


const GSTAT={STRENGTH:'str',AGILITY:'agi',STAMINA:'sta',INTELLECT:'int',SPIRIT:'spi',ATTACK_POWER:'ap',RANGED_ATTACK_POWER:'ap',SPELL_POWER:'sp',SPELL_DAMAGE_DONE:'sp',SPELL_HEALING_DONE:'heal',MANA_REGENERATION:'mp5',POWER_REGEN0:'mp5',DEFENSE_SKILL_RATING:'def',BLOCK_VALUE:'block',DAMAGE_PER_SECOND:'dps'};
const INV_SLOT={1:'head',2:'neck',3:'shoulder',15:'back',5:'chest',9:'wrist',10:'hands',6:'waist',7:'legs',8:'feet',11:'ring1',12:'ring2',13:'trink1',14:'trink2',16:'main',17:'off',18:'ranged'};
function wskCs(n){n=String(n||'');const two=/양손|Two-?Handed/i.test(n);const R=[[/석궁|Crossbow/i,18],[/마법봉|Wand/i,19],[/투척|Thrown/i,16],[/단검|Dagger/i,15],[/장착|Fist/i,13],[/지팡이|Stav|Staff/i,10],[/장창|Polearm/i,6],[/총|Gun/i,3],[/활|Bow/i,2],[/도끼|Axe/i,two?1:0],[/둔기|Mace/i,two?5:4],[/검|Sword/i,two?8:7]];
for(const [r,v] of R)if(r.test(n))return v;return null}
function impParse(txt){txt=txC(String(txt||'')); const all=[...(txt||'').matchAll(/WFH([12]);/g)];const m=all[all.length-1];if(!m)return null;const ver=+m[1];
const f=txt.slice(m.index).split(';').map(x=>x.trim());if(f.length<9)return null;if(!f[1]&&!(+f[4]>0))return null;
const sec={};let lastK='';f.slice(7).forEach(x=>{const y=x.replace(/\s+/g,'');const k=y.match(/^([A-Z]):/);if(!k)return;lastK=k[1];let v=y.slice(2);if('DLEKBTXSGU'.includes(k[1]))v=v.replace(/[^0-9a-zA-Z.*:,~\-].*$/,'');sec[k[1]]=v});
const d=[];let cur=0;(sec.D||'').split('.').filter(Boolean).forEach(x=>{if(x[0]==='~'){const n=Math.min(parseInt(x.slice(1),36)||0,3e4-d.length) ;for(let k=0;k<n;k++){cur+=1;d.push(cur)}return}const v=parseInt(x,36);if(!isNaN(v)){cur+=v;d.push(cur)}});
const l=(sec.L||'').split('.').filter(Boolean).map(x=>{const [a,ob]=x.split(':');const id=parseInt(a.replace('*',''),36);
return {id,done:a.endsWith('*'),obj:ob?ob.split(',').map(o=>o.split('-').map(Number)).filter(o=>o.length===2&&!isNaN(o[1])):[]}}).filter(x=>!isNaN(x.id));
const eq=(sec.E||'').split('.').filter(Boolean).map(x=>{const [sl,id]=x.split('-');return [INV_SLOT[+sl],parseInt(id,36)]}).filter(x=>x[0]&&x[1]>0);
const pf=(sec.P||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return [a[0],+a[1]||0,+a[2]||0]}).filter(x=>x[0]);
const eqv=sec.V==null?null:{};(sec.V||'').split('.').filter(Boolean).forEach(x=>{const [sl,id,nm,ss]=x.split('~');const s=INV_SLOT[+sl];const n=parseInt(id,36);if(!s||!(n>0))return;const st={};(ss||'').split(',').forEach(p=>{const [k,v]=p.split(':');const m=GSTAT[k];if(m&&+v)st[m]=+((st[m]||0)+ +v/10).toFixed(2)});eqv[s]={id:n,nm:(nm||'').replace(/_/g,' '),st}});
const tl=sec.T?sec.T.split('-').map(Number).filter(x=>!isNaN(x)):[];
const tuP=t=>(t||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return {t:+a[0],r:+a[1],c:+a[2],k:+a[3],ic:a[4]&&a[4]!=='0'?parseInt(a[4],36):0}}).filter(x=>x.t>0&&x.r>0&&x.k>0);const tu=tuP(sec.U);
const zz=(sec.Z||'').split('~');const z=sec.Z&&zz.length>=3?{act:+zz[0]||1,tl:zz[1].split('-').map(Number).filter(x=>!isNaN(x)),tu:tuP(zz[2])}:null;
const xp=sec.X?sec.X.split('-').map(Number):null;
const items=t=>{const o={};(t||'').split('.').filter(Boolean).forEach(x=>{const [a,b]=x.split('-');const id=parseInt(a,36);if(id>0)o[id]=(o[id]||0)+(+b||1)});return o};
const S=sec.S?sec.S.split('-').map(Number):null;
const rp=(sec.R||'').split('.').filter(Boolean).map(x=>{ const m=/^(\d+)-(\d+)-(-?\d+)-(.*)$/.exec(x);if(m)return {id:+m[1],st:+m[2],val:+m[3],nm:m[4].replace(/_/g,' ').replace(/\s{2,}/g,' ')};const a=x.split('-');return {id:+a[0]||0,st:+a[1]||0,val:+a[2]||0,nm:(a.slice(3).join('-')||'').replace(/_/g,' ')}}).filter(r=>r.nm&&r.st);
const ws=(sec.W||'').split(',').filter(Boolean).map(x=>{const a=x.split(':');return [wskCs(a[0]),+a[1]||0,+a[2]||0,a[0]]}).filter(x=>x[0]!=null);
const al=(sec.A||'').split('.').filter(Boolean).map(x=>{const a=x.split('-');return {name:a[0],cls:(a[1]||'').toLowerCase(),lv:+a[2]||1,race:(a[3]||'').toLowerCase()}}).filter(a=>a.name&&CINFO[a.cls]);
const MN={};(sec.M||'').split('^').filter(Boolean).forEach(x=>{const i=x.indexOf('=');if(i>0)MN[x.slice(0,i)]=x.slice(i+1).replace(/_/g,' ')});
const gp=t=>{const a=(t||'').split(',');if(a.length<3||!MN[a[0]])return null;const x=+a[1]/10,y=+a[2]/10;return x>0&&x<100&&y>0&&y<100?[zn(MN[a[0]]),+x.toFixed(1),+y.toFixed(1)]:null};
const gq=(sec.Q||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');return {id:parseInt(a[0],36),ph:a[1]==='t'?'t':'o',o:gp(a[2]),w:gp(a[3]),t:(a[4]||'').replace(/_/g,' ').replace(/\uFFFD+$/,'').trim() }}).filter(x=>x.id>0&&(x.o||x.w));
const ent=(sec.N||'').split('.').filter(Boolean).map(e=>{const i=e.indexOf('-');if(i<0)return null;const p=gp(e.slice(0,i));const c=+(e.slice(0,i).split(',')[3])||1;return p?{z:p[0],x:p[1],y:p[2],c,n:e.slice(i+1).replace(/_/g,' ')}:null}).filter(Boolean);
const obs=(sec.O||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');const id=parseInt(a[0],36);const p=gp(a[2]);return id>0&&p&&(a[1]==='g'||a[1]==='r')?{id,k:a[1],p}:null}).filter(Boolean);
const qlv={};(sec.Y||'').split('.').filter(Boolean).forEach(e=>{const a=e.split('-');const id=parseInt(a[0],36),lv=+a[1];if(id>0&&lv>0&&lv<=60)qlv[id]=Math.min(qlv[id]||99,lv)});
const qop=(sec.J||'').split('.').filter(Boolean).map(e=>{const a=e.split('-');const id=parseInt(a[0],36),j=+a[1];const pts=a.slice(2).map(gp).filter(Boolean);return id>0&&j>0&&pts.length?{id,j,pts}:null}).filter(Boolean);
const thin=sec.X!=null&&!(xp&&xp[1]>0)&&!eq.length;
return {ver:sec.S||sec.B||sec.R?3:ver,name:f[1],realm:f[2],cls:(f[3]||'').toLowerCase(),lv:+f[4]||0,race:(f[5]||'').toLowerCase(),fac:f[6],done:d,log:l,eq,eqv,pf,tl,tu,z,xp:xp&&xp.length>=2&&xp[1]>0?{cur:xp[0],max:xp[1],rest:xp[2]||0}:null,
sess:S&&S.length>=4?sessFix({xp:S[0],secs:S[1],hx:S[2],hs:S[3]}):null,gold:sec.G&&!(thin&&+sec.G===0)?+sec.G:null,bag:sec.B!=null&&!(thin&&!sec.B)?items(sec.B):null,bank:sec.K?items(sec.K):null,rep:rp,alts:al,wsk:sec.W!=null&&!(thin&&!ws.length)?ws:null,thin,tuSeen:sec.U!=null, cut:ver===2&&('DLEPTU'.includes(lastK)||(sec.U!=null&&!'FMVJ'.includes(lastK))||(sec.Y!=null&&sec.J==null)|| (sec.Z!=null&&sec.J==null)),taxi:sec.F!=null?sec.F.split('^').filter(Boolean):null,gq,ent,obs,qlv,qop}}
function impTal(cls,tu){const C=D_CLS[cls];if(!C||!tu||!tu.length)return null;const T=Object.entries(C.talents);const M={};let miss=0;
tu.forEach(x=>{const tree=C.trees[x.t-1];let e=T.find(([k,v])=>v[1]===tree&&v[5]===x.r&&v[6]===x.c);if(!e&&x.ic)e=T.find(([k,v])=>v[1]===tree&&String(v[3])===String(x.ic));if(!e){miss++;return}M[e[0]]=Math.min(e[1][2],x.k)});
return {r:M,miss,n:Object.values(M).reduce((a,b)=>a+b,0)}}
function impSpec(c,P){if(!P.tl||!P.tl.length)return null;const tot=P.tl.reduce((a,b)=>a+b,0);if(tot<10)return null;const i=P.tl.indexOf(Math.max(...P.tl));const C=D_CLS[c.cls];if(!C)return null;
if(c.cls==='druid'){if(i===1)return /^feral/.test(c.spec)?c.spec:'feral-cat';return [C.specs[0].id,null,C.specs[3]&&C.specs[3].id][i]||null}
return C.specs[i]?C.specs[i].id:null}
const impClsBad=(P,c)=>!!(P&&c&&P.cls&&c.cls&&CINFO[P.cls]&&P.cls!==c.cls);




function impApply(c,P,o){o=o||{};const U={eq:o.eq!=null?o.eq:ui.impEq,sp:o.sp!=null?o.sp:ui.impSp,tl:o.tl!=null?o.tl:ui.impTl,alt:o.alt!=null?o.alt:ui.impAlt};
if(P.realm)c.realm=P.realm;
c.mq=c.mq||{};c.dq=c.dq||{};let n=0;const dqIds=new Set(DGS.flatMap(d=>d.q.map(q=>+q.id)));P.done.forEach(id=>{if(!c.mq[id]){c.mq[id]=1;n++}if(dqIds.has(id))c.dq[id]=1});
if(P.cut){c.imported=Object.assign({},c.imported||{},{t:Date.now(),n:P.done.length,v:P.ver,cls:P.cls||c.cls,nm:String(P.name||'').trim()||undefined});return {n,extra:[]}}
if(!P.cut&&(!P.thin||P.log.length)){c.ql={};c.qp={};P.log.forEach(x=>{c.ql[x.id]=x.done?2:1;if(x.obj.length)c.qp[x.id]=x.obj})}if(P.lv>0&&P.lv<=60)c.lv=P.lv;c.imported={t:Date.now(),n:P.done.length,v:P.ver,cls:P.cls||c.cls,nm:String(P.name||'').trim()||undefined} ;if(P.tuSeen&&!P.tu.length&&!P.thin&&P.lv>=10)c.imported.nt=1;
const extra=[];if(P.eq.length&&U.eq&&!P.cut){const ne={};P.eq.forEach(([sl,id])=>{if(IT.has(id))ne[sl]=id});c.eq=ne;extra.push('장비 '+Object.keys(ne).length+'칸');
if(P.eqv){c.eqv={};for(const sl in ne){const v=P.eqv[sl];if(v&&v.id===ne[sl]&&varDiff(IT.get(v.id),v.nm,v.st))c.eqv[sl]={id:v.id,nm:v.nm||undefined,st:v.st}}const nv=Object.keys(c.eqv).length;if(nv)extra.push('게임 능력치로 맞춘 장비 '+nv+'칸')}}
const s1o=c.spec,s2o=c.spec2;if(!P.cls||P.cls===c.cls){
const act=impSpec(c,P),oth=P.z?impSpec(c,{tl:P.z.tl}):null;const L2=Math.max(c.lv||1,P.lv||1)>=40;
const pg2=L2&&act&&act!==c.spec&&((c.spec2&&act===c.spec2)||(oth&&oth===c.spec));
const Ta=U.tl!==false?impTal(c.cls,P.tu):null,To=U.tl!==false&&P.z?impTal(c.cls,P.z.tu):null;const now=Date.now();
if(pg2){if(U.sp&&act!==c.spec2){c.spec2=act;extra.push('둘째 특성')}if(Ta&&Ta.n){c.tal2={cls:c.cls,r:Ta.r,src:'game',at:now};ui.tlv='me';extra.push('둘째 특성 '+Ta.n+'점')}if(To&&To.n){c.tal={cls:c.cls,r:To.r,src:'game',at:now};extra.push('첫째 특성 '+To.n+'점')}c.dsAct=2}
else{if(U.sp&&act&&act!==c.spec){c.spec=act;extra.push('특성')}if(Ta&&Ta.n){c.tal={cls:c.cls,r:Ta.r,src:'game',at:now};ui.tlv='me';extra.push('내 특성 '+Ta.n+'점')}
if(L2&&oth&&oth!==c.spec){if(U.sp&&c.spec2!==oth){c.spec2=oth;extra.push('둘째 특성')}if(To&&To.n&&c.spec2===oth){c.tal2={cls:c.cls,r:To.r,src:'game',at:now};extra.push('둘째 특성 '+To.n+'점')}}
if(L2&&c.spec2)c.dsAct=1}}
rmgSp(c,s1o,s2o);
if(P.wsk&&P.wsk.length){ c.wsk={};P.wsk.forEach(w=>{c.wsk[w[0]]=[w[1],w[2]]});extra.push('무기 숙련 '+P.wsk.length+'개')}else if(P.wsk&&!c.wsk)c.wsk={};
if(P.taxi&&P.taxi.length){c.taxi=P.taxi;extra.push('비행 경로 '+P.taxi.length+'곳')}
if(P.gq&&P.gq.length){DB.gq=DB.gq||{};P.gq.forEach(x=>{DB.gq[x.id]={ph:x.ph,o:x.o,w:x.w,t:x.t,at:Date.now()}});extra.push('게임 퀘스트 위치 '+P.gq.length+'개')}
if(P.ent&&P.ent.length){DB.ent=DB.ent||[];P.ent.forEach(e=>{const o=DB.ent.find(y=>y.z===e.z&&y.n===e.n&&Math.hypot(y.x-e.x,y.y-e.y)<4);if(o){o.c=Math.max(o.c||1,e.c)}else DB.ent.push(e)});if(DB.ent.length>400)DB.ent=DB.ent.slice(-400);extra.push('동굴 입구 '+P.ent.length+'곳')}
if(P.obs&&P.obs.length){DB.gobs=DB.gobs||{};P.obs.forEach(o=>{(DB.gobs[o.id]=DB.gobs[o.id]||{})[o.k]=o.p})}
if(P.qlv&&Object.keys(P.qlv).length){DB.gql=DB.gql||{};let n=0;for(const id in P.qlv){if(!(DB.gql[id]<=P.qlv[id])){DB.gql[id]=P.qlv[id];n++}}if(n)extra.push('받을 수 있었던 레벨 '+n+'개');gObsApply()}
if(P.qop&&P.qop.length){DB.gjp=DB.gjp||{};P.qop.forEach(o=>{(DB.gjp[o.id]=DB.gjp[o.id]||{})[o.j]=o.pts.slice(0,3)});extra.push('목표 자리 '+P.qop.length+'개')}
if(P.pf.length){const ok=new Set(PROFS.map(p=>p.ko));c.profLv={};P.pf.forEach(p=>{if(ok.has(p[0]))c.profLv[p[0]]=[p[1],p[2]]});c.profs=Object.keys(c.profLv);extra.push('전문기술 '+c.profs.length+'개')}
if(P.xp){c.xp=Object.assign({lv:P.lv,t:o.ft||Date.now()},P.xp);extra.push('경험치')}
if(P.sess)c.sess=Object.assign({t:Date.now()},P.sess);if(P.gold!=null){c.gold=P.gold;goldLog(c,o.ft||Date.now(),P.gold)}if(P.bag)c.bag=P.bag;if(P.bank)c.bank=P.bank;if(P.rep.length){c.rep=P.rep;c.repT=o.ft||Date.now();c.repSrc='game';extra.push('평판')}
if(P.alts.length&&U.alt!==false){let na=0,ua=0,nh=0;P.alts.forEach(a=>{ if(HORDE_RC.test(a.race)){nh++;return} const x=DB.list.find(y=>y&&gameNm(y)===a.name&&(!y.cls||y.cls===a.cls)); if(x===c)return;if(x){if(x.lv!==a.lv&&!(x.lv>a.lv&&impT(x)>(o.ft||0))){x.lv=a.lv;x._t=Date.now();ua++}}else{
const ok=r=>(RACE_CLS[r]||[]).includes(a.cls);const race=RACES.some(r=>r[0]===a.race)?a.race:/sky/i.test(a.race)?'skyborne':ok(c.race)?c.race:(Object.keys(RACE_CLS).find(ok)||c.race);
DB.list.push({id:newId(),name:a.name,race,cls:a.cls,spec:D_CLS[a.cls].specs[0].id,lv:a.lv,eq:{},fq:{},dq:{},_t:Date.now()});na++}});if(na||ua)extra.push('부캐 '+(na?na+'명 추가':'')+(na&&ua?' · ':'')+(ua?ua+'명 레벨':''));if(nh)extra.push('호드 부캐 '+nh+'명은 뺐어요')}
jlAdd(c,P);
return {n,extra}}
const FSA=typeof window.showDirectoryPicker==='function'&&!/Android|iPhone|iPad/i.test(navigator.userAgent);
function idbH(op,val){return new Promise(res=>{try{const r=indexedDB.open(LSK('wfh-fs'),1);r.onupgradeneeded=()=>r.result.createObjectStore('h');
r.onsuccess=()=>{try{const tx=r.result.transaction('h',op==='get'?'readonly':'readwrite');const st=tx.objectStore('h');const q=op==='get'?st.get('wtf'):op==='del'?st.delete('wtf'):st.put(val,'wtf');q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)}catch(e){res(null)}})}
const FS_SKIP=/^(Interface|Data|Cache|Logs|Errors|Screenshots|Fonts|Utils|WebCache|BlizzardBrowser.*|_retail_|_ptr_|_beta_|_xptr_|Textures|Movies|Sounds?)$/i;
function luaStr(t){return t.replace(/\\(\d{1,3}|.)/g,(m,e)=>/^\d/.test(e)?String.fromCharCode(+e):e==='n'?'\n':e==='t'?'\t':e)}
async function fsWtf(root){const sub=async(d,n)=>{try{return await d.getDirectoryHandle(n)}catch(e){return null}};
if(/^WTF$/i.test(root.name||''))return [[root,[root.name]]];
const out=[];const w=await sub(root,'WTF');if(w)out.push([w,[root.name,'WTF']]);let n0=0;
for await(const [n,e] of root.entries()){if(++n0>400)break;if(e.kind!=='directory'||FS_SKIP.test(n)||/^WTF$/i.test(n))continue;const x=await sub(e,'WTF');if(x)out.push([x,[root.name,n,'WTF']])}
return out}
async function fsScan(root,ab){const out=[];let seen=0;ab=ab||{};
const walk=async(d,path,depth)=>{if(depth>7||seen>30000||ab.stop)return;for await(const [n,e] of d.entries()){if(ab.stop)return;seen++;
if(e.kind==='directory'){if(!FS_SKIP.test(n))await walk(e,path.concat(n),depth+1)}
else if(n==='WowfHelper.lua'&&path[path.length-1]==='SavedVariables'&&path.length>=3&&path[path.length-3]!=='Account'){const f=await e.getFile();const t=await f.text();
const m=t.match(/\["last"\]\s*=\s*"((?:[^"\\]|\\[\s\S])*)"/);if(m){const code=luaStr(m[1]);if(/^WFH[12];/.test(code)){const F=code.split(';');out.push({name:F[1]||path[path.length-2].split('-')[0],realm:F[2]||'',cls:(F[3]||'').toLowerCase(),code,t:f.lastModified,fh:e})}}}}};
let W=[];try{W=await fsWtf(root)}catch(e){W=[]}
if(W.length){for(const [d,p] of W)await walk(d,p,p.length-1)}else await walk(root,[root.name],0);
return out.sort((a,b)=>b.t-a.t)}
const fsScanTO=h=>{const ab={};return fsTO(fsScan(h,ab),30000).catch(e=>{ab.stop=true;throw e})};


const fsAutoOn=()=>{if(QA)return false;try{return localStorage.getItem('wowf_fsauto')!=='0'}catch(e){return true}};

let fsBusy=false,fsLastChk=0;
function fsEqT(c){let t=0;const F=c&&c._f;if(F&&typeof F==='object')for(const k in F)if(/^(eq|eqv|tal|tal2|spec|spec2)(\.|$)/.test(k))t=Math.max(t,+F[k]||0);return t}
function fsNames(c){const A=c&&c.arm&&ARM[c.arm],im=(c&&c.imported)||{};return [...new Set([c.fsName,A&&A.cls===c.cls?A.name:'',im.cls===c.cls?im.nm:'',c.name].map(s=>String(s||'').trim()).filter(Boolean))]}
function fsFind(c,L,loose){if(!c||!L||!L.length)return null;const okC=y=>!y.cls||!c.cls||y.cls===c.cls;const N=fsNames(c);
for(const nm of N){const M=L.filter(y=>y.name===nm&&okC(y));const x=M.find(y=>!y.realm||!c.realm||y.realm===c.realm)||(M.length===1?M[0]:null);if(x)return x}
if(!loose||!c.cls)return null;const mine=L.filter(y=>y.cls===c.cls&&!(DB.list||[]).some(z=>z&&z!==c&&z.cls===c.cls&&fsNames(z).includes(y.name)));return mine.length===1?mine[0]:null}
const FX_K='wfh_fx1218';
function fxDue(){if(QA)return false;try{return localStorage.getItem(FX_K)!=='1'}catch(e){return false}}
const FX2_K='wfh_fx1225';
function fx2Due(){if(QA)return false;try{return localStorage.getItem(FX2_K)!=='1'}catch(e){return false}}
function fxSrc(c,P,L,me){const own=new Set(P.done);const out=[];
for(const x of L){if(x===me||!x.code||(x.name===me.name&&x.cls===me.cls))continue;let Q;try{Q=impParse(x.code)}catch(e){Q=null}if(!Q||Q.cut||!Q.done.length)continue;
const D=Q.done.filter(id=>!own.has(id));if(D.length<3)continue;const hit=D.filter(id=>c.mq&&c.mq[id]).length;if(hit>=3&&hit>=D.length*.6)out.push({x,Q,D})}
return out}
function fxClsQ(c,P){const own=new Set(P.done),b=CLS_BIT[c.cls]||0;if(!b||typeof D_QCR==='undefined')return 0;let n=0;for(const id in c.mq||{}){const r=D_QCR[id];if(r&&r[0]>0&&!(r[0]&b)&&!own.has(+id))n++}return n}
function fxFix(c,P,S){['ql','qp','rep','repT','repSrc','profLv','profs','taxi','wsk','xp','sess','gold','bag','bank'].forEach(k=>{delete c[k]});
const own=new Set(P.done);const rm={};let nq=0;
const out=id=>{if(c.mq&&c.mq[id]&&!own.has(+id)){delete c.mq[id];if(c.dq)delete c.dq[id];rm[id]=1;nq++}};
S.forEach(s=>s.D.forEach(out));
const b=CLS_BIT[c.cls]||0;if(b&&typeof D_QCR!=='undefined')Object.keys(c.mq||{}).forEach(id=>{const r=D_QCR[id];if(r&&r[0]>0&&!(r[0]&b))out(id)});
const others=(DB.list||[]).filter(y=>y&&y!==c&&y.cls!==c.cls);const srcGold=new Set(S.map(s=>s.Q.gold).filter(g=>g>0));
if(Array.isArray(c.gl))c.gl=c.gl.filter(e=>!(Array.isArray(e)&&e[1]>0&&(srcGold.has(e[1])||others.some(y=>Array.isArray(y.gl)&&y.gl.some(z=>Array.isArray(z)&&z[1]===e[1]&&Math.abs(z[0]-e[0])<=3600)))));
if(Array.isArray(c.jl))c.jl=c.jl.filter(e=>!(e&&others.some(y=>Array.isArray(y.jl)&&y.jl.some(z=>z&&z.lv===e.lv&&z.xp===e.xp&&z.ss===e.ss&&z.sx===e.sx&&(z.ss>0||z.xp!=null)&&Math.abs(z.t-e.t)<2*3600e3))));
c.fxT=Date.now();c.fxQ=Object.assign({},c.fxQ||{},rm);return nq}
const fsTO=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(Object.assign(new Error('폴더가 응답하지 않아요'),{name:'FsTimeout'})),ms))]);
async function fsAuto(force){if(!FSA||!fsAutoOn()||fsBusy||(ui.fsNeed==='stuck'&&!force))return;const c0=me();if(!c0||ui.sheet==='imp')return;
if(!force&&Date.now()-fsLastChk<2500)return;fsLastChk=Date.now();fsBusy=true;
try{let L=ui.fsList;
if(!L||!L.length||Date.now()-(ui.fsListAt||0)>10*60e3){ const h=await idbH('get');if(!h)return;
const st=h.queryPermission?await fsTO(h.queryPermission({mode:'read'}),4000):'granted';
if(st!=='granted'){if(!ui.fsNeed){ui.fsNeed=true;rerender(true)}return}
L=await fsScanTO(h);ui.fsList=L;ui.fsDir=h.name;ui.fsListAt=Date.now()}
charFix(L);
const snap=JSON.stringify(DB);const got=[],alt=[],fixed=[];let any=false;const fx=fxDue(),fx2=fx2Due();
const ids=[c0.id,...DB.list.filter(y=>y&&y.id!==c0.id).map(y=>y.id)];
for(const id of ids){let c=DB.list.find(y=>y.id===id);if(!c)continue;const redo=!!c.fsRedo||fx;
const x=fsFind(c,L,redo&&!!(c.fsT||c.imported||c.fsRedo));if(!x||!x.fh)continue;const nm=x.name;
const f=await fsTO(x.fh.getFile(),4000);const ft=f.lastModified;
const heal=fx2&&!redo&&id!==c0.id&&ft===c.fsT&&!!c.xp&&c.xp.t===ft&&(c._t||0)>ft+60e3&&Math.abs((c._t||0)-impT(c))<60e3&&ft>=fsEqT(c)-60e3;
if(ft<=(c.fsT||0)&&!redo&&!heal)continue;
if(ft<impT(c)-60e3&&!redo&&!heal){c.fsT=ft;any=true;continue}
const t=await fsTO(f.text(),4000);const m=t.match(/\["last"\]\s*=\s*"((?:[^"\\]|\\[\s\S])*)"/);if(!m)continue;
c=DB.list.find(y=>y.id===id);if(!c)continue;
const code=luaStr(m[1]);x.code=code;x.t=ft;const P=impParse(code);if(!P||P.name!==nm||impClsBad(P,c)){c.fsT=ft;any=true;continue}
const cur=id===c0.id,A=ARM[c.arm]; const old=!!(A&&armRepT(A)>ft+10*60e3)||(!cur&&ft<fsEqT(c)-60e3);
const S=redo&&!P.cut&&P.done.length?fxSrc(c,P,L,x):[];const mix=!P.cut&&(S.length>0||c.fsRedo===1||(redo&&fxClsQ(c,P)>0));const nq=mix?fxFix(c,P,S):0;
const lv0=c.lv;const r=impApply(c,P,{eq:!old,sp:false,tl:old?false:undefined,ft});c.fsT=ft;delete c.fsRedo;any=true;if(nm!==c.name)c.fsName=nm;else delete c.fsName;
if(mix)fixed.push(nm+(nq?'(다른 캐릭터 퀘스트 '+nq+'개 뺌)':''))
if(old&&A&&+A.level>c.lv)c.lv=+A.level;if(!cur&&c.lv<lv0)c.lv=lv0;
if(id===c0.id){if(c.lv>lv0)got.push(c.lv+'레벨');if(r.n)got.push('끝낸 퀘스트 +'+r.n);if(!P.thin||P.log.length)got.push('퀘스트창 '+P.log.length+'개')}else alt.push(c.name)}
if(fx)try{localStorage.setItem(FX_K,'1')}catch(e){}
if(fx2)try{localStorage.setItem(FX2_K,'1')}catch(e){}
if(!any)return;
charDedupNow();
if(ARM_OK)armAuto();
save();rerender(true);if(!got.length&&!alt.length&&!fixed.length)return;
toastUndo((fixed.length?'🧹 섞인 기록을 게임 파일로 되돌렸어요 · '+fixed.join(' · ')+(got.length||alt.length?' · ':''):'🎮 게임 파일에서 맞췄어요 · ')+got.concat(alt.length?['부캐 '+alt.slice(0,3).join(', ')+(alt.length>3?' 외 '+(alt.length-3)+'명':'')]:[]).join(' · '),()=>{const o=JSON.parse(snap);Object.keys(DB).forEach(k=>delete DB[k]);Object.assign(DB,o);save();rerender(true);toast('되돌렸어요')},true)}
catch(e){if(e&&e.name==='FsTimeout'){ui.fsList=null;if(ui.fsNeed!=='stuck'){ui.fsNeed='stuck';rerender(true)}}}finally{fsBusy=false}}
function fsNeedBar(){return FSA&&ui.fsNeed==='stuck'&&fsAutoOn()?'<button class="fsneed" data-a="fsload" data-k="reauto">🔄 게임 파일 자동 맞춤이 멈췄어요 — 와우 폴더를 한 번 다시 골라 주세요 <small>World of Warcraft 폴더를 고르면 다음부터 다시 저절로 맞춰요</small></button>':FSA&&ui.fsNeed&&fsAutoOn()?'<button class="fsneed" data-a="fsload" data-k="auto">🔄 게임 파일 자동 맞춤을 다시 켜려면 눌러 주세요 <small>브라우저를 새로 열면 한 번 허락이 필요해요</small></button>':''}







const bkUndoAt=()=>{try{return +(JSON.parse(localStorage.getItem(KEY+'_undo'))||{}).t||0}catch(e){return 0}};
function bkUndo(){let o=null;try{o=JSON.parse(JSON.parse(localStorage.getItem(KEY+'_undo')).js)}catch(e){}if(!o){toast('되돌릴 기록이 없어요');return}bkPut(o,'replace','되돌렸어요')}
function bkPut(o,mode,msg){try{if(!o||!Array.isArray(o.list))throw new Error('캐릭터 자료가 없어요');
const n0=o.list.length;dbFix(o);if(n0&&!o.list.length)throw new Error('캐릭터 자료가 없어요');
if(mode==='replace'){ if(DB.list.length)try{localStorage.setItem(KEY+'_undo',JSON.stringify({t:Date.now(),js:JSON.stringify(DB)}))}catch(e){}const t=Math.max(Date.now(),...DB.list.concat(o.list).map(x=>((x&&x._t)||0)+1));const keep=new Set(o.list.map(x=>x.id));DB.del=DB.del||{};for(const y of DB.list)if(y&&y.id&&!keep.has(y.id))DB.del[y.id]=t;o.list.forEach(x=>{x._t=t;x._f={'*':t}});DB.list=o.list;DB.cur=o.cur||(o.list[0]||{}).id}else{for(const x of o.list){const i=DB.list.findIndex(y=>y.id===x.id);
if(i>=0){const y=DB.list[i];if((x._t||0)>(y._t||0)){const w=JSON.parse(JSON.stringify(x));syFold(w,y);DB.list[i]=w}else syFold(y,x)}else DB.list.push(x)}if(!DB.cur)DB.cur=o.cur}
if(DB.del)for(const x of o.list)if(DB.del[x.id]){delete DB.del[x.id];const z=DB.list.find(y=>y.id===x.id);if(z)z._t=Date.now()}
if(!DB.list.some(x=>x.id===DB.cur))DB.cur=(DB.list[0]||{}).id||null;
if(mode==='replace'){saveRaw();syQueue()}else save();ui.bkcode='';ui.onb=null;toast((msg||'기록을 불러왔어요')+' ('+o.list.length+'명)');render();return true}catch(e){toast('불러오지 못했어요. 코드를 처음부터 끝까지 다 복사했는지 확인해 주세요');return false}}
const bkHash=()=>{if(!location.hash.startsWith('#bk='))return;const code=location.hash.slice(1);history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{ui.bkpend=code;ui.sheet='bkask';render()},300)};
onMore(bkHash);addEventListener('hashchange',bkHash);

let NAVW='처음',NAVP=null,NAVV=null;
function navLog(){const k=ui.tab+(ui.tab==='quest'?'/'+(ui.qmode||''):ui.tab==='dungeon'&&ui.dg?'/'+ui.dg:'');
{const V=JSON.stringify({tab:ui.tab,qmode:ui.qmode,dg:ui.dg,dga:ui.dga&&ui.dga[0]===ui.dg?ui.dga[1]:0,rsel:ui.rsel||undefined,rtab:ui.rsel&&ui.rtab||undefined,rdv:ui.rdv||undefined,rdb:ui.rdb||undefined,rds:ui.rds||undefined,htab:ui.htab||null,fvs:ui.fvs||null,dr:ui.dgRun&&Object.keys(ui.dgRun).length?ui.dgRun:undefined, ci:(me()||{}).id,gsub:ui.gsub||undefined,dsp:ui.dsp==='2'?'2':undefined,tlv:ui.tlv||undefined,mc:ui.qmode==='map'&&ui.mc||undefined,mk:ui.qmode==='map'&&ui.mk||undefined,mz:ui.qmode==='map'&&ui.mz&&!ui.mz.startsWith('?|')?ui.mz:undefined,mf:ui.qmode==='map'&&ui.mz&&ui.mf||undefined}); if(V!==NAVV){NAVV=V;try{sessionStorage.setItem(LSK('wfh_view'),V)}catch(e){}}}
if(k===NAVP)return;
try{const L=JSON.parse(sessionStorage.getItem(LSK('wfh_nav'))||'[]');L.push([new Date().toTimeString().slice(0,8),NAVP||'-',k,NAVW]);sessionStorage.setItem(LSK('wfh_nav'),JSON.stringify(L.slice(-30)))}catch(e){}
NAVP=k;NAVW='?'}
let BKW=0,BK0=1,BKX=0;
function bkSync(){const first=BK0;BK0=0;if(BKW)return;const st=history.state||{};try{
if(ui.sheet){if(!st.sheet){history.scrollRestoration='manual';history.pushState({sheet:1},'')}}
else if(st.sheet){if(first)history.replaceState(null,''); else bkBack()}}catch(e){}}

window.addEventListener('popstate',()=>{const st=history.state||{};BKX=0;
if(BKW){BKW=0;BKX=1;if(!ui.sheet&&!st.sheet)try{history.scrollRestoration='auto'}catch(e){}setTimeout(bkSync,0);return}
if(ui.sheet&&!st.sheet){BKX=1;const c=me();NAVW='뒤로가기';
if(ui.gfull){ui.gfull=false;rerender(true);return}
if(ui.gsFrom&&ui.gsFrom===ui.sheet){ui.sheet='srch';ui.gsFrom=null;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=ui.gsY||0;return}
noteClean(c);ui.sheet=null;ui.gsFrom=null;ui.delAsk=0;try{history.scrollRestoration='auto'}catch(e){}rerender(true)}
else setTimeout(bkSync,0)});
function render(){ const gl=document.querySelector('.g2 .gL'),gy=gl?gl.scrollTop:0; try{render_();if(gy){const g2=document.querySelector('.g2 .gL');if(g2)g2.scrollTop=gy}}catch(e){if(MORE)return rescue(e);document.getElementById('app').innerHTML='<p class="boot">불러오는 중…</p>';if(!MOREW){MOREW=1;onMore(()=>{MOREW=0;render()})}}}
function rescue(e){setTimeout(()=>{throw e});try{sessionStorage.removeItem(LSK('wfh_view'))}catch(_){}NAVV=null;const app=document.getElementById('app');app.className='t-home';
app.innerHTML='<div class="card" style="margin:calc(var(--sat,0px) + 24px) 12px 12px"><h3>🛟 화면을 그리다 멈췄어요</h3><p class="note">기록은 그대로 있어요. 「홈으로」를 눌러 보고, 그래도 안 되면 「다시 열기」를 눌러 주세요.</p><div class="bkb"><button class="btn sm" onclick="rscHome()">홈으로</button>'+(DB.list.length>1?'<button class="btn sm ghost" onclick="rscNext()">다른 캐릭터로</button>':'')+'<button class="btn sm ghost" onclick="location.reload()">다시 열기</button><button class="btn sm ghost" onclick="rscCopy()">📤 기록 복사</button></div></div>'}
function rscHome(){ui.sheet=null;ui.dg=null;ui.side=null;ui.amfull=false;ui.dfs=false;ui.onb=null;ui.gsub=null;ui.htab=null;ui.tab='home';render()}
function rscNext(){const i=DB.list.findIndex(c=>c.id===DB.cur);DB.cur=DB.list[(i+1)%DB.list.length].id;saveRaw();rscHome()}
function rscCopy(){bkEncode({v:1,cur:DB.cur,list:DB.list}).then(t=>navigator.clipboard.writeText(t)).then(()=>toast('백업 코드를 복사했어요')).catch(()=>toast('복사하지 못했어요'))}
function render_(){{const c1=me(); if(ui._ptab==='dungeon'&&ui.tab!=='dungeon'&&c1)ui.dg=dgRunOf(c1);ui._ptab=ui.tab}if(ui.sheet!=='chars')ui.delAsk=0;if(ui.tab!=='quest')ui.amForce=0; {const c0=me();if(c0&&ui._ifc!==c0.id){ if(ui._ifc!=null){ui.dsp=null;ui.tlv=null;ui.tsel=null;ui.cmpsp=null;ui.gslot=null;ui.upf=null;ui.pz=null;ui.am=null;ui.amq=null;ui.amstep=0;ui.amseq=null;ui.amsel=null;ui.amzone=null;ui.amhub=null; ui.amForce=0; ui.rz=null;ui.hall=false;ui.hopen={};ui.hfocus=null;ui.dmD=null;ui.mdSel=null;ui.dpMenu=null;{let n=0;document.querySelectorAll('.toast.undo[data-cid]').forEach(e=>{e.remove();n=1});if(n)syHold=0}}ui._ifc=c0.id;ui.ifil=c0.ifil||'ok'} if(c0){const k=c0.id+':'+c0.lv+':'+c0.race+':'+c0.cls;if(ui._stk!==k){ui._stk=k;ui._st=null}}} ui._dcx=(e=>e?e.scrollLeft:null)(document.querySelector('.dchips'));ui._qcs=document.querySelector('#app.t-quest')?[...document.querySelectorAll('#app.t-quest .chips')].map(e=>e.scrollLeft):null;const app=$('#app');{const t=document.querySelector('.ttip');if(t)t.style.display='none'}const c=me();app.className='t-'+(c&&!ui.onb?ui.tab:'onb')+(ui.tab==='quest'?' q-'+(ui.qmode||'route'):'');if(ui._tin){app.className+=' tin-'+ui._tin;ui._tin=null}
if(ui.onb||!c){if(!ui.onb)ui.onb={name:'',race:'',cls:'',spec:'',lv:1};setTabs(false);app.innerHTML=hIco((QA?QABAR:'')+onboard()+(ui.sheet==='bkask'||ui.sheet==='syask'?'<div class="sheet-bg" data-a="bg"><div class="sheet"><div class="grab"></div>'+(ui.sheet==='syask'?syAskSheet():bkAskSheet())+'</div></div>':''));bkSync();return}
dRetry();let v='';if(ui.tab==='home')v=home(c);else if(ui.tab==='gear')v=gear(dspView(c));else if(ui.tab==='quest')v=quest(c);else if(ui.tab==='dungeon')v=dungeon(c);else if(ui.tab==='ah')v=ahPage(c);else if(ui.tab==='prof')v=profPage(c);else v=klass(c);
app.innerHTML=hIco(topBar(c)+(PVP&&!QA?'<div class="pvbar"><b>🧪 새 화면 미리보기</b><span>여기서 바꾼 건 실제 앱에 안 들어가요</span><button class="lnk" data-a="pvreset">실제 기록 다시 가져오기</button><a href="./">실제 앱 ›</a></div>':QA&&!LOOK?QABAR:'')+(LOOK?LOOKBAR:'')+fsNeedBar()+v+fBtns()+'<p class="foot">자료: <a href="https://forg.gg/forever" target="_blank" rel="noopener">forg.gg</a> (와우헤드 포에버·Questie 정리) · '+(LOOK?'둘러보는 중이라 저장되지 않아요':syOn()?'입력한 내용은 연동한 내 기기끼리 맞춰져요':'입력한 내용은 이 기기에만 저장돼요')+'<br><span class="bld">사이트 업데이트 '+BUILD+'</span></p>'
+(ui.sheet?'<div class="sheet-bg" data-a="bg"><div class="sheet'+(ui.sheet==='srch'?' gsheet':'')+'"><div class="grab"></div>'+gsBackBtn()+(ui.sheet==='srch'?gsSheet(c):ui.sheet.startsWith('matw:')?matSheet(c,+ui.sheet.slice(5)):ui.sheet==='jb'?jbSheet(c):ui.sheet==='jbbox'?jbBoxSheet(c):ui.sheet==='chars'?charsSheet():ui.sheet==='stuck'?stuckSheet(c):ui.sheet==='imp'?impSheet(c):ui.sheet==='wfr'?wfrSheet(c):ui.sheet.startsWith('note:')?noteSheet(c,ui.sheet.slice(5)):ui.sheet==='bkask'?bkAskSheet():ui.sheet==='syask'?syAskSheet():ui.sheet.startsWith('info:')?infoSheet(c,ui.sheet.slice(5)):ui.sheet.startsWith('q:')?questSheet(c,ui.sheet.slice(2)):ui.sheet.startsWith('dgend:')?dgEndSheet(c,ui.sheet.slice(6)):ui.sheet.startsWith('gs:')?tipSheet(ui.tab==='gear'?dspView(c):c,ui.sheet.slice(3)):ui.sheet.startsWith('cmp:')?cmpSheet(c,ui.sheet.split(':')[1],ui.sheet.split(':')[2]):slotSheet(ui.tab==='gear'?dspView(c):c,ui.sheet.slice(5)))+jbTail(c,ui.sheet)+'</div></div>':''))
setTabs(true);
if(ui.side&&c)app.insertAdjacentHTML('beforeend',emI('<div class="sidev">'+sideView(c)+'</div>'));
if(ui.tab==='quest'&&ui.qmode==='atlas')amInit();if(me()&&!ui.onb)navLog();fitsCheck();mmFix();pvtbFade();qChipsFix();dcFix();topH();bkSync()}
const dcL=on=>{const b=document.querySelector('.dcb');return Math.max(0,on.offsetLeft-(b&&getComputedStyle(b).display!=='none'?52:20))};
function dcFix(){const d=document.querySelector('.dchips');const x=ui._dcx;ui._dcx=null;if(!d)return;const on=d.querySelector('.on'),k=on?on.dataset.k:'';if(x!=null&&ui._dck===k)d.scrollLeft=x;else if(on)d.scrollLeft=dcL(on);ui._dck=k}
function qChipsFix(t){const L=t?[t]:[...document.querySelectorAll('#app.t-quest .chips')];const S=t?null:ui._qcs;if(!t)ui._qcs=null;L.forEach((b,i)=>{if(!t){if(S&&S[i]!=null)b.scrollLeft=S[i];const on=b.querySelector('.chip.on');if(on){const x=on.getBoundingClientRect().left-b.getBoundingClientRect().left+b.scrollLeft;if(x<b.scrollLeft)b.scrollLeft=Math.max(0,x-24);else if(x+on.offsetWidth>b.scrollLeft+b.clientWidth)b.scrollLeft=x+on.offsetWidth-b.clientWidth+24}}const m=b.scrollWidth-b.clientWidth;b.classList.toggle('ovr',m>1&&b.scrollLeft<m-1)})}
function pvtbFade(t){(t?[t]:document.querySelectorAll('.pvtb')).forEach(b=>{if(!t){const on=b.querySelector('.on');if(on){const x=on.getBoundingClientRect().left-b.getBoundingClientRect().left+b.scrollLeft;if(x+on.offsetWidth>b.scrollLeft+b.clientWidth)b.scrollLeft=x+on.offsetWidth-b.clientWidth+24}}const m=b.scrollWidth-b.clientWidth;b.classList.toggle('ovr',m>1&&b.scrollLeft<m-1)})}
document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('pvtb'))pvtbFade(t);else if(t&&t.classList&&t.classList.contains('chips')&&t.closest('#app.t-quest'))qChipsFix(t)},true);window.addEventListener('resize',()=>{pvtbFade();document.querySelectorAll('#app.t-quest .chips').forEach(qChipsFix)});
function mmFix(){requestAnimationFrame(()=>document.querySelectorAll('.mm').forEach(m=>{const R=m.getBoundingClientRect();if(!R.width)return;m.querySelectorAll('.mmp b').forEach(b=>{b.style.transform='';const r=b.getBoundingClientRect();let d=0;if(r.right>R.right-4)d=R.right-4-r.right;else if(r.left<R.left+4)d=R.left+4-r.left;if(d)b.style.transform='translateX('+Math.round(d)+'px)'});
lblFix([...m.querySelectorAll('.mmp')],p=>p.querySelector('b'),p=>p.querySelector('i'),b=>{b.textContent='\u00a0'})}))}

document.addEventListener('toggle',()=>mmFix(),true);
function fitsCheck(){requestAnimationFrame(()=>{const d=document.documentElement;d.classList.toggle('fits',d.scrollHeight<=window.innerHeight+2)})}
addEventListener('resize',()=>fitsCheck());
function vpFix(){requestAnimationFrame(()=>{const d=document.documentElement;const max=Math.max(0,d.scrollHeight-window.innerHeight);if(window.scrollY>max)window.scrollTo(0,max);else window.scrollTo(window.scrollX,window.scrollY);const t=document.querySelector('.tabs');if(t){t.style.bottom='1px';requestAnimationFrame(()=>{t.style.bottom=''})}})}
addEventListener('focusout',e=>{if(e.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))setTimeout(vpFix,60)});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(vpFix,60));
addEventListener('pageshow',vpFix);
{let d=null;
document.addEventListener('touchstart',e=>{d=null;if(e.touches.length!==1||window.innerWidth>=1000)return;const sh=e.target.closest&&e.target.closest('.sheet');if(!sh||sh.scrollTop>2)return;
if(e.target.closest('input,textarea,select,[data-swslot] .tgr'))return;d={sh,y:e.touches[0].clientY,x:e.touches[0].clientX,t:Date.now(),dy:0,on:false}},{passive:true});
document.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0];const dy=t.clientY-d.y,dx=t.clientX-d.x;
if(!d.on){if(dy>10&&dy>Math.abs(dx)*1.3&&d.sh.scrollTop<=2){d.on=true;d.sh.style.transition='none'}else if(Math.abs(dx)>10||dy<-6){d=null;return}else return}
e.preventDefault();d.dy=Math.max(0,dy);d.sh.style.transform='translateY('+d.dy+'px)'},{passive:false});
document.addEventListener('touchend',()=>{if(!d)return;const o=d;d=null;if(!o.on)return;const v=o.dy/Math.max(1,Date.now()-o.t);o.sh.style.transition='transform .18s ease-out';
if(o.dy>110||(o.dy>45&&v>.5)){o.sh.style.transform='translateY(100%)';setTimeout(()=>{noteClean(me());ui.sheet=null;ui.delAsk=0;rerender(true)},170)}else o.sh.style.transform=''},{passive:true})}
{let sx=0,sy=0,st=0,ok=false;
const blocked=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.matches&&e.matches('input,textarea,select,.sheet,.sheet-bg,.spanel,.gmap,.amap,.mapw,.rmap2,.dchips,.chips,.tgr,.tg,.dgg2,.cmpc,.csl,.cbars,.cmpt,.doll,.gL,.ltg,.lgr2,[data-noswipe]'))return true;const cs=getComputedStyle(e);if((cs.overflowX==='auto'||cs.overflowX==='scroll')&&e.scrollWidth>e.clientWidth+4)return true}return false};
document.addEventListener('touchstart',e=>{if(e.touches.length!==1||window.innerWidth>=1000||!me()||ui.onb||ui.sheet||(ui.tab==='quest'&&ui.qmode==='atlas')){ok=false;return}const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();ok=!blocked(e.target)&&sx>18&&sx<window.innerWidth-18},{passive:true});
document.addEventListener('touchend',e=>{if(!ok)return;ok=false;const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;if(Date.now()-st>650||Math.abs(dx)<80||Math.abs(dy)>Math.abs(dx)*.45)return;
const i=TABS.findIndex(x=>x[0]===ui.tab);const n=i+(dx<0?1:-1);if(i<0||n<0||n>=TABS.length)return;const b=document.querySelector('.tabs [data-a="tab"][data-k="'+TABS[n][0]+'"]');if(b){NAVW='밀기';b.click()}},{passive:true})}
function setTabs(on){let tb=document.getElementById('tabbar');if(!tb){tb=document.createElement('div');tb.id='tabbar';document.body.appendChild(tb)}
const k=on?ui.tab:'';if(tb.dataset.k===k)return;tb.dataset.k=k;if(!on){tb.innerHTML='';return}
const nav=tb.querySelector('.tabs');if(nav){nav.querySelectorAll('button[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===ui.tab))}else tb.innerHTML=tabs()}
function fKey(el){if(!el||el===document.body||!el.closest||!el.closest('#app'))return null;const E=x=>typeof CSS!=='undefined'&&CSS.escape?CSS.escape(x):String(x).replace(/["\\]/g,'\\$&');const t=el.tagName;
if(t==='SUMMARY'){const d=el.parentElement;return d&&d.dataset&&d.dataset.k?'details[data-k="'+E(d.dataset.k)+'"]>summary':null}
if((t==='BUTTON'||el.getAttribute('role')==='button')&&el.dataset.a)return '[data-a="'+E(el.dataset.a)+'"]'+(el.dataset.k!=null?'[data-k="'+E(el.dataset.k)+'"]':':not([data-k])');
if(t==='INPUT'&&/^(checkbox|radio)$/.test(el.type)&&el.dataset.c)return 'input[data-c="'+E(el.dataset.c)+'"]'+(el.dataset.k!=null?'[data-k="'+E(el.dataset.k)+'"]':'');return null}
const fVis=el=>{try{return el.matches(':focus-visible')}catch(e){return false}};

function topH(){const t=document.querySelector('.top');if(!t)return;const h=Math.round(t.getBoundingClientRect().height);if(h&&h!==topH.h){topH.h=h;document.documentElement.style.setProperty('--toph',h+'px')}}
window.addEventListener('resize',()=>{topH.h=0;topH()});

function rerender(keepScroll){if(DGT&&keepScroll){rrSoon();return}if(RRT){clearTimeout(RRT);RRT=0} if(ui.sheet==='srch'&&document.getElementById('gsres')){gsPaint();return}const y=window.scrollY;const sh=document.querySelector('.sheet');const sy=sh?sh.scrollTop:0;const ae=document.activeElement;const fk=fKey(ae);const fi=fk?[...document.querySelectorAll('#app '+fk)].indexOf(ae):0;const kb=fk&&fVis(ae);
render();if(keepScroll){window.scrollTo(0,y);vpFix()}const s2=document.querySelector('.sheet');if(s2&&keepScroll)s2.scrollTop=sy;
if(s2&&!sh){if(kb){ui._fOpen=[fk,fi];const x=s2.querySelector('.x,button');if(x)try{x.focus({preventScroll:true})}catch(e){}}}else if(!s2&&sh&&ui._fOpen){const o=ui._fOpen;ui._fOpen=null;if(!fk||!fGo(fk,fi))fGo(o[0],o[1])}else if(fk&&document.activeElement===document.body)fGo(fk,Math.max(0,fi))}
let lvT=0;

let GSX=null,GSXL=false,GSE=null,GSEL=false,GSI=null;
Object.assign(DKO,{gs:'도안·재료 검색',gse:'영어 이름'});
const gsK=s=>String(s||'').toLowerCase().replace(/[\s·:'’"\-_,.()\[\]「」!?]+/g,'');
const gsLat=s=>/[a-z]/i.test(s);


const gsSc=(k,q)=>!k||!q?-1:k===q?0:k.startsWith(q)?1:k.includes(q)?2:-1;
const gsBest=(...a)=>{let b=-1;for(const v of a)if(v>=0&&(b<0||v<b))b=v;return b};
const GS_AL=[['마부','마법부여'],['인챈트','마법부여'],['기공','기계공학'],['가세','가죽세공'],['재봉','재봉술'],['대장','대장기술'],['응치','응급치료'],['약초','약초채집'],
['줄팔','줄파락'],['스솔','스트라솔름'],['혈장','혈투의전장'],['검나','검은바위나락'],['검탑','검은바위첨탑'],['붉십','붉은십자군'],['통동','통곡의동굴'],['가우','가시덩굴우리'],['가구','가시덩굴구릉'],['아탈','가라앉은사원'],['하정','하이잘정상'],
['가덤','가시덤불골짜기'],['서역','서부역병지대'],['동역','동부역병지대'],['서몰','서부몰락지대'],['여설','여명의설원'],['악숲','악령의숲'],['불평','불타는평원'],['잿골','잿빛골짜기'],['붉마','붉은마루산맥']];
const gsAlt=k=>{const a=[k];GS_AL.forEach(([f,t])=>{if(k.includes(f)&&!k.includes(t))a.push(k.split(f).join(t))});return a};

const gsM=(key,Q)=>{if(!key||!Q.k)return -1;let b=-1;for(const a of Q.a){const s=gsSc(key,a);if(s>=0&&(b<0||s<b))b=s}if(b>=0)return b;return Q.t.length&&Q.t.every(al=>al.some(x=>key.includes(x)))?2.5:-1};
const GS_GO=[['home','town','마을 할 일','마을 할일 수리 팔기 상인 은행 우편함 여관'],['home','fv','포에버 콘텐츠','포에버 콘텐츠 새로운 forever'],['home','chg','최근 변경','최근 변경 패치 업데이트 소식 새소식 바뀐'],['home','rec','기록','기록 사냥 일지 플레이 경험치 시간'],['home','note','메모','메모 노트 적기'],['home','rep','평판','평판 진영 우호 확고 존경 reputation'],['home','addon','애드온','애드온 연동 addon 설치 내보내기'],['home','raid','레이드 일정','레이드 일정 리셋 초기화 귀속'],['home','road','레이드까지','레이드까지 준비 입장 조건 조율'],['home','zone','새 지역','새 지역 포에버 지역'],['home','lib','도서관 책','도서관 책 서적 고서'],['home','camp','캠핑','캠핑 야영 모닥불'],['home','dlv','납품·호의','납품 호의'],['home','leg','유산','유산 포인트 레거시 legacy'],
['gear','up','바꿀 장비','바꿀 장비 업그레이드 추천 템 아이템'],['gear','rm','장비 로드맵','로드맵 목표 템 단계 0.5티어'],['gear','bag','내 가방','가방 인벤 내 템'],['gear','cmp','찜·비교','찜 비교 위시 위시리스트'],['gear','fr','친구 장비','친구 길드 전투정보실 다른 사람 장비'],['gear','raid','레이드 템','레이드 템 전리품 드랍 t1 티어 세트 bis'],['gear','ench','마부 추천','마부 마법부여 인챈트 enchant'],
['quest','rec','레벨업 동선','레벨업 동선 추천 퀘스트 순서 경험치'],['quest','log','퀘스트창','퀘스트창 퀘스트 로그 진행 중 받은'],['quest','atlas','퀘스트 지도','지도 맵 위치 좌표 map'],['quest','map','모든 퀘스트','모든 퀘스트 전체 목록'],['quest','tier','티어 퀘스트','티어 0.5 t0.5 세트 퀘스트'],['quest','eff','추천·효율','추천 효율 만렙 할일 60'],
['dungeon','','던전','던전 인던 파티 공략 dungeon'],['class','','특성','특성 트리 탤런트 talent 직업 스킬 기술'],
['ah','find','경매장 시세','경매장 시세 가격 경매 ah auction'],['ah','move','가격 변화','가격 변화 그래프 오름 내림'],['ah','when','언제 팔까','언제 팔까 시간 요일 팔기'],['ah','hot','잘 팔림','잘 팔림 인기'],['ah','flip','되팔기','되팔기 차익 플립 flip'],['ah','fake','허위매물','허위매물 사기 매물'],['ah','writ','장인의 계약서','계약서 장인'],['ah','watch','관심 목록','관심 목록 찜 알림'],['ah','bag','가방 시세','가방 시세 팔기 내 가방'],['ah','gold','골드 기록','골드 돈 기록'],['ah','buy','장보기','장보기 재료 사기 레이드 준비 쇼핑'],['ah','prof','경매장 전문기술','경매장 전문기술 재료 값'],['ah','craft','팔면 이득','팔면 이득 만들어 팔기 제작 수익 돈벌이'],['ah','skill','숙련 비용','숙련 비용 올리기 돈']];
const GS_TABKO={home:'홈',gear:'장비',quest:'퀘스트',dungeon:'던전',class:'특성',prof:'전문기술',ah:'경매장'};



const gsIc=u=>'<span class="gsi" style="background-image:url('+u+')"></span>';
const gsEm=e=>'<span class="gsi e">'+e+'</span>';
const GS_GR=[['go','🧭','화면'],['zo','🗺️','지역'],['it','🗡️','장비'],['q','📜','퀘스트'],['dg','🏰','던전·레이드'],['sk','✨','기술·특성'],['rc','📘','도안·마부'],['mt','🧪','재료']];
let _GSZ=null;

let GSPH=null;









const gsBtn=()=>'<button class="gsbtn" data-a="gsopen" aria-label="앱 전체 검색 (단축키 /)"><span class="gsbi" style="background-image:url('+ICO('inv_misc_spyglass_02')+')"></span><span class="gsbt">템·퀘스트·던전·도안 찾기</span><kbd>/</kbd></button>';
const gsBackBtn=()=>ui.gsFrom&&ui.gsFrom===ui.sheet?'<button class="gsback" data-a="gsback">‹ 「'+esc((ui.gsq||'').trim())+'」 검색 결과로</button>':'';
document.addEventListener('keydown',e=>{const t=e.target;
if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==='k'||e.key==='K')){const c=me();if(!c||ui.onb)return;e.preventDefault();if(ui.sheet==='srch'){const i=document.getElementById('gsin');if(i){i.focus();i.select()}}else gsOpen();return}
if(e.key==='Escape'){ui.gsFrom=null;if(t&&t.dataset&&t.dataset.c==='gsq'&&ui.sheet==='srch'){e.preventDefault();ui.sheet=null;rerender(true);return}}
if(e.key==='Enter'&&t&&t.dataset&&t.dataset.c==='gsq'){e.preventDefault();t.blur()}},true);

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=b.dataset.k;const c=me();if(a!=='dpmenu'&&/^dp/.test(a))ui.dpMenu=null;if(ui.mbm&&!/^mb/.test(a)&&!b.closest('.mbm'))ui.mbm=null;if(ui._shAt&&Date.now()-ui._shAt<450&&b.closest('.sheet,.sheet-bg'))return; NAVW='누름 '+a+(k?':'+String(k).slice(0,20):'');if(gsClick(a,k,b,c))return;
if(a==='bg'){if(e.target===b&&!(ui._shAt&&Date.now()-ui._shAt<450)){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true)}return}
if(a==='close'){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true);return}
if(a==='bkpend'){const code=ui.bkpend;ui.bkpend=null;ui.sheet=null;bkImport(code,k);return}
if(a==='look'){lookGo(k);render();window.scrollTo(0,0);return}
if(a==='lookend'||(LOOK&&a==='add')){lookOff();ui.onb=null;render();window.scrollTo(0,0);return}
if(LOOK&&LOOKX.test(a)){toast('둘러보는 중이에요 · 내 캐릭터를 만든 뒤에 할 수 있어요');return}
if(a==='sypaste'){syPaste();return}
if(a==='syaskgo'){const code=ui.sycode;ui.sycode=null;ui.sheet=null;rerender(true);if(code)syGo(code);return}
if(a==='badcp'){const t=badRec();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('원본을 복사했어요')).catch(()=>toast('복사하지 못했어요'));return}
if(a==='baddel'){try{localStorage.removeItem(KEY+'_bad')}catch(e){}rerender(true);return}
if(a==='bkundo'){bkUndo();return}
if(a==='syjn'){const t=document.querySelector('[data-c=syjoin]');const v=t&&t.value.trim();if(!v){toast('연동 코드를 먼저 넣어 주세요');return}toast('연결하는 중…');syJoin(v).then(ok=>{if(ok)ui.onb=null;toast(ok?'연결됐어요! 기록을 맞췄어요':(SY.err||'연결하지 못했어요'));render()});return}
if(a==='fsload'){fsLoad(k==='re'||k==='reauto',k==='auto'||k==='reauto');return}
if(a==='fspick'){fsPick(+k);return}
if(a==='fs'){const v=+k||1;try{localStorage.setItem(FS_KEY,String(v))}catch(e){}fsApply(v);render();toast('글씨 크기를 바꿨어요');return}
const o=ui.onb;
if(a==='onb-race'){o.race=k;if(o.cls&&!RACE_CLS[k].includes(o.cls)){o.cls='';o.spec=''}rerender(true);return}
if(a==='onb-cls'){o.cls=k;o.spec='';rerender(true);return}
if(a==='onb-spec'){o.spec=k;rerender(true);return}
if(a==='onb-lv-'||a==='onb-lv+'){o.lv=Math.max(1,Math.min(60,(+o.lv||1)+(a==='onb-lv+'?1:-1)));rerender(true);return}
if(a==='onb-x'){ui.onb=null;rerender();return}
if(a==='onb-arm'){const A=ARM[k];if(A){armFull([k]);o.arm=k;o.name=A.name;if(CL.includes(A.cls)){o.cls=A.cls;o.spec=''}const ar=armRace(A.race); o.race=ar&&(!o.cls||(RACE_CLS[ar]||[]).includes(o.cls))?ar:'';o.lv=+A.level||o.lv}rerender(true);return}
if(a==='onb-go'){if(LOOK)lookOff();if(!(o.race&&o.cls&&o.spec)||!(RACE_CLS[o.race]||[]).includes(o.cls))return;const n={id:newId(),name:(o.name||'').trim(),race:o.race,cls:o.cls,spec:o.spec,lv:Math.max(1,Math.min(60,+o.lv||1)),eq:{},fq:{},dq:{}};DB.list.push(n);DB.cur=n.id;if(o.arm){n.arm=o.arm;const sp=o.spec,go=()=>{armApply(n,true);n.spec=sp}; if(armHasFull(o.arm))go();else armNeed(o.arm).then(ok=>{if(ok&&DB.list.includes(n)){go();save();rerender(true)}})}save();ui.onb=null;ui.tab='home';ui.sheet=null;ui.dg=dgRunOf(me()) ;render();window.scrollTo(0,0);toast('캐릭터를 만들었어요');return}
if(a==='qareset'){if(!QA)return;DB=QA_DB();saveRaw();ui.onb=null;toast('시험용 칸을 처음 상태로 돌렸어요');rerender();return}
if(!c)return;
if(a==='cmpopen'){ui.cmpopen=ui.cmpopen===+k?null:+k;rerender(true);return}
if(ui.sheet==='stuck'&&/^(tab|goc|dgo|htab)$/.test(a)&&b.closest('.sheet')){ui.sheet=null;if(a==='htab'){ui.tab='home';ui.htab=k;render();setTimeout(()=>{const e=document.querySelector('.pvtab');if(e)e.scrollIntoView({block:'start'})},50);return}}
if(a==='tab'){ui.ahFrom=null;ui.pfFrom=null;{const o=TABS.findIndex(t=>t[0]===ui.tab),n=TABS.findIndex(t=>t[0]===k);if(o>=0&&n>=0&&o!==n)ui._tin=n>o?'l':'r'}ui.tab=k;ui.amback=null;if(ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}if(k==='quest'||k==='dungeon')qdbLoad();if(k==='dungeon')dggLoad();if(k!=='dungeon')ui.dg=dgRunOf(c) ;render();window.scrollTo(0,0);const dc=document.querySelector('.dchips');if(dc){const on=dc.querySelector('.on');if(on)dc.scrollLeft=dcL(on)}return}
if(a==='lv-'||a==='lv+'){setLv(c,c.lv+(a==='lv+'?1:-1));const i=document.querySelector('.lvbox input');if(i)i.value=c.lv;clearTimeout(lvT);lvT=setTimeout(()=>{lvT=0;rerender(true)},100);return}
if(a==='chars'){ui.sheet='chars';rerender(true);return}
if(a==='imp'){ui.sheet='imp';rerender(true);if(!QDB)qdbLoad();return}
if(a==='plan'){c.plan=k;ui.pz=null;save();rerender(true);return}
if(a==='pnode'){ui.pz=k;rerender(true);return}
if(a==='pdgo'){ui.pdgo=!ui.pdgo;rerender(true);return}
if(a==='pdgt'){c.pdg=c.pdg||[];const i=c.pdg.indexOf(k);if(i>=0)c.pdg.splice(i,1);else c.pdg.push(k);rmgForget(c,0,k);save();rerender(true);return}
if(a==='rsall'){ui.rsall=!ui.rsall;rerender(true);return}
if(a==='qcn'){c.qc=c.qc||{};const [qi,oi]=String(k).split('|');const g=((c.qp||{})[qi]||[])[+oi];let v=Math.max(0,Math.max(c.qc[k]||0,g?g[0]:0)+(+b.dataset.d||0)); {let O=null;try{O=qObjs(c,recQ(+qi)||{id:+qi})[+oi]}catch(e){}if(O&&O[2])v=Math.min(O[2],v)}c.qc[k]=v;save();rerender(true);return}
if(a==='rsback'){const B=c.rsBack||[];const bk=B.pop();if(!bk){rerender(true);return}c.ql=c.ql||{};c.mq=c.mq||{};let n=0;
for(const id in bk.ql){if((c.ql[id]??null)!==bk.nq[id]||(c.mq[id]??null)!==bk.nm[id])continue;if(bk.ql[id]==null)delete c.ql[id];else c.ql[id]=bk.ql[id];if(bk.mq[id]==null)delete c.mq[id];else c.mq[id]=bk.mq[id];n++}
if(bk.rb){const R=c.rpbd=c.rpbd||{};for(const id in bk.rb){if(bk.rb[id]==null)delete R[id];else R[id]=bk.rb[id]}if(!Object.keys(R).length)delete c.rpbd}
if(bk.lp)c.lpos=bk.lp;else delete c.lpos;if(bk.pl)c.rsPlan=bk.pl;else delete c.rsPlan;if(!B.length)delete c.rsBack;else c.rsBack=B;save();toast(n||!Object.keys(bk.ql).length?'↩ 이전 단계로 돌아왔어요 · '+bk.s:'그 뒤에 게임에서 바뀌어서 위치만 되돌렸어요');rerender(true);return}
if(a==='rsdone'){const P=recPlans(c);const pk=P.find(p=>p.k===c.plan)||P[0];if(!pk)return;
const html=recView(c);const ST=ui._st;if(!ST||!ST[0])return;const left=stDoneApply(c,ST);
save();toast(left?'퀘스트창이 꽉 차서 '+left+'개는 안 받았어요 ('+qlN(c)+'/'+QL_MAX+') · 반납하거나 포기하면 다시 나와요':'✓ '+stLbl(ST[0])+' 끝 · 다음 단계로');rerender(true);return}
if(a==='dgrall'){ui.dgrall=!ui.dgrall;rerender(true);return}
if(a==='stchk'){c.stChk=c.stChk||{};if(c.stChk[k])delete c.stChk[k];else c.stChk[k]=1;if(!Object.keys(c.stChk).length)delete c.stChk;save();if(ui.qmode==='atlas'&&mapSt(c)!=='game'&&AM&&AM.draw&&ui.amq){amPanel({kind:'focus'})}else rerender(true);return}
if(a==='stmap'){const ST=ui._st;const L=ST&&ST[0]?stSeq(ST[0]):[];if(!L.length)return;const i=Math.max(0,Math.min(L.length-1,+k||0));ui.amseq={L,i,lp:c.lpos||null};ui._seqGo=1;const t=document.createElement('button');t.dataset.a='mmgo';t.dataset.k=String(L[i][0]);document.body.appendChild(t);t.click();t.remove();return}
if(a==='amseq'){const S=ui.amseq;if(!S)return;const j=S.i+(+k);if(j<0||j>=S.L.length)return;S.i=j;ui.amq=S.L[j][0]; if(mapSt(c)==='game'){rerender(true);return}ui.amfit=1;const FO=amFocus(ui.amq);if(FO&&FO.P[0])ui.am=amFit(FO);if(AM&&AM.draw){AM.draw();amPanel({kind:'focus'})}else rerender(true);return}
if(a==='dgrsdone'){const d=DG[k];const ST=d&&dgOwnRoute(c,d);if(!ST||!ST[0])return;const lb=stLbl(ST[0]);const left=stDoneApply(c,ST,1);
save();toast(left?'퀘스트창이 꽉 차서 '+left+'개는 안 받았어요 ('+qlN(c)+'/'+QL_MAX+')':'✓ '+lb+' 끝 · 다음으로');rerender(true);return}
if(a==='dgrmap'){ const [sl,i]=String(k).split(':');if(!DG[sl])return;ui.amback={tab:ui.tab,qmode:ui.qmode,dg:ui.dg,dtab:ui.dtab,y:window.scrollY,dgr:1};try{history.pushState({amback:1},'')}catch(e){}
ui.amdgr=sl;ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=null;ui.amall=0;ui.am=null;const R=amRoute(c);ui.amstep=Math.max(0,R.findIndex(r=>r.ks.includes(+i+1)));if(window.innerWidth<1000){ui.amfull=true;document.body.classList.add('amfull')}render();window.scrollTo(0,0);return}
if(a==='mapst'&&b.dataset.f==='mini'){c.miniStyle=k;save();rerender(true);return}
if(a==='mapst'){c.mapStyle=k;ui.amForce=0;save();rerender(true);if(ui.qmode==='atlas'&&k==='atlas')setTimeout(()=>{try{amInit()}catch(e){}},30);return}
if(a==='gz'){ui.gz=k;ui.amq=null;rerender(true);return}
if(a==='rmap'){c.recMap=!recMapOn(c);save();rerender(true);return}
if(a==='lhsel'){ui.lhsel=ui.lhsel===k?null:k;rerender(true);return}
if(a==='side'&&k==='chars'){ if(history.state&&history.state.side){ui._goChars=1;try{history.back();return}catch(e){ui._goChars=0}}ui.side=false;sideLock(false);clearInterval(sideIv);sideIv=null;document.body.classList.remove('sidem');ui.sheet='chars';rerender(true);return}
if(a==='side'){if(k==='0'&&history.state&&history.state.side){try{history.back();return}catch(e){}}sideOn(k!=='0');return}
if(a==='pindel'){const L=(c.notes&&c.notes.p)||[];const i=+k;const n=L[i];if(!n)return;L.splice(i,1);pinGone(c,n,true);save();ui.sheet=null;ui.noteNew=0;rerender(true);toastUndo('지도 메모를 지웠어요',()=>{const M=c.notes.p=c.notes.p||[];M.splice(Math.min(i,M.length),0,n);pinGone(c,n,false);save();rerender(true)});return}
if(a==='nall'){ui.nAll=!ui.nAll;rerender(true);return}
if(a==='notego'){const n=((c.notes&&c.notes.p)||[])[+k];if(!n)return;ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=null;ui.am={c:n.c,z:2.6,cx:n.x,cy:n.y}; ui.amForce=1;render();return}
if(a==='townall'){ui.townAll=!ui.townAll;rerender(true);return}
if(a==='chgall'){ui.chgAll=!ui.chgAll;rerender(true);return}
if(a==='hsc'){const was=ui.htab===k;ui.htab=was?'':k;rerender(true);if(was)setTimeout(()=>{const e=document.querySelector('.pvtab');if(e&&e.getBoundingClientRect().top<0)e.scrollIntoView({block:'start'})},0);return}
if(a==='htab'){ui.htab=k;rerender(true);return}
if(a==='ahv'){ui.ahv=k;ui.ahI=null;ui.ahN=0;ui.ahFk=null;if(k!=='find')ui.ahq='';rerender(true);return}
if(a==='ahqx'){ui.ahq='';ui.ahI=null;rerender(true);return}
if(a==='ahI'){ui.ahI=ui.ahI===+k&&!ahWide()?null:+k;rerender(true);return}
if(a==='ahpf'){ui.ahpf=k;ui.ahI=null;ui.ahN=0;ui.ahpfR=0;rerender(true);return}
if(a==='ahwt'){ui.ahwt=+k||0;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahwpf'){ui.ahwpf=k;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahwso'){ui.ahwso=k;ui.ahN=0;rerender(true);return}
if(a==='ahwo'){ui.ahwo=!ui.ahwo;ui.ahN=0;rerender(true);return}
if(a==='ahvp'){const p=ui.ahpf;ui.ahv=k;ui.ahI=null;ui.ahN=0;if(k==='writ')ui.ahwpf=p;if(k==='skill'&&typeof PROFS!=='undefined'){const P=PROFS.find(x=>x.ko===p);if(P)ui.ahsk=P.id}rerender(true);return}
if(a==='ahpfr'){const e=document.getElementById('ahpfr');if(e)e.scrollIntoView({behavior:'smooth',block:'start'});return}
if(a==='ahpfr2'){ui.ahpfR=1;rerender(true);return}
if(a==='ahso'){ui.ahso=k;ui.ahN=0;rerender(true);return}
if(a==='ahso2'){ui.ahso2=k;ui.ahN=0;rerender(true);return}
if(a==='ahcat'){ui.ahcat=k;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahcan'){ui.ahcan=!ui.ahcan;ui.ahN=0;rerender(true);return}
if(a==='ahmore'){ui.ahN=(ui.ahN||20)+30;rerender(true);return}
if(a==='ahfk'){ui.ahFk=k;rerender(true);return}
if(a==='ahgr'){ui.ahgr=k;rerender(true);return}
if(a==='ahmp'){ui.ahmp=k;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahmvn'){ui.ahN=(ui.ahN||8)+20;rerender(true);return}
if(a==='ahfind'){ui.ahv='find';ui.ahq=ahNm(+k);ui.ahI=+k;rerender(true);return}
if(a==='ahdur'){ui.ahdur=+k;rerender(true);return}
if(a==='ahwo'){ui.ahWo=k?+k:null;ui.ahWm='b';rerender(true);return}
if(a==='ahwm'&&c){const [id,m]=String(k).split(':');ui.ahWm=m;const W=c.ahw;if(W&&W[id]){const H=ahHouse(c);const base=H?ahWBase(c,H.k,ahStats(H.k)||new Map(),+id):0;W[id].m=m;if(base)W[id].t=Math.max(1,Math.round(base));W[id].a=Date.now();save()}rerender(true);return}
if(a==='ahwt'&&c){const [id,m,v]=String(k).split(':');if(!(+id)||!(+v>0))return;const nw=!(c.ahw&&c.ahw[id]);c.ahw=c.ahw&&typeof c.ahw==='object'?c.ahw:{};c.ahw[id]={m:m==='s'?'s':'b',t:Math.round(+v),a:Date.now()};ui.ahWo=null;save();if(nw)toast('⭐ 관심 목록에 넣었어요');rerender(true);return}
if(a==='ahtm'&&c){const [w,i,r,s1,s2]=String(k).split(':');if(!(w==='s'||w==='m')||!(+i)||!(+r))return;const key=ahTmK(w,+i,+r);
const R=AHRC.get(+r)||{};let n='',z='',xy='';
if(w==='s'){const v=AHVN.get(i)||{};n=v.nm||'';z=v.zn||'';xy=v.xy||''}else{const m=(R.mb||[]).find(x=>x.id===+i)||{};n=m.nm||'';z=m.zn||'';xy=m.xy||''}
c.ahtm=c.ahtm&&typeof c.ahtm==='object'?c.ahtm:{};const nw=!c.ahtm[key];const A=Math.max(0,+s1||0);
c.ahtm[key]={t:Date.now(),w,i:+i,r:+r,a:A,b:Math.max(A,+s2||A),n,z,xy};save();
toast(nw?'⏱️ 타이머를 걸었어요 · 관심 칸에서도 보여요':'⏱️ 지금부터 다시 셀게요');rerender(true);return}
if(a==='ahtmdel'&&c){const T=c.ahtm||{};const o=T[k];if(!o)return;delete T[k];save();rerender(true);toastUndo('타이머를 껐어요',()=>{c.ahtm=c.ahtm||{};c.ahtm[k]=o;save();rerender(true)});return}
if(a==='ahtmpf'){ui.ahtmpf=k;rerender(true);return}
if(a==='ahwdel'&&c){const W=c.ahw||{};const o=W[k];if(!o)return;delete W[k];save();rerender(true);toastUndo('관심 목록에서 뺐어요',()=>{c.ahw=c.ahw||{};c.ahw[k]=o;save();rerender(true)});return}
if(a==='ahbw'){ui.ahbw=k;ui.ahN=0;rerender(true);return}
if(a==='ahbm'){ui.ahbm=!ui.ahbm;ui.ahN=0;rerender(true);return}
if(a==='ahbs'){ui.ahbs=k;rerender(true);return}
if(a==='ahbq'&&c){const [id,d]=String(k).split(':');const CL=typeof D_CLS!=='undefined'&&D_CLS[c.cls]||{specs:[]};const sp=ui.ahbs&&CL.specs.some(s=>s.id===ui.ahbs)?ui.ahbs:c.spec||'';const L=ahBuyList(c.cls,sp);
const it=L.core.find(x=>x[0]===+id);const ex=L.ext.find(x=>x[0]===+id);const Q=c.ahbuy=c.ahbuy&&typeof c.ahbuy==='object'?c.ahbuy:{};const FU=ui.ahbf==='1';const def=it?it[1]:ex&&FU?ex[1]:0;const cur=Q[id]!=null?+Q[id]||0:def;
const n=Math.max(0,Math.min(99,cur+(+d||0)+(!it&&ex&&cur===0&&+d>0?ex[1]-1:0)));if(n===def||(!it&&!ex&&n===0))delete Q[id];else Q[id]=n;save();rerender(true);return}
if(a==='ahbf'){ui.ahbf=k;rerender(true);return}
if(a==='ahbsw'&&c){const [x,y,n]=String(k).split(':').map(Number);const o=Object.assign({},c.ahbuy||{});c.ahbuy=Object.assign({},o,{[x]:0,[y]:n});save();rerender(true);toastUndo('싼 것으로 바꿨어요',()=>{c.ahbuy=o;save();rerender(true)});return}
if(a==='ahbadd'&&c){const o=Object.assign({},c.ahbuy||{});c.ahbuy=Object.assign({},o,{[k]:Math.max(1,(+o[k]||0)+1)});save();rerender(true);toastUndo('장보기에 넣었어요',()=>{c.ahbuy=o;save();rerender(true)});return}
if(a==='ahbr'&&c){const o=c.ahbuy;c.ahbuy={};save();rerender(true);if(o&&Object.keys(o).length)toastUndo('개수를 처음대로 돌렸어요',()=>{c.ahbuy=o;save();rerender(true)});return}
if(a==='ahlr'){ui.ahlr=k;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahsk'){ui.ahsk=k;ui.ahI=null;ui.ahN=0;rerender(true);return}
if(a==='ahfg'){ui.ahfg=!ui.ahfg;ui.ahN=0;rerender(true);return}
if(a==='ahgp'){ui.ahgp=k;rerender(true);return}
if(a==='ahggq'&&c){const o=c.gGoal;c.gGoal=Math.max(1,+k||0)*1e4;save();rerender(true);if(o&&o!==c.gGoal)toastUndo('목표를 바꿨어요',()=>{c.gGoal=o;save();rerender(true)});return}
if(a==='ahggx'&&c){const o=c.gGoal;delete c.gGoal;save();rerender(true);if(o)toastUndo('목표를 지웠어요',()=>{c.gGoal=o;save();rerender(true)});return}
if(a==='gopf'){ui.tab='prof';if(k)ui.pf=k;ui.pftab='shop';render();window.scrollTo(0,0);return}
if(a==='goaddon'){ui.tab='home';ui.htab='addon';render();window.scrollTo(0,0);return}
if(a==='ahwho'){const d=b.closest('details');ui.ahWhenO=!(d&&d.open);return}
if(a==='goah'){ui.tab='ah';if(/^hot/.test(k||'')){ui.ahv='hot';ui.ahcat=k.split(':')[1]||'all'}else{ui.ahv='craft';if(k)ui.ahpf=k}ui.ahI=null;ui.ahN=0;render();window.scrollTo(0,0);return}
if(a==='bagk'){ui.bagk=k;rerender(true);return}
if(a==='townk'){ui.townk=ui.townk===k?null:k;rerender(true);return}
if(a==='gobag'){if(c&&c.bag){ui.tab='gear';ui.gsub='bag';ui.gslot=null}else{ui.tab='home';ui.htab='addon'}render();window.scrollTo(0,0);return}
if(a==='pvreset'){if(!PVP||QA)return;try{const o=JSON.parse(localStorage.getItem('wowf2'));if(o&&o.list){DB=o;saveRaw();toast('실제 앱 기록을 다시 가져왔어요');rerender()}else toast('실제 앱 기록이 없어요')}catch(e){toast('가져오지 못했어요')}return}
if(a==='jlall'){ui.jlAll=!ui.jlAll;rerender(true);return}
if(a==='msold'){ui.msOld=!ui.msOld;rerender(true);return}
if(a==='tbud'){c.tbud=+k||0;save();rerender(true);return}
if(a==='rwpick'){const [q,i]=k.split(':').map(Number);c.rwPick=c.rwPick||{};const back=c.rwPick[q]===i;if(back)delete c.rwPick[q];else c.rwPick[q]=i;save();toast(back?'앱 추천으로 되돌렸어요':'고를 템으로 정했어요 · 게임 툴팁 코드를 다시 넣으면 반영돼요');rerender(true);return}
if(a==='fpk'){c.fpk=c.fpk||{};if(c.fpk[k])delete c.fpk[k];else c.fpk[k]=1;save();rerender(true);return}
if(a==='lgv'){c.lgRoute=!c.lgRoute;save();rerender(true);return}
if(a==='qlrm'){if(c.ql){const was=c.ql[+k];delete c.ql[+k];save();rerender(true);toastUndo('퀘스트창에서 뺐어요 (포기)',()=>{const cc=me();cc.ql=cc.ql||{};cc.ql[+k]=was;save();rerender(true)})}return}
if(a==='specfix'){ const two=ui.tab==='gear'&&dspView(c)._dsp===2,key=two?'spec2':'spec',ak=two?'specAck2':'specAck';const was=c[key],id=c.id;const C=D_CLS[c.cls];if(!C||!C.specs.some(x=>x.id===k))return;c[key]=k;delete c[ak];save();const S=C.specs.find(x=>x.id===k);toastUndo((S?S.name:k)+' 기준으로 추천해요',()=>{const cc=DB.list.find(x=>x&&x.id===id);if(!cc)return;cc[key]=was;save();rerender(true)});rerender(true);return}
if(a==='specack'){c[ui.tab==='gear'&&dspView(c)._dsp===2?'specAck2':'specAck']=k;save();rerender(true);return}
if(a==='krsp'){rpKey(c);ui.rp.k=k;rerender(true);return}
if(a==='krbv'){ui.krbv=k;rerender(true);return}
if(a==='bsstg'||a==='bssrc'){if(!c)return;const p=bsPick(c);if(a==='bsstg'){p[0]=k;ui.bslv=k==='lv'&&(c.lv||1)>=60?c.id:null}else p[1]=k;ui.bsx=a==='bssrc'?k:null;ui.bssl=null;if(!(a==='bsstg'&&k==='lv'&&(c.lv||1)>=60)){c.bstd=p[0]+'/'+p[1];save()}rerender(true);return}
if(a==='bsslot'){ui.bssl=k;rerender(true);return}
if(a==='bsvar'){if(ui.bsv)ui.bsv.i=+k||0;ui.bssl=null;rerender(true);return}
if(a==='krtb'){ui.krt=k;if(k==='t')try{localStorage.setItem('wfh_t1seen','1')}catch(e){}rerender(true);return}
if(a==='rlv'){const i=k.indexOf(':');ui.rl=ui.rl||{};ui.rl[k.slice(0,i)]=k.slice(i+1);rerender(true);return}
if(a==='krcl'){rpKey(c);const S=(D_CLS[k]||{specs:[]}).specs;ui.rp.k=k+'/'+(k===c.cls?c.spec:(S[0]||{}).id);rerender(true);return}
if(a==='simi'){const [k0,i0]=k.split('|');ui.simi={k:k0,i:+i0||0};rerender(true);return}
if(a==='simw'){const [k0,i0]=k.split('|');const S=SIM&&SIM.s[k0]&&SIM.s[k0][+i0];if(!S)return;const hv=id=>Object.values(c.eq||{}).includes(id)||!!ownedOf(c,id);const need=[...new Set(S.e.map(x=>x[1]).filter(id=>IT.get(id)&&IT.get(id).ph!=='x'&&!hv(id)&&!(k0===c.cls+'/'+c.spec&&nowBetter(c,IT.get(id),null,1))))];c.wish=c.wish||[];
if(need.every(id=>c.wish.includes(id)))c.wish=c.wish.filter(id=>!need.includes(id));else need.forEach(id=>{if(!c.wish.includes(id))c.wish.push(id)});save();rerender(true);return}
if(a==='bisw'){const [bk,bw]=k.split('|');const E=D_METH.bis&&D_METH.bis.s[bk];if(!E)return;const hv=id=>Object.values(c.eq||{}).includes(id)||!!ownedOf(c,id);const need=(bw==='rb'&&E.rb?E.rb:E.r).filter(r=>!/얼라이언스는 못 받아요/.test(r[4]||'')).map(r=>r[1]).filter(id=>id&&IT.get(id)&&!hv(id)&&!(bk===c.cls+'/'+c.spec&&nowBetter(c,IT.get(id),null,1)));c.wish=c.wish||[];
if(need.every(id=>c.wish.includes(id))){c.wish=c.wish.filter(id=>!need.includes(id));toast('BiS 찜 '+need.length+'개를 뺐어요')}else{const add=need.filter(id=>!c.wish.includes(id));c.wish.push(...add);toast('⭐ BiS '+add.length+'개 찜했어요 · 로드맵 「부위별 목표 템」에 들어가요')}save();rerender(true);return}
if(a==='hitt'){c.hitT=k==='boss'?'boss':'mob';save();rerender(true);return}
if(a==='unkok'){c.mq=c.mq||{};const id=+k,was=c.mq[id];const X=QDB&&QDB.get(id);c.mq[id]=1;if(c.unkL)delete c.unkL[id];save();toastUndo('「'+((X&&X.n)||'')+'」 끝냄으로 표시 · 이어지는 퀘스트를 단계에 넣었어요',()=>{const cc=me();if(!cc)return;if(was)cc.mq[id]=was;else delete cc.mq[id];save();rerender(true)});rerender(true);return}
if(a==='unklt'){c.unkL=c.unkL||{};c.unkL[+k]=1;save();rerender(true);return}
if(a==='unkre'){delete c.unkL;save();rerender(true);return}
if(a==='rskip'){const id=+k;const X=QDB&&QDB.get(id);c.rsSkip=c.rsSkip||{};c.rsSkip[id]=Date.now();save();
toastUndo('「'+((X&&X.n)||id)+'」 건너뛰었어요 · 동선을 다시 짰어요',()=>{const cc=me();if(!cc||!cc.rsSkip)return;delete cc.rsSkip[id];if(!Object.keys(cc.rsSkip).length)delete cc.rsSkip;save();rerender(true)});rerender(true);return}
if(a==='rsunskip'){if(!c.rsSkip)return;if(k==='all')delete c.rsSkip;else{delete c.rsSkip[k];if(!Object.keys(c.rsSkip).length)delete c.rsSkip}save();toast('↩ 다시 넣었어요 · 동선을 다시 짰어요');rerender(true);return}
if(a==='qldone'){c.mq=c.mq||{};c.mq[+k]=1;if(c.ql)delete c.ql[+k];save();toast('끝냄으로 표시하고 퀘스트창에서 뺐어요');rerender(true);return}
if(a==='impgo'){const P=ui.imp;if(!P)return; let T=c;
if(k==='new'){if(!CINFO[P.cls])return;T=Object.assign(impNewC(P,c),{id:newId(),_t:Date.now()});DB.list.push(T)}else if(k){T=DB.list.find(y=>y&&y.id===k);if(!T)return}
if(impClsBad(P,T)){toast('⚠ 코드 속 캐릭터('+(CINFO[P.cls]?CINFO[P.cls][0]:P.cls)+')와 직업이 달라서 넣지 않았어요');return}
const {n,extra}=impApply(T,P);if(ui.fsPickCode&&ui.impraw===ui.fsPickCode){T.fsT=ui.fsPickT;T.fsName=P.name}if(T!==c){DB.cur=T.id;ui.qz=null;ui.dg=dgRunOf(T)}charDedupNow();
ui.impExtra=extra.join(' · ');ui.imp=null;ui.impraw='';ui.sheet=null;if(P.log.length){ui.tab='quest';ui.qmode='log'}const t0=Date.now();save();if(SAVE_ERR>=t0)toast('⚠ 저장 공간이 모자라 불러온 기록을 저장하지 못했어요 · 새로고침하면 사라져요');else toast((T!==c?'「'+(gameNm(T)||T.name)+'」 캐릭터에 넣었어요 · ':'')+'✓ 끝낸 퀘스트 '+P.done.length+'개를 불러왔어요 (새로 '+n+'개)'+(ui.impExtra?' · '+ui.impExtra:''));ui.impEq=null;ui.impSp=null; ui.impAlt=null;ui.impTl=null;rerender(true);return}
if(a==='pick'){DB.cur=k;save();ui.sheet=null;ui.dg=dgRunOf(me()) ;ui.qz=null;render();window.scrollTo(0,0);toast('캐릭터를 바꿨어요');return}
if(a==='add'){ui.sheet=null;ui.onb={name:'',race:c.race,cls:'',spec:'',lv:1};render();window.scrollTo(0,0);return}
if(a==='del'){ if(ui.delAsk!==c.id){ui.delAsk=c.id;rerender(true);return}DB.del=DB.del||{};DB.del[c.id]=Math.max(Date.now(),(c._t||0)+1);DB.list=DB.list.filter(x=>x.id!==c.id);DB.cur=DB.list[0]?DB.list[0].id:null;save();ui.delAsk=0;ui.sheet=null;dgRunSet(c,null); ui.dg=dgRunOf(me());render();toast('지웠어요');return}
const rcNo=(r,cl)=>{if(!RACE_CLS[r]||!cl||RACE_CLS[r].includes(cl))return false;toast(((RACES.find(x=>x[0]===r)||[])[1]||r)+' '+((CINFO[cl]||[])[0]||cl)+' 조합은 게임에서 만들 수 없어요');return true};
if(a==='crace'){if(rcNo(k,c.cls))return;c.race=k;save();rerender(true);return}
if(a==='armlink'){c.arm=k;if(armHasFull(k)){armApply(c,false,true);rerender(true);return}save();rerender(true);toast('장비 불러오는 중…');armNeed(k).then(ok=>{if(c.arm!==k)return;if(ok)armApply(c,false,true);else toast('장비를 아직 못 받았어요 · 잠시 뒤 자동으로 맞춰요');rerender(true)});return}
if(a==='armnow'){armApply(c);rerender(true);return}
if(a==='armoff'){delete c.arm;save();rerender(true);return}
if(a==='ccls'){if(c.cls!==k&&rcNo(c.race,k))return;if(c.cls!==k){const s1o=c.spec,s2o=c.spec2;c.cls=k;c.spec=D_CLS[k].specs[0].id;c.spec2=null;c.tal2=null;c.eq={};rmgSp(c,s1o,s2o);save()}rerender(true);return}
if(a==='spec'){ const two=ui.dsp==='2'&&dspOn(c);const mine=two?'spec2':'spec',oth=two?'spec':'spec2';const s1o=c.spec,s2o=c.spec2;
if(c[oth]===k&&(c.lv||1)>=40&&c.spec2){const s1=c.spec,t1=c.tal,p1=c.setPick;c.spec=c.spec2;c.tal=c.tal2;c.spec2=s1;c.tal2=t1; c.setPick=c.setPick2;c.setPick2=p1;if(c.setPick==null)delete c.setPick;if(c.setPick2==null)delete c.setPick2}else c[mine]=k;rmgSp(c,s1o,s2o);save();rerender(true);return}
if(a==='lgk'){ui.lgk=k;rerender(true);return}if(a==='lgtab'){ui.lgtb=k;rerender(true);const t=document.querySelector('.lgtop');if(t&&t.getBoundingClientRect().top<0)t.scrollIntoView();return}if(a==='lgslot'){ui.lgsl=k;rerender(true);return}if(a==='lgbo'){ui.lgbo=!ui.lgbo;rerender(true);return}if(a==='lgb'){ui.lgb=k;ui.lgbo=false;rerender(true);return}if(a==='lgh'){ui.lgh=k;rerender(true);return}if(a==='lgt'){ui.lgt=!ui.lgt;rerender(true);return}
if(a==='csec'){if(k==='prof'){ui.tab='prof';render();window.scrollTo(0,0);return}ui.csec=k;rerender(true);return}
if(a==='rprep'){ if(k==='buy'){ui.tab='ah';ui.ahv='buy';ui.ahI=null;ui.ahN=0}else if(k==='tal'){ui.tab='class';ui.csec='tal';ui.tlv='top'}else{ui.tab='gear';ui.gsub='ench';ui.gslot=null}render();window.scrollTo(0,0);return}
if(a==='tlv'){ui.tlv=k;rerender(true);return}
if(a==='tlb'){ui.tlb=+k||0;rerender(true);return}
if(a==='tlbc'){const TK=tpgK(c),cc=TK==='tal2'?dspView(c):c;const W=wclOf(c.cls,cc.spec);const B=W&&W.t.top[Math.min(+ui.tlb||0,W.t.top.length-1)];if(!B)return;const o=c[TK];c[TK]={cls:c.cls,r:Object.assign({},B[1])};ui.tlv='me';save();rerender(true);toastUndo('상위권 빌드로 바꿨어요',()=>{if(o)c[TK]=o;else delete c[TK];save();rerender(true)});return}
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
if(a==='skd'){ui.skd=ui.skd===k?null:k;rerender(true);return}
if(a==='skx'){ui.skx=ui.skx||{};ui.skx[k]=!ui.skx[k];rerender(true);return}
if(a==='goc'){if(k==='prof')ui.tab='prof';else{ui.tab='class';ui.csec=k}render();window.scrollTo(0,0);return}
if(a==='pf'){if(ui.pf!==k)ui.pfrq='';ui.pf=k;rerender(true);return}
if(a==='mgo'){const [t,sb]=String(k).split(':');if(!TABS.some(x=>x[0]===t))return;ui.tab=t;ui.amback=null;if(ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}if(t==='quest'||t==='dungeon')qdbLoad();if(t!=='dungeon')ui.dg=dgRunOf(c);if(t==='quest'&&sb){ui.qmode=sb;ui._qpick=1}else if(t==='gear'&&sb){ui.gsub=sb;ui.gslot=null}else if(t==='home'&&sb)ui.htab=sb;else if(t==='prof'&&sb)ui.pf=sb;else if(t==='ah'&&sb){ui.ahv=sb;ui.ahI=null;ui.ahN=0;ui.ahFk=null;ui.ahq=''}render();window.scrollTo(0,0);if(t==='home'&&sb)setTimeout(()=>{const e=document.querySelector('.pvtab');if(e)e.scrollIntoView({block:'start'})},50);return}
if(a==='t1go'){if(!c)return;try{localStorage.setItem('wfh_t1seen','1')}catch(e){}const here=ui.tab==='gear'&&ui.gsub==='raid';ui.tab='gear';ui.gsub='raid';ui.gslot=null;ui.krt='t';if(!here)ui.rp=null;render();
if(here)setTimeout(()=>{const e=document.querySelector('.krp .krtab');if(e)e.scrollIntoView({block:'start',behavior:'smooth'})},60);else window.scrollTo(0,0);return}
if(a==='rlb'){if(!c)return;const [ri,bi]=k.split(':').map(Number);ui.sheet=null;ui.tab='gear';ui.gsub='raid';ui.gslot=null;ui.krt='l';ui.rp=null;ui.rl=Object.assign({},ui.rl||{},{v:'b',r:ri,f:'a'});ui.mfo=ui.mfo||{};ui.mfo['rlb'+ri+'_'+bi]=true;render();
setTimeout(()=>{const e=document.querySelector('.krp details[data-k="rlb'+ri+'_'+bi+'"]');if(e)e.scrollIntoView({block:'start',behavior:'smooth'});else window.scrollTo(0,0)},60);return}
if(a==='t1q'){if(!c)return;c.t1q=c.t1q||{};const v=((c.t1q[k]|0)+1)%4;if(v)c.t1q[k]=v;else delete c.t1q[k];if(!Object.keys(c.t1q).length)delete c.t1q;save();rerender(true);return}
if(a==='ef'){ui.ef=k;rerender(true);return}
if(a==='rdst'){const n=+k;if(n>=0&&n<3)ui.rdst=n;rerender(true);return}
if(a==='rmgx'){ui.rmgx=ui.rmgx===k?null:k;rerender(true);return}
if(a==='rmgw'||a==='rmgw0'){const [sl,id]=String(k).split('|');const it=IT.get(+id);if(!it||!SLOTS.some(x=>x[0]===sl))return;c.bisPick=Object.assign({},c.bisPick);
if(a==='rmgw0'){c.bisPick[sl]=0;toast('이 칸은 다시 추천대로 해요')}else{c.bisPick[sl]=+id;toast('⭐ '+it.nm+' · 이 칸 내 BiS로 했어요')}
ui.rmgx=null;save();rerender(true);return}
if(a==='rmsub'){const [t,v]=String(k).split(':');if(['gear','set'].includes(t)&&['goal','tier','band','set','rep','fin'].includes(v)){ui.rmsub=Object.assign({},ui.rmsub,{[t]:v})}rerender(true);return}
if(a==='rmtab'){if(['do','gear','leg','set'].includes(k))ui.rmtab=k;rerender(true);const t=document.querySelector('.rmtabs');if(t){const hd=document.querySelector('header,.top,.hdr');const y=t.getBoundingClientRect().top+scrollY-((hd&&hd.offsetHeight)||70)-8;if(scrollY>y)scrollTo({top:y})}return}
if(a==='rmjump'){const el=document.getElementById(k);if(el){if(el.tagName==='DETAILS')el.open=true;const hd=document.querySelector('header,.top,.hdr');const y=el.getBoundingClientRect().top+scrollY-((hd&&hd.offsetHeight)||70)-8;scrollTo({top:y,behavior:'smooth'})}return}
if(a==='efst'){const n=+k;if(n>=0)ui.efst=n;rerender(true);return}
if(a==='efr'){ui.efr=+k||5;rerender(true);return}
if(a==='efgo'){if(!c)return;c.plan='gear';ui.pz=null;ui.qmode='rec';ui._qpick=1;save();rerender(true);window.scrollTo(0,0);return}
if(a==='qmode'){ui.qmode=k;ui._qpick=1;if(ui.amdgr){ui.amdgr=null;ui.am=null;ui.amstep=0}rerender(true);return}
if(a==='qz'){ui.qz=k;rerender(true);return}
if(a==='mc'){ui.mc=k;ui.mz=null;rerender(true);return}
if(a==='mk'){ui.mk=k;ui.mz=null;rerender(true);return}
if(a==='qcls'){ui.qmode='map';ui.mk='cls';ui.mz=null;rerender(true);window.scrollTo(0,0);return}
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
if(a==='armrq'){const f=b.closest('.armrq')||document;const n=(f.querySelector('[data-c=armrqn]')||{}).value||'',rg=(f.querySelector('[data-c=armrgn]')||{}).value||'kr';ui.armreqOpen=1;armReq(rg,n).then(m=>{toast(m);rerender(true)});return}
if(a==='sycp'){const t=syLink();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('링크를 복사했어요 · 다른 기기에서 열면 연결돼요'),()=>{prompt('이 링크를 복사하세요',t)});return}
if(a==='syqr'){ui.syqr=!ui.syqr;rerender(true);return}
if(a==='bkin'){const t=document.querySelector('[data-c=bkin]');if(t&&t.value.trim())bkImport(t.value,k);else toast('코드를 먼저 붙여 넣으세요');return}
if(a==='dtab'){ui.dtab=k;rerender(true);dtabTop();return}
if(a==='ddgo'){ ui.dtab='loot';rerender(true);const el=document.getElementById('dd2')||document.querySelector('.ddqi');if(el)window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-(topH.h||0)-12));else dtabTop(true);return}
if(a==='ddx'){ui.ddx=ui.ddx||{};ui.ddx[k]=!ui.ddx[k];rerender(true);return}
if(a==='ddo'){ui.ddo=ui.ddo||{};ui.ddo[k]=!b.parentElement.classList.contains('on');rerender(true);return}
if(a==='dqf'){ui.dqf=k;rerender(true);dtabTop();return}
if(a==='dqcopy'){const d0=DG[k];if(!c||!d0)return;const t=dqPrepTxt(c,d0);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('복사했어요 · 디스코드·카톡에 붙여 넣으세요')).catch(()=>{prompt('복사해서 쓰세요',t)});return}
if(a==='lf'){ui.lf=k;rerender(true);return}
if(a==='legdg'){c.legDg=c.legDg||{};if(c.legDg[k])delete c.legDg[k];else c.legDg[k]=Date.now();save();toast(c.legDg[k]?'✓ 깼음으로 표시했어요':'표시를 지웠어요');rerender(true);return}
if(a==='rk'){c.dk=c.dk||{};const m=c.dk[ui.dg]=c.dk[ui.dg]||{};if(!m._s)m._s=Date.now();dgRunSet(c,ui.dg);if(m[k])delete m[k];else{m[k]=Date.now();toast('✓ '+k+' 잡음')}save();rerender(true);return}
if(a==='rkgo'){c.dk=c.dk||{};c.dk[ui.dg]={_s:Date.now()};dgRunSet(c,ui.dg); save();toast('시작! 보스 잡으면 ✓ 눌러 주세요');rerender(true);return}
if(a==='rkend'){const d=DG[ui.dg];if(!d)return;const S=dgState(c,d);const ups=dgEndItems(c,d);
ui.de={q:new Set(S.left.filter(q=>(c.ql||{})[q.id]).map(q=>q.id)),i:new Set(),res:null};ui.sheet='dgend:'+d.slug;rerender(true);return}
if(a==='rkclr'){if(c.dk)delete c.dk[ui.dg]; if(ui.dga&&ui.dga[0]===ui.dg)ui.dga=[ui.dg,c.lv];save();ui.sheet=null;toast('체크를 지웠어요');rerender(true);return}
if(a==='deq'||a==='dei'){const S=a==='deq'?ui.de.q:ui.de.i;const v=+k;if(S.has(v))S.delete(v);else{if(a==='dei'){const it=IT.get(v);const bs=bestSlot(it,c);[...S].forEach(o=>{const b2=bestSlot(IT.get(o),c);if(b2&&bs&&b2.s===bs.s)S.delete(o)})}S.add(v)}rerender(true);return}
if(a==='deok'){const d=DG[k];if(!d)return;const kl=killOf(c,d.slug);const nk=Object.keys(kl).filter(x=>x!=='_s').length;const dur=kl._s?Math.round((Date.now()-kl._s)/60000):0;
c.dq=c.dq||{};ui.de.q.forEach(id=>{c.dq[id]=1;if(c.ql)delete c.ql[id]});const eqd=[];c.eq=c.eq||{};
ui.de.i.forEach(id=>{const it=IT.get(id);const b2=it&&bestSlot(it,c);if(b2){c.eq[b2.s]=id;if(b2.s==='main'&&it.sl==='2h')delete c.eq.off;eqd.push(it.nm)}});
c.dgRuns=c.dgRuns||[];c.dgRuns.unshift({d:d.slug,t:Date.now(),m:dur,k:nk,q:ui.de.q.size,i:eqd.length});c.dgRuns=c.dgRuns.slice(0,30);if(c.dk)delete c.dk[d.slug]; if(ui.dga&&ui.dga[0]===d.slug)ui.dga=[d.slug,c.lv];save();
ui.de.res={d:d.slug,dur,nk,nq:ui.de.q.size,eqd};rerender(true);return}
if(a==='nch'){ui.nch=ui.nch||{};ui.nch[k]=!ui.nch[k];rerender(true);return}
if(a==='chx'){ui.chopen=ui.chopen||{};ui.chopen[k]=b.dataset.f?false:true;rerender(true);return}
if(a==='mmgo'&&ui.side){ui.side=false;sideLock(false);clearInterval(sideIv);sideIv=null;document.body.classList.remove('sidem');ui._sideRet=1}
if(a==='mmgo'&&QDB&&QDB.get(+k)&&!amFocus(+k)){ui.sheet='q:'+k;render();toast('이 지역은 큰 지도가 없어서 퀘스트 창 지도로 보여 줘요');return}
if(a==='mmgo'){const sq=!!ui._seqGo;if(ui._seqGo)ui._seqGo=0;else ui.amseq=null;ui.amback={seq:sq?1:0,side:ui._sideRet?1:0,sheet:ui.sheet,tab:ui.tab,qmode:ui.qmode,dg:ui.dg,dtab:ui.dtab,y:window.scrollY,id:+k};try{history.pushState({amback:1},'')}catch(e){}ui.sheet=null;ui.tab='quest';ui.qmode='atlas';ui.amq=+k;ui.amall=0;ui.ampmin=0;ui.amfit=1;if(window.innerWidth<1000){ui.amfull=true;document.body.classList.add('amfull')} const FO=amFocus(+k);if(FO&&FO.P[0])ui.am=amFit(FO);render();window.scrollTo(0,0);return}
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
if(a==='dsp2'){const s2o=c.spec2;c.spec2=k||null;rmgSp(c,c.spec,s2o);ui.dsp='2';save();if(k)toast('둘째 특성을 정했어요');rerender(true);return}
if(a==='msok'){c.ms=c.ms||{};c.ms[k]=c.ms[k]?0:1;save(); if(c.ms[k]){const id=c.id;toastUndo('했어요로 표시했어요',()=>{const cc=DB.list.find(x=>x&&x.id===id);if(!cc||!cc.ms)return;cc.ms[k]=0;save();rerender(true)})}rerender(true);return}
if(a==='trn'){c.trn=c.lv;save();toast('교관에서 배운 걸로 표시했어요');rerender(true);return}
if(a==='drole'){c.drole=k;save();rerender(true);return}
if(a==='mbgo'){const d=DG[ui.dg];if(!d)return;ui.dtab='boss';ui.mfo=ui.mfo||{};ui.mfo['mb:'+d.slug+':'+k]=true;rerender(true);requestAnimationFrame(()=>{const e=document.getElementById('mb-'+d.slug+'-'+k);if(e)e.scrollIntoView({block:'start'})});return}
if(a==='rprole'){ui.rprole=k;rerender(true);return}
if(a==='rpck'){const c=me();if(!c)return;const i=String(k).lastIndexOf(':');const rk=k.slice(0,i),id=k.slice(i+1);c.rprep=c.rprep||{};const M=c.rprep[rk]=c.rprep[rk]||{};if(M[id])delete M[id];else M[id]=1;save();rerender(true);return}
if(a==='rpclr'){const c=me();if(!c)return;if(c.rprep)delete c.rprep[k];save();rerender(true);return}
if(a==='mball'){const rr=String(k).startsWith('raid:')?k.slice(5):null;const G=MB&&(rr?MB.raid&&MB.raid[rr]:MB.dg&&MB.dg[k]);if(!G)return;ui.mfo=ui.mfo||{};const K=G.b.map((b,i)=>(rr?'mbr:'+rr:'mb:'+k)+':'+i);const on=!K.every(x=>ui.mfo[x]);K.forEach(x=>ui.mfo[x]=on);rerender(true);return}
if(a==='mbretry'){if(DERR.iv){MB=null;delete DERR.iv}mbLoad(true);rerender(true);return}
if(a==='mbr'){ui.mbr=k;rerender(true);return}
if(a==='mbrgo'){const [rk,i]=k.split(':');ui.mbr=rk;ui.mfo=ui.mfo||{};ui.mfo.mbraid=true;ui.mfo['mbr:'+rk+':'+i]=true; ui.tab='dungeon';ui.rsel=rk;ui.rtab='boss';ui.sheet=null;render();requestAnimationFrame(()=>{const e=document.getElementById('mbr-'+rk+'-'+i);if(e)e.scrollIntoView({block:'start'})});return}
if(a==='bo'){ui.bopen=ui.bopen||{};const cur=b.closest('.st').classList.contains('open');ui.bopen[k]=!cur;rerender(true);return}
if(a==='mh'){ui.mhopen=ui.mhopen||{};const cur=b.closest('.st').classList.contains('open');ui.mhopen[k]=!cur;rerender(true);return}
if(a==='myprof'){c.profs=c.profs||[];const i=c.profs.indexOf(k);if(i>=0)c.profs.splice(i,1);else{c.profs.push(k);if(c.profs.length>2&&!['요리','응급치료','낚시'].includes(k)){const pri=c.profs.filter(x=>!['요리','응급치료','낚시'].includes(x));if(pri.length>2)c.profs.splice(c.profs.indexOf(pri[0]),1)}}
const d=b.closest('details.prf');if(d){ui.prfo=ui.prfo||{};ui.prfo[d.dataset.k]=1}save();rerender(true);toast(c.profs.length?'내 전문기술: '+c.profs.join(' · '):'전문기술 선택을 지웠어요');return}
if(a==='hgo'){ui.tab='quest';ui.qmode=k;ui._qpick=1;rerender(true);window.scrollTo(0,0);return}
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
if(a==='rgo'){const fromChip=b.classList.contains('dchip');const sx=fromChip?document.querySelector('.dchips').scrollLeft:0;ui.tab='dungeon';if(ui.rsel!==k)ui.rtab=null;ui.rsel=k;if(b.dataset.t)ui.rtab=b.dataset.t;ui.sheet=null;render();window.scrollTo(0,0);const dc=document.querySelector('.dchips');if(dc){if(fromChip)dc.scrollLeft=sx;else{const on=dc.querySelector('.on');if(on)dc.scrollLeft=dcL(on)}}return}
if(a==='rtab'){ui.rtab=k;rerender(true);dtabTop();return}
if(a==='rdv'){ui.rdv=k;rerender(true);return}
if(a==='rdsl'){ui.rds=k;rerender(true);return}
if(a==='rdmr'){ui.rdmr=k;rerender(true);return}
if(a==='rdbs'){const j=k.indexOf('|');ui.rdb=ui.rdb||{};ui.rdb[k.slice(0,j)]=k.slice(j+1);rerender(true);
const e=document.getElementById('rdtb');if(e&&!isPC()){const y=e.getBoundingClientRect().top,t=(topH.h||0)+8;if(y>innerHeight*.45||y<t)window.scrollTo(0,Math.max(0,scrollY+y-t))}return}
if(a==='dgo'){ui.rsel=null;const fromChip=b.classList.contains('dchip');const sx=fromChip?document.querySelector('.dchips').scrollLeft:0;ui.tab='dungeon';if(ui.dg!==k){ui.stopen={};ui.dfloor=0}ui.dg=k; if(b.dataset.t){ui.dtab=b.dataset.t;const c0=me();if(c0)ui._dgPv=c0.id+'|'+k}ui.dga=null;ui.sheet=null;render();window.scrollTo(0,0);if(b.dataset.t)dtabTop(true);const dc=document.querySelector('.dchips');if(dc){if(fromChip)dc.scrollLeft=sx;else{const on=dc.querySelector('.on');if(on)dc.scrollLeft=dcL(on)}}return}
if(a==='dgback'){ui.dg=null;ui.rsel=null;render();window.scrollTo(0,0);return}
if(a==='dgf'){ui.dgf=k;rerender(true);return}
if(a==='upf'){ui.upf=k||null;rerender(true);return}
if(a==='qtab'){ui.qtab=k;rerender(true);return}
if(a==='pftab'){ui.pftab=k;rerender(true);return}
if(a==='pfrf'){ui.pfrf=ui.pfrf===k?'all':k;ui.pfrn=30;ui.pfgn={};rerender(true);return}
if(a==='pfrfv'){ui.pfrfv=!ui.pfrfv;ui.pfrn=30;rerender(true);return}
if(a==='pfrs'){ui.pfrs=ui.pfrs===k?'all':k;ui.pfrn=30;ui.pfgn={};rerender(true);return}
if(a==='pfgp'){ui.pfgo=Object.assign({},ui.pfgo,{[k]:b.getAttribute('aria-expanded')!=='true'});rerender(true);return}
if(a==='pfgmore'){ui.pfgn=Object.assign({},ui.pfgn,{[k]:Math.max(30,(ui.pfgn||{})[k]||30)+30});rerender(true);return}
if(a==='pfgall'){const o=Object.assign({},ui.pfgo);(ui._pfgk||[]).forEach(g=>o[g]=k==='1');ui.pfgo=o;rerender(true);return}
if(a==='pfrmore'){ui.pfrn=Math.max(30,ui.pfrn||30)+30;rerender(true);return}
if(a==='enplgo'){ui.tab='prof';ui.pf='ench';ui.pftab='rcp';ui.pfrseg='en';ui.pfrn=30;render();window.scrollTo(0,0);return}
if(a==='pfrseg'){ui.pfrseg=k;ui.pfrn=30;ui.pfrs='all';ui.pfrq='';rerender(true);return}
if(a==='enpsl'){ui.enpsl=k;ui.pfrn=30;rerender(true);return}
if(a==='enpmine'){ui.enpmine=!ui.enpmine;ui.pfrn=30;rerender(true);return}
if(a==='enprec'){ui.enprec=!ui.enprec;ui.pfrn=30;rerender(true);return}
if(a==='enplrec'){const c=me();if(!c||!ENCH)return;const P=Object.assign({},enPl(c));let n=0;(enPfList()||[]).forEach(x=>{const r=enMine(c,x.e);if(r&&r.m===1&&!P[x.e.i]){P[x.e.i]=1;n++}});c.enPlan=P;save();toast('⭐ '+enMyNm(c)+' 추천 마부 '+n+'개를 체크했어요');rerender(true);return}
if(a==='pfsort'){ui.pfsort=pfHi()?'lo':'hi';ui.pfrn=30;rerender(true);return}
if(a==='pfqx'){ui.pfq='';rerender(true);return}
if(a==='enpl'){const c=me();if(!c)return;const P=Object.assign({},enPl(c));if(P[k])delete P[k];else P[k]=1;c.enPlan=P;save();rerender(true);return}
if(a==='enplclr'){const c=me();if(!c)return;c.enPlan={};save();toast('고른 마부를 다 지웠어요');rerender(true);return}
if(a==='pfpl'){const c=me();if(!c||!k)return;const P=Object.assign({},pfPl(c));if(P[k])delete P[k];else P[k]=1;c.pfPlan=P;save();rerender(true);return}
if(a==='pfplclr'){const c=me();if(!c)return;const L=pfRcList(k)||[];const P=Object.assign({},pfPl(c));L.forEach(x=>delete P[x.key]);c.pfPlan=P;save();toast('고른 '+k+' 제작법을 다 지웠어요');rerender(true);return}
if(a==='pfplrec'){const c=me();if(!c)return;const P=Object.assign({},pfPl(c));let n=0;(pfRcList(k)||[]).forEach(x=>{const r=pfMine(c,x);if(r&&r.m===1&&!P[x.key]){P[x.key]=1;n++}});c.pfPlan=P;save();toast('⭐ '+pfSpNm(c.cls+'/'+c.spec)+' BiS '+n+'개를 체크했어요');rerender(true);return}
if(a==='pfpmine'){ui.pfpmine=!ui.pfpmine;ui.pfrn=30;rerender(true);return}
if(a==='pfprec'){ui.pfprec=!ui.pfprec;ui.pfrn=30;rerender(true);return}
if(a==='pfrah'||a==='pfah'){e.preventDefault();ui.ahFrom={tab:ui.tab,pf:ui.pf,pftab:ui.pftab,pfq:ui.pfq||'',y:window.scrollY};ui.pfFrom=null;ui.tab='ah';ui.ahv='find';if(!BAGDB)bagDbLoad();ahKoLoad();ui.ahq=ahNm(+k);ui.ahI=+k;render();window.scrollTo(0,0);return}
if(a==='ahbackpf'){const o=ui.ahFrom||{};ui.ahFrom=null;ui.tab=o.tab||'prof';if(o.tab==='prof'){if(o.pf)ui.pf=o.pf;if(o.pftab)ui.pftab=o.pftab;ui.pfq=o.pfq||''}render();window.scrollTo(0,o.y||0);return}
if(a==='ahtopf'){const [pid,id,kd]=String(k).split(':');ui.pfFrom={ahv:ui.ahv,ahq:ui.ahq,ahI:ui.ahI,y:window.scrollY};ui.ahFrom=null;ui.tab='prof';ui.pf=pid;ui.pfq=ahPfQ(+id,kd);render();window.scrollTo(0,0);return}
if(a==='pfbackah'){const o=ui.pfFrom||{};ui.pfFrom=null;ui.pfq='';ui.tab='ah';ui.ahv=o.ahv||'find';ui.ahq=o.ahq||'';ui.ahI=o.ahI;render();window.scrollTo(0,o.y||0);return}
if(a==='pft'){ui.pft=k;rerender(true);return}
if(a==='pfr'){ui.pfr=k;rerender(true);return}
if(a==='pfrt'){ c.pfrt=Object.assign({},c.pfrt,{[pfCur(c).id]:k});save();rerender(true);return}
if(a==='ahh'){const c=me();if(!c)return;if(!k){ui.ahPk=!ui.ahPk;rerender(true);return}c.ahH=k;ui.ahPk=false;save();ahFetch(true);rerender(true);return}
if(a==='pfall'){ui.pfall=1;rerender(true);return}
if(a==='pfcopy'){ (navigator.clipboard?navigator.clipboard.writeText(k):Promise.reject()).then(()=>toast('장보기 목록을 복사했어요'),()=>prompt('복사해서 쓰세요',k));return}
if(a==='pfsk'){const P=PROFS.find(p=>p.id===ui.pf)||PROFS.find(p=>(c.profs||[]).includes(p.ko))||PROFS[0];const v=Math.max(0,Math.min(300,(pfSk(c,P).v||0)+(+k||0)));c.pfSk=c.pfSk||{};c.pfSk[P.ko]=v;save();rerender(true);return}
if(a==='rmgon'){const cv=ui.tab==='gear'?dspView(c):c;const md=ui.ifil||'ok';const X=rmGoalSet(cv,rmPlan(cv,md),md).X;const rec=rmgRec(c);c.pdg=c.pdg||[];
if(!rmgIn(c,X,cv)){const r={g:rec&&rec.g?1:0,d:rec&&rec.d?rec.d.slice():[]};if(rec&&rec.s===2)r.s=2;if(rec&&rec.p)r.p=rec.p;const s0=c.gearOn?gqS(c):0;if(X.q&&!c.gearOn){c.gearOn=1;r.g=1}if(X.q){if(cv._dsp===2)r.s=2;else delete r.s; if(s0&&!r.g&&!r.p&&(r.s===2?2:1)!==s0)r.p=s0}let m=0;X.dg.forEach(s=>{if(!c.pdg.includes(s)){c.pdg.push(s);if(!r.d.includes(s))r.d.push(s);m++}});if(r.g||r.d.length||r.s===2||r.p)c.rmgAdd=r;else delete c.rmgAdd;save();
const n=X.q?gqBlend(Object.assign({},cv,{gearOn:1})).length:0;toast('퀘스트 '+n+'개 · 던전 '+m+'곳을 동선에 넣었어요'+(X.q&&!n?' · 퀘스트는 레벨이 되면 들어가요':''))}
else{if(!rec){rerender(true);return}const p0=c.pdg.length,q0=c.gearOn?gqS(c):0;let g=0;const out=rec.d||[];if(rec.g&&c.gearOn){delete c.gearOn;g=1}c.pdg=c.pdg.filter(s=>!out.includes(s));
const sk=c.gearOn?(rec.p||(rec.s===2?2:1)):1;if(sk===2)c.rmgAdd={g:0,d:[],s:2};else delete c.rmgAdd;save();const m=p0-c.pdg.length,sc=!!c.gearOn&&gqS(c)!==q0;
toast(g&&m?'퀘스트 동선을 끄고 던전 '+m+'곳을 뺐어요':g?'퀘스트 동선을 껐어요':m?'던전 '+m+'곳을 동선에서 뺐어요'+(sc?' · 퀘스트는 특성 '+gqS(c)+' 기준으로 돌렸어요':''):sc?'퀘스트를 넣기 전처럼 특성 '+gqS(c)+' 기준으로 돌렸어요':'이 단추로 넣은 게 없어 그대로예요 · 퀘스트 동선은 「🎯 로드맵 템 퀘스트」 카드에서 끌 수 있어요')}
rerender(true);return}
if(a==='gqsp'){ if(k==='2'&&dspOn(c)){c.rmgAdd=c.rmgAdd||{g:0,d:[]};c.rmgAdd.s=2;delete c.rmgAdd.p}else if(c.rmgAdd){delete c.rmgAdd.s;delete c.rmgAdd.p;if(!rmgRec(c))delete c.rmgAdd}save();toast('🎯 로드맵 템 퀘스트를 특성 '+(k==='2'?2:1)+' 기준으로 바꿨어요');rerender(true);return}
if(a==='gqon'){if(c.gearOn)delete c.gearOn;else c.gearOn=1;rmgForget(c,1); if(c.gearOn&&ui.tab==='gear'&&dspView(c)._dsp===2){c.rmgAdd=c.rmgAdd||{g:0,d:[]};c.rmgAdd.s=2}save();toast(c.gearOn?'🎯 로드맵 템 퀘스트를 지금 구간 동선에 넣었어요':'🎯 로드맵 템 퀘스트를 동선에서 뺐어요');rerender(true);return}
if(a==='rpon'){const O=c.repOn=c.repOn||{};const was=!!O[k];if(was)delete O[k];else O[k]=1;if(!Object.keys(O).length)delete c.repOn;save();toast(was?'🏅 '+facNm(+k,c)+' 퀘스트를 동선에서 뺐어요':'🏅 '+facNm(+k,c)+' 퀘스트를 지금 구간 동선에 넣었어요 · 이동 시간으로 순서를 다시 짰어요');rerender(true);return}
if(a==='bdg'){const O=c.prepOff=c.prepOff||{};const was=!!O[k];if(was)delete O[k];else O[k]=1;if(!Object.keys(O).length)delete c.prepOff;save();toast(was?'🏰 '+k+' 던전을 동선에 다시 넣었어요':'🏰 '+k+' 던전을 동선에서 뺐어요 · 다시 누르면 넣어요');rerender(true);return}
if(a==='prepdg'){const O=c.prepOff=c.prepOff||{};if(O[k])delete O[k];else{if(!(ui._pdgs||[]).some(d=>d!==k&&!O[d])){toast('던전 하나는 남겨 두세요');return}O[k]=1}save();rerender(true);return}
if(a==='rtgm'){ui.rtgm=1;rerender(true);return}
if(a==='gsub'){ui.gsub=k;ui.gslot=null;ui.gmore=0;rerender(true);return}
if(a==='ensub'){ui.enTab=k;rerender(true);return}
if(a==='enpk'){const [sl,id]=String(k).split(':');{const P=Object.assign({},ui.enPk); if(P[sl]===+id)delete P[sl];else P[sl]=+id;ui.enPk=P}rerender(true);return}
if(a==='enopen'){ui.enOpen=Object.assign({},ui.enOpen,{[k]:!(ui.enOpen||{})[k]});rerender(true);return}
if(a==='enretry'){enchLoad(true);rerender(true);return}
if(a==='gmore'){ui.gmore=1;rerender(true);return}
if(a==='cmpadd'){const id=+k;c.cmp=c.cmp||[];const i=c.cmp.indexOf(id);if(i>=0){c.cmp.splice(i,1);toast('비교에서 뺐어요')}else{c.cmp.push(id);if(c.cmp.length>3)c.cmp.shift();toast('⚖ 비교에 담았어요 ('+c.cmp.length+'/3) · 장비 › 비교')}save();rerender(true);return}
if(a==='cmpgo'){ui.sheet=null;ui.tab='gear';ui.gsub='cmp';ui.gslot=null;render();window.scrollTo(0,0);return}
if(a==='cmpsp'){ui.cmpsp=k;rerender(true);return}
if(a==='cmpq'){const P=String(k).split(':'); if(P[2])ui.cmpsp=P[2];else if(ui.tab==='gear'&&dspOn(me()))ui.cmpsp=dspView(me()).spec;ui.sheet='cmp:'+P[0]+':'+P[1];rerender(true);return}
if(a==='cmpslot'){const cc=cmpC(c);const own=c.bag&&cc===c?bagAll(c).filter(x=>x.ok&&fits(x.it,k,c)&&x.g>.5).map(x=>x.it.id):[];const rec=bestFor(cc,k,c.lv,ui.ifil).map(x=>x.it.id).filter(id=>!own.includes(id));
let L=own.slice(0,1).concat(rec).slice(0,3);if(!L.length){const cur=eqIt(c,k);const alt=cands(cc,k,c.lv,ui.ifil).filter(x=>!cur||x.it.id!==cur.id).sort((a,b)=>b.s-a.s).slice(0,2).map(x=>x.it.id);
if(!cur&&!alt.length){toast(SLOT_KO[k]+' · 이 레벨엔 낄 후보가 없어요');return}
L=alt.length?alt:[cur.id];toast(SLOT_KO[k]+' · 지금 게 제일 좋아요 👍 '+(alt.length?'다음 후보와 견줘요':''))}ui.cmpslot=k;c.cmp=L;save();rerender(true);
setTimeout(()=>{const t=document.querySelector('.cmpc .cmpt,.cmpc table');if(t&&t.getBoundingClientRect().top>innerHeight-80)t.scrollIntoView({behavior:'smooth',block:'start'})},30);return}
if(a==='fro'){ui.fropen=ui.fropen||{};ui.fropen[k]=!ui.fropen[k];rerender(true);return}
if(a==='frsp'){const [kk,sp]=k.split('|');DB.frsp=DB.frsp||{};DB.frsp[kk]={s:sp,t:Date.now()}; c.frsp=c.frsp||{};c.frsp[kk]=sp;save();rerender(true);return}
if(a==='frmore'){ui.frmore=k;rerender(true);return}
if(a==='frrgt'){const d=b.closest('details');ui.frregOpen=!(d&&d.open);return}
if(a==='frhid'){armDo(frHid(k)?'shw':'hid',k).then(m=>{toast(m);rerender(true)});return}
if(a==='frdel'||a==='admdel'||a==='admrm'){const ck=(a==='frdel'?'del|':a==='admdel'?'adm|':'admrm|')+(a==='admrm'?'':k);
if(ui.frcf!==ck){ui.frcf=ck;clearTimeout(ui._frcfT);ui._frcfT=setTimeout(()=>{if(ui.frcf===ck){ui.frcf='';rerender(true)}},5000);rerender(true);return}
ui.frcf='';if(a==='admrm'){try{localStorage.removeItem(LSK('wfh_admk'));localStorage.removeItem(LSK('wfh_admck'))}catch(e){}ADMCK=null;ui.admOn=0;toast('이 기기에서 앱 주인 열쇠를 지웠어요');rerender(true);return}
armDo(a==='frdel'?'del':'adm',k).then(m=>{toast(m);rerender(true)});return}
if(a==='frask'){armDo('ask',k).then(m=>{toast(m);rerender(true)});return}
if(a==='admkeep'){armDo('adk',k).then(m=>{toast(m);rerender(true)});return}
if(a==='admck'){armDo('adp').then(m=>{toast(m);rerender(true)});return}
if(a==='frmnt'){const d=b.closest('details');ui.frmnOpen=!(d&&d.open);return}
if(a==='admtap'){const now=Date.now();ui._admT=(ui._admT||[]).filter(t=>now-t<4000);ui._admT.push(now);if(ui._admT.length>=5&&!ui.admOn&&!admKey()){ui.admOn=1;ui._admT=[];toast('🛡 앱 주인 칸을 열었어요 · 아래에 있어요');rerender(true)}return}
if(a==='admnew'){if(!(window.crypto&&crypto.getRandomValues)){toast('이 브라우저에선 열쇠를 못 만들어요');return}const K=frB64(crypto.getRandomValues(new Uint8Array(32)));try{localStorage.setItem(LSK('wfh_admk'),K)}catch(e){}ADMCK=null;toast('🔑 열쇠를 만들었어요 · 복사해서 깃허브 비밀값에 넣어 주세요');rerender(true);return}
if(a==='admpaste'){const v=(prompt('앱 주인 열쇠를 붙여 넣으세요')||'').trim();if(!v)return;if(!/^[A-Za-z0-9_-]{20,100}$/.test(v)){toast('열쇠 모양이 아니에요');return}try{localStorage.setItem(LSK('wfh_admk'),v)}catch(e){}ADMCK=null;toast('🔑 열쇠를 넣었어요 · 「확인」을 눌러 보세요');rerender(true);return}
if(a==='admcp'){const t=admKey();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('📋 열쇠를 복사했어요 · 깃허브 비밀값에만 붙여 넣어 주세요'),()=>{prompt('이 열쇠를 복사하세요',t)});return}
if(a==='frpin'){DB.frpin=DB.frpin||{};const on=!frPinned(k);DB.frpin[k]={p:on?1:0,t:Date.now()};save();toast(on?'⭐ 즐겨찾기 · 맨 위에 보여요':'즐겨찾기에서 뺐어요');rerender(true);return}
if(a==='frf'){ui.frf=ui.frf===k?'':(k||'');ui.frn=12;rerender(true);return}
if(a==='frcl'){ui.frcl=ui.frcl===k?'':k;ui.frro='';ui.frn=12;rerender(true);return}
if(a==='frro'){ui.frro=ui.frro===k?'':k;ui.frn=12;rerender(true);return}
if(a==='frpg'){ui.frn=Math.max(12,ui.frn||12)+12;frPaint();return}
if(a==='frclr'){ui.frq='';ui.frsv='';ui.frf='';ui.frcl='';ui.frro='';ui.frn=12;rerender(true);return}
if(a==='libck'){c.lib=c.lib||{};if(c.lib[k])delete c.lib[k];else c.lib[k]=1;save();rerender(true);return}
if(a==='dmob'){ui.dmob=ui.dmob===0?1:0;rerender(true);return}
if(a==='dgrp'){ui.dgrp=ui.dgrp===0?1:0;rerender(true);return}
if(a==='dpkgo'){const d=DG[k];if(!d)return;c.pdg=c.pdg||[];if(!c.pdg.includes(k)){c.pdg.push(k);rmgForget(c,0,k)} const nm=d.ko.replace(/^붉은십자군 수도원: /,'붉은십자군 ');if(c.prepOff&&c.prepOff[nm])delete c.prepOff[nm];save();ui.tab='quest';ui.qmode='rec';ui.pz=null;ui.sheet=null;rerender(true);window.scrollTo(0,0);toast('레벨업 동선에 '+nm+' 받을 퀘스트를 넣었어요');return}
if(a==='dmust'){ui.stopen=ui.stopen||{};ui.stopen[k]=1;rerender(true);setTimeout(()=>{const e=document.getElementById('stp-'+k);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})},60);return}
if(a==='d3'){ui.d3=+k;ui.dfloor=0;ui.dmsel=null;ui.drg=null;rerender(true);return}
if(a==='mobi'){ui.dmsel=ui.dmsel===k?null:k;const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;rerender(true);const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=sx;v2.scrollTop=sy;
const t=ui.dmsel&&v2.classList.contains('zm')&&v2.querySelector('.mpn.on,.mpk.on');if(t){const r=t.getBoundingClientRect(),rv=v2.getBoundingClientRect();v2.scrollLeft+=r.left+r.width/2-(rv.left+rv.width/2);v2.scrollTop+=r.top+r.height/2-(rv.top+rv.height/2)}}if(ui.dmsel){const e=document.querySelector('.mobcard');if(e&&e.getBoundingClientRect().bottom>innerHeight)e.scrollIntoView({block:'nearest',behavior:'smooth'})}return}
if(a==='mobx'){ui.dmsel=null;const v=document.querySelector('.mapv');const sx=v?v.scrollLeft:0,sy=v?v.scrollTop:0;rerender(true);const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=sx;v2.scrollTop=sy}return}
if(a==='dggretry'){dggLoad(true);rerender(true);return}
if(a==='dskip'){ const t=(dpmOn()?['.mdt .mdl li.on [data-a="dpsel"]','.mdt .mdl [data-a="dpsel"]','.pplan button']:['.dgR .rrh','.dgR button']).map(q=>document.querySelector(q)).find(Boolean);if(t)try{t.focus()}catch(_){}return}
if(a==='dretry'){dRetry(true);toast('다시 받는 중이에요…');rerender(true);return}
if(a==='dfs'){ui.dfs=!ui.dfs;if(ui.dfs){try{history.pushState({dfs:1},'')}catch(e){}}else if(history.state&&history.state.dfs){try{history.back()}catch(e){}}rerender(true);return}
if(a==='dpall'){ui.dpall=!ui.dpall;rerender(true);return}
if(a==='dpm'){ui.dpm=k==='1';ui.drp=k==='2'?1:0;if(!ui.drp)rpPlay(0);ui.dmsel=null;
if(ui.drp){if(DGX&&DGX.rp){ui.dfloor=DGX.rp.fl;if(innerWidth<700&&(ui.dz||1)<2.5)ui.dz=2.5}RP.ck=null;rrMap();setTimeout(()=>rpFollow(true),60);return}
if(ui.dpm&&DGX&&DGX.P){const fi=ui.dfloor||0; const has=DGX.P.p.some((x,j)=>planMs(DGX.P,j).some(y=>y[3]===fi)||(x||[]).some(k=>String(k).startsWith('b:'+fi+':')));if(!has)dpFloor()}if(ui.dpm&&innerWidth<700&&(ui.dz||1)<2.5)ui.dz=2.5;rrMap(true);setTimeout(()=>rrMap(true),400);return}
if(a==='dpk'){if(Date.now()-(ui._lsoAt||0)<450)return; const fi=+k.split(':')[0];const P0=DGX&&DGX.pl?DGX.P:null;const c0=P0&&P0.p[P0.k]||[];
if(e&&(e.ctrlKey||e.metaKey)){const [fi2,i2]=k.split(':').map(Number);const m2=DGX.fl[fi2].mob.p[i2];if(m2&&m2[9]&&m2[9].length>1){const w=b.closest('.mapw').getBoundingClientRect();const px=(e.clientX-w.left)/w.width*100,py=(e.clientY-w.top)/w.height*100;let bj=0,bd=1e9;m2[9].forEach((q,j)=>{const d=Math.hypot((q[0]-px)*w.width,(q[1]-py)*w.height);if(d<bd){bd=d;bj=j}});dpMobToggle(k+':'+bj);rrMap();return}}
if(e&&e.shiftKey&&DGX.I[k]==null){dgPlanEdit(P=>{const cur=P.p[P.k];if(cur&&!cur.length)cur.push(k);else{P.p.splice(P.k+1,0,[k]);P.k=P.k+1}delete P.auto2;delete P.rp});rrMap();return}
if(c0.length&&!c0.some(x=>kFl(x)===fi)){const own=DGX.I[k];if(own!=null){ui.dpkI=own;rrMap();return}
dgPlanEdit(P=>{const fl0=ks=>ks.length?Math.min(...ks.map(kFl)):1e9;let ins=-1;P.p.forEach((ks,j)=>{if(ks.some(x=>kFl(x)===fi))ins=j+1});if(ins<0){ins=P.p.findIndex(ks=>fl0(ks)>fi&&fl0(ks)<1e9);if(ins<0)ins=P.p.length}P.p.splice(ins,0,[k]);P.k=ins;delete P.auto2;delete P.rp});rrMap();return}
dgPlanEdit(P=>{const cur=P.p[P.k]||(P.p[P.k]=[]);const at=cur.indexOf(k);const split=P.p.some(x=>x.some(y=>y.startsWith(k+':')))||(P.x||[]).some(y=>y.startsWith(k+':'));if(at>=0&&!split)cur.splice(at,1);else dpPackTo(P,k,P.k);delete P.auto2;delete P.rp});rrMap();return}
if(a==='dpsel'&&DGX&&DGX.P){const P=DGX.P;const j=+k;const S0=mdSelOf(P);const md=e&&(e.ctrlKey||e.metaKey),sh=e&&e.shiftKey;
if(md||sh||(S0&&S0.m)){const cur=ui.dpkI||0;const S=S0||{s:mdSelK(),j:[cur],a:cur};if(S0&&S0.m&&!md&&!sh){const i=S.j.indexOf(j);if(i>=0)S.j.splice(i,1);else S.j.push(j)}
else if(sh){const a0=S.a!=null?S.a:cur;S.j=[];for(let x=Math.min(a0,j);x<=Math.max(a0,j);x++)S.j.push(x)}else{const i=S.j.indexOf(j);if(i>=0&&S.j.length>1)S.j.splice(i,1);else if(i<0)S.j.push(j);S.a=j}
S.j.sort((x,y)=>x-y);ui.mdSel=S.j.length||S.m?S:null;ui.dpMenu=null;rrMap();return}
if(S0)ui.mdSel=null}
if(a==='dpsm'){ui.mdSel={s:mdSelK(),j:[+k],a:+k,m:1};ui.dpMenu=null;rrMap();return}
if(a==='dpsx'){ui.mdSel=null;rrMap();return}
if(a==='dpsmg'||a==='dpscl'||a==='dpsdl'){const P0=DGX&&DGX.P;const S=P0&&mdSelOf(P0);if(!S)return;const J=S.j.slice();ui.mdSel=null;const nM=J.filter(j=>(P0.p[j]||[]).length).length;
if(a==='dpscl'&&!nM){toast('고른 풀이 이미 비어 있어요');rrMap(true);return}
dgPlanEdit(P=>{if(a==='dpsmg'){const t=J[0];J.slice(1).forEach(j=>{P.p[t]=P.p[t].concat(P.p[j])});J.slice(1).reverse().forEach(j=>P.p.splice(j,1));P.k=t}
else if(a==='dpscl'){J.forEach(j=>{P.p[j]=[]});P.k=J[0]}else{J.slice().reverse().forEach(j=>P.p.splice(j,1));P.k=Math.max(0,Math.min(J[0],P.p.length-1))}delete P.auto2;delete P.rp});
toast(a==='dpsmg'?'풀 '+J.map(j=>j+1).join('·')+'을 '+(J[0]+1)+'번 풀 하나로 합쳤어요':a==='dpscl'?(nM?'풀 '+nM+'개의 몹을 뺐어요 · 빈 풀은 하나만 남아요':'고른 풀이 이미 비어 있어요'):'풀 '+J.length+'개를 지웠어요');dpFloor();rrMap(true);return}
if(a==='dpn'||a==='dpsel'){const P=DGX&&DGX.P;if(!P)return;const cur=ui.dpkI||0;let j=a==='dpn'?cur+(+k):+k;
if(j!==cur&&DGX.pl&&P.p.length>1&&P.p[cur]&&!P.p[cur].length){if(j>cur)j--;j=Math.max(0,Math.min(j,P.p.length-2));dgPlanEdit(Q=>{Q.p.splice(Q.k,1);Q.k=j})}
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
if(a==='mbmk'){const tk=multi?mk:B.k+':0';dgPlanEdit(P=>{P.mk=P.mk||{};const I=planIdx(P);const pullOf=x=>{if(I[x]!=null)return I[x];if((P.x||[]).includes(x))return -1;const v=I[mkPk(x)];return v==null?-1:v};const tp=pullOf(tk);
Object.keys(P.mk).forEach(x=>{if(+k&&x!==tk&&P.mk[x]===+k&&tp>=0&&pullOf(x)===tp)delete P.mk[x]});if(+k)P.mk[tk]=+k;else delete P.mk[tk]});ui.mbm=null;rrMap();if(inM)mbBack(B.k);return}
const to=a==='mbin'?'cur':a==='mbout'?-1:k;
dgPlanEdit(P=>{let j=to==='cur'?P.k:to==='new'?-9:+to;if(j===-9){P.p.splice(P.k+1,0,[]);P.k=P.k+1;j=P.k}
if(boss){P.p.forEach(x=>{const i=x.indexOf(B.k);if(i>=0)x.splice(i,1)});if(j>=0)(P.p[j]=P.p[j]||[]).push(B.k)}
else if(scm)dpMobTo(P,mk,j);else dpPackTo(P,B.k,j);if(a==='mbto'&&j>=0)P.k=j;delete P.auto2;delete P.rp});
ui.mbm=null;toast(a==='mbout'?'뺐어요':a==='mbin'?'지금 풀에 넣었어요':'풀 '+((ui.dpkI||0)+1)+'로 옮겼어요');dpFloor();rrMap();if(inM)mbBack(B.k);return}
if(a==='drt'){if(k==='bar'){ui.drOpen=!ui.drOpen;if(!ui.drOpen)ui.drT=null;else if(!ui.drT)ui.drT='pen';rrMap();return}ui.drT=ui.drT===k?null:k;ui.dnPop=null;rrMap();if(ui.drT)toast({pen:'펜: 지도에 끌어 그리기',line:'선: 처음과 끝을 이어 끌기',arrow:'화살표: 끌어서 방향 그리기',note:'메모: 놓을 자리를 톡',erase:'지우개: 지울 그림을 톡 또는 문지르기'}[ui.drT]+' · 두 손가락으로 지도 밀기');return}
if(a==='drc'){ui.drC=k;if(!ui.drT||ui.drT==='erase'||ui.drT==='note')ui.drT='pen';rrMap();return}
if(a==='drw'){ui.drW=+k;if(!ui.drT||ui.drT==='erase'||ui.drT==='note')ui.drT='pen';rrMap();return}
if(a==='drclr'){const P=DGX&&DGX.P;if(!P||!(P.o||[]).length){toast('지운 그림이 없어요');return}dgPlanEdit(Q=>{Q.o=[]});toast('그림을 다 지웠어요 — 되돌리기로 살릴 수 있어요');rrMap();return}
if(a==='dnote'){if(Date.now()-(ui._lsoAt||0)<300)return;dnDropNew();ui.dnPop=+k<0||ui.dnPop===+k?null:+k;ui.dnNew=0;rrMap();return}
if(a==='dnsave'){const t=document.querySelector('.dnpop textarea');const v=(t&&t.value||'').slice(0,200);if(ui.dnNew&&!v.trim()&&dnDropNew()){ui.dnPop=null;ui.dnNew=0;rrMap();return}dgPlanEdit(P=>{if(P.o&&P.o[+k])P.o[+k].s=v});ui.dnPop=null;ui.dnNew=0;rrMap();return}
if(a==='dndel'){dgPlanEdit(P=>{if(P.o)P.o.splice(+k,1)});ui.dnPop=null;rrMap();return}
if(a==='dprt'){const R=dpRoutesW();ui.dpImpErr=null;
if(k==='m'){ui.dpRt=ui.dpRt==='m'?'':'m';rrMap();return}if(k==='x'){ui.dpRt='';rrMap();return}
if(k==='new'){R.L.push({n:'루트 '+(R.L.length+1)});dpSwitch(R.L.length-1);ui.dpRt='';toast('새 루트를 만들었어요 — 지도에서 몹을 둘러 그려 묶으세요');rrMap();return}
if(k==='dup'){const cp=dpCurCopy();R.L.push({n:((R.L[R.i]||{}).n||'루트')+' 복사',p:cp});dpSwitch(R.L.length-1);ui.dpRt='';toast('지금 루트를 복사했어요');rrMap();return}
if(k==='ren'||k==='del'||k==='imp'){ui.dpRt=k;rrMap();if(k!=='del'){const t=document.querySelector(k==='ren'?'.mdri':'.mdrin');if(t){t.focus();if(k==='ren')t.select()}}return}
if(k==='rensave'){const t=document.querySelector('.mdri');const v=(t&&t.value||'').trim().slice(0,24);if(v){R.L[R.i].n=v;save()}ui.dpRt='';rrMap();return}
if(k==='delok'){if(R.L.length>1){const nm=R.L[R.i].n;R.L.splice(R.i,1);const j=Math.max(0,R.i-1);const nx=R.L[j].p;if(nx)DGX.c.dgp[DGX.slug]=nx;else if(DGX.c.dgp)delete DGX.c.dgp[DGX.slug];delete R.L[j].p;R.i=j;ui.dpkI=0;if(ui.dpUndo)delete ui.dpUndo[dpSK()];if(ui.dpRedo)delete ui.dpRedo[dpSK()];save();dpFloor();toast('「'+nm+'」 루트를 지웠어요')}ui.dpRt='';rrMap();return}
if(k==='exp'){ui.dpRt='exp';ui.dpExp=null;rrMap();const P=dgPlan(DGX.c,DGX.slug,DGX.fl);bkEncode({t:'route',v:1,d:DGX.slug,s:dgSig(DGX.fl),n:(R.L[R.i]||{}).n||'루트',p:P.p.filter(x=>x.length),o:(P.o||[]).length?P.o:undefined,x:(P.x||[]).length?P.x:undefined,mk:P.mk&&Object.keys(P.mk).length?P.mk:undefined}).then(code=>{ui.dpExp=code;const t=document.querySelector('.mdrc');if(t)t.value=code});return}
if(k==='old'){ui.dpRt='old';rrMap();return}
if(/^old(get|del):\d+$/.test(k)){const i=+k.split(':')[1];const L=(DGX.c.dgpOld||{})[DGX.slug]||[];const x=L[i];if(!x){ui.dpRt='';rrMap();return}
if(k.startsWith('olddel')){ if(ui._odAt&&Date.now()-ui._odAt<700)return;ui._odAt=Date.now();const c0=DGX.c,sl=DGX.slug,x0=L.splice(i,1)[0];if(!L.length)delete c0.dgpOld[sl];save();ui.dpRt=L.length?'old':'';rrMap();
toastUndo('보관한 예전 계획을 지웠어요',()=>{c0.dgpOld=c0.dgpOld||{};const L2=c0.dgpOld[sl]=c0.dgpOld[sl]||[];L2.splice(Math.min(i,L2.length),0,x0);save();if(DGX&&DGX.slug===sl&&ui.dpRt==='old')rrMap()});return}
const fl=DGX.fl,sig=dgSig(fl),S=String(x.s||'').split('.'),N=sig.split('.');const ok=kk=>dpKeyOk(fl,kk);const P0=JSON.parse(JSON.stringify(x.p||{}));
const P={s:sig,p:(P0.p||[]).map(ks=>Array.isArray(ks)?ks.filter(ok):[]).filter(ks=>ks.length),lv:P0.lv||2};if(Array.isArray(P0.x)){const X=P0.x.filter(ok);if(X.length)P.x=X}
if(P0.mk){const M={};for(const kk in P0.mk){const q=kk.split(':');if(ok(q[0]==='b'&&q.length===4?q.slice(0,3).join(':'):kk))M[kk]=P0.mk[kk]}if(Object.keys(M).length)P.mk=M}if(Array.isArray(P0.o)){const O=P0.o.filter(o=>o&&fl[o.f]);if(O.length)P.o=O}
if(!P.p.length&&!P.x&&!P.mk&&!P.o){toast('몹 자료가 바뀌어 이 계획에서 꺼낼 풀이 없어요');return}
const usd=new Set();[...P.p.flat(),...(P.x||[]),...Object.keys(P.mk||{})].forEach(kk=>{kk=String(kk);if(kk[0]!=='b')usd.add(+kk.split(':')[0])});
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
if(a==='dpmenu'){ui.dpMenu=+k<0||ui.dpMenu===+k?null:+k; if(ui.dpMenu!=null&&ui.dpRt==='m')ui.dpRt='';if(ui.dpMenu!=null&&ui.dpMenu!==(ui.dpkI||0)){ui.dpkI=ui.dpMenu;dpFloor()}rrMap();return}
if(a==='dpins'){dgPlanEdit(P=>{const at=+k<0?P.k:P.k+1;P.p.splice(at,0,[]);P.k=at;delete P.auto2;delete P.rp});rrMap();return}
if(a==='dpmergd'){dgPlanEdit(P=>{if(P.k<P.p.length-1){P.p[P.k]=P.p[P.k].concat(P.p[P.k+1]);P.p.splice(P.k+1,1)}delete P.auto2;delete P.rp});rrMap(true);return}
if(a==='dpclr'){dgPlanEdit(P=>{P.p[P.k]=[];delete P.auto2;delete P.rp});toast('풀을 비웠어요 — 지도에서 몹을 둘러 그리거나 눌러 다시 채우세요');rrMap();return}
if(a==='dpmv'){dgPlanEdit(P=>{const j=P.k+(+k);if(j<0||j>=P.p.length)return;const t=P.p[j];P.p[j]=P.p[P.k];P.p[P.k]=t;P.k=j;delete P.auto2;delete P.rp});dpFloor();rrMap(true);return}
if(a==='dpdel'){dgPlanEdit(P=>{P.p.splice(P.k,1);P.k=Math.max(0,P.k-1);delete P.auto2;delete P.rp});dpFloor();rrMap(true);return}
if(a==='dpauto'){const v=+k;dgPlanEdit(P=>{P.p=dgAuto(DGX.fl,v);P.lv=v;P.auto2=1;delete P.rp;delete P.x;P.k=0}); dpFloor();toast('자동 묶기: '+DPS[v].t+' — 지도에서 눌러 더 고칠 수 있어요');rrMap();return}
if(a==='dprp'){const R=DGX&&DGX.rp;if(!R||!R.mp)return;dgPlanEdit(P=>{P.p=R.mp.map(mp=>mp.k.map(i=>R.fl+':'+i));P.rp=1;delete P.auto2;delete P.x;P.k=0});ui.dfloor=R.fl;toast('실제 판처럼: 지도 풀 '+R.mp.length+'개를 잡은 순서대로 넣었어요 — 지도에서 눌러 더 고칠 수 있어요');rrMap(true);return}
if(a==='dpreset'){if(DGX&&c.dgp&&c.dgp[DGX.slug]){dpUndoPush();dpKeep(c,DGX.slug,DGX.fl);delete c.dgp[DGX.slug];save()}ui.dpkI=0;toast('풀을 모두 지웠어요 — 「되돌리기」로 되살릴 수 있어요');rrMap();return}
if(a==='dpundo'||a==='dpredo'){if(!DGX||!DGX.c)return;const F=dpStk(a==='dpundo'?'dpUndo':'dpRedo'),T=dpStk(a==='dpundo'?'dpRedo':'dpUndo');const u=F.pop();if(!u)return;T.push(dpSnap());dpApply(u);dpFloor();toast(a==='dpundo'?'되돌렸어요':'다시 했어요');rrMap(true);return}
if(a==='dptool'){ui.dpTool=ui.dpTool==='pan'?'lasso':'pan';rrMap();return}
if(a==='dzm'){const v=document.querySelector('.mapv');const fx=v&&v.scrollWidth>v.clientWidth?(v.scrollLeft+v.clientWidth/2)/v.scrollWidth:.5,fy=v&&v.scrollHeight>v.clientHeight?(v.scrollTop+v.clientHeight/2)/v.scrollHeight:.5;
const L=[1,1.6,2.5,4];const z=ui.dz||1;let j;if(+k>0){j=L.findIndex(x=>x>z+.01);if(j<0)j=L.length-1}else{j=-1;L.forEach((x,i)=>{if(x<z-.01)j=i});if(j<0)j=0}ui.dz=L[j];ui.drg=null;rerender(true);
const v2=document.querySelector('.mapv');if(v2){v2.scrollLeft=fx*v2.scrollWidth-v2.clientWidth/2;v2.scrollTop=fy*v2.scrollHeight-v2.clientHeight/2}return}
if(a==='fvs'){ui.fvs=k;rerender(true);return}
if(a==='legg'){ui.legg=k;rerender(true);return}
if(a==='legck'){ const on=DB.list.some(ch=>(ch.legC||{})[k]);if(on){DB.list.forEach(ch=>{if(ch.legC&&ch.legC[k]){delete ch.legC[k];ftStamp(ch)}})}else{c.legC=c.legC||{};c.legC[k]=1}save();rerender(true);return}
if(a==='legclr'){c.legP={};save();rerender(true);return}
if(a==='legrec'||a==='legset'){const b=(D_LEG.builds||[]).find(x=>x.k===(a==='legrec'?'lv':k));if(!b)return;c.legP={};b.p.forEach(([x,v])=>{c.legP[x]=v});c.legB=b.k;save();toast(b.nm+' 빌드로 채웠어요 · 게임 유산 창(Y)에서 이 순서로 찍어요');rerender(true);return}
if(a==='legb'){c.legB=k;save();rerender(true);return}
if(a==='legp'){const [t,i]=k.split('-').map(Number);const T=D_LEG.tree[t],nd=T.n[i];c.legP=c.legP||{};const P=c.legP;const cur=P[k]||0;
if(legLow(c,t,nd[1])<D_LEG.tierNeed[nd[1]]){toast('이 줄은 '+T.t+' 트리 앞줄에 '+D_LEG.tierNeed[nd[1]]+'점을 먼저 넣어야 열려요');return}
{const rq=(D_LEG.req||{})[k];if(rq&&cur<nd[2]&&(P[rq[0]]||0)<rq[1]){toast(nd[0]+'은(는) '+legNd(rq[0])[0]+' '+rq[1]+'점을 먼저 찍어야 열려요');return}}
if(cur>=nd[2]){P[k]=0;[1,2].forEach(tier=>{if(legLow(c,t,tier)<D_LEG.tierNeed[tier])T.n.forEach((m,j)=>{if(m[1]===tier)P[t+'-'+j]=0})}); for(let z=0;z<2;z++)Object.entries(D_LEG.req||{}).forEach(([x,r])=>{if((P[r[0]]||0)<r[1])P[x]=0})}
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
if(a==='gtt'){ui.sheet='gs:'+k;rerender(true);return}
if(a==='gdm'){ui.gdm=k;rerender(true);return}
if(a==='slot'){ui.sheet='slot:'+k;ui.isrch='';rerender(true);return}
if(a==='repall'){ui.repAll=!ui.repAll;rerender(true);return}
if(a==='wfr'){ui.sheet='wfr';rerender(true);return}
if(a==='wfrcp'){const t=document.querySelector('.sheet textarea');if(t){t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast('복사했어요 · 게임에서 /wfh 추천'),()=>{document.execCommand('copy');toast('복사했어요')})}catch(e){document.execCommand('copy');toast('복사했어요')}}return}
if(a==='slotnav'){slotGo(k);return}
if(a==='gsel'){ui.gslot=k||null;rerender(true);if(k)requestAnimationFrame(()=>{const p=document.querySelector('.spanel');if(!p)return;const tb=document.querySelector('.tabs');const tr=tb&&getComputedStyle(tb).position==='fixed'?tb.getBoundingClientRect():null;const bot=tr&&tr.top>window.innerHeight/2?tr.top:window.innerHeight; const tp=document.querySelector('.top');const off=tp?Math.max(0,tp.getBoundingClientRect().bottom):0; const pt=p.getBoundingClientRect().top;if(pt<off||pt>bot-120)window.scrollTo({top:window.scrollY+pt-off-8,behavior:'smooth'}) });return}
if(a==='gopanel'){ui.tab='gear';ui.gslot=k;render();const p=document.querySelector('.spanel');if(p)p.scrollIntoView({block:'start'});return}
if(a==='qopen'){ui.qch=b.dataset.ch?b.dataset.ch.split('.').map(Number):null;ui.sheet='q:'+k;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
if(a==='matw'){ui.sheet='matw:'+k;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
if(a==='info'){ui.sheet='info:'+k;rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;return}
if(a==='gsort'){ui.gsort=k;rerender(true);return}
if(a==='autofill'){let n=0;
c.eq=c.eq||{};const FP=fillPlan(c);n=fillN(c,FP);for(const [s,id] of FP){if(id==null)delete c.eq[s];else c.eq[s]=id}if(FP.length)save(); rerender(true);toast(n?n+'칸을 추천 장비로 채웠어요':'채울 빈 칸이 없어요');return}
if(a==='setpk'){const i=k.lastIndexOf('|');const nm=k.slice(0,i),sl=k.slice(i+1); const V=ui.tab==='gear'?dspView(c):c;const R=rmPlan(V,ui.ifil||'ok');const so=R.SO.get(nm);if(!so)return; const F=V._dsp===2?'setPick2':'setPick';c[F]=c[F]||{};const cur=new Set(Array.isArray(c[F][nm])?c[F][nm]:(so.fin||so.use.map(p=>p.sl)) );if(cur.has(sl))cur.delete(sl);else cur.add(sl);c[F][nm]=[...cur];save();rerender(true);return}
if(a==='setpk0'){const F=ui.tab==='gear'&&dspView(c)._dsp===2?'setPick2':'setPick';if(c[F]){delete c[F][k];if(!Object.keys(c[F]).length)delete c[F]}save();rerender(true);toast('자동 추천으로 돌렸어요');return}
if(a==='equip'){const id=+b.dataset.id;const it=IT.get(id);c.eq=c.eq||{}; if(uqClash(c,id,k)){toast('다른 칸에 같은 고유 장착 템을 끼고 있어서 같이 못 껴요');return}const was={main:c.eq.main,off:c.eq.off,[k]:c.eq[k]};c.eq[k]=id;if(k==='main'&&it&&it.sl==='2h')delete c.eq.off;
if(k==='off'&&c.eq.main&&IT.get(c.eq.main)&&IT.get(c.eq.main).sl==='2h')delete c.eq.main;
save();ui.sheet=null;rerender(true);toastUndo((it?it.nm:'장비')+' 착용',()=>{const cc=me();cc.eq=cc.eq||{};for(const s in was){if(was[s])cc.eq[s]=was[s];else delete cc.eq[s]}save();rerender(true);toast('되돌렸어요')});return}
if(a==='gcop'){if(!ui.gcop)return;if(k==='reset')ui.gcop.ops=[];else ui.gcop.ops.push(k);rerender(true);return}
if(a==='gcsk'){ui.gcsk=k;rerender(true);return}
if(a==='gcsp'){ui.gcsp=k;ui.gcrk=null;rerender(true);return}
if(a==='gcrk'){if(k)ui.gcrk=+k;rerender(true);return}
if(a==='unequip'){delete c.eq[k];save();rerender(true);return}
});
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('qf')){if(t.open)ui.qopen=t.dataset.k;else if(ui.qopen===t.dataset.k)ui.qopen=null}},true);
document.addEventListener('change',e=>{const t=e.target;const f=t.dataset.c;if(!f)return;const c=me();
if(f==='frsv'||f==='frso'){ui[f]=t.value;ui.frn=12;rerender(true);return}
if(f==='gcin'&&c){const k=t.dataset.k;const v=String(t.value||'').trim();c.gcIn=c.gcIn||{};if(v==='')delete c.gcIn[k];else if(k==='def')c.gcIn[k]=v.replace(/[^\d.,\s]/g,'');else{ const s2=v.replace(/[,\s]/g,''),n=s2===''?NaN:+s2;if(isFinite(n))c.gcIn[k]=n;else{delete c.gcIn[k];toast('숫자만 넣어 주세요')}}save();rerender(true);return}
if(f==='onb-name'){ui.onb.name=t.value;return}
if(f==='onb-lv'){ui.onb.lv=Math.max(1,Math.min(60,parseInt(t.value)||1));rerender(true);return}
if(!c)return;
if(f==='fav'){c.fav=Math.max(0,Math.min(99999,parseInt(t.value)||0));save();rerender(true);return}
if(f==='ahgg'){const g=parseFloat(String(t.value||'').replace(/[^\d.]/g,''));if(String(t.value||'').trim()===''){delete c.gGoal;save();rerender(true);return}if(!(g>0)){toast('골드를 숫자로 적어 주세요');return}c.gGoal=Math.round(g*1e4);save();rerender(true);return}
if(f==='ahwin'){const [id,m]=String(t.dataset.k||'').split(':');const g=parseFloat(String(t.value||'').replace(/[^\d.]/g,''));if(!(+id))return;if(!(g>0)){toast('골드를 숫자로 적어 주세요');return}const nw=!(c.ahw&&c.ahw[id]);c.ahw=c.ahw&&typeof c.ahw==='object'?c.ahw:{};c.ahw[id]={m:m==='s'?'s':'b',t:Math.max(1,Math.round(g*1e4)),a:Date.now()};ui.ahWo=null;save();if(nw)toast('⭐ 관심 목록에 넣었어요');rerender(true);return}
if(f==='pftg'){const v=parseInt(t.value);ui.pft=isNaN(v)?'rank':String(Math.max(1,Math.min(300,v)));rerender(true);return}
if(f==='pfsk'){c.pfSk=c.pfSk||{};const v=parseInt(t.value);if(isNaN(v))delete c.pfSk[t.dataset.k];else c.pfSk[t.dataset.k]=Math.max(0,Math.min(300,v));save();rerender(true);return}
if(f==='lv'){setLv(c,t.value);rerender(true);return}
if(f==='cname'){c.name=t.value.trim();save();rerender(true);return}
if(f==='qnote'){const v=t.value.trim();c.notes=c.notes||{};c.notes.q=c.notes.q||{};c.notes.q[t.dataset.k]=v;save();return}
if(f==='pinTxt'){const n=((c.notes&&c.notes.p)||[])[+t.dataset.k];if(n){n.t=t.value.trim();save()}return}
if(f==='fsauto'){if(QA){t.checked=false;toast('시험용 칸에서는 자동 맞춤이 꺼져 있어요');return}fsAutoSet(t.checked);toast(t.checked?'자동 맞춤을 켰어요':'자동 맞춤을 껐어요');return}
if(f==='impEq'){ui.impEq=t.checked;return}
if(f==='impAlt'){ui.impAlt=t.checked;return}
if(f==='impSp'){ui.impSp=t.checked;impSpW();return}
if(f==='impTl'){ui.impTl=t.checked;impSpW();return}
if(f==='fq'){c.fq=c.fq||{};c.mq=c.mq||{};const qi=t.dataset.id;if(t.checked){c.fq[t.dataset.k]=1;if(qi)c.mq[qi]=1}else{delete c.fq[t.dataset.k];if(qi)delete c.mq[qi]}save();rerender(true);return}
if(f==='mq'){c.mq=c.mq||{};c.fq=c.fq||{};if(t.checked)c.mq[t.dataset.k]=1;else{delete c.mq[t.dataset.k];if(c.dq)delete c.dq[t.dataset.k];const f0=questById(+t.dataset.k);if(f0)delete c.fq[f0.z+'|'+f0.q.nm]}save();rerender(true);return}
if(f==='dq'){c.dq=c.dq||{};if(t.checked)c.dq[t.dataset.k]=1;else{delete c.dq[t.dataset.k];if(c.mq)delete c.mq[t.dataset.k]}save();rerender(true);return}
});
let srchT=null;
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.c==='cmpslot'){const c=me();if(!c||!t.value)return;ui.cmpslot=t.value;c.cmp=bestFor(c,t.value,c.lv,ui.ifil).slice(0,3).map(x=>x.it.id);save();rerender(true)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.c==='onb-name'){ui.onb.name=t.value;return}
if(t.dataset.c==='frq'){ui.frq=t.value;ui.frn=12;clearTimeout(srchT);srchT=setTimeout(frPaint,250);return}
if(t.dataset.c==='armfind'){const act=t.dataset.k;ui.armfq=ui.armfq||{};ui.armfq[act]=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const box=document.getElementById('armpk-'+act);if(box)box.innerHTML=armPickChips(act,t.value,act==='onb-arm'&&ui.onb?ui.onb.arm:'')},200);return}
if(t.dataset.c==='impta'){ui.impraw=t.value;ui.imp=impParse(t.value);const b=document.getElementById('impres');const c=me();if(b&&c)b.innerHTML=emI(impPreview(c));return}
if(t.dataset.c==='qsrch'){ui.qsrch=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const box=document.getElementById('qsres'),bd=document.getElementById('qbody');const c=me();if(!box||!c)return;const q=ui.qsrch.trim();box.innerHTML=q?qSearchHtml(c,q):'';if(bd)bd.hidden=!!q},250);return}
if(t.dataset.c==='ahq'){ui.ahq=t.value;ui.ahI=null;clearTimeout(srchT);srchT=setTimeout(()=>{const b=document.getElementById('ahres');const c=me();if(!b||!c)return;const vb=document.getElementById('ahvb'); if(vb&&!(ui.ahq||'').trim()){rerender(true);return}let x=(vb?ahSxHead(ui.ahv):'')+ahFindRes(c);if(vb)vb.hidden=true;const sd=document.getElementById('ahside'),H=ahHouse(c); if(sd&&H&&ahWide()){const P1=ahPk1(x);x=P1[0];sd.outerHTML=ahSide(c,H.k,ahStats(H.k)||new Map(),P1[1])}b.innerHTML=x},250);return}
if(t.dataset.c==='pfrq'){ui.pfrq=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const b=document.getElementById('pfrcl');const c=me();if(b&&c)b.innerHTML=pfLstNow(c)},250);return}
if(t.dataset.c==='pfq'){ui.pfq=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const box=document.getElementById('pfsres'),bd=document.getElementById('pfbody');const c=me();if(!box||!c)return;const q=(ui.pfq||'').trim();box.innerHTML=q?pfSearchH(c,q):'';if(bd)bd.hidden=!!q},250);return}
if(t.dataset.c==='csrch'){ui.csrch=t.value;clearTimeout(srchT);srchT=setTimeout(()=>{const b=document.getElementById('csres');const c=me();if(b&&c)b.innerHTML=cmpSearch(c)},250);return}
if(t.dataset.c==='gsq'){ui.gsq=t.value;ui.gsf='all';ui.gsn=0;clearTimeout(srchT);srchT=setTimeout(gsPaint,200);return}
if(t.dataset.c==='isrch'){ui.isrch=t.value;clearTimeout(srchT);srchT=setTimeout(isrchUpd,250)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&(e.target.dataset.c==='lv'||e.target.dataset.c==='onb-lv'))e.target.blur()});
document.addEventListener('keydown',e=>{const t=e.target;if((e.key!=='Enter'&&e.key!==' ')||!t||!t.getAttribute||t.getAttribute('role')!=='button'||!t.dataset||!t.dataset.a||/^(BUTTON|A|INPUT|TEXTAREA|SELECT|SUMMARY)$/.test(t.tagName))return;e.preventDefault();t.click()});
try{const v=JSON.parse(sessionStorage.getItem(LSK('wfh_view'))||'null');if(v&&['home','gear','quest','dungeon','class','prof','ah'].includes(v.tab)){ui.tab=v.tab;if(v.qmode)ui.qmode=v.qmode;if(typeof v.htab==='string')ui.htab=v.htab;if(typeof v.fvs==='string')ui.fvs=v.fvs;if(v.dr&&typeof v.dr==='object'&&!Array.isArray(v.dr)){const o={};Object.keys(v.dr).forEach(i=>{if(typeof v.dr[i]==='string'&&DG[v.dr[i]])o[i]=v.dr[i]});ui.dgRun=o}if(v.dg&&(v.tab==='dungeon'||(ui.dgRun||{})[(me()||{}).id]===v.dg )){ui.dg=v.dg;if(v.dga)ui.dga=[v.dg,v.dga]} if(v.tab==='dungeon'&&typeof v.rsel==='string'&&MBRN[v.rsel]){ui.rsel=v.rsel;if(['guide','boss','loot'].includes(v.rtab))ui.rtab=v.rtab}if(v.rdv==='s')ui.rdv='s';if(typeof v.rds==='string')ui.rds=v.rds;if(v.rdb&&typeof v.rdb==='object'&&!Array.isArray(v.rdb))ui.rdb=v.rdb;{const c0=me();if(c0&&v.ci===c0.id){if(['up','rm','bis','bag','cmp','fr','raid','ench'].includes(v.gsub))ui.gsub=v.gsub;if(v.dsp==='2')ui.dsp='2';if(['now','60','me'].includes(v.tlv))ui.tlv=v.tlv;if(MC_ORDER.includes(v.mc))ui.mc=v.mc;if(QK.some(x=>x[0]===v.mk))ui.mk=v.mk; if(typeof v.mz==='string'&&v.mz.includes('|'))ui.mz=v.mz;if(['near','now','left','all'].includes(v.mf))ui.mf=v.mf}}NAVW='새로고침 복원';if(v.tab==='quest'||v.tab==='dungeon')qdbLoad();if(v.tab==='dungeon')dggLoad()}}catch(e){}
{const go=new URLSearchParams(location.search).get('go');if(go){try{ history.replaceState(null,'',location.pathname+location.search.replace(/([?&])go=[^&#]*&?/,'$1').replace(/[?&]$/,'')+location.hash)}catch(e){}
if(me()){if(go==='rec'||go==='side'){ui.tab='quest';ui.qmode='rec';ui.sheet=null}else if(go==='gear'){ui.tab='gear';ui.sheet=null}else if(go==='imp'){ui.sheet='imp'}if(ui.tab!=='dungeon')ui.dg=dgRunOf(me())
if(go==='side')setTimeout(()=>{if(!QDB)qdbLoad();sideOn(true)},400)}}}
charFix(); charDedupNow();
render();
{let go=0;const f=()=>{if(!go){go=1;moreLoad()}};requestAnimationFrame(()=>setTimeout(f,0));setTimeout(f,300)}
onMore(()=>{
const syHash=()=>{const hm=(h=>{try{return decodeURIComponent(h)}catch(e){return h}})(location.hash||'').match(/#sync=([A-Za-z0-9]+-[2-9A-Z]{10})/);if(!hm)return;history.replaceState(null,'',location.pathname+location.search);if(SBX){toast(SBX_SY);return}
if(SY.bid&&SY.key&&syCode()===hm[1]){toast('이미 연결된 코드예요 · 기록을 맞추는 중…');syPull(true).then(()=>{toast(SY.err||'맞췄어요');render()});return}
if(!LOOK&&(DB.list.length||syOn())){ui.sycode=hm[1];ui.sheet='syask';render();return}syGo(hm[1])};
syHash();window.addEventListener('hashchange',syHash);
if(!SBX&&!(SY.bid&&SY.key)&&!SY.tok&&!location.hash){ const ck=syCookieGet();let tried='';try{tried=localStorage.getItem('wfh_sc_try')||''}catch(e){}
if(ck&&/^[A-Za-z0-9]+-[2-9A-Z]{10}$/.test(ck)&&tried!==ck){try{localStorage.setItem('wfh_sc_try',ck)}catch(e){}toast('사파리에서 쓰던 기록을 가져오는 중…');
syJoin(ck).then(ok=>{if(ok)ui.onb=null;toast(ok?'사파리에서 쓰던 기록을 가져왔어요':(SY.err||'가져오지 못했어요 · 연동 코드를 직접 넣어 주세요'));render()})}}
else syCookie();
setTimeout(()=>syPull(),1500);let syLast=Date.now();
document.addEventListener('visibilitychange',()=>{if(!syOn())return;if(!document.hidden&&Date.now()-syLast>20e3){syLast=Date.now();syPull()}else if(document.hidden&&syT){clearTimeout(syT);syPush()}});
setInterval(()=>{if(syOn()&&!document.hidden&&!document.querySelector('input:focus,textarea:focus')){syLast=Date.now();syPull(true)}},120e3)})
const hsOf=t=>{for(let el=t&&t.nodeType===1?t:t&&t.parentElement;el&&el.id!=='app'&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+1&&el.scrollHeight<=el.clientHeight+2){const ox=getComputedStyle(el).overflowX;if(ox==='auto'||ox==='scroll')return el}}return null};
document.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(e.target.closest&&e.target.closest('#amap'))return;const dc=hsOf(e.target);if(!dc)return;
const max=dc.scrollWidth-dc.clientWidth; if((e.deltaY>0&&dc.scrollLeft>=max-1)||(e.deltaY<0&&dc.scrollLeft<=0))return;
e.preventDefault();dc.scrollLeft+=e.deltaMode===1?e.deltaY*32:e.deltaY},{passive:false});
{let dd=null;document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;if(e.target.closest&&e.target.closest('#amap,input,textarea,select'))return; if((lsoOn()||drOn())&&e.target.closest('.mapv'))return;const dc=hsOf(e.target);if(dc)dd={dc,x:e.clientX,sl:dc.scrollLeft,moved:false}});
document.addEventListener('pointermove',e=>{if(!dd)return;const dx=e.clientX-dd.x;if(!dd.moved&&Math.abs(dx)>5){dd.moved=true;dd.dc.classList.add('drag')}if(dd.moved)dd.dc.scrollLeft=dd.sl-dx});
document.addEventListener('pointerup',()=>{if(dd&&dd.moved){const dc=dd.dc;setTimeout(()=>dc.classList.remove('drag'),0);const stop=ev=>{ev.stopPropagation();ev.preventDefault()};dc.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>dc.removeEventListener('click',stop,{capture:true}),50)}dd=null})}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-qd]');if(!t)return;e.preventDefault();e.stopPropagation();const c=me();if(!c)return;
const id=+t.dataset.qd;const q=QDB&&QDB.get(id);c.mq=c.mq||{};if(q&&mqDone(c,q)){delete c.mq[id];if(c.dq)delete c.dq[id];if(c.fq)delete c.fq[q.z+'|'+q.n]}else c.mq[id]=1;save();rerender(true);toast(c.mq[id]?'끝냄으로 표시했어요':'끝냄 표시를 뺐어요')},true);
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('acc2'))ui.accOpen=t.open},true);
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('zinfo')){const was=!!ui.zinfo;ui.zinfo=t.open;if(t.open&&!was)rerender(true)}},true);
if(FSA){window.addEventListener('focus',()=>fsAuto());document.addEventListener('visibilitychange',()=>{if(!document.hidden)fsAuto()});setTimeout(()=>fsAuto(true),1200);setInterval(()=>fsAuto(),60e3) }
window.addEventListener('popstate',()=>{const go=ui._goChars;ui._goChars=0;if(BKX)return;if(ui.side){if(go)ui.sheet='chars';sideOn(false)}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.side){sideLock(true);if(syOn())syPull(true)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.side){if(history.state&&history.state.side){try{history.back()}catch(x){sideOn(false)}}else sideOn(false)}});
window.addEventListener('popstate',()=>{if(!BKX&&ui.amfull){ui.amfull=false;document.body.classList.remove('amfull');rerender(true)}});
window.addEventListener('popstate',()=>{if(!BKX&&ui.dfs){ui.dfs=false;rerender(true)}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!ui.dfs||e.defaultPrevented)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;ui.dfs=false;if(history.state&&history.state.dfs){try{history.back()}catch(x){}}rerender(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.amfull){ui.amfull=false;document.body.classList.remove('amfull');if(history.state&&history.state.amfull){try{history.back()}catch(x){}}rerender(true)}});

window.addEventListener('popstate',()=>{if(BKX)return;if(history.state&&history.state.amback){ if(!ui.amback){try{history.replaceState(null,'')}catch(e){}}return}if(ui.amback){NAVW='뒤로가기';amBack(false)}});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const t=e.target;if(t&&t.tagName==='SELECT')return;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)){if(e.key==='Escape')t.blur();return}
const c=me();if(!c||ui.onb)return;
const TB={'1':'home','2':'gear','3':'quest','4':'dungeon','5':'class','6':'prof','7':'ah'};
if(TB[e.key]){e.preventDefault();NAVW='단축키 '+e.key;ui.tab=TB[e.key];noteClean(c);ui.sheet=null;ui.amback=null;if(ui.tab==='quest'||ui.tab==='dungeon')qdbLoad();if(ui.tab==='dungeon')dggLoad();render();window.scrollTo(0,0);return}
if(e.key==='/'){e.preventDefault();gsOpen();return}
if(e.key==='Escape'){if(ui.gfull){ui.gfull=false;rerender(true);return}if(ui.sheet){noteClean(c);ui.sheet=null;ui.delAsk=0;rerender(true);return}if(ui.amq&&ui.qmode==='atlas'&&!ui.amfull){ui.amq=null;rerender(true)}return}
if(e.key==='?'){toast('단축키: 1~7 탭 이동 · / 또는 Ctrl+K 전체 검색 · Esc 닫기');return}});
document.addEventListener('toggle',e=>{const t=e.target;if(t.dataset&&t.dataset.tg){ui[t.dataset.tg]=t.open; if(t.dataset.tg==='setcmp'&&t.open&&!t.dataset.full)rerender(true); if((t.dataset.tg==='gcx'||t.dataset.tg==='gcself')&&t.open&&!t.querySelector(':scope>:not(summary)'))rerender(true)}},true);

document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(!r)return;const n=r.dataset.st;ui._stsel=ui._stsel===n?null:n;stGlow(ui._stsel||0,ui._stsel?'tap':false)});
document.addEventListener('mouseover',e=>{if(!isPC())return;const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(r)stGlow(r.dataset.st,'hover')});
document.addEventListener('mouseout',e=>{if(!isPC())return;const r=e.target.closest&&e.target.closest('.nxr3[data-st]');if(r&&!(e.relatedTarget&&r.contains(e.relatedTarget)))stGlow(ui._stsel||0,ui._stsel?'hover':false)});
function fBtns(){const b=[jbBtn(),jbBoxBtn()].filter(Boolean);return b.length?'<div class="fbtns">'+b.join('')+'</div>':''}
try{localStorage.removeItem(LSK('wfh_news'))}catch(e){}
window.WFH_OK=1;
const UPK=LSK('wfh_up'),upSig=h=>['code.js','more.js','style.css'].map(n=>(String(h).match(new RegExp('app-'+n.replace('.','\\.')+'\\?v=(\\w+)'))||[])[1]||'').join('.');
let upT=Date.now(),upNew='';const upMine=upSig(document.documentElement.innerHTML.slice(0,20000)+[...document.scripts].map(x=>x.src).join(' ')+[...document.querySelectorAll('link[href]')].map(x=>x.href).join(' '));
const upBusy=()=>{const a=document.activeElement;return !!(ui.sheet||ui.onb||ui.side||LOOK||!me()||document.querySelector('.mapbox.fs')||a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
function upGo(){if(!upNew||document.hidden||upBusy())return;try{if(sessionStorage.getItem(UPK+'_v')===upNew)return;sessionStorage.setItem(UPK+'_v',upNew);sessionStorage.setItem(UPK,String(Math.round(scrollY)))}catch(e){return}location.reload()}
async function upCheck(f){if(document.hidden||navigator.onLine===false||!upMine.replace(/\./g,''))return;if(upNew)return upGo();if(!f&&Date.now()-upT<60e3)return;upT=Date.now();
try{const r=await fetch(location.pathname,{cache:'no-cache'});if(!r.ok)return;const n=upSig(await r.text());if(n.split('.').every(Boolean)&&n!==upMine){upNew=n;upGo()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)upCheck()});addEventListener('pageshow',e=>{if(e.persisted)upCheck(1)});setInterval(()=>upCheck(),3e5);
{let y=null;try{y=sessionStorage.getItem(UPK);sessionStorage.removeItem(UPK)}catch(e){}if(y!=null)setTimeout(()=>{window.scrollTo(0,+y||0);toast('새 버전으로 바꿨어요')},700)}
const GC_WD=(typeof WDM!=='undefined'&&WDM)||(()=>{const M=new Map();if(typeof D_WDMG==='string')D_WDMG.split(';').forEach(x=>{if(!x)return;const f=x.split(',');M.set(+f[0],{lo:+f[1],hi:+f[2],spd:+f[3],src:f[4]})});return M})();
const GC_SPR_TXT="priest|하급치유|1,1,46,56,0.429,30;2,4,86,102,0.571,45;3,10,151,175,0.714,75|d\npriest|소생|1,8,45,45,1,30,15;2,14,75,75,1,65,15;3,20,125,125,1,105,15;4,26,160,160,1,140,15;5,32,205,205,1,170,15;6,38,270,270,1,205,15;7,44,370,370,1,250,15;8,50,510,510,1,305,15;9,56,670,670,1,365,15;10,60,830,830,1,410,15|t\npriest|치유|1,16,250,290,0.857,155;2,22,350,400,0.857,205;3,28,490,556,0.857,255;4,34,611,691,0.857,305|d\npriest|순간치유|1,20,174,214,0.429,125;2,26,225,273,0.429,155;3,32,283,341,0.429,185;4,38,349,417,0.429,215;5,44,463,551,0.429,265;6,50,589,699,0.429,315;7,56,757,893,0.429,380|d\npriest|치유의기원|1,30,172,184,0.286,410;2,40,257,273,0.286,560;3,50,390,412,0.286,770;4,60,567,599,0.286,1030;5,60,631,667,0.286,1070|p\npriest|상급치유|1,40,794,894,0.857,370;2,46,1036,1162,0.857,455;3,52,1324,1482,0.857,545;4,58,1685,1879,0.857,655;5,60,1853,2067,0.857,710|d\npriest|신의권능:보호막|1,6,44,44,0.1,45;2,12,86,86,0.1,80;3,18,154,154,0.1,130;4,24,226,226,0.1,175;5,30,291,291,0.1,210;6,36,368,368,0.1,250;7,42,470,470,0.1,300;8,48,591,591,0.1,355;9,54,749,749,0.1,425;10,60,928,928,0.1,500|a\npriest|성스러운일격|1,1,13,17,0.429,20;2,6,24,30,0.571,30;3,14,42,48,0.714,60;4,22,56,64,0.714,95;5,30,76,86,0.714,140;6,38,88,100,0.714,185;7,46,119,133,0.714,230;8,54,160,180,0.714,280|d\npriest|어둠의권능:고통|1,4,30,30,1.2,25,18;2,10,60,60,1.2,50,18;3,18,108,108,1.2,95,18;4,26,180,180,1.2,155,18;5,34,288,288,1.2,230,18;6,42,426,426,1.2,305,18;7,50,582,582,1.2,385,18;8,58,762,762,1.2,470,18|t\npriest|정신분열|1,10,37,41,0.429,50;2,16,65,71,0.429,80;3,22,98,104,0.429,110;4,28,147,155,0.429,150;5,34,190,202,0.429,185;6,40,250,266,0.429,225;7,46,315,333,0.429,265;8,52,394,416,0.429,310;9,58,472,498,0.429,350|d\ndruid|치유의손길|1,1,37,51,0.429,25;2,8,88,112,0.571,55;3,14,179,223,0.714,110;4,20,325,399,0.857,190;5,26,493,599,1,280;6,32,641,773,1,350;7,38,818,978,1,425;8,44,1071,1275,1,520;9,50,1388,1644,1,630;10,56,1762,2078,1,755;11,60,2139,2525,1,840|d\ndruid|회복|1,4,32,32,0.8,25,12;2,10,48,48,0.8,40,12;3,16,92,92,0.8,75,12;4,22,128,128,0.8,105,12;5,28,168,168,0.8,135,12;6,34,204,204,0.8,160,12;7,40,284,284,0.8,195,12;8,46,376,376,0.8,235,12;9,52,496,496,0.8,280,12;10,58,644,644,0.8,335,12;11,60,776,776,0.8,360,12|t\ndruid|평온|1,30,435,435,0.335,375,10;2,40,645,645,0.335,505,10;3,50,980,980,0.335,695,10;4,60,1425,1425,0.335,925,10|t\ndruid|천벌|1,1,14,16,0.429,10;2,6,19,23,0.486,20;3,14,28,33,0.571,40;4,22,34,40,0.571,50;5,30,42,48,0.571,70;6,38,51,57,0.571,80;7,46,64,72,0.571,100;8,54,86,96,0.571,120|d\ndruid|별빛화살|1,20,102,124,1,95;2,26,139,169,1,135;3,34,183,219,1,180;4,42,253,301,1,230;5,50,341,403,1,275;6,58,432,510,1,315;7,60,490,576,1,340|d\npaladin|성스러운빛|1,1,39,47,0.714,35;2,6,76,90,0.714,60;3,14,142,168,0.714,110;4,22,267,307,0.714,190;5,30,425,479,0.714,275;6,38,610,682,0.714,365;7,46,850,948,0.714,465;8,54,1151,1283,0.714,580;9,60,1495,1665,0.714,660|d\npaladin|빛의섬광|1,20,43,49,0.429,35;2,26,62,70,0.429,50;3,34,95,107,0.429,70;4,42,142,160,0.429,90;5,50,210,236,0.429,115;6,58,286,320,0.429,140|d\npaladin|퇴마술|1,20,74,84,0.429,85;2,28,132,150,0.429,135;3,36,190,214,0.429,180;4,44,274,308,0.429,235;5,52,363,405,0.429,285;6,60,475,529,0.429,345|d\nshaman|치유의물결|1,1,34,44,0.429,25;2,6,64,78,0.571,45;3,12,119,143,0.714,80;4,18,235,277,0.857,155;5,24,315,369,0.857,200;6,32,448,520,0.857,265;7,40,636,734,0.857,340;8,48,905,1039,0.857,440;9,56,1255,1433,0.857,560;10,60,1508,1722,0.857,620|d\nshaman|하급치유의물결|1,20,142,164,0.429,105;2,28,210,238,0.429,145;3,36,285,323,0.429,185;4,44,401,451,0.429,235;5,52,574,642,0.429,305;6,60,775,865,0.429,380|d\nshaman|연쇄치유|1,40,233,269,0.714,260;2,46,312,358,0.714,315;3,54,458,522,0.714,405|f\nshaman|번개화살|1,1,15,17,0.429,15;2,8,28,32,0.571,30;3,14,48,56,0.714,45;4,20,68,78,0.714,60;5,26,102,116,0.714,85;6,32,139,157,0.714,110;7,38,183,205,0.714,135;8,44,226,254,0.714,160;9,50,278,312,0.714,190;10,56,334,372,0.714,220|d\nshaman|대지충격|1,4,19,21,0.386,30;2,8,35,37,0.386,50;3,14,65,69,0.386,85;4,24,126,134,0.386,145;5,36,235,249,0.386,240;6,48,372,394,0.386,345;7,60,517,545,0.386,450|d\nmage|얼음화살|1,4,18,20,0.407,25;2,8,27,31,0.489,35;3,14,43,49,0.597,50;4,20,66,74,0.706,65;5,26,99,109,0.814,100;6,32,128,140,0.814,130;7,38,173,189,0.814,160;8,44,234,254,0.814,195;9,50,295,321,0.814,225;10,56,371,401,0.814,260;11,60,457,493,0.814,290|d\nmage|화염작렬|1,6,24,32,0.429,40;2,14,52,64,0.429,75;3,22,90,110,0.429,115;4,30,148,178,0.429,165;5,38,215,257,0.429,220;6,46,303,359,0.429,280;7,54,402,474,0.429,340|d\nwarlock|어둠의화살|1,1,11,15,0.486,25;2,6,20,26,0.629,40;3,12,37,43,0.8,70;4,20,54,62,0.857,110;5,28,73,83,0.857,160;6,36,95,107,0.857,210;7,44,133,149,0.857,265;8,52,180,202,0.857,315;9,60,237,265,0.857,370;10,60,253,283,0.857,380|d\nwarlock|부패|1,4,40,40,0.8,35,12;2,14,65,65,1,55,15;3,24,132,132,1.2,100,18;4,34,168,168,1.2,160,18;5,44,240,240,1.2,225,18;6,54,342,342,1.2,290,18;7,60,438,438,1.2,340,18|t";
const GC_SP=(()=>{const M={};GC_SPR_TXT.split('\n').forEach(l=>{if(!l)return;const [c,n,R,u]=l.split('|');(M[c]=M[c]||[]).push({n,u,R:R.split(';').map(x=>{const v=x.split(',').map(Number);return {rk:v[0],lv:v[1],lo:v[2],hi:v[3],co:v[4],mana:v[5],dur:v[6]||0}})})});return M})();
const GC_SPM={'하급치유':['h',0,1,'하급 치유'],'소생':['h',3,1,'소생'],'치유':['h',0,1,'치유'],'순간치유':['h',0,1,'순간 치유'],'치유의기원':['h',0,5,'치유의 기원'],'상급치유':['h',0,1,'상급 치유'],'신의권능:보호막':['a',0,1,'신의 권능: 보호막'],
'성스러운일격':['holy',0,1,'성스러운 일격'],'어둠의권능:고통':['shadow',3,1,'어둠의 권능: 고통'],'정신분열':['shadow',0,1,'정신 분열'],'치유의손길':['h',0,1,'치유의 손길'],'회복':['h',3,1,'회복'],'평온':['h',2,5,'평온'],
'천벌':['nature',0,1,'천벌'],'별빛화살':['arcane',0,1,'별빛 화살'],'성스러운빛':['h',0,1,'성스러운 빛'],'빛의섬광':['h',0,1,'빛의 섬광'],'퇴마술':['holy',0,1,'퇴마술'],'치유의물결':['h',0,1,'치유의 물결'],'하급치유의물결':['h',0,1,'하급 치유의 물결'],
'연쇄치유':['h',0,3,'연쇄 치유'],'번개화살':['nature',0,1,'번개 화살'],'대지충격':['nature',0,1,'대지 충격'],'얼음화살':['frost',0,1,'얼음 화살'],'화염작렬':['fire',0,1,'화염 작렬'],'어둠의화살':['shadow',0,1,'어둠의 화살'],'부패':['shadow',3,1,'부패']};
const GC_SCH={holy:'신성',shadow:'암흑',nature:'자연',arcane:'비전',frost:'냉기',fire:'화염'};
const GC_HT={priest:[['holy-spiritual-healing',3,.10,null]],paladin:[['holy-healing-light',3,.12,['성스러운빛','빛의섬광']]],shaman:[['restoration-purification',5,.10,null]],druid:[['restoration-gift-of-nature',5,.10,null]]};
const GC_SHT={priest:[['discipline-improved-power-word-shield',3,.20]]};
const GC_DWS={rogue:['combat-dual-wield-specialization',2,.5],warrior:['fury-dual-wield-specialization',5,.25]};
const GC_APK={warrior:[2,0,2],paladin:[2,0,0],hunter:[1,1,2],rogue:[1,1,2],priest:[1,0,0],shaman:[2,0,0],mage:[1,0,0],warlock:[1,0,0],druid:[2,0,0],'druid/feral-cat':[2,1,0]};
const GC_RAPU=new Set(['warrior','rogue']);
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
const GCX={
wpn(lo,hi,spd){if(!(lo>=0)||!(hi>=lo)||!(spd>0))return null;const W=(lo+hi)/2;return {lo,hi,spd,W,dps:W/spd}},
white(w,ap,m){if(!w||ap==null)return null;m=m==null?1:m;const b=ap/14*w.spd;const lo=(w.lo+b)*m,hi=(w.hi+b)*m;return {lo,hi,avg:(lo+hi)/2,dps:(lo+hi)/2/w.spd}},
norm(w,ap,ns,k,add){if(!w||ap==null)return null;k=k==null?1:k;add=add||0;const b=ap/14*ns;return {lo:(w.lo+b)*k+add,hi:(w.hi+b)*k+add,avg:(w.W+b)*k+add}},
ranged(w,rap,ammo,scope,ns){if(!w||rap==null)return null;const s=ns||w.spd;return {avg:w.W+((ammo||0)+rap/14)*s+(scope||0)}},
heal(lo,hi,H,co,m){m=m==null?1:m;return {lo:(lo+H*co)*m,hi:(hi+H*co)*m,avg:((lo+hi)/2+H*co)*m}},
eff(h,d,pc,cm){if(d==null||!(d>=0))return null;pc=pc||0;cm=cm||1.5;return (1-pc)*Math.min(h,d)+pc*Math.min(h*cm,d)},
chain(h1,dec,ds){let s=0,h=h1;ds.forEach(d=>{s+=Math.min(h,d);h*=dec});return s},
hot(base,H,co,ticks,act){return (base+H*co)/ticks*act},
dr(ar,L,sheet){const k=(sheet||L<60)?400+85*L:400+85*(L+4.5*(L-59));return Math.min(.75,ar/(ar+k))},
attempt(dmg,p,two){const ms=Math.max(0,Math.min(1,(p.miss||0)+(p.dodge||0)));const cm=p.cm||2;if(two)return dmg*(1-ms)*(1+(p.crit||0)*(cm-1));const c=Math.min(p.crit||0,1-ms);return dmg*((1-ms-c)+c*cm)},
rate(x,sec){return sec>0&&x!=null?x/sec:null}};

const GC_EQS=['head','neck','shoulder','back','chest','wrist','hands','waist','legs','feet','ring1','ring2','trink1','trink2','main','off','ranged'];

const GC_KO={'2h':'양손','1h':'한손',shield:'방패',held:'보조장비',weapon:'공격용 보조 무기',wand:'마법봉',thrown:'투척',relic:'성물',gun:'원거리 무기'};











const gcNum=v=>{if(v==null)return null;const s=String(v).replace(/[,\s]/g,'');return s===''||!isFinite(+s)?null:+s};








const GC_FXK=[[/회피되거나 무기 막기에 막힐 확률/,['exp']],[/원거리 전투력/,['rap','ap']],[/화염 주문/,['fire']],[/냉기 주문/,['frost']],[/암흑 주문/,['shadow']],[/비전 주문/,['arcane']],[/자연 주문/,['nature']],[/신성 주문/,['holy']],
[/치유량.*?주문 공격력/,['heal','sp']],[/피해와 치유량/,['sp','heal']],[/치유량/,['heal']],[/주문 공격력|주문과 효과에 의한 공격력|주문 및 효과에 의한 공격력|주문력/,['sp']],[/전투력/,['ap']],
[/적중률이/,['hit','shit']],[/치명타|극대화/,['crit','scrit']],[/방어 숙련/,['def']],[/회피 확률/,['dodge']],[/무기 막기 확률/,['parry']],[/방패 막기 확률|방패로 방어할 확률/,['blockp']],[/방패의 피해 방어량|방패 막기 수치/,['block']],[/5초마다 \d+의 마나/,['mp5']]];
const GC_TIPK=[[/변신 상태일 때 전투력이 (\d+)/,'fap','야성(표범·곰)만 점수'],[/소환수의 치명타 적중률이 ([\d.]+)%/,'pcrit','소환수 몫 — 점수 0'],[/마법 저항력을 (\d+)만큼 관통/,'spen','점수 0 — 보스 저항이 0이면 효과 없음·가치 자료 없음'],
[/(\d+)초마다 (\d+)의 생명력을 회복/,'hpr','점수 0 — 가치 자료 없음'],[/원거리 무기의 적중률이 ([\d.]+)%/,'rhit','사냥꾼만 점수'],[/신성 주문이 극대화.*?([\d.]+)%/,'hcrit','사제 힐·신성 성기사만 점수'],
[/천벌 및 별빛섬광.*?([\d.]+)%/,'kcws','조화 드루이드만 점수'],[/치유의 물결과 하급 치유의 물결.*?([\d.]+)%/,'kchw','복원 주술사만 점수'],[/하급 치유의 물결 주문의 극대화율이 ([\d.]+)%/,'kclhw','주문 하나만 — 사용 비율 몰라 점수 0'],
[/번개 화살의 치명타.*?([\d.]+)%/,'kclb','정기 주술사만 점수'],[/빛의 섬광의 치명타.*?([\d.]+)%/,'kcfol','주문 하나만 — 점수 0'],[/신성 충격의 치명타.*?([\d.]+)%/,'kchs','주문 하나만 — 점수 0']];


const GC_VT={g:['✅','게임 자료'],f:['📐','공식'],u:['❓','미확인'],x:['⛔','자료 없음'],z:['0','실제 0']};



var JEBO_N=8,JEBO_MAX=500,JEBO_MIN=4;
var JEBO_K=[['info','📝','정보가 틀려요','어디가 어떻게 틀렸는지 적어 주세요\n예: 신성 사제 BiS에 드루이드 템이 섞여 있어요'],['ui','🧩','화면이 깨져요','어느 화면에서 어떻게 깨지는지 적어 주세요\n예: PC에서 마부 카드 글이 잘려요'],['bug','🐞','안 돼요','무엇을 눌렀을 때 안 되는지 적어 주세요\n예: 친구 칸 「올리기」를 눌러도 그대로예요'],['idea','💡','바라는 점','있으면 좋을 기능을 적어 주세요']];
var JEBO_ST=null,JEBO_IDS=null,JEBO_IDS_AT=0,JEBOB=null;

function jbRid(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('')}
function jbSt(){if(JEBO_ST)return JEBO_ST;let o=null;try{o=JSON.parse(localStorage.getItem(LSK('wfh_replog'))||'null')}catch(e){}
if(!o||typeof o!=='object')o={};if(!Array.isArray(o.log))o.log=[];if(!/^[a-z0-9]{6,12}$/.test(o.u||''))o.u=jbRid(8);JEBO_ST=o;return o}

function jbAdm(){try{return localStorage.getItem(LSK('wfh_repadm'))==='1'}catch(e){return false}}
function jbMk(){let o=null;try{o=JSON.parse(localStorage.getItem(LSK('wfh_repmk'))||'null')}catch(e){}if(!o||typeof o!=='object')o={};o.d=o.d&&typeof o.d==='object'?o.d:{};o.h=o.h&&typeof o.h==='object'?o.h:{};o.seen=+o.seen||0;return o}
function jbMkSave(o){ const live=new Set(jbAll().map(x=>x.i));for(const f of ['d','h']){const K=Object.keys(o[f]);if(K.length>600)K.filter(i=>!live.has(i)).forEach(i=>delete o[f][i])}try{localStorage.setItem(LSK('wfh_repmk'),JSON.stringify(o))}catch(e){}}




function jbBtn(){return '<button class="fbtn" data-a="jbo"><span class="fbi">💬</span><b>틀린 곳·깨진 화면 알려 주기</b></button>'}
function jbBoxBtn(){if(!jbAdm())return '';const n=jbNewN();return '<button class="fbtn jbboxb" data-a="jbbox"><span class="fbi">📮</span><b>제보함</b>'+(n?'<i class="nwdot">'+n+'</i>':'')+'</button>'}

function jbBadge(){document.querySelectorAll('.jbboxb').forEach(b=>{b.outerHTML=jbBoxBtn()})}






function jbParse(l){l=String(l||'').trim();if(!l||l.length>3000||l[0]!=='{')return null;let o;try{o=JSON.parse(l)}catch(e){return null}
if(!o||typeof o!=='object'||typeof o.i!=='string'||typeof o.m!=='string')return null;const s=(v,n)=>typeof v==='string'?v.slice(0,n):'';
return {i:s(o.i,20),t:+o.t||0,k:s(o.k,8),w:s(o.w,60),x:s(o.x,20),m:s(o.m,600),v:s(o.v,20),d:s(o.d,40),c:s(o.c,40),pend:1}}
function jbAll(){if(!JEBOB)return [];const have=new Set((JEBOB.r||[]).map(x=>x.i));return (JEBOB.r||[]).concat((JEBOB.pend||[]).filter(x=>!have.has(x.i)))}
function jbNewN(){if(!JEBOB)return 0;const M=jbMk();return jbAll().filter(x=>x.t>M.seen&&!M.h[x.i]&&!M.d[x.i]).length}
async function jbBoxLoad(force){if(JEBOB&&JEBOB.busy)return;if(!force&&JEBOB&&Date.now()-JEBOB.t0<60e3)return;const B=JEBOB=JEBOB||{r:[],pend:[]};B.busy=1;B.t0=Date.now();
const P=[fetch('data/reports/reports.json?t='+Math.floor(Date.now()/20e3),{cache:'no-store'}).then(async r=>{if(r.ok){const j=await r.json();B.r=Array.isArray(j.r)?j.r.filter(x=>x&&typeof x.i==='string'):[];B.at=j.at||'';B.err=''}else if(r.status===404){B.r=[];B.err=''}else B.err='모은 제보 파일을 못 받았어요 ('+r.status+')'}).catch(()=>{B.err='모은 제보 파일을 못 받았어요 · 인터넷을 확인해 주세요'})];
if(SBX)B.pend=jbSt().log.filter(x=>x.qa).map(x=>({i:x.i,t:x.t,k:x.k,m:x.m,w:x.w,pend:1,qa:1}));
else{const got=[];for(let i=0;i<JEBO_N;i++)P.push(fetch(TD+(i?'wfh-rep-'+i:'wfh-rep'),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{for(const l of String(t).split('\n').slice(-300)){const o=jbParse(l);if(o)got.push(o)}}).catch(()=>{}));
await Promise.all(P);const seen=new Set();B.pend=got.filter(o=>!seen.has(o.i)&&seen.add(o.i));B.busy=0;return}
await Promise.all(P);B.busy=0}
function jbOpenBox(){const M=jbMk();ui.jbSeen0=M.seen;ui.sheet='jbbox';rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;
jbBoxLoad(true).then(()=>{const M2=jbMk();const A=jbAll();if(ui.sheet==='jbbox'){M2.seen=Math.max(M2.seen,...A.map(x=>+x.t||0),0);jbMkSave(M2)}if(ui.sheet==='jbbox')rerender(true);jbBadge()})}



document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=b.dataset.k;if(!/^jb/.test(a))return;const c=me();
if(a==='jbo'){jbOpen(k);return}
if(a==='jbk'){if(ui.jb){ui.jb.k=k;rerender(true)}return}
if(a==='jbwx'){if(ui.jb){ui.jb.ctx=null;rerender(true)}return}
if(a==='jbsend'){jbSend(c);return}
if(a==='jbmore'){const p=ui.jb&&ui.jb.prev;ui.jb={k:'info',m:'',ctx:p?jbCtxOf(p):{w:ui.jb&&ui.jb.ctx?ui.jb.ctx.w:'',x:''},att:true,prev:p};rerender(true);return}
if(a==='jbback'){const p=ui.jb&&ui.jb.prev;if(ui.jb&&ui.jb.sent)ui.jb=null;ui.sheet=p||null;rerender(true);return}
if(a==='jbbox'){jbOpenBox();return}
if(a==='jbf'){ui.jbf=k;ui.jbn=60;rerender(true);return}
if(a==='jbre'){toast('새로 받는 중…');jbBoxLoad(true).then(()=>{if(ui.sheet==='jbbox')rerender(true);jbBadge()});return}
if(a==='jbmorebox'){ui.jbn=(ui.jbn||60)+60;rerender(true);return}
if(a==='jbdone'||a==='jbhide'){const M=jbMk();const f=a==='jbdone'?'d':'h';if(M[f][k])delete M[f][k];else M[f][k]=1;jbMkSave(M);rerender(true);jbBadge();return}
if(a==='jbcp'){const x=jbFind(k);if(!x)return;const K=jbKOf(x.k);const t='[와포 도우미 제보] '+K[1]+' '+K[2]+(x.w?' · '+x.w:'')+'\n'+x.m+'\n('+[x.c,x.d,x.v?'앱 '+x.v:'',jbAgo(+x.t)].filter(Boolean).join(' · ')+')';
(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('복사했어요'),()=>toast('복사하지 못했어요'));return}
if(a==='jbadm0'){try{localStorage.removeItem(LSK('wfh_repadm'))}catch(e){}ui.sheet=null;toast('이 기기에서 제보함을 껐어요 · 다시 켜려면 주소 끝에 ?inbox');rerender(true);return}
});
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.c!=='jbm'||!ui.jb)return;ui.jb.m=t.value.slice(0,JEBO_MAX);const n=document.getElementById('jbcn');if(n){n.textContent=ui.jb.m.length+'/'+JEBO_MAX;n.classList.toggle('hi',ui.jb.m.length>JEBO_MAX-40)}});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.c==='jbat'&&ui.jb)ui.jb.att=t.checked});
(function(){try{const q=location.search,hs=location.hash==='#inbox';
if(/[?&]inbox(=|&|$)/.test(q)||hs){localStorage.setItem(LSK('wfh_repadm'),'1');try{history.replaceState(null,'',location.pathname+q.replace(/([?&])inbox(=[^&#]*)?&?/,'$1').replace(/[?&]$/,'')+(hs?'':location.hash))}catch(e){}
if(me()&&!ui.onb){jbOpenBox();return}}
if(jbAdm())setTimeout(()=>jbBoxLoad().then(()=>{jbBadge();const n=jbNewN();if(n&&ui.sheet!=='jbbox')toast('📮 새 제보 '+n+'개 · 맨 아래 제보함에서 봐요')}),2500)}catch(e){}})();
/*wfh:cebd8247*/