// MBZUAI Screening Prep: a tiny no-build site that renders content/guide.json,
// the Markdown lessons under content/lessons/, and timed quizzes from content/questions.json.
(function () {
  "use strict";

  const main = document.getElementById("main");
  const HOME_HTML = main.innerHTML;
  const HOME_TITLE = document.title;
  const DONE_KEY = "mbzuai-prep:completed";
  const BEST_KEY = "mbzuai-prep:best";
  const TARGET = 75;
  const SIM = { count: 40, minutes: 60 };
  let guide = null, questions = null, timer = null;

  // ---------- storage ----------
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } };
  let completed = new Set(load(DONE_KEY, []));
  let best = load(BEST_KEY, {});

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const code = (s) => `<pre><code class="language-python">${esc(s)}</code></pre>`;
  const topics = () => [...new Set(questions.map((q) => q.topic))];

  // ---------- math (KaTeX) ----------
  // Write $...$ for inline math and $$...$$ for a display formula. Math is pulled out before Markdown
  // runs (so _ and \\ survive), then typeset with KaTeX. Code blocks and inline code are never touched.
  const MATH_RE = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  function tex(src, display) {
    if (!window.katex) return esc(display ? `$$${src}$$` : `$${src}$`);
    try { return katex.renderToString(src.trim(), { displayMode: display, throwOnError: false, strict: "ignore" }); }
    catch (e) { return esc(src); }
  }
  function protectMath(md) {
    const store = [];
    const parts = md.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
    const out = parts.map((part, i) => (i % 2 ? part : part.replace(MATH_RE, (m, d, t) => {
      store.push(d != null ? { src: d, display: true } : { src: t, display: false });
      return `@@MATH${store.length - 1}@@`;
    }))).join("");
    return { md: out, restore: (html) => html.replace(/@@MATH(\d+)@@/g, (m, i) => tex(store[i].src, store[i].display)) };
  }
  // For plain strings (quiz text): escape the text, typeset the math.
  const mathText = (s, after = (x) => x) => {
    let out = "", last = 0;
    String(s).replace(MATH_RE, (m, d, t, at) => { out += after(esc(s.slice(last, at))) + tex(d ?? t, d != null); last = at + m.length; return m; });
    return out + after(esc(String(s).slice(last)));
  };

  // ---------- matrices ----------
  // Math text writes matrices row by row, e.g. [[2, 1], [4, 3]] or an augmented [[1, 0, 2|3], [0, 1, −1|1]].
  // In math topics, draw each rectangular one as a bracketed grid. Code is never touched.
  const MATRIX_TOPICS = new Set(["Linear algebra", "Calculus & trig", "Probability"]);
  const MATRIX_RE = /\[\[[^\[\]]*\](?:,\s*\[[^\[\]]*\])+\]/g;
  function matrixHTML(src) {
    const rows = src.slice(1, -1).match(/\[[^\[\]]*\]/g).map((r) => {
      const [left, right] = r.slice(1, -1).split("|");
      const cells = left.split(",").map((c) => ({ v: c.trim() }));
      if (right != null) right.split(",").forEach((c, i) => cells.push({ v: c.trim(), aug: i === 0 }));
      return cells;
    });
    const cols = rows[0].length;
    if (rows.some((r) => r.length !== cols) || rows.some((r) => r.some((c) => c.v === ""))) return null;
    const cells = rows.flat().map((c) => `<span${c.aug ? ' class="aug"' : ""}>${c.v}</span>`).join("");
    return `<span class="matrix" role="img" aria-label="matrix ${src.replace(/"/g, "")}" style="grid-template-columns:repeat(${cols},auto)">${cells}</span>`;
  }
  // For strings that are already HTML-escaped (quiz text).
  const withMatrices = (html) => html.replace(MATRIX_RE, (m) => matrixHTML(m) ?? m);
  // For rendered lesson HTML: replace inside text nodes only, skipping code.
  function drawMatrices(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest("pre, code, .katex") || !/\[\[/.test(n.nodeValue) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const html = esc(n.nodeValue).replace(MATRIX_RE, (m) => matrixHTML(m) ?? m);
      if (html === esc(n.nodeValue)) return;
      const tmp = document.createElement("span");
      tmp.innerHTML = html;
      n.replaceWith(...tmp.childNodes);
    });
  }
  // Shuffle each question's options so the answer letter can't be memorised. "fixed" questions
  // (e.g. "Both of the above", or explanations that name a letter) keep their order.
  const prep = (q) => {
    if (q.fixed) return q;
    const order = shuffle([0, 1, 2, 3].slice(0, q.options.length));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  };
  const LETTERS = "ABCD";
  function setTitle(t) { document.title = t ? `${t} | MBZUAI Screening Prep` : HOME_TITLE; }
  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  function showError(msg) { main.innerHTML = `<div class="error"><strong>Something went wrong.</strong> ${esc(msg)}</div>`; }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function highlight(root) { root.querySelectorAll("pre code").forEach((el) => { if (window.hljs) hljs.highlightElement(el); }); }

  // ---------- home ----------
  function viewHome() {
    setTitle(""); setNav("home");
    main.innerHTML = HOME_HTML;
    main.querySelectorAll("[data-count]").forEach((el) => { el.textContent = questions.length; });
    const list = main.querySelector("#lessonList");
    if (list) {
      list.innerHTML = guide.lessons.map((l, i) => `<li><a class="lesson-row" href="#/lessons/${l.id}">
        <span class="dot${completed.has(l.id) ? " done" : ""}"></span>
        <span><span class="title">${String(i + 1).padStart(2, "0")} · ${esc(l.title)}</span><span class="desc">${esc(l.description)}</span></span>
        ${l.weight ? `<span class="tag">${esc(l.weight)}</span>` : "<span></span>"}</a></li>`).join("");
    }
  }

  // ---------- lesson ----------
  async function viewLesson(id) {
    const lessons = guide.lessons;
    const idx = lessons.findIndex((l) => l.id === id);
    if (idx === -1) return showError("That lesson doesn't exist.");
    const lesson = lessons[idx];
    setTitle(lesson.title); setNav("home");
    main.innerHTML = `<p class="loading">Loading lesson…</p>`;
    let md;
    try {
      const res = await fetch(`content/${lesson.file}`);
      if (!res.ok) throw new Error(res.status);
      md = await res.text();
    } catch (e) {
      return showError(`Couldn't load ${lesson.file}. If you opened index.html directly from your disk, run a local server instead (see the README).`);
    }
    const math = protectMath(md);
    const html = math.restore(DOMPurify.sanitize(marked.parse(math.md), { ADD_ATTR: ["target"] }));
    const prev = lessons[idx - 1], next = lessons[idx + 1];
    const isDone = completed.has(id);
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>${esc(lesson.title)}</span></nav>
      <div class="lesson-layout">
        <article>
          <header class="lesson-head">
            <div class="eyebrow">Lesson ${String(idx + 1).padStart(2, "0")}${lesson.weight ? ` · ${esc(lesson.weight)} of the exam (estimate)` : ""}</div>
            <h1>${esc(lesson.title)}</h1>
          </header>
          <div class="prose" id="lessonBody">${html}</div>
          <div class="lesson-foot">
            <button class="btn${isDone ? " done" : ""}" id="completeBtn" type="button" aria-pressed="${isDone}">${isDone ? "Completed ✓" : "Mark as complete"}</button>
            <div class="pager">
              ${prev ? `<a class="btn secondary" href="#/lessons/${prev.id}">← ${esc(prev.title)}</a>` : ""}
              ${next ? `<a class="btn secondary" href="#/lessons/${next.id}">${esc(next.title)} →</a>` : `<a class="btn secondary" href="#/quiz">Take a mock exam →</a>`}
            </div>
          </div>
        </article>
        <aside class="toc" id="toc" aria-label="On this page"></aside>
      </div>`;
    const body = document.getElementById("lessonBody");
    body.querySelectorAll("a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    highlight(body);
    if (MATRIX_TOPICS.has(lesson.topic)) drawMatrices(body);
    const heads = [...body.querySelectorAll("h3")];
    heads.forEach((h) => { h.id = slug(h.textContent); });
    body.querySelectorAll("h4").forEach((h, i) => { h.id = `${slug(h.textContent)}-${i}`; });
    body.querySelectorAll("a[href^='#']:not([href^='#/'])").forEach((a) => {
      a.setAttribute("href", `#/lessons/${id}/${a.getAttribute("href").slice(1)}`);
    });
    if (heads.length > 1) {
      document.getElementById("toc").innerHTML = `<div class="eyebrow">On this page</div><ol>${heads.map((h) => `<li><a href="#/lessons/${id}/${h.id}">${esc(h.textContent)}</a></li>`).join("")}</ol>`;
    }
    document.getElementById("completeBtn").addEventListener("click", (e) => {
      if (completed.has(id)) completed.delete(id); else completed.add(id);
      save(DONE_KEY, [...completed]);
      const done = completed.has(id);
      e.currentTarget.classList.toggle("done", done);
      e.currentTarget.setAttribute("aria-pressed", done);
      e.currentTarget.textContent = done ? "Completed ✓" : "Mark as complete";
    });
  }

  // ---------- quiz menu ----------
  function bestLabel(k) { return best[k] != null ? ` · best ${best[k]}%` : ""; }
  function viewQuizStart() {
    setTitle("Mock exams"); setNav("quiz");
    const simN = Math.min(SIM.count, questions.length);
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>Mock exams</span></nav>
      <header class="path-head">
        <div class="eyebrow">Practice · ${questions.length} questions in the bank</div>
        <h1>Mock exams</h1>
        <p class="lead">Four options, no negative marking, a timer, and a numbered navigator with flagging, like the real exam. Target: <mark>${TARGET}% or more</mark>.</p>
      </header>
      <section class="course-section">
        <h2>Exam modes</h2>
        <ol class="lesson-list">
          <li><a class="lesson-row" href="#/quiz/sim">
            <span class="dot${(best.sim ?? 0) >= TARGET ? " done" : ""}"></span>
            <span><span class="title">Real exam simulation</span><span class="desc">${simN} random questions · ${SIM.minutes} min${bestLabel("sim")}</span></span>
            <span class="tag project">Recommended</span></a></li>
          <li><a class="lesson-row" href="#/quiz/all">
            <span class="dot${(best.all ?? 0) >= TARGET ? " done" : ""}"></span>
            <span><span class="title">Full question bank</span><span class="desc">All ${questions.length} questions · ${questions.length} min${bestLabel("all")}</span></span>
            <span class="tag">Start</span></a></li>
        </ol>
      </section>
      <section class="course-section">
        <h2>Practise one topic</h2>
        <p>Timed at 1 minute per question. Your best scores are saved in this browser.</p>
        <ol class="lesson-list">
          ${topics().map((t) => {
            const n = questions.filter((q) => q.topic === t).length;
            return `<li><a class="lesson-row" href="#/quiz/${encodeURIComponent(t)}">
              <span class="dot${(best[t] ?? 0) >= TARGET ? " done" : ""}"></span>
              <span><span class="title">${esc(t)}</span><span class="desc">${n} questions · ${n} min${bestLabel(t)}</span></span>
              <span class="tag">Start</span></a></li>`;
          }).join("")}
        </ol>
      </section>`;
  }

  // ---------- quiz ----------
  function viewQuiz(mode) {
    let set, name, seconds;
    if (mode === "sim") { set = shuffle(questions).slice(0, SIM.count); name = "Real exam simulation"; seconds = SIM.minutes * 60; }
    else if (mode === "all") { set = shuffle(questions); name = "Full question bank"; seconds = set.length * 60; }
    else { set = shuffle(questions.filter((q) => q.topic === mode)); name = mode; seconds = set.length * 60; }
    if (!set.length) return showError("That quiz doesn't exist.");
    set = set.map(prep);
    setTitle(name); setNav("quiz");

    const n = set.length;
    const answers = new Array(n).fill(null);
    const flags = new Set();
    let cur = 0, done = false, left = seconds;

    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/quiz">Mock exams</a><span>/</span><span>${esc(name)}</span></nav>
      <div class="quiz-bar">
        <strong>${esc(name)}</strong>
        <span id="progress"></span>
        <span class="timer" id="timer" role="timer"></span>
      </div>
      <div id="result"></div>
      <nav class="qnav" id="qnav" aria-label="Questions"></nav>
      <p class="qnav-legend"><span class="sw answered"></span>Answered <span class="sw flagged"></span>Flagged <span class="sw"></span>Not answered</p>
      <div id="card"></div>
      <div class="quiz-controls">
        <button class="btn secondary" type="button" id="prevBtn">← Previous</button>
        <button class="btn secondary" type="button" id="flagBtn" aria-pressed="false">⚑ Flag</button>
        <button class="btn secondary" type="button" id="nextBtn">Next →</button>
        <button class="btn" type="button" id="submitBtn">Submit</button>
      </div>
      <p class="hint">Keys: A–D or 1–4 to answer · F to flag · ← → to move</p>`;

    const $ = (id) => document.getElementById(id);
    const navEl = $("qnav"), cardEl = $("card");

    function renderNav() {
      navEl.innerHTML = set.map((q, i) => {
        const cls = ["qbtn"];
        if (i === cur) cls.push("current");
        if (done) cls.push(answers[i] === q.answer ? "right" : "wrong");
        else {
          if (answers[i] != null) cls.push("answered");
          if (flags.has(i)) cls.push("flagged");
        }
        const label = `Question ${i + 1}${answers[i] != null ? ", answered" : ""}${flags.has(i) ? ", flagged" : ""}`;
        return `<button type="button" class="${cls.join(" ")}" data-go="${i}" aria-label="${label}"${i === cur ? ' aria-current="step"' : ""}>${i + 1}</button>`;
      }).join("");
      const answered = answers.filter((a) => a != null).length;
      $("progress").textContent = done ? "Review mode" : `${answered}/${n} answered · ${flags.size} flagged`;
    }

    function renderCard() {
      const q = set[cur];
      const fmt = (t) => mathText(t, MATRIX_TOPICS.has(q.topic) ? withMatrices : undefined);
      const picked = answers[cur];
      let feedback = "";
      if (done) {
        const ok = picked === q.answer;
        feedback = `<div class="feedback ${ok ? "ok" : "bad"}"><strong>${ok ? "Correct." : picked != null ? `Wrong. The answer is ${LETTERS[q.answer]}.` : `Not answered. The answer is ${LETTERS[q.answer]}.`}</strong> ${fmt(q.explain)}</div>`;
      }
      cardEl.innerHTML = `
        <fieldset class="question${done ? (picked === q.answer ? " right" : " wrong") : ""}">
          <legend><span class="qnum">Question ${cur + 1} of ${n}</span>${q.sample ? ' <span class="tag">Official sample</span>' : ""} <span class="tag">${esc(q.topic)}</span>${flags.has(cur) && !done ? ' <span class="tag flag-tag">⚑ Flagged</span>' : ""}</legend>
          <p class="qtext">${fmt(q.q)}</p>
          ${q.code ? code(q.code) : ""}
          <div class="options">
            ${q.options.map((o, j) => {
              const cls = ["option"];
              if (done && j === q.answer) cls.push("correct");
              if (done && j === picked && j !== q.answer) cls.push("chosen-wrong");
              return `<label class="${cls.join(" ")}"><input type="radio" name="opt" value="${j}"${picked === j ? " checked" : ""}${done ? " disabled" : ""}><span class="letter">${LETTERS[j]}</span>${q.code_options ? code(o) : `<span>${fmt(o)}</span>`}</label>`;
            }).join("")}
          </div>
          ${feedback}
        </fieldset>`;
      highlight(cardEl);
      cardEl.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => { answers[cur] = Number(inp.value); renderNav(); }));
      $("prevBtn").disabled = cur === 0;
      $("nextBtn").disabled = cur === n - 1;
      $("flagBtn").hidden = done;
      $("submitBtn").hidden = done;
      $("flagBtn").setAttribute("aria-pressed", flags.has(cur));
      $("flagBtn").textContent = flags.has(cur) ? "⚑ Unflag" : "⚑ Flag";
      renderNav();
    }

    function go(i) { cur = Math.max(0, Math.min(n - 1, i)); renderCard(); }
    function toggleFlag() { if (done) return; if (flags.has(cur)) flags.delete(cur); else flags.add(cur); renderCard(); }

    navEl.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) go(Number(b.dataset.go)); });
    $("prevBtn").addEventListener("click", () => go(cur - 1));
    $("nextBtn").addEventListener("click", () => go(cur + 1));
    $("flagBtn").addEventListener("click", toggleFlag);
    $("submitBtn").addEventListener("click", () => {
      const blank = answers.filter((a) => a == null).length;
      const msg = [blank && `${blank} unanswered`, flags.size && `${flags.size} flagged`].filter(Boolean).join(" and ");
      if (!msg || confirm(`You have ${msg} question(s). There is no negative marking, so guess before submitting.\n\nSubmit anyway?`)) grade(false);
    });
    const onKey = (e) => {
      if (!document.body.contains(cardEl)) return document.removeEventListener("keydown", onKey);
      if (e.target.closest("input, textarea") && e.target.type !== "radio") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
      if (idx >= 0 && !done && idx < set[cur].options.length) { answers[cur] = idx; renderCard(); }
      else if (k === "f") toggleFlag();
      else if (e.key === "ArrowRight") go(cur + 1);
      else if (e.key === "ArrowLeft") go(cur - 1);
      else return;
      e.preventDefault();
    };
    document.addEventListener("keydown", onKey);

    const tick = () => {
      $("timer").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      $("timer").classList.toggle("low", left <= 300);
      if (left-- <= 0) grade(true);
    };

    function grade(timeUp) {
      stopTimer();
      done = true;
      const right = set.filter((q, i) => answers[i] === q.answer).length;
      const pct = Math.round((right / n) * 100);
      if (best[mode] == null || pct > best[mode]) { best[mode] = pct; save(BEST_KEY, best); }
      const byTopic = {};
      set.forEach((q, i) => { const t = (byTopic[q.topic] ||= { r: 0, n: 0 }); t.n++; if (answers[i] === q.answer) t.r++; });
      const pass = pct >= TARGET;
      $("result").innerHTML = `
        <div class="score ${pass ? "pass" : "fail"}">
          <div class="eyebrow">${timeUp ? "Time's up" : "Result"}</div>
          <h2>${right}/${n} · ${pct}%</h2>
          <p>${pass ? `At or above the ${TARGET}% target.` : `Below the ${TARGET}% target.`} Click any number below to review it. Green is right and red is wrong.</p>
          <ul class="topic-scores">${Object.entries(byTopic).map(([t, s]) => `<li><span>${esc(t)}</span><strong>${s.r}/${s.n}</strong></li>`).join("")}</ul>
          <div class="actions"><a class="btn" href="#/quiz/${encodeURIComponent(mode)}" id="retry">Try again</a><a class="btn secondary" href="#/quiz">All modes</a></div>
        </div>`;
      $("retry").addEventListener("click", (e) => { e.preventDefault(); viewQuiz(mode); window.scrollTo(0, 0); });
      cur = answers.findIndex((a, i) => a !== set[i].answer);
      if (cur < 0) cur = 0;
      renderCard();
      window.scrollTo(0, 0);
    }

    renderCard();
    stopTimer(); tick(); timer = setInterval(tick, 1000);
  }

  // ---------- router ----------
  // Routes: #/  ·  #/lessons/:id[/:anchor]  ·  #/quiz  ·  #/quiz/sim|all|:topic
  async function route() {
    stopTimer();
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    if (parts[0] === "lessons" && parts[1]) {
      if (main.dataset.lesson !== parts[1]) { await viewLesson(parts[1]); main.dataset.lesson = parts[1]; }
      if (parts[2]) { document.getElementById(parts[2])?.scrollIntoView(); return; }
    } else if (parts[0] === "quiz" && parts[1]) viewQuiz(parts[1]);
    else if (parts[0] === "quiz") viewQuizStart();
    else viewHome();
    if (parts[0] !== "lessons") delete main.dataset.lesson;
    window.scrollTo(0, 0);
  }

  marked.use({ gfm: true });
  Promise.all([fetch("content/guide.json"), fetch("content/questions.json")])
    .then(async ([g, q]) => { if (!g.ok || !q.ok) throw new Error(); guide = await g.json(); questions = await q.json(); })
    .then(() => { window.addEventListener("hashchange", route); route(); })
    .catch(() => showError("Couldn't load the content files. If you opened index.html directly from your disk, run a local server instead (see the README)."));
})();
