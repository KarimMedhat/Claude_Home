"""Install the Leda recordings of the game's runtime + data sentences (voice_todo/leda_sentences_all.csv, audio/<id>.mp3).
They replace the temporary sentence voice: the psen map and the ps_N chunks are removed; clips go into ve chunks ld_N and the
'sen' map (recorded Leda sentences), keyed by the normalized line text.  usage: install_leda_sentences.py GAME AUDIO_DIR"""
import sys, os, re, csv, json
GAME, AUD = sys.argv[1:3]
def norm(t): t = t.lower().replace('’', "'").replace('‘', "'"); return re.sub(r'\s+', ' ', re.sub(r"[^a-z' ]+", ' ', t)).strip()
vi = json.load(open(os.path.join(GAME, 've', 've-index.json')))
for ch in [c for c in vi['chunks'] if c.startswith('ps_') or c.startswith('ld_')]:
    del vi['chunks'][ch]
    try: os.remove(os.path.join(GAME, 've', ch + '.mp3'))
    except FileNotFoundError: pass
vi.pop('psen', None)
rows = list(csv.DictReader(open(os.path.join(GAME, 'voice_todo', 'leda_sentences_all.csv'), encoding='utf-8')))
chunks, buf, ix, n = [], b'', {}, 0
for r in rows:
    k = norm(r['text']); c = open(os.path.join(AUD, r['id'] + '.mp3'), 'rb').read()
    if not k or not c: continue
    if len(buf) + len(c) > 2_000_000 and buf: chunks.append((buf, ix)); buf, ix = b'', {}
    cid = 'LD-' + r['id']; ix[cid] = [len(buf), len(c)]; buf += c; vi['sen'][k] = cid; n += 1
if buf: chunks.append((buf, ix))
for i, (b, ix) in enumerate(chunks, 1):
    open(os.path.join(GAME, 've', f'ld_{i}.mp3'), 'wb').write(b); vi['chunks'][f'ld_{i}'] = ix
json.dump(vi, open(os.path.join(GAME, 've', 've-index.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
print('clips', n, 'chunks', len(chunks), 'sen total', len(vi['sen']))
