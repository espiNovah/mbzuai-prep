### How to use this sheet

Revise from this page and rebuild it from memory on scrap paper the week before the exam.
It is **not** allowed in the exam room: you get only blank paper, a pen and a calculator.

### Linear algebra

- **Dot product:** $u \cdot v = \sum_i u_i v_i = \lVert u\rVert \lVert v\rVert \cos\theta$. Zero means orthogonal.
- **Length:** $\lVert v\rVert = \sqrt{v \cdot v}$. Unit vector: $\hat v = v / \lVert v\rVert$.
- **Projection of $v$ onto $u$:** $\operatorname{proj}_u v = \dfrac{u \cdot v}{u \cdot u}\, u$ (the shadow of $v$ along $u$).
- **Shapes:** $(m \times n)(n \times p) = (m \times p)$. Inner sizes must match; $AB \ne BA$ in general.
- **Transpose and inverse of a product:** $(AB)^T = B^T A^T$, $(AB)^{-1} = B^{-1} A^{-1}$ (order flips).
- **2×2 determinant and inverse:**

$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc, \qquad \begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$

- **3×3 determinant (cofactor expansion along row 1, signs $+\,-\,+$):**

$$\det\begin{pmatrix} a & b & c \\ d & e & f \\ g & h & i \end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$$

- **Determinant rules ($n \times n$):** $\det(AB) = \det A \det B$, $\det A^T = \det A$, $\det(kA) = k^n \det A$, $\det A^{-1} = 1/\det A$. Swapping two rows flips the sign; a zero row or two equal rows gives 0. Triangular: product of the diagonal.
- **Invertible** $\iff \det A \ne 0 \iff$ full rank $\iff Ax = 0$ has only $x = 0$.
- **Eigenvalues:** $Av = \lambda v$ with $v \ne 0$; solve $\det(A - \lambda I) = 0$, then $(A - \lambda I)v = 0$ for $v$.
- $\operatorname{tr} A = \sum \lambda_i$ and $\det A = \prod \lambda_i$. Triangular matrix: eigenvalues are the diagonal entries.
- **2×2 shortcut:** $\lambda^2 - (\operatorname{tr} A)\lambda + \det A = 0$.
- **Diagonalisation:** $A = PDP^{-1}$ so $A^k = PD^kP^{-1}$. Symmetric $A$: real eigenvalues, orthogonal eigenvectors.
- **Rank–nullity** ($A$ is $m \times n$): $\operatorname{rank} A + \dim N(A) = n$ (number of columns). $\operatorname{rank} A \le \min(m, n)$.
- **Solving $Ax = b$:** no solution if $\operatorname{rank} A < \operatorname{rank}[A \mid b]$; unique if both equal $n$; infinitely many if both equal $r < n$ ($n - r$ free variables).
- **Orthogonal matrix:** $Q^TQ = I$, so $Q^{-1} = Q^T$ and $\det Q = \pm 1$ (rotations/reflections keep lengths).

### Probability & statistics

| Counting | Formula | Use when |
| --- | --- | --- |
| Sequences with repetition | $n^k$ | $k$ picks from $n$, order matters, repeats allowed |
| Permutations | $^nP_r = \dfrac{n!}{(n-r)!}$ | order matters, no repeats |
| Combinations | $\binom{n}{r} = \dfrac{n!}{r!\,(n-r)!}$ | order does not matter, no repeats |
| Multiset (stars and bars) | $\binom{n+k-1}{k}$ | choose $k$ from $n$ types, repeats allowed |
| Arrangements of a word | $\dfrac{n!}{n_1!\,n_2!\cdots}$ | letters repeat $n_1, n_2, \dots$ times |

- **Complement:** $P(A^c) = 1 - P(A)$. "At least one" $= 1 - P(\text{none})$.
- **Union:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **Conditional:** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. **Independent** $\iff P(A \cap B) = P(A)P(B)$.
- **Total probability:** $P(B) = \sum_i P(B \mid A_i)\,P(A_i)$ over a partition $A_1, A_2, \dots$
- **Bayes:** $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B \mid A)P(A) + P(B \mid A^c)P(A^c)}$ (flip the condition; the denominator is total probability).
- **Without replacement (hypergeometric):** $P(k \text{ good in } n) = \dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$.
- **Expectation:** $E[X] = \sum x\,p(x)$; linear always: $E[aX + bY + c] = aE[X] + bE[Y] + c$.
- **Variance:** $\operatorname{Var} X = E[X^2] - (E[X])^2$; $\operatorname{Var}(aX + b) = a^2 \operatorname{Var} X$.
- $\operatorname{Var}(X + Y) = \operatorname{Var} X + \operatorname{Var} Y + 2\operatorname{Cov}(X, Y)$; the Cov term is 0 if independent. SD $= \sqrt{\text{Var}}$.
- **Sample mean** of $n$ i.i.d. values: mean $\mu$, variance $\sigma^2 / n$.

| Distribution | $P(X = k)$ or density | Mean | Variance |
| --- | --- | --- | --- |
| Bernoulli($p$) | $p$ for 1, $1-p$ for 0 | $p$ | $p(1-p)$ |
| Binomial($n, p$) | $\binom{n}{k} p^k (1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric($p$), trials to 1st success | $(1-p)^{k-1}p$, $k \ge 1$ | $1/p$ | $(1-p)/p^2$ |
| Poisson($\lambda$) | $e^{-\lambda}\lambda^k / k!$ | $\lambda$ | $\lambda$ |
| Uniform($a, b$) | $1/(b-a)$ on $[a, b]$ | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential($\lambda$) | $\lambda e^{-\lambda x}$, $x \ge 0$ | $1/\lambda$ | $1/\lambda^2$ |
| Normal($\mu, \sigma^2$) | bell curve | $\mu$ | $\sigma^2$ |

- **z-score:** $z = \dfrac{x - \mu}{\sigma}$ (how many SDs from the mean). $P(X \le x) = \Phi(z)$, and $\Phi(-z) = 1 - \Phi(z)$.
- **68–95–99.7 rule:** about 68% within $\mu \pm \sigma$, 95% within $\mu \pm 2\sigma$, 99.7% within $\mu \pm 3\sigma$. Exact: $\Phi(1.96) \approx 0.975$.
- **Sum of independent normals:** means add, variances add (SDs do **not** add).

### Calculus & trig

- **Rules:** $(cf)' = cf'$, $(f \pm g)' = f' \pm g'$.
- **Product:** $(fg)' = f'g + fg'$. **Quotient:** $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$. **Chain:** $\dfrac{d}{dx} f(g(x)) = f'(g(x))\,g'(x)$.

| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
| --- | --- | --- | --- |
| $x^n$ | $nx^{n-1}$ | $\sin x$ | $\cos x$ |
| $e^x$ | $e^x$ | $\cos x$ | $-\sin x$ |
| $a^x$ | $a^x \ln a$ | $\tan x$ | $\sec^2 x$ |
| $\ln x$ | $1/x$ | $\sigma(x) = \dfrac{1}{1 + e^{-x}}$ | $\sigma(x)(1 - \sigma(x))$ |

- **Integrals** (add $+C$): $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ ($n \ne -1$), $\int \dfrac{1}{x}\,dx = \ln\lvert x\rvert$, $\int e^{ax}\,dx = \dfrac{e^{ax}}{a}$, $\int \sin x\,dx = -\cos x$, $\int \cos x\,dx = \sin x$.
- **Definite integral:** $\int_a^b f(x)\,dx = F(b) - F(a)$ (signed area). **By parts:** $\int u\,dv = uv - \int v\,du$.
- **Critical points:** solve $f'(x) = 0$ (or $f'$ undefined). **Second-derivative test:** $f'' > 0$ local min, $f'' < 0$ local max, $f'' = 0$ inconclusive. On $[a, b]$ also check the endpoints.
- **Two variables:** gradient $\nabla f = (f_x, f_y)$ points uphill; set it to 0. With $D = f_{xx}f_{yy} - f_{xy}^2$: $D > 0, f_{xx} > 0$ min; $D > 0, f_{xx} < 0$ max; $D < 0$ saddle.
- **Standard limits:** $\lim_{x \to 0} \dfrac{\sin x}{x} = 1$, $\lim_{x \to 0} \dfrac{1 - \cos x}{x^2} = \dfrac12$, $\lim_{x \to 0} \dfrac{e^x - 1}{x} = 1$, $\lim_{x \to 0} \dfrac{\ln(1 + x)}{x} = 1$, $\lim_{n \to \infty}\left(1 + \dfrac1n\right)^n = e$.
- **Rational function at $\infty$:** compare top degrees (equal: ratio of leading coefficients; top smaller: 0; top bigger: $\pm\infty$).
- **L'Hôpital:** for $\tfrac00$ or $\tfrac{\infty}{\infty}$, $\lim \dfrac{f}{g} = \lim \dfrac{f'}{g'}$. Growth order: $\ln x \ll x^k \ll e^x \ll x!$.

| $\theta$ | $0$ | $\pi/6$ (30°) | $\pi/4$ (45°) | $\pi/3$ (60°) | $\pi/2$ (90°) |
| --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\tfrac12$ | $\tfrac{\sqrt2}{2}$ | $\tfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\tfrac{\sqrt3}{2}$ | $\tfrac{\sqrt2}{2}$ | $\tfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\tfrac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | undefined |

- $\pi$ rad $= 180^\circ$. $\sin^2\theta + \cos^2\theta = 1$, $\tan\theta = \sin\theta / \cos\theta$.
- **Double angle:** $\sin 2\theta = 2\sin\theta\cos\theta$; $\cos 2\theta = \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1$.
- **Symmetry:** $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\sin(\pi - \theta) = \sin\theta$, $\cos(\pi - \theta) = -\cos\theta$. Period of $\sin, \cos$ is $2\pi$; of $\tan$ is $\pi$.
- **Any triangle:** $c^2 = a^2 + b^2 - 2ab\cos C$; $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$; area $= \tfrac12 ab \sin C$.

### Python gotchas

- `/` always gives a float: `4 / 2` is `2.0`. `//` floors toward minus infinity: `7 // 2` is `3`, `-7 // 2` is `-4`, `7 // -2` is `-4`.
- `%` takes the sign of the divisor: `-7 % 2` is `1`, `7 % -2` is `-1`. Always `a == (a // b) * b + a % b`.
- `int(-3.7)` is `-3` (truncates); `round(2.5)` is `2` and `round(3.5)` is `4` (ties go to even). `2 ** 3 ** 2` is `512` (right-associative); `-2 ** 2` is `-4`.
- `0.1 + 0.2 == 0.3` is `False` (floating point); compare with a tolerance. `True + True` is `2`.
- **Mutable default arguments** are created once: `def f(x, acc=[])` shares one list across calls. Use `acc=None` and create the list inside.
- **Aliasing:** `b = a` copies the reference, so `b.append(1)` changes `a`. `a[:]`, `list(a)` and `a.copy()` are shallow copies. `[[0] * 3] * 3` repeats one inner list three times.
- `+=` on a list mutates it in place; `a = a + [x]` builds a new list.
- **Slicing** `s[start:stop:step]` excludes `stop`, never raises IndexError, and returns a new object. `s[::-1]` reverses; `s[-1]` is the last item; `range(1, 10, 3)` gives `1, 4, 7`.
- `==` compares values, `is` compares identity. `[1] == [1]` is `True`, `[1] is [1]` is `False`. Use `is` only for `None`.
- **Strings and tuples are immutable:** `s[0] = "x"` raises TypeError; `s.upper()` returns a new string. A tuple holding a list can still have that list mutated.
- **Falsy values:** `0`, `0.0`, `""`, `[]`, `{}`, `set()`, `None`, `False`. `and`/`or` return an operand, not a bool: `0 or "a"` is `"a"`.
- **Scope:** assigning to a name inside a function makes it local (use `global`/`nonlocal` to rebind). Closures capture variables, not values.
- Dict keys must be hashable (no lists). `{}` is an empty dict, `set()` an empty set. Dicts keep insertion order.
- **Bits:** `x & (x - 1)` clears the lowest set bit; `x << k` is `x * 2**k`; `~x` is `-x - 1`. `bin(5)` is `'0b101'`.

### Data structures & algorithms

| Operation | Cost |
| --- | --- |
| list: index `a[i]`, `append`, `pop()` | O(1) (append amortised) |
| list: `insert(0, x)`, `pop(0)`, `x in a`, `remove`, `index` | O(n) |
| list: slice of length $k$, `sort()` | O(k), O(n log n) |
| dict / set: get, set, `in`, delete | O(1) average, O(n) worst |
| `collections.deque`: append/pop at either end | O(1) |
| `heapq`: push, pop; peek `h[0]`; `heapify` | O(log n); O(1); O(n) |
| Linked list: insert at head; find by value | O(1); O(n) |
| Balanced BST: search, insert, delete | O(log n) (O(n) if degenerate) |

| Sort | Best | Average | Worst | Stable? | Extra space |
| --- | --- | --- | --- | --- | --- |
| Bubble (early exit) | O(n) | O(n²) | O(n²) | yes | O(1) |
| Insertion | O(n) | O(n²) | O(n²) | yes | O(1) |
| Selection | O(n²) | O(n²) | O(n²) | no | O(1) |
| Merge | O(n log n) | O(n log n) | O(n log n) | yes | O(n) |
| Quick | O(n log n) | O(n log n) | O(n²) | no | O(log n) |
| Heap | O(n log n) | O(n log n) | O(n log n) | no | O(1) |
| Counting ($k$ = key range) | O(n + k) | O(n + k) | O(n + k) | yes | O(n + k) |

- Comparison sorts need $\Omega(n \log n)$ in the worst case. Python's `sorted` (Timsort) is stable, O(n) on sorted input.
- **Binary search:** sorted input only; O(log n); at most $\lfloor \log_2 n \rfloor + 1$ comparisons (20 for a million items).
- **BFS** uses a queue and finds shortest paths in unweighted graphs; **DFS** uses a stack/recursion. Both O(V + E) with adjacency lists, O(V²) with a matrix.
- **Dijkstra** (non-negative weights) with a heap: O((V + E) log V). Topological sort exists only for a DAG.
- **Graph counts:** $\sum \deg(v) = 2E$; a simple undirected graph has at most $n(n-1)/2$ edges; a tree on $n$ nodes has $n - 1$ edges.
- **Binary tree, height $h$ = edges on the longest root-to-leaf path:** at most $2^{h+1} - 1$ nodes and $2^h$ leaves (a perfect tree). With $n$ nodes, $h \ge \lfloor \log_2 n \rfloor$.
- **Full binary tree** (every node has 0 or 2 children): leaves $=$ internal nodes $+ 1$, so $n = 2i + 1$.
- **Array heap (0-based):** children of $i$ are $2i + 1, 2i + 2$; parent is $(i - 1)\,//\,2$. Inorder on a BST gives sorted keys.
- **Recurrences:** $T(n) = T(n/2) + O(1) \Rightarrow O(\log n)$; $T(n) = 2T(n/2) + O(n) \Rightarrow O(n\log n)$; $T(n) = T(n-1) + O(n) \Rightarrow O(n^2)$; $T(n) = 2T(n-1) + O(1) \Rightarrow O(2^n)$.
- **Growth order:** $1 < \log n < \sqrt n < n < n\log n < n^2 < 2^n < n!$. Nested loops multiply, consecutive loops add; drop constants.
- Stack = LIFO (undo, brackets, DFS); queue = FIFO (BFS, scheduling). Memoisation turns naive Fibonacci from O(2^n) into O(n).

### Machine learning

- **Linear regression:** $\hat y = w^T x + b$, trained by minimising **MSE** $= \dfrac1n \sum_i (y_i - \hat y_i)^2$. Closed form: $w = (X^TX)^{-1}X^Ty$.
- **Logistic regression** (classification): $\hat p = \sigma(w^T x + b)$, predict 1 if $\hat p \ge 0.5$. Loss: cross-entropy $-\dfrac1n\sum_i \big[y_i \log \hat p_i + (1 - y_i)\log(1 - \hat p_i)\big]$. Its gradient per example is $(\hat p - y)\,x$.
- **Gradient descent:** $w \leftarrow w - \eta\,\dfrac{\partial L}{\partial w}$ (step against the gradient). $\eta$ too large diverges or oscillates; too small is slow.
- **Softmax:** $p_k = e^{z_k} / \sum_j e^{z_j}$ (outputs sum to 1). **Distance:** Euclidean $\sqrt{\sum (x_i - y_i)^2}$, cosine similarity $= \dfrac{u \cdot v}{\lVert u\rVert\lVert v\rVert}$.

| | Predicted + | Predicted − |
| --- | --- | --- |
| **Actual +** | TP | FN |
| **Actual −** | FP | TN |

- **Accuracy** $= \dfrac{TP + TN}{TP + TN + FP + FN}$ (misleading on imbalanced data).
- **Precision** $= \dfrac{TP}{TP + FP}$ (of predicted positives, how many are right). **Recall** $= \dfrac{TP}{TP + FN}$ (of actual positives, how many we found).
- **F1** $= \dfrac{2PR}{P + R}$ (harmonic mean of precision and recall).
- **Overfitting:** high train score, low test score (high variance) → more data, regularisation, simpler model. **Underfitting:** both low (high bias) → richer model or features.
- **Regularisation:** L2 (ridge) adds $\lambda\sum w_j^2$ and shrinks weights; L1 (lasso) adds $\lambda\sum \lvert w_j\rvert$ and drives some to exactly 0.
- Split data into train / validation / test; tune on validation, report on test once. **k-fold CV** trains $k$ times, each fold is the validation set once.
- **Supervised** (labels: regression, classification, kNN, trees) vs **unsupervised** (no labels: k-means, PCA). PCA directions are eigenvectors of the covariance matrix.

### Logic & CS

- **Implication:** $p \to q \equiv \lnot p \lor q$; false only when $p$ is true and $q$ is false.
- **Contrapositive** $\lnot q \to \lnot p$ is equivalent to $p \to q$. The converse $q \to p$ and inverse $\lnot p \to \lnot q$ are **not**.
- **De Morgan:** $\lnot(p \land q) \equiv \lnot p \lor \lnot q$ and $\lnot(p \lor q) \equiv \lnot p \land \lnot q$.
- $\lnot(p \to q) \equiv p \land \lnot q$; $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$; distributive: $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$.
- **Quantifier negation:** $\lnot \forall x\, P(x) \equiv \exists x\, \lnot P(x)$ and $\lnot \exists x\, P(x) \equiv \forall x\, \lnot P(x)$. Order matters: $\forall x\, \exists y$ is not $\exists y\, \forall x$.
- A truth table for $n$ variables has $2^n$ rows. Tautology: always true; contradiction: always false.
- **Sets:** $\lvert A \cup B\rvert = \lvert A\rvert + \lvert B\rvert - \lvert A \cap B\rvert$; a set of $n$ elements has $2^n$ subsets.
- **Binary:** $n$ bits hold $2^n$ values; unsigned $0$ to $2^n - 1$; two's complement $-2^{n-1}$ to $2^{n-1} - 1$ (8 bits: −128 to 127). Negate: flip bits, add 1.
- **P** = solvable in polynomial time; **NP** = a yes-answer is verifiable in polynomial time; $P \subseteq NP$, and P = NP is open.
- **NP-complete** = in NP and NP-hard (SAT, 3-SAT, subset sum, vertex cover). To show X is NP-hard, reduce a known NP-complete problem **to** X. The halting problem is undecidable.
- **OOP:** encapsulation, inheritance, polymorphism, abstraction. Python looks up methods in the instance, then the class, then parents (MRO); `super()` calls the parent.
- **Databases:** primary key = unique, not NULL; a foreign key goes on the "many" side of one-to-many; many-to-many needs a junction table.
- **OS:** threads share their process's memory, processes do not. Deadlock needs all four of mutual exclusion, hold and wait, no preemption and circular wait.
- **Memory hierarchy** (fast → slow): registers → L1 → L2 → L3 → RAM → SSD → HDD. AMAT = hit time + miss rate × miss penalty.
