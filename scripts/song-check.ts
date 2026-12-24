// Offline QA analysis of local songs, promoted from song-check.py and voice-pitch.py.
// Needs ffmpeg and the existing Whisper venv and cached MLX model. Emits one JSON line per file.
// KF-010/011: language, no-speech and word timing can all be wrong on music. Pitch near 330 Hz,
// or similar inside and between words, needs listening. No transcript, audio or verdict is emitted.
import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { STATE_HOME } from './lib/legacy-names.ts';

const usage = `Usage: node scripts/song-check.ts [--force hi,en] [--windows] <file> [...]
  --force    Compare forced Whisper language codes (e.g. hi,en or ms,id). Includes --windows.
  --windows  Also check 15 s windows every 10 s without forcing a language.
Hindi and Malay still need speaker confirmation. Pitch alone cannot identify the singer.`;
const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  force: { type: 'string' }, windows: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
} });
if (values.help) { console.log(usage); process.exit(0); }
const forced = values.force?.split(',') ?? [];
if (!positionals.length || forced.some(code => !/^[a-z]{2,3}$/.test(code))) {
  console.error(usage); process.exit(2);
}
const files = positionals.map(file => resolve(file));
for (const file of files) {
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    console.error(`Expected a local audio file: ${file}`); process.exit(2);
  }
}
const python = join(STATE_HOME, 'whisper', 'venv', 'bin', 'python');
const py = String.raw`
import json, re, subprocess, sys
from pathlib import Path
import librosa, mlx.core as mx, mlx_whisper, numpy as np
from huggingface_hub import try_to_load_from_cache
from mlx_whisper.audio import SAMPLE_RATE, N_FRAMES, log_mel_spectrogram, pad_or_trim
from mlx_whisper.tokenizer import LANGUAGES
from mlx_whisper.transcribe import ModelHolder

options = json.loads(sys.argv[1])
for code in options['forced']:
    if code not in LANGUAGES:
        sys.exit('Unknown Whisper language: ' + code)
repo = 'mlx-community/whisper-large-v3-turbo'
config = try_to_load_from_cache(repo, 'config.json')
if not isinstance(config, str) or not Path(config).with_name('weights.safetensors').is_file():
    sys.exit('Missing cached MLX model: ' + repo)
model_path = str(Path(config).parent)
model = ModelHolder.get_model(model_path, mx.float16)

def decode(file, rate, channels, fmt):
    args = ['ffmpeg', '-nostdin', '-v', 'error', '-protocol_whitelist', 'file', '-i', file,
            '-f', fmt, '-ac', str(channels), '-ar', str(rate), '-']
    return subprocess.run(args, stdout=subprocess.PIPE, check=True).stdout

def detect(audio):
    mel = log_mel_spectrogram(mx.array(audio), n_mels=model.dims.n_mels)
    _, scores = model.detect_language(pad_or_trim(mel, N_FRAMES, axis=-2).astype(mx.float16))
    return scores

def top(scores):
    return {k: round(float(scores[k]), 4) for k in sorted(scores, key=scores.get, reverse=True)[:3]}

def read(audio, **kwargs):
    return mlx_whisper.transcribe(audio, path_or_hf_repo=model_path, condition_on_previous_text=False, **kwargs)

def summary(result):
    segments = result['segments']
    def mean(key):
        # Forced decoding can produce NaN when the language does not fit the song.
        if not segments:
            return None
        value = float(np.mean([s[key] for s in segments]))
        return round(value, 4) if np.isfinite(value) else None
    text = result['text'].strip().casefold()
    terms = set(re.findall(r'\w+', text))
    return dict(language=result['language'], segments=len(segments), characters=len(text),
                mean_no_speech=mean('no_speech_prob'), mean_logprob=mean('avg_logprob'),
                malay_marker_count=len(terms & {'hujung', 'tingkap', 'kurnia'}))

def stats(hz):
    out = dict(frames=len(hz))
    if len(hz) >= 15:
        lo, median, hi = np.percentile(hz, [25, 50, 75])
        out.update(median_hz=round(median), iqr_hz=[round(lo), round(hi)],
                   below_165_pct=round(np.mean(hz < 165)*100), above_200_pct=round(np.mean(hz > 200)*100))
    return out

def pitch(file, words):
    # Keep the stereo centre and suppress repeating accompaniment before measuring word intervals.
    sr = 22050
    stereo = np.frombuffer(decode(file, sr, 2, 'f32le'), np.float32).reshape(-1, 2).T
    left, right = librosa.stft(stereo)
    mid, side = (left + right) / 2, (left - right) / 2
    centre = np.abs(mid)**2 / (np.abs(mid)**2 + 4*np.abs(side)**2 + 1e-9)
    mag = np.abs(mid) * centre
    width = int(librosa.time_to_frames(2, sr=sr))
    if mag.shape[1] <= 2 * width:
        return dict(unavailable='Too short for background separation')
    bg = np.minimum(mag, librosa.decompose.nn_filter(mag, aggregate=np.median, metric='cosine', width=width))
    mask = librosa.util.softmask(mag - bg, 4 * bg, power=2)
    mask[librosa.fft_frequencies(sr=sr) < 90] = 0
    voice = librosa.istft(mid * centre * mask, length=stereo.shape[1])
    f0, _, prob = librosa.pyin(voice, fmin=85, fmax=700, sr=sr)
    times = librosa.times_like(f0, sr=sr)
    inside = np.zeros(len(times), bool)
    for word in words:
        inside |= (times >= word['start']) & (times <= word['end'])
    ok = np.isfinite(f0) & (prob > .3)
    return dict(timed_words=len(words), in_words=stats(f0[ok & inside]), between_words=stats(f0[ok & ~inside]))

for file in sys.argv[2:]:
    audio = np.frombuffer(decode(file, SAMPLE_RATE, 1, 's16le'), np.int16).astype(np.float32) / 32768
    length = len(audio) / SAMPLE_RATE
    if not length:
        sys.exit('No decoded samples: ' + file)
    def clip(start, seconds):
        return audio[start * SAMPLE_RATE : (start + seconds) * SAMPLE_RATE]
    starts = sorted({0, int(max(0, length / 2 - 15)), int(max(0, length - 30))})
    scores = [detect(clip(s, 30)) for s in starts]
    average = {k: sum(row[k] for row in scores) / len(scores) for k in scores[0]}
    out = dict(file=Path(file).name, seconds=round(length, 3), language_scores=top(average), auto=summary(read(audio)))
    timed = read(audio, word_timestamps=True)
    out['pitch'] = pitch(file, [w for s in timed['segments'] for w in s.get('words', [])])
    if options['forced']:
        out['forced'] = {code: summary(read(audio, language=code)) for code in options['forced']}
    if options['windows']:
        out['windows'] = []
        for start in range(0, max(1, int(length) - 5), 10):
            window = clip(start, 15)
            out['windows'].append(dict(start=start, end=min(start + 15, out['seconds']),
                                       language_scores=top(detect(window)), **summary(read(window))))
    print(json.dumps(out, allow_nan=False), flush=True)
`;
const options = { forced, windows: !!values.windows || forced.length > 0 };
const result = spawnSync(python, ['-I', '-B', '-c', py, JSON.stringify(options), ...files], {
  stdio: 'inherit', env: { ...process.env, HF_HUB_OFFLINE: '1', HF_HUB_DISABLE_TELEMETRY: '1' },
});
if (result.error) console.error(`Cannot start Whisper venv: ${result.error.message}`);
process.exitCode = result.status ?? 1;
