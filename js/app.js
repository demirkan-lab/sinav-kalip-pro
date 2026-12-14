(function () {
  "use strict";

  var DATA = window.SINAV_DATA;
  var QUESTIONS = DATA.questions || [];
  var CATS = DATA.categories || [];
  var CAT_ALL = { id: "all", name: "Tümü", color: "#f5b23e", icon: "grid" };
  var CAT_LIST = [CAT_ALL].concat(CATS);
  var LETTERS = ["A", "B", "C", "D"];
  var EXAM_WINDOW = DATA.meta.examWindow || "2022–2025";
  var STORE_KEY = "skp_v2_progress";
  var PREF_KEY = "skp_v2_pref";

  var ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.7"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 15.5h17.6v-2.2c0-.7-.4-1.3-1-1.7l-1.8-1-1.4-2.2c-.4-.6-1.1-1-1.8-1H9.4c-.7 0-1.4.4-1.8 1L6.2 10.6l-1.8 1c-.6.4-1 1-1 1.7v2.2Z"/><circle cx="7.3" cy="15.7" r="1.8"/><circle cx="16.7" cy="15.7" r="1.8"/><path d="M9.1 15.5h5.8"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 9.6 12 5l9.2 4.6L12 14.2 2.8 9.6Z"/><path d="M6.5 11.7v3.7c0 .7.5 1.3 1.2 1.6 1.2.6 2.7.9 4.3.9s3.1-.3 4.3-.9c.7-.3 1.2-.9 1.2-1.6v-3.7"/><path d="M21.2 9.8v4.7"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9.6 12 4.2l8.5 5.4"/><path d="M5.6 10.7v6.8M9.9 10.7v6.8M14.1 10.7v6.8M18.4 10.7v6.8"/><path d="M3.4 19.6h17.2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 16.4h11.6V7.6H5.9c-.6 0-1.2.3-1.6.9l-1.7 2.8v5.1Z"/><path d="M14.2 9.6h3.3c.5 0 .9.2 1.2.6l2.5 3.3c.2.3.3.5.3.8v2.1h-7.3"/><circle cx="6.9" cy="16.4" r="1.7"/><circle cx="17.1" cy="16.4" r="1.7"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M3.6 12h16.8"/><path d="M12 3.4c2.4 2.4 3.6 5.4 3.6 8.6s-1.2 6.2-3.6 8.6c-2.4-2.4-3.6-5.4-3.6-8.6S9.6 5.8 12 3.4Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.4C10.4 5.1 8.4 4.4 5.6 4.4c-.8 0-1.5.1-2.1.3v13.8c.6-.2 1.3-.3 2.1-.3 2.8 0 4.8.7 6.4 2 1.6-1.3 3.6-2 6.4-2 .8 0 1.5.1 2.1.3V4.7c-.6-.2-1.3-.3-2.1-.3-2.8 0-4.8.7-6.4 2Z"/><path d="M12 6.4v13.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.3 5.2 6v6.1c0 4.2 2.8 7.4 6.8 8.5 4-1.1 6.8-4.3 6.8-8.5V6L12 3.3Z"/><path d="m9.1 12.1 2 2 3.9-4"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.4" y="5" width="15.2" height="10.4" rx="1.8"/><path d="M2.6 18.6h18.8l-1.1-2.6H3.7l-1.1 2.6Z"/><path d="M9.2 18.6h5.6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 11.9c0 3.8-3.7 6.9-8.3 6.9-1 0-2-.1-2.9-.4l-4.6 1.4 1.4-3.5c-1.2-1.2-1.9-2.7-1.9-4.4 0-3.8 3.7-6.9 8.3-6.9s8 3.1 8 6.9Z"/><path d="M8.7 10.2h6.6M8.7 13.2h4.5"/></svg>'
  };
  var MARK_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  var MARK_NO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  var el = {
    app: document.getElementById("app"),
    cats: document.getElementById("cats"),
    tracks: document.getElementById("tracks"),
    modes: document.getElementById("modes"),
    reset: document.getElementById("resetBtn"),
    progress: document.getElementById("progressCard"),
    content: document.getElementById("content"),
    score: document.getElementById("scorePill"),
    toast: document.getElementById("toast"),
    modal: document.getElementById("modal"),
    poolInfo: document.getElementById("poolInfo"),
    updatedInfo: document.getElementById("updatedInfo"),
    version: document.getElementById("versionBadge")
  };

  var progress = loadProgress();
  var pref = loadPref();
  var state = { cat: pref.cat, mode: "all", track: null, idx: 0, deck: [], session: null, finished: false };

  if (!catById(state.cat)) state.cat = "all";
  if (!CATS.length) return;
  state.track = validTrack(state.cat, pref.tracks[state.cat]);

  function catById(id) {
    for (var i = 0; i < CAT_LIST.length; i++) if (CAT_LIST[i].id === id) return CAT_LIST[i];
    return null;
  }
  function catTracks(id) {
    var c = catById(id);
    return c && c.tracks ? c.tracks : [];
  }
  function trackById(catId, trackId) {
    var list = catTracks(catId);
    for (var i = 0; i < list.length; i++) if (list[i].id === trackId) return list[i];
    return null;
  }
  function validTrack(catId, trackId) {
    return trackId && trackById(catId, trackId) ? trackId : null;
  }
  function catColor(id) {
    var c = catById(id);
    return c ? c.color : "#f5b23e";
  }
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }
  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { answers: {} };
      var parsed = JSON.parse(raw);
      return parsed && parsed.answers ? { answers: parsed.answers } : { answers: {} };
    } catch (e) {
      return { answers: {} };
    }
  }
  function loadPref() {
    try {
      var raw = localStorage.getItem(PREF_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      var tracks = parsed && parsed.tracks && typeof parsed.tracks === "object" ? parsed.tracks : {};
      return { cat: parsed && parsed.cat ? parsed.cat : "all", tracks: tracks };
    } catch (e) {
      return { cat: "all", tracks: {} };
    }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {}
  }
  function savePref() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(pref)); } catch (e) {}
  }
  function vibrate(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
  }

  function pool() {
    var list = state.cat === "all" ? QUESTIONS.slice() : QUESTIONS.filter(function (q) { return q.cat === state.cat; });
    if (state.track) {
      list = list.filter(function (q) { return (q.track || []).indexOf(state.track) !== -1; });
    }
    return list;
  }
  function wrongList() {
    return pool().filter(function (q) {
      var a = progress.answers[q.id];
      return a && a.ok === false;
    });
  }
  function totals() {
    var c = 0, w = 0;
    QUESTIONS.forEach(function (q) {
      var a = progress.answers[q.id];
      if (!a) return;
      if (a.ok) c++; else w++;
    });
    return { c: c, w: w };
  }
  function currentQuestion() {
    return state.deck[state.idx] || null;
  }
  function recordFor(q) {
    if (state.session) return state.session.answers[q.id] || null;
    return progress.answers[q.id];
  }
  function solvedCount() {
    if (state.session) return Object.keys(state.session.answers).length;
    var n = 0;
    state.deck.forEach(function (q) { if (progress.answers[q.id]) n++; });
    return n;
  }
  function sessionComplete() {
    if (!state.session) return false;
    return Object.keys(state.session.answers).length >= state.deck.length;
  }

  function rebuild() {
    state.finished = false;
    state.idx = 0;
    state.session = null;
    if (state.mode === "quick") {
      var src = shuffle(pool());
      state.deck = src.slice(0, Math.min(10, src.length));
      state.session = { answers: {}, startedAt: Date.now() };
    } else if (state.mode === "wrong") {
      state.deck = wrongList();
      state.session = { answers: {}, startedAt: Date.now() };
    } else {
      state.deck = pool();
    }
  }

  function setCategory(id) {
    if (!catById(id) || id === state.cat) return;
    state.cat = id;
    pref.cat = id;
    state.track = validTrack(id, pref.tracks[id]);
    savePref();
    rebuild();
    renderAll(true);
    vibrate(4);
  }
  function setTrack(id) {
    var track = id || null;
    if (track && !trackById(state.cat, track)) return;
    if (track === state.track) return;
    state.track = track;
    if (track) pref.tracks[state.cat] = track;
    else delete pref.tracks[state.cat];
    savePref();
    rebuild();
    renderAll(true);
    vibrate(4);
  }
  function setMode(mode) {
    if (mode !== "all" && mode !== "quick" && mode !== "wrong") return;
    if (mode === state.mode && mode !== "quick") return;
    state.mode = mode;
    rebuild();
    renderAll(true);
    vibrate(4);
  }
  function goTo(index, scroll) {
    if (!state.deck.length) return;
    state.idx = Math.max(0, Math.min(state.deck.length - 1, index));
    renderCard(true);
    renderProgress();
    if (scroll !== false) {
      var card = el.content.querySelector(".qcard");
      if (card) {
        try { card.scrollIntoView({ behavior: "smooth", block: "start" }); }
        catch (e) { card.scrollIntoView(); }
      }
    }
  }
  function nextQuestion() {
    if (!state.deck.length) return;
    var last = state.deck.length - 1;
    if (state.idx < last) { goTo(state.idx + 1); return; }
    if (state.mode === "quick") {
      if (sessionComplete()) { finishQuick(); return; }
      var pending = firstUnanswered();
      if (pending !== -1) { goTo(pending); return; }
      finishQuick();
      return;
    }
    if (solvedCount() < state.deck.length) {
      var p = firstUnanswered();
      if (p !== -1) { goTo(p); return; }
    } else {
      toast("Bu bölümdeki tüm soruları çözdün. 🎯");
    }
    goTo(0);
  }
  function prevQuestion() {
    if (!state.deck.length) return;
    if (state.idx > 0) goTo(state.idx - 1);
  }
  function firstUnanswered() {
    for (var i = 0; i < state.deck.length; i++) {
      if (!recordFor(state.deck[i])) return i;
    }
    return -1;
  }

  function choose(index) {
    var q = currentQuestion();
    if (!q) return;
    if (recordFor(q)) return;
    var ok = index === q.answer;
    var rec = { sel: index, ok: ok, ts: Date.now() };
    progress.answers[q.id] = rec;
    saveProgress();
    if (state.session) state.session.answers[q.id] = rec;

    renderHeader();
    renderModes();
    renderProgress();
    renderCard(false);
    if (ok) vibrate(8);

    if (state.mode === "quick" && sessionComplete()) {
      var sessionRef = state.session;
      window.setTimeout(function () {
        if (state.session === sessionRef && state.mode === "quick" && sessionComplete()) {
          finishQuick();
        }
      }, 850);
    }
  }

  function finishQuick() {
    state.finished = true;
    state.idx = Math.max(0, state.deck.length - 1);
    renderCard(true);
    renderProgress();
    scrollToContent();
    var pct = quickPercent();
    if (pct >= 60) confetti();
    vibrate([12, 40, 18]);
  }
  function quickScore() {
    var c = 0, w = 0;
    if (state.session) {
      Object.keys(state.session.answers).forEach(function (id) {
        if (state.session.answers[id].ok) c++; else w++;
      });
    }
    return { c: c, w: w, total: state.deck.length };
  }
  function quickPercent() {
    var s = quickScore();
    return s.total ? Math.round((s.c / s.total) * 100) : 0;
  }
  function scrollToContent() {
    try { el.content.scrollIntoView({ behavior: "smooth", block: "start" }); }
    catch (e) { el.content.scrollIntoView(); }
  }

  /* ---------- rendering ---------- */
  function renderHeader() {
    var t = totals();
    el.score.innerHTML =
      '<span class="ok"><b>' + t.c + '</b> Doğru</span>' +
      '<span class="sep">/</span>' +
      '<span class="err"><b>' + t.w + '</b> Yanlış</span>';
    el.reset.disabled = t.c + t.w === 0;
  }

  function buildCats() {
    el.cats.innerHTML = CAT_LIST.map(function (c) {
      return '<button class="cat" type="button" data-cat="' + c.id + '" style="--c:' + c.color + '" aria-pressed="false">' +
        (ICONS[c.icon] || ICONS.grid) + "<span>" + esc(c.name) + "</span></button>";
    }).join("");
  }
  function updateCats() {
    Array.prototype.forEach.call(el.cats.children, function (btn) {
      var active = btn.getAttribute("data-cat") === state.cat;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderTracks() {
    var tracks = catTracks(state.cat);
    if (!tracks.length) {
      el.tracks.innerHTML = "";
      el.tracks.hidden = true;
      return;
    }
    el.tracks.hidden = false;
    var items = [{ id: "", name: "Tümü" }].concat(tracks);
    el.tracks.innerHTML = items.map(function (t) {
      var active = t.id ? state.track === t.id : !state.track;
      return '<button class="track' + (active ? " active" : "") + '" type="button" data-track="' + t.id + '" aria-pressed="' + active + '">' + esc(t.name) + "</button>";
    }).join("");
  }

  function renderModes() {
    var wc = wrongList().length;
    el.modes.innerHTML =
      '<button class="mode' + (state.mode === "all" ? " active" : "") + '" data-mode="all" type="button" role="tab" aria-selected="' + (state.mode === "all") + '">Tüm Sorular</button>' +
      '<button class="mode' + (state.mode === "quick" ? " active" : "") + '" data-mode="quick" type="button" role="tab" aria-selected="' + (state.mode === "quick") + '">10\'lu Hızlı Test</button>' +
      '<button class="mode' + (state.mode === "wrong" ? " active" : "") + '" data-mode="wrong" type="button" role="tab" aria-selected="' + (state.mode === "wrong") + '">Yanlışlarım (' + wc + ')</button>';
  }

  function renderProgress() {
    var total = state.deck.length;
    var solved = solvedCount();
    var pct = total ? Math.round((solved / total) * 100) : 0;
    var label = state.cat === "all" ? "Tüm Sınavlar" : (catById(state.cat) || {}).name;
    if (state.track) {
      var tr = trackById(state.cat, state.track);
      if (tr) label += " · " + tr.name;
    }
    if (state.mode === "quick") label = "Hızlı Test";
    if (state.mode === "wrong") label = "Yanlış Tekrarı";
    el.progress.innerHTML =
      '<div class="progress-top"><span><span class="cat-name">' + esc(label) + '</span> • <b>' + solved + ' / ' + total + '</b> Çözüldü</span>' +
        '<span class="window-chip" title="Sorular ' + esc(EXAM_WINDOW) + ' sınav konularına göre hazırlanmıştır">' + esc(EXAM_WINDOW) + '</span></div>' +
      '<div class="bar-row"><div class="bar"><i style="width:' + pct + '%"></i></div><span class="pct">%' + pct + '</span></div>';
  }

  function optionHTML(q, i, rec) {
    var cls = "opt";
    if (rec) {
      cls += " dim";
      if (i === q.answer) cls = "opt correct";
      else if (i === rec.sel) cls = "opt wrong";
    }
    var mark = rec && i === q.answer ? MARK_OK : (rec && i === rec.sel ? MARK_NO : "");
    return '<button class="' + cls + '" type="button" data-option="' + i + '"' + (rec ? " disabled" : "") + '>' +
      '<span class="letter">' + LETTERS[i] + '</span>' +
      '<span class="txt">' + esc(q.options[i]) + '</span>' +
      '<span class="mark" aria-hidden="true">' + mark + "</span>" +
      "</button>";
  }

  function cardHTML(q, anim) {
    var rec = recordFor(q);
    var cat = catById(q.cat) || { name: q.cat, color: "#f5b23e" };
    var lvl = (q.level || "Orta").toLowerCase();
    var isLast = state.idx === state.deck.length - 1;
    var nextLabel = isLast ? (state.mode === "quick" ? "Testi Bitir" : "Başa Dön") : "Sonraki";
    var options = q.options.map(function (_, i) { return optionHTML(q, i, rec); }).join("");
    var explain = "";
    if (rec) {
      explain = '<div class="explain">' +
        "<h4>Açıklama</h4>" +
        "<p>" + esc(q.explain) + "</p>" +
        (q.tip ? '<div class="note"><b>Sınav Notu:</b> ' + esc(q.tip) + "</div>" : "") +
        "</div>";
    }
    return '<article class="qcard' + (anim ? " anim" : "") + '" style="--c:' + cat.color + '" data-qid="' + q.id + '">' +
      '<div class="qtags">' +
        '<span class="tag cat-tag">' + esc(cat.name) + "</span>" +
        '<span class="tag topic">' + esc(q.topic) + "</span>" +
        '<span class="tag pattern">★ Sık Çıkan Kalıp: ' + esc(q.pattern) + "</span>" +
        '<span class="tag yil" title="' + esc(EXAM_WINDOW) + ' sınav konularına göre hazırlanmış özgün soru">Son 4 Yıl</span>' +
      "</div>" +
      '<div class="qmeta"><span>Soru ' + (state.idx + 1) + " / " + state.deck.length + "</span>" +
        '<span class="level ' + lvl + '"><i class="dot"></i>' + esc(q.level || "Orta") + "</span></div>" +
      '<h2 class="qtext">' + esc(q.q) + "</h2>" +
      '<div class="options">' + options + "</div>" +
      explain +
      '<div class="qnav">' +
        '<button class="btn btn-ghost" type="button" data-action="prev"' + (state.idx === 0 ? " disabled" : "") + ">← Önceki</button>" +
        '<button class="btn btn-primary" type="button" data-action="next">' + nextLabel + " →</button>" +
      "</div>" +
      "</article>";
  }

  function emptyHTML() {
    return '<div class="empty">' +
      '<div class="empty-icon">✓</div>' +
      "<h3>Yanlışın yok</h3>" +
      "<p>Bu kategoride henüz yanlış cevapladığın soru yok. Tüm sorulara dönerek pratiğe devam edebilirsin.</p>" +
      '<button class="btn btn-primary" type="button" data-action="all">Tüm Sorulara Dön</button>' +
      "</div>";
  }

  function resultHTML() {
    var s = quickScore();
    var pct = quickPercent();
    var color = pct >= 70 ? "#2fbf71" : (pct >= 45 ? "#f5b23e" : "#ef4a4f");
    var title, msg;
    if (pct === 100) { title = "Kusursuz!"; msg = "Tüm soruları doğru cevapladın. Bu tempoyu koru."; }
    else if (pct >= 80) { title = "Çok iyi!"; msg = "Sınav temposuna yakınsın. Yanlışlarını bir kez daha gözden geçir."; }
    else if (pct >= 60) { title = "İyi gidiyorsun"; msg = "Doğru yoldasın. Açıklamaları okuyup eksik kaldığın kalıpları tekrar et."; }
    else if (pct >= 40) { title = "Gelişime açık"; msg = "Yanlışlarını çalışmak en hızlı ilerleme yolun. Hazır olduğunda tekrar dene."; }
    else { title = "Tekrar çalışmalısın"; msg = "Soruların açıklamalarını dikkatlice oku ve konu kalıplarını tekrar et."; }

    var wrongs = [];
    if (state.session) {
      Object.keys(state.session.answers).forEach(function (id) {
        var a = state.session.answers[id];
        if (!a.ok) {
          var q = QUESTIONS.filter(function (x) { return x.id === id; })[0];
          if (q) wrongs.push({ q: q, rec: a });
        }
      });
    }
    var review = "";
    if (wrongs.length) {
      review = '<div class="review"><h4>Yanlışların (' + wrongs.length + ")</h4>" +
        wrongs.map(function (w) {
          return '<div class="review-item">' + esc(w.q.q) +
            '<br><b>Doğru cevap: ' + LETTERS[w.q.answer] + ") " + esc(w.q.options[w.q.answer]) + "</b></div>";
        }).join("") + "</div>";
    }
    var wrongBtn = wrongs.length
      ? '<button class="btn btn-soft" type="button" data-action="wrong">Yanlışları Çalış (' + wrongs.length + ")</button>"
      : "";

    return '<section class="result" style="--ring:' + color + ';--p:' + pct + '">' +
      '<div class="ring"><div class="ring-in"><b>' + s.c + "/" + s.total + "</b><small>DOĞRU</small></div></div>" +
      "<h2>" + title + "</h2>" +
      "<p>" + msg + "</p>" +
      '<div class="result-actions">' +
        '<button class="btn btn-primary" type="button" data-action="retry">Yeni Test</button>' +
        wrongBtn +
        '<button class="btn btn-ghost" type="button" data-action="all">Tüm Sorulara Dön</button>' +
      "</div>" +
      review +
      "</section>";
  }

  function renderCard(animate) {
    if (state.finished && state.mode === "quick") {
      el.content.innerHTML = resultHTML();
      return;
    }
    if (!state.deck.length) {
      el.content.innerHTML = emptyHTML();
      return;
    }
    el.content.innerHTML = cardHTML(currentQuestion(), animate);
  }

  function renderAll(animate) {
    renderHeader();
    updateCats();
    renderTracks();
    renderModes();
    renderProgress();
    renderCard(animate);
  }

  /* ---------- feedback / modal ---------- */
  var toastTimer = null;
  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.toast.classList.remove("show"); }, 2300);
  }
  function openModal() { el.modal.hidden = false; }
  function closeModal() { el.modal.hidden = true; }
  function resetAll() {
    progress = { answers: {} };
    saveProgress();
    closeModal();
    if (state.mode === "wrong") state.mode = "all";
    rebuild();
    renderAll(true);
    toast("İlerleme sıfırlandı.");
  }
  function confetti() {
    var colors = ["#f5b23e", "#ffd166", "#2fbf71", "#3b82f6", "#ffffff", "#a855f7"];
    var layer = document.createElement("div");
    layer.className = "confetti";
    var html = "";
    for (var i = 0; i < 46; i++) {
      var left = Math.random() * 100;
      var delay = Math.random() * 0.5;
      var dur = 1.7 + Math.random() * 1.2;
      var color = colors[Math.floor(Math.random() * colors.length)];
      html += '<i style="left:' + left.toFixed(2) + "%;background:" + color +
        ";animation-delay:" + delay.toFixed(2) + "s;animation-duration:" + dur.toFixed(2) + 's"></i>';
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
    window.setTimeout(function () { layer.remove(); }, 3400);
  }

  /* ---------- events ---------- */
  el.cats.addEventListener("click", function (e) {
    var btn = e.target.closest(".cat");
    if (btn) setCategory(btn.getAttribute("data-cat"));
  });
  el.tracks.addEventListener("click", function (e) {
    var btn = e.target.closest(".track");
    if (btn) setTrack(btn.getAttribute("data-track"));
  });
  el.modes.addEventListener("click", function (e) {
    var btn = e.target.closest(".mode");
    if (btn) setMode(btn.getAttribute("data-mode"));
  });
  el.content.addEventListener("click", function (e) {
    var opt = e.target.closest(".opt");
    if (opt && !opt.disabled) {
      choose(parseInt(opt.getAttribute("data-option"), 10));
      return;
    }
    var actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    var action = actionBtn.getAttribute("data-action");
    if (action === "next") nextQuestion();
    else if (action === "prev") prevQuestion();
    else if (action === "all") { state.mode = "all"; rebuild(); renderAll(true); }
    else if (action === "wrong") {
      state.mode = "wrong";
      rebuild();
      renderAll(true);
      if (!state.deck.length) toast("Yanlış kaydın kalmadı.");
    } else if (action === "retry") {
      state.mode = "quick";
      rebuild();
      renderAll(true);
    }
  });
  el.reset.addEventListener("click", openModal);
  el.modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.getElementById("confirmReset").addEventListener("click", resetAll);
  document.addEventListener("keydown", function (e) {
    if (!el.modal.hidden) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    var key = e.key.toLowerCase();
    var map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (key in map) {
      var opt = el.content.querySelector('.opt[data-option="' + map[key] + '"]');
      if (opt && !opt.disabled) { choose(map[key]); e.preventDefault(); }
    } else if (e.key === "ArrowRight") { nextQuestion(); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { prevQuestion(); e.preventDefault(); }
  });

  /* ---------- init ---------- */
  el.version.textContent = "v" + DATA.meta.version;
  el.poolInfo.textContent = QUESTIONS.length + " soru";
  el.updatedInfo.textContent = DATA.meta.updated;
  buildCats();
  rebuild();
  renderAll(false);
})();
