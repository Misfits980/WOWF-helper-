// 나중에 받아도 되는 함수 고르기: 홈 첫 그리기에서 안 쓰이고, 처음에 바로 실행되는 맨 위 문장에서 따라가도 안 닿는 것
const fs=require('fs'),acorn=require('acorn');const R='/home/claude/wowf-helper-/';
const s=fs.readFileSync(R+'app-code.js','utf8');const U=new Set(JSON.parse(fs.readFileSync('/tmp/au/used.json')));
const A=acorn.parse(s,{ecmaVersion:2023});
const ids=n=>{const o=new Set();(function w(x){if(!x||typeof x!=='object')return;if(Array.isArray(x)){x.forEach(w);return}if(x.type==='Identifier')o.add(x.name);if(x.type==='MemberExpression'){w(x.object);if(x.computed)w(x.property);return}if(x.type==='Property'){if(x.computed)w(x.key);w(x.value);return}for(const k in x)if(k!=='type'&&k!=='start'&&k!=='end')w(x[k])})(n);return o};
const G=new Map(),cnt={},fn=new Set();const eager=[];
for(const n of A.body){
  if(n.type==='FunctionDeclaration'){cnt[n.id.name]=(cnt[n.id.name]||0)+1;fn.add(n.id.name);G.set(n.id.name,ids(n.body));continue}
  if(n.type==='VariableDeclaration'){for(const d of n.declarations){const v=d.init;const isF=v&&/Function/.test(v.type)&&!(v.type==='CallExpression');if(d.id.type==='Identifier'&&isF)G.set(d.id.name,ids(v));else{eager.push(...ids(d));if(d.id.type==='Identifier')G.set(d.id.name,new Set())}}continue}
  const t=s.slice(n.start,n.start+60);if(/^(document|window)?\.?addEventListener\(/.test(t))continue;
  eager.push(...ids(n))}
// render 뒤(그리기)는 지킴이가 맡으므로 끊음
const cut=new Set(['render','rerender','rrSoon','dRedraw']);const seen=new Set();const q=[...new Set(eager)];
while(q.length){const x=q.pop();if(seen.has(x)||cut.has(x))continue;seen.add(x);const g=G.get(x);if(g)g.forEach(y=>{if(!seen.has(y))q.push(y)})}
const names=[...fn].filter(f=>cnt[f]===1&&!U.has(f)&&!seen.has(f)).sort();
console.log('선언',fn.size,'처음 문장에서 닿음',[...seen].filter(x=>fn.has(x)).length,'옮길 수 있음',names.length,'아깝게 남는 것',[...fn].filter(f=>!U.has(f)&&seen.has(f)).length);
const dE=[...new Set(eager)].filter(x=>/^D_|^PROFS/.test(x));console.log('처음 문장이 쓰는 자료',dE.join(' '));
const big=[...fn].filter(f=>!U.has(f)&&seen.has(f)).map(f=>{const n=A.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===f);return [n.end-n.start,f]}).sort((a,b)=>b[0]-a[0]);console.log(big.reduce((a,x)=>a+x[0],0),big.slice(0,25).map(x=>x.join(' ')).join(', '));
fs.writeFileSync('/tmp/au/later.json',JSON.stringify(names));
// 특정 함수까지 왜 닿나
function why(t){const pre=new Map(),q=[...new Set(eager)].filter(x=>!cut.has(x));q.forEach(x=>pre.set(x,null));while(q.length){const x=q.shift();if(x===t){const P=[];let y=x;while(y){P.push(y);y=pre.get(y)}return P.join(' < ')}const g=G.get(x);if(g)g.forEach(y=>{if(!pre.has(y)&&!cut.has(y)){pre.set(y,x);q.push(y)}})}return '-'}
process.argv.slice(2).concat(big.slice(0,6).map(x=>x[1])).forEach(t=>console.log(' ',why(t)));
