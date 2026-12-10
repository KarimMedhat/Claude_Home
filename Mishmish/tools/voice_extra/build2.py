import sys, os, re, json, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build
from concurrent.futures import ProcessPoolExecutor
if __name__ == '__main__':
    import wordfreq
    from english_words import get_english_words_set
    GAME = build.GAME; web = get_english_words_set(['web2'], lower=True)
    def ok(w):
        if w in web: return True
        for suf, rep in (('s',''),('es',''),('ies','y'),('ed',''),('ed','e'),('ing',''),('ing','e'),('er',''),('ers',''),('ers','e')):
            if w.endswith(suf) and (w[:-len(suf)] + rep) in web: return True
        return False
    BAD = set('genital genitals erotic orgasm masturbation nipple nipples horny semen condom condoms tits boob boobs anal fucks fucker sexual sexually rapist raped porno slutty whores dildo'.split())
    have = set()
    for f in os.listdir(os.path.join(GAME, 'voice')):
        if re.fullmatch(r'v_[a-z]\.json', f): have |= set(json.load(open(os.path.join(GAME, 'voice', f))))
    have |= set(json.load(open(os.path.join(GAME, 've', 've-index.json')))['lex'])
    wx = {}
    for f in os.listdir(os.path.join(GAME, 'wx')): wx[f[:-5]] = json.load(open(os.path.join(GAME, 'wx', f)))
    for d in wx.values(): have |= set(d)
    L = wordfreq.top_n_list('en', 50000)
    words = [w for w in L[16000:50000] if re.fullmatch('[a-z]{3,}', w) and ok(w) and w not in have and w not in BAD]
    print('extra words', len(words), flush=True)
    with ProcessPoolExecutor(4) as ex: clips = list(ex.map(build.syn, [(w, 1.1) for w in words], chunksize=64))
    for w, c in zip(words, clips): wx.setdefault(w[:2], {})[w] = base64.b64encode(c).decode()
    for g, d in wx.items(): json.dump(d, open(os.path.join(GAME, 'wx', g + '.json'), 'w'), separators=(',', ':'))
    print('done', len(wx), sum(len(c) for c in clips), flush=True)
