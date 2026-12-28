/* a phone whose account may read the shared progress but not write it (outside account + public link):
   it must say so, keep its stars on the phone, and add them to the shared copy once writing is allowed */
const {chromium} = require('playwright'); const W = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch(); const docs = {}; let allow = false, writes = 0;
  const ctx = await b.newContext({viewport: {width: 390, height: 844}}); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.exposeBinding('__dbGet', (_, path) => docs[path] ? JSON.parse(JSON.stringify(docs[path])) : null);
  await p.exposeBinding('__dbSet', (_, path, data) => { if(!allow) return false; writes++; docs[path] = data; return true; });
  await p.addInitScript(() => {
    const mk = path => ({ get: async () => { const d = await window.__dbGet(path); return {exists: !!d, data: () => JSON.parse(JSON.stringify(d))}; },
      set: async d => { const ok = await window.__dbSet(path, JSON.parse(JSON.stringify(d))); if(!ok){ const e = new Error('below the write level'); e.code = 'invalid_argument'; throw e; } },
      update: async () => {}, onSnapshot(cb){ setTimeout(async () => { const d = await window.__dbGet(path); cb({exists: !!d, data: () => JSON.parse(JSON.stringify(d)), metadata: {}}); }, 50); return () => {}; } });
    window.claude = {use: async n => n === 'db' ? {doc: mk} : null}; });
  const out = [];
  await p.goto('http://127.0.0.1:8765/index.html'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mishmish_sound', 'false'); }); await p.reload(); await W(1500);
  /* Farha earns stars on this phone: the daily math practice */
  await p.click('[data-world="math"]'); await W(300); await p.click('#mDaily'); await W(300);
  const EN = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  for(let k = 0; k < 30; k++){ if(!(await p.$('#mQ'))) break; const q = EN(await p.$eval('#mQ', e => e.textContent)).replace(/ = \?$/, ''); let m, ans;
    if((m = q.match(/^(\d+) \+ \? = (\d+)$/))) ans = +m[2] - +m[1]; else if((m = q.match(/^(\d+) ([+−×]) (\d+)$/))) ans = m[2] === '+' ? +m[1] + +m[3] : m[2] === '−' ? +m[1] - +m[3] : +m[1] * +m[3]; else break;
    for(const d of String(ans)) await p.click(`.m-key[data-mk="${d}"]`); await p.click('.m-key[data-mk="✔"]'); await W(800); }
  await W(2500);
  const phoneStars = EN(await p.$eval('#starCount', e => e.textContent));
  out.push('stars on this phone ' + phoneStars + ' | read-only: state ' + await p.evaluate(() => typeof progState !== 'undefined' ? progState : '?') + ' | toast ' + await p.evaluate(() => (document.querySelector('.toast') || {}).textContent || '-') + ' | cloud doc ' + (docs['progress/farha'] ? 'written' : 'none'));
  await p.goto('http://127.0.0.1:8765/index.html'); await W(2500);
  out.push('sync line: ' + await p.evaluate(() => { const e = document.querySelector('#progSync'); return e ? e.textContent.slice(0, 70) + ' [' + e.className + ']' : 'none'; }));
  allow = true; await p.reload(); await W(3000);
  const L = docs['progress/farha'] && docs['progress/farha'].data.starLedger;
  out.push('after access given: sync line ' + await p.evaluate(() => { const e = document.querySelector('#progSync'); return e ? e.className : 'none'; }) + ' | cloud stars earned ' + (L ? Object.values(L.dev).reduce((s, x) => s + x.e, 0) : 0) + ' | writes ' + writes);
  console.log(out.join('\n')); console.log('errors', errs); await b.close(); })();
