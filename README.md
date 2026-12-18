# MBZUAI MSc Computer Science screening exam: practice guide

*Last updated: 18 Dec 2026*

## The exam at a glance

The MBZUAI screening exam is a 60-minute, AI-proctored online test with four-option multiple-choice questions and no negative marking. For the MSc in Computer Science, it covers math (linear algebra and probability) and programming (Python, data structures, algorithms, recursion, OOP, control flow and logic).

| Item | Detail |
| --- | --- |
| Duration | 60 minutes, in one sitting, any time within the exam window |
| Format | Multiple choice, 4 options (all public samples are MCQ) |
| Number of questions | Not published |
| Negative marking | None, so answer every question |
| Pass mark | Not published. Scores go to Admissions and are not shown to you. 75% is a personal target, not an official cutoff. |
| Platform | Inspera Exam Portal (install from mbzuai.inspera.com/get-iep). Run the system check and the demo exam at least 2 days before. |
| Allowed | Blank paper, pen, a calculator ("minimal use advised") and a photo ID |
| Proctoring | Webcam and mic on, face visible, private quiet room, no other people, notes, phones or second screens |
| Device | Windows 10/11 64-bit or macOS 10.15+ laptop or desktop with admin rights. No tablets, phones or Chromebooks. |
| Check-in | Start 30 minutes early for the system and ID checks |
| Invitation | Sent within about 10 days of a complete application, with login, PIN and date about a week before |
| Waiver | Possible with strong research or technical evidence. Email admission@mbzuai.ac.ae before the exam date. |
| Tech support | IT_external@mbzuai.ac.ae, Mon–Thu 8:00–17:00, Fri 8:00–12:30 (UAE time) |

The public sample questions also include basic machine learning (regression types, gradient descent), even though the CS topic list does not name it. Prepare a little ML too.

An older 2022 version of the guide described a 45-minute exam. Treat the 60-minute version in your own invitation email as the rule, and follow that email over this guide wherever they differ.

## What to know, by topic

The questions are short and conceptual, roughly a minute each, so recall and quick hand calculation matter more than depth. MBZUAI does not publish weights. The split below is an estimate based on the topic list and the six public samples.

| Area | Estimated share | Must-know concepts |
| --- | --- | --- |
| Linear algebra | ~25% | Matrix multiply and its shape rules, transpose, (AB)ᵀ = BᵀAᵀ, determinant (2×2, 3×3, det(AB) = det A · det B), inverse of a 2×2, rank, linear independence, solving linear systems (also with sin/cos/tan as the unknowns), eigenvalues and eigenvectors (trace = sum, det = product), dot product, norms, orthogonality, projections, symmetric and positive-definite matrices |
| Probability and statistics | ~25% | Counting (nPr, nCr), drawing with and without replacement, conditional probability, independence, Bayes' rule, total probability, expectation and variance (E[aX+b], Var(aX+b) = a²Var X), Bernoulli, binomial, uniform, normal, Poisson, geometric distributions, mean/median/mode |
| Python and programming logic | ~20% | Tracing loops (off-by-one, break and continue), integer vs float division (`//` and `/`), `%`, list slicing, mutability (lists vs tuples), aliasing, dict and set behaviour, default arguments, scope, string methods, list comprehensions, truthiness |
| Data structures and algorithms | ~20% | Big-O of array, linked list, stack, queue, hash table, BST, heap operations; binary search; sorting (bubble, insertion, merge O(n log n), quick worst O(n²)); BFS and DFS; recursion (trace output, base case, recurrence such as T(n) = 2T(n/2) + n → O(n log n)); basic dynamic programming |
| OOP | ~5% | Class vs object, inheritance, method overriding, polymorphism, encapsulation, `__init__`, `self`, class vs instance attributes |
| Basic ML (from the samples) | ~5% | Linear regression (continuous target) vs logistic regression (classes), gradient descent (derivative of the loss with respect to the weights), learning rate, overfitting, train/test split |

Discrete math and logic also appear under "logic": truth tables, De Morgan's laws, implication (p → q is false only when p is true and q is false), and sets.

## Practice questions

These 40 questions follow the style of the official samples: four options and about one minute each. Questions 1–6 are the public sample set (reworded). The rest are written to match the syllabus. Do each block with a timer, at 60 seconds per question, then open the answers. Under real conditions, 30 or more correct out of 40 equals 75%.

### Official sample set (reworded)

**Q1.** Which is true? (A) Linear regression predicts a continuous target (B) Logistic regression predicts a categorical target (C) Both A and B (D) Neither

<details><summary>Answer</summary>

(C). Logistic regression outputs a class probability, so it is a classifier despite its name.

</details>

**Q2.** In gradient descent, the derivative of the loss is taken with respect to: (A) the input (B) the activation (C) the weights (D) none

<details><summary>Answer</summary>

(C). Update rule: w ← w − η · ∂L/∂w.

</details>

**Q3.** Find α, β, γ with 2sinα − cosβ + 3tanγ = 3, 4sinα + 2cosβ − 2tanγ = 2, 6sinα − 3cosβ + tanγ = 9. (A) (π/2, 0, π/4) (B) (π, π/2, 0) (C) (π/2, π, π/4) (D) (π/2, π, 0)

<details><summary>Answer</summary>

(D). Set x = sinα, y = cosβ, z = tanγ and solve the linear system: x = 1, y = −1, z = 0. Faster: plug each option in.

</details>

**Q4.** A bag holds 6 red and 2 blue balls. Two are drawn without replacement. What is P(second ball is red)? (A) 3/4 (B) 5/8 (C) 1/4 (D) 3/8

<details><summary>Answer</summary>

(A) 3/4. By symmetry, the second draw is as likely to be red as the first. Check: (6/8)(5/7) + (2/8)(6/7) = 42/56 = 3/4. A widely shared copy of the samples marks 5/8, which is wrong.

</details>

**Q5.** Worst-case comparisons to search a singly linked list of length n: (A) log₂n (B) n/2 (C) log₂n − 1 (D) n

<details><summary>Answer</summary>

(D). There is no random access, so the search can scan every node.

</details>

**Q6.** Which while loop prints the same total as `for i in 1..100: sum += i`? The four options differ in the condition, the increment, and whether the break check comes before or after the addition.

<details><summary>Answer</summary>

The loop that adds the counter first, then breaks at 100 (or increments). Watch for three traps: a condition that is false from the start (`counter >= 100` with counter = 1), a missing increment (an infinite loop), and a break before the addition (100 is never added, giving 4950 instead of 5050).

</details>

### Linear algebra

**Q7.** A is 3×4 and B is 4×2. What is the shape of AB? (A) 3×2 (B) 4×4 (C) 2×3 (D) undefined

<details><summary>Answer</summary>

(A) 3×2. The inner sizes must match, and the outer sizes give the shape.

</details>

**Q8.** det [[2, 1], [4, 3]] = ? (A) 10 (B) 2 (C) −2 (D) 1

<details><summary>Answer</summary>

(B). 2·3 − 1·4 = 2.

</details>

**Q9.** A is 3×3 with det(A) = 2. What is det(2A)? (A) 4 (B) 8 (C) 16 (D) 32

<details><summary>Answer</summary>

(C). det(cA) = cⁿ det(A) = 2³ · 2 = 16.

</details>

**Q10.** What are the eigenvalues of [[2, 1], [1, 2]]? (A) 1, 3 (B) 2, 2 (C) 0, 4 (D) −1, 3

<details><summary>Answer</summary>

(A). The trace is 4 (sum) and the det is 3 (product), so the eigenvalues are 1 and 3.

</details>

**Q11.** What is the rank of [[1, 2, 3], [2, 4, 6], [1, 0, 1]]? (A) 1 (B) 2 (C) 3 (D) 0

<details><summary>Answer</summary>

(B). Row 2 is 2 × row 1, and row 3 is independent of row 1.

</details>

**Q12.** What is the inverse of [[4, 7], [2, 6]]? (A) (1/10)[[6, −7], [−2, 4]] (B) (1/10)[[6, 7], [2, 4]] (C) (1/38)[[6, −7], [−2, 4]] (D) none exists

<details><summary>Answer</summary>

(A). For [[a, b], [c, d]], the inverse is (1/(ad − bc))[[d, −b], [−c, a]], and ad − bc = 10.

</details>

**Q13.** u = (1, 2, 2) and v = (2, −2, 1). Which is true? (A) u · v = 0 and ‖u‖ = 3 (B) u · v = 2 (C) ‖u‖ = 5 (D) u and v are parallel

<details><summary>Answer</summary>

(A). 2 − 4 + 2 = 0, so they are orthogonal, and √(1 + 4 + 4) = 3.

</details>

**Q14.** Solve x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2. (A) (1, 2, 3) (B) (2, 1, 3) (C) (3, 2, 1) (D) (1, 3, 2)

<details><summary>Answer</summary>

(A). Plug in the options. That is faster than elimination under time pressure.

</details>

**Q15.** A has eigenvalues 1, 2, 3. What are the eigenvalues of A² and det(A)? (A) 1, 4, 9 and 6 (B) 2, 4, 6 and 6 (C) 1, 4, 9 and 36 (D) 1, 2, 3 and 6

<details><summary>Answer</summary>

(A). Aᵏ has eigenvalues λᵏ, and det is the product of the eigenvalues of A.

</details>

### Probability and statistics

**Q16.** Two fair dice are rolled. What is P(sum = 7)? (A) 1/6 (B) 1/12 (C) 7/36 (D) 5/36

<details><summary>Answer</summary>

(A). 6 of the 36 outcomes sum to 7.

</details>

**Q17.** A disease affects 1% of people. A test detects 99% of cases and has a 5% false-positive rate. What is P(disease | positive)? (A) 99% (B) about 50% (C) about 17% (D) 5%

<details><summary>Answer</summary>

(C). 0.0099 / (0.0099 + 0.0495) = 1/6 ≈ 16.7%.

</details>

**Q18.** Three fair coins are tossed. What is P(at least one head)? (A) 1/2 (B) 3/4 (C) 7/8 (D) 3/8

<details><summary>Answer</summary>

(C). 1 − (1/2)³.

</details>

**Q19.** X ~ Binomial(10, 0.3). What are E[X] and Var(X)? (A) 3, 2.1 (B) 3, 0.21 (C) 3, 3 (D) 7, 2.1

<details><summary>Answer</summary>

(A). E = np = 3, and Var = np(1 − p) = 2.1.

</details>

**Q20.** Var(X) = 4. What is Var(3X + 2)? (A) 14 (B) 12 (C) 36 (D) 38

<details><summary>Answer</summary>

(C). The constant drops out, and the scale is squared: 9 × 4.

</details>

**Q21.** How many 3-person committees from 5 men and 4 women have exactly 2 women? (A) 30 (B) 60 (C) 84 (D) 20

<details><summary>Answer</summary>

(A). C(4, 2) · C(5, 1) = 6 · 5.

</details>

**Q22.** A and B are independent, with P(A) = 0.5 and P(B) = 0.4. What is P(A ∪ B)? (A) 0.9 (B) 0.7 (C) 0.2 (D) 0.6

<details><summary>Answer</summary>

(B). 0.5 + 0.4 − 0.5 · 0.4.

</details>

### Python and programming logic

**Q23.** What does `print(7 // 2, -7 // 2, 7 % 3, 2 ** 3)` output? (A) 3 -3 1 8 (B) 3 -4 1 8 (C) 3.5 -3.5 1 6 (D) 3 -4 2 8

<details><summary>Answer</summary>

(B). `//` floors toward negative infinity.

</details>

**Q24.** `a = [1, 2, 3]; b = a; b.append(4); print(a)` (A) [1, 2, 3] (B) [1, 2, 3, 4] (C) error (D) [4]

<details><summary>Answer</summary>

(B). b is the same list object as a, not a copy.

</details>

**Q25.** What does `print(f(2))` show after `f(1)` has been called?

```python
def f(x, lst=[]):
    lst.append(x)
    return lst
```

(A) [2] (B) [1, 2] (C) [2, 1] (D) error

<details><summary>Answer</summary>

(B). A mutable default argument is created once and shared between calls.

</details>

**Q26.** `s = "mbzuai"`. What is `s[1:4]` and `s[::-1]`? (A) bzu, iauzbm (B) bzua, iauzbm (C) mbz, iauzbm (D) bzu, mbzuai

<details><summary>Answer</summary>

(A). The end index is excluded, and step −1 reverses the string.

</details>

**Q27.** What does `[x * x for x in range(5) if x % 2 == 0]` produce? (A) [0, 4, 16] (B) [1, 9] (C) [0, 1, 4, 9, 16] (D) [4, 16]

<details><summary>Answer</summary>

(A). x takes the values 0, 2, 4.

</details>

**Q28.** What is `total` after `for i in range(1, 10, 3): total += i` (starting from 0)? (A) 12 (B) 22 (C) 15 (D) 45

<details><summary>Answer</summary>

(A). i takes the values 1, 4, 7. The stop value 10 is excluded.

</details>

**Q29.** How many times does `print` run in `for i in range(4): for j in range(i): print(i, j)`? (A) 16 (B) 6 (C) 10 (D) 4

<details><summary>Answer</summary>

(B). 0 + 1 + 2 + 3.

</details>

**Q30.** What does `f(7)` return?

```python
def f(n):
    if n <= 1:
        return 1
    return n * f(n - 2)
```

(A) 5040 (B) 105 (C) 48 (D) 7

<details><summary>Answer</summary>

(B). 7 · 5 · 3 · 1 (the double factorial).

</details>

### Data structures and algorithms

**Q31.** Push 1, 2, 3 onto a stack, pop, push 4, pop, pop. In what order are the elements popped? (A) 3, 4, 2 (B) 1, 2, 3 (C) 3, 2, 4 (D) 4, 3, 2

<details><summary>Answer</summary>

(A). LIFO order. Only 1 remains on the stack.

</details>

**Q32.** Which sort has O(n log n) worst-case time? (A) Quicksort (B) Insertion sort (C) Merge sort (D) Bubble sort

<details><summary>Answer</summary>

(C). Quicksort's worst case is O(n²), for example on already-sorted input with a bad pivot.

</details>

**Q33.** What is the average and worst-case lookup time in a hash table? (A) O(1), O(n) (B) O(log n), O(n) (C) O(1), O(1) (D) O(n), O(n)

<details><summary>Answer</summary>

(A). The worst case happens when every key collides.

</details>

**Q34.** Which traversal of a binary search tree visits the keys in sorted order? (A) Preorder (B) Inorder (C) Postorder (D) Level order

<details><summary>Answer</summary>

(B). Left, node, right.

</details>

**Q35.** Solve T(n) = 2T(n/2) + n and T(n) = T(n/2) + 1. (A) O(n log n), O(log n) (B) O(n), O(log n) (C) O(n²), O(n) (D) O(n log n), O(1)

<details><summary>Answer</summary>

(A). The first is merge sort and the second is binary search (Master theorem).

</details>

**Q36.** Which data structure does BFS use, and which does DFS use? (A) Queue, stack (B) Stack, queue (C) Heap, queue (D) Queue, heap

<details><summary>Answer</summary>

(A). DFS can also use recursion, which works as an implicit stack.

</details>

**Q37.** Naive recursive Fibonacci runs in what time, and what does memoization bring it to? (A) O(2ⁿ), O(n) (B) O(n²), O(n) (C) O(n), O(1) (D) O(2ⁿ), O(log n)

<details><summary>Answer</summary>

(A). Memoization computes each subproblem once.

</details>

### OOP, logic and ML

**Q38.** What does this print?

```python
class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B" + super().hi()
print(B().hi())
```

(A) A (B) B (C) BA (D) AB

<details><summary>Answer</summary>

(C). B overrides `hi` and calls the parent's version.

</details>

**Q39.** Which is equivalent to ¬(p ∧ q), and which to p → q? (A) ¬p ∨ ¬q and ¬q → ¬p (B) ¬p ∧ ¬q and q → p (C) ¬p ∨ ¬q and q → p (D) p ∨ q and ¬p → ¬q

<details><summary>Answer</summary>

(A). De Morgan's law and the contrapositive. The converse (q → p) is not equivalent.

</details>

**Q40.** A model scores 99% on training data and 60% on test data. What is the most likely cause? (A) Underfitting (B) Overfitting (C) Learning rate too small (D) Too much data

<details><summary>Answer</summary>

(B). Possible fixes are regularization, more data, a simpler model or early stopping.

</details>

## Best resources

No official question bank exists beyond the six samples and the demo exam in the invitation email, so the best preparation is fast review plus timed MCQ drills.

| Resource | Use it for | Time |
| --- | --- | --- |
| The Inspera demo exam (PIN in your invitation email) | The real interface and a system check | 20 min |
| [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) | Intuition for determinants, rank and eigenvalues | 2–3 h at 1.5× |
| [Mathematics for Machine Learning, ch. 2–4 and 6](https://mml-book.github.io/) | A compact reference for linear algebra and probability | Skim |
| [Khan Academy: Statistics and probability](https://www.khanacademy.org/math/statistics-probability) | Counting, conditional probability and distribution drills | 2 h |
| [Harvard Stat 110 practice problems](https://projects.iq.harvard.edu/stat110/home) | Harder probability (Bayes, expectation) | Selective |
| [GeeksforGeeks quizzes](https://www.geeksforgeeks.org/quizzes/) | Timed MCQs on Python output, data structures and algorithms | 2–3 h |
| [Python official tutorial](https://docs.python.org/3/tutorial/) | Slicing, mutability, scope and classes | Reference |
| [Big-O cheat sheet](https://www.bigocheatsheet.com/) | Complexity of data structure operations and sorts | 30 min, memorise |
| [VisuAlgo](https://visualgo.net/) | Tracing sorts, BST, heap, BFS and DFS | 1 h |
| [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course) | Regression, gradient descent, overfitting basics | 1 h |
| [Public copy of the official instructions and samples](https://gist.github.com/TheMR-777/d62b9f7ff62a9a6979540d37767c3c93) | Exam rules, setup and six sample questions (the answer to the bag question is wrong there) | 15 min |

## Four-day study plan

Spend each day on the weakest areas first. With fewer days, merge Days 1 and 2, and always keep Day 4.

- [ ] **Day 1, linear algebra and probability (4–5 h):** review the must-know list, watch 3Blue1Brown chapters 1–7 and 13–14, then do Q7–Q22 under a timer. Redo every miss by hand.
- [ ] **Day 2, Python and data structures (4–5 h):** run each question Q23–Q37 in a Python shell to see why the answer holds. Memorise the Big-O cheat sheet. Do 30 GeeksforGeeks Python-output and data structure MCQs.
- [ ] **Day 3, gaps plus OOP, logic and ML (3–4 h):** go through Q38–Q40, the ML crash course basics, and truth tables. Then do 40 mixed MCQs in 40 minutes and score yourself. Aim for 32 or more.
- [ ] **Day 4, setup and a final mock (2 h):** install Inspera, run the system check and the demo exam, and test the camera, mic, room and ID. Do one last timed mixed set, then rest. Do not cram the night before.
- [ ] **Exam day:** prepare your paper, pen, calculator, ID and a charger, and log in 30 minutes early.

## Exam-day strategy

Scoring above 75% comes from answering everything, banking the easy marks fast, and not losing points to setup problems.

1. **Answer every question.** There is no negative marking, so a blank always scores zero.
2. **Pace at about 1 minute per question.** Do a first pass on everything you know, flag anything over 90 seconds, and come back to it.
3. **Plug the options in.** For systems of equations, roots and "which value satisfies" questions, testing the four options is faster than solving.
4. **Eliminate first.** Rule out options with the wrong shape, units, sign or a probability over 1, then guess among the rest.
5. **Trace code on paper.** Write a small table of variables per loop iteration. Check range end points, `//` vs `/`, and mutable defaults.
6. **Use symmetry and complements in probability.** "At least one" = 1 − P(none), and draw position does not matter without extra information.
7. **Use the calculator sparingly.** Most numbers are chosen to work by hand, so an ugly decimal means you should re-check the setup.
8. **Protect the proctoring.** Stay in view, keep your eyes on the screen or paper, don't read aloud, and keep phones and other people out of the room. A flagged session can cost more than a wrong answer.
9. **Keep 3 minutes at the end** to fill in any flagged blanks before you submit.

## Sources

- [Public copy of the MBZUAI screening exam instructions and samples](https://gist.github.com/TheMR-777/d62b9f7ff62a9a6979540d37767c3c93)
- [MBZUAI MSc Computer Science program page](https://mbzuai.ac.ae/study/msc-programs/master-of-science-in-computer-science/) (the topic list comes from search results, because the page blocked direct reading)

*This is an unofficial study guide and is not affiliated with MBZUAI. Questions 7–40 are original practice questions, not real exam questions.*
