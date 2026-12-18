// 블리자드 공개 전투정보실 페이지(키 필요 없음)에서 명단 캐릭터의 레벨·장비·특성·평판을 읽어 저장
// upd = 전투정보실이 그 캐릭터를 마지막으로 새로 적은 때(보통 게임에서 나간 때)
// 공개용(2026-12-17 「사람들이 등록하면 친구 칸에 같이 뜨게」): 캐릭터가 많아져도 버티게
//   data/armory/c/<번호>.json  캐릭터 하나씩 전체 자료(장비·특성·평판·세트) — 앱은 연결한 캐릭터·보는 친구만 받음
//   data/armory/list.json      모두의 짧은 명단(이름·레벨·직업·서버·특성 점수·역할 짐작·마지막 접속) + 모든 캐릭터가 낀 게임 세트 정보
//   data/armory/chars.json     예전 앱용(명단 앞 40명까지 전체 자료) — 열어 둔 예전 화면이 바로 깨지지 않게
//   한 번에 다 읽지 않음: 처음 들어온 캐릭터 먼저 → 최근에 게임한 캐릭터 20분마다 · 1주 안 1시간마다 · 그보다 오래면 3시간마다 (시간 한도 안에서)
import fs from 'node:fs';import crypto from 'node:crypto';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function grabAt(t,i){const st=i;let d=0,ins=false,esc=false;for(;i<t.length;i++){const c=t[i];if(ins){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')ins=false;continue}if(c==='"'){ins=true;continue}if(c==='['||c==='{')d++;else if(c===']'||c==='}'){d--;if(d===0){i++;break}}}return JSON.parse(t.slice(st,i))}
const lines=fs.readFileSync('data/armory/chars.txt','utf8').split('\n').map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
const D='data/armory',CD=D+'/c';fs.mkdirSync(CD,{recursive:true});
const fid=k=>crypto.createHash('sha1').update(k).digest('hex').slice(0,12);
const rj=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){return null}};
const old=rj(D+'/chars.json')||{};
const keyOf=l=>{const [region,raw]=l.split('|').map(s=>s.trim());return region+'/'+String(raw||'').toLowerCase()};
const KS=[...new Set(lines.map(keyOf))];
/* 지난 자료: 캐릭터 파일 → 없으면 예전 chars.json (처음 바꿀 때) */
const prev={},had={};for(const k of KS){const x=rj(CD+'/'+fid(k)+'.json');if(x){prev[k]=x;had[k]=1}else if(old[k])prev[k]=old[k]}
/* 언제 다시 읽을지: 마지막으로 읽은 때(이 작업 안에서는 임시 파일, 처음엔 확인 시각) + 쉬는 시간 */
const SCH=process.env.ARM_SCHED||'/tmp/wfh-armsched.json';const sched=rj(SCH)||{};
const NOW=Date.now();const M=60e3;
const rest=P=>{if(!P)return 0;if(!P.gear||!Object.keys(P.gear).length)return P.err?6*60*M:20*M;const a=NOW-(Date.parse(P.upd||'')||0);return P.err?60*M:a<864e5?20*M:a<7*864e5?60*M:180*M};
const last=k=>sched[k]||Date.parse((prev[k]&&prev[k].checked)||'')||0;
const due=KS.filter(k=>NOW-last(k)>=rest(prev[k])-90e3).sort((a,b)=>(prev[a]?1:0)-(prev[b]?1:0)||(NOW-last(b)-rest(prev[b]))-(NOW-last(a)-rest(prev[a])));
const BUDGET=+process.env.ARM_BUDGET_MS||11*M;const MAXF=+process.env.ARM_MAX_FETCH||250;
console.log('명단',KS.length,'이번에 읽을 것',due.length);
const out={};
const UA={headers:{'user-agent':'Mozilla/5.0 (WOWF-helper armory sync; github.com/Misfits980/WOWF-helper-)','accept-language':'ko'}};
// 평판 탭(/reputation): 세력마다 [영어 이름, 한글 이름, 묶음, 단계 1~8(8=확고한 동맹), 단계 안 점수, 단계 폭]
async function getRep(url){const r=await fetch(url+'/reputation',UA);if(!r.ok)return null;const h=await r.text();const i=h.indexOf('characterProfileInitialState');if(i<0)return null;
  const R=grabAt(h,h.indexOf('{',i));const G=(R.reputations&&R.reputations.reputations)||[];const rep=[];
  for(const g of G)for(const f of g.reputations||[]){const t=f.standingType;if(!f.id||!t||t.id==null)continue;rep.push([f.id,f.name||'',g.name||'',t.id+1,f.max?0:(+f.value||0),f.max?0:(+f.maxValue||0)])}
  return rep}
// 세트: 게임이 알려 주는 세트 이름·조각(번호·이름·착용)·효과(필요 조각 수·글·켜짐) — 포에버 새 번호 세트는 wowf.io 툴팁이 없어 앱이 이걸로 맞춤
// (키 이름이 item_set/itemSet, is_equipped/isEquipped 처럼 두 꼴일 수 있어 둘 다 봄)
function setOf(g){const s=g.set||g.itemSet||g.item_set;if(!s||typeof s!=='object')return null;const is=s.item_set||s.itemSet||{};
  const it=(s.items||[]).map(x=>{const i=x.item||x;return [+(i.id||0),String(i.name||''),!!(x.is_equipped||x.isEquipped||x.equipped)]}).filter(x=>x[0]||x[1]);
  const fx=(s.effects||[]).map(e=>[+(e.required_count||e.requiredCount||0),String(e.display_string||e.displayString||e.description||'').trim(),!!(e.is_active||e.isActive||e.active)]).filter(x=>x[1]);
  const n=String(is.name||'').trim()||String(s.display_string||s.displayString||s.name||'').replace(/\s*\(\d+\/\d+\)\s*$/,'').trim();
  return n||it.length?{id:+(is.id||0),n,it,fx}:null}
const same=(a,b)=>{const x=Object.assign({},a),y=Object.assign({},b||{});delete x.checked;delete y.checked;return JSON.stringify(x)===JSON.stringify(y)};
const T0=Date.now();let nf=0;const lineOf={};for(const l of lines)lineOf[keyOf(l)]=lineOf[keyOf(l)]||l;
for(const key0 of due){if(nf>=MAXF||Date.now()-T0>BUDGET){console.log('시간 한도 — 나머지',due.length-nf,'명은 다음에');break}nf++;sched[key0]=Date.now();
  const l=lineOf[key0];const [region,raw]=l.split('|').map(s=>s.trim());const slug=raw.toLowerCase();const key=region+'/'+slug;
  const url='https://worldofwarcraft.blizzard.com/ko-kr/forever/'+region+'/armory/character/'+encodeURIComponent(slug);
  try{const r=await fetch(url,UA);
    if(!r.ok){out[key]=Object.assign({},prev[key]||{},{err:'페이지 없음 ('+r.status+')',checked:new Date().toISOString()});await sleep(1500);continue}
    const h=await r.text();const i=h.indexOf('characterProfileInitialState');const j=h.indexOf('{',i);const S=grabAt(h,j);
    const ch=S.character||{};
    const gear={};const sets={};let setRaw='';for(const [k,g] of Object.entries(ch.gear||S.gear||{})){if(!g||!g.id&&!(g.item&&g.item.id))continue;
      const stats=(g.stats||[]).map(s=>[s.type&&s.type.type,s.value]).filter(x=>x[0]);
      const spells=(g.spells||[]).map(s=>s.description||s.display_string||'').filter(Boolean);
      const icon=((g.media&&g.media.content&&g.media.content.assets)||[]).map(a=>a.value)[0]||'';
      gear[k]={id:g.id||g.item.id,slot:g.slot&&g.slot.type,nm:g.name,q:g.quality&&g.quality.type,icon,stats,spells,cls:g.item_class&&g.item_class.id,sub:g.item_subclass&&g.item_subclass.id,inv:g.inventory_type&&g.inventory_type.type,req:g.requirements&&g.requirements.level&&g.requirements.level.value,ilvl:g.level&&g.level.value,dps:g.weapon&&g.weapon.dps&&g.weapon.dps.value};
      const st=setOf(g);if(st){const sk=st.id?String(st.id):st.n;gear[k].set=sk;if(!sets[sk]||st.it.length>sets[sk].it.length)sets[sk]=st}
      else if(!setRaw){const rk=Object.keys(g).find(x=>/set/i.test(x));if(rk)setRaw=rk+':'+JSON.stringify(g[rk]).slice(0,300)}}
    out[key]={key,region,slug,name:ch.name||raw,level:ch.level?+ch.level:null,race:(ch.race&&(ch.race.slug||ch.race.name))||'',raceName:ch.race&&ch.race.name,cls:(ch.class&&(ch.class.slug||ch.class.name))||(ch.characterClass&&ch.characterClass.slug)||'',clsName:(ch.class&&ch.class.name)||'',spec:(ch.spec&&(ch.spec.slug||ch.spec.name))||'',gear,tal:(ch.specs||S.specs||[]).map(t=>({id:t.id,name:t.name,pts:t.spentPoints||0,t:(t.talents||[]).map(x=>[x.name,x.rank||0,((x.icon&&x.icon.url||'').match(/(\d+)\.jpg/)||[])[1]||''])})),checked:new Date().toISOString()};
    if(Object.keys(sets).length)out[key].sets=sets;else if(setRaw)out[key].setRaw=setRaw;/* 세트 모양을 못 읽었을 때만 원문 조금(고치려고) */
    {const rl=ch.realm&&(ch.realm.name||ch.realm.slug);if(rl)out[key].realm=String(rl)}
    out[key].at=(prev[key]&&prev[key].at)||(prev[key]?'2026-12-10T00:00:00.000Z':new Date().toISOString());/* 명단에 처음 들어온 때(새로 온 친구 표시) — 예전부터 있던 캐릭터는 옛날로 */
    const P=prev[key]||{};const upd=(ch.lastUpdatedTimestamp&&ch.lastUpdatedTimestamp.iso8601)||'';if(upd)out[key].upd=upd;
    // 평판: 게임에서 나온 때(upd)가 그대로면 지난번 것을 씀(6시간마다는 다시 확인) — 블리자드 쪽 부담 줄이기
    if(P.rep&&P.upd===upd&&P.repAt&&Date.now()-Date.parse(P.repAt)<6*3600e3){out[key].rep=P.rep;out[key].repAt=P.repAt}
    else{await sleep(1000);let rep=null;try{rep=await getRep(url)}catch(e){console.log(key,'평판 못 읽음',e.message)}
      if(rep&&rep.length){out[key].rep=rep;out[key].repAt=new Date().toISOString()}
      else if(P.rep){out[key].rep=P.rep;out[key].repAt=P.repAt}}
    console.log(key,'lv',out[key].level,'gear',Object.keys(gear).length,'sets',Object.keys(sets).length,'rep',(out[key].rep||[]).length,'upd',upd);
  }catch(e){out[key]=Object.assign({},prev[key]||{},{err:String(e).slice(0,120),checked:new Date().toISOString()});console.log(key,'ERR',e)}
  await sleep(1500)}
// 바뀐 게 없으면 확인 시각도 그대로 둬서(3시간마다만 새로) 저장소에 쓸데없는 기록이 안 쌓이게
for(const [k,o] of Object.entries(out)){const P=prev[k];if(P&&P.checked&&same(o,P)&&Date.now()-Date.parse(P.checked)<3*3600e3)o.checked=P.checked}
try{fs.writeFileSync(SCH,JSON.stringify(sched))}catch(e){}
/* 저장: 이번에 안 읽은 캐릭터는 지난 자료 그대로 */
const ALL={};for(const k of KS){const o=out[k]||prev[k];if(o)ALL[k]=o}
const wr=(f,txt)=>{let o='';try{o=fs.readFileSync(f,'utf8')}catch(e){}if(o!==txt){fs.writeFileSync(f,txt);return 1}return 0};
let nw=0;const keep=new Set();for(const [k,o] of Object.entries(ALL)){const f=fid(k);keep.add(f+'.json');nw+=wr(CD+'/'+f+'.json',JSON.stringify(o))}
for(const f of fs.readdirSync(CD))if(f.endsWith('.json')&&!keep.has(f)){fs.unlinkSync(CD+'/'+f);nw++/* 명단에서 빠진 캐릭터 */}
/* 짧은 명단: 친구 칸 목록·찾기·거르기용 (장비는 안 넣음) */
const RS={HEALING:'h',SPELL_HEALING:'h',BONUS_HEALING:'h',SPELL_HEALING_DONE:'h',SPELL_DAMAGE_DONE:'d',DEFENSE_SKILL_RATING:'t',DEFENSE:'t',DODGE_RATING:'t',PARRY_RATING:'t',BLOCK_VALUE:'t',INTELLECT:'c',SPELL_POWER:'c',STRENGTH:'m',AGILITY:'m',ATTACK_POWER:'m',RANGED_ATTACK_POWER:'m'};
/* 역할 짐작 (앱 frGuess 와 같은 기준): 치유량 8 이상 → 치유 · 방어 6 이상 → 탱커 · 주문 > 힘·민첩 → 원거리 딜 · 아니면 근접 딜 */
function role(G){let h=0,t=0,c=0,m=0;for(const g of Object.values(G||{})){if(/SHIRT|TABARD/.test(g.slot||''))continue;let hh=0,dd=0;for(const [k,v] of g.stats||[]){const r=RS[k];if(r==='h')hh+=+v||0;else if(r==='d')dd+=+v||0;else if(r==='t')t+=k==='DODGE_RATING'||k==='PARRY_RATING'?(+v||0)/12:k==='BLOCK_VALUE'?0:+v||0;else if(r==='c')c+=+v||0;else if(r==='m')m+=+v||0}h+=Math.max(0,hh-dd);c+=Math.max(hh,dd)}
  return h>=8?'치유':t>=6?'탱커':c>m?'원거리 딜':'근접 딜'}
const Q=G=>{let e=0,r=0;for(const g of Object.values(G||{})){if(/SHIRT|TABARD/.test(g.slot||''))continue;if(g.q==='EPIC'||g.q==='LEGENDARY')e++;else if(g.q==='RARE')r++}return [e,r]};
/* 친구 칸에서 숨긴 캐릭터(올린 사람이 숨김 — own.json h, armory-req 가 적음): 명단·연결은 그대로, 앱이 남의 친구 칸에서 뺌
   o: 올린 사람 공개 열쇠 앞 8자 — 앱이 「내가 올린 캐릭터」인지(빼기·숨기기 버튼) 알게 (확인은 armory-req 가 서명으로) */
const OWNJ=rj(D+'/own.json')||{};const HID=OWNJ.h||{},OWNO=OWNJ.o||{};
const LS={};for(const [k,o] of Object.entries(ALL)){const g=o.gear||{};const ng=Object.keys(g).length;const q=Q(g);
  const x={key:k,region:o.region,slug:o.slug,name:o.name,level:o.level,race:o.race,raceName:o.raceName,cls:o.cls,clsName:o.clsName,spec:o.spec||'',checked:o.checked,f:fid(k),ng};
  const i=String(o.slug||'').indexOf('-');x.realm=o.realm||(i>0?String(o.slug).slice(i+1):'');
  if(o.upd)x.upd=o.upd;if(o.at)x.at=o.at;if(o.err)x.err=o.err;{const lk=k.replace('/','|');if(HID[lk])x.h=1;if(Array.isArray(OWNO[lk])&&OWNO[lk].length)x.o=OWNO[lk].map(p=>String(p).slice(0,8))}
  if(ng){x.tl=(o.tal||[]).filter(t=>t.pts>0).map(t=>[t.name,t.pts]);x.rl=role(g);x.q=q}
  LS[k]=x}
/* 게임 세트 정보: 모든 캐릭터가 낀 세트를 합침 (앱 setGame 이 쓰던 「ARM 전체의 sets」 대신) — 세트마다 조각이 가장 많은 것 + 다른 캐릭터에서만 나온 조각 */
const SG={};for(const o of Object.values(ALL))for(const [sk,g] of Object.entries(o.sets||{}))if(g&&Array.isArray(g.it)&&g.it.length)(SG[sk]=SG[sk]||[]).push(g);
const SETS={};for(const [sk,gs] of Object.entries(SG)){gs.sort((a,b)=>b.it.length-a.it.length);const b=gs[0];const ids=new Set(b.it.map(x=>+x[0]));const xt=[];
  for(const g of gs.slice(1))for(const x of g.it){if(!ids.has(+x[0])){ids.add(+x[0]);xt.push([+x[0],x[1]||'',false])}}
  SETS[sk]=xt.length?[b,{id:b.id,n:b.n,it:xt,fx:[]}]:[b]}
nw+=wr(D+'/list.json',JSON.stringify({v:2,n:Object.keys(LS).length,c:LS,sets:SETS}));
/* 예전 앱용 chars.json: 명단 앞 40명 (열어 둔 예전 화면이 새로 고칠 때까지 버티게) */
const OLD={};for(const k of KS.slice(0,40))if(ALL[k])OLD[k]=ALL[k];
nw+=wr(D+'/chars.json',JSON.stringify(OLD));
console.log('읽음',nf,'바뀐 파일',nw,'명단',Object.keys(LS).length);
