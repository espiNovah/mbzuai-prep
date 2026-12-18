### Introduction

Probability is probably about a quarter of the exam. Most questions are about counting, conditional probability or expectation, and the numbers are chosen to work out cleanly by hand.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Counting with permutations and combinations.
- Conditional probability, independence and Bayes' rule.
- Expectation and variance rules.
- The common distributions and their mean and variance.

### Counting

- nPr = n! / (n − r)! counts ordered selections. nCr = n! / (r!(n − r)!) counts unordered ones.
- "Exactly k of one kind": multiply the combinations for each group, for example C(4, 2) · C(5, 1).
- "At least one" = 1 − P(none).
- Exactly 2 heads in 3 tosses: C(3, 2) / 2³ = **3/8**.

### Conditional probability and Bayes

- P(A | B) = P(A ∩ B) / P(B).
- Independent events: P(A ∩ B) = P(A) · P(B).
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- Total probability: P(B) = Σ P(B | Aᵢ) P(Aᵢ).
- Bayes' rule: P(A | B) = P(B | A) P(A) / P(B). With a rare condition, a positive test usually still means a low probability of having it.

### Drawing without replacement

<div class="lesson-note lesson-note--critical" markdown="1">

#### The ball question

A bag has 6 red and 2 blue balls, and two are drawn without replacement. P(second is red) = (6/8)(5/7) + (2/8)(6/7) = 42/56 = **3/4**. By symmetry, any single draw is as likely to be red as the first one, with no other information. Some copies of the sample questions say 5/8, which is wrong.

</div>

### Expectation and variance

- E[aX + b] = aE[X] + b. Var(aX + b) = a² Var(X): the constant drops out and the scale is squared.
- Var(X) = E[X²] − (E[X])².
- For independent X and Y, Var(X + Y) = Var X + Var Y.
- A fair die has E[X] = 3.5.

### Distributions

| Distribution | Mean | Variance |
| --- | --- | --- |
| Bernoulli(p) | p | p(1 − p) |
| Binomial(n, p) | np | np(1 − p) |
| Geometric(p), trials to first success | 1/p | (1 − p)/p² |
| Poisson(λ) | λ | λ |
| Uniform(a, b) | (a + b)/2 | (b − a)²/12 |
| Normal(μ, σ²) | μ | σ² |

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Work through [Khan Academy: Probability](https://www.khanacademy.org/math/statistics-probability/probability-library) for counting and conditional probability.
1. Practise: take the [Probability quiz](#/quiz/Probability) under a timer.

</div>

### Knowledge check

- [Why is P(second ball red) = 3/4 and not 5/8?](#drawing-without-replacement)
- [What is Var(3X + 2) if Var(X) = 4?](#expectation-and-variance)
- [What are the mean and variance of a Binomial(10, 0.3)?](#distributions)

### Additional resources

- [Harvard Stat 110](https://projects.iq.harvard.edu/stat110/home) has harder practice on Bayes and expectation.
- [Seeing Theory](https://seeing-theory.brown.edu/) offers visual explanations of probability.
