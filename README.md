# MBZUAI Screening Prep

A free, unofficial study site for the **MBZUAI MSc Computer Science online screening exam**: eight short lessons, 46 practice questions with worked answers, and a timed mock exam that scores you against a 75% target. The design is based on [Project Mímir](https://github.com/espiNovah/project-mimir).

**Start practising:** https://espinovah.github.io/mbzuai-screening-prep/

## The exam in one table

| Item | Detail |
| --- | --- |
| Duration | 60 minutes, one sitting, AI-proctored (Inspera) |
| Format | Multiple choice, 4 options |
| Negative marking | None, so answer everything |
| Topics (MSc CS) | Linear algebra, probability, Python, data structures, algorithms, recursion, OOP, control flow, logic. The samples also include basic ML. |
| Pass mark | Not published. 75% is a personal target. |

## What's inside

| Lesson | Focus |
| --- | --- |
| 01 · The Exam | Format, rules, setup, scoring |
| 02 · Linear Algebra | Determinants, rank, inverses, eigenvalues, systems |
| 03 · Probability & Statistics | Counting, Bayes, expectation, variance, distributions |
| 04 · Python & Programming Logic | Tracing loops, slicing, mutability, recursion |
| 05 · Data Structures & Algorithms | Big-O, sorting, search, trees, recurrences |
| 06 · OOP, Logic & Basic ML | Inheritance, De Morgan, regression, gradient descent |
| 07 · Four-Day Study Plan | A day-by-day plan |
| 08 · Exam-Day Strategy | Pacing, elimination, proctoring |
| Mock exam | 46 questions, timed at 1 minute each, scored with explanations, with topic quizzes too |

Each lesson follows the Mímir layout: an introduction, a lesson overview, the explanation, an assignment built from free resources, a knowledge check, and additional resources.

## Repository layout

```text
index.html                 # the site (plain HTML/JS, no build step)
assets/                    # CSS, JS and favicon
content/
  guide.json               # lesson order
  lessons/*.md             # the lessons
  questions.json           # the question bank used by the mock exam
```

## Run the site locally

The site loads its content with `fetch`, so it needs a local web server. Opening `index.html` directly won't work.

```bash
git clone https://github.com/espiNovah/mbzuai-screening-prep.git
cd mbzuai-screening-prep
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

`topic` must be one of: `Linear algebra`, `Probability`, `Python`, `DSA` or `OOP, logic & ML`. `answer` is the 0-based index of the correct option.

## Sources and honesty notes

- Format, rules and the six sample questions come from a [public copy of the MBZUAI exam instructions](https://gist.github.com/TheMR-777/d62b9f7ff62a9a6979540d37767c3c93). Its answer to the ball-drawing sample (5/8) is wrong. The correct answer is 3/4.
- The topic list comes from the [MBZUAI MSc Computer Science program page](https://mbzuai.ac.ae/study/msc-programs/master-of-science-in-computer-science/).
- No first-hand applicant reports could be found. Reddit and the Scribd guides could not be read automatically, so the topic weights are estimates.
- Questions 7–46 are original practice questions, not real exam questions.

## Disclaimer

Unofficial and not affiliated with MBZUAI. Always follow the instructions in your own invitation email.
