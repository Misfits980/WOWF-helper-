// Wowhead WoW Forever 아이템 XML(https://www.wowhead.com/forever/item=번호&xml)을 앱 도감 번호마다 받음
// 결과: data/wowhead/items.jsonl  한 줄 = {id, n 이름, il 템 레벨, q 등급, c 종류, sc 하위 종류, sl 부위 번호, ic 아이콘, eq jsonEquip, j json, tl 툴팁 줄들}
//       없는 번호 = {id, none:1}
// 인자: ids 파일(한 줄에 번호 하나) · 최대 개수(시험용)
import fs from 'node:fs';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const [, , idsFile, maxN, outFile = 'data/wowhead/items.jsonl'] = process.argv;
let ids = fs.readFileSync(idsFile, 'utf8').split(/\s+/).filter(Boolean).map(Number);
if (+maxN) ids = ids.slice(0, +maxN);
const done = new Set();
if (fs.existsSync(outFile)) for (const l of fs.readFileSync(outFile, 'utf8').split('\n')) if (l) { try { const o = JSON.parse(l); if (!o.err) done.add(o.id); } catch (e) {} }
const todo = ids.filter(i => !done.has(i));
console.log('번호', ids.length, '이미 받음', done.size, '받을 것', todo.length);
const UA = { 'user-agent': 'Mozilla/5.0 (WOWF-helper data sync; github.com/Misfits980/WOWF-helper-)' };
const cd = (x, tag) => { const m = x.match(new RegExp('<' + tag + '[^>]*>\\s*(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([^<]*))\\s*</' + tag + '>')); return m ? (m[1] ?? m[2] ?? '').trim() : ''; };
const at = (x, tag, a) => { const m = x.match(new RegExp('<' + tag + '[^>]*\\b' + a + '="([^"]*)"')); return m ? m[1] : ''; };
const js = s => { try { return JSON.parse('{' + s + '}'); } catch (e) { return null; } };
const txt = h => h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(tr|div|table)>/gi, '\n').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&amp;/g, '&')
  .split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
const out = fs.createWriteStream(outFile, { flags: 'a' });
let n = 0, bad = 0, none = 0, slow = 0;
const t0 = Date.now(); const LIMIT = +(process.env.WH_MINUTES || 100) * 60e3;
async function one(id) {
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch(`https://www.wowhead.com/forever/item=${id}&xml`, { headers: UA });
      if (r.status === 429 || r.status === 503) { slow++; await sleep(15000 * (k + 1)); continue; }
      const x = await r.text();
      if (!r.ok) { if (k === 3) return { id, err: 'HTTP ' + r.status }; await sleep(3000); continue; }
      if (/<error>/.test(x) || !/<item\b/.test(x)) return { id, none: 1 };
      const o = { id, n: cd(x, 'name'), il: +cd(x, 'level') || 0, q: +at(x, 'quality', 'id'), c: +at(x, 'class', 'id'), sc: +at(x, 'subclass', 'id'), sl: +at(x, 'inventorySlot', 'id'), ic: cd(x, 'icon'),
        eq: js(cd(x, 'jsonEquip')), j: js(cd(x, 'json')), tl: txt(cd(x, 'htmlTooltip')) };
      return o;
    } catch (e) { await sleep(3000); }
  }
  return { id, err: 'fail' };
}
let qi = 0;
async function worker() { while (qi < todo.length) { if (Date.now() - t0 > LIMIT) return; const id = todo[qi++]; const o = await one(id); if (o.err) bad++; else if (o.none) none++; out.write(JSON.stringify(o) + '\n'); if (++n % 500 === 0) console.log(n, '받음 · 없음', none, '· 실패', bad, '· 잠깐 막힘', slow, '·', Math.round((Date.now() - t0) / 1000) + '초'); await sleep(+(process.env.WH_PAUSE || 300)); } }
await Promise.all(Array.from({ length: +(process.env.WH_CONC || 3) }, worker));
out.end(); await new Promise(r => out.on('finish', r));
console.log('끝', n, '받음 · 없음', none, '· 실패', bad, '· 잠깐 막힘', slow, '·', Math.round((Date.now() - t0) / 1000) + '초', qi < todo.length ? '(시간이 다 돼 ' + (todo.length - qi) + '개 남음)' : '');
