/* Math exams check (no browser): builds many papers from index.html's MATH EXAMS block,
   answers every question correctly and expects 30/30; also checks every question maker gives sane questions. */
const fs = require('fs');
const h = fs.readFileSync(__dirname + '/../../index.html', 'utf8');
const s = h.slice(h.indexOf('/* ============ MATH EXAMS: Al-Adwaa Math'), h.indexOf('/* ============ MATH: explaining the division'));
const X = t => `<bdi class="mx">${t}</bdi>`, ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), rand = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MS = () => ({ex: {}}), isObj = x => x && typeof x === 'object';
eval(s + ';globalThis.T = {MXQ, mxBuild, mxGrade};');
let bad = 0; const seen = {};
const log = (t, id, x) => { bad++; if(!seen[t + id]){ seen[t + id] = 1; console.log(t, id, x); } };
for(let r = 0; r < 300; r++) for(const u of [1, 2, 3, 4, 5, 6, 7, 8]) for(const sec of ['mc', 'wr']) T.MXQ[u][sec].forEach((f, i) => {
  const id = u + sec + i; let q; try{ q = f(); }catch(e){ return log('ERR', id, e.message); }
  if(/undefined|NaN|Infinity/.test(JSON.stringify(q, (k, v) => typeof v === 'function' ? 'fn' : v))) log('TEXT', id, q.q);
  if(q.t === 'mc' && (q.opts.length < 2 || q.ai < 0 || new Set(q.opts).size !== q.opts.length)) log('MC', id, q.opts.join(' | '));
  if(q.t === 'order' && new Set(q.items.map(x => x.v)).size !== q.items.length) log('ORDER', id, '');
  if(q.t === 'pick' && !q.good.every(g => q.opts.includes(g))) log('PICK', id, '');
});
let papers = 0;
for(let r = 0; r < 200; r++) for(const k of [['u', 1], ['u', 2], ['u', 3], ['u', 4], ['u', 5], ['u', 6], ['u', 7], ['u', 8], ['c', 5], ['a', 7], ['b', 7], ['f', 0]]){
  const P = T.mxBuild(...k); let tot = 0;
  for(const q of P){
    let a;
    if(q.t === 'mc') a = q.ai; else if(q.t === 'num') a = String(q.a);
    else if(q.t === 'order') a = q.items.map((x, i) => i).sort((x, y) => q.up ? q.items[x].v - q.items[y].v : q.items[y].v - q.items[x].v);
    else if(q.t === 'pick') a = q.good.slice();
    else if(q.parts.some(p => p.ok)){ const c = [...new Set((q.ex.match(/\d+/g) || []).map(Number))].filter(v => v > 0).sort((x, y) => x - y), got = [];
      for(const v of c){ if(got.length < q.parts.length && q.parts[0].ok(v, [...got, v])) got.push(v); } a = got.map(String); }
    else a = q.parts.map(p => String(p.a));
    const g = T.mxGrade(q, a); tot += g; if(g !== q.mk) log('MARK', q.t, q.q);
    if(q.t === 'num' && !q.ok && T.mxGrade(q, String(q.a + 1)) === q.mk) log('WRONG-OK', q.t, q.q);
  }
  papers++; if(P.length !== 16 || tot !== 30) log('PAPER', k.join(''), P.length + ' ' + tot);
}
console.log(`${papers} papers, problems: ${bad}`); process.exit(bad ? 1 : 0);
