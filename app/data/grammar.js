// Bài giảng ngữ pháp TOEIC (tập trung Part 5 - 6). Giải thích bằng tiếng Việt.
// quiz: { q: câu hỏi, o: [A,B,C,D], a: chỉ số đáp án đúng, e: giải thích }

export const GRAMMAR = [
{
  id: 'word-forms',
  title: 'Từ loại và vị trí trong câu',
  en: 'Parts of speech',
  level: 'Nền tảng',
  summary: 'Chiếm khoảng 25–30% câu Part 5. Nhìn vị trí chỗ trống là biết cần danh từ, động từ, tính từ hay trạng từ.',
  content: `
<p>Trong TOEIC, rất nhiều câu cho 4 đáp án là <b>cùng một gốc từ</b> (ví dụ: <i>success / succeed / successful / successfully</i>). Bạn <b>không cần dịch cả câu</b>, chỉ cần xác định chỗ trống cần loại từ nào.</p>
<h3>1. Nhận diện bằng hậu tố (đuôi từ)</h3>
<table>
<tr><th>Loại từ</th><th>Đuôi thường gặp</th><th>Ví dụ</th></tr>
<tr><td>Danh từ (n)</td><td>-tion, -sion, -ment, -ness, -ity, -ance/-ence, -er/-or, -ist, -ship</td><td>decision, payment, ability, assistance, employer</td></tr>
<tr><td>Động từ (v)</td><td>-ize, -ify, -ate, -en</td><td>organize, verify, evaluate, broaden</td></tr>
<tr><td>Tính từ (adj)</td><td>-ful, -less, -ous, -ive, -able/-ible, -al, -ic, -ant/-ent</td><td>careful, various, effective, reliable, efficient</td></tr>
<tr><td>Trạng từ (adv)</td><td>tính từ + -ly</td><td>carefully, efficiently, promptly</td></tr>
</table>
<p class="note">⚠️ Ngoại lệ hay bẫy: <i>friendly, costly, timely, likely, orderly</i> là <b>tính từ</b> dù có đuôi -ly.</p>
<h3>2. Vị trí của từng loại từ</h3>
<ul>
<li><b>Danh từ</b>: sau mạo từ (a/an/the), sau tính từ sở hữu (my, their, the company's), sau giới từ, làm chủ ngữ/tân ngữ. <br><i>the <u>success</u> of the project</i></li>
<li><b>Tính từ</b>: trước danh từ (<i>an <u>efficient</u> system</i>), sau động từ nối <b>be, become, seem, remain, look, stay</b> (<i>The plan seems <u>reasonable</u>.</i>)</li>
<li><b>Trạng từ</b>: bổ nghĩa cho động từ, tính từ, cả câu. Hay đứng giữa <b>be/have + ___ + V-ing/V3</b>, hoặc trước tính từ. <br><i>has been <u>carefully</u> reviewed</i>, <i>extremely <u>popular</u></i></li>
<li><b>Động từ</b>: sau chủ ngữ, sau trợ động từ (will, can, should, must...), sau <i>to</i>.</li>
</ul>
<h3>3. Mẹo làm nhanh</h3>
<ol>
<li>Câu đã đủ thành phần (S + V + O) mà còn trống → gần như chắc chắn là <b>trạng từ</b>.</li>
<li>Giữa mạo từ và danh từ: <i>the ___ report</i> → <b>tính từ</b> (hoặc danh từ ghép).</li>
<li>Sau tính từ sở hữu hoặc giới từ mà không có danh từ phía sau → <b>danh từ</b>.</li>
<li>Danh từ đếm được số ít bắt buộc phải có a/an/the hoặc từ hạn định đứng trước.</li>
</ol>`,
  quiz: [
    { q: 'The new software allows employees to complete their reports more ______.', o: ['efficient', 'efficiently', 'efficiency', 'efficiencies'], a: 1, e: 'Câu đã đủ “complete their reports”, chỗ trống sau “more” bổ nghĩa cho động từ complete → cần trạng từ <b>efficiently</b>.' },
    { q: 'Ms. Nguyen was praised for her ______ to the company over the past ten years.', o: ['dedicate', 'dedicated', 'dedication', 'dedicating'], a: 2, e: 'Sau tính từ sở hữu “her” cần một danh từ → <b>dedication</b> (sự cống hiến).' },
    { q: 'All applicants must submit a ______ letter from a former employer.', o: ['recommend', 'recommended', 'recommendation', 'recommends'], a: 2, e: '“recommendation letter” là danh từ ghép (thư giới thiệu). Giữa “a” và “letter” ở đây dùng danh từ làm bổ nghĩa.' },
    { q: 'The hotel staff were extremely ______ during our stay.', o: ['help', 'helpful', 'helpfully', 'helpfulness'], a: 1, e: 'Sau động từ “were” và trạng từ “extremely” cần tính từ → <b>helpful</b>.' },
    { q: 'The manager reviewed the contract ______ before signing it.', o: ['careful', 'care', 'carefully', 'caring'], a: 2, e: 'Câu đủ S + V + O (The manager reviewed the contract) → cần trạng từ <b>carefully</b>.' },
    { q: 'Please send a ______ reply to the client’s request.', o: ['time', 'timely', 'timing', 'timed'], a: 1, e: '<b>timely</b> là tính từ (kịp thời) dù có đuôi -ly, đứng trước danh từ “reply”.' },
    { q: 'The board will ______ the proposal at next week’s meeting.', o: ['evaluation', 'evaluate', 'evaluative', 'evaluator'], a: 1, e: 'Sau trợ động từ “will” cần động từ nguyên mẫu → <b>evaluate</b>.' },
    { q: 'Sales have increased ______ since the advertising campaign began.', o: ['significant', 'significance', 'significantly', 'signify'], a: 2, e: '“increased” là nội động từ đã đủ nghĩa → cần trạng từ <b>significantly</b>.' },
  ],
},
{
  id: 'tenses-present',
  title: 'Các thì hiện tại',
  en: 'Present tenses',
  level: 'Nền tảng',
  summary: 'Hiện tại đơn, hiện tại tiếp diễn, hiện tại hoàn thành và dấu hiệu nhận biết trong đề.',
  content: `
<h3>1. Hiện tại đơn (Present simple)</h3>
<p><b>S + V(s/es)</b> — thói quen, sự thật, lịch trình cố định.</p>
<p>Dấu hiệu: <i>every day, usually, often, always, regularly, each month</i>.<br>
<i>The shuttle bus <u>departs</u> every 15 minutes.</i></p>
<h3>2. Hiện tại tiếp diễn (Present continuous)</h3>
<p><b>S + am/is/are + V-ing</b> — đang xảy ra lúc nói, hoặc kế hoạch đã sắp xếp trong tương lai gần.</p>
<p>Dấu hiệu: <i>now, currently, at the moment, this week</i>.<br>
<i>We <u>are currently reviewing</u> all applications.</i></p>
<h3>3. Hiện tại hoàn thành (Present perfect)</h3>
<p><b>S + have/has + V3/ed</b> — việc bắt đầu trong quá khứ kéo dài đến nay, hoặc vừa xong có kết quả ở hiện tại.</p>
<p>Dấu hiệu (rất hay gặp): <b>since + mốc thời gian, for + khoảng thời gian, recently, lately, already, yet, so far, over the past/last + thời gian</b>.<br>
<i>Sales <u>have risen</u> steadily <b>over the past three years</b>.</i></p>
<p class="note">💡 Mẹo TOEIC: thấy <b>since</b> hoặc <b>over the past ...</b> → chọn ngay have/has + V3.</p>
<h3>4. Chia động từ theo chủ ngữ</h3>
<p>Chủ ngữ số ít (he, she, it, the company, everyone, each employee) → <b>V-s/es, has, is</b>.</p>`,
  quiz: [
    { q: 'Our company ______ over 500 people since it opened in 2010.', o: ['hires', 'hired', 'has hired', 'is hiring'], a: 2, e: '“since + mốc thời gian” → hiện tại hoàn thành <b>has hired</b>.' },
    { q: 'The museum ______ at 9 a.m. every day except Monday.', o: ['open', 'opens', 'is opening', 'has opened'], a: 1, e: 'Lịch trình cố định, “every day”, chủ ngữ số ít → <b>opens</b>.' },
    { q: 'Mr. Tanaka cannot take your call because he ______ with a client right now.', o: ['meets', 'met', 'is meeting', 'has met'], a: 2, e: '“right now” → hiện tại tiếp diễn <b>is meeting</b>.' },
    { q: 'Over the past five years, the number of online orders ______ dramatically.', o: ['increases', 'has increased', 'is increasing', 'increase'], a: 1, e: '“Over the past five years” → hiện tại hoàn thành <b>has increased</b>.' },
    { q: 'The marketing team ______ on a new campaign this month.', o: ['works', 'is working', 'work', 'have worked'], a: 1, e: '“this month” chỉ khoảng thời gian đang diễn ra → <b>is working</b>. “team” coi là số ít.' },
    { q: 'We ______ not yet received the shipment from our supplier.', o: ['do', 'are', 'have', 'did'], a: 2, e: '“not yet” + V3 (received) → hiện tại hoàn thành, dùng <b>have</b>.' },
  ],
},
{
  id: 'tenses-past-future',
  title: 'Thì quá khứ và tương lai',
  en: 'Past & future tenses',
  level: 'Nền tảng',
  summary: 'Quá khứ đơn, quá khứ hoàn thành, tương lai đơn, tương lai hoàn thành và quy tắc mệnh đề thời gian.',
  content: `
<h3>1. Quá khứ đơn</h3>
<p><b>S + V2/ed</b> — việc đã xong tại thời điểm xác định trong quá khứ. Dấu hiệu: <i>yesterday, last week, ago, in 2020</i>.</p>
<h3>2. Quá khứ hoàn thành</h3>
<p><b>S + had + V3</b> — việc xảy ra <b>trước</b> một việc khác trong quá khứ. Dấu hiệu: <i>by the time + quá khứ đơn, before, after</i>.<br>
<i>By the time we arrived, the meeting <u>had already started</u>.</i></p>
<h3>3. Tương lai</h3>
<p><b>will + V</b> / <b>be going to + V</b>. Dấu hiệu: <i>tomorrow, next week, soon, upcoming</i>.</p>
<p><b>Tương lai hoàn thành: will have + V3</b> — xong trước một thời điểm trong tương lai: <i>By the end of this year, we <u>will have opened</u> five stores.</i></p>
<h3>4. Quy tắc quan trọng: mệnh đề thời gian/điều kiện</h3>
<p>Sau <b>when, before, after, as soon as, until, once, if, unless</b> nói về tương lai → dùng <b>hiện tại đơn</b> (không dùng will).</p>
<p><i>Please call me as soon as the package <u>arrives</u>. (KHÔNG dùng will arrive)</i></p>`,
  quiz: [
    { q: 'The new branch ______ last month in Hanoi.', o: ['opens', 'opened', 'has opened', 'will open'], a: 1, e: '“last month” → quá khứ đơn <b>opened</b>.' },
    { q: 'Please notify the front desk when your guests ______.', o: ['arrive', 'will arrive', 'arrived', 'arriving'], a: 0, e: 'Sau “when” nói về tương lai dùng hiện tại đơn → <b>arrive</b>.' },
    { q: 'By the time the CEO arrived, the staff ______ the presentation.', o: ['prepare', 'have prepared', 'had prepared', 'will prepare'], a: 2, e: '“By the time + quá khứ đơn” → quá khứ hoàn thành <b>had prepared</b>.' },
    { q: 'By next June, Ms. Le ______ at the firm for twenty years.', o: ['works', 'worked', 'will have worked', 'has worked'], a: 2, e: '“By + mốc tương lai” → tương lai hoàn thành <b>will have worked</b>.' },
    { q: 'The renovation ______ next week and should take about a month.', o: ['began', 'will begin', 'has begun', 'had begun'], a: 1, e: '“next week” → tương lai <b>will begin</b>.' },
    { q: 'We will not ship the order until the payment ______.', o: ['will be received', 'is received', 'was received', 'receives'], a: 1, e: 'Sau “until” dùng hiện tại thay tương lai; payment được nhận → bị động <b>is received</b>.' },
  ],
},
{
  id: 'agreement',
  title: 'Sự hòa hợp chủ ngữ – động từ',
  en: 'Subject–verb agreement',
  level: 'Nền tảng',
  summary: 'Xác định đúng chủ ngữ chính để chia động từ số ít hay số nhiều.',
  content: `
<h3>1. Tìm chủ ngữ thật</h3>
<p>Bỏ qua cụm giới từ và mệnh đề chen giữa chủ ngữ và động từ.</p>
<p><i>The <b>list</b> of new products <u>is</u> on the website.</i> (chủ ngữ là list → is)</p>
<p><i>The <b>employees</b> who work in the main office <u>receive</u> free parking.</i></p>
<h3>2. Các trường hợp số ít</h3>
<ul><li><b>Each, every, everyone, somebody, nobody</b> → số ít: <i>Every employee <u>has</u> a locker.</i></li>
<li>Danh động từ làm chủ ngữ: <i><u>Reading</u> reviews <u>helps</u> customers.</i></li>
<li>Danh từ không đếm được: <i>information, equipment, furniture, advice, luggage, baggage</i> → số ít, không thêm -s.</li></ul>
<h3>3. Các trường hợp số nhiều / đặc biệt</h3>
<ul><li><b>A number of + N số nhiều → V số nhiều</b>; <b>The number of + N → V số ít</b>.</li>
<li><b>Both A and B</b> → số nhiều. <b>Either A or B / Neither A nor B</b> → chia theo B.</li>
<li><b>One of the + N số nhiều</b> → V số ít: <i>One of the printers <u>is</u> broken.</i></li></ul>`,
  quiz: [
    { q: 'The results of the customer survey ______ very encouraging.', o: ['is', 'are', 'was', 'has been'], a: 1, e: 'Chủ ngữ chính là “results” (số nhiều), “of the customer survey” là cụm giới từ → <b>are</b>.' },
    { q: 'Each of the participants ______ a certificate at the end of the workshop.', o: ['receive', 'receives', 'are receiving', 'have received'], a: 1, e: '“Each of + N” → động từ số ít <b>receives</b>.' },
    { q: 'A number of employees ______ asked for flexible working hours.', o: ['has', 'have', 'is', 'was'], a: 1, e: '“A number of + N số nhiều” → động từ số nhiều <b>have</b>.' },
    { q: 'The new office equipment ______ next Tuesday.', o: ['arrive', 'arrives', 'are arriving', 'have arrived'], a: 1, e: '“equipment” là danh từ không đếm được → số ít <b>arrives</b>.' },
    { q: 'Neither the manager nor the assistants ______ available this afternoon.', o: ['is', 'are', 'was', 'has been'], a: 1, e: '“Neither A nor B” chia theo B (“the assistants” số nhiều) → <b>are</b>.' },
    { q: 'Updating the employee records ______ about two hours.', o: ['take', 'takes', 'taking', 'are taking'], a: 1, e: 'Danh động từ “Updating...” làm chủ ngữ → số ít <b>takes</b>.' },
  ],
},
{
  id: 'passive',
  title: 'Câu bị động',
  en: 'Passive voice',
  level: 'Trung cấp',
  summary: 'Khi chủ ngữ không tự thực hiện hành động. Dấu hiệu: sau chỗ trống không có tân ngữ, có “by”.',
  content: `
<h3>1. Công thức</h3>
<p><b>be + V3/ed</b>. “be” chia theo thì:</p>
<table>
<tr><th>Thì</th><th>Bị động</th></tr>
<tr><td>Hiện tại đơn</td><td>am/is/are + V3</td></tr>
<tr><td>Quá khứ đơn</td><td>was/were + V3</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>have/has been + V3</td></tr>
<tr><td>Tương lai / động từ khuyết thiếu</td><td>will/can/must/should be + V3</td></tr>
<tr><td>Tiếp diễn</td><td>is/are being + V3</td></tr>
</table>
<h3>2. Cách nhận biết chủ động hay bị động trong đề</h3>
<ol>
<li>Động từ có tân ngữ (danh từ) theo sau → <b>chủ động</b>: <i>The company <u>launched</u> a new product.</i></li>
<li>Không có tân ngữ, hoặc có “by + người” → <b>bị động</b>: <i>A new product <u>was launched</u> last week.</i></li>
<li>Xét nghĩa: chủ ngữ là vật (report, package, meeting) thường đi với bị động.</li>
</ol>
<h3>3. Cụm bị động hay gặp trong TOEIC</h3>
<p><i>be required to, be expected to, be scheduled to/for, be located in, be based on, be pleased to, be interested in, be satisfied with, be committed to + V-ing</i></p>`,
  quiz: [
    { q: 'The quarterly report must ______ by Friday afternoon.', o: ['submit', 'submitting', 'be submitted', 'have submitted'], a: 2, e: 'Report không tự nộp, sau chỗ trống không có tân ngữ → bị động sau must: <b>be submitted</b>.' },
    { q: 'The conference ______ in the main ballroom of the Grand Hotel.', o: ['will hold', 'will be held', 'holding', 'holds'], a: 1, e: 'Hội nghị “được tổ chức” → bị động <b>will be held</b>.' },
    { q: 'Our new headquarters ______ near the central train station.', o: ['locates', 'is located', 'locating', 'has located'], a: 1, e: 'Cụm cố định “be located” (nằm ở) → <b>is located</b>.' },
    { q: 'Ms. Kim ______ a new assistant to help with the project.', o: ['was hired', 'hired', 'is hired', 'has been hired'], a: 1, e: 'Có tân ngữ “a new assistant” phía sau → chủ động <b>hired</b>.' },
    { q: 'All employees are ______ to attend the safety training.', o: ['require', 'required', 'requiring', 'requirement'], a: 1, e: '“be required to + V” (được yêu cầu) → <b>required</b>.' },
    { q: 'The damaged items ______ by the warehouse staff yesterday.', o: ['replaced', 'were replaced', 'have replaced', 'are replacing'], a: 1, e: 'Có “by the warehouse staff” và “yesterday” → bị động quá khứ <b>were replaced</b>.' },
  ],
},
{
  id: 'gerund-infinitive',
  title: 'V-ing và To V',
  en: 'Gerunds & infinitives',
  level: 'Trung cấp',
  summary: 'Động từ nào đi với to V, động từ nào đi với V-ing; giới từ luôn + V-ing.',
  content: `
<h3>1. Động từ + to V</h3>
<p><i>want, plan, decide, agree, hope, expect, offer, refuse, promise, intend, aim, afford, fail, manage, need, seem, tend</i></p>
<p><i>We <u>plan to expand</u> into new markets.</i></p>
<h3>2. Động từ + V-ing</h3>
<p><i>enjoy, avoid, consider, suggest, recommend, finish, mind, delay, postpone, keep, deny, include, involve, practice, risk</i></p>
<p><i>We <u>recommend booking</u> early.</i></p>
<h3>3. Giới từ + V-ing (rất hay ra đề)</h3>
<p><i>before/after leaving, by using, without asking, instead of waiting, interested in working, responsible for organizing, thank you for coming</i></p>
<p class="note">⚠️ <b>to</b> là giới từ trong các cụm: <b>look forward to, be committed to, be dedicated to, be used to, object to, in addition to, contribute to</b> → theo sau là V-ing.<br>
<i>I look forward to <u>hearing</u> from you.</i></p>
<h3>4. Cấu trúc với tân ngữ</h3>
<p><b>ask/allow/encourage/require/advise/invite + O + to V</b>: <i>The policy allows employees <u>to work</u> from home.</i></p>
<p><b>make/let/have + O + V nguyên mẫu</b>: <i>The manager had us <u>revise</u> the report.</i></p>`,
  quiz: [
    { q: 'The company has decided ______ its office in Da Nang.', o: ['close', 'closing', 'to close', 'closed'], a: 2, e: '<b>decide + to V</b> → to close.' },
    { q: 'We look forward to ______ with you on this project.', o: ['work', 'working', 'worked', 'be working'], a: 1, e: '“look forward to” — “to” là giới từ → <b>working</b>.' },
    { q: 'Please avoid ______ personal calls during business hours.', o: ['make', 'to make', 'making', 'made'], a: 2, e: '<b>avoid + V-ing</b> → making.' },
    { q: 'Before ______ the building, please return your visitor badge.', o: ['leave', 'leaving', 'to leave', 'left'], a: 1, e: 'Sau giới từ “Before” dùng V-ing → <b>leaving</b>.' },
    { q: 'The new policy encourages staff ______ public transportation.', o: ['use', 'using', 'to use', 'used'], a: 2, e: '<b>encourage + O + to V</b> → to use.' },
    { q: 'The consultant suggested ______ the launch until spring.', o: ['postpone', 'to postpone', 'postponing', 'postponed'], a: 2, e: '<b>suggest + V-ing</b> → postponing.' },
    { q: 'The firm is committed to ______ high-quality service.', o: ['provide', 'providing', 'provided', 'provides'], a: 1, e: '“be committed to” — to là giới từ → <b>providing</b>.' },
  ],
},
{
  id: 'participles',
  title: 'Phân từ: V-ing và V-ed làm tính từ',
  en: 'Participles',
  level: 'Trung cấp',
  summary: 'Phân biệt interesting/interested, rút gọn mệnh đề quan hệ bằng V-ing/V3.',
  content: `
<h3>1. Tính từ đuôi -ing và -ed</h3>
<ul><li><b>V-ing</b>: mang nghĩa chủ động, <b>gây ra</b> cảm xúc/tính chất → thường mô tả vật/sự việc: <i>an <u>exciting</u> offer, a <u>challenging</u> task</i>.</li>
<li><b>V-ed</b>: mang nghĩa bị động, <b>chịu</b> tác động → thường mô tả người cảm thấy, hoặc vật được làm: <i><u>satisfied</u> customers, the <u>attached</u> file, a <u>revised</u> schedule</i>.</li></ul>
<p>Cụm hay gặp: <i>the attached document, enclosed form, qualified candidates, experienced staff, updated version, limited time, detailed report, rising costs, existing customers, remaining tickets, leading company, upcoming event</i>.</p>
<h3>2. Rút gọn mệnh đề quan hệ</h3>
<p>Chủ động → <b>V-ing</b>: <i>Employees <u>wishing</u> to attend should register. (= who wish)</i></p>
<p>Bị động → <b>V3/ed</b>: <i>The products <u>shipped</u> yesterday will arrive soon. (= which were shipped)</i></p>
<h3>3. Mệnh đề phân từ đầu câu</h3>
<p><i><u>Founded</u> in 1990, the company is now a market leader.</i> (công ty được thành lập)<br>
<i><u>Having finished</u> the report, she left the office.</i></p>`,
  quiz: [
    { q: 'Please review the ______ document before the meeting.', o: ['attach', 'attaching', 'attached', 'attachment'], a: 2, e: 'Tài liệu “được đính kèm” → <b>attached</b>.' },
    { q: 'Customers who were ______ with the service received a discount coupon.', o: ['disappoint', 'disappointing', 'disappointed', 'disappointment'], a: 2, e: 'Người cảm thấy thất vọng → <b>disappointed</b>.' },
    { q: 'Employees ______ to transfer to the new branch should contact HR.', o: ['wish', 'wishing', 'wished', 'to wish'], a: 1, e: 'Rút gọn “who wish” (chủ động) → <b>wishing</b>.' },
    { q: 'The results of the survey were very ______.', o: ['encourage', 'encouraged', 'encouraging', 'encouragement'], a: 2, e: 'Kết quả “gây khích lệ” → <b>encouraging</b>.' },
    { q: '______ in 1995, Tran Industries now has offices in six countries.', o: ['Establish', 'Establishing', 'Established', 'To establish'], a: 2, e: 'Công ty “được thành lập” → mệnh đề phân từ bị động <b>Established</b>.' },
    { q: 'We are looking for ______ candidates with at least three years of experience.', o: ['qualify', 'qualified', 'qualifying', 'qualification'], a: 1, e: '“qualified candidates” = ứng viên đủ năng lực → <b>qualified</b>.' },
  ],
},
{
  id: 'relative-clauses',
  title: 'Mệnh đề quan hệ',
  en: 'Relative clauses',
  level: 'Trung cấp',
  summary: 'who, which, that, whose, where, when — chọn đúng đại từ quan hệ.',
  content: `
<table>
<tr><th>Đại từ</th><th>Thay cho</th><th>Ví dụ</th></tr>
<tr><td>who</td><td>người (chủ ngữ)</td><td>The woman <u>who</u> called is our client.</td></tr>
<tr><td>whom</td><td>người (tân ngữ)</td><td>The man <u>whom</u> we hired starts Monday.</td></tr>
<tr><td>which</td><td>vật</td><td>The report <u>which</u> you sent is excellent.</td></tr>
<tr><td>that</td><td>người/vật (không dùng sau dấu phẩy, sau giới từ)</td><td>The product <u>that</u> sold best...</td></tr>
<tr><td>whose</td><td>sở hữu (+ danh từ)</td><td>Candidates <u>whose</u> applications are complete...</td></tr>
<tr><td>where</td><td>nơi chốn (= in/at which)</td><td>The hotel <u>where</u> we stayed...</td></tr>
<tr><td>when</td><td>thời gian</td><td>The day <u>when</u> the store opened...</td></tr>
</table>
<h3>Mẹo chọn nhanh</h3>
<ol><li>Sau chỗ trống là <b>danh từ không có mạo từ</b> + động từ → <b>whose</b>.</li>
<li>Sau chỗ trống là <b>động từ</b> → who/which/that (chủ ngữ).</li>
<li>Sau chỗ trống là <b>S + V đầy đủ</b> → where/when hoặc whom/which (tân ngữ).</li>
<li>Sau dấu phẩy hoặc giới từ → không dùng that: <i>to whom, in which</i>.</li></ol>`,
  quiz: [
    { q: 'Applicants ______ résumés are selected will be contacted by phone.', o: ['who', 'whose', 'which', 'whom'], a: 1, e: 'Sau chỗ trống là danh từ “résumés” (của ứng viên) → <b>whose</b>.' },
    { q: 'The conference room ______ we usually meet is being renovated.', o: ['which', 'who', 'where', 'whose'], a: 2, e: 'Sau chỗ trống là mệnh đề đủ “we usually meet”, chỉ nơi chốn → <b>where</b>.' },
    { q: 'Mr. Park, ______ joined the company last year, was promoted to manager.', o: ['that', 'who', 'which', 'whom'], a: 1, e: 'Chỉ người, làm chủ ngữ, sau dấu phẩy (không dùng that) → <b>who</b>.' },
    { q: 'The printer ______ was repaired last week is broken again.', o: ['who', 'whose', 'which', 'where'], a: 2, e: 'Chỉ vật, làm chủ ngữ → <b>which</b>.' },
    { q: 'The person to ______ you should send the form is Ms. Chen.', o: ['who', 'whom', 'that', 'which'], a: 1, e: 'Sau giới từ “to”, chỉ người → <b>whom</b>.' },
    { q: 'We will email all customers ______ ordered the recalled product.', o: ['who', 'which', 'whose', 'where'], a: 0, e: 'Chỉ người (customers), sau là động từ “ordered” → <b>who</b>.' },
  ],
},
{
  id: 'conjunctions',
  title: 'Liên từ và giới từ nối',
  en: 'Conjunctions vs prepositions',
  level: 'Quan trọng',
  summary: 'Bẫy kinh điển: although vs despite, because vs because of. Nhìn phía sau là mệnh đề hay cụm danh từ.',
  content: `
<p>Đây là dạng câu <b>gần như đề nào cũng có</b>. Quy tắc vàng: </p>
<p class="note">Sau chỗ trống là <b>mệnh đề (S + V)</b> → chọn <b>liên từ</b>. Sau chỗ trống là <b>danh từ / cụm danh từ / V-ing</b> → chọn <b>giới từ</b>.</p>
<table>
<tr><th>Ý nghĩa</th><th>Liên từ (+ S + V)</th><th>Giới từ (+ N/V-ing)</th></tr>
<tr><td>Nhượng bộ (mặc dù)</td><td>although, though, even though</td><td>despite, in spite of</td></tr>
<tr><td>Nguyên nhân (vì)</td><td>because, since, as</td><td>because of, due to, owing to</td></tr>
<tr><td>Thời gian (trong khi)</td><td>while, when</td><td>during</td></tr>
<tr><td>Điều kiện</td><td>if, unless, as long as, provided that</td><td>in case of</td></tr>
<tr><td>Mục đích</td><td>so that, in order that</td><td>in order to + V, for</td></tr>
</table>
<h3>Liên từ cặp</h3>
<p><b>both A and B, either A or B, neither A nor B, not only A but (also) B, whether A or B</b> — thấy một nửa là đoán được nửa kia.</p>
<h3>Trạng từ liên kết (dùng nhiều ở Part 6)</h3>
<p><i>however (tuy nhiên), therefore / as a result (vì vậy), in addition / moreover (ngoài ra), for example, otherwise (nếu không thì), meanwhile (trong khi đó), instead (thay vào đó)</i>. Chúng đứng đầu câu, sau dấu chấm hoặc chấm phẩy, theo sau là dấu phẩy.</p>`,
  quiz: [
    { q: '______ the heavy rain, the outdoor concert was not canceled.', o: ['Although', 'Despite', 'Because', 'Even though'], a: 1, e: 'Sau chỗ trống là cụm danh từ “the heavy rain” → giới từ nhượng bộ <b>Despite</b>.' },
    { q: 'The flight was delayed ______ the pilot was ill.', o: ['because of', 'due to', 'because', 'despite'], a: 2, e: 'Sau là mệnh đề “the pilot was ill” → liên từ <b>because</b>.' },
    { q: 'Please turn off your phone ______ the presentation.', o: ['while', 'during', 'when', 'as'], a: 1, e: 'Sau là cụm danh từ “the presentation” → giới từ <b>during</b>.' },
    { q: 'Applicants must submit both a résumé ______ a cover letter.', o: ['or', 'nor', 'and', 'but'], a: 2, e: 'Liên từ cặp <b>both ... and</b>.' },
    { q: 'Sales were lower than expected. ______, the company still made a profit.', o: ['Therefore', 'However', 'Moreover', 'For example'], a: 1, e: 'Hai câu trái ngược nhau (doanh số thấp – vẫn có lãi) → <b>However</b>.' },
    { q: 'You will not receive a refund ______ you return the item within 30 days.', o: ['if', 'unless', 'because', 'so that'], a: 1, e: 'Nghĩa: sẽ không được hoàn tiền trừ khi trả hàng trong 30 ngày → <b>unless</b>.' },
    { q: '______ she had little experience, Ms. Dao was hired because of her strong skills.', o: ['Despite', 'In spite of', 'Although', 'Due to'], a: 2, e: 'Sau là mệnh đề “she had little experience” → liên từ <b>Although</b>.' },
  ],
},
{
  id: 'prepositions',
  title: 'Giới từ thời gian, nơi chốn và cụm cố định',
  en: 'Prepositions',
  level: 'Quan trọng',
  summary: 'in/on/at, by/until, within, among/between và các cụm giới từ hay gặp.',
  content: `
<h3>1. Thời gian</h3>
<table>
<tr><td><b>at</b></td><td>giờ: at 9 a.m., at noon, at the end of</td></tr>
<tr><td><b>on</b></td><td>ngày/thứ: on Monday, on May 5, on weekdays</td></tr>
<tr><td><b>in</b></td><td>tháng/năm/buổi: in June, in 2025, in the morning; <b>in + khoảng thời gian</b> = sau (in two weeks)</td></tr>
<tr><td><b>by</b></td><td>trước hoặc đúng hạn (deadline): submit <u>by</u> Friday</td></tr>
<tr><td><b>until</b></td><td>kéo dài liên tục đến: open <u>until</u> 10 p.m.</td></tr>
<tr><td><b>within</b></td><td>trong vòng: within 24 hours</td></tr>
<tr><td><b>for / since</b></td><td>for + khoảng; since + mốc</td></tr>
<tr><td><b>prior to</b></td><td>trước (= before)</td></tr>
</table>
<h3>2. Nơi chốn</h3>
<p><b>at</b> điểm cụ thể (at the reception desk), <b>on</b> bề mặt/tầng (on the second floor), <b>in</b> bên trong (in the lobby), <b>between</b> 2 vật, <b>among</b> 3+ vật, <b>across from</b> đối diện, <b>next to</b> bên cạnh, <b>throughout</b> khắp.</p>
<h3>3. Cụm giới từ hay gặp</h3>
<p><i>in charge of, in response to, in accordance with, on behalf of, in advance, on time / in time, according to, as of (kể từ), regardless of, in addition to, out of stock, under construction, under warranty</i></p>`,
  quiz: [
    { q: 'All expense reports must be submitted ______ March 31.', o: ['until', 'by', 'in', 'within'], a: 1, e: 'Hạn chót (trước hoặc đúng ngày) → <b>by</b>.' },
    { q: 'The store will remain open ______ 9 p.m. during the holiday season.', o: ['by', 'until', 'at', 'on'], a: 1, e: 'Kéo dài liên tục đến 9 giờ tối → <b>until</b>.' },
    { q: 'Ms. Lim will attend the meeting ______ behalf of the director.', o: ['in', 'at', 'on', 'for'], a: 2, e: 'Cụm cố định <b>on behalf of</b> (thay mặt).' },
    { q: 'Customers will receive a reply ______ 48 hours.', o: ['within', 'since', 'during', 'among'], a: 0, e: '“trong vòng 48 giờ” → <b>within</b>.' },
    { q: 'The road to the factory is currently ______ construction.', o: ['in', 'on', 'under', 'at'], a: 2, e: 'Cụm cố định <b>under construction</b> (đang thi công).' },
    { q: '______ response to customer feedback, we have extended our hours.', o: ['On', 'At', 'In', 'For'], a: 2, e: 'Cụm cố định <b>in response to</b> (để đáp lại).' },
  ],
},
{
  id: 'conditionals',
  title: 'Câu điều kiện và câu giả định',
  en: 'Conditionals & subjunctive',
  level: 'Trung cấp',
  summary: 'Điều kiện loại 1, 2, 3; đảo ngữ Should/Had; giả định sau recommend, require.',
  content: `
<table>
<tr><th>Loại</th><th>Mệnh đề If</th><th>Mệnh đề chính</th><th>Dùng khi</th></tr>
<tr><td>1</td><td>If + hiện tại đơn</td><td>will/can + V</td><td>có thể xảy ra</td></tr>
<tr><td>2</td><td>If + quá khứ đơn (were)</td><td>would/could + V</td><td>trái hiện tại</td></tr>
<tr><td>3</td><td>If + had + V3</td><td>would have + V3</td><td>trái quá khứ</td></tr>
</table>
<p><i>If you <u>have</u> any questions, please <u>contact</u> us.</i> (mệnh lệnh cũng dùng được với loại 1)</p>
<h3>Đảo ngữ (rất hay gặp trong thư TOEIC)</h3>
<p><b>Should + S + V</b> = If + S + V (loại 1): <i><u>Should</u> you need assistance, please call extension 205.</i></p>
<p><b>Had + S + V3</b> = If + S + had V3 (loại 3): <i><u>Had</u> we known, we would have called.</i></p>
<h3>Câu giả định</h3>
<p>Sau <b>recommend, suggest, require, request, insist, ask, it is important/essential/necessary that</b> → <b>S + V nguyên mẫu</b> (không chia):<br>
<i>The manager requested that every employee <u>attend</u> the training.</i></p>`,
  quiz: [
    { q: 'If the shipment ______ late, we will contact you immediately.', o: ['arrive', 'arrives', 'will arrive', 'arrived'], a: 1, e: 'Điều kiện loại 1: If + hiện tại đơn → <b>arrives</b>.' },
    { q: '______ you have any questions about your order, please call our customer service team.', o: ['If only', 'Should', 'Unless', 'Had'], a: 1, e: 'Đảo ngữ loại 1: <b>Should</b> + S + V.' },
    { q: 'If we had booked earlier, we ______ a better room.', o: ['will get', 'would get', 'would have gotten', 'got'], a: 2, e: 'Loại 3 (trái quá khứ) → <b>would have gotten</b>.' },
    { q: 'The director requires that all reports ______ reviewed by two people.', o: ['are', 'be', 'were', 'being'], a: 1, e: 'Giả định sau “require that” → V nguyên mẫu <b>be</b>.' },
    { q: 'If I ______ you, I would accept the job offer.', o: ['am', 'was being', 'were', 'had'], a: 2, e: 'Loại 2, dùng <b>were</b> cho mọi ngôi.' },
    { q: 'It is essential that every visitor ______ a badge.', o: ['wears', 'wear', 'wore', 'is wearing'], a: 1, e: 'Giả định sau “It is essential that” → <b>wear</b>.' },
  ],
},
{
  id: 'comparison',
  title: 'So sánh',
  en: 'Comparatives & superlatives',
  level: 'Nền tảng',
  summary: 'So sánh hơn, nhất, bằng và các từ nhấn mạnh (much, far, even).',
  content: `
<h3>1. So sánh hơn</h3>
<p>Tính từ ngắn: <b>adj-er + than</b> (cheaper than). Tính từ dài: <b>more + adj + than</b> (more efficient than).</p>
<p>Nhấn mạnh: <b>much, far, even, still, a lot, significantly + so sánh hơn</b> (KHÔNG dùng very): <i>far more popular</i>.</p>
<h3>2. So sánh nhất</h3>
<p><b>the + adj-est / the most + adj</b>, thường đi với <i>in/of/among..., ever, one of the</i>: <i>one of <u>the largest</u> companies in Asia</i>.</p>
<h3>3. So sánh bằng</h3>
<p><b>as + adj/adv (nguyên dạng) + as</b>: <i>as soon as possible, as early as</i>.</p>
<h3>4. Cấu trúc đặc biệt</h3>
<p><b>The + so sánh hơn ..., the + so sánh hơn</b>: <i>The earlier you book, the cheaper the ticket.</i><br>
Bất quy tắc: good–better–best, bad–worse–worst, many/much–more–most, little–less–least, far–farther/further.</p>`,
  quiz: [
    { q: 'The new model is much ______ than the previous one.', o: ['light', 'lighter', 'lightest', 'more light'], a: 1, e: '“much ... than” → so sánh hơn <b>lighter</b>.' },
    { q: 'This is the ______ successful product our company has ever launched.', o: ['more', 'most', 'much', 'very'], a: 1, e: '“the ... ever” → so sánh nhất <b>most</b>.' },
    { q: 'Please reply as ______ as possible.', o: ['quick', 'quicker', 'quickly', 'quickest'], a: 2, e: 'as ... as dùng nguyên dạng; bổ nghĩa động từ reply → trạng từ <b>quickly</b>.' },
    { q: 'The ______ you order, the larger the discount you receive.', o: ['much', 'more', 'most', 'many'], a: 1, e: 'Cấu trúc “The more ..., the larger ...” → <b>more</b>.' },
    { q: 'Our sales this year were ______ better than last year.', o: ['very', 'significantly', 'more', 'most'], a: 1, e: 'Nhấn mạnh so sánh hơn dùng <b>significantly</b> (không dùng very).' },
    { q: 'Of all the candidates, Ms. Vu is the ______ qualified.', o: ['more', 'most', 'much', 'better'], a: 1, e: '“Of all ...” → so sánh nhất <b>most</b> qualified.' },
  ],
},
{
  id: 'pronouns',
  title: 'Đại từ',
  en: 'Pronouns',
  level: 'Nền tảng',
  summary: 'Đại từ nhân xưng, sở hữu, phản thân và bẫy “by oneself”, “each other”.',
  content: `
<table>
<tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>Tính từ sở hữu</th><th>Đại từ sở hữu</th><th>Phản thân</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself/yourselves</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr>
</table>
<h3>Mẹo</h3>
<ul><li>Trước danh từ → <b>tính từ sở hữu</b> (their office). Đứng một mình thay cho “tính từ sở hữu + N” → <b>đại từ sở hữu</b> (The idea was <u>hers</u>).</li>
<li>Sau động từ/giới từ → <b>tân ngữ</b> (send it to <u>them</u>).</li>
<li>Chủ ngữ và tân ngữ là một người → <b>phản thân</b> (She introduced <u>herself</u>). <b>by + phản thân</b> = tự mình (He fixed it <u>by himself</u>).</li>
<li><b>Those who</b> = những người mà: <i>Those who registered early get a discount.</i></li></ul>`,
  quiz: [
    { q: 'Ms. Ho asked ______ assistant to schedule the meeting.', o: ['she', 'her', 'hers', 'herself'], a: 1, e: 'Trước danh từ “assistant” → tính từ sở hữu <b>her</b>.' },
    { q: 'Mr. Bui prefers to handle important clients ______.', o: ['he', 'him', 'his', 'himself'], a: 3, e: 'Nhấn mạnh tự mình làm → phản thân <b>himself</b>.' },
    { q: 'The company announced that ______ profits had doubled.', o: ['it', 'its', 'it’s', 'itself'], a: 1, e: 'Trước danh từ “profits” → <b>its</b> (khác it’s = it is).' },
    { q: 'Our prices are lower than ______.', o: ['they', 'their', 'theirs', 'them'], a: 2, e: 'Thay cho “their prices” → đại từ sở hữu <b>theirs</b>.' },
    { q: '______ who wish to attend the seminar should register by Friday.', o: ['They', 'Those', 'Them', 'These'], a: 1, e: 'Cấu trúc <b>Those who</b> (những người mà).' },
    { q: 'Please send the documents to Mr. Chu and ______.', o: ['I', 'me', 'my', 'mine'], a: 1, e: 'Sau giới từ “to” → tân ngữ <b>me</b>.' },
  ],
},
{
  id: 'quantifiers',
  title: 'Từ hạn định và lượng từ',
  en: 'Determiners & quantifiers',
  level: 'Trung cấp',
  summary: 'many/much, few/little, each/every, another/other/others — xét danh từ đếm được hay không.',
  content: `
<table>
<tr><th>Đi với N đếm được số nhiều</th><th>Đi với N không đếm được</th><th>Đi với cả hai</th></tr>
<tr><td>many, few, a few, several, a number of, both</td><td>much, little, a little, an amount of, a great deal of</td><td>all, some, any, most, a lot of, plenty of, no</td></tr>
</table>
<ul><li><b>each, every + N số ít</b> (every employee). <b>each of + the + N số nhiều</b>.</li>
<li><b>another + N số ít</b> (một cái khác). <b>other + N số nhiều</b>. <b>the other</b> (cái còn lại). <b>others</b> (những cái khác, đứng một mình).</li>
<li><b>few/little</b> = rất ít (gần như không); <b>a few/a little</b> = một vài, một chút (đủ dùng).</li>
<li><b>most + N</b> (most employees) = <b>most of the + N</b>. KHÔNG nói “most of employees”.</li>
<li><b>almost</b> là trạng từ: almost all, almost every.</li></ul>`,
  quiz: [
    { q: 'We received ______ complaints about the new design.', o: ['much', 'a little', 'several', 'every'], a: 2, e: '“complaints” là N đếm được số nhiều → <b>several</b>.' },
    { q: '______ employee must wear an ID badge.', o: ['All', 'Every', 'Many', 'Most'], a: 1, e: '“employee” số ít → <b>Every</b>.' },
    { q: 'There is very ______ information about the new policy.', o: ['few', 'little', 'many', 'several'], a: 1, e: '“information” không đếm được → <b>little</b>.' },
    { q: 'If this room is too small, we can book ______ one.', o: ['other', 'others', 'another', 'the others'], a: 2, e: '“one” số ít, nghĩa là một phòng khác → <b>another</b>.' },
    { q: '______ of the staff members have completed the training.', o: ['Most', 'Almost', 'Every', 'Much'], a: 0, e: '“Most of the + N” → <b>Most</b>. Almost là trạng từ.' },
    { q: 'The project requires a great deal of ______.', o: ['time', 'times', 'days', 'employees'], a: 0, e: '“a great deal of” + N không đếm được → <b>time</b>.' },
  ],
},
{
  id: 'noun-clauses',
  title: 'Mệnh đề danh từ và từ để hỏi',
  en: 'Noun clauses',
  level: 'Nâng cao',
  summary: 'that, whether, what, how... làm chủ ngữ hoặc tân ngữ; trật tự từ không đảo.',
  content: `
<p>Mệnh đề danh từ đóng vai trò như một danh từ (chủ ngữ, tân ngữ). Trật tự: <b>từ nối + S + V</b> (không đảo như câu hỏi).</p>
<ul><li><b>that</b> + mệnh đề đầy đủ: <i>We believe <u>that</u> the plan will work.</i></li>
<li><b>whether/if</b> = liệu có...không: <i>Please let us know <u>whether</u> you can attend.</i> (<b>whether or not</b>, <b>whether ... or ...</b>)</li>
<li><b>what</b> = cái mà (mệnh đề sau thiếu tân ngữ/chủ ngữ): <i><u>What</u> customers want is fast delivery.</i></li>
<li><b>how, why, when, where, who</b>: <i>The manual explains <u>how</u> the machine works.</i></li></ul>
<p class="note">Phân biệt <b>what</b> và <b>that</b>: sau <i>that</i> là mệnh đề đầy đủ; sau <i>what</i> là mệnh đề thiếu một thành phần.</p>
<h3>Whoever / whatever / whenever</h3>
<p><i><u>Whoever</u> finishes first may leave early.</i> — ai mà...<br><i>You may call <u>whenever</u> it is convenient.</i></p>`,
  quiz: [
    { q: 'Please confirm ______ you will be able to attend the dinner.', o: ['what', 'whether', 'which', 'who'], a: 1, e: '“liệu bạn có thể tham dự” → <b>whether</b>.' },
    { q: '______ impressed the judges most was the design of the product.', o: ['That', 'What', 'Which', 'Whether'], a: 1, e: 'Mệnh đề thiếu chủ ngữ (“cái mà gây ấn tượng”) → <b>What</b>.' },
    { q: 'The report shows ______ sales increased by 20% last quarter.', o: ['what', 'that', 'which', 'whom'], a: 1, e: 'Sau chỗ trống là mệnh đề đầy đủ → <b>that</b>.' },
    { q: 'The training video explains ______ to use the new system.', o: ['what', 'how', 'that', 'whether'], a: 1, e: '“cách sử dụng” → <b>how</b> to use.' },
    { q: '______ wins the competition will receive a free trip to Phu Quoc.', o: ['Whoever', 'Whatever', 'Whichever', 'Whenever'], a: 0, e: '“Bất cứ ai thắng” → <b>Whoever</b>.' },
    { q: 'We are not sure ______ the client prefers the red or the blue design.', o: ['that', 'what', 'whether', 'which'], a: 2, e: 'Cấu trúc <b>whether ... or ...</b>.' },
  ],
},
{
  id: 'word-choice',
  title: 'Từ vựng dễ nhầm và kết hợp từ (collocation)',
  en: 'Confusing words & collocations',
  level: 'Nâng cao',
  summary: 'Câu hỏi từ vựng Part 5: 4 đáp án cùng loại từ, phải hiểu nghĩa và cụm từ cố định.',
  content: `
<p>Khoảng 30–40% câu Part 5 là câu từ vựng. Cách học hiệu quả là học <b>theo cụm</b> chứ không học từ đơn lẻ.</p>
<h3>Cặp từ dễ nhầm</h3>
<table>
<tr><td><b>rise</b> (nội động từ: tăng) vs <b>raise</b> (ngoại động từ: nâng, gây quỹ)</td></tr>
<tr><td><b>lie</b> (nằm) vs <b>lay</b> (đặt)</td></tr>
<tr><td><b>affect</b> (v: ảnh hưởng) vs <b>effect</b> (n: tác động)</td></tr>
<tr><td><b>economic</b> (thuộc kinh tế) vs <b>economical</b> (tiết kiệm)</td></tr>
<tr><td><b>personal</b> (cá nhân) vs <b>personnel</b> (nhân sự)</td></tr>
<tr><td><b>considerable</b> (đáng kể) vs <b>considerate</b> (chu đáo)</td></tr>
<tr><td><b>reliable</b> (đáng tin cậy) vs <b>reliant</b> (phụ thuộc)</td></tr>
<tr><td><b>say/tell/speak/talk</b>: tell sb sth, say sth (to sb), speak to sb, talk about</td></tr>
</table>
<h3>Collocation thường gặp</h3>
<p><i>make a decision / a reservation / a payment, place an order, meet a deadline / a requirement, conduct a survey, launch a product, raise funds, take place, pay attention to, hold a meeting, file a complaint, reach an agreement, submit an application, extend a deadline, express interest in, highly recommended, strictly prohibited, sincerely apologize</i></p>`,
  quiz: [
    { q: 'The charity event ______ over $10,000 for the local hospital.', o: ['rose', 'raised', 'risen', 'arose'], a: 1, e: '<b>raise</b> funds/money (gây quỹ) là ngoại động từ, có tân ngữ “$10,000”.' },
    { q: 'Please ______ your order before 3 p.m. for same-day delivery.', o: ['make', 'place', 'do', 'take'], a: 1, e: 'Collocation <b>place an order</b> (đặt hàng).' },
    { q: 'The team worked overtime to ______ the deadline.', o: ['reach', 'meet', 'arrive', 'achieve'], a: 1, e: 'Collocation <b>meet a deadline</b> (kịp hạn).' },
    { q: 'Hybrid cars are more ______ than traditional vehicles.', o: ['economic', 'economical', 'economy', 'economist'], a: 1, e: '“tiết kiệm (nhiên liệu)” → <b>economical</b>.' },
    { q: 'The annual meeting will ______ place in the main auditorium.', o: ['make', 'have', 'take', 'hold'], a: 2, e: 'Collocation <b>take place</b> (diễn ra).' },
    { q: 'Smoking is ______ prohibited inside the building.', o: ['strictly', 'highly', 'deeply', 'widely'], a: 0, e: 'Collocation <b>strictly prohibited</b> (nghiêm cấm).' },
    { q: 'The new regulations will ______ all employees in the factory.', o: ['effect', 'affect', 'effective', 'affection'], a: 1, e: 'Cần động từ “ảnh hưởng đến” → <b>affect</b>.' },
  ],
},
];
