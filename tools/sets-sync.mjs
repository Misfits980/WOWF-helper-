// 🧩 와우 포에버 세트 정보 받기 — .github/workflows/sets.yml 이 돌림 (일주일에 한 번 + 이 파일을 고칠 때)
// 블리자드 개발자 API(경매장과 같은 키 BNET_ID · BNET_SECRET, GitHub Secrets에만 둠)의 아이템 세트 목록을 통째로 받아
// 앱이 읽는 data/game-sets.json 으로 줄임. 세트 조각 번호·이름과 효과 글이 게임 그대로라, 앱은 이걸 먼저 씀(어림 묶음보다 앞).
//
// 나오는 파일: {v:1, t 받은 시각, ns 네임스페이스, n 세트 수, s:{세트번호:[세트 이름, [[조각 번호, 조각 이름]…], [[필요 개수, 효과 글]…]]},
//   x:{템 번호:세트 번호} 세트 목록엔 없지만 그 세트로 세는 다른 번호(포에버는 한 부위에 번호가 여럿 — 「고결의 반장갑」 226950 도 1675번 세트),
//   no:[템 번호…] 세트 이름을 닮았지만 세트가 아닌 템}
// 세트 목록(index)에 없는 세트(정령의 방어구 187 등)는 템 정보(preview_item.set)에서 채움.
// 물어볼 템: app-data.js 의 포에버 번호(200000 이상) 템 중 세트 이름 첫 낱말(「고결의 」)로 시작하는 것
// 끝나는 값: 0 → 씀(또는 키가 없어서 건너뜀) · 1 → 오류(지난 파일은 그대로)
// 시험: SETS_API · SETS_OAUTH 에 가짜 서버 주소를 넣고 돌림
import fs from 'node:fs';

const R = (process.env.SETS_REGION || 'kr').toLowerCase();
const API = process.env.SETS_API || `https://${R}.api.blizzard.com`;
const LOC = { kr: 'ko_KR', tw: 'zh_TW', eu: 'en_GB', us: 'en_US' }[R] || 'en_US';
const OUT = process.env.SETS_OUT || 'data/game-sets.json';
const sleep = ms => new Promise(r => setTimeout(r, ms));

let TOK = '';
async function token(id, sec) {
  const r = await fetch(process.env.SETS_OAUTH || 'https://oauth.battle.net/token', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(id + ':' + sec).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials' });
  if (!r.ok) throw new Error('토큰을 못 받았어요 (키를 다시 확인) ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return (await r.json()).access_token;
}
async function get(path, ns) {
  const u = API + path + (path.includes('?') ? '&' : '?') + 'namespace=' + ns + '&locale=' + LOC;
  for (let i = 0; i < 5; i++) {
    let r;
    try { r = await fetch(u, { headers: { Authorization: 'Bearer ' + TOK } }) } catch (e) { await sleep(2000 * (i + 1)); continue }
    if (r.status === 404 || r.status === 403) return null;
    if (r.ok) return r.json();
    if (r.status === 429 || r.status >= 500) { await sleep(1500 * (i + 1)); continue }
    throw new Error(path + ' ' + ns + ' → ' + r.status);
  }
  return null;
}
const txt = v => typeof v === 'string' ? v : v && typeof v === 'object' ? (v[LOC] || v.ko_KR || v.en_US || Object.values(v).find(x => typeof x === 'string') || '') : '';

async function main() {
  const id = process.env.BNET_ID, sec = process.env.BNET_SECRET;
  if (!id || !sec) { console.log('키(BNET_ID · BNET_SECRET)가 없어서 건너뜀'); return 0 }
  TOK = await token(id, sec);
  const want = process.env.SETS_NS;
  const C = want ? [want] : ['forever', 'classicforever', 'classic1x', 'classic'].map(x => 'static-' + x + '-' + R);
  let ns = '', L = null;
  for (const n of C) {
    const I = await get('/data/wow/item-set/index', n);
    const a = I && Array.isArray(I.item_sets) ? I.item_sets : null;
    console.log('네임스페이스', n, a ? '세트 ' + a.length + '개' : '없음');
    if (a && a.length) { ns = n; L = a; break }
  }
  if (!L) throw new Error('세트 목록을 못 찾았어요 (위 기록을 보고 SETS_NS로 직접 넣기)');
  const ids = [...new Set(L.map(x => +x.id || +((String(x.key && x.key.href || '').match(/item-set\/(\d+)/) || [])[1])).filter(Boolean))].sort((a, b) => a - b);
  const S = {}; let miss = 0, noFx = 0, k = 0;
  async function worker() {
    while (k < ids.length) {
      const sid = ids[k++];
      const d = await get('/data/wow/item-set/' + sid, ns);
      if (!d) { miss++; continue }
      const it = (d.items || []).map(x => [+x.id || +((String(x.key && x.key.href || '').match(/item\/(\d+)/) || [])[1]) || 0, txt(x.name)]).filter(x => x[0]);
      const fx = (d.effects || []).map(e => [+e.required_count || 0, txt(e.display_string)]).filter(e => e[0] > 0 && e[1]).sort((a, b) => a[0] - b[0]);
      if (!it.length) { miss++; continue }
      if (!fx.length) noFx++;
      S[sid] = [txt(d.name), it, fx];
      await sleep(40);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  // 포에버 레이드 T1 세트(2098~2115, 9직업 특성별 18개)는 세트 목록에도, 레이드 조각 템 정보에도 아직 없어(조각이 404) 세트 번호로 직접 물어봄.
  //  지금은 제작 조각 템 정보로 2111(영혼소환사의 폭풍) 하나만 들어와 있음 — 효과 글이 게임 그대로라 앱이 wowf.io 세트 페이지 글보다 먼저 씀
  {let t1 = 0;for (let sid = 2098; sid <= 2115; sid++) {
    if (S[sid]) continue;const d = await get('/data/wow/item-set/' + sid, ns);await sleep(40);if (!d) continue;
    const it = (d.items || []).map(x => [+x.id || +((String(x.key && x.key.href || '').match(/item\/(\d+)/) || [])[1]) || 0, txt(x.name)]).filter(x => x[0]);
    const fx = (d.effects || []).map(e => [+e.required_count || 0, txt(e.display_string)]).filter(e => e[0] > 0 && e[1]).sort((a, b) => a[0] - b[0]);
    if (it.length) { S[sid] = [txt(d.name), it, fx];t1++ }}
   console.log('레이드 T1 세트 번호로 받음', t1)}
  // 템마다 세트 확인 (같은 세트 다른 번호 · 목록에 없는 세트)
  const X = {}, NO = [];let more = 0;
  try {
    const vm = await import('node:vm');const c = {};vm.createContext(c);vm.runInContext(fs.readFileSync('app-data.js', 'utf8'), c);
    const IT = String(vm.runInContext('typeof D_ITEMS==="string"?D_ITEMS:""', c));const DS = vm.runInContext('typeof D_SETS!=="undefined"?D_SETS:[]', c);
    const P = [...new Set([...DS.map(x => x[0]), ...Object.values(S).map(g => g[0])].filter(nm => nm && nm.includes(' ')).map(nm => nm.split(' ')[0] + ' '))];
    let Q = IT.split('\n').map(l => l.split('|')).filter(f => +f[0] >= 200000 && P.some(p => (f[f.length - 2] || '').startsWith(p))).map(f => +f[0]);
    // 레이드 티어 세트 조각(포에버 새 방어구, 번호 270000 이상·아이템 레벨 60 이상 — 「신념의 로브」 등)은 세트 목록(index)에 거의 안 실려 있어 템마다 물어봄
    try { for (const l of fs.readFileSync('data/qdb/item-equip.txt', 'utf8').split('\n')) { const f = l.split('|'); if (+f[0] >= 270000 && f[1] === '4' && +f[3] >= 60) Q.push(+f[0]) } } catch (e) { }
    const inS = new Map();for (const [sid, g] of Object.entries(S)) for (const [id] of g[1]) inS.set(id, +sid);
    // 템 정보에 세트가 실제로 실려 오는지 먼저 확인(세트 목록에 있는 포에버 조각 하나) — 안 실려 오면 「세트 아님」은 믿을 수 없어서 안 씀
    let noOK = false;{const k = [...inS.keys()].find(x => x >= 200000 && !(x >= 280400 && x <= 281010)/* 레이드 T1 조각은 템 정보가 아직 없음 */) || [...inS.keys()][0];const d = k && await get('/data/wow/item/' + k, ns);noOK = !!(d && d.preview_item && d.preview_item.set && d.preview_item.set.item_set);console.log('템 정보에 세트가 실려 옴:', noOK, '(' + k + ')')}
    Q = [...new Set(Q)];
    let j = 0;
    async function w2() {
      while (j < Q.length) {
        const id = Q[j++];if (inS.has(id)) continue;
        const d = await get('/data/wow/item/' + id, ns);await sleep(40);
        if (!d) continue;const st = d.preview_item && d.preview_item.set;
        if (!st || !st.item_set) { if (noOK) NO.push(id); continue }
        const sid = +st.item_set.id;if (!sid) continue;
        if (!S[sid]) {
          const it = (st.items || []).map(x => { const o = x.item || x;return [+o.id || 0, txt(o.name)] }).filter(x => x[0]);
          const fx = (st.effects || []).map(e => [+e.required_count || 0, txt(e.display_string)]).filter(e => e[0] > 0 && e[1]).sort((a, b) => a[0] - b[0]);
          S[sid] = [txt(st.item_set.name), it, fx];more++;console.log('  더한 세트', sid, S[sid][0], it.length + '조각', fx.map(e => e[0]).join('·'));for (const [x] of it) inS.set(x, sid);
        }
        if (!S[sid][1].some(x => x[0] === id)) X[id] = sid;
      }
    }
    await Promise.all(Array.from({ length: 6 }, w2));
    NO.sort((a, b) => a - b);
    console.log('템 확인', Q.length, '· 다른 번호', Object.keys(X).length, '· 세트 아님', NO.length, '· 목록 밖 세트 더함', more);
    for (const [id, sid] of Object.entries(X).slice(0, 8)) console.log('  예:', id, '→', sid, S[sid] && S[sid][0]);
  } catch (e) { console.log('템 확인 건너뜀', e.message || e) }
  const n = Object.keys(S).length;
  console.log('받음', n, '· 못 받음', miss, '· 효과 없는 세트', noFx);
  // 확인용: 포에버 새 세트 하나(고결의 의복 1675 — 전투정보실에서 본 번호)
  if (S[1675]) console.log('예: 1675', S[1675][0], S[1675][1].map(x => x[0]).join(','), '|', S[1675][2].map(x => x.join(' ')).join(' / ').slice(0, 300));
  if (n < Math.max(20, ids.length * 0.8)) throw new Error('너무 적게 받음 (' + n + '/' + ids.length + ') — 지난 파일 그대로 둠');
  const out = { v: 1, t: new Date().toISOString(), ns, n, s: S, x: X, no: NO };
  // 세트 내용이 그대로면 시각만 바뀐 파일은 안 씀(쓸데없는 커밋 방지)
  try { const P = JSON.parse(fs.readFileSync(OUT, 'utf8')); if (P && P.ns === ns && JSON.stringify([P.s, P.x, P.no]) === JSON.stringify([S, X, NO])) { console.log('바뀐 것 없음'); return 0 } } catch (e) { }
  fs.mkdirSync(OUT.replace(/\/[^/]+$/, ''), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out));
  console.log('씀', OUT, fs.statSync(OUT).size, '바이트');
  return 0;
}
main().then(c => process.exit(c), e => { console.error('오류', e.message || e); process.exit(1) });
