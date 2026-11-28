/* Livret Citoyen – application d'apprentissage (cours, tests, révisions, oral, rappels) */
(function () {
  "use strict";
  var LESSONS = window.LESSONS, PARTS = window.PARTS;
  var $view = document.getElementById("view");
  var IS_NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  var CAP = null;
  if (IS_NATIVE && window.Capacitor.registerPlugin) {
    CAP = {};
    ["LocalNotifications", "TextToSpeech", "SpeechRecognition"].forEach(function (n) {
      if (!window.Capacitor.isPluginAvailable || window.Capacitor.isPluginAvailable(n)) CAP[n] = window.Capacitor.registerPlugin(n);
    });
  }

  /* ============ Stockage ============ */
  var KEY = "livret_citoyen_v1";
  var DEF = { read: {}, q: {}, hist: [], oral: [], streak: { last: "", count: 0 }, days: {},
    settings: { remind: true, hour: 19, min: 0, theme: "auto", rate: 1, start: "" } };
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  S = Object.assign({}, JSON.parse(JSON.stringify(DEF)), S || {});
  S.settings = Object.assign({}, DEF.settings, S.settings || {});
  if (!S.settings.start) S.settings.start = today();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  save();

  function today(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dayDiff(a, b) { return Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'").replace(/[^a-z0-9',\- ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function partOf(n) { return PARTS.filter(function (p) { return p.n === n; })[0]; }
  function lessonById(id) { return LESSONS.filter(function (l) { return l.id === id; })[0]; }
  function toast(msg) { var t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600); }

  function touchStreak() {
    var t = today();
    if (S.streak.last === t) return;
    S.streak.count = (S.streak.last && dayDiff(S.streak.last, t) === 1) ? S.streak.count + 1 : 1;
    S.streak.last = t; save();
  }
  function logDay(kind) { var t = today(); S.days[t] = S.days[t] || {}; S.days[t][kind] = (S.days[t][kind] || 0) + 1; touchStreak(); save(); }

  /* ============ Banque d'items ============ */
  var ITEMS = {}; /* id -> item */
  var QUIZ = [], CLOZE = [], ORAL = [];
  LESSONS.forEach(function (l) {
    l.quiz.forEach(function (x, i) {
      var it = { id: l.id + "#q" + i, type: "qcm", lesson: l.id, part: l.part, q: x[0], good: x[1][0], choices: x[1], exp: x[2] };
      QUIZ.push(it); ITEMS[it.id] = it;
    });
    (l.oral || []).forEach(function (o, i) { ORAL.push({ id: l.id + "#o" + i, lesson: l.id, part: l.part, q: o.q, a: o.a, k: o.k }); });
  });

  /* Découpage de TOUT le texte en phrases => texte à trous / vrai-faux : aucune phrase oubliée */
  var STOP = "les des une dans pour par sur avec aux est sont qui que quoi dont leur leurs ses son sa ce cet cette ces elle elles ils il nous vous mais ou et donc ni car pas plus tout tous toute toutes etre avoir fait faire peut doivent doit entre comme ainsi aussi selon notamment depuis apres avant lors sans sous chez lorsque quelle quel".split(" ");
  var NUM_RE = /\b(\d{1,3}(?:[  ]\d{3})+|\d+(?:,\d+)?)(\s?(?:%|ans|euros|km|km²|kg|m|mois|jours|heures|millions?|milliards?|°C|g\/l|hectares)\b)?/g;
  function sentencesOf(text) {
    return text.split(/(?<=[.!?;:])\s+(?=[A-ZÀÂÉÈÊÎÔÙÇ«"0-9])/).map(function (s) { return s.trim(); }).filter(function (s) { return s.split(" ").length >= 5 && !/^https?:/.test(s); });
  }
  var POOL = { num: [], name: [], word: [] };
  var RAW = [];
  LESSONS.forEach(function (l) {
    var n = 0;
    l.body.forEach(function (b) {
      var texts = [];
      if (typeof b === "string") texts = sentencesOf(b);
      else if (b.ul) b.ul.forEach(function (u) { texts = texts.concat(sentencesOf(u)); });
      else if (b.tip) texts = sentencesOf(b.tip);
      else if (b.q) texts = sentencesOf(b.q);
      else if (b.verse) { var ls = b.verse.split("\n"); for (var i = 0; i + 1 < ls.length; i += 2) texts.push(ls[i] + " / " + ls[i + 1]); }
      texts.forEach(function (s) { RAW.push({ id: l.id + "#s" + (n++), lesson: l.id, part: l.part, s: s }); });
    });
  });
  function candidates(s) {
    var c = [], m;
    NUM_RE.lastIndex = 0;
    while ((m = NUM_RE.exec(s))) { if (m[0].trim().length >= 1 && !/^\d$/.test(m[0].trim()) || m[2]) c.push({ t: m[0].trim(), kind: "num", i: m.index }); }
    var words = s.match(/[A-ZÀ-ÖØ-Ýa-zà-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’\-]+/g) || [];
    words.forEach(function (w, idx) {
      var bare = w.replace(/^[a-zA-Z][’']/, "");
      if (/^[A-ZÀ-Ý]/.test(bare) && bare.length >= 4 && s.indexOf(w) > 0 && STOP.indexOf(norm(bare)) < 0) c.push({ t: bare, kind: "name" });
      else if (bare.length >= 7 && STOP.indexOf(norm(bare)) < 0) c.push({ t: bare, kind: "word" });
    });
    return c;
  }
  /* termes clés = mots des réponses attendues (QCM + oral) */
  var KEY = {};
  function addKey(s) { norm(s).split(/[ '\-,]+/).forEach(function (w) { if (w.length >= 4 && STOP.indexOf(w) < 0) KEY[w] = 1; }); }
  QUIZ.forEach(function (q) { addKey(q.good); });
  ORAL.forEach(function (o) { o.k.forEach(function (g) { g.forEach(addKey); }); });
  function cscore(c) { var k = KEY[norm(c.t)] ? 1 : 0; return c.kind === "num" ? 6 : c.kind === "name" ? 4 + k : k ? 3 : c.t.length >= 9 ? 2 : 1; }
  var PPOOL = {};
  RAW.forEach(function (r) { candidates(r.s).forEach(function (c) {
    if (POOL[c.kind].indexOf(c.t) < 0) POOL[c.kind].push(c.t);
    var pk = r.part + c.kind; PPOOL[pk] = PPOOL[pk] || []; if (PPOOL[pk].indexOf(c.t) < 0) PPOOL[pk].push(c.t);
  }); });
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function okDistractor(p, target, s) {
    if (norm(p) === norm(target.t) || s.indexOf(p) >= 0) return false;
    if (target.kind === "num") return /[a-z%°]/i.test(p) === /[a-z%°]/i.test(target.t) && (/^\d{4}$/.test(p) === /^\d{4}$/.test(target.t));
    if (target.kind === "word") return Math.abs(p.length - target.t.length) <= 3 && /^[a-zà-ÿ]/.test(p) === /^[a-zà-ÿ]/.test(target.t) && p.slice(-1) === target.t.slice(-1);
    return true;
  }
  RAW.forEach(function (r) {
    var c = candidates(r.s); if (!c.length) return;
    var h = hash(r.id), best = -1, target;
    c.forEach(function (x, i) { var sc = cscore(x) + ((h + i) % 7) / 10; if (sc > best) { best = sc; target = x; } });
    var d = [], pools = [PPOOL[r.part + target.kind] || [], POOL[target.kind]];
    pools.forEach(function (pool, pi) {
      var cand = pool.filter(function (p) { return okDistractor(p, target, r.s); });
      if (pi === 1 && d.length < 3 && cand.length < 3) cand = pool.filter(function (p) { return norm(p) !== norm(target.t) && r.s.indexOf(p) < 0; });
      for (var k = 0; d.length < 3 && k < 60 && cand.length; k++) { var p = cand[(h + k * 7919) % cand.length]; if (d.indexOf(p) < 0) d.push(p); }
    });
    var idx = r.s.indexOf(target.t);
    var it = { id: r.id, type: "cloze", lesson: r.lesson, part: r.part, s: r.s, ans: target.t, before: r.s.slice(0, idx), after: r.s.slice(idx + target.t.length), choices: [target.t].concat(d) };
    CLOZE.push(it); ITEMS[it.id] = it;
  });

  /* ============ Répétition espacée (Leitner) ============ */
  var GAPS = [0, 1, 2, 4, 8, 16, 32];
  function st(id) { return S.q[id] || null; }
  function grade(id, ok) {
    var s = S.q[id] || { b: 0, ok: 0, ko: 0, due: today() };
    if (ok) { s.ok++; s.b = Math.min(6, s.b + 1); } else { s.ko++; s.b = 0; }
    var d = new Date(); d.setDate(d.getDate() + GAPS[s.b]); s.due = today(d); s.last = today();
    S.q[id] = s; save();
  }
  function dueItems() { var t = today(); return Object.keys(S.q).filter(function (id) { return ITEMS[id] && S.q[id].due <= t; }); }
  function mastery(list) { if (!list.length) return 0; var m = list.filter(function (it) { var s = st(it.id); return s && s.b >= 2; }).length; return Math.round(100 * m / list.length); }
  function seenPct(list) { if (!list.length) return 0; return Math.round(100 * list.filter(function (it) { return st(it.id); }).length / list.length); }

  /* ============ Voix : synthèse + reconnaissance ============ */
  var Voice = {
    speak: function (text, cb) {
      Voice.stop();
      if (CAP && CAP.TextToSpeech) {
        CAP.TextToSpeech.speak({ text: text, lang: "fr-FR", rate: S.settings.rate, pitch: 1.0, volume: 1.0, category: "playback" }).then(function () { cb && cb(); }).catch(function () { cb && cb(); });
        return;
      }
      if (!("speechSynthesis" in window)) { toast("Synthèse vocale indisponible"); cb && cb(); return; }
      var parts = text.match(/[^.!?]+[.!?]*/g) || [text];
      var i = 0, fr = (speechSynthesis.getVoices() || []).filter(function (v) { return /^fr/i.test(v.lang); })[0];
      (function next() {
        if (i >= parts.length) { cb && cb(); return; }
        var u = new SpeechSynthesisUtterance(parts[i++]); u.lang = "fr-FR"; u.rate = S.settings.rate; if (fr) u.voice = fr;
        u.onend = next; u.onerror = function () { cb && cb(); };
        speechSynthesis.speak(u);
      })();
    },
    stop: function () {
      if (CAP && CAP.TextToSpeech) { CAP.TextToSpeech.stop().catch(function () {}); }
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    },
    canListen: function () { return !!((CAP && CAP.SpeechRecognition) || window.SpeechRecognition || window.webkitSpeechRecognition); },
    /* onText(texteCourant, final) */
    listen: function (onText, onEnd) {
      var finalTxt = "";
      if (CAP && CAP.SpeechRecognition) {
        var SR = CAP.SpeechRecognition, h1, h2;
        SR.requestPermissions().then(function () {
          SR.addListener("partialResults", function (d) { if (d && d.matches && d.matches[0]) onText(finalTxt + " " + d.matches[0], false); }).then(function (h) { h1 = h; });
          SR.addListener("listeningState", function (d) { if (d && d.status === "stopped") { cleanup(); } }).then(function (h) { h2 = h; });
          return SR.start({ language: "fr-FR", maxResults: 1, partialResults: true, popup: false });
        }).catch(function (e) { toast("Micro indisponible : " + (e && e.message ? e.message : e)); cleanup(); });
        var done = false;
        function cleanup() { if (done) return; done = true; try { h1 && h1.remove(); h2 && h2.remove(); } catch (e) {} onEnd && onEnd(); }
        Voice._stop = function () { SR.stop().catch(function () {}); setTimeout(cleanup, 400); };
        return;
      }
      var R = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!R) { toast("Reconnaissance vocale indisponible : écrivez votre réponse."); onEnd && onEnd(); return; }
      var r = new R(); r.lang = "fr-FR"; r.continuous = true; r.interimResults = true;
      r.onresult = function (e) {
        var interim = "";
        for (var i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) finalTxt += " " + e.results[i][0].transcript; else interim += e.results[i][0].transcript; }
        onText((finalTxt + " " + interim).trim(), false);
      };
      r.onerror = function (e) { if (e.error === "not-allowed") toast("Autorisez le micro pour l'oral."); };
      r.onend = function () { onEnd && onEnd(); };
      r.start();
      Voice._stop = function () { try { r.stop(); } catch (e) {} };
    },
    stopListen: function () { Voice._stop && Voice._stop(); }
  };

  /* ============ Rappels journaliers ============ */
  function lessonOfDay(offset) {
    var n = dayDiff(S.settings.start, today()) + (offset || 0);
    return LESSONS[((n % LESSONS.length) + LESSONS.length) % LESSONS.length];
  }
  var REMIND_MSG = ["Ta leçon du jour t'attend", "10 minutes pour progresser", "Révision express", "On garde la série", "Petit quiz du jour"];
  function scheduleReminders() {
    if (!(CAP && CAP.LocalNotifications)) return Promise.resolve(false);
    var LN = CAP.LocalNotifications;
    return LN.requestPermissions().then(function (p) {
      if (p.display !== "granted") { toast("Notifications refusées"); return false; }
      return LN.getPending().then(function (r) {
        var ids = (r.notifications || []).map(function (n) { return { id: n.id }; });
        return ids.length ? LN.cancel({ notifications: ids }) : null;
      }).then(function () {
        if (!S.settings.remind) return false;
        var list = [];
        for (var i = 0; i < 45; i++) {
          var d = new Date(); d.setDate(d.getDate() + i); d.setHours(S.settings.hour, S.settings.min, 0, 0);
          if (d <= new Date()) continue;
          var l = lessonOfDay(i), p = partOf(l.part);
          list.push({ id: 1000 + i, title: "🇫🇷 " + REMIND_MSG[i % REMIND_MSG.length], body: "Partie " + l.part + " – " + p.title + " : « " + l.title + " ». Cours + quiz + 1 question orale.", schedule: { at: d, allowWhileIdle: true }, extra: { lesson: l.id } });
        }
        return LN.schedule({ notifications: list }).then(function () { return true; });
      });
    }).catch(function (e) { console.warn(e); return false; });
  }
  if (CAP && CAP.LocalNotifications) {
    CAP.LocalNotifications.addListener("localNotificationActionPerformed", function (a) {
      var id = a && a.notification && a.notification.extra && a.notification.extra.lesson;
      location.hash = id ? "#lecon/" + id : "#home";
    });
  }
  function webReminderCheck() {
    if (IS_NATIVE || !S.settings.remind || !("Notification" in window)) return;
    var h = new Date(); var t = today();
    if (S.days[t] || h.getHours() < S.settings.hour) return;
    if (Notification.permission === "granted") {
      try { new Notification("Livret Citoyen", { body: "Leçon du jour : " + lessonOfDay().title, icon: "img/icon-192.png" }); } catch (e) {}
    }
  }

  /* ============ Rendu ============ */
  var titleEl = document.getElementById("title"), backBtn = document.getElementById("backBtn");
  function setTitle(t, back) { titleEl.textContent = t; backBtn.hidden = !back; }
  backBtn.onclick = function () { Voice.stop(); history.length > 1 ? history.back() : (location.hash = "#home"); };
  document.getElementById("settingsBtn").onclick = function () { location.hash = "#reglages"; };
  function setTab(t) { [].forEach.call(document.querySelectorAll("#tabbar a"), function (a) { a.classList.toggle("active", a.dataset.tab === t); }); }
  function applyTheme() { var t = S.settings.theme; if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); }
  applyTheme();

  function highlight(s) {
    return esc(s).replace(/\b(1[0-9]{3}|20[0-9]{2})\b|\b(\d[\d  ]*(?:,\d+)?\s?(?:%|ans|euros|km²|km|mois|jours|heures|millions?|milliards?|°C|m|habitants|députés|sénateurs|communes|départements|régions|pays|États|salariés))\b/g, '<mark class="num">$&</mark>');
  }
  function renderBody(l) {
    return l.body.map(function (b) {
      if (typeof b === "string") return "<p>" + highlight(b) + "</p>";
      if (b.h) return "<h4>" + esc(b.h) + "</h4>";
      if (b.ul) return "<ul>" + b.ul.map(function (u) { return "<li>" + highlight(u) + "</li>"; }).join("") + "</ul>";
      if (b.tip) return '<div class="tip">' + highlight(b.tip) + "</div>";
      if (b.q) return '<div class="quote">' + highlight(b.q) + "</div>";
      if (b.note) return '<div class="note">🖼️ ' + esc(b.note) + "</div>";
      if (b.verse) return '<div class="verse">' + esc(b.verse) + "</div>";
      return "";
    }).join("");
  }
  function lessonText(l) {
    return l.body.map(function (b) { return typeof b === "string" ? b : b.h || (b.ul ? b.ul.join(". ") : "") || b.tip || b.q || b.verse || ""; }).join(". ");
  }
  function progressBar(p, color) { return '<div class="progress" style="--pc:' + (color || "") + '"><i style="width:' + p + '%"></i></div>'; }
  function ring(p, color, label) {
    var r = 30, c = 2 * Math.PI * r;
    return '<svg viewBox="0 0 80 80" width="72" height="72"><circle cx="40" cy="40" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="9"/><circle cx="40" cy="40" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + (c * p / 100) + " " + c + '" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">' + p + '%</text></svg>' + (label ? '<div class="muted" style="text-align:center;font-size:12px">' + label + "</div>" : "");
  }

  /* ---------- Accueil ---------- */
  function viewHome() {
    setTitle("Livret Citoyen", false); setTab("home");
    var l = lessonOfDay(), p = partOf(l.part), t = today(), day = S.days[t] || {};
    var due = dueItems().length;
    var tasks = [
      ["Lire la leçon du jour", "#lecon/" + l.id, !!(S.read[l.id] && S.read[l.id] === t) || !!day.read],
      ["Faire le quiz de la leçon", "#quiz/lecon/" + l.id, !!day.quiz],
      ["Réviser " + Math.max(10, Math.min(20, due)) + " cartes (répétition espacée)", "#revision", !!day.rev],
      ["1 question orale", "#oral/lecon/" + l.id, !!day.oral]
    ];
    var done = tasks.filter(function (x) { return x[2]; }).length;
    var allQ = QUIZ.concat(CLOZE);
    var h = '<div class="card hero"><div class="row" style="justify-content:space-between"><div><div class="muted">Série en cours</div><div style="font-size:30px;font-weight:900">🔥 ' + (S.streak.last && dayDiff(S.streak.last, t) <= 1 ? S.streak.count : 0) + ' jour(s)</div></div>' +
      '<div style="text-align:right"><div class="muted">Objectif du jour</div><div style="font-size:24px;font-weight:800">' + done + "/4</div></div></div>" +
      '<div style="margin-top:10px">' + progressBar(done * 25, "#fff") + "</div></div>";
    h += '<div class="card part-head" style="--pc:' + p.color + '"><div class="muted">📅 Programme du jour · Partie ' + l.part + " – " + esc(p.title) + "</div><h2>" + l.icon + " " + esc(l.title) + "</h2>" +
      tasks.map(function (x) { return '<a class="check ' + (x[2] ? "done" : "") + '" href="' + x[1] + '"><span class="box">' + (x[2] ? "✓" : "") + '</span><span class="lbl">' + esc(x[0]) + "</span></a>"; }).join("") + "</div>";
    h += '<div class="grid2">' +
      tile("#cours", "📘", "Cours", "68 leçons illustrées") +
      tile("#revision", "🧠", "Révision", due + " carte(s) à revoir") +
      tile("#quiz/all", "📝", "Quiz QCM", QUIZ.length + " questions") +
      tile("#trous/all", "✍️", "Texte à trous", CLOZE.length + " phrases du livret") +
      tile("#oral", "🎙️", "Test oral", "Analyse de vos réponses") +
      tile("#examen", "🎓", "Examen blanc", "40 questions chrono") + "</div>";
    h += '<div class="card" style="margin-top:14px"><h3>Couverture du livret</h3><div class="row" style="justify-content:space-around">' +
      '<div>' + ring(seenPct(CLOZE), "#000091", "phrases vues") + "</div><div>" + ring(mastery(allQ), "#0a8a6a", "maîtrisé") + "</div><div>" + ring(Math.round(100 * Object.keys(S.read).length / LESSONS.length), "#e1000f", "leçons lues") + "</div></div></div>";
    $view.innerHTML = h;
  }
  function tile(href, ico, t, sub) { return '<a class="tile" href="' + href + '"><span class="ico">' + ico + "</span><b>" + esc(t) + "</b><small>" + esc(sub) + "</small></a>"; }

  /* ---------- Cours ---------- */
  function viewCours() {
    setTitle("Cours", false); setTab("cours");
    var h = '<p class="muted">Tout le livret, partie par partie. Chaque leçon : schéma, chiffres clés, texte intégral, écoute audio, quiz, texte à trous et oral.</p>';
    h += '<a class="btn secondary block" href="#memo" style="margin-bottom:14px">⚡ Mémo express : tous les chiffres et dates clés</a>';
    PARTS.forEach(function (p) {
      var ls = LESSONS.filter(function (l) { return l.part === p.n; });
      var read = ls.filter(function (l) { return S.read[l.id]; }).length;
      var m = mastery(QUIZ.filter(function (q) { return q.part === p.n; }));
      h += '<a class="card part-head" style="--pc:' + p.color + ';display:block;text-decoration:none;color:inherit" href="#partie/' + p.n + '"><div class="row" style="justify-content:space-between"><h3>' + p.icon + " " + (p.n ? "Partie " + p.n + " – " : "") + esc(p.title) + '</h3><span class="badge">' + read + "/" + ls.length + "</span></div>" +
        progressBar(Math.round(100 * read / ls.length), p.color) + '<div class="muted" style="margin-top:6px">Maîtrise du quiz : ' + m + " %</div></a>";
    });
    $view.innerHTML = h;
  }
  function viewPartie(n) {
    n = +n; var p = partOf(n); setTitle(p.n ? "Partie " + p.n : p.title, true); setTab("cours");
    var ls = LESSONS.filter(function (l) { return l.part === n; });
    var h = '<div class="card part-head" style="--pc:' + p.color + '"><h2>' + p.icon + " " + esc(p.title) + "</h2>" +
      '<div class="row"><a class="btn" href="#quiz/partie/' + n + '">📝 Quiz partie</a><a class="btn secondary" href="#trous/partie/' + n + '">✍️ Trous</a><a class="btn secondary" href="#oral/partie/' + n + '">🎙️ Oral</a></div></div><div class="card">';
    var sec = "";
    ls.forEach(function (l) {
      if (l.sec !== sec) { sec = l.sec; h += '<div class="muted" style="margin-top:8px;font-weight:700">' + esc(sec) + "</div>"; }
      var m = mastery(QUIZ.filter(function (q) { return q.lesson === l.id; }));
      h += '<a class="lesson-link" href="#lecon/' + l.id + '"><span class="ico">' + l.icon + '</span><span class="t">' + esc(l.title) + "<small>p. " + l.page + " · " + l.quiz.length + " questions</small></span>" + (S.read[l.id] ? '<span class="badge ok">✓ lu · ' + m + "%</span>" : '<span class="badge">à lire</span>') + "</a>";
    });
    $view.innerHTML = h + "</div>";
  }
  function viewLecon(id) {
    var l = lessonById(id); if (!l) return viewCours();
    var p = partOf(l.part), idx = LESSONS.indexOf(l);
    setTitle(l.title, true); setTab("cours");
    var fig = window.FIGURES.render(l), kn = window.FIGURES.keyNumbers(l);
    var h = '<div style="--pc:' + p.color + '"><div class="muted">' + p.icon + " " + (p.n ? "Partie " + p.n + " · " : "") + esc(l.sec) + " · page " + l.page + "</div><h2>" + l.icon + " " + esc(l.title) + "</h2>";
    h += '<div class="row" style="margin-bottom:12px"><button class="btn secondary" id="listen">🔊 Écouter la leçon</button></div>';
    if (fig) h += '<div class="figwrap">' + fig + "</div>";
    if (kn.length) h += '<div class="card"><h3>🔑 Chiffres et dates à retenir</h3><div class="chips">' + kn.map(function (k) { return '<div class="chip"><b>' + esc(k.k) + "</b>" + esc(k.ctx) + "</div>"; }).join("") + "</div></div>";
    h += '<div class="card lesson-body">' + renderBody(l) + "</div>";
    h += '<div class="card"><h3>✅ Vérifier mes connaissances</h3><div class="grid2">' +
      tile("#quiz/lecon/" + l.id, "📝", "Quiz", l.quiz.length + " QCM") + tile("#trous/lecon/" + l.id, "✍️", "Texte à trous", "chaque phrase") +
      tile("#vf/lecon/" + l.id, "⚖️", "Vrai ou faux", "rapide") + tile("#oral/lecon/" + l.id, "🎙️", "Oral", (l.oral || []).length + " question(s)") + "</div></div>";
    h += '<div class="sticky-actions">' + (idx > 0 ? '<a class="btn secondary" href="#lecon/' + LESSONS[idx - 1].id + '">←</a>' : "") +
      '<button class="btn green" id="markRead">' + (S.read[l.id] ? "✓ Lue" : "J'ai lu") + "</button>" + (idx < LESSONS.length - 1 ? '<a class="btn secondary" href="#lecon/' + LESSONS[idx + 1].id + '">→</a>' : "") + "</div></div>";
    $view.innerHTML = h;
    var playing = false;
    document.getElementById("listen").onclick = function () {
      if (playing) { Voice.stop(); playing = false; this.textContent = "🔊 Écouter la leçon"; return; }
      playing = true; this.textContent = "⏹️ Arrêter"; var b = this;
      Voice.speak(l.title + ". " + lessonText(l), function () { playing = false; b.textContent = "🔊 Écouter la leçon"; });
    };
    document.getElementById("markRead").onclick = function () { S.read[l.id] = today(); logDay("read"); this.textContent = "✓ Lue"; toast("Leçon marquée comme lue 👍"); };
  }
  function viewMemo() {
    setTitle("Mémo express", true); setTab("cours");
    var h = '<p class="muted">Tous les chiffres et dates du livret, leçon par leçon. Idéal juste avant l\'examen.</p>';
    PARTS.forEach(function (p) {
      var ls = LESSONS.filter(function (l) { return l.part === p.n; });
      h += '<div class="card part-head" style="--pc:' + p.color + '"><h3>' + p.icon + " " + esc(p.title) + "</h3>";
      ls.forEach(function (l) {
        var kn = window.FIGURES.keyNumbers(l); if (!kn.length) return;
        h += '<a href="#lecon/' + l.id + '" style="color:inherit;text-decoration:none"><div style="font-weight:700;margin:10px 0 6px">' + l.icon + " " + esc(l.title) + '</div></a><div class="chips">' + kn.map(function (k) { return '<div class="chip"><b>' + esc(k.k) + "</b>" + esc(k.ctx) + "</div>"; }).join("") + "</div>";
      });
      h += "</div>";
    });
    $view.innerHTML = h;
  }

  /* ---------- Tests (hub) ---------- */
  function viewTests() {
    setTitle("Tests & révisions", false); setTab("tests");
    var h = '<div class="grid2">' +
      tile("#revision", "🧠", "Révision intelligente", dueItems().length + " carte(s) dues") +
      tile("#examen", "🎓", "Examen blanc", "40 QCM · 45 min") +
      tile("#quiz/all", "📝", "QCM aléatoire", "20 questions") +
      tile("#trous/all", "✍️", "Texte à trous", "20 phrases") +
      tile("#vf/all", "⚖️", "Vrai ou faux", "20 affirmations") +
      tile("#flash/all", "🃏", "Cartes mémo", "question → réponse") +
      tile("#erreurs", "🎯", "Mes erreurs", "refaire les ratées") +
      tile("#couverture", "🔍", "Tout le livret", "phrase par phrase") + "</div>";
    h += '<h3 style="margin-top:18px">Par partie</h3>';
    PARTS.forEach(function (p) {
      h += '<div class="card part-head" style="--pc:' + p.color + '"><b>' + p.icon + " " + esc(p.title) + '</b><div class="row" style="margin-top:8px"><a class="btn" href="#quiz/partie/' + p.n + '">QCM</a><a class="btn secondary" href="#trous/partie/' + p.n + '">Trous</a><a class="btn secondary" href="#vf/partie/' + p.n + '">V/F</a><a class="btn secondary" href="#flash/partie/' + p.n + '">Cartes</a></div></div>';
    });
    $view.innerHTML = h;
  }

  /* ---------- Moteur de quiz (QCM / trous / vrai-faux) ---------- */
  function filterBy(list, scope, arg) {
    if (scope === "lecon") return list.filter(function (x) { return x.lesson === arg; });
    if (scope === "partie") return list.filter(function (x) { return x.part === +arg; });
    return list;
  }
  function makeVF(it) {
    /* À partir d'une phrase du livret : vraie telle quelle, ou fausse avec un élément remplacé */
    var isTrue = hash(it.id + today()) % 2 === 0;
    var wrong = it.choices[1 + hash(it.id) % 3] || it.choices[1];
    return { id: it.id, type: "vf", lesson: it.lesson, part: it.part, isTrue: isTrue, text: isTrue ? it.s : it.before + wrong + it.after, correct: it.s, ans: it.ans, wrong: wrong };
  }
  function runSession(opts) {
    /* opts: {title, items, mode:'qcm'|'cloze'|'vf', timed, exam, onDone} */
    var items = opts.items, i = 0, score = 0, answers = [], start = Date.now(), timer;
    if (!items.length) { $view.innerHTML = '<div class="card"><p>Aucune question disponible ici pour l\'instant.</p><a class="btn" href="#tests">Retour</a></div>'; return; }
    function show() {
      if (i >= items.length) return finish();
      var it = items[i], h = '<div class="qhead"><span>' + esc(opts.title) + "</span><span>" + (i + 1) + "/" + items.length + (opts.timed ? ' · <b id="clock"></b>' : "") + "</span></div>" + progressBar(Math.round(100 * i / items.length));
      var l = lessonById(it.lesson);
      h += '<div class="card" style="margin-top:12px"><div class="muted">' + l.icon + " " + esc(l.title) + "</div>";
      var choices;
      if (it.type === "qcm") { h += '<div class="question">' + esc(it.q) + "</div>"; choices = shuffle(it.choices); }
      else if (it.type === "cloze") { h += '<div class="question" style="font-weight:500">' + esc(it.before) + '<span class="blank">?</span>' + esc(it.after) + "</div>"; choices = shuffle(it.choices); }
      else { h += '<div class="muted">Vrai ou faux ?</div><div class="question" style="font-weight:500">« ' + esc(it.text) + " »</div>"; choices = ["Vrai", "Faux"]; }
      h += '<div id="choices">' + choices.map(function (c, k) { return '<button class="choice" data-k="' + k + '">' + esc(c) + "</button>"; }).join("") + '</div><div id="fb"></div></div>';
      $view.innerHTML = h;
      if (opts.timed) tick();
      [].forEach.call(document.querySelectorAll(".choice"), function (b) {
        b.onclick = function () {
          if (b.parentNode.dataset.done) return; b.parentNode.dataset.done = 1;
          var c = choices[+b.dataset.k], good = it.type === "qcm" ? it.good : it.type === "cloze" ? it.ans : (it.isTrue ? "Vrai" : "Faux");
          var ok = c === good; if (ok) score++;
          grade(it.id, ok); answers.push({ it: it, ok: ok, c: c });
          [].forEach.call(document.querySelectorAll(".choice"), function (x) { if (choices[+x.dataset.k] === good) x.classList.add("correct"); });
          if (!ok) b.classList.add("wrong");
          if (opts.exam) { i++; setTimeout(show, 250); return; }
          var exp = it.type === "qcm" ? it.exp : it.type === "cloze" ? "Phrase du livret : « " + it.s + " »" : (it.isTrue ? "C'est exactement la phrase du livret." : "Faux : le livret dit « " + it.ans + " » et non « " + it.wrong + " ». « " + it.correct + " »");
          document.getElementById("fb").innerHTML = '<div class="feedback ' + (ok ? "ok" : "ko") + '">' + (ok ? "✅ Bonne réponse ! " : "❌ Réponse : <b>" + esc(good) + "</b>. ") + esc(exp) + ' <a href="#lecon/' + it.lesson + '">Revoir le cours (p. ' + l.page + ")</a></div>" +
            '<button class="btn block" id="next">' + (i + 1 < items.length ? "Suivant →" : "Voir le résultat") + "</button>";
          document.getElementById("next").onclick = function () { i++; show(); };
          document.getElementById("next").scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    }
    function tick() {
      clearInterval(timer);
      timer = setInterval(function () {
        var left = opts.timed * 60 - Math.round((Date.now() - start) / 1000), el = document.getElementById("clock");
        if (left <= 0) { clearInterval(timer); i = items.length; return finish(); }
        if (el) el.textContent = Math.floor(left / 60) + ":" + pad(left % 60); else clearInterval(timer);
      }, 500);
    }
    function finish() {
      clearInterval(timer);
      var total = items.length, pct = Math.round(100 * score / total);
      S.hist.push({ d: today(), m: opts.mode, s: score, t: total }); if (S.hist.length > 300) S.hist.shift();
      logDay(opts.kind || "quiz"); save();
      var pass = opts.exam ? (pct >= 80 ? "🎉 Réussi (seuil indicatif 80 %)" : "Pas encore : visez 80 % (32/40)") : pct >= 80 ? "Excellent ! 🎉" : pct >= 50 ? "Bien, continuez ! 💪" : "À retravailler 📚";
      var h = '<div class="card" style="text-align:center"><div class="muted">' + esc(opts.title) + '</div><div class="score-big" style="color:' + (pct >= 80 ? "var(--green)" : pct >= 50 ? "var(--amber)" : "var(--red)") + '">' + score + "/" + total + '</div><div style="font-weight:700;margin:6px 0">' + pct + " % · " + pass + "</div>" + window.FIGURES.donut(pct, ["Bonnes réponses", score + " sur " + total], pct >= 80 ? "#0a8a6a" : pct >= 50 ? "#b45309" : "#e1000f") + "</div>";
      var wrong = answers.filter(function (a) { return !a.ok; });
      if (wrong.length) {
        h += '<div class="card"><h3>À revoir (' + wrong.length + ")</h3>" + wrong.map(function (a) {
          var it = a.it, good = it.type === "qcm" ? it.good : it.type === "cloze" ? it.ans : (it.isTrue ? "Vrai" : "Faux");
          var q = it.type === "qcm" ? it.q : it.type === "cloze" ? it.before + "____" + it.after : it.text;
          return '<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div>' + esc(q) + '</div><div style="color:var(--green);font-weight:700">→ ' + esc(good) + '</div><a class="muted" href="#lecon/' + it.lesson + '">Voir la leçon</a></div>';
        }).join("") + "</div>";
      }
      h += '<div class="row"><button class="btn" id="again">Recommencer</button><a class="btn secondary" href="#tests">Autres tests</a></div>';
      $view.innerHTML = h;
      document.getElementById("again").onclick = function () { route(); };
    }
    show();
  }

  function viewQuiz(scope, arg) {
    setTab("tests"); setTitle("Quiz QCM", true);
    var list = filterBy(QUIZ, scope, arg);
    runSession({ title: scope === "lecon" ? lessonById(arg).title : scope === "partie" ? "Partie " + arg : "QCM aléatoire", items: scope === "lecon" ? shuffle(list) : pick(list, 20), mode: "qcm", kind: "quiz" });
  }
  function viewTrous(scope, arg) {
    setTab("tests"); setTitle("Texte à trous", true);
    var list = filterBy(CLOZE, scope, arg);
    /* priorité aux phrases jamais vues : garantit que tout le livret passe */
    var unseen = list.filter(function (x) { return !st(x.id); }), seen = list.filter(function (x) { return st(x.id); });
    var n = scope === "lecon" ? list.length : 20;
    var items = scope === "lecon" ? list.slice() : shuffle(unseen).slice(0, n).concat(shuffle(seen)).slice(0, n);
    runSession({ title: "Texte à trous", items: items, mode: "cloze", kind: "quiz" });
  }
  function viewVF(scope, arg) {
    setTab("tests"); setTitle("Vrai ou faux", true);
    var list = filterBy(CLOZE, scope, arg).map(makeVF);
    runSession({ title: "Vrai ou faux", items: pick(list, scope === "lecon" ? Math.min(15, list.length) : 20), mode: "vf", kind: "quiz" });
  }
  function viewRevision() {
    setTab("tests"); setTitle("Révision intelligente", true);
    var due = shuffle(dueItems()).map(function (id) { return ITEMS[id]; });
    var items = due.slice(0, 20);
    if (items.length < 10) {
      /* compléter avec les points faibles puis du nouveau, en suivant le programme du jour */
      var l = lessonOfDay(), extra = QUIZ.filter(function (q) { return q.lesson === l.id && !st(q.id); }).concat(shuffle(QUIZ.filter(function (q) { return !st(q.id); })));
      extra.forEach(function (x) { if (items.length < 12 && items.indexOf(x) < 0) items.push(x); });
    }
    runSession({ title: "Révision", items: items, mode: "rev", kind: "rev" });
  }
  function viewErreurs() {
    setTab("tests"); setTitle("Mes erreurs", true);
    var ids = Object.keys(S.q).filter(function (id) { return ITEMS[id] && S.q[id].ko > 0 && S.q[id].b < 2; });
    runSession({ title: "Mes erreurs", items: shuffle(ids.map(function (id) { return ITEMS[id]; })).slice(0, 25), mode: "err", kind: "rev" });
  }
  function viewExamen() {
    setTab("tests"); setTitle("Examen blanc", true);
    $view.innerHTML = '<div class="card"><h2>🎓 Examen blanc</h2><p>40 questions à choix multiple tirées de tout le livret, 45 minutes, sans correction pendant l\'épreuve. Résultat et corrections à la fin.</p><p class="muted">Format d\'entraînement indicatif ; le seuil de réussite affiché est de 80 % (32/40). Vérifiez les modalités officielles de l\'examen civique (arrêté du 10 octobre 2025).</p><button class="btn block" id="go">Commencer</button></div>';
    document.getElementById("go").onclick = function () {
      var byPart = {}, items = [];
      QUIZ.forEach(function (q) { (byPart[q.part] = byPart[q.part] || []).push(q); });
      var quota = { 0: 1, 1: 10, 2: 7, 3: 8, 4: 7, 5: 6, 6: 1 };
      Object.keys(quota).forEach(function (k) { items = items.concat(pick(byPart[k] || [], quota[k])); });
      runSession({ title: "Examen blanc", items: shuffle(items), mode: "exam", exam: true, timed: 45, kind: "quiz" });
    };
  }
  function viewFlash(scope, arg) {
    setTab("tests"); setTitle("Cartes mémo", true);
    var items = pick(filterBy(QUIZ, scope, arg), 20), i = 0, known = 0;
    function show() {
      if (i >= items.length) { logDay("rev"); $view.innerHTML = '<div class="card" style="text-align:center"><div class="score-big">' + known + "/" + items.length + '</div><p>cartes sues</p><button class="btn" id="again">Encore</button> <a class="btn secondary" href="#tests">Tests</a></div>'; document.getElementById("again").onclick = function () { route(); }; return; }
      var it = items[i];
      $view.innerHTML = '<div class="qhead"><span>Touchez la carte pour la retourner</span><span>' + (i + 1) + "/" + items.length + '</span></div><div class="card flash" id="fc"><div class="front">' + esc(it.q) + '</div><div class="back" hidden>' + esc(it.good) + '<div class="muted" style="font-weight:400;margin-top:8px">' + esc(it.exp) + '</div></div></div><div class="row"><button class="btn red" style="flex:1" id="ko">À revoir</button><button class="btn green" style="flex:1" id="ok">Je savais</button></div><div style="margin-top:10px"><button class="btn secondary block" id="say">🔊 Écouter</button></div>';
      document.getElementById("fc").onclick = function () { this.querySelector(".back").hidden = false; };
      document.getElementById("say").onclick = function () { Voice.speak(it.q + " ... " + it.good); };
      document.getElementById("ok").onclick = function () { grade(it.id, true); known++; i++; show(); };
      document.getElementById("ko").onclick = function () { grade(it.id, false); i++; show(); };
    }
    show();
  }
  function viewCouverture() {
    setTab("tests"); setTitle("Tout le livret", true);
    var h = '<p class="muted">Chaque phrase du livret est transformée en texte à trous. Les phrases jamais vues passent en priorité : en enchaînant les séries, vous aurez travaillé <b>100 % du livret</b>.</p>';
    h += '<div class="card" style="text-align:center">' + ring(seenPct(CLOZE), "#000091", CLOZE.length + " phrases") + "</div>";
    PARTS.forEach(function (p) {
      var list = CLOZE.filter(function (c) { return c.part === p.n; });
      h += '<a class="card part-head" style="--pc:' + p.color + ';display:block;color:inherit;text-decoration:none" href="#trous/partie/' + p.n + '"><b>' + p.icon + " " + esc(p.title) + '</b><div class="muted">' + list.filter(function (c) { return st(c.id); }).length + "/" + list.length + " phrases travaillées · maîtrise " + mastery(list) + " %</div>" + progressBar(seenPct(list), p.color) + "</a>";
    });
    $view.innerHTML = h;
  }

  /* ---------- Oral ---------- */
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var m = [], i, j; for (i = 0; i <= a.length; i++) { m[i] = [i]; }
    for (j = 0; j <= b.length; j++) m[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  }
  var NUMWORDS = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, seize: 16, "dix-huit": 18, vingt: 20, trente: 30, cent: 100 };
  function normAnswer(s) {
    var n = norm(s).replace(/(\d)\s+(\d{3})\b/g, "$1$2");
    return n.split(" ").map(function (w) { return NUMWORDS[w] != null ? String(NUMWORDS[w]) : w; }).join(" ");
  }
  function matchAlt(ans, tokens, alt) {
    var a = norm(alt).replace(/(\d)\s+(\d{3})\b/g, "$1$2");
    if (!a) return false;
    if (/^\d+$/.test(a)) return tokens.indexOf(a) >= 0;
    if (a.indexOf(" ") >= 0 || a.indexOf("'") >= 0 || a.indexOf("-") >= 0) {
      if (ans.indexOf(a) >= 0) return true;
      var parts = a.split(/[ '\-]/).filter(function (w) { return w.length > 3; });
      return parts.length > 0 && parts.every(function (w) { return tokens.some(function (t) { return t === w || (w.length >= 5 && (t.indexOf(w.slice(0, w.length - 1)) === 0 || lev(t, w) <= 1)); }); });
    }
    var stem = a.length >= 6 ? a.slice(0, Math.max(4, a.length - 2)) : a;
    return tokens.some(function (t) { return t === a || (a.length >= 4 && t.indexOf(stem) === 0) || (a.length >= 5 && lev(t, a) <= 1); });
  }
  function analyzeOral(answer, item) {
    var ans = normAnswer(answer), tokens = ans.split(/[ ,'\-]+/).filter(Boolean);
    var lesson = lessonById(item.lesson), ctx = normAnswer(lessonText(lesson) + " " + item.a);
    var hit = [], miss = [];
    item.k.forEach(function (g) { (g.some(function (alt) { return matchAlt(ans, tokens, alt); }) ? hit : miss).push(g); });
    var coverage = item.k.length ? hit.length / item.k.length : 0;
    /* mots pertinents présents dans le cours */
    var rel = {}, words = tokens.filter(function (w) { return w.length >= 5 && STOP.indexOf(w) < 0; });
    words.forEach(function (w) { if (ctx.indexOf(w) >= 0) rel[w] = 1; });
    var relevant = Object.keys(rel).length;
    /* chiffres/dates absents du cours => possible erreur */
    var doubt = [];
    (ans.match(/\b\d{2,5}\b/g) || []).forEach(function (n) { if (ctx.indexOf(n) < 0 && doubt.indexOf(n) < 0) doubt.push(n); });
    var nWords = tokens.length;
    var score = 20 * (0.75 * coverage + 0.15 * Math.min(1, relevant / 8) + 0.10 * (nWords >= 15 ? 1 : nWords / 15)) - doubt.length * 1.5;
    score = Math.max(0, Math.min(20, Math.round(score * 2) / 2));
    var tips = [];
    if (nWords < 12) tips.push("Développez davantage : faites des phrases complètes (au moins 2 ou 3 idées).");
    if (miss.length) tips.push("Il manque des éléments essentiels : " + miss.slice(0, 4).map(function (g) { return "« " + g[0] + " »"; }).join(", ") + ".");
    if (doubt.length) tips.push("Attention : " + doubt.map(function (d) { return "« " + d + " »"; }).join(", ") + " n'apparaît pas dans le livret sur ce sujet. Vérifiez vos dates et chiffres.");
    if (coverage >= 0.8) tips.push("Très bonne maîtrise du sujet. Pensez à relier vos réponses aux valeurs de la République.");
    var verdict = score >= 16 ? "Excellent" : score >= 12 ? "Bien" : score >= 8 ? "Passable" : "Insuffisant";
    return { score: score, verdict: verdict, hit: hit, miss: miss, relevant: Object.keys(rel), doubt: doubt, tips: tips, coverage: Math.round(coverage * 100) };
  }
  function viewOralHub() {
    setTitle("Test oral", false); setTab("oral");
    var avg = S.oral.length ? Math.round(10 * S.oral.slice(-20).reduce(function (a, b) { return a + b.s; }, 0) / Math.min(20, S.oral.length)) / 10 : "–";
    var h = '<div class="card hero"><h2>🎙️ Entraînement à l\'entretien</h2><p class="muted">L\'application vous pose la question à voix haute. Répondez au micro (ou par écrit). Votre réponse est analysée par rapport au contenu du livret : notions clés citées, oublis, chiffres douteux, note sur 20.</p><div>Moyenne récente : <b>' + avg + "/20</b> · " + S.oral.length + " réponse(s)</div></div>";
    h += '<a class="btn block" href="#entretien" style="margin-bottom:12px">🏛️ Simulation d\'entretien (5 questions)</a>';
    h += '<a class="btn secondary block" href="#oral/all" style="margin-bottom:16px">🎲 Question au hasard</a>';
    if (!Voice.canListen()) h += '<div class="tip">La reconnaissance vocale n\'est pas disponible sur ce navigateur : vous pourrez répondre par écrit.</div>';
    PARTS.forEach(function (p) {
      var n = ORAL.filter(function (o) { return o.part === p.n; }).length; if (!n) return;
      h += '<a class="card part-head" style="--pc:' + p.color + ';display:block;color:inherit;text-decoration:none" href="#oral/partie/' + p.n + '"><b>' + p.icon + " " + esc(p.title) + '</b><div class="muted">' + n + " questions orales</div></a>";
    });
    $view.innerHTML = h;
  }
  function oralSession(items, title) {
    var i = 0, results = [];
    function show() {
      if (i >= items.length) return finish();
      var it = items[i], l = lessonById(it.lesson), text = "";
      $view.innerHTML = '<div class="qhead"><span>' + esc(title) + "</span><span>" + (i + 1) + "/" + items.length + "</span></div>" +
        '<div class="card"><div class="muted">' + l.icon + " " + esc(l.title) + '</div><div class="question">' + esc(it.q) + '</div><button class="btn secondary" id="say">🔊 Réécouter la question</button></div>' +
        '<div class="card" style="text-align:center"><button class="mic" id="mic" aria-label="Parler">🎤</button><div class="muted" id="micState" style="margin-top:8px">' + (Voice.canListen() ? "Touchez le micro et répondez" : "Écrivez votre réponse ci-dessous") + '</div>' +
        '<textarea id="ans" placeholder="Votre réponse (dictée ou écrite)…" style="margin-top:12px"></textarea>' +
        '<button class="btn block" id="check" style="margin-top:10px">Analyser ma réponse</button><button class="btn secondary block" id="skip" style="margin-top:8px">Je ne sais pas → voir la réponse</button></div><div id="res"></div>';
      var ta = document.getElementById("ans"), mic = document.getElementById("mic"), stEl = document.getElementById("micState"), live = false;
      document.getElementById("say").onclick = function () { Voice.speak(it.q); };
      setTimeout(function () { Voice.speak(it.q); }, 300);
      mic.onclick = function () {
        if (live) { Voice.stopListen(); return; }
        Voice.stop(); live = true; mic.classList.add("live"); stEl.textContent = "J'écoute… touchez pour arrêter";
        var base = ta.value ? ta.value + " " : "";
        Voice.listen(function (t) { ta.value = base + t.trim(); }, function () { live = false; mic.classList.remove("live"); stEl.textContent = "Touchez le micro pour compléter"; });
      };
      function analyze(txt) {
        Voice.stopListen();
        var r = analyzeOral(txt, it); results.push({ it: it, r: r });
        S.oral.push({ d: today(), id: it.id, s: r.score }); if (S.oral.length > 300) S.oral.shift();
        logDay("oral");
        var col = r.score >= 12 ? "var(--green)" : r.score >= 8 ? "var(--amber)" : "var(--red)";
        document.getElementById("res").innerHTML = '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="score-big" style="color:' + col + '">' + r.score + '<span style="font-size:20px">/20</span></div><b>' + r.verdict + '</b> · ' + r.coverage + ' % des notions clés</div>' + ring(r.coverage, r.score >= 12 ? "#0a8a6a" : r.score >= 8 ? "#b45309" : "#e1000f") + "</div>" +
          (r.hit.length ? '<h3 style="margin-top:12px">✅ Notions bien citées</h3><div class="chips">' + r.hit.map(function (g) { return '<span class="chip kw-ok">' + esc(g[0]) + "</span>"; }).join("") + "</div>" : "") +
          (r.miss.length ? '<h3 style="margin-top:12px">❌ Notions manquantes</h3><div class="chips">' + r.miss.map(function (g) { return '<span class="chip kw-ko">' + esc(g[0]) + "</span>"; }).join("") + "</div>" : "") +
          (r.relevant.length ? '<div class="muted" style="margin-top:10px">Vocabulaire du cours utilisé : ' + esc(r.relevant.slice(0, 12).join(", ")) + "</div>" : "") +
          '<h3 style="margin-top:12px">💬 Conseils</h3><ul>' + r.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
          '<h3>📗 Réponse modèle (d\'après le livret)</h3><p>' + highlight(it.a) + '</p><div class="row"><button class="btn secondary" id="hear">🔊 Écouter la réponse</button><a class="btn secondary" href="#lecon/' + it.lesson + '">Revoir la leçon</a></div>' +
          '<button class="btn block" id="next" style="margin-top:12px">' + (i + 1 < items.length ? "Question suivante →" : "Terminer") + "</button></div>";
        document.getElementById("hear").onclick = function () { Voice.speak(it.a); };
        document.getElementById("next").onclick = function () { Voice.stop(); i++; show(); };
        document.getElementById("res").scrollIntoView({ behavior: "smooth" });
      }
      document.getElementById("check").onclick = function () { if (!ta.value.trim()) { toast("Répondez d'abord (micro ou texte)."); return; } analyze(ta.value); };
      document.getElementById("skip").onclick = function () { analyze(""); };
    }
    function finish() {
      var avg = results.length ? Math.round(10 * results.reduce(function (a, b) { return a + b.r.score; }, 0) / results.length) / 10 : 0;
      $view.innerHTML = '<div class="card" style="text-align:center"><div class="muted">' + esc(title) + '</div><div class="score-big">' + avg + '/20</div><p>' + (avg >= 14 ? "Prêt(e) pour l'entretien ! 🎉" : avg >= 10 ? "Bonne base, continuez à vous entraîner." : "Relisez les leçons concernées puis réessayez.") + "</p></div>" +
        '<div class="card">' + results.map(function (x) { return '<div style="padding:8px 0;border-bottom:1px solid var(--line)"><b>' + x.r.score + "/20</b> – " + esc(x.it.q) + ' <a href="#lecon/' + x.it.lesson + '">leçon</a></div>'; }).join("") + '</div><div class="row"><button class="btn" id="again">Recommencer</button><a class="btn secondary" href="#oral">Oral</a></div>';
      document.getElementById("again").onclick = function () { route(); };
    }
    show();
  }
  function viewOral(scope, arg) {
    setTab("oral"); setTitle("Test oral", true);
    var list = filterBy(ORAL, scope, arg);
    oralSession(scope === "lecon" ? list : pick(list, scope === "partie" ? 5 : 1), scope === "lecon" ? lessonById(arg).title : scope === "partie" ? "Oral – Partie " + arg : "Question au hasard");
  }
  function viewEntretien() {
    setTab("oral"); setTitle("Simulation d'entretien", true);
    var items = [];
    [1, 2, 3, 4, 5].forEach(function (p) { items = items.concat(pick(ORAL.filter(function (o) { return o.part === p; }), 1)); });
    oralSession(shuffle(items), "Entretien");
  }

  /* ---------- Statistiques ---------- */
  function viewStats() {
    setTitle("Ma progression", false); setTab("stats");
    var h = '<div class="card"><h3>Maîtrise par partie</h3>';
    PARTS.forEach(function (p) {
      var list = QUIZ.filter(function (q) { return q.part === p.n; }).concat(CLOZE.filter(function (c) { return c.part === p.n; }));
      var m = mastery(list);
      h += '<div style="margin:10px 0 4px;font-size:14px;display:flex;justify-content:space-between"><span>' + p.icon + " " + esc(p.title) + "</span><b>" + m + " %</b></div>" + progressBar(m, p.color);
    });
    h += "</div>";
    var hs = S.hist.slice(-20);
    h += '<div class="card"><h3>Mes 20 derniers scores</h3>' + (hs.length ? lineChart(hs.map(function (x) { return Math.round(100 * x.s / x.t); })) : '<p class="muted">Faites un premier test pour voir votre courbe.</p>') + "</div>";
    var os = S.oral.slice(-20);
    h += '<div class="card"><h3>Oral : notes sur 20</h3>' + (os.length ? lineChart(os.map(function (x) { return x.s * 5; }), function (v) { return v / 5; }) : '<p class="muted">Pas encore de réponse orale.</p>') + "</div>";
    h += '<div class="card"><h3>Activité des 28 derniers jours</h3>' + heat() + '<div class="muted" style="margin-top:6px">Série actuelle : 🔥 ' + S.streak.count + " jour(s)</div></div>";
    var tot = QUIZ.length + CLOZE.length, seen = Object.keys(S.q).filter(function (k) { return ITEMS[k]; }).length;
    h += '<div class="card"><h3>Chiffres</h3><div class="chips"><div class="chip"><b>' + seen + "/" + tot + '</b>questions vues</div><div class="chip"><b>' + Object.keys(S.read).length + "/" + LESSONS.length + '</b>leçons lues</div><div class="chip"><b>' + dueItems().length + '</b>à réviser</div><div class="chip"><b>' + S.oral.length + "</b>réponses orales</div></div></div>";
    $view.innerHTML = h;
  }
  function lineChart(vals, fmt) {
    var w = 340, h = 140, n = vals.length, pts = vals.map(function (v, i) { return [20 + (n === 1 ? 150 : i * 300 / (n - 1)), 120 - v]; });
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + "," + p[1]; }).join(" ");
    var o = '<svg class="fig" viewBox="0 0 ' + w + " " + h + '">';
    [0, 50, 100].forEach(function (g) { o += '<line x1="20" x2="330" y1="' + (120 - g) + '" y2="' + (120 - g) + '" stroke="currentColor" stroke-opacity=".12"/><text x="16" y="' + (124 - g) + '" font-size="9" text-anchor="end" fill="currentColor" opacity=".6">' + (fmt ? fmt(g) : g + "%") + "</text>"; });
    o += '<path d="' + path + '" fill="none" stroke="#000091" stroke-width="3" stroke-linejoin="round"/>';
    pts.forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + (vals[i] >= 80 ? "#0a8a6a" : vals[i] >= 50 ? "#b45309" : "#e1000f") + '"/>'; });
    return o + "</svg>";
  }
  function heat() {
    var o = '<svg class="fig" viewBox="0 0 340 60">';
    for (var i = 27; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i); var k = today(d), a = S.days[k], n = a ? Object.keys(a).reduce(function (s, x) { return s + a[x]; }, 0) : 0;
      var x = 6 + (27 - i) * 12;
      o += '<rect x="' + x + '" y="10" width="10" height="40" rx="3" fill="' + (n ? "#0a8a6a" : "currentColor") + '" fill-opacity="' + (n ? Math.min(1, 0.3 + n * 0.15) : 0.1) + '"/>';
    }
    return o + "</svg>";
  }

  /* ---------- Réglages ---------- */
  function viewReglages() {
    setTitle("Réglages", true); setTab("");
    var s = S.settings;
    var h = '<div class="card"><h3>⏰ Rappels journaliers</h3><p class="muted">Chaque jour, une notification vous propose la leçon suivante du programme (partie par partie), avec son quiz et une question orale.</p>' +
      '<label class="switch"><span>Activer les rappels</span><input type="checkbox" id="remind" ' + (s.remind ? "checked" : "") + "></label>" +
      '<label>Heure du rappel<input type="time" id="time" value="' + pad(s.hour) + ":" + pad(s.min) + '"></label>' +
      '<button class="btn block" id="saveRem" style="margin-top:12px">Enregistrer et programmer</button>' +
      (IS_NATIVE ? "" : '<p class="muted" style="margin-top:8px">Dans le navigateur, les rappels ne fonctionnent que si l\'application est ouverte. Installez l\'APK Android pour des rappels fiables.</p>') + "</div>";
    h += '<div class="card"><h3>📅 Programme</h3><p class="muted">Jour ' + (dayDiff(s.start, today()) + 1) + " du programme · leçon du jour : " + esc(lessonOfDay().title) + '</p><button class="btn secondary block" id="restart">Recommencer le programme à la 1re leçon</button></div>';
    h += '<div class="card"><h3>🔊 Voix</h3><label>Vitesse de lecture<select id="rate"><option value="0.8">Lente</option><option value="1">Normale</option><option value="1.2">Rapide</option></select></label><button class="btn secondary block" id="test" style="margin-top:10px">Tester la voix</button></div>';
    h += '<div class="card"><h3>🎨 Thème</h3><div class="seg" id="theme"><button data-v="auto">Auto</button><button data-v="light">Clair</button><button data-v="dark">Sombre</button></div></div>';
    h += '<div class="card"><h3>💾 Données</h3><button class="btn red block" id="reset">Effacer ma progression</button></div>';
    h += '<p class="muted" style="text-align:center">Contenu : Livret du citoyen, édition mai 2026 – Ministère de l\'Intérieur (DGEF). Application d\'entraînement non officielle.</p>';
    $view.innerHTML = h;
    document.getElementById("rate").value = String(s.rate);
    [].forEach.call(document.querySelectorAll("#theme button"), function (b) { b.classList.toggle("on", b.dataset.v === s.theme); b.onclick = function () { s.theme = b.dataset.v; save(); applyTheme(); viewReglages(); }; });
    document.getElementById("rate").onchange = function () { s.rate = +this.value; save(); };
    document.getElementById("test").onclick = function () { Voice.speak("Liberté, égalité, fraternité. Bonne révision !"); };
    document.getElementById("restart").onclick = function () { s.start = today(); save(); scheduleReminders(); toast("Programme redémarré"); viewReglages(); };
    document.getElementById("saveRem").onclick = function () {
      var t = document.getElementById("time").value.split(":"); s.hour = +t[0]; s.min = +t[1]; s.remind = document.getElementById("remind").checked; save();
      if (IS_NATIVE) scheduleReminders().then(function (ok) { toast(ok ? "Rappels programmés à " + pad(s.hour) + ":" + pad(s.min) + " ✅" : s.remind ? "Impossible de programmer les rappels" : "Rappels désactivés"); });
      else if ("Notification" in window) Notification.requestPermission().then(function () { toast("Rappel enregistré"); });
      else toast("Enregistré");
    };
    document.getElementById("reset").onclick = function () { if (confirm("Effacer toute la progression ?")) { var keep = S.settings; S = JSON.parse(JSON.stringify(DEF)); S.settings = keep; save(); toast("Progression effacée"); } };
  }

  /* ============ Routeur ============ */
  function route() {
    Voice.stop(); Voice.stopListen();
    var h = (location.hash || "#home").slice(1).split("/");
    window.scrollTo(0, 0);
    switch (h[0]) {
      case "cours": return viewCours();
      case "partie": return viewPartie(h[1]);
      case "lecon": return viewLecon(h[1]);
      case "memo": return viewMemo();
      case "tests": return viewTests();
      case "quiz": return viewQuiz(h[1], h[2]);
      case "trous": return viewTrous(h[1], h[2]);
      case "vf": return viewVF(h[1], h[2]);
      case "flash": return viewFlash(h[1], h[2]);
      case "revision": return viewRevision();
      case "erreurs": return viewErreurs();
      case "examen": return viewExamen();
      case "couverture": return viewCouverture();
      case "oral": return h[1] ? viewOral(h[1], h[2]) : viewOralHub();
      case "entretien": return viewEntretien();
      case "stats": return viewStats();
      case "reglages": return viewReglages();
      default: return viewHome();
    }
  }
  window.addEventListener("hashchange", route);
  route();
  webReminderCheck();
  if (IS_NATIVE && S.settings.remind) scheduleReminders();
  if (!IS_NATIVE && "serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(function () {});
  window.__APP = { QUIZ: QUIZ, CLOZE: CLOZE, ORAL: ORAL, analyzeOral: analyzeOral };
})();
