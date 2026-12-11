// 블리자드 공개 전투정보실 페이지(키 필요 없음)에서 명단 캐릭터의 레벨·장비·특성·평판을 읽어 data/armory/chars.json 에 저장
// upd = 전투정보실이 그 캐릭터를 마지막으로 새로 적은 때(보통 게임에서 나간 때)
import fs from 'node:fs';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function grabAt(t,i){const st=i;let d=0,ins=false,esc=false;for(;i<t.length;i++){const c=t[i];if(ins){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')ins=false;continue}if(c==='"'){ins=true;continue}if(c==='['||c==='{')d++;else if(c===']'||c==='}'){d--;if(d===0){i++;break}}}return JSON.parse(t.slice(st,i))}
const lines=fs.readFileSync('data/armory/chars.txt','utf8').split('\n').map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
const prev=fs.existsSync('data/armory/chars.json')?JSON.parse(fs.readFileSync('data/armory/chars.json','utf8')):{};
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
for(const l of lines){const [region,raw]=l.split('|').map(s=>s.trim());const slug=raw.toLowerCase();const key=region+'/'+slug;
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
fs.writeFileSync('data/armory/chars.json',JSON.stringify(out));

