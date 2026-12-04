#!/usr/bin/env python3
"""Tạo file âm thanh cho bảng IPA (app/audio/ipa/*.mp3) bằng espeak-ng + ffmpeg.

Cần: espeak-ng, ffmpeg.  Chạy: python3 tools/gen-ipa-audio.py
Tên file = mã Unicode của ký hiệu, ví dụ /iː/ -> 69-2d0.mp3 (xem ipaAudioUrl trong app/js/audio.js).
Danh sách âm và phoneme espeak (Kirshenbaum) nằm trong tools/ipa-phonemes.txt.
"""
import os, subprocess, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'app', 'audio', 'ipa')
MAP = os.path.join(ROOT, 'tools', 'ipa-phonemes.txt')
FRICATIVES = {'f', 'v', 'T', 'D', 's', 'z', 'S', 'Z'}  # kéo dài cho dễ nghe
TRIM = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'


def run(*args):
    subprocess.run(list(args), stdin=subprocess.DEVNULL, check=True, capture_output=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for line in open(MAP, encoding='utf8'):
            if not line.strip():
                continue
            sym, ph = line.split()
            name = '-'.join('%x' % ord(c) for c in sym)
            wav = os.path.join(tmp, name + '.wav')
            run('espeak-ng', '-v', 'en-gb', '-s', '100', '-w', wav, f'[[{ph}]]')
            filt = TRIM + (',atempo=0.5,atempo=0.5' if ph in FRICATIVES else '') + ',loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.15,adelay=60'
            run('ffmpeg', '-nostdin', '-y', '-i', wav, '-af', filt, '-ac', '1', '-ar', '22050', '-b:a', '48k', os.path.join(OUT, name + '.mp3'))
            print(sym, '->', name + '.mp3')


if __name__ == '__main__':
    main()
