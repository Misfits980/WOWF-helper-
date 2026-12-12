// 예시(가짜) 경매장 시세 만들기 — 앱 화면 시험용 (주소에 ?ahdemo) · 쓰는 법: node tools/ah-demo.mjs . data/ah-demo
import fs from 'fs';
const ROOT = process.argv[2], OUT = process.argv[3];
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const b36 = n => Math.max(0, Math.round(n)).toString(36);
const BAG = new Map(); fs.readFileSync(ROOT + '/data/qdb/item-bag.txt', 'utf8').split('\n').forEach(l => { const f = l.split('|'); if (f[0]) BAG.set(+f[0], { nm: f[1], q: +f[2], cls: +f[3], sell: +f[4] }) });
const CR = fs.readFileSync(ROOT + '/data/ah-craft.txt', 'utf8').split('\n').filter(l => +l.split('|')[0]).map(l => { const f = l.split('|'); return { id: +f[0], m: f[5].split(',').map(x => +x.split('*')[0]), v: new Set((f[6] || '').split(',').filter(x => x && x[0] !== '~').map(Number)) } });
const ids = new Map(); // id → kind
for (const r of CR) { if (BAG.has(r.id) && BAG.get(r.id).sell > 0 && rnd() < .3) ids.set(r.id, 'p'); for (const m of r.m) if (!r.v.has(m) && BAG.has(m) && BAG.get(m).sell > 0) ids.set(m, 'm') }
const gear = [...BAG.entries()].filter(([id, b]) => (b.cls === 2 || b.cls === 4) && b.q >= 2 && b.sell > 300 && !ids.has(id));
for (let i = 0; i < 120; i++) ids.set(gear[Math.floor(rnd() * gear.length)][0], 'g');
const now = Date.now(), DAYS = 7;
function house(kmul) {
  const H = [], S = []; let n = 0;
  for (const id of [...ids.keys()].sort((a, b) => a - b)) {
    const k = ids.get(id), b = BAG.get(id);
    if (rnd() < .08) continue;
    const f = k === 'm' ? 2 + rnd() * 9 : k === 'p' ? 1.2 + rnd() * 5 : 1.3 + rnd() * 4;
    const ty = Math.max(5, Math.round(b.sell * f * kmul));
    let r = .85 + rnd() * .35; const roll = rnd();
    if (roll < .03) r = 1.6 + rnd() * 1.6; else if (roll < .06) r = .4 + rnd() * .15;
    const qty = k === 'm' ? Math.round(20 + rnd() * 1500) : k === 'p' ? Math.round(1 + rnd() * 40) : Math.round(1 + rnd() * 4);
    const cnt = k === 'm' ? Math.max(1, Math.round(qty / (5 + rnd() * 15))) : qty;
    const K = [1, 5, 20, 50, 100, 200, 500, 1000]; const p = []; let u = ty * r;
    for (const kk of K) { if (qty < kk) break; p.push(Math.round(u)); u *= 1 + rnd() * .12 }
    if (!p.length) p.push(Math.round(u));
    const bait = rnd() < .035 ? Math.round(ty * (5 + rnd() * 35)) : 0;
    n += cnt;
    H.push(b36(id) + ':' + b36(qty) + ':' + p.map(b36).join(',') + ':' + b36(cnt) + (bait > p[p.length - 1] ? ':' + b36(bait) : ''));
    const sd = rnd() < .1 ? -1 : k === 'm' ? 5 + rnd() * 250 : k === 'p' ? rnd() * 25 : rnd() * 2.5;
    const lo = sd >= 0 && rnd() < .1 ? 'l' : '';
    const st = sd >= 0 && rnd() < .85 ? Math.round(25 + rnd() * 70) : '';
    const tr = []; for (let d = 0; d < 14; d++) tr.push(d < 14 - DAYS ? '' : b36(ty * (.85 + rnd() * .35)));
    tr[13] = b36(p[0]);
    S.push([b36(id), b36(ty), sd < 0 ? '' : b36(sd * 10), lo, st, DAYS, b36(qty * (.8 + rnd() * .4)), tr.join('.'), sd < 0 ? '' : b36(sd * ty)].join(':'));
  }
  return { h: H.join('|'), s: S.join('|'), n, ni: H.length };
}
fs.mkdirSync(OUT, { recursive: true });
const L = [];
for (const [k, f, rs, mul] of [['110', 'a', 'pvp', 1.15], ['111', 'a', 'normal', 1], ['112', 'a', 'hc', 0], ['117', 'n', 'normal', 1.3]]) {
  const e = { k, ah: +k, f, rs, nm: f === 'n' ? '블랙워터 경매장' : '얼라이언스 경매장', n: 0, ni: 0, t: now - 25 * 60e3, d: mul ? DAYS : 0, sn: mul ? 40 : 0, hs7: mul ? 30 : 0, since: now - DAYS * 864e5 };
  if (mul) { const x = house(mul); fs.writeFileSync(OUT + '/h-' + k + '.txt', x.h); fs.writeFileSync(OUT + '/s-' + k + '.txt', x.s); e.n = x.n; e.ni = x.ni }
  L.push(e);
}
fs.writeFileSync(OUT + '/index.json', JSON.stringify({ v: 2, t: now, region: 'kr', ns: 'dynamic-forever-kr', demo: 1, h: L }));
fs.writeFileSync(OUT + '/README.md', '# 예시(가짜) 경매장 시세\n\n앱 화면 시험용이에요. 주소에 `?ahdemo` 를 붙이면 진짜 시세 대신 이걸 읽어요. 만든 것: tools/ah-demo.mjs (아이템 되팔이 값에 아무 배수를 곱함). 실제 시세가 아니에요.\n');
console.log('items', ids.size, L.map(e => e.k + ':' + e.ni + '/' + e.n).join(' '));
