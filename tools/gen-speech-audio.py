#!/usr/bin/env python3
"""Tạo sẵn file âm thanh cho mọi từ/câu tiếng Anh trong app (app/audio/tts/*.mp3)
và bảng tra app/audio/clips.js. App phát các file này bằng <audio> thay vì giọng đọc
của trình duyệt (speechSynthesis hay bị im lặng trên iPhone).

Cần: node, pico2wave (gói libttspico-utils), ffmpeg.
Chạy: python3 tools/gen-speech-audio.py
Giọng nam (Part 2-4) được tạo bằng cách hạ cao độ giọng nữ của Pico.
"""
import hashlib, json, os, subprocess, tempfile, concurrent.futures as cf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'app', 'audio', 'tts')
TRIM = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'


def key(item):
    return ('M|' if item['male'] else '') + item['text']


def name(item):
    return hashlib.sha1(key(item).encode('utf8')).hexdigest()[:12] + '.mp3'


def make(item, tmp):
    out = os.path.join(OUT, name(item))
    if os.path.exists(out):
        return
    wav = os.path.join(tmp, name(item) + '.wav')
    subprocess.run(['pico2wave', '-l', 'en-US', '-w', wav, item['text']], check=True, stdin=subprocess.DEVNULL, capture_output=True)
    filt = TRIM
    if item['male']:
        filt += ',asetrate=16000*0.78,aresample=16000,atempo=1.12'
    filt += ',loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.12,adelay=40'
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-i', wav, '-af', filt, '-ac', '1', '-ar', '22050', '-b:a', '32k', out],
                   check=True, stdin=subprocess.DEVNULL, capture_output=True)
    os.remove(wav)


def main():
    items = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'collect-speech.mjs')], capture_output=True, text=True, check=True).stdout)
    os.makedirs(OUT, exist_ok=True)
    wanted = {name(i) for i in items}
    for f in os.listdir(OUT):
        if f not in wanted:
            os.remove(os.path.join(OUT, f))
    with tempfile.TemporaryDirectory() as tmp, cf.ThreadPoolExecutor(os.cpu_count() or 4) as ex:
        list(ex.map(lambda i: make(i, tmp), items))
    clips = {key(i): name(i)[:-4] for i in items}
    with open(os.path.join(ROOT, 'app', 'audio', 'clips.js'), 'w', encoding='utf8') as f:
        f.write('// Tự sinh bởi tools/gen-speech-audio.py. Không sửa tay.\n')
        f.write('// Khóa: câu tiếng Anh (thêm "M|" phía trước cho giọng nam) -> tên file trong audio/tts/\n')
        f.write('export const CLIPS = ' + json.dumps(clips, ensure_ascii=False, indent=0) + ';\n')
    print(len(items), 'clips')


if __name__ == '__main__':
    main()
