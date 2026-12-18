### Introduction

Probability is probably about a quarter of the exam. Most questions are about counting, conditional probability, Bayes' rule, expectation and the standard distributions, and the numbers are chosen to work out cleanly by hand. This lesson is a self-contained crash course: every rule is followed by a worked example and three quick checks, so you do not need any videos.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Counting with permutations and combinations, "exactly k" and "at least one".
- Conditional probability, independence, the union rule, and mutually exclusive versus independent events.
- Bayes' rule and the Law of Total Probability, with a frequency table and with a tree.
- Drawing without replacement, including the 6 red and 2 blue ball question.
- Discrete random variables: PMF, expectation, variance and their linearity rules.
- Common distributions: Bernoulli, Binomial, Geometric, Poisson and Uniform.
- The Normal distribution: Z-scores, the 68–95–99.7 rule and symmetry.

### Counting

#### In 30 seconds

When all outcomes are equally likely, P(event) = (number of good outcomes) / (total number of outcomes). So most probability questions are really counting questions. Ask one thing first: **does order matter?** If yes, use permutations (nPr). If no, use combinations (nCr).

#### Rules and formulas

| Situation | Formula |
| --- | --- |
| Arrange all n distinct items | n! |
| Ordered selection of r from n (order matters) | nPr = n! / (n − r)! |
| Unordered selection of r from n (order does not matter) | nCr = C(n, r) = n! / (r! (n − r)!) |
| Arrangements with repeats (e.g. letters of a word) | n! / (a! b! …), where a, b, … are the repeat counts |
| "Exactly k" from groups | multiply the choices from each group, e.g. C(4, 2) · C(5, 1) |
| "At least one" | 1 − P(none) |
| Exactly k successes in n fair coin tosses | C(n, k) / 2ⁿ |

Handy values: C(n, 0) = C(n, n) = 1, C(n, 1) = n, C(n, 2) = n(n − 1)/2, C(n, r) = C(n, n − r).

#### Worked example

**Example 1. Exactly 2 heads in 3 tosses of a fair coin.**

1. Total outcomes: 2³ = 8 (HHH, HHT, HTH, THH, HTT, THT, TTH, TTT).
2. Good outcomes: choose which 2 of the 3 tosses are heads: C(3, 2) = 3 (HHT, HTH, THH).
3. P(exactly 2 heads) = 3 / 8 = **3/8**.

**Example 2. At least one six in 4 rolls of a fair die.**

1. P(no six on one roll) = 5/6.
2. The rolls are independent, so P(no six in 4 rolls) = (5/6)⁴ = 625/1296.
3. P(at least one six) = 1 − 625/1296 = **671/1296 ≈ 0.518**.

Order check: picking a president, secretary and treasurer from 5 people is ordered: 5P3 = 5 · 4 · 3 = 60. Picking a 3-person team from 5 is unordered: C(5, 3) = 60 / 3! = 10.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- nPr = nCr · r!. If you counted ordered lists but the question is about groups, divide by r!.
- "At least one" is almost always fastest as 1 − P(none). Do not add up the cases one by one.
- Do not add probabilities of "at least one" across trials: P(at least one six in 4 rolls) is not 4 · (1/6) = 2/3.
- For "exactly k of type A and the rest of type B", use C(#A, k) · C(#B, rest) / C(total, chosen).
- Repeated letters: "BOOK" has 4!/2! = 12 distinct arrangements, not 24.

</div>

#### Quick self-check

1. How many distinct ways can you arrange the letters of "BOOK"?

<details><summary>Show answer</summary>

There are 4 letters with O repeated twice. 4! / 2! = 24 / 2 = **12**.

</details>

2. A fair coin is tossed 4 times. What is P(at least one head)?

<details><summary>Show answer</summary>

P(no heads) = (1/2)⁴ = 1/16. P(at least one head) = 1 − 1/16 = **15/16**.

</details>

3. A fair coin is tossed 4 times. What is P(exactly 1 head)?

<details><summary>Show answer</summary>

C(4, 1) / 2⁴ = 4 / 16 = **1/4**.

</details>

### Conditional probability and independence

#### In 30 seconds

P(A | B) means "the probability of A once we know B happened". Knowing B shrinks the world to B, so we only count the part of A that lies inside B. Two events are **independent** when knowing one does not change the chance of the other. Two events are **mutually exclusive** when they cannot both happen. These are different ideas, and the exam likes to mix them up.

#### Rules and formulas

| Rule | Formula |
| --- | --- |
| Conditional probability | P(A \| B) = P(A ∩ B) / P(B), with P(B) > 0 |
| Multiplication rule | P(A ∩ B) = P(A \| B) · P(B) = P(B \| A) · P(A) |
| Independence | P(A ∩ B) = P(A) · P(B), equivalently P(A \| B) = P(A) |
| Union (addition) rule | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Mutually exclusive | P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B) |
| Complement | P(not A) = 1 − P(A) |
| Union of independent events | P(A ∪ B) = 1 − (1 − P(A))(1 − P(B)) |

**Mutually exclusive versus independent:** if P(A) > 0 and P(B) > 0 and A, B are mutually exclusive, then P(A ∩ B) = 0 but P(A) · P(B) > 0, so they are **not** independent. Knowing A happened tells you B did not.

#### Worked example

**Example 1. Roll one fair die. A = "even" = {2, 4, 6}, B = "greater than 3" = {4, 5, 6}.**

1. P(A) = 3/6 = 1/2. P(B) = 3/6 = 1/2.
2. A ∩ B = {4, 6}, so P(A ∩ B) = 2/6 = 1/3.
3. P(A | B) = (1/3) / (1/2) = **2/3**.
4. Independence check: P(A) · P(B) = 1/2 · 1/2 = 1/4 ≠ 1/3, so A and B are **not independent**.
5. Union: P(A ∪ B) = 1/2 + 1/2 − 1/3 = **2/3**. Check by listing: A ∪ B = {2, 4, 5, 6}, which is 4/6 = 2/3.

**Example 2. P(A) = 0.3, P(B) = 0.5.**

1. If A and B are independent: P(A ∩ B) = 0.3 · 0.5 = 0.15, and P(A ∪ B) = 0.3 + 0.5 − 0.15 = **0.65**.
2. If A and B are mutually exclusive: P(A ∩ B) = 0, and P(A ∪ B) = 0.3 + 0.5 = **0.8**.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- P(A | B) is not P(B | A). "P(positive | sick)" and "P(sick | positive)" can be wildly different (see Bayes below).
- Mutually exclusive events with non-zero probabilities are **dependent**. An option saying "mutually exclusive, so independent" is wrong.
- Do not forget to subtract P(A ∩ B) in the union rule. A union above 1 is a sure sign of this mistake.
- For independent events, P(A ∪ B) = 1 − (1 − P(A))(1 − P(B)) is often the quickest route.
- Independent events can still both happen; mutually exclusive events never do.

</div>

#### Quick self-check

1. P(A ∩ B) = 0.2 and P(B) = 0.5. What is P(A | B)?

<details><summary>Show answer</summary>

P(A | B) = 0.2 / 0.5 = **0.4**.

</details>

2. A and B are independent with P(A) = 0.3 and P(B) = 0.5. What is P(A ∪ B)?

<details><summary>Show answer</summary>

P(A ∩ B) = 0.3 · 0.5 = 0.15. P(A ∪ B) = 0.3 + 0.5 − 0.15 = **0.65**. (Or 1 − 0.7 · 0.5 = 1 − 0.35 = 0.65.)

</details>

3. P(A) = 0.3 and P(B) = 0.4. Can A and B be both mutually exclusive and independent?

<details><summary>Show answer</summary>

Mutually exclusive needs P(A ∩ B) = 0. Independent needs P(A ∩ B) = 0.3 · 0.4 = 0.12. Both cannot be true, so **no**.

</details>

### Bayes' rule and total probability

#### In 30 seconds

The Law of Total Probability says: to find the chance of an outcome, split the world into cases, find the chance in each case, and add them up weighted by how common each case is. Bayes' rule turns a conditional around: from P(positive | sick) to P(sick | positive). The fastest hand method is a **frequency table**: imagine a round number of people (like 10,000) and count.

#### Rules and formulas

| Rule | Formula |
| --- | --- |
| Law of Total Probability | P(B) = P(B \| A) P(A) + P(B \| not A) P(not A) |
| General form (cases A₁, …, Aₙ that split the world) | P(B) = Σ P(B \| Aᵢ) P(Aᵢ) |
| Bayes' rule | P(A \| B) = P(B \| A) P(A) / P(B) |
| In words | P(case \| evidence) = (that case's branch) / (sum of all branches that give the evidence) |

Medical-test words: **prevalence** = P(sick). **Sensitivity** = P(positive | sick). **False-positive rate** = P(positive | healthy). **Specificity** = P(negative | healthy) = 1 − false-positive rate.

#### Worked example

**A disease affects 1% of people. The test has sensitivity 99% and false-positive rate 5%. A person tests positive. What is P(sick | positive)?**

**Method 1: frequency table, imagine 10,000 people.**

1. Sick: 1% of 10,000 = 100. Healthy: 10,000 − 100 = 9,900.
2. Sick and positive: 99% of 100 = 99. Sick and negative: 100 − 99 = 1.
3. Healthy and positive: 5% of 9,900 = 495. Healthy and negative: 9,900 − 495 = 9,405.

| | Positive | Negative | Total |
| --- | --- | --- | --- |
| Sick | 99 | 1 | 100 |
| Healthy | 495 | 9,405 | 9,900 |
| Total | 594 | 9,406 | 10,000 |

4. Look only at the "Positive" column: 594 people test positive, and 99 of them are sick.
5. P(sick | positive) = 99 / 594 = **1/6 ≈ 16.7%**.

**Method 2: probability tree.**

```
            ┌─ positive 0.99 → 0.01 × 0.99 = 0.0099
sick 0.01 ──┤
            └─ negative 0.01 → 0.01 × 0.01 = 0.0001

               ┌─ positive 0.05 → 0.99 × 0.05 = 0.0495
healthy 0.99 ──┤
               └─ negative 0.95 → 0.99 × 0.95 = 0.9405
```

1. Multiply along each branch (shown on the right).
2. Total probability of a positive: P(+) = 0.0099 + 0.0495 = 0.0594.
3. Bayes: P(sick | +) = 0.0099 / 0.0594 = 99/594 = **1/6 ≈ 16.7%**.

Both methods give the same answer. The table is just the tree multiplied by 10,000.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- The classic wrong answer is the sensitivity itself (99%). With a rare condition, most positives are false positives.
- Another wrong answer is the joint probability P(sick and +) = 0.0099. You must divide by P(+).
- Pick a population size that makes every count a whole number (100, 1,000 or 10,000).
- If the question only asks "what fraction of all tests are positive?", that is the Law of Total Probability alone: P(+) = 0.0594, no Bayes needed.
- Sanity check: when sensitivity is higher than the false-positive rate, P(sick | +) must be above the prevalence (here 16.7% > 1%) but can still be far below the sensitivity.

</div>

#### Quick self-check

1. Machine A makes 60% of parts, with 2% defective. Machine B makes 40%, with 5% defective. What is P(a random part is defective)?

<details><summary>Show answer</summary>

P(D) = 0.6 · 0.02 + 0.4 · 0.05 = 0.012 + 0.020 = **0.032**.

</details>

2. Using question 1, a part is defective. What is P(it came from machine A)?

<details><summary>Show answer</summary>

P(A | D) = 0.012 / 0.032 = 12/32 = **3/8 = 0.375**.

</details>

3. P(A) = 0.2, P(B) = 0.5 and P(B | A) = 0.75. What is P(A | B)?

<details><summary>Show answer</summary>

P(A ∩ B) = 0.75 · 0.2 = 0.15. P(A | B) = 0.15 / 0.5 = **0.3**.

</details>

### Drawing without replacement

#### In 30 seconds

"Without replacement" means each draw changes what is left in the bag, so later draws depend on earlier ones. Use a tree (multiply along branches, add the branches you want) or count with combinations. One surprising but very useful fact: **with no information about earlier draws, every single draw has the same chance of being red as the first draw.**

#### Rules and formulas

- Along a branch, multiply the conditional probabilities: P(R₁ and R₂) = P(R₁) · P(R₂ | R₁).
- To get an event that can happen several ways, add the branches (total probability).
- Symmetry: P(k-th draw is red) = (number of red) / (total), for any k, if you know nothing about the other draws.
- Counting form: P(exactly r red in n draws) = C(red, r) · C(other, n − r) / C(total, n).
- With replacement, draws are independent and the probabilities stay the same each time.

#### Worked example

<div class="lesson-note lesson-note--critical" markdown="1">

**The ball question.** A bag has 6 red and 2 blue balls. Two are drawn without replacement. What is P(second ball is red)? The answer is **3/4**. Some shared copies of the sample questions say 5/8, which is wrong.

</div>

**Method 1: tree.**

```
            ┌─ R₂  5/7 → (6/8)(5/7) = 30/56
R₁  6/8 ────┤
            └─ B₂  2/7 → (6/8)(2/7) = 12/56

            ┌─ R₂  6/7 → (2/8)(6/7) = 12/56
B₁  2/8 ────┤
            └─ B₂  1/7 → (2/8)(1/7) =  2/56
```

1. Second ball red happens on two branches: R₁R₂ and B₁R₂.
2. P(R₁R₂) = (6/8)(5/7) = 30/56.
3. P(B₁R₂) = (2/8)(6/7) = 12/56.
4. P(second red) = 30/56 + 12/56 = 42/56 = **3/4**.
5. Check: all four branches add to (30 + 12 + 12 + 2)/56 = 56/56 = 1.

**Method 2: symmetry.** Imagine shuffling all 8 balls into a row and reading off positions 1 and 2. Position 2 is just as likely as position 1 to hold any particular ball, so P(position 2 is red) = 6/8 = **3/4**.

Other results from the same tree:

- P(both red) = 30/56 = 15/28.
- P(one of each colour) = 12/56 + 12/56 = 24/56 = 3/7.
- P(second red | first red) = 5/7. This is the conditional answer, and it is a different question.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- 5/8 is a wrong answer. It comes from a mixed-up calculation, not from any correct reading of the question.
- 5/7 answers "second red **given** first red". Read whether the question tells you the first ball's colour.
- If the first ball's colour is not known, use symmetry: the answer is the same as for the first draw.
- 15/28 is P(both red), not P(second red).

</div>

#### Quick self-check

1. Same bag (6 red, 2 blue), two draws without replacement. What is P(second ball is blue)?

<details><summary>Show answer</summary>

By symmetry, 2/8 = **1/4**. Tree check: (6/8)(2/7) + (2/8)(1/7) = 12/56 + 2/56 = 14/56 = 1/4.

</details>

2. Same bag. What is P(both balls are blue)?

<details><summary>Show answer</summary>

(2/8)(1/7) = 2/56 = **1/28**.

</details>

3. A bag has 3 red and 2 blue balls. Three are drawn without replacement. What is P(the third ball is red)?

<details><summary>Show answer</summary>

By symmetry, every position has the same chance as the first: **3/5**.

</details>

### Discrete random variables

#### In 30 seconds

A random variable X assigns a number to each outcome. A discrete X is described by its **PMF** (probability mass function): a table of values x and probabilities P(X = x) that add up to 1. The **expectation** E[X] is the long-run average. The **variance** Var(X) measures spread around that average.

#### Rules and formulas

| Quantity | Formula |
| --- | --- |
| PMF condition | every P(X = x) ≥ 0 and Σ P(X = x) = 1 |
| Expectation | E[X] = Σ x · P(X = x) |
| Expectation of a function | E[g(X)] = Σ g(x) · P(X = x), e.g. E[X²] = Σ x² · P(X = x) |
| Variance (shortcut) | Var(X) = E[X²] − (E[X])² |
| Standard deviation | SD(X) = √Var(X) |
| Linearity | E[aX + b] = a E[X] + b |
| Scaling variance | Var(aX + b) = a² Var(X) (b drops out) |
| Sums (always) | E[X + Y] = E[X] + E[Y] |
| Sums (independent only) | Var(X + Y) = Var(X) + Var(Y), and Var(X − Y) = Var(X) + Var(Y) |

#### Worked example

**Example 1. X has this PMF. Find E[X], E[X²] and Var(X).**

| x | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| P(X = x) | 0.1 | 0.3 | 0.4 | 0.2 |

1. Check: 0.1 + 0.3 + 0.4 + 0.2 = 1.0.
2. E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = **1.7**.
3. E[X²] = 0(0.1) + 1(0.3) + 4(0.4) + 9(0.2) = 0 + 0.3 + 1.6 + 1.8 = **3.7**.
4. Var(X) = 3.7 − (1.7)² = 3.7 − 2.89 = **0.81**, so SD(X) = 0.9.
5. For Y = 2X − 1: E[Y] = 2(1.7) − 1 = **2.4**, and Var(Y) = 2² · 0.81 = **3.24**.

**Example 2. A fair six-sided die.**

1. E[X] = (1 + 2 + 3 + 4 + 5 + 6)/6 = 21/6 = **3.5**.
2. E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6.
3. Var(X) = 91/6 − (7/2)² = 91/6 − 49/4 = 182/12 − 147/12 = **35/12 ≈ 2.92**.
4. Two independent dice: E[sum] = 3.5 + 3.5 = 7, and Var(sum) = 35/12 + 35/12 = 35/6.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- E[X²] is not (E[X])². In Example 1 they are 3.7 and 2.89.
- Var(aX + b) = a² Var(X): square the multiplier and drop the constant. Var(−2X) = 4 Var(X), never negative.
- Var(X − Y) = Var(X) **+** Var(Y) for independent X and Y. The minus sign does not subtract variances.
- E[X + Y] = E[X] + E[Y] holds even without independence. Var(X + Y) = Var X + Var Y needs independence.
- If a PMF has a missing probability "c", solve Σ P = 1 for c first.

</div>

#### Quick self-check

1. X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. What is Var(X)?

<details><summary>Show answer</summary>

E[X] = 0.2 + 1.0 + 0.9 = 2.1. E[X²] = 1(0.2) + 4(0.5) + 9(0.3) = 0.2 + 2.0 + 2.7 = 4.9. Var(X) = 4.9 − 2.1² = 4.9 − 4.41 = **0.49**.

</details>

2. Var(X) = 2. What is Var(−4X + 7)?

<details><summary>Show answer</summary>

(−4)² · 2 = 16 · 2 = **32**. The +7 drops out.

</details>

3. X and Y are independent with Var(X) = 3 and Var(Y) = 5. What is Var(X − Y)?

<details><summary>Show answer</summary>

Var(X − Y) = Var(X) + (−1)² Var(Y) = 3 + 5 = **8**.

</details>

### Common distributions

#### In 30 seconds

A few named distributions cover almost every exam question. **Bernoulli**: one yes/no trial. **Binomial**: number of successes in n independent trials. **Geometric**: number of trials until the first success. **Poisson**: count of rare events in a fixed interval. **Uniform**: every value in a range equally likely. Know each one's PMF idea, mean and variance.

#### Rules and formulas

| Distribution | When to use | P(X = k) | Mean | Variance |
| --- | --- | --- | --- | --- |
| Bernoulli(p) | one trial, success = 1 | P(1) = p, P(0) = 1 − p | p | p(1 − p) |
| Binomial(n, p) | successes in n independent trials | C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ | np | np(1 − p) |
| Geometric(p) | trials up to and including first success | (1 − p)ᵏ⁻¹ p, k = 1, 2, … | 1/p | (1 − p)/p² |
| Poisson(λ) | count of rare events, average rate λ | e^(−λ) λᵏ / k! | λ | λ |
| Discrete Uniform on 1, …, n | n equally likely values | 1/n | (n + 1)/2 | (n² − 1)/12 |
| Continuous Uniform(a, b) | any value in [a, b] equally likely | density 1/(b − a) | (a + b)/2 | (b − a)²/12 |

#### Worked example

**Example 1. Binomial PMF. X ~ Binomial(5, 0.2). Find P(X = 2).**

1. C(5, 2) = 5 · 4 / 2 = 10.
2. pᵏ = 0.2² = 0.04.
3. (1 − p)ⁿ⁻ᵏ = 0.8³ = 0.512.
4. P(X = 2) = 10 · 0.04 · 0.512 = 0.4 · 0.512 = **0.2048**.
5. Mean = 5 · 0.2 = 1. Variance = 5 · 0.2 · 0.8 = 0.8.

**Example 2. Geometric, Poisson and Uniform.**

1. Geometric: roll a die until the first six. P(first six on roll 3) = (5/6)² (1/6) = 25/216 ≈ 0.116. Mean = 1/(1/6) = 6 rolls.
2. Poisson: λ = 2 calls per minute. P(no calls) = e^(−2) ≈ 0.135. P(exactly 1 call) = 2e^(−2) ≈ 0.271. Mean = variance = 2.
3. Uniform(2, 8): mean = (2 + 8)/2 = 5. Variance = (8 − 2)²/12 = 36/12 = 3.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Binomial needs a fixed n, independent trials and the same p each time. Drawing without replacement is **not** binomial.
- Do not forget C(n, k) in the binomial PMF. pᵏ(1 − p)ⁿ⁻ᵏ alone is the chance of one particular order.
- Binomial variance is np(1 − p), not np. Poisson is the one where mean = variance.
- Geometric: check whether the question counts trials (mean 1/p) or failures before the first success (mean (1 − p)/p).
- Bernoulli variance p(1 − p) is largest at p = 0.5, where it equals 0.25.

</div>

#### Quick self-check

1. X ~ Binomial(4, 0.5). What is P(X = 2)?

<details><summary>Show answer</summary>

C(4, 2) · 0.5² · 0.5² = 6 · (1/16) = 6/16 = **3/8**.

</details>

2. Each attempt succeeds with probability 0.25, independently. What are the mean and variance of the number of attempts up to the first success?

<details><summary>Show answer</summary>

Geometric(0.25). Mean = 1/0.25 = **4**. Variance = (1 − 0.25)/0.25² = 0.75/0.0625 = **12**.

</details>

3. X ~ Uniform(0, 12). What are E[X] and Var(X)?

<details><summary>Show answer</summary>

E[X] = (0 + 12)/2 = **6**. Var(X) = (12 − 0)²/12 = 144/12 = **12**.

</details>

### Normal distribution

#### In 30 seconds

The Normal (bell curve) distribution N(μ, σ²) is symmetric around its mean μ, and σ sets its width. To compare any Normal to the standard one, convert to a **Z-score**: how many standard deviations a value is from the mean. On the exam you rarely need a Z-table: the 68–95–99.7 rule and symmetry are usually enough.

#### Rules and formulas

| Rule | Formula or value |
| --- | --- |
| Z-score | Z = (X − μ) / σ, and Z ~ N(0, 1) |
| Back from Z | X = μ + Zσ |
| Within 1σ | P(μ − σ < X < μ + σ) ≈ 68% |
| Within 2σ | P(μ − 2σ < X < μ + 2σ) ≈ 95% |
| Within 3σ | P(μ − 3σ < X < μ + 3σ) ≈ 99.7% |
| Centre | P(Z < 0) = 0.5 |
| Symmetry | P(Z < −a) = P(Z > a) = 1 − P(Z < a) |
| Between | P(a < Z < b) = P(Z < b) − P(Z < a) |
| Sum of independent Normals | X + Y ~ N(μ₁ + μ₂, σ₁² + σ₂²) |

Pieces of the 68–95–99.7 rule (one side of the mean): 0 to 1σ ≈ 34%, 0 to 2σ ≈ 47.5%, 0 to 3σ ≈ 49.85%. Tails: beyond +1σ ≈ 16%, beyond +2σ ≈ 2.5%, beyond +3σ ≈ 0.15%.

#### Worked example

**Example 1. Exam scores are Normal with μ = 70, σ = 10. Find P(60 < X < 90).**

1. Z for 60: (60 − 70)/10 = −1.
2. Z for 90: (90 − 70)/10 = 2.
3. From −1 to 0: half of 68% = 34%.
4. From 0 to 2: half of 95% = 47.5%.
5. P(60 < X < 90) ≈ 34% + 47.5% = **81.5%**.

**Example 2. Same scores. Find P(X > 90) and P(X < 60).**

1. P(X > 90) = P(Z > 2) = (100% − 95%)/2 = **2.5%**.
2. P(X < 60) = P(Z < −1) = (100% − 68%)/2 = **16%**.
3. With a table value P(Z < 1) = 0.8413: P(Z < −1) = 1 − 0.8413 = 0.1587, which matches 16%.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Divide by σ, not σ². If the question says "variance 64", then σ = 8.
- 95% is the area **inside** ±2σ. The area above +2σ alone is 2.5%, not 5%.
- Sketch the bell, shade the region, and split it at the mean. Each half has 50%.
- A negative Z just means below the mean. Use P(Z < −a) = 1 − P(Z < a).
- When adding independent Normals, add the variances, not the standard deviations.

</div>

#### Quick self-check

1. Heights are Normal with μ = 170 cm, σ = 5 cm. What is P(165 < X < 175)?

<details><summary>Show answer</summary>

Z = (165 − 170)/5 = −1 and Z = (175 − 170)/5 = 1. Within ±1σ: **≈ 68%**.

</details>

2. Same heights. What is P(X > 180)?

<details><summary>Show answer</summary>

Z = (180 − 170)/5 = 2. P(Z > 2) = (100% − 95%)/2 = **≈ 2.5%**.

</details>

3. Given P(Z < 1.5) = 0.9332, what is P(Z < −1.5)?

<details><summary>Show answer</summary>

By symmetry, P(Z < −1.5) = 1 − 0.9332 = **0.0668**.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Redo every worked example in this lesson on paper without looking, then check your numbers.
1. Build a 10,000-person frequency table for a new test: prevalence 2%, sensitivity 90%, false-positive rate 10%. (You should get P(sick | positive) = 180 / 1,160 ≈ 15.5%.)
1. Write the mean and variance table for the six distributions from memory.
1. Work through [Khan Academy: Probability](https://www.khanacademy.org/math/statistics-probability/probability-library) for extra counting and conditional probability practice.
1. Practise: take the [Probability quiz](#/quiz/Probability) under a timer.

</div>

### Additional resources

- [Khan Academy: Probability](https://www.khanacademy.org/math/statistics-probability/probability-library) has short practice sets on counting, conditional probability and random variables.
- [Khan Academy: Random variables](https://www.khanacademy.org/math/statistics-probability/random-variables-stats-library) covers expectation, variance, binomial and geometric distributions.
- [Harvard Stat 110](https://projects.iq.harvard.edu/stat110/home) has harder practice on Bayes and expectation.
- [Seeing Theory](https://seeing-theory.brown.edu/) offers visual explanations of probability.
