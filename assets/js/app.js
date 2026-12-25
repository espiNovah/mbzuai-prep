// MBZUAI Screening Prep: a tiny no-build site that renders content/guide.json,
// the Markdown lessons under content/lessons/, and timed quizzes from content/questions.json.
(function () {
  "use strict";

  const main = document.getElementById("main");
  const HOME_HTML = main.innerHTML;
  const HOME_TITLE = document.title;
  const DONE_KEY = "mbzuai-prep:completed";
  const BEST_KEY = "mbzuai-prep:best";
  const MISTAKES_KEY = "mbzuai-prep:mistakes";   // { id: { box, due } }: spaced review of missed questions
  const HISTORY_KEY = "mbzuai-prep:history";     // { topic: [1, 0, …] }: last results per topic
  const SESSION_KEY = "mbzuai-prep:session";     // the mock in progress, so a reload can resume it
  const TARGET = 75;
  const SIM = { count: 40, minutes: 60 };
  const REVIEW_DAYS = [1, 3, 7, 14];             // a missed question comes back after 1, 3, 7, then 14 days
  const HISTORY_LEN = 10;
  const DAY = 864e5;
  let guide = null, questions = null, byId = null, timer = null;

  // ---------- storage ----------
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } };
  let completed = new Set(load(DONE_KEY, []));
  let best = load(BEST_KEY, {});
  let mistakes = load(MISTAKES_KEY, {});
  let history = load(HISTORY_KEY, {});

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const code = (s) => `<pre><code class="language-python">${esc(s)}</code></pre>`;
  const topics = () => {
    const inBank = new Set(questions.map((q) => q.topic));
    const ordered = guide.lessons.map((l) => l.topic).filter((t) => t && inBank.has(t));
    return [...new Set([...ordered, ...inBank])];
  };
  const lessonForTopic = (t) => guide.lessons.find((l) => l.topic === t);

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

  // Multi-line quiz text (e.g. a stem with a table) goes through the same Markdown + KaTeX pipeline as lessons.
  const mdBlock = (s) => { const m = protectMath(s); return m.restore(DOMPurify.sanitize(marked.parse(m.md))); };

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
  const prep = (q, order) => {
    const idx = [...q.options.keys()];
    order = order || (q.fixed ? idx : shuffle(idx));
    return {
      ...q, order,
      options: order.map((i) => q.options[i]),
      why_wrong: q.why_wrong ? order.map((i) => q.why_wrong[i]) : null,
      answer: order.indexOf(q.answer),
    };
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
    if (lesson.topic) { addPractiseLinks(body, id, lesson.topic); buildExamples(body); }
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

  // At the end of each topic section: a link to the questions that test it (or to the topic quiz).
  function addPractiseLinks(body, lessonId, topic) {
    body.querySelectorAll("h3").forEach((h) => {
      // only teaching sections, i.e. those with H4 parts before the next H3
      let el = h.nextElementSibling, hasParts = false;
      while (el && el.tagName !== "H3") { if (el.tagName === "H4") hasParts = true; el = el.nextElementSibling; }
      if (!hasParts) return;
      const key = `${lessonId}/${h.id}`;
      const n = questions.filter((q) => q.lesson === key).length;
      const p = document.createElement("p");
      p.className = "practise";
      p.innerHTML = n
        ? `<a class="btn secondary" href="#/quiz/${encodeURIComponent(`section:${key}`)}">Practise this · ${n} question${n > 1 ? "s" : ""} →</a>`
        : `<a class="btn secondary" href="#/quiz/${encodeURIComponent(topic)}">Practise ${esc(topic)} →</a>`;
      if (el) el.before(p); else body.appendChild(p);
    });
  }

  // Worked examples become cards. Steps sit on a numbered track. Step 1 is shown; the next step
  // shows only its name ("Step 2 · Condition on B") so you work it out yourself, then "Check my
  // step" reveals the working. Markdown stays plain (**Example N. …**, **Step N — …**), so the
  // lesson still reads in full without JavaScript.
  function buildExamples(body) {
    const lead = (el) => (el.tagName === "P" ? el.querySelector(":scope > strong:first-child") : null);
    const isStep = (el) => /^Step \d+/.test(lead(el)?.textContent || "");
    const isExample = (el) => /^Example \d+/.test(lead(el)?.textContent || "");
    body.querySelectorAll("h4").forEach((h4) => {
      if (!/^Worked example/i.test(h4.textContent)) return;
      // collect the nodes up to the next heading, split into examples
      const groups = [];
      let g = null;
      for (let el = h4.nextElementSibling; el && !/^H[1-4]$/.test(el.tagName) && !el.matches(".practise"); el = el.nextElementSibling) {
        if (isExample(el) || !g) { g = { title: isExample(el) ? el : null, setup: [], steps: [] }; groups.push(g); if (g.title) continue; }
        if (isStep(el)) g.steps.push({ head: el, rest: [] });
        else if (g.steps.length) g.steps[g.steps.length - 1].rest.push(el);
        else g.setup.push(el);
      }
      groups.forEach((grp, gi) => {
        if (!grp.title && !grp.steps.length) return;
        const card = document.createElement("section");
        card.className = "example";
        const anchor = grp.title || grp.setup[0] || grp.steps[0].head;
        anchor.before(card);

        // header: "Example 1" label + the problem as a title
        const header = document.createElement("header");
        header.className = "example-head";
        const m = (lead(grp.title)?.textContent || "").match(/^Example (\d+)\.?\s*(.*)$/s);
        header.innerHTML = `<span class="example-label">Example ${m ? m[1] : gi + 1}</span>`;
        if (grp.title) {
          const t = document.createElement("div");
          t.className = "example-title";
          const strong = lead(grp.title);
          strong.innerHTML = strong.innerHTML.replace(/^\s*Example \d+\.?\s*/, "");
          while (grp.title.firstChild) t.appendChild(grp.title.firstChild);
          grp.title.remove();
          header.appendChild(t);
        }
        card.appendChild(header);
        if (grp.setup.length) {
          const setup = document.createElement("div");
          setup.className = "example-setup";
          grp.setup.forEach((el) => setup.appendChild(el));
          card.appendChild(setup);
        }

        // steps on a numbered track
        const track = document.createElement("ol");
        track.className = "step-track";
        const items = grp.steps.map((s, i) => {
          const li = document.createElement("li");
          li.className = "step";
          const strong = lead(s.head);
          const name = strong.textContent.replace(/^Step \d+\s*[—–-]\s*/, "").replace(/\.\s*$/, "");
          strong.remove();
          const isFinal = i === grp.steps.length - 1;
          li.innerHTML = `<span class="step-num" aria-hidden="true">${i + 1}</span><div class="step-main"><div class="step-name"><span class="visually-hidden">Step ${i + 1}: </span>${esc(name)}</div><div class="step-body"></div></div>`;
          const bodyEl = li.querySelector(".step-body");
          if (s.head.textContent.trim() || s.head.querySelector(".katex, img")) bodyEl.appendChild(s.head); else s.head.remove();
          s.rest.forEach((el) => bodyEl.appendChild(el));
          if (isFinal) li.classList.add("final");
          track.appendChild(li);
          return li;
        });
        if (items.length) card.appendChild(track);

        if (items.length < 2) return;
        // progressive reveal
        let shown = 1;
        const foot = document.createElement("footer");
        foot.className = "example-foot";
        foot.innerHTML = `<span class="pips" aria-hidden="true">${items.map(() => "<i></i>").join("")}</span><span class="pips-label"></span><button type="button" class="reveal-all">Show full solution</button>`;
        card.appendChild(foot);
        const render = () => {
          items.forEach((li, i) => {
            li.hidden = i > shown;                       // later steps stay out of sight
            li.classList.toggle("locked", i === shown);  // the next step: name only
            const btn = li.querySelector(".check-step");
            if (i === shown && !btn) {
              const b = document.createElement("button");
              b.type = "button";
              b.className = "check-step";
              b.innerHTML = `Work this step out, then <strong>check my step</strong> ↓`;
              b.addEventListener("click", () => { shown++; render(); li.querySelector(".step-body").focus?.(); });
              li.querySelector(".step-main").appendChild(b);
            } else if (i !== shown && btn) btn.remove();
          });
          foot.querySelectorAll(".pips i").forEach((p, i) => p.classList.toggle("on", i < shown));
          const all = shown >= items.length;
          foot.querySelector(".pips-label").textContent = all ? "Solved" : `${shown} of ${items.length} steps`;
          foot.querySelector(".reveal-all").hidden = all;
          card.classList.toggle("solved", all);
        };
        foot.querySelector(".reveal-all").addEventListener("click", () => { shown = items.length; render(); });
        render();
      });
    });
  }

  // ---------- formula sheet ----------
  async function viewFormulas() {
    setTitle("Formula sheet"); setNav("home");
    main.innerHTML = `<p class="loading">Loading…</p>`;
    let md;
    try {
      const res = await fetch("content/formulas.md");
      if (!res.ok) throw new Error(res.status);
      md = await res.text();
    } catch (e) { return showError("Couldn't load the formula sheet."); }
    const math = protectMath(md);
    const html = math.restore(DOMPurify.sanitize(marked.parse(math.md), { ADD_ATTR: ["target"] }));
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>Formula sheet</span></nav>
      <header class="lesson-head formulas-head">
        <div class="eyebrow">Revision · not allowed in the exam</div>
        <h1>Formula sheet</h1>
        <button class="btn secondary no-print" type="button" id="printBtn">Print or save as PDF</button>
      </header>
      <div class="prose formulas" id="lessonBody">${html}</div>`;
    const b = document.getElementById("lessonBody");
    highlight(b); drawMatrices(b);
    b.querySelectorAll("h3").forEach((h) => { h.id = slug(h.textContent); });
    document.getElementById("printBtn").addEventListener("click", () => window.print());
  }

  // ---------- progress: mistakes, history, sessions ----------
  const dueMistakes = () => Object.keys(mistakes).filter((id) => byId[id] && mistakes[id].due <= Date.now());
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  // After a quiz: misses go into the review deck; right answers on due reviews move up a step.
  function recordResults(set, answers, mode) {
    const now = Date.now();
    set.forEach((q, i) => {
      const ok = answers[i] === q.answer;
      const h = (history[q.topic] ||= []);
      h.push(ok ? 1 : 0);
      if (h.length > HISTORY_LEN) h.splice(0, h.length - HISTORY_LEN);
      const m = mistakes[q.id];
      if (!ok) mistakes[q.id] = { box: 0, due: now + REVIEW_DAYS[0] * DAY };
      else if (m && (m.due <= now || mode === "mistakes")) {
        const box = m.box + 1;
        if (box >= REVIEW_DAYS.length) delete mistakes[q.id];
        else mistakes[q.id] = { box, due: now + REVIEW_DAYS[box] * DAY };
      }
    });
    save(MISTAKES_KEY, mistakes); save(HISTORY_KEY, history);
  }
  function topicStats() {
    return topics().map((t) => {
      const h = history[t] || [];
      return { t, n: h.length, pct: h.length ? Math.round((100 * h.reduce((a, b) => a + b, 0)) / h.length) : null };
    });
  }
  function upNext() {
    const session = load(SESSION_KEY, null);
    if (session && session.deadline > Date.now()) return { href: "#/quiz/resume", title: `Resume your ${session.name.toLowerCase()}`, desc: `${fmtTime(Math.round((session.deadline - Date.now()) / 1000))} left on the clock` };
    const due = dueMistakes().length;
    if (due) return { href: "#/quiz/mistakes", title: `Review ${due} mistake${due > 1 ? "s" : ""}`, desc: "Questions you missed, back for spaced review." };
    const weak = topicStats().filter((s) => s.n >= 3 && s.pct < TARGET).sort((a, b) => a.pct - b.pct)[0];
    if (weak) {
      const l = lessonForTopic(weak.t);
      return { href: `#/quiz/${encodeURIComponent(weak.t)}`, title: `Practise ${weak.t}`, desc: `Your weakest topic: ${weak.pct}% in your last ${weak.n} answers.${l ? " Reread the lesson first if it's been a while." : ""}` };
    }
    if (!Object.keys(history).length) return { href: "#/quiz/sim", title: "Take the simulation cold", desc: "40 questions in 60 minutes, to find your weak topics." };
    return { href: "#/quiz/sim", title: "Take another simulation", desc: `All topics are at ${TARGET}% or more in your recent answers. Keep it that way.` };
  }

  // ---------- quiz menu ----------
  function bestLabel(k) { return best[k] != null ? ` · best ${best[k]}%` : ""; }
  function viewQuizStart() {
    setTitle("Mock exams"); setNav("quiz");
    const simN = Math.min(SIM.count, questions.length);
    const next = upNext();
    const due = dueMistakes().length, saved = Object.keys(mistakes).filter((id) => byId[id]).length;
    const stats = topicStats().filter((s) => s.n).sort((a, b) => a.pct - b.pct);
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Lessons</a><span>/</span><span>Mock exams</span></nav>
      <header class="path-head">
        <div class="eyebrow">Practice · ${questions.length} questions in the bank</div>
        <h1>Mock exams</h1>
        <p class="lead">Four options, no negative marking, a timer, and a numbered navigator with flagging, like the real exam. Target: <mark>${TARGET}% or more</mark>.</p>
      </header>
      <a class="up-next" href="${next.href}"><span class="eyebrow">Up next</span><strong>${esc(next.title)} →</strong><span>${esc(next.desc)}</span></a>
      ${stats.length ? `<section class="course-section">
        <h2>Your weak spots</h2>
        <p>Your last ${HISTORY_LEN} answers in each topic, weakest first. Saved in this browser only.</p>
        <ul class="weak-list">${stats.map((s) => `<li><a href="#/quiz/${encodeURIComponent(s.t)}"><span>${esc(s.t)}</span><span class="bar" aria-hidden="true"><i style="width:${s.pct}%" class="${s.pct >= TARGET ? "ok" : ""}"></i></span><strong>${s.pct}%</strong><small>${s.n} answers</small></a></li>`).join("")}</ul>
      </section>` : ""}
      <section class="course-section">
        <h2>Exam modes</h2>
        <ol class="lesson-list">
          <li><a class="lesson-row" href="#/quiz/sim">
            <span class="dot${(best.sim ?? 0) >= TARGET ? " done" : ""}"></span>
            <span><span class="title">Real exam simulation</span><span class="desc">${simN} questions across every topic, weighted like the exam · ${SIM.minutes} min${bestLabel("sim")}</span></span>
            <span class="tag project">Recommended</span></a></li>
          <li><a class="lesson-row" href="#/quiz/mistakes">
            <span class="dot${saved && !due ? " done" : ""}"></span>
            <span><span class="title">Mistakes review</span><span class="desc">${due ? `${due} due now` : "None due now"} · ${saved} in your deck · missed questions return after ${REVIEW_DAYS.join(", ")} days</span></span>
            <span class="tag">${due ? "Due" : "Start"}</span></a></li>
          <li><a class="lesson-row" href="#/quiz/all">
            <span class="dot${(best.all ?? 0) >= TARGET ? " done" : ""}"></span>
            <span><span class="title">Full question bank</span><span class="desc">All ${questions.length} questions · ${questions.length} min${bestLabel("all")}</span></span>
            <span class="tag">Start</span></a></li>
        </ol>
      </section>
      <section class="course-section">
        <h2>Practise one topic</h2>
        <p>Timed at 1 minute per question. Your best scores are saved in this browser. Revise from the <a href="#/formulas">formula sheet</a>.</p>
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
  // The simulation draws each topic's share (the "sim" counts in guide.json), so every mock covers
  // every topic like the real exam. If a topic runs short, the rest is filled at random.
  function simSet() {
    const picked = [];
    guide.lessons.filter((l) => l.topic && l.sim).forEach((l) => {
      picked.push(...shuffle(questions.filter((q) => q.topic === l.topic)).slice(0, l.sim));
    });
    const ids = new Set(picked.map((q) => q.id));
    picked.push(...shuffle(questions.filter((q) => !ids.has(q.id))).slice(0, Math.max(0, SIM.count - picked.length)));
    return shuffle(picked.slice(0, SIM.count));
  }

  function viewQuiz(mode) {
    let set, name, seconds, restored = null;
    // Reloading the page on a running mock continues it instead of starting over.
    const live = load(SESSION_KEY, null);
    if (mode !== "resume" && live && live.mode === mode && live.deadline > Date.now()) mode = "resume";
    if (mode === "resume") {
      restored = load(SESSION_KEY, null);
      if (!restored || !restored.ids.every((id) => byId[id])) { save(SESSION_KEY, null); return showError("There is no mock to resume."); }
      mode = restored.mode; name = restored.name;
      set = restored.ids.map((id, i) => prep(byId[id], restored.orders[i]));
    } else {
      if (mode === "sim") { set = simSet(); name = "Real exam simulation"; seconds = SIM.minutes * 60; }
      else if (mode === "all") { set = shuffle(questions); name = "Full question bank"; }
      else if (mode === "mistakes" || mode === "mistakes-all") {
        const ids = mode === "mistakes" ? dueMistakes() : Object.keys(mistakes).filter((id) => byId[id]);
        if (!ids.length) return viewNoMistakes();
        set = shuffle(ids.map((id) => byId[id])); name = "Mistakes review"; mode = "mistakes";
      } else if (mode.startsWith("section:")) {
        const key = mode.slice(8);
        set = shuffle(questions.filter((q) => q.lesson === key));
        const h = key.split("/")[1] || "";
        name = `Practice: ${h.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())}`;
      } else { set = shuffle(questions.filter((q) => q.topic === mode)); name = mode; }
      if (!set.length) return showError("That quiz doesn't exist.");
      set = set.map((q) => prep(q));
      seconds = seconds || set.length * 60;
    }
    setTitle(name); setNav("quiz");

    const n = set.length;
    const answers = restored ? restored.answers.slice() : new Array(n).fill(null);
    const flags = new Set(restored ? restored.flags : []);
    let cur = restored ? restored.cur || 0 : 0, done = false;
    const deadline = restored ? restored.deadline : Date.now() + seconds * 1000;
    const persist = () => {
      if (!done) save(SESSION_KEY, { mode, name, ids: set.map((q) => q.id), orders: set.map((q) => q.order), answers, flags: [...flags], cur, deadline });
    };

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
      <p class="hint">Keys: A–D or 1–4 to answer · F to flag · ← → to move · Your progress is saved if you reload</p>`;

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

    function feedbackHTML(q, picked, fmt) {
      const ok = picked === q.answer;
      const head = ok ? "Correct." : picked != null ? `Wrong. The answer is ${LETTERS[q.answer]}.` : `Not answered. The answer is ${LETTERS[q.answer]}.`;
      const yours = !ok && picked != null && q.why_wrong?.[picked] ? `<p class="why-yours"><strong>Why ${LETTERS[picked]} is wrong:</strong> ${fmt(q.why_wrong[picked])}</p>` : "";
      const others = q.why_wrong ? q.options.map((o, j) => (j === q.answer || j === picked || !q.why_wrong[j] ? "" : `<li><strong>${LETTERS[j]}:</strong> ${fmt(q.why_wrong[j])}</li>`)).join("") : "";
      const lesson = q.lesson ? `<a class="text-link review-link" href="#/lessons/${q.lesson}">Review this in the lesson →</a>` : "";
      return `<div class="feedback ${ok ? "ok" : "bad"}"><p><strong>${head}</strong> ${fmt(q.explain)}</p>${yours}${others ? `<details class="why-others"><summary>Why the other options are wrong</summary><ul>${others}</ul></details>` : ""}${lesson}</div>`;
    }

    function renderCard() {
      const q = set[cur];
      const fmt = (t) => mathText(t, MATRIX_TOPICS.has(q.topic) ? withMatrices : undefined);
      const picked = answers[cur];
      cardEl.innerHTML = `
        <fieldset class="question${done ? (picked === q.answer ? " right" : " wrong") : ""}">
          <legend><span class="qnum">Question ${cur + 1} of ${n}</span>${q.sample ? ' <span class="tag">Official sample</span>' : ""} <span class="tag">${esc(q.topic)}</span>${flags.has(cur) && !done ? ' <span class="tag flag-tag">⚑ Flagged</span>' : ""}</legend>
          ${q.q.includes("\n") ? `<div class="qtext prose">${mdBlock(q.q)}</div>` : `<p class="qtext">${fmt(q.q)}</p>`}
          ${q.code ? code(q.code) : ""}
          <div class="options">
            ${q.options.map((o, j) => {
              const cls = ["option"];
              if (done && j === q.answer) cls.push("correct");
              if (done && j === picked && j !== q.answer) cls.push("chosen-wrong");
              return `<label class="${cls.join(" ")}"><input type="radio" name="opt" value="${j}"${picked === j ? " checked" : ""}${done ? " disabled" : ""}><span class="letter">${LETTERS[j]}</span>${q.code_options ? code(o) : `<span>${fmt(o)}</span>`}</label>`;
            }).join("")}
          </div>
          ${done ? feedbackHTML(q, picked, fmt) : ""}
        </fieldset>`;
      highlight(cardEl);
      cardEl.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => { answers[cur] = Number(inp.value); persist(); renderNav(); }));
      $("prevBtn").disabled = cur === 0;
      $("nextBtn").disabled = cur === n - 1;
      $("flagBtn").hidden = done;
      $("submitBtn").hidden = done;
      $("flagBtn").setAttribute("aria-pressed", flags.has(cur));
      $("flagBtn").textContent = flags.has(cur) ? "⚑ Unflag" : "⚑ Flag";
      renderNav();
      persist();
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

    // The clock runs from a fixed deadline, so a reload (or a sleeping laptop) can't add time.
    const tick = () => {
      const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      $("timer").textContent = fmtTime(left);
      $("timer").classList.toggle("low", left <= 300);
      if (left <= 0) grade(true);
    };

    function grade(timeUp) {
      if (done) return;
      stopTimer();
      done = true;
      save(SESSION_KEY, null);
      const right = set.filter((q, i) => answers[i] === q.answer).length;
      const pct = Math.round((right / n) * 100);
      const bestKey = mode.startsWith("section:") ? null : mode;
      if (bestKey && (best[bestKey] == null || pct > best[bestKey])) { best[bestKey] = pct; save(BEST_KEY, best); }
      recordResults(set, answers, mode);
      const byTopic = {};
      set.forEach((q, i) => { const t = (byTopic[q.topic] ||= { r: 0, n: 0 }); t.n++; if (answers[i] === q.answer) t.r++; });
      const pass = pct >= TARGET;
      const missed = set.filter((q, i) => answers[i] !== q.answer).length;
      $("result").innerHTML = `
        <div class="score ${pass ? "pass" : "fail"}">
          <div class="eyebrow">${timeUp ? "Time's up" : "Result"}</div>
          <h2>${right}/${n} · ${pct}%</h2>
          <p>${pass ? `At or above the ${TARGET}% target.` : `Below the ${TARGET}% target.`} Click any number below to review it. Green is right and red is wrong.${missed ? ` The ${missed} you missed are in your <a href="#/quiz">mistakes deck</a> and come back tomorrow.` : ""}</p>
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
    stopTimer(); tick(); if (!done) timer = setInterval(tick, 1000);
  }

  function viewNoMistakes() {
    setTitle("Mistakes review"); setNav("quiz");
    const ids = Object.keys(mistakes).filter((id) => byId[id]);
    const next = ids.map((id) => mistakes[id].due).sort((a, b) => a - b)[0];
    main.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/quiz">Mock exams</a><span>/</span><span>Mistakes review</span></nav>
      <header class="path-head"><h1>Nothing due right now</h1>
        <p class="lead">${ids.length ? `${ids.length} question${ids.length > 1 ? "s are" : " is"} in your deck. The next one is due ${new Date(next).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })}.` : "Questions you get wrong in any quiz land here, then come back after 1, 3, 7 and 14 days until you get them right each time."}</p></header>
      <div class="actions">${ids.length ? `<a class="btn" href="#/quiz/mistakes-all">Review all ${ids.length} anyway</a>` : ""}<a class="btn secondary" href="#/quiz/sim">Take a simulation</a></div>`;
  }

  // ---------- router ----------
  // Routes: #/  ·  #/lessons/:id[/:anchor]  ·  #/formulas  ·  #/quiz
  //         #/quiz/sim|all|mistakes|mistakes-all|resume|:topic|section:<lesson>/<anchor>
  async function route() {
    stopTimer();
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    if (parts[0] === "lessons" && parts[1]) {
      if (main.dataset.lesson !== parts[1]) { await viewLesson(parts[1]); main.dataset.lesson = parts[1]; }
      if (parts[2]) { document.getElementById(parts[2])?.scrollIntoView(); return; }
    } else if (parts[0] === "formulas") { await viewFormulas(); }
    else if (parts[0] === "quiz" && parts[1]) viewQuiz(parts[1]);
    else if (parts[0] === "quiz") viewQuizStart();
    else viewHome();
    if (parts[0] !== "lessons") delete main.dataset.lesson;
    window.scrollTo(0, 0);
  }

  marked.use({ gfm: true });
  Promise.all([fetch("content/guide.json"), fetch("content/questions.json")])
    .then(async ([g, q]) => { if (!g.ok || !q.ok) throw new Error(); guide = await g.json(); questions = await q.json(); byId = Object.fromEntries(questions.map((x) => [x.id, x])); })
    .then(() => { window.addEventListener("hashchange", route); route(); })
    .catch(() => showError("Couldn't load the content files. If you opened index.html directly from your disk, run a local server instead (see the README)."));
})();
