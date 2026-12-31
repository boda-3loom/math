(function () {
  "use strict";
  var C = window.CONTENT || { chapters: [] };
  var QZ = window.QUIZZES || {};
  var EXAM = window.EXAM || [];
  var WR = window.WRITING || { sections: [] };
  var main = document.getElementById("main");

  /* ---------- the four sections and their topics ---------- */
  var ST = window.STRUCTURE || { sections: [], extra: null, chapterSection: {} };
  var SECTION_LIST = ST.sections.slice();
  if (ST.extra) SECTION_LIST = SECTION_LIST.concat([ST.extra]);
  var ALL_TOPICS = [], TOPIC_BY_ID = {}, SECTION_BY_ID = {}, CH_SECTION = ST.chapterSection || {};
  SECTION_LIST.forEach(function (s) {
    SECTION_BY_ID[s.id] = s;
    s.topics.forEach(function (t) { t.sectionId = s.id; ALL_TOPICS.push(t); TOPIC_BY_ID[t.id] = t; });
  });
  function chapterById(id) {
    var out = null;
    C.chapters.forEach(function (c) { if (c.id === id) out = c; });
    return out;
  }
  function stripNum(b) {
    if (b.t !== "h") return b;
    var c = {}; for (var k in b) c[k] = b[k];
    c.x = String(b.x).replace(/^\d+\)\s*/, "");
    return c;
  }
  function topicBlocks(t) {
    var out = [];
    (t.parts || []).forEach(function (p) {
      if (p.ch) {
        var ch = chapterById(p.ch);
        if (ch) out = out.concat(ch.blocks.slice(p.from, p.to + 1));
      } else if (p.t) out.push(p);
    });
    return out.map(stripNum);
  }
  function topicQuestions(t) {
    var out = [];
    (t.quiz || []).forEach(function (p) {
      (QZ[p.ch] || []).forEach(function (q, i) {
        if (p.qs.indexOf(i) >= 0) {
          var c = {}; for (var k in q) c[k] = q[k];
          c._ch = p.ch; c._i = i; out.push(c);
        }
      });
    });
    return out;
  }
  function qGet(q) { return q._ch ? (quizAnswers[q._ch] || {})[q._i] : undefined; }
  function qSet(q, v) {
    if (!q._ch) return;
    quizAnswers[q._ch] = quizAnswers[q._ch] || {};
    quizAnswers[q._ch][q._i] = v;
    saveQuizAnswers(quizAnswers);
  }
  function qClear(q) { if (q._ch && quizAnswers[q._ch]) delete quizAnswers[q._ch][q._i]; }
  function qn(n) { return n + (n === 1 ? " question" : " questions"); }
  function statsOf(qs) {
    var answered = 0, correct = 0;
    qs.forEach(function (q) { var v = qGet(q); if (v != null) { answered++; if (v === q.a) correct++; } });
    return { total: qs.length, answered: answered, correct: correct };
  }
  function topicStats(t) { return statsOf(topicQuestions(t)); }
  function sectionStats(sec) {
    var all = [];
    sec.topics.forEach(function (t) { all = all.concat(topicQuestions(t)); });
    return statsOf(all);
  }

  /* ---------- helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  var SUP_MAP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "−", "⁺": "+" };
  function supify(t) {
    t = t.replace(/\^(-?\d+)/g, function (m, d) {
      return "<sup>" + d.replace(/-/g, "−") + "</sup>";
    });
    t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) {
      var out = "";
      for (var i = 0; i < m.length; i++) out += SUP_MAP[m.charAt(i)];
      return "<sup>" + out + "</sup>";
    });
    return t;
  }
  function subify(t) {
    return t.replace(/~([0-9]+|[a-z]+|\([a-z]+\))/g, function (m, d) {
      return "<sub>" + d + "</sub>";
    });
  }
  function fracify(t) {
    var stack = [], out = "";
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (c === "{") {
        stack.push({ n: "", d: "", s: "n" });
      } else if (c === "|" && stack.length) {
        stack[stack.length - 1].s = "d";
      } else if (c === "}" && stack.length) {
        var f = stack.pop();
        var html = '<span class="frac"><span class="n">' + f.n + '</span><span class="d">' + f.d + "</span></span>";
        if (stack.length) { var p = stack[stack.length - 1]; p[p.s] += html; }
        else out += html;
      } else if (stack.length) {
        var q = stack[stack.length - 1]; q[q.s] += c;
      } else {
        out += c;
      }
    }
    return out;
  }
  function katexHTML(tex, display) {
    if (!window.katex) return esc(tex);
    try {
      return window.katex.renderToString(tex, { displayMode: !!display, throwOnError: false, strict: false, trust: false });
    } catch (e) { return esc(tex); }
  }
  function fmtText(s) {
    var t = esc(s).replace(/\n/g, "<br>");
    return fracify(supify(subify(t)));
  }
  /* $...$ inline math and $$...$$ display math are typeset with KaTeX;
     everything else keeps the plain shorthand (^ superscript, ~ subscript, {n|d} fraction). */
  function fmt(s) {
    if (s == null) return "";
    var str = String(s);
    if (str.indexOf("$") < 0) return fmtText(str);
    var out = "", last = 0, m;
    var re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    while ((m = re.exec(str)) !== null) {
      out += fmtText(str.slice(last, m.index));
      if (m[1] != null) out += '<span class="math-display">' + katexHTML(m[1], true) + "</span>";
      else out += katexHTML(m[2], false);
      last = re.lastIndex;
    }
    out += fmtText(str.slice(last));
    return out;
  }
  var OPT_LETTER = ["A", "B", "C", "D"];

  /* ---------- saved answers (localStorage) ---------- */
  var QUIZ_KEY = "gm-quiz-answers";
  function loadQuizAnswers() {
    try {
      var raw = window.localStorage.getItem(QUIZ_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveQuizAnswers(a) {
    try { window.localStorage.setItem(QUIZ_KEY, JSON.stringify(a)); } catch (e) {}
  }
  var quizAnswers = loadQuizAnswers();

  function progressBlock(stats, compact) {
    var wrap = el("div", "prog" + (compact ? " prog-sm" : ""));
    var top = el("div", "prog-top");
    var txt = el("span", "prog-txt");
    var pctEl = el("span", "prog-pct");
    top.appendChild(txt);
    top.appendChild(pctEl);
    var bar = el("div", "prog-bar");
    var fill = el("i");
    bar.appendChild(fill);
    wrap.appendChild(top);
    wrap.appendChild(bar);
    wrap.update = function (st) {
      var pct = st.total ? Math.round(st.correct / st.total * 100) : 0;
      txt.textContent = compact
        ? st.correct + " of " + st.total + " correct"
        : "You answered " + st.correct + " of " + st.total + " correctly";
      pctEl.textContent = pct + "%";
      fill.style.width = pct + "%";
    };
    wrap.update(stats);
    return wrap;
  }

  function wrongList() {
    var out = [];
    ALL_TOPICS.forEach(function (t) {
      var sec = SECTION_BY_ID[t.sectionId];
      topicQuestions(t).forEach(function (q) {
        var v = qGet(q);
        if (v != null && v !== q.a) out.push({ src: (sec ? sec.en : "") + " · " + t.en, q: q, given: v });
      });
    });
    if (loadSubmitted()) {
      var ea = loadAnswers();
      EXAM.forEach(function (q, i) {
        if (ea[i] != null && ea[i] !== q.a) out.push({ src: "MCQ Questions", q: q, given: ea[i] });
      });
    }
    return out;
  }

  /* ---------- content blocks ---------- */
  function renderBlocks(blocks) {
    var box = el("div", "blocks");
    (blocks || []).forEach(function (b) {
      if (b.t === "h") box.appendChild(el("h3", null, fmt(b.x)));
      else if (b.t === "h4") box.appendChild(el("h4", null, fmt(b.x)));
      else if (b.t === "p") box.appendChild(el("p", null, fmt(b.x)));
      else if (b.t === "ul") {
        var ul = el("ul");
        b.x.forEach(function (i) { ul.appendChild(el("li", null, fmt(i))); });
        box.appendChild(ul);
      } else if (b.t === "ol") {
        var ol = el("ol");
        b.x.forEach(function (i) { ol.appendChild(el("li", null, fmt(i))); });
        box.appendChild(ol);
      } else if (b.t === "f") {
        box.appendChild(el("div", "formula", fmt(b.x)));
      } else if (b.t === "note") {
        box.appendChild(el("div", "note", "<b>Note:</b> " + fmt(b.x)));
      } else if (b.t === "ar") {
        var ar = el("div", "ar-block");
        ar.setAttribute("dir", "rtl");
        ar.setAttribute("lang", "ar");
        ar.appendChild(el("div", "ar-label", "شرح بالعربي"));
        var paras = Array.isArray(b.x) ? b.x : [b.x];
        paras.forEach(function (t) { ar.appendChild(el("p", null, fmt(t))); });
        box.appendChild(ar);
      } else if (b.t === "ex") {
        var ex = el("div", "example");
        ex.appendChild(el("div", "ttl", fmt(b.title || "Worked example")));
        var sol = el("div", "sol");
        (b.lines || []).forEach(function (line) {
          if (line.charAt(0) === "=") sol.appendChild(el("div", "formula", fmt(line.slice(1).trim())));
          else sol.appendChild(el("p", null, fmt(line)));
        });
        ex.appendChild(sol);
        box.appendChild(ex);
      } else if (b.t === "table") {
        var wrap = el("div", "scroll-x");
        var tb = el("table", "data");
        var thead = el("thead");
        var trh = el("tr");
        b.head.forEach(function (h) { trh.appendChild(el("th", null, fmt(h))); });
        thead.appendChild(trh); tb.appendChild(thead);
        var tbody = el("tbody");
        b.rows.forEach(function (r) {
          var tr = el("tr");
          r.forEach(function (c) { tr.appendChild(el("td", null, fmt(c))); });
          tbody.appendChild(tr);
        });
        tb.appendChild(tbody); wrap.appendChild(tb); box.appendChild(wrap);
      }
    });
    return box;
  }

  /* ---------- quiz widget ---------- */
  function buildQuiz(questions, title, opts) {
    opts = opts || {};
    var wrap = el("section", "quiz");
    var head = el("div", "quiz-head");
    head.appendChild(el("h3", null, fmt(title)));
    head.appendChild(el("span", "count", questions.length + " multiple choice questions"));
    wrap.appendChild(head);
    if (opts.note) wrap.appendChild(el("p", null, fmt(opts.note)));

    var answered = 0, correct = 0;
    questions.forEach(function (q) {
      var v = qGet(q);
      if (v != null) { answered++; if (v === q.a) correct++; }
    });
    var foot = el("div", "quiz-foot");
    var pill = el("div", "score-pill", correct + " of " + questions.length + (answered === questions.length ? " — section done" : ""));
    var reset = el("button", "btn btn-line", "Try again");
    reset.type = "button";

    questions.forEach(function (q, qi) {
      var item = el("div", "qitem");
      item.appendChild(el("div", "qtxt", '<span class="qn">' + (qi + 1) + ".</span>" + fmt(q.q)));
      var optsBox = el("div", "opts");
      var exp = el("div", "exp");
      var done = qGet(q) != null;

      function paint(chosen) {
        Array.prototype.forEach.call(optsBox.children, function (c, ci) {
          c.disabled = true;
          if (ci === q.a) c.classList.add("correct");
          else if (ci === chosen) c.classList.add("wrong");
        });
        if (chosen !== q.a) exp.classList.add("bad");
        exp.innerHTML = (chosen === q.a ? "<b>Correct ✓</b> " : "<b>The correct answer is " + OPT_LETTER[q.a] + ":</b> ") + fmt(q.e || "");
        exp.classList.add("show");
      }

      q.o.forEach(function (text, oi) {
        var b = el("button", "opt");
        b.type = "button";
        b.innerHTML = '<span class="tag">' + OPT_LETTER[oi] + "</span><span>" + fmt(text) + "</span>";
        b.addEventListener("click", function () {
          if (done) return;
          done = true;
          answered++;
          if (oi === q.a) correct++;
          qSet(q, oi);
          paint(oi);
          pill.textContent = correct + " of " + questions.length + (answered === questions.length ? " — section done" : "");
          if (opts.onAnswer) opts.onAnswer();
        });
        optsBox.appendChild(b);
      });
      item.appendChild(optsBox);
      item.appendChild(exp);
      if (done) paint(qGet(q));
      wrap.appendChild(item);
    });

    reset.addEventListener("click", function () {
      questions.forEach(function (q) { qClear(q); });
      saveQuizAnswers(quizAnswers);
      route();
    });
    foot.appendChild(pill);
    foot.appendChild(reset);
    wrap.appendChild(foot);
    return wrap;
  }

  /* ---------- section nav grid ---------- */
  var IC = {
    home: '<path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    ch1: '<path d="M3.5 15c2.6-8 5.4-8 8 0s5.4 8 8 0"/><path d="M3.5 9.5h17"/>',
    ch2: '<path d="M4 20 20 4"/><path d="M13.5 4H20v6.5"/><path d="M4 20h4"/>',
    ch3: '<path d="M3.5 18c4-1.4 7-6 8.5-14"/><path d="M3.5 6h13"/><circle cx="17" cy="6" r="2"/>',
    ch4: '<path d="M5 6.5h5.5M7.7 6.5v11M13 17.5h6M16 8.5c-2.2 4.4-4 6-6 7"/>',
    ch5: '<path d="M16.5 4.5c-3 0-3.6 2-4.2 5.4l-1.3 6.7c-.6 3-1.4 4-3.5 4"/><path d="M7 10.5h8"/>',
    ch6: '<path d="M3.5 19.5V5"/><path d="M3.5 19.5h17"/><path d="M3.5 17c4 0 5-11 8.5-11s5 8 8.5 8"/><path d="M3.5 17h17" stroke-dasharray="2.4 2.4"/>',
    ch7: '<rect x="3.6" y="4.4" width="16.8" height="15.2" rx="2"/><path d="M8.6 4.4v15.2M15.4 4.4v15.2M3.6 9.5h16.8M3.6 14.5h16.8"/>',
    ch8: '<path d="M6 4.5v15M18 4.5v15"/><path d="M9.4 8.6h5.2M12 8.6v6.8M9.6 15.4h4.8"/>',
    ch9: '<path d="M3.4 19 20 5"/><path d="M3.4 5.6 20 18.6"/><circle cx="12" cy="12" r="1.6"/>',
    ch10: '<circle cx="12" cy="12" r="8.2"/><path d="M12 12h8.2"/><circle cx="12" cy="12" r="1.3"/>',
    ch11: '<path d="M4 18c2-11 14-11 16 0"/><path d="M3 20.5h18"/><circle cx="12" cy="9.4" r="1.5"/>',
    ch12: '<path d="M12 3.4v17.2M4.2 12h15.6"/><path d="M5.4 17.2c3.6-7.4 9.6-7.4 13.2 0"/>',
    formulas: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.6"/><path d="M7.4 9h9.2M7.4 12.4h9.2M7.4 15.8h5.4"/>',
    videos: '<rect x="2.8" y="5.6" width="18.4" height="12.8" rx="3.4"/><path d="M10.2 9.4 15 12l-4.8 2.6z"/>',
    capsule: '<path d="M9 3 7 21M17 3l-2 18M3.5 8.5h17M3 15.5h17"/>',
    mistakes: '<path d="M12 3.5 2.6 20h18.8z"/><path d="M12 9.2v4.6M12 17.1v.4"/>',
    wrong: '<circle cx="12" cy="12" r="8.6"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6"/>',
    exam: '<circle cx="12" cy="13" r="8"/><path d="M12 8.8V13l3 1.9M9 2.8h6"/>',
    writing: '<path d="M4.6 19.4l1-4.1 9.8-9.8a2.15 2.15 0 0 1 3 3l-9.8 9.8z"/><path d="M13.4 6.6l3 3"/>',
    finalqs: '<path d="M6.4 3h8.2l4 4v13a1 1 0 0 1-1 1H6.4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14.6 3v4h4"/><path d="M8.8 13.7l2.1 2.1 4.1-4.4"/>'
  };
  IC.diff = IC.ch2; IC.int = IC.ch5; IC.alg = IC.ch7; IC.geo = IC.ch9; IC.extra = IC.ch1;
  var NAV_ITEMS = [
    { nav: "home", href: "#/", name: "Home", desc: "Start here" },
    { nav: "diff", href: "#/s/diff", name: "Differentiation", desc: SECTION_BY_ID.diff.topics.length + " topics · <span dir=\"rtl\" lang=\"ar\">التفاضل</span>" },
    { nav: "int", href: "#/s/int", name: "Integration", desc: SECTION_BY_ID.int.topics.length + " topics · <span dir=\"rtl\" lang=\"ar\">التكامل</span>" },
    { nav: "alg", href: "#/s/alg", name: "Algebra", desc: SECTION_BY_ID.alg.topics.length + " topics · <span dir=\"rtl\" lang=\"ar\">الجبر</span>" },
    { nav: "geo", href: "#/s/geo", name: "Geometry", desc: SECTION_BY_ID.geo.topics.length + " topics · <span dir=\"rtl\" lang=\"ar\">الهندسة</span>" },
    { nav: "formulas", href: "#/formulas", name: "Formulas and constants", desc: "Every rule on one page" },
    { nav: "videos", href: "#/videos", name: "Videos", desc: "His video guide, chapter by chapter" },
    { nav: "capsule", href: "#/capsule", name: "Numbers and formulas", desc: "Constants and conversions" },
    { nav: "mistakes", href: "#/mistakes", name: "Mistakes bank", desc: "Common exam mistakes" },
    { nav: "wrong", href: "#/wrong", name: "My wrong answers", desc: "Review what you missed" },
    { nav: "finalqs", href: "#/finalqs", name: "Exam papers", desc: "Model B1 solved, more papers to come" },
    { nav: "exam", href: "#/exam", name: "MCQ Questions", desc: EXAM.length + " questions · 80 minutes", exam: true },
    { nav: "writing", href: "#/writing", name: "Writing Questions", desc: writingTotal() + " written questions · full solutions", writing: true }
  ];
  function navGrid(active) {
    var wrap = el("section", "navgrid-wrap");
    wrap.setAttribute("aria-label", "Sections");
    var g = el("div", "navgrid");
    NAV_ITEMS.forEach(function (it) {
      var a = el("a", "ng-card" + (it.exam ? " ng-exam" : "") + (it.writing ? " ng-write" : "") + (it.nav === active ? " on" : ""));
      a.href = it.href;
      if (it.nav === active) a.setAttribute("aria-current", "page");
      a.innerHTML = '<span class="ng-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + IC[it.nav] + "</svg></span>" +
        '<span class="ng-txt"><b>' + it.name + "</b><small>" + it.desc + "</small></span>";
      g.appendChild(a);
    });
    wrap.appendChild(g);
    return wrap;
  }
  function appendNavGrid(active) {
    var grid = navGrid(active);
    if (active === "home") {
      var hero = main.querySelector(".hero");
      if (hero && hero.parentNode === main) { main.insertBefore(grid, hero.nextSibling); return; }
    }
    main.appendChild(grid);
  }

  /* ---------- pages ---------- */
  function pageHome() {
    var frag = document.createDocumentFragment();
    var hero = el("section", "hero");
    hero.innerHTML =
      '<span class="eyebrow">General Mathematics · four sections</span>' +
      "<h1>Interactive final review</h1>" +
      '<p class="hero-ar" dir="rtl" lang="ar">كل ما يخص الرياضة العامة مع شرح مبسط وأسئلة تدريبية على كل جزء مع إجاباتها الدقيقة وتقييم لمستواك</p>' +
      '<p class="lede">The course split the way the syllabus splits it: Differentiation, Integration, Algebra and Geometry. Every topic has an explanation, worked examples, and questions that mark themselves and explain the answer. At the end there are two papers: the MCQ Questions, forty multiple-choice questions on a timer that score you and break the result down by section, and the Writing Questions, forty written questions with a full solution behind every one.</p>' +
      '<div class="hero-cta">' +
      '<a class="btn btn-primary" href="#/s/diff">Start with Differentiation</a>' +
      '<a class="btn btn-ghost" href="#/exam">Try the MCQ questions</a>' +
      "</div>";
    frag.appendChild(hero);

    var waRow = el("div", "wa-row");
    var wa = el("a", "wa-card");
    wa.href = "https://chat.whatsapp.com/CktAiKKL11PEjVNyEUJDRj?s=cl&p=a&ilr=0";
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.setAttribute("dir", "rtl");
    wa.setAttribute("lang", "ar");
    wa.innerHTML =
      '<span class="wa-title">علوم اسكندرية 2027 (85)</span>' +
      '<span class="wa-ic" aria-hidden="true">' +
      '<svg viewBox="0 0 448 512" width="26" height="26" fill="currentColor" aria-hidden="true">' +
      '<path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>' +
      "</span>" +
      '<span class="wa-line">دوس هنا علشان تدخل جروبنا <span class="wa-arrow" aria-hidden="true">←</span></span>';
    waRow.appendChild(wa);

    var dev = el("a", "dev-btn");
    dev.href = "https://wa.me/201508605868?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%B3%D8%A4%D8%A7%D9%84%20%D8%B9%D9%86%20%D9%85%D9%88%D9%82%D8%B9%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D8%A9%20%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9";
    dev.target = "_blank";
    dev.rel = "noopener";
    dev.innerHTML =
      '<span class="dev-ic" aria-hidden="true">' +
      '<svg viewBox="0 0 448 512" width="15" height="15" fill="currentColor" aria-hidden="true">' +
      '<path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>' +
      "</span><span>Contact the developer</span>";
    waRow.appendChild(dev);
    frag.appendChild(waRow);

    var stats = el("section", "stats");
    var nQ = Object.keys(QZ).reduce(function (s, k) { return s + (QZ[k] || []).length; }, 0);
    [
      ["4", "main sections"],
      [String(ALL_TOPICS.length), "topics inside them"],
      [String(nQ), "questions on the topics"],
      [String(EXAM.length), "questions in the MCQ paper"]
    ].forEach(function (s) {
      var d = el("div", "stat");
      d.appendChild(el("b", null, s[0]));
      d.appendChild(el("span", null, s[1]));
      stats.appendChild(d);
    });
    frag.appendChild(stats);

    var sh = el("div", "sec-head");
    sh.innerHTML = "<h2>The four sections</h2><p class=\"hint\">Each section opens its topics, and each topic opens its content and questions</p>";
    frag.appendChild(sh);

    var cards = el("div", "sec-cards");
    ST.sections.forEach(function (sec, si) {
      var st = sectionStats(sec);
      var nQn = sec.topics.reduce(function (n, t) { return n + topicStats(t).total; }, 0);
      var a = el("a", "sec-card");
      a.href = "#/s/" + sec.id;
      a.innerHTML =
        '<span class="sc-num">' + (si + 1) + "</span>" +
        "<h3>" + esc(sec.en) + "</h3>" +
        '<span class="sc-ar" dir="rtl" lang="ar">' + esc(sec.ar) + "</span>" +
        '<p class="sc-lede">' + fmt(sec.lede) + "</p>" +
        '<span class="card-foot"><span>' + sec.topics.length + " topics · " + qn(nQn) + '</span><span class="go">Open →</span></span>';
      a.appendChild(progressBlock(st, true));
      cards.appendChild(a);
    });
    frag.appendChild(cards);



    var sh2 = el("div", "sec-head");
    sh2.innerHTML = "<h2>Review tools</h2><p class=\"hint\">Before you sit the exam</p>";
    frag.appendChild(sh2);

    var tools = el("div", "cards");
    var t0 = el("a", "card gold");
    t0.href = "#/formulas";
    t0.innerHTML = '<span class="kicker">The rule book</span><h3>Formulas and constants</h3><p>Every rule of the course on one page: derivatives, integrals, trigonometric identities, the conics, and the algebra of roots.</p><span class="card-foot"><span>All the rules</span><span class="go">Open →</span></span>';
    tools.appendChild(t0);
    var tv = el("a", "card gold");
    tv.href = "#/videos";
    tv.innerHTML = '<span class="kicker">Explanation videos</span><h3>Videos</h3><p>His own video guide for the course, kept in his order and his labels, with every video also on the topic it belongs to.</p><span class="card-foot"><span>24 videos</span><span class="go">Open →</span></span>';
    tools.appendChild(tv);
    var t1 = el("a", "card gold");
    t1.href = "#/capsule";
    t1.innerHTML = '<span class="kicker">Quick review</span><h3>Numbers and formulas capsule</h3><p>Every constant and formula that repeats in the problems, on one page.</p><span class="card-foot"><span>Constants + formulas</span><span class="go">Open →</span></span>';
    tools.appendChild(t1);
    var t2 = el("a", "card gold");
    t2.href = "#/mistakes";
    var nMis = (C.mistakes || []).length;
    t2.innerHTML = '<span class="kicker">Before the final</span><h3>Mistakes bank</h3><p>The ' + nMis + ' most common mistakes in the course, and the difference between the wrong and the right version of each.</p><span class="card-foot"><span>' + nMis + ' mistakes</span><span class="go">Open →</span></span>';
    tools.appendChild(t2);
    var t3 = el("a", "card gold");
    t3.href = "#/exam";
    t3.innerHTML = '<span class="kicker">Assessment · multiple choice</span><h3>MCQ Questions</h3><p>' + EXAM.length + ' multiple choice questions on the whole course, on a timer, marked for you with a score and an analysis of every section.</p><span class="card-foot"><span>' + EXAM.length + ' questions · 80 minutes</span><span class="go">Start →</span></span>';
    tools.appendChild(t3);
    var t3b = el("a", "card gold");
    t3b.href = "#/writing";
    t3b.innerHTML = '<span class="kicker">Assessment · written</span><h3>Writing Questions</h3><p>' + writingTotal() + ' written questions on the four sections, each with the full solution behind a button: every step, and the check that proves the answer.</p><span class="card-foot"><span>' + writingTotal() + ' questions</span><span class="go">Open →</span></span>';
    tools.appendChild(t3b);
    var t4 = el("a", "card gold");
    t4.href = "#/finalqs";
    var nFq = fqTotalCount().total;
    t4.innerHTML = '<span class="kicker">His own papers</span><h3>Exam papers</h3><p>' + nFq + ' questions from Model B1, the midterm paper, all on one page. Every question marks itself the moment you answer it, and shows the right answer when you miss it.</p><span class="card-foot"><span>' + nFq + ' questions</span><span class="go">Open →</span></span>';
    tools.appendChild(t4);
    frag.appendChild(tools);

    main.appendChild(frag);
  }

  function pageSection(id) {
    var sec = SECTION_BY_ID[id];
    if (!sec) { pageHome(); return; }
    var si = SECTION_LIST.indexOf(sec);
    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">Section ' + (si + 1) + " of " + ST.sections.length + "</span>" +
      "<h1>" + esc(sec.en) + "</h1>" +
      '<p class="sec-ar-head" dir="rtl" lang="ar">' + esc(sec.ar) + "</p>" +
      "<p>" + fmt(sec.lede) + "</p>";
    main.appendChild(head);

    var pw = el("section", "ch-prog");
    pw.appendChild(progressBlock(sectionStats(sec)));
    main.appendChild(pw);

    var list = el("section", "topic-list");
    sec.topics.forEach(function (t, ti) {
      var st = topicStats(t);
      var a = el("a", "topic-row");
      a.href = "#/t/" + t.id;
      a.innerHTML =
        '<span class="tr-num">' + (ti + 1) + "</span>" +
        '<span class="tr-txt"><b>' + esc(t.en) + "</b>" +
        '<span class="tr-ar" dir="rtl" lang="ar">' + esc(t.ar) + "</span></span>" +
        '<span class="tr-meta">' + qn(st.total) + (st.answered ? " · " + st.correct + " correct" : "") + "</span>" +
        '<span class="tr-go" aria-hidden="true">\u2192</span>';
      list.appendChild(a);
    });
    main.appendChild(list);

    var nav = el("div", "ch-next");
    var prev = si > 0 ? SECTION_LIST[si - 1] : null;
    var next = si < SECTION_LIST.length - 1 ? SECTION_LIST[si + 1] : null;
    if (prev) {
      var bp = el("a", "btn btn-line", "\u2190 " + esc(prev.en));
      bp.href = "#/s/" + prev.id; nav.appendChild(bp);
    } else nav.appendChild(el("span"));
    if (next) {
      var bn = el("a", "btn btn-solid", esc(next.en) + " \u2192");
      bn.href = "#/s/" + next.id; nav.appendChild(bn);
    } else {
      var be = el("a", "btn btn-solid", "MCQ Questions \u2192");
      be.href = "#/exam"; nav.appendChild(be);
    }
    main.appendChild(nav);
  }

  function pageTopic(id) {
    var t = TOPIC_BY_ID[id];
    if (!t) { pageHome(); return; }
    var sec = SECTION_BY_ID[t.sectionId];
    var crumb = el("div", "crumb");
    crumb.innerHTML = '<a href="#/">Home</a><span>/</span><a href="#/s/' + sec.id + '">' + esc(sec.en) + "</a><span>/</span><span>" + esc(t.en) + "</span>";
    main.appendChild(crumb);

    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">' + esc(sec.en) + " · " + esc(sec.ar) + "</span>" +
      "<h1>" + esc(t.en) + "</h1>" +
      '<p class="sec-ar-head" dir="rtl" lang="ar">' + esc(t.ar) + "</p>" +
      "<p>" + fmt(t.intro) + "</p>";
    main.appendChild(head);

    if (t.formulaRef) {
      var fr = el("p", "formula-ref");
      fr.innerHTML = 'The trigonometric identities this topic uses are collected on the <a href="#/formulas/trigonometry">formulas page</a>.';
      main.appendChild(fr);
    }

    var qs = topicQuestions(t);
    var pw = el("section", "ch-prog");
    var prog = progressBlock(statsOf(qs));
    pw.appendChild(prog);
    main.appendChild(pw);

    var body = el("section", "ch-body");
    body.appendChild(renderBlocks(topicBlocks(t)));
    main.appendChild(body);

    if (t.videoCh && window.renderChapterVideos) {
      var vids = window.renderChapterVideos(t.videoCh, { el: el, fmt: fmt });
      if (vids) main.appendChild(vids);
    }

    if (qs.length) {
      main.appendChild(buildQuiz(qs, "Questions on " + t.en, {
        note: "Choose one answer; the correction appears immediately with the reason. Your answers are saved on this device.",
        onAnswer: function () { prog.update(statsOf(qs)); }
      }));
    }

    var ti = ALL_TOPICS.indexOf(t);
    var prev = ti > 0 ? ALL_TOPICS[ti - 1] : null;
    var next = ti < ALL_TOPICS.length - 1 ? ALL_TOPICS[ti + 1] : null;
    var nav = el("div", "ch-next");
    if (prev) {
      var bp = el("a", "btn btn-line", "\u2190 " + esc(prev.en));
      bp.href = "#/t/" + prev.id; nav.appendChild(bp);
    } else nav.appendChild(el("span"));
    if (next) {
      var bn = el("a", "btn btn-solid", esc(next.en) + " \u2192");
      bn.href = "#/t/" + next.id; nav.appendChild(bn);
    } else {
      var be = el("a", "btn btn-solid", "MCQ Questions \u2192");
      be.href = "#/exam"; nav.appendChild(be);
    }
    main.appendChild(nav);

    var back = el("div", "ch-next");
    var bs = el("a", "btn btn-line", "All of " + esc(sec.en));
    bs.href = "#/s/" + sec.id;
    back.appendChild(bs);
    main.appendChild(back);
  }

  function pageWrong() {
    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">Review</span><h1>My wrong answers</h1>' +
      "<p>Every question you answered wrong, in a topic's questions or in the MCQ questions, with your answer, the correct answer and the explanation. It saves itself, so it is still here when you come back.</p>" +
      '<p class="ar-inline" dir="rtl" lang="ar">كل سؤال تجاوبه غلط في أسئلة المواضيع أو في الامتحان بيتجمع هنا مع إجابتك والإجابة الصح والتفسير، ويفضل محفوظ على الجهاز.</p>';
    main.appendChild(head);

    var list = wrongList();
    var body = el("section", "ch-body");
    var bar = el("div", "wrong-bar");
    bar.appendChild(el("p", "wrong-count", list.length + (list.length === 1 ? " question" : " questions") + " to review"));
    if (list.length) {
      var clear = el("button", "btn btn-line", "Clear");
      clear.type = "button";
      clear.addEventListener("click", function () {
        quizAnswers = {};
        saveQuizAnswers(quizAnswers);
        examState.answers = {};
        examState.submitted = false;
        saveAnswers({});
        saveSubmitted(false);
        route();
      });
      bar.appendChild(clear);
    }
    body.appendChild(bar);

    if (!list.length) {
      body.appendChild(el("p", "wrong-empty", "Nothing here yet. Any question you answer wrong will appear on this page, with the reason."));
    }
    list.forEach(function (w) {
      var d = el("div", "wrong-item");
      d.innerHTML =
        '<div class="wi-src">' + fmt(w.src) + "</div>" +
        '<div class="qtxt">' + fmt(w.q.q) + "</div>" +
        '<div class="exp show bad"><b>Your answer:</b> ' + OPT_LETTER[w.given] + " — " + fmt(w.q.o[w.given]) + "</div>" +
        '<div class="exp show"><b>The correct answer:</b> ' + OPT_LETTER[w.q.a] + " — " + fmt(w.q.o[w.q.a]) + "<br>" + fmt(w.q.e || "") + "</div>";
      body.appendChild(d);
    });
    main.appendChild(body);
  }

  function pageCapsule() {
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">Quick review</span><h1>Numbers and formulas capsule</h1><div class="en">Constants &amp; Formulas</div><p>The numbers and the short formulas that repeat in the problems, gathered in one place. The full rule book is on the Formulas and constants page.</p>';
    main.appendChild(head);

    var body = el("section", "ch-body");
    body.appendChild(el("h3", null, "The constants"));
    var g1 = el("div", "cap-grid");
    (C.capsule.constants || []).forEach(function (c) {
      g1.appendChild(el("div", "cap", "<b>" + fmt(c.n) + "</b><code>" + fmt(c.v) + "</code>" + (c.note ? "<p style='margin:6px 0 0;font-size:13.5px;color:#4a5c57'>" + fmt(c.note) + "</p>" : "")));
    });
    body.appendChild(g1);

    body.appendChild(el("h3", null, "The basic formulas"));
    var g2 = el("div", "cap-grid");
    (C.capsule.formulas || []).forEach(function (c) {
      g2.appendChild(el("div", "cap", "<b>" + fmt(c.n) + "</b><code>" + fmt(c.v) + "</code>" + (c.note ? "<p style='margin:6px 0 0;font-size:13.5px;color:#4a5c57'>" + fmt(c.note) + "</p>" : "")));
    });
    body.appendChild(g2);

    if (C.capsule.extra) {
      body.appendChild(el("h3", null, "Numbers to keep in your head"));
      body.appendChild(renderBlocks(C.capsule.extra));
    }
    main.appendChild(body);
  }

  function pageMistakes() {
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">Before the final</span><h1>Mistakes bank</h1><div class="en">Common Mistakes</div><p>The mistakes that repeat in the exams, each one with the difference between the wrong and the right version.</p>';
    main.appendChild(head);
    var body = el("section", "ch-body");
    (C.mistakes || []).forEach(function (m) {
      var d = el("div", "mist");
      d.innerHTML =
        '<div class="bad"><span class="ic">✕</span><span>' + fmt(m.wrong) + "</span></div>" +
        '<div class="good"><span class="ic">✓</span><span>' + fmt(m.right) + "</span></div>" +
        '<div class="why">' + fmt(m.why) + "</div>";
      body.appendChild(d);
    });
    main.appendChild(body);
  }

  /* ---------- exam ---------- */
  var EXAM_KEY = "gm-exam-answers";
  function loadAnswers() {
    try {
      var raw = window.localStorage.getItem(EXAM_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveAnswers(a) {
    try { window.localStorage.setItem(EXAM_KEY, JSON.stringify(a)); } catch (e) {}
  }
  var EXAM_SUBMITTED_KEY = "gm-exam-submitted";
  function loadSubmitted() {
    try { return window.localStorage.getItem(EXAM_SUBMITTED_KEY) === "1"; } catch (e) { return false; }
  }
  function saveSubmitted(v) {
    try {
      if (v) window.localStorage.setItem(EXAM_SUBMITTED_KEY, "1");
      else window.localStorage.removeItem(EXAM_SUBMITTED_KEY);
    } catch (e) {}
  }
  var EXAM_DURATION = 80 * 60;                /* seconds */
  var EXAM_DEADLINE_KEY = "gm-exam-deadline";
  var EXAM_TOOK_KEY = "gm-exam-took";
  var EXAM_TIMEDOUT_KEY = "gm-exam-timedout";
  var examTickId = null;
  function stopExamTimer() {
    if (examTickId) { window.clearInterval(examTickId); examTickId = null; }
  }
  function loadDeadline() {
    try { var v = parseInt(window.localStorage.getItem(EXAM_DEADLINE_KEY), 10); return v > 0 ? v : 0; }
    catch (e) { return 0; }
  }
  function saveDeadline(ms) {
    try {
      if (ms) window.localStorage.setItem(EXAM_DEADLINE_KEY, String(ms));
      else window.localStorage.removeItem(EXAM_DEADLINE_KEY);
    } catch (e) {}
  }
  function loadTook() {
    try { var v = parseInt(window.localStorage.getItem(EXAM_TOOK_KEY), 10); return isFinite(v) && v >= 0 ? v : null; }
    catch (e) { return null; }
  }
  function saveTook(sec) {
    try {
      if (sec != null) window.localStorage.setItem(EXAM_TOOK_KEY, String(sec));
      else window.localStorage.removeItem(EXAM_TOOK_KEY);
    } catch (e) {}
  }
  function loadTimedOut() {
    try { return window.localStorage.getItem(EXAM_TIMEDOUT_KEY) === "1"; } catch (e) { return false; }
  }
  function saveTimedOut(v) {
    try {
      if (v) window.localStorage.setItem(EXAM_TIMEDOUT_KEY, "1");
      else window.localStorage.removeItem(EXAM_TIMEDOUT_KEY);
    } catch (e) {}
  }
  function fmtClock(sec) {
    if (!(sec > 0)) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return (m < 10 ? "0" + m : String(m)) + ":" + (s < 10 ? "0" + s : String(s));
  }
  var examState = { answers: loadAnswers(), submitted: loadSubmitted(), took: loadTook(), timedOut: loadTimedOut() };
  function finishExam(timedOut) {
    stopExamTimer();
    var deadline = loadDeadline();
    var took = timedOut ? EXAM_DURATION
      : (deadline ? Math.max(0, Math.min(EXAM_DURATION, EXAM_DURATION - Math.round((deadline - Date.now()) / 1000))) : EXAM_DURATION);
    examState.submitted = true;
    examState.took = took;
    examState.timedOut = !!timedOut;
    saveSubmitted(true);
    saveTook(took);
    saveTimedOut(!!timedOut);
    showResult();
  }

  function pageExam() {
    if (examState.submitted) { showResult(); return; }
    var deadline = loadDeadline();
    if (!deadline) { deadline = Date.now() + EXAM_DURATION * 1000; saveDeadline(deadline); }
    if (deadline - Date.now() <= 0) { finishExam(true); return; }
    var shell = el("section", "exam-shell");

    var head = el("div");
    head.innerHTML = '<h1 style="font-size:clamp(22px,3.4vw,30px);margin-bottom:6px">MCQ Questions</h1>' +
      '<div class="exam-sub">Multiple choice · ' + EXAM.length + ' questions · 80 minutes · one mark each</div>' +
      '<p style="color:#3d534f;margin:0 0 14px">' + EXAM.length + ' multiple choice questions on the whole course. Answer what you know and leave the rest, then press "Check my answers" to see your score and the breakdown by section.</p>' +
      '<p style="color:#3d534f;margin:0 0 14px">You have <b>80 minutes</b>. The clock starts the moment you open the exam and it keeps running if you leave the page and come back, so the time you see is the time you really have left. When it reaches zero the exam is handed in on its own.</p>';
    shell.appendChild(head);

    var bar = el("div", "exam-bar fq-bar");
    var meta = el("div", "meta", "0 of " + EXAM.length);
    var prog = el("div", "progress");
    var fill = el("i");
    prog.appendChild(fill);
    var navToggle = el("button", "btn btn-line", "All questions");
    navToggle.type = "button";
    navToggle.style.padding = "8px 14px";
    navToggle.style.fontSize = "14px";
    var timerEl = el("div", "exam-timer");
    timerEl.setAttribute("role", "timer");
    timerEl.innerHTML = '<svg class="t-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.8 1.8M9 2.8h6"/></svg>' +
      '<span class="t-lab">Time left</span><span class="t-val">--:--</span>';
    var tVal = timerEl.querySelector(".t-val");
    bar.appendChild(timerEl); bar.appendChild(meta); bar.appendChild(prog); bar.appendChild(navToggle);
    shell.appendChild(bar);

    function paintTimer() {
      var left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      tVal.textContent = fmtClock(left);
      timerEl.setAttribute("aria-label", "Time left " + fmtClock(left));
      timerEl.classList.toggle("warn", left > 300 && left <= 600);
      timerEl.classList.toggle("danger", left <= 300);
      if (left <= 0) { finishExam(true); return; }
    }
    paintTimer();
    stopExamTimer();
    examTickId = window.setInterval(paintTimer, 1000);

    var nav = el("div", "navigator");
    EXAM.forEach(function (q, i) {
      var a = el("a", null, String(i + 1));
      a.href = "#q" + (i + 1);
      a.dataset.nav = String(i);
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var t = document.getElementById("q" + (i + 1));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.appendChild(a);
    });
    shell.appendChild(nav);
    navToggle.addEventListener("click", function () {
      nav.style.display = nav.style.display === "none" ? "flex" : "none";
    });

    var list = el("div");
    shell.appendChild(list);

    function refresh() {
      var n = Object.keys(examState.answers).length;
      meta.textContent = n + " of " + EXAM.length;
      fill.style.width = (n / EXAM.length * 100) + "%";
      Array.prototype.forEach.call(nav.children, function (a, i) {
        if (examState.answers[i] != null) a.classList.add("ans"); else a.classList.remove("ans");
      });
    }

    EXAM.forEach(function (q, qi) {
      var item = el("div", "qitem");
      item.id = "q" + (qi + 1);
      item.appendChild(el("div", "qtxt", '<span class="qn">' + (qi + 1) + ".</span>" + fmt(q.q)));
      var box = el("div", "opts");
      q.o.forEach(function (text, oi) {
        var b = el("button", "opt");
        b.type = "button";
        b.innerHTML = '<span class="tag">' + OPT_LETTER[oi] + "</span><span>" + fmt(text) + "</span>";
        if (examState.answers[qi] === oi) b.classList.add("sel");
        b.addEventListener("click", function () {
          if (examState.submitted) return;
          examState.answers[qi] = oi;
          saveAnswers(examState.answers);
          Array.prototype.forEach.call(box.children, function (c) { c.classList.remove("sel"); });
          b.classList.add("sel");
          refresh();
        });
        box.appendChild(b);
      });
      item.appendChild(box);
      list.appendChild(item);
    });

    var submitWrap = el("div", "quiz-foot");
    var note = el("div", "meta", "Your answers are saved on this device, so you can come back and carry on later.");
    var submit = el("button", "btn btn-solid", "Check my answers");
    submit.type = "button";
    submitWrap.appendChild(note);
    submitWrap.appendChild(submit);
    shell.appendChild(submitWrap);
    main.appendChild(shell);
    refresh();

    submit.addEventListener("click", function () {
      var unanswered = EXAM.length - Object.keys(examState.answers).length;
      if (unanswered > 0 && !examState.warned) {
        examState.warned = true;
        note.textContent = unanswered + " questions are still unanswered. Press Check my answers again if you want to hand it in like this.";
        note.style.color = "#b0392f";
        var firstEmpty = 0;
        while (examState.answers[firstEmpty] != null) firstEmpty++;
        var target = document.getElementById("q" + (firstEmpty + 1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      finishExam(false);
    });
  }

  function showResult() {
    stopExamTimer();
    var tookSec = examState.took != null ? examState.took : loadTook();
    var timedOut = examState.timedOut != null ? examState.timedOut : loadTimedOut();
    if (tookSec == null) tookSec = EXAM_DURATION;
    var total = EXAM.length, score = 0;
    var perCh = {};
    EXAM.forEach(function (q, i) {
      var ok = examState.answers[i] === q.a;
      if (ok) score++;
      var k = q.ch || "other";
      perCh[k] = perCh[k] || { n: 0, ok: 0 };
      perCh[k].n++; if (ok) perCh[k].ok++;
    });
    var pct = Math.round(score / total * 100);

    main.innerHTML = "";
    var shell = el("section", "exam-shell");
    var res = el("div", "result");
    var circ = 2 * Math.PI * 72;
    var dash = circ * (pct / 100);
    var color = pct >= 80 ? "#2f7d4f" : pct >= 60 ? "#c08a2e" : "#b0392f";
    res.innerHTML =
      '<div class="ring"><svg width="170" height="170" viewBox="0 0 170 170">' +
      '<circle cx="85" cy="85" r="72" fill="none" stroke="#eceae1" stroke-width="14"/>' +
      '<circle cx="85" cy="85" r="72" fill="none" stroke="' + color + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + dash + " " + (circ - dash) + '"/>' +
      "</svg>" +
      '<div class="val">' + pct + '%<small>' + score + " of " + total + "</small></div></div>" +
      "<h3>" + (pct >= 80 ? "Excellent, you are ready for the final" : pct >= 60 ? "Good, a few points need review" : "Go back over the chapters") + "</h3>" +
      "<p>You answered " + score + " question" + (score === 1 ? "" : "s") + " correctly out of " + total + ".</p>" +
      '<p class="res-time">Time taken: <b>' + fmtClock(tookSec) + "</b> of " + fmtClock(EXAM_DURATION) + "</p>";
    shell.appendChild(res);

    if (timedOut) {
      var answered = Object.keys(examState.answers).length;
      var tu = el("div", "timeup");
      tu.innerHTML = "<div><b>Time's up.</b> The 80 minutes ran out, so the exam was handed in automatically. " +
        answered + " of " + total + " questions were answered before the clock stopped.</div>";
      shell.appendChild(tu);
    }

    var bd = el("div", "breakdown");
    SECTION_LIST.forEach(function (sec) {
      var n = 0, ok = 0;
      Object.keys(perCh).forEach(function (chId) {
        if ((CH_SECTION[chId] || "") === sec.id) { n += perCh[chId].n; ok += perCh[chId].ok; }
      });
      if (!n) return;
      bd.appendChild(el("div", "bd", "<b>" + esc(sec.en) + " · " + esc(sec.ar) + "</b><span>" + ok + " correct of " + n + "</span>"));
    });
    shell.appendChild(bd);

    var wrongs = EXAM.map(function (q, i) { return { q: q, i: i }; })
      .filter(function (o) { return examState.answers[o.i] !== o.q.a; });

    if (wrongs.length) {
      shell.appendChild(el("h3", null, "Questions worth reviewing (" + wrongs.length + ")"));
      wrongs.forEach(function (o) {
        var item = el("div", "qitem");
        item.innerHTML = '<div class="qtxt"><span class="qn">' + (o.i + 1) + ".</span>" + fmt(o.q.q) + "</div>" +
          '<div class="exp show bad" style="margin-bottom:6px"><b>Your answer:</b> ' +
          (examState.answers[o.i] == null ? "no answer" : OPT_LETTER[examState.answers[o.i]] + " — " + fmt(o.q.o[examState.answers[o.i]])) + "</div>" +
          '<div class="exp show"><b>The correct answer:</b> ' + OPT_LETTER[o.q.a] + " — " + fmt(o.q.o[o.q.a]) + "<br>" + fmt(o.q.e || "") + "</div>";
        shell.appendChild(item);
      });
    } else {
      shell.appendChild(el("p", null, "Every answer is correct. Well done."));
    }

    var again = el("div", "quiz-foot");
    var b1 = el("button", "btn btn-solid", "Retake the exam");
    b1.type = "button";
    b1.addEventListener("click", function () {
      examState = { answers: {}, submitted: false, took: null, timedOut: false };
      saveAnswers({});
      saveSubmitted(false);
      saveDeadline(0);
      saveTook(null);
      saveTimedOut(false);
      location.hash = "#/exam";
      route();
    });
    var b2 = el("a", "btn btn-line", "Back to the sections");
    b2.href = "#/";
    var b3 = el("a", "btn btn-line", "My wrong answers");
    b3.href = "#/wrong";
    again.appendChild(b1); again.appendChild(b2); again.appendChild(b3);
    shell.appendChild(again);
    main.appendChild(shell);
    appendNavGrid("exam");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- final exam questions ---------- */
  var FQ = (window.FINALQS && window.FINALQS.parts) ? window.FINALQS.parts : [];
  var FQM = (window.FINALQS && window.FINALQS.meta) ? window.FINALQS.meta : {};
  var FQ_KEY = "gm-finalqs-answers";
  function loadFqAnswers() {
    try {
      var raw = window.localStorage.getItem(FQ_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveFqAnswers(a) {
    try { window.localStorage.setItem(FQ_KEY, JSON.stringify(a)); } catch (e) {}
  }
  var fqAnswers = loadFqAnswers();
  function fqKey(pid, num) { return pid + ":" + num; }
  function fqLetters(q) {
    return /^[a-z]/.test(q.k) ? ["a", "b", "c", "d", "e"] : ["A", "B", "C", "D", "E"];
  }
  function fqRight(q) {
    var L = fqLetters(q);
    return q.k.split("/").map(function (k) { return L.indexOf(k); })
      .filter(function (i) { return i >= 0; });
  }
  function fqPartCount(part) {
    var answered = 0, correct = 0;
    part.qs.forEach(function (q) {
      var v = fqAnswers[fqKey(part.id, q.n)];
      if (v != null) { answered++; if (fqRight(q).indexOf(v) >= 0) correct++; }
    });
    return { total: part.qs.length, answered: answered, correct: correct };
  }
  function fqTotalCount() {
    var t = 0, a = 0, c = 0;
    FQ.forEach(function (p) {
      var s = fqPartCount(p);
      t += s.total; a += s.answered; c += s.correct;
    });
    return { total: t, answered: a, correct: c };
  }
  function fqTable(tbl) {
    var wrap = el("div", "scroll-x");
    var tb = el("table", "data");
    var thead = el("thead");
    var trh = el("tr");
    tbl.head.forEach(function (h) { trh.appendChild(el("th", null, fmt(h))); });
    thead.appendChild(trh);
    tb.appendChild(thead);
    var tbody = el("tbody");
    tbl.rows.forEach(function (r) {
      var tr = el("tr");
      r.forEach(function (c) { tr.appendChild(el("td", null, fmt(c))); });
      tbody.appendChild(tr);
    });
    tb.appendChild(tbody);
    wrap.appendChild(tb);
    return wrap;
  }

  function pageFinalQs() {
    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">His own papers</span>' +
      "<h1>Exam papers</h1>" +
      '<div class="en">' + FQ.length + " papers · " + fqTotalCount().total + " questions</div>" +
      "<p>" + fmt(FQM.lede || "") + "</p>" +
      '<p class="ar-inline" dir="rtl" lang="ar">' + fmt(FQM.ar || "") + "</p>";
    main.appendChild(head);

    var bar = el("div", "exam-bar fq-bar");
    var barMeta = el("div", "meta");
    var prog = el("div", "progress");
    var fill = el("i");
    prog.appendChild(fill);
    var barScore = el("div", "score-pill");
    var reset = el("button", "btn btn-line", "Start again");
    reset.type = "button";
    bar.appendChild(barMeta);
    bar.appendChild(prog);
    bar.appendChild(barScore);
    bar.appendChild(reset);
    main.appendChild(bar);

    var partPills = [];
    function paintTotals() {
      var s = fqTotalCount();
      barMeta.textContent = s.answered + " of " + s.total + " answered";
      fill.style.width = (s.total ? s.answered / s.total * 100 : 0) + "%";
      barScore.textContent = s.correct + " correct" +
        (s.answered ? " · " + Math.round(s.correct / s.answered * 100) + "%" : "");
      partPills.forEach(function (p) {
        var c = fqPartCount(p.part);
        p.el.textContent = c.answered + " of " + c.total + " answered · " + c.correct + " correct";
      });
    }

    FQ.forEach(function (part) {
      var box = el("section", "quiz");
      var qh = el("div", "quiz-head");
      qh.appendChild(el("h3", null, fmt(part.title)));
      qh.appendChild(el("span", "count", part.qs.length + " questions"));
      box.appendChild(qh);
      if (part.sub) box.appendChild(el("p", "fq-sub", fmt(part.sub)));
      if (part.note) box.appendChild(el("p", null, fmt(part.note)));
      if (part.consts) box.appendChild(el("div", "formula", fmt(part.consts)));

      part.qs.forEach(function (q) {
        var item = el("div", "qitem");
        item.appendChild(el("div", "qtxt", '<span class="qn">' + esc(q.n) + ".</span>" + fmt(q.q)));
        if (q.tbl) item.appendChild(fqTable(q.tbl));

        var optsBox = el("div", "opts");
        var exp = el("div", "exp");
        var L = fqLetters(q);
        var right = fqRight(q);
        var key = fqKey(part.id, q.n);

        function paint(chosen) {
          Array.prototype.forEach.call(optsBox.children, function (c, ci) {
            c.disabled = true;
            if (right.indexOf(ci) >= 0) c.classList.add("correct");
            else if (ci === chosen) c.classList.add("wrong");
          });
          var ok = right.indexOf(chosen) >= 0;
          if (!ok) exp.classList.add("bad");
          var body = "";
          if (!ok) {
            body = right.length === 1
              ? " — " + fmt(q.o[right[0]])
              : " — " + right.map(function (i) { return L[i] + " " + fmt(q.o[i]); }).join(" &nbsp;·&nbsp; ");
          }
          exp.innerHTML = (ok ? "<b>Correct ✓</b>"
            : "<b>The correct answer" + (right.length > 1 ? "s are " + right.map(function (i) { return L[i]; }).join(" or ") : " is " + L[right[0]]) + "</b>") +
            body +
            (q.e ? '<br><span class="fq-note">' + fmt(q.e) + "</span>" : "");
          exp.classList.add("show");
        }

        q.o.forEach(function (text, oi) {
          var b = el("button", "opt");
          b.type = "button";
          b.innerHTML = '<span class="tag">' + L[oi] + "</span><span>" + fmt(text) + "</span>";
          b.addEventListener("click", function () {
            if (b.disabled) return;
            fqAnswers[key] = oi;
            saveFqAnswers(fqAnswers);
            paint(oi);
            paintTotals();
          });
          optsBox.appendChild(b);
        });

        item.appendChild(optsBox);
        item.appendChild(exp);
        if (fqAnswers[key] != null) paint(fqAnswers[key]);
        box.appendChild(item);
      });

      var foot = el("div", "quiz-foot");
      var pill = el("div", "score-pill");
      foot.appendChild(pill);
      box.appendChild(foot);
      partPills.push({ el: pill, part: part });
      main.appendChild(box);
    });

    var end = el("div", "quiz-foot");
    var again = el("button", "btn btn-line", "Start again");
    again.type = "button";
    var toHome = el("a", "btn btn-line", "Back to the sections");
    toHome.href = "#/";
    var toExam = el("a", "btn btn-line", "MCQ Questions");
    toExam.href = "#/exam";
    end.appendChild(again);
    end.appendChild(toHome);
    end.appendChild(toExam);
    main.appendChild(end);

    reset.addEventListener("click", function () {
      fqAnswers = {};
      saveFqAnswers(fqAnswers);
      route();
    });
    again.addEventListener("click", function () {
      fqAnswers = {};
      saveFqAnswers(fqAnswers);
      route();
    });
    paintTotals();
    window.scrollTo({ top: 0 });
  }

  /* ---------- writing questions ---------- */
  function writingTotal() {
    return (WR.sections || []).reduce(function (n, s) { return n + (s.questions || []).length; }, 0);
  }
  function pageWriting() {
    var W = WR.meta || {};
    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">Written paper</span>' +
      "<h1>Writing Questions</h1>" +
      '<div class="en">' + writingTotal() + " written questions · a full solution for every one</div>" +
      "<p>" + fmt(W.lede || "") + "</p>" +
      '<p class="ar-inline" dir="rtl" lang="ar">' + fmt(W.ar || "") + "</p>";
    main.appendChild(head);

    if (W.note) {
      var nb = el("div", "wq-note");
      nb.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6 4 7v5.6c0 4.4 3.2 7.2 8 8.4 4.8-1.2 8-4 8-8.4V7z"/><path d="M8.6 12.2l2.4 2.4 4.4-4.8"/></svg><span>' + fmt(W.note) + "</span>";
      main.appendChild(nb);
    }

    var num = 0;
    (WR.sections || []).forEach(function (sec) {
      var box = el("section", "quiz wq-box");
      var qh = el("div", "quiz-head");
      qh.appendChild(el("h3", null, esc(sec.en) + ' <span class="wq-ar" dir="rtl" lang="ar">' + esc(sec.ar) + "</span>"));
      qh.appendChild(el("span", "count", sec.questions.length + " questions"));
      box.appendChild(qh);
      if (sec.lede) box.appendChild(el("p", "wq-lede", fmt(sec.lede)));

      sec.questions.forEach(function (item) {
        num++;
        var card = el("div", "wq-item");
        var top = el("div", "wq-top");
        top.appendChild(el("div", "wq-q", '<span class="qn">' + num + ".</span>" + fmt(item.q)));

        var btn = el("button", "wq-btn");
        btn.type = "button";
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<svg class="wq-chev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5.5l7 6.5-7 6.5"/></svg><span>عرض الإجابة</span>';
        top.appendChild(btn);
        card.appendChild(top);

        var sol = el("div", "wq-sol");
        sol.hidden = true;
        var inner = el("div", "wq-sol-in");
        inner.appendChild(el("div", "wq-sol-lab", "الحل الكامل · Full solution"));
        inner.appendChild(renderBlocks(item.b));
        sol.appendChild(inner);
        card.appendChild(sol);

        btn.addEventListener("click", function () {
          var open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", open ? "false" : "true");
          card.classList.toggle("open", !open);
          sol.hidden = open;
          if (!open) {
            var top2 = card.getBoundingClientRect().top;
            if (top2 < 0) card.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
        box.appendChild(card);
      });
      main.appendChild(box);
    });

    var end = el("div", "quiz-foot");
    var toExam = el("a", "btn btn-line", "MCQ Questions");
    toExam.href = "#/exam";
    var toHome = el("a", "btn btn-line", "Back to the sections");
    toHome.href = "#/";
    var toF = el("a", "btn btn-line", "Formulas and constants");
    toF.href = "#/formulas";
    end.appendChild(toExam);
    end.appendChild(toF);
    end.appendChild(toHome);
    main.appendChild(end);

    window.scrollTo({ top: 0 });
  }

  /* ---------- router ---------- */
  function refreshSwipeHints() {
    Array.prototype.forEach.call(main.querySelectorAll(".swipe-hint"), function (h) {
      if (h.parentNode) h.parentNode.removeChild(h);
    });
    Array.prototype.forEach.call(main.querySelectorAll(".scroll-x"), function (w) {
      if (w.scrollWidth <= w.clientWidth + 4) return;
      var h = el("p", "swipe-hint");
      h.innerHTML = '<span class="sw-ic" aria-hidden="true">\u2194</span><span>Swipe the table sideways</span>';
      w.parentNode.insertBefore(h, w);
    });
  }
  var swipeT = null;
  window.addEventListener("resize", function () {
    if (swipeT) clearTimeout(swipeT);
    swipeT = setTimeout(refreshSwipeHints, 150);
  });
  function syncHeadHeight() {
    var head = document.querySelector(".topbar");
    if (head) document.documentElement.style.setProperty("--headh", head.offsetHeight + "px");
  }
  window.addEventListener("resize", syncHeadHeight);
  function setNav(name) {
    Array.prototype.forEach.call(document.querySelectorAll(".mainnav a"), function (a) {
      a.classList.toggle("on", a.dataset.nav === name);
    });
  }
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    main.innerHTML = "";
    var parts = h.split("/").filter(Boolean);
    stopExamTimer();
    var active = "home";
    if (parts.length === 0) { pageHome(); active = "home"; }
    else if (parts[0] === "s" && parts[1]) {
      if (parts[1] === "extra") { location.replace("#/s/diff"); return; }
      pageSection(parts[1]); active = parts[1];
    }
    else if (parts[0] === "t" && parts[1]) {
      var tp = TOPIC_BY_ID[parts[1]];
      pageTopic(parts[1]);
      active = tp ? tp.sectionId : "home";
    }
    else if (parts[0] === "ch" && parts[1]) {
      var target = "#/s/" + (CH_SECTION[parts[1]] || "diff");
      if (location.hash !== target) { location.replace(target); return; }
      pageHome(); active = "home";
    }
    else if (parts[0] === "capsule") { pageCapsule(); active = "capsule"; }
    else if (parts[0] === "mistakes") { pageMistakes(); active = "mistakes"; }
    else if (parts[0] === "wrong") { pageWrong(); active = "wrong"; }
    else if (parts[0] === "formulas") {
      if (window.renderFormulaPage) window.renderFormulaPage(main, { el: el, fmt: fmt, appendNavGrid: appendNavGrid, renderBlocks: renderBlocks, chapterById: chapterById, stripNum: stripNum, buildQuiz: buildQuiz, topicQuestions: topicQuestions });
      active = "formulas";
      if (parts[1]) {
        var gid = "fgroup-" + parts[1];
        window.setTimeout(function () {
          var target = document.getElementById(gid);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
    else if (parts[0] === "videos") {
      if (window.renderVideoPage) window.renderVideoPage(main, { el: el, fmt: fmt });
      active = "videos";
    }
    else if (parts[0] === "finalqs") { pageFinalQs(); active = "finalqs"; }
    else if (parts[0] === "writing") { pageWriting(); active = "writing"; }
    else if (parts[0] === "exam") { pageExam(); active = "exam"; }
    else if (/^q\d+$/.test(parts[0])) {
      pageExam(); active = "exam";
      var jump = document.getElementById(parts[0]);
      if (jump) jump.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    else { pageHome(); active = "home"; }
    setNav(active);
    if (!document.querySelector(".navgrid-wrap")) appendNavGrid(active);
    syncHeadHeight();
    document.getElementById("mainnav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    if (!h.startsWith("/exam") && !/^q\d+$/.test(h)) window.scrollTo({ top: 0 });
    refreshSwipeHints();
    document.title = (C.meta && C.meta.title ? C.meta.title + " — " : "") +
      (parts[0] === "s" ? (SECTION_BY_ID[parts[1]] ? SECTION_BY_ID[parts[1]].en : "") : parts[0] === "t" ? (TOPIC_BY_ID[parts[1]] ? TOPIC_BY_ID[parts[1]].en : "") : parts[0] === "exam" ? "MCQ Questions" : parts[0] === "capsule" ? "Numbers capsule" : parts[0] === "mistakes" ? "Mistakes bank" : parts[0] === "wrong" ? "My wrong answers" : parts[0] === "formulas" ? "Formulas and constants" : parts[0] === "writing" ? "Writing Questions" : parts[0] === "finalqs" ? "Exam papers" : parts[0] === "videos" ? "Videos — فيديوهات شرح لمنهج الرياضة كامل" : "Home");
  }

  document.getElementById("menuBtn").addEventListener("click", function () {
    var nav = document.getElementById("mainnav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });
  window.addEventListener("hashchange", route);
  route();
})();
