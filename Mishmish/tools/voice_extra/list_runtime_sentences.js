const {chromium} = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html'); await p.evaluate(() => { localStorage.setItem('mishmish_qa_audio', 'true'); }); await p.reload(); await p.waitForTimeout(3000);
  const out = await p.evaluate(() => {
    const D = window.__EN_DATA, W = window.__WORDS, cat = {}, all = new Set();
    const add = (c, s) => { s = s.replace(/\s+/g, ' ').trim(); if(all.has(s) || window.__veFind(s)) return; all.add(s); (cat[c] = cat[c] || []).push(s); };
    const cols = D.COLORS.map(c => c.en), pal4 = ['red','blue','green','yellow'];
    const partNames = new Set(Object.values(D.PARTS).map(x => x.en));
    D.CS.forEach(s => { const sc = D.csScene(s.id); Object.values(sc.parts).forEach(pt => { partNames.add(pt[0]); const nat = pt[2].filter(n => cols.includes(n)); (nat.length ? nat : pal4).forEach(c => add('color', `Color the ${pt[0]} ${c}.`)); }); });
    Object.values(D.PARTS).forEach(pt => cols.filter(c => c !== 'white').forEach(c => add('color', `Color the ${pt.en} ${c}.`)));
    partNames.forEach(n => { add('color_fb', `This is the ${n}.`); add('color_fb', `Find the ${n}.`); });
    cols.forEach(c => { add('color_fb', `This is ${c}.`); add('color_fb', `We need ${c}.`); });
    partNames.forEach(n => cols.forEach(c => add('free_paint', `${c} ${n}`)));
    const pics = new Set(Object.values(W).filter(w => w.e && !w.abs).map(w => w.en));
    D.FAM_RAW.forEach(([id, ws]) => ws.forEach(([en]) => pics.add(en)));
    pics.forEach(w => { add('words', `This is ${w}.`); add('words', `Find ${w}.`); });
    const an = s => /^[aeiou]/i.test(s) ? 'An' : 'A';
    const items = [...D.ITEMS]; D.ROOM_ITEMS.forEach(it => { if(!items.some(x => x.id === it.id)) items.push(it); });
    items.forEach(it => { if(!it.en) return; const e = it.en;
      add('room_gift', `Surprise! ${an(e)} ${e}!`);
      if(it.slot === 'room' && it.kind !== 'wallpaper' && it.kind !== 'flooring'){ add('room_find', `Yes! The ${e}!`); add('room_find', `This is the ${e}.`); add('room_find', `Find the ${e}.`); }
      if(it.kind === 'friend') return;
      if(it.kind === 'treat') add('shop', `You bought ${e}! Mishmish says thank you!`);
      else if(it.slot === 'room'){ if(!D.egItem(it, 'bought')) add('shop', `You bought ${an(e).toLowerCase()} ${e}! Thank you!`); }
      else add('shop', `You bought ${D.PLURAL.has(it.id) || D.NO_ART.has(it.id) ? '' : /^[aeiou]/.test(e) ? 'an ' : 'a '}${e}! Thank you!`);
    });
    const SEQ = ['First','Next','Then','After that','Finally'], seen = new WeakSet();
    const walk = o => { if(!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o); if(Array.isArray(o)) return o.forEach(walk);
      if(o.t === 's' && Array.isArray(o.buckets) && Array.isArray(o.items) && !o.speak) o.items.forEach(it => Array.isArray(it) && add('grammar', `${it[0]} ${o.buckets[it[1]]}`));
      if(Array.isArray(o.steps) && o.steps.length <= 5 && o.steps.every(s => Array.isArray(s) && typeof s[1] === 'string' && /^[\x20-\x7e]+$/.test(s[1]))) o.steps.forEach((s, k) => add('grammar', `${SEQ[k]}, ${s[1]}`));
      if(o.t === 'm' && Array.isArray(o.pairs)) o.pairs.forEach(([a, b2]) => add('grammar', `${a}... ${b2}!`));
      Object.values(o).forEach(walk); };
    walk(D);
    items.forEach(it => { if(!it.en || it.price == null) return; const e = it.en, pl = D.PLURAL.has(it.id), prices = [...new Set([it.price, Math.ceil(it.price / 2)])];
      if(it.kind === 'friend'){ add('mall', `This is ${e}!`); prices.forEach(n => add('mall', `${e} costs ${n} stars.`)); return; }
      const name = pl || D.NO_ART.has(it.id) ? e : (/^[aeiou]/.test(e) ? 'an ' : 'a ') + e;
      add('mall', pl ? `They're ${name}!` : `It's ${name}!`); prices.forEach(n => add('mall_price', `${pl ? 'They cost' : 'It costs'} ${n} stars.`)); });
    { const seen2 = new WeakSet(), strip = t => t.replace(/<[^>]+>/g, '');
      const addS = (c, t) => { t = String(t).replace(/_{2,}/g, ' blank ').replace(/\s+/g, ' ').trim(); if(t && !/[؀-ۿ]/.test(t) && window.__isSentence(t)) add(c, t); };
      const w2 = o => { if(!o || typeof o !== 'object' || seen2.has(o)) return; seen2.add(o);
        if(Array.isArray(o.ex)) o.ex.forEach(e => typeof e === 'string' && addS('lesson_examples', strip(e)));
        for(const k in o){ if(k !== 'unit') w2(o[k]); } };
      w2(D);
      const ansOf = it => it.tf ? null : it.t === 'c' && typeof it.q === 'string' && Array.isArray(it.o) ? it.q.replace('___', it.o[it.a]).replace(/\s*\([^)]*\)\s*(?=[.?!]?$)/, '') : it.t === 'b' && Array.isArray(it.w) ? it.w.join(' ') : null;
      const exItems = ex => { (ex && ex.secs || []).forEach(sc => { let items = sc.items;
        if(items === 'PREP4') items = D.PREPS.map(([p]) => ({t:'c', q:`Mishmish is ___ ${p === 'between' ? 'the boxes' : 'the box'}.`, o:[p], a:0}));
        (Array.isArray(items) ? items : []).forEach(it => { if(it && it.t !== 'w'){ const a = ansOf(it); if(a) addS('exam_review', a); } }); }); };
      [...D.EXAMS, ...D.MEXAMS].forEach(exItems);
      D.PASSAGES.forEach(p => { for(let r = 0; r < 3; r++) try{ exItems(D.passageExam(p)); }catch(e){} });
      Object.values(D.BOOK).forEach(u => (u.lessons || []).forEach(l => { for(let r = 0; r < 12; r++) try{ exItems(D.lessonExam(l.id)); }catch(e){} }));
    }
    ['Mishmish Fashion','Room Shop','Food & Corner','a.m.','p.m.'].forEach(t => add('labels', t));
    add('praise', 'Great job, Farha! You are a star!'); add('praise', 'Great job! You are a star!');
    return cat;
  });
  fs.writeFileSync('dyn2.json', JSON.stringify(out, null, 1));
  for(const k in out) console.log(k, out[k].length, out[k].slice(0, 4).join(' | '));
  console.log('TOTAL', Object.values(out).flat().length, 'errors', errs); await b.close(); })();
