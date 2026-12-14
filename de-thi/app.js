/* Luyện đề TOEIC Part 5: chọn đáp án là chấm ngay và hiện lời giải dưới câu đó */
(function () {
  'use strict';

  var app = document.getElementById('app');
  var TYPES = window.TYPES;
  var LETTERS = 'ABCD';
  var STORE = 'vuon-de-thi:v2';
  var PASS = 70; // % để coi là đạt, giống các đề trong Vườn ngữ pháp

  // [dạng, câu hỏi, "A|B|C|D", đáp án, giải thích] → đối tượng dễ dùng
  var EXAMS = window.EXAMS.map(function (list, i) {
    return {
      id: i + 1,
      qs: list.map(function (q) {
        return { type: q[0], text: q[1], opts: q[2].split('|'), ans: LETTERS.indexOf(q[3]), why: q[4] };
      })
    };
  });

  // state[id đề] = { a: { số thứ tự câu: phương án đã chọn }, best: số câu đúng cao nhất khi làm xong }
  var state = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* bỏ qua */ }
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function pct(x, total) { return Math.round(x / total * 100); }

  // Lời giải gồm các dòng "Vì sao đúng: …", "Vì sao sai: …", "Nghĩa: …": mỗi dòng một đoạn, nhãn in đậm
  function whyHtml(why) {
    return why.split('\n').map(function (line) {
      var m = /^(Vì sao đúng|Vì sao sai|Nghĩa):\s*/.exec(line);
      return m
        ? '<p class="why-' + (['Vì sao đúng', 'Vì sao sai', 'Nghĩa'].indexOf(m[1]) + 1) + '"><b>' + m[1] + ':</b> ' + esc(line.slice(m[0].length)) + '</p>'
        : '<p>' + esc(line) + '</p>';
    }).join('');
  }

  function tally(ex, a) {
    var done = 0, right = 0;
    ex.qs.forEach(function (q, i) {
      if (a[i] == null) return;
      done++;
      if (a[i] === q.ans) right++;
    });
    return { done: done, right: right };
  }

  function topbar(inExam) {
    return '<header class="topbar">' +
      (inExam ? '<a class="back" href="#/">← Các đề</a>' : '<span></span>') +
      '<a class="brand" href="#/"><span class="logo">📝</span> Luyện đề</a>' +
      '<a class="back" href="../" title="Về Vườn ngữ pháp">🌳 Ngữ pháp</a></header>';
  }

  /* ---------------- danh sách đề ---------------- */
  function viewHome() {
    document.title = 'Luyện đề TOEIC Part 5 – Vườn ngữ pháp';
    var cards = EXAMS.map(function (ex) {
      var r = state[ex.id] || { a: {} };
      var n = ex.qs.length;
      var t = tally(ex, r.a);
      var status, btn, cls = '';
      if (t.done === n) {
        status = '✅ Đã xong: đúng ' + t.right + '/' + n + ' (' + pct(t.right, n) + '%)';
        btn = '🔍 Xem lại';
        cls = ' ok';
      } else if (t.done) {
        status = '✍️ Đang làm: ' + t.done + '/' + n + ' câu, đúng ' + t.right;
        btn = '▶ Làm tiếp';
      } else {
        status = 'Chưa làm';
        btn = '✍️ Làm đề';
      }
      if (r.best != null) status += ' · cao nhất ' + r.best + '/' + n;
      return '<a class="card mini exam-card' + cls + '" href="#/de/' + ex.id + '">' +
        '<div class="mini-head"><span class="big-ico">📝</span><div><h3>Đề ' + ex.id + '</h3>' +
        '<p class="muted">' + n + ' câu · các dạng trộn lẫn</p></div></div>' +
        '<p class="status">' + status + '</p>' +
        '<div class="actions"><span class="btn alt">' + btn + '</span></div></a>';
    }).join('');

    app.innerHTML = topbar(false) + '<main class="wrap">' +
      '<section class="hero"><h1>Luyện đề TOEIC Part 5</h1>' +
      '<p class="muted">' + EXAMS.length + ' đề tổng hợp, mỗi đề ' + EXAMS[0].qs.length + ' câu, các dạng trộn lẫn như đề thật. ' +
      'Chọn đáp án là biết ngay đúng hay sai, kèm lời giải.</p></section>' +
      '<div class="grid">' + cards + '</div>' +
      '<p class="muted small-note center type-list">Các dạng trong đề: ' +
      Object.keys(TYPES).map(function (k) { return esc(TYPES[k]); }).join(' · ') + '</p></main>';
  }

  /* ---------------- làm đề ---------------- */
  function questionHtml(q, i) {
    var stem = esc(q.text).replace(/_{2,}/g, '<span class="blank">&nbsp;</span>');
    return '<article class="card q" id="q' + i + '">' +
      '<p class="stem"><span class="qn">' + (i + 1) + '.</span> ' + stem + '</p>' +
      '<div class="opts">' + q.opts.map(function (o, k) {
        return '<button class="opt" data-k="' + k + '"><span class="key">' + LETTERS[k] + '</span><span>' + esc(o) + '</span></button>';
      }).join('') + '</div></article>';
  }

  function viewExam(ex) {
    document.title = 'Đề ' + ex.id + ' – Luyện đề TOEIC Part 5';
    var rec = state[ex.id] || (state[ex.id] = { a: {} });
    var a = rec.a;
    var n = ex.qs.length;

    app.innerHTML = topbar(true) + '<main class="wrap narrow">' +
      '<h1>Đề ' + ex.id + '</h1>' +
      '<p class="muted intro">' + n + ' câu, các dạng trộn lẫn. Chọn một đáp án để xem ngay đúng hay sai và lời giải. Mỗi câu chỉ chọn được một lần.</p>' +
      '<div class="exam-bar"><span class="count" id="cnt"></span><div class="progress"><span id="bar"></span></div>' +
      '<span class="score" id="sc"></span><button class="btn small" id="jump"></button></div>' +
      '<div class="actions exam-tools">' +
      '<label class="switch"><input type="checkbox" id="onlyWrong"> Chỉ hiện câu sai</label>' +
      '<button class="btn small ghost" id="reset">↺ Làm lại từ đầu</button></div>' +
      '<div id="qs">' + ex.qs.map(questionHtml).join('') + '</div>' +
      '<p class="empty-wrong center" id="noWrong" hidden>🎉 Chưa có câu nào sai.</p>' +
      '<div id="result"></div></main>';

    var qsBox = document.getElementById('qs');
    var onlyWrong = document.getElementById('onlyWrong');

    // Khóa câu i, tô đúng/sai, điền đáp án vào chỗ trống và hiện lời giải
    function mark(i, quiet) {
      var q = ex.qs[i];
      var ok = a[i] === q.ans;
      var box = document.getElementById('q' + i);
      box.classList.add(ok ? 'ok' : 'no');
      if (quiet) box.classList.add('quiet');
      Array.prototype.forEach.call(box.querySelectorAll('.opt'), function (b, k) {
        b.disabled = true;
        if (k === q.ans) b.classList.add('right');
        else if (k === a[i]) b.classList.add('wrong');
      });
      var right = q.opts[q.ans];
      var blanks = box.querySelectorAll('.blank');
      var parts = blanks.length > 1 ? right.split('/') : [right];
      Array.prototype.forEach.call(blanks, function (s, k) {
        s.textContent = (parts[k] || '').trim();
        s.classList.add('filled');
      });
      box.insertAdjacentHTML('beforeend', '<div class="fb ' + (ok ? 'ok' : 'no') + '" role="status">' +
        '<p class="verdict">' + (ok ? '✅ Chính xác!' : '❌ Chưa đúng. Đáp án: ' + LETTERS[q.ans] + '. ' + esc(right)) + '</p>' +
        '<p><span class="chip">' + esc(TYPES[q.type]) + '</span></p>' +
        whyHtml(q.why) + '</div>');
    }

    function paint() {
      var t = tally(ex, a);
      var finished = t.done === n;
      document.getElementById('cnt').textContent = t.done + '/' + n;
      document.getElementById('bar').style.width = pct(t.done, n) + '%';
      document.getElementById('sc').textContent = 'Đúng ' + t.right;
      document.getElementById('jump').textContent = finished ? '↓ Kết quả' : '↓ Câu chưa làm';
      document.getElementById('noWrong').hidden = !(onlyWrong.checked && t.done === t.right);
      if (finished) showResult(t);
      else document.getElementById('result').innerHTML = '';
    }

    function showResult(t) {
      var by = {};
      ex.qs.forEach(function (q, i) {
        var b = by[q.type] || (by[q.type] = { n: 0, ok: 0 });
        b.n++;
        if (a[i] === q.ans) b.ok++;
      });
      var p = pct(t.right, n);
      var rows = Object.keys(TYPES).filter(function (k) { return by[k]; }).map(function (k) {
        return '<tr><td>' + esc(TYPES[k]) + '</td><td>' + by[k].ok + '/' + by[k].n + '</td></tr>';
      }).join('');
      document.getElementById('result').innerHTML =
        '<section class="card result ' + (p >= PASS ? 'pass' : 'fail') + '" id="res">' +
        '<div class="ring" style="--p:' + p + '"><span>' + p + '%</span></div>' +
        '<h2>' + (p >= 90 ? 'Xuất sắc!' : p >= PASS ? 'Làm tốt lắm!' : 'Cố lên, làm lại sẽ tiến bộ!') + '</h2>' +
        '<p>Đúng <b>' + t.right + '/' + n + '</b> câu · cao nhất ' + rec.best + '/' + n + '</p>' +
        '<table class="by-type"><tr><th>Dạng</th><th>Đúng</th></tr>' + rows + '</table>' +
        '<div class="actions center">' +
        (t.right < n ? '<button class="btn ghost" id="seeWrong">🔍 Xem lại câu sai</button>' : '') +
        '<button class="btn alt" id="again">↺ Làm lại đề này</button>' +
        (ex.id < EXAMS.length
          ? '<a class="btn" href="#/de/' + (ex.id + 1) + '">Đề ' + (ex.id + 1) + ' →</a>'
          : '<a class="btn" href="#/">Danh sách đề</a>') +
        '</div></section>';
      var see = document.getElementById('seeWrong');
      if (see) see.onclick = function () {
        onlyWrong.checked = true;
        filter();
        qsBox.scrollIntoView({ behavior: 'smooth' });
      };
      document.getElementById('again').onclick = restart;
    }

    function filter() {
      qsBox.classList.toggle('only-wrong', onlyWrong.checked);
      paint();
    }

    function restart() {
      if (!confirm('Xóa bài làm của Đề ' + ex.id + ' và làm lại từ đầu?')) return;
      rec.a = {};
      save();
      viewExam(ex);
      window.scrollTo(0, 0);
    }

    qsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.opt');
      if (!b || b.disabled) return;
      var i = +b.closest('.q').id.slice(1);
      if (a[i] != null) return;
      a[i] = +b.getAttribute('data-k');
      var t = tally(ex, a);
      if (t.done === n) rec.best = Math.max(rec.best || 0, t.right);
      save();
      mark(i, false);
      paint();
    });

    document.getElementById('jump').onclick = function () {
      var target = document.getElementById('res');
      if (!target) {
        var i = 0;
        while (a[i] != null) i++;
        if (onlyWrong.checked) { onlyWrong.checked = false; filter(); }
        target = document.getElementById('q' + i);
        target.querySelector('.opt').focus({ preventScroll: true });
      }
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    onlyWrong.onchange = filter;
    document.getElementById('reset').onclick = restart;

    Object.keys(a).forEach(function (i) { mark(+i, true); });
    paint();
  }

  function route() {
    var m = /^#\/de\/(\d+)$/.exec(location.hash);
    var ex = m && EXAMS[+m[1] - 1];
    if (ex) viewExam(ex);
    else viewHome();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
