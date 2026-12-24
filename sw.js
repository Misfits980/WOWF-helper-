/* 와포 도우미 서비스 워커
   - 첫 화면(index.html): 인터넷 먼저 → 안 되면 저장해 둔 것 (업데이트가 바로 보이게)
   - app-data.js·data/…?v= : 주소에 버전이 붙어 있어서 한 번 받으면 저장본 사용 (다시 열 때 빠름)
   - 앱 그림·던전 지도 그림(data/dgmap): 저장본 먼저, 뒤에서 새로 받음
   - 아이템 아이콘(외부 그림)은 브라우저 기본 캐시에 맡김 */
const APP='wfh-app-v1';
/* 저장 칸을 못 열거나(시크릿 창 등) 폰 저장 공간이 꽉 차 저장이 안 돼도 받은 파일은 그대로 씀 (2026-12-24) — 예전엔 저장이 실패하면 앱이 아예 안 열렸고 「다시 열기」도 소용없었음 */
const box=()=>caches.open(APP).catch(()=>null);
const keep=async(c,k,res)=>{if(!c)return false;try{await c.put(k,res);return true}catch(_){return false}};
const same=async(res,u)=>{try{return (await res.clone().text()).endsWith('/*wfh:'+u.searchParams.get('v')+'*/')}catch(_){return false}};
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{/* 같은 주소(misfits980.github.io)의 다른 앱이 저장해 둔 것은 건드리지 않음 */for(const k of await caches.keys())if(k!==APP&&k.startsWith('wfh-'))await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){
    /* 새 화면 미리보기(preview/)는 건드리지 않음: 실제 앱 첫 화면 저장본이 미리보기로 바뀌지 않게 */
    if(u.pathname.includes('/preview/'))return;
    /* 앱 첫 화면(/·index.html)만 저장본으로 — 예전엔 다른 페이지(icons.html 등)를 열면 그 페이지가 앱 저장본을 덮어써 인터넷이 끊기면 앱이 안 나왔음 */
    const shell=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');if(r.mode==='navigate'&&!shell)return;
    if(shell){
      /* 인터넷 먼저. 단, 저장본이 있으면 4초까지만 기다림(2026-12-24) — 예전엔 인터넷이 느리면 저장본이 있어도 답이 올 때까지 하얀 화면. 늦게 온 새 화면은 저장해 두어 다음에 열 때 나옴 */
      e.respondWith((async()=>{const c=await box(),hit=c&&await c.match('./').catch(()=>null);
        const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(async res=>{if(res.ok)await keep(c,'./',res.clone());return res});e.waitUntil(net.catch(()=>{}));
        if(!hit)return net.catch(()=>Response.error());
        try{const res=await Promise.race([net,new Promise(z=>setTimeout(z,4000))]);/* 서버 오류 화면(503 등)보다 저장해 둔 앱 */return res&&res.ok?res:hit}catch(_){return hit}})());return}
    if(u.searchParams.has('v')&&!u.pathname.includes('/armory/')){
      e.respondWith((async()=>{const c=await box(),hit=c&&await c.match(r).catch(()=>null);if(hit)return hit;let res=await fetch(r);
        /* 앱 파일은 맨 끝에 「/*wfh:버전」 표시가 있음(app/build.py). 서버가 바뀌는 순간엔 새 주소로 옛 파일이 올 수 있음 → 다시 받아 보고, 그래도 다르면 저장하지 않음(예전엔 저장돼 다음 업데이트까지 앱이 깨져 있었음) */
        if(res.ok&&/\/app-(data|code|more|style)\.(js|css)$/.test(u.pathname)&&!await same(res,u)){try{const u2=new URL(r.url);u2.searchParams.set('r',Date.now());const r2=await fetch(u2.href,{cache:'no-store'});if(r2.ok&&await same(r2,u))res=r2;else return res}catch(_){return res}}
        if(res.ok&&await keep(c,r,res.clone())){/* 같은 파일의 예전 버전은 새것을 저장한 다음에 지움 */try{for(const k of await c.keys()){const ku=new URL(k.url);if(ku.pathname===u.pathname&&ku.search!==u.search)await c.delete(k)}}catch(_){}}return res})());return}
    /* 앱 그림 + 던전 위에서 본 지도 그림(data/dgmap): 저장본 먼저 보이고 뒤에서 새로 받음 — 인터넷이 끊겨도 한 번 본 지도는 그림까지 나옴 */
    if(/\/img\/[^/]+\.(png|jpg|svg)$/.test(u.pathname)||/\/data\/dgmap\/[^/]+\.(webp|png)$/.test(u.pathname)){
      e.respondWith((async()=>{const c=await box(),hit=c&&await c.match(r).catch(()=>null);const net=fetch(r).then(async res=>{if(res.ok)await keep(c,r,res.clone());return res}).catch(()=>hit||Response.error());e.waitUntil(net);return hit||net})());return}
    return}
});
