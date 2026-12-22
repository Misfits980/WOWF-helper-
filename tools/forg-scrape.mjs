// forg.gg 공개 페이지에서 와우 포에버 장비·던전·던전 퀘스트 자료를 모아 data/forg/ 에 저장
import fs from 'node:fs';
import {dqKeep,readOld} from './keep-old.mjs';
const BASE='https://forg.gg';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(u){for(let k=0;k<3;k++){try{const r=await fetch(BASE+u,{headers:{'user-agent':'WOWF-helper data sync (github.com/Misfits980/WOWF-helper-)','accept-language':'ko'}});if(r.ok){await sleep(700);return await r.text()}}catch(e){}await sleep(2000)}throw new Error('fetch fail '+u)}
function rscText(h){let t='';for(const m of h.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)){try{t+=JSON.parse(m[1])}catch(e){}}return t}
function grabAt(t,i){const st=i;let d=0,ins=false,esc=false;for(;i<t.length;i++){const c=t[i];if(ins){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')ins=false;continue}if(c==='"'){ins=true;continue}if(c==='['||c==='{')d++;else if(c===']'||c==='}'){d--;if(d===0){i++;break}}}return JSON.parse(t.slice(st,i))}
function grabVal(t,key){const re=new RegExp('"'+key+'":(?=[\\[{])','g');const m=re.exec(t);return m?grabAt(t,m.index+m[0].length):null}
function refMap(t){const M={};for(const l of t.split('\n')){const m=l.match(/^([0-9a-f]+):([\[{"].*)$/);if(m){try{M[m[1]]=JSON.parse(m[2])}catch(e){}}}return M}
function res(v,M,d=0){if(d>6)return v;if(typeof v==='string'&&/^\$[0-9a-f]+$/.test(v)){const r=M[v.slice(1)];return r===undefined?v:res(r,M,d+1)}if(Array.isArray(v))return v.map(x=>res(x,M,d+1));if(v&&typeof v==='object'){const o={};for(const k in v)o[k]=res(v[k],M,d+1);return o}return v}
const clean=s=>String(s??'').replace(/[|\n\r]/g,' ').trim();

// 1) 던전 목록 (적정·권장 레벨) — HTML 텍스트에서 읽기
const listHtml=await get('/forever/dungeons');
const listTxt=listHtml.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,'\n').replace(/&amp;/g,'&').split('\n').map(s=>s.trim()).filter(Boolean);
const slugs=[...new Set([...listHtml.matchAll(/href="\/forever\/dungeons\/([a-z0-9-]+)"/g)].map(m=>m[1]))];
const DGL=[];
{ // 텍스트 흐름: 적정 레벨 / N / 권장 a–b / 이름 / [신규] [HOT] [약어] / 영어 / 위치·입구 / 장소 / 보스 n · 드랍 n · 퀘스트 n
  let i=0;
  while(i<listTxt.length){
    if(listTxt[i]==='적정 레벨'&&/^\d+$/.test(listTxt[i+1]||'')){
      const fit=listTxt[i+1];const rg=(listTxt[i+2]||'').replace('권장 ','');const ko=listTxt[i+3];
      let j=i+4;while(j<listTxt.length&&listTxt[j]!=='위치·입구')j++;
      const mid=listTxt.slice(i+4,j).filter(x=>!['신규','HOT'].includes(x));const en=mid.filter(x=>/[a-z]/.test(x)).pop()||'';
      const loc=listTxt[j+1]||'';const cnt=((listTxt.slice(j,j+4).join(' ').match(/보스 (\d+) · 드랍 (\d+) · 퀘스트 (\d+)/))||[]).slice(1).join(',');
      DGL.push([null,ko,en,loc,fit,rg,cnt]);i=j+1;continue}
    i++}
}
// 이름 → 슬러그 매칭 (목록 순서대로)
const nameToSlug={};
for(const s of slugs){const m=listHtml.match(new RegExp('href="/forever/dungeons/'+s+'"[^>]*>([^<]+)<'));if(m)nameToSlug[m[1].trim()]=s}
DGL.forEach(r=>r[0]=nameToSlug[r[1]]||'');
const dgl=DGL.filter(r=>r[0]);

// 2) 던전별 보스 순서와 퀘스트
const DQ=[];
for(const r of dgl){const s=r[0];const t=rscText(await get('/forever/dungeons/'+s));const M=refMap(t);
  const bi=t.indexOf('"bosses":[{"slug"');const bos=bi>0?grabAt(t,bi+9):[];
  DQ.push('B|'+s+'|'+bos.map(b=>clean(b.slug)+'='+clean(b.name)).join(';'));
  const seen={};
  for(const m of t.matchAll(/\{"id":\d+,"side":"/g)){let q;try{q=grabAt(t,m.index)}catch(e){continue}if(seen[q.id])continue;seen[q.id]=1;q=res(q,M);
    const rw=[];(function walk(x){if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(typeof x.id==='number'&&(x.quality||x.name))rw.push(x.id);else Object.values(x).forEach(walk)}})(q.rewards);
    const bn=[];(function walk(x){if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'&&x.number)bn.push(x.number+' '+clean(x.name))})(q.bosses);
    const before=Array.isArray(q.before)?q.before.length:(q.before?1:0);
    DQ.push(['Q',s,q.id,q.side,q.level,q.minLevel,clean(q.name),clean(q.objective),clean(q.start),before,[...new Set(rw)].join(','),bn.join(';'),q.choose?1:'',clean(q.kind)].join('|'))}
}

// 3) 9직업 장비 후보 (1~60)
// forg.gg 페이지 모양이 바뀌어 장비 목록을 못 찾으면: 여기서 멈추지 않고 예전 장비 자료를 그대로 두고, 바뀐 모양을 기록에 남긴다
function gearItems(t){
  const M=refMap(t);
  const tries=[];
  for(const m of t.matchAll(/"items":(?=[\[{"])/g))tries.push(m.index+m[0].length);
  for(const st of tries){let v;try{v=t[st]==='"'?JSON.parse(t.slice(st,t.indexOf('"',st+1)+1)):grabAt(t,st)}catch(e){continue}
    v=res(v,M);if(Array.isArray(v)&&v.length&&v[0]&&typeof v[0]==='object'&&typeof v[0].id==='number'&&('reqLevel' in v[0]||'slot' in v[0]))return v}
  // 2026-12 새 모양: "itemRows":[[번호,요구레벨,종류,세부종류,부위,{능력치},템레벨,페이즈,[얻는 곳 종류],[출처 번호],[이름,등급,아이콘],{그 밖}],...]
  for(const m of t.matchAll(/"itemRows":(?=[\["])/g)){const st=m.index+m[0].length;let v;try{v=t[st]==='"'?JSON.parse(t.slice(st,t.indexOf('"',st+1)+1)):grabAt(t,st)}catch(e){continue}
    v=res(v,M);if(!Array.isArray(v)||!v.length)continue;const out=v.map(rowItem).filter(Boolean);if(out.length>=v.length*0.9)return out}
  return null}
const ROWK=['id','reqLevel','itemClass','itemSubclass','slot','stats','itemLevel','phase','sourceKinds','sourceRefs'];
function rowItem(r){
  if(!Array.isArray(r)||typeof r[0]!=='number'||typeof r[4]!=='string')return null;
  const o={};ROWK.forEach((k,i)=>o[k]=r[i]);
  const ex=r[11]&&typeof r[11]==='object'&&!Array.isArray(r[11])?r[11]:{};const v=Array.isArray(r[10])?r[10]:[];
  for(const k in ex)if(k!=='view'&&!(k in o))o[k]=ex[k];
  o.view={...(ex.view||{}),name:v[0],quality:v[1],icon:v[2]};
  return o}
const exKeys={};
function gearDiag(c,html,t){
  const keys={};for(const m of t.matchAll(/"([A-Za-z_]\w*)":\[\{"([A-Za-z_]\w*)"/g)){const k=m[1]+'>'+m[2];keys[k]=(keys[k]||0)+1}
  const api=[...new Set([...html.matchAll(/["'`](\/api\/[^"'`\s]{0,80})["'`]/g)].map(m=>m[1]))].slice(0,12);
  console.log('⚠️ 장비 페이지 모양이 바뀜:',c,'html',html.length,'rsc',t.length,'push',(html.match(/__next_f\.push/g)||[]).length,'items',(t.match(/"items":/g)||[]).length,'reqLevel',(t.match(/"reqLevel":/g)||[]).length);
  console.log('  배열 열쇠:',JSON.stringify(Object.entries(keys).sort((a,b)=>b[1]-a[1]).slice(0,30)));
  console.log('  api 주소:',JSON.stringify(api));
  for(const k of ['"items":','"reqLevel":','"sourceTable":','"picks":']){const i=t.indexOf(k);if(i>=0)console.log('  ',k,i,JSON.stringify(t.slice(Math.max(0,i-120),i+200)))}
  // 배열의 배열(줄마다 칸 순서로 적는 새 모양) 찾기
  for(const m of t.matchAll(/"([A-Za-z_]\w*)":\[\[/g)){let v;try{v=grabAt(t,m.index+m[0].length-2)}catch(e){continue}
    if(!Array.isArray(v)||v.length<20)continue;
    console.log('  표',m[1],'줄',v.length,'앞',JSON.stringify(t.slice(Math.max(0,m.index-500),m.index)));
    for(const r of [v[0],v[1],v.find(x=>JSON.stringify(x).length>400)||v[2]])console.log('    줄',JSON.stringify(r).slice(0,900))}
  for(const m of t.matchAll(/"([A-Za-z_]\w*)":\["[A-Za-z_]\w*"(?:,"[A-Za-z_]\w*"){3,40}\]/g))console.log('  이름 목록',m[0].slice(0,400))
  const st=t.indexOf('"sourceTable":');if(st>=0){try{const v=grabAt(t,st+14);console.log('  sourceTable 줄',v.length,JSON.stringify(v.slice(0,3)),'kind 값',JSON.stringify([...new Set(v.map(x=>x.kind))]))}catch(e){}}
  for(const k of ['kinds','sourceKinds','kindNames','cols','columns','fields','schema','itemCols','keys']){const v=grabVal(t,k);if(v)console.log('  ',k,JSON.stringify(v).slice(0,500))}
}
const CL=['warrior','paladin','hunter','rogue','priest','shaman','mage','warlock','druid'];
const U={},PK=[];let gearOk=true;
for(let ci=0;ci<CL.length&&gearOk;ci++){const c=CL[ci];const html=await get('/forever/gear/'+c);const t=rscText(html);
  const items=gearItems(t);if(!items){gearDiag(c,html,t);gearOk=false;break}
  console.log('장비',c,items.length);for(const it of items)for(const k in it)exKeys[k]=(exKeys[k]||0)+1;
  const M=refMap(t);const stab=res(grabVal(t,'sourceTable')||[],M);const picks=res(grabVal(t,'picks')||[],M);
  picks.forEach(p=>PK.push([c,(p.specIds||[]).join(','),p.slot,p.itemId,p.fromLevel,p.toLevel,clean(p.reason)].join('|')));
  for(const it of items){const u=U[it.id]||(U[it.id]={it,cl:0,refs:new Set()});u.cl|=1<<ci;
    for(const r of it.sourceRefs||[]){const x=stab[r];if(x)u.refs.add(x.kind+'~'+clean(x.label)+'~'+String(x.href||'').replace('https://www.wowhead.com/forever/','wh:').replace('/forever/dungeons/','dg:'))}}
}
const SL={},S=[];const sIdx=l=>{if(!(l in SL)){SL[l]=S.length;S.push(l)}return SL[l]};
const SC={Head:'he',Neck:'ne',Shoulder:'sh',Back:'ba',Chest:'ch',Wrist:'wr',Hands:'ha',Waist:'wa',Legs:'le',Feet:'fe',Finger:'fi',Trinket:'tr','Main Hand':'mh','One-Hand':'1h','Two-Hand':'2h','Off Hand':'oh','Held In Off-hand':'ho',Ranged:'ra'};
const IT=Object.values(U).filter(u=>u.it.faction!=='horde'&&!u.it.pvp).sort((a,b)=>a.it.reqLevel-b.it.reqLevel||a.it.id-b.it.id).map(u=>{const it=u.it;const ph=typeof it.phase==='object'?(it.phase?.raid||'x'):it.phase;
  return [it.id,(it.reqLevel??'')+(it.reqEstimated?'?':''),SC[it.slot]||it.slot,(it.itemClass==null?'':it.itemClass+'.'+it.itemSubclass),(it.view?.quality||'')[0]||'',
    Object.entries(it.stats||{}).filter(([k])=>k!=='armor'||it.itemSubclass===6).map(([k,v])=>k+v).join(' '),it.effect?1:'',[...u.refs].map(sIdx).join(';'),u.cl,ph==='preraid'?'':(ph||''),
    (it.allowedClasses||[]).join(','),it.requiresProfession?clean(JSON.stringify(it.requiresProfession).replace(/["{}]/g,'')):'',clean(it.view?.name),it.view?.icon||''].join('|')});

fs.mkdirSync('data/forg',{recursive:true});
fs.writeFileSync('data/forg/dungeons.txt',dgl.map(r=>r.join('|')).join('\n')+'\n');
{const k=dqKeep(DQ.join('\n')+'\n',readOld('data/forg/dungeon-quests.txt'));if(k.n)console.log('던전 퀘스트 빈 칸을 전 값으로 지킴',k.n);fs.writeFileSync('data/forg/dungeon-quests.txt',k.txt)}
// 예전 자료와 견주기 (칸마다 몇 개가 바뀌었는지 → 페이지 모양이 또 바뀌면 바로 보이게)
if(gearOk&&fs.existsSync('data/forg/items.txt')){
  console.log('장비 칸 이름별 수',JSON.stringify(exKeys));
  const O={};for(const l of fs.readFileSync('data/forg/items.txt','utf8').split('\n'))if(l)O[l.split('|')[0]]=l.split('|');
  const N={};for(const l of IT)N[l.split('|')[0]]=l.split('|');
  const ch=new Array(14).fill(0);let same=0,both=0;for(const id in N)if(O[id]){both++;let d=0;N[id].forEach((x,i)=>{if(i!==7&&x!==O[id][i]){ch[i]++;d=1}});if(!d)same++}
  console.log('견주기: 예전',Object.keys(O).length,'새',Object.keys(N).length,'겹침',both,'그대로',same,'칸별 바뀜',JSON.stringify(ch));
  let shown=0;for(const id in N)if(O[id]&&shown<6){const d=N[id].map((x,i)=>i!==7&&x!==O[id][i]?i+':'+O[id][i]+'→'+x:'').filter(Boolean);if(d.length){console.log('  예',id,d.join(' / ').slice(0,300));shown++}}
}
// 장비: 다 읽었고, 예전보다 크게 줄지 않았을 때만 바꾼다(반쯤 읽힌 자료로 덮어쓰지 않게)
const oldN=fs.existsSync('data/forg/items.txt')?fs.readFileSync('data/forg/items.txt','utf8').split('\n').filter(Boolean).length:0;
if(gearOk&&IT.length>=oldN*0.7){
  fs.writeFileSync('data/forg/items.txt',IT.join('\n')+'\n');
  fs.writeFileSync('data/forg/sources.txt',S.join('\n')+'\n');
  fs.writeFileSync('data/forg/picks.txt',PK.join('\n')+'\n');
  // 아이템 레벨·방어도(방어구 기본 방어도) — items.txt 능력치 칸엔 방패 말고 방어도를 안 넣어 따로 (build.py _exact_fix: 어림 방어도·레벨 대신 정확한 값)
  const LV=Object.values(U).filter(u=>u.it.faction!=='horde'&&!u.it.pvp&&(u.it.itemLevel||(u.it.stats||{}).armor)).sort((a,b)=>a.it.id-b.it.id).map(u=>[u.it.id,u.it.itemLevel||'',(u.it.stats||{}).armor||''].join('|'));
  fs.writeFileSync('data/forg/item-lvl.txt','# 번호|아이템 레벨|방어도 (forg.gg 장비 페이지)\n'+LV.join('\n')+'\n');
}else console.log('⚠️ 장비 자료는 예전 것을 그대로 둠 (읽은 템',IT.length,'/ 예전',oldN,')');
console.log('dungeons',dgl.length,'dq',DQ.length,'items',IT.length,'sources',S.length,'picks',PK.length,gearOk?'':'(장비 못 읽음)');
