// 🧩 와우 포에버 세트 정보 받기 — .github/workflows/sets.yml 이 돌림 (일주일에 한 번 + 이 파일을 고칠 때)
// 블리자드 개발자 API(경매장과 같은 키 BNET_ID · BNET_SECRET, GitHub Secrets에만 둠)의 아이템 세트 목록을 통째로 받아
// 앱이 읽는 data/game-sets.json 으로 줄임. 세트 조각 번호·이름과 효과 글이 게임 그대로라, 앱은 이걸 먼저 씀(어림 묶음보다 앞).
//
// 나오는 파일: {v:1, t 받은 시각, ns 네임스페이스, n 세트 수, s:{세트번호:[세트 이름, [[조각 번호, 조각 이름]…], [[필요 개수, 효과 글]…]]}}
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
  const n = Object.keys(S).length;
  console.log('받음', n, '· 못 받음', miss, '· 효과 없는 세트', noFx);
  // 확인용: 포에버 새 세트 하나(고결의 의복 1675 — 전투정보실에서 본 번호)
  if (S[1675]) console.log('예: 1675', S[1675][0], S[1675][1].map(x => x[0]).join(','), '|', S[1675][2].map(x => x.join(' ')).join(' / ').slice(0, 300));
  if (n < Math.max(20, ids.length * 0.8)) throw new Error('너무 적게 받음 (' + n + '/' + ids.length + ') — 지난 파일 그대로 둠');
  const out = { v: 1, t: new Date().toISOString(), ns, n, s: S };
  // 세트 내용이 그대로면 시각만 바뀐 파일은 안 씀(쓸데없는 커밋 방지)
  try { const P = JSON.parse(fs.readFileSync(OUT, 'utf8')); if (P && JSON.stringify(P.s) === JSON.stringify(S) && P.ns === ns) { console.log('바뀐 것 없음'); return 0 } } catch (e) { }
  fs.mkdirSync(OUT.replace(/\/[^/]+$/, ''), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out));
  console.log('씀', OUT, fs.statSync(OUT).size, '바이트');
  return 0;
}
main().then(c => process.exit(c), e => { console.error('오류', e.message || e); process.exit(1) });
