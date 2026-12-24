# TC-216: Observe only status changes and times for one three-photo task.
# From the repo root, run python3 <run dir>/tools/observe-music-timing.py 1
# before Generate, with a different index (1 to 5) on each trial.
# Reads the app cache without writing it or retaining any session credentials.
import datetime as dt
import json
import pathlib
import subprocess
import sys
import time

run = pathlib.Path(__file__).resolve().parents[1]
serial = (run / '.serial').read_text().strip()
cache = '/sdcard/Android/data/com.cyberlink.powerdirector.DRA140225_01/files/AIMusicGenerator/Cache/ai_music_generator_task_cache.json'
index = int(sys.argv[1])
assert 1 <= index <= 5
target = run / 'files' / f'TC-216-{index}-times.jsonl'


def read_cache():
    payload = subprocess.check_output(['adb', '-s', serial, 'shell', 'cat', cache], timeout=8)
    tasks = json.loads(payload)
    return max(tasks, key=lambda t: t['taskCreatedTimestamp'])


last = read_cache()['taskCreatedTimestamp']
state = None
deadline = time.monotonic() + 420
with target.open('x') as out:
    print('Watching for a new task', flush=True)
    while time.monotonic() < deadline:
        time.sleep(.25 if state is None else .55)
        try:
            task = read_cache()
        except json.JSONDecodeError:
            continue
        if task['taskCreatedTimestamp'] <= last:
            continue
        model = task['lyria3Run']
        if (model['referenceImageCount'], model['requestedSongCount'], model['durationSeconds']) != (3, 1, 90):
            sys.exit('Unexpected settings in the new task')
        song, = model['songs']
        if song['status'] == state:
            continue
        state = song['status']
        if not state.replace('_', '').isalpha() or len(state) > 30:
            sys.exit('Unknown status format')
        row = dict(index=index, observed=dt.datetime.now(dt.timezone.utc).isoformat(),
                   created=task['taskCreatedTimestamp'], sessionCreated=task['sessionCreatedTimestamp'],
                   images=model['referenceImageCount'], promptChars=len(model['prompt']),
                   status=state, durationMs=song['durationMillis'])
        print(json.dumps(row), file=out, flush=True)
        print(row, flush=True)
        if state == 'DONE':
            break
        if 'FAIL' in state or 'ERROR' in state:
            sys.exit('Generation did not complete')
    else:
        sys.exit('Task observation timed out')
