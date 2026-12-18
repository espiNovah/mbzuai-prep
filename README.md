# MBZUAI Screening Prep

A free, unofficial **crash course** for the **MBZUAI MSc Computer Science online screening exam**: 9 lessons that condense the four Coursera courses MBZUAI recommends, about 100 practice MCQs with worked answers, and a **real exam simulation** (40 random questions in 60 minutes) with flagging and a question navigator.

**Start practising:** https://espinovah.github.io/mbzuai-prep/

> **A supplement, not a replacement.** This guide is not affiliated with or endorsed by MBZUAI, and it does not replace MBZUAI's official resources. Treat your invitation email, the [MBZUAI graduate admissions pages](https://mbzuai.ac.ae/admissions/graduate-masters-admissions), the official demo exam and the recommended Coursera courses as your primary sources, and follow them wherever they differ from this guide.

## The exam in one table

| Item | Detail |
| --- | --- |
| Duration | 60 minutes, one sitting, AI-proctored in the Inspera Integrity Browser |
| Format | About 30–40 multiple-choice questions with 4 options (reported, not published) |
| Negative marking | None, so answer everything |
| Topics (MSc CS) | Linear algebra, probability, Python, data structures, algorithms, recursion, OOP, control flow, logic. The samples and test-takers also report basic ML, calculus/trig and some CS theory. |
| Pass mark | Not published. Applicants report that about **75% or more** can qualify for an application fee waiver. That is unconfirmed, so check with Admissions. |

## What's inside

| Lesson | Focus |
| --- | --- |
| 01 · The Exam | Format, rules, setup, scoring, links |
| 02 · Linear Algebra | Projections, 3×3 determinants, RREF, rank–nullity, basis change, eigenvectors, diagonalisation, special matrices |
| 03 · Probability & Statistics | Counting, Bayes with frequency tables and trees, PMFs, Binomial, Normal (z-scores, 68–95–99.7) |
| 04 · Calculus, Optimization & Trig | Limits, derivative rules, gradients and Hessians, maxima and minima, integrals, exact trig values |
| 05 · Python & Programming Logic | Tracing, strings, lists, dicts, tuples, sets, scope, truthiness, exceptions, bitwise operators |
| 06 · Data Structures & Algorithms | Big-O, linked lists in code, sorting traces, binary search, trees, BFS and DFS |
| 07 · OOP, Logic, ML & CS Theory | MRO, truth tables, quantifiers, basic ML, P vs NP, databases, OS and architecture |
| 08 · Study Plan & Coursera Mapping | A four-day plan, and which lesson covers which Coursera course |
| 09 · Exam-Day Strategy | The Inspera antivirus warning, two-pass flagging, pacing, proctoring |
| Mock exams | Real exam simulation (40 questions, 60 min), the full bank, and one quiz per topic, each scored with explanations and per-topic results |

Every technical lesson uses the same crash-course format for each subtopic: **a 30-second intuition, rules and formulas, worked examples, exam traps and shortcuts, and a quick self-check** with answers you can reveal.

## Repository layout

```text
index.html                 # the site (plain HTML/JS, no build step)
assets/                    # CSS, JS and favicon
content/
  guide.json               # lesson order, titles and estimated weights
  lessons/*.md             # the lessons
  questions.json           # the question bank used by the mock exam
```

## Run the site locally

The site loads its content with `fetch`, so it needs a local web server. Opening `index.html` directly won't work.

```bash
git clone https://github.com/espiNovah/mbzuai-prep.git
cd mbzuai-prep
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

In the repo, go to **Settings → Pages**, set Source to **Deploy from a branch**, then choose `main` and `/ (root)`.

## Add a question

Append an object to `content/questions.json`:

```json
{"topic": "Probability", "q": "Question text", "code": "optional Python", "options": ["A", "B", "C", "D"], "answer": 0, "explain": "Why"}
```

`topic` must be one of: `Linear algebra`, `Probability`, `Calculus & trig`, `Python`, `DSA` or `OOP, logic & CS`. `answer` is the 0-based index of the correct option. Options are shuffled in quizzes. Add `"fixed": true` if the order matters, for example with "Both of the above" or an explanation that names a letter. The home page and quiz menus count questions automatically.

Math is typeset with [KaTeX](https://katex.org/): write `$...$` for inline math and `$$...$$` on its own line for a display formula, in lessons and in question text (escape backslashes in JSON, e.g. `"$\\frac{1}{2}$"`). Code blocks are never changed.

In math topics, you can also write plain-text matrices row by row, for example `[[2, 1], [4, 3]]`, or `[[1, 0 | 3], [0, 1 | 1]]` for an augmented matrix. The site draws them as bracketed grids. Text inside code blocks is never changed.

## Sources and honesty notes

- Format, rules and the six sample questions come from a [public copy of the MBZUAI exam instructions](https://gist.github.com/TheMR-777/d62b9f7ff62a9a6979540d37767c3c93). Its answer to the ball-drawing sample (5/8) is wrong. The correct answer is 3/4.
- Official topics: the [MBZUAI MSc Computer Science program page](https://mbzuai.ac.ae/academics/msc-programs/masters-in-computer-science) and [graduate admissions](https://mbzuai.ac.ae/admissions/graduate-masters-admissions).
- The question count (~30–40), the ≥75% fee-waiver benchmark, the extra topics (calculus/trig, P vs NP, databases, OS) and the Inspera antivirus issue come from applicant reports in the community, not official statements. Topic weights are estimates.
- Questions 7 onwards are original practice questions, not real exam questions. Every answer was checked by running the code or computing the result in Python.

## Disclaimer

Unofficial and not affiliated with MBZUAI. Always follow the instructions in your own invitation email.
