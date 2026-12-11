// 블리자드 공개 전투정보실 페이지(키 필요 없음)에서 명단 캐릭터의 레벨·장비를 읽어 data/armory/chars.json 에 저장
import fs from 'node:fs';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function grabAt(t,i){const st=i;let d=0,ins=false,esc=false;for(;i<t.length;i++){const c=t[i];if(ins){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')ins=false;continue}if(c==='"'){ins=true;continue}if(c==='['||c==='{')d++;else if(c===']'||c==='}'){d--;if(d===0){i++;break}}}return JSON.parse(t.slice(st,i))}
const lines=fs.readFileSync('data/armory/chars.txt','utf8').split('\n').map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
const prev=fs.existsSync('data/armory/chars.json')?JSON.parse(fs.readFileSync('data/armory/chars.json','utf8')):{};
const out={};const probe=[];
for(const l of lines){const [region,raw]=l.split('|').map(s=>s.trim());const slug=raw.toLowerCase();const key=region+'/'+slug;
  const url='https://worldofwarcraft.blizzard.com/ko-kr/forever/'+region+'/armory/character/'+encodeURIComponent(slug);
  try{const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 (WOWF-helper armory sync; github.com/Misfits980/WOWF-helper-)','accept-language':'ko'}});
    if(!r.ok){out[key]=Object.assign({},prev[key]||{},{err:'페이지 없음 ('+r.status+')',checked:new Date().toISOString()});await sleep(1500);continue}
    const h=await r.text();const i=h.indexOf('characterProfileInitialState');const j=h.indexOf('{',i);const S=grabAt(h,j);
    const ch=S.character||{};
    if(probe.length<1){/* 페이지 모양 기록(전투정보실이 무엇을 주는지: 평판·경험치 칸이 있는지 보려고) */
      const sub=[...new Set([...h.matchAll(/armory\/character\/[^"'?#\s]+\/([a-z-]+)["'?#]/g)].map(m=>m[1]))];
      console.log('모양 S:',JSON.stringify(Object.keys(S)));console.log('모양 character:',JSON.stringify(Object.keys(ch)));
      for(const k of Object.keys(ch))if(!['gear','specs'].includes(k))console.log('  ',k,'=',JSON.stringify(ch[k]).slice(0,300));
      for(const k of Object.keys(S))if(k!=='character')console.log('  S.',k,'=',JSON.stringify(S[k]).slice(0,300));
      for(const sp of ['reputation']){try{const r2=await fetch(url+'/'+sp,{headers:{'user-agent':'Mozilla/5.0 (WOWF-helper armory sync; github.com/Misfits980/WOWF-helper-)','accept-language':'ko'}});const h2=r2.ok?await r2.text():'';
        if(h2.includes('characterProfileInitialState')){const R=grabAt(h2,h2.indexOf('{',h2.indexOf('characterProfileInitialState')));console.log('  평판 S:',JSON.stringify(Object.keys(R)));for(const k of Object.keys(R))console.log('   R.',k,'=',JSON.stringify(R[k]).slice(0,k==='character'?200:2500))}
        console.log('  /'+sp,r2.status,'·',[...new Set([...h2.matchAll(/([A-Za-z]+InitialState)/g)].map(m=>m[1]))].join(','),'· 평판 글자',(h2.match(/평판/g)||[]).length,'· standing',(h2.match(/standing/gi)||[]).length)}catch(e){console.log('  /'+sp,'오류',e.message)}await sleep(1000)}
      console.log('하위 페이지:',JSON.stringify(sub),'· reputation 글자',(h.match(/reputation/gi)||[]).length,'· experience 글자',(h.match(/experience/gi)||[]).length,'· 평판',(h.match(/평판/g)||[]).length);}
    if(probe.length<1)probe.push(JSON.stringify(Object.keys(S))+'\n'+JSON.stringify(ch).slice(0,3000)+'\n'+JSON.stringify(Object.values(ch.gear||S.gear||{})[0]||{}).slice(0,6000));
    const gear={};for(const [k,g] of Object.entries(ch.gear||S.gear||{})){if(!g||!g.id&&!(g.item&&g.item.id))continue;
      const stats=(g.stats||[]).map(s=>[s.type&&s.type.type,s.value]).filter(x=>x[0]);
      const spells=(g.spells||[]).map(s=>s.description||s.display_string||'').filter(Boolean);
      const icon=((g.media&&g.media.content&&g.media.content.assets)||[]).map(a=>a.value)[0]||'';
      gear[k]={id:g.id||g.item.id,slot:g.slot&&g.slot.type,nm:g.name,q:g.quality&&g.quality.type,icon,stats,spells,cls:g.item_class&&g.item_class.id,sub:g.item_subclass&&g.item_subclass.id,inv:g.inventory_type&&g.inventory_type.type,req:g.requirements&&g.requirements.level&&g.requirements.level.value,ilvl:g.level&&g.level.value,dps:g.weapon&&g.weapon.dps&&g.weapon.dps.value}}
    out[key]={key,region,slug,name:ch.name||raw,level:ch.level?+ch.level:null,race:(ch.race&&(ch.race.slug||ch.race.name))||'',raceName:ch.race&&ch.race.name,cls:(ch.class&&(ch.class.slug||ch.class.name))||(ch.characterClass&&ch.characterClass.slug)||'',clsName:(ch.class&&ch.class.name)||'',spec:(ch.spec&&(ch.spec.slug||ch.spec.name))||'',gear,tal:(ch.specs||S.specs||[]).map(t=>({id:t.id,name:t.name,pts:t.spentPoints||0,t:(t.talents||[]).map(x=>[x.name,x.rank||0,((x.icon&&x.icon.url||'').match(/(\d+)\.jpg/)||[])[1]||''])})),checked:new Date().toISOString()};
    console.log(key,'lv',out[key].level,'gear',Object.keys(gear).length);
  }catch(e){out[key]=Object.assign({},prev[key]||{},{err:String(e).slice(0,120),checked:new Date().toISOString()});console.log(key,'ERR',e)}
  await sleep(1500)}
fs.writeFileSync('data/armory/chars.json',JSON.stringify(out));

