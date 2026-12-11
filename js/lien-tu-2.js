/* Mốc 7: Liên từ (2) — liên từ, giới từ và trạng từ nối.
   Lý thuyết đã đối chiếu và sửa lại từ bảng "Buổi 10: Liên từ"; bài tập lấy từ ảnh user gửi 10/12/2026,
   đáp án và giải thích do Claude soạn. Mục "Phía sau là cụm danh từ hay mệnh đề?" và đề Nhận biết (44 câu)
   do Claude soạn thêm 11/12/2026. */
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
          '<p class="tip">💡 Cách nhận ra phía sau là mệnh đề hay cụm danh từ: xem ngay mục tiếp theo.</p>'
      },
      {
        title: 'Phía sau là cụm danh từ hay mệnh đề?',
        html:
          '<p>Đây là bước quyết định của cả bài: nhận đúng phía sau chỗ trống là <b>mệnh đề</b> hay <b>cụm danh từ / V-ing</b> thì loại được ngay các đáp án sai nhóm.</p>' +
          '<div class="duo">' +
          '<div class="box sky"><h4>Mệnh đề</h4><p>Là một câu đơn nằm bên trong câu lớn: có <b>chủ ngữ + V chính</b> (động từ chia thì).</p>' +
          '<p class="formula">S + V chính (+ …)</p>' +
          '<p class="ex">because <b>the store closed</b> early<br>although <b>prices have risen</b><br>when <b>the order is shipped</b></p></div>' +
          '<div class="box mint"><h4>Cụm danh từ / cụm V-ing</h4><p><b>Không có V chính</b>. Cả cụm chỉ đóng vai <b>1 danh từ</b>.</p>' +
          '<p class="formula">(a / the / his…) + … + N &nbsp;·&nbsp; V-ing + …</p>' +
          '<p class="ex">because of <b>the bad weather</b><br>despite <b>the rise in prices</b><br>after <b>shipping the order</b></p></div>' +
          '</div>' +
          '<h4>Xét trong 3 bước</h4>' +
          '<ol class="steps">' +
          '<li><b>Cắt đúng phần phía sau.</b> Chỗ trống ở đầu câu → xét tới dấu phẩy. Chỗ trống ở giữa câu → xét tới hết câu.</li>' +
          '<li><b>Tìm động từ chia thì</b> trong phần đó: <i>is, are, was, rose, works, has finished, will open, can be shipped…</i></li>' +
          '<li>Có → <b>mệnh đề</b> → chọn liên từ. Không có (chỉ có danh từ, tính từ, V-ing, V3) → <b>cụm danh từ / V-ing</b> → chọn giới từ.</li>' +
          '</ol>' +
          '<h4>Dấu hiệu nhìn là biết</h4>' +
          '<table><tr><th>Phần phía sau bắt đầu bằng</th><th>Là</th><th>Ví dụ</th></tr>' +
          '<tr><td><b>I, you, he, she, we, they</b></td><td>Mệnh đề</td><td>because <b>she was</b> sick</td></tr>' +
          '<tr><td><b>there is / there are / there was…</b></td><td>Mệnh đề</td><td>although <b>there was</b> a delay</td></tr>' +
          '<tr><td><b>V-ing</b></td><td>Cụm V-ing</td><td>before <b>leaving</b> the office</td></tr>' +
          '<tr><td>Mốc thời gian: <b>last year, next week, 5 p.m.</b></td><td>Cụm danh từ</td><td>since <b>last year</b></td></tr>' +
          '<tr><td><b>a / an / the, my / his / their, this, many, some…</b></td><td>Chưa kết luận được: đọc tiếp xem có V chính không</td><td>despite <b>the delay</b> → cụm N<br>although <b>the delay was</b> short → mệnh đề</td></tr></table>' +
          '<p class="tip">💡 Cặp hay gặp: <b>he / she / they</b> mở đầu mệnh đề, <b>his / her / their</b> mở đầu cụm danh từ: <i>because <b>he was</b> ill</i> ↔ <i>because of <b>his illness</b></i>.</p>' +
          '<h4>5 bẫy hay gặp</h4>' +
          '<table><tr><th>Bẫy</th><th>Ví dụ</th><th>Kết luận</th></tr>' +
          '<tr><td>1. V3 / V-ing đứng <b>sau</b> danh từ</td><td>despite <b>the documents submitted last week</b></td><td><b>Cụm N.</b> <i>submitted</i> không có <i>be</i> đi trước, phía sau không có tân ngữ → V3 bổ nghĩa cho <i>documents</i> (Mốc 4). So sánh: <i>the documents <b>were submitted</b></i> → mệnh đề.</td></tr>' +
          '<tr><td>2. Danh từ có <b>who / which / that</b> theo sau</td><td>because of <b>the storm that hit the coast</b></td><td><b>Cụm N.</b> <i>hit</i> là V của phần <i>that…</i>, chỉ bổ nghĩa cho <i>storm</i> (Mốc 5). <i>that</i> có thể bị lược: <i>despite the small budget <b>(that) it was given</b></i>.</td></tr>' +
          '<tr><td>3. Chủ ngữ rất dài</td><td>although <b>the number of people who applied was</b> small</td><td><b>Mệnh đề.</b> V chính <b>was</b> nằm ở cuối, sau cả cụm chủ ngữ dài. Đọc hết phần phía sau rồi mới kết luận.</td></tr>' +
          '<tr><td>4. Từ vừa là danh từ vừa là động từ</td><td>despite <b>the increase in costs</b><br>although <b>costs increased</b></td><td>Đứng sau <i>a / the / his</i> hoặc tính từ → danh từ. Đứng ngay sau chủ ngữ → V chính. Hay gặp: <i>increase, rise, change, delay, plan, report, request, lack</i>.</td></tr>' +
          '<tr><td>5. <b>the fact that</b> + mệnh đề</td><td>despite <b>the fact that it rained</b></td><td><b>Cụm N.</b> Danh từ chính là <b>fact</b>, phần <i>that…</i> chỉ giải thích cho fact → đi với giới từ: <i>despite / due to / because of the fact that…</i></td></tr></table>' +
          '<p class="tip">💡 Mẹo chung cho bẫy 1, 2, 5: V nằm trong phần <i>who / which / that…</i>, hoặc V3 đứng ngay sau danh từ, thì <b>không tính</b>. Chỉ tính V chia thì đi với <b>danh từ chính</b> của cả phần.</p>' +
          '<h4>Ngoại lệ: liên từ + V-ing / V3 / tính từ (mệnh đề rút gọn)</h4>' +
          '<p>Khi hai vế có cùng chủ ngữ, một số liên từ được bỏ chủ ngữ và <i>be</i>. Lúc đó sau liên từ chỉ còn V-ing, V3 hoặc tính từ:</p>' +
          '<table><tr><th>Liên từ</th><th>Còn lại</th><th>Ví dụ</th></tr>' +
          '<tr><td>while, when, before, after, since</td><td>V-ing</td><td><b>While waiting</b> for the bus, she read the report. <span class="vi">(= While she was waiting)</span></td></tr>' +
          '<tr><td>once, when, if, unless, as</td><td>V3</td><td><b>Once approved</b>, the plan will start. <span class="vi">(= Once it is approved)</span><br><i>as requested · unless otherwise noted</i></td></tr>' +
          '<tr><td>if, when, although, though</td><td>Tính từ</td><td><i>if necessary · when possible</i><br><b>Although tired</b>, he kept working.</td></tr></table>' +
          '<p class="tip">⚠️ Gặp V-ing sau chỗ trống: <b>while</b> + V-ing được, <b>during</b> + V-ing thì không (during chỉ đi với danh từ). ✅ <i>while waiting</i> · ✅ <i>during the wait</i> · ❌ <i>during waiting</i>. Nghĩa “mặc dù” + V-ing thì dùng <b>despite / in spite of</b>: <i>Despite being busy, …</i></p>' +
          '<p class="tip">💡 Cụm mở đầu bằng <i>what / whether / how</i> đóng vai một danh từ nên đứng sau giới từ được: <i>regardless of <b>whether</b> you agree</i>, <i>depending on <b>how</b> it goes</i>.</p>' +
          '<p class="tip">✍️ Luyện thêm: <b>Làm nguyên đề → Nhận biết: cụm danh từ hay mệnh đề?</b> (44 câu, có lời giải từng câu).</p>'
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
          '<p class="tip">✍️ Luyện thêm trong <b>Làm nguyên đề</b>: <b>Nhận biết: cụm danh từ hay mệnh đề?</b> (44 câu) rồi <b>Bài tập Liên từ</b> (47 câu), đều có lời giải từng câu.</p>'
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

  /* ---------- Nhận biết: cụm danh từ hay mệnh đề? (tự soạn) ---------- */
  var NDQ = [];
  var MD = 'Mệnh đề (có S + V chính)', CN = 'Cụm danh từ / V-ing';
  // gạch dưới viết bằng mã &#95; để app.js không coi đây là chỗ điền đáp án (app thay '___' bằng đáp án)
  var BL = '<span class="blank">&#95;&#95;&#95;&#95;&#95;&#95;</span>';
  // Phần 1: s có ___ là chỗ trống, [ ] là phần in đậm cần nhận diện
  function K(s, t, why) {
    var item = {
      src: 'Phần 1 · Nhận diện · câu ' + (NDQ.length + 1), set: 'nhandien', n: NDQ.length + 1, lesson: ID,
      q: s.replace('___', BL).replace('[', '<b>').replace(']', '</b>') + '<br><span class="vi">→ Phần in đậm là…</span>',
      opts: [MD, CN], a: t === 'M' ? MD : CN, also: [], why: why, fixed: true
    };
    NDQ.push(item);
  }
  // Phần 2: chọn từ, đáp án ở vị trí ans, khi làm bài sẽ được xáo
  var P2N = 0;
  function C(q, opts, ans, why) {
    P2N++;
    NDQ.push({
      src: 'Phần 2 · Chọn từ · câu ' + P2N, set: 'nhandien', n: NDQ.length + 1, lesson: ID,
      q: q, opts: opts, a: opts[L.indexOf(ans)], also: [], why: why, fixed: false
    });
  }
  var TOLT = ' → mệnh đề → cần <b>liên từ</b>';
  var TOGT = ' → cụm danh từ → cần <b>giới từ</b>';

  K('___ [the heavy rain], the outdoor concert went ahead as planned.', 'N', 'the + tính từ + danh từ chính <b>rain</b>, không có V chính' + TOGT + ': <b>Despite</b> the heavy rain, …');
  K('___ [sales increased sharply last quarter], the company is hiring more staff.', 'M', 'S = <i>sales</i>, V chính = <b>increased</b>' + TOLT + ': <b>Because / Since</b> sales increased…');
  K('Employees must wear safety helmets ___ [they are working in the factory].', 'M', 'Đại từ chủ ngữ <i>they</i> + V chính <b>are working</b>' + TOLT + ': <b>while / when</b> they are working…');
  K('___ [the documents submitted last week], the committee approved the plan.', 'N', '<i>submitted</i> đứng ngay sau danh từ, không có <i>be</i> đi trước, phía sau không có tân ngữ → V3 bổ nghĩa (= the documents <i>that were</i> submitted). Danh từ chính <b>documents</b>, không có V chính' + TOGT + ': <b>Based on</b> the documents…');
  K('___ [the storm that hit the coast last night], many flights were cancelled.', 'N', '<i>hit</i> là V của phần <i>that hit the coast…</i>, chỉ bổ nghĩa cho <b>storm</b>. Cả phần vẫn là một cụm danh từ' + TOGT + ': <b>Because of</b> the storm…');
  K('___ [there was a delay in shipping], the order arrived on time.', 'M', '<i>there was</i> + danh từ là một câu đơn, có V chính <b>was</b>' + TOLT + ': <b>Although</b> there was a delay…');
  K('Please read the safety manual ___ [operating the new equipment].', 'N', 'Mở đầu bằng V-ing, không có chủ ngữ → cụm V-ing → đi với giới từ: <b>before</b> operating…');
  K('___ [the number of visitors who came to the fair was lower than expected], the organizers were satisfied.', 'M', 'Chủ ngữ dài <i>the number of visitors who came to the fair</i> (<i>came</i> thuộc phần who…). V chính của cả phần là <b>was</b>' + TOLT + ': <b>Although</b> the number of visitors… was lower…');
  K('___ [the recent increase in sales], the company is hiring more staff.', 'N', '<i>increase</i> đứng sau <i>the recent</i> → là danh từ, không phải động từ. Không có V chính' + TOGT + ': <b>Due to</b> the recent increase…');
  K('___ [the fact that the budget was cut], the project was completed on time.', 'N', 'Có <i>was cut</i> nhưng nằm trong phần <i>that…</i> giải thích cho <b>fact</b>. Danh từ chính là <b>fact</b>' + TOGT + ': <b>Despite</b> the fact that…');
  K('The flight was delayed ___ [the engine needed repairs].', 'M', 'S = <i>the engine</i>, V chính = <b>needed</b>' + TOLT + ': <b>because</b> the engine needed repairs.');
  K('The designer will revise the plan ___ [the manager requests changes].', 'M', '<i>requests</i> đứng ngay sau chủ ngữ <i>the manager</i>, phía sau có tân ngữ <i>changes</i> → là V chính, không phải danh từ số nhiều' + TOLT + ': <b>if</b> the manager requests changes.');
  K('The museum has been closed ___ [last Monday].', 'N', 'Mốc thời gian, không có V chính' + TOGT + ': <b>since</b> last Monday.');
  K('___ [the documents were submitted last week], the committee has not made a decision yet.', 'M', 'S = <i>the documents</i>, V chính = <b>were submitted</b> (bị động: be + V3)' + TOLT + ': <b>Although</b> the documents were submitted…');
  K('___ [his long experience in sales], Mr. Diaz was promoted quickly.', 'N', '<i>his</i> + tính từ + danh từ chính <b>experience</b> + cụm giới từ <i>in sales</i>. Không có V chính' + TOGT + ': <b>Because of</b> his long experience…');
  K('___ [the heavy rain stopped], the concert began.', 'M', 'S = <i>the heavy rain</i>, V chính = <b>stopped</b>' + TOLT + ': <b>After / When / Once</b> the heavy rain stopped…');
  K('___ [he has long experience in sales], Mr. Diaz was promoted quickly.', 'M', 'Đại từ chủ ngữ <i>he</i> + V chính <b>has</b>' + TOLT + ': <b>Because</b> he has long experience…');
  K('Employees must wear safety helmets ___ [their shifts in the factory].', 'N', '<i>their</i> + danh từ chính <b>shifts</b> (ca làm) + cụm giới từ <i>in the factory</i>. Không có V chính' + TOGT + ': <b>during</b> their shifts…');
  K('The flight was delayed ___ [a technical problem with the engine].', 'N', 'a + tính từ + danh từ chính <b>problem</b>; <i>with the engine</i> chỉ bổ nghĩa thêm. Không có V chính' + TOGT + ': <b>due to / because of</b> a technical problem…');
  K('The museum has been closed ___ [a water pipe broke last Monday].', 'M', 'S = <i>a water pipe</i>, V chính = <b>broke</b> (quá khứ của break)' + TOLT + ': <b>since</b> a water pipe broke… (since vừa là giới từ vừa là liên từ).');
  K('___ [the manager\'s requests for changes], the designer revised the plan.', 'N', 'Có <i>the manager\'s</i> (sở hữu cách) đứng trước → <b>requests</b> là danh từ. Không có V chính' + TOGT + ': <b>Because of</b> the manager\'s requests…');
  K('___ [Ms. Kim had reviewed the contract carefully], she signed it.', 'M', 'S = <i>Ms. Kim</i>, V chính = <b>had reviewed</b>' + TOLT + ': <b>After</b> Ms. Kim had reviewed…');
  K('___ [reviewing the contract carefully], Ms. Kim signed it.', 'N', 'Mở đầu bằng V-ing, không có chủ ngữ riêng → cụm V-ing → đi với giới từ: <b>After</b> reviewing the contract…');
  K('___ [the delay in shipping], the order arrived on time.', 'N', '<i>delay</i> đứng sau <i>the</i> → là danh từ. Không có V chính' + TOGT + ': <b>Despite</b> the delay…');

  C('___ the heavy rain that fell overnight, the marathon started on time.', ['Despite', 'Although', 'However', 'Because'], 'A', 'Phía sau có <i>fell</i>, nhưng <i>fell</i> thuộc phần <i>that fell overnight</i> bổ nghĩa cho <i>rain</i>. Danh từ chính là <b>rain</b>' + TOGT + '. Nghĩa “mặc dù mưa, vẫn bắt đầu đúng giờ” → <b>Despite</b>.');
  C('___ the number of people who signed up for the workshop was small, the organizers held it as planned.', ['Although', 'Despite', 'Because of', 'However'], 'A', 'Chủ ngữ dài <i>the number of people who signed up for the workshop</i>, V chính là <b>was</b>' + TOLT + '. Nghĩa trái ngược (ít người nhưng vẫn tổ chức) → <b>Although</b>. <i>Despite, Because of</i> là giới từ; <i>However</i> là trạng từ nối.');
  C('The seminar was cancelled ___ the fact that only a few people registered.', ['due to', 'because', 'since', 'although'], 'A', 'Sau chỗ trống là <i>the fact that…</i>: danh từ chính là <b>fact</b>, phần <i>that…</i> chỉ giải thích cho fact' + TOGT + '. Nghĩa “vì” → <b>due to</b>. <i>because, since, although</i> là liên từ, phải có mệnh đề đi ngay sau.');
  C('___ waiting for the client, Mr. Ito checked his e-mail.', ['While', 'During', 'Although', 'Because'], 'A', 'Phía sau là V-ing. <b>While</b> + V-ing được (= While he was waiting; bỏ chủ ngữ vì hai vế cùng là Mr. Ito). <i>During</i> chỉ đi với danh từ, không đi với V-ing. <i>Because</i> không rút gọn với V-ing; <i>Although</i> sai nghĩa.');
  C('Applicants may not contact the office ___ the waiting period.', ['during', 'while', 'although', 'unless'], 'A', '<i>waiting</i> đứng trước danh từ chính <b>period</b>, chỉ là từ bổ nghĩa' + TOGT + ': <b>during</b> the waiting period. <i>while, although, unless</i> là liên từ.');
  C('___ approved by the board, the new policy will take effect in May.', ['Once', 'Despite', 'During', 'Because of'], 'A', 'Phía sau là V3 <i>approved</i>, không có chủ ngữ: đây là dạng rút gọn của <i>Once it is approved</i> (chủ ngữ trùng với vế sau: the new policy). Chỉ liên từ như <b>once / when / if / unless</b> mới rút gọn kiểu này. <i>Despite, During, Because of</i> không đi với V3.');
  C('Please call the help desk ___ necessary.', ['if', 'despite', 'during', 'because of'], 'A', '<b>if necessary</b> = if it is necessary (nếu cần). Liên từ + tính từ là dạng rút gọn hay gặp: <i>if necessary, if possible, when possible</i>. Giới từ không đi với một tính từ đứng một mình.');
  C('Ms. Lopez has worked at the bank ___ graduating from university.', ['since', 'during', 'while', 'until'], 'A', 'Phía sau là V-ing, câu dùng hiện tại hoàn thành <i>has worked</i> → <b>since</b> + V-ing (kể từ khi tốt nghiệp). <i>during</i> không đi với V-ing; <i>while, until</i> không hợp nghĩa với hiện tại hoàn thành ở đây.');
  C('___ the decision made by the board, all branches will close at 6 p.m.', ['Because of', 'Because', 'Although', 'Unless'], 'A', '<i>made</i> đứng ngay sau danh từ, không có <i>be</i>, phía sau là <i>by the board</i> → V3 bổ nghĩa (= the decision <i>that was</i> made by the board), không phải V chính. Danh từ chính <b>decision</b>' + TOGT + ' → <b>Because of</b>.');
  C('___ the board has decided to cut costs, all branches will close at 6 p.m.', ['Since', 'Due to', 'Despite', 'Because of'], 'A', 'S = <i>the board</i>, V chính = <b>has decided</b>' + TOLT + '. Nghĩa “vì” → <b>Since</b>. Ba đáp án còn lại là giới từ.');
  C('___ the client approves the design, we will start production.', ['Once', 'Upon', 'Following', 'During'], 'A', '<i>approves</i> đứng ngay sau chủ ngữ <i>the client</i>, có tân ngữ <i>the design</i> → V chính' + TOLT + ': <b>Once</b> (một khi). <i>Upon, Following, During</i> là giới từ. Để ý: sau <i>once</i> nói về tương lai vẫn dùng hiện tại (<i>approves</i>).');
  C('___ the client\'s approval of the design, we will start production.', ['After', 'Once', 'As soon as', 'Unless'], 'A', '<i>the client\'s approval</i>: danh từ chính <b>approval</b>, không có V chính → cần từ đi được với cụm danh từ. Chỉ <b>After</b> vừa là liên từ vừa là giới từ; <i>Once, As soon as, Unless</i> chỉ là liên từ.');
  C('___ his lack of experience, Mr. Hall was hired as a team leader.', ['Despite', 'Although', 'Even though', 'However'], 'A', '<i>his</i> + danh từ chính <b>lack</b> + <i>of experience</i>' + TOGT + '. Nghĩa “mặc dù thiếu kinh nghiệm” → <b>Despite</b>.');
  C('___ he lacked experience, Mr. Hall was hired as a team leader.', ['Although', 'Despite', 'In spite of', 'However'], 'A', 'Đại từ chủ ngữ <i>he</i> + V chính <b>lacked</b> (<i>lack</i> vừa là danh từ vừa là động từ)' + TOLT + ' → <b>Although</b>.');
  C('The store will remain closed ___ the renovation is complete.', ['until', 'during', 'by', 'because of'], 'A', 'S = <i>the renovation</i>, V chính = <b>is</b>' + TOLT + ': <b>until</b> (cho đến khi). <i>during, because of</i> là giới từ; <i>by</i> (hạn chót) cũng là giới từ, không đi với mệnh đề.');
  C('Visitors must sign in at the front desk ___ entering the building.', ['before', 'during', 'although', 'because'], 'A', 'Phía sau là V-ing <i>entering the building</i> → <b>before</b> + V-ing (trước khi vào). <i>during</i> không đi với V-ing; <i>although, because</i> cần mệnh đề đầy đủ.');
  C('___ there were several complaints, the manager did not change the menu.', ['Although', 'Despite', 'Because of', 'During'], 'A', '<i>there were</i> → có V chính' + TOLT + '. Nghĩa trái ngược (có phàn nàn nhưng không đổi) → <b>Although</b>.');
  C('___ several complaints from customers, the restaurant changed its menu.', ['Because of', 'Because', 'Although', 'Since'], 'A', 'Lượng từ <i>several</i> + danh từ chính <b>complaints</b> + <i>from customers</i>' + TOGT + '. Nghĩa “vì” → <b>Because of</b>. <i>Since</i> chỉ đi với cụm danh từ khi nghĩa là “kể từ” (since 2020), không hợp ở đây.');
  C('The project was a success ___ the small budget it was given.', ['despite', 'although', 'even though', 'but'], 'A', 'Phía sau có <i>it was given</i>, nhưng đây là phần bổ nghĩa đã lược <i>that</i>: the small budget <i>(that)</i> it was given = khoản ngân sách nhỏ mà dự án được cấp. Danh từ chính vẫn là <b>budget</b>' + TOGT + ' → <b>despite</b>. Mẹo: ngay sau một danh từ lại có S + V mà không có liên từ → thường là phần bổ nghĩa bị lược <i>that</i>.');
  C('___ the shipment arrives, please inspect it carefully.', ['As soon as', 'Upon', 'During', 'Prior to'], 'A', 'S = <i>the shipment</i>, V chính = <b>arrives</b>' + TOLT + ': <b>As soon as</b> (ngay khi). <i>Upon, During, Prior to</i> là giới từ.');

  G.LESSONS.push(LESSON);
  SETQ.concat(EXTRA_Q, NDQ).forEach(function (q) { LESSON.questions.push(q); });

  var GUIDE =
    '<p>47 câu chia làm 4 phần, đúng thứ tự trong đề. Mỗi câu làm theo 3 bước:</p>' +
    '<ol class="steps">' +
    '<li><b>Nhìn phía sau chỗ trống:</b> mệnh đề có V chính → liên từ (because, although, while, if…); cụm danh từ / V-ing → giới từ (because of, despite, during, according to…).</li>' +
    '<li><b>Nhìn vị trí:</b> chỗ trống đứng giữa hai mệnh đề sau dấu phẩy → and / but / or / so / yet. Đứng đầu câu → although / because / since / if… (không dùng but, yet, so).</li>' +
    '<li><b>Xét quan hệ ý nghĩa:</b> vế sau là kết quả → <b>so</b>; nguyên nhân → <b>because</b>; trái ngược → <b>although / but / yet</b>; điều kiện → <b>if / unless</b>; sau lời yêu cầu mà nghĩa “nếu không thì” → <b>or</b>.</li>' +
    '</ol>' +
    '<p class="tip">⚠️ Phần “Chọn đáp án” có câu 12 và câu 21 chấp nhận 2 đáp án; xem giải thích ở từng câu.</p>';

  var GUIDE_ND =
    '<p>44 câu chia làm 2 phần:</p>' +
    '<ol class="steps">' +
    '<li><b>Phần 1 – Nhận diện (24 câu):</b> chỉ cần trả lời phần in đậm sau chỗ trống là mệnh đề hay cụm danh từ / V-ing. Chưa phải chọn từ.</li>' +
    '<li><b>Phần 2 – Chọn từ (20 câu):</b> nhận diện phía sau trước, rồi mới chọn liên từ hay giới từ theo nghĩa.</li>' +
    '</ol>' +
    '<p>Cách nhận diện: cắt phần phía sau (tới dấu phẩy hoặc hết câu) → tìm V chia thì đi với danh từ chính → có thì là <b>mệnh đề</b>, không có là <b>cụm danh từ / V-ing</b>.</p>' +
    '<p class="tip">⚠️ Đừng bị lừa bởi V nằm trong phần <i>who / which / that…</i>, V3 đứng ngay sau danh từ hay <i>the fact that…</i>: những phần đó vẫn thuộc một cụm danh từ. Ngược lại, chủ ngữ dài vẫn có thể là đầu một mệnh đề: đọc tới hết rồi mới kết luận.</p>';

  var at = G.SETS.length;
  for (var i = 0; i < G.SETS.length; i++) if (G.SETS[i].id === 'phanloai') at = i + 1;
  G.SETS.splice(at, 0,
    { id: 'nhandien', icon: '🔍', title: 'Nhận biết: cụm danh từ hay mệnh đề?', short: 'Nhìn phía sau chỗ trống rồi chọn từ nối', questions: NDQ, guide: GUIDE_ND },
    { id: 'lientu', icon: '🔗', title: 'Bài tập Liên từ', short: 'Đúng thứ tự như đề gốc', questions: SETQ, guide: GUIDE });
})();
