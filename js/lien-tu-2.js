/* Mốc 7: Liên từ (2) — liên từ, giới từ và trạng từ nối.
   Lý thuyết đã đối chiếu và sửa lại từ bảng "Buổi 10: Liên từ"; bài tập lấy từ ảnh user gửi 10/12/2026,
   đáp án và giải thích do Claude soạn. */
(function () {
  'use strict';
  var G = window.GRAMMAR;
  var L = 'ABCD';
  var ID = 10; // id nội bộ; trên lộ trình hiện là "Mốc 7"

  var LESSON = {
    id: ID,
    icon: '🔗',
    title: 'Liên từ (2): Liên từ, giới từ hay trạng từ nối?',
    short: 'because hay because of, although hay despite, so hay but',
    date: '',
    sections: [
      {
        title: 'Ba nhóm từ nối: nhìn phía sau để chọn nhóm',
        html:
          '<p>Các từ dùng để nối ý chia làm 3 nhóm. Mỗi nhóm đi với một kiểu phía sau khác nhau, nên <b>nhìn phía sau chỗ trống</b> là loại được ngay các đáp án sai nhóm.</p>' +
          '<table><tr><th>Nhóm</th><th>Phía sau là</th><th>Ví dụ</th></tr>' +
          '<tr><td><b>Giới từ</b></td><td>Cụm danh từ hoặc V-ing (không có V chính)</td><td><b>Despite</b> the rain, …<br><b>Because of</b> his efforts, …</td></tr>' +
          '<tr><td><b>Liên từ</b></td><td>Mệnh đề: S + V chính</td><td><b>Although</b> it rained, …<br><b>Because</b> he worked hard, …</td></tr>' +
          '<tr><td><b>Trạng từ nối</b></td><td>Đứng đầu câu mới (sau dấu chấm hoặc chấm phẩy), theo sau là dấu phẩy</td><td>It rained. <b>However,</b> we went out.</td></tr></table>' +
          '<p class="tip">💡 Phân biệt mệnh đề và cụm danh từ: xem lại Mốc 6. Mệnh đề có V chính, cụm danh từ thì không.</p>'
      },
      {
        title: 'Giới từ + cụm danh từ / V-ing',
        html:
          '<table><tr><th>Nghĩa</th><th>Giới từ</th><th>Ví dụ</th></tr>' +
          '<tr><td>Vì, do</td><td>because of, due to, owing to, on account of, thanks to (nhờ)</td><td>The flight was delayed <b>due to</b> the storm.</td></tr>' +
          '<tr><td>Mặc dù</td><td>despite, in spite of, notwithstanding</td><td><b>Despite</b> the high price, it sold well.</td></tr>' +
          '<tr><td>Trước / sau</td><td>prior to, before / after, following</td><td><b>Prior to</b> the meeting, please read the report.</td></tr>' +
          '<tr><td>Trong suốt</td><td>during, throughout</td><td>No phones <b>during</b> the seminar.</td></tr>' +
          '<tr><td>Liên quan đến</td><td>regarding, concerning, related to, as for</td><td>I have a question <b>regarding</b> the invoice.</td></tr>' +
          '<tr><td>Dựa trên, theo</td><td>based on, according to</td><td><b>According to</b> the report, sales rose.</td></tr>' +
          '<tr><td>Không có / nếu không có</td><td>without / but for</td><td><b>But for</b> your help, we would have failed.</td></tr>' +
          '<tr><td>Ngoài ra, thêm vào</td><td>in addition to, besides, as well as</td><td><b>In addition to</b> salary, we offer bonuses.</td></tr>' +
          '<tr><td>Bất kể</td><td>regardless of</td><td>Anyone can apply <b>regardless of</b> age.</td></tr>' +
          '<tr><td>Trong trường hợp</td><td>in case of, in the event of</td><td><b>In case of</b> fire, use the stairs.</td></tr>' +
          '<tr><td>Cho đến khi / trước thời điểm</td><td>until / by</td><td>Closed <b>until</b> further notice.</td></tr></table>' +
          '<p class="tip">💡 Giới từ đi được với <b>V-ing</b>: <i>Before <b>leaving</b>, …</i>, <i>In addition to <b>offering</b> discounts, …</i>. Muốn dùng giới từ với một mệnh đề thì thêm <b>the fact that</b>: <i>despite the fact that it rained</i>.</p>' +
          '<p class="tip">⚠️ Không có <i>despite of</i>. Chỉ có <b>despite</b> hoặc <b>in spite of</b>.</p>'
      },
      {
        title: 'Liên từ + mệnh đề (S + V)',
        html:
          '<table><tr><th>Nghĩa</th><th>Liên từ</th><th>Ví dụ</th></tr>' +
          '<tr><td>Vì</td><td>because, since, as, now that (vì giờ đây)</td><td><b>Since</b> the printer is broken, use the one upstairs.</td></tr>' +
          '<tr><td>Mặc dù</td><td>although, though, even though</td><td><b>Although</b> she is young, she has much experience.</td></tr>' +
          '<tr><td>Trong khi (trái ngược)</td><td>while, whereas</td><td>He likes tea, <b>whereas</b> his wife likes coffee.</td></tr>' +
          '<tr><td>Thời gian</td><td>when, while, before, after, until, since (kể từ khi), as soon as (ngay khi), once (một khi)</td><td><b>Once</b> the form is approved, we will contact you.</td></tr>' +
          '<tr><td>Điều kiện</td><td>if, unless (trừ khi), as long as, provided (that), providing (that), only if, even if (ngay cả khi)</td><td>We cannot ship <b>unless</b> we receive payment.</td></tr>' +
          '<tr><td>Phòng khi</td><td>in case, in the event that</td><td>Take an umbrella <b>in case</b> it rains.</td></tr>' +
          '<tr><td>Khác</td><td>as if / as though (như thể), except that (ngoại trừ việc), whether (liệu… hay không), so that (để mà)</td><td>I am not sure <b>whether</b> he will come.</td></tr></table>' +
          '<p class="tip">💡 <b>since</b> có 2 nghĩa: “vì” (liên từ) và “kể từ khi” (liên từ hoặc giới từ: <i>since 2020</i>). <b>while</b> cũng có 2 nghĩa: “trong khi” (thời gian) và “trong khi đó” (trái ngược).</p>' +
          '<p class="tip">⚠️ Sau liên từ thời gian và điều kiện (when, once, as soon as, before, after, until, if, unless…), dùng <b>hiện tại</b> cho việc ở tương lai, không dùng <i>will</i>: <i>When Ms. Lee <b>visits</b> Beijing next week, she will stay at the Ramada.</i></p>'
      },
      {
        title: 'Liên từ đứng giữa hai mệnh đề: and, but, or, so, for, yet',
        html:
          '<p>Các từ này nối <b>hai mệnh đề đầy đủ</b>, thường đứng sau dấu phẩy. Chọn theo <b>quan hệ ý nghĩa</b> giữa hai vế:</p>' +
          '<table><tr><th>Từ</th><th>Quan hệ</th><th>Ví dụ</th></tr>' +
          '<tr><td><b>and</b></td><td>Thêm ý, cùng chiều</td><td>He has worked here for ten years, <b>and</b> now he is retiring.</td></tr>' +
          '<tr><td><b>but</b>, <b>yet</b></td><td>Trái ngược</td><td>The supplier promised to deliver on time, <b>yet</b> the order was late.</td></tr>' +
          '<tr><td><b>or</b></td><td>Lựa chọn; hoặc “nếu không thì”</td><td>Sign the contract today, <b>or</b> it cannot be processed.</td></tr>' +
          '<tr><td><b>so</b></td><td>Vế sau là <b>kết quả</b></td><td>The system is easy to use, <b>so</b> customers rarely ask for help.</td></tr>' +
          '<tr><td><b>for</b></td><td>Vế sau là <b>lý do</b> (trang trọng)</td><td>We stayed inside, <b>for</b> it was raining.</td></tr></table>' +
          '<div class="box sun"><h4>Bẫy hay gặp nhất: so hay because?</h4>' +
          '<p>Hỏi: vế sau là <b>kết quả</b> hay <b>nguyên nhân</b> của vế trước?</p>' +
          '<p class="ex">The presentation was impressive, <b>so</b> the audience gave a standing ovation. <span class="vi">(vế sau là kết quả)</span><br>' +
          'The meeting was postponed <b>because</b> the manager was absent. <span class="vi">(vế sau là nguyên nhân)</span></p></div>' +
          '<p class="tip">💡 <b>or</b> sau một lời yêu cầu nghĩa là “nếu không thì”: <i>You must complete the form, <b>or</b> your application will be rejected.</i></p>' +
          '<p class="tip">💡 <i>for</i> (vì) chỉ đứng giữa câu, sau dấu phẩy, không đứng đầu câu. Đứng đầu câu với nghĩa “vì” thì dùng <i>Because / Since / As</i>.</p>'
      },
      {
        title: 'Trạng từ nối: However, Therefore, Moreover…',
        html:
          '<table><tr><th>Nghĩa</th><th>Trạng từ nối</th></tr>' +
          '<tr><td>Tuy nhiên</td><td>however, nevertheless, nonetheless</td></tr>' +
          '<tr><td>Vì vậy</td><td>therefore, thus, hence, consequently, as a result</td></tr>' +
          '<tr><td>Hơn nữa</td><td>moreover, furthermore, besides, in addition</td></tr>' +
          '<tr><td>Nếu không thì</td><td>otherwise</td></tr>' +
          '<tr><td>Trong khi đó</td><td>meanwhile</td></tr></table>' +
          '<p><b>Cách dùng:</b> trạng từ nối <b>không</b> nối hai mệnh đề bằng dấu phẩy được. Nó đứng đầu câu mới, hoặc sau dấu chấm phẩy, và có dấu phẩy theo sau.</p>' +
          '<p class="wrong">❌ Sales fell, however we made a profit.</p>' +
          '<p class="right">✅ Sales fell. <b>However,</b> we made a profit.<br>✅ Sales fell; <b>however,</b> we made a profit.<br>✅ Sales fell, <b>but</b> we made a profit.</p>' +
          '<p class="tip">💡 Trong đề, nếu chỗ trống đứng giữa hai mệnh đề chỉ có dấu phẩy ngăn cách thì loại ngay However / Therefore / Moreover và chọn liên từ (but, so, and…).</p>'
      },
      {
        title: 'Các cặp dễ nhầm',
        html:
          '<table><tr><th>Nghĩa</th><th>+ mệnh đề (liên từ)</th><th>+ cụm danh từ / V-ing (giới từ)</th></tr>' +
          '<tr><td>Vì</td><td>because, since, as</td><td>because of, due to, owing to</td></tr>' +
          '<tr><td>Mặc dù</td><td>although, though, even though</td><td>despite, in spite of</td></tr>' +
          '<tr><td>Trong khi / trong suốt</td><td>while</td><td>during</td></tr>' +
          '<tr><td>Trong trường hợp</td><td>in case, in the event that</td><td>in case of, in the event of</td></tr>' +
          '<tr><td>Theo / dựa vào</td><td>(as …)</td><td>according to, based on</td></tr>' +
          '<tr><td>Trước / sau / cho đến khi</td><td colspan="2">before, after, until, since: dùng được cả hai</td></tr></table>' +
          '<table><tr><th>Cặp</th><th>Khác nhau</th></tr>' +
          '<tr><td>if / unless</td><td><i>unless</i> = <i>if … not</i>: We cannot ship <b>unless</b> you pay = … <b>if</b> you do <b>not</b> pay.</td></tr>' +
          '<tr><td>although / even if</td><td><i>although</i>: chuyện có thật (mặc dù). <i>even if</i>: giả định (ngay cả khi).</td></tr>' +
          '<tr><td>until / by</td><td><i>until</i>: kéo dài tới mốc đó. <i>by</i>: hạn chót, trước hoặc đúng mốc đó.</td></tr>' +
          '<tr><td>beside / besides</td><td><i>beside</i>: bên cạnh. <i>besides</i>: ngoài ra, hơn nữa.</td></tr>' +
          '<tr><td>as well as / and</td><td><i>as well as</i> đi với danh từ / V-ing, không nối hai mệnh đề.</td></tr></table>'
      },
      {
        title: 'Cách làm bài 3 bước',
        html:
          '<ol class="steps">' +
          '<li><b>Nhìn phía sau chỗ trống</b> (tới dấu phẩy hoặc hết câu): mệnh đề có V chính → <b>liên từ</b>; cụm danh từ / V-ing → <b>giới từ</b>.</li>' +
          '<li><b>Nhìn dấu câu</b>: chỗ trống đứng giữa hai mệnh đề, ngay sau dấu phẩy → and / but / or / so / yet; đứng đầu câu mới và có dấu phẩy theo sau → trạng từ nối.</li>' +
          '<li><b>Dịch nghĩa</b> để chọn trong nhóm còn lại: vì, mặc dù, kết quả, điều kiện, thời gian…</li></ol>' +
          '<p class="ex">___ the recent high interest rates, many people still apply for loans.<br>' +
          '→ Phía sau là cụm danh từ → giới từ (Despite / Because of…)<br>→ Nghĩa “mặc dù lãi suất cao, vẫn nhiều người vay” → <b>Despite</b></p>' +
          '<p class="tip">✍️ Luyện thêm: <b>Làm nguyên đề → Bài tập Liên từ</b> (47 câu, có lời giải từng câu).</p>'
      }
    ],
    questions: []
  };

  /* ---------- Bài tập Liên từ: 47 câu theo đúng thứ tự trong đề ---------- */
  var SETQ = [];
  function Q(part, n, q, opts, ans, why, also) {
    var item = {
      src: part + ' · câu ' + n, set: 'lientu', n: SETQ.length + 1, lesson: ID,
      q: q, opts: opts, a: opts[L.indexOf(ans)],
      also: (also || '').split('').filter(Boolean).map(function (c) { return opts[L.indexOf(c)]; }),
      why: why, fixed: true
    };
    SETQ.push(item);
    return item;
  }
  var P1 = 'Phần 1', P2 = 'Check-up', P3 = 'Phần 3', P4 = 'Chọn đáp án';
  var GT = ' → sau chỗ trống là cụm danh từ, không có V chính → cần <b>giới từ</b>.';
  var LT = ' → sau chỗ trống là mệnh đề có V chính → cần <b>liên từ</b>.';

  Q(P1, 1, '___ Mr. Sanchez was transferred to headquarters in New York, his wife decided to move, too.', ['Whether', 'For', 'Since', 'Which'], 'C', '<i>Mr. Sanchez was transferred…</i>' + LT + ' Vế này là lý do (vì ông ấy được chuyển công tác) → <b>Since</b> (= because). <i>For</i> nghĩa “vì” không đứng đầu câu.');
  Q(P1, 2, '___ the adverse weather conditions, the outdoor concert will begin on time.', ['Prior to', 'Although', 'Because', 'In spite of'], 'D', '<i>the adverse weather conditions</i>' + GT + ' Nghĩa “mặc dù thời tiết xấu, vẫn bắt đầu đúng giờ” → <b>In spite of</b>.');
  Q(P1, 3, '___ the construction work on Benson Highway has finished, there will be much less traffic.', ['Now that', 'Regarding', 'Usually', 'Due to'], 'A', '<i>the construction work … has finished</i>' + LT + ' <b>Now that</b> = vì giờ đây. <i>Regarding, Due to</i> là giới từ; <i>Usually</i> là trạng từ.');
  Q(P1, 4, 'The downtown shopping mall will be closed ___ further notice due to the renovation project.', ['next to', 'in case', 'until', 'except'], 'C', 'Cụm cố định <b>until further notice</b> = cho đến khi có thông báo mới.');
  Q(P1, 5, '___ the factory is short of staff right now, the Human Resources Department will hire extra workers soon.', ['Although', 'Yet', 'Meanwhile', 'But'], 'A', '<i>the factory is short of staff</i>' + LT + ' Đứng <b>đầu câu</b> chỉ có liên từ phụ thuộc như <b>Although</b>. <i>Yet, But</i> nối hai mệnh đề ở giữa câu; <i>Meanwhile</i> là trạng từ nối.');
  Q(P1, 6, 'When Ms. Samantha ___ Beijing for a workshop next week, she will stay at the Ramada Hotel.', ['visits', 'to visit', 'was visiting', 'visiting'], 'A', 'Sau <i>When</i> (liên từ thời gian) nói về tương lai thì dùng <b>hiện tại đơn</b>, không dùng <i>will</i> → <b>visits</b>.');
  Q(P1, 7, '___ a news article in the Newark Time, the domestic economy will pick up in the coming quarter.', ['Based on', 'According to', 'Even though', 'Nevertheless'], 'B', '<i>a news article…</i>' + GT + ' Nghĩa “theo một bài báo” → <b>According to</b>. <i>Based on</i> (dựa trên) không dùng để dẫn nguồn tin như vậy.');

  Q(P2, 1, '___ you want to see this report, please let me know.', ['If', 'Often'], 'A', 'Sau chỗ trống là mệnh đề <i>you want…</i> → cần liên từ → <b>If</b>. <i>Often</i> là trạng từ.');
  Q(P2, 2, '___ you develop products, it is important to conduct a market research.', ['When', 'At'], 'A', 'Sau chỗ trống là mệnh đề <i>you develop products</i> → liên từ <b>When</b>. <i>At</i> là giới từ.');
  Q(P2, 3, 'Mr. Terry couldn\'t attend the meeting ___ he was on a business trip.', ['because', 'due to'], 'A', '<i>he was on a business trip</i>' + LT + ' → <b>because</b>.');
  Q(P2, 4, '___ she is young, Ms. Rowell has much experience in the field.', ['Despite', 'Although'], 'B', '<i>she is young</i>' + LT + ' → <b>Although</b>.');
  Q(P2, 5, 'You should turn off your cellular phone ___ the seminar is in progress.', ['during', 'while'], 'B', '<i>the seminar is in progress</i>' + LT + ' → <b>while</b>.');
  Q(P2, 6, 'We have to accomplish our financial goals ___ this year.', ['for', 'while'], 'A', '<i>this year</i> là cụm danh từ → giới từ <b>for</b> (mục tiêu cho năm nay).');
  Q(P2, 7, '___ the recent increase in sales, the overall profits have declined.', ['Despite', 'Although'], 'A', '<i>the recent increase in sales</i>' + GT + ' → <b>Despite</b>.');
  Q(P2, 8, 'The network access will be suspended ___ the maintenance work.', ['due to', 'because'], 'A', '<i>the maintenance work</i>' + GT + ' → <b>due to</b>.');
  Q(P2, 9, 'Mr. Perez gave a speech ___ the welcome reception.', ['while', 'during'], 'B', '<i>the welcome reception</i>' + GT + ' → <b>during</b>.');
  Q(P2, 10, 'Mr. Raymond succeeded in his business ___ his diligent efforts.', ['because of', 'if'], 'A', '<i>his diligent efforts</i>' + GT + ' → <b>because of</b>.');

  Q(P3, 1, '___ the recent high interest rates, there are many people to apply for a loan.', ['Despite', 'Unless', 'Although', 'While'], 'A', '<i>the recent high interest rates</i>' + GT + ' Nghĩa “mặc dù lãi suất cao” → <b>Despite</b>.');
  Q(P3, 2, 'Refunds will be given only ___ the period of 30 days from the purchase.', ['because', 'although', 'for', 'while'], 'C', '<i>the period of 30 days</i> là cụm danh từ → cần giới từ. Chỉ <b>for</b> là giới từ (trong khoảng thời gian).');
  Q(P3, 3, 'The City Museum will be open ___ the scheduled renovation.', ['once', 'because', 'while', 'after'], 'D', '<i>the scheduled renovation</i>' + GT + ' <b>after</b> dùng được với cụm danh từ (mở cửa sau đợt tu sửa).');
  Q(P3, 4, 'The commuter train service has been suspended ___ a technical problem.', ['because', 'while', 'unless', 'because of'], 'D', '<i>a technical problem</i>' + GT + ' → <b>because of</b>.');
  Q(P3, 5, 'The new office can accommodate 1,000 people ___ the advertisement.', ['according to', 'because', 'while', 'before'], 'A', '<i>the advertisement</i>' + GT + ' Nghĩa “theo quảng cáo” → <b>according to</b>.');

  Q(P4, 1, 'The CEO postponed the meeting ___ the manager was absent.', ['because', 'but', 'although', 'unless'], 'A', 'Vế sau (người quản lý vắng mặt) là <b>nguyên nhân</b> của việc hoãn họp → <b>because</b>.');
  Q(P4, 2, 'The project will continue ___ we receive approval from the finance department.', ['if', 'because', 'although', 'since'], 'A', 'Vế sau là <b>điều kiện</b>: dự án tiếp tục nếu được duyệt → <b>if</b>.');
  Q(P4, 3, 'The new policy is effective immediately, ___ all employees must follow it.', ['or', 'so', 'for', 'but'], 'B', 'Vế sau là <b>kết quả</b> (chính sách có hiệu lực ngay → mọi người phải theo) → <b>so</b>.');
  Q(P4, 4, 'The shipment was delayed ___ the storm last weekend.', ['because of', 'although', 'but', 'unless'], 'A', '<i>the storm last weekend</i>' + GT + ' Nghĩa “vì” → <b>because of</b>.');
  Q(P4, 5, 'Mr. Tanaka speaks fluent English ___ he has never studied abroad.', ['so', 'although', 'because', 'unless'], 'B', 'Hai vế <b>trái ngược</b>: nói tiếng Anh giỏi dù chưa từng du học → <b>although</b>.');
  Q(P4, 6, 'You should contact customer service, ___ you can check the FAQ section online.', ['and', 'or', 'so', 'for'], 'B', 'Hai cách <b>để lựa chọn</b>: liên hệ CSKH <b>hoặc</b> xem mục FAQ → <b>or</b>.');
  Q(P4, 7, 'The presentation was impressive, ___ the audience gave a standing ovation.', ['because', 'so', 'although', 'unless'], 'B', 'Vế sau là <b>kết quả</b>: bài thuyết trình ấn tượng → khán giả đứng dậy vỗ tay → <b>so</b>.');
  Q(P4, 8, '___ the software is expensive, many companies still choose to purchase it.', ['Although', 'Because', 'Since', 'If'], 'A', 'Hai vế <b>trái ngược</b> (đắt nhưng vẫn mua; có chữ <i>still</i>) → <b>Although</b>.');
  Q(P4, 9, 'Please sign the contract today, ___ it cannot be processed.', ['and', 'so', 'or', 'because'], 'C', 'Sau một lời yêu cầu, <b>or</b> = “nếu không thì”: ký hôm nay, nếu không thì không xử lý được.');
  Q(P4, 10, 'The training will begin at 9:00 A.M. sharp, ___ all participants should arrive early.', ['but', 'so', 'for', 'although'], 'B', 'Vế sau là <b>kết quả</b>: bắt đầu đúng 9 giờ → mọi người nên đến sớm → <b>so</b>.');
  Q(P4, 11, 'The manager approved the budget, ___ the team can start the project.', ['so', 'but', 'for', 'although'], 'A', 'Vế sau là <b>kết quả</b>: ngân sách được duyệt → nhóm bắt đầu được dự án → <b>so</b>.');
  Q(P4, 12, '___ the factory is far from the city center, transportation is provided for workers.', ['Because', 'Although', 'Since', 'If'], 'A', 'Vế đầu là <b>lý do</b> (xa trung tâm → có xe đưa đón) → <b>Because</b>. <b>Since</b> (= vì) cũng đúng.', 'C');
  Q(P4, 13, 'The supplier promised to deliver on time, ___ the order was late again.', ['so', 'yet', 'or', 'and'], 'B', 'Hai vế <b>trái ngược</b>: hứa đúng hạn nhưng lại trễ → <b>yet</b> (= but).');
  Q(P4, 14, 'The new system is user-friendly, ___ customers rarely ask for help.', ['so', 'although', 'if', 'unless'], 'A', 'Vế sau là <b>kết quả</b>: hệ thống dễ dùng → khách ít hỏi → <b>so</b>.');
  Q(P4, 15, 'We cannot process your order ___ we receive full payment.', ['unless', 'because', 'although', 'and'], 'A', '<b>unless</b> = trừ khi (= if … not): không xử lý được đơn trừ khi nhận đủ tiền.');
  Q(P4, 16, 'Mr. Park has worked here for ten years, ___ he has decided to retire.', ['but', 'and', 'because', 'if'], 'B', 'Hai vế <b>nối tiếp</b>, không trái ngược: làm ở đây 10 năm <b>và</b> giờ quyết định nghỉ hưu → <b>and</b>.');
  Q(P4, 17, '___ the high demand, production has been increased this quarter.', ['Because of', 'Although', 'But', 'Unless'], 'A', '<i>the high demand</i>' + GT + ' Nghĩa “vì nhu cầu cao” → <b>Because of</b>.');
  Q(P4, 18, 'The manager was not available, ___ his assistant answered the call.', ['so', 'although', 'unless', 'because'], 'A', 'Vế sau là <b>kết quả</b>: quản lý vắng → trợ lý nghe máy → <b>so</b>.');
  Q(P4, 19, 'You must complete the form, ___ your application will be rejected.', ['and', 'so', 'or', 'but'], 'C', 'Sau một yêu cầu, <b>or</b> = “nếu không thì”: phải điền đơn, nếu không sẽ bị từ chối.');
  Q(P4, 20, '___ she is new to the company, she quickly adapted to the working environment.', ['Although', 'Because', 'If', 'Unless'], 'A', 'Hai vế <b>trái ngược</b>: mới vào nhưng thích nghi nhanh → <b>Although</b>.');
  Q(P4, 21, 'We will inform you by e-mail, ___ we can also call you if necessary.', ['but', 'so', 'or', 'and'], 'A', 'Vế sau đưa ra <b>một cách khác</b> ngoài e-mail (“nhưng cũng có thể gọi”) → <b>but</b>. <b>and</b> (thêm ý) cũng chấp nhận được.', 'D');
  Q(P4, 22, 'The employees stayed late, ___ the report could be finished on time.', ['so', 'because', 'although', 'unless'], 'A', 'Vế sau là <b>mục đích / kết quả</b> của việc ở lại muộn → <b>so</b> (= so that, để mà).');
  Q(P4, 23, 'He accepted the job offer, ___ the salary was lower than expected.', ['because', 'although', 'so', 'or'], 'B', 'Hai vế <b>trái ngược</b>: nhận việc dù lương thấp hơn mong đợi → <b>although</b>.');
  Q(P4, 24, 'The company decided to expand overseas, ___ the domestic market had reached saturation.', ['because', 'although', 'unless', 'so'], 'A', 'Vế sau là <b>nguyên nhân</b>: thị trường trong nước bão hòa → mở rộng ra nước ngoài → <b>because</b>.');
  Q(P4, 25, 'The conference was postponed ___ the speaker could not arrive on time.', ['so', 'because', 'but', 'although'], 'B', 'Vế sau là <b>nguyên nhân</b> của việc hoãn hội nghị → <b>because</b>.');

  /* ---------- Câu luyện thêm về trạng từ nối (tự soạn) ---------- */
  function fill(q, opts, ans, why) {
    return { q: q, opts: opts, a: opts[L.indexOf(ans)], also: [], why: why, lesson: ID, fixed: false };
  }
  var EXTRA_Q = [
    fill('Sales fell in March. ___, the company still made a profit.', ['However', 'Although', 'Despite', 'Because'], 'A', 'Đứng đầu câu mới, có dấu phẩy theo sau → <b>trạng từ nối</b>. Hai ý trái ngược → <b>However</b>.'),
    fill('The road is closed for repairs. ___, drivers must use Route 9.', ['Therefore', 'Because', 'So that', 'Due to'], 'A', 'Đứng đầu câu mới, có dấu phẩy theo sau → trạng từ nối. Câu sau là kết quả → <b>Therefore</b>.'),
    fill('The hotel is close to the airport. ___, it offers free parking.', ['Moreover', 'However', 'Otherwise', 'Despite'], 'A', 'Câu sau <b>thêm</b> một điểm tốt nữa → <b>Moreover</b> (hơn nữa).'),
    fill('Please save your work often. ___, you may lose your data.', ['Otherwise', 'Moreover', 'Therefore', 'Although'], 'A', 'Câu sau là hậu quả nếu không làm theo → <b>Otherwise</b> (nếu không thì).'),
    fill('Take an umbrella ___ it rains this afternoon.', ['in case', 'in case of', 'despite', 'during'], 'A', '<i>it rains</i> là mệnh đề → liên từ <b>in case</b> (phòng khi). <i>in case of</i> đi với danh từ.'),
    fill('___ fire, do not use the elevators.', ['In case of', 'In case', 'Unless', 'Although'], 'A', '<i>fire</i> là danh từ → giới từ <b>In case of</b>.'),
    fill('Please submit the report ___ Friday at the latest.', ['by', 'until', 'while', 'during'], 'A', '<i>at the latest</i> = hạn chót → <b>by</b> (trước hoặc đúng thứ Sáu). <i>until</i> chỉ việc kéo dài tới mốc đó.'),
    fill('The store will stay open ___ 10 p.m. during the holidays.', ['until', 'by', 'since', 'during'], 'A', 'Việc mở cửa <b>kéo dài</b> tới 10 giờ tối → <b>until</b>.'),
    fill('___ offering free delivery, the shop gives a 10% discount.', ['In addition to', 'Moreover', 'Although', 'Because'], 'A', 'Sau chỗ trống là V-ing <i>offering</i> → cần <b>giới từ</b>: <b>In addition to</b> (ngoài việc).'),
    fill('All staff can join the program ___ their position.', ['regardless of', 'although', 'unless', 'however'], 'A', '<i>their position</i> là cụm danh từ → giới từ <b>regardless of</b> (bất kể).')
  ];

  G.LESSONS.push(LESSON);
  SETQ.concat(EXTRA_Q).forEach(function (q) { LESSON.questions.push(q); });

  var GUIDE =
    '<p>47 câu chia làm 4 phần, đúng thứ tự trong đề. Mỗi câu làm theo 3 bước:</p>' +
    '<ol class="steps">' +
    '<li><b>Nhìn phía sau chỗ trống:</b> mệnh đề có V chính → liên từ (because, although, while, if…); cụm danh từ / V-ing → giới từ (because of, despite, during, according to…).</li>' +
    '<li><b>Nhìn vị trí:</b> chỗ trống đứng giữa hai mệnh đề sau dấu phẩy → and / but / or / so / yet. Đứng đầu câu → although / because / since / if… (không dùng but, yet, so).</li>' +
    '<li><b>Xét quan hệ ý nghĩa:</b> vế sau là kết quả → <b>so</b>; nguyên nhân → <b>because</b>; trái ngược → <b>although / but / yet</b>; điều kiện → <b>if / unless</b>; sau lời yêu cầu mà nghĩa “nếu không thì” → <b>or</b>.</li>' +
    '</ol>' +
    '<p class="tip">⚠️ Phần “Chọn đáp án” có câu 12 và câu 21 chấp nhận 2 đáp án; xem giải thích ở từng câu.</p>';

  var at = G.SETS.length;
  for (var i = 0; i < G.SETS.length; i++) if (G.SETS[i].id === 'phanloai') at = i + 1;
  G.SETS.splice(at, 0, { id: 'lientu', icon: '🔗', title: 'Bài tập Liên từ', short: 'Đúng thứ tự như đề gốc', questions: SETQ, guide: GUIDE });
})();
