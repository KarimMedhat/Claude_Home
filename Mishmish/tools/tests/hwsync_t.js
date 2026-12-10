const {chromium} = require('playwright'); const W = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 390, height: 844}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const now = Date.now();
    const docs = {'progress/farha': {data: {hw: {x1: {id: 'x1', t0: now - 1000, ts: now - 1000, title: 'Cloud Words', words: [{en: 'giraffe', ar: 'زرافة', e: '🦒', ex: 'The giraffe is tall.'}, {en: 'hippo', ar: 'فرس النهر', e: '🦛'}]}}}, ts: {hw: now - 1000}, resetTs: 0}};
    window.__written = [];
    const deep = o => { Object.freeze(o); Object.values(o).forEach(v => { if(v && typeof v === 'object') deep(v); }); return o; };
    const mk = path => ({onSnapshot(cb){ setTimeout(() => cb({exists: docs[path] != null, data: () => deep(JSON.parse(JSON.stringify(docs[path] || {}))), metadata: {}}), 80); return () => {}; },
      get: async () => ({exists: docs[path] != null, data: () => deep(JSON.parse(JSON.stringify(docs[path] || {})))}), set: async d => { docs[path] = JSON.parse(JSON.stringify(d)); window.__written.push(path); }, update: async d => { Object.assign(docs[path] = docs[path] || {}, d); }});
    window.claude = {use: async n => n === 'db' ? {doc: mk} : null}; });
  await p.goto('http://127.0.0.1:8765/index.html'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mishmish_sound', 'false'); localStorage.setItem('mishmish_hw', JSON.stringify({l1: {id: 'l1', t0: Date.now(), ts: Date.now(), title: 'Phone Words', words: [{en: 'kangaroo', ar: 'كنغر', e: '🦘'}]}})); localStorage.setItem('mishmish_sync_meta', JSON.stringify({ts: {hw: Date.now()}, resetTs: 0, joined: true})); }); await p.reload(); await W(2500);
  await p.click('[data-world="en"]'); await W(500); console.log('door:', (await p.$eval('#hwDoor', e => e.innerText)).replace(/\s+/g, ' '));
  await p.click('#hwDoor'); await W(500); console.log('cards:', (await p.$$eval('[data-hwl]', x => x.map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 60)))).join(' | '));
  console.log('cloud has:', await p.evaluate(() => window.__written.length), 'errors', errs); await b.close(); })();
