"""Keep in wx/ only the extra word clips for words that appear in the game (index.html text and the recorded sentence lists),
regrouped into a few k<NN> files (the artifact has a 256 MB limit). usage: trim_wx.py GAME"""
import os, re, json, csv, sys
G = sys.argv[1]; d = os.path.join(G, 'wx'); TARGET = 1_700_000
tok = lambda t: set(re.findall(r"[a-z]+(?:'[a-z]+)?", t.lower()))
toks = tok(open(os.path.join(G, 'index.html'), encoding='utf-8').read())
for r in csv.DictReader(open(os.path.join(G, 'voice_todo', 'leda_sentences_all.csv'), encoding='utf-8')): toks |= tok(r['text'])
toks |= tok(open(os.path.join(G, 'tools', 'voice_extra', 'sent_all.json')).read())
olds = sorted(f[:-7] for f in os.listdir(d) if f.endswith('.i.json'))
clips = {}
for g in olds:
    blob = open(os.path.join(d, g + '.mp3'), 'rb').read()
    for w, (o, l) in json.load(open(os.path.join(d, g + '.i.json'))).items():
        if w in toks or re.sub(r"'s$", '', w) in toks: clips[w] = blob[o:o + l]
words = sorted(clips); groups, cur, size = [], [], 0
for w in words:
    if cur and size + len(clips[w]) > TARGET and w[:2] != cur[-1][:2]: groups.append(cur); cur, size = [], 0
    cur.append(w); size += len(clips[w])
if cur: groups.append(cur)
for g in olds: os.remove(os.path.join(d, g + '.mp3')); os.remove(os.path.join(d, g + '.i.json'))
mp = {}
for i, ws in enumerate(groups, 1):
    name = f'k{i:02d}'; blob, ix = b'', {}
    for w in ws: ix[w] = [len(blob), len(clips[w])]; blob += clips[w]; mp[w[:2]] = name
    open(os.path.join(d, name + '.mp3'), 'wb').write(blob); json.dump(ix, open(os.path.join(d, name + '.i.json'), 'w'), separators=(',', ':'))
json.dump(mp, open(os.path.join(d, 'map.json'), 'w'), separators=(',', ':'))
print(len(words), 'words in', len(groups), 'groups')
