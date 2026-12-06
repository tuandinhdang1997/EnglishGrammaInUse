/* Mốc 6: Liên từ (phần 1) — phân biệt câu đơn và cụm danh từ.
   Theo trang vở "Liên từ (Conjunction)". Phần "liên từ + câu đơn / giới từ + cụm danh từ" là phần áp dụng
   viết thêm cho dạng câu TOEIC Part 5. Câu hỏi do Claude tự soạn. */
(function () {
  'use strict';
  var G = window.GRAMMAR;
  var L = 'ABCD';
  var ID = 9; // id nội bộ (6, 7, 8 đã dùng cho bài bổ trợ); trên lộ trình hiện là "Mốc 6"

  // Câu hỏi phân loại: câu đơn hay cụm danh từ
  function kind(phrase, loai, why) {
    return {
      q: '<b>' + phrase + '</b> là…',
      opts: ['Câu đơn', 'Cụm danh từ'],
      a: loai === 'cau' ? 'Câu đơn' : 'Cụm danh từ',
      why: why, lesson: ID, fixed: true
    };
  }
  // Câu hỏi điền chỗ trống 4 phương án (đáp án viết ở vị trí ans, khi làm bài sẽ được xáo)
  function fill(q, opts, ans, why) {
    return { q: q, opts: opts, a: opts[L.indexOf(ans)], also: [], why: why, lesson: ID, fixed: false };
  }

  var NOV = 'Không có V chính → cụm danh từ.';
  var LIEN = ' → sau chỗ trống có V chính → <b>liên từ</b>.';
  var GIOI = ' → sau chỗ trống là cụm danh từ, không có V chính → <b>giới từ</b>.';

  var LESSON = {
    id: ID,
    icon: '🧱',
    title: 'Liên từ (1): Câu đơn hay cụm danh từ?',
    short: 'Câu đơn có V chính, cụm danh từ thì không',
    date: 'Vở ghi: Liên từ, phần 1',
    sections: [
      {
        title: 'Ý tưởng chính: hai “khối” xây nên câu',
        html:
          '<p>Bài liên từ bắt đầu bằng việc nhận ra hai loại “khối” này. Liên từ và giới từ đi với hai khối khác nhau, nên nhận nhầm khối là chọn sai đáp án.</p>' +
          '<div class="duo">' +
          '<div class="box sky"><h4>Câu đơn (mệnh đề)</h4><p><b>Có V chính</b>, chia theo kiểu chủ động hoặc bị động.</p>' +
          '<p class="formula">S + V chính (+ O)</p>' +
          '<p class="ex">The price <b>rose</b> sharply.<br>The report <b>was submitted</b> yesterday.</p></div>' +
          '<div class="box mint"><h4>Cụm danh từ</h4><p>Cả cụm đóng vai <b>1 danh từ</b>, gồm nhiều từ, và <b>không được chứa V chính</b>.</p>' +
          '<p class="formula">… + danh từ chính</p>' +
          '<p class="ex">the sharp <b>rise</b> in price<br>the recently submitted <b>report</b></p></div>' +
          '</div>' +
          '<p class="tip">💡 Hai ví dụ cùng nghĩa nhưng khác hình thức: bên trái có động từ được chia (<i>rose, was submitted</i>), bên phải chỉ có danh từ và các từ bổ nghĩa cho nó.</p>' +
          '<h4>➕ Bổ sung: câu đơn không phải lúc nào cũng có O</h4>' +
          '<p>Vở ghi <b>S + Vc + O</b>, nhưng tân ngữ chỉ có khi V chính là ngoại động từ ở thể chủ động. Câu đơn có 4 dạng hay gặp:</p>' +
          '<table><tr><th>Dạng</th><th>Ví dụ</th></tr>' +
          '<tr><td>S + V (nội động từ, Mốc 1)</td><td>The meeting <b>started</b>.</td></tr>' +
          '<tr><td>S + V + O (ngoại động từ)</td><td>The manager <b>approved</b> the budget.</td></tr>' +
          '<tr><td>S + be / become / seem + adj hoặc N</td><td>The price <b>is</b> reasonable.</td></tr>' +
          '<tr><td>S + be + V3 (bị động, Mốc 3)</td><td>The budget <b>was approved</b>.</td></tr></table>' +
          '<p class="tip">💡 Mỗi câu đơn chỉ có <b>1 V chính</b>. Muốn có 2 V chính trong một câu thì phải có liên từ hoặc who / which nối hai vế (Mốc 4, Mốc 5).</p>'
      },
      {
        title: 'Hình thái của cụm danh từ',
        html:
          '<p>Cụm danh từ có 3 phần. <b>Danh từ chính luôn đứng cuối</b>, các từ khác đứng trước để bổ nghĩa cho nó.</p>' +
          '<table><tr><th>Đứng trước</th><th>Ở giữa</th><th>Đứng sau (danh từ chính)</th></tr>' +
          '<tr><td>a / an / the</td><td>adj</td><td>N số ít</td></tr>' +
          '<tr><td>Tính từ sở hữu: my, your, his, her, its, our, their</td><td>adj + adj (vẫn là tính từ)</td><td>N số nhiều</td></tr>' +
          '<tr><td>Số đếm / số thứ tự: two, three… / first, second…</td><td>adv + adj</td><td></td></tr>' +
          '<tr><td>Lượng từ: some, many, all, several, each…</td><td>V-ing · V3 (P2)</td><td></td></tr>' +
          '<tr><td>this / that / these / those</td><td>adv + V-ing · adv + V3</td><td></td></tr></table>' +
          '<p>Ví dụ ghép đủ các phần:</p>' +
          '<table><tr><th>Cụm danh từ</th><th>Phân tích</th></tr>' +
          '<tr><td><i>a very important decision</i></td><td>a + <b>adv + adj</b> + N số ít</td></tr>' +
          '<tr><td><i>our three experienced engineers</i></td><td>TTSH + số đếm + <b>V3</b> + N số nhiều</td></tr>' +
          '<tr><td><i>this rapidly growing market</i></td><td>this + <b>adv + V-ing</b> + N số ít</td></tr>' +
          '<tr><td><i>the first carefully designed product</i></td><td>the + số thứ tự + <b>adv + V3</b> + N số ít</td></tr>' +
          '<tr><td><i>several large modern offices</i></td><td>lượng từ + <b>adj + adj</b> + N số nhiều</td></tr></table>' +
          '<p class="tip">💡 V-ing và V3 trong cụm danh từ là <b>V phụ</b> đóng vai tính từ, không phải V chính. Chọn V-ing hay V3 thì dùng quy tắc Mốc 2: danh từ <b>tự làm</b> → V-ing, <b>bị làm</b> → V3.</p>' +
          '<p class="tip">💡 Trong cụm danh từ: đứng trước <b>danh từ</b> là <b>tính từ</b>, đứng trước <b>tính từ / V-ing / V3</b> là <b>trạng từ</b> (-ly). Ví dụ: <i>a <b>careful</b> plan</i>, <i>a <b>carefully</b> planned event</i>.</p>'
      },
      {
        title: '➕ Bổ sung về cụm danh từ (vở chưa ghi, TOEIC hay hỏi)',
        html:
          '<h4>1. Danh từ ghép: N + N</h4>' +
          '<p>Danh từ đứng trước bổ nghĩa cho danh từ chính, giống một tính từ. Danh từ đứng trước thường ở <b>số ít</b>.</p>' +
          '<p class="ex">a <b>sales</b> report · the <b>customer service</b> team · a <b>three-day</b> workshop (❌ three-days)</p>' +
          '<p class="tip">💡 <i>sales</i> (doanh số) và <i>customs</i> (hải quan) là ngoại lệ, luôn có -s.</p>' +
          '<h4>2. Phần bổ nghĩa đứng sau danh từ chính</h4>' +
          '<p>Vở chỉ ghi phần đứng trước. Thật ra danh từ còn có thể có phần đứng sau, cả cụm vẫn là cụm danh từ:</p>' +
          '<table><tr><th>Phần đứng sau</th><th>Ví dụ</th></tr>' +
          '<tr><td>Cụm giới từ</td><td>the rise <b>in prices</b></td></tr>' +
          '<tr><td>V-ing / V3 (V phụ, Mốc 4)</td><td>the products <b>delivered yesterday</b> · employees <b>working overtime</b></td></tr>' +
          '<tr><td>Mệnh đề quan hệ (Mốc 5)</td><td>the report <b>that Mr. Lee submitted</b></td></tr></table>' +
          '<p class="tip">⚠️ Với mệnh đề quan hệ, <i>submitted</i> là V chính <b>của mệnh đề quan hệ</b>, không phải của cả câu. <i>the report that Mr. Lee submitted</i> vẫn chỉ là một cụm danh từ, chưa thành câu.</p>' +
          '<h4>3. Lượng từ đi với danh từ nào?</h4>' +
          '<table><tr><th>Lượng từ</th><th>Đi với</th></tr>' +
          '<tr><td>each, every, another</td><td>N <b>số ít</b>: each employee</td></tr>' +
          '<tr><td>many, several, a few, few, both, a number of</td><td>N <b>số nhiều</b> đếm được: several complaints</td></tr>' +
          '<tr><td>much, a little, little, an amount of</td><td>N <b>không đếm được</b>: much information</td></tr>' +
          '<tr><td>some, any, all, most, a lot of</td><td>N số nhiều <b>hoặc</b> không đếm được</td></tr></table>' +
          '<p class="tip">💡 Danh từ hay bẫy vì không đếm được: <i>information, equipment, furniture, advice, luggage</i>. Không thêm -s, không dùng <i>many / several</i>.</p>' +
          '<h4>4. Hai quy tắc nhỏ</h4>' +
          '<p>• Danh từ <b>số ít đếm được</b> không đứng một mình, phải có từ đứng trước: ❌ <i>We need manager.</i> → ✅ <i>We need <b>a</b> manager.</i></p>' +
          '<p>• Không dùng hai từ hạn định cùng lúc: ❌ <i>the my report</i> → ✅ <i>my report</i>. Số thứ tự đứng trước số đếm: <i>the <b>first two</b> days</i>.</p>'
      },
      {
        title: 'Cách phân biệt trong 3 giây',
        html:
          '<ol class="steps">' +
          '<li>Tìm <b>động từ được chia</b>: có thì, đi với chủ ngữ (<i>rises, rose, is rising, was approved, will open, has finished…</i>).</li>' +
          '<li>Có → <b>câu đơn</b>.</li>' +
          '<li>Không có (chỉ có danh từ, tính từ, V-ing hoặc V3 đứng trước danh từ) → <b>cụm danh từ</b>.</li></ol>' +
          '<table><tr><th>Ví dụ</th><th>Loại</th><th>Vì sao</th></tr>' +
          '<tr><td>the delivered products</td><td>Cụm N</td><td><i>delivered</i> đứng trước danh từ → V3 làm tính từ</td></tr>' +
          '<tr><td>The products were delivered.</td><td>Câu đơn</td><td>Có V chính <i>were delivered</i> (bị động)</td></tr>' +
          '<tr><td>a rise in sales</td><td>Cụm N</td><td>Sau <i>a</i> nên <i>rise</i> là danh từ</td></tr>' +
          '<tr><td>Sales rise every spring.</td><td>Câu đơn</td><td><i>rise</i> là V chính, chủ ngữ là <i>Sales</i></td></tr>' +
          '<tr><td>the newly opened branch</td><td>Cụm N</td><td>the + adv + V3 + N</td></tr>' +
          '<tr><td>The branch opened last month.</td><td>Câu đơn</td><td>Có V chính <i>opened</i></td></tr>' +
          '<tr><td>the heavy traffic on the highway</td><td>Cụm N</td><td><i>on the highway</i> chỉ bổ nghĩa thêm, cả cụm vẫn không có V chính</td></tr></table>' +
          '<p class="tip">⚠️ Bẫy hay gặp: từ vừa là danh từ vừa là động từ (<i>rise, increase, change, delay, report, plan</i>). Có <i>a / the / my…</i> hoặc tính từ đứng trước thì đó là danh từ.</p>'
      },
      {
        title: 'Áp dụng: liên từ + câu đơn, giới từ + cụm danh từ',
        html:
          '<p>Vở mới ghi phần 1. Đây là chỗ kiến thức trên được dùng trong TOEIC Part 5 (dạng rất hay ra), mình viết trước để bạn thấy vì sao phải phân biệt:</p>' +
          '<div class="duo">' +
          '<div class="box sky"><h4>Liên từ + CÂU ĐƠN</h4><p>because · although / even though · while · when · if · unless</p><p class="ex"><b>Although</b> it rained heavily, the event continued.</p></div>' +
          '<div class="box mint"><h4>Giới từ + CỤM DANH TỪ</h4><p>because of / due to · despite / in spite of · during</p><p class="ex"><b>Despite</b> the heavy rain, the event continued.</p></div>' +
          '</div>' +
          '<table><tr><th>Nghĩa</th><th>+ câu đơn (liên từ)</th><th>+ cụm N (giới từ)</th></tr>' +
          '<tr><td>Vì</td><td>because</td><td>because of, due to, owing to</td></tr>' +
          '<tr><td>Mặc dù</td><td>although, even though, though</td><td>despite, in spite of</td></tr>' +
          '<tr><td>Trong khi / trong suốt</td><td>while</td><td>during</td></tr>' +
          '<tr><td>Trước / sau / cho đến khi</td><td colspan="2">before, after, until: dùng được cả hai</td></tr></table>' +
          '<p class="tip">💡 Cách làm: nhìn phần <b>sau chỗ trống</b> (tới dấu phẩy hoặc hết câu). Có V chính → chọn liên từ. Không có V chính → chọn giới từ.</p>' +
          '<h4>➕ Bổ sung: các bẫy hay gặp</h4>' +
          '<p>• Giới từ đi được với <b>V-ing</b>, vì V-ing ở đây đóng vai danh từ: <i><b>Despite</b> having little experience, Ms. Park was hired.</i></p>' +
          '<p>• Muốn dùng <i>despite / because of</i> với một câu thì thêm <b>the fact that</b>: <i>despite <b>the fact that</b> it rained</i>.</p>' +
          '<p>• ❌ <i>despite of</i>. Chỉ có <b>despite</b> hoặc <b>in spite of</b>.</p>' +
          '<p>• <i>since</i> và <i>as</i> cũng là liên từ nghĩa “vì”: <i><b>Since</b> the printer is broken, …</i>. Riêng <i>since</i> còn nghĩa “kể từ khi”, đi được với cả câu và cụm danh từ (<i>since 2020</i>).</p>'
      },
      {
        title: 'Ghi chú về vở của bạn',
        html:
          '<p>Cuối trang vở có đáp án bài “Phân biệt câu đơn và cụm danh từ” cho câu 1–30: <b>câu đơn</b> là 5, 7, 9, 10, 12, 16, 18, 24, 27; còn lại là cụm danh từ. Câu 1 và câu 21 lúc đầu ghi vào dòng câu đơn rồi gạch đi.</p>' +
          '<p>Đề đầy đủ (60 câu) đã có trong app: mục <b>Làm nguyên đề → “Bài tập trên lớp: Câu đơn hay cụm danh từ”</b>, kèm lời giải từng câu.</p>' +
          '<p class="tip">⚠️ Khi đối chiếu với đề, đáp án trong vở <b>lệch 4 câu</b>: <i>2. The cat is sleeping on the sofa</i>, <i>13. The coffee smells delicious</i>, <i>21. The sun rises in the east</i> đều có V chính nên là <b>câu đơn</b> (vở ghi cụm danh từ); <i>10. His frustrated staff</i> không có V chính nên là <b>cụm danh từ</b> (vở ghi câu đơn). Có thể lúc chép bị lệch số câu; bạn nên hỏi lại cô.</p>' +
          '<p><b>Mình đã kiểm tra trang vở:</b> các ý cô ghi đều đúng nhưng còn vắn tắt. Các mục có dấu ➕ là phần mình thêm: các dạng câu đơn (không phải lúc nào cũng có O), danh từ ghép, phần bổ nghĩa đứng sau danh từ, lượng từ, và các bẫy liên từ / giới từ.</p>'
      }
    ],
    questions: [
      kind('the recently renovated conference room', 'cum', 'the + adv + V3 + N. ' + NOV),
      kind('The conference room was renovated recently.', 'cau', 'Có V chính <i>was renovated</i> (bị động) → câu đơn.'),
      kind('our five most loyal customers', 'cum', 'TTSH + số đếm + adv + adj + N số nhiều. ' + NOV),
      kind('Our customers remain loyal.', 'cau', 'Có V chính <i>remain</i> → câu đơn.'),
      kind('a significant increase in demand', 'cum', 'Sau <i>a</i> + tính từ nên <i>increase</i> là danh từ. ' + NOV),
      kind('Demand increased significantly.', 'cau', '<i>increased</i> là V chính của chủ ngữ <i>Demand</i> → câu đơn.'),
      kind('the rapidly changing market', 'cum', 'the + adv + V-ing + N. ' + NOV),
      kind('The market is changing rapidly.', 'cau', 'Có V chính <i>is changing</i> → câu đơn.'),
      kind('several newly hired assistants', 'cum', 'Lượng từ + adv + V3 + N số nhiều. ' + NOV),
      kind('The manager hired several assistants.', 'cau', 'Có V chính <i>hired</i> → câu đơn.'),
      kind('the delay in the shipment', 'cum', 'Sau <i>the</i> nên <i>delay</i> là danh từ. ' + NOV),
      kind('The shipment was delayed.', 'cau', 'Có V chính <i>was delayed</i> (bị động) → câu đơn.'),
      kind('this highly anticipated event', 'cum', 'this + adv + V3 + N. ' + NOV),
      kind('The event was highly anticipated.', 'cau', 'Có V chính <i>was anticipated</i> → câu đơn.'),
      kind('their first official meeting', 'cum', 'TTSH + số thứ tự + adj + N. ' + NOV),
      kind('They met officially for the first time.', 'cau', 'Có V chính <i>met</i> → câu đơn.'),
      kind('the heavy traffic on the highway', 'cum', 'Phần <i>on the highway</i> chỉ bổ nghĩa thêm cho <i>traffic</i>. ' + NOV),
      kind('Traffic on the highway was heavy.', 'cau', 'Có V chính <i>was</i> → câu đơn.'),

      fill('We need a ___ designed website.', ['carefully', 'careful', 'care', 'caring'], 'A', 'Trong cụm danh từ, đứng trước V3 <i>designed</i> là <b>trạng từ</b> → <b>carefully</b>.'),
      fill('The company reported a ___ increase in profits.', ['sharp', 'sharply', 'sharpen', 'sharpness'], 'A', 'Sau <i>a</i> nên <i>increase</i> là danh từ. Đứng trước danh từ là <b>tính từ</b> → <b>sharp</b>.'),
      fill('Profits increased ___ last year.', ['sharply', 'sharp', 'sharpen', 'sharpness'], 'A', 'Đây là câu đơn, <i>increased</i> là V chính. Bổ nghĩa cho động từ cần <b>trạng từ</b> → <b>sharply</b>.'),
      fill('All ___ forms must be returned to the front desk.', ['signed', 'signing', 'sign', 'signs'], 'A', 'Cụm danh từ: All + V3 + N. Đơn <b>được</b> ký → <b>signed</b> (quy tắc Mốc 2).'),
      fill('This ___ growing company employs 500 people.', ['rapidly', 'rapid', 'rapidity', 'rapids'], 'A', 'Cụm danh từ: this + adv + V-ing + N. Đứng trước V-ing là <b>trạng từ</b> → <b>rapidly</b>.'),
      fill('The ___ report must be checked by Mr. Lee.', ['revised', 'revising', 'revise', 'revises'], 'A', 'Cụm danh từ: the + V3 + N. Báo cáo <b>được</b> sửa → <b>revised</b>.'),
      fill('___ the heavy rain, the outdoor concert continued.', ['Despite', 'Although', 'Because', 'While'], 'A', '<i>the heavy rain</i>' + GIOI + ' Nghĩa “mặc dù” → <b>Despite</b>.'),
      fill('___ it rained heavily, the outdoor concert continued.', ['Although', 'Despite', 'In spite of', 'Because of'], 'A', '<i>it rained heavily</i> có V chính <i>rained</i>' + LIEN + ' Nghĩa “mặc dù” → <b>Although</b>.'),
      fill('The flight was cancelled ___ the storm.', ['because of', 'because', 'although', 'while'], 'A', '<i>the storm</i>' + GIOI + ' Nghĩa “vì” → <b>because of</b>.'),
      fill('The flight was cancelled ___ a storm was approaching.', ['because', 'because of', 'due to', 'despite'], 'A', '<i>a storm was approaching</i> có V chính <i>was approaching</i>' + LIEN + ' Nghĩa “vì” → <b>because</b>.'),
      fill('Please do not use your phone ___ the presentation.', ['during', 'while', 'although', 'because'], 'A', '<i>the presentation</i>' + GIOI + ' Nghĩa “trong suốt” → <b>during</b>.'),
      fill('Please do not use your phone ___ the manager is speaking.', ['while', 'during', 'despite', 'because of'], 'A', '<i>the manager is speaking</i> có V chính <i>is speaking</i>' + LIEN + ' Nghĩa “trong khi” → <b>while</b>.'),

      // phần ➕ bổ sung
      kind('the report that Mr. Lee submitted yesterday', 'cum', 'Danh từ chính là <i>report</i>; <i>that Mr. Lee submitted yesterday</i> là mệnh đề quan hệ bổ nghĩa cho nó. <i>submitted</i> là V chính của mệnh đề quan hệ, không phải của cả câu → vẫn là cụm danh từ.'),
      kind('the products delivered to the warehouse', 'cum', '<i>delivered</i> đứng sau danh từ là V phụ (V3 rút gọn, Mốc 4), không phải V chính → cụm danh từ.'),
      fill('Please submit the monthly ___ report by Friday.', ['sales', 'sale', 'sold', 'selling'], 'A', 'Danh từ ghép <b>sales report</b> (báo cáo doanh số). <i>sales</i> là ngoại lệ luôn có -s.'),
      fill('The company offers a ___ training course for new staff.', ['three-day', 'three-days', 'three days', 'third-day'], 'A', 'Danh từ ghép: số + danh từ đứng trước danh từ chính thì danh từ đó ở <b>số ít</b>, có gạch nối → <b>three-day</b>.'),
      fill('___ employee must wear an ID badge.', ['Each', 'All', 'Several', 'Many'], 'A', '<i>employee</i> là số ít → <b>Each</b>. <i>All, Several, Many</i> đi với số nhiều.'),
      fill('We have received very ___ information about the event.', ['little', 'few', 'many', 'several'], 'A', '<i>information</i> không đếm được → <b>little</b>. <i>few, many, several</i> đi với danh từ số nhiều.'),
      fill('___ having little experience, Ms. Park was hired as a manager.', ['Despite', 'Although', 'Even though', 'Because'], 'A', 'Sau chỗ trống là <i>having…</i> (V-ing, không có V chính) → cần <b>giới từ</b>. Nghĩa “mặc dù” → <b>Despite</b>.'),
      fill('The event continued despite ___ it was raining heavily.', ['the fact that', 'that', 'of', 'the fact'], 'A', '<i>despite</i> là giới từ, muốn đi với câu (<i>it was raining</i>) phải thêm <b>the fact that</b>.')
    ]
  };

  /* ---------- Đề luyện Mốc 6: 30 câu dạng TOEIC Part 5 ---------- */
  var n = 0;
  function M6(q, opts, ans, why) {
    n++;
    return { src: 'Đề luyện Mốc 6 · câu ' + n, set: 'm6', n: n, lesson: ID, q: q, opts: opts, a: opts[L.indexOf(ans)], also: [], why: why, fixed: false };
  }
  var TRUOC_N = 'Đứng trước danh từ cần <b>tính từ</b>';
  var TRUOC_ADJ = 'Trong cụm danh từ, đứng trước tính từ / V-ing / V3 cần <b>trạng từ</b>';

  var DE6 = [
    M6('The ___ renovated lobby will reopen to guests next Monday.', ['newly', 'new', 'newness', 'renew'], 'A', 'Cụm danh từ: the + adv + V3 + N. ' + TRUOC_ADJ + ' → <b>newly</b>.'),
    M6('Ms. Ortiz gave a ___ presentation on the new budget.', ['detailed', 'detail', 'detailing', 'details'], 'A', TRUOC_N + ' <i>presentation</i>. Bài thuyết trình <b>được</b> làm chi tiết → <b>detailed</b>.'),
    M6('___ the sudden increase in costs, the project stayed within budget.', ['Despite', 'Although', 'Even though', 'Because'], 'A', '<i>the sudden increase in costs</i>' + GIOI + ' Nghĩa “mặc dù” → <b>Despite</b>.'),
    M6('___ costs increased suddenly, the project stayed within budget.', ['Although', 'Despite', 'In spite of', 'Due to'], 'A', '<i>costs increased suddenly</i> có V chính <i>increased</i>' + LIEN + ' Nghĩa “mặc dù” → <b>Although</b>.'),
    M6('The store will be closed ___ the national holiday.', ['during', 'while', 'although', 'unless'], 'A', '<i>the national holiday</i>' + GIOI + ' Nghĩa “trong suốt” → <b>during</b>.'),
    M6('Several ___ qualified candidates applied for the position.', ['highly', 'high', 'height', 'higher'], 'A', 'Cụm danh từ: lượng từ + adv + V3 + N. ' + TRUOC_ADJ + ' → <b>highly</b>.'),
    M6('The meeting was postponed ___ the director was ill.', ['because', 'because of', 'due to', 'owing to'], 'A', '<i>the director was ill</i> có V chính <i>was</i>' + LIEN + ' Các đáp án còn lại đều là giới từ → <b>because</b>.'),
    M6('The meeting was postponed ___ the director\'s illness.', ['because of', 'because', 'since', 'as'], 'A', '<i>the director\'s illness</i>' + GIOI + ' <i>because, since, as</i> đều là liên từ → <b>because of</b>.'),
    M6('Our ___ customer service team is available 24 hours a day.', ['experienced', 'experience', 'experiencing', 'experiences'], 'A', TRUOC_N + ': đội ngũ <b>có kinh nghiệm</b> → <b>experienced</b>.'),
    M6('Visitors must wear safety helmets ___ they are in the factory.', ['while', 'during', 'despite', 'because of'], 'A', '<i>they are in the factory</i> có V chính <i>are</i>' + LIEN + ' Nghĩa “trong khi” → <b>while</b>.'),
    M6('The CEO announced a ___ change in the company\'s strategy.', ['significant', 'significantly', 'signify', 'significance'], 'A', 'Sau <i>a</i> nên <i>change</i> là danh từ. ' + TRUOC_N + ' → <b>significant</b>.'),
    M6('The company\'s strategy changed ___ after the merger.', ['significantly', 'significant', 'signify', 'significance'], 'A', 'Câu đơn, <i>changed</i> là V chính. Bổ nghĩa cho động từ cần <b>trạng từ</b> → <b>significantly</b>.'),
    M6('___ its small size, the new office is very comfortable.', ['Despite', 'Although', 'Even though', 'Because'], 'A', '<i>its small size</i> (TTSH + adj + N)' + GIOI + ' Nghĩa “mặc dù” → <b>Despite</b>.'),
    M6('The ___ growing demand for electric cars has surprised analysts.', ['rapidly', 'rapid', 'rapidity', 'more rapid'], 'A', 'Cụm danh từ: the + adv + V-ing + N. ' + TRUOC_ADJ + ' → <b>rapidly</b>.'),
    M6('Flights were delayed ___ heavy fog at the airport.', ['due to', 'because', 'although', 'while'], 'A', '<i>heavy fog at the airport</i>' + GIOI + ' Nghĩa “vì” → <b>due to</b>.'),
    M6('All ___ documents should be sent to the legal department.', ['signed', 'signing', 'sign', 'signature'], 'A', 'Cụm danh từ: All + V3 + N. Tài liệu <b>được</b> ký → <b>signed</b>.'),
    M6('Mr. Kim was hired ___ he had little experience in sales.', ['even though', 'despite', 'in spite of', 'because of'], 'A', '<i>he had little experience</i> có V chính <i>had</i>' + LIEN + ' Nghĩa “mặc dù” → <b>even though</b>.'),
    M6('Mr. Kim was hired ___ his lack of experience in sales.', ['in spite of', 'even though', 'although', 'because'], 'A', '<i>his lack of experience</i>' + GIOI + ' Nghĩa “mặc dù” → <b>in spite of</b>.'),
    M6('The ___ results of the survey will be published next week.', ['final', 'finally', 'finalize', 'finality'], 'A', TRUOC_N + ' <i>results</i> → <b>final</b>.'),
    M6('This ___ priced laptop is popular with students.', ['reasonably', 'reasonable', 'reason', 'reasoning'], 'A', 'Cụm danh từ: this + adv + V3 + N. ' + TRUOC_ADJ + ' → <b>reasonably</b>.'),
    M6('The marketing team worked late ___ the deadline was approaching.', ['because', 'because of', 'due to', 'despite'], 'A', '<i>the deadline was approaching</i> có V chính <i>was approaching</i>' + LIEN + ' Nghĩa “vì” → <b>because</b>.'),
    M6('Employees can work from home ___ the renovation of the office.', ['during', 'while', 'when', 'although'], 'A', '<i>the renovation of the office</i>' + GIOI + ' Nghĩa “trong suốt” → <b>during</b>.'),
    M6('We received ___ complaints about the new software.', ['several', 'much', 'a little', 'every'], 'A', 'Lượng từ đứng đầu cụm danh từ. <i>complaints</i> là số nhiều đếm được → <b>several</b>. <i>much, a little</i> đi với danh từ không đếm được, <i>every</i> đi với số ít.'),
    M6('Please read ___ instructions carefully before using the machine.', ['these', 'this', 'that', 'a'], 'A', '<i>instructions</i> là số nhiều → <b>these</b>. <i>this, that, a</i> đi với danh từ số ít.'),
    M6('The ___ edition of the magazine will be released in May.', ['second', 'two', 'twice', 'secondly'], 'A', 'Đứng đầu cụm danh từ với nghĩa “ấn bản thứ hai” cần <b>số thứ tự</b> → <b>second</b>.'),
    M6('___ the bad weather, the delivery arrived on time.', ['In spite of', 'Although', 'Though', 'Because'], 'A', '<i>the bad weather</i>' + GIOI + ' Nghĩa “mặc dù” → <b>In spite of</b>.'),
    M6('The new branch opened ___ the company expanded into Asia.', ['after', 'during', 'despite', 'due to'], 'A', '<i>the company expanded</i> có V chính <i>expanded</i>' + LIEN + ' <i>after</i> dùng được với câu đơn; 3 đáp án còn lại chỉ đi với cụm danh từ → <b>after</b>.'),
    M6('The branch manager sent a ___ worded letter to the supplier.', ['strongly', 'strong', 'strength', 'strengthen'], 'A', 'Cụm danh từ: a + adv + V3 + N. ' + TRUOC_ADJ + ' → <b>strongly</b> (lá thư lời lẽ gay gắt).'),
    M6('Online sales rose by 20% ___ the holiday season.', ['during', 'while', 'although', 'because'], 'A', '<i>the holiday season</i>' + GIOI + ' Nghĩa “trong suốt” → <b>during</b>.'),
    M6('The restaurant is always busy ___ its prices are quite high.', ['although', 'despite', 'in spite of', 'because of'], 'A', '<i>its prices are quite high</i> có V chính <i>are</i>' + LIEN + ' Nghĩa “mặc dù” → <b>although</b>.')
  ];

  var GUIDE6 =
    '<p>Đề này kiểm tra <b>Mốc 6</b>: nhận ra câu đơn và cụm danh từ, rồi dùng nó để chọn từ. Có 2 dạng câu:</p>' +
    '<ol class="steps">' +
    '<li><b>Chỗ trống nằm trong cụm danh từ:</b> nhìn từ đứng ngay sau. Sau là danh từ → <b>tính từ</b> (a <b>detailed</b> presentation). Sau là tính từ / V-ing / V3 → <b>trạng từ</b> -ly (the <b>newly</b> renovated lobby). Chỗ trống đứng đầu cụm (a / the, TTSH, số đếm / số thứ tự, lượng từ, this / these) → chọn theo danh từ chính số ít hay số nhiều.</li>' +
    '<li><b>Chỗ trống đứng đầu một vế (liên từ hay giới từ):</b> nhìn phần sau chỗ trống tới dấu phẩy hoặc hết câu. Có V chính → <b>liên từ</b> (because, although, even though, while). Không có V chính, chỉ là cụm danh từ → <b>giới từ</b> (because of, due to, despite, in spite of, during).</li>' +
    '<li><b>Soát nghĩa:</b> vì (because / because of), mặc dù (although / despite), trong khi (while / during).</li>' +
    '<li>Câu đã có V chính mà chỗ trống bổ nghĩa cho động từ → <b>trạng từ</b>: Profits rose <b>sharply</b>.</li>' +
    '</ol>';


  /* ---------- Bài tập trên lớp: phân loại 60 câu (ảnh user gửi 06/12/2026) ----------
     Đáp án do Claude giải; đã đối chiếu với đáp án câu 1–30 trong vở (lệch ở câu 2, 10, 13, 21). */
  var C = 'cau', N = 'cum';
  var PL = [
    [1, 'A breathtaking view', N, 'a + adj + N. Không có V chính.'],
    [2, 'The cat is sleeping on the sofa', C, 'Có V chính <i>is sleeping</i> (chủ ngữ <i>The cat</i>). ⚠️ Vở ghi câu này là cụm danh từ, nhưng <i>is sleeping</i> là động từ được chia nên đây là câu đơn.'],
    [3, 'Potential risks', N, 'adj + N số nhiều. Không có V chính.'],
    [4, 'The rising sun', N, '<i>rising</i> đứng trước danh từ là V-ing làm tính từ (V phụ), không phải V chính.'],
    [5, 'He works as a software engineer', C, 'Có V chính <i>works</i>.'],
    [6, 'High-quality products', N, 'Tính từ ghép <i>high-quality</i> + N số nhiều. Không có V chính.'],
    [7, 'Practice makes perfect', C, '<i>Practice</i> là danh từ làm chủ ngữ, <i>makes</i> là V chính (có -s vì chủ ngữ số ít).'],
    [8, 'A significant increase', N, 'Sau <i>a</i> + tính từ nên <i>increase</i> là danh từ. Không có V chính.'],
    [9, 'She speaks English fluently', C, 'Có V chính <i>speaks</i>.'],
    [10, 'His frustrated staff', N, 'TTSH + V3 làm tính từ + N. Không có V chính. ⚠️ Vở ghi câu này là câu đơn, nhưng <i>frustrated</i> đứng trước danh từ <i>staff</i> nên chỉ là tính từ.'],
    [11, 'Environmental protection', N, 'adj + N. Không có V chính.'],
    [12, 'Water boils at 100 degrees Celsius', C, 'Có V chính <i>boils</i>.'],
    [13, 'The coffee smells delicious', C, 'Có V chính <i>smells</i> (động từ nối, đi với tính từ <i>delicious</i>, giống <i>is delicious</i>). ⚠️ Vở ghi câu này là cụm danh từ.'],
    [14, 'An exciting match', N, 'an + V-ing làm tính từ + N. Không có V chính.'],
    [15, 'Social media platforms', N, 'adj + danh từ ghép (<i>media platforms</i>). Không có V chính.'],
    [16, 'Learning a new language takes time', C, '<i>Learning a new language</i> là chủ ngữ (V-ing làm danh từ), <i>takes</i> là V chính.'],
    [17, 'A long-term relationship', N, 'a + tính từ ghép + N. Không có V chính.'],
    [18, 'They visited the museum yesterday', C, 'Có V chính <i>visited</i>.'],
    [19, 'Renewable energy sources', N, 'adj + danh từ ghép (<i>energy sources</i>). Không có V chính.'],
    [20, 'A broken vase', N, 'a + V3 làm tính từ + N (bình <b>bị</b> vỡ). Không có V chính.'],
    [21, 'The sun rises in the east.', C, 'Có V chính <i>rises</i>, câu còn có dấu chấm cuối. ⚠️ Vở lúc đầu ghi câu đơn rồi gạch đi chuyển sang cụm danh từ; đáp án đúng là câu đơn.'],
    [22, 'Effective communication skills', N, 'adj + danh từ ghép (<i>communication skills</i>). Không có V chính.'],
    [23, 'Modern infrastructure', N, 'adj + N. Không có V chính.'],
    [24, 'The city is very crowded at night', C, 'Có V chính <i>is</i>; <i>crowded</i> ở đây là tính từ sau <i>be</i>.'],
    [25, 'Academic performance', N, 'adj + N. Không có V chính.'],
    [26, 'A professional environment', N, 'a + adj + N. Không có V chính.'],
    [27, 'I finished my homework early', C, 'Có V chính <i>finished</i>.'],
    [28, 'Detailed information', N, 'V3 làm tính từ + N không đếm được. Không có V chính.'],
    [29, 'modern technology', N, 'adj + N. Không có V chính.'],
    [30, 'Healthy lifestyle', N, 'adj + N. Không có V chính.'],
    [31, 'Music helps me relax', C, 'Có V chính <i>helps</i>; <i>relax</i> chỉ là V nguyên sau <i>help + O</i>.'],
    [32, 'A simplified lesson', N, 'a + V3 làm tính từ + N (bài học <b>được</b> đơn giản hóa).'],
    [33, 'The excited students', N, 'the + V3 làm tính từ + N (học sinh <b>cảm thấy</b> hào hứng).'],
    [34, 'Financial stability', N, 'adj + N. Không có V chính.'],
    [35, 'Plants need water and sunlight', C, 'Có V chính <i>need</i>.'],
    [36, 'The ultimate goal', N, 'the + adj + N. Không có V chính.'],
    [37, 'A boring movie', N, 'a + V-ing làm tính từ + N (phim <b>gây</b> chán).'],
    [38, 'Personal development', N, 'adj + N. Không có V chính.'],
    [39, 'Health is more important than wealth', C, 'Có V chính <i>is</i>.'],
    [40, 'Customer satisfaction', N, 'Danh từ ghép N + N. Không có V chính.'],
    [41, 'We are working on a new project', C, 'Có V chính <i>are working</i>.'],
    [42, 'A wide range of choice', N, 'a + adj + N, phía sau có cụm giới từ <i>of choice</i> bổ nghĩa. Không có V chính.'],
    [43, 'An innovative idea', N, 'an + adj + N. Không có V chính.'],
    [44, 'He enjoys reading books', C, 'Có V chính <i>enjoys</i>; <i>reading books</i> là tân ngữ.'],
    [45, 'Cultural diversity', N, 'adj + N. Không có V chính.'],
    [46, 'Exercise improves your physical health', C, '<i>Exercise</i> là danh từ làm chủ ngữ, <i>improves</i> là V chính.'],
    [47, 'The weather is very pleasant today', C, 'Có V chính <i>is</i>.'],
    [48, 'Daily routine', N, 'adj + N. Không có V chính.'],
    [49, 'My brother plays the guitar well', C, 'Có V chính <i>plays</i>.'],
    [50, 'The closed door', N, 'the + V3 làm tính từ + N (cửa <b>bị</b> đóng).'],
    [51, 'They went to the beach last weekend', C, 'Có V chính <i>went</i>.'],
    [52, 'Time management', N, 'Danh từ ghép N + N. Không có V chính.'],
    [53, 'A strategic plan', N, 'Sau <i>a</i> + tính từ nên <i>plan</i> là danh từ. Không có V chính.'],
    [54, 'Birds fly south for the winter', C, 'Có V chính <i>fly</i>.'],
    [55, 'Technology changes our lives', C, '<i>changes</i> ở đây là V chính (chủ ngữ <i>Technology</i>, tân ngữ <i>our lives</i>), không phải danh từ số nhiều.'],
    [56, 'The movie starts at 8 PM', C, 'Có V chính <i>starts</i>.'],
    [57, 'I need some help with this task', C, 'Có V chính <i>need</i>.'],
    [58, 'She bought a new dress', C, 'Có V chính <i>bought</i>.'],
    [59, 'My developing country', N, 'TTSH + V-ing làm tính từ + N (đất nước <b>đang</b> phát triển).'],
    [60, 'A revised document', N, 'a + V3 làm tính từ + N (tài liệu <b>được</b> sửa).']
  ];
  var PHANLOAI = PL.map(function (r) {
    return {
      src: 'Bài phân loại · câu ' + r[0], set: 'phanloai', n: r[0], lesson: ID,
      q: '<b>' + r[1] + '</b> là…', opts: ['Câu đơn', 'Cụm danh từ'],
      a: r[2] === C ? 'Câu đơn' : 'Cụm danh từ', also: [], why: r[3], fixed: true
    };
  });
  var GUIDE_PL =
    '<p>Bài tập trên lớp: phân loại 60 cụm từ / câu. Mỗi câu chỉ cần trả lời một câu hỏi:</p>' +
    '<ol class="steps">' +
    '<li><b>Có động từ được chia không?</b> (có thì, đi với chủ ngữ: <i>is sleeping, works, makes, finished, smells…</i>) Có → <b>câu đơn</b>.</li>' +
    '<li><b>Không có</b>, chỉ có danh từ và các từ đứng trước bổ nghĩa (a / the / my, tính từ, V-ing, V3) → <b>cụm danh từ</b>.</li>' +
    '<li><b>Bẫy 1:</b> V-ing / V3 đứng <b>trước danh từ</b> chỉ là tính từ: <i>the rising sun, a broken vase, his frustrated staff</i> → cụm danh từ.</li>' +
    '<li><b>Bẫy 2:</b> từ vừa là danh từ vừa là động từ. <i>Technology <b>changes</b> our lives</i>: sau chủ ngữ, có tân ngữ → V chính. <i>Practice <b>makes</b> perfect</i>: <i>Practice</i> là chủ ngữ.</li>' +
    '<li><b>Bẫy 3:</b> động từ nối <i>smell, look, seem, become</i> + tính từ vẫn là V chính: <i>The coffee <b>smells</b> delicious</i> → câu đơn.</li>' +
    '</ol>' +
    '<p class="tip">⚠️ Đáp án câu 1–30 trong vở lệch với đáp án ở đây ở 4 câu: <b>2, 13, 21</b> là câu đơn (vở ghi cụm danh từ), <b>10</b> là cụm danh từ (vở ghi câu đơn). Xem giải thích ở từng câu; bạn nên hỏi lại cô cho chắc.</p>';

  G.LESSONS.push(LESSON);
  DE6.forEach(function (q) { LESSON.questions.push(q); });

  // Đặt đề luyện Mốc 6 ngay sau đề luyện Mốc 2
  var SET6 = { id: 'm6', icon: '🧱', title: 'Đề luyện Mốc 6: Câu đơn hay cụm danh từ', short: 'Dạng câu TOEIC Part 5', questions: DE6, guide: GUIDE6 };
  var at = 0;
  for (var i = 0; i < G.SETS.length; i++) if (G.SETS[i].id === 'm2') at = i + 1;
  G.SETS.splice(at, 0, SET6, {
    id: 'phanloai', icon: '🔎', title: 'Bài tập trên lớp: Câu đơn hay cụm danh từ', short: 'Đúng thứ tự như đề gốc',
    questions: PHANLOAI, guide: GUIDE_PL
  });
})();
