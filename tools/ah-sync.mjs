// 💰 와우 포에버 경매장 시세 받기 + 기록 쌓기 — .github/workflows/ah.yml 이 돌림 (한 번 돌 때 1시간 간격으로 여러 번)
// 블리자드 개발자 API를 키(BNET_ID · BNET_SECRET, GitHub Secrets에만 둠)로 읽어서 앱이 읽는 작은 파일로 줄이고, 지난 기록(ah-prev = ah-data 가지)에 이어 붙임.
//
// 포에버 경매장 (2026-11 블리자드 API 포럼 "WoW: Forever API: what works so far", 12-01 커뮤니티 정리):
//   네임스페이스 dynamic-forever-<지역> · 서버(연결 서버)가 없고 규칙(ruleset)마다 지역 전체 경매장
//   /data/wow/ruleset/index → /data/wow/ruleset/{규칙}/auctions/ (끝 / 꼭) → 집 목록 · 집 /…/auctions/{집} · 재료 /…/auctions/{집}/commodities
//   집 번호 110~125: 110·111·112 얼라 PvP·일반·하드코어 / 113~115 호드 / 116~118 블랙워터(중립) / 119~121 RP / 123~125 RP-PvP (커뮤니티 표 — 집 이름의 진영과 안 맞으면 규칙을 비워 둠)
//   예전 클래식처럼 연결 서버가 있는 네임스페이스면 그 방식으로 찾음(아래 realmsOf)
//
// 매물 하나하나·판매자는 남기지 않음. 나오는 곳(ah-out → 워크플로가 ah-data 가지에 덮어씀):
//   index.json                 경매장 목록 {v:2, t, ns, h:[{k, f a·n·h, rs 규칙, nm, n 매물, ni 아이템, t 시세 시각, d 기록 일수, sn 받은 횟수, since}]}
//   h-<k>.txt                  지금 시세: 아이템마다 「번호:개수:값,…:매물 수[:가장 비싼 값[:시장가]]」(36진수, 「|」로 이음) · 값 = 싼 것부터 1·5·20·50·100·200·500·1000번째 한 개 값(코퍼)
//                              시장가 = 튀는 값을 뺀 대표 값(아래 mval) — 최저가와 같으면 안 적음
//   names.txt                  한국어 이름: 앱 아이템 목록에 없거나 영어로만 있는 아이템 「번호|이름|등급|아이콘|상인 판매가|종류」(아래 koNames)
//   s-<k>.txt                  쌓인 기록 요약: 「번호:평소 최저가:하루 팔림×10:어림표시:팔림 비율%:기록 일수:평균 매물:최근 14일 최저가(.로 이음):하루 팔린 금액
//                                :하루 전보다 %:1주 전보다 %:정확도 0~3:7일 동안 본 횟수:평소 시장가:작은 그래프 값(.로 이음)」(뒤 여섯 칸은 2026-12-12 더함)
//   g-<k>-<b>.txt              가격 그래프(아이템 번호 % gb = b 로 나눈 묶음, 앱이 펼칠 때만 받음): 「@기준시각|번호:시각.시장가,시각.시장가,…|…」
//                              시각 = 기준시각부터 10분 단위 · 최근 48시간은 받을 때마다, 7일까지는 6시간 묶음 가운데 값, 그 전(30일까지)은 하루 가운데 값
//   (ah-state/<k>.json.gz      다음 번에 이어 붙일 상태: 지난 매물 번호, 날마다 요약 30일, 받을 때마다 시장가 7일 — 가지가 아니라 GitHub 캐시에 둠, 앱은 안 읽음)
// 팔림은 어림: 지난번에 있던 매물이 남은 시간보다 먼저 사라졌으면 팔림(또는 취소)으로 셈, 재료는 개수가 줄면 팔림.
//   같은 개수로 같거나 싼 값에 새로 올라온 매물이 있으면 다시 올린 것으로 보고 뺌.
//
// 끝나는 값: 0 + ah-out/index.json 있음 → 올리기 · 0 + 없음 → 키가 없어서 건너뜀 · 2 → 새 시세 없음(지난번과 같은 시각) · 1 → 오류
// 시험: AH_API · AH_OAUTH 에 가짜 서버 주소를 넣고 돌림
import fs from 'node:fs';
import zlib from 'node:zlib';

const R = (process.env.AH_REGION || 'kr').toLowerCase();
const OUT = process.env.AH_OUT || 'ah-out';
const PREV = process.env.AH_PREVDIR || 'ah-prev';   // 지난번에 올린 ah-data 가지(못 받은 집 파일을 옮겨 둘 때)
const STATE = process.env.AH_STATE || 'ah-state';  // 이어 붙일 상태 — 워크플로가 GitHub 캐시로 다음 실행에 넘김(가지에 올리면 저장소가 커져서)
const K = [1, 5, 20, 50, 100, 200, 500, 1000];
const API = process.env.AH_API || `https://${R}.api.blizzard.com`;
const LOC = { kr: 'ko_KR', tw: 'zh_TW', eu: 'en_GB', us: 'en_US' }[R] || 'en_US';
const HORDE = process.env.AH_HORDE === '1'; // 앱은 얼라이언스용이라 기본은 얼라이언스·중립(블랙워터)만
const KEEP = 30;                             // 날마다 요약을 며칠 남길지
const DAY = 864e5, KST = 9 * 36e5;
const TLC = { SHORT: 's', MEDIUM: 'm', LONG: 'l', VERY_LONG: 'v' };
const TLB = { s: 0, m: 0.5, l: 2, v: 12 };   // 남은 시간 칸의 가장 짧은 시간(시간): 이보다 먼저 사라지면 기한이 끝난 게 아님
const SHORT_GAP = 2.5;                       // 이보다 가까운 두 시세로 센 팔림만 「정확한 쪽」
const RSMAP = Object.assign({ 110: ['pvp', 'a'], 111: ['normal', 'a'], 112: ['hc', 'a'], 113: ['pvp', 'h'], 114: ['normal', 'h'], 115: ['hc', 'h'], 116: ['pvp', 'n'], 117: ['normal', 'n'], 118: ['hc', 'n'], 119: ['rp', 'a'], 120: ['rp', 'h'], 121: ['rp', 'n'], 123: ['rppvp', 'a'], 124: ['rppvp', 'h'], 125: ['rppvp', 'n'] }, (() => { try { return JSON.parse(process.env.AH_MAP || '{}') } catch (e) { return {} } })());
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b36 = n => Math.max(0, Math.round(n)).toString(36);
const p36 = v => v ? parseInt(v, 36) || 0 : 0;
const H6 = 6 * 36e5;
const dayOf = t => Math.floor((t + KST) / DAY);
const med = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 };
const facOf = (id, name) => /얼라이언스|alliance/i.test(name || '') ? 'a' : /호드|horde/i.test(name || '') ? 'h' : /블랙워터|blackwater|중립|neutral/i.test(name || '') ? 'n' : id === 2 ? 'a' : id === 6 ? 'h' : id === 7 ? 'n' : '';

/* 매물 배열 → Map(매물 번호 → [아이템, 개수, 한 개 값, 남은 시간 칸]) · 즉시 구매가가 없는(입찰만) 매물은 값 0 */
export function listings(arr) {
  const M = new Map();
  for (const a of arr || []) {
    const id = a && a.id, it = a && a.item && a.item.id, q = +(a && a.quantity) || 1;
    if (!id || !it) continue;
    const u = a.unit_price ? +a.unit_price : a.buyout ? +a.buyout / q : 0;
    M.set(String(id), [it, q, Math.round(u), TLC[a.time_left] || 's']);
  }
  return M;
}
/* 시장가 (2026-12-12 「정확도도 올려야해」): 싼 것부터 전체 개수의 15%(적어도 1개)를 담고, 30%까지는 값이 20% 넘게 뛰기 전까지 더 담음
   → 그 안에서 평균 ± 1.5 표준편차 밖(미끼로 싸게 건 1개, 혼자 비싼 것)을 빼고 개수로 평균 · L = 싼 순 [한 개 값, 개수] */
export function mval(L) {
  if (!L.length) return 0;
  /* 혼자 아주 싼 매물(다음 값의 절반 밑, 적은 개수) 하나는 미끼·실수로 보고 뺌 */
  if (L.length >= 2 && L[0][0] < L[1][0] * .5 && L[0][1] <= Math.max(2, L.reduce((a, x) => a + x[1], 0) * .3)) L = L.slice(1);
  const Q = L.reduce((a, x) => a + x[1], 0);
  const lo = Math.max(1, Math.ceil(Q * .15)), hi = Math.max(lo, Math.floor(Q * .3));
  const T = []; let c = 0, prev = 0;
  for (const [u, q] of L) {
    if (c >= hi || (c >= lo && prev && u > prev * 1.2)) break;
    const n = Math.min(q, hi - c); T.push([u, n]); c += n; prev = u;
  }
  const wm = A => { let s = 0, w = 0; for (const [u, n] of A) { s += u * n; w += n } return w ? s / w : 0 };
  const mu = wm(T); let vr = 0, w = 0; for (const [u, n] of T) { vr += (u - mu) * (u - mu) * n; w += n }
  const sd = Math.sqrt(vr / Math.max(1, w));
  const K2 = sd > 0 ? T.filter(([u]) => Math.abs(u - mu) <= 1.5 * sd) : T;
  return Math.round(wm(K2.length ? K2 : T)) || L[0][0];
}
/* 지금 시세 한 줄씩: 「번호:개수:값,…:매물 수」 + 아이템마다 최저가·5번째 값·개수·매물 수·시장가 */
export function squeeze(...maps) {
  const P = new Map();
  for (const M of maps) for (const [, [it, q, u]] of M) { if (!(u > 0)) continue; let L = P.get(it); if (!L) P.set(it, L = []); L.push([u, q]) }
  const parts = [], S = new Map(); let n = 0;
  for (const id of [...P.keys()].sort((a, b) => a - b)) {
    const L = P.get(id).sort((a, b) => a[0] - b[0]);
    let q = 0, ki = 0; const out = [];
    for (const [u, c] of L) { q += c; while (ki < K.length && q >= K[ki]) { out.push(u); ki++ } }
    if (!out.length) out.push(L[L.length - 1][0]);
    n += L.length;
    /* 다섯째 = 가장 비싼 매물 값(위 값들보다 비쌀 때만) — 앱 「이상한 매물」에서 평소보다 터무니없이 비싼 매물 찾기 */
    const mx = L[L.length - 1][0], mv = mval(L);
    parts.push(b36(id) + ':' + b36(q) + ':' + out.map(b36).join(',') + ':' + b36(L.length) + (mx > out[out.length - 1] || mv !== out[0] ? ':' + (mx > out[out.length - 1] ? b36(mx) : '') + (mv !== out[0] ? ':' + b36(mv) : '') : ''));
    S.set(id, { m: out[0], f: out[1] || out[0], q, n: L.length, mv });
  }
  return { body: parts.join('|'), n, ni: parts.length, S };
}
/* 두 시세 사이에 팔린 것 어림 · P 지난 매물, C 지금 매물, gap 시간 · 한 아이템씩 acc(it) 에 더함 */
export function sales(P, C, gap, acc) {
  const short = gap <= SHORT_GAP;
  const fresh = new Map();
  if (short) for (const [id, x] of C) if (!P.has(id)) { const k = x[0] + ':' + x[1]; let L = fresh.get(k); if (!L) fresh.set(k, L = []); L.push(x[2]) }
  for (const [id, p] of P) {
    const [it, q, u, tl] = p; if (!(u > 0)) continue;
    const c = C.get(id);
    if (c) { if (c[1] < q) { const A = acc(it); const d = q - c[1]; if (short) { A.ss += d; A.sv += d * u } else { A.sl += d; A.lv += d * u } } continue }
    if (gap > 48) continue;
    if ((TLB[tl] || 0) >= gap) {
      if (short) { const L = fresh.get(it + ':' + q); const i = L ? L.findIndex(v => v <= u) : -1; if (i >= 0) { L.splice(i, 1); continue } }
      const A = acc(it);
      if (short) { A.ss += q; A.sv += q * u; A.sc++ } else { A.sl += q; A.lv += q * u }
    } else if (short && tl === 's') acc(it).ex++;
  }
}

let TOK = '';
async function token(id, sec) {
  const r = await fetch(process.env.AH_OAUTH || 'https://oauth.battle.net/token', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(id + ':' + sec).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials' });
  if (!r.ok) throw new Error('토큰을 못 받았어요 (키를 다시 확인) ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return (await r.json()).access_token;
}
async function get(path, ns, raw) {
  const u = API + path + (path.includes('?') ? '&' : '?') + 'namespace=' + ns + '&locale=' + LOC;
  for (let i = 0; i < 4; i++) {
    let r;
    try { r = await fetch(u, { headers: { Authorization: 'Bearer ' + TOK } }) } catch (e) { await sleep(3000 * (i + 1)); continue }
    if (r.status === 404 || r.status === 403) return null;
    if (r.ok) return raw ? { j: await r.json(), lm: r.headers.get('last-modified') } : r.json();
    if (r.status === 429 || r.status >= 500) { await sleep(2000 * (i + 1)); continue }
    throw new Error(path + ' ' + ns + ' → ' + r.status);
  }
  return null;
}
const idOf = href => +((String(href || '').match(/connected-realm\/(\d+)/) || [])[1] || 0);
const arrOf = o => o && typeof o === 'object' ? Object.values(o).find(v => Array.isArray(v) && v.length && v[0] && typeof v[0] === 'object') || [] : [];

/* 포에버: 규칙 → 집 목록 (규칙마다 같은 집이 나옴 → 집 번호로 하나만) */
async function foreverHouses(ns) {
  const I = await get('/data/wow/ruleset/index', ns);
  let rids = arrOf(I).map(x => +x.id || +((String(x.key && x.key.href || '').match(/ruleset\/(\d+)/) || [])[1])).filter(Boolean);
  if (!rids.length) rids = [1, 2];
  const H = new Map();
  for (const rid of rids) {
    const A = await get('/data/wow/ruleset/' + rid + '/auctions/', ns);
    const L = A && Array.isArray(A.auctions) ? A.auctions : [];
    console.log('규칙', rid, '집', L.length, L.slice(0, 16).map(h => h.id + ' ' + (h.name || '')).join(' / '));
    for (const h of L) {
      if (!h || !h.id || H.has(h.id)) continue;
      const nf = facOf(0, h.name), mp = RSMAP[h.id];
      const f = nf || (mp && mp[1]) || '';
      const rs = mp && (!nf || nf === mp[1]) ? mp[0] : '';
      H.set(h.id, { k: String(h.id), ah: h.id, f, rs, nm: h.name || '', path: '/data/wow/ruleset/' + rid + '/auctions/' + h.id, com: true });
    }
  }
  return H.size ? [...H.values()] : null;
}
/* 예전 방식(연결 서버) — 포에버가 아닌 네임스페이스일 때 */
async function realmsOf(ns, max) {
  const I = await get('/data/wow/connected-realm/index', ns);
  if (!I || !Array.isArray(I.connected_realms)) return null;
  const out = [];
  for (const x of I.connected_realms.slice(0, max || 120)) {
    const cr = idOf(x.href); if (!cr) continue;
    const D = await get('/data/wow/connected-realm/' + cr, ns); if (!D) continue;
    const A = await get('/data/wow/connected-realm/' + cr + '/auctions/index', ns);
    for (const h of (A && A.auctions) || []) out.push({ k: cr + '-' + h.id, ah: h.id, f: facOf(h.id, h.name), rs: '', nm: h.name || '', rl: (D.realms || []).map(r => r.name).filter(Boolean), path: '/data/wow/connected-realm/' + cr + '/auctions/' + h.id, com: false });
    await sleep(60);
  }
  return out.length ? out : null;
}
async function houses() {
  const want = process.env.AH_NS;
  const C = want ? [want] : ['forever', 'classicforever', 'classic1x', 'classic'].map(x => 'dynamic-' + x + '-' + R);
  for (const ns of C) {
    const L = /forever/.test(ns) ? await foreverHouses(ns) || await realmsOf(ns) : await realmsOf(ns);
    console.log('네임스페이스', ns, L ? '경매장 ' + L.length + '곳' : '없음');
    if (L) return { ns, L };
  }
  throw new Error('포에버 경매장을 못 찾았어요 (위 기록을 보고 AH_NS로 직접 넣기)');
}

/* 상태(지난 매물 · 날마다 요약) */
function loadState(k) {
  try { return JSON.parse(zlib.gunzipSync(fs.readFileSync(STATE + '/' + k + '.json.gz')).toString()) } catch (e) { return null }
}
function saveState(k, st) {
  fs.mkdirSync(STATE, { recursive: true });
  fs.writeFileSync(STATE + '/' + k + '.json.gz', zlib.gzipSync(JSON.stringify(st), { level: 9 }));
}
const mapOf = o => new Map(Object.entries(o || {}));
const objOf = M => Object.fromEntries(M);
/* 하루치 모은 것 → 한 줄 [날, 최저가 가운데, 5번째 값 가운데, 평균 개수, 평균 매물 수, 팔림(가까운), 팔림(먼), 기한 끝남, 팔린 금액(가까운), 팔린 금액(먼), 재료 여부, 팔린 매물 수, 시장가 가운데, 본 횟수] */
const fin = (day, x) => [day, Math.round(med(x.m)), Math.round(med(x.f)), Math.round(x.q.reduce((a, b) => a + b, 0) / Math.max(1, x.q.length)), Math.round(x.n.reduce((a, b) => a + b, 0) / Math.max(1, x.n.length)), x.ss, x.sl, x.ex, x.sv, x.lv, x.c ? 1 : 0, x.sc, x.v && x.v.length ? Math.round(med(x.v)) : 0, x.m.length];
const newAcc = () => ({ m: [], f: [], q: [], n: [], v: [], ss: 0, sl: 0, ex: 0, sv: 0, lv: 0, sc: 0, c: 0 });

/* 가격 그래프 점 (2026-12-12 「그래프로 가격이 얼마 올랐는지」): 아이템마다 [시각(ms), 시장가] 시간 순
   최근 48시간 = 받을 때마다 · 그 전 7일(오늘 포함 7일째 날 0시부터) = 6시간 묶음의 가운데 값 · 더 전(30일까지) = 하루 가운데 값 */
export function seriesOf(st, today, t) {
  const cut = (today - 6) * DAY - KST, near = t - 48 * 36e5;
  const SM = new Map(), add = (id, tt, v) => { let L = SM.get(id); if (!L) SM.set(id, L = []); L.push([tt, v]) };
  for (const [id, rows] of Object.entries(st.H || {})) for (const r of rows) if (r[0] < today - 6 && r[12] > 0) add(+id, r[0] * DAY - KST + DAY / 2, r[12]);
  const B = new Map();
  for (const [pt, s] of st.P || []) {
    if (pt < cut || pt > t) continue;
    const bk = Math.floor((pt + KST) / H6);
    for (const e of String(s).split('|')) {
      const i = e.indexOf(':'); if (i < 1) continue;
      const id = p36(e.slice(0, i)), v = p36(e.slice(i + 1)); if (!id || !v) continue;
      if (pt >= near) { add(id, pt, v); continue }
      let G = B.get(id); if (!G) B.set(id, G = new Map());
      let x = G.get(bk); if (!x) G.set(bk, x = { ts: [], vs: [] });
      x.ts.push(pt); x.vs.push(v);
    }
  }
  for (const [id, G] of B) for (const x of G.values()) add(id, Math.round(x.ts.reduce((a, b) => a + b, 0) / x.ts.length), Math.round(med(x.vs)));
  for (const L of SM.values()) L.sort((a, b) => a[0] - b[0]);
  return SM;
}
/* 오르내림: 지금(마지막 4시간 가운데) ÷ 하루 전(18~30시간 전 가운데, 없으면 12~40시간 사이 가장 가까운 점) · 1주 전(5.5~8.5일 전 가운데) */
export function movesOf(L, t) {
  if (!L || !L.length) return null;
  const last = L[L.length - 1][0]; if (t - last > 30 * 36e5) return null;
  const win = (a, b) => L.filter(p => p[0] >= a && p[0] <= b).map(p => p[1]);
  const cur = med(win(last - 4 * 36e5, last));
  let o1 = win(last - 30 * 36e5, last - 18 * 36e5);
  if (!o1.length) { const tg = last - 24 * 36e5; const C = L.filter(p => p[0] <= last - 12 * 36e5 && p[0] >= last - 40 * 36e5).sort((a, b) => Math.abs(a[0] - tg) - Math.abs(b[0] - tg)); if (C.length) o1 = [C[0][1]] }
  const o7 = win(last - 8.5 * DAY, last - 5.5 * DAY);
  const pc = o => o.length && med(o) > 0 ? Math.max(-99, Math.min(999, Math.round((cur / med(o) - 1) * 100))) : null;
  return { cur, c1: pc(o1), c7: pc(o7) };
}
/* 정확도 0~3: 7일 동안 본 횟수 · 기록 날 수 · 평균 매물 수 · 받을 때마다 값이 얼마나 들쭉날쭉한지(이웃한 점 차이의 가운데 ÷ 값) */
export function accOf(ns7, days, an, L, t) {
  if (ns7 < 3 || an < 1.5) return 0;
  let g = 1;
  if (ns7 >= 8 && days >= 2 && an >= 3) g = 2;
  if (ns7 >= 24 && days >= 5 && an >= 5) g = 3;
  const V = (L || []).filter(p => p[0] >= t - 7 * DAY).map(p => p[1]);
  if (V.length >= 4) { const d = []; for (let i = 1; i < V.length; i++) d.push(Math.abs(V[i] - V[i - 1])); const j = med(d) / Math.max(1, med(V)); if (j > .25) g = Math.min(g, 1); else if (j > .12) g = Math.min(g, 2) }
  return g;
}
/* 날마다 기록 → 앱용 요약 한 줄 */
function statLine(id, rows, M, today, L, t) {
  const last = d => rows.filter(r => r[0] > today - d);
  const D14 = last(14);
  const mins = D14.map(r => r[1]).filter(v => v > 0);
  if (!mins.length) return '';
  const typ = med(mins);
  const D7 = last(7), cm = D7.some(r => r[10]) ? 'c' : 'a';
  let hs = 0, hl = 0;
  for (let d = today - 6; d <= today; d++) { const m = M[d]; if (m && m[cm]) { hs += m[cm][0]; hl += m[cm][1] } }
  const ss = D7.reduce((a, r) => a + r[5], 0), sl = D7.reduce((a, r) => a + r[6], 0), sv = D7.reduce((a, r) => a + r[8], 0), lv = D7.reduce((a, r) => a + r[9], 0);
  const sc = D7.reduce((a, r) => a + (r[11] || 0), 0), ex = D7.reduce((a, r) => a + r[7], 0);
  let spd = -1, svd = 0, fl = '';
  if (hs >= 3) { spd = ss / hs * 24; svd = sv / hs * 24 } else if (hl >= 6) { spd = sl / hl * 24; svd = lv / hl * 24; fl = 'l' }
  const st = hs >= 3 && sc + ex >= 3 ? Math.round(sc / (sc + ex) * 100) : -1;
  const qa = D7.length ? D7.reduce((a, r) => a + r[3], 0) / D7.length : 0;
  const tr = []; for (let d = today - 13; d <= today; d++) { const r = rows.find(x => x[0] === d); tr.push(r && r[1] > 0 ? b36(r[1]) : '') }
  /* 2026-12-12 더함: 오르내림 · 정확도 · 평소 시장가 · 작은 그래프 */
  const days = new Set(rows.map(r => r[0])).size;
  const ns7 = D7.reduce((a, r) => a + (r[13] || (r[1] > 0 ? 1 : 0)), 0);
  const an = D7.length ? D7.reduce((a, r) => a + r[4], 0) / D7.length : 0;
  const mvD = D14.map(r => r[12]).filter(v => v > 0);
  const mo = movesOf(L, t), cf = accOf(ns7, days, an, L, t);
  return { id, mo, cf, L, f: [b36(id), b36(typ), spd < 0 ? '' : b36(spd * 10), fl, st < 0 ? '' : st, days, b36(qa), tr.join('.').replace(/\.+$/, ''), spd < 0 ? '' : b36(svd),
    mo && mo.c1 != null ? mo.c1 : '', mo && mo.c7 != null ? mo.c7 : '', cf, ns7, mvD.length ? b36(med(mvD)) : '', ''] };
}
/* 작은 그래프 값: 하루·1주 많이 오른/내린 것 위쪽(정확도 1 넘는 것)만 — 앱 「가격 변화」 목록용 · 파일이 커지지 않게 */
export function addMinis(R, t, top) {
  const pick = new Set(), ok = R.filter(x => x.mo && x.cf >= 1);
  for (const k of ['c1', 'c7']) {
    const A = ok.filter(x => x.mo[k] != null && Math.abs(x.mo[k]) >= 5);
    A.filter(x => x.mo[k] > 0).sort((a, b) => b.mo[k] - a.mo[k]).slice(0, top).forEach(x => pick.add(x));
    A.filter(x => x.mo[k] < 0).sort((a, b) => a.mo[k] - b.mo[k]).slice(0, top).forEach(x => pick.add(x));
  }
  for (const x of pick) {
    const P = x.L.filter(p => p[0] >= t - 7 * DAY); const n = Math.min(12, P.length), out = [];
    for (let i = 0; i < n; i++) out.push(b36(P[Math.round(i * (P.length - 1) / Math.max(1, n - 1))][1]));
    if (out.length >= 2) x.f[14] = out.join('.');
  }
  return pick.size;
}

/* 집 하나: 받기 → 팔림 어림 → 오늘 모은 것에 더하기 → 파일 */
/* 언제 팔까(2026-12-12 사용자 「다만들자」): 경매장 전체 시세 높낮이를 요일 × 4시간 칸(한국 시간)으로
   받을 때마다(st.P, 7일) 아이템 시장가 ÷ 그 아이템 7일 가운데 값 → 그때 아이템들의 가운데 → 칸마다 평균 · p = ×1000(0 = 기록 없음), c = 칸마다 받은 횟수 */
function timeIdx(st) {
  const P = st.P || []; if (P.length < 6) return null;
  const V = new Map();
  const snaps = P.map(([t, s]) => { const m = new Map(); for (const x of String(s || '').split('|')) { const j = x.indexOf(':'); if (j < 1) continue; const id = parseInt(x.slice(0, j), 36), v = parseInt(x.slice(j + 1), 36); if (!(v > 0)) continue; m.set(id, v); let a = V.get(id); if (!a) V.set(id, a = []); a.push(v) } return [t, m] });
  const need = Math.max(4, Math.floor(P.length * 0.5)), med = new Map();
  for (const [id, a] of V) if (a.length >= need) { a.sort((x, y) => x - y); med.set(id, a[a.length >> 1]) }
  if (med.size < 30) return null;
  const sum = new Array(42).fill(0), cnt = new Array(42).fill(0);
  for (const [t, m] of snaps) { const r = []; for (const [id, v] of m) { const md = med.get(id); if (md) r.push(v / md) } if (r.length < 30) continue; r.sort((a, b) => a - b); const d = new Date(t + KST); const c = d.getUTCDay() * 6 + Math.floor(d.getUTCHours() / 4); sum[c] += r[r.length >> 1]; cnt[c]++ }
  if (!cnt.some(x => x)) return null;
  return { p: sum.map((v, i) => cnt[i] ? Math.round(v / cnt[i] * 1000) : 0), c: cnt };
}
async function doHouse(h, ns) {
  const st = loadState(h.k) || { v: 1, k: h.k, lm: {}, L: {}, H: {}, T: null, M: {}, sn: 0, since: 0 };
  const g = await get(h.path, ns, true);
  if (!g) { console.log('경매장', h.k, h.nm, '못 받음'); return null }
  const gc = h.com ? await get(h.path + '/commodities', ns, true) : null;
  const now = Date.now();
  const feeds = [['a', g], ['c', gc]].filter(x => x[1]).map(([k, x]) => { const M = listings(x.j && x.j.auctions); let sg = M.size; for (const id of M.keys()) sg = (sg * 31 + +id) % 2147483647; return { k, lm: Date.parse(x.lm || '') || 0, M, sg } });
  st.sg = st.sg || {};
  /* 새 시세인지: 블리자드가 알려 준 시각(Last-Modified)이 바뀌고 매물 번호 묶음도 바뀌었을 때 · 시각이 없으면 받은 시각 */
  const changed = feeds.filter(f => f.sg !== st.sg[f.k] && (!f.lm || f.lm !== st.lm[f.k]));
  for (const f of feeds) if (!f.lm) f.lm = now;
  const total = feeds.reduce((a, f) => a + f.M.size, 0);
  console.log('경매장', h.k, h.f, h.rs || '?', h.nm, '매물', feeds.map(f => f.k + ' ' + f.M.size + (f.lm ? ' ' + new Date(f.lm).toISOString() : '')).join(' · '), changed.length ? '' : '(지난번과 같음)');
  if (!changed.length) return { same: true };
  if (!total && !st.sn) { console.log('  매물이 없어 건너뜀'); return null }
  const t = Math.max(...feeds.map(f => f.lm));
  const today = dayOf(t);
  /* 지난날 모은 것은 한 줄로 마감 */
  if (st.T && st.T.day !== today) {
    for (const [id, x] of Object.entries(st.T.I)) (st.H[id] = st.H[id] || []).push(fin(st.T.day, x));
    st.T = null;
  }
  if (!st.T) st.T = { day: today, I: {} };
  const acc = it => st.T.I[it] || (st.T.I[it] = newAcc());
  const Md = st.M[today] = st.M[today] || { n: 0 };
  for (const f of changed) {
    const P = st.L[f.k] ? mapOf(st.L[f.k]) : null, tp = st.lm[f.k];
    if (P && tp && f.lm && f.lm > tp) {
      const gap = (f.lm - tp) / 36e5;
      sales(P, f.M, gap, it => { const A = acc(it); if (f.k === 'c') A.c = 1; return A });
      const mm = Md[f.k] = Md[f.k] || [0, 0];
      if (gap <= SHORT_GAP) mm[0] += gap; else if (gap <= 48) mm[1] += gap;
      console.log('  ', f.k, '지난 시세와', gap.toFixed(2) + '시간 차이로 팔림 셈');
    }
    st.L[f.k] = objOf(f.M); st.lm[f.k] = f.lm; st.sg[f.k] = f.sg;
  }
  const S = squeeze(...feeds.map(f => f.M));
  for (const it of S.S.keys()) SEEN.add(it);
  const CI = new Set(); for (const f of feeds) if (f.k === 'c') for (const v of f.M.values()) CI.add(v[0]);
  for (const [it, x] of S.S) { const A = acc(it); A.m.push(x.m); A.f.push(x.f); A.q.push(x.q); A.n.push(x.n); (A.v = A.v || []).push(x.mv); if (CI.has(it)) A.c = 1 }
  Md.n++; st.sn++; if (!st.since) st.since = t;
  /* 받을 때마다 시장가 한 줄 (그래프용, 7일만) */
  st.P = (st.P || []).filter(p => p[0] >= (today - 6) * DAY - KST && p[0] < t);
  st.P.push([t, [...S.S].map(([it, x]) => b36(it) + ':' + b36(x.mv)).join('|')]);
  /* 오래된 날 버림 */
  for (const id of Object.keys(st.H)) { st.H[id] = st.H[id].filter(r => r[0] > today - KEEP); if (!st.H[id].length) delete st.H[id] }
  for (const d of Object.keys(st.M)) if (+d <= today - KEEP) delete st.M[d];
  /* 앱용 요약: 지난날 + 오늘 모은 것 */
  const ids = new Set([...Object.keys(st.H), ...Object.keys(st.T.I)]);
  const SM = seriesOf(st, today, t);
  const R = [];
  for (const id of [...ids].map(Number).sort((a, b) => a - b)) {
    const rows = (st.H[id] || []).concat(st.T.I[id] ? [fin(today, st.T.I[id])] : []);
    const l = statLine(id, rows, st.M, today, SM.get(id), t); if (l) R.push(l);
  }
  const nm = addMinis(R, t, 120);
  const lines = R.map(x => x.f.join(':').replace(/:+$/, ''));
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(OUT + '/h-' + h.k + '.txt', S.body);
  fs.writeFileSync(OUT + '/s-' + h.k + '.txt', lines.join('|'));
  /* 가격 그래프 묶음 파일 — 점이 2개 넘는 아이템만 */
  const gb = S.ni > 4000 ? 32 : S.ni > 1500 ? 16 : S.ni > 500 ? 8 : 4;
  const GB = Array.from({ length: gb }, () => []);
  let T0 = Infinity; for (const L of SM.values()) if (L.length >= 2 && L[0][0] < T0) T0 = L[0][0];
  T0 = Number.isFinite(T0) ? Math.floor(T0 / 6e5) : 0;
  let gl = 0;
  for (const [id, L] of [...SM].sort((a, b) => a[0] - b[0])) if (L.length >= 2) GB[id % gb].push(b36(id) + ':' + L.map(p => b36(Math.round(p[0] / 6e5) - T0) + '.' + b36(p[1])).join(','));
  for (let i = 0; i < gb; i++) { const tx = '@' + b36(T0) + (GB[i].length ? '|' + GB[i].join('|') : ''); gl += tx.length; fs.writeFileSync(OUT + '/g-' + h.k + '-' + i + '.txt', tx) }
  saveState(h.k, st);
  const days = new Set(Object.keys(st.M).map(Number)).size;
  let hs7 = 0; for (let d = today - 6; d <= today; d++) { const m = st.M[d]; if (m) for (const k of ['a', 'c']) if (m[k]) hs7 += m[k][0] }
  console.log('  아이템', S.ni, '· 기록', days + '일', '· 받은 횟수', st.sn, '· 요약', lines.length, '줄', '· 파일', S.body.length + lines.join('|').length, '글자', '· 그래프', gb, '묶음', gl, '글자 · 작은 그래프', nm, '개', '· 시장가 기록', st.P.length, '번');
  const wk = timeIdx(st);
  if (wk) console.log('  언제 팔까 표', wk.c.filter(x => x).length + '/42칸');
  return Object.assign({ k: h.k, ah: h.ah, f: h.f, rs: h.rs, nm: h.nm, rl: h.rl, n: S.n, ni: S.ni, t, d: days, sn: st.sn, hs7: Math.round(hs7 * 10) / 10, since: st.since, gb, gp: st.P.length }, wk ? { wk } : {});
}
/* 이번에 못 받은 집은 지난 파일을 그대로 옮김(가지를 덮어써도 사라지지 않게) */
function carry(k) {
  let G = []; try { G = fs.readdirSync(PREV).filter(f => f.startsWith('g-' + k + '-') && f.endsWith('.txt')) } catch (e) {}
  for (const f of ['h-' + k + '.txt', 's-' + k + '.txt', ...G]) {
    const s = PREV + '/' + f; if (!fs.existsSync(s)) continue;
    fs.mkdirSync(OUT, { recursive: true }); fs.copyFileSync(s, OUT + '/' + f);
  }
}

/* 한국어 이름 (2026-12-12 사용자 「한국어로 바꿔줘」): 앱 아이템 목록(data/qdb/item-bag.txt)에 없거나 영어로만 있는 경매장·제작 아이템을
   블리자드 아이템 API(정적 네임스페이스, ko_KR)로 받아 names.txt에 모음 → 앱 ahIt 가 item-bag 이름 대신 씀
   names.txt 한 줄 「번호|이름|등급|아이콘|상인 판매가|종류」 · 못 찾은 건 「번호||||||못 찾은 날」(7일 동안 다시 안 물음) · 지난번 것(ah-prev/names.txt)을 이어 받음 */
const SEEN = new Set();                              // 이번에 받은 경매장들에 나온 아이템
const QI = { POOR: 0, COMMON: 1, UNCOMMON: 2, RARE: 3, EPIC: 4, LEGENDARY: 5, ARTIFACT: 6, HEIRLOOM: 7 };
const NAME_MAX = +(process.env.AH_NAME_MAX || 1500); // 한 번에 물어볼 최대 개수
const hasKo = s => /[가-힣]/.test(s || '');
export function readNames(file) {
  const M = new Map();
  let t = ''; try { t = fs.readFileSync(file, 'utf8') } catch (e) { return M }
  for (const l of t.split('\n')) { const f = l.split('|'); const id = +f[0]; if (!id) continue; M.set(id, { nm: f[1] || '', q: f[2] ? +f[2] : 1, ic: f[3] || '', sell: +f[4] || 0, cls: f[5] ? +f[5] : -1, miss: +f[6] || 0 }) }
  return M;
}
export function namesText(M) {
  return [...M.keys()].sort((a, b) => a - b).map(id => { const x = M.get(id); return (x.nm ? [id, x.nm, x.q, x.ic, x.sell || '', x.cls >= 0 ? x.cls : ''] : [id, '', '', '', '', '', x.miss]).join('|').replace(/\|+$/, '') }).join('\n');
}
const hashOf = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 2147483647; return h.toString(36) };
function wantIds() {
  const ROOT = process.env.AH_ROOT || '.';
  const bag = new Map();
  try { for (const l of fs.readFileSync(ROOT + '/data/qdb/item-bag.txt', 'utf8').split('\n')) { const f = l.split('|'); if (f[0]) bag.set(+f[0], f[1] || '') } } catch (e) { console.log('item-bag.txt 없음 — 이름은 건너뜀'); return null }
  const ids = new Set(SEEN);
  try { for (const l of fs.readFileSync(ROOT + '/data/ah-craft.txt', 'utf8').split('\n')) { const f = l.split('|'); if (!+f[0]) continue; ids.add(+f[0]); for (const x of (f[5] || '').split(',')) { const i = +x.split('*')[0]; if (i) ids.add(i) } } } catch (e) {}
  /* 경매장에 지금 나온 것부터(화면에 바로 보임) → 제작법 아이템 */
  return [...ids].filter(id => !hasKo(bag.get(id))).sort((a, b) => (SEEN.has(b) - SEEN.has(a)) || a - b);
}
/* 아이템 그림: 이름이 있으면 이름(앱이 zamimg에서), 번호뿐이면 블리자드 그림 주소 그대로(render.worldofwarcraft.com만) */
async function iconOf(id, ns) {
  const m = await get('/data/wow/media/item/' + id, ns);
  const a = m && Array.isArray(m.assets) ? m.assets.find(x => x && x.key === 'icon') : null;
  const v = a && typeof a.value === 'string' ? a.value : '';
  const mm = v.match(/^https:\/\/render\.worldofwarcraft\.com\/[a-z0-9-]+\/icons\/\d+\/([a-z0-9_]+)\.(jpg|png)$/i);
  if (!mm) return '';
  return /^\d+$/.test(mm[1]) ? v : mm[1].toLowerCase();
}
async function koNames(ns) {
  const M = readNames(PREV + '/names.txt');
  const want = wantIds(); if (!want) return M;
  const today = dayOf(Date.now());
  const ask = want.filter(id => { const p = M.get(id); return !p || (!p.nm && today - p.miss >= 7) }).slice(0, NAME_MAX);
  /* 아이콘 고치기: 예전엔 그림 번호만 남겼는데(zamimg는 번호로 못 찾음) → 블리자드 그림 주소를 다시 받음 */
  const fix = [...M].filter(([, x]) => x.nm && /^\d+$/.test(x.ic)).map(([id]) => id).slice(0, NAME_MAX);
  console.log('한국어 이름: 필요', want.length, '· 이번에 물어볼 것', ask.length, '· 아이콘 다시 받기', fix.length);
  if (!ask.length && !fix.length) return M;
  /* 정적 네임스페이스 찾기: 리넨 옷감(2589)이 나오는 곳 — 포에버 새 아이템은 포에버 쪽에만 있음 */
  const ok = [];
  for (const s of [...new Set([ns.replace(/^dynamic-/, 'static-'), 'static-classic1x-' + R, 'static-classic-' + R])]) {
    const j = await get('/data/wow/item/2589', s); console.log('  정적', s, j && j.name ? '→ ' + j.name : '없음'); if (j && typeof j.name === 'string') ok.push(s);
  }
  if (!ok.length) { console.log('  아이템 이름을 받을 곳이 없어요 — 건너뜀'); return M }
  let fixed = 0;
  for (const id of fix) { const ic = await iconOf(id, ok[0]); if (ic) { M.get(id).ic = ic; fixed++ } await sleep(20) }
  if (fix.length) console.log('  아이콘 다시 받음', fixed, '/', fix.length);
  let got = 0, miss = 0; const ex = [];
  for (const id of ask) {
    let j = null, s0 = '';
    for (const s of ok) { j = await get('/data/wow/item/' + id, s); if (j && typeof j.name === 'string' && j.name.trim()) { s0 = s; break } j = null }
    if (!j) { M.set(id, { nm: '', q: 1, ic: '', sell: 0, cls: -1, miss: today }); miss++; continue }
    const ic = await iconOf(id, s0);
    const nm = j.name.replace(/[|\r\n]/g, ' ').trim();
    M.set(id, { nm, q: QI[j.quality && j.quality.type] ?? 1, ic, sell: +j.sell_price || 0, cls: j.item_class && j.item_class.id != null ? +j.item_class.id : -1, miss: 0 });
    got++; if (ex.length < 6) ex.push(id + ' ' + nm);
    await sleep(25);
  }
  console.log('  받음', got, '· 못 찾음', miss, ex.length ? '· 예: ' + ex.join(' / ') : '');
  return M;
}

async function main() {
  const id = process.env.BNET_ID, sec = process.env.BNET_SECRET;
  if (!id || !sec) { console.log('BNET_ID · BNET_SECRET 키가 아직 없어요 (저장소 Settings → Secrets and variables → Actions). 이번엔 건너뛰어요.'); return 0 }
  TOK = await token(id, sec);
  let prev = null; try { prev = JSON.parse(fs.readFileSync(PREV + '/index.json', 'utf8')) } catch (e) {}
  const { ns, L } = await houses();
  const pick = L.filter(h => h.f !== 'h' || HORDE);
  console.log('쓰는 네임스페이스', ns, '· 받을 경매장', pick.map(h => h.k + '(' + (h.f || '?') + '·' + (h.rs || '?') + ')').join(' '));
  fs.rmSync(OUT, { recursive: true, force: true });
  const H = []; let fresh = 0, same = 0;
  for (const h of pick) {
    let r = null;
    try { r = await doHouse(h, ns) } catch (e) { console.log('경매장', h.k, '오류', String(e && e.message || e)) }
    const old = prev && Array.isArray(prev.h) && prev.h.find(x => x.k === h.k);
    if (r && !r.same) { H.push(r); fresh++ }
    else { if (r && r.same) same++; if (old) { H.push(old); carry(h.k) } }
    await sleep(300);
  }
  if (!fresh) {
    if (same) {
      /* 시세는 그대로여도 한국어 이름·아이콘을 새로 받았으면 이름 파일만 바꿔 올림 (이름 기능이 다음 새 시세까지 안 기다리게) */
      let nt = '', old = '';
      try { nt = namesText(await koNames(ns)) } catch (e) { console.log('한국어 이름 오류', String(e && e.message || e)) }
      try { old = fs.readFileSync(PREV + '/names.txt', 'utf8').trim() } catch (e) {}
      if (nt && nt !== old && prev && Array.isArray(prev.h)) {
        fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
        for (const f of fs.readdirSync(PREV)) if (/^[hsg]-[\w-]+\.txt$|^README\.md$/.test(f)) fs.copyFileSync(PREV + '/' + f, OUT + '/' + f);
        fs.writeFileSync(OUT + '/names.txt', nt + '\n');
        fs.writeFileSync(OUT + '/index.json', JSON.stringify(Object.assign({}, prev, { nmv: hashOf(nt) })));
        console.log('시세는 그대로 · 한국어 이름 파일만 새로 올려요'); return 0;
      }
      console.log('새 시세가 아직 없어요 (블리자드가 1시간에 한 번 새로 냄)'); fs.rmSync(OUT, { recursive: true, force: true }); return 2;
    }
    throw new Error('받은 경매장이 하나도 없어요');
  }
  /* 한국어 이름 — 실패해도 시세는 올림(지난번 이름 파일을 그대로 옮김) */
  let nmv = '';
  try {
    const nt = namesText(await koNames(ns));
    if (nt) { fs.writeFileSync(OUT + '/names.txt', nt + '\n'); nmv = hashOf(nt) }
  } catch (e) {
    console.log('한국어 이름 오류', String(e && e.message || e));
    if (fs.existsSync(PREV + '/names.txt')) { fs.copyFileSync(PREV + '/names.txt', OUT + '/names.txt'); nmv = (prev && prev.nmv) || 'p' }
  }
  fs.writeFileSync(OUT + '/index.json', JSON.stringify(Object.assign({ v: 2, t: Date.now(), region: R, ns, h: H }, nmv ? { nmv } : {})));
  fs.writeFileSync(OUT + '/README.md', '와포 도우미 경매장 시세 (tools/ah-sync.mjs · 블리자드 개발자 API)\nh-*.txt 지금 시세 · s-*.txt 쌓인 기록 요약 · g-*.txt 가격 그래프(묶음) · names.txt 한국어 이름(블리자드 아이템 API) (이어 붙일 상태는 GitHub 캐시)\n');
  return 0;
}
if (import.meta.url === 'file://' + process.argv[1] || process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) main().then(c => process.exit(c || 0)).catch(e => { console.error(String(e && e.stack || e)); process.exit(1) });
