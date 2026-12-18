// MBZUAI Screening Prep: a tiny no-build site that renders content/guide.json,
// the Markdown lessons under content/lessons/, and a timed quiz from content/questions.json.
(function () {
  "use strict";

  const main = document.getElementById("main");
  const HOME_HTML = main.innerHTML;
  const HOME_TITLE = document.title;
  const DONE_KEY = "mbzuai-prep:completed";
  const BEST_KEY = "mbzuai-prep:best";
  const TARGET = 75;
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
  function setTitle(t) { document.title = t ? `${t} | MBZUAI Screening Prep` : HOME_TITLE; }
  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  function showError(msg) { main.innerHTML = `<div class="error"><strong>Something went wrong.</strong> ${esc(msg)}</div>`; }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  // ---------- home ----------
  function viewHome() {
    setTitle(""); setNav("home");
    main.innerHTML = HOME_HTML;
    main.querySelectorAll("[data-lesson]").forEach((row) => {
      if (completed.has(row.dataset.lesson)) row.querySelector(".dot").classList.add("done");
    });
    const b = main.querySelector("#bestScore");
    if (b && best.all != null) b.textContent = `${best.all}%`;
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
    const html = DOMPurify.sanitize(marked.parse(md), { ADD_ATTR: ["target"] });
    const prev = lessons[idx - 1], next = lessons[idx + 1];
    const isDone = completed.has(id);
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>${esc(lesson.title)}</span></nav>
      <div class="lesson-layout">
        <article>
          <header class="lesson-head">
            <div class="eyebrow">Lesson ${String(idx + 1).padStart(2, "0")}</div>
            <h1>${esc(lesson.title)}</h1>
          </header>
          <div class="prose" id="lessonBody">${html}</div>
          <div class="lesson-foot">
            <button class="btn${isDone ? " done" : ""}" id="completeBtn" type="button" aria-pressed="${isDone}">${isDone ? "Completed ✓" : "Mark as complete"}</button>
            <div class="pager">
              ${prev ? `<a class="btn secondary" href="#/lessons/${prev.id}">← ${esc(prev.title)}</a>` : ""}
              ${next ? `<a class="btn secondary" href="#/lessons/${next.id}">${esc(next.title)} →</a>` : `<a class="btn secondary" href="#/quiz">Take the mock exam →</a>`}
            </div>
          </div>
        </article>
        <aside class="toc" id="toc" aria-label="On this page"></aside>
      </div>`;
    const body = document.getElementById("lessonBody");
    body.querySelectorAll("a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    body.querySelectorAll("pre code").forEach((el) => { if (window.hljs) hljs.highlightElement(el); });
    const heads = [...body.querySelectorAll("h3")];
    heads.forEach((h) => { h.id = slug(h.textContent); });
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

  // ---------- quiz ----------
  function viewQuizStart() {
    setTitle("Mock exam"); setNav("quiz");
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>Mock exam</span></nav>
      <header class="path-head">
        <div class="eyebrow">Practice · ${questions.length} questions</div>
        <h1>Mock exam</h1>
        <p class="lead">Every question in random order, with 1 minute per question and the same rules as the real exam: four options, no negative marking. Target: <mark>${TARGET}% or more</mark>.</p>
        <div class="actions"><a class="btn" href="#/quiz/all">Start the full mock (${questions.length} min)</a></div>
      </header>
      <section class="course-section">
        <h2>Practise one topic</h2>
        <p>Shorter timed sets, one per lesson. Your best score is saved in this browser.</p>
        <ol class="lesson-list">
          ${topics().map((t) => {
            const n = questions.filter((q) => q.topic === t).length;
            return `<li><a class="lesson-row" href="#/quiz/${encodeURIComponent(t)}">
              <span class="dot${(best[t] ?? 0) >= TARGET ? " done" : ""}"></span>
              <span><span class="title">${esc(t)}</span><span class="desc">${n} questions · ${n} min${best[t] != null ? ` · best ${best[t]}%` : ""}</span></span>
              <span class="tag">Start</span></a></li>`;
          }).join("")}
        </ol>
      </section>`;
  }

  function viewQuiz(topic) {
    const all = topic === "all";
    const set = shuffle(all ? questions : questions.filter((q) => q.topic === topic));
    if (!set.length) return showError("That quiz doesn't exist.");
    const name = all ? "Full mock exam" : topic;
    setTitle(name); setNav("quiz");
    let left = set.length * 60;
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/quiz">Mock exam</a><span>/</span><span>${esc(name)}</span></nav>
      <div class="quiz-bar"><strong>${esc(name)}</strong><span id="answered">0/${set.length} answered</span><span class="timer" id="timer"></span></div>
      <form id="quiz" class="quiz">
        ${set.map((q, i) => `
          <fieldset class="question" data-i="${i}">
            <legend><span class="qnum">Q${i + 1}</span>${q.sample ? ' <span class="tag">Official sample</span>' : ""} <span class="tag">${esc(q.topic)}</span></legend>
            <p class="qtext">${esc(q.q)}</p>
            ${q.code ? code(q.code) : ""}
            <div class="options">
              ${q.options.map((o, j) => `<label class="option"><input type="radio" name="q${i}" value="${j}"><span class="letter">${"ABCD"[j]}</span>${q.code_options ? code(o) : `<span>${esc(o)}</span>`}</label>`).join("")}
            </div>
            <div class="feedback" hidden></div>
          </fieldset>`).join("")}
        <div class="lesson-foot"><button class="btn" type="submit">Submit answers</button><a class="btn secondary" href="#/quiz">Quit</a></div>
      </form>`;
    main.querySelectorAll("pre code").forEach((el) => { if (window.hljs) hljs.highlightElement(el); });
    const form = document.getElementById("quiz");
    const tEl = document.getElementById("timer");
    const tick = () => {
      tEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      tEl.classList.toggle("low", left <= 60);
      if (left-- <= 0) grade(true);
    };
    form.addEventListener("change", () => {
      document.getElementById("answered").textContent = `${form.querySelectorAll("input:checked").length}/${set.length} answered`;
    });
    form.addEventListener("submit", (e) => { e.preventDefault(); grade(false); });
    stopTimer(); tick(); timer = setInterval(tick, 1000);

    function grade(timeUp) {
      stopTimer();
      let right = 0;
      set.forEach((q, i) => {
        const fs = form.querySelector(`[data-i="${i}"]`);
        const picked = form.querySelector(`input[name="q${i}"]:checked`);
        const ok = picked && Number(picked.value) === q.answer;
        if (ok) right++;
        fs.classList.add(ok ? "right" : "wrong");
        fs.querySelectorAll("input").forEach((inp) => { inp.disabled = true; });
        fs.querySelectorAll(".option")[q.answer].classList.add("correct");
        const fb = fs.querySelector(".feedback");
        fb.hidden = false;
        fb.innerHTML = `<strong>${ok ? "Correct." : picked ? `Wrong. The answer is ${"ABCD"[q.answer]}.` : `Not answered. The answer is ${"ABCD"[q.answer]}.`}</strong> ${esc(q.explain)}`;
      });
      const pct = Math.round((right / set.length) * 100);
      const key = all ? "all" : topic;
      if (best[key] == null || pct > best[key]) { best[key] = pct; save(BEST_KEY, best); }
      const pass = pct >= TARGET;
      form.querySelector(".lesson-foot").innerHTML = `<a class="btn" href="#/quiz/${encodeURIComponent(key)}">Try again</a><a class="btn secondary" href="#/quiz">All quizzes</a>`;
      const box = document.createElement("div");
      box.className = `score ${pass ? "pass" : "fail"}`;
      box.innerHTML = `<div class="eyebrow">${timeUp ? "Time's up" : "Result"}</div><h2>${right}/${set.length} · ${pct}%</h2><p>${pass ? `At or above the ${TARGET}% target. Review the misses below, then move on.` : `Below the ${TARGET}% target. Read the explanations below, revisit the lesson, and try again.`}</p>`;
      form.before(box);
      window.scrollTo(0, 0);
    }
  }

  // ---------- router ----------
  // Routes: #/  ·  #/lessons/:id[/:anchor]  ·  #/quiz  ·  #/quiz/:topic|all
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
