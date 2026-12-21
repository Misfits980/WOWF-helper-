// Wowhead 목록 쪽이 한 번에 여러 템 자료(jsonequip)를 주는지 시험
const UA = { 'user-agent': 'Mozilla/5.0 (WOWF-helper data sync; github.com/Misfits980/WOWF-helper-)' };
const U = ['https://www.wowhead.com/forever/items/armor/cloth', 'https://www.wowhead.com/forever/items/armor/plate/min-level:60', 'https://www.wowhead.com/forever/items?filter=151;2;270000'];
for (const u of U) {
  const r = await fetch(u, { headers: UA }); const h = await r.text();
  console.log('==', u, r.status, h.length);
  for (const k of ['addData(3', 'new Listview', 'listviewitems', 'jsonequip']) { const i = h.indexOf(k); console.log(k, i, i >= 0 ? h.slice(i, i + 600).replace(/\s+/g, ' ') : ''); }
  const m = h.match(/"totalCount"\s*:\s*(\d+)|_totalCount\s*:\s*(\d+)/); console.log('total', m && (m[1] || m[2]));
  const ids = [...h.matchAll(/"id":(\d+),/g)].length; console.log('id 수', ids);
}
