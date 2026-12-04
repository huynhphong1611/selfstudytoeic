// Phát âm cho người Việt luyện TOEIC Listening.

export const VOWELS = [
  { s: 'iː', ex: ['see', 'meeting', 'receive'], tip: 'Âm “i” kéo dài, miệng cười căng sang hai bên.' },
  { s: 'ɪ', ex: ['sit', 'business', 'minute'], tip: '“i” ngắn, thả lỏng, hơi giống “ê” nhẹ. Khác với /iː/: ship ≠ sheep.' },
  { s: 'e', ex: ['bed', 'check', 'expense'], tip: 'Giống “e” tiếng Việt nhưng miệng hơi hẹp hơn.' },
  { s: 'æ', ex: ['bag', 'manager', 'cancel'], tip: 'Mở miệng rộng như nói “e” nhưng hạ hàm xuống, lai giữa “e” và “a”.' },
  { s: 'ʌ', ex: ['cup', 'budget', 'customer'], tip: 'Gần “â” / “ơ” ngắn tiếng Việt.' },
  { s: 'ɑː', ex: ['car', 'card', 'market'], tip: '“a” dài, mở rộng miệng (giọng Mỹ có thêm âm r).' },
  { s: 'ɒ', ex: ['job', 'office', 'stock'], tip: '“o” ngắn, tròn môi (giọng Mỹ đọc gần /ɑː/).' },
  { s: 'ɔː', ex: ['call', 'order', 'board'], tip: '“o” dài, tròn môi.' },
  { s: 'ʊ', ex: ['book', 'good', 'full'], tip: '“u” ngắn, môi hơi tròn, thả lỏng.' },
  { s: 'uː', ex: ['food', 'schedule', 'review'], tip: '“u” dài, môi tròn chu ra.' },
  { s: 'ɜː', ex: ['work', 'first', 'person'], tip: '“ơ” dài (giọng Mỹ có cuộn lưỡi r).' },
  { s: 'ə', ex: ['about', 'banana', 'problem'], tip: 'Âm schwa: “ơ” rất nhẹ, xuất hiện ở âm tiết KHÔNG nhấn. Âm hay gặp nhất trong tiếng Anh.' },
];

export const DIPHTHONGS = [
  { s: 'eɪ', ex: ['day', 'pay', 'agency'], tip: 'Trượt từ “ê” sang “i”: “ây”.' },
  { s: 'aɪ', ex: ['hire', 'price', 'deadline'], tip: '“ai”.' },
  { s: 'ɔɪ', ex: ['choice', 'employ', 'avoid'], tip: '“oi”.' },
  { s: 'aʊ', ex: ['now', 'account', 'discount'], tip: '“ao”.' },
  { s: 'əʊ', ex: ['go', 'phone', 'notify'], tip: '“âu” (giọng Mỹ: /oʊ/ “ô-u”).' },
  { s: 'ɪə', ex: ['here', 'career', 'period'], tip: '“ia”.' },
  { s: 'eə', ex: ['fare', 'chair', 'repair'], tip: '“e-ơ”.' },
  { s: 'ʊə', ex: ['tour', 'sure', 'insurance'], tip: '“u-ơ”.' },
];

export const CONSONANTS = [
  { s: 'p', ex: ['price', 'shop'], tip: 'Bật hơi mạnh ở đầu từ (đặt tờ giấy trước miệng sẽ rung). Cuối từ vẫn phải bật nhẹ.' },
  { s: 'b', ex: ['book', 'job'], tip: 'Rung dây thanh. Ở cuối từ (job) đừng nuốt mất âm.' },
  { s: 't', ex: ['ticket', 'meet'], tip: 'Đầu lưỡi chạm lợi trên, bật hơi; KHÔNG đọc thành “th” tiếng Việt.' },
  { s: 'd', ex: ['desk', 'need'], tip: 'Đầu lưỡi chạm lợi trên, khác với “đ” tiếng Việt.' },
  { s: 'k', ex: ['call', 'check'], tip: 'Bật hơi ở đầu từ.' },
  { s: 'g', ex: ['goal', 'bag'], tip: 'Âm “g” rung.' },
  { s: 'f', ex: ['file', 'staff'], tip: 'Răng trên chạm môi dưới, thổi hơi.' },
  { s: 'v', ex: ['visit', 'leave'], tip: 'Như /f/ nhưng rung dây thanh. Người Việt hay đọc nhầm thành “b” hoặc bỏ âm cuối.' },
  { s: 'θ', ex: ['think', 'month'], tip: 'Đặt đầu lưỡi giữa hai hàm răng, thổi hơi (không rung). Không đọc thành “th” hay “t” tiếng Việt.' },
  { s: 'ð', ex: ['this', 'other'], tip: 'Như /θ/ nhưng rung dây thanh. Không đọc thành “d” hay “z”.' },
  { s: 's', ex: ['sale', 'price'], tip: 'Âm “x” tiếng Việt. Âm /s/ cuối từ rất quan trọng: price, prices.' },
  { s: 'z', ex: ['zone', 'please'], tip: 'Như /s/ nhưng rung, giống tiếng ong “zzz”.' },
  { s: 'ʃ', ex: ['ship', 'station'], tip: 'Chu môi, “s” nặng (giống “s” giọng Bắc đọc rõ).' },
  { s: 'ʒ', ex: ['usually', 'decision'], tip: 'Như /ʃ/ nhưng rung.' },
  { s: 'tʃ', ex: ['check', 'chair'], tip: 'Gần “ch” nhưng chu môi và bật hơi.' },
  { s: 'dʒ', ex: ['job', 'manager'], tip: 'Như /tʃ/ nhưng rung, giống “gi” mạnh.' },
  { s: 'h', ex: ['hotel', 'hire'], tip: 'Thổi hơi nhẹ.' },
  { s: 'm', ex: ['meet', 'team'], tip: 'Ngậm môi ở âm cuối.' },
  { s: 'n', ex: ['need', 'plan'], tip: 'Đầu lưỡi chạm lợi trên.' },
  { s: 'ŋ', ex: ['bring', 'meeting'], tip: 'Giống “ng” tiếng Việt; đừng thêm âm /g/ rõ phía sau.' },
  { s: 'l', ex: ['lease', 'hotel'], tip: '/l/ cuối từ (hotel, file): đầu lưỡi chạm lợi trên, nghe như “ồ”. Người Việt hay bỏ mất.' },
  { s: 'r', ex: ['report', 'very'], tip: 'Cong lưỡi về sau, KHÔNG chạm vòm miệng, không rung như “r” tiếng Việt.' },
  { s: 'w', ex: ['work', 'away'], tip: 'Chu môi tròn rồi mở ra, gần “qu”.' },
  { s: 'j', ex: ['yes', 'yield'], tip: 'Như “d” giọng Nam: “yes” = “dét”.' },
];

// Cặp tối thiểu: luyện nghe phân biệt (TOEIC Part 1-2 hay dùng từ phát âm gần giống để bẫy).
export const MINIMAL_PAIRS = [
  { topic: '/iː/ – /ɪ/', pairs: [['sheep', 'ship'], ['leave', 'live'], ['seat', 'sit'], ['feel', 'fill'], ['heat', 'hit'], ['reach', 'rich']] },
  { topic: '/æ/ – /e/', pairs: [['bad', 'bed'], ['man', 'men'], ['sat', 'set'], ['pan', 'pen'], ['bag', 'beg']] },
  { topic: '/ʌ/ – /ɑː/', pairs: [['cut', 'cart'], ['hut', 'heart'], ['much', 'march'], ['come', 'calm']] },
  { topic: '/θ/ – /s/ – /t/', pairs: [['think', 'sink'], ['thank', 'tank'], ['three', 'tree'], ['path', 'pass'], ['thick', 'tick']] },
  { topic: '/v/ – /b/', pairs: [['van', 'ban'], ['vote', 'boat'], ['very', 'berry'], ['vest', 'best']] },
  { topic: '/l/ – /r/', pairs: [['light', 'right'], ['lead', 'read'], ['collect', 'correct'], ['glass', 'grass'], ['fly', 'fry']] },
  { topic: 'Âm cuối /s/ – không /s/', pairs: [['price', 'prize'], ['place', 'plays'], ['rice', 'rise'], ['bus', 'buzz']] },
  { topic: 'Âm cuối (bị nuốt)', pairs: [['right', 'ride'], ['mate', 'made'], ['back', 'bag'], ['cap', 'cab'], ['life', 'live']] },
  { topic: 'Từ TOEIC dễ nghe nhầm', pairs: [['copy', 'coffee'], ['fifteen', 'fifty'], ['thirteen', 'thirty'], ['contract', 'contact'], ['walk', 'work'], ['file', 'fire']] },
];

export const LESSONS = [
  {
    id: 'endings',
    title: 'Âm cuối: lỗi số 1 của người Việt',
    content: `
<p>Tiếng Việt không bật âm cuối, nên người Việt thường <b>nuốt âm cuối</b> tiếng Anh. Trong TOEIC, âm cuối giúp phân biệt số ít/số nhiều, hiện tại/quá khứ và các từ gần giống (right/ride, price/prize).</p>
<h3>Đuôi -s / -es</h3>
<ul><li><b>/s/</b> sau âm vô thanh p, t, k, f, θ: <i>stops, reports, books</i></li>
<li><b>/ɪz/</b> sau s, z, ʃ, tʃ, dʒ: <i>prices, offices, changes, matches</i></li>
<li><b>/z/</b> các trường hợp còn lại: <i>calls, plans, jobs, fees</i></li></ul>
<h3>Đuôi -ed</h3>
<ul><li><b>/ɪd/</b> sau t, d: <i>wanted, needed, updated</i></li>
<li><b>/t/</b> sau âm vô thanh p, k, f, s, ʃ, tʃ: <i>stopped, worked, finished, discussed</i></li>
<li><b>/d/</b> các trường hợp còn lại: <i>called, planned, arrived, delayed</i></li></ul>
<p class="note">Bài tập: đọc to các câu ví dụ và nghe lại bằng nút 🔊, chú ý âm cuối.</p>`,
    practice: ['She works in the accounting department.', 'The prices changed last week.', 'He finished the reports and called the clients.', 'We needed more chairs for the guests.'],
  },
  {
    id: 'stress',
    title: 'Trọng âm từ (word stress)',
    content: `
<p>Nói sai trọng âm thì người nghe khó hiểu, và bạn cũng khó nghe ra từ đó trong bài Listening. Âm tiết không nhấn thường đọc thành /ə/.</p>
<h3>Quy tắc hay dùng</h3>
<ul>
<li>Danh từ/tính từ 2 âm tiết: thường nhấn âm <b>1</b>: <i>OFfice, MANager, BUDget, HAPpy</i></li>
<li>Động từ 2 âm tiết: thường nhấn âm <b>2</b>: <i>reCEIVE, deLAY, apPLY, conFIRM</i></li>
<li>Một từ vừa là danh từ vừa là động từ: <i>a REcord / to reCORD, a PREsent / to preSENT, an INcrease / to inCREASE</i></li>
<li>Đuôi <b>-tion, -sion, -ic, -ical, -ity, -ian</b>: nhấn âm <b>ngay trước</b> đuôi: <i>inforMAtion, ecoNOmic, abILity, techNIcian</i></li>
<li>Đuôi <b>-ee, -eer, -ese, -ique</b>: nhấn vào chính đuôi: <i>employEE, engiNEER, VietnamESE, uNIQUE</i></li>
<li>Đuôi <b>-ate, -ize, -ify</b> (3+ âm tiết): nhấn âm thứ 3 từ cuối lên: <i>Organize, eVALuate, CERtify</i></li>
</ul>`,
    stressQuiz: [
      { w: 'manager', parts: ['man', 'a', 'ger'], a: 0 },
      { w: 'confirm', parts: ['con', 'firm'], a: 1 },
      { w: 'information', parts: ['in', 'for', 'ma', 'tion'], a: 2 },
      { w: 'employee', parts: ['em', 'ploy', 'ee'], a: 2 },
      { w: 'evaluate', parts: ['e', 'val', 'u', 'ate'], a: 1 },
      { w: 'economic', parts: ['e', 'co', 'nom', 'ic'], a: 2 },
      { w: 'schedule', parts: ['sched', 'ule'], a: 0 },
      { w: 'deliver', parts: ['de', 'liv', 'er'], a: 1 },
      { w: 'technician', parts: ['tech', 'ni', 'cian'], a: 1 },
      { w: 'appointment', parts: ['ap', 'point', 'ment'], a: 1 },
      { w: 'reservation', parts: ['res', 'er', 'va', 'tion'], a: 2 },
      { w: 'available', parts: ['a', 'vail', 'a', 'ble'], a: 1 },
    ],
  },
  {
    id: 'linking',
    title: 'Nối âm và dạng yếu',
    content: `
<p>Người bản ngữ không đọc từng từ rời rạc. Biết nối âm giúp bạn nghe Part 2–4 dễ hơn rất nhiều.</p>
<h3>1. Phụ âm + nguyên âm → nối liền</h3>
<p><i>check_in</i> → “che-kin”, <i>pick_it_up</i> → “pi-ki-tup”, <i>fill_out</i> → “fi-lout”</p>
<h3>2. Âm /t/, /d/ + /j/ (you)</h3>
<p><i>would you</i> → “wu-dʒu”, <i>can't you</i> → “can-chu”, <i>did you</i> → “di-dʒu”</p>
<h3>3. Dạng yếu của từ chức năng</h3>
<p><i>to</i> → /tə/, <i>for</i> → /fə/, <i>and</i> → /ən/, <i>can</i> → /kən/, <i>of</i> → /əv/, <i>have</i> → /əv/</p>
<p>Ví dụ: <i>I can come</i> (/kən/) khác <i>I can't come</i> (/kɑːnt/ – nhấn mạnh).</p>
<h3>4. Âm /t/ giữa hai nguyên âm (giọng Mỹ)</h3>
<p><i>water, meeting, better, a lot of</i> → /t/ đọc nhẹ như /d/: “wa-der”, “mee-ding”.</p>`,
    practice: ['Could you fill out this form?', 'I will pick it up at the front desk.', 'Can you check in at noon?', 'Would you like a cup of coffee?', 'We have a lot of work to do.'],
  },
  {
    id: 'accents',
    title: 'Bốn giọng đọc trong TOEIC',
    content: `
<p>TOEIC Listening dùng giọng <b>Mỹ, Anh, Canada, Úc</b>. Khác biệt chính:</p>
<table>
<tr><th>Đặc điểm</th><th>Mỹ / Canada</th><th>Anh / Úc</th></tr>
<tr><td>Âm r cuối</td><td>đọc rõ: car /kɑːr/</td><td>không đọc: car /kɑː/</td></tr>
<tr><td>can't, ask, half</td><td>/æ/: “kent”</td><td>/ɑː/: “kaant”</td></tr>
<tr><td>t giữa từ</td><td>gần /d/: water “wa-der”</td><td>/t/ rõ: “wo-tə”</td></tr>
<tr><td>schedule</td><td>/ˈskedʒuːl/</td><td>/ˈʃedjuːl/</td></tr>
<tr><td>Từ vựng</td><td>elevator, apartment, vacation, check</td><td>lift, flat, holiday, bill</td></tr>
</table>
<p>Trong phần Cài đặt, bạn có thể đổi giọng đọc (Mỹ / Anh / Úc) để luyện tai với nhiều giọng.</p>`,
    practice: ['Can’t you take the elevator to the fourth floor?', 'The schedule has changed for the afternoon session.', 'I’d like to ask about the water bill.'],
  },
];
