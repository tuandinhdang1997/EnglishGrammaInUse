/* Nội dung bài học + ngân hàng câu hỏi. Đáp án đúng luôn ghi ở trường `a`. */
(function () {
  'use strict';

  // Câu hỏi phân loại nội / ngoại động từ
  function cls(word, nghia, loai, why) {
    return {
      q: '<b>' + word + '</b> <span class="vi">(' + nghia + ')</span> là…',
      opts: ['Nội động từ', 'Ngoại động từ'],
      a: loai === 'noi' ? 'Nội động từ' : 'Ngoại động từ',
      why: why,
      fixed: true
    };
  }
  // Câu hỏi nhận biết chủ động / bị động
  function cdbd(form, loai, why) {
    return {
      q: '<b>' + form + '</b> là…',
      opts: ['Chủ động', 'Bị động'],
      a: loai === 'cd' ? 'Chủ động' : 'Bị động',
      why: why,
      fixed: true
    };
  }

  var LESSONS = [
    /* ------------------------------------------------------------ BÀI 1 */
    {
      id: 1,
      icon: '🌱',
      title: 'Nội động từ & Ngoại động từ',
      short: 'Động từ nào cần tân ngữ, động từ nào không',
      date: 'Vở ghi 26/10/2026',
      sections: [
        {
          title: 'Ý tưởng chính',
          html:
            '<div class="duo">' +
            '<div class="box sky"><h4>Ngoại động từ</h4><p>Hành động <b>tác động lên người hoặc vật khác</b>, nên phía sau <b>phải có tân ngữ</b>. Thiếu tân ngữ thì câu bị cụt.</p>' +
            '<p class="ex">I buy… <span class="vi">mua <b>cái gì</b>?</span><br>→ I buy <u>a car</u>. ✅</p></div>' +
            '<div class="box mint"><h4>Nội động từ</h4><p>Hành động <b>tự xảy ra</b>, không tác động lên ai hay cái gì. Câu đã đủ nghĩa mà không cần thêm gì phía sau.</p>' +
            '<p class="ex">He sleeps. ✅<br>The train arrived. ✅</p></div>' +
            '</div>' +
            '<p>Sau nội động từ chỉ thêm được thông tin trả lời câu hỏi <b>ở đâu / khi nào / như thế nào</b>: <i>The train arrived <u>at 9 a.m.</u></i></p>'
        },
        {
          title: 'Cách thử trong 3 giây',
          html:
            '<ol class="steps"><li><b>Dịch nghĩa</b> động từ.</li>' +
            '<li>Hỏi: <b>“động từ + cái gì / ai?”</b></li>' +
            '<li>Câu hỏi nghe hợp lý → <span class="tag sky">Ngoại</span>. Nghe vô lý → <span class="tag mint">Nội</span>.</li>' +
            '<li>⚠️ <b>Đừng hỏi xuyên qua giới từ.</b> Ta nói <i>wait <u>for</u> the bus</i>, nhưng không nói được “wait cái gì”, nên <i>wait</i> là <b>nội</b> động từ.</li></ol>' +
            '<table><tr><th>Động từ</th><th>Hỏi thử</th><th>Loại</th></tr>' +
            '<tr><td>buy (mua)</td><td>mua cái gì? ✔</td><td>Ngoại</td></tr>' +
            '<tr><td>fix (sửa)</td><td>sửa cái gì? ✔</td><td>Ngoại</td></tr>' +
            '<tr><td>happen (xảy ra)</td><td>xảy ra cái gì? ✘</td><td><b>Nội</b></td></tr>' +
            '<tr><td>go (đi)</td><td>✘ (phải nói go <u>to</u> school)</td><td><b>Nội</b></td></tr>' +
            '<tr><td>agree (đồng ý)</td><td>✘ (phải nói agree <u>with</u> you)</td><td><b>Nội</b></td></tr></table>'
        },
        {
          title: 'Vì sao phải học? Vì nội động từ KHÔNG có bị động',
          html:
            '<p class="wrong">❌ The accident <b>was happened</b> yesterday.</p>' +
            '<p class="right">✅ The accident <b>happened</b> yesterday.</p>' +
            '<p class="tip">💡 Đây là nền tảng của Bài 3 (chủ động / bị động).</p>'
        },
        {
          title: 'Nhóm từ cần thuộc',
          html:
            '<p><span class="tag mint">Nội</span> happen, occur (xảy ra), take place (diễn ra), arrive, go, come, stay, appear, disappear, exist (tồn tại), rise (tăng), fall (giảm), remain (vẫn còn), wait, agree, reply, respond, participate (tham gia), sleep, cry, smile, laugh</p>' +
            '<p><span class="tag sky">Ngoại</span> buy, send, fix, build, cut, receive, discuss, attend (tham dự), approve (phê duyệt), complete, raise (nâng lên), review, submit (nộp), hire (thuê), announce (thông báo)</p>' +
            '<table><tr><th>Cặp bẫy</th><th>Loại</th><th>Ví dụ</th></tr>' +
            '<tr><td><b>rise</b> (tự tăng)</td><td>Nội</td><td>Prices <b>rose</b> by 5%.</td></tr>' +
            '<tr><td><b>raise</b> (nâng lên)</td><td>Ngoại</td><td>The company <b>raised</b> prices.</td></tr></table>' +
            '<p class="tip">💡 Ngoại động từ có tân ngữ đứng <b>ngay sau</b>, không chen giới từ vào giữa: ❌ <i>discuss <s>about</s> the plan</i>, ❌ <i>attend <s>to</s> the meeting</i>.</p>' +
            '<p class="tip">💡 Một số từ dùng được cả hai kiểu: open, start, begin, run, read, increase. Ví dụ: <i>The store <b>opens</b> at 8</i> (nội), <i>She <b>opens</b> the door</i> (ngoại).</p>'
        },
        {
          title: '⚠️ Chú ý: đuôi -ing / -ed KHÔNG cho biết nội hay ngoại',
          html:
            '<p>Dễ nhầm: ❌ <i>“nội động từ là V-ing, ngoại động từ là V-ed / V3”</i>. Sai! Động từ nào cũng có đủ các dạng:</p>' +
            '<table><tr><th>Động từ</th><th>Loại</th><th>V-ing</th><th>V3</th></tr>' +
            '<tr><td>arrive</td><td><b>Nội</b></td><td>arriving</td><td>arrived</td></tr>' +
            '<tr><td>rise</td><td><b>Nội</b></td><td>rising</td><td>risen</td></tr>' +
            '<tr><td>send</td><td><b>Ngoại</b></td><td>sending</td><td>sent</td></tr>' +
            '<tr><td>raise</td><td><b>Ngoại</b></td><td>raising</td><td>raised</td></tr></table>' +
            '<p>Muốn biết nội hay ngoại thì xét <b>nghĩa</b> (hỏi “V + cái gì / ai?”), không nhìn đuôi.</p>' +
            '<p class="tip">💡 Chiều ngược lại thì dùng được: <b>biết loại → đoán được dạng</b>. Xem quy trình 3 bước ở Bài 2.</p>'
        },
        {
          title: 'Ghi chú về vở của bạn',
          html:
            '<p>Ở bài tập ngày 9/11, bạn xếp <b>go, stay, appear</b> vào cột ngoại động từ và bị gạch ✗. Cô cũng ghi <b>arrive, run, happen</b> là nội động từ. Cả 6 từ này đều là <b>nội</b> động từ.</p>' +
            '<p>Trong vở, <b>laugh</b> được chữa thành ngoại động từ. Thông thường <i>laugh</i> là <b>nội</b>: người ta nói <i>laugh <u>at</u> someone</i>, phải có <i>at</i>. Bạn nên hỏi lại cô chỗ này.</p>'
        }
      ],
      questions: [
        cls('receive', 'nhận', 'ngoai', 'Hỏi “nhận cái gì?” là hợp lý, ví dụ receive <u>an email</u>.'),
        cls('exist', 'tồn tại', 'noi', '“Tồn tại cái gì?” nghe vô lý.'),
        cls('discuss', 'thảo luận', 'ngoai', 'discuss <u>the plan</u>. Không viết “discuss about”.'),
        cls('arrive', 'đến', 'noi', 'Phải nói arrive <u>at</u>/<u>in</u>, nên arrive là nội động từ.'),
        cls('raise', 'nâng lên', 'ngoai', 'raise <u>prices</u>: nâng cái gì đó lên.'),
        cls('rise', 'tăng lên', 'noi', 'Giá tự tăng, không tác động lên cái gì.'),
        cls('occur', 'xảy ra', 'noi', '“Xảy ra cái gì?” nghe vô lý.'),
        cls('attend', 'tham dự', 'ngoai', 'attend <u>the meeting</u>, không có giới từ chen giữa.'),
        cls('reply', 'trả lời', 'noi', 'Phải nói reply <u>to</u> an email.'),
        cls('complete', 'hoàn thành', 'ngoai', 'complete <u>the task</u>.'),
        cls('participate', 'tham gia', 'noi', 'Phải nói participate <u>in</u> something.'),
        cls('hire', 'thuê, tuyển', 'ngoai', 'hire <u>new staff</u>.'),
        cls('remain', 'vẫn còn', 'noi', 'Hàng còn lại, không tác động lên cái gì.'),
        cls('happen', 'xảy ra', 'noi', '“Xảy ra cái gì?” nghe vô lý.'),
        {
          q: 'The meeting ___ on Monday.',
          opts: ['occurred', 'was occurred'],
          a: 'occurred',
          why: '<i>occur</i> là nội động từ nên không có bị động.'
        },
        {
          q: 'Sales ___ last month.',
          opts: ['rose', 'were risen'],
          a: 'rose',
          why: '<i>rise</i> là nội động từ nên không có bị động.'
        },
        {
          q: 'We will discuss ___ tomorrow.',
          opts: ['the plan', 'about the plan'],
          a: 'the plan',
          why: '<i>discuss</i> là ngoại động từ, tân ngữ đứng ngay sau, không cần <i>about</i>.'
        },
        {
          q: 'The manager ___ salaries this year.',
          opts: ['raised', 'rose'],
          a: 'raised',
          why: 'Phía sau có tân ngữ <i>salaries</i>, nên cần ngoại động từ <i>raise</i>.'
        },
        {
          q: 'Many problems ___ after the update.',
          opts: ['appeared', 'were appeared'],
          a: 'appeared',
          why: '<i>appear</i> là nội động từ nên không có bị động.'
        },
        {
          q: 'Mr. Park will ___ at 10 a.m.',
          opts: ['arrive', 'be arrived'],
          a: 'arrive',
          why: '<i>arrive</i> là nội động từ nên không có bị động.'
        }
      ]
    },

    /* ------------------------------------------------------------ BÀI 2 */
    {
      id: 2,
      icon: '🌿',
      title: 'Phân từ: V-ing hay V3',
      short: 'Chọn rising hay risen, tiring hay tired',
      date: 'Vở ghi 26/10/2026',
      sections: [
        {
          title: 'Chuyện gì đang xảy ra?',
          html:
            '<p>Động từ có thể <b>đổi dạng để làm tính từ</b>, đứng trước danh từ để mô tả nó:</p>' +
            '<p class="ex">a <b>broken</b> window: cửa sổ <b>bị vỡ</b><br>a <b>growing</b> company: công ty <b>đang phát triển</b></p>' +
            '<p class="tip">💡 V3 là cột 3 trong bảng động từ bất quy tắc, vở gọi là <b>P2</b>. Động từ có quy tắc thì V3 chính là dạng <b>-ed</b>.</p>'
        },
        {
          title: 'Quy tắc: danh từ tự làm hay bị làm?',
          html:
            '<div class="duo">' +
            '<div class="box mint"><h4>Tự làm → V-ing</h4><p class="ex"><b>rising</b> prices<br><span class="vi">giá <b>tự</b> tăng</span></p></div>' +
            '<div class="box coral"><h4>Bị / được làm → V3</h4><p class="ex"><b>edited</b> news<br><span class="vi">tin tức <b>được</b> biên tập</span></p></div>' +
            '</div>' +
            '<ol class="steps"><li><b>Dịch</b> động từ.</li><li>Xét quan hệ giữa danh từ và động từ: danh từ <b>tự làm</b> hay <b>bị / được làm</b>?</li><li>Tự làm → <b>V-ing</b>. Bị / được làm → <b>V3</b>.</li></ol>'
        },
        {
          title: 'Nối với Bài 1: nội động từ thì dùng V-ing',
          html:
            '<p>Nội động từ không có bị động, nên chẳng ai “bị” làm nó cả. Vì vậy khi đứng trước danh từ, nó gần như <b>luôn ở dạng V-ing</b>:</p>' +
            '<p class="ex"><b>rising</b> costs · the <b>remaining</b> items · <b>existing</b> customers</p>'
        },
        {
          title: '⚠️ Chú ý: quy trình 3 bước chọn dạng động từ',
          html:
            '<p>Đuôi -ing / -ed <b>không</b> cho biết nội hay ngoại. Nhưng <b>biết loại động từ thì chọn được dạng</b>:</p>' +
            '<div class="flow">' +
            '<div class="node">B1. Xác định động từ là <b>nội</b> hay <b>ngoại</b> (dựa vào nghĩa: “V + cái gì / ai?”)</div>' +
            '<div class="split">' +
            '<div class="col"><div class="node mint head"><b>NỘI ĐT</b><br>Hành động chỉ có 1 bên, không ai “bị” làm<br>→ <b>không có bị động</b></div>' +
            '<div class="node mint">Đứng cạnh danh từ → <b>V-ing</b><br><i><b>rising</b> prices</i><br>Làm V chính → <b>chủ động</b><br><i>Prices <b>rose</b>.</i></div></div>' +
            '<div class="col"><div class="node coral head"><b>NGOẠI ĐT</b><br>Hành động có 2 bên: người làm và cái bị làm<br>→ xét danh từ <b>tự làm</b> hay <b>bị làm</b></div>' +
            '<div class="node sky"><b>Tự làm</b> → V-ing / chủ động<br><i>The manager <b>is reviewing</b> the file.</i></div>' +
            '<div class="or">hoặc</div>' +
            '<div class="node sun"><b>Bị làm</b> → V3 / bị động<br><i>the <b>reviewed</b> file · The file <b>was reviewed</b>.</i></div></div>' +
            '</div></div>' +
            '<p class="tip">💡 <b>Ghi chú 1. Phân vân tự làm hay bị làm?</b> Nhìn <b>phía sau chỗ trống</b>: có danh từ → tự làm → V-ing / chủ động (<i>employees <b>submitting</b> <u>reports</u></i>). Không có danh từ (giới từ, trạng từ, thời gian, hết câu) → bị làm → V3 / bị động (<i>the report <b>submitted</b> <u>yesterday</u></i>).</p>' +
            '<p class="tip">💡 <b>Ghi chú 2. Câu đã có động từ chính chưa?</b> Chưa có → chỗ trống là V chính → chia thì (<i>rose</i>, <i>was reviewed</i>). Có rồi → chỗ trống đứng cạnh danh từ → chỉ chọn V-ing hoặc V3 (<i>rising prices</i>, <i>the reviewed file</i>). Đây là Bài 4 (V chính / V phụ).</p>' +
            '<p class="tip">💡 <b>Thì hoàn thành:</b> <i>have / has / had + V3</i> là <b>chủ động</b>, dùng được cho cả nội lẫn ngoại (<i>The guests <b>have arrived</b></i>, <i>She <b>has sent</b> the email</i>). Còn <i>be + V3</i> là bị động, chỉ ngoại ĐT mới có: ❌ <i>The guests were arrived</i>.</p>' +
            '<p class="tip">⚠️ <b>Ngoại lệ:</b> vài nội ĐT có V3 đứng cạnh danh từ với nghĩa “đã xong rồi”: <i><b>fallen</b> leaves</i> (lá đã rụng), <i><b>retired</b> employees</i> (nhân viên đã nghỉ hưu). Rất ít, gặp thì học thuộc.</p>'
        },
        {
          title: 'Từ chỉ cảm xúc: -ing hay -ed?',
          html:
            '<div class="duo">' +
            '<div class="box sun"><h4>-ing: thứ GÂY RA cảm giác</h4><p class="ex">a <b>tiring</b> job<br><span class="vi">công việc làm người ta mệt</span></p></div>' +
            '<div class="box sky"><h4>-ed: người CẢM THẤY</h4><p class="ex">I am <b>tired</b>.<br><span class="vi">tôi thấy mệt</span></p></div>' +
            '</div>' +
            '<table><tr><th>Thường gặp dạng -ing</th><th>Nghĩa</th></tr>' +
            '<tr><td>shocking</td><td>gây sốc</td></tr><tr><td>tiring</td><td>gây mệt</td></tr>' +
            '<tr><td>disturbing</td><td>gây phiền</td></tr><tr><td>distracting</td><td>gây xao nhãng</td></tr>' +
            '<tr><td>challenging</td><td>đầy thử thách</td></tr><tr><td>worrying</td><td>đáng lo</td></tr>' +
            '<tr><td>rewarding</td><td>đáng làm, xứng đáng</td></tr><tr><td>demanding</td><td>đòi hỏi cao</td></tr>' +
            '<tr><td>pleasing</td><td>dễ chịu (a pleasing scent)</td></tr><tr><td>convincing</td><td>thuyết phục</td></tr>' +
            '<tr><td>promising</td><td>đầy hứa hẹn</td></tr><tr><td>inviting</td><td>hấp dẫn, mời gọi</td></tr>' +
            '<tr><td>remaining</td><td>còn lại</td></tr></table>' +
            '<table><tr><th>Thường gặp dạng -ed</th><th>Nghĩa</th></tr>' +
            '<tr><td>complicated</td><td>phức tạp</td></tr>' +
            '<tr><td>motivated</td><td><b>có động lực</b> <span class="vi">(vở ghi “truyền cảm hứng” là chưa đúng; “truyền cảm hứng” là inspiring)</span></td></tr>' +
            '<tr><td>distinguished</td><td>xuất sắc, lỗi lạc</td></tr></table>' +
            '<p class="tip">💡 Cấu trúc: <b>be pleased to + V</b>. Ví dụ: <i>I am <b>pleased</b> to help you.</i></p>'
        }
      ],
      questions: [
        { q: 'Please check the ___ schedule.', opts: ['updated', 'updating'], a: 'updated', why: 'Lịch <b>được</b> cập nhật → V3.' },
        { q: 'The company is worried about ___ costs.', opts: ['increasing', 'increased'], a: 'increasing', why: 'Chi phí <b>tự</b> tăng → V-ing.' },
        { q: 'This is a very ___ project.', opts: ['challenging', 'challenged'], a: 'challenging', why: 'Dự án <b>gây ra</b> thử thách → -ing.' },
        { q: 'The ___ products were returned.', opts: ['damaged', 'damaging'], a: 'damaged', why: 'Hàng <b>bị</b> hư hỏng → V3.' },
        { q: 'All ___ tickets will be sold online.', opts: ['remaining', 'remained'], a: 'remaining', why: '<i>remain</i> là nội động từ → V-ing.' },
        { q: 'The employees feel very ___.', opts: ['motivated', 'motivating'], a: 'motivated', why: 'Người <b>cảm thấy</b> có động lực → -ed.' },
        { q: 'She made a ___ argument.', opts: ['convincing', 'convinced'], a: 'convincing', why: 'Lập luận <b>gây ra</b> sự thuyết phục → -ing.' },
        { q: 'I was ___ by the news.', opts: ['shocked', 'shocking'], a: 'shocked', why: 'Tôi <b>cảm thấy</b> sốc → -ed.' },
        { q: 'Please read the ___ file.', opts: ['attached', 'attaching'], a: 'attached', why: 'Tệp <b>được</b> đính kèm → V3.' },
        { q: 'We need to solve the ___ problems first.', opts: ['existing', 'existed'], a: 'existing', why: '<i>exist</i> là nội động từ → V-ing.' },
        { q: 'It was a long and ___ day.', opts: ['tiring', 'tired'], a: 'tiring', why: 'Ngày dài <b>gây ra</b> mệt mỏi → -ing.' },
        { q: 'Please sign the ___ contract.', opts: ['revised', 'revising'], a: 'revised', why: 'Hợp đồng <b>được</b> sửa đổi → V3.' },
        { q: 'There is a ___ demand for electric cars.', opts: ['growing', 'grown'], a: 'growing', why: 'Nhu cầu <b>tự</b> tăng → V-ing.' },
        { q: 'Our staff are ___ to help you.', opts: ['pleased', 'pleasing'], a: 'pleased', why: 'Cấu trúc <b>be pleased to + V</b>: người cảm thấy vui → -ed.' },
        { q: 'The application process is quite ___.', opts: ['complicated', 'complicating'], a: 'complicated', why: '<i>complicated</i> (phức tạp) là từ thường dùng dạng -ed.' },
        { q: 'She is a very ___ candidate for the job.', opts: ['promising', 'promised'], a: 'promising', why: 'Ứng viên <b>đầy hứa hẹn</b> → promising.' }
      ]
    },

    /* ------------------------------------------------------------ BÀI 3 */
    {
      id: 3,
      icon: '🌳',
      title: 'Chủ động & Bị động',
      short: 'Nhìn là biết câu chủ động hay bị động',
      date: 'Vở ghi 09/11/2026',
      sections: [
        {
          title: 'Ý tưởng chính',
          html:
            '<div class="duo">' +
            '<div class="box mint"><h4>Chủ động</h4><p>Chủ ngữ <b>tự làm</b> hành động.</p><p class="ex">The manager <b>signed</b> the contract.</p></div>' +
            '<div class="box coral"><h4>Bị động</h4><p>Chủ ngữ <b>bị / được</b> làm.</p><p class="ex">The contract <b>was signed</b> by the manager.</p></div>' +
            '</div>' +
            '<p class="formula">Bị động = <b>be + V3</b></p>' +
            '<h4>➕ Bổ sung: đổi câu chủ động sang bị động trong 3 bước</h4>' +
            '<ol class="steps"><li><b>Tân ngữ</b> của câu chủ động lên làm <b>chủ ngữ</b> (<i>the contract</i>).</li>' +
            '<li>Động từ đổi thành <b>be + V3</b>. <b>be</b> chia theo <b>thì</b> của động từ cũ và theo <b>chủ ngữ mới</b> (signed → <b>was</b> signed).</li>' +
            '<li>Chủ ngữ cũ thành <b>by + người làm</b>. Có thể bỏ nếu không cần biết ai làm (<i>by people, by someone</i>).</li></ol>' +
            '<p class="tip">💡 Vì bước 1 cần có tân ngữ, nên <b>chỉ ngoại động từ mới có bị động</b>. Nội động từ (happen, occur, arrive, rise…) không bao giờ bị động (Mốc 1).</p>'
        },
        {
          title: 'Nhìn dạng động từ là biết',
          html:
            '<table><tr><th>Dạng</th><th>Ví dụ</th><th>Loại</th></tr>' +
            '<tr><td>V nguyên thể / V-s / V-es</td><td>play, takes</td><td>Chủ động</td></tr>' +
            '<tr><td>V quá khứ</td><td>went, wrote</td><td>Chủ động</td></tr>' +
            '<tr><td>be + <b>V-ing</b></td><td>is watching</td><td>Chủ động</td></tr>' +
            '<tr class="bd"><td>be + <b>V3</b></td><td>was sent</td><td><b>Bị động</b></td></tr>' +
            '<tr class="bd"><td>be + <b>being + V3</b></td><td>is being made</td><td><b>Bị động</b></td></tr>' +
            '<tr><td>have/has/had + V3</td><td>had broken</td><td>Chủ động</td></tr>' +
            '<tr class="bd"><td>have/has/had + <b>been + V3</b></td><td>has been reviewed</td><td><b>Bị động</b></td></tr>' +
            '<tr><td>have/has/had + been + V-ing</td><td>had been working</td><td>Chủ động</td></tr>' +
            '<tr><td>will/can/must… + V</td><td>will send</td><td>Chủ động</td></tr>' +
            '<tr class="bd"><td>will/can/must… + <b>be + V3</b></td><td>will be bought</td><td><b>Bị động</b></td></tr>' +
            '<tr class="bd"><td>will/can/must… + <b>have been + V3</b></td><td>should have been sent</td><td><b>Bị động</b></td></tr></table>' +
            '<div class="box sun"><h4>💡 Mẹo nhớ nhanh: chỉ nhìn 2 chữ CUỐI của cụm động từ</h4>' +
            '<p>Cụm động từ có thể dài (<i>should have been sent</i>), nhưng bạn chỉ cần nhìn <b>2 chữ cuối cùng</b>:</p>' +
            '<p class="formula">dạng của <b>be</b> + <b>V3</b> → BỊ ĐỘNG</p>' +
            '<p>Dạng của <b>be</b> gồm: be, am, is, are, was, were, <b>been</b>, <b>being</b>. <b>Mọi trường hợp khác → CHỦ ĐỘNG.</b></p>' +
            '<table><tr><th>Cụm động từ</th><th>2 chữ cuối</th><th>Kết luận</th></tr>' +
            '<tr class="bd"><td>was sent</td><td><b>was</b> + V3</td><td>Bị động</td></tr>' +
            '<tr class="bd"><td>will be bought</td><td><b>be</b> + V3</td><td>Bị động</td></tr>' +
            '<tr class="bd"><td>is being made</td><td><b>being</b> + V3</td><td>Bị động</td></tr>' +
            '<tr class="bd"><td>should have been sent</td><td><b>been</b> + V3</td><td>Bị động</td></tr>' +
            '<tr><td>is watching</td><td>is + <b>V-ing</b></td><td>Chủ động: chữ cuối là V-ing</td></tr>' +
            '<tr><td>had been working</td><td>been + <b>V-ing</b></td><td>Chủ động: có <i>been</i> nhưng chữ cuối là V-ing</td></tr>' +
            '<tr><td>had broken</td><td><b>had</b> + V3</td><td>Chủ động: có V3 nhưng đứng trước là <i>had</i>, không phải <i>be</i></td></tr>' +
            '<tr><td>takes · wrote</td><td>chỉ có 1 chữ</td><td>Chủ động</td></tr></table>' +
            '<p>⚠️ Hai chỗ dễ nhầm: <b>been + V-ing</b> vẫn là chủ động; <b>have / has / had + V3</b> (không có <i>been</i>) cũng là chủ động. Phải có <b>be</b> đứng <b>ngay trước</b> V3 mới là bị động.</p></div>' +
            '<p class="tip">⚠️ Trong vở, <i>was being built</i> nằm ở cột chủ động. Thực ra đây là <b>bị động</b> (be + being + V3).</p>' +
            '<h4>➕ Bổ sung: các dạng bị động vở chưa ghi</h4>' +
            '<table><tr><th>Dạng</th><th>Ví dụ</th><th>Hay gặp sau</th></tr>' +
            '<tr class="bd"><td><b>to be + V3</b></td><td>The report needs <b>to be checked</b>.</td><td>need, want, expect, have to…</td></tr>' +
            '<tr class="bd"><td><b>being + V3</b></td><td>He hates <b>being interrupted</b>.</td><td>giới từ, enjoy, avoid, hate…</td></tr>' +
            '<tr class="bd"><td><b>be going to be + V3</b></td><td>The road <b>is going to be repaired</b>.</td><td>dự định</td></tr>' +
            '<tr class="bd"><td><b>get + V3</b></td><td>The box <b>got damaged</b>.</td><td>văn nói, ít gặp trong văn viết</td></tr></table>' +
            '<p class="tip">⚠️ <b>Bẫy -ed:</b> vở ghi “V quá khứ / V-ed → chủ động”. Đúng khi V-ed đứng ngay sau chủ ngữ (<i>She <b>signed</b> it</i>). Nhưng V-ed đứng sau <b>be / have / being / been</b> là V3 (<i>was signed</i>), còn đứng trước danh từ là tính từ (<i>the signed contract</i>, Mốc 2 và Mốc 4).</p>'
        },
        {
          title: '➕ Bổ sung: bị động ở từng thì',
          html:
            '<p>Vở dạy cách <b>nhận ra</b> bị động. Bảng này giúp bạn <b>tự chia</b> được bị động ở thì cần dùng:</p>' +
            '<table><tr><th>Thì</th><th>Chủ động</th><th>Bị động</th></tr>' +
            '<tr><td>Hiện tại đơn</td><td>They <b>clean</b> the room.</td><td>The room <b>is cleaned</b>.</td></tr>' +
            '<tr><td>Quá khứ đơn</td><td>They <b>cleaned</b> the room.</td><td>The room <b>was cleaned</b>.</td></tr>' +
            '<tr><td>Hiện tại tiếp diễn</td><td>They <b>are cleaning</b> the room.</td><td>The room <b>is being cleaned</b>.</td></tr>' +
            '<tr><td>Quá khứ tiếp diễn</td><td>They <b>were cleaning</b> the room.</td><td>The room <b>was being cleaned</b>.</td></tr>' +
            '<tr><td>Hiện tại hoàn thành</td><td>They <b>have cleaned</b> the room.</td><td>The room <b>has been cleaned</b>.</td></tr>' +
            '<tr><td>Quá khứ hoàn thành</td><td>They <b>had cleaned</b> the room.</td><td>The room <b>had been cleaned</b>.</td></tr>' +
            '<tr><td>Tương lai đơn</td><td>They <b>will clean</b> the room.</td><td>The room <b>will be cleaned</b>.</td></tr>' +
            '<tr><td>Động từ khuyết thiếu</td><td>They <b>must clean</b> the room.</td><td>The room <b>must be cleaned</b>.</td></tr></table>' +
            '<p class="tip">💡 Mẹo: giữ nguyên thì, chỉ thêm <b>be</b> ở đúng dạng rồi đổi động từ chính thành <b>V3</b>. Dấu hiệu thời gian (yesterday, now, since, next week…) cho biết thì, phía sau chỗ trống cho biết chủ động hay bị động.</p>'
        },
        {
          title: 'Chỗ trống cần chủ động hay bị động?',
          html:
            '<ol class="steps"><li>Động từ là <b>nội động từ</b> → <b>luôn chủ động</b>.</li>' +
            '<li>Là <b>ngoại động từ</b> → nhìn ngay <b>phía sau chỗ trống</b>:</li></ol>' +
            '<div class="duo">' +
            '<div class="box mint"><h4>Phía sau là danh từ → CHỦ ĐỘNG</h4><p>N số ít / số nhiều · tính từ + N · số đếm + N · lượng từ (some, many, all…) + N · a / an / the + N · my / his / their… + N · this / that / these / those + N · him / it / them…</p></div>' +
            '<div class="box coral"><h4>Không có danh từ → BỊ ĐỘNG</h4><p>Giới từ (by, in, to, for…) · trạng từ (carefully…) · thời gian / nơi chốn (yesterday, last week…) · hết câu · hết mệnh đề (dấu phẩy hoặc liên từ)</p></div>' +
            '<p class="tip">💡 Vở có ghi “<i>they…</i>” trong danh sách bị động: nghĩa là sau chỗ trống là <b>chủ ngữ của một mệnh đề mới</b> (they, we, the company + V…). Mệnh đề trước đã hết, nên chỗ trống vẫn thiếu tân ngữ → bị động. Ví dụ: <i>The order <b>was shipped</b> yesterday, so they will receive it soon.</i></p>' +
            '</div>' +
            '<p><b>Vì sao?</b> Ngoại động từ <b>cần</b> tân ngữ. Nếu tân ngữ không đứng phía sau, nó đã được đưa lên làm chủ ngữ, tức là câu bị động.</p>' +
            '<p class="ex">Ms. Kim ___ the contract. → phía sau là N → <b>signed</b><br>The contract ___ yesterday. → phía sau là thời gian → <b>was signed</b></p>'
        },
        {
          title: 'Các từ đặc biệt (theo vở)',
          html:
            '<p><b>start, begin, rise, work</b> (vở ghi thêm <i>played</i>): phía sau thường là thời gian hoặc giới từ nhưng vẫn <b>chia chủ động</b>.</p>' +
            '<p class="ex">The meeting <b>starts</b> at 9 a.m. <span class="vi">(không viết “is started”)</span></p>' +
            '<h4>➕ Vì sao các từ này “đặc biệt”?</h4>' +
            '<table><tr><th>Từ</th><th>Thật ra là</th><th>Khi nào bị động được?</th></tr>' +
            '<tr><td>rise</td><td>Nội động từ thuần</td><td><b>Không bao giờ</b> (muốn nói “được nâng lên” dùng <i>was raised</i>)</td></tr>' +
            '<tr><td>work</td><td>Nội động từ khi nghĩa “làm việc, hoạt động”</td><td>Hầu như không: <i>The machine <b>works</b> well.</i></td></tr>' +
            '<tr><td>start, begin</td><td>Dùng được cả nội lẫn ngoại</td><td>Chủ ngữ là <b>sự kiện, lịch</b> (meeting, class, concert) → chủ động. Có <b>người khởi xướng</b> → bị động được: <i>The project <b>was started</b> by Mr. Lee in 2020.</i></td></tr>' +
            '<tr><td>open, close, change, increase, improve</td><td>Cùng kiểu với start / begin</td><td><i>The store <b>opens</b> at 9.</i> nhưng <i>The store <b>was opened</b> in 2010</i> (có người mở).</td></tr>' +
            '<tr><td>play</td><td>Ngoại động từ</td><td>Chủ ngữ là người chơi → chủ động (<i>The team <b>played</b> well</i>). Chủ ngữ là trận đấu, bản nhạc → bị động (<i>The match <b>was played</b> in the rain</i>).</td></tr></table>'
        },
        {
          title: '➕ Bổ sung: bị động mà phía sau vẫn có từ (bẫy TOEIC)',
          html:
            '<p>Quy tắc “phía sau có danh từ → chủ động” đúng với phần lớn câu. Có 4 trường hợp phía sau vẫn còn từ mà câu vẫn bị động:</p>' +
            '<table><tr><th>Trường hợp</th><th>Ví dụ</th></tr>' +
            '<tr><td><b>1. Động từ có 2 tân ngữ:</b> give, send, offer, award, grant, show, tell, pay, promise</td><td>She <b>was given</b> <u>a prize</u>.<br>Mr. Ito <b>was offered</b> <u>the job</u>.</td></tr>' +
            '<tr><td><b>2. Gọi tên, bổ nhiệm:</b> name, appoint, elect, consider, call + danh từ chỉ chức danh</td><td>Ms. Ray <b>was appointed</b> <u>manager</u>.<br>He <b>was named</b> <u>employee of the month</u>.</td></tr>' +
            '<tr><td><b>3. be + V3 + to V:</b> be required / expected / asked / advised / encouraged / scheduled / allowed to</td><td>All staff <b>are required</b> <u>to attend</u>.<br>The work <b>is expected</b> <u>to finish</u> in May.</td></tr>' +
            '<tr><td><b>4. be + V3 + giới từ cố định:</b> be located in, be based in, be interested in, be involved in, be satisfied with, be equipped with, be committed to, be composed of</td><td>Our office <b>is located</b> <u>in</u> Hanoi.<br>Customers <b>are satisfied</b> <u>with</u> the service.</td></tr></table>' +
            '<p class="tip">💡 Trường hợp 3 rất hay ra ở Part 5: thấy chỗ trống đứng trước <b>to + V</b> và chủ ngữ là người <b>được yêu cầu / được mong đợi</b> → chọn bị động.</p>' +
            '<h4>Ngoại động từ nhưng không dùng bị động</h4>' +
            '<p>Một số động từ chỉ trạng thái có tân ngữ nhưng <b>không chia bị động</b>: <b>have</b> (sở hữu), <b>cost</b>, <b>lack</b>, <b>resemble</b>, <b>suit</b>, <b>fit</b>, <b>weigh</b>.</p>' +
            '<p class="ex">This jacket <b>cost</b> $40. <span class="vi">(❌ was cost)</span><br>The hotel <b>lacks</b> parking space.</p>' +
            '<h4>Nhờ ai làm gì: have / get + O + V3</h4>' +
            '<p class="ex">I <b>had</b> my car <b>repaired</b>. <span class="vi">(tôi nhờ người sửa xe)</span><br>Please <b>get</b> the documents <b>signed</b> by Friday.</p>' +
            '<p class="tip">💡 Sau tân ngữ dùng <b>V3</b> vì tân ngữ (xe, tài liệu) <b>bị</b> sửa, <b>được</b> ký.</p>'
        },
        {
          title: 'Ghi chú về vở của bạn',
          html:
            '<p>Mình đã đối chiếu 4 trang vở ngày 09/11 với tài liệu ngữ pháp. Các quy tắc cô dạy đều đúng; các mục có dấu ➕ là phần mình thêm vào cho đủ.</p>' +
            '<p>• <i>was being built</i>: vở để ở cột chủ động, đúng ra là <b>bị động</b> (be + being + V3).</p>' +
            '<p>• <i>played</i> trong danh sách từ đặc biệt: <i>play</i> là ngoại động từ và vẫn có bị động (<i>The match was played…</i>). Chỉ chia chủ động khi chủ ngữ là người chơi. Bạn nên hỏi lại cô ý cô muốn ghi.</p>' +
            '<p>• <i>start, begin</i>: vở gọi là “nội động từ đặc biệt”. Chính xác hơn là từ dùng được cả nội lẫn ngoại; xem bảng ở mục trên.</p>' +
            '<p>• Bài tập phân loại cùng ngày: ở cột nội động từ, <b>find, want, read</b> chưa được chấm, nhưng cả ba đều là <b>ngoại</b> động từ (find <u>the key</u>, want <u>a coffee</u>, read <u>a book</u>). <b>wait, agree, smile, sleep, cry</b> là nội động từ.</p>'
        }
      ],
      questions: [
        cdbd('has been reviewed', 'bd', 'have/has + <b>been + V3</b> → bị động.'),
        cdbd('is watching', 'cd', 'be + V-ing → chủ động.'),
        cdbd('was being built', 'bd', 'be + <b>being + V3</b> → bị động. (Trong vở đang để nhầm ở cột chủ động.)'),
        cdbd('had broken', 'cd', 'had + V3 (không có been) → chủ động.'),
        cdbd('will be bought', 'bd', 'will + <b>be + V3</b> → bị động.'),
        cdbd('had been working', 'cd', 'have been + V-ing → chủ động.'),
        cdbd('can be used', 'bd', 'can + <b>be + V3</b> → bị động.'),
        cdbd('takes', 'cd', 'V-s → chủ động.'),
        { q: 'The report ___ by the manager yesterday.', opts: ['was reviewed', 'reviewed'], a: 'was reviewed', why: 'Phía sau là <i>by</i> (giới từ) → bị động.' },
        { q: 'Ms. Kim ___ the contract last week.', opts: ['signed', 'was signed'], a: 'signed', why: 'Phía sau là <i>the contract</i> (N) → chủ động.' },
        { q: 'All applications must ___ before Friday.', opts: ['be submitted', 'submit'], a: 'be submitted', why: 'Phía sau là <i>before</i> (giới từ) → bị động.' },
        { q: 'The price of oil ___ sharply this year.', opts: ['has risen', 'has been risen'], a: 'has risen', why: '<i>rise</i> là nội động từ → luôn chủ động.' },
        { q: 'The package ___ to your address tomorrow.', opts: ['will be delivered', 'will deliver'], a: 'will be delivered', why: 'Phía sau là <i>to</i> (giới từ) → bị động.' },
        { q: 'Our team ___ a new product.', opts: ['is developing', 'is being developed'], a: 'is developing', why: 'Phía sau là <i>a new product</i> (N) → chủ động.' },
        { q: 'The meeting ___ at 9 a.m.', opts: ['starts', 'is started'], a: 'starts', why: '<i>start</i> là từ đặc biệt → chia chủ động.' },
        { q: 'The documents have ___ carefully.', opts: ['been checked', 'checked'], a: 'been checked', why: 'Phía sau là <i>carefully</i> (trạng từ) rồi hết câu → bị động.' },
        { q: 'Visitors must ___ their ID cards.', opts: ['show', 'be shown'], a: 'show', why: 'Phía sau là <i>their ID cards</i> (tính từ sở hữu + N) → chủ động.' },
        { q: 'The results ___ next week.', opts: ['will be announced', 'will announce'], a: 'will be announced', why: 'Phía sau là <i>next week</i> (thời gian) → bị động.' },
        { q: 'The machine ___ now.', opts: ['is being repaired', 'is repairing'], a: 'is being repaired', why: 'Phía sau là <i>now</i> rồi hết câu → bị động (be + being + V3).' },
        { q: 'The company ___ 20 new staff this year.', opts: ['has hired', 'has been hired'], a: 'has hired', why: 'Phía sau là <i>20 new staff</i> (số đếm + N) → chủ động.' },
        // phần ➕ bổ sung
        cdbd('to be completed', 'bd', '<b>to be + V3</b> → bị động (dạng nguyên mẫu).'),
        cdbd('being interviewed', 'bd', '<b>being + V3</b> → bị động (dạng V-ing).'),
        cdbd('got damaged', 'bd', '<b>get + V3</b> → bị động (văn nói).'),
        { q: 'All employees ___ to attend the safety training.', opts: ['are required', 'require'], a: 'are required', why: 'Cấu trúc <b>be required to + V</b>: nhân viên <b>được yêu cầu</b>. Phía sau là <i>to + V</i> nhưng vẫn bị động.' },
        { q: 'Ms. Lopez ___ a bonus for her excellent work.', opts: ['was given', 'gave'], a: 'was given', why: '<i>give</i> có 2 tân ngữ. Cô Lopez <b>được</b> thưởng → <b>was given</b> dù phía sau còn danh từ <i>a bonus</i>.' },
        { q: 'Mr. Tan ___ manager of the Tokyo branch last month.', opts: ['was appointed', 'appointed'], a: 'was appointed', why: '<b>be appointed + chức danh</b>: ông Tan <b>được</b> bổ nhiệm. <i>manager</i> là chức danh, không phải tân ngữ.' },
        { q: 'The new office ___ in the city center.', opts: ['is located', 'locates'], a: 'is located', why: 'Cụm cố định <b>be located in</b> (nằm ở).' },
        { q: 'The accident ___ late last night.', opts: ['happened', 'was happened'], a: 'happened', why: '<i>happen</i> là nội động từ → không có bị động.' },
        { q: 'This jacket ___ only $40.', opts: ['cost', 'was cost'], a: 'cost', why: '<i>cost</i> là động từ chỉ trạng thái, không dùng bị động.' },
        { q: 'The concert ___ at 8 p.m. tonight.', opts: ['begins', 'is begun'], a: 'begins', why: 'Chủ ngữ là sự kiện theo lịch → <i>begin</i> chia <b>chủ động</b>.' },
        { q: 'The project ___ in 2020 by the previous director.', opts: ['was started', 'started'], a: 'was started', why: 'Có người khởi xướng (<i>by the previous director</i>) → <i>start</i> dùng bị động.' },
        { q: 'Customers ___ with the new service.', opts: ['are satisfied', 'satisfy'], a: 'are satisfied', why: 'Cụm cố định <b>be satisfied with</b> (hài lòng với).' },
        { q: 'The documents need to ___ by Friday.', opts: ['be signed', 'sign'], a: 'be signed', why: 'Phía sau là <i>by Friday</i> (giới từ) → bị động dạng nguyên mẫu <b>to be + V3</b>.' },
        { q: 'I had my car ___ at the garage yesterday.', opts: ['repaired', 'repair'], a: 'repaired', why: '<b>have + O + V3</b>: xe <b>được</b> sửa (nhờ người khác làm).' }
      ]
    },

    /* ------------------------------------------------------------ BÀI 4 */
    {
      id: 4,
      icon: '🍎',
      title: 'Động từ chính & Động từ phụ',
      short: 'Chỗ trống cần V chính hay V phụ',
      date: 'Vở ghi 13/11/2026',
      sections: [
        {
          title: 'Ý tưởng chính',
          html:
            '<p>Trong <b>một câu đơn</b>, hoặc <b>một mệnh đề</b> (các mệnh đề ngăn nhau bằng dấu phẩy hoặc liên từ), <b>chỉ có đúng 1 động từ chính</b> (V chính).</p>' +
            '<div class="duo">' +
            '<div class="box sky"><h4>V chính</h4><p>Động từ <b>được chia</b>, theo kiểu <b>chủ động</b> hoặc <b>bị động</b> (Bài 3).</p></div>' +
            '<div class="box sun"><h4>V phụ</h4><p>Động từ đi kèm, bổ sung nghĩa. <b>Không chia</b>, chỉ ở dạng <b>V-ing</b> hoặc <b>V3</b>.</p></div>' +
            '</div>' +
            '<p class="ex">The man <b class="vp">standing</b> at the door <b class="vc">is</b> my boss.<br><span class="vi">V chính: is · V phụ: standing</span></p>'
        },
        {
          title: 'Dấu hiệu nhận ra V chính',
          html:
            '<ol class="steps">' +
            '<li>Đứng ngay sau <b>I / you / we / they / he / she / it</b>.</li>' +
            '<li>Là <b>V nguyên thể</b> hoặc <b>V-s / V-es</b> làm động từ của câu: look, learns, watches.</li>' +
            '<li>Là <b>to be</b> đã chia: is / am / are / was / were.</li>' +
            '<li>Đi sau <b>will / would / can / could / may / might / should / must</b>.</li>' +
            '<li>Đi sau <b>don’t / doesn’t / didn’t</b> + V nguyên thể.</li>' +
            '<li>Là <b>V chia quá khứ</b> có dạng khác V3: see → saw, take → took.</li>' +
            '<li><b>Please</b> + V nguyên thể.</li>' +
            '<li><b>have / has / had</b> + V3 / been + V3 / been + V-ing.</li></ol>'
        },
        {
          title: 'Quy trình làm bài (quan trọng nhất)',
          html:
            '<div class="flow">' +
            '<div class="node">B1. Tìm các động từ trong câu</div>' +
            '<div class="split"><div class="node sun"><b>Câu ĐÃ CÓ V chính</b><br>→ chỗ trống là <b>V phụ</b><br>→ chọn V-ing hoặc V3</div>' +
            '<div class="node sky"><b>Câu CHƯA CÓ V chính</b><br>→ chỗ trống là <b>V chính</b><br>→ chia chủ động hoặc bị động</div></div></div>' +
            '<table><tr><th>V phụ</th><th>Khi nào</th></tr>' +
            '<tr><td><b>V-ing</b></td><td>Là nội động từ, <b>hoặc</b> phía sau là danh từ / tân ngữ</td></tr>' +
            '<tr><td><b>V3</b></td><td>Phía sau là giới từ, trạng từ, trạng ngữ, hết câu hoặc hết mệnh đề</td></tr></table>'
        },
        {
          title: 'Bẫy: V-ed vừa là quá khứ vừa là V3',
          html:
            '<p>Với động từ có quy tắc, dạng quá khứ và dạng V3 giống hệt nhau (<i>submitted</i>). Cách phân biệt:</p>' +
            '<div class="duo">' +
            '<div class="box sky"><h4>Là V chính (quá khứ)</h4><p>Khi là nội động từ, hoặc phía sau là danh từ.</p><p class="ex">The manager <b>submitted</b> <u>the report</u>.</p></div>' +
            '<div class="box sun"><h4>Là V phụ (V3)</h4><p>Khi phía sau là giới từ, trạng từ, thời gian, hết câu hoặc hết mệnh đề.</p><p class="ex">The report <b>submitted</b> <u>by</u> John was late.</p></div>' +
            '</div>' +
            '<p class="tip">💡 Trạng ngữ thời gian hay gặp: today, tomorrow, yesterday, this / that + thời gian, next / last + thời gian, coming, every + thời gian, giới từ + thời gian.</p>'
        }
      ],
      questions: [
        { q: 'The documents ___ yesterday were incomplete.', opts: ['sent', 'sending'], a: 'sent', why: 'Câu đã có V chính <i>were</i> → V phụ. Phía sau là <i>yesterday</i> → V3.' },
        { q: 'Customers ___ items online receive free shipping.', opts: ['purchasing', 'purchased'], a: 'purchasing', why: 'Câu đã có V chính <i>receive</i> → V phụ. Phía sau là <i>items</i> (N) → V-ing.' },
        { q: 'The new policy ___ last week.', opts: ['was announced', 'announced'], a: 'was announced', why: 'Câu chưa có V chính → chia V chính. <i>announce</i> là ngoại động từ, phía sau là <i>last week</i> → bị động.' },
        { q: 'Mr. Lee ___ the sales department.', opts: ['manages', 'managing', 'managed by'], a: 'manages', why: 'Câu chưa có V chính, phía sau là N → V chính chủ động.' },
        { q: 'The report ___ by Ms. Tran is on your desk.', opts: ['prepared', 'preparing', 'was prepared'], a: 'prepared', why: 'Câu đã có V chính <i>is</i> → V phụ. Phía sau là <i>by</i> → V3.' },
        { q: 'Employees ___ the seminar must sign in.', opts: ['attending', 'attended', 'attend'], a: 'attending', why: 'Câu đã có V chính <i>must sign</i> → V phụ. Phía sau là <i>the seminar</i> (N) → V-ing.' },
        { q: 'The products ___ in this factory are exported.', opts: ['manufactured', 'manufacturing'], a: 'manufactured', why: 'Câu đã có V chính <i>are exported</i> → V phụ. Phía sau là <i>in</i> (giới từ) → V3.' },
        { q: 'Please ___ the form.', opts: ['complete', 'completing', 'completed'], a: 'complete', why: 'Sau <i>please</i> dùng V nguyên thể (V chính).' },
        { q: 'The training ___ for Monday has been canceled.', opts: ['scheduled', 'scheduling'], a: 'scheduled', why: 'Câu đã có V chính <i>has been canceled</i> → V phụ. Phía sau là <i>for</i> → V3.' },
        { q: 'Staff ___ a day off should ask their manager.', opts: ['wanting', 'wanted'], a: 'wanting', why: 'Câu đã có V chính <i>should ask</i> → V phụ. Phía sau là <i>a day off</i> (N) → V-ing.' },
        { q: 'The company ___ a new office in Hanoi.', opts: ['opened', 'opening'], a: 'opened', why: 'Câu chưa có V chính → <i>opened</i> là V chính, phía sau là N → chủ động.' },
        { q: 'Don’t ___ your badge.', opts: ['forget', 'forgetting', 'forgot'], a: 'forget', why: 'Sau <i>don’t</i> dùng V nguyên thể.' }
      ]
    },

    /* ------------------------------------------------------------ BÀI 5 */
    {
      id: 5,
      icon: '🏆',
      title: 'Câu có who/which & liên từ',
      short: 'Làm được câu dài, nhiều vế',
      date: 'Vở ghi sau 13/11/2026',
      sections: [
        {
          title: 'Hai nhóm từ cần nhận ra',
          html:
            '<table><tr><th>Đại từ quan hệ (ĐTQH)</th><th>Liên từ</th></tr>' +
            '<tr><td>who, whom, whose, which, that, when, where, why</td><td>unless (trừ khi), although, even though (mặc dù), if, before, after, because, since, as, when, while, once, and, but</td></tr></table>' +
            '<p><b>Mệnh đề quan hệ (MĐQH)</b> là phần câu bắt đầu bằng ĐTQH. Nó bổ sung nghĩa cho danh từ đứng ngay trước: <i>the employees <u>who work here</u></i>.</p>'
        },
        {
          title: 'TH1: Câu có đại từ quan hệ',
          html:
            '<p>Động từ nằm <b>trong</b> MĐQH và động từ nằm <b>ngoài</b> MĐQH <b>đều là V chính</b>.</p>' +
            '<p class="formula">N + ĐTQH + V chính 1 + … + V chính 2</p>' +
            '<p class="formula">S + V chính 1 + N + ĐTQH + V chính 2</p>' +
            '<p class="ex">The employees who <b class="vc">work</b> here <b class="vc">are</b> friendly.<br>I <b class="vc">met</b> the man who <b class="vc">designed</b> this building.</p>'
        },
        {
          title: 'TH2: Câu có liên từ',
          html:
            '<ol class="steps">' +
            '<li>Vế có liên từ <b>mà có chủ ngữ</b> → <b>V chính</b>.</li>' +
            '<li>Vế có liên từ <b>mà không có chủ ngữ</b> → <b>V phụ</b> (V-ing hoặc V3).</li>' +
            '<li>Vế <b>không có</b> liên từ → <b>luôn là V chính</b>.</li></ol>' +
            '<p class="formula">Liên từ + V-ing / V3 (không có S), S + V chính</p>' +
            '<p class="formula">Liên từ + S + V chính, S + V chính</p>' +
            '<p class="ex">Before <b class="vp">leaving</b> the office, please <b class="vc">turn</b> off the lights.<br>' +
            'Before you <b class="vc">leave</b> the office, please <b class="vc">turn</b> off the lights.<br>' +
            'Once <b class="vp">approved</b>, the plan <b class="vc">will be</b> carried out.</p>'
        }
      ],
      questions: [
        { q: 'The employees who ___ in this building must wear badges.', opts: ['work', 'working', 'worked by'], a: 'work', why: 'Động từ trong MĐQH là V chính, và <i>employees</i> là số nhiều.' },
        { q: 'The package which ___ yesterday has not been opened.', opts: ['arrived', 'arriving', 'was arrived'], a: 'arrived', why: 'V chính trong MĐQH. <i>arrive</i> là nội động từ nên không có bị động.' },
        { q: 'Before ___ the office, please turn off the lights.', opts: ['leaving', 'leave', 'left'], a: 'leaving', why: 'Sau <i>before</i> không có S → V phụ. Phía sau là N → V-ing.' },
        { q: 'Once ___, the plan will be carried out.', opts: ['approved', 'approving', 'approves'], a: 'approved', why: 'Không có S, phía sau là dấu phẩy → V3 (kế hoạch <b>được</b> phê duyệt).' },
        { q: 'Although the hotel ___ expensive, many guests stay there.', opts: ['is', 'being', 'been'], a: 'is', why: 'Có S <i>the hotel</i> → V chính.' },
        { q: 'If you ___ any questions, please call us.', opts: ['have', 'having', 'had by'], a: 'have', why: 'Có S <i>you</i> → V chính.' },
        { q: 'When ___ the machine, wear gloves.', opts: ['using', 'used', 'use'], a: 'using', why: 'Không có S → V phụ. Phía sau là <i>the machine</i> (N) → V-ing.' },
        { q: 'Unless otherwise ___, all payments are due on Friday.', opts: ['stated', 'stating', 'states'], a: 'stated', why: 'Không có S, phía sau là dấu phẩy → V3. Cụm cố định: <i>unless otherwise stated</i> (trừ khi có ghi chú khác).' },
        { q: 'The manager who ___ me is very kind.', opts: ['hired', 'hiring', 'was hired'], a: 'hired', why: 'V chính trong MĐQH. Phía sau là <i>me</i> (tân ngữ) → chủ động.' },
        { q: 'After ___ the report, she went home.', opts: ['finishing', 'finished', 'finishes'], a: 'finishing', why: 'Sau <i>after</i> không có S → V phụ. Phía sau là N → V-ing.' },
        { q: 'Because the road ___, we took the bus.', opts: ['was closed', 'closing', 'being closed'], a: 'was closed', why: 'Có S <i>the road</i> → V chính. Phía sau là dấu phẩy → bị động.' },
        { q: 'The room where the meeting ___ is on the third floor.', opts: ['takes place', 'taking place', 'is taken place'], a: 'takes place', why: 'V chính trong MĐQH. <i>take place</i> là nội động từ.' }
      ]
    }
  ];

  var FINAL = {
    id: 'final',
    icon: '🎓',
    title: 'Bài kiểm tra tổng',
    questions: [
      { q: 'The conference ___ next Monday.', opts: ['will take place', 'will be taken place'], a: 'will take place', why: '<i>take place</i> là nội động từ.' },
      { q: 'Please read the ___ document.', opts: ['attached', 'attaching'], a: 'attached', why: 'Tài liệu <b>được</b> đính kèm → V3.' },
      { q: 'Ms. Chen ___ to manager last month.', opts: ['was promoted', 'promoted'], a: 'was promoted', why: 'Phía sau là <i>to</i> (giới từ) → bị động.' },
      { q: 'Applicants ___ forms late will not be considered.', opts: ['submitting', 'submitted', 'submit'], a: 'submitting', why: 'Đã có V chính <i>will not be considered</i> → V phụ. Phía sau là <i>forms</i> (N) → V-ing.' },
      { q: 'The number of visitors has ___ steadily.', opts: ['grown', 'been grown'], a: 'grown', why: '<i>grow</i> (tăng lên) ở đây là nội động từ → chủ động.' },
      { q: 'The instructions ___ in the box are easy to follow.', opts: ['included', 'including', 'include'], a: 'included', why: 'Đã có V chính <i>are</i> → V phụ. Phía sau là <i>in</i> → V3.' },
      { q: 'Although ___ for beginners, the course is challenging.', opts: ['designed', 'designing', 'designs'], a: 'designed', why: 'Sau liên từ không có S → V phụ. Phía sau là <i>for</i> → V3.' },
      { q: 'The company ___ 20 new staff this year.', opts: ['has hired', 'has been hired'], a: 'has hired', why: 'Phía sau là <i>20 new staff</i> (số đếm + N) → chủ động.' },
      { q: 'This is a very ___ job.', opts: ['demanding', 'demanded'], a: 'demanding', why: 'Công việc <b>gây ra</b> đòi hỏi cao → -ing.' },
      { q: 'The meeting ___ last week was very productive.', opts: ['held', 'holding', 'was held'], a: 'held', why: 'Đã có V chính <i>was</i> → V phụ. Phía sau là <i>last week</i> → V3.' },
      { q: 'The documents ___ in the cabinet.', opts: ['are stored', 'store'], a: 'are stored', why: 'Phía sau là <i>in</i> (giới từ) → bị động.' },
      { q: 'Ms. Ito, who ___ the company last year, will lead the team.', opts: ['joined', 'joining', 'was joined'], a: 'joined', why: 'V chính trong MĐQH. Phía sau là <i>the company</i> (N) → chủ động.' },
      { q: 'When ___ about the delay, the manager apologized.', opts: ['asked', 'asking', 'asks'], a: 'asked', why: 'Không có S → V phụ. Phía sau là <i>about</i> (giới từ) → V3.' },
      { q: 'The ___ cost of materials is a concern.', opts: ['rising', 'risen'], a: 'rising', why: '<i>rise</i> là nội động từ → V-ing.' },
      { q: 'All employees must ___ the training.', opts: ['attend', 'be attended'], a: 'attend', why: 'Phía sau là <i>the training</i> (N) → chủ động.' }
    ]
  };

  // MARKED_DONE: các mốc user đã học, đánh dấu sẵn là “đã qua” để mở khóa hết (user yêu cầu 05/12/2026).
  // Id nội bộ: 1–5 là Mốc 1–5, 9 là Mốc 6. Bài mới thêm sau này không nằm trong danh sách thì vẫn tính điểm như thường.
  window.GRAMMAR = { LESSONS: LESSONS, FINAL: FINAL, PASS: 0.8, EXAM_PASS: 0.7, QUIZ_SIZE: 10, MARKED_DONE: [1, 2, 3, 4, 5, 9] };
})();
