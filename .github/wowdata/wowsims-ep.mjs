// wowsims.com/forever 각 특성 화면이 쓰는 「저장된 EP 가중치」(Calculate Stat Weights 창의 Current EP 열에 들어가는 값)를 꺼냄
// 페이지 스크립트를 실행하지 않고, 스크립트 글 안의 makePresetEpWeights("이름", Stats.fromMap({...},{...})) 자료만 읽음
// 결과: data/wowsims/ep.json  {built, commit, pages:{쪽: {presets:[{name, stats:{StatX:값}, pseudo:{PseudoStatX:값}}]}}}
import fs from 'node:fs';
const UA = { 'user-agent': 'Mozilla/5.0 (WOWF-helper data sync; github.com/Misfits980/WOWF-helper-)' };
const BASE = 'https://www.wowsims.com';
const get = async u => { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { headers: UA }); if (r.ok) return await r.text(); console.log('HTTP', r.status, u); } catch (e) { console.log('fail', u, e.message); } await new Promise(r => setTimeout(r, 2000)); } return null; };
const PAGES = ['druid/balance', 'druid/feralcat', 'druid/feralbear', 'druid/restoration', 'hunter/dps', 'mage/dps', 'paladin/holy', 'paladin/protection', 'paladin/retribution',
  'priest/dps', 'priest/healer', 'rogue/dps', 'shaman/elemental', 'shaman/enhancement', 'shaman/restoration', 'warlock/dps', 'warrior/dps', 'warrior/protection'];
const home = await get(BASE + '/forever/');
const built = (home && (home.match(/Built\s*([0-9-]{10})/) || [])[1]) || '';
const commit = (home && (home.match(/commit\/([0-9a-f]{7,40})/) || [])[1]) || '';
const seen = new Map();
async function js(u) { if (seen.has(u)) return seen.get(u); const t = await get(u); seen.set(u, t || ''); return t || ''; }
// 스크립트가 가져오는 다른 조각(import "./x.js")도 따라감 — 프리셋이 공용 조각에 있을 수 있어서
async function crawl(entry, depth = 0, acc = new Set()) {
  if (acc.has(entry) || depth > 3) return acc; acc.add(entry);
  const t = await js(entry);
  for (const m of t.matchAll(/(?:from|import)\s*\(?\s*["'](\.{1,2}\/[^"']+\.js|\/forever\/[^"']+\.js)["']/g)) {
    const u = new URL(m[1], entry).href; if (u.includes('/forever/')) await crawl(u, depth + 1, acc);
  }
  return acc;
}
function parseObj(s, i) { // s[i] === '{' → 짝 맞는 } 까지
  let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) return [s.slice(i, j + 1), j + 1]; } } return [null, s.length];
}
const kv = o => { const r = {}; for (const m of (o || '').matchAll(/\[\s*[\w$]+\.((?:Pseudo)?Stat\w+)\s*\]\s*:\s*(-?[\d.]+(?:e-?\d+)?)/g)) r[m[1]] = +m[2]; return r; };
function presets(t) {
  const out = [];
  // 이름 붙은 EP 프리셋: 이름 문자열 바로 뒤에 fromMap({...},{...}) 가 오는 꼴
  const re = /["'`]([^"'`]{1,60})["'`]\s*,\s*[\w$.]*fromMap\s*\(/g;
  for (const m of t.matchAll(re)) {
    const i = t.indexOf('{', m.index + m[0].length - 1); if (i < 0 || i - (m.index + m[0].length) > 3) continue;
    const [a, e1] = parseObj(t, i); let b = null; const k = t.slice(e1).match(/^\s*,\s*\{/); if (k) b = parseObj(t, e1 + k[0].length - 1)[0];
    const st = kv(a), ps = kv(b); if (!Object.keys(st).length && !Object.keys(ps).length) continue;
    out.push({ name: m[1], stats: st, pseudo: ps, at: m.index });
  }
  return out;
}
const res = { built, commit, fetched: new Date().toISOString(), pages: {} };
for (const p of PAGES) {
  const h = await get(`${BASE}/forever/${p}/`); if (!h) { console.log('쪽 못 받음', p); continue; }
  const title = (h.match(/<title>([^<]*)/) || [])[1] || '';
  const ents = [...h.matchAll(/<script[^>]+src="([^"]+\.js)"/g)].map(m => new URL(m[1], `${BASE}/forever/${p}/`).href);
  const mods = [...h.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+\.js)"/g)].map(m => new URL(m[1], `${BASE}/forever/${p}/`).href);
  const all = new Set(); for (const e of [...ents, ...mods]) await crawl(e, 0, all);
  const found = []; for (const u of all) { const t = seen.get(u) || ''; for (const x of presets(t)) found.push(Object.assign({ file: u.split('/').slice(-2).join('/') }, x)); }
  // 같은 이름·같은 값은 하나로 (공용 조각이 여러 쪽에 들어가서)
  const uniq = []; const key = new Set(); for (const f of found) { const k = f.name + JSON.stringify(f.stats) + JSON.stringify(f.pseudo); if (!key.has(k)) { key.add(k); uniq.push(f); } }
  if (!uniq.length) { for (const u of all) { const t = seen.get(u) || ''; const i = t.indexOf('makePresetEpWeights'); if (i >= 0) { console.log('보기', u, t.slice(i, i + 700)); break; } } }
  res.pages[p] = { title, files: all.size, presets: uniq };
  console.log(p, '|', title, '| 스크립트', all.size, '| EP 프리셋', uniq.map(x => x.name + '(' + x.file + ')').join(', '));
}
fs.mkdirSync('data/wowsims', { recursive: true });
fs.writeFileSync('data/wowsims/ep.json', JSON.stringify(res, null, 1));
console.log('built', built, commit);
