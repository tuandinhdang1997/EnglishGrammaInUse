(function () {
  'use strict';

  var G = window.GRAMMAR;
  var LESSONS = G.LESSONS;
  var KEY = 'vuon-ngu-phap-v1';
  var app = document.getElementById('app');

  /* ---------------- lưu tiến độ ---------------- */
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { best: s.best || {}, unlockAll: !!s.unlockAll, attempts: s.attempts || {}, last: s.last || {}, hideAns: !!s.hideAns };
    } catch (e) {
      return { best: {}, unlockAll: false, attempts: {}, last: {}, hideAns: false };
    }
  }
  var state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ }
  }

  // Đề thi (làm nguyên đề + bài kiểm tra tổng): đạt từ 70%. Luyện tập theo mốc: từ 80%.
  function isSetKey(id) { return typeof id === 'string' && id.indexOf('de-') === 0; }
  function isExam(id) { return id === 'final' || isSetKey(id); }
  function passMark(id) { return Math.round((isExam(id) ? G.EXAM_PASS : G.PASS) * 100); }
  function marked(id) { return (G.MARKED_DONE || []).indexOf(id) >= 0; }   // mốc được đánh dấu sẵn là đã học
  function passed(id) { return marked(id) || (state.best[id] || 0) >= passMark(id); }
  var EXTRA = G.EXTRA || [];
  var SETS = G.SETS || [];
  // Vị trí của bài trên lộ trình chính (-1 nếu không phải mốc chính). Số mốc hiển thị = vị trí + 1,
  // không dùng id vì id 6–8 là bài bổ trợ, Mốc 6 có id 9.
  function mainIndex(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i;
    return -1;
  }
  function mocNo(id) { return mainIndex(id) + 1; }
  function unlocked(id) {
    if (state.unlockAll) return true;
    if (id === 'final') return true;        // bài kiểm tra tổng: luôn mở (user muốn mở khóa hết)
    if (isSetKey(id)) return true;          // làm nguyên đề: luôn mở
    var i = mainIndex(id);
    if (i < 0) return true;                 // bài bổ trợ: luôn mở
    return i === 0 || passed(LESSONS[i - 1].id);
  }
  function lessonById(id) {
    if (id === 'final') return G.FINAL;
    if (typeof id === 'string' && id.indexOf('de-') === 0) {
      for (var j = 0; j < SETS.length; j++) if ('de-' + SETS[j].id === id) return SETS[j];
      return null;
    }
    var list = LESSONS.concat(EXTRA);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ---------------- tiện ích ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function go(hash) { location.hash = hash; }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function confetti() {
    var box = document.getElementById('confetti');
    var bits = ['🌸', '🍃', '⭐', '🌼', '🎉', '✨'];
    for (var i = 0; i < 36; i++) {
      var s = document.createElement('span');
      s.textContent = bits[i % bits.length];
      s.style.left = Math.random() * 100 + 'vw';
      s.style.fontSize = 16 + Math.random() * 18 + 'px';
      s.style.animationDuration = 2 + Math.random() * 2 + 's';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      box.appendChild(s);
    }
    setTimeout(function () { box.innerHTML = ''; }, 5000);
  }

  function topbar(back) {
    return '<header class="topbar">' +
      (back ? '<a class="back" href="' + back + '">← Lộ trình</a>' : '<span></span>') +
      '<a class="brand" href="#/"><span class="logo">🌳</span> Vườn ngữ pháp</a>' +
      '<a class="back" href="#/so-do" title="Sơ đồ tổng">🧭 Sơ đồ</a>' +
      '</header>';
  }

  /* ---------------- trang chủ: lộ trình ---------------- */
  function viewHome() {
    var done = LESSONS.filter(function (l) { return passed(l.id); }).length;
    var pct = Math.round((done / LESSONS.length) * 100);

    var html = topbar(false) + '<main class="wrap">' +
      '<section class="hero">' +
      '<h1>Học lại ngữ pháp động từ</h1>' +
      '<p>' + LESSONS.length + ' cột mốc ngữ pháp cho TOEIC Part 5. Mỗi bài: đọc lý thuyết → luyện 10 câu → đúng từ <b>80%</b> là mở khóa bài sau.</p>' +
      '<div class="progress big"><span style="width:' + pct + '%"></span></div>' +
      '<p class="muted">Đã qua <b>' + done + '/' + LESSONS.length + '</b> cột mốc</p>' +
      '</section><ol class="path">';

    LESSONS.forEach(function (l) {
      html += milestone(l, 'Mốc ' + mocNo(l.id), l.short);
    });
    html += milestone(G.FINAL, 'Về đích', 'Trộn câu hỏi của cả ' + LESSONS.length + ' bài') + '</ol>';

    if (EXTRA.length) {
      html += '<h2 class="sub">🧩 Bài bổ trợ <small>luôn mở, học lúc nào cũng được</small></h2><div class="grid">' +
        EXTRA.map(function (l) { return mini(l, '#/bai/' + l.id, '#/luyen/' + l.id, l.id); }).join('') + '</div>';
    }
    if (SETS.length) {
      html += '<h2 class="sub">📝 Làm nguyên đề <small>làm trọn cả đề, chấm điểm từng câu, không ảnh hưởng việc mở khóa</small></h2><div class="grid">' +
        SETS.map(function (s) { return mini(s, null, '#/de/' + s.id, 'de-' + s.id); }).join('') + '</div>';
    }

    html += '<section class="extras">' +
      '<a class="card link" href="#/so-do"><span class="big-ico">🧭</span><div><h3>Sơ đồ tổng</h3><p class="muted">Các bước xử lý mọi câu chia động từ trên một trang</p></div></a>' +
      '<a class="card link" href="de-thi/"><span class="big-ico">📝</span><div><h3>Luyện đề tổng hợp</h3><p class="muted">10 đề × 60 câu TOEIC Part 5, các dạng trộn lẫn, chọn đáp án là có lời giải ngay</p></div></a>' +
      '</section>' +
      '<footer class="foot">' +
      '<label class="switch"><input type="checkbox" id="unlockAll"' + (state.unlockAll ? ' checked' : '') + '> Mở khóa tất cả bài (học tự do)</label>' +
      '<button class="btn ghost small" id="reset">Xóa tiến độ</button>' +
      '</footer></main>';
    app.innerHTML = html;

    document.getElementById('unlockAll').onchange = function (e) {
      state.unlockAll = e.target.checked; save(); render();
    };
    document.getElementById('reset').onclick = function () {
      if (confirm('Xóa toàn bộ điểm và tiến độ học?')) {
        state = { best: {}, unlockAll: false, attempts: {}, last: {}, hideAns: false }; save(); render(); toast('Đã xóa tiến độ');
      }
    };
  }

  function milestone(l, label, sub) {
    var open = unlocked(l.id);
    var ok = passed(l.id);
    var best = state.best[l.id];
    var cls = ok ? 'done' : open ? 'open' : 'locked';
    var status = ok ? (best >= passMark(l.id) ? '✅ Đã qua · ' + best + '%' : '✅ Đã học · đánh dấu đã qua' + (best != null ? ' (cao nhất ' + best + '%)' : '')) : best != null ? 'Cao nhất: ' + best + '% (cần ' + passMark(l.id) + '%)' : open ? 'Chưa làm' : '🔒 Qua bài trước để mở';
    var isFinal = l.id === 'final';
    var buttons = open
      ? (isFinal ? '' : '<a class="btn" href="#/bai/' + l.id + '">📖 Học bài</a>') +
        '<a class="btn ' + (isFinal ? '' : 'alt') + '" href="#/luyen/' + l.id + '">✍️ ' + (isFinal ? 'Làm bài kiểm tra' : 'Luyện tập') + '</a>'
      : '';
    return '<li class="stone ' + cls + '">' +
      '<div class="dot">' + (open ? l.icon : '🔒') + '</div>' +
      '<div class="card">' +
      '<p class="label">' + label + (l.date ? ' · <span class="muted">' + l.date + '</span>' : '') + '</p>' +
      '<h3>' + esc(l.title) + '</h3>' +
      '<p class="muted">' + esc(sub) + '</p>' +
      '<p class="status">' + status + '</p>' +
      '<div class="actions">' + buttons + '</div>' +
      '</div></li>';
  }

  // thẻ nhỏ cho bài bổ trợ / đề gốc
  function mini(l, learnHref, practiceHref, key) {
    var best = state.best[key];
    var tries = state.attempts[key] || 0;
    var status = best == null ? 'Chưa làm'
      : !isExam(key) ? 'Cao nhất: ' + best + '%'
      : passed(key) ? '✅ Đạt · cao nhất ' + best + '%'
      : '❌ Chưa đạt · cao nhất ' + best + '% (cần ' + passMark(key) + '%) → làm lại';
    if (isExam(key)) status += (tries ? ' · đã làm ' + tries + ' lần' : '');
    return '<div class="card mini' + (isExam(key) && best != null ? (passed(key) ? ' ok' : ' no') : '') + '">' +
      '<div class="mini-head"><span class="big-ico">' + l.icon + '</span><div><h3>' + esc(l.title) + '</h3>' +
      '<p class="muted">' + esc(l.short) + ' · ' + l.questions.length + ' câu</p></div></div>' +
      (isExam(key) ? '<p class="muted target">🎯 Mục tiêu: đúng từ ' + passMark(key) + '% (' + Math.ceil(l.questions.length * passMark(key) / 100) + '/' + l.questions.length + ' câu)</p>' : '') +
      '<p class="status">' + status + '</p>' +
      '<div class="actions">' +
      (learnHref ? '<a class="btn" href="' + learnHref + '">📖 Học bài</a>' : '') +
      '<a class="btn alt" href="' + practiceHref + '">✍️ ' + (learnHref ? 'Luyện tập' : (best != null && !passed(key) ? 'Làm lại đề' : 'Làm đề')) + '</a>' +
      (isSetKey(key) ? '<a class="btn ghost" href="#/giai/' + key.slice(3) + '">📖 Lời giải</a>' : '') +
      '</div></div>';
  }

  /* ---------------- trang bài học ---------------- */
  function viewLesson(id) {
    var l = lessonById(id);
    if (!l || id === 'final') return go('#/');
    if (!unlocked(id)) { toast('Bài này chưa mở khóa'); return go('#/'); }

    var html = topbar('#/') + '<main class="wrap">' +
      '<section class="lesson-head"><span class="big-ico">' + l.icon + '</span><div>' +
      '<p class="label">' + (l.extra ? 'Bài bổ trợ' : 'Mốc ' + mocNo(l.id)) + (l.date ? ' · ' + l.date : '') + '</p><h1>' + esc(l.title) + '</h1></div></section>' +
      '<nav class="toc">' + l.sections.map(function (s, i) {
        return '<a href="#sec-' + i + '" data-sec="' + i + '">' + (i + 1) + '. ' + esc(s.title) + '</a>';
      }).join('') + '</nav>';

    l.sections.forEach(function (s, i) {
      html += '<article class="card section" id="sec-' + i + '"><h2><span class="num">' + (i + 1) + '</span>' + esc(s.title) + '</h2>' + s.html + '</article>';
    });

    html +='<section class="cta card"><h3>Hiểu rồi? Luyện ngay nhé!</h3>' +
      '<p class="muted">Mỗi lượt ' + Math.min(G.QUIZ_SIZE, l.questions.length) + ' câu chọn ngẫu nhiên từ ' + l.questions.length + ' câu của bài, chấm ngay từng câu, có giải thích.</p>' +
      '<a class="btn big" href="#/luyen/' + l.id + '">✍️ Bắt đầu luyện tập</a></section></main>';
    app.innerHTML = html;

    // mục lục: cuộn mượt, không đổi hash (hash đang dùng cho điều hướng)
    app.querySelectorAll('.toc a').forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        document.getElementById('sec-' + a.dataset.sec).scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }

  /* ---------------- luyện tập ---------------- */
  var quiz = null;

  function startQuiz(id) {
    var l = lessonById(id);
    if (!l) return go('#/');
    if (!unlocked(id)) { toast('Bài này chưa mở khóa'); return go('#/'); }
    var isSet = typeof id === 'string' && id.indexOf('de-') === 0;
    var pool = id === 'final' ? mixedFinal() : l.questions;
    var picked = isSet ? pool.slice() : shuffle(pool).slice(0, Math.min(G.QUIZ_SIZE, pool.length));
    var qs = picked.map(function (q) {
      return { q: q.q, a: q.a, also: q.also || [], why: q.why, src: q.src, opts: q.fixed ? q.opts.slice() : shuffle(q.opts) };
    });
    quiz = { id: id, lesson: l, isSet: isSet, qs: qs, i: 0, score: 0, answered: false, wrong: [], chosen: [] };
    viewQuestion();
  }

  // Bài kiểm tra tổng: câu riêng của bài tổng + 2 câu điền chỗ trống từ mỗi mốc
  function mixedFinal() {
    var extra = [];
    LESSONS.forEach(function (l) {
      var fill = l.questions.filter(function (q) { return q.q.indexOf('___') >= 0; });
      extra = extra.concat(shuffle(fill).slice(0, 2));
    });
    return G.FINAL.questions.concat(extra);
  }

  function quizTitle(z) {
    if (z.id === 'final') return G.FINAL.title;
    if (z.isSet) return z.lesson.title;
    if (z.lesson.extra) return 'Bài bổ trợ: ' + z.lesson.title;
    return 'Mốc ' + mocNo(z.id) + ': ' + z.lesson.title;
  }

  function viewQuestion() {
    var z = quiz;
    var item = z.qs[z.i];
    var pct = Math.round((z.i / z.qs.length) * 100);
    var title = quizTitle(z);

    app.innerHTML = topbar('#/') + '<main class="wrap narrow">' +
      '<p class="label center">' + esc(title) + '</p>' +
      (isExam(z.id) ? '<p class="target center">🎯 Mục tiêu: đúng từ ' + passMark(z.id) + '% (' + Math.ceil(z.qs.length * passMark(z.id) / 100) + '/' + z.qs.length + ' câu) mới đạt</p>' : '') +
      '<div class="quizbar"><div class="progress"><span style="width:' + pct + '%"></span></div>' +
      '<span class="count">' + (z.i + 1) + '/' + z.qs.length + '</span><span class="score">⭐ ' + z.score + '</span></div>' +
      '<section class="card qcard">' +
      (item.src ? '<p class="src">📄 ' + esc(item.src) + '</p>' : '') +
      '<p class="question">' + item.q.replace('___', '<span class="blank">______</span>') + '</p>' +
      '<div class="opts">' + item.opts.map(function (o, k) {
        return '<button class="opt" data-v="' + esc(o) + '"><span class="key">' + 'ABCD'.charAt(k) + '</span>' + esc(o) + '</button>';
      }).join('') + '</div>' +
      '<div class="feedback" id="fb" aria-live="polite"></div>' +
      '</section>' +
      '<p class="hint muted center">Mẹo: bấm phím A, B, C, D (hoặc 1, 2, 3, 4) để chọn · Enter để sang câu tiếp</p>' +
      '</main>';

    app.querySelectorAll('.opt').forEach(function (b) {
      b.onclick = function () { answer(b.dataset.v); };
    });
  }

  function answer(v) {
    var z = quiz;
    if (!z || z.answered) return;
    z.answered = true;
    var item = z.qs[z.i];
    var alt = item.also.indexOf(v) >= 0;
    var ok = v === item.a || alt;
    z.chosen[z.i] = v;
    if (ok) z.score++; else z.wrong.push({ item: item, chose: v });

    app.querySelectorAll('.opt').forEach(function (b) {
      b.disabled = true;
      if (b.dataset.v === item.a || (alt && b.dataset.v === v)) b.classList.add('right');
      else if (b.dataset.v === v) b.classList.add('wrong');
    });
    var blank = app.querySelector('.blank');
    if (blank) { blank.textContent = ok ? v : item.a; blank.classList.add('filled'); }

    var last = z.i === z.qs.length - 1;
    var verdict = !ok ? '😅 Chưa đúng. Đáp án: <b>' + esc(item.a) + '</b>'
      : alt ? '👍 Chấp nhận được! Đáp án hay nhất: <b>' + esc(item.a) + '</b>'
      : '🎉 Chính xác!';
    document.getElementById('fb').innerHTML =
      '<div class="fb ' + (ok ? 'ok' : 'no') + '">' +
      '<p class="verdict">' + verdict + '</p>' +
      '<p>' + item.why + '</p></div>' +
      '<button class="btn big" id="next">' + (last ? 'Xem kết quả →' : 'Câu tiếp →') + '</button>';
    document.getElementById('next').onclick = next;
    document.getElementById('next').focus();
    app.querySelector('.score').textContent = '⭐ ' + z.score;
  }

  function next() {
    var z = quiz;
    if (!z || !z.answered) return;
    if (z.i < z.qs.length - 1) {
      z.i++; z.answered = false; viewQuestion(); window.scrollTo(0, 0);
    } else {
      finish();
    }
  }

  function finish() {
    var z = quiz;
    quiz = null; // đã xong lượt: phím tắt không còn tác dụng, tránh chấm điểm hai lần
    var pct = Math.round((z.score / z.qs.length) * 100);
    var prev = state.best[z.id];
    var wasPassed = passed(z.id);
    state.best[z.id] = Math.max(prev || 0, pct);
    state.attempts[z.id] = (state.attempts[z.id] || 0) + 1;
    // đề lớn: nhớ đáp án lần làm gần nhất để trang "Lời giải" đánh dấu câu sai
    if (z.isSet) state.last[z.id] = { chosen: z.chosen, score: z.score, total: z.qs.length, at: Date.now() };
    save();
    var mark = passMark(z.id);
    var ok = pct >= mark;
    var exam = isExam(z.id);
    var need = Math.ceil(z.qs.length * mark / 100);
    var isFinal = z.id === 'final';
    var isMain = !isFinal && !z.isSet && !z.lesson.extra;   // chỉ các mốc chính mới mở khóa bài sau
    var mi = mainIndex(z.id);
    var nextL = isMain ? (mi < LESSONS.length - 1 ? LESSONS[mi + 1] : G.FINAL) : null;

    var msg = ok
      ? (isFinal ? '🎓 Bạn đã về đích! Giờ bạn đã làm được dạng câu chia động từ trong TOEIC.'
        : exam ? 'Bạn đã vượt mục tiêu ' + mark + '%. Xem lại các câu sai bên dưới để lần sau làm tốt hơn nữa.'
        : (!wasPassed && nextL ? '🔓 Đã mở khóa: ' + esc(nextL.title) : 'Giỏi lắm! Bạn đã nắm chắc phần này.'))
      : exam ? 'Đề này cần đúng từ <b>' + mark + '%</b> (ít nhất ' + need + '/' + z.qs.length + ' câu) mới đạt. Bạn còn thiếu <b>' + (need - z.score) + ' câu</b>. Hãy xem kỹ các câu sai bên dưới, ôn lại lý thuyết, rồi <b>làm lại đề</b>.'
      : isMain ? 'Cần đúng từ ' + mark + '% để qua mốc. Xem lại các câu sai bên dưới, ôn lý thuyết rồi làm lại nhé. Mỗi lần làm, câu hỏi sẽ được xáo lại.'
      : 'Xem lại các câu sai bên dưới, ôn lý thuyết rồi làm lại nhé. Mỗi lần làm, câu hỏi sẽ được xáo lại.';

    var title = exam ? (ok ? '✅ ĐẠT! 🎉' : '❌ Chưa đạt, cần làm lại')
      : ok ? (isMain ? 'Qua mốc rồi! 🎉' : 'Làm tốt lắm! 🎉') : 'Gần được rồi 💪';

    var html = topbar('#/') + '<main class="wrap narrow">' +
      '<section class="card result ' + (ok ? 'pass' : 'fail') + '">' +
      '<div class="ring" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
      '<h2>' + title + '</h2>' +
      '<p>Đúng <b>' + z.score + '/' + z.qs.length + '</b> câu · Mục tiêu: ' + mark + '%' + (prev != null ? ' · Cao nhất trước đó: ' + prev + '%' : '') + '</p>' +
      '<p class="muted">' + msg + '</p>' +
      '<div class="actions center">' +
      (ok && nextL ? '<a class="btn big" href="' + (nextL.id === 'final' ? '#/luyen/final' : '#/bai/' + nextL.id) + '">Sang ' + (nextL.id === 'final' ? 'bài kiểm tra tổng' : 'Mốc ' + mocNo(nextL.id)) + ' →</a>' : '') +
      '<button class="btn ' + (exam && !ok ? 'big' : 'alt') + '" id="again">🔁 ' + (exam && !ok ? 'Làm lại đề' : 'Làm lại') + '</button>' +
      (z.isSet ? '<a class="btn ghost" href="#/giai/' + z.id.slice(3) + (z.wrong.length ? '/sai' : '') + '">📖 Lời giải cả đề</a>' : '') +
      (isFinal || z.isSet ? '' : '<a class="btn ghost" href="#/bai/' + z.id + '">📖 Ôn lý thuyết</a>') +
      '<a class="btn ghost" href="#/">🗺️ Lộ trình</a>' +
      '</div></section>';

    if (z.wrong.length) {
      html += '<h2 class="sub">Các câu bạn làm sai</h2>' + z.wrong.map(function (w) {
        return '<article class="card review">' + (w.item.src ? '<p class="src">📄 ' + esc(w.item.src) + '</p>' : '') +
          '<p class="question small">' + w.item.q.replace('___', '<span class="blank filled">' + esc(w.item.a) + '</span>') + '</p>' +
          '<p>Bạn chọn: <s class="bad">' + esc(w.chose) + '</s> · Đúng: <b class="good">' + esc(w.item.a) + '</b></p>' +
          '<p class="muted">' + w.item.why + '</p></article>';
      }).join('');
    }
    html += '</main>';
    app.innerHTML = html;
    document.getElementById('again').onclick = function () { startQuiz(z.id); };
    if (ok) confetti();
    window.scrollTo(0, 0);
  }

  /* ---------------- lời giải cả đề ---------------- */
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // xáo cố định (cùng câu luôn ra cùng thứ tự), để đề tự soạn không lộ đáp án luôn ở A
  function stableShuffle(a, seed) {
    a = a.slice();
    var x = hashStr(seed) || 1;
    for (var i = a.length - 1; i > 0; i--) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      var j = (x >>> 8) % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // [1,2,3,7,9,10] → "1–3, 7, 9–10"
  function ranges(nums) {
    var out = [], s = null, p = null;
    function flush() { if (s !== null) out.push(s === p ? String(s) : s + '–' + p); }
    nums.forEach(function (n) {
      if (s !== null && n === p + 1) { p = n; return; }
      flush(); s = p = n;
    });
    flush();
    return out.join(', ');
  }
  function topicName(id) {
    var l = lessonById(id);
    return l ? (l.extra ? 'Bổ trợ' : 'Mốc ' + mocNo(l.id)) + ' · ' + l.title : '';
  }
  function isRight(q, v) { return v === q.a || (q.also || []).indexOf(v) >= 0; }
  function fmtTime(t) {
    var d = new Date(t);
    function two(n) { return (n < 10 ? '0' : '') + n; }
    return two(d.getHours()) + ':' + two(d.getMinutes()) + ' ngày ' + two(d.getDate()) + '/' + two(d.getMonth() + 1);
  }

  function solItem(q, i, pick, key) {
    var done = pick != null;
    var ok = done && isRight(q, pick);
    var opts = q.fixed ? q.opts : stableShuffle(q.opts, key + ':' + i);
    return '<article class="card sol' + (done ? (ok ? ' was-ok' : ' was-no') : '') + '" id="q-' + i + '">' +
      '<div class="sol-head"><span class="qn">Câu ' + (i + 1) + '</span>' +
      (done ? '<span class="chip ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ Lần trước làm đúng' : '❌ Lần trước chọn: ' + esc(pick)) + '</span>' : '') +
      '<span class="chip">' + esc(topicName(q.lesson)) + '</span></div>' +
      '<p class="question small">' + q.q.replace('___', '<span class="blank filled ans">' + esc(q.a) + '</span><span class="blank qb">______</span>') + '</p>' +
      '<div class="solopts">' + opts.map(function (o, k) {
        var isA = o === q.a;
        var isAlso = !isA && (q.also || []).indexOf(o) >= 0;
        var wasPick = done && !ok && o === pick;
        return '<button class="so' + (isA ? ' is-a' : '') + (isAlso ? ' is-also' : '') + (wasPick ? ' was-pick' : '') + '" data-v="' + esc(o) + '">' +
          '<span class="key">' + 'ABCD'.charAt(k) + '</span><span class="otext">' + esc(o) + '</span>' +
          (isA ? '<em class="otag">✓ Đáp án</em>' : isAlso ? '<em class="otag">Cũng chấp nhận</em>' : wasPick ? '<em class="otag">Lần trước chọn</em>' : '') +
          '</button>';
      }).join('') + '</div>' +
      '<div class="why"><p class="why-t">💡 Giải thích</p><p>' + q.why + '</p></div>' +
      '<p class="try-hint muted">Bấm vào một đáp án để tự kiểm tra, hoặc <button class="linkbtn reveal">👀 xem đáp án</button></p>' +
      '</article>';
  }

  function viewSolutions(sid, onlyWrong) {
    var key = 'de-' + sid;
    var set = lessonById(key);
    if (!set) return go('#/');
    var qs = set.questions;
    var last = state.last[key];
    var chosen = last && last.chosen && last.chosen.length === qs.length ? last.chosen : null;
    var mark = passMark(key);
    var need = Math.ceil(qs.length * mark / 100);
    var hide = state.hideAns;

    // thống kê theo dạng câu
    var topics = [], tmap = {};
    qs.forEach(function (q, i) {
      var t = tmap[q.lesson];
      if (!t) { t = tmap[q.lesson] = { id: q.lesson, nums: [], ok: 0 }; topics.push(t); }
      t.nums.push(i + 1);
      if (chosen && isRight(q, chosen[i])) t.ok++;
    });
    var wrongCount = chosen ? qs.filter(function (q, i) { return !isRight(q, chosen[i]); }).length : 0;
    if (!chosen) onlyWrong = false;

    var html = topbar('#/') + '<main class="wrap narrow">' +
      '<section class="lesson-head"><span class="big-ico">' + set.icon + '</span><div><p class="label">📖 Lời giải chi tiết · ' + qs.length + ' câu</p><h1>' + esc(set.title) + '</h1></div></section>' +
      '<section class="card sol-sum">' +
      (chosen
        ? '<p class="status ' + (last.score >= need ? 'good' : 'bad') + '">' + (last.score >= need ? '✅ Đạt' : '❌ Chưa đạt') +
          ' · lần làm gần nhất đúng ' + last.score + '/' + qs.length + ' câu (' + Math.round(last.score * 100 / qs.length) + '%) lúc ' + fmtTime(last.at) + '</p>' +
          '<p class="muted">Mỗi câu bên dưới có ghi bạn làm đúng hay sai ở lần đó. Bấm “Câu sai lần trước” để chỉ xem các câu cần ôn.</p>'
        : '<p class="muted">Bạn chưa làm xong đề này lần nào. Nên <b>làm thử trước</b> rồi quay lại đây, sẽ nhớ lâu hơn. Làm xong, trang này sẽ đánh dấu những câu bạn làm sai.</p>') +
      '<p class="target">🎯 Mục tiêu: đúng từ ' + mark + '% (' + need + '/' + qs.length + ' câu)</p>' +
      '<div class="actions"><a class="btn alt" href="#/de/' + sid + '">✍️ ' + (chosen ? 'Làm lại đề' : 'Làm đề') + '</a></div></section>';

    if (set.guide) {
      html += '<article class="card section"><h2><span class="num">🧭</span>Cách làm đề này</h2>' + set.guide + '</article>';
    }

    html += '<article class="card section"><h2><span class="num">📊</span>Đề gồm những dạng nào</h2>' +
      '<table><tr><th>Dạng câu</th><th>Câu số</th><th>' + (chosen ? 'Lần gần nhất' : 'Số câu') + '</th></tr>' +
      topics.map(function (t) {
        var name = esc(topicName(t.id));
        var cell = unlocked(t.id) ? '<a class="lnk" href="#/bai/' + t.id + '">' + name + ' →</a>' : name + ' 🔒';
        var weak = t.ok / t.nums.length < mark / 100;
        return '<tr><td>' + cell + '</td><td>' + ranges(t.nums) + '</td><td>' +
          (chosen ? '<b class="' + (weak ? 'bad' : 'good') + '">' + t.ok + '/' + t.nums.length + '</b>' + (weak ? '<br><span class="muted">nên ôn lại</span>' : '') : t.nums.length + ' câu') +
          '</td></tr>';
      }).join('') + '</table>' +
      '<p class="muted small-note">Bấm tên dạng để mở lại bài lý thuyết tương ứng.</p></article>';

    html += '<section class="card sol-tools" id="tools">' +
      '<div class="seg">' +
      '<button data-f="all"' + (onlyWrong ? '' : ' class="on"') + '>Tất cả (' + qs.length + ')</button>' +
      '<button data-f="wrong"' + (onlyWrong ? ' class="on"' : '') + (chosen ? '' : ' disabled title="Làm đề trước để biết câu sai"') + '>Câu sai lần trước (' + wrongCount + ')</button>' +
      '</div>' +
      '<label class="switch"><input type="checkbox" id="hideAns"' + (hide ? ' checked' : '') + '> 🙈 Che đáp án để tự làm lại</label>' +
      '<div class="numgrid">' + qs.map(function (q, i) {
        return '<button class="nb' + (chosen ? (isRight(q, chosen[i]) ? ' ok' : ' no') : '') + '" data-i="' + i + '" title="Câu ' + (i + 1) + '">' + (i + 1) + '</button>';
      }).join('') + '</div>' +
      (chosen ? '<p class="muted small-note">Ô xanh: lần trước làm đúng · ô đỏ: làm sai. Bấm số để nhảy tới câu đó.</p>' : '<p class="muted small-note">Bấm số để nhảy tới câu đó.</p>') +
      '</section>' +
      '<p class="muted center empty-wrong" id="emptyWrong"' + (onlyWrong && !wrongCount ? '' : ' hidden') + '>🎉 Lần trước bạn không sai câu nào!</p>' +
      '<div class="sols' + (hide ? ' hide' : '') + (onlyWrong ? ' only-wrong' : '') + '" id="sols">' +
      qs.map(function (q, i) { return solItem(q, i, chosen ? chosen[i] : null, key); }).join('') +
      '</div>' +
      '<div class="actions center"><a class="btn alt big" href="#/de/' + sid + '">✍️ ' + (chosen ? 'Làm lại đề' : 'Làm đề') + '</a><a class="btn ghost" href="#/">🗺️ Lộ trình</a></div>' +
      '<button class="totop" id="totop" title="Về bảng số câu">⬆</button>' +
      '</main>';
    app.innerHTML = html;

    var sols = document.getElementById('sols');
    var tools = document.getElementById('tools');

    function setFilter(wrong) {
      sols.classList.toggle('only-wrong', wrong);
      tools.querySelectorAll('.seg button').forEach(function (b) { b.classList.toggle('on', (b.dataset.f === 'wrong') === wrong); });
      document.getElementById('emptyWrong').hidden = !(wrong && !wrongCount);
    }
    tools.querySelectorAll('.seg button').forEach(function (b) {
      b.onclick = function () { setFilter(b.dataset.f === 'wrong'); };
    });

    document.getElementById('hideAns').onchange = function (e) {
      state.hideAns = e.target.checked; save();
      sols.classList.toggle('hide', state.hideAns);
      // bật lại chế độ che: xóa các câu đã mở / đã thử
      sols.querySelectorAll('.sol.open').forEach(function (c) { c.classList.remove('open'); });
      sols.querySelectorAll('.so.tried').forEach(function (b) { b.classList.remove('tried', 'miss'); });
    };

    tools.querySelectorAll('.nb').forEach(function (b) {
      b.onclick = function () {
        var card = document.getElementById('q-' + b.dataset.i);
        if (card.offsetParent === null) setFilter(false); // câu đang bị lọc ẩn
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
      };
    });

    // chế độ che đáp án: bấm một phương án để tự kiểm tra
    sols.addEventListener('click', function (e) {
      var card = e.target.closest('.sol');
      if (!card) return;
      if (e.target.closest('.reveal')) { card.classList.add('open'); return; }
      var b = e.target.closest('.so');
      if (!b || !sols.classList.contains('hide') || card.classList.contains('open')) return;
      var q = qs[+card.id.slice(2)];
      b.classList.add('tried');
      if (!isRight(q, b.dataset.v)) b.classList.add('miss');
      card.classList.add('open');
    });

    document.getElementById('totop').onclick = function () { tools.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    if (onlyWrong) setTimeout(function () { tools.scrollIntoView({ block: 'start' }); }, 0);
  }

  /* ---------------- sơ đồ tổng ---------------- */
  function viewMap() {
    app.innerHTML = topbar('#/') + '<main class="wrap">' +
      '<section class="lesson-head"><span class="big-ico">🧭</span><div><p class="label">Thuộc lòng trang này</p><h1>Sơ đồ tổng: gặp câu chia động từ thì làm gì?</h1></div></section>' +
      '<div class="flow tall">' +
      '<div class="node">Gặp chỗ trống cần chia động từ</div>' +
      '<div class="node">B1. Câu (hoặc vế câu) <b>đã có V chính</b> chưa?<br><span class="muted">Sau liên từ mà không có chủ ngữ (trừ and / but / or), hoặc đã có V chính khác → chỗ trống là V phụ</span></div>' +
      '<div class="split">' +
      '<div class="col"><div class="node sun head"><b>ĐÃ CÓ</b> → chỗ trống là <b>V PHỤ</b></div>' +
      '<div class="node mint">Nội động từ, hoặc phía sau là <b>danh từ</b><br>→ <b>V-ing</b></div>' +
      '<p class="or">hoặc</p>' +
      '<div class="node coral">Phía sau là giới từ / trạng từ / thời gian / hết câu<br>→ <b>V3</b></div></div>' +
      '<div class="col"><div class="node sky head"><b>CHƯA CÓ</b> → chỗ trống là <b>V CHÍNH</b></div>' +
      '<div class="node mint"><b>Nội động từ</b> → <b>CHỦ ĐỘNG</b></div>' +
      '<p class="or">hoặc</p>' +
      '<div class="node"><b>Ngoại động từ</b>, nhìn phía sau chỗ trống:' +
      '<div class="node mint inner">Danh từ / tân ngữ → <b>CHỦ ĐỘNG</b></div>' +
      '<div class="node coral inner">Giới từ / trạng từ / thời gian / hết câu → <b>BỊ ĐỘNG</b> (be + V3)</div></div></div>' +
      '</div></div>' +
      '<article class="card section"><h2>Nhắc nhanh</h2>' +
      '<p>• Ngoại động từ: hỏi được “động từ + <b>cái gì / ai</b>?”. Nội động từ thì không. <span class="muted">(Mốc 1)</span></p>' +
      '<p>• Danh từ <b>tự làm</b> → V-ing. <b>Bị / được làm</b> → V3. Gây ra cảm xúc → -ing, người cảm thấy → -ed. <span class="muted">(Mốc 2)</span></p>' +
      '<p>• Bị động = <b>be / being / been + V3</b>. <span class="muted">(Mốc 3)</span></p>' +
      '<p>• Mỗi mệnh đề chỉ có <b>1 V chính</b>. <span class="muted">(Mốc 4)</span></p>' +
      '<p>• Trong MĐQH (who/which…) cũng là V chính. Sau liên từ: có S → V chính, không có S → V phụ (trừ and / but / or). <span class="muted">(Mốc 5)</span></p>' +
      '<p>• <b>Câu đơn</b> có V chính, <b>cụm danh từ</b> thì không. Liên từ (because, although, while) + câu đơn; giới từ (because of, despite, during) + cụm danh từ. <span class="muted">(Mốc 6)</span></p>' +
      '<p>• Chọn nhóm trước, nghĩa sau: + mệnh đề → liên từ; + cụm danh từ → giới từ (V trong who / which / that…, V3 sau danh từ, <i>the fact that</i> vẫn thuộc cụm danh từ); đầu câu mới + dấu phẩy → trạng từ nối (However, Therefore). Kết quả → <b>so</b>, nguyên nhân → <b>because</b>. <span class="muted">(Mốc 7)</span></p>' +
      '</article></main>';
  }

  /* ---------------- điều hướng ---------------- */
  function render() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    quiz = null;
    document.getElementById('confetti').innerHTML = ''; // pháo giấy của trang kết quả không bay sang trang khác
    if (parts[0] === 'bai') viewLesson(parseInt(parts[1], 10));
    else if (parts[0] === 'luyen') startQuiz(parts[1] === 'final' ? 'final' : parseInt(parts[1], 10));
    else if (parts[0] === 'de') startQuiz('de-' + parts[1]);
    else if (parts[0] === 'giai') viewSolutions(parts[1], parts[2] === 'sai');
    else if (parts[0] === 'so-do') viewMap();
    else viewHome();
    window.scrollTo(0, 0);
  }

  document.addEventListener('keydown', function (e) {
    if (!quiz) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    var k = e.key.toLowerCase();
    var idx = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
    if (k.length === 1 && idx >= 0 && !quiz.answered) {
      var b = app.querySelectorAll('.opt')[idx];
      if (b) answer(b.dataset.v);
    } else if (e.key === 'Enter' && quiz.answered && document.activeElement && document.activeElement.id !== 'next') {
      next();
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
