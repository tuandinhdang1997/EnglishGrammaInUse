/* Câu hỏi lấy từ 2 file PDF trong "Tài liệu":
   - KTDG: "ĐỀ KTĐG BUỔI 10.3 – V chính / V phụ" (61 câu)
   - BOTRO: "BỔ TRỢ TỪ ĐẾN CHỦ ĐỘNG BỊ ĐỘNG" (65 câu)
   File gốc không có đáp án. Đáp án và giải thích dưới đây do Claude soạn theo phương pháp trong vở ghi.
   Câu có `also` = đáp án khác cũng chấp nhận được. */
(function () {
  'use strict';
  var G = window.GRAMMAR;
  var L = 'ABCD';

  function mk(set, n, lesson, q, opts, ans, why, also) {
    return {
      src: set === 'ktdg' ? 'Đề KTĐG Buổi 10.3 · câu ' + n : 'File bổ trợ · câu ' + n,
      set: set, n: n, lesson: lesson,
      q: q, opts: opts, a: opts[L.indexOf(ans)],
      also: (also || '').split('').map(function (c) { return opts[L.indexOf(c)]; }),
      why: why, fixed: true
    };
  }
  function K(n, lesson, q, opts, ans, why, also) { return mk('ktdg', n, lesson, q, opts, ans, why, also); }
  function B(n, lesson, q, opts, ans, why, also) { return mk('botro', n, lesson, q, opts, ans, why, also); }

  var VP = 'Câu đã có V chính ';  // tiền tố hay dùng

  var KTDG = [
    K(1, 4, 'The document ___ by the legal advisor contained several critical adjustments.', ['was checking', 'checked', 'checks', 'checking'], 'B', VP + '<i>contained</i> → V phụ. Phía sau là <i>by</i> (giới từ) → V3 <b>checked</b>.'),
    K(2, 4, 'The tourists ___ the historical ancient ruins were impressed by the architecture.', ['visited', 'visiting', 'were visited', 'visit'], 'B', VP + '<i>were impressed</i> → V phụ. Phía sau là <i>the … ruins</i> (N) → <b>visiting</b>.'),
    K(3, 4, 'A new bypass road ___ by the local authority next year to reduce traffic.', ['will construct', 'will be constructed', 'constructs', 'is constructing'], 'B', 'Câu chưa có V chính → chia V chính. Phía sau là <i>by</i> → bị động; có <i>next year</i> → tương lai: <b>will be constructed</b>.'),
    K(4, 4, 'The scientists ___ the rare mineral in the cave received an international award.', ['discovered', 'discover', 'discovering', 'were discovered'], 'C', VP + '<i>received</i> → V phụ. Phía sau là <i>the rare mineral</i> (N) → <b>discovering</b>.'),
    K(5, 4, 'The laptop ___ on the dining table belongs to the new marketing manager.', ['leaving', 'left', 'was left', 'leaves'], 'B', VP + '<i>belongs</i> → V phụ. Phía sau là <i>on</i> (giới từ) → V3 <b>left</b> (laptop <b>bị</b> để lại).'),
    K(6, 4, 'The chef ___ the special seafood dinner worked in a famous Michelin restaurant.', ['prepared', 'was prepared', 'prepares', 'preparing'], 'D', VP + '<i>worked</i> → V phụ. Phía sau là <i>the … dinner</i> (N) → <b>preparing</b>.'),
    K(7, 3, 'Hundreds of ancient coins ___ under the old church floor last month.', ['were found', 'found', 'have found', 'are finding'], 'A', 'Câu chưa có V chính. <i>find</i> là ngoại động từ, phía sau là <i>under</i> (giới từ) → bị động; <i>last month</i> → quá khứ: <b>were found</b>.'),
    K(8, 4, 'Customers ___ for the clearance sale should form a line outside the main gate.', ['waiting', 'waited', 'are waiting', 'waits'], 'A', VP + '<i>should form</i> → V phụ. <i>wait</i> là nội động từ → <b>waiting</b>.'),
    K(9, 4, 'The novel ___ by the young author became a bestseller within two weeks.', ['writing', 'writes', 'written', 'was written'], 'C', VP + '<i>became</i> → V phụ. Phía sau là <i>by</i> → V3 <b>written</b>.'),
    K(10, 4, 'The software company ___ the new cybersecurity application expanded rapidly.', ['launched', 'launching', 'was launched', 'launches'], 'B', VP + '<i>expanded</i> → V phụ. Phía sau là <i>the new … application</i> (N) → <b>launching</b>.'),
    K(11, 4, 'The patients ___ in the ICU department require constant health monitoring.', ['treated', 'treating', 'were treated', 'treat'], 'A', VP + '<i>require</i> → V phụ. Phía sau là <i>in</i> (giới từ) → V3 <b>treated</b> (bệnh nhân <b>được</b> điều trị).'),
    K(12, 3, 'The fire brigade ___ the blazing fire in the warehouse after three hours.', ['was controlled', 'controlled', 'controls', 'is controlled'], 'B', 'Câu chưa có V chính. Phía sau là <i>the blazing fire</i> (N) → chủ động; sự việc đã xong → <b>controlled</b>.'),
    K(13, 4, 'The instructions ___ on the back package explain how to assemble the bookshelf.', ['printing', 'printed', 'print', 'were printed'], 'B', VP + '<i>explain</i> → V phụ. Phía sau là <i>on</i> (giới từ) → V3 <b>printed</b>.'),
    K(14, 4, 'The photographer ___ the wedding pictures won a local arts contest.', ['taken', 'was taking', 'taking', 'takes'], 'C', VP + '<i>won</i> → V phụ. Phía sau là <i>the wedding pictures</i> (N) → <b>taking</b>.'),
    K(15, 4, 'The decision ___ by the board of directors shocked most of the employees.', ['make', 'making', 'was made', 'made'], 'D', VP + '<i>shocked</i> → V phụ. Phía sau là <i>by</i> → V3 <b>made</b>.'),
    K(16, 4, 'The children ___ in the neighborhood park are playing hide-and-seek.', ['running', 'ran', 'are running', 'run'], 'A', VP + '<i>are playing</i> → V phụ. <i>run</i> (chạy) là nội động từ → <b>running</b>.'),
    K(17, 4, 'All the packages ___ to the European branch were delayed due to bad weather.', ['sending', 'sent', 'send', 'were sent'], 'B', VP + '<i>were delayed</i> → V phụ. Phía sau là <i>to</i> (giới từ) → V3 <b>sent</b>.'),
    K(18, 4, 'The scientist ___ the presentation at the conference spoke very clearly.', ['gave', 'giving', 'given', 'was given'], 'B', VP + '<i>spoke</i> → V phụ. Phía sau là <i>the presentation</i> (N) → <b>giving</b>.'),
    K(19, 4, 'The artwork ___ in the national gallery was created by a modern artist.', ['displayed', 'displaying', 'displays', 'was displayed'], 'A', VP + '<i>was created</i> → V phụ. Phía sau là <i>in</i> → V3 <b>displayed</b>.'),
    K(20, 4, 'The security system ___ by the technician yesterday stopped functioning this morning.', ['test', 'testing', 'tested', 'was tested'], 'C', VP + '<i>stopped</i> → V phụ. Phía sau là <i>by</i> → V3 <b>tested</b>.'),
    K(21, 4, 'The volunteers ___ trees in the suburban area worked continuously until dusk.', ['planted', 'planting', 'plant', 'were planted'], 'B', VP + '<i>worked</i> → V phụ. Phía sau là <i>trees</i> (N) → <b>planting</b>.'),
    K(22, 4, 'The ancient manuscript ___ in the cellar was preserved in an airtight glass box.', ['keeping', 'keeps', 'kept', 'was kept'], 'C', VP + '<i>was preserved</i> → V phụ. Phía sau là <i>in</i> → V3 <b>kept</b>.'),
    K(23, 4, 'Students ___ to submit their essays before midnight will lose points.', ['failing', 'failed', 'fail', 'were failed'], 'A', VP + '<i>will lose</i> → V phụ. Học sinh <b>tự</b> không nộp bài → chủ động → <b>failing</b>. (Cấu trúc <i>fail to + V</i>: “to” ở đây đi với động từ, không phải giới từ.)'),
    K(24, 4, 'The song ___ by the rock band at the end of the concert was their biggest hit.', ['performed', 'performing', 'performs', 'was performed'], 'A', VP + '<i>was</i> → V phụ. Phía sau là <i>by</i> → V3 <b>performed</b>.'),
    K(25, 4, 'The architect ___ the luxury beach resort won a prestige award last night.', ['designed', 'designing', 'designs', 'was designed'], 'B', VP + '<i>won</i> → V phụ. Phía sau là <i>the luxury beach resort</i> (N) → <b>designing</b>.'),
    K(26, 4, 'The rules ___ by the dormitory management apply to all university students.', ['established', 'establishing', 'establish', 'were established'], 'A', VP + '<i>apply</i> → V phụ. Phía sau là <i>by</i> → V3 <b>established</b>.'),
    K(27, 4, 'The girl ___ next to the window in the coffee shop is reading a detective novel.', ['sat', 'sitting', 'sits', 'is sitting'], 'B', VP + '<i>is reading</i> → V phụ. <i>sit</i> là nội động từ → <b>sitting</b>.'),
    K(28, 4, 'The house ___ on top of the hill has a spectacular view of the entire valley.', ['built', 'building', 'builds', 'was built'], 'A', VP + '<i>has</i> → V phụ. Phía sau là <i>on</i> → V3 <b>built</b> (ngôi nhà <b>được</b> xây).'),
    K(29, 4, 'The passenger ___ his passport at the security desk was unable to board the plane.', ['losing', 'lost', 'loses', 'was lost'], 'A', VP + '<i>was</i> → V phụ. Phía sau là <i>his passport</i> (N) → <b>losing</b>.'),
    K(30, 4, 'The message ___ on the whiteboard was written by the substitute teacher.', ['leaving', 'left', 'leaves', 'was left'], 'B', VP + '<i>was written</i> → V phụ. Phía sau là <i>on</i> → V3 <b>left</b>.'),
    K(31, 4, 'The doctor ___ the emergency patient in room 302 is an experienced surgeon.', ['examined', 'examining', 'examines', 'was examined'], 'B', VP + '<i>is</i> → V phụ. Phía sau là <i>the emergency patient</i> (N) → <b>examining</b>.'),
    K(32, 4, 'The car ___ in the fatal accident yesterday was completely destroyed.', ['involved', 'involving', 'involves', 'was involved'], 'A', VP + '<i>was destroyed</i> → V phụ. Phía sau là <i>in</i> → V3 <b>involved</b>.'),
    K(33, 4, 'The police officer ___ the traffic during peak hour managed the gridlock well.', ['directed', 'directing', 'directs', 'was directed'], 'B', VP + '<i>managed</i> → V phụ. Phía sau là <i>the traffic</i> (N) → <b>directing</b>.'),
    K(34, 4, 'The paintings ___ to the museum by the billionaire are worth millions of dollars.', ['donating', 'donated', 'donate', 'were donated'], 'B', VP + '<i>are</i> → V phụ. Phía sau là <i>to</i> → V3 <b>donated</b>.'),
    K(35, 4, 'The woman ___ the red sports car is the chief executive officer of our firm.', ['driven', 'driving', 'drives', 'was driven'], 'B', VP + '<i>is</i> → V phụ. Phía sau là <i>the red sports car</i> (N) → <b>driving</b>.'),
    K(36, 4, 'The email ___ to all department heads contained the updated meeting schedule.', ['sent', 'sending', 'sends', 'was sent'], 'A', VP + '<i>contained</i> → V phụ. Phía sau là <i>to</i> → V3 <b>sent</b>.'),
    K(37, 4, 'The athlete ___ the gold medal in the 100-meter sprint set a new national record.', ['winning', 'won', 'wins', 'was won'], 'A', VP + '<i>set</i> → V phụ. Phía sau là <i>the gold medal</i> (N) → <b>winning</b>.'),
    K(38, 4, 'The bridge ___ two major financial districts was opened to the public last week.', ['connected', 'connecting', 'connects', 'was connected'], 'B', VP + '<i>was opened</i> → V phụ. Phía sau là <i>two major … districts</i> (số đếm + N) → <b>connecting</b>.'),
    K(39, 4, 'The phone ___ on the wooden bench was returned to its rightful owner.', ['finding', 'found', 'finds', 'was found'], 'B', VP + '<i>was returned</i> → V phụ. Phía sau là <i>on</i> → V3 <b>found</b>.'),
    K(40, 4, 'The student ___ the highest score on the final exam received a full scholarship.', ['achieving', 'achieved', 'achieves', 'was achieved'], 'A', VP + '<i>received</i> → V phụ. Phía sau là <i>the highest score</i> (N) → <b>achieving</b>.'),
    K(41, 5, 'The movie which ___ by the young director won three awards at the film festival.', ['directed', 'is directed', 'was directed', 'directs'], 'C', 'Động từ trong MĐQH là V chính. Phía sau là <i>by</i> → bị động; câu kể chuyện quá khứ (<i>won</i>) → <b>was directed</b>.'),
    K(42, 5, 'The lawyer who ___ the complicated case has a flawless track record in court.', ['is handling', 'is handled', 'was handled', 'handled'], 'A', 'V chính trong MĐQH. Phía sau là <i>the complicated case</i> (N) → chủ động, loại B và C. Câu đang nói về hiện tại (<i>has</i>) → <b>is handling</b> hợp nhất.'),
    K(43, 5, 'The package that ___ by the courier service yesterday had the wrong address.', ['was delivered', 'delivered', 'is delivered', 'delivers'], 'A', 'V chính trong MĐQH. Phía sau là <i>by</i> → bị động; <i>yesterday</i> → <b>was delivered</b>.'),
    K(44, 5, 'Candidates who ___ to apply for the scholarship must submit two reference letters.', ['are wished', 'wish', 'wished', 'wishes'], 'B', 'V chính trong MĐQH, chủ ngữ <i>candidates</i> số nhiều, ứng viên <b>tự</b> mong muốn → <b>wish</b>. (D sai vì <i>wishes</i> dùng cho số ít.)'),
    K(45, 5, 'The museum which ___ by millions of art lovers every year houses the Mona Lisa.', ['visits', 'visited', 'is visiting', 'is visited'], 'D', 'V chính trong MĐQH. Phía sau là <i>by</i> → bị động; <i>every year</i> → hiện tại đơn: <b>is visited</b>.'),
    K(46, 5, 'The night watchman who ___ the warehouse didn\'t hear the silent alarm go off.', ['guards', 'was guarded', 'was guarding', 'is guarded'], 'C', 'V chính trong MĐQH. Phía sau là <i>the warehouse</i> (N) → chủ động, loại B và D. Câu kể quá khứ (<i>didn’t hear</i>), lúc đó anh ta đang canh → <b>was guarding</b>.'),
    K(47, 5, 'Any feedback forms that ___ after the end of the seminar will not be counted.', ['are received', 'receive', 'received', 'are receiving'], 'A', 'V chính trong MĐQH. Phía sau là <i>after</i> (giới từ) → bị động: <b>are received</b> (phiếu <b>được</b> nhận).'),
    K(48, 5, 'Although ___ by severe budget cuts during the first phase, the project was a success.', ['hampering', 'hampered', 'they hampered', 'were hampered'], 'B', 'Sau liên từ <i>although</i> không có chủ ngữ → V phụ. Phía sau là <i>by</i> → V3 <b>hampered</b>.'),
    K(49, 5, 'While ___ through the old photo album last night, she found a picture of her grandmother.', ['looked', 'was looking', 'she looks', 'looking'], 'D', 'Sau <i>while</i> không có chủ ngữ → V phụ. <i>look</i> là nội động từ (look <u>through</u>) → <b>looking</b>.'),
    K(50, 5, 'When ___ about the company\'s financial crisis, the spokesperson refused to comment.', ['questioning', 'was questioned', 'questioned', 'he questions'], 'C', 'Sau <i>when</i> không có chủ ngữ → V phụ. Phía sau là <i>about</i> (giới từ) → V3 <b>questioned</b> (người phát ngôn <b>bị</b> hỏi).'),
    K(51, 5, 'Unless ___ with extreme caution, these volatile chemicals can cause an explosion.', ['stored', 'storing', 'store', 'are stored'], 'A', 'Sau <i>unless</i> không có chủ ngữ → V phụ. Phía sau là <i>with</i> → V3 <b>stored</b> (hóa chất <b>được</b> cất giữ).'),
    K(52, 5, 'Before ___ a final commitment to the project, you should assess all the potential risks.', ['made', 'you made', 'making', 'make'], 'C', 'Sau <i>before</i> không có chủ ngữ → V phụ. Phía sau là <i>a final commitment</i> (N) → <b>making</b>.'),
    K(53, 5, 'Though ___ for the advanced training program, he turned it down due to health issues.', ['choosing', 'choose', 'was chosen', 'chosen'], 'D', 'Sau <i>though</i> không có chủ ngữ → V phụ. Phía sau là <i>for</i> → V3 <b>chosen</b> (anh ấy <b>được</b> chọn).'),
    K(54, 5, 'Since ___ to the board of directors, she has advocated for greener corporate policies.', ['being appointed', 'appointing', 'appointed', 'having appointed'], 'A', 'Sau <i>since</i> không có chủ ngữ → V phụ, và cô ấy <b>được</b> bổ nhiệm (phía sau là <i>to</i>) → dạng bị động. <i>Since</i> (kể từ khi) thường đi với V-ing, nên dạng tự nhiên nhất là <b>being appointed</b>. Đáp án C <i>appointed</i> vẫn chấp nhận được theo quy tắc của lớp. Nếu cô chữa khác thì bạn theo cô nhé.', 'C'),
    K(55, 5, 'The driver denied speeding, but his vehicle ___ by the highway traffic camera.', ['captured', 'was captured', 'is capturing', 'captures'], 'B', 'Vế sau <i>but</i> có chủ ngữ <i>his vehicle</i> → V chính. Phía sau là <i>by</i> → bị động, quá khứ: <b>was captured</b>.'),
    K(56, 5, 'Because the heavy snowfall ___ the mountain roads, all traffic was completely blocked.', ['was blocked', 'blocking', 'blocked', 'blocks'], 'C', 'Vế có <i>because</i> có chủ ngữ <i>the heavy snowfall</i> → V chính. Phía sau là <i>the mountain roads</i> (N) → chủ động, quá khứ: <b>blocked</b>.'),
    K(57, 5, 'The university updated its admission criteria, so many applicants ___ to retake the test.', ['forced', 'are forcing', 'force', 'were forced'], 'D', 'Vế sau <i>so</i> có chủ ngữ → V chính. Ứng viên <b>bị</b> buộc phải thi lại (<i>force somebody to do</i>), phía sau không có tân ngữ → bị động: <b>were forced</b>.'),
    K(58, 5, 'Although the negotiation ___ late last night, no formal agreement has been signed yet.', ['was concluded', 'concluded', 'is concluding', 'concludes'], 'A', 'Vế có <i>although</i> có chủ ngữ → V chính. Theo quy tắc của lớp: phía sau là trạng ngữ thời gian (<i>late last night</i>) → bị động <b>was concluded</b>. Lưu ý: <i>conclude</i> cũng dùng được như nội động từ (cuộc đàm phán tự kết thúc), nên B <i>concluded</i> cũng đúng.', 'B'),
    K(59, 5, 'The clerk forgot to activate the security system, and the money ___ from the safe.', ['stole', 'was stolen', 'is stealing', 'steal'], 'B', 'Vế sau <i>and</i> có chủ ngữ <i>the money</i> → V chính. Phía sau là <i>from</i> → bị động: <b>was stolen</b>.'),
    K(60, 5, 'If the marketing team ___ the advertisement campaign tomorrow, sales will double.', ['is launched', 'launched', 'launches', 'launching'], 'C', 'Vế có <i>if</i> có chủ ngữ → V chính. Phía sau là N → chủ động. Câu điều kiện loại 1 (<i>will double</i>) → hiện tại đơn: <b>launches</b>.'),
    K(61, 5, 'The office was severely damaged by the flood, yet most files ___ by the IT team.', ['backed up', 'were backed up', 'are backing up', 'back up'], 'B', 'Vế sau <i>yet</i> có chủ ngữ <i>most files</i> → V chính. Phía sau là <i>by</i> → bị động: <b>were backed up</b>.')
  ];

  var BOTRO = [
    // 1–15: từ loại
    B(1, 6, 'The human resources manager requested a list of all ___ who have applied for the position.', ['applicants', 'application', 'applicable', 'apply'], 'A', 'Sau <i>all</i> cần danh từ, và <i>who</i> cho biết đó là <b>người</b> → <b>applicants</b> (ứng viên).'),
    B(2, 6, 'Regular maintenance is essential to ensure the ___ and safety of the factory machinery.', ['reliable', 'reliably', 'reliability', 'reliance'], 'C', 'Sau <i>the</i> cần danh từ, đứng song song với danh từ <i>safety</i> → <b>reliability</b> (độ tin cậy). <i>reliance</i> nghĩa là “sự phụ thuộc”, không hợp nghĩa.'),
    B(3, 6, 'The company decided to invest in new technology to increase its market ___.', ['compete', 'competitive', 'competitiveness', 'competitively'], 'C', 'Sau tính từ sở hữu <i>its</i> + <i>market</i> cần danh từ → <b>competitiveness</b> (sức cạnh tranh).'),
    B(4, 6, 'Due to unexpected flight delays, passengers are requested to show patience and ___.', ['cooperate', 'cooperative', 'cooperation', 'cooperatively'], 'C', '<i>and</i> nối hai từ cùng loại, <i>patience</i> là danh từ → <b>cooperation</b>.'),
    B(5, 6, 'The board of directors expressed their ___ with the financial results of the last quarter.', ['satisfaction', 'satisfy', 'satisfactory', 'satisfied'], 'A', 'Sau tính từ sở hữu <i>their</i> cần danh từ → <b>satisfaction</b>.'),
    B(6, 6, 'The marketing team is looking for a ___ candidate who can handle high-pressure situations.', ['depend', 'dependable', 'dependably', 'dependence'], 'B', 'Giữa <i>a</i> và danh từ <i>candidate</i> cần tính từ → <b>dependable</b> (đáng tin cậy).'),
    B(7, 6, 'Ms. Emily gave a ___ presentation that impressed all the potential investors.', ['persuasion', 'persuasive', 'persuasively', 'persuade'], 'B', 'Giữa <i>a</i> và danh từ <i>presentation</i> cần tính từ → <b>persuasive</b>.'),
    B(8, 6, 'It is ___ to double-check all financial figures before submitting the final report.', ['critically', 'critical', 'criticize', 'criticism'], 'B', 'Cấu trúc <i>It is + tính từ + to V</i> → <b>critical</b> (rất quan trọng).'),
    B(9, 6, 'The new software updates made the system much more ___ than the previous version.', ['efficiency', 'efficient', 'efficiently', 'effect'], 'B', 'Cấu trúc <i>make + tân ngữ + tính từ</i>, và <i>more … than</i> là so sánh tính từ → <b>efficient</b>.'),
    B(10, 6, 'The manager was ___ about the project\'s success after seeing the initial positive feedback.', ['optimism', 'optimistic', 'optimistically', 'optimize'], 'B', 'Sau <i>be</i> cần tính từ → <b>optimistic</b> (lạc quan).'),
    B(11, 6, 'The technician ___ checked the server configurations to prevent any security breaches.', ['careful', 'care', 'carefully', 'carefulness'], 'C', 'Đứng trước động từ <i>checked</i> để bổ nghĩa cho nó → trạng từ <b>carefully</b>.'),
    B(12, 6, 'After a long negotiation, the two companies ___ reached a mutually beneficial agreement.', ['final', 'finally', 'finalize', 'finality'], 'B', 'Giữa chủ ngữ và động từ <i>reached</i> cần trạng từ → <b>finally</b>.'),
    B(13, 6, 'The price of raw materials has risen ___, forcing the manufacturer to adjust retail prices.', ['sharp', 'sharpness', 'sharply', 'sharpen'], 'C', 'Sau nội động từ <i>has risen</i> cần trạng từ chỉ cách thức → <b>sharply</b>.'),
    B(14, 6, 'New employees are expected to arrive ___ at 8:00 AM for the orientation session.', ['prompt', 'promptly', 'promptness', 'prompting'], 'B', 'Sau nội động từ <i>arrive</i> cần trạng từ → <b>promptly</b> (đúng giờ).'),
    B(15, 6, 'The legal department reviewed the contract ___ before it was signed by the CEO.', ['thorough', 'thoroughly', 'thoroughness', 'more thorough'], 'B', 'Câu đã đủ (<i>reviewed the contract</i>), chỗ trống bổ nghĩa cho động từ → trạng từ <b>thoroughly</b> (kỹ lưỡng).'),
    // 16–25: đại từ quan hệ
    B(16, 7, 'The marketing specialist ___ we hired last month has already boosted our online sales.', ['which', 'whom', 'whose', 'when'], 'B', 'Danh từ chỉ người, phía sau đã có chủ ngữ <i>we</i> + động từ <i>hired</i> → cần đại từ làm tân ngữ → <b>whom</b>. (Trong file in bị dính chữ “B. whom. whose”, mình đã tách lại thành B và C.)'),
    B(17, 7, 'The local council is repairing the historic bridge, ___ was damaged during the heavy storm.', ['who', 'where', 'which', 'whose'], 'C', 'Danh từ chỉ vật (<i>bridge</i>), phía sau là động từ <i>was damaged</i> → <b>which</b>. Sau dấu phẩy không dùng <i>that</i>.'),
    B(18, 7, 'Dr. Alan, ___ research on renewable energy was published last week, will speak at the seminar.', ['who', 'which', 'whose', 'whom'], 'C', 'Phía sau là danh từ <i>research</i> (nghiên cứu <b>của</b> Dr. Alan) → <b>whose</b>.'),
    B(19, 7, 'Autumn is the season ___ the leaves change color and tourists flock to the countryside.', ['which', 'when', 'where', 'why'], 'B', 'Danh từ chỉ thời gian (<i>season</i>), phía sau là câu đầy đủ → <b>when</b>.'),
    B(20, 7, 'The candidate ___ possesses the strongest leadership skills will be promoted to team leader.', ['who', 'whom', 'which', 'whose'], 'A', 'Danh từ chỉ người, phía sau là động từ <i>possesses</i> → cần chủ ngữ → <b>who</b>.'),
    B(21, 7, 'This is the modern laboratory ___ our R&D team conducts chemical experiments.', ['which', 'where', 'when', 'whose'], 'B', 'Danh từ chỉ nơi chốn (<i>laboratory</i>), phía sau là câu đầy đủ (có S + V + O) → <b>where</b>.'),
    B(22, 7, 'The client ___ you were talking to on the phone wishes to schedule a face-to-face meeting.', ['which', 'whose', 'whom', 'when'], 'C', 'Danh từ chỉ người, phía sau đã có chủ ngữ <i>you</i> → đại từ làm tân ngữ (talk to <b>whom</b>) → <b>whom</b>.'),
    B(23, 7, 'They are living in a smart apartment ___ balcony faces the stunning West Lake.', ['which', 'whose', 'where', 'who'], 'B', 'Phía sau là danh từ <i>balcony</i> (ban công <b>của</b> căn hộ) → <b>whose</b>.'),
    B(24, 7, '2020 was the memorable year ___ the global pandemic changed the way people work.', ['which', 'when', 'where', 'whom'], 'B', 'Danh từ chỉ thời gian (<i>year</i>), phía sau là câu đầy đủ → <b>when</b>.'),
    B(25, 7, 'The company policy protects employees ___ report unethical behavior within the organization.', ['who', 'which', 'whom', 'whose'], 'A', 'Danh từ chỉ người, phía sau là động từ <i>report</i> → <b>who</b>.'),
    // 26–40: hòa hợp chủ ngữ – động từ
    B(26, 8, 'The quality of these newly manufactured electronic components ___ strictly monitored.', ['is', 'are', 'have been', 'were'], 'A', 'Chủ ngữ chính là <i>The quality</i> (số ít); <i>of these … components</i> chỉ là phần bổ nghĩa → <b>is</b>.'),
    B(27, 8, 'Neither the department manager nor the team members ___ present at the emergency meeting.', ['was', 'were', 'is', 'has been'], 'B', '<i>Neither … nor …</i>: động từ chia theo chủ ngữ <b>gần nhất</b> là <i>the team members</i> (số nhiều) → <b>were</b>.'),
    B(28, 8, 'Every student and teacher in this language center ___ access to the digital library.', ['have', 'has', 'having', 'are having'], 'B', '<i>Every … and …</i> luôn đi với động từ số ít → <b>has</b>.'),
    B(29, 8, 'Statistics ___ to be a challenging subject for many business students at the university.', ['prove', 'proves', 'are proving', 'have proved'], 'B', '<i>Statistics</i> ở đây là tên <b>môn học</b> (môn thống kê), dù tận cùng -s vẫn là số ít → <b>proves</b>.'),
    B(30, 8, 'A number of local residents ___ complained about the noise from the nearby construction site.', ['has', 'have', 'is', 'was'], 'B', '<i>A number of</i> + N số nhiều (nghĩa “nhiều”) → động từ số nhiều → <b>have</b>.'),
    B(31, 8, 'The number of international tourists visiting Vietnam ___ significantly this year.', ['have increased', 'has increased', 'are increasing', 'increase'], 'B', '<i>The number of</i> (“con số”) → động từ số ít → <b>has increased</b>.'),
    B(32, 8, 'Ten thousand dollars ___ a large sum of money for a fresh graduate to save in one year.', ['is', 'are', 'were', 'have been'], 'A', 'Số tiền được xem là <b>một khoản</b> → số ít → <b>is</b>.'),
    B(33, 8, 'The committee ___ currently debating whether to approve the budget for the marketing campaign.', ['are', 'is', 'have been', 'were'], 'B', 'Danh từ tập thể (<i>committee</i>) hoạt động như một khối → số ít; có <i>currently</i> → <b>is</b> debating.'),
    B(34, 8, 'Either the CEO or his executive assistants ___ going to attend the international trade fair.', ['is', 'are', 'was', 'has been'], 'B', '<i>Either … or …</i>: chia theo chủ ngữ <b>gần nhất</b> là <i>his executive assistants</i> (số nhiều) → <b>are</b>.'),
    B(35, 8, 'Bread and butter ___ the standard breakfast served at this traditional boutique hotel.', ['are', 'is', 'were', 'have been'], 'B', '<i>Bread and butter</i> là <b>một món</b> ăn → số ít → <b>is</b>.'),
    B(36, 8, 'Anyone who ___ to participate in the charity marathon must register by Friday.', ['wish', 'wishes', 'wishing', 'have wished'], 'B', '<i>Anyone</i> là số ít → động từ trong MĐQH cũng số ít → <b>wishes</b>.'),
    B(37, 8, 'The books that I borrowed from the city library last week ___ overdue.', ['is', 'was', 'are', 'has been'], 'C', 'Chủ ngữ chính là <i>The books</i> (số nhiều); phần <i>that I borrowed…</i> chỉ bổ nghĩa → <b>are</b>.'),
    B(38, 8, 'There ___ several unexpected items on the agenda for today\'s afternoon session.', ['is', 'was', 'are', 'has been'], 'C', '<i>There + be</i>: chia theo danh từ phía sau, <i>several items</i> là số nhiều → <b>are</b>.'),
    B(39, 8, 'Physics ___ a fundamental role in understanding the mechanisms of modern engineering.', ['play', 'plays', 'playing', 'have played'], 'B', '<i>Physics</i> là tên môn học → số ít → <b>plays</b>.'),
    B(40, 8, 'Accompanied by her dynamic marketing team, the director ___ visiting the new branch today.', ['are', 'is', 'were', 'have been'], 'B', 'Chủ ngữ là <i>the director</i> (số ít); cụm <i>Accompanied by…</i> không tính vào chủ ngữ → <b>is</b>.'),
    // 41–55: -ing / -ed
    B(41, 2, 'The business presentation was so ___ that several potential investors fell asleep.', ['boring', 'bored', 'bore', 'boredom'], 'A', 'Bài thuyết trình <b>gây ra</b> sự chán → <b>boring</b>.'),
    B(42, 2, 'The HR department was flooded with applications from ___ candidates after the job post went viral.', ['exciting', 'excited', 'excite', 'excitement'], 'B', 'Ứng viên là người <b>cảm thấy</b> hào hứng → <b>excited</b>.'),
    B(43, 2, 'The customer service team spent hours trying to calm down the ___ client.', ['frustrating', 'frustrated', 'frustrate', 'frustration'], 'B', 'Khách hàng là người <b>cảm thấy</b> bực bội → <b>frustrated</b>.'),
    B(44, 2, 'Learning a new language can be a very ___ experience if you have the right mindset.', ['rewarding', 'rewarded', 'reward', 'rewards'], 'A', 'Trải nghiệm <b>mang lại</b> giá trị → <b>rewarding</b> (đáng làm).'),
    B(45, 2, 'The technical team is currently trying to recover the ___ data from the crashed server.', ['losing', 'lost', 'lose', 'loose'], 'B', 'Dữ liệu <b>bị</b> mất → V3 <b>lost</b>.'),
    B(46, 2, 'Working under a strict deadline can produce extremely ___ results for the creative team.', ['stressing', 'stressed', 'stressful', 'stress'], 'C', 'Cần tính từ đứng trước <i>results</i>. Tính từ của <i>stress</i> là <b>stressful</b> (gây căng thẳng); <i>stressed</i> dùng cho người cảm thấy căng thẳng, còn <i>stressing</i> không dùng làm tính từ.'),
    B(47, 2, 'The children were ___ when they found out they were going to the water park.', ['thrilling', 'thrilled', 'thrill', 'thrills'], 'B', 'Bọn trẻ <b>cảm thấy</b> vui sướng → <b>thrilled</b>.'),
    B(48, 2, 'The report contains ___ information regarding the company\'s financial growth.', ['encouraging', 'encouraged', 'encourage', 'encouragement'], 'A', 'Thông tin <b>gây ra</b> sự khích lệ → <b>encouraging</b>.'),
    B(49, 2, 'We need to replace the ___ window glass in the main conference room immediately.', ['breaking', 'broken', 'break', 'broke'], 'B', 'Kính <b>bị</b> vỡ → V3 <b>broken</b>.'),
    B(50, 2, 'It was an ___ moment when the speaker forgot his lines right in front of the large audience.', ['embarrassing', 'embarrassed', 'embarrass', 'embarrassment'], 'A', 'Khoảnh khắc <b>gây ra</b> sự xấu hổ → <b>embarrassing</b> (và chỉ <i>an</i> mới đi được với từ bắt đầu bằng nguyên âm).'),
    B(51, 2, 'Consumers are becoming increasingly ___ about the safety of genetically modified food.', ['concerning', 'concerned', 'concern', 'concerns'], 'B', 'Người tiêu dùng <b>cảm thấy</b> lo ngại → <b>concerned</b> (be concerned about).'),
    B(52, 2, 'The dynamic marketing campaign generated a ___ amount of interest from the public.', ['surprising', 'surprised', 'surprise', 'surprisingly'], 'A', 'Mức độ quan tâm <b>gây ra</b> bất ngờ → <b>surprising</b>.'),
    B(53, 2, 'The manager gave a highly ___ speech that motivated the team to achieve their sales targets.', ['inspiring', 'inspired', 'inspire', 'inspiration'], 'A', 'Bài phát biểu <b>truyền</b> cảm hứng → <b>inspiring</b>.'),
    B(54, 2, 'After hiking up the steep mountain trail for five hours, the tourists were completely ___.', ['exhausting', 'exhausted', 'exhaust', 'exhausts'], 'B', 'Du khách <b>cảm thấy</b> kiệt sức → <b>exhausted</b>.'),
    B(55, 2, 'The user guide provides a detailed explanation of the ___ features of the new smartphone.', ['updating', 'updated', 'update', 'updates'], 'B', 'Tính năng <b>được</b> cập nhật → V3 <b>updated</b>.'),
    // 56–65: chủ động / bị động
    B(56, 3, 'The new marketing strategy ___ by the board of directors early yesterday morning.', ['approved', 'was approved', 'is approved', 'was approving'], 'B', 'Phía sau là <i>by</i> → bị động; <i>yesterday</i> → <b>was approved</b>.'),
    B(57, 3, 'The technical support team ___ the company\'s main servers every Sunday night.', ['maintains', 'is maintained', 'maintained', 'are maintaining'], 'A', 'Phía sau là <i>the company’s main servers</i> (N) → chủ động; <i>every Sunday</i> → hiện tại đơn, <i>team</i> số ít → <b>maintains</b>.'),
    B(58, 3, 'Valuable customer information ___ in a secure cloud database to prevent cyberattacks.', ['stores', 'is stored', 'storing', 'stored'], 'B', 'Câu chưa có V chính. Phía sau là <i>in</i> → bị động: <b>is stored</b>.'),
    B(59, 3, 'Chef Nguyen ___ a special five-course menu for the grand opening ceremony next week.', ['is preparing', 'is being prepared', 'prepared', 'was prepared'], 'A', 'Phía sau là <i>a special … menu</i> (N) → chủ động; sự kiện <i>next week</i> đang được chuẩn bị → <b>is preparing</b>.'),
    B(60, 3, 'All factory workers ___ to wear protective gear while operating heavy machinery.', ['require', 'are required', 'requiring', 'required'], 'B', 'Công nhân <b>được yêu cầu</b> (<i>require somebody to do</i>), phía sau không có tân ngữ → bị động: <b>are required</b>.'),
    B(61, 3, 'The construction company ___ the new suspension bridge ahead of schedule last year.', ['completed', 'was completed', 'is completing', 'has completed'], 'A', 'Phía sau là <i>the new suspension bridge</i> (N) → chủ động; <i>last year</i> → quá khứ đơn: <b>completed</b>.'),
    B(62, 3, 'Thousands of job opportunities ___ by the booming tourism industry in recent years.', ['created', 'have created', 'have been created', 'are creating'], 'C', 'Phía sau là <i>by</i> → bị động; <i>in recent years</i> → hiện tại hoàn thành: <b>have been created</b>.'),
    B(63, 3, 'A professional catering service ___ the food and drinks for the annual gala dinner.', ['will provide', 'will be provided', 'provides', 'provided'], 'A', 'Phía sau là <i>the food and drinks</i> (N) → chủ động, loại B. Bữa tiệc chưa diễn ra → <b>will provide</b> hợp nhất. Câu không có mốc thời gian rõ ràng nên C và D (cũng là chủ động) vẫn được chấp nhận.', 'CD'),
    B(64, 3, 'The quarterly financial report ___ by the accounting team at this very moment.', ['is reviewing', 'is being reviewed', 'reviews', 'has reviewed'], 'B', 'Phía sau là <i>by</i> → bị động; <i>at this very moment</i> → tiếp diễn: <b>is being reviewed</b>.'),
    B(65, 3, 'The historical monument ___ by hundreds of international tourists every day.', ['visits', 'is visited', 'visited', 'is visiting'], 'B', 'Phía sau là <i>by</i> → bị động; <i>every day</i> → <b>is visited</b>.')
  ];

  /* ---------- 3 bài bổ trợ mới (nội dung file bổ trợ, câu 1–40) ---------- */
  var EXTRA = [
    {
      id: 6, icon: '🧩', extra: true,
      title: 'Từ loại: danh từ, tính từ, trạng từ',
      short: 'Nhìn vị trí chỗ trống để chọn đúng loại từ',
      date: 'File bổ trợ, câu 1–15',
      sections: [
        {
          title: 'Nhận diện bằng đuôi từ',
          html:
            '<table><tr><th>Loại từ</th><th>Đuôi hay gặp</th><th>Ví dụ</th></tr>' +
            '<tr><td><b>Danh từ</b> (N)</td><td>-tion, -ment, -ness, -ity, -ance/-ence, -er/-or/-ant (chỉ người)</td><td>cooperation, satisfaction, reliability, applicant</td></tr>' +
            '<tr><td><b>Tính từ</b> (Adj)</td><td>-ive, -able, -ful, -ic, -al, -ous, -ent/-ant</td><td>persuasive, dependable, critical, efficient</td></tr>' +
            '<tr><td><b>Trạng từ</b> (Adv)</td><td>tính từ + <b>-ly</b></td><td>carefully, finally, sharply, promptly</td></tr></table>'
        },
        {
          title: 'Nhìn vị trí để chọn loại từ',
          html:
            '<div class="duo">' +
            '<div class="box sky"><h4>Cần DANH TỪ khi đứng sau</h4><p>a / an / the · my / its / their… · all, some, many… · giới từ · hoặc đứng song song qua <i>and</i> với một danh từ khác</p><p class="ex">the <b>reliability</b> and safety<br>their <b>satisfaction</b></p></div>' +
            '<div class="box mint"><h4>Cần TÍNH TỪ khi</h4><p>đứng trước danh từ · sau <i>be / become / seem</i> · trong cấu trúc <i>It is + adj + to V</i> · <i>make + O + adj</i> · <i>more … than</i></p><p class="ex">a <b>dependable</b> candidate<br>It is <b>critical</b> to…</p></div>' +
            '</div>' +
            '<div class="box sun"><h4>Cần TRẠNG TỪ khi</h4><p>bổ nghĩa cho động từ: đứng giữa chủ ngữ và động từ, hoặc sau nội động từ, hoặc khi câu đã đủ thành phần</p><p class="ex">The technician <b>carefully</b> checked…<br>Prices have risen <b>sharply</b>.</p></div>'
        }
      ],
      questions: []
    },
    {
      id: 7, icon: '🔗', extra: true,
      title: 'Chọn đại từ quan hệ',
      short: 'who, whom, whose, which, when, where',
      date: 'File bổ trợ, câu 16–25',
      sections: [
        {
          title: 'Bảng chọn nhanh',
          html:
            '<table><tr><th>Danh từ đứng trước</th><th>Phía sau chỗ trống</th><th>Chọn</th></tr>' +
            '<tr><td>Người</td><td>Động từ (chưa có chủ ngữ)</td><td><b>who</b></td></tr>' +
            '<tr><td>Người</td><td>Đã có chủ ngữ + động từ (thiếu tân ngữ)</td><td><b>whom</b></td></tr>' +
            '<tr><td>Vật</td><td>Động từ, hoặc S + V thiếu tân ngữ</td><td><b>which</b> (hoặc <i>that</i> nếu không có dấu phẩy)</td></tr>' +
            '<tr><td>Người / vật</td><td><b>Danh từ</b> (quan hệ sở hữu: “của”)</td><td><b>whose</b></td></tr>' +
            '<tr><td>Thời gian (year, day, season…)</td><td>Câu đầy đủ</td><td><b>when</b></td></tr>' +
            '<tr><td>Nơi chốn (place, laboratory…)</td><td>Câu đầy đủ</td><td><b>where</b></td></tr></table>' +
            '<p class="tip">💡 Sau dấu phẩy không dùng <i>that</i>. Ví dụ: <i>the historic bridge, <b>which</b> was damaged…</i></p>'
        },
        {
          title: 'Ví dụ',
          html:
            '<p class="ex">The candidate <b>who</b> possesses… <span class="vi">(sau là động từ)</span><br>' +
            'The specialist <b>whom</b> we hired… <span class="vi">(sau là chủ ngữ “we”)</span><br>' +
            'Dr. Alan, <b>whose</b> research… <span class="vi">(sau là danh từ)</span><br>' +
            'the laboratory <b>where</b> our team conducts experiments <span class="vi">(câu đầy đủ)</span></p>'
        }
      ],
      questions: []
    },
    {
      id: 8, icon: '⚖️', extra: true,
      title: 'Hòa hợp chủ ngữ – động từ',
      short: 'Chủ ngữ số ít hay số nhiều?',
      date: 'File bổ trợ, câu 26–40',
      sections: [
        {
          title: 'Tìm đúng chủ ngữ chính',
          html:
            '<p>Bỏ qua phần bổ nghĩa (cụm <i>of…</i>, mệnh đề <i>that/who…</i>, cụm <i>Accompanied by…</i>) để tìm chủ ngữ thật.</p>' +
            '<p class="ex"><b>The quality</b> of these components <b>is</b>…<br><b>The books</b> that I borrowed last week <b>are</b>…</p>'
        },
        {
          title: 'Các quy tắc hay gặp',
          html:
            '<table><tr><th>Trường hợp</th><th>Động từ</th></tr>' +
            '<tr><td><b>Neither A nor B</b> / <b>Either A or B</b></td><td>Chia theo <b>B</b> (chủ ngữ gần nhất)</td></tr>' +
            '<tr><td><b>Every / Each</b> … and …</td><td>Số ít</td></tr>' +
            '<tr><td><b>A number of</b> + N số nhiều</td><td>Số nhiều</td></tr>' +
            '<tr><td><b>The number of</b> + N</td><td>Số ít</td></tr>' +
            '<tr><td>Môn học tận cùng -s: physics, statistics, economics…</td><td>Số ít</td></tr>' +
            '<tr><td>Số tiền, khoảng thời gian, khoảng cách (ten thousand dollars)</td><td>Số ít</td></tr>' +
            '<tr><td>Cặp danh từ chỉ một món: bread and butter</td><td>Số ít</td></tr>' +
            '<tr><td>Danh từ tập thể: committee, team, board…</td><td>Thường số ít</td></tr>' +
            '<tr><td>anyone, everyone, someone…</td><td>Số ít</td></tr>' +
            '<tr><td><b>There + be</b> + N</td><td>Chia theo N phía sau</td></tr></table>'
        }
      ],
      questions: []
    }
  ];

  /* ---------- gắn câu hỏi vào từng bài ---------- */
  var all = G.LESSONS.concat(EXTRA);
  function byId(id) { for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; }
  KTDG.concat(BOTRO).forEach(function (q) { byId(q.lesson).questions.push(q); });

  // Hướng dẫn cách làm cả đề: hiện ở trang "Lời giải" của từng đề
  var GUIDE_KTDG =
    '<p>Đề có 2 phần: <b>câu 1–40</b> là V chính / V phụ trong câu đơn (Mốc 4), <b>câu 41–61</b> có thêm mệnh đề quan hệ và liên từ (Mốc 5). Mỗi câu làm theo thứ tự:</p>' +
    '<ol class="steps">' +
    '<li><b>Gạch chân các động từ đã chia</b> trong câu (có thì, đi với chủ ngữ). Xem câu / vế câu <b>đã có V chính chưa</b>.</li>' +
    '<li><b>Đã có V chính</b> → chỗ trống là <b>V phụ</b>, loại ngay các đáp án có <i>is / was / will…</i>. Phía sau có danh từ, hoặc là nội động từ → <b>V-ing</b>. Phía sau là giới từ (by, in, on…), trạng từ, thời gian, hết câu → <b>V3</b>.</li>' +
    '<li><b>Chưa có V chính</b> → chỗ trống là <b>V chính</b>: nhìn phía sau để chọn chủ động hay bị động, rồi chọn thì theo dấu hiệu thời gian (yesterday, next year, since…).</li>' +
    '<li><b>Có who / which / that:</b> động từ trong mệnh đề quan hệ cũng là <b>V chính</b>, phải chia. Câu lúc này có 2 V chính: một trong mệnh đề quan hệ, một của câu chính.</li>' +
    '<li><b>Có liên từ</b> (because, although, when, after, before…): sau liên từ <b>có chủ ngữ</b> → V chính; <b>không có chủ ngữ</b> → V phụ (V-ing / V3).</li>' +
    '</ol>';
  var GUIDE_BOTRO =
    '<p>File bổ trợ gồm 5 phần, mỗi phần một kỹ năng. Mẹo chung: <b>nhìn từ đứng ngay trước và ngay sau chỗ trống</b> trước khi dịch cả câu.</p>' +
    '<table><tr><th>Câu</th><th>Kỹ năng</th><th>Mẹo nhanh</th></tr>' +
    '<tr><td>1–15</td><td>Từ loại</td><td>Sau a / the / my / giới từ → <b>danh từ</b>. Trước danh từ, sau be / become → <b>tính từ</b>. Bổ nghĩa động từ, câu đã đủ thành phần → <b>trạng từ</b> (-ly).</td></tr>' +
    '<tr><td>16–25</td><td>Đại từ quan hệ</td><td>Người + động từ → <b>who</b>; người + S V → <b>whom</b>; vật → <b>which</b>; + danh từ → <b>whose</b>; thời gian / nơi chốn + câu đầy đủ → <b>when / where</b>.</td></tr>' +
    '<tr><td>26–40</td><td>Hòa hợp S – V</td><td>Bỏ qua cụm <i>of…</i>, mệnh đề <i>who / that…</i> để tìm <b>chủ ngữ thật</b>. Neither A nor B → chia theo B; a number of → số nhiều; the number of → số ít.</td></tr>' +
    '<tr><td>41–55</td><td>V-ing hay V3</td><td>Danh từ <b>tự làm</b> → V-ing; <b>bị làm</b> → V3. Gây cảm xúc → -ing; người cảm thấy → -ed.</td></tr>' +
    '<tr><td>56–65</td><td>Chủ động / bị động</td><td>Sau chỗ trống có danh từ → <b>chủ động</b>; không có → <b>bị động</b>. Nội động từ không có bị động.</td></tr>' +
    '</table>';

  G.EXTRA = EXTRA;
  G.SETS = [
    { id: 'ktdg', icon: '📝', title: 'Đề KTĐG Buổi 10.3: V chính / V phụ', short: 'Đúng thứ tự như đề gốc', questions: KTDG, guide: GUIDE_KTDG },
    { id: 'botro', icon: '📚', title: 'Bổ trợ: từ loại → chủ động / bị động', short: 'Đúng thứ tự như đề gốc', questions: BOTRO, guide: GUIDE_BOTRO }
  ];
})();
