/* Social studies exams check (no browser): the bank is sound and every paper is 15 questions, 15 marks. */
const fs = require('fs'), src = process.argv[2] ? fs.readFileSync(process.argv[2], 'utf8') : (() => { const h = fs.readFileSync(__dirname + '/../../index.html', 'utf8'); return h.slice(h.indexOf('/* ============ SOCIAL STUDIES WORLD'), h.indexOf('/* ---- the world ---- */', h.indexOf('/* ============ SOCIAL STUDIES WORLD'))); })();
const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v), S = {}, save = () => {}, $ = () => null, mTok = 0;
eval(src.split('/* ---- the world ---- */')[0] + ';globalThis.T = {SB, SOC_UNITS, dzBuild, dzLessons, dzAsk};');
let bad = 0; const log = (...a) => { bad++; if(bad < 25) console.log(...a); };
const seenQ = {};
for(const q of T.SB){
  const k = q.t + '|' + q.q; if(seenQ[k]) log('DUP', q.id, seenQ[k], q.q); seenQ[k] = q.id;
  if(q.t === 'tf'){ if(typeof q.a !== 'boolean' || !q.ex) log('TF', q.id); continue; }
  if(!Array.isArray(q.o) || q.o.length < 3 || q.a !== 0 || new Set(q.o).size !== q.o.length) log('OPTS', q.id, q.o);
  if(q.o.some(o => !o || /undefined/.test(o))) log('EMPTY', q.id);
  if(['mc', 'fill'].includes(q.t) && !q.ex) log('NOEX', q.id);
  if(q.t === 'fill' && !q.q.includes('……')) log('BLANK', q.id, q.q);
  if(q.t === 'mc' && !q.q.includes('……') && !/[؟?]$/.test(q.q)) log('MCQ', q.id, q.q);
}
const need = {mc: 3, why: 2, fill: 3, def: 2, tf: 3};
for(const U of T.SOC_UNITS) U.ls.forEach((_, i) => { const L = T.SB.filter(x => x.u === U.n && x.l === i + 1), c = t => L.filter(x => x.t === t).length;
  Object.entries(need).forEach(([t, n]) => { if(c(t) < n) log('POOL', U.n, i + 1, t, c(t)); }); if(c('term') + c('rel') < 2) log('POOL', U.n, i + 1, 'term/rel');
  console.log(`unit ${U.n} lesson ${i + 1}: ${L.length} questions (mc ${c('mc')}, fill ${c('fill')}, tf ${c('tf')}, why ${c('why')}, def ${c('def')}, term ${c('term')}, rel ${c('rel')})`); });
const keys = ['f', 'u1', 'u2', 'u3', 'c2', 'c3', ...T.SOC_UNITS.flatMap(U => U.ls.map((_, i) => `l${U.n}${i + 1}`))];
let papers = 0;
for(let r = 0; r < 300; r++) for(const key of keys){ const P = T.dzBuild(T.dzLessons(key)); papers++;
  if(P.length !== 15) log('LEN', key, P.length);
  if(new Set(P.map(q => q.id)).size !== P.length) log('REPEAT', key);
  P.forEach(q => { if(q.ai < 0 || q.ai >= q.opts.length) log('AI', q.id); if(!T.dzAsk(q)) log('ASK', q.id); });
  if(key === 'f' && r === 0){ const us = new Set(P.map(q => q.u)); if(us.size < 3) log('FINAL-UNITS', [...us]); } }
console.log(`${T.SB.length} questions, ${papers} papers, problems: ${bad}`); process.exit(bad ? 1 : 0);
