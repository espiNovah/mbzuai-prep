### Introduction

MBZUAI's official entry-exam guidelines list **Machine Learning** as an exam area for MSc Computer Science applicants, and two of the six official sample questions are ML: one asks about linear versus logistic regression, the other asks what gradient descent differentiates the loss with respect to (the weights). The level is introductory. You need the core ideas and some quick arithmetic, not proofs. Every number in this lesson can be worked out by hand in under a minute.

**Notation in plain words.** You will see these symbols all the way through:

| Symbol | Read it as | Meaning |
| --- | --- | --- |
| $x$ | "x" | an input (a feature), for example a house's size |
| $y$ | "y" | the true answer (the label), for example its real price |
| $\hat{y}$ | "y-hat" | the model's prediction |
| $w$, $b$ | "weight", "bias" | the numbers the model learns |
| $L$ | "loss" | one number that says how wrong the model is; smaller is better |
| $\eta$ | "eta" | the learning rate: how big a step gradient descent takes |
| $\frac{\partial L}{\partial w}$ | "dL by dw" | how fast the loss changes when you nudge the weight |
| TP, FP, FN, TN | "true positive" etc. | the four cells of the confusion matrix |

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Types of machine learning: supervised, unsupervised and reinforcement learning; regression versus classification; linear versus logistic regression; k-means versus k-NN.
- Loss and gradient descent: mean squared error, the update rule with numbers, and the learning rate.
- Overfitting and generalisation: train, validation and test sets; reading over- and underfitting from scores; fixes; bias and variance; data leakage.
- Evaluation metrics: the confusion matrix, accuracy, precision, recall, F1, and why accuracy misleads on imbalanced data.

### Types of machine learning

#### In 30 seconds

**Supervised learning** learns from examples that come with the right answer (labels). **Unsupervised learning** gets no labels and looks for structure, such as groups (clusters). **Reinforcement learning** learns by trial and error from rewards. Inside supervised learning, **regression** predicts a number and **classification** predicts a category. **Linear regression** predicts a continuous number. **Logistic regression** predicts a class probability through the sigmoid, so it is a **classifier**, despite its name.

<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [A gentle introduction to machine learning](https://www.youtube.com/watch?v=Gv9_4yMHFhI) · StatQuest
- [Linear regression, clearly explained](https://www.youtube.com/watch?v=nk2CQITm_eo) · StatQuest
- [Logistic regression](https://www.youtube.com/watch?v=yIYKR4sgzI8) · StatQuest
- [K-means clustering](https://www.youtube.com/watch?v=4b5d3muPQmA) · StatQuest
- [K-nearest neighbors, clearly explained](https://www.youtube.com/watch?v=HVXime0nQeI) · StatQuest

</div>

#### Rules and formulas

| Idea | Rule |
| --- | --- |
| Supervised | Training data has inputs **and** labels. Examples: spam filter, house-price model |
| Unsupervised | Inputs only, no labels. Examples: clustering customers (k-means), reducing dimensions (PCA) |
| Reinforcement | An agent acts, gets rewards, and learns a policy. Examples: game playing, robot control |
| Regression | The target is a **number** on a continuous scale (price, temperature) |
| Classification | The target is a **category** (spam / not spam, digit 0–9) |
| Linear regression | $\hat{y} = w x + b$, usually trained with the MSE loss |
| Logistic regression | $p = \sigma(w x + b)$ with $\sigma(z) = \dfrac{1}{1 + e^{-z}}$. Trained with the cross-entropy (log) loss |
| Sigmoid facts | $\sigma(0) = 0.5$; $\sigma(z) > 0.5$ when $z > 0$; the output is always between 0 and 1 |
| Decision rule | Predict class 1 when $p \ge 0.5$, which is the same as $z = wx + b \ge 0$ |
| k-means | **Unsupervised** clustering: k = number of clusters |
| k-NN | **Supervised** classifier (or regressor): k = number of neighbours that vote |

*In words:* logistic regression first computes the same straight-line score $z = wx + b$ as linear regression, then squashes it into a probability between 0 and 1.

#### Spot it

- **"Labelled", "historical outcomes", "we know the correct answer for past cases"** → supervised. **"No labels", "find groups", "segment", "discover structure"** → unsupervised (often k-means clustering).
- **The target is a quantity with units (dollars, °C, minutes)** → regression. **The target is yes/no or one of a fixed set** → classification, even when the model outputs a probability.
- **"Logistic regression" in the options** → treat it as a classifier. Its output is a probability; the 0.5 threshold turns it into a class.
- **"k" with "clusters"** → k-means (unsupervised). **"k" with "neighbours" or "vote"** → k-NN (supervised).

#### Worked example

**Example 1. A logistic regression model has $w = 2$ and $b = -1$. Classify the inputs $x = 1$ and $x = 0$.**

**Step 1 — Score for $x = 1$.** $z = 2 \cdot 1 - 1 = 1$.

**Step 2 — Sigmoid.** $\sigma(1) = \frac{1}{1 + e^{-1}} \approx 0.73$. That is above 0.5, so predict class 1.

**Step 3 — Score for $x = 0$.** $z = 2 \cdot 0 - 1 = -1$, and $\sigma(-1) \approx 0.27$. That is below 0.5, so predict class 0.

**Step 4 — Shortcut.** You only need the sign of $z$: positive means class 1, negative means class 0. **Answer: $x = 1$ → class 1 (p ≈ 0.73); $x = 0$ → class 0 (p ≈ 0.27).**

**Example 2. Name the task type for each: (a) predict a flat's monthly rent, (b) flag a transaction as fraud or not, (c) group news articles by theme with no tags.**

**Step 1 — Check for labels.** (a) and (b) learn from past cases with known answers, so they are supervised. (c) has no tags, so it is unsupervised.

**Step 2 — Number or category?** Rent is a number, so (a) is regression. Fraud / not fraud is a category, so (b) is classification.

**Step 3 — Pick the method.** (a) linear regression, (b) logistic regression, (c) k-means clustering. **Answer: (a) supervised regression, (b) supervised classification, (c) unsupervised clustering.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Logistic regression is used for **classification**, despite its name.
- A classifier that outputs a probability (like 0.83) is still a classifier. The number is a confidence, not the target.
- k-means and k-NN share the letter k and nothing else: k-means is unsupervised clustering, k-NN is supervised prediction.
- "Predict a rating from 1 to 5 stars" can be either; read the options. If they treat it as an ordered number, it is regression.
- For the official sample "which statement is true?", **both** "linear predicts continuous" and "logistic predicts categorical" are true, so pick "both".

</div>

#### Quick self-check

1. *Warm-up.* A logistic regression model gives $z = wx + b = 0$ for some input. What probability does it output, and what class?

<details><summary>Show answer</summary>

**Step 1 — Sigmoid at zero.** $\sigma(0) = \frac{1}{1 + e^{0}} = \frac{1}{2} = 0.5$.

**Step 2 — Threshold.** With the rule "class 1 when $p \ge 0.5$", it predicts class 1, but it sits exactly on the decision boundary. **Answer: 0.5, on the boundary.**

</details>

2. *Warm-up.* A bank has customer records but no labels, and wants to find groups of similar customers. Supervised or unsupervised? Which algorithm fits?

<details><summary>Show answer</summary>

**Step 1 — Labels?** None, so it is unsupervised.

**Step 2 — Goal.** "Find groups" is clustering. **Answer: unsupervised; k-means clustering.**

</details>

3. *Exam level.* A hospital wants to predict whether a patient will be readmitted within 30 days (yes/no) from past records with known outcomes. Which model is the most natural first choice: linear regression, logistic regression, k-means or PCA?

<details><summary>Show answer</summary>

**Step 1 — Labels?** Past outcomes are known, so it is supervised. That rules out k-means and PCA, which are unsupervised.

**Step 2 — Number or category?** Readmitted yes/no is a category, so it is classification. That rules out linear regression.

**Step 3 — Pick.** Logistic regression outputs a probability of "yes" and thresholds it. **Answer: logistic regression.**

</details>

### Loss and gradient descent

#### In 30 seconds

A **loss function** turns "how wrong is the model?" into one number. For regression the usual loss is the **mean squared error (MSE)**: the average of the squared errors. **Gradient descent** lowers the loss step by step: compute the slope of the loss with respect to each **weight**, then move each weight a small step **against** the slope. The step size is the **learning rate** $\eta$. Too large and it overshoots; too small and it crawls.

<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Gradient descent, step by step](https://www.youtube.com/watch?v=sDv4f4s2SB8) · StatQuest
- [Gradient descent, how neural networks learn](https://www.youtube.com/watch?v=IHZwWFHWa-w) · 3Blue1Brown

</div>

#### Rules and formulas

| Idea | Rule |
| --- | --- |
| Error of one example | $e_i = \hat{y}_i - y_i$ |
| Mean squared error | $\text{MSE} = \dfrac{1}{n}\sum_{i=1}^{n} (\hat{y}_i - y_i)^2$ |
| Gradient descent update | $w \leftarrow w - \eta \, \dfrac{\partial L}{\partial w}$ |
| What is differentiated | The loss, with respect to the **weights** (and bias). Not the inputs, not the activations |
| Useful derivative | $\frac{d}{dw}(w - a)^2 = 2(w - a)$; for $L = (wx - y)^2$, $\frac{\partial L}{\partial w} = 2(wx - y)\,x$ |
| Learning rate too large | Steps overshoot the minimum; the loss oscillates or grows (diverges) |
| Learning rate too small | The loss falls, but very slowly |
| Stopping | Stop when the loss stops improving, or after a fixed number of steps (epochs) |

*In words:* MSE squares each error (so big misses count a lot and signs cancel out), then averages. The update says: find which way the loss goes up, and step a little the other way.

#### Spot it

- **"Derivative / gradient taken with respect to …"** → the **weights** (the parameters you change). Inputs are fixed data.
- **A loss formula, a starting $w$ and an $\eta$** → one update: differentiate, plug in, then $w - \eta \cdot \text{gradient}$. Watch the minus sign.
- **"Loss oscillates / explodes / becomes NaN"** → learning rate too large. **"Loss decreases but painfully slowly"** → learning rate too small.
- **A list of predictions and true values** → MSE: subtract, square, average. Do not forget to divide by $n$.

#### Worked example

**Example 1. One step of gradient descent on $L(w) = (w - 3)^2$, starting at $w = 0$ with $\eta = 0.1$.**

**Step 1 — Gradient.** $\frac{dL}{dw} = 2(w - 3) = 2(0 - 3) = -6$.

**Step 2 — Update.** $w \leftarrow 0 - 0.1 \cdot (-6) = 0.6$.

**Step 3 — Check the loss fell.** Before: $(0 - 3)^2 = 9$. After: $(0.6 - 3)^2 = 5.76$. The weight moved toward the minimum at 3. **Answer: $w = 0.6$.**

**Step 4 — Too large a learning rate.** With $\eta = 1.1$: $w \leftarrow 0 - 1.1 \cdot (-6) = 6.6$. That is 3.6 away from 3, further than the starting distance of 3, so the steps diverge.

```python
w, eta = 0.0, 0.1
grad = 2 * (w - 3)
w = w - eta * grad
print(grad, round(w, 2), round((w - 3) ** 2, 2))  # -6.0 0.6 5.76
```

**Example 2. A model $\hat{y} = wx$ (no bias) sees one example $x = 2$, $y = 6$. Loss $L = (wx - y)^2$. Start at $w = 1$ with $\eta = 0.05$.**

**Step 1 — Prediction and error.** $\hat{y} = 1 \cdot 2 = 2$, so the error is $2 - 6 = -4$ and the loss is $16$.

**Step 2 — Gradient with respect to $w$.** $\frac{\partial L}{\partial w} = 2(wx - y)\,x = 2 \cdot (-4) \cdot 2 = -16$.

**Step 3 — Update.** $w \leftarrow 1 - 0.05 \cdot (-16) = 1 + 0.8 = 1.8$.

**Step 4 — Check.** New prediction $1.8 \cdot 2 = 3.6$, new loss $(3.6 - 6)^2 = 5.76$, down from 16. **Answer: $w = 1.8$.**

**Example 3. Predictions $\hat{y} = (2, 4, 6)$, true values $y = (3, 4, 8)$. Find the MSE.**

**Step 1 — Errors.** $2 - 3 = -1$, $4 - 4 = 0$, $6 - 8 = -2$.

**Step 2 — Square.** $1, 0, 4$.

**Step 3 — Average.** $\frac{1 + 0 + 4}{3} = \frac{5}{3} \approx 1.67$. **Answer: 5/3 ≈ 1.67.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- The derivative is with respect to the **weights**, not the inputs or the activations (official sample question).
- The update uses a **minus** sign: you step against the gradient. A negative gradient therefore **increases** $w$.
- Forgetting the factor 2 from the square is the most common arithmetic slip: $\frac{d}{dw}(w - 3)^2 = 2(w - 3)$, not $(w - 3)$.
- MSE averages squared errors. The mean of the plain errors can be 0 even for a bad model, because positive and negative errors cancel.
- A smaller learning rate does not give a better final model by itself; it only takes smaller steps.

</div>

#### Quick self-check

1. *Warm-up.* $L(w) = (w - 5)^2$, $w = 2$ and $\eta = 0.25$. What is $w$ after one step?

<details><summary>Show answer</summary>

**Step 1 — Gradient.** $2(2 - 5) = -6$.

**Step 2 — Update.** $w \leftarrow 2 - 0.25 \cdot (-6) = 2 + 1.5 = 3.5$. **Answer: 3.5.**

</details>

2. *Warm-up.* The training loss keeps rising and oscillating from one step to the next. What is the likely cause?

<details><summary>Show answer</summary>

**Step 1 — Read the symptom.** Rising, jumping loss means each step overshoots the minimum. **Answer: the learning rate is too large.**

</details>

3. *Exam level.* $L(w) = (w + 1)^2$, $w = 3$ and $\eta = 0.25$. What is $w$ after **two** steps?

<details><summary>Show answer</summary>

**Step 1 — First gradient.** $2(3 + 1) = 8$, so $w \leftarrow 3 - 0.25 \cdot 8 = 1$.

**Step 2 — Second gradient.** $2(1 + 1) = 4$, so $w \leftarrow 1 - 0.25 \cdot 4 = 0$.

**Step 3 — Sanity check.** The minimum is at $w = -1$, and $w$ moved 3 → 1 → 0, getting closer each time. **Answer: 0.**

</details>

### Overfitting and generalisation

#### In 30 seconds

A model is only useful if it does well on **new** data. That is **generalisation**. **Overfitting** means the model memorised the training data, noise included: training score high, test score much lower. **Underfitting** means the model is too simple to capture the pattern: both scores low. To measure this honestly you split the data into **training** (fit the weights), **validation** (choose settings) and **test** (one final, untouched check).

<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Bias and variance](https://www.youtube.com/watch?v=EuBBz3bI-aA) · StatQuest
- [Cross validation](https://www.youtube.com/watch?v=fSytzGwwBVw) · StatQuest
- [Regularization part 1: ridge (L2) regression](https://www.youtube.com/watch?v=Q81RR3yKn30) · StatQuest

</div>

#### Rules and formulas

| Situation | Training score | Validation / test score | Fix |
| --- | --- | --- | --- |
| Overfitting (high variance) | High | Much lower (big gap) | More data, regularisation, simpler model, fewer features, early stopping, dropout |
| Underfitting (high bias) | Low | Low (small gap) | More flexible model, more or better features, less regularisation, train longer |
| Good fit | High | Close to training | Keep it |

| Idea | Rule |
| --- | --- |
| Train / validation / test | Typical split 70/15/15 or 80/10/10. Fit on train, tune on validation, report on test **once** |
| Cross-validation | Split the training data into k folds; train on k − 1, validate on the remaining one, rotate, average |
| Bias | Error from wrong, too-simple assumptions. A straight line through a curve has high bias |
| Variance | Error from being too sensitive to the exact training set. A wiggly curve through every point has high variance |
| Bias–variance trade-off | More complex models lower bias but raise variance. The best model sits in between |
| Regularisation | Add a penalty on large weights to the loss, e.g. L2: $L + \lambda \sum w_j^2$. Bigger $\lambda$ → simpler model |
| Data leakage | Information from the validation/test data gets into training. Scores look great, real performance does not |

*In words:* the gap between training and test scores measures overfitting; the level of the training score measures underfitting.

#### Spot it

- **Training score ≫ test score (e.g. 99% vs 60%)** → overfitting; fixes reduce complexity or add data.
- **Both scores low and close together** → underfitting; fixes add complexity. "More data" does little here.
- **"Which model would you choose?" with a table of scores** → pick by **validation** score, never by training score.
- **"Normalised / selected features using the whole dataset before splitting", "tuned on the test set", "duplicates across splits"** → data leakage; the test score is too optimistic.

#### Worked example

**Example 1. Three polynomial models are fitted to the same data. Which is overfitting, which is underfitting, and which would you choose?**

| Model | Train accuracy | Validation accuracy |
| --- | --- | --- |
| Degree 1 | 0.62 | 0.60 |
| Degree 3 | 0.90 | 0.88 |
| Degree 12 | 0.99 | 0.70 |

**Step 1 — Look at the levels.** Degree 1 is low on both (0.62, 0.60), so it underfits: high bias.

**Step 2 — Look at the gaps.** Degree 12 has a gap of $0.99 - 0.70 = 0.29$, so it overfits: high variance.

**Step 3 — Choose by validation.** Degree 3 has the highest validation score (0.88) and a small gap (0.02). **Answer: degree 1 underfits, degree 12 overfits, choose degree 3.**

**Example 2. You have 2,000 labelled examples and use a 70/15/15 split. Before splitting, you scale every feature using the mean and standard deviation of all 2,000 rows. What is wrong?**

**Step 1 — Sizes.** Train $0.70 \cdot 2000 = 1400$, validation $300$, test $300$.

**Step 2 — Spot the leak.** The scaling used the mean of the test rows, so the training step "saw" the test data.

**Step 3 — Fix.** Split first, compute the mean and standard deviation on the 1,400 training rows only, then apply those same numbers to validation and test. **Answer: data leakage; fit preprocessing on the training set only.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- 99% training and 60% test points to overfitting. Low accuracy on both points to underfitting.
- "Collect more data" helps overfitting, not underfitting. "Use a bigger model" helps underfitting but makes overfitting worse.
- Increasing regularisation ($\lambda$) fights overfitting; too much of it causes underfitting.
- Tuning hyperparameters on the test set is a form of leakage. The test set is opened once, at the end.
- High bias = underfitting; high variance = overfitting. Do not swap them.

</div>

#### Quick self-check

1. *Warm-up.* A model scores 99% on training data and 60% on test data. What is happening?

<details><summary>Show answer</summary>

**Step 1 — Gap.** $99 - 60 = 39$ points between train and test, which is large.

**Step 2 — Diagnose.** A high training score with a big gap is overfitting (high variance). **Answer: overfitting.**

</details>

2. *Warm-up.* Training accuracy 58%, test accuracy 56%. Name the problem and one fix.

<details><summary>Show answer</summary>

**Step 1 — Level and gap.** Both are low and close, so the model cannot even fit the training data.

**Step 2 — Fix.** Underfitting (high bias). Use a more flexible model, add features, reduce regularisation or train longer. **Answer: underfitting; e.g. a more flexible model.**

</details>

3. *Exam level.* A team tries 20 learning rates and reports the one with the best **test** accuracy, 94%. On new data from the same source the model gets 88%. Which explains the drop best: underfitting, a too-small learning rate, tuning on the test set, or too much training data?

<details><summary>Show answer</summary>

**Step 1 — What did the test set do?** It was used to choose among 20 settings, so it acted as a validation set.

**Step 2 — Consequence.** Picking the best of 20 on the same data rewards lucky noise, so 94% is optimistic.

**Step 3 — Pick.** The new-data score of 88% is the honest one. **Answer: tuning on the test set (a form of data leakage).** They should tune on a validation set and keep the test set untouched.

</details>

### Evaluation metrics

#### In 30 seconds

For a yes/no classifier, every prediction lands in one of four cells: **true positive (TP)**, **false positive (FP)**, **false negative (FN)** or **true negative (TN)**. Together they form the **confusion matrix**. **Accuracy** is the fraction right overall. **Precision** asks "of the ones I flagged, how many were right?" **Recall** asks "of the real positives, how many did I find?" **F1** combines the two. On **imbalanced** data (few positives), accuracy can look excellent while the model finds nothing.

<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [The confusion matrix](https://www.youtube.com/watch?v=Kdsp6soqA7o) · StatQuest
- [Sensitivity and specificity](https://www.youtube.com/watch?v=vP06aMoz4v8) · StatQuest

</div>

#### Rules and formulas

| | Predicted positive | Predicted negative |
| --- | --- | --- |
| **Actually positive** | TP | FN (a miss) |
| **Actually negative** | FP (a false alarm) | TN |

| Metric | Formula | In words |
| --- | --- | --- |
| Accuracy | $\dfrac{TP + TN}{TP + FP + FN + TN}$ | fraction of all predictions that are right |
| Precision | $\dfrac{TP}{TP + FP}$ | of the items predicted positive, how many really are |
| Recall (sensitivity, TPR) | $\dfrac{TP}{TP + FN}$ | of the real positives, how many were found |
| Specificity (TNR) | $\dfrac{TN}{TN + FP}$ | of the real negatives, how many were correctly cleared |
| F1 score | $\dfrac{2PR}{P + R} = \dfrac{2\,TP}{2\,TP + FP + FN}$ | harmonic mean of precision $P$ and recall $R$ |

*In words:* precision's denominator is a **column** (everything you flagged); recall's denominator is a **row** (everything that really is positive). F1 is high only when both precision and recall are high.

#### Spot it

- **"Of those predicted / flagged / retrieved, how many were correct"** → precision. **"Of all actual cases, how many were caught"** → recall.
- **"Missing a case is very costly" (disease screening, fraud)** → maximise recall. **"False alarms are costly" (spam filter deleting real mail)** → maximise precision.
- **"Balance precision and recall" or "single score for an imbalanced problem"** → F1.
- **"99% of examples are negative" plus a high accuracy** → suspicious; compute recall. A model that always says "negative" gets 99% accuracy and 0 recall.

#### Worked example

**Example 1. A spam filter is tested on 1,000 emails. TP = 40, FP = 10, FN = 20, TN = 930. Find accuracy, precision, recall and F1.**

**Step 1 — Check the total.** $40 + 10 + 20 + 930 = 1000$. Good.

**Step 2 — Accuracy.** $\frac{40 + 930}{1000} = 0.97$.

**Step 3 — Precision.** $\frac{40}{40 + 10} = \frac{40}{50} = 0.8$.

**Step 4 — Recall.** $\frac{40}{40 + 20} = \frac{40}{60} \approx 0.667$.

**Step 5 — F1.** $\frac{2 \cdot 40}{2 \cdot 40 + 10 + 20} = \frac{80}{110} \approx 0.727$. Same as $\frac{2 \cdot 0.8 \cdot 0.667}{0.8 + 0.667}$. **Answer: accuracy 0.97, precision 0.8, recall ≈ 0.67, F1 ≈ 0.73.**

*Note:* accuracy (0.97) looks much better than the filter really is: it misses a third of the spam.

**Example 2. 1,000 patients, 10 of them sick. A "model" always predicts "healthy". Find accuracy and recall.**

**Step 1 — Fill the matrix.** It never predicts positive, so TP = 0 and FP = 0. The 10 sick patients are all FN = 10. The 990 healthy ones are TN = 990.

**Step 2 — Accuracy.** $\frac{0 + 990}{1000} = 0.99$.

**Step 3 — Recall.** $\frac{0}{0 + 10} = 0$. **Answer: 99% accuracy, 0 recall.** This is why accuracy misleads on imbalanced data.

**Example 3. TP = 8, FP = 2, FN = 4. Find precision and recall.**

**Step 1 — Precision.** $\frac{8}{8 + 2} = 0.8$.

**Step 2 — Recall.** $\frac{8}{8 + 4} = \frac{8}{12} \approx 0.67$. **Answer: precision 0.8, recall ≈ 0.67.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Precision and recall share the numerator TP; only the denominator differs. FP goes with precision, FN goes with recall.
- To catch every positive (for example, in disease screening), prioritise **recall**. To avoid false alarms (for example, in spam filtering), prioritise **precision**.
- F1 is the **harmonic** mean, not the plain average: precision 1.0 and recall 0.0 give F1 = 0, not 0.5.
- Raising the decision threshold usually raises precision and lowers recall; lowering it does the opposite.
- Always check that the four cells add up to the stated total before computing anything.

</div>

#### Quick self-check

1. *Warm-up.* TP = 6, FP = 6 and FN = 2. What are the precision and the recall?

<details><summary>Show answer</summary>

**Step 1 — Precision.** $\frac{6}{6 + 6} = 0.5$.

**Step 2 — Recall.** $\frac{6}{6 + 2} = 0.75$. **Answer: precision 0.5, recall 0.75.**

</details>

2. *Warm-up.* Using the numbers from item 1, what is F1?

<details><summary>Show answer</summary>

**Step 1 — Formula with counts.** $\frac{2 \cdot 6}{2 \cdot 6 + 6 + 2} = \frac{12}{20} = 0.6$.

**Step 2 — Check with P and R.** $\frac{2 \cdot 0.5 \cdot 0.75}{0.5 + 0.75} = \frac{0.75}{1.25} = 0.6$. **Answer: 0.6.**

</details>

3. *Exam level.* A fraud model is tested on 100 transactions: TP = 45, FN = 5, FP = 15, TN = 35. Which is larger, its precision or its recall, and what is its accuracy?

<details><summary>Show answer</summary>

**Step 1 — Precision.** $\frac{45}{45 + 15} = \frac{45}{60} = 0.75$.

**Step 2 — Recall.** $\frac{45}{45 + 5} = \frac{45}{50} = 0.9$.

**Step 3 — Accuracy.** $\frac{45 + 35}{100} = 0.8$. **Answer: recall (0.9) is larger than precision (0.75); accuracy is 0.8.**

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Redo every worked example in this lesson on paper without looking, then check your numbers.
1. Do three gradient descent steps by hand for $L(w) = (w - 4)^2$, $w = 0$ and $\eta = 0.1$. You should get $w = 0.8$, then $1.44$, then $1.952$.
1. For each of these, write "supervised or unsupervised" and "regression, classification or clustering": predicting exam scores, detecting spam, grouping songs by sound, predicting whether a loan defaults.
1. Make up your own confusion matrix with 100 items and compute accuracy, precision, recall and F1. Then change it so accuracy stays the same but recall drops.
1. Work through the [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) modules on linear regression, logistic regression and classification.
1. Practise: take the [ML basics quiz](#/quiz/ML%20basics) under a timer.

</div>

### Additional resources

- [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) covers linear regression, logistic regression, overfitting and classification metrics with interactive exercises.
- [IBM: What is machine learning?](https://www.ibm.com/topics/machine-learning) is a plain-language overview of supervised, unsupervised and reinforcement learning.
- [scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) defines accuracy, precision, recall and F1 precisely.
- [StatQuest machine learning playlist](https://www.youtube.com/@statquest) has short, clear videos on every topic in this lesson.
