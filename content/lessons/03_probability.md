### Introduction

Probability is probably about a quarter of the exam. Most questions are about counting, conditional probability, Bayes' rule, expectation and the standard distributions, and the numbers are chosen to work out cleanly by hand. This lesson is a self-contained crash course: every rule is followed by recognition cues, worked examples and quick checks, so you do not need any videos.

**Notation in plain words.** You will see these symbols all the way through:

| Symbol | Read it as | Meaning |
| --- | --- | --- |
| $P(A)$ | "probability of A" | how likely event A is, from 0 (never) to 1 (certain) |
| $P(A \mid B)$ | "probability of A given B" | how likely A is once you **know** B happened |
| $A \cap B$ | "A and B" | both happen |
| $A \cup B$ | "A or B" | at least one of them happens |
| $\binom{n}{k}$ | "n choose k" | number of ways to pick k items from n when order does not matter |
| $E[X]$ | "expected value of X" | the long-run average of X |
| $\operatorname{Var}(X)$ | "variance of X" | how spread out X is around its average |
| $\mu$, $\sigma$ | "mu", "sigma" | the mean and the standard deviation (typical distance from the mean) |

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

Roll a die. There are 6 equally likely faces, and 3 of them are even, so the chance of "even" is 3 out of 6. That is the whole idea:

$$
P(\text{event}) = \frac{\text{number of good outcomes}}{\text{total number of outcomes}}
$$

So most probability questions are really counting questions. Ask one thing first: **does order matter?** A podium (gold, silver, bronze) cares about order: use permutations $^nP_r$. A team does not: use combinations $\binom{n}{r}$.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Fundamental principle of counting](https://www.youtube.com/watch?v=HDLBCv4yyIs) · Khan Academy India
- [Formulae for permutations and combinations](https://www.youtube.com/watch?v=W7jYJTCjuko) · Khan Academy India

</div>

#### Rules and formulas

$n!$ ("n factorial") means $n \times (n-1) \times \dots \times 1$, for example $4! = 24$.

$$
^nP_r = \frac{n!}{(n-r)!} \qquad \binom{n}{r} = \frac{n!}{r!\,(n-r)!}
$$

*In words: $^nP_r$ counts ordered lists of r items from n; $\binom{n}{r}$ counts groups, which is the lists divided by the $r!$ ways to order each group.*

| Situation | Formula |
| --- | --- |
| Arrange all n distinct items | $n!$ |
| Ordered selection of r from n (order matters) | $^nP_r = \frac{n!}{(n-r)!}$ |
| Unordered selection of r from n (order does not matter) | $\binom{n}{r} = \frac{n!}{r!\,(n-r)!}$ |
| Arrangements with repeats (e.g. letters of a word) | $\frac{n!}{a!\,b!\cdots}$, where a, b, … are the repeat counts |
| "Exactly k" from groups | multiply the choices from each group, e.g. $\binom{4}{2}\binom{5}{1}$ |
| "At least one" | $1 - P(\text{none})$ |
| Exactly k successes in n fair coin tosses | $\binom{n}{k} / 2^n$ |
| Fill k slots, each from n options, repeats allowed (PINs, passwords, die rolls) | $n^k$ |
| All subsets of an n-item set | $2^n$ (each item is either in or out) |
| Non-empty subsets, or proper subsets | $2^n - 1$ (drop the empty set, or drop the full set) |
| Proper non-empty subsets | $2^n - 2$ (drop both) |

Handy values: $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \frac{n(n-1)}{2}$, $\binom{n}{r} = \binom{n}{n-r}$.

#### Spot it

- **Roles, ranks, seats or "arrange"** (swapping two people gives a different result) → order matters: use $^nP_r$ or $n!$.
- **"Committee", "team", "group", "hand of cards"** (swapping gives the same group) → order does not matter: use $\binom{n}{r}$.
- **"May repeat", "PIN", "password", "each roll"** → every slot has the full set of options: use $n^k$.
- **"At least one"** → compute $1 - P(\text{none})$. **"Exactly k of type A" from two groups** → multiply the combinations from each group.

#### Worked example

**Example 1. Exactly 2 heads in 3 tosses of a fair coin.**

**Step 1 — Count all outcomes.** Each toss has 2 results, so $2^3 = 8$: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.

**Step 2 — Count the good outcomes.** Choose which 2 of the 3 tosses are heads: $\binom{3}{2} = 3$ (HHT, HTH, THH).

**Step 3 — Divide.** $P(\text{exactly 2 heads}) = \frac{3}{8}$. **Answer: 3/8.**

**Example 2. At least one six in 4 rolls of a fair die.**

**Step 1 — Flip the question.** "At least one six" is everything except "no sixes", which is easier to count.

**Step 2 — No six in one roll.** $P = \frac{5}{6}$.

**Step 3 — No six in all 4 rolls.** The rolls are independent, so multiply: $\left(\frac{5}{6}\right)^4 = \frac{625}{1296}$.

**Step 4 — Subtract from 1.** $1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518$. **Answer: 671/1296 ≈ 0.518.**

**Example 3. Repeats allowed, and counting subsets.**

**Step 1 — Codes.** A 3-letter code uses the letters A–D, and letters may repeat. Each of the 3 slots has 4 choices, so the fundamental counting principle gives $4 \cdot 4 \cdot 4 = 4^3 = 64$. *Without repeats it would be $^4P_3 = 24$.*

**Step 2 — Subsets.** The set $\{a, b, c, d\}$ has $n = 4$ items. Each item is either in a subset or out, so there are $2^4 = 16$ subsets.

**Step 3 — Proper non-empty subsets.** Remove the empty set $\varnothing$ and the full set itself: $16 - 2 = 14$. **Answer: 64 codes and 14 subsets.**

**Example 4. From 5 people, (a) choose a president, secretary and treasurer; (b) choose a 3-person team.**

**Step 1 — Roles are ordered.** Swapping two officers gives a different result: $^5P_3 = 5 \cdot 4 \cdot 3 = 60$.

**Step 2 — A team is unordered.** Each team of 3 appears as $3! = 6$ ordered lists, so divide: $\binom{5}{3} = 60 / 6 = 10$. **Answer: 60 officer line-ups and 10 teams.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- $^nP_r = \binom{n}{r} \cdot r!$. If you counted ordered lists but the question is about groups, divide by $r!$.
- "At least one" is almost always fastest as $1 - P(\text{none})$. Do not add up the cases one by one.
- Do not add probabilities of "at least one" across trials: P(at least one six in 4 rolls) is not $4 \cdot \frac{1}{6} = \frac{2}{3}$.
- For "exactly k of type A and the rest of type B", use $\binom{\#A}{k}\binom{\#B}{\text{rest}} \big/ \binom{\text{total}}{\text{chosen}}$.
- Repeated letters: "BOOK" has $4!/2! = 12$ distinct arrangements, not 24.
- Repeats allowed means $n^k$, not $^nP_k$ or $\binom{n}{k}$. The base is the number of options per slot, and the power is the number of slots.
- "Proper" removes the full set, and "non-empty" removes $\varnothing$. Read which ones the question excludes: $2^n$, $2^n - 1$ or $2^n - 2$.

</div>

#### Quick self-check

1. *Warm-up.* How many distinct ways can you arrange the letters of "BOOK"?

<details><summary>Show answer</summary>

**Step 1 — Arrange as if all letters were different.** $4! = 24$.

**Step 2 — Remove double counts.** Swapping the two O's gives the same word, so divide by $2! = 2$: $24 / 2 = 12$. **Answer: 12.**

</details>

2. *Warm-up.* A fair coin is tossed 4 times. What is P(at least one head)?

<details><summary>Show answer</summary>

**Step 1 — No heads at all.** $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$.

**Step 2 — Subtract from 1.** $1 - \frac{1}{16} = \frac{15}{16}$. **Answer: 15/16.**

</details>

3. *Warm-up.* A fair coin is tossed 4 times. What is P(exactly 1 head)?

<details><summary>Show answer</summary>

**Step 1 — Where is the head?** $\binom{4}{1} = 4$ choices.

**Step 2 — Divide by all outcomes.** $\frac{4}{2^4} = \frac{4}{16} = \frac{1}{4}$. **Answer: 1/4.**

</details>

4. *Warm-up.* A set has 5 elements. How many proper non-empty subsets does it have?

<details><summary>Show answer</summary>

**Step 1 — All subsets.** $2^5 = 32$.

**Step 2 — Remove the empty set and the full set.** $32 - 2 = 30$. **Answer: 30.**

</details>

5. *Exam level.* A 4-person team is chosen at random from 5 men and 3 women. What is P(the team has exactly 2 women)?

<details><summary>Show answer</summary>

**Step 1 — All teams.** $\binom{8}{4} = 70$.

**Step 2 — Good teams.** Pick 2 of the 3 women and 2 of the 5 men: $\binom{3}{2}\binom{5}{2} = 3 \times 10 = 30$.

**Step 3 — Divide.** $\frac{30}{70} = \frac{3}{7} \approx 0.43$. **Answer: 3/7.**

</details>

### Conditional probability and independence

#### In 30 seconds

Suppose a friend rolls a die and tells you "it is above 3". Now only 4, 5, 6 are possible, and the chance it is even becomes 2 out of 3. That is conditional probability: $P(A \mid B)$, read "probability of A **given** B", means we already know B happened, so the world shrinks to B and we count only the part of A inside it.

Two events are **independent** when knowing one does not change the chance of the other (two separate coin tosses). Two events are **mutually exclusive** when they cannot both happen (one die showing 1 and 6). These are different ideas, and the exam likes to mix them up.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Calculating conditional probability](https://www.youtube.com/watch?v=6xPkG2pA-TU) · Khan Academy
- [Compound probability of independent events](https://www.youtube.com/watch?v=xSc4oLA9e8o) · Khan Academy

</div>

#### Rules and formulas

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0
$$

*In words: of the times B happens, what fraction also have A?*

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

*In words: add both, then take away the overlap, because you counted it twice.*

| Rule | Formula |
| --- | --- |
| Conditional probability | $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, with $P(B) > 0$ |
| Multiplication rule | $P(A \cap B) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A)$ |
| Independence | $P(A \cap B) = P(A)\,P(B)$, equivalently $P(A \mid B) = P(A)$ |
| Union (addition) rule | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |
| Mutually exclusive | $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$ |
| Complement | $P(\text{not } A) = 1 - P(A)$ |
| Union of independent events | $P(A \cup B) = 1 - (1 - P(A))(1 - P(B))$ |

**Mutually exclusive versus independent:** if $P(A) > 0$ and $P(B) > 0$ and A, B are mutually exclusive, then $P(A \cap B) = 0$ but $P(A)\,P(B) > 0$, so they are **not** independent. Knowing A happened tells you B did not.

#### Spot it

- **"Given that", "knowing that", "if we learn that"** → shrink the world to the given event and divide: $P(A \cap B) / P(B)$.
- **The stem says "independent"** → multiply for "and"; for "or" use $1 - (1 - P(A))(1 - P(B))$.
- **"Cannot both happen", "mutually exclusive", "disjoint"** → the overlap is 0, so add for "or". Such events are dependent.
- **"Are A and B independent?"** → compute both $P(A \cap B)$ and $P(A)\,P(B)$ and compare. Never decide from the story alone.

#### Worked example

**Example 1. Roll one fair die. A = "even" = {2, 4, 6}, B = "greater than 3" = {4, 5, 6}.**

**Step 1 — Single probabilities.** $P(A) = \frac{3}{6} = \frac{1}{2}$ and $P(B) = \frac{3}{6} = \frac{1}{2}$.

**Step 2 — The overlap.** $A \cap B = \{4, 6\}$, so $P(A \cap B) = \frac{2}{6} = \frac{1}{3}$.

**Step 3 — Condition on B.** $P(A \mid B) = \frac{1/3}{1/2} = \frac{2}{3}$. *Check by counting: inside B = {4, 5, 6}, two of three are even.*

**Step 4 — Independence check.** $P(A)\,P(B) = \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4} \neq \frac{1}{3}$, so A and B are **not independent**.

**Step 5 — Union.** $P(A \cup B) = \frac{1}{2} + \frac{1}{2} - \frac{1}{3} = \frac{2}{3}$. Check by listing: $A \cup B = \{2, 4, 5, 6\}$, which is $\frac{4}{6} = \frac{2}{3}$. **Answer: $P(A \mid B) = 2/3$, A and B are not independent, and $P(A \cup B) = 2/3$.**

**Example 2. $P(A) = 0.3$ and $P(B) = 0.5$. Find $P(A \cup B)$ if they are independent, and if they are mutually exclusive.**

**Step 1 — If A and B are independent.** $P(A \cap B) = 0.3 \times 0.5 = 0.15$, so $P(A \cup B) = 0.3 + 0.5 - 0.15 = 0.65$.

**Step 2 — If A and B are mutually exclusive.** $P(A \cap B) = 0$, so $P(A \cup B) = 0.3 + 0.5 = 0.8$. **Answer: 0.65 if independent, 0.8 if mutually exclusive.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- $P(A \mid B)$ is not $P(B \mid A)$. $P(\text{positive} \mid \text{sick})$ and $P(\text{sick} \mid \text{positive})$ can be wildly different (see Bayes below).
- Mutually exclusive events with non-zero probabilities are **dependent**. An option saying "mutually exclusive, so independent" is wrong.
- Do not forget to subtract $P(A \cap B)$ in the union rule. A union above 1 is a sure sign of this mistake.
- For independent events, $P(A \cup B) = 1 - (1 - P(A))(1 - P(B))$ is often the quickest route.
- Independent events can still both happen; mutually exclusive events never do.

</div>

#### Quick self-check

1. *Warm-up.* $P(A \cap B) = 0.2$ and $P(B) = 0.5$. What is $P(A \mid B)$?

<details><summary>Show answer</summary>

**Step 1 — Divide the overlap by the given event.** $P(A \mid B) = \frac{0.2}{0.5} = 0.4$. **Answer: 0.4.**

</details>

2. *Warm-up.* A and B are independent with $P(A) = 0.3$ and $P(B) = 0.5$. What is $P(A \cup B)$?

<details><summary>Show answer</summary>

**Step 1 — Overlap (independent, so multiply).** $P(A \cap B) = 0.3 \times 0.5 = 0.15$.

**Step 2 — Union rule.** $P(A \cup B) = 0.3 + 0.5 - 0.15 = 0.65$. **Answer: 0.65.** (Or: $1 - 0.7 \times 0.5 = 1 - 0.35 = 0.65$.)

</details>

3. *Warm-up.* $P(A) = 0.3$ and $P(B) = 0.4$. Can A and B be both mutually exclusive and independent?

<details><summary>Show answer</summary>

**Step 1 — What each needs.** Mutually exclusive needs $P(A \cap B) = 0$. Independent needs $P(A \cap B) = 0.3 \times 0.4 = 0.12$.

**Step 2 — Compare.** The overlap cannot be both 0 and 0.12. **Answer: no.**

</details>

4. *Exam level.* In a class, 60% of students take maths, 50% take physics and 30% take both. A student is picked who takes physics. What is P(they take maths)? Are "maths" and "physics" independent?

<details><summary>Show answer</summary>

**Step 1 — Condition on physics.** $P(M \mid Ph) = \frac{P(M \cap Ph)}{P(Ph)} = \frac{0.3}{0.5} = 0.6$.

**Step 2 — Compare with the unconditional chance.** $P(M) = 0.6$ too, so knowing "physics" changes nothing.

**Step 3 — Confirm with the product rule.** $P(M)\,P(Ph) = 0.6 \times 0.5 = 0.3 = P(M \cap Ph)$. **Answer: 0.6, and yes, they are independent.**

</details>

### Bayes' rule and total probability

#### In 30 seconds

Picture 10,000 people taking a medical test. Some are sick, most are healthy, and the test makes mistakes both ways. Two questions come up:

- **Law of Total Probability:** how many test positive overall? Split the crowd into cases (sick, healthy), count the positives in each case, and add.
- **Bayes' rule:** of everyone who tests positive, what fraction is actually sick? It turns $P(\text{positive} \mid \text{sick})$ around into $P(\text{sick} \mid \text{positive})$.

The fastest hand method is a **frequency table**: imagine a round number of people and count.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Bayes theorem, the geometry of changing beliefs](https://www.youtube.com/watch?v=HZGCoVF3YvM) · 3Blue1Brown
- [The medical test paradox, and redesigning Bayes' rule](https://www.youtube.com/watch?v=lG4VkPoG3ko) · 3Blue1Brown

</div>

#### Rules and formulas

$$
P(B) = P(B \mid A)\,P(A) + P(B \mid \text{not } A)\,P(\text{not } A)
$$

*In words: total positives = positives among the sick + positives among the healthy.*

$$
P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}
$$

*In words: of everyone who tests positive, what fraction is actually sick? (Sick positives divided by all positives.)*

| Rule | Formula |
| --- | --- |
| Law of Total Probability | $P(B) = P(B \mid A)\,P(A) + P(B \mid \text{not } A)\,P(\text{not } A)$ |
| General form (cases $A_1, \dots, A_n$ that split the world) | $P(B) = \sum_i P(B \mid A_i)\,P(A_i)$ |
| Bayes' rule | $P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$ |
| In words | $P(\text{case} \mid \text{evidence}) = \frac{\text{that case's branch}}{\text{sum of all branches that give the evidence}}$ |

The symbol $\sum$ ("sigma") just means "add up over all cases".

Medical-test words: **prevalence** (or base rate) = $P(\text{sick})$. **Sensitivity** = $P(\text{positive} \mid \text{sick})$. **False-positive rate** = $P(\text{positive} \mid \text{healthy})$. **Specificity** = $P(\text{negative} \mid \text{healthy})$ = 1 − false-positive rate.

#### Spot it

- **"Given a positive test (a flagged email, a defective part), what is the chance of the condition (spam, machine A)?"** → this is Bayes. The question reverses the direction of the rates you were given, so the answer is **not** the sensitivity. Divide the true positives by **all** positives.
- **The stem gives a base rate (1% are sick, 60% come from machine A) plus a rate inside each group** → imagine 1,000 or 10,000 items and build a frequency table.
- **"What fraction of all tests are positive?" or "P(a random part is defective)"** → Law of Total Probability only: add the branches and stop. Do not divide.
- **Rare condition (base rate of a few %)** → expect an answer far below the sensitivity. An option equal to the sensitivity, or to the base rate, is a trap.

#### Worked example

**Example 1. A disease affects 1% of people. The test has sensitivity 99% and false-positive rate 5%. A person tests positive. What is $P(\text{sick} \mid \text{positive})$? (Frequency table: imagine 10,000 people.)**

**Step 1 — Split by health.** Sick: 1% of 10,000 = 100. Healthy: 10,000 − 100 = 9,900.

**Step 2 — Split the sick by test result.** Positive: 99% of 100 = 99. Negative: 100 − 99 = 1.

**Step 3 — Split the healthy by test result.** Positive: 5% of 9,900 = 495. Negative: 9,900 − 495 = 9,405.

| | Positive | Negative | Total |
| --- | --- | --- | --- |
| Sick | 99 | 1 | 100 |
| Healthy | 495 | 9,405 | 9,900 |
| Total | 594 | 9,406 | 10,000 |

**Step 4 — Keep only the positives.** 594 people test positive (that is the Law of Total Probability: 99 + 495), and 99 of them are sick.

**Step 5 — Divide.** $P(\text{sick} \mid \text{positive}) = \frac{99}{594} = \frac{1}{6} \approx 16.7\%$. **Answer: 1/6 ≈ 16.7%.** *Why so low: the healthy group is 99 times bigger, so even a 5% error rate there produces 5 times more positives than the sick group.*

**Example 2. The same test, solved with a probability tree.**

```
            ┌─ positive 0.99 → 0.01 × 0.99 = 0.0099
sick 0.01 ──┤
            └─ negative 0.01 → 0.01 × 0.01 = 0.0001

               ┌─ positive 0.05 → 0.99 × 0.05 = 0.0495
healthy 0.99 ──┤
               └─ negative 0.95 → 0.99 × 0.95 = 0.9405
```

**Step 1 — Multiply along each branch** (shown on the right).

**Step 2 — Total probability of a positive.** $P(+) = 0.0099 + 0.0495 = 0.0594$.

**Step 3 — Bayes.** $P(\text{sick} \mid +) = \frac{0.0099}{0.0594} = \frac{99}{594} = \frac{1}{6} \approx 16.7\%$. **Answer: 1/6 ≈ 16.7%, the same as the table.**

The table is just the tree multiplied by 10,000.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- The classic wrong answer is the sensitivity itself (99%). With a rare condition, most positives are false positives.
- Another wrong answer is the joint probability $P(\text{sick and } +) = 0.0099$. You must divide by $P(+)$.
- Pick a population size that makes every count a whole number (100, 1,000 or 10,000).
- If the question only asks "what fraction of all tests are positive?", that is the Law of Total Probability alone: $P(+) = 0.0594$, no Bayes needed.
- Sanity check: when sensitivity is higher than the false-positive rate, $P(\text{sick} \mid +)$ must be above the prevalence (here 16.7% > 1%) but can still be far below the sensitivity.

</div>

#### Quick self-check

1. *Warm-up.* Machine A makes 60% of parts, with 2% defective. Machine B makes 40%, with 5% defective. What is P(a random part is defective)?

<details><summary>Show answer</summary>

**Step 1 — Defects from each machine.** A: $0.6 \times 0.02 = 0.012$. B: $0.4 \times 0.05 = 0.020$.

**Step 2 — Add.** $P(D) = 0.012 + 0.020 = 0.032$. **Answer: 0.032.** (Picture 1,000 parts: 12 bad from A, 20 bad from B, 32 bad in total.)

</details>

2. *Exam level.* Using question 1, a part is defective. What is P(it came from machine A)?

<details><summary>Show answer</summary>

**Step 1 — A's share of the defects.** $P(A \mid D) = \frac{0.012}{0.032} = \frac{12}{32} = \frac{3}{8} = 0.375$. **Answer: 3/8 = 0.375.** (Of 32 bad parts, 12 came from A.)

</details>

3. *Warm-up.* $P(A) = 0.2$, $P(B) = 0.5$ and $P(B \mid A) = 0.75$. What is $P(A \mid B)$?

<details><summary>Show answer</summary>

**Step 1 — The overlap.** $P(A \cap B) = P(B \mid A)\,P(A) = 0.75 \times 0.2 = 0.15$.

**Step 2 — Divide by P(B).** $P(A \mid B) = \frac{0.15}{0.5} = 0.3$. **Answer: 0.3.**

</details>

4. *Exam level.* 10% of loan applicants will default. A risk model flags 80% of those who will default and 20% of those who will not. An applicant is flagged. What is P(they will default)?

<details><summary>Show answer</summary>

**Step 1 — Imagine 1,000 applicants.** 100 will default and 900 will not.

**Step 2 — Count the flags.** Defaulters flagged: 80% of 100 = 80. Non-defaulters flagged: 20% of 900 = 180. All flagged: 80 + 180 = 260.

**Step 3 — Divide.** $P(\text{default} \mid \text{flagged}) = \frac{80}{260} = \frac{4}{13} \approx 31\%$. **Answer: 4/13 ≈ 31%,** far below the 80% the model catches.

</details>

### Drawing without replacement

#### In 30 seconds

Take sweets from a jar without putting them back. Each sweet you take changes what is left, so later draws depend on earlier ones. That is "without replacement". Use a tree (multiply along branches, add the branches you want) or count with combinations.

One surprising but very useful fact: **if you know nothing about the earlier draws, every single draw has the same chance of being red as the first draw.** Shuffle a deck and the second card is just as likely to be an ace as the first.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Drawing cards without replacement](https://www.youtube.com/watch?v=6CvJ2GJ6HHU) · Josiah Hartley

</div>

#### Rules and formulas

- Along a branch, multiply the conditional probabilities: $P(R_1 \text{ and } R_2) = P(R_1)\,P(R_2 \mid R_1)$. ($R_1$ means "first ball red", $R_2$ "second ball red".)
- To get an event that can happen several ways, add the branches (total probability).
- Symmetry: $P(k\text{-th draw is red}) = \frac{\text{number of red}}{\text{total}}$, for any k, if you know nothing about the other draws.
- Counting form: $P(\text{exactly } r \text{ red in } n \text{ draws}) = \frac{\binom{\text{red}}{r}\binom{\text{other}}{n-r}}{\binom{\text{total}}{n}}$.
- With replacement, draws are independent and the probabilities stay the same each time.

#### Spot it

- **"Without replacement" and a question about a later draw, with nothing said about earlier draws** → symmetry: the answer equals the first-draw chance.
- **"Given that the first ball was red"** → this is conditional: remove that ball and recount what is left (5 red out of 7).
- **"Both red", "exactly r of one colour"** → multiply along one branch, or use the combinations ratio $\binom{\text{red}}{r}\binom{\text{other}}{n-r} / \binom{\text{total}}{n}$.
- **"With replacement" or "put back"** → draws are independent with the same chance each time, so Binomial rules apply.

#### Worked example

<div class="lesson-note lesson-note--critical" markdown="1">

**The ball question.** A bag has 6 red and 2 blue balls. Two are drawn without replacement. What is P(second ball is red)? The answer is **3/4**. Some shared copies of the sample questions say 5/8, which is wrong.

</div>

**Example 1. 6 red and 2 blue balls, two draws without replacement. Find P(second ball is red) with a tree.**

```
            ┌─ R₂  5/7 → (6/8)(5/7) = 30/56
R₁  6/8 ────┤
            └─ B₂  2/7 → (6/8)(2/7) = 12/56

            ┌─ R₂  6/7 → (2/8)(6/7) = 12/56
B₁  2/8 ────┤
            └─ B₂  1/7 → (2/8)(1/7) =  2/56
```

**Step 1 — Find the branches with a red second ball.** There are two: $R_1R_2$ and $B_1R_2$.

**Step 2 — Red then red.** $\frac{6}{8} \cdot \frac{5}{7} = \frac{30}{56}$. *Why 5/7: one red is gone, so 5 red are left out of 7 balls.*

**Step 3 — Blue then red.** $\frac{2}{8} \cdot \frac{6}{7} = \frac{12}{56}$. *All 6 red are still there, out of 7 balls.*

**Step 4 — Add the branches.** $\frac{30}{56} + \frac{12}{56} = \frac{42}{56} = \frac{3}{4}$.

**Step 5 — Check.** All four branches add to $\frac{30 + 12 + 12 + 2}{56} = \frac{56}{56} = 1$. **Answer: 3/4.**

**Example 2. The same question, solved by symmetry.**

**Step 1 — Shuffle.** Imagine shuffling all 8 balls into a row and reading off positions 1 and 2.

**Step 2 — Compare positions.** Position 2 is just as likely as position 1 to hold any particular ball, so $P(\text{position 2 is red}) = \frac{6}{8}$. **Answer: 3/4.**

Other results from the same tree:

- P(both red) $= \frac{30}{56} = \frac{15}{28}$.
- P(one of each colour) $= \frac{12}{56} + \frac{12}{56} = \frac{24}{56} = \frac{3}{7}$.
- P(second red | first red) $= \frac{5}{7}$. This is the conditional answer, and it is a different question.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- 5/8 is a wrong answer. It comes from a mixed-up calculation, not from any correct reading of the question.
- 5/7 answers "second red **given** first red". Read whether the question tells you the first ball's colour.
- If the first ball's colour is not known, use symmetry: the answer is the same as for the first draw.
- 15/28 is P(both red), not P(second red).

</div>

#### Quick self-check

1. *Warm-up.* Same bag (6 red, 2 blue), two draws without replacement. What is P(second ball is blue)?

<details><summary>Show answer</summary>

**Step 1 — Symmetry.** Same as the first draw: $\frac{2}{8} = \frac{1}{4}$.

**Step 2 — Tree check.** $\frac{6}{8} \cdot \frac{2}{7} + \frac{2}{8} \cdot \frac{1}{7} = \frac{12}{56} + \frac{2}{56} = \frac{14}{56} = \frac{1}{4}$. **Answer: 1/4.**

</details>

2. *Warm-up.* Same bag. What is P(both balls are blue)?

<details><summary>Show answer</summary>

**Step 1 — Multiply along the blue-blue branch.** $\frac{2}{8} \cdot \frac{1}{7} = \frac{2}{56} = \frac{1}{28}$. **Answer: 1/28.**

</details>

3. *Warm-up.* A bag has 3 red and 2 blue balls. Three are drawn without replacement. What is P(the third ball is red)?

<details><summary>Show answer</summary>

**Step 1 — Symmetry.** Nothing is known about draws 1 and 2, so the third draw is like the first: $\frac{3}{5}$. **Answer: 3/5.**

</details>

4. *Exam level.* A box has 4 good and 2 faulty bulbs. Three are taken without replacement. What is P(exactly one is faulty)?

<details><summary>Show answer</summary>

**Step 1 — All ways to take 3 of 6.** $\binom{6}{3} = 20$.

**Step 2 — Good ways.** 1 of the 2 faulty and 2 of the 4 good: $\binom{2}{1}\binom{4}{2} = 2 \times 6 = 12$.

**Step 3 — Divide.** $\frac{12}{20} = \frac{3}{5}$. **Answer: 3/5.** *Not Binomial: without replacement the chance changes after each draw.*

</details>

### Discrete random variables

#### In 30 seconds

Think of a game: you win 0, 1, 2 or 3 points with certain chances. The number of points, X, is a **random variable**: a number that depends on chance. Its **PMF** (probability mass function) is just the table of possible values and their chances, and the chances add up to 1.

The **expectation** $E[X]$ is your average score if you played thousands of times. The **variance** $\operatorname{Var}(X)$ measures how far scores typically land from that average (squared). The **standard deviation** is its square root, back in the original units.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Expected value and variance of discrete random variables](https://www.youtube.com/watch?v=OvTEhNL96v0) · jbstatistics

</div>

#### Rules and formulas

$$
E[X] = \sum_x x \cdot P(X = x)
$$

*In words: multiply each value by its chance, then add. It is a weighted average.*

$$
\operatorname{Var}(X) = E[X^2] - (E[X])^2
$$

*In words: average of the squares minus the square of the average.*

| Quantity | Formula |
| --- | --- |
| PMF condition | every $P(X = x) \ge 0$ and $\sum_x P(X = x) = 1$ |
| Expectation | $E[X] = \sum_x x \cdot P(X = x)$ |
| Expectation of a function | $E[g(X)] = \sum_x g(x) \cdot P(X = x)$, e.g. $E[X^2] = \sum_x x^2 \cdot P(X = x)$ |
| Variance (shortcut) | $\operatorname{Var}(X) = E[X^2] - (E[X])^2$ |
| Standard deviation | $\operatorname{SD}(X) = \sqrt{\operatorname{Var}(X)}$ |
| Linearity | $E[aX + b] = a\,E[X] + b$ |
| Scaling variance | $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$ (b drops out) |
| Sums (always) | $E[X + Y] = E[X] + E[Y]$ |
| Sums (independent only) | $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$, and $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ |

*Why b drops out of the variance: adding a constant shifts every value by the same amount, so the spread does not change.*

#### Spot it

- **A table of values and chances with an unknown "c"** → solve "all chances add to 1" for c before anything else.
- **"Expected value", "average winnings", "long-run average"** → $\sum x \cdot P(X = x)$.
- **"Variance" or "standard deviation" of a table** → find $E[X]$ and $E[X^2]$, then subtract. Take the square root only if SD is asked.
- **"$aX + b$", "$-X$", "$X - Y$"** → use the rules, not the table: square the multiplier, drop the constant, and add variances of independent variables.

#### Worked example

**Example 1. X has this PMF. Find $E[X]$, $E[X^2]$ and $\operatorname{Var}(X)$.**

| x | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $P(X = x)$ | 0.1 | 0.3 | 0.4 | 0.2 |

**Step 1 — Check it is a valid PMF.** $0.1 + 0.3 + 0.4 + 0.2 = 1.0$.

**Step 2 — Expectation.** $E[X] = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7$.

**Step 3 — Average of the squares.** Square the values (0, 1, 4, 9), keep the same chances: $E[X^2] = 0(0.1) + 1(0.3) + 4(0.4) + 9(0.2) = 0 + 0.3 + 1.6 + 1.8 = 3.7$.

**Step 4 — Variance.** $\operatorname{Var}(X) = 3.7 - 1.7^2 = 3.7 - 2.89 = 0.81$, so $\operatorname{SD}(X) = \sqrt{0.81} = 0.9$.

**Step 5 — Transform.** For $Y = 2X - 1$: $E[Y] = 2(1.7) - 1 = 2.4$, and $\operatorname{Var}(Y) = 2^2 \times 0.81 = 3.24$. **Answer: $E[X] = 1.7$, $E[X^2] = 3.7$, $\operatorname{Var}(X) = 0.81$; for $Y$, mean 2.4 and variance 3.24.**

**Example 2. A fair six-sided die. Find the mean and variance of one roll, and of the sum of two rolls.**

**Step 1 — Expectation.** $E[X] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{21}{6} = 3.5$.

**Step 2 — Average of the squares.** $E[X^2] = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6}$.

**Step 3 — Variance.** $\operatorname{Var}(X) = \frac{91}{6} - \left(\frac{7}{2}\right)^2 = \frac{91}{6} - \frac{49}{4} = \frac{182}{12} - \frac{147}{12} = \frac{35}{12} \approx 2.92$.

**Step 4 — Two independent dice.** $E[\text{sum}] = 3.5 + 3.5 = 7$, and $\operatorname{Var}(\text{sum}) = \frac{35}{12} + \frac{35}{12} = \frac{35}{6}$. **Answer: one die has mean 3.5 and variance 35/12 ≈ 2.92; the sum has mean 7 and variance 35/6 ≈ 5.83.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- $E[X^2]$ is not $(E[X])^2$. In Example 1 they are 3.7 and 2.89.
- $\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)$: square the multiplier and drop the constant. $\operatorname{Var}(-2X) = 4 \operatorname{Var}(X)$, never negative.
- $\operatorname{Var}(X - Y) = \operatorname{Var}(X)$ **+** $\operatorname{Var}(Y)$ for independent X and Y. The minus sign does not subtract variances.
- $E[X + Y] = E[X] + E[Y]$ holds even without independence. $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ needs independence.
- If a PMF has a missing probability "c", solve $\sum P = 1$ for c first.

</div>

#### Quick self-check

1. *Exam level.* X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. What is $\operatorname{Var}(X)$?

<details><summary>Show answer</summary>

**Step 1 — Expectation.** $E[X] = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1$.

**Step 2 — Average of the squares.** $E[X^2] = 1(0.2) + 4(0.5) + 9(0.3) = 0.2 + 2.0 + 2.7 = 4.9$.

**Step 3 — Variance.** $4.9 - 2.1^2 = 4.9 - 4.41 = 0.49$. **Answer: 0.49.**

</details>

2. *Warm-up.* $\operatorname{Var}(X) = 2$. What is $\operatorname{Var}(-4X + 7)$?

<details><summary>Show answer</summary>

**Step 1 — Square the multiplier, drop the constant.** $(-4)^2 \times 2 = 16 \times 2 = 32$. **Answer: 32.**

</details>

3. *Warm-up.* X and Y are independent with $\operatorname{Var}(X) = 3$ and $\operatorname{Var}(Y) = 5$. What is $\operatorname{Var}(X - Y)$?

<details><summary>Show answer</summary>

**Step 1 — Treat $-Y$ as $(-1) \cdot Y$.** Its variance is $(-1)^2 \operatorname{Var}(Y) = 5$.

**Step 2 — Add.** $\operatorname{Var}(X - Y) = 3 + 5 = 8$. **Answer: 8.**

</details>

### Common distributions

#### In 30 seconds

A few named patterns cover almost every exam question. Match the story to the name:

- **Bernoulli:** one yes/no trial (one free throw).
- **Binomial:** number of successes in n independent trials (free throws made out of 10).
- **Geometric:** number of trials until the first success (rolls until the first six).
- **Poisson:** count of rare events in a fixed time (calls per minute).
- **Uniform:** every value in a range equally likely (a fair die).

Know each one's probability rule, mean and variance. Here p is the chance of success on one trial, and λ ("lambda") is the average count.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [The binomial distribution and test](https://www.youtube.com/watch?v=J8jNoF-K8E8) · StatQuest
- [An introduction to the Poisson distribution](https://www.youtube.com/watch?v=jmqZG6roVqU) · jbstatistics

</div>

#### Rules and formulas

$$
P(X = k) = \binom{n}{k}\, p^k (1-p)^{n-k}
$$

*In words (Binomial): pick which k trials succeed, times the chance of one such pattern (k successes and n − k failures).*

| Distribution | When to use | $P(X = k)$ | Mean | Variance |
| --- | --- | --- | --- | --- |
| Bernoulli(p) | one trial, success = 1 | $P(1) = p$, $P(0) = 1 - p$ | $p$ | $p(1-p)$ |
| Binomial(n, p) | successes in n independent trials | $\binom{n}{k} p^k (1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric(p) | trials up to and including first success | $(1-p)^{k-1} p$, $k = 1, 2, \dots$ | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ |
| Poisson(λ) | count of rare events, average rate λ | $\frac{e^{-\lambda} \lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Discrete Uniform on 1, …, n | n equally likely values | $\frac{1}{n}$ | $\frac{n+1}{2}$ | $\frac{n^2-1}{12}$ |
| Continuous Uniform(a, b) | any value in [a, b] equally likely | density $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |

The notation $X \sim \text{Binomial}(n, p)$ just means "X follows the Binomial pattern with these numbers".

#### Spot it

- **A fixed number of independent tries n, same chance p, "how many succeed"** → Binomial. Use $\binom{n}{k}p^k(1-p)^{n-k}$, mean $np$.
- **"Until the first success", "how many tries are needed"** → Geometric. Check whether it counts trials (mean $1/p$) or failures (mean $(1-p)/p$).
- **"On average λ per minute / hour / page", count in an interval, no fixed n** → Poisson.
- **"Equally likely anywhere between a and b"** → Uniform: mean is the midpoint, variance $(b-a)^2/12$.

#### Worked example

**Example 1. Binomial PMF. $X \sim \text{Binomial}(5, 0.2)$. Find $P(X = 2)$.**

**Step 1 — Which 2 of the 5 trials succeed?** $\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$.

**Step 2 — Chance of 2 successes.** $p^k = 0.2^2 = 0.04$.

**Step 3 — Chance of 3 failures.** $(1-p)^{n-k} = 0.8^3 = 0.512$.

**Step 4 — Multiply.** $P(X = 2) = 10 \times 0.04 \times 0.512 = 0.4 \times 0.512 = 0.2048$.

**Step 5 — Mean and variance.** Mean $= 5 \times 0.2 = 1$. Variance $= 5 \times 0.2 \times 0.8 = 0.8$. **Answer: $P(X = 2) = 0.2048$, mean 1, variance 0.8.**

**Example 2. Geometric, Poisson and Uniform.**

**Step 1 — Geometric: roll a die until the first six.** First six on roll 3 means "not six, not six, six": $\left(\frac{5}{6}\right)^2 \cdot \frac{1}{6} = \frac{25}{216} \approx 0.116$. Mean $= \frac{1}{1/6} = 6$ rolls.

**Step 2 — Poisson: λ = 2 calls per minute.** $P(\text{no calls}) = e^{-2} \approx 0.135$. $P(\text{exactly 1 call}) = 2e^{-2} \approx 0.271$. Mean = variance = 2.

**Step 3 — Uniform(2, 8).** Mean $= \frac{2 + 8}{2} = 5$. Variance $= \frac{(8 - 2)^2}{12} = \frac{36}{12} = 3$. **Answer: 25/216 ≈ 0.116; $e^{-2} \approx 0.135$ and $2e^{-2} \approx 0.271$; mean 5 and variance 3.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Binomial needs a fixed n, independent trials and the same p each time. Drawing without replacement is **not** binomial.
- Do not forget $\binom{n}{k}$ in the binomial PMF. $p^k(1-p)^{n-k}$ alone is the chance of one particular order.
- Binomial variance is $np(1-p)$, not $np$. Poisson is the one where mean = variance.
- Geometric: check whether the question counts trials (mean $\frac{1}{p}$) or failures before the first success (mean $\frac{1-p}{p}$).
- Bernoulli variance $p(1-p)$ is largest at $p = 0.5$, where it equals 0.25.

</div>

#### Quick self-check

1. *Warm-up.* $X \sim \text{Binomial}(4, 0.5)$. What is $P(X = 2)$?

<details><summary>Show answer</summary>

**Step 1 — Orderings.** $\binom{4}{2} = 6$.

**Step 2 — One ordering.** $0.5^2 \times 0.5^2 = \frac{1}{16}$.

**Step 3 — Multiply.** $6 \times \frac{1}{16} = \frac{6}{16} = \frac{3}{8}$. **Answer: 3/8.**

</details>

2. *Exam level.* Each attempt succeeds with probability 0.25, independently. What are the mean and variance of the number of attempts up to the first success?

<details><summary>Show answer</summary>

**Step 1 — Name it.** Attempts until the first success: Geometric(0.25).

**Step 2 — Mean.** $\frac{1}{0.25} = 4$.

**Step 3 — Variance.** $\frac{1 - 0.25}{0.25^2} = \frac{0.75}{0.0625} = 12$. **Answer: mean 4, variance 12.**

</details>

3. *Warm-up.* $X \sim \text{Uniform}(0, 12)$. What are $E[X]$ and $\operatorname{Var}(X)$?

<details><summary>Show answer</summary>

**Step 1 — Mean is the midpoint.** $E[X] = \frac{0 + 12}{2} = 6$.

**Step 2 — Variance.** $\operatorname{Var}(X) = \frac{(12 - 0)^2}{12} = \frac{144}{12} = 12$. **Answer: 6 and 12.**

</details>

4. *Exam level.* A help desk gets 3 calls per hour on average. What is P(at most 1 call in a given hour)? Use $e^{-3} \approx 0.0498$.

<details><summary>Show answer</summary>

**Step 1 — Name it.** A count of events at an average rate, with no fixed n: Poisson(3).

**Step 2 — The two cases.** $P(0) = e^{-3}$ and $P(1) = 3e^{-3}$.

**Step 3 — Add.** $P(X \le 1) = 4e^{-3} \approx 4 \times 0.0498 \approx 0.199$. **Answer: ≈ 0.20.**

</details>

### Normal distribution

#### In 30 seconds

Heights, exam scores and measurement errors often pile up in a bell shape: most values near the middle, fewer far out, the same on both sides. That is the Normal distribution $N(\mu, \sigma^2)$. The mean $\mu$ is the centre of the bell; the standard deviation $\sigma$ sets its width.

To compare any value with the bell, ask "how many standard deviations from the mean is it?" That number is the **Z-score**. On the exam you rarely need a Z-table: the 68–95–99.7 rule and symmetry are usually enough.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [The normal distribution, clearly explained](https://www.youtube.com/watch?v=rzFX5NWojp0) · StatQuest

</div>

#### Rules and formulas

$$
Z = \frac{X - \mu}{\sigma}
$$

*In words: how far from the average, measured in standard deviations. Z = 2 means "two SDs above average".*

| Rule | Formula or value |
| --- | --- |
| Z-score | $Z = \frac{X - \mu}{\sigma}$, and $Z \sim N(0, 1)$ |
| Back from Z | $X = \mu + Z\sigma$ |
| Within 1σ | $P(\mu - \sigma < X < \mu + \sigma) \approx 68\%$ |
| Within 2σ | $P(\mu - 2\sigma < X < \mu + 2\sigma) \approx 95\%$ |
| Within 3σ | $P(\mu - 3\sigma < X < \mu + 3\sigma) \approx 99.7\%$ |
| Centre | $P(Z < 0) = 0.5$ |
| Symmetry | $P(Z < -a) = P(Z > a) = 1 - P(Z < a)$ |
| Between | $P(a < Z < b) = P(Z < b) - P(Z < a)$ |
| Sum of independent Normals | $X + Y \sim N(\mu_1 + \mu_2,\ \sigma_1^2 + \sigma_2^2)$ |

Pieces of the 68–95–99.7 rule (one side of the mean): 0 to 1σ ≈ 34%, 0 to 2σ ≈ 47.5%, 0 to 3σ ≈ 49.85%. Tails: beyond +1σ ≈ 16%, beyond +2σ ≈ 2.5%, beyond +3σ ≈ 0.15%.

#### Spot it

- **Mean and SD given, and the cut-offs are a whole number of SDs from the mean** → use the 68–95–99.7 rule; no table needed.
- **"Variance" given instead of SD** → take the square root before computing Z.
- **One table value such as $P(Z < 1.5)$, but the question asks about $-1.5$ or "above"** → use symmetry and $1 - P$.
- **"Sum of two independent Normal variables"** → add the means and add the variances (not the SDs).

#### Worked example

**Example 1. Exam scores are Normal with $\mu = 70$, $\sigma = 10$. Find $P(60 < X < 90)$.**

**Step 1 — Z for 60.** $\frac{60 - 70}{10} = -1$ (one SD below).

**Step 2 — Z for 90.** $\frac{90 - 70}{10} = 2$ (two SDs above).

**Step 3 — Split at the mean, left part.** From −1 to 0: half of 68% = 34%.

**Step 4 — Right part.** From 0 to 2: half of 95% = 47.5%.

**Step 5 — Add.** $P(60 < X < 90) \approx 34\% + 47.5\% = 81.5\%$. **Answer: ≈ 81.5%.**

**Example 2. Same scores. Find $P(X > 90)$ and $P(X < 60)$.**

**Step 1 — Above 90.** $P(X > 90) = P(Z > 2) = \frac{100\% - 95\%}{2} = 2.5\%$. *Why halve: the 5% outside ±2σ is split equally between the two tails.*

**Step 2 — Below 60.** $P(X < 60) = P(Z < -1) = \frac{100\% - 68\%}{2} = 16\%$.

**Step 3 — Table check.** With $P(Z < 1) = 0.8413$: $P(Z < -1) = 1 - 0.8413 = 0.1587$, which matches 16%. **Answer: $P(X > 90) \approx 2.5\%$ and $P(X < 60) \approx 16\%$.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Divide by $\sigma$, not $\sigma^2$. If the question says "variance 64", then $\sigma = 8$.
- 95% is the area **inside** ±2σ. The area above +2σ alone is 2.5%, not 5%.
- Sketch the bell, shade the region, and split it at the mean. Each half has 50%.
- A negative Z just means below the mean. Use $P(Z < -a) = 1 - P(Z < a)$.
- When adding independent Normals, add the variances, not the standard deviations.

</div>

#### Quick self-check

1. *Warm-up.* Heights are Normal with $\mu = 170$ cm, $\sigma = 5$ cm. What is $P(165 < X < 175)$?

<details><summary>Show answer</summary>

**Step 1 — Z-scores.** $\frac{165 - 170}{5} = -1$ and $\frac{175 - 170}{5} = 1$.

**Step 2 — Within ±1σ.** **Answer: ≈ 68%.**

</details>

2. *Warm-up.* Same heights. What is $P(X > 180)$?

<details><summary>Show answer</summary>

**Step 1 — Z-score.** $\frac{180 - 170}{5} = 2$.

**Step 2 — One tail.** $P(Z > 2) = \frac{100\% - 95\%}{2} \approx 2.5\%$. **Answer: ≈ 2.5%.**

</details>

3. *Warm-up.* Given $P(Z < 1.5) = 0.9332$, what is $P(Z < -1.5)$?

<details><summary>Show answer</summary>

**Step 1 — Mirror image.** The area below −1.5 equals the area above +1.5: $P(Z < -1.5) = 1 - 0.9332 = 0.0668$. **Answer: 0.0668.**

</details>

4. *Exam level.* Bag weights are Normal with mean 500 g and variance 400 g². About what fraction of bags weigh between 480 g and 560 g?

<details><summary>Show answer</summary>

**Step 1 — SD, not variance.** $\sigma = \sqrt{400} = 20$ g.

**Step 2 — Z-scores.** $\frac{480 - 500}{20} = -1$ and $\frac{560 - 500}{20} = 3$.

**Step 3 — Split at the mean.** From −1 to 0: about 34%. From 0 to 3: about 49.85%.

**Step 4 — Add.** $34\% + 49.85\% \approx 83.85\%$. **Answer: about 84%.**

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Redo every worked example in this lesson on paper without looking, then check your numbers.
1. Build a 10,000-person frequency table for a new test: prevalence 2%, sensitivity 90%, false-positive rate 10%. (You should get $P(\text{sick} \mid \text{positive}) = 180 / 1{,}160 \approx 15.5\%$.)
1. Write the mean and variance table for the six distributions from memory.
1. Work through [Khan Academy: Probability](https://www.khanacademy.org/math/statistics-probability/probability-library) for extra counting and conditional probability practice.
1. Practise: take the [Probability quiz](#/quiz/Probability) under a timer.

</div>

### Additional resources

- [Khan Academy: Probability](https://www.khanacademy.org/math/statistics-probability/probability-library) has short practice sets on counting, conditional probability and random variables.
- [Khan Academy: Random variables](https://www.khanacademy.org/math/statistics-probability/random-variables-stats-library) covers expectation, variance, binomial and geometric distributions.
- [Harvard Stat 110](https://projects.iq.harvard.edu/stat110/home) has harder practice on Bayes and expectation.
- [Seeing Theory](https://seeing-theory.brown.edu/) offers visual explanations of probability.
