import os, json, sys
G = sys.argv[1]; d = os.path.join(G, 'wx'); TARGET = 1_700_000
prefs = sorted(f[:-7] for f in os.listdir(d) if f.endswith('.i.json') and not f.startswith('g'))
groups, cur, size = [], [], 0
for p in prefs:
    s = os.path.getsize(os.path.join(d, p + '.mp3'))
    if cur and size + s > TARGET: groups.append(cur); cur, size = [], 0
    cur.append(p); size += s
if cur: groups.append(cur)
mp = {}
for i, g in enumerate(groups, 1):
    name = f'g{i:02d}'; blob, ix = b'', {}
    for p in g:
        b = open(os.path.join(d, p + '.mp3'), 'rb').read(); pix = json.load(open(os.path.join(d, p + '.i.json')))
        for w, (o, l) in pix.items(): ix[w] = [len(blob) + o, l]
        blob += b; mp[p] = name
    open(os.path.join(d, name + '.mp3'), 'wb').write(blob); json.dump(ix, open(os.path.join(d, name + '.i.json'), 'w'), separators=(',', ':'))
for p in prefs: os.remove(os.path.join(d, p + '.mp3')); os.remove(os.path.join(d, p + '.i.json'))
json.dump(mp, open(os.path.join(d, 'map.json'), 'w'), separators=(',', ':'))
print(len(groups), 'groups', max(os.path.getsize(os.path.join(d, f'g{i:02d}.mp3')) for i in range(1, len(groups)+1)))
