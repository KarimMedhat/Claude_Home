"""Listen to every division clip with Whisper and compare with its line (a low score means a lost or wrong word)."""
import json, os, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
D = os.path.dirname(os.path.abspath(__file__))
asr = WhisperModel('small', device='cpu', compute_type='int8')
strip = lambda t: ''.join(c for c in t if not ('\u064b' <= c <= '\u0652'))
norm = lambda t: ''.join(c for c in strip(t).replace('ة', 'ه').replace('ى', 'ي').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا') if c.isalpha() or c == ' ')
res = []
wav = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, np.float32)
for cid, txt in json.load(open(os.path.join(D, 'lines.json'), encoding='utf-8')):
    heard = ' '.join(s.text.strip() for s in asr.transcribe(wav(os.path.join(D, 'out', cid + '.mp3')), language='ar', beam_size=5)[0])
    sc = difflib.SequenceMatcher(None, norm(txt), norm(heard)).ratio(); res.append((sc, cid, heard))
    print(f'{sc:.2f} {cid} | {heard}', flush=True)
print('lowest:', sorted(res)[:6])
