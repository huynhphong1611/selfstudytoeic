// Đề luyện Reading tự biên soạn theo định dạng TOEIC (Part 5, 6, 7).

// Part 5 – Câu chưa hoàn chỉnh (bổ sung cho câu hỏi trong bài ngữ pháp).
export const PART5 = [
  { q: 'Due to the ______ demand for our products, we will open a second factory.', o: ['grow', 'growing', 'grown', 'growth'], a: 1, e: '“growing demand” = nhu cầu ngày càng tăng; V-ing làm tính từ mang nghĩa chủ động.' },
  { q: 'The warranty ______ all repairs for the first two years.', o: ['covers', 'protects', 'requires', 'implies'], a: 0, e: '<b>cover</b> = chi trả/bao gồm (bảo hành). Bài 3 – Warranties.' },
  { q: 'Please ______ the attached form and return it by Friday.', o: ['fill out', 'give up', 'pull out', 'take back'], a: 0, e: '<b>fill out</b> a form = điền đơn.' },
  { q: 'Mr. Ngo is ______ of organizing the year-end party.', o: ['charge', 'in charge', 'charged', 'charging'], a: 1, e: 'Cụm <b>be in charge of</b> = phụ trách.' },
  { q: 'The hotel is in close ______ to the convention center.', o: ['proximity', 'location', 'distance', 'site'], a: 0, e: '<b>in close proximity to</b> = rất gần.' },
  { q: 'Salary will be ______ with experience and qualifications.', o: ['commensurate', 'abundant', 'eligible', 'compatible'], a: 0, e: '<b>commensurate with</b> = tương xứng với. Hay gặp trong quảng cáo việc làm.' },
  { q: 'Employees are ______ for health benefits after three months of service.', o: ['eligible', 'available', 'capable', 'responsible'], a: 0, e: '<b>eligible for</b> = đủ điều kiện hưởng.' },
  { q: 'The store manager ______ the shelves every morning before opening.', o: ['inspects', 'inspection', 'inspector', 'inspecting'], a: 0, e: 'Sau chủ ngữ số ít cần động từ chia → <b>inspects</b>.' },
  { q: 'Our accountant found a ______ between the invoice and the receipt.', o: ['discrepancy', 'discount', 'disruption', 'distraction'], a: 0, e: '<b>discrepancy</b> = sự chênh lệch, không khớp (Bài 20).' },
  { q: 'Passengers are ______ to arrive at the gate 30 minutes before departure.', o: ['advised', 'advice', 'advising', 'advisable'], a: 0, e: 'Bị động <b>be advised to V</b> = được khuyên.' },
  { q: 'The seminar was ______ informative that many attendees asked for a second session.', o: ['such', 'so', 'very', 'too'], a: 1, e: '<b>so + adj + that</b>. (such + a + adj + N + that)' },
  { q: 'Ms. Pham will be out of the office ______ next Tuesday.', o: ['by', 'until', 'since', 'within'], a: 1, e: 'Vắng mặt kéo dài đến thứ Ba → <b>until</b>.' },
  { q: 'The new software is not ______ with our older computers.', o: ['compatible', 'comparable', 'competitive', 'complete'], a: 0, e: '<b>compatible with</b> = tương thích với.' },
  { q: 'All visitors must sign in at the front desk ______ entering the laboratory.', o: ['before', 'prior', 'until', 'during'], a: 0, e: '<b>before + V-ing</b>. (prior to + V-ing mới đúng, “prior” đứng một mình sai)' },
  { q: 'The company plans to ______ its product line to include sportswear.', o: ['expand', 'extend', 'expend', 'expose'], a: 0, e: '<b>expand</b> a product line = mở rộng dòng sản phẩm.' },
  { q: 'Tickets for the concert sold ______ within an hour.', o: ['up', 'out', 'off', 'over'], a: 1, e: '<b>sell out</b> = bán hết (Bài 42).' },
  { q: 'Thank you for your ______ in our company.', o: ['interest', 'interesting', 'interested', 'interests'], a: 0, e: 'Sau tính từ sở hữu “your” cần danh từ → <b>interest</b>.' },
  { q: 'The board meets ______ to review the company’s finances.', o: ['periodic', 'periodically', 'period', 'periodical'], a: 1, e: 'Bổ nghĩa động từ meets → trạng từ <b>periodically</b>.' },
  { q: 'Prices are ______ to change without prior notice.', o: ['subject', 'due', 'liable', 'open'], a: 0, e: '<b>be subject to change</b> = có thể thay đổi.' },
  { q: 'The marketing team ______ a new strategy to attract younger customers.', o: ['came up with', 'kept up with', 'caught up', 'looked up to'], a: 0, e: '<b>come up with</b> = nghĩ ra (ý tưởng).' },
];

// Part 6 – Hoàn thành đoạn văn (4 chỗ trống, có 1 câu chèn).
export const PART6 = [
  {
    id: 'p6-1',
    title: 'Email: Thông báo bảo trì',
    text: `To: All Staff
From: Facilities Department
Subject: Elevator maintenance

Please be aware that the east elevators will be out of service from Monday, June 3, to Wednesday, June 5. During this time, technicians will ___(1)___ new safety equipment. We apologize for any ___(2)___ this may cause. ___(3)___. Employees with mobility concerns may use the service elevator, ___(4)___ is located next to the loading dock.`,
    qs: [
      { o: ['install', 'installing', 'installed', 'installation'], a: 0, e: 'Sau “will” cần động từ nguyên mẫu → <b>install</b>.' },
      { o: ['inconvenience', 'inconvenient', 'inconveniently', 'inconvenienced'], a: 0, e: 'Sau “any” cần danh từ → <b>inconvenience</b>. “apologize for any inconvenience” là câu rất hay gặp.' },
      { o: ['The west elevators will operate as usual.', 'The cafeteria menu has been updated.', 'New employees start next week.', 'Please submit your timesheets.'], a: 0, e: 'Câu chèn phải liên quan mạch thang máy: các thang phía tây vẫn hoạt động bình thường.' },
      { o: ['who', 'which', 'where', 'what'], a: 1, e: 'Thay cho “the service elevator” (vật), sau dấu phẩy → <b>which</b>.' },
    ],
  },
  {
    id: 'p6-2',
    title: 'Quảng cáo tuyển dụng',
    text: `Brightline Hotels is seeking an experienced front desk supervisor for our Da Nang location. The ___(1)___ candidate will have at least three years of experience in hospitality. Responsibilities include training new staff and ___(2)___ guest complaints. ___(3)___. Interested applicants should submit a résumé and cover letter ___(4)___ July 15.`,
    qs: [
      { o: ['ideal', 'ideally', 'idea', 'ideals'], a: 0, e: 'Giữa “The” và danh từ “candidate” → tính từ <b>ideal</b>.' },
      { o: ['handle', 'handling', 'handled', 'handles'], a: 1, e: 'Song song với “training” (sau include) → <b>handling</b>.' },
      { o: ['Fluency in English is required.', 'The hotel opened in 1990.', 'Breakfast is served daily.', 'Our rooms have ocean views.'], a: 0, e: 'Câu chèn nói về yêu cầu công việc → phù hợp mạch tuyển dụng.' },
      { o: ['by', 'until', 'on', 'at'], a: 0, e: 'Hạn chót nộp hồ sơ → <b>by</b>.' },
    ],
  },
  {
    id: 'p6-3',
    title: 'Thư gửi khách hàng',
    text: `Dear Mr. Larson,

Thank you for your recent order. Unfortunately, the desk lamp you ordered is currently out of stock. We expect to receive new ___(1)___ within two weeks. ___(2)___, we can offer you a similar model at the same price. ___(3)___ you prefer to wait, no action is needed. ___(4)___.

Sincerely,
Customer Service Team`,
    qs: [
      { o: ['inventory', 'inventive', 'invent', 'inventor'], a: 0, e: 'Sau tính từ “new” cần danh từ → <b>inventory</b> (hàng tồn kho).' },
      { o: ['Alternatively', 'Therefore', 'Similarly', 'Finally'], a: 0, e: 'Đưa ra phương án khác → <b>Alternatively</b> (hoặc là).' },
      { o: ['If', 'Unless', 'Although', 'Because'], a: 0, e: '“Nếu ông muốn chờ thì không cần làm gì” → <b>If</b>.' },
      { o: ['We apologize for the delay.', 'The lamp is very popular.', 'Your payment was declined.', 'We are hiring new staff.'], a: 0, e: 'Kết thư xin lỗi vì sự chậm trễ là hợp lý nhất.' },
    ],
  },
];

// Part 7 – Đọc hiểu.
export const PART7 = [
  {
    id: 'p7-1',
    title: 'Thông báo',
    type: 'single',
    text: `NOTICE TO ALL TENANTS

The parking garage at Riverside Tower will be closed on Saturday, October 12, from 7:00 A.M. to 6:00 P.M. for repainting. Vehicles left in the garage during this time will be moved to the lot on Pine Street at the owner's expense.

Tenants who need parking that day may use the Central Plaza garage across the street free of charge. Simply show your Riverside Tower parking card to the attendant.

For questions, contact building management at 555-0142.`,
    qs: [
      { q: 'Why will the garage be closed?', o: ['For repainting', 'For a private event', 'Because of a flood', 'For security checks'], a: 0, e: 'Câu đầu: “closed ... for repainting”.' },
      { q: 'What will happen to cars left in the garage?', o: ['They will be fined.', 'They will be moved to another lot.', 'They will be washed.', 'They will be locked inside.'], a: 1, e: '“will be moved to the lot on Pine Street”.' },
      { q: 'What must tenants show to park at Central Plaza for free?', o: ['A driver’s license', 'A receipt', 'Their parking card', 'An ID badge'], a: 2, e: '“show your Riverside Tower parking card”.' },
    ],
  },
  {
    id: 'p7-2',
    title: 'Email',
    type: 'single',
    text: `From: Linh Tran <ltran@sunrisefoods.com>
To: Michael Ortiz <mortiz@ortizdesign.com>
Date: March 3
Subject: Packaging design

Dear Mr. Ortiz,

Thank you for sending the three packaging designs for our new line of rice crackers. Our team reviewed them yesterday, and we all prefer the second design with the green background. However, we would like the logo to be slightly larger and the text on the back translated into Vietnamese and Thai, since we plan to sell the product in both countries.

Could you send a revised version by March 10? We need to finalize everything before our meeting with the printer on March 14.

Best regards,
Linh Tran
Product Manager, Sunrise Foods`,
    qs: [
      { q: 'What is the purpose of the email?', o: ['To place an order for crackers', 'To request changes to a design', 'To cancel a meeting', 'To hire a new designer'], a: 1, e: 'Chị Linh chọn mẫu thứ 2 và yêu cầu chỉnh sửa (logo lớn hơn, dịch chữ).' },
      { q: 'What is indicated about the product?', o: ['It will be sold in two countries.', 'It is already in stores.', 'It comes in three flavors.', 'It has a red package.'], a: 0, e: '“we plan to sell the product in both countries” (Việt Nam và Thái Lan).' },
      { q: 'When will Sunrise Foods meet with the printer?', o: ['March 3', 'March 10', 'March 14', 'March 30'], a: 2, e: '“our meeting with the printer on March 14”.' },
      { q: 'The word “finalize” in paragraph 2 is closest in meaning to', o: ['complete', 'begin', 'discuss', 'print'], a: 0, e: '<b>finalize</b> = hoàn tất → complete.' },
    ],
  },
  {
    id: 'p7-3',
    title: 'Quảng cáo',
    type: 'single',
    text: `GREENLEAF CO-WORKING SPACE — NOW OPEN IN DISTRICT 1!

Need a quiet, professional place to work? Greenleaf offers:
• High-speed internet and printing
• Private meeting rooms (book online up to 2 weeks in advance)
• Free coffee and tea all day
• 24-hour access for monthly members

Membership options:
Day Pass – $15
Monthly Flexible Desk – $180
Monthly Private Office – $450

Sign up before May 31 and get your first month at 20% off! Visit greenleafwork.com for a virtual tour.`,
    qs: [
      { q: 'What is NOT mentioned as a feature of Greenleaf?', o: ['Free drinks', 'Meeting rooms', 'Free parking', 'Printing'], a: 2, e: 'Quảng cáo không nhắc đến chỗ đậu xe miễn phí.' },
      { q: 'Who can use the space 24 hours a day?', o: ['Day pass holders', 'Monthly members', 'Anyone', 'Only staff'], a: 1, e: '“24-hour access for monthly members”.' },
      { q: 'How can people receive a discount?', o: ['By booking a tour', 'By signing up before May 31', 'By paying in cash', 'By bringing a friend'], a: 1, e: '“Sign up before May 31 and get ... 20% off”.' },
    ],
  },
  {
    id: 'p7-4',
    title: 'Chuỗi tin nhắn',
    type: 'single',
    text: `Minh Le (9:02 A.M.): Hi Sara, are you at the office yet? The client from Osaka arrives at 10.
Sara Kim (9:04 A.M.): Not yet. My train is delayed. I should be there by 9:45.
Minh Le (9:05 A.M.): OK. Did you bring the product samples?
Sara Kim (9:06 A.M.): They're in my bag. Could you set up the projector in Room B?
Minh Le (9:07 A.M.): Sure thing. I'll also order some refreshments.
Sara Kim (9:08 A.M.): Great. Thanks a lot!`,
    qs: [
      { q: 'Why is Ms. Kim late?', o: ['She overslept.', 'Her train is delayed.', 'She forgot the samples.', 'She is meeting another client.'], a: 1, e: '“My train is delayed.”' },
      { q: 'At 9:07 A.M., what does Mr. Le mean when he writes, “Sure thing”?', o: ['He agrees to prepare the projector.', 'He is sure the client will be late.', 'He will bring the samples.', 'He wants to change rooms.'], a: 0, e: 'Đáp lại lời nhờ “set up the projector” → đồng ý làm.' },
      { q: 'What will Mr. Le probably do next?', o: ['Call the client', 'Order refreshments', 'Go to the train station', 'Print documents'], a: 1, e: '“I’ll also order some refreshments.”' },
    ],
  },
  {
    id: 'p7-5',
    title: 'Đoạn kép: Lịch hội thảo + Email',
    type: 'double',
    text: `[TEXT 1 — Schedule]
Vietnam Retail Forum — Saturday, November 9
9:00 – 9:45   Opening speech: "The Future of E-commerce" — Dr. Hoa Nguyen
10:00 – 11:00  Workshop A: Social Media Marketing — Kevin Park (Room 201)
10:00 – 11:00  Workshop B: Managing Inventory — Lan Vo (Room 305)
11:15 – 12:00  Panel discussion: Customer Loyalty (Main Hall)
12:00 – 13:00  Lunch (included with registration)

[TEXT 2 — Email]
To: registration@retailforum.vn
From: tuan.dang@mailbox.com
Date: November 1

Hello,
I registered for the forum last week. I originally signed up for the social media workshop, but I would now like to attend the session on inventory instead, since my company has just opened a new warehouse. Also, I am a vegetarian. Please let me know whether a vegetarian lunch option will be available.
Thank you,
Tuan Dang`,
    qs: [
      { q: 'Which workshop does Mr. Dang want to attend now?', o: ['Workshop A', 'Workshop B', 'The panel discussion', 'The opening speech'], a: 1, e: 'Muốn chuyển sang phần “inventory” → Workshop B (Lan Vo).' },
      { q: 'In which room will Mr. Dang most likely be at 10:30?', o: ['Room 201', 'Room 305', 'Main Hall', 'The cafeteria'], a: 1, e: 'Kết hợp 2 văn bản: Workshop B ở Room 305, 10:00–11:00.' },
      { q: 'Why does Mr. Dang want to change sessions?', o: ['His company opened a new warehouse.', 'The first workshop is full.', 'He knows the speaker.', 'He has to leave early.'], a: 0, e: '“since my company has just opened a new warehouse”.' },
      { q: 'What does Mr. Dang ask about?', o: ['Parking', 'A refund', 'Meal options', 'Hotel rooms'], a: 2, e: 'Hỏi về bữa trưa chay (vegetarian lunch option).' },
    ],
  },
];
