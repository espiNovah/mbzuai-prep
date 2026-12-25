# MBZUAI Screening Prep

A free, unofficial **crash course** for the **MBZUAI MSc Computer Science online screening exam**: 10 lessons that condense the Coursera courses MBZUAI recommends, 130+ practice MCQs with worked answers and a reason for every wrong option, a **real exam simulation** (40 questions across every topic in 60 minutes) with flagging and a question navigator, a spaced-repetition **mistakes deck**, and a printable **formula sheet**.

**Start practising:** https://espinovah.github.io/mbzuai-prep/

> **A supplement, not a replacement.** This guide is not affiliated with or endorsed by MBZUAI, and it does not replace MBZUAI's official resources. Treat your invitation email, the [MBZUAI graduate admissions pages](https://mbzuai.ac.ae/admissions/graduate-masters-admissions), the official demo exam and the recommended Coursera courses as your primary sources, and follow them wherever they differ from this guide.

## The exam in one table

| Item | Detail |
| --- | --- |
| Duration | 60 minutes, one sitting, one attempt, AI-proctored in the Inspera Exam Portal, any time in a 24-hour window |
| Format | 4-option multiple choice. The count isn't published now; the 2023 guidelines said 40 questions in 45 minutes, and applicants report about 30–40. |
| Negative marking | None, so answer everything |
| Topics (MSc CS) | Officially: math, programming, machine learning and CS topics. In practice: linear algebra, probability, some calculus, Python, data structures and algorithms, basic ML, OOP and logic. |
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
| 07 · Machine Learning Basics | Supervised vs unsupervised, linear vs logistic regression, gradient descent, overfitting, confusion matrix, precision and recall |
| 08 · OOP, Logic & CS Theory | MRO, truth tables, quantifiers, P vs NP, databases, OS and architecture |
| 09 · Study Plan & Coursera Mapping | A four-day plan, and which lesson covers which Coursera course |
| 10 · Exam-Day Strategy | The Inspera antivirus warning, two-pass flagging, pacing, proctoring |
| Mock exams | Real exam simulation (40 questions spread by topic weight, 60 min, resumes after a reload), the full bank, one quiz per topic and one per lesson section. Results show per-topic scores, why each wrong option is wrong and a link back to the lesson. |
| Mistakes and weak spots | Missed questions come back after 1, 3, 7 and 14 days. The quiz page shows your weakest topics and suggests what to do next. |
| Formula sheet | One printable page per topic, for revision (not allowed in the exam) |

Every technical lesson uses the same crash-course format for each subtopic: **a 30-second intuition, short videos, rules and formulas, "Spot it" cues for recognising the question type, worked examples revealed one step at a time, exam traps and shortcuts, and a quick self-check** (warm-up and exam-level) with answers you can reveal.

## Repository layout

```text
index.html                 # the site (plain HTML/JS, no build step)
assets/                    # CSS, JS and favicon
content/
  guide.json               # lesson order, titles, estimated weights and simulation counts ("sim")
  lessons/*.md             # the lessons
  formulas.md              # the formula sheet
  questions.json           # the question bank used by the mock exams
tools/
  validate.py              # checks the bank and lessons (runs code, recomputes answers)
  katex_check.mjs          # checks that every formula parses with KaTeX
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

Add an object to `content/questions.json`:

```json
{
  "id": "prob-023",
  "topic": "Probability",
  "q": "Question text",
  "code": "optional Python",
  "options": ["…", "…", "…", "…"],
  "answer": 0,
  "explain": "Why the answer is right, worked in 2–4 sentences.",
  "why_wrong": [null, "The mistake behind option 2", "…", "…"],
  "lesson": "probability/bayes-rule-and-total-probability",
  "check": {"expr": "0.02*0.95/(0.02*0.95+0.98*0.04)", "values": [0.326, 0.95, 0.019, 0.058]},
  "run": {"stdout": "only for runnable Python: the exact output\n"}
}
```

`id` is unique (topic prefix plus a number). `topic` must be one of: `Linear algebra`, `Probability`, `Calculus & trig`, `Python`, `DSA`, `ML basics` or `OOP, logic & CS`. `answer` is the 0-based index of the correct option. `why_wrong` has one line per option in the same order, with `null` for the correct one; never mention letters, because options are shuffled. `lesson` is `<lesson id>/<section anchor>`. `check` (numeric answers) and `run` (runnable code) are optional and let the validator prove the key is right. Options are shuffled in quizzes. Add `"fixed": true` if the order matters, for example with "Both of the above" or an explanation that names a letter. The home page and quiz menus count questions automatically.

Math is typeset with [KaTeX](https://katex.org/): write `$...$` for inline math and `$$...$$` on its own line for a display formula, in lessons and in question text (escape backslashes in JSON, e.g. `"$\\frac{1}{2}$"`). Code blocks are never changed.

In math topics, you can also write plain-text matrices row by row, for example `[[2, 1], [4, 3]]`, or `[[1, 0 | 3], [0, 1 | 1]]` for an augmented matrix. The site draws them as bracketed grids. Text inside code blocks is never changed.

Then run the checks:

```bash
python3 tools/validate.py        # structure, answer keys, code output, lesson links
node tools/katex_check.mjs       # every formula parses (installs KaTeX into tools/.cache once)
```

GitHub Actions runs both on every push (`.github/workflows/validate.yml`).

## Sources and honesty notes

- Format, rules and the six sample questions come from MBZUAI's own instructions: the [Online Screening Exam Instructions (Nov 2024)](https://web.archive.org/web/20250618144613/https://staticcdn.mbzuai.ac.ae/mbzuaiwpprd01/2023/06/MBZUAI-Online-Screening-Exam-Instructions.pdf) and the [Online Entry Exam Guidelines (2023)](https://web.archive.org/web/20250703224404/https://staticcdn.mbzuai.ac.ae/mbzuaiwpprd01/PDF/MBZUAI_Entry_Exam_Instructions.pdf) (archived copies; the originals have moved). A widely shared [copy of the samples](https://gist.github.com/TheMR-777/d62b9f7ff62a9a6979540d37767c3c93) marks 5/8 for the ball-drawing question; the official answer is 3/4.
- Official topics: the [MBZUAI MSc Computer Science program page](https://mbzuai.ac.ae/academics/msc-programs/masters-in-computer-science) and [graduate admissions](https://mbzuai.ac.ae/admissions/graduate-masters-admissions).
- The question count (~30–40), the ≥75% fee-waiver benchmark, the extra topics (calculus/trig, P vs NP, databases, OS) and the Inspera antivirus issue come from applicant reports in the community, not official statements. Topic weights are estimates.
- Apart from the tagged official samples, all questions are original practice questions, not real exam questions. `tools/validate.py` re-runs every runnable code question and recomputes every numeric answer.

## Disclaimer

Unofficial and not affiliated with MBZUAI. Always follow the instructions in your own invitation email.
