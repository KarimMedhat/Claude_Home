"""Build (1) wx/<ab>.json: extra single-word clips (old Piper voice) for common English words the game has no clip for,
(2) sentence clips (same voice) for every English sentence in the game data that has no Leda recording, as ve chunks ps_N."""
import sys, os, io, re, json, wave, base64, subprocess, hashlib
from concurrent.futures import ProcessPoolExecutor
MODEL, GAME = sys.argv[1:3]; SENT, MISSING = (sys.argv[3:5] + ["", ""])[:2]
AF = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.05'
V = None
def syn(args):
    text, ls = args
    global V
    if V is None:
        from piper import PiperVoice; V = PiperVoice.load(MODEL)
    from piper import SynthesisConfig
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as wf: V.synthesize_wav(text, wf, syn_config=SynthesisConfig(length_scale=ls))
    return subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-af',AF,'-ac','1','-ar','22050','-b:a','32k','-f','mp3','pipe:1'], input=buf.getvalue(), capture_output=True, check=True).stdout
def norm(t): t = t.lower().replace('’', "'").replace('‘', "'"); return re.sub(r'\s+', ' ', re.sub(r"[^a-z' ]+", ' ', t)).strip()
if __name__ == '__main__':
    import wordfreq
    have = set()
    for f in os.listdir(os.path.join(GAME, 'voice')):
        if re.fullmatch(r'v_[a-z]\.json', f): have |= set(json.load(open(os.path.join(GAME, 'voice', f))))
    vi = json.load(open(os.path.join(GAME, 've', 've-index.json')))
    have |= set(vi['lex'])
    BAD = set('fuck fucking fucked shit sex sexy porn bitch ass dick damn hell nigga nigger pussy cock cunt whore slut gay rape drug drugs kill killed murder bullshit penis vagina boobs naked nude'.split())
    sents = json.load(open(SENT)) + [l.strip() for l in open(MISSING) if l.strip()]
    sw = set(w for s in sents for w in norm(s).replace("'s ", ' ').split())
    words = [w for w in wordfreq.top_n_list('en', 16000) if re.fullmatch(r'[a-z]{2,}', w) and w not in BAD]
    words = [w for w in dict.fromkeys(words + sorted(sw)) if re.fullmatch(r"[a-z]{2,}", w) and w not in have and w not in BAD]
    print('words to make', len(words), flush=True)
    if os.environ.get('ONLY_SENT'): words = []
    with ProcessPoolExecutor(4) as ex: clips = list(ex.map(syn, [(w, 1.1) for w in words], chunksize=64))
    os.makedirs(os.path.join(GAME, 'wx'), exist_ok=True)
    groups = {}
    for w, c in zip(words, clips): groups.setdefault(w[:2], {})[w] = base64.b64encode(c).decode()
    for g, d in ({} if os.environ.get('ONLY_SENT') else groups).items(): json.dump(d, open(os.path.join(GAME, 'wx', g + '.json'), 'w'), separators=(',', ':'))
    print('wx chunks', len(groups), sum(len(c) for c in clips), flush=True)
    # sentences
    known = set(vi.get('sen', {})) | set(vi.get('lines', {})) | set(vi['lex'])
    todo = {}
    for s in sents:
        s = re.sub(r'_{2,}', ' blank ', s).strip(); n = norm(s)
        if len(n.split()) < 2 or n in known or n in todo or '#' in s or len(s) > 600: continue
        todo[n] = re.sub(r'\bMrs\.', 'Missus', re.sub(r'\bMs\.', 'Miss', re.sub(r'\bMr\.', 'Mister', re.sub(r'\bDr\.', 'Doctor', re.sub(r'\s+', ' ', s)))))
    print('sentences to make', len(todo), flush=True)
    keys = sorted(todo)
    with ProcessPoolExecutor(4) as ex: sc = list(ex.map(syn, [(todo[k], 1.05) for k in keys], chunksize=16))
    for ch in [c for c in vi['chunks'] if c.startswith('ps_')]: del vi['chunks'][ch]
    vi['psen'] = {}; cur, blob, n = None, b'', 0
    def flush():
        global blob, n
    chunks, buf, ix = [], b'', {}
    for k, c in zip(keys, sc):
        if len(buf) + len(c) > 900_000 and buf: chunks.append((buf, ix)); buf, ix = b'', {}
        cid = 'PS-' + hashlib.md5(k.encode()).hexdigest()[:10]
        ix[cid] = [len(buf), len(c)]; buf += c; vi['psen'][k] = cid
    if buf: chunks.append((buf, ix))
    for i, (b, ix) in enumerate(chunks, 1):
        open(os.path.join(GAME, 've', f'ps_{i}.mp3'), 'wb').write(b); vi['chunks'][f'ps_{i}'] = ix
    json.dump(vi, open(os.path.join(GAME, 've', 've-index.json'), 'w'), separators=(',', ':'), ensure_ascii=False)
    print('sentence chunks', len(chunks), sum(len(c) for c in sc), flush=True)
