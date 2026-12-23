// 원본 사이트(forg.gg) 모양이 바뀌면 자료가 빈 채로 들어옴 → 전에 있던 멀쩡한 값을 지킴
// 2026-12-11: 레벨업 동선의 퀘스트가 전부 마지막 구간으로 몰리고, 던전 퀘스트 113개의 레벨·받는 곳이 비어 라이브에 12일 동안 나갔음
import fs from 'node:fs';
/** 레벨업 동선: 종족마다 퀘스트가 3개 넘게 든 구간이 8개는 되어야 함 */
export function lvlBad(txt){const C={};let k='',n=null;for(const l of txt.split('\n')){if(!l)continue;if(l[0]==='@'){k=l;C[k]=[];continue}if(l[0]==='#'){(C[k]=C[k]||[]).push(0);continue}if(C[k]&&C[k].length)C[k][C[k].length-1]++}
  const S=Object.entries(C);if(S.length<4)return '종족이 '+S.length+'개뿐';for(const [k,v] of S)if(v.filter(n=>n>3).length<8)return k+' 구간마다 '+v.join(',');return ''}
/** 던전 퀘스트 줄: 새로 받은 칸이 비었고 전에는 값이 있었으면 전 값 (레벨이 비었으면 앞 단계·종류도 전 값) */
export function dqKeep(now,old){const O=new Map();for(const l of old.split('\n')){const f=l.split('|');if(f[0]==='Q')O.set(f[1]+'|'+f[2],f)}let n=0;
  const out=now.split('\n').map(l=>{const f=l.split('|');if(f[0]!=='Q')return l;const o=O.get(f[1]+'|'+f[2]);if(!o)return l;const broken=!f[4]&&o[4];const g=f.slice();
    for(const i of [4,5,6,7,8,10,11,12])if(!g[i]&&o[i])g[i]=o[i];if(broken){g[9]=o[9];g[13]=o[13]||g[13]}const r=g.join('|');if(r!==l)n++;return r}).join('\n');
  return {txt:out,n}}
export const readOld=f=>{try{return fs.readFileSync(f,'utf8')}catch(e){return ''}};
