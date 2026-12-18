/* ===================== 💬 제보 (공개 준비, 사용자 2026-12-18 「1번부터 5번」 중 3번 「제보 버튼」) =====================
   보내기: 각 탭 맨 아래 단추 줄(fBtns) 「💬 틀린 곳·깨진 화면 알려 주기」 · 퀘스트·템 창 맨 아래 「💬 이 정보가 틀렸나요?」 → 보내기 창(ui.sheet='jb')
     textdb 대기열 8칸(wfh-rep, wfh-rep-1~7) 중 아무 칸에 JSON 한 줄 더하고 다시 읽어 들어갔는지 확인 (친구 칸 대기열과 같은 방식)
     막기(이 기기): 4~500자 · 1분에 1번 · 1시간 5번 · 하루 15번 · 같은 글 다시 X  — 모으는 쪽(tools/report-collect.mjs)에서도 자르고 거름
   모으기: GitHub 「제보 모으기」(.github/workflows/reports.yml)가 15분쯤마다 → data/reports/reports.json(최근 500) · ids.txt
   보기: 📮 제보함(ui.sheet='jbbox') — 앱 주인 기기에서만. 주소 끝에 ?inbox 를 붙여 한 번 열면 그 기기에 켜짐(끄기는 제보함 맨 아래).
     아직 모으기 전(대기열에 있는 것)도 「⏳ 모으는 중」으로 같이 보임 · 끝냄·숨김 표시는 그 기기에만
   시험용 칸(?qa)·미리보기: 공용 대기열에 쓰지 않음 — 이 기기 시험 기록(qa_wfh_replog)에만 남기고 제보함에 「🧪 시험」으로 보임
   ※ 이 파일은 app.js 뒤에 붙음. 첫 그리기(render)가 이 파일 위쪽 코드보다 먼저 돌아서 맨 위 값은 var·함수로만 둠 */
var JEBO_N=8,JEBO_MAX=500,JEBO_MIN=4;
var JEBO_K=[['info','📝','정보가 틀려요','어디가 어떻게 틀렸는지 적어 주세요\n예: 신성 사제 BiS에 드루이드 템이 섞여 있어요'],['ui','🧩','화면이 깨져요','어느 화면에서 어떻게 깨지는지 적어 주세요\n예: PC에서 마부 카드 글이 잘려요'],['bug','🐞','안 돼요','무엇을 눌렀을 때 안 되는지 적어 주세요\n예: 친구 칸 「올리기」를 눌러도 그대로예요'],['idea','💡','바라는 점','있으면 좋을 기능을 적어 주세요']];
var JEBO_ST=null,JEBO_IDS=null,JEBO_IDS_AT=0,JEBOB=null;
function jbKOf(k){return JEBO_K.find(x=>x[0]===k)||['etc','💬','기타','']}
function jbRid(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('')}
/* 이 기기에서 보낸 것 {u: 기기 번호(무작위), log:[{i,t,k,m,w,qa}]} — 이름·연락처 같은 것은 없음 */
function jbSt(){if(JEBO_ST)return JEBO_ST;let o=null;try{o=JSON.parse(localStorage.getItem(LSK('wfh_replog'))||'null')}catch(e){}
  if(!o||typeof o!=='object')o={};if(!Array.isArray(o.log))o.log=[];if(!/^[a-z0-9]{6,12}$/.test(o.u||''))o.u=jbRid(8);JEBO_ST=o;return o}
function jbSave(){const S=jbSt();try{localStorage.setItem(LSK('wfh_replog'),JSON.stringify({u:S.u,log:S.log.slice(-30)}))}catch(e){}}
function jbAdm(){try{return localStorage.getItem(LSK('wfh_repadm'))==='1'}catch(e){return false}}
/* 제보함 표시(주인 기기에만): d 끝냄 · h 숨김 · seen 마지막으로 본 시각 */
function jbMk(){let o=null;try{o=JSON.parse(localStorage.getItem(LSK('wfh_repmk'))||'null')}catch(e){}if(!o||typeof o!=='object')o={};o.d=o.d&&typeof o.d==='object'?o.d:{};o.h=o.h&&typeof o.h==='object'?o.h:{};o.seen=+o.seen||0;return o}
function jbMkSave(o){/* 오래된 표시는 지금 목록에 없는 것부터 정리 */const live=new Set(jbAll().map(x=>x.i));for(const f of ['d','h']){const K=Object.keys(o[f]);if(K.length>600)K.filter(i=>!live.has(i)).forEach(i=>delete o[f][i])}try{localStorage.setItem(LSK('wfh_repmk'),JSON.stringify(o))}catch(e){}}
function jbAgo(t){const d=Date.now()-t;if(!(t>0))return '';if(d<60e3)return '방금';if(d<3600e3)return Math.floor(d/60e3)+'분 전';if(d<864e5)return Math.floor(d/3600e3)+'시간 전';const D=new Date(t);return (D.getMonth()+1)+'/'+D.getDate()+' '+String(D.getHours()).padStart(2,'0')+':'+String(D.getMinutes()).padStart(2,'0')}
/* 지금 보던 곳: 탭 이름 + 고른 작은 칸(장비 · 친구 같은) */
function jbWhere(){const t=(TABS.find(x=>x[0]===ui.tab)||['','',''])[2];let s='';
  try{const o=document.querySelector('#app .pvtb .on,#app [data-a=gsub].on,#app [data-a=qmode].on,#app [data-a=dtab].on,#app [data-a=ahv].on,#app [data-a=pftab].on,#app [data-a=csec].on');if(o)s=o.textContent.replace(/\s+/g,' ').replace(/\s*\d+$/,'').trim().slice(0,20)}catch(e){}
  return (t+(s&&s!==t?' · '+s:'')).slice(0,60)}
/* 퀘스트·템 창에서 열면 그 퀘스트·템을 같이 */
function jbCtxOf(sh){let m=/^q:(\d+)/.exec(sh||'');if(m){const id=+m[1];let nm='';try{const f=questById(id);nm=f&&f.q?f.q.nm:'';if(!nm&&typeof QDB!=='undefined'&&QDB&&QDB.get(id))nm=QDB.get(id).n}catch(e){}return {x:'q:'+id,w:('퀘스트 · '+(nm||id)).slice(0,60)}}
  m=/^info:(\d+)/.exec(sh||'');if(m){let nm='';try{const it=IT.get(+m[1]);nm=it?it.nm:''}catch(e){}return {x:'i:'+m[1],w:('템 · '+(nm||m[1])).slice(0,60)}}return null}
/* 같이 보내는 것: 직업·특성·레벨, 폰/PC·화면 크기, 앱 날짜 (이름·서버는 안 보냄) */
function jbMeta(c){let cc='';try{if(c){const sp=specOf(c);cc=(sp?sp.name+' ':'')+CINFO[c.cls][0]+' '+c.lv}}catch(e){}
  const w=window.innerWidth,hh=window.innerHeight,ua=navigator.userAgent||'';const os=/iPhone|iPad|iPod/.test(ua)?'아이폰':/Android/.test(ua)?'안드로이드':/Windows/.test(ua)?'윈도우':/Mac OS/.test(ua)?'맥':'';
  let ap=false;try{ap=isApp()}catch(e){}const d=(w<1000?'폰':'PC')+(os?' '+os:'')+' '+w+'×'+hh+(ap?' 홈 화면 앱':'');
  return {c:cc.slice(0,40),d:d.slice(0,40),txt:[cc,d,'앱 '+BUILD].filter(Boolean).join(' · ')}}

/* ---------- 맨 아래 줄 · 창 맨 아래 링크 ---------- */
/* 맨 아래 단추 줄(새 소식 칸의 fBtns — 사이트 업데이트 위)에 같은 모양으로 붙음 */
function jbBtn(){return '<button class="fbtn" data-a="jbo"><span class="fbi">💬</span><b>틀린 곳·깨진 화면 알려 주기</b></button>'}
function jbBoxBtn(){if(!jbAdm())return '';const n=jbNewN();return '<button class="fbtn jbboxb" data-a="jbbox"><span class="fbi">📮</span><b>제보함</b>'+(n?'<i class="nwdot">'+n+'</i>':'')+'</button>'}
function jbTail(c,sh){if(!sh||!/^(q|info):\d+/.test(sh))return '';return '<button class="jbtl" data-a="jbo" data-k="'+esc(sh)+'">💬 이 정보가 틀렸나요? 알려 주기</button>'}
function jbBadge(){document.querySelectorAll('.jbboxb').forEach(b=>{b.outerHTML=jbBoxBtn()})}

/* ---------- 보내기 창 ---------- */
function jbOpen(k){const ctx=k?jbCtxOf(k):{w:jbWhere(),x:''};const R=ui.jb;
  if(R&&!R.sent)R.ctx=ctx;else ui.jb={k:'info',m:'',ctx,att:true};ui.jb.prev=k||null;ui.jb.err='';ui.sheet='jb';rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0}
function jbSheet(c){const R=ui.jb||(ui.jb={k:'info',m:'',ctx:{w:jbWhere(),x:''},att:true});const S=jbSt();
  let h='<div class="sh"><h2>💬 틀린 곳 알려 주기</h2><button class="x" data-a="close">✕</button></div><div class="jbw">';
  if(R.sent){h+='<div class="jbok"><div class="big">'+(R.sent.qa?'🧪':'✅')+'</div><b>'+(R.sent.qa?'시험용 칸이라 실제로 보내지 않았어요':'보냈어요, 고마워요!')+'</b>'
      +'<p>'+(R.sent.qa?'이 기기 시험 기록에만 남겼어요':'앱 주인이 보고 고쳐요 · 보통 30분 안에 제보함에 모여요')+'</p>'
      +'<div class="jbokb"><button class="btn ghost" data-a="jbmore">하나 더 보내기</button><button class="btn" data-a="'+(R.prev?'jbback':'close')+'">'+(R.prev?'‹ 보던 창으로':'닫기')+'</button></div></div>'}
  else{
    h+='<div class="jbk" role="group" aria-label="무엇인가요">'+JEBO_K.map(k=>'<button class="jbkb'+(R.k===k[0]?' on':'')+'" data-a="jbk" data-k="'+k[0]+'" aria-pressed="'+(R.k===k[0])+'"><span>'+k[1]+'</span>'+k[2]+'</button>').join('')+'</div>';
    if(R.ctx&&R.ctx.w)h+='<div class="jbwh"><span class="i">📍</span><span class="t"><small>보던 곳</small><b>'+esc(R.ctx.w)+'</b></span><button class="lnk" data-a="jbwx">빼기</button></div>';
    const K=jbKOf(R.k);
    h+='<textarea class="inp jbta" data-c="jbm" maxlength="'+JEBO_MAX+'" rows="5" placeholder="'+esc(K[3])+'" aria-label="제보 내용">'+esc(R.m||'')+'</textarea>'
      +'<div class="jbcnt"><span id="jbcn"'+((R.m||'').length>JEBO_MAX-40?' class="hi"':'')+'>'+(R.m||'').length+'/'+JEBO_MAX+'</span></div>';
    const M=jbMeta(c);
    h+='<label class="jbat"><input type="checkbox" data-c="jbat"'+(R.att!==false?' checked':'')+'><span><b>같이 보내기</b><small>'+esc(M.txt)+'</small></span></label>'
      +'<p class="jbnote">🔓 보낸 글은 누구나 볼 수 있는 곳에 모여요 · 이름·연락처는 적지 말아 주세요</p>'
      +'<button class="btn full jbgo" data-a="jbsend"'+(R.busy?' disabled':'')+'>'+(R.busy?'보내는 중…':'📨 보내기')+'</button>'+(R.err?'<p class="jberr">'+esc(R.err)+'</p>':'');
    if(R.prev)h+='<button class="lnk jbbk" data-a="jbback">‹ 보던 창으로</button>'}
  /* 내가 보낸 것 (최근 5) — 모은 파일(ids.txt)에 들어가면 「닿았어요」 */
  const mine=S.log.filter(x=>!x.qa===!SBX).slice(-5).reverse();
  if(mine.length){jbIdsFetch();h+='<div class="jbmy"><div class="jbmyh">내가 보낸 제보</div>'+mine.map(x=>{const got=JEBO_IDS&&JEBO_IDS.has(x.i);const K=jbKOf(x.k);
      return '<div class="jbmi"><i aria-hidden="true">'+K[1]+'</i><span class="m">'+esc(x.m)+'</span><em class="'+(x.qa?'qa':got?'ok':'')+'">'+(x.qa?'🧪 시험':got?'✅ 닿았어요':'⏳ 보냄')+'</em><small>'+jbAgo(x.t)+'</small></div>'}).join('')+'</div>'}
  if(jbAdm())h+='<button class="btn ghost full jbbx" data-a="jbbox">📮 제보함 열기'+(jbNewN()?' · 새 제보 '+jbNewN():'')+'</button>';
  return h+'</div>'}
function jbLimit(m){const L=jbSt().log.filter(x=>!x.qa===!SBX);const now=Date.now();const last=L[L.length-1];
  if(last&&now-last.t<60e3)return '조금 전에 보냈어요 · 1분 뒤에 다시 보내 주세요';
  if(L.filter(x=>now-x.t<3600e3).length>=5)return '한 시간에 5번까지 보낼 수 있어요 · 조금 뒤에 다시 보내 주세요';
  if(L.filter(x=>now-x.t<864e5).length>=15)return '오늘은 많이 보냈어요 · 내일 다시 보내 주세요';
  const nk=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase().slice(0,80);if(L.some(x=>now-x.t<7*864e5&&nk(x.m)===nk(m)))return '같은 내용을 이미 보냈어요';return ''}
/* 대기열 칸 하나에 한 줄 더하기 — 읽기 실패(404 말고)면 쓰지 않음(남의 줄을 지우지 않게) · 쓰고 다시 읽어 확인, 없으면 쉬었다 다시(4번) */
async function jbPut(line){const i=Math.floor(Math.random()*JEBO_N);const K=TD+(i?'wfh-rep-'+i:'wfh-rep');const nap=ms=>new Promise(z=>setTimeout(z,ms));const has=t=>String(t||'').split('\n').some(x=>x.trim()===line);
  for(let j=0;j<4;j++){try{const r=await fetch(K,{cache:'no-store'});if(!r.ok&&r.status!==404)throw new Error(r.status);const t=r.ok?(await r.text()):'';
      if(!has(t)){const L=t.split('\n').map(x=>x.trim()).filter(Boolean);L.push(line);const w=await fetch(K,{method:'POST',headers:{'Content-Type':'text/plain'},body:L.slice(-150).join('\n')});if(!w.ok)throw new Error(w.status)}
      await nap(1000+Math.random()*800);const r2=await fetch(K,{cache:'no-store'});if(r2.ok&&has(await r2.text()))return true}catch(e){}
    await nap(600+Math.random()*1200*(j+1))}
  return false}
async function jbSend(c){const R=ui.jb;if(!R||R.busy||R.sent)return;const m=String(R.m||'').replace(/\r/g,'').replace(/\n{3,}/g,'\n\n').trim();
  if(m.length<JEBO_MIN){toast('조금만 더 자세히 적어 주세요');const t=document.querySelector('[data-c=jbm]');if(t)t.focus();return}
  const lim=jbLimit(m);if(lim){toast(lim);return}
  if(!SBX&&navigator.onLine===false){R.err='인터넷에 연결되어 있지 않아요 · 연결된 뒤 다시 눌러 주세요';rerender(true);return}
  const o={i:jbRid(10),u:jbSt().u,t:Date.now(),k:R.k,w:R.ctx?R.ctx.w:'',x:R.ctx?R.ctx.x:'',m:m.slice(0,JEBO_MAX),v:String(BUILD).slice(0,20)};
  if(R.att!==false){const M=jbMeta(c);o.c=M.c;o.d=M.d}
  R.busy=1;R.err='';rerender(true);
  const ok=SBX?true:await jbPut(JSON.stringify(o));R.busy=0;
  if(!ok){R.err='보내지 못했어요 · 인터넷을 확인하고 잠시 뒤 다시 눌러 주세요 (쓴 글은 그대로 있어요)';if(ui.sheet==='jb')rerender(true);return}
  const S=jbSt();S.log.push({i:o.i,t:o.t,k:o.k,m:o.m.slice(0,80),w:o.w,qa:SBX?1:0});jbSave();
  R.sent={i:o.i,qa:SBX};R.m='';if(SBX)JEBOB=null;if(ui.sheet==='jb')rerender(true)}
function jbIdsFetch(force){if(SBX||(!force&&Date.now()-JEBO_IDS_AT<90e3))return;JEBO_IDS_AT=Date.now();
  fetch('data/reports/ids.txt?t='+Math.floor(Date.now()/60e3),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{const had=JEBO_IDS?JEBO_IDS.size:-1;JEBO_IDS=new Set(String(t||'').split('\n').map(s=>s.trim()).filter(Boolean));if(JEBO_IDS.size!==had&&ui.sheet==='jb'&&!document.querySelector('[data-c=jbm]:focus'))rerender(true)}).catch(()=>{})}

/* ---------- 📮 제보함 (주인 기기) ---------- */
function jbParse(l){l=String(l||'').trim();if(!l||l.length>3000||l[0]!=='{')return null;let o;try{o=JSON.parse(l)}catch(e){return null}
  if(!o||typeof o!=='object'||typeof o.i!=='string'||typeof o.m!=='string')return null;const s=(v,n)=>typeof v==='string'?v.slice(0,n):'';
  return {i:s(o.i,20),t:+o.t||0,k:s(o.k,8),w:s(o.w,60),x:s(o.x,20),m:s(o.m,600),v:s(o.v,20),d:s(o.d,40),c:s(o.c,40),pend:1}}
function jbAll(){if(!JEBOB)return [];const have=new Set((JEBOB.r||[]).map(x=>x.i));return (JEBOB.r||[]).concat((JEBOB.pend||[]).filter(x=>!have.has(x.i)))}
function jbNewN(){if(!JEBOB)return 0;const M=jbMk();return jbAll().filter(x=>x.t>M.seen&&!M.h[x.i]&&!M.d[x.i]).length}
async function jbBoxLoad(force){if(JEBOB&&JEBOB.busy)return;if(!force&&JEBOB&&Date.now()-JEBOB.t0<60e3)return;const B=JEBOB=JEBOB||{r:[],pend:[]};B.busy=1;B.t0=Date.now();
  const P=[fetch('data/reports/reports.json?t='+Math.floor(Date.now()/20e3),{cache:'no-store'}).then(async r=>{if(r.ok){const j=await r.json();B.r=Array.isArray(j.r)?j.r.filter(x=>x&&typeof x.i==='string'):[];B.at=j.at||'';B.err=''}else if(r.status===404){B.r=[];B.err=''}else B.err='모은 제보 파일을 못 받았어요 ('+r.status+')'}).catch(()=>{B.err='모은 제보 파일을 못 받았어요 · 인터넷을 확인해 주세요'})];
  /* 아직 모으기 전(대기열) — 시험용 칸은 이 기기 시험 기록 */
  if(SBX)B.pend=jbSt().log.filter(x=>x.qa).map(x=>({i:x.i,t:x.t,k:x.k,m:x.m,w:x.w,pend:1,qa:1}));
  else{const got=[];for(let i=0;i<JEBO_N;i++)P.push(fetch(TD+(i?'wfh-rep-'+i:'wfh-rep'),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{for(const l of String(t).split('\n').slice(-300)){const o=jbParse(l);if(o)got.push(o)}}).catch(()=>{}));
    await Promise.all(P);const seen=new Set();B.pend=got.filter(o=>!seen.has(o.i)&&seen.add(o.i));B.busy=0;return}
  await Promise.all(P);B.busy=0}
function jbOpenBox(){const M=jbMk();ui.jbSeen0=M.seen;ui.sheet='jbbox';rerender(true);const sh=document.querySelector('.sheet');if(sh)sh.scrollTop=0;
  jbBoxLoad(true).then(()=>{const M2=jbMk();const A=jbAll();if(ui.sheet==='jbbox'){M2.seen=Math.max(M2.seen,...A.map(x=>+x.t||0),0);jbMkSave(M2)}if(ui.sheet==='jbbox')rerender(true);jbBadge()})}
function jbCard(x,M){const K=jbKOf(x.k);const done=!!M.d[x.i],hid=!!M.h[x.i];const nw=!done&&!hid&&x.t>(ui.jbSeen0||0);
  const meta=[x.c?'🧙 '+esc(x.c):'',x.d?(/^PC/.test(x.d)?'🖥 ':'📱 ')+esc(x.d):'',x.v?'🕒 앱 '+esc(x.v):'',x.n>1?'👥 같은 제보 '+x.n+'번':'',x.qa?'🧪 시험':x.pend?'⏳ 모으는 중':''].filter(Boolean);
  const qm=/^q:(\d+)$/.exec(x.x||''),im=/^i:(\d+)$/.exec(x.x||'');
  return '<div class="jbc k-'+esc(x.k||'etc')+(nw?' new':'')+(done?' done':'')+'"><div class="jbch"><span class="jbi" aria-hidden="true">'+K[1]+'</span><b>'+esc(K[2])+'</b>'+(nw?'<i class="nw">새</i>':'')+'<time>'+jbAgo(+x.t)+'</time></div>'
    +(x.w?'<div class="jbcw">📍 '+esc(x.w)+'</div>':'')
    +'<p class="jbcm">'+esc(x.m)+'</p>'
    +(meta.length?'<div class="jbcx">'+meta.map(s=>'<span>'+s+'</span>').join('')+'</div>':'')
    +'<div class="jbcb">'+(qm?'<button class="btn sm ghost" data-a="qopen" data-k="'+qm[1]+'">📜 퀘스트 보기</button>':im?'<button class="btn sm ghost" data-a="info" data-k="'+im[1]+'">🛡 템 보기</button>':'')
    +'<button class="btn sm '+(done?'':'ghost')+'" data-a="jbdone" data-k="'+esc(x.i)+'">'+(done?'↩ 다시 열기':'✓ 끝냄')+'</button><button class="btn sm ghost" data-a="jbcp" data-k="'+esc(x.i)+'">📋 복사</button><button class="btn sm ghost" data-a="jbhide" data-k="'+esc(x.i)+'">'+(hid?'👁 보이기':'🙈 숨기기')+'</button></div></div>'}
function jbBoxSheet(c){if(!jbAdm())return '<div class="sh"><h2>📮 제보함</h2><button class="x" data-a="close">✕</button></div><p class="note">이 기기에서는 제보함이 꺼져 있어요.</p>';
  if(!JEBOB)jbBoxLoad().then(()=>{if(ui.sheet==='jbbox')rerender(true)});
  const M=jbMk();const A=jbAll().slice().sort((a,b)=>(+b.t||0)-(+a.t||0));const f=ui.jbf||'all';
  const live=A.filter(x=>!M.h[x.i]&&!M.d[x.i]),done=A.filter(x=>M.d[x.i]&&!M.h[x.i]),hid=A.filter(x=>M.h[x.i]);const nn=live.filter(x=>x.t>(ui.jbSeen0||0)).length;
  let h='<div class="sh"><h2>📮 제보함</h2><button class="x" data-a="close">✕</button></div><div class="jbbox">';
  h+='<div class="jbsum"><div class="'+(nn?'hot':'')+'"><b>'+nn+'</b><small>새 제보</small></div><div><b>'+live.length+'</b><small>남은 것</small></div><div><b>'+done.length+'</b><small>끝낸 것</small></div></div>';
  const cnt=k=>live.filter(x=>(x.k||'etc')===k).length;
  h+='<div class="chips wr jbf">'+[['all','전체 '+live.length]].concat(JEBO_K.map(k=>[k[0],k[1]+' '+cnt(k[0])])).concat([['done','✓ 끝낸 것 '+done.length]]).concat(hid.length?[['hid','🙈 숨긴 것 '+hid.length]]:[]).map(x=>'<button class="chip'+(f===x[0]?' on':'')+'" data-a="jbf" data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'<button class="chip jbre" data-a="jbre" aria-label="새로 받기">↻</button></div>';
  const L=f==='done'?done:f==='hid'?hid:f==='all'?live:live.filter(x=>(x.k||'etc')===f);
  const B=JEBOB||{};
  h+='<p class="jbat2">'+(B.busy&&!B.at?'불러오는 중…':(B.err?'⚠️ '+esc(B.err)+' · ':'')+'깃허브가 15분쯤마다 모아요'+(B.at?' · 마지막으로 새 제보를 모은 때 '+jbAgo(Date.parse(B.at)):'')+((B.pend||[]).length?' · 모으는 중 '+B.pend.length+'개':''))+'</p>';
  h+=L.length?'<div class="jbcl">'+L.slice(0,ui.jbn||60).map(x=>jbCard(x,M)).join('')+'</div>'+(L.length>(ui.jbn||60)?'<button class="btn ghost full" data-a="jbmorebox">더 보기 ('+(L.length-(ui.jbn||60))+'개 남음)</button>':'')
    :'<div class="jbempty"><div class="big">'+(f==='all'&&!A.length?'📭':'✨')+'</div><b>'+(f==='all'&&!A.length?'아직 들어온 제보가 없어요':f==='all'?'남은 제보가 없어요':'여기는 비어 있어요')+'</b></div>';
  h+='<div class="jbbf"><a href="https://github.com/Misfits980/WOWF-helper-/blob/main/data/reports/reports.json" target="_blank" rel="noopener">깃허브에서 원본 보기 ↗</a><button class="lnk" data-a="jbadm0">이 기기에서 제보함 끄기</button></div>';
  return h+'<p class="note jbbn">✓ 끝냄·숨기기 표시는 이 기기에만 남아요</p></div>'}
function jbFind(i){return jbAll().find(x=>x.i===i)}

/* ---------- 누름 · 글쓰기 ---------- */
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
/* 주소에 ?inbox(또는 #inbox) → 이 기기에 제보함 켜고 바로 열기 · 켜진 기기는 켤 때 새 제보 수를 받아 맨 아래 단추에 표시 */
(function(){try{const q=location.search,hs=location.hash==='#inbox';
  if(/[?&]inbox(=|&|$)/.test(q)||hs){localStorage.setItem(LSK('wfh_repadm'),'1');try{history.replaceState(null,'',location.pathname+q.replace(/([?&])inbox(=[^&#]*)?&?/,'$1').replace(/[?&]$/,'')+(hs?'':location.hash))}catch(e){}
    if(me()&&!ui.onb){jbOpenBox();return}}
  if(jbAdm())setTimeout(()=>jbBoxLoad().then(()=>{jbBadge();const n=jbNewN();if(n&&ui.sheet!=='jbbox')toast('📮 새 제보 '+n+'개 · 맨 아래 제보함에서 봐요')}),2500)}catch(e){}})();
