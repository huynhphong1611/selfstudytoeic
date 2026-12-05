import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickVoice } from '../app/js/speech.js';

const V = (name, lang, extra = {}) => ({ name, lang, localService: true, default: false, ...extra });
const iosVoices = [
  V('Aaron', 'en-US'), V('Fred', 'en-US'), V('Samantha', 'en-US', { default: true }),
  V('Daniel', 'en-GB'), V('Karen', 'en-AU'), V('Siri Voice', 'en-US', { localService: false }),
];

test('iOS: không chỉ định giọng khi không có giọng mặc định phù hợp (để iOS tự chọn)', () => {
  assert.equal(pickVoice([V('Aaron', 'en-US')], 'en-US', undefined, true), null);
});
test('iOS: dùng giọng mặc định của ngôn ngữ nếu có', () => {
  assert.equal(pickVoice(iosVoices, 'en-US', undefined, true).name, 'Samantha');
});
test('iOS: chọn giọng nam/nữ theo tên, chỉ giọng có sẵn trên máy', () => {
  assert.equal(pickVoice(iosVoices, 'en-US', 'W', true).name, 'Samantha');
  assert.equal(pickVoice(iosVoices, 'en-US', 'M', true).name, 'Aaron');
  assert.equal(pickVoice([V('Siri Voice', 'en-US', { localService: false })], 'en-US', 'W', true), null);
});
test('iOS: giọng Anh/Úc', () => {
  assert.equal(pickVoice(iosVoices, 'en-GB', 'M', true).name, 'Daniel');
  assert.equal(pickVoice(iosVoices, 'en-AU', 'W', true).name, 'Karen');
  assert.equal(pickVoice(iosVoices, 'en-AU', 'M', true), null);
});
test('desktop: luôn trả về một giọng nếu có', () => {
  assert.ok(pickVoice([V('Google US English', 'en-US')], 'en-US', 'M', false));
  assert.equal(pickVoice([], 'en-US', undefined, false), null);
});
