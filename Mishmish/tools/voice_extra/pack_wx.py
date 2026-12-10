import os, json, base64, sys
G = sys.argv[1]; d = os.path.join(G, 'wx'); n = 0; tot = 0
for f in sorted(os.listdir(d)):
    if not f.endswith('.json') or f.endswith('.i.json'): continue
    src = json.load(open(os.path.join(d, f))); g = f[:-5]
    if not src: os.remove(os.path.join(d, f)); continue
    blob, ix = b'', {}
    for w in sorted(src):
        b = base64.b64decode(src[w]); ix[w] = [len(blob), len(b)]; blob += b
    open(os.path.join(d, g + '.mp3'), 'wb').write(blob); json.dump(ix, open(os.path.join(d, g + '.i.json'), 'w'), separators=(',', ':'))
    os.remove(os.path.join(d, f)); n += len(ix); tot += len(blob)
print(n, 'words', tot)
