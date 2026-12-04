// 600 từ vựng TOEIC, chia 50 bài theo chủ đề (khung từ theo "600 Essential Words for the TOEIC").
// Nghĩa tiếng Việt, phiên âm và câu ví dụ do app tự biên soạn.
// Mỗi từ: [từ, loại từ, phiên âm IPA, nghĩa tiếng Việt, câu ví dụ]

export const GROUPS = [
  { id: 1, en: 'General Business', vi: 'Kinh doanh chung' },
  { id: 2, en: 'Office Issues', vi: 'Công việc văn phòng' },
  { id: 3, en: 'Personnel', vi: 'Nhân sự' },
  { id: 4, en: 'Purchasing', vi: 'Mua sắm & cung ứng' },
  { id: 5, en: 'Financing and Budgeting', vi: 'Tài chính & ngân sách' },
  { id: 6, en: 'Management Issues', vi: 'Quản lý' },
  { id: 7, en: 'Restaurants and Events', vi: 'Nhà hàng & sự kiện' },
  { id: 8, en: 'Travel', vi: 'Du lịch & đi lại' },
  { id: 9, en: 'Entertainment', vi: 'Giải trí' },
  { id: 10, en: 'Health', vi: 'Sức khỏe' },
];

const LESSONS_RAW = [];
const L = (id, en, vi, words) => LESSONS_RAW.push({ id, en, vi, group: Math.ceil(id / 5), words });

L(1, 'Contracts', 'Hợp đồng', [
  ['abide by', 'v.', '/əˈbaɪd baɪ/', 'tuân theo, tuân thủ', 'All suppliers must abide by the terms of the contract.'],
  ['agreement', 'n.', '/əˈɡriːmənt/', 'sự thỏa thuận, hợp đồng', 'The two companies signed an agreement to share the warehouse.'],
  ['assurance', 'n.', '/əˈʃʊərəns/', 'sự cam đoan, sự bảo đảm', 'The manager gave us his assurance that the order would arrive on time.'],
  ['cancellation', 'n.', '/ˌkænsəˈleɪʃn/', 'sự hủy bỏ', 'A cancellation fee applies if you cancel less than 24 hours before.'],
  ['determine', 'v.', '/dɪˈtɜːmɪn/', 'xác định, quyết định', 'The committee will determine the final budget next week.'],
  ['engage', 'v.', '/ɪnˈɡeɪdʒ/', 'tham gia; thu hút; thuê', 'The firm engaged a lawyer to review the lease.'],
  ['establish', 'v.', '/ɪˈstæblɪʃ/', 'thành lập, thiết lập', 'The company was established in 1998.'],
  ['obligate', 'v.', '/ˈɒblɪɡeɪt/', 'bắt buộc, ràng buộc', 'The contract obligates the tenant to pay rent monthly.'],
  ['party', 'n.', '/ˈpɑːti/', 'bên (trong hợp đồng)', 'Both parties must sign the document before it becomes valid.'],
  ['provision', 'n.', '/prəˈvɪʒn/', 'điều khoản; sự cung cấp', 'The contract includes a provision for early termination.'],
  ['resolve', 'v.', '/rɪˈzɒlv/', 'giải quyết', 'The two sides resolved their dispute without going to court.'],
  ['specific', 'adj.', '/spəˈsɪfɪk/', 'cụ thể, riêng biệt', 'Please give specific instructions for the delivery.'],
]);

L(2, 'Marketing', 'Tiếp thị', [
  ['attract', 'v.', '/əˈtrækt/', 'thu hút, hấp dẫn', 'The new store design attracts more young customers.'],
  ['compare', 'v.', '/kəmˈpeər/', 'so sánh', 'Customers often compare prices online before buying.'],
  ['competition', 'n.', '/ˌkɒmpəˈtɪʃn/', 'sự cạnh tranh; cuộc thi', 'Competition in the smartphone market is very strong.'],
  ['consume', 'v.', '/kənˈsjuːm/', 'tiêu thụ, tiêu dùng', 'This new printer consumes less energy than the old one.'],
  ['convince', 'v.', '/kənˈvɪns/', 'thuyết phục', 'She convinced the client to sign a two-year contract.'],
  ['currently', 'adv.', '/ˈkʌrəntli/', 'hiện tại, hiện nay', 'We are currently looking for a marketing assistant.'],
  ['fad', 'n.', '/fæd/', 'mốt nhất thời', 'Many people thought the product was just a fad.'],
  ['inspiration', 'n.', '/ˌɪnspəˈreɪʃn/', 'nguồn cảm hứng', 'Her success is an inspiration to the whole team.'],
  ['market', 'n./v.', '/ˈmɑːkɪt/', 'thị trường; tiếp thị', 'The company plans to market the drink to teenagers.'],
  ['persuasion', 'n.', '/pəˈsweɪʒn/', 'sự thuyết phục', 'After some persuasion, the director approved the plan.'],
  ['productive', 'adj.', '/prəˈdʌktɪv/', 'năng suất, hiệu quả', 'We had a very productive meeting this morning.'],
  ['satisfaction', 'n.', '/ˌsætɪsˈfækʃn/', 'sự hài lòng', 'Customer satisfaction is our top priority.'],
]);

L(3, 'Warranties', 'Bảo hành', [
  ['characteristic', 'n./adj.', '/ˌkærəktəˈrɪstɪk/', 'đặc điểm; đặc trưng', 'Durability is the main characteristic of this brand.'],
  ['consequence', 'n.', '/ˈkɒnsɪkwəns/', 'hậu quả, kết quả', 'Opening the device yourself may have serious consequences for the warranty.'],
  ['consider', 'v.', '/kənˈsɪdər/', 'cân nhắc, xem xét', 'Please consider buying the extended warranty.'],
  ['cover', 'v.', '/ˈkʌvər/', 'bao gồm, chi trả (bảo hiểm)', 'The warranty covers parts and labor for two years.'],
  ['expiration', 'n.', '/ˌekspəˈreɪʃn/', 'sự hết hạn', 'Check the expiration date on your warranty card.'],
  ['frequently', 'adv.', '/ˈfriːkwəntli/', 'thường xuyên', 'This model frequently needs repairs.'],
  ['imply', 'v.', '/ɪmˈplaɪ/', 'ngụ ý, ám chỉ', 'The low price implies that the quality is not very high.'],
  ['promise', 'n./v.', '/ˈprɒmɪs/', 'lời hứa; hứa', 'The company promised to replace any broken parts for free.'],
  ['protect', 'v.', '/prəˈtekt/', 'bảo vệ', 'This case protects your phone from water damage.'],
  ['reputation', 'n.', '/ˌrepjuˈteɪʃn/', 'danh tiếng', 'The manufacturer has a reputation for excellent service.'],
  ['require', 'v.', '/rɪˈkwaɪər/', 'yêu cầu, đòi hỏi', 'The warranty requires proof of purchase.'],
  ['variety', 'n.', '/vəˈraɪəti/', 'sự đa dạng, nhiều loại', 'We offer a variety of service plans.'],
]);

L(4, 'Business Planning', 'Lập kế hoạch kinh doanh', [
  ['address', 'v.', '/əˈdres/', 'giải quyết, đề cập; phát biểu', 'The new plan addresses the problem of high costs.'],
  ['avoid', 'v.', '/əˈvɔɪd/', 'tránh', 'To avoid delays, submit your report by Friday.'],
  ['demonstrate', 'v.', '/ˈdemənstreɪt/', 'chứng minh; trình diễn', 'The sales figures demonstrate that the campaign worked.'],
  ['develop', 'v.', '/dɪˈveləp/', 'phát triển, xây dựng', 'We need to develop a five-year business plan.'],
  ['evaluate', 'v.', '/ɪˈvæljueɪt/', 'đánh giá', 'The board will evaluate each proposal carefully.'],
  ['gather', 'v.', '/ˈɡæðər/', 'thu thập, tập hợp', 'The team gathered information about local competitors.'],
  ['offer', 'v./n.', '/ˈɒfər/', 'đề nghị, cung cấp; lời đề nghị', 'The bank offered us a low-interest loan.'],
  ['primarily', 'adv.', '/praɪˈmerəli/', 'chủ yếu', 'Our business is primarily focused on online sales.'],
  ['risk', 'n.', '/rɪsk/', 'rủi ro', 'Opening a second store is a big financial risk.'],
  ['strategy', 'n.', '/ˈstrætədʒi/', 'chiến lược', 'The marketing strategy targets young professionals.'],
  ['strong', 'adj.', '/strɒŋ/', 'mạnh, vững chắc', 'The company is in a strong position to grow.'],
  ['substitution', 'n.', '/ˌsʌbstɪˈtjuːʃn/', 'sự thay thế', 'The substitution of cheaper materials lowered our costs.'],
]);

L(5, 'Conferences', 'Hội nghị', [
  ['accommodate', 'v.', '/əˈkɒmədeɪt/', 'chứa được; đáp ứng', 'The hall can accommodate up to 500 guests.'],
  ['arrangement', 'n.', '/əˈreɪndʒmənt/', 'sự sắp xếp, sự chuẩn bị', 'Ms. Lee is in charge of the travel arrangements.'],
  ['association', 'n.', '/əˌsəʊsiˈeɪʃn/', 'hiệp hội', 'The national association holds its conference every spring.'],
  ['attend', 'v.', '/əˈtend/', 'tham dự', 'More than 300 people attended the opening session.'],
  ['get in touch', 'v.', '/ɡet ɪn tʌtʃ/', 'liên lạc', 'Please get in touch with the organizer if you need a room.'],
  ['hold', 'v.', '/həʊld/', 'tổ chức; chứa', 'The conference will be held in Da Nang this year.'],
  ['location', 'n.', '/ləʊˈkeɪʃn/', 'địa điểm, vị trí', 'The hotel is in a convenient location near the airport.'],
  ['overcrowded', 'adj.', '/ˌəʊvəˈkraʊdɪd/', 'quá đông', 'The workshop room was overcrowded, so some people stood.'],
  ['register', 'v.', '/ˈredʒɪstər/', 'đăng ký', 'You can register for the event online.'],
  ['select', 'v.', '/sɪˈlekt/', 'chọn lựa', 'Participants may select three workshops to attend.'],
  ['session', 'n.', '/ˈseʃn/', 'phiên, buổi (họp, học)', 'The afternoon session begins at 1:30.'],
  ['take part in', 'v.', '/teɪk pɑːt ɪn/', 'tham gia', 'Everyone is encouraged to take part in the discussion.'],
]);

L(6, 'Computers', 'Máy tính', [
  ['access', 'n./v.', '/ˈækses/', 'quyền truy cập; truy cập', 'Only managers have access to the payroll files.'],
  ['allocate', 'v.', '/ˈæləkeɪt/', 'phân bổ', 'We allocated more memory to the database server.'],
  ['compatible', 'adj.', '/kəmˈpætəbl/', 'tương thích', 'This software is not compatible with older computers.'],
  ['delete', 'v.', '/dɪˈliːt/', 'xóa', 'Do not delete any files from the shared folder.'],
  ['display', 'v./n.', '/dɪˈspleɪ/', 'hiển thị; màn hình, sự trưng bày', 'The screen displays an error message when it starts.'],
  ['duplicate', 'v./n.', '/ˈdjuːplɪkeɪt/', 'sao chép; bản sao', 'Please duplicate this file before you edit it.'],
  ['failure', 'n.', '/ˈfeɪljər/', 'sự hỏng hóc, thất bại', 'A power failure shut down all the computers.'],
  ['figure out', 'v.', '/ˈfɪɡər aʊt/', 'tìm ra, hiểu ra', 'The technician figured out what caused the problem.'],
  ['ignore', 'v.', '/ɪɡˈnɔːr/', 'phớt lờ, bỏ qua', 'Never ignore a security warning from your computer.'],
  ['search', 'n./v.', '/sɜːtʃ/', 'sự tìm kiếm; tìm kiếm', 'Use the search box to find old emails.'],
  ['shut down', 'v.', '/ʃʌt daʊn/', 'tắt (máy)', 'Please shut down your computer before you leave.'],
  ['warning', 'n.', '/ˈwɔːnɪŋ/', 'cảnh báo', 'A warning appeared when the battery was low.'],
]);

L(7, 'Office Technology', 'Công nghệ văn phòng', [
  ['affordable', 'adj.', '/əˈfɔːdəbl/', 'giá phải chăng', 'We found an affordable copier for the small office.'],
  ['as needed', 'adv.', '/æz ˈniːdɪd/', 'khi cần', 'Order more paper as needed.'],
  ['be in charge of', 'v.', '/bi ɪn tʃɑːdʒ əv/', 'phụ trách', 'Mr. Tran is in charge of office equipment.'],
  ['capacity', 'n.', '/kəˈpæsəti/', 'công suất, sức chứa', 'The new printer has a capacity of 50 pages per minute.'],
  ['durable', 'adj.', '/ˈdjʊərəbl/', 'bền', 'These durable laptops can survive a fall.'],
  ['initiative', 'n.', '/ɪˈnɪʃətɪv/', 'sáng kiến; tính chủ động', 'She took the initiative to update the old system.'],
  ['physically', 'adv.', '/ˈfɪzɪkli/', 'về mặt thể chất, vật lý', 'The server is physically located in another building.'],
  ['provider', 'n.', '/prəˈvaɪdər/', 'nhà cung cấp', 'We changed our internet provider last month.'],
  ['recur', 'v.', '/rɪˈkɜːr/', 'tái diễn, lặp lại', 'Call the technician if the problem recurs.'],
  ['reduction', 'n.', '/rɪˈdʌkʃn/', 'sự giảm', 'The new machines led to a reduction in paper use.'],
  ['stay on top of', 'v.', '/steɪ ɒn tɒp əv/', 'nắm bắt kịp, theo sát', 'It is hard to stay on top of new technology.'],
  ['stock', 'n./v.', '/stɒk/', 'hàng tồn kho; dự trữ', 'We keep a large stock of ink cartridges.'],
]);

L(8, 'Office Procedures', 'Quy trình văn phòng', [
  ['appreciation', 'n.', '/əˌpriːʃiˈeɪʃn/', 'sự cảm kích, sự đánh giá cao', 'The manager expressed her appreciation for our hard work.'],
  ['be made of', 'v.', '/bi meɪd əv/', 'được làm từ', 'This desk is made of recycled wood.'],
  ['bring in', 'v.', '/brɪŋ ɪn/', 'đưa vào, thuê (người)', 'The company brought in an expert to train the staff.'],
  ['casually', 'adv.', '/ˈkæʒuəli/', 'thoải mái, giản dị', 'Employees may dress casually on Fridays.'],
  ['code', 'n.', '/kəʊd/', 'quy tắc, bộ luật; mã', 'Please follow the office dress code.'],
  ['expose', 'v.', '/ɪkˈspəʊz/', 'tiếp xúc; phơi bày', 'New staff are exposed to many different tasks.'],
  ['glimpse', 'n.', '/ɡlɪmps/', 'cái nhìn thoáng qua', 'The tour gave visitors a glimpse of daily office life.'],
  ['out of', 'prep.', '/aʊt əv/', 'hết, không còn', 'We are out of copy paper again.'],
  ['outdated', 'adj.', '/ˌaʊtˈdeɪtɪd/', 'lỗi thời', 'The employee handbook is outdated and needs revising.'],
  ['practice', 'n.', '/ˈpræktɪs/', 'thông lệ, cách làm; sự luyện tập', 'It is common practice to reply to emails within a day.'],
  ['reinforce', 'v.', '/ˌriːɪnˈfɔːs/', 'củng cố, tăng cường', 'The training reinforced the importance of safety.'],
  ['verbally', 'adv.', '/ˈvɜːbəli/', 'bằng lời nói', 'He agreed verbally but has not signed the form yet.'],
]);

L(9, 'Electronics', 'Thiết bị điện tử', [
  ['disk', 'n.', '/dɪsk/', 'đĩa', 'Save a backup copy on an external disk.'],
  ['facilitate', 'v.', '/fəˈsɪlɪteɪt/', 'tạo điều kiện, làm dễ dàng', 'The new software facilitates communication between offices.'],
  ['network', 'n./v.', '/ˈnetwɜːk/', 'mạng lưới; giao lưu, kết nối', 'All computers are connected to the office network.'],
  ['popularity', 'n.', '/ˌpɒpjuˈlærəti/', 'sự phổ biến', 'The popularity of tablets has grown quickly.'],
  ['process', 'n./v.', '/ˈprəʊses/', 'quy trình; xử lý', 'The computer can process large amounts of data.'],
  ['replace', 'v.', '/rɪˈpleɪs/', 'thay thế', 'We need to replace the battery in this remote.'],
  ['revolution', 'n.', '/ˌrevəˈluːʃn/', 'cuộc cách mạng', 'The internet caused a revolution in how we shop.'],
  ['sharp', 'adj.', '/ʃɑːp/', 'rõ nét; sắc bén; (tăng) mạnh', 'The new monitor has a very sharp picture.'],
  ['skill', 'n.', '/skɪl/', 'kỹ năng', 'Basic computer skills are required for this job.'],
  ['software', 'n.', '/ˈsɒftweər/', 'phần mềm', 'Please install the latest version of the software.'],
  ['store', 'v.', '/stɔːr/', 'lưu trữ', 'You can store thousands of photos on this phone.'],
  ['technically', 'adv.', '/ˈteknɪkli/', 'về mặt kỹ thuật', 'The plan is technically possible but very expensive.'],
]);

L(10, 'Correspondence', 'Thư từ giao dịch', [
  ['assemble', 'v.', '/əˈsembl/', 'tập hợp; lắp ráp', 'Please assemble all the documents before the meeting.'],
  ['beforehand', 'adv.', '/bɪˈfɔːhænd/', 'trước (thời điểm nào đó)', 'Call me beforehand if you plan to visit.'],
  ['complication', 'n.', '/ˌkɒmplɪˈkeɪʃn/', 'sự phức tạp, rắc rối', 'There was a complication with the shipping address.'],
  ['courier', 'n.', '/ˈkʊriər/', 'người/dịch vụ chuyển phát', 'The contract was sent by courier this morning.'],
  ['express', 'adj./v.', '/ɪkˈspres/', 'nhanh, hỏa tốc; bày tỏ', 'Send the package by express mail.'],
  ['fold', 'v.', '/fəʊld/', 'gấp', 'Fold the letter neatly and put it in the envelope.'],
  ['layout', 'n.', '/ˈleɪaʊt/', 'bố cục, cách trình bày', 'I like the layout of the new brochure.'],
  ['mention', 'v.', '/ˈmenʃn/', 'đề cập', 'Please mention the order number in your email.'],
  ['petition', 'n.', '/pəˈtɪʃn/', 'đơn kiến nghị', 'Over 200 employees signed the petition.'],
  ['proof', 'v./n.', '/pruːf/', 'đọc soát lỗi; bằng chứng', 'Please proof the letter before you send it.'],
  ['register', 'v.', '/ˈredʒɪstər/', 'gửi bảo đảm; đăng ký', 'Important documents should be sent by registered mail.'],
  ['revise', 'v.', '/rɪˈvaɪz/', 'sửa lại, chỉnh sửa', 'He revised the report after reading the comments.'],
]);

L(11, 'Job Advertising and Recruiting', 'Tuyển dụng', [
  ['abundant', 'adj.', '/əˈbʌndənt/', 'dồi dào, phong phú', 'There is an abundant supply of skilled workers in the city.'],
  ['accomplishment', 'n.', '/əˈkʌmplɪʃmənt/', 'thành tích, thành tựu', 'List your main accomplishments on your résumé.'],
  ['bring together', 'v.', '/brɪŋ təˈɡeðər/', 'tập hợp, gắn kết', 'The job fair brought together employers and students.'],
  ['candidate', 'n.', '/ˈkændɪdət/', 'ứng viên', 'We interviewed five candidates for the position.'],
  ['come up with', 'v.', '/kʌm ʌp wɪð/', 'nghĩ ra, đưa ra (ý tưởng)', 'The team came up with a new way to find applicants.'],
  ['commensurate', 'adj.', '/kəˈmenʃərət/', 'tương xứng', 'Salary will be commensurate with experience.'],
  ['match', 'v./n.', '/mætʃ/', 'phù hợp, khớp; sự phù hợp', 'Her skills match the job requirements perfectly.'],
  ['profile', 'n.', '/ˈprəʊfaɪl/', 'hồ sơ, mô tả', 'We are looking for a candidate with a strong sales profile.'],
  ['qualifications', 'n.', '/ˌkwɒlɪfɪˈkeɪʃnz/', 'trình độ, bằng cấp', 'Applicants must have the necessary qualifications.'],
  ['recruit', 'v.', '/rɪˈkruːt/', 'tuyển dụng', 'The company recruits new graduates every summer.'],
  ['submit', 'v.', '/səbˈmɪt/', 'nộp, đệ trình', 'Please submit your application by May 15.'],
  ['time-consuming', 'adj.', '/ˈtaɪm kənsjuːmɪŋ/', 'tốn thời gian', 'Reviewing hundreds of résumés is time-consuming.'],
]);

L(12, 'Applying and Interviewing', 'Ứng tuyển & phỏng vấn', [
  ['ability', 'n.', '/əˈbɪləti/', 'khả năng, năng lực', 'She has the ability to work under pressure.'],
  ['apply', 'v.', '/əˈplaɪ/', 'ứng tuyển; áp dụng', 'He applied for the accounting position.'],
  ['background', 'n.', '/ˈbækɡraʊnd/', 'lý lịch, nền tảng', 'Candidates with a background in finance are preferred.'],
  ['be ready for', 'v.', '/bi ˈredi fɔːr/', 'sẵn sàng cho', 'Make sure you are ready for difficult questions.'],
  ['call in', 'v.', '/kɔːl ɪn/', 'mời đến, gọi đến', 'The company called in three applicants for a second interview.'],
  ['confidence', 'n.', '/ˈkɒnfɪdəns/', 'sự tự tin; lòng tin', 'She answered every question with confidence.'],
  ['constantly', 'adv.', '/ˈkɒnstəntli/', 'liên tục, không ngừng', 'The job market is constantly changing.'],
  ['expert', 'n.', '/ˈekspɜːt/', 'chuyên gia', 'We need an expert in data security.'],
  ['follow up', 'v.', '/ˈfɒləʊ ʌp/', 'theo dõi, liên hệ lại', 'Follow up with a thank-you email after the interview.'],
  ['hesitant', 'adj.', '/ˈhezɪtənt/', 'do dự, ngập ngừng', 'He was hesitant to ask about the salary.'],
  ['present', 'v.', '/prɪˈzent/', 'trình bày, giới thiệu', 'Each candidate must present a short project.'],
  ['weakly', 'adv.', '/ˈwiːkli/', 'yếu ớt', 'He answered the last question weakly.'],
]);

L(13, 'Hiring and Training', 'Tuyển dụng & đào tạo', [
  ['conduct', 'v.', '/kənˈdʌkt/', 'tiến hành, thực hiện', 'HR will conduct interviews next Monday.'],
  ['generate', 'v.', '/ˈdʒenəreɪt/', 'tạo ra', 'The new campaign generated a lot of interest.'],
  ['hire', 'v.', '/ˈhaɪər/', 'thuê, tuyển', 'We plan to hire ten new engineers this year.'],
  ['keep up with', 'v.', '/kiːp ʌp wɪð/', 'theo kịp', 'Training helps staff keep up with new technology.'],
  ['look up to', 'v.', '/lʊk ʌp tuː/', 'ngưỡng mộ, kính trọng', 'Many young employees look up to their team leader.'],
  ['mentor', 'n.', '/ˈmentɔːr/', 'người hướng dẫn, cố vấn', 'Each new hire is assigned a mentor.'],
  ['on track', 'adj.', '/ɒn træk/', 'đúng tiến độ', 'The training program is on track to finish in June.'],
  ['reject', 'v.', '/rɪˈdʒekt/', 'từ chối, bác bỏ', 'The manager rejected the proposal because it was too costly.'],
  ['set up', 'v.', '/set ʌp/', 'thiết lập, sắp xếp', 'Can you set up a meeting with the new trainees?'],
  ['success', 'n.', '/səkˈses/', 'sự thành công', 'The workshop was a great success.'],
  ['training', 'n.', '/ˈtreɪnɪŋ/', 'sự đào tạo', 'All new employees receive two weeks of training.'],
  ['update', 'v./n.', '/ʌpˈdeɪt/', 'cập nhật; bản cập nhật', 'Please update your contact information.'],
]);

L(14, 'Salaries and Benefits', 'Lương & phúc lợi', [
  ['basis', 'n.', '/ˈbeɪsɪs/', 'cơ sở, nền tảng', 'Bonuses are paid on a yearly basis.'],
  ['be aware of', 'v.', '/bi əˈweər əv/', 'nhận thức được, biết', 'Employees should be aware of their health benefits.'],
  ['benefit', 'n.', '/ˈbenɪfɪt/', 'phúc lợi, lợi ích', 'The job offers excellent benefits, including insurance.'],
  ['compensate', 'v.', '/ˈkɒmpenseɪt/', 'bồi thường, trả công', 'Staff are compensated for overtime work.'],
  ['delicately', 'adv.', '/ˈdelɪkətli/', 'tế nhị, khéo léo', 'Salary questions should be handled delicately.'],
  ['eligible', 'adj.', '/ˈelɪdʒəbl/', 'đủ điều kiện', 'You are eligible for paid leave after six months.'],
  ['flexibly', 'adv.', '/ˈfleksəbli/', 'linh hoạt', 'Our staff can schedule their hours flexibly.'],
  ['negotiate', 'v.', '/nɪˈɡəʊʃieɪt/', 'đàm phán, thương lượng', 'She negotiated a higher starting salary.'],
  ['raise', 'n./v.', '/reɪz/', 'sự tăng lương; nâng lên', 'All employees will get a 5% raise next year.'],
  ['retire', 'v.', '/rɪˈtaɪər/', 'nghỉ hưu', 'Mr. Kim plans to retire at the age of 60.'],
  ['vested', 'adj.', '/ˈvestɪd/', 'được hưởng (quyền lợi) chắc chắn', 'Employees become fully vested in the pension plan after five years.'],
  ['wage', 'n.', '/weɪdʒ/', 'tiền công, lương (theo giờ)', 'The minimum wage increased this year.'],
]);

L(15, 'Promotions, Pensions, and Awards', 'Thăng chức, lương hưu & khen thưởng', [
  ['achievement', 'n.', '/əˈtʃiːvmənt/', 'thành tích', 'The award recognizes outstanding achievement in sales.'],
  ['contribute', 'v.', '/kənˈtrɪbjuːt/', 'đóng góp', 'Everyone contributed to the success of the project.'],
  ['dedication', 'n.', '/ˌdedɪˈkeɪʃn/', 'sự cống hiến, tận tụy', 'We thank Ms. Pham for her dedication to the company.'],
  ['look forward to', 'v.', '/lʊk ˈfɔːwəd tuː/', 'mong đợi', 'I look forward to working with you.'],
  ['look to', 'v.', '/lʊk tuː/', 'trông cậy vào, hướng tới', 'The staff look to the director for guidance.'],
  ['loyal', 'adj.', '/ˈlɔɪəl/', 'trung thành', 'Loyal employees receive a bonus after ten years.'],
  ['merit', 'n.', '/ˈmerɪt/', 'thành tích, giá trị; công trạng', 'Promotions are based on merit, not seniority.'],
  ['obviously', 'adv.', '/ˈɒbviəsli/', 'rõ ràng', 'She was obviously the best person for the job.'],
  ['productive', 'adj.', '/prəˈdʌktɪv/', 'năng suất', 'He is one of our most productive workers.'],
  ['promote', 'v.', '/prəˈməʊt/', 'thăng chức; quảng bá', 'Mr. Vo was promoted to sales manager.'],
  ['recognition', 'n.', '/ˌrekəɡˈnɪʃn/', 'sự công nhận', 'She received recognition for her excellent service.'],
  ['value', 'v./n.', '/ˈvæljuː/', 'coi trọng; giá trị', 'We value your opinion.'],
]);

L(16, 'Shopping', 'Mua sắm', [
  ['bargain', 'n./v.', '/ˈbɑːɡən/', 'món hời; mặc cả', 'This jacket was a real bargain at half price.'],
  ['bear', 'v.', '/beər/', 'chịu đựng; mang (tên, dấu)', 'Customers must bear the cost of shipping.'],
  ['behavior', 'n.', '/bɪˈheɪvjər/', 'hành vi', 'Online shopping has changed consumer behavior.'],
  ['checkout', 'n.', '/ˈtʃekaʊt/', 'quầy thanh toán', 'There was a long line at the checkout.'],
  ['comfort', 'n.', '/ˈkʌmfət/', 'sự thoải mái', 'These shoes are designed for comfort.'],
  ['expand', 'v.', '/ɪkˈspænd/', 'mở rộng', 'The store plans to expand its electronics section.'],
  ['explore', 'v.', '/ɪkˈsplɔːr/', 'khám phá, tìm hiểu', 'Shoppers can explore the new mall this weekend.'],
  ['item', 'n.', '/ˈaɪtəm/', 'món hàng, mục', 'Sale items cannot be returned.'],
  ['mandatory', 'adj.', '/ˈmændətəri/', 'bắt buộc', 'A receipt is mandatory for all returns.'],
  ['merchandise', 'n.', '/ˈmɜːtʃəndaɪs/', 'hàng hóa', 'New merchandise arrives every Monday.'],
  ['strictly', 'adv.', '/ˈstrɪktli/', 'nghiêm ngặt', 'Smoking is strictly prohibited in the store.'],
  ['trend', 'n.', '/trend/', 'xu hướng', 'The latest trend is eco-friendly packaging.'],
]);

L(17, 'Ordering Supplies', 'Đặt mua vật tư', [
  ['diversify', 'v.', '/daɪˈvɜːsɪfaɪ/', 'đa dạng hóa', 'We should diversify our list of suppliers.'],
  ['enterprise', 'n.', '/ˈentəpraɪz/', 'doanh nghiệp', 'Small enterprises often buy supplies in bulk.'],
  ['essentially', 'adv.', '/ɪˈsenʃəli/', 'về cơ bản', 'The two products are essentially the same.'],
  ['everyday', 'adj.', '/ˈevrideɪ/', 'hằng ngày, thông thường', 'We order everyday items like pens and paper online.'],
  ['function', 'v./n.', '/ˈfʌŋkʃn/', 'hoạt động; chức năng', 'The new copier functions well.'],
  ['maintain', 'v.', '/meɪnˈteɪn/', 'duy trì; bảo trì', 'It is important to maintain a good relationship with suppliers.'],
  ['obtain', 'v.', '/əbˈteɪn/', 'đạt được, có được', 'You must obtain approval before ordering new furniture.'],
  ['prerequisite', 'n.', '/ˌpriːˈrekwəzɪt/', 'điều kiện tiên quyết', 'A purchase order is a prerequisite for any delivery.'],
  ['quality', 'n.', '/ˈkwɒləti/', 'chất lượng', 'We only buy high-quality paper.'],
  ['smooth', 'adj.', '/smuːð/', 'trôi chảy, suôn sẻ', 'The new system made ordering smooth and simple.'],
  ['source', 'n.', '/sɔːs/', 'nguồn', 'This website is our main source of office supplies.'],
  ['stationery', 'n.', '/ˈsteɪʃənri/', 'văn phòng phẩm', 'Order new stationery with the company logo.'],
]);

L(18, 'Shipping', 'Vận chuyển', [
  ['accurately', 'adv.', '/ˈækjərətli/', 'chính xác', 'Please fill in the address accurately.'],
  ['carrier', 'n.', '/ˈkæriər/', 'hãng vận chuyển', 'We use a national carrier for all deliveries.'],
  ['catalog', 'n.', '/ˈkætəlɒɡ/', 'danh mục sản phẩm', 'You can order directly from our online catalog.'],
  ['fulfill', 'v.', '/fʊlˈfɪl/', 'hoàn thành, đáp ứng (đơn hàng)', 'We fulfill most orders within two days.'],
  ['integral', 'adj.', '/ˈɪntɪɡrəl/', 'thiết yếu, không thể thiếu', 'Fast delivery is an integral part of our service.'],
  ['inventory', 'n.', '/ˈɪnvəntri/', 'hàng tồn kho', 'Check the inventory before you accept the order.'],
  ['minimize', 'v.', '/ˈmɪnɪmaɪz/', 'giảm thiểu', 'Careful packing minimizes damage during shipping.'],
  ['on hand', 'adj.', '/ɒn hænd/', 'có sẵn', 'We have enough boxes on hand for this week.'],
  ['remember', 'v.', '/rɪˈmembər/', 'nhớ', 'Remember to include the invoice in the package.'],
  ['ship', 'v.', '/ʃɪp/', 'gửi hàng, vận chuyển', 'Your order will ship tomorrow.'],
  ['sufficiently', 'adv.', '/səˈfɪʃntli/', 'đủ, đầy đủ', 'The items were not sufficiently protected.'],
  ['supply', 'n./v.', '/səˈplaɪ/', 'nguồn cung; cung cấp', 'We supply parts to factories across Asia.'],
]);

L(19, 'Invoices', 'Hóa đơn', [
  ['charge', 'n./v.', '/tʃɑːdʒ/', 'phí; tính phí', 'There is no charge for delivery.'],
  ['compile', 'v.', '/kəmˈpaɪl/', 'biên soạn, tổng hợp', 'The accountant compiled a list of unpaid invoices.'],
  ['customer', 'n.', '/ˈkʌstəmər/', 'khách hàng', 'The customer asked for a copy of the invoice.'],
  ['discount', 'n./v.', '/ˈdɪskaʊnt/', 'sự giảm giá; giảm giá', 'We offer a 10% discount for early payment.'],
  ['efficient', 'adj.', '/ɪˈfɪʃnt/', 'hiệu quả', 'The new billing system is more efficient.'],
  ['estimate', 'n./v.', '/ˈestɪmət/', 'bản ước tính; ước tính', 'Please send us a cost estimate.'],
  ['impose', 'v.', '/ɪmˈpəʊz/', 'áp đặt (thuế, phí)', 'A late fee will be imposed on overdue payments.'],
  ['mistake', 'n.', '/mɪˈsteɪk/', 'lỗi, sai sót', 'There was a mistake on the invoice.'],
  ['order', 'n./v.', '/ˈɔːdər/', 'đơn hàng; đặt hàng', 'Your order has been processed.'],
  ['promptly', 'adv.', '/ˈprɒmptli/', 'ngay lập tức, đúng hạn', 'Invoices must be paid promptly.'],
  ['rectify', 'v.', '/ˈrektɪfaɪ/', 'sửa chữa, khắc phục', 'We will rectify the billing error immediately.'],
  ['terms', 'n.', '/tɜːmz/', 'điều khoản', 'The payment terms are 30 days.'],
]);

L(20, 'Inventory', 'Kiểm kê hàng', [
  ['adjustment', 'n.', '/əˈdʒʌstmənt/', 'sự điều chỉnh', 'We made some adjustments to the inventory records.'],
  ['automatically', 'adv.', '/ˌɔːtəˈmætɪkli/', 'tự động', 'The system automatically orders more stock.'],
  ['crucial', 'adj.', '/ˈkruːʃl/', 'cực kỳ quan trọng', 'Accurate records are crucial for a business.'],
  ['discrepancy', 'n.', '/dɪˈskrepənsi/', 'sự chênh lệch, không khớp', 'There is a discrepancy between the two reports.'],
  ['disturb', 'v.', '/dɪˈstɜːb/', 'làm phiền, xáo trộn', 'Please do not disturb the staff during the count.'],
  ['liability', 'n.', '/ˌlaɪəˈbɪləti/', 'trách nhiệm pháp lý; khoản nợ', 'Damaged stock is a liability for the company.'],
  ['reflection', 'n.', '/rɪˈflekʃn/', 'sự phản ánh', 'Low sales are a reflection of the weak economy.'],
  ['run', 'v.', '/rʌn/', 'vận hành, điều hành', 'Who runs the warehouse on weekends?'],
  ['scan', 'v.', '/skæn/', 'quét (mã vạch)', 'Scan each item before putting it on the shelf.'],
  ['subtract', 'v.', '/səbˈtrækt/', 'trừ đi', 'Subtract the damaged items from the total.'],
  ['tedious', 'adj.', '/ˈtiːdiəs/', 'tẻ nhạt, chán', 'Counting inventory by hand is tedious.'],
  ['verify', 'v.', '/ˈverɪfaɪ/', 'xác minh, kiểm tra', 'Please verify the numbers before you submit the report.'],
]);

L(21, 'Banking', 'Ngân hàng', [
  ['accept', 'v.', '/əkˈsept/', 'chấp nhận', 'This bank does not accept foreign checks.'],
  ['balance', 'n.', '/ˈbæləns/', 'số dư', 'You can check your account balance online.'],
  ['borrow', 'v.', '/ˈbɒrəʊ/', 'vay, mượn', 'They borrowed money to buy new equipment.'],
  ['cautiously', 'adv.', '/ˈkɔːʃəsli/', 'thận trọng', 'Investors are acting cautiously this year.'],
  ['deduct', 'v.', '/dɪˈdʌkt/', 'khấu trừ', 'The bank deducts a monthly service fee.'],
  ['dividend', 'n.', '/ˈdɪvɪdend/', 'cổ tức', 'Shareholders received a large dividend.'],
  ['down payment', 'n.', '/daʊn ˈpeɪmənt/', 'tiền đặt cọc, trả trước', 'We made a 20% down payment on the house.'],
  ['mortgage', 'n.', '/ˈmɔːɡɪdʒ/', 'khoản vay thế chấp', 'They took out a 20-year mortgage.'],
  ['restricted', 'adj.', '/rɪˈstrɪktɪd/', 'bị giới hạn', 'Access to the vault is restricted.'],
  ['signature', 'n.', '/ˈsɪɡnətʃər/', 'chữ ký', 'Your signature is required on this form.'],
  ['take out', 'v.', '/teɪk aʊt/', 'rút (tiền); vay', 'I need to take out some cash.'],
  ['transaction', 'n.', '/trænˈzækʃn/', 'giao dịch', 'Every transaction is recorded on your statement.'],
]);

L(22, 'Accounting', 'Kế toán', [
  ['accounting', 'n.', '/əˈkaʊntɪŋ/', 'kế toán', 'The accounting department closes at 5 p.m.'],
  ['accumulate', 'v.', '/əˈkjuːmjəleɪt/', 'tích lũy', 'The company accumulated a lot of debt.'],
  ['asset', 'n.', '/ˈæset/', 'tài sản', 'Our staff is our most valuable asset.'],
  ['audit', 'n./v.', '/ˈɔːdɪt/', 'cuộc kiểm toán; kiểm toán', 'The annual audit begins next week.'],
  ['budget', 'n.', '/ˈbʌdʒɪt/', 'ngân sách', 'The project is over budget.'],
  ['build up', 'v.', '/bɪld ʌp/', 'tăng dần, tích tụ', 'Unpaid bills can build up quickly.'],
  ['client', 'n.', '/ˈklaɪənt/', 'khách hàng (dịch vụ)', 'The firm has over 200 clients.'],
  ['debt', 'n.', '/det/', 'khoản nợ', 'The company paid off its debt last year.'],
  ['outstanding', 'adj.', '/aʊtˈstændɪŋ/', 'chưa thanh toán; nổi bật', 'Please pay the outstanding balance by Friday.'],
  ['profitably', 'adv.', '/ˈprɒfɪtəbli/', 'có lãi', 'The store has operated profitably for ten years.'],
  ['reconcile', 'v.', '/ˈrekənsaɪl/', 'đối chiếu (sổ sách)', 'Reconcile the bank statement with your records.'],
  ['turnover', 'n.', '/ˈtɜːnəʊvər/', 'doanh thu; tỷ lệ nghỉ việc', 'Staff turnover is high in this industry.'],
]);

L(23, 'Investments', 'Đầu tư', [
  ['aggressively', 'adv.', '/əˈɡresɪvli/', 'mạnh mẽ, quyết liệt', 'The fund invests aggressively in tech stocks.'],
  ['attitude', 'n.', '/ˈætɪtjuːd/', 'thái độ', 'Your attitude toward risk affects your choices.'],
  ['commit', 'v.', '/kəˈmɪt/', 'cam kết; dành (tiền, thời gian)', 'We committed $1 million to the project.'],
  ['conservative', 'adj.', '/kənˈsɜːvətɪv/', 'thận trọng, bảo thủ', 'Older investors often prefer conservative plans.'],
  ['fund', 'n.', '/fʌnd/', 'quỹ', 'She put her savings into a mutual fund.'],
  ['invest', 'v.', '/ɪnˈvest/', 'đầu tư', 'The company invested heavily in research.'],
  ['long-term', 'adj.', '/ˌlɒŋ ˈtɜːm/', 'dài hạn', 'Real estate is a good long-term investment.'],
  ['portfolio', 'n.', '/pɔːtˈfəʊliəʊ/', 'danh mục đầu tư', 'A balanced portfolio reduces risk.'],
  ['pull out', 'v.', '/pʊl aʊt/', 'rút ra, rút lui', 'Several investors pulled out of the deal.'],
  ['resource', 'n.', '/rɪˈzɔːs/', 'nguồn lực, tài nguyên', 'We do not have the resources to expand now.'],
  ['return', 'n.', '/rɪˈtɜːn/', 'lợi nhuận (thu về)', 'The investment gave a return of 8%.'],
  ['wisely', 'adv.', '/ˈwaɪzli/', 'khôn ngoan', 'Spend your bonus wisely.'],
]);

L(24, 'Taxes', 'Thuế', [
  ['calculation', 'n.', '/ˌkælkjuˈleɪʃn/', 'sự tính toán', 'Please check the tax calculations again.'],
  ['deadline', 'n.', '/ˈdedlaɪn/', 'hạn chót', 'The deadline for filing taxes is April 15.'],
  ['file', 'v.', '/faɪl/', 'nộp (hồ sơ); sắp xếp hồ sơ', 'You can file your tax return online.'],
  ['fill out', 'v.', '/fɪl aʊt/', 'điền (đơn)', 'Fill out this form and return it to HR.'],
  ['give up', 'v.', '/ɡɪv ʌp/', 'từ bỏ', 'Don’t give up if the form seems difficult.'],
  ['joint', 'adj.', '/dʒɔɪnt/', 'chung, liên kết', 'They opened a joint account.'],
  ['owe', 'v.', '/əʊ/', 'nợ', 'How much tax do we owe this year?'],
  ['penalty', 'n.', '/ˈpenəlti/', 'tiền phạt, hình phạt', 'There is a penalty for late payment.'],
  ['preparation', 'n.', '/ˌprepəˈreɪʃn/', 'sự chuẩn bị', 'Tax preparation takes several days.'],
  ['refund', 'n./v.', '/ˈriːfʌnd/', 'tiền hoàn lại; hoàn tiền', 'You should receive your refund within a month.'],
  ['spouse', 'n.', '/spaʊs/', 'vợ/chồng', 'Employees and their spouses are invited.'],
  ['withhold', 'v.', '/wɪðˈhəʊld/', 'khấu trừ; giữ lại', 'The company withholds tax from each paycheck.'],
]);

L(25, 'Financial Statements', 'Báo cáo tài chính', [
  ['desire', 'n./v.', '/dɪˈzaɪər/', 'mong muốn', 'The board has a strong desire to cut costs.'],
  ['detail', 'n./v.', '/ˈdiːteɪl/', 'chi tiết; trình bày chi tiết', 'The report details last quarter’s spending.'],
  ['forecast', 'n./v.', '/ˈfɔːkɑːst/', 'dự báo', 'The sales forecast for next year is positive.'],
  ['level', 'n.', '/ˈlevl/', 'mức độ', 'Profits reached their highest level in five years.'],
  ['overall', 'adj.', '/ˌəʊvərˈɔːl/', 'tổng thể, toàn bộ', 'Overall costs fell by 10%.'],
  ['perspective', 'n.', '/pəˈspektɪv/', 'góc nhìn, quan điểm', 'From a financial perspective, the plan makes sense.'],
  ['project', 'v.', '/prəˈdʒekt/', 'dự kiến, dự phóng', 'Revenue is projected to rise by 15%.'],
  ['realistic', 'adj.', '/ˌriːəˈlɪstɪk/', 'thực tế', 'We need a more realistic budget.'],
  ['target', 'n./v.', '/ˈtɑːɡɪt/', 'mục tiêu; nhắm tới', 'We met our sales target in June.'],
  ['translation', 'n.', '/trænsˈleɪʃn/', 'bản dịch; sự chuyển đổi', 'The report needs a translation into Vietnamese.'],
  ['typically', 'adv.', '/ˈtɪpɪkli/', 'thông thường, điển hình', 'Sales typically increase in December.'],
  ['yield', 'n./v.', '/jiːld/', 'lợi nhuận, sản lượng; mang lại', 'The bonds yield 5% a year.'],
]);

L(26, 'Property and Departments', 'Bất động sản & phòng ban', [
  ['adjacent', 'adj.', '/əˈdʒeɪsnt/', 'kế bên, liền kề', 'The meeting room is adjacent to my office.'],
  ['collaboration', 'n.', '/kəˌlæbəˈreɪʃn/', 'sự hợp tác', 'The project is a collaboration between two departments.'],
  ['concentrate', 'v.', '/ˈkɒnsntreɪt/', 'tập trung', 'It is hard to concentrate in a noisy office.'],
  ['conducive', 'adj.', '/kənˈdjuːsɪv/', 'có lợi, thuận lợi cho', 'A quiet space is conducive to good work.'],
  ['disruption', 'n.', '/dɪsˈrʌpʃn/', 'sự gián đoạn', 'The renovation caused some disruption.'],
  ['hamper', 'v.', '/ˈhæmpər/', 'cản trở', 'Poor lighting can hamper productivity.'],
  ['inconsiderately', 'adv.', '/ˌɪnkənˈsɪdərətli/', 'thiếu chu đáo, vô ý', 'He spoke inconsiderately on the phone in the open office.'],
  ['lobby', 'n.', '/ˈlɒbi/', 'sảnh', 'Visitors should wait in the lobby.'],
  ['move up', 'v.', '/muːv ʌp/', 'thăng tiến; dời lên sớm', 'She moved up to the fifth floor after her promotion.'],
  ['open to', 'adj.', '/ˈəʊpən tuː/', 'sẵn sàng tiếp nhận', 'The manager is open to new ideas.'],
  ['opt', 'v.', '/ɒpt/', 'chọn lựa', 'Many staff opted to work from home.'],
  ['scrutiny', 'n.', '/ˈskruːtəni/', 'sự xem xét kỹ lưỡng', 'The budget is under close scrutiny.'],
]);

L(27, 'Board Meetings and Committees', 'Họp hội đồng & ủy ban', [
  ['adhere to', 'v.', '/ədˈhɪər tuː/', 'tuân thủ', 'Please adhere to the agenda.'],
  ['agenda', 'n.', '/əˈdʒendə/', 'chương trình họp', 'The first item on the agenda is the budget.'],
  ['bring up', 'v.', '/brɪŋ ʌp/', 'nêu ra (vấn đề)', 'She brought up the issue of parking.'],
  ['conclude', 'v.', '/kənˈkluːd/', 'kết thúc; kết luận', 'The meeting concluded at noon.'],
  ['go ahead', 'v./n.', '/ɡəʊ əˈhed/', 'tiến hành; sự cho phép', 'The board gave the go-ahead for the new factory.'],
  ['goal', 'n.', '/ɡəʊl/', 'mục tiêu', 'Our goal is to double sales in three years.'],
  ['lengthy', 'adj.', '/ˈleŋθi/', 'dài dòng, kéo dài', 'After a lengthy discussion, they reached a decision.'],
  ['matter', 'n.', '/ˈmætər/', 'vấn đề, việc', 'We will discuss this matter next week.'],
  ['periodically', 'adv.', '/ˌpɪəriˈɒdɪkli/', 'định kỳ', 'The committee meets periodically to review progress.'],
  ['priority', 'n.', '/praɪˈɒrəti/', 'sự ưu tiên', 'Safety is our first priority.'],
  ['progress', 'n.', '/ˈprəʊɡres/', 'sự tiến triển', 'The team reported good progress on the project.'],
  ['waste', 'v./n.', '/weɪst/', 'lãng phí; sự lãng phí', 'Long meetings waste everyone’s time.'],
]);

L(28, 'Quality Control', 'Kiểm soát chất lượng', [
  ['brand', 'n.', '/brænd/', 'thương hiệu', 'Customers trust our brand.'],
  ['conform', 'v.', '/kənˈfɔːm/', 'tuân theo, phù hợp', 'All products must conform to safety standards.'],
  ['defect', 'n.', '/ˈdiːfekt/', 'khuyết điểm, lỗi', 'Each item is checked for defects.'],
  ['enhance', 'v.', '/ɪnˈhɑːns/', 'nâng cao, cải thiện', 'The new process enhances product quality.'],
  ['garment', 'n.', '/ˈɡɑːmənt/', 'quần áo, hàng may mặc', 'The factory produces 5,000 garments a day.'],
  ['inspect', 'v.', '/ɪnˈspekt/', 'kiểm tra, thanh tra', 'Inspectors inspect the machines every month.'],
  ['perceptive', 'adj.', '/pəˈseptɪv/', 'tinh ý, nhạy bén', 'A perceptive worker noticed the problem.'],
  ['repel', 'v.', '/rɪˈpel/', 'đẩy lùi, chống (thấm)', 'This fabric repels water.'],
  ['take back', 'v.', '/teɪk bæk/', 'nhận lại, trả lại', 'The store will take back any damaged goods.'],
  ['throw out', 'v.', '/θrəʊ aʊt/', 'vứt bỏ, loại bỏ', 'Defective parts are thrown out.'],
  ['uniformly', 'adv.', '/ˈjuːnɪfɔːmli/', 'đồng đều', 'The color must be applied uniformly.'],
  ['wrinkle', 'n.', '/ˈrɪŋkl/', 'nếp nhăn; vấn đề nhỏ', 'This shirt does not wrinkle easily.'],
]);

L(29, 'Product Development', 'Phát triển sản phẩm', [
  ['anxious', 'adj.', '/ˈæŋkʃəs/', 'lo lắng; háo hức', 'The team is anxious to see the test results.'],
  ['ascertain', 'v.', '/ˌæsəˈteɪn/', 'xác định chắc chắn', 'We need to ascertain what customers really want.'],
  ['assume', 'v.', '/əˈsjuːm/', 'cho rằng; đảm nhận', 'Don’t assume that the design is perfect.'],
  ['decade', 'n.', '/ˈdekeɪd/', 'thập kỷ', 'The product has been popular for a decade.'],
  ['examine', 'v.', '/ɪɡˈzæmɪn/', 'xem xét, kiểm tra', 'Engineers examined the prototype closely.'],
  ['experiment', 'n./v.', '/ɪkˈsperɪmənt/', 'thí nghiệm', 'The lab conducted several experiments.'],
  ['logical', 'adj.', '/ˈlɒdʒɪkl/', 'hợp lý, logic', 'A smaller model is the logical next step.'],
  ['research', 'n./v.', '/rɪˈsɜːtʃ/', 'nghiên cứu', 'Market research shows strong demand.'],
  ['responsibility', 'n.', '/rɪˌspɒnsəˈbɪləti/', 'trách nhiệm', 'Testing is the responsibility of the quality team.'],
  ['solve', 'v.', '/sɒlv/', 'giải quyết', 'The new design solves the overheating problem.'],
  ['supervisor', 'n.', '/ˈsuːpəvaɪzər/', 'người giám sát', 'Report any problems to your supervisor.'],
  ['systematically', 'adv.', '/ˌsɪstəˈmætɪkli/', 'có hệ thống', 'The data was analyzed systematically.'],
]);

L(30, 'Renting and Leasing', 'Thuê & cho thuê', [
  ['apprehensive', 'adj.', '/ˌæprɪˈhensɪv/', 'e ngại, lo sợ', 'She was apprehensive about signing a long lease.'],
  ['circumstance', 'n.', '/ˈsɜːkəmstəns/', 'hoàn cảnh, tình huống', 'Under no circumstances should you sublet the apartment.'],
  ['condition', 'n.', '/kənˈdɪʃn/', 'tình trạng; điều kiện', 'The office is in excellent condition.'],
  ['due to', 'prep.', '/djuː tuː/', 'do, bởi vì', 'Rent increased due to high demand.'],
  ['fluctuate', 'v.', '/ˈflʌktʃueɪt/', 'dao động, biến động', 'Rental prices fluctuate during the year.'],
  ['get out of', 'v.', '/ɡet aʊt əv/', 'thoát khỏi, rút khỏi', 'It is expensive to get out of a lease early.'],
  ['indicator', 'n.', '/ˈɪndɪkeɪtər/', 'chỉ số, dấu hiệu', 'Rising rent is an indicator of a strong economy.'],
  ['lease', 'n./v.', '/liːs/', 'hợp đồng thuê; cho thuê', 'We signed a three-year lease.'],
  ['lock into', 'v.', '/lɒk ˈɪntuː/', 'bị ràng buộc vào', 'We are locked into this contract until 2028.'],
  ['occupy', 'v.', '/ˈɒkjupaɪ/', 'chiếm giữ, sử dụng', 'Our company occupies the top three floors.'],
  ['option', 'n.', '/ˈɒpʃn/', 'sự lựa chọn', 'The lease includes an option to buy.'],
  ['subject to', 'adj.', '/ˈsʌbdʒɪkt tuː/', 'phụ thuộc vào, có thể bị', 'Prices are subject to change without notice.'],
]);

L(31, 'Selecting a Restaurant', 'Chọn nhà hàng', [
  ['appeal', 'n./v.', '/əˈpiːl/', 'sức hấp dẫn; hấp dẫn', 'The restaurant’s main appeal is its view of the river.'],
  ['arrive', 'v.', '/əˈraɪv/', 'đến nơi', 'Our guests will arrive at seven.'],
  ['compromise', 'n./v.', '/ˈkɒmprəmaɪz/', 'sự thỏa hiệp; thỏa hiệp', 'We reached a compromise and chose an Italian place.'],
  ['daringly', 'adv.', '/ˈdeərɪŋli/', 'táo bạo', 'The chef daringly mixed sweet and spicy flavors.'],
  ['familiar', 'adj.', '/fəˈmɪliər/', 'quen thuộc', 'I am familiar with most restaurants in this area.'],
  ['guide', 'n./v.', '/ɡaɪd/', 'sách hướng dẫn; hướng dẫn', 'The city guide lists the best local restaurants.'],
  ['majority', 'n.', '/məˈdʒɒrəti/', 'đa số', 'The majority of the team wanted seafood.'],
  ['mix', 'n./v.', '/mɪks/', 'sự pha trộn; trộn', 'The menu offers a mix of Asian and Western dishes.'],
  ['rely', 'v.', '/rɪˈlaɪ/', 'dựa vào, tin cậy', 'Many diners rely on online reviews.'],
  ['secure', 'v./adj.', '/sɪˈkjʊər/', 'giành được, đặt được; an toàn', 'We secured a table for twelve people.'],
  ['subjective', 'adj.', '/səbˈdʒektɪv/', 'chủ quan', 'Food reviews are often subjective.'],
  ['suggestion', 'n.', '/səˈdʒestʃən/', 'lời gợi ý', 'Do you have any suggestions for dinner?'],
]);

L(32, 'Eating Out', 'Đi ăn ngoài', [
  ['basic', 'adj.', '/ˈbeɪsɪk/', 'cơ bản', 'The café serves basic but tasty meals.'],
  ['complete', 'v./adj.', '/kəmˈpliːt/', 'hoàn thành; đầy đủ', 'Dessert completes the meal.'],
  ['excite', 'v.', '/ɪkˈsaɪt/', 'làm phấn khích', 'The new menu excited our regular customers.'],
  ['flavor', 'n.', '/ˈfleɪvər/', 'hương vị', 'This soup has a rich flavor.'],
  ['forget', 'v.', '/fəˈɡet/', 'quên', 'The waiter forgot to bring our drinks.'],
  ['ingredient', 'n.', '/ɪnˈɡriːdiənt/', 'nguyên liệu', 'We use only fresh ingredients.'],
  ['judge', 'v.', '/dʒʌdʒ/', 'đánh giá', 'Don’t judge a restaurant by its appearance.'],
  ['mix-up', 'n.', '/ˈmɪks ʌp/', 'sự nhầm lẫn', 'There was a mix-up with our order.'],
  ['patron', 'n.', '/ˈpeɪtrən/', 'khách quen', 'The restaurant has many loyal patrons.'],
  ['predict', 'v.', '/prɪˈdɪkt/', 'dự đoán', 'It is hard to predict how busy we will be tonight.'],
  ['randomly', 'adv.', '/ˈrændəmli/', 'ngẫu nhiên', 'Five customers were randomly chosen to win a free meal.'],
  ['remind', 'v.', '/rɪˈmaɪnd/', 'nhắc nhở', 'Please remind me to book a table.'],
]);

L(33, 'Ordering Lunch', 'Đặt cơm trưa', [
  ['burden', 'n.', '/ˈbɜːdn/', 'gánh nặng', 'Ordering lunch for 50 people is a burden.'],
  ['commonly', 'adv.', '/ˈkɒmənli/', 'thường, phổ biến', 'Sandwiches are commonly served at business lunches.'],
  ['delivery', 'n.', '/dɪˈlɪvəri/', 'sự giao hàng', 'Delivery is free for orders over $30.'],
  ['elegance', 'n.', '/ˈelɪɡəns/', 'sự thanh lịch', 'The caterer is known for the elegance of its trays.'],
  ['fall to', 'v.', '/fɔːl tuː/', 'thuộc trách nhiệm của', 'The job of ordering lunch fell to the new assistant.'],
  ['impress', 'v.', '/ɪmˈpres/', 'gây ấn tượng', 'The quality of the food impressed our clients.'],
  ['individual', 'adj./n.', '/ˌɪndɪˈvɪdʒuəl/', 'riêng lẻ, cá nhân', 'Meals come in individual boxes.'],
  ['list', 'n./v.', '/lɪst/', 'danh sách; liệt kê', 'Please make a list of everyone’s orders.'],
  ['multiple', 'adj.', '/ˈmʌltɪpl/', 'nhiều', 'We placed multiple orders this week.'],
  ['narrow', 'v./adj.', '/ˈnærəʊ/', 'thu hẹp; hẹp', 'Let’s narrow the choices down to two restaurants.'],
  ['pick up', 'v.', '/pɪk ʌp/', 'lấy, đón', 'I will pick up the lunch order at noon.'],
  ['settle', 'v.', '/ˈsetl/', 'thanh toán; giải quyết; chọn', 'We settled the bill with a company card.'],
]);

L(34, 'Cooking as a Career', 'Nghề nấu ăn', [
  ['accustom to', 'v.', '/əˈkʌstəm tuː/', 'làm quen với', 'New cooks must accustom themselves to long hours.'],
  ['apprentice', 'n.', '/əˈprentɪs/', 'người học việc', 'He worked as an apprentice in a French kitchen.'],
  ['culinary', 'adj.', '/ˈkʌlɪnəri/', 'thuộc về nấu nướng', 'She graduated from a culinary school in Ho Chi Minh City.'],
  ['demand', 'n./v.', '/dɪˈmɑːnd/', 'nhu cầu; đòi hỏi', 'There is a high demand for skilled chefs.'],
  ['draw', 'v.', '/drɔː/', 'thu hút, lôi cuốn', 'The famous chef draws crowds every night.'],
  ['incorporate', 'v.', '/ɪnˈkɔːpəreɪt/', 'kết hợp, đưa vào', 'The menu incorporates local ingredients.'],
  ['influx', 'n.', '/ˈɪnflʌks/', 'sự đổ vào, tràn vào', 'Restaurants expect an influx of tourists in summer.'],
  ['method', 'n.', '/ˈmeθəd/', 'phương pháp', 'Steaming is a healthy cooking method.'],
  ['outlet', 'n.', '/ˈaʊtlet/', 'cửa hàng; nơi thể hiện', 'Cooking is a creative outlet for him.'],
  ['profession', 'n.', '/prəˈfeʃn/', 'nghề nghiệp', 'Cooking is a demanding profession.'],
  ['relinquish', 'v.', '/rɪˈlɪŋkwɪʃ/', 'từ bỏ, nhường lại', 'The owner relinquished control of the kitchen to the head chef.'],
  ['theme', 'n.', '/θiːm/', 'chủ đề', 'The restaurant has a seaside theme.'],
]);

L(35, 'Events', 'Sự kiện', [
  ['assist', 'v.', '/əˈsɪst/', 'hỗ trợ', 'Volunteers will assist guests at the entrance.'],
  ['coordinate', 'v.', '/kəʊˈɔːdɪneɪt/', 'điều phối', 'Ms. Ha coordinates all company events.'],
  ['dimension', 'n.', '/daɪˈmenʃn/', 'kích thước; khía cạnh', 'What are the dimensions of the ballroom?'],
  ['exact', 'adj.', '/ɪɡˈzækt/', 'chính xác', 'We need the exact number of guests.'],
  ['general', 'adj.', '/ˈdʒenrəl/', 'chung, tổng quát', 'The general public may buy tickets online.'],
  ['ideally', 'adv.', '/aɪˈdiːəli/', 'lý tưởng là', 'Ideally, the party should be on a Friday.'],
  ['lead time', 'n.', '/ˈliːd taɪm/', 'thời gian chuẩn bị trước', 'The caterer needs two weeks of lead time.'],
  ['plan', 'n./v.', '/plæn/', 'kế hoạch; lên kế hoạch', 'We are planning a party for our clients.'],
  ['proximity', 'n.', '/prɒkˈsɪməti/', 'sự gần gũi (về khoảng cách)', 'The hotel was chosen for its proximity to the airport.'],
  ['regulate', 'v.', '/ˈreɡjuleɪt/', 'điều chỉnh, quy định', 'The city regulates noise levels at outdoor events.'],
  ['site', 'n.', '/saɪt/', 'địa điểm', 'We visited three possible sites for the event.'],
  ['stage', 'n./v.', '/steɪdʒ/', 'sân khấu; giai đoạn; tổ chức', 'The company staged a big launch event.'],
]);

L(36, 'General Travel', 'Du lịch chung', [
  ['agent', 'n.', '/ˈeɪdʒənt/', 'đại lý, nhân viên', 'Our travel agent booked the flights.'],
  ['announcement', 'n.', '/əˈnaʊnsmənt/', 'thông báo', 'Please listen for the boarding announcement.'],
  ['beverage', 'n.', '/ˈbevərɪdʒ/', 'đồ uống', 'Free beverages are served on the train.'],
  ['blanket', 'n.', '/ˈblæŋkɪt/', 'chăn', 'Ask the flight attendant for a blanket.'],
  ['board', 'v.', '/bɔːd/', 'lên (máy bay, tàu)', 'Passengers may now board the plane.'],
  ['claim', 'v./n.', '/kleɪm/', 'nhận lại (hành lý); yêu cầu', 'You can claim your bags at carousel 3.'],
  ['delay', 'n./v.', '/dɪˈleɪ/', 'sự chậm trễ; trì hoãn', 'The flight was delayed because of bad weather.'],
  ['depart', 'v.', '/dɪˈpɑːt/', 'khởi hành', 'The bus departs at 6 a.m.'],
  ['embarkation', 'n.', '/ˌembɑːˈkeɪʃn/', 'sự lên tàu/máy bay', 'Show your embarkation card at the gate.'],
  ['itinerary', 'n.', '/aɪˈtɪnərəri/', 'lịch trình', 'I emailed you the itinerary for the trip.'],
  ['prohibit', 'v.', '/prəˈhɪbɪt/', 'cấm', 'Smoking is prohibited on all flights.'],
  ['valid', 'adj.', '/ˈvælɪd/', 'có hiệu lực', 'Your passport must be valid for six months.'],
]);

L(37, 'Airlines', 'Hàng không', [
  ['deal with', 'v.', '/diːl wɪð/', 'giải quyết, xử lý', 'The staff dealt with the complaint quickly.'],
  ['destination', 'n.', '/ˌdestɪˈneɪʃn/', 'điểm đến', 'Bangkok is a popular destination.'],
  ['distinguish', 'v.', '/dɪˈstɪŋɡwɪʃ/', 'phân biệt', 'Good service distinguishes this airline from others.'],
  ['economize', 'v.', '/ɪˈkɒnəmaɪz/', 'tiết kiệm', 'We economized by flying economy class.'],
  ['equivalent', 'adj./n.', '/ɪˈkwɪvələnt/', 'tương đương', 'The fare is equivalent to two nights in a hotel.'],
  ['excursion', 'n.', '/ɪkˈskɜːʃn/', 'chuyến tham quan ngắn', 'We took a day excursion to Ha Long Bay.'],
  ['expense', 'n.', '/ɪkˈspens/', 'chi phí', 'Travel expenses will be reimbursed.'],
  ['extend', 'v.', '/ɪkˈstend/', 'gia hạn, kéo dài', 'She extended her trip by two days.'],
  ['prospective', 'adj.', '/prəˈspektɪv/', 'tiềm năng, sắp tới', 'The airline sent brochures to prospective customers.'],
  ['situation', 'n.', '/ˌsɪtʃuˈeɪʃn/', 'tình huống', 'The crew handled the situation calmly.'],
  ['substantially', 'adv.', '/səbˈstænʃəli/', 'đáng kể', 'Fares have increased substantially.'],
  ['system', 'n.', '/ˈsɪstəm/', 'hệ thống', 'The booking system was down for an hour.'],
]);

L(38, 'Trains', 'Tàu hỏa', [
  ['comprehensive', 'adj.', '/ˌkɒmprɪˈhensɪv/', 'toàn diện, đầy đủ', 'The guide gives a comprehensive list of train routes.'],
  ['deluxe', 'adj.', '/dɪˈlʌks/', 'sang trọng, cao cấp', 'We booked a deluxe sleeper cabin.'],
  ['directory', 'n.', '/dəˈrektəri/', 'danh bạ, bảng chỉ dẫn', 'Check the station directory for the platform.'],
  ['duration', 'n.', '/djuˈreɪʃn/', 'khoảng thời gian', 'The duration of the trip is eight hours.'],
  ['entitle', 'v.', '/ɪnˈtaɪtl/', 'cho quyền', 'This pass entitles you to unlimited travel.'],
  ['fare', 'n.', '/feər/', 'giá vé', 'The fare from Hanoi to Hue is reasonable.'],
  ['offset', 'v.', '/ˈɒfset/', 'bù đắp', 'Cheaper fares offset the longer travel time.'],
  ['operate', 'v.', '/ˈɒpəreɪt/', 'hoạt động, vận hành', 'Night trains operate every day.'],
  ['punctually', 'adv.', '/ˈpʌŋktʃuəli/', 'đúng giờ', 'The train left punctually at 8:00.'],
  ['relatively', 'adv.', '/ˈrelətɪvli/', 'tương đối', 'Train travel is relatively cheap.'],
  ['remainder', 'n.', '/rɪˈmeɪndər/', 'phần còn lại', 'He slept for the remainder of the trip.'],
  ['remote', 'adj.', '/rɪˈməʊt/', 'xa xôi, hẻo lánh', 'The train stops at some remote villages.'],
]);

L(39, 'Hotels', 'Khách sạn', [
  ['advanced', 'adj.', '/ədˈvɑːnst/', 'trước; tiên tiến', 'Advanced reservations are recommended.'],
  ['chain', 'n.', '/tʃeɪn/', 'chuỗi', 'The hotel chain has 50 locations in Asia.'],
  ['check in', 'v.', '/tʃek ɪn/', 'làm thủ tục nhận phòng', 'Guests can check in after 2 p.m.'],
  ['confirm', 'v.', '/kənˈfɜːm/', 'xác nhận', 'Please confirm your reservation by email.'],
  ['expect', 'v.', '/ɪkˈspekt/', 'mong đợi, dự kiến', 'We expect the hotel to be full this weekend.'],
  ['housekeeper', 'n.', '/ˈhaʊskiːpər/', 'nhân viên dọn phòng', 'The housekeeper cleans the rooms every morning.'],
  ['notify', 'v.', '/ˈnəʊtɪfaɪ/', 'thông báo', 'Please notify the front desk of any problems.'],
  ['preclude', 'v.', '/prɪˈkluːd/', 'ngăn cản, loại trừ', 'The storm precluded us from leaving the hotel.'],
  ['quote', 'n./v.', '/kwəʊt/', 'báo giá', 'The hotel quoted us a group rate.'],
  ['rate', 'n.', '/reɪt/', 'giá; mức', 'The room rate includes breakfast.'],
  ['reservation', 'n.', '/ˌrezəˈveɪʃn/', 'sự đặt chỗ', 'I made a reservation for three nights.'],
  ['service', 'n.', '/ˈsɜːvɪs/', 'dịch vụ', 'Room service is available 24 hours.'],
]);

L(40, 'Car Rentals', 'Thuê xe hơi', [
  ['busy', 'adj.', '/ˈbɪzi/', 'bận rộn, đông đúc', 'The rental counter is busy on holidays.'],
  ['coincide', 'v.', '/ˌkəʊɪnˈsaɪd/', 'trùng khớp', 'My trip coincides with the national holiday.'],
  ['confusion', 'n.', '/kənˈfjuːʒn/', 'sự nhầm lẫn', 'There was some confusion about the return time.'],
  ['contact', 'v./n.', '/ˈkɒntækt/', 'liên lạc; người liên hệ', 'Contact us if the car breaks down.'],
  ['disappoint', 'v.', '/ˌdɪsəˈpɔɪnt/', 'làm thất vọng', 'The small car disappointed the family.'],
  ['intend', 'v.', '/ɪnˈtend/', 'dự định', 'We intend to drive along the coast.'],
  ['license', 'n.', '/ˈlaɪsns/', 'giấy phép (lái xe)', 'You need a valid driver’s license to rent a car.'],
  ['nervously', 'adv.', '/ˈnɜːvəsli/', 'lo lắng, bồn chồn', 'He drove nervously in the heavy traffic.'],
  ['optional', 'adj.', '/ˈɒpʃənl/', 'không bắt buộc, tùy chọn', 'Extra insurance is optional.'],
  ['tempt', 'v.', '/tempt/', 'cám dỗ, lôi kéo', 'Low prices tempted us to rent a bigger car.'],
  ['thrill', 'n./v.', '/θrɪl/', 'sự hồi hộp, thích thú', 'Driving a sports car was a real thrill.'],
  ['tier', 'n.', '/tɪər/', 'hạng, cấp', 'The company offers three price tiers.'],
]);

L(41, 'Movies', 'Phim ảnh', [
  ['attainment', 'n.', '/əˈteɪnmənt/', 'sự đạt được, thành tựu', 'Winning the award was a great attainment for the director.'],
  ['combine', 'v.', '/kəmˈbaɪn/', 'kết hợp', 'The film combines action and comedy.'],
  ['continue', 'v.', '/kənˈtɪnjuː/', 'tiếp tục', 'The story continues in the second movie.'],
  ['description', 'n.', '/dɪˈskrɪpʃn/', 'sự mô tả', 'Read the description before buying tickets.'],
  ['disperse', 'v.', '/dɪˈspɜːs/', 'giải tán, phân tán', 'The crowd dispersed after the premiere.'],
  ['entertainment', 'n.', '/ˌentəˈteɪnmənt/', 'sự giải trí', 'Movies are a popular form of entertainment.'],
  ['influence', 'n./v.', '/ˈɪnfluəns/', 'ảnh hưởng', 'Reviews influence what films people watch.'],
  ['range', 'n.', '/reɪndʒ/', 'phạm vi, loạt', 'The cinema shows a wide range of films.'],
  ['release', 'v./n.', '/rɪˈliːs/', 'phát hành; sự ra mắt', 'The movie will be released in December.'],
  ['representation', 'n.', '/ˌreprɪzenˈteɪʃn/', 'sự thể hiện, đại diện', 'The film is an accurate representation of city life.'],
  ['separately', 'adv.', '/ˈseprətli/', 'riêng biệt', 'Snacks are sold separately.'],
  ['successive', 'adj.', '/səkˈsesɪv/', 'liên tiếp', 'The film was number one for three successive weeks.'],
]);

L(42, 'Theater', 'Nhà hát', [
  ['action', 'n.', '/ˈækʃn/', 'hành động, diễn biến', 'The action of the play takes place in Paris.'],
  ['approach', 'v./n.', '/əˈprəʊtʃ/', 'tiếp cận; cách tiếp cận', 'The director has a fresh approach to old plays.'],
  ['audience', 'n.', '/ˈɔːdiəns/', 'khán giả', 'The audience applauded loudly.'],
  ['creative', 'adj.', '/kriˈeɪtɪv/', 'sáng tạo', 'The stage design was very creative.'],
  ['dialogue', 'n.', '/ˈdaɪəlɒɡ/', 'lời thoại, đối thoại', 'The dialogue was funny and natural.'],
  ['element', 'n.', '/ˈelɪmənt/', 'yếu tố', 'Music is an important element of the show.'],
  ['experience', 'n./v.', '/ɪkˈspɪəriəns/', 'trải nghiệm, kinh nghiệm', 'Seeing a live play is a great experience.'],
  ['occur', 'v.', '/əˈkɜːr/', 'xảy ra', 'The main scene occurs in the second act.'],
  ['perform', 'v.', '/pəˈfɔːm/', 'biểu diễn', 'The group will perform at the city theater.'],
  ['rehearse', 'v.', '/rɪˈhɜːs/', 'diễn tập', 'The actors rehearsed for six weeks.'],
  ['review', 'n./v.', '/rɪˈvjuː/', 'bài phê bình; xem xét lại', 'The play received excellent reviews.'],
  ['sell out', 'v.', '/sel aʊt/', 'bán hết vé', 'Tickets sold out in two hours.'],
]);

L(43, 'Music', 'Âm nhạc', [
  ['available', 'adj.', '/əˈveɪləbl/', 'có sẵn', 'The album is available online.'],
  ['broaden', 'v.', '/ˈbrɔːdn/', 'mở rộng', 'Listening to jazz broadened my musical taste.'],
  ['category', 'n.', '/ˈkætəɡəri/', 'hạng mục, loại', 'She won in the best new artist category.'],
  ['disparate', 'adj.', '/ˈdɪspərət/', 'khác biệt hoàn toàn', 'The festival brings together disparate styles of music.'],
  ['divide', 'v.', '/dɪˈvaɪd/', 'chia', 'The concert is divided into two parts.'],
  ['favor', 'v./n.', '/ˈfeɪvər/', 'ưa chuộng; sự ủng hộ', 'Young listeners favor pop music.'],
  ['instinct', 'n.', '/ˈɪnstɪŋkt/', 'bản năng', 'He chose songs by instinct.'],
  ['prefer', 'v.', '/prɪˈfɜːr/', 'thích hơn', 'I prefer classical music to rock.'],
  ['reason', 'n.', '/ˈriːzn/', 'lý do', 'There is no reason to miss the concert.'],
  ['relaxation', 'n.', '/ˌriːlækˈseɪʃn/', 'sự thư giãn', 'Many people listen to music for relaxation.'],
  ['taste', 'n.', '/teɪst/', 'sở thích, gu', 'She has excellent taste in music.'],
  ['urge', 'n./v.', '/ɜːdʒ/', 'sự thôi thúc; thúc giục', 'I had a sudden urge to learn the guitar.'],
]);

L(44, 'Museums', 'Bảo tàng', [
  ['acquire', 'v.', '/əˈkwaɪər/', 'mua lại, có được', 'The museum acquired a famous painting.'],
  ['admire', 'v.', '/ədˈmaɪər/', 'ngưỡng mộ, chiêm ngưỡng', 'Visitors stopped to admire the sculpture.'],
  ['collection', 'n.', '/kəˈlekʃn/', 'bộ sưu tập', 'The museum has a large collection of ceramics.'],
  ['criticism', 'n.', '/ˈkrɪtɪsɪzəm/', 'sự phê bình, chỉ trích', 'The new exhibit received some criticism.'],
  ['express', 'v.', '/ɪkˈspres/', 'thể hiện, bày tỏ', 'Artists express their feelings through color.'],
  ['fashion', 'n.', '/ˈfæʃn/', 'thời trang; cách thức', 'The exhibit shows fashion from the 1920s.'],
  ['leisure', 'n.', '/ˈleʒər/', 'thời gian rảnh', 'Visit the gallery at your leisure.'],
  ['respond', 'v.', '/rɪˈspɒnd/', 'phản hồi', 'The museum responded quickly to visitor comments.'],
  ['schedule', 'n./v.', '/ˈʃedjuːl/', 'lịch trình; lên lịch', 'The tour is scheduled for 10 a.m.'],
  ['significant', 'adj.', '/sɪɡˈnɪfɪkənt/', 'quan trọng, đáng kể', 'This is one of the most significant works of the period.'],
  ['specialize', 'v.', '/ˈspeʃəlaɪz/', 'chuyên về', 'The museum specializes in modern art.'],
  ['spectrum', 'n.', '/ˈspektrəm/', 'phổ, dải rộng', 'The collection covers a broad spectrum of styles.'],
]);

L(45, 'Media', 'Truyền thông', [
  ['assignment', 'n.', '/əˈsaɪnmənt/', 'nhiệm vụ được giao', 'The reporter’s assignment was to cover the election.'],
  ['choose', 'v.', '/tʃuːz/', 'chọn', 'Readers can choose from many news apps.'],
  ['constant', 'adj.', '/ˈkɒnstənt/', 'liên tục, không đổi', 'News websites need constant updates.'],
  ['constitute', 'v.', '/ˈkɒnstɪtjuːt/', 'cấu thành, tạo nên', 'Ads constitute most of the station’s income.'],
  ['decision', 'n.', '/dɪˈsɪʒn/', 'quyết định', 'The editor made the decision to publish the story.'],
  ['disseminate', 'v.', '/dɪˈsemɪneɪt/', 'phổ biến, lan truyền', 'Social media disseminates news very quickly.'],
  ['impact', 'n./v.', '/ˈɪmpækt/', 'tác động', 'The article had a big impact on public opinion.'],
  ['in-depth', 'adj.', '/ˌɪn ˈdepθ/', 'chuyên sâu', 'The magazine publishes in-depth reports.'],
  ['investigate', 'v.', '/ɪnˈvestɪɡeɪt/', 'điều tra', 'Journalists investigated the company’s finances.'],
  ['link', 'n./v.', '/lɪŋk/', 'liên kết, mối liên hệ', 'Click the link to read the full story.'],
  ['subscribe', 'v.', '/səbˈskraɪb/', 'đăng ký (đặt mua dài hạn)', 'I subscribe to two business newspapers.'],
  ['thorough', 'adj.', '/ˈθʌrə/', 'kỹ lưỡng', 'The report was based on thorough research.'],
]);

L(46, 'Doctor’s Office', 'Phòng khám bác sĩ', [
  ['annually', 'adv.', '/ˈænjuəli/', 'hằng năm', 'You should get a checkup annually.'],
  ['appointment', 'n.', '/əˈpɔɪntmənt/', 'cuộc hẹn', 'I have a doctor’s appointment at 3 p.m.'],
  ['assess', 'v.', '/əˈses/', 'đánh giá', 'The doctor assessed the patient’s condition.'],
  ['diagnose', 'v.', '/ˈdaɪəɡnəʊz/', 'chẩn đoán', 'She was diagnosed with the flu.'],
  ['effective', 'adj.', '/ɪˈfektɪv/', 'hiệu quả', 'This treatment is very effective.'],
  ['instrument', 'n.', '/ˈɪnstrəmənt/', 'dụng cụ', 'The nurse cleaned the medical instruments.'],
  ['manage', 'v.', '/ˈmænɪdʒ/', 'quản lý; xoay xở', 'Exercise helps you manage stress.'],
  ['prevent', 'v.', '/prɪˈvent/', 'ngăn ngừa', 'Washing your hands helps prevent illness.'],
  ['recommendation', 'n.', '/ˌrekəmenˈdeɪʃn/', 'lời khuyên, đề xuất', 'Follow the doctor’s recommendations.'],
  ['record', 'n.', '/ˈrekɔːd/', 'hồ sơ, bản ghi', 'Your medical records are kept private.'],
  ['refer', 'v.', '/rɪˈfɜːr/', 'giới thiệu (đến chuyên gia); nhắc đến', 'My doctor referred me to a specialist.'],
  ['serious', 'adj.', '/ˈsɪəriəs/', 'nghiêm trọng', 'Luckily, the injury was not serious.'],
]);

L(47, 'Dentist’s Office', 'Phòng khám nha khoa', [
  ['aware', 'adj.', '/əˈweər/', 'nhận thức, biết', 'Many people are not aware of the risks of sugar.'],
  ['catch up', 'v.', '/kætʃ ʌp/', 'theo kịp, bắt kịp (công việc)', 'I used the waiting time to catch up on emails.'],
  ['distraction', 'n.', '/dɪˈstrækʃn/', 'sự xao nhãng', 'Music is a good distraction during treatment.'],
  ['encouragement', 'n.', '/ɪnˈkʌrɪdʒmənt/', 'sự khích lệ', 'Children need encouragement to brush their teeth.'],
  ['evident', 'adj.', '/ˈevɪdənt/', 'hiển nhiên, rõ ràng', 'It was evident that he was nervous.'],
  ['habit', 'n.', '/ˈhæbɪt/', 'thói quen', 'Brushing after meals is a good habit.'],
  ['illuminate', 'v.', '/ɪˈluːmɪneɪt/', 'chiếu sáng; làm sáng tỏ', 'A small light illuminates the patient’s mouth.'],
  ['irritate', 'v.', '/ˈɪrɪteɪt/', 'làm khó chịu, kích ứng', 'This toothpaste may irritate sensitive gums.'],
  ['overview', 'n.', '/ˈəʊvəvjuː/', 'cái nhìn tổng quan', 'The dentist gave me an overview of the treatment.'],
  ['position', 'n./v.', '/pəˈzɪʃn/', 'vị trí; đặt vào vị trí', 'Please sit in a comfortable position.'],
  ['regularly', 'adv.', '/ˈreɡjələli/', 'thường xuyên, đều đặn', 'Visit the dentist regularly.'],
  ['restore', 'v.', '/rɪˈstɔːr/', 'phục hồi', 'The treatment restored my smile.'],
]);

L(48, 'Health Insurance', 'Bảo hiểm y tế', [
  ['allow', 'v.', '/əˈlaʊ/', 'cho phép', 'The plan allows you to choose your own doctor.'],
  ['alternative', 'n./adj.', '/ɔːlˈtɜːnətɪv/', 'sự thay thế; thay thế', 'Is there a cheaper alternative?'],
  ['aspect', 'n.', '/ˈæspekt/', 'khía cạnh', 'Cost is an important aspect of any insurance plan.'],
  ['concern', 'n.', '/kənˈsɜːn/', 'mối quan tâm, lo ngại', 'Rising costs are a major concern for employees.'],
  ['emphasize', 'v.', '/ˈemfəsaɪz/', 'nhấn mạnh', 'The new plan emphasizes preventive care.'],
  ['incur', 'v.', '/ɪnˈkɜːr/', 'phải chịu (chi phí)', 'You may incur extra fees outside the network.'],
  ['personnel', 'n.', '/ˌpɜːsəˈnel/', 'nhân sự, nhân viên', 'All personnel are covered by the plan.'],
  ['policy', 'n.', '/ˈpɒləsi/', 'chính sách; hợp đồng bảo hiểm', 'Read your insurance policy carefully.'],
  ['portion', 'n.', '/ˈpɔːʃn/', 'phần', 'The company pays a portion of the premium.'],
  ['regardless', 'adv.', '/rɪˈɡɑːdləs/', 'bất kể', 'Everyone is covered regardless of age.'],
  ['salary', 'n.', '/ˈsæləri/', 'lương (tháng/năm)', 'The premium is deducted from your salary.'],
  ['suit', 'v.', '/suːt/', 'phù hợp', 'Choose the plan that best suits your needs.'],
]);

L(49, 'Hospitals', 'Bệnh viện', [
  ['admit', 'v.', '/ədˈmɪt/', 'cho nhập viện; thừa nhận', 'He was admitted to the hospital last night.'],
  ['authorize', 'v.', '/ˈɔːθəraɪz/', 'cho phép, ủy quyền', 'Only doctors can authorize this test.'],
  ['designate', 'v.', '/ˈdezɪɡneɪt/', 'chỉ định', 'This area is designated for visitors.'],
  ['escort', 'v./n.', '/ɪˈskɔːt/', 'hộ tống, dẫn đường', 'A nurse will escort you to your room.'],
  ['identify', 'v.', '/aɪˈdentɪfaɪ/', 'nhận dạng, xác định', 'Please identify yourself at the front desk.'],
  ['mission', 'n.', '/ˈmɪʃn/', 'sứ mệnh', 'Our mission is to provide quality care for all.'],
  ['permit', 'v./n.', '/pəˈmɪt/', 'cho phép; giấy phép', 'Visitors are not permitted after 9 p.m.'],
  ['pertinent', 'adj.', '/ˈpɜːtɪnənt/', 'thích hợp, liên quan', 'Bring all pertinent medical records.'],
  ['procedure', 'n.', '/prəˈsiːdʒər/', 'thủ tục; ca phẫu thuật', 'The procedure takes about one hour.'],
  ['result', 'n.', '/rɪˈzʌlt/', 'kết quả', 'The test results will be ready tomorrow.'],
  ['statement', 'n.', '/ˈsteɪtmənt/', 'bản kê, tuyên bố', 'You will receive a billing statement by mail.'],
  ['usually', 'adv.', '/ˈjuːʒuəli/', 'thường thường', 'Visiting hours usually end at 8 p.m.'],
]);

L(50, 'Pharmacy', 'Nhà thuốc', [
  ['consult', 'v.', '/kənˈsʌlt/', 'hỏi ý kiến, tham khảo', 'Consult your pharmacist before taking this medicine.'],
  ['control', 'v./n.', '/kənˈtrəʊl/', 'kiểm soát', 'This drug helps control blood pressure.'],
  ['convenient', 'adj.', '/kənˈviːniənt/', 'thuận tiện', 'The pharmacy is open late, which is very convenient.'],
  ['detect', 'v.', '/dɪˈtekt/', 'phát hiện', 'The test can detect the problem early.'],
  ['factor', 'n.', '/ˈfæktər/', 'yếu tố', 'Price is an important factor for many customers.'],
  ['interaction', 'n.', '/ˌɪntərˈækʃn/', 'sự tương tác', 'Ask about interactions with other medicines.'],
  ['limit', 'n./v.', '/ˈlɪmɪt/', 'giới hạn', 'There is a limit of two boxes per customer.'],
  ['monitor', 'v.', '/ˈmɒnɪtər/', 'theo dõi, giám sát', 'The doctor will monitor your progress.'],
  ['potential', 'adj./n.', '/pəˈtenʃl/', 'tiềm năng, có thể xảy ra', 'Read about the potential side effects.'],
  ['sample', 'n.', '/ˈsɑːmpl/', 'mẫu thử', 'The pharmacist gave me a free sample.'],
  ['sense', 'n./v.', '/sens/', 'cảm giác, giác quan; cảm nhận', 'He has a good sense of what customers need.'],
  ['volunteer', 'v./n.', '/ˌvɒlənˈtɪər/', 'tình nguyện; tình nguyện viên', 'She volunteers at the clinic on weekends.'],
]);

export const LESSONS = LESSONS_RAW.map((l) => ({
  ...l,
  words: l.words.map(([w, pos, ipa, vi, ex], i) => ({ id: `${l.id}-${i + 1}`, lesson: l.id, w, pos, ipa, vi, ex })),
}));

export const ALL_WORDS = LESSONS.flatMap((l) => l.words);
export const WORD_BY_ID = Object.fromEntries(ALL_WORDS.map((w) => [w.id, w]));
