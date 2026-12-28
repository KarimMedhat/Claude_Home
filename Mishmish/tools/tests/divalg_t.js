/* Division explanations check (no browser): runs both step engines from index.html on the book's examples
   and on many new problems; every walk must end with the right quotient and remainder and readable text. */
const h = require('fs').readFileSync(__dirname + '/../../index.html', 'utf8');
const s = h.slice(h.indexOf('/* ============ MATH: explaining the division'), h.indexOf('/* ---- drawing ---- */', h.indexOf('/* ============ MATH: explaining the division')));
const X = t => `<bdi>${t}</bdi>`, ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), rand = a => a[Math.floor(Math.random() * a.length)];
const mxF = n => n.toLocaleString('en-US'), mxE = t => t, MV = {};
eval(s + ';globalThis.T = {dvEngine, dvMake, DV_BOOK};');
let bad = 0;
const run = (alg, n, d) => { const E = T.dvEngine(alg, n, d); let k = 0, A;
  while((A = E.ask()) && k++ < 80){ if(/undefined|NaN/.test(A.say + A.ask + A.hint)){ bad++; console.log('TEXT', alg, n, d, A.say); } E.put(A.a); }
  if(E.q !== Math.floor(n / d) || E.r !== n % d){ bad++; console.log('WRONG', alg, n, d, E.q, E.r); } return E; };
for(const a of ['p', 's']) T.DV_BOOK[a].forEach(([n, d]) => run(a, n, d));
for(let t = 0; t < 10000; t++){ const a = t % 2 ? 'p' : 's'; run(a, ...T.dvMake(a)); }
console.log(`division walks: problems ${bad}`); process.exit(bad ? 1 : 0);
