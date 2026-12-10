const {chromium} = require('playwright'); const W = ms => new Promise(r => setTimeout(r, ms));
const MODE = process.argv[2] || 'claude';
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 390, height: 844}}); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(mode => {
    window.__calls = [];
    const sample = async (input, opts) => ({text: ''});
    sample.limits = async () => mode === 'claude' ? {images: {maxCount: 5, maxBytes: 5e6, mediaTypes: ['image/jpeg']}} : {};
    sample.json = async (input, opts) => { window.__calls.push({imgs: opts && opts.images ? opts.images.length : 0, input: String(input).slice(0, 60)}); await new Promise(r => setTimeout(r, 300));
      if(opts && opts.images) return {title: 'Unit 4 Words', note: '', words: [{en: 'pencil', ar: 'قلم رصاص', e: '✏️', ex: 'I write with a pencil.'}, {en: 'Backpack', ar: 'شنطة ضهر', e: '🎒', ex: 'My backpack is blue.'}, {en: 'library', ar: 'مكتبة', e: '📚', ex: 'We read in the library.'}, {en: 'fire truck', ar: 'عربية مطافي', e: '🚒', ex: 'The fire truck is red.'}, {en: 'نص', ar: 'x'}, {en: 'pencil', ar: 'dup'}]};
      return {words: [{en: 'eraser', ar: 'أستيكة', e: '🧽', ex: 'Use the eraser.'}, {en: 'notebook', ar: 'كشكول', e: '📓', ex: 'Open your notebook.'}]}; };
    window.claude = {use: async n => n === 'sample' ? (mode === 'none' ? null : sample) : null};
  }, MODE);
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mishmish_sound', 'false'); localStorage.setItem('mishmish_bank', JSON.stringify({pin: '1234'})); }); await p.reload(); await W(800);
  const out = {push: x => console.log(x)}; const txt = async sel => (await p.$eval(sel, e => e.innerText).catch(() => '∅')).replace(/\s+/g, ' ').slice(0, 160);
  await p.click('[data-world="en"]'); await W(400);
  out.push('door: ' + await txt('#hwDoor'));
  await p.click('#hwDoor'); await W(500); out.push('home: ' + await txt('.hw-head'));
  out.push('snap btn: ' + await txt('#hwSnap') + ' disabled=' + await p.$eval('#hwSnap', e => e.disabled));
  if(MODE === 'claude'){
    await p.click('#hwSnap'); await W(300);
    await p.setInputFiles('#hwGal', ['page.jpg', 'page.jpg']); await W(800);
    out.push('shots: ' + await p.$$eval('.hw-shot', x => x.length));
    await p.click('[data-rm="1"]'); await W(200); out.push('after remove: ' + await p.$$eval('.hw-shot', x => x.length));
    await p.click('#hwRead'); await W(100); out.push('status: ' + await txt('#hwStatus')); await W(900);
    out.push('calls: ' + JSON.stringify(await p.evaluate(() => window.__calls)));
    out.push('review rows: ' + await p.$$eval('.hw-row', rs => rs.map(r => [...r.querySelectorAll('input')].map(i => i.value).join('|')).join(' ; ')));
    await p.click('#hwAddW'); await W(150); await p.fill('.hw-row:last-child [data-f="en"]', 'ruler'); await p.fill('.hw-row:last-child [data-f="ar"]', 'مسطرة');
    await p.click('#hwSave'); await W(600);
  } else {
    await p.click('#hwType'); await W(300);
    await p.fill('#hwBox', 'eraser = أستيكة\nnotebook\nPencil - قلم'); await p.click('#hwNext'); await W(700);
    out.push('typed rows: ' + await p.$$eval('.hw-row', rs => rs.map(r => [...r.querySelectorAll('input')].map(i => i.value).join('|')).join(' ; ')));
    out.push('fill btn hidden: ' + await p.$eval('#hwFill', e => e.hidden));
    await p.click('#hwSave'); await W(600);
  }
  out.push('list: ' + await txt('.unit-head')); out.push('tiles: ' + await p.$$eval('.hw-grid .wtile .en', x => x.map(e => e.textContent).join(',')));
  out.push('examples: ' + await p.$$eval('.hw-ex', x => x.length));
  await p.click('#hwPlant'); await W(500); out.push('plant: ' + await txt('.g-head')); await p.click('#pkGo'); await W(500); out.push('plant run: ' + await txt('.g-head'));
  await p.click('#backBtn'); await W(300); await p.click('#backBtn'); await W(300); out.push('back -> ' + await txt('.unit-head'));
  await p.click('#hwGym'); await W(400); out.push('gym: ' + await txt('.wg-words')); await p.click('[data-wg="steps"]'); await W(400); out.push('steps: ' + await txt('.g-head'));
  await p.click('#backBtn'); await W(300); await p.click('#backBtn'); await W(300);
  await p.click('#hwQuiz'); await W(500); out.push('quiz: ' + await txt('.stage'));
  // answer the quiz fully by clicking options until finish
  for(let i = 0; i < 0; i++){ const done = await p.$('.result, .finish, #again'); if(done) break; const o = await p.$('.opt:not([disabled])'); if(o){ await o.click().catch(() => {}); } await W(1300); const nb = await p.$('#next:not([disabled])'); if(nb) await nb.click().catch(() => {}); }
  out.push('after quiz: ' + await txt('section'));
  await p.reload(); await W(800); await p.click('[data-world="en"]'); await W(400); out.push('door after reload: ' + await txt('#hwDoor'));
  await p.click('#hwDoor'); await W(400); out.push('cards: ' + await txt('.hw-lists'));
  await p.click('[data-hwl]'); await W(400);
  await p.click('#hwDelB'); await W(300); for(const k of '1234'){ await p.evaluate(k => document.querySelector(`.pin-pad [data-p="${k}"]`).click(), k); await W(60); } await W(700);
  out.push('after delete: ' + await txt('section'));
  await p.goto('http://127.0.0.1:8765/index.html'); await W(600); await p.click('[data-world="en"]'); await W(300); await p.click('#bookDoor'); await W(300);
  out.push('book ok: ' + !!(await p.$('[data-unit]')));
  console.log('errors', errs); await b.close(); })();
