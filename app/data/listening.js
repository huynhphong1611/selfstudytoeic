// Đề luyện Listening tự biên soạn. Âm thanh phát bằng giọng đọc máy (Web Speech API).
// Mỗi lượt thoại: [vai, câu]. Vai M = nam, W = nữ, N = người dẫn.

// Part 1 – Mô tả tranh. Vì app không dùng ảnh, tranh được mô tả bằng biểu tượng + chú thích.
export const PART1 = [
  { scene: '👩‍💼🖨️📄', desc: 'Một phụ nữ đứng cạnh máy photocopy, tay cầm xấp giấy.', o: ['She is typing on a keyboard.', 'She is using a copy machine.', 'She is opening a window.', 'She is drinking some coffee.'], a: 1, e: 'Người phụ nữ đang dùng máy photocopy.' },
  { scene: '👨‍🍳🍳🔥', desc: 'Đầu bếp đang nấu ăn trên bếp.', o: ['A man is washing dishes.', 'A man is setting a table.', 'A man is cooking some food.', 'A man is reading a menu.'], a: 2, e: 'Đầu bếp đang nấu ăn.' },
  { scene: '🚗🚗🅿️🌳', desc: 'Bãi đậu xe có nhiều ô tô xếp hàng, bên cạnh có cây.', o: ['Some cars are parked in a row.', 'A car is being repaired.', 'People are crossing the street.', 'A truck is being loaded.'], a: 0, e: 'Ô tô đậu thành hàng. Câu bị động tiếp diễn (is being repaired) là bẫy: không có ai đang sửa.' },
  { scene: '👥💼🗣️📊', desc: 'Một nhóm người ngồi quanh bàn họp, một người chỉ vào biểu đồ.', o: ['They are leaving the room.', 'A man is pointing at a chart.', 'They are eating lunch.', 'The chairs are stacked up.'], a: 1, e: 'Một người đàn ông đang chỉ vào biểu đồ.' },
  { scene: '📦📦📦🏬', desc: 'Những thùng hàng xếp chồng lên nhau trong kho, không có người.', o: ['A worker is lifting a box.', 'Boxes have been stacked in a warehouse.', 'Shelves are being painted.', 'A woman is opening a package.'], a: 1, e: 'Tranh không có người → loại các câu có người. Thùng hàng đã được xếp chồng (have been stacked).' },
];

// Part 2 – Hỏi đáp: 1 câu hỏi + 3 đáp án, chọn câu đáp phù hợp.
export const PART2 = [
  { q: 'Where is the marketing meeting being held?', o: ['At two o’clock.', 'In Conference Room B.', 'Yes, I’ll be there.'], a: 1, e: 'Hỏi “Where” → địa điểm.' },
  { q: 'When will the new printer be delivered?', o: ['By the end of the week.', 'In the copy room.', 'A color printer.'], a: 0, e: 'Hỏi “When” → thời gian.' },
  { q: 'Who is in charge of the budget report?', o: ['It’s due on Friday.', 'Ms. Patel is.', 'About five thousand dollars.'], a: 1, e: 'Hỏi “Who” → người.' },
  { q: 'Why was the flight delayed?', o: ['Because of the snowstorm.', 'Gate twelve.', 'Two hours ago.'], a: 0, e: 'Hỏi “Why” → lý do.' },
  { q: 'Would you like me to help you with those boxes?', o: ['They’re in the storage room.', 'Thanks, that would be great.', 'I like the blue one.'], a: 1, e: 'Lời đề nghị giúp đỡ → cảm ơn và đồng ý.' },
  { q: 'Haven’t you finished the presentation yet?', o: ['I’m almost done.', 'Yes, it was presented.', 'The present is wrapped.'], a: 0, e: 'Câu hỏi phủ định → trả lời theo thực tế. Bẫy lặp âm: presented / present.' },
  { q: 'How often do you visit the factory?', o: ['By car.', 'About once a month.', 'For three hours.'], a: 1, e: '“How often” → tần suất.' },
  { q: 'Should we take a taxi or the subway?', o: ['Yes, we should.', 'The subway is faster at this hour.', 'It takes ten minutes.'], a: 1, e: 'Câu hỏi lựa chọn (A or B) → không trả lời Yes/No.' },
  { q: 'The quarterly sales figures look good, don’t they?', o: ['Yes, better than we expected.', 'I’ll figure it out.', 'It’s on the fourth floor.'], a: 0, e: 'Câu hỏi đuôi → đồng ý/không đồng ý. Bẫy: figures / figure out.' },
  { q: 'Can you send me a copy of the contract?', o: ['A cup of coffee, please.', 'Sure, I’ll email it right away.', 'The contact list is updated.'], a: 1, e: 'Yêu cầu → đồng ý làm. Bẫy âm: copy/coffee, contract/contact.' },
  { q: 'Which hotel did you book for the conference?', o: ['The one next to the convention center.', 'I read that book.', 'For three nights.'], a: 0, e: '“Which” → chọn cái nào. “The one...” là cách trả lời rất hay gặp.' },
  { q: 'I can’t find the key to the supply closet.', o: ['Ms. Ho has a spare one.', 'Yes, it’s very close.', 'The supplies are expensive.'], a: 0, e: 'Câu trần thuật nêu vấn đề → đưa ra giải pháp.' },
  { q: 'What time does the store close tonight?', o: ['Near the bank.', 'At nine thirty.', 'Clothes are on sale.'], a: 1, e: '“What time” → giờ. Bẫy âm: close / clothes.' },
  { q: 'Why don’t we order lunch for the team?', o: ['Because it was late.', 'That’s a good idea.', 'At the restaurant.'], a: 1, e: '“Why don’t we...?” là lời gợi ý, không hỏi lý do → đồng ý.' },
  { q: 'Has the client approved the new design?', o: ['I haven’t heard back yet.', 'She designed it herself.', 'Approximately ten.'], a: 0, e: 'Câu trả lời gián tiếp “chưa nghe phản hồi” là kiểu đáp án đúng rất phổ biến.' },
];

// Part 3 – Hội thoại.
export const PART3 = [
  {
    id: 'p3-1',
    title: 'Đặt phòng họp',
    lines: [
      ['W', 'Hi, Daniel. I’d like to book the large conference room for Thursday afternoon. We have clients visiting from Singapore.'],
      ['M', 'Let me check. I’m sorry, the large room is reserved all day Thursday for the board meeting. But the medium room on the third floor is available.'],
      ['W', 'How many people does it hold? There will be twelve of us.'],
      ['M', 'It seats fourteen, and it has a new video screen. I can reserve it for you from one to five.'],
      ['W', 'Perfect. Could you also arrange for some coffee and snacks?'],
    ],
    qs: [
      { q: 'Why does the woman want to book a room?', o: ['To interview candidates', 'To meet with visiting clients', 'To hold a training session', 'To have a board meeting'], a: 1, e: '“We have clients visiting from Singapore.”' },
      { q: 'What problem does the man mention?', o: ['The large room is already reserved.', 'The video screen is broken.', 'The building is closed on Thursday.', 'The clients canceled.'], a: 0, e: '“the large room is reserved all day Thursday”.' },
      { q: 'What does the woman ask the man to do?', o: ['Call the clients', 'Arrange refreshments', 'Print documents', 'Fix the screen'], a: 1, e: '“arrange for some coffee and snacks” = refreshments.' },
    ],
  },
  {
    id: 'p3-2',
    title: 'Giao hàng bị chậm',
    lines: [
      ['M', 'Good morning, this is Kevin from Lotus Electronics. I’m calling about our order of fifty laptops. They were supposed to arrive yesterday.'],
      ['W', 'I’m very sorry, Mr. Kevin. There was a problem at our warehouse, and the shipment left a day late. It should reach you this afternoon.'],
      ['M', 'That’s fine, but we need them set up before our new employees start tomorrow.'],
      ['W', 'I understand. To make up for the delay, we’ll send a technician to help with the installation at no charge.'],
    ],
    qs: [
      { q: 'Why is the man calling?', o: ['To place a new order', 'To ask about a late delivery', 'To return damaged items', 'To schedule an interview'], a: 1, e: 'Đơn hàng lẽ ra đến hôm qua nhưng chưa đến.' },
      { q: 'What caused the problem?', o: ['Bad weather', 'A warehouse issue', 'An incorrect address', 'A payment error'], a: 1, e: '“There was a problem at our warehouse”.' },
      { q: 'What does the woman offer?', o: ['A full refund', 'A discount on the next order', 'Free installation help', 'Express shipping'], a: 2, e: '“send a technician to help with the installation at no charge”.' },
    ],
  },
  {
    id: 'p3-3',
    title: 'Chuẩn bị hội chợ việc làm',
    lines: [
      ['W', 'Tom, are we ready for the job fair at the university next week?'],
      ['M', 'Almost. The banners are printed, but we’re still short on brochures. The printer said they won’t be ready until Friday.'],
      ['W', 'The fair starts Thursday morning. Can we print some here in the office?'],
      ['M', 'Good idea. I’ll print a hundred copies today, and the rest can be picked up on Friday for the second day.'],
    ],
    qs: [
      { q: 'What are the speakers preparing for?', o: ['A product launch', 'A job fair', 'A training workshop', 'A board meeting'], a: 1, e: '“the job fair at the university”.' },
      { q: 'What is the problem?', o: ['The banners are wrong.', 'The brochures will be late.', 'The venue changed.', 'Staff are sick.'], a: 1, e: 'Tờ rơi đến thứ Sáu mới xong, trong khi hội chợ bắt đầu thứ Năm.' },
      { q: 'What will the man do today?', o: ['Call the university', 'Print some brochures', 'Pick up the banners', 'Cancel the order'], a: 1, e: '“I’ll print a hundred copies today”.' },
    ],
  },
  {
    id: 'p3-4',
    title: 'Đặt bàn nhà hàng',
    lines: [
      ['M', 'Hello, I’d like to make a reservation for eight people this Saturday at seven p.m.'],
      ['W', 'Let me see. We’re fully booked at seven, but we have a table for eight at seven thirty. Would that work?'],
      ['M', 'Yes, that’s fine. It’s for a colleague’s retirement dinner. Is it possible to have a private room?'],
      ['W', 'Our private room requires a minimum order of three hundred dollars, but for eight people that shouldn’t be a problem. May I have your name and phone number?'],
    ],
    qs: [
      { q: 'What time will the man’s group most likely arrive?', o: ['At 7:00', 'At 7:30', 'At 8:00', 'At 8:30'], a: 1, e: '7 giờ đã kín, nhận bàn 7 giờ 30.' },
      { q: 'What is the occasion?', o: ['A birthday', 'A retirement', 'A promotion', 'A wedding'], a: 1, e: '“a colleague’s retirement dinner”.' },
      { q: 'What does the woman say about the private room?', o: ['It is closed.', 'It requires a minimum order.', 'It holds six people.', 'It is free on weekends.'], a: 1, e: '“requires a minimum order of three hundred dollars”.' },
    ],
  },
];

// Part 4 – Bài nói ngắn.
export const PART4 = [
  {
    id: 'p4-1',
    title: 'Thông báo tại sân bay',
    lines: [['N', 'Attention, passengers on Pacific Air flight 207 to Tokyo. Due to a mechanical issue, this flight will now depart from Gate 15 instead of Gate 9. The new departure time is 4:45 P.M. Passengers who need to make connecting flights should speak to an agent at the service desk near Gate 12. We apologize for the inconvenience and thank you for your patience.']],
    qs: [
      { q: 'What has changed about the flight?', o: ['The destination', 'The gate and departure time', 'The airline', 'The seat numbers'], a: 1, e: 'Cổng đổi từ 9 sang 15 và giờ khởi hành mới.' },
      { q: 'Why was the flight changed?', o: ['Bad weather', 'A mechanical issue', 'A crew shortage', 'Heavy traffic'], a: 1, e: '“Due to a mechanical issue”.' },
      { q: 'Where should passengers with connecting flights go?', o: ['To Gate 9', 'To Gate 15', 'To the service desk near Gate 12', 'To the baggage claim'], a: 2, e: '“speak to an agent at the service desk near Gate 12”.' },
    ],
  },
  {
    id: 'p4-2',
    title: 'Tin nhắn thoại',
    lines: [['N', 'Hi, this is Rachel Moore from Harbor View Apartments. I’m calling about your application for the two-bedroom unit. I’m happy to tell you it has been approved. Before you can move in on the first of next month, we’ll need you to sign the lease and pay a security deposit equal to one month’s rent. Our office is open until six on weekdays. Please call me back at 555-0198 to set up a time.']],
    qs: [
      { q: 'Who most likely is the speaker?', o: ['A real estate agent or property manager', 'A bank teller', 'A moving company worker', 'A hotel receptionist'], a: 0, e: 'Gọi về đơn thuê căn hộ, yêu cầu ký hợp đồng thuê.' },
      { q: 'What must the listener do before moving in?', o: ['Paint the unit', 'Sign a lease and pay a deposit', 'Attend an interview', 'Buy insurance'], a: 1, e: '“sign the lease and pay a security deposit”.' },
      { q: 'What is the listener asked to do?', o: ['Send an email', 'Visit on the weekend', 'Return the call', 'Mail a check'], a: 2, e: '“Please call me back”.' },
    ],
  },
  {
    id: 'p4-3',
    title: 'Phát biểu trong cuộc họp',
    lines: [['N', 'Good morning, everyone. Before we start, I want to share some good news. Our customer satisfaction scores rose by fifteen percent this quarter, mainly because of the new online chat service. To keep improving, we’ll be hiring three more support staff next month. Today, I’d like each team leader to share one idea for reducing customer wait times. Let’s start with the sales team.']],
    qs: [
      { q: 'What is the good news?', o: ['Sales doubled.', 'Customer satisfaction improved.', 'A new office opened.', 'Costs were reduced.'], a: 1, e: '“customer satisfaction scores rose by fifteen percent”.' },
      { q: 'What does the speaker say will happen next month?', o: ['New staff will be hired.', 'The chat service will close.', 'Prices will increase.', 'A survey will be sent.'], a: 0, e: '“hiring three more support staff next month”.' },
      { q: 'What will the sales team do next?', o: ['Present a sales report', 'Share an idea', 'Leave the meeting', 'Meet a customer'], a: 1, e: 'Mỗi trưởng nhóm chia sẻ một ý tưởng, bắt đầu với nhóm sales.' },
    ],
  },
];
