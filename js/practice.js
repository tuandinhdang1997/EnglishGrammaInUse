/* Đề luyện 60 câu cho Mốc 1 và Mốc 2, soạn theo dạng câu TOEIC Part 5 (câu do Claude tự viết, không chép đề thật). */
(function () {
  'use strict';
  var G = window.GRAMMAR;
  var L = 'ABCD';

  function mk(set, lesson, label) {
    var n = 0;
    return function (q, opts, ans, why) {
      n++;
      return { src: label + ' · câu ' + n, set: set, n: n, lesson: lesson, q: q, opts: opts, a: opts[L.indexOf(ans)], also: [], why: why, fixed: false }; // tự soạn → xáo vị trí đáp án mỗi lần làm
    };
  }

  var M1 = mk('m1', 1, 'Đề luyện Mốc 1');
  var NOI = ' là <b>nội động từ</b> nên không có bị động.';

  var DE1 = [
    M1('The company\'s profits ___ sharply in the third quarter.', ['rose', 'raised', 'were risen', 'were raised'], 'A', 'Phía sau không có tân ngữ (chỉ có trạng từ <i>sharply</i>), lợi nhuận <b>tự</b> tăng → nội động từ <b>rose</b>. <i>raise</i> là ngoại động từ, cần tân ngữ.'),
    M1('The management decided to ___ the price of its premium membership.', ['rise', 'raise', 'arise', 'be risen'], 'B', 'Phía sau có tân ngữ <i>the price</i> → cần ngoại động từ <b>raise</b> (nâng lên).'),
    M1('A minor technical problem ___ during the online presentation.', ['was occurred', 'occurred', 'has been occurred', 'occurring'], 'B', '<i>occur</i>' + NOI + ' → <b>occurred</b>. D thiếu động từ chính.'),
    M1('The annual shareholders\' meeting will ___ in the main auditorium.', ['take place', 'be taken place', 'be held place', 'taking place'], 'A', '<i>take place</i> (diễn ra)' + NOI + ' → <b>take place</b>.'),
    M1('Mr. Tanaka ___ the proposal with the board yesterday.', ['discussed', 'discussed about', 'was discussed', 'discussing about'], 'A', '<i>discuss</i> là ngoại động từ, tân ngữ đứng ngay sau, không có <i>about</i> → <b>discussed</b>.'),
    M1('All participants must ___ the safety training before using the equipment.', ['attend', 'attend to', 'be attended', 'attending'], 'A', '<i>attend</i> (tham dự) là ngoại động từ, có tân ngữ <i>the safety training</i> → <b>attend</b>. (<i>attend to</i> nghĩa là “xử lý, chăm lo”.)'),
    M1('Please ___ this e-mail by Friday to confirm your reservation.', ['reply', 'answer', 'respond', 'arrive'], 'B', 'Phía sau là tân ngữ <i>this e-mail</i>, không có giới từ → cần ngoại động từ <b>answer</b>. <i>reply</i> và <i>respond</i> là nội động từ, phải nói <i>reply <u>to</u> / respond <u>to</u></i>.'),
    M1('Ms. Patel will ___ to all customer complaints within 24 hours.', ['respond', 'answer', 'handle', 'address'], 'A', 'Phía sau là <i>to</i> → cần nội động từ đi với <i>to</i>: <b>respond to</b>. Các từ còn lại là ngoại động từ, không cần <i>to</i>.'),
    M1('The new branch office is expected to ___ more than 200 local residents.', ['employ', 'work', 'participate', 'belong'], 'A', 'Phía sau là tân ngữ <i>more than 200 … residents</i> → ngoại động từ <b>employ</b> (tuyển dụng).'),
    M1('More than 300 employees ___ in the company\'s charity run last weekend.', ['participated', 'attended', 'took', 'entered'], 'A', 'Phía sau là <i>in</i> → <b>participate in</b> (tham gia). <i>attend, enter</i> là ngoại động từ, không đi với <i>in</i>.'),
    M1('The shipment of office furniture ___ two days later than scheduled.', ['arrived', 'reached', 'was arrived', 'was reached'], 'A', 'Không có tân ngữ phía sau → nội động từ <b>arrived</b>. <i>reach</i> cần tân ngữ; <i>arrive</i>' + NOI),
    M1('The delivery truck ___ the warehouse at 6 a.m.', ['arrived', 'reached', 'got', 'came'], 'B', 'Phía sau là tân ngữ <i>the warehouse</i>, không có giới từ → ngoại động từ <b>reached</b>. (Nếu dùng <i>arrived</i> phải là <i>arrived <u>at</u></i>.)'),
    M1('Several new problems have ___ since the software update was installed.', ['arisen', 'raised', 'been arisen', 'risen up'], 'A', '<i>arise</i> (nảy sinh)' + NOI + ' Vấn đề <b>tự</b> nảy sinh → <b>arisen</b>.'),
    M1('The manager ___ an important question about the budget during the meeting.', ['arose', 'raised', 'rose', 'arisen'], 'B', 'Phía sau có tân ngữ <i>an important question</i> → ngoại động từ <b>raised</b> (nêu ra).'),
    M1('Please ___ the documents on my desk before you leave.', ['lie', 'lay', 'lying', 'be laid'], 'B', 'Phía sau có tân ngữ <i>the documents</i> → ngoại động từ <b>lay</b> (đặt, để). <i>lie</i> (nằm) là nội động từ.'),
    M1('The old map ___ on the table when the visitors arrived.', ['was lying', 'was laying', 'lay down it', 'laid'], 'A', 'Tấm bản đồ <b>tự</b> nằm đó, không có tân ngữ → nội động từ <i>lie</i>: <b>was lying</b>. <i>lay/laid</i> cần tân ngữ.'),
    M1('Our office ___ of three departments: sales, marketing, and finance.', ['consists', 'is consisted', 'comprises of', 'includes of'], 'A', '<i>consist of</i>' + NOI + ' → <b>consists</b>. <i>comprise, include</i> là ngoại động từ, không đi với <i>of</i>.'),
    M1('The success of the project ___ on the cooperation of every team member.', ['depends', 'is depended', 'is dependent of', 'depending'], 'A', '<i>depend on</i>' + NOI + ' → <b>depends</b>.'),
    M1('The new contract ___ on December 31.', ['expires', 'is expired', 'will be expired', 'expiring'], 'A', '<i>expire</i> (hết hạn)' + NOI + ' → <b>expires</b>.'),
    M1('Ms. Chen ___ the company in 2019 as a junior accountant.', ['joined', 'joined in', 'was joined', 'participated'], 'A', '<i>join</i> là ngoại động từ, tân ngữ <i>the company</i> đứng ngay sau → <b>joined</b>.'),
    M1('Visitors must ___ the building through the main entrance.', ['enter', 'enter into', 'go', 'arrive'], 'A', '<i>enter</i> là ngoại động từ, không cần <i>into</i> → <b>enter</b> the building.'),
    M1('If you have any questions, please ___ our customer service team.', ['contact', 'contact with', 'communicate', 'reply'], 'A', '<i>contact</i> là ngoại động từ, không có <i>with</i> → <b>contact</b>.'),
    M1('The CEO ___ the importance of teamwork in her speech.', ['emphasized', 'emphasized on', 'stressed on', 'was emphasized'], 'A', '<i>emphasize</i> là ngoại động từ, không đi với <i>on</i> → <b>emphasized</b>.'),
    M1('The report ___ several factors that affected sales.', ['mentions', 'mentions about', 'is mentioned', 'refers'], 'A', '<i>mention</i> là ngoại động từ, không có <i>about</i> → <b>mentions</b>.'),
    M1('Applicants should ___ for the position by submitting a résumé online.', ['apply', 'request', 'seek', 'submit'], 'A', 'Phía sau là <i>for</i> → <b>apply for</b> (ứng tuyển). <i>request, seek, submit</i> là ngoại động từ, không đi với <i>for</i>.'),
    M1('Prices have ___ stable for the past six months.', ['remained', 'been remained', 'maintained', 'stayed at'], 'A', '<i>remain</i> (vẫn, giữ nguyên) là nội động từ, theo sau là tính từ <i>stable</i> → <b>remained</b>.'),
    M1('The government will ___ taxes on imported luxury goods next year.', ['increase', 'rise', 'grow', 'arise'], 'A', 'Phía sau có tân ngữ <i>taxes</i> → cần động từ dùng được như ngoại động từ: <b>increase</b>. <i>rise, arise</i> là nội động từ.'),
    M1('The number of online shoppers ___ steadily over the past decade.', ['has grown', 'has been grown', 'has raised', 'has been raised'], 'A', 'Số lượng <b>tự</b> tăng, không có tân ngữ → nội động từ <b>has grown</b>.'),
    M1('The sales team ___ its quarterly target two weeks early.', ['reached', 'arrived', 'got to at', 'achieved at'], 'A', 'Phía sau là tân ngữ <i>its quarterly target</i> → ngoại động từ <b>reached</b>.'),
    M1('Ms. Rivera ___ to the board\'s decision to postpone the merger.', ['objected', 'opposed', 'disagreed', 'rejected'], 'A', 'Phía sau là <i>to</i> → <b>object to</b> (phản đối). <i>oppose, reject</i> là ngoại động từ; <i>disagree</i> đi với <i>with</i>.'),
    M1('Several board members ___ the decision to close the factory.', ['opposed', 'objected', 'disagreed', 'complained'], 'A', 'Phía sau là tân ngữ, không có giới từ → ngoại động từ <b>opposed</b>. Các từ còn lại cần giới từ (object <u>to</u>, disagree <u>with</u>, complain <u>about</u>).'),
    M1('All employees must ___ with the new security regulations.', ['comply', 'follow', 'obey', 'observe'], 'A', 'Phía sau là <i>with</i> → <b>comply with</b> (tuân thủ). <i>follow, obey, observe</i> là ngoại động từ.'),
    M1('The new regulations will ___ all employees, including part-time staff.', ['affect', 'apply', 'relate', 'belong'], 'A', 'Phía sau là tân ngữ <i>all employees</i> → ngoại động từ <b>affect</b>. Các từ còn lại cần giới từ (apply <u>to</u>, relate <u>to</u>, belong <u>to</u>).'),
    M1('This parking area ___ to the residents of the building only.', ['belongs', 'owns', 'is belonged', 'possesses'], 'A', '<i>belong to</i>' + NOI + ' → <b>belongs</b>.'),
    M1('The marketing campaign ___ in a 20 percent increase in sales.', ['resulted', 'caused', 'led', 'produced'], 'A', 'Phía sau là <i>in</i> → <b>result in</b> (dẫn đến). <i>lead</i> đi với <i>to</i>; <i>cause, produce</i> là ngoại động từ.'),
    M1('Customers who ___ for the newsletter will receive a 10 percent discount.', ['register', 'subscribe', 'join', 'receive'], 'A', 'Phía sau là <i>for</i> → <b>register for</b> (đăng ký). <i>subscribe</i> đi với <i>to</i>; <i>join, receive</i> là ngoại động từ.'),
    M1('The flight was delayed because a technical problem ___.', ['occurred', 'was occurred', 'happened to', 'was happened'], 'A', 'Hết mệnh đề, không có tân ngữ; <i>occur</i>' + NOI + ' → <b>occurred</b>.'),
    M1('The concert ___ for nearly three hours.', ['lasted', 'was lasted', 'took', 'spent'], 'A', '<i>last</i> (kéo dài)' + NOI + ' → <b>lasted</b>.'),
    M1('Many local businesses ___ heavily on tourism.', ['rely', 'are relied', 'trust', 'need'], 'A', 'Phía sau là <i>on</i> → <b>rely on</b> (dựa vào), nội động từ. <i>trust, need</i> là ngoại động từ.'),
    M1('Mr. Kim ___ his assistant to prepare the slides.', ['asked', 'said', 'spoke', 'talked'], 'A', 'Phía sau có tân ngữ chỉ người <i>his assistant</i> → <b>asked</b> (ask somebody to do). <i>say, speak, talk</i> không đi trực tiếp với tân ngữ chỉ người như vậy.'),
    M1('Ms. Ito ___ the audience that the event had been rescheduled.', ['told', 'said', 'spoke', 'explained'], 'A', 'Có tân ngữ chỉ người <i>the audience</i> → <b>told</b> (tell somebody that…). <i>say/explain</i> phải dùng <i>to</i> trước người nghe.'),
    M1('The technician ___ the problem to the manager in detail.', ['explained', 'told', 'said to', 'informed'], 'A', 'Cấu trúc <b>explain something to somebody</b>. <i>tell</i> và <i>inform</i> cần tân ngữ chỉ người ngay sau.'),
    M1('Ms. Lopez apologized ___ the delay in shipping your order.', ['for', 'about', 'to', 'with'], 'A', '<i>apologize</i> là nội động từ: <b>apologize for</b> something (xin lỗi vì), <i>apologize to</i> somebody (xin lỗi ai).'),
    M1('We are still waiting ___ approval from the head office.', ['for', 'on', 'to', 'at'], 'A', '<i>wait</i> là nội động từ: <b>wait for</b> something.'),
    M1('The new software allows staff to ___ the database from home.', ['access', 'access to', 'approach to', 'enter into'], 'A', '<i>access</i> (động từ) là ngoại động từ, không có <i>to</i> → <b>access</b> the database.'),
    M1('The client ___ with our proposal and signed the contract.', ['agreed', 'accepted', 'approved', 'admitted'], 'A', 'Phía sau là <i>with</i> → <b>agree with</b>. <i>accept, approve, admit</i> là ngoại động từ.'),
    M1('The board ___ the proposed budget at yesterday\'s meeting.', ['approved', 'agreed', 'consented', 'complied'], 'A', 'Phía sau là tân ngữ <i>the proposed budget</i> → ngoại động từ <b>approved</b>.'),
    M1('The company\'s new headquarters ___ near the central train station.', ['is located', 'locates', 'is lying at', 'situates'], 'A', '<i>locate</i> là ngoại động từ; tòa nhà <b>được</b> đặt ở đâu đó → bị động <b>is located</b>.'),
    M1('Unfortunately, the item you ordered no longer ___.', ['exists', 'is existed', 'existing', 'has been existed'], 'A', '<i>exist</i>' + NOI + ' → <b>exists</b>.'),
    M1('A new manager will ___ the marketing department starting next month.', ['lead', 'go', 'head to', 'work'], 'A', 'Phía sau là tân ngữ <i>the marketing department</i> → ngoại động từ <b>lead</b> (lãnh đạo).'),
    M1('Ms. Wong ___ in the accounting department for more than ten years.', ['has worked', 'has been worked', 'has employed', 'has hired'], 'A', '<i>work</i> (làm việc) là nội động từ, phía sau là <i>in</i> → <b>has worked</b>.'),
    M1('Mr. Brown ___ at the airport two hours before his flight.', ['arrived', 'reached', 'got', 'attended'], 'A', 'Phía sau là <i>at</i> → <b>arrive at</b>. <i>reach, attend</i> là ngoại động từ; <i>get</i> đi với <i>to</i>.'),
    M1('The water level in the reservoir ___ after the heavy rain.', ['rose', 'raised', 'was risen', 'was raised by'], 'A', 'Mực nước <b>tự</b> dâng, không có tân ngữ → <b>rose</b>.'),
    M1('To attract more customers, the store has ___ its opening hours.', ['extended', 'lasted', 'continued', 'remained'], 'A', 'Phía sau là tân ngữ <i>its opening hours</i> → ngoại động từ <b>extended</b> (kéo dài). <i>last, remain</i> là nội động từ.'),
    M1('The seminar will ___ at 9:00 a.m. and end at noon.', ['begin', 'be begun', 'be started', 'have begun'], 'A', 'Buổi hội thảo <b>tự</b> bắt đầu, phía sau là thời gian → dùng <b>begin</b> như nội động từ (chủ ngữ là sự kiện theo lịch → start, begin chia chủ động).'),
    M1('Ms. Garcia ___ the meeting by thanking everyone for coming.', ['began', 'was begun', 'arose', 'occurred'], 'A', 'Ở đây <i>begin</i> có tân ngữ <i>the meeting</i> → ngoại động từ, chủ động: <b>began</b>.'),
    M1('Our sales representatives frequently ___ to other cities to meet clients.', ['travel', 'visit', 'tour', 'reach'], 'A', 'Phía sau là <i>to</i> → nội động từ <b>travel</b>. <i>visit, tour, reach</i> là ngoại động từ.'),
    M1('Several employees ___ the conference in Seoul last month.', ['attended', 'went', 'traveled', 'arrived'], 'A', 'Phía sau là tân ngữ <i>the conference</i> → ngoại động từ <b>attended</b>. Các từ còn lại là nội động từ, cần giới từ.'),
    M1('Shipping costs ___ according to the weight of the package.', ['vary', 'are varied', 'change of', 'differ to'], 'A', '<i>vary</i> (thay đổi, khác nhau) là nội động từ → <b>vary</b>.'),
    M1('Ms. Novak ___ the sales report carefully before the meeting.', ['reviewed', 'looked', 'glanced', 'went'], 'A', 'Phía sau là tân ngữ <i>the sales report</i> → ngoại động từ <b>reviewed</b>. <i>look, glance</i> cần <i>at</i>.')
  ];

  var M2 = mk('m2', 2, 'Đề luyện Mốc 2');
  var DUOC = function (n, v) { return n + ' <b>được / bị</b> người khác làm → V3 <b>' + v + '</b>.'; };
  var TU = function (n, v) { return n + ' <b>tự</b> làm hành động → V-ing <b>' + v + '</b>.'; };
  var GAY = function (n, v) { return n + ' <b>gây ra</b> cảm giác → <b>' + v + '</b>.'; };
  var CAM = function (n, v) { return n + ' <b>cảm thấy</b> → <b>' + v + '</b>.'; };

  var DE2 = [
    M2('Please review the ___ document before signing the contract.', ['attach', 'attached', 'attaching', 'attachment'], 'B', DUOC('Tài liệu', 'attached') + ' (đính kèm)'),
    M2('The ___ cost of raw materials is a concern for manufacturers.', ['rise', 'risen', 'rising', 'raised'], 'C', '<i>rise</i> là nội động từ, chi phí <b>tự</b> tăng → <b>rising</b>.'),
    M2('Only ___ applicants will be contacted for an interview.', ['qualify', 'qualified', 'qualifying', 'qualification'], 'B', 'Ứng viên <b>đủ tiêu chuẩn</b> (được công nhận đủ điều kiện) → <b>qualified</b>. Đây là cụm rất hay gặp trong TOEIC: <i>qualified applicants / candidates</i>.'),
    M2('The company is looking for ___ sales representatives with at least five years in the field.', ['experience', 'experienced', 'experiencing', 'experiential'], 'B', 'Nhân viên <b>có kinh nghiệm</b> → <b>experienced</b> (cụm cố định: <i>experienced staff</i>).'),
    M2('The results of the customer survey were very ___.', ['disappoint', 'disappointed', 'disappointing', 'disappointment'], 'C', GAY('Kết quả khảo sát', 'disappointing')),
    M2('The manager was ___ with the team\'s performance this quarter.', ['satisfy', 'satisfying', 'satisfied', 'satisfaction'], 'C', CAM('Người quản lý', 'satisfied') + ' (be satisfied with)'),
    M2('The new tax regulations are quite ___ for small business owners.', ['confuse', 'confused', 'confusing', 'confusion'], 'C', GAY('Quy định', 'confusing')),
    M2('Many customers felt ___ by the complicated return policy.', ['confuse', 'confused', 'confusing', 'confusedly'], 'B', CAM('Khách hàng', 'confused')),
    M2('Please read the ___ guidelines carefully before submitting your application.', ['revise', 'revised', 'revising', 'revision'], 'B', DUOC('Hướng dẫn', 'revised') + ' (đã sửa đổi)'),
    M2('Due to ___ demand, the product is temporarily out of stock.', ['grow', 'grown', 'growing', 'growth'], 'C', TU('Nhu cầu', 'growing')),
    M2('All ___ items must be returned within 30 days.', ['damage', 'damaged', 'damaging', 'damages'], 'B', DUOC('Hàng hóa', 'damaged')),
    M2('The ___ tickets will be sold at the door on the day of the concert.', ['remain', 'remained', 'remaining', 'remainder'], 'C', '<i>remain</i> là nội động từ → <b>remaining</b> (còn lại).'),
    M2('Our ___ customers will receive an e-mail about the policy change.', ['exist', 'existed', 'existing', 'existence'], 'C', '<i>exist</i> là nội động từ → <b>existing</b> customers (khách hàng hiện có).'),
    M2('The keynote speech was ___ and full of practical advice.', ['inspire', 'inspired', 'inspiring', 'inspiration'], 'C', GAY('Bài phát biểu', 'inspiring')),
    M2('Employees who feel ___ are more likely to stay with the company.', ['motivate', 'motivated', 'motivating', 'motivation'], 'B', CAM('Nhân viên', 'motivated') + ' (có động lực)'),
    M2('The trainees were ___ by the amount of information in the first week.', ['overwhelm', 'overwhelmed', 'overwhelming', 'overwhelmingly'], 'B', CAM('Học viên', 'overwhelmed') + ' (choáng ngợp); phía sau còn có <i>by</i>.'),
    M2('Working in customer service can be both challenging and ___.', ['reward', 'rewarded', 'rewarding', 'rewards'], 'C', 'Công việc <b>mang lại</b> giá trị → <b>rewarding</b>; <i>and</i> nối với tính từ <i>challenging</i>.'),
    M2('Please complete the ___ form and return it to the front desk.', ['enclose', 'enclosed', 'enclosing', 'enclosure'], 'B', DUOC('Mẫu đơn', 'enclosed') + ' (gửi kèm)'),
    M2('The board approved the ___ budget for next year.', ['propose', 'proposed', 'proposing', 'proposal'], 'B', DUOC('Ngân sách', 'proposed') + ' (được đề xuất)'),
    M2('The company has a ___ record of on-time deliveries.', ['prove', 'proven', 'proving', 'proof'], 'B', 'Thành tích <b>đã được</b> chứng minh → V3 <b>proven</b>.'),
    M2('We are ___ to announce the opening of our new branch in Da Nang.', ['please', 'pleased', 'pleasing', 'pleasure'], 'B', 'Cấu trúc <b>be pleased to + V</b>: người <b>cảm thấy</b> vui → <b>pleased</b>.'),
    M2('The test results were ___, so the product launch was delayed.', ['worry', 'worried', 'worrying', 'worriedly'], 'C', GAY('Kết quả', 'worrying') + ' (đáng lo)'),
    M2('The ___ staff member will contact you within two business days.', ['assign', 'assigned', 'assigning', 'assignment'], 'B', DUOC('Nhân viên', 'assigned') + ' (được phân công)'),
    M2('The ___ edition of the manual includes a section on safety.', ['update', 'updated', 'updating', 'updates'], 'B', DUOC('Phiên bản', 'updated')),
    M2('Due to ___ space, only 30 participants can register for the workshop.', ['limit', 'limited', 'limiting', 'limitation'], 'B', 'Chỗ ngồi <b>bị</b> giới hạn → <b>limited</b> (cụm hay gặp: <i>limited space / seating / time</i>).'),
    M2('The ___ price includes breakfast and airport transfer.', ['quote', 'quoted', 'quoting', 'quotation'], 'B', DUOC('Giá', 'quoted') + ' (được báo giá)'),
    M2('Ms. Park is an ___ speaker who has given talks around the world.', ['accomplish', 'accomplished', 'accomplishing', 'accomplishment'], 'B', 'Diễn giả <b>tài năng, thành đạt</b> → <b>accomplished</b> (từ thường dùng dạng -ed).'),
    M2('The audience was ___ when the famous chef appeared on stage.', ['excite', 'excited', 'exciting', 'excitement'], 'B', CAM('Khán giả', 'excited')),
    M2('The ___ news about the merger surprised many investors.', ['shock', 'shocked', 'shocking', 'shockingly'], 'C', GAY('Tin tức', 'shocking')),
    M2('Visitors are asked not to make ___ noises in the library.', ['distract', 'distracted', 'distracting', 'distraction'], 'C', 'Tiếng ồn <b>gây</b> xao nhãng → <b>distracting</b>.'),
    M2('The ___ sales figures show that the campaign was a success.', ['encourage', 'encouraged', 'encouraging', 'encouragement'], 'C', 'Số liệu <b>gây ra</b> sự khích lệ → <b>encouraging</b>.'),
    M2('Please submit the ___ documents by Friday.', ['require', 'required', 'requiring', 'requirement'], 'B', DUOC('Giấy tờ', 'required') + ' (bắt buộc)'),
    M2('The ___ manager will be announced at the end of the month.', ['newly appoint', 'newly appointed', 'newly appointing', 'new appointment'], 'B', 'Quản lý <b>được</b> bổ nhiệm → <b>newly appointed</b> (trạng từ <i>newly</i> + V3).'),
    M2('Only ___ personnel are allowed to enter the laboratory.', ['authorize', 'authorized', 'authorizing', 'authorization'], 'B', 'Nhân sự <b>được</b> cấp phép → <b>authorized</b>.'),
    M2('Customers who are not ___ with their purchase may return it for a full refund.', ['satisfy', 'satisfying', 'satisfied', 'satisfaction'], 'C', CAM('Khách hàng', 'satisfied') + ' (be satisfied with)'),
    M2('The training program was ___, and many employees left early.', ['bore', 'bored', 'boring', 'boredom'], 'C', GAY('Chương trình', 'boring')),
    M2('The ___ employees received a bonus at the end of the year.', ['dedicate', 'dedicated', 'dedicating', 'dedication'], 'B', 'Nhân viên <b>tận tâm</b> → <b>dedicated</b> (từ thường dùng dạng -ed).'),
    M2('Please be careful with the ___ glass on the floor.', ['break', 'broke', 'broken', 'breaking'], 'C', DUOC('Kính', 'broken')),
    M2('The company hired a ___ consultant to review its marketing strategy.', ['lead', 'led', 'leading', 'leads'], 'C', '<b>leading</b> = hàng đầu (dẫn đầu ngành), dạng -ing đứng trước danh từ.'),
    M2('She found the new accounting software ___ to use.', ['confuse', 'confused', 'confusing', 'confusion'], 'C', 'Cấu trúc <i>find + something + adj</i>: phần mềm <b>gây</b> khó hiểu → <b>confusing</b>.'),
    M2('The guests were ___ by the quality of the service.', ['impress', 'impressed', 'impressing', 'impressive'], 'B', CAM('Khách', 'impressed') + ' (ấn tượng); phía sau còn có <i>by</i>.'),
    M2('The service at the hotel was ___; the staff ignored our requests.', ['disappoint', 'disappointed', 'disappointing', 'disappointment'], 'C', GAY('Dịch vụ', 'disappointing')),
    M2('All ___ employees must attend the orientation on Monday.', ['newly hire', 'newly hired', 'newly hiring', 'new hiring'], 'B', 'Nhân viên <b>được</b> tuyển → <b>newly hired</b>.'),
    M2('The ___ data will be stored on a secure server.', ['collect', 'collected', 'collecting', 'collection'], 'B', DUOC('Dữ liệu', 'collected')),
    M2('The manager gave a ___ explanation of the new policy.', ['detail', 'detailed', 'detailing', 'details'], 'B', 'Lời giải thích <b>chi tiết</b> → <b>detailed</b> (cụm cố định).'),
    M2('Our team is ___ about the launch of the new product.', ['excite', 'exciting', 'excited', 'excitement'], 'C', CAM('Đội', 'excited') + ' (be excited about)'),
    M2('Several ___ issues need to be resolved before the merger.', ['outstand', 'outstanding', 'outstood', 'outstands'], 'B', '<b>outstanding</b> issues = vấn đề còn tồn đọng, chưa giải quyết (dạng -ing).'),
    M2('The ___ employees were moved to a temporary office during the renovation.', ['affect', 'affected', 'affecting', 'affection'], 'B', DUOC('Nhân viên', 'affected') + ' (bị ảnh hưởng)'),
    M2('Investors were ___ by the sudden drop in the company\'s share price.', ['alarm', 'alarmed', 'alarming', 'alarmingly'], 'B', CAM('Nhà đầu tư', 'alarmed') + ' (lo sợ)'),
    M2('The sudden drop in sales is ___ to the board of directors.', ['alarm', 'alarmed', 'alarming', 'alarmingly'], 'C', GAY('Việc doanh số giảm', 'alarming') + ' (đáng báo động)'),
    M2('The ___ items were found in the storage room.', ['miss', 'missed', 'missing', 'misses'], 'C', '<b>missing</b> = bị thất lạc. Đây là trường hợp đặc biệt: nghĩa “mất tích, thất lạc” luôn dùng dạng -ing.'),
    M2('We received several ___ complaints about the noise.', ['repeat', 'repeated', 'repeating', 'repetition'], 'B', 'Khiếu nại <b>được</b> lặp lại nhiều lần → <b>repeated</b>.'),
    M2('Ms. Ahn was ___ to learn that she had won the award.', ['thrill', 'thrilled', 'thrilling', 'thrills'], 'B', CAM('Cô Ahn', 'thrilled') + ' (vui sướng)'),
    M2('The ___ results will be published next week.', ['finalize', 'finalized', 'finalizing', 'finalization'], 'B', DUOC('Kết quả', 'finalized') + ' (được chốt)'),
    M2('The negotiations were long and ___.', ['exhaust', 'exhausted', 'exhausting', 'exhaustion'], 'C', GAY('Cuộc đàm phán', 'exhausting') + ' (gây mệt mỏi)'),
    M2('After the long flight, the passengers felt ___.', ['exhaust', 'exhausted', 'exhausting', 'exhaustion'], 'B', CAM('Hành khách', 'exhausted') + ' (kiệt sức)'),
    M2('The renovation of the lobby is ___ to finish by May.', ['expect', 'expected', 'expecting', 'expectation'], 'B', 'Cấu trúc <b>be expected to + V</b> (được dự kiến) → <b>expected</b>.'),
    M2('The ___ employee of the month will receive a gift card.', ['select', 'selected', 'selecting', 'selection'], 'B', DUOC('Nhân viên', 'selected') + ' (được chọn)'),
    M2('Many people find public speaking ___.', ['frighten', 'frightened', 'frightening', 'fright'], 'C', 'Cấu trúc <i>find + something + adj</i>: việc nói trước đám đông <b>gây</b> sợ hãi → <b>frightening</b>.'),
    M2('The children were ___ when the magician performed his tricks.', ['amaze', 'amazed', 'amazing', 'amazement'], 'B', CAM('Bọn trẻ', 'amazed') + ' (kinh ngạc)')
  ];

  // Thêm vào ngân hàng câu của Mốc 1 / Mốc 2 để phần "Luyện tập" có nhiều câu hơn
  DE1.concat(DE2).forEach(function (q) {
    for (var i = 0; i < G.LESSONS.length; i++) if (G.LESSONS[i].id === q.lesson) G.LESSONS[i].questions.push(q);
  });

  // Hướng dẫn cách làm cả đề: hiện ở trang "Lời giải" của từng đề
  var GUIDE1 =
    '<p>Đề này kiểm tra <b>Mốc 1</b>: nhận ra nội / ngoại động từ và giới từ đi kèm. Mỗi câu làm theo thứ tự:</p>' +
    '<ol class="steps">' +
    '<li><b>Từ có nằm trong nhóm nội động từ không?</b> (happen, occur, take place, arise, rise, fall, exist, remain, arrive, depart, appear, emerge, expire, last…) Có → <b>không bao giờ bị động</b>, gạch hết đáp án dạng <i>be + V3</i>.</li>' +
    '<li><b>Ngoại động từ</b> → nhìn <b>phía sau chỗ trống</b>: có danh từ / tân ngữ → <b>chủ động</b>; không có (giới từ, trạng từ, thời gian, hết câu) → <b>bị động</b>.</li>' +
    '<li><b>Bẫy giới từ:</b> nội động từ phải có giới từ mới nối được với danh từ (reply <u>to</u>, respond <u>to</u>, participate <u>in</u>, comply <u>with</u>, rely <u>on</u>, arrive <u>at</u>). Ngoại động từ thì tân ngữ đứng <b>ngay sau</b>, không chen giới từ (discuss, attend, reach, contact, enter, mention, answer).</li>' +
    '<li><b>Cặp dễ nhầm:</b> rise (nội) / raise (ngoại) · lie (nội) / lay (ngoại) · arrive (nội) / reach (ngoại) · take place (nội) / hold → <i>be held</i> (ngoại).</li>' +
    '<li><b>Soát dạng</b> theo từ đứng trước: sau <i>will / can / must / to</i> → V nguyên; có thời gian quá khứ → V-ed.</li>' +
    '</ol>';
  var GUIDE2 =
    '<p>Đề này kiểm tra <b>Mốc 2</b>: động từ đứng làm tính từ thì chọn V-ing hay V3. Mỗi câu làm theo thứ tự:</p>' +
    '<ol class="steps">' +
    '<li><b>Xác định vị trí:</b> trước danh từ, hoặc sau <i>be / feel / seem / find + O</i> → cần <b>tính từ</b>. Gạch các đáp án là V nguyên, danh từ (-tion, -ment) hoặc trạng từ (-ly).</li>' +
    '<li><b>Nội động từ</b> (exist, remain, rise, emerge, last…) → luôn <b>V-ing</b>: existing, remaining, rising, emerging.</li>' +
    '<li><b>Ngoại động từ</b> → danh từ <b>tự làm</b> → V-ing; <b>bị / được làm</b> → V3 (the <b>attached</b> file, the <b>selected</b> candidate).</li>' +
    '<li><b>Từ cảm xúc</b> (excite, tire, alarm, exhaust, confuse, thrill…): thứ <b>gây ra</b> cảm giác → <b>-ing</b>; <b>người cảm thấy</b> → <b>-ed</b>.</li>' +
    '<li><b>Cụm cố định nên thuộc:</b> qualified / experienced candidate, detailed explanation, limited time, missing items, outstanding issues, be expected to.</li>' +
    '</ol>';

  // Đặt 2 đề luyện lên đầu mục "Làm nguyên đề"
  G.SETS = [
    { id: 'm1', icon: '🌱', title: 'Đề luyện Mốc 1: Nội / Ngoại động từ', short: 'Dạng câu TOEIC Part 5', questions: DE1, guide: GUIDE1 },
    { id: 'm2', icon: '🌿', title: 'Đề luyện Mốc 2: V-ing hay V3', short: 'Dạng câu TOEIC Part 5', questions: DE2, guide: GUIDE2 }
  ].concat(G.SETS || []);
})();
