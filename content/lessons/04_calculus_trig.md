### Introduction

Calculus and trigonometry are not a listed exam section, but they show up inside other questions. One public sample is a linear system whose unknowns are $\sin\alpha$, $\cos\beta$ and $\tan\gamma$, and the basic-ML sample asks what gradient descent differentiates. This lesson gives you the hand-calculation toolkit for both.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Limits of polynomials and fractions, plus the two special limits.
- Derivative rules, especially the chain rule.
- Finding a maximum or minimum of a one-variable function.
- Partial derivatives, the gradient, the Hessian and one step of gradient descent.
- Basic integrals and the area under a curve.
- Radians, exact trig values, the unit circle and trig-substitution systems.

### Limits

#### In 30 seconds

A limit asks: as $x$ creeps closer and closer to some point, what value does $f(x)$ settle towards? You never need $x$ to actually reach the point.

The notation $\lim_{x \to 2} f(x)$ reads "the limit of $f(x)$ as $x$ goes to 2". $x \to \infty$ means "as $x$ grows without end".

Recipe: first just plug the point in. If you get a number, that is the answer. If you get $\tfrac{0}{0}$, simplify (factor and cancel) or use L'Hôpital. As $x \to \infty$, only the highest powers matter.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Limits, L'Hôpital's rule and epsilon-delta definitions](https://www.youtube.com/watch?v=kfF40MiS7zA) · 3Blue1Brown
- [Taylor series](https://www.youtube.com/watch?v=3d6DsjIBzJ4) · 3Blue1Brown

</div>

#### Rules and formulas

| Situation | What to do | Result |
| --- | --- | --- |
| $x \to \infty$, fraction of polynomials | Divide top and bottom by the highest power of $x$ | Same degree: ratio of leading coefficients. Top lower: $0$. Top higher: $\pm\infty$ |
| Plug in gives $\tfrac{0}{0}$ | Factor and cancel the common factor | Then plug in |
| $\lim_{x \to 0} \frac{\sin x}{x}$ | Special limit ($x$ in radians) | $1$ |
| $\lim_{x \to 0} \frac{\sin(kx)}{x}$ | Write as $k \cdot \frac{\sin(kx)}{kx}$ | $k$ |
| $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n$ | Definition of $e$ | $e \approx 2.718$ |
| $\lim_{n \to \infty} \left(1 + \frac{a}{n}\right)^n$ | Generalisation | $e^a$ |
| L'Hôpital ($\tfrac{0}{0}$ or $\tfrac{\infty}{\infty}$ only) | $\lim \frac{f}{g} = \lim \frac{f'}{g'}$ | Differentiate top and bottom separately |
| $\tfrac{0}{0}$ as $x \to 0$ with $e^x$, $\sin x$, $\cos x$ or $\ln(1 + x)$ | Replace each by its first Taylor terms (below), then cancel | The lowest power of $x$ left decides the answer |
| Sequence $a_n$ as $n \to \infty$ | Same rules as $x \to \infty$ | e.g. $\frac{2n^2 + 1}{5n^2 - n} \to \frac{2}{5}$ |

The most useful special limit:

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1
$$

*In words: for tiny angles (in radians), $\sin x$ and $x$ are almost the same number, so their ratio is 1.*

**Taylor series near $x = 0$** (learn the first three terms of each):

$$
e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots \qquad \sin x = x - \frac{x^3}{6} + \cdots
$$

$$
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots \qquad \ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots
$$

*In words: close to 0, each function is almost a short polynomial. Swap the function for that polynomial, cancel what you can, and the smallest power of $x$ that survives gives the limit.*

#### Spot it

- **$x \to \infty$ and a fraction of polynomials** → compare the highest powers. Same degree: divide the leading coefficients. No plugging in, no L'Hôpital needed.
- **$x \to$ a number, plugging in gives $\tfrac{0}{0}$, and the top is a polynomial** → factor the top, cancel the bad factor, then plug in.
- **$x \to 0$ with $\sin$, $\cos$, $e^x$ or $\ln(1 + x)$ in a $\tfrac{0}{0}$ fraction** → special limit $\frac{\sin u}{u} \to 1$ or Taylor terms. L'Hôpital is a good cross-check.
- **A power that grows with $n$, like $\left(1 + \frac{a}{n}\right)^n$** → it is $e^a$. Never answer $1$.

#### Worked example

**Example 1. Find $\displaystyle \lim_{x \to \infty} \frac{3x^2 + 5x}{6x^2 - 1}$.**

**Step 1 — Divide top and bottom by the highest power, $x^2$.**

$$
\frac{3x^2 + 5x}{6x^2 - 1} = \frac{3 + \frac{5}{x}}{6 - \frac{1}{x^2}}
$$

**Step 2 — Let $x$ grow.** $\frac{5}{x} \to 0$ and $\frac{1}{x^2} \to 0$, because a fixed number divided by a huge number is tiny.

**Step 3 — Read off the answer.** Only $\frac{3}{6}$ is left. **Answer: $\tfrac{1}{2}$.**

**Example 2. Find $\displaystyle \lim_{x \to 2} \frac{x^2 - 4}{x - 2}$.**

**Step 1 — Try plugging in.** $\frac{4 - 4}{2 - 2} = \frac{0}{0}$. That is not an answer, so simplify.

**Step 2 — Factor the top.** $x^2 - 4 = (x - 2)(x + 2)$.

**Step 3 — Cancel $(x - 2)$.** The expression becomes $x + 2$. *Why allowed: near $x = 2$ (but not at it), $x - 2 \neq 0$, so cancelling is fine.*

**Step 4 — Plug in now.** $2 + 2 = 4$.

**Step 5 — Check with L'Hôpital.** Derivative of the top is $2x$, of the bottom is $1$, so the limit is $\frac{2 \cdot 2}{1} = 4$. Same result. **Answer: $4$.**

**Example 3. Find $\displaystyle \lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$.**

**Step 1 — Try plugging in.** $\frac{1 - 1 - 0}{0} = \frac{0}{0}$, so expand.

**Step 2 — Replace $e^x$ by its Taylor terms.** $e^x - 1 - x = \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right) - 1 - x = \frac{x^2}{2} + \frac{x^3}{6} + \cdots$

**Step 3 — Divide by $x^2$.** $\frac{1}{2} + \frac{x}{6} + \cdots$

**Step 4 — Let $x \to 0$.** Every term with an $x$ in it vanishes, leaving $\frac{1}{2}$.

**Step 5 — Check with L'Hôpital (twice).** $\frac{e^x - 1}{2x}$ is still $\tfrac{0}{0}$, then $\frac{e^x}{2} \to \frac{1}{2}$. **Answer: $\tfrac{1}{2}$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- $\frac{\sin x}{x} \to 1$ only as $x \to 0$. As $x \to \infty$ it goes to $0$.
- $\frac{\sin(5x)}{2x}$ is not $1$. Rewrite as $\frac{5}{2} \cdot \frac{\sin(5x)}{5x}$, so the limit is $\frac{5}{2}$.
- Use L'Hôpital only on $\tfrac{0}{0}$ or $\tfrac{\infty}{\infty}$. Differentiate top and bottom separately, not with the quotient rule.
- $\left(1 + \frac{1}{n}\right)^n \to e$, not $1$. "1 to the power $\infty$" is not 1.
- Same-degree shortcut: just read the leading coefficients.
- With Taylor series, keep enough terms. If the bottom is $x^2$, expand the top until an $x^2$ term appears. Stopping at $1 + x$ for $e^x$ would give $\tfrac{0}{x^2}$ and a wrong answer.
- Taylor series only work near the point they are built at (here $x \to 0$). For $x \to \infty$, use the highest-power rule instead.

</div>

#### Quick self-check

1. *Warm-up.* $\displaystyle \lim_{x \to 0} \frac{\sin(3x)}{x}$?

<details><summary>Show answer</summary>

**Step 1 — Make the special limit appear.** $\frac{\sin(3x)}{x} = 3 \cdot \frac{\sin(3x)}{3x}$.

**Step 2 — Use $\frac{\sin u}{u} \to 1$.** The second factor $\to 1$, so the limit is $3 \cdot 1 = \mathbf{3}$.

</details>

2. *Warm-up.* $\displaystyle \lim_{n \to \infty} \left(1 + \frac{2}{n}\right)^n$?

<details><summary>Show answer</summary>

Use $\left(1 + \frac{a}{n}\right)^n \to e^a$ with $a = 2$. The limit is $\mathbf{e^2} \approx 7.389$.

</details>

3. *Warm-up.* $\displaystyle \lim_{x \to 3} \frac{x^2 - x - 6}{x - 3}$?

<details><summary>Show answer</summary>

**Step 1 — Plug in.** $\frac{9 - 3 - 6}{0} = \frac{0}{0}$, so simplify.

**Step 2 — Factor and cancel.** $x^2 - x - 6 = (x - 3)(x + 2)$, leaving $x + 2$.

**Step 3 — Plug in.** $3 + 2 = \mathbf{5}$.

</details>

4. *Exam level.* $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2}$?

<details><summary>Show answer</summary>

**Step 1 — Expand.** $1 - \cos x = 1 - \left(1 - \frac{x^2}{2} + \cdots\right) = \frac{x^2}{2} - \cdots$

**Step 2 — Divide by $x^2$ and let $x \to 0$.** $\frac{1}{2} - \cdots \to \mathbf{\tfrac{1}{2}}$.

</details>

5. *Exam level.* $\displaystyle \lim_{x \to 0} \frac{\ln(1 + x) - x}{x^2}$? Options: $0$, $\tfrac{1}{2}$, $-\tfrac{1}{2}$, $-1$.

<details><summary>Show answer</summary>

**Step 1 — Plug in.** $\frac{\ln 1 - 0}{0} = \frac{0}{0}$, so expand.

**Step 2 — Taylor terms up to $x^2$.** $\ln(1 + x) - x = \left(x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots\right) - x = -\frac{x^2}{2} + \frac{x^3}{3} - \cdots$

**Step 3 — Divide by $x^2$ and let $x \to 0$.** $-\frac{1}{2} + \frac{x}{3} - \cdots \to \mathbf{-\tfrac{1}{2}}$. *Trap: stopping at $\ln(1 + x) \approx x$ gives $\tfrac{0}{x^2}$ and the wrong answer $0$; dropping the minus sign gives $\tfrac{1}{2}$.*

</details>

### Derivatives

#### In 30 seconds

The derivative tells you how steep a function is at a point: its slope, or rate of change. If $f(t)$ is your position, the derivative is your speed.

Notation: $f'(x)$ ("f prime of x") and $\frac{d}{dx}f(x)$ ("the derivative of $f$ with respect to $x$") mean the same thing. $f''(x)$ is the derivative of the derivative.

Learn the table below by heart. Most exam derivatives are one rule from the table plus the chain rule.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [The paradox of the derivative](https://www.youtube.com/watch?v=9vKqVkMQHKk) · 3Blue1Brown
- [Visualizing the chain rule and product rule](https://www.youtube.com/watch?v=YG15m2VwSjA) · 3Blue1Brown

</div>

#### Rules and formulas

| Function | Derivative |
| --- | --- |
| $c$ (constant) | $0$ |
| $x^n$ | $n x^{n-1}$ |
| $e^x$ | $e^x$ |
| $e^{kx}$ | $k e^{kx}$ |
| $\ln x$ | $\frac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\frac{1}{\cos^2 x} = \sec^2 x$ |
| Product $u \cdot v$ | $u'v + uv'$ |
| Quotient $\frac{u}{v}$ | $\frac{u'v - uv'}{v^2}$ |
| Chain $f(g(x))$ | $f'(g(x)) \cdot g'(x)$ |
| Sigmoid $\sigma(x) = \frac{1}{1 + e^{-x}}$ | $\sigma(x)\,(1 - \sigma(x))$ |

The chain rule, the one you will use most:

$$
\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)
$$

*In words: derivative of the outside (leave the inside alone), times derivative of the inside.*

The product rule:

$$
(uv)' = u'v + uv'
$$

*In words: differentiate the first and keep the second, plus keep the first and differentiate the second.*

The quotient rule:

$$
\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
$$

*In words: (bottom times derivative of top, minus top times derivative of bottom), all over the bottom squared.*

**Straight lines.** The slope is the derivative of a line, and it is the same everywhere along it.

| Given | Slope $m$ |
| --- | --- |
| $y = mx + c$ | the number in front of $x$ |
| $ax + by = c$ | rearrange to $y = -\frac{a}{b}x + \frac{c}{b}$, so $m = -\frac{a}{b}$ |
| Two points $(x_1, y_1)$, $(x_2, y_2)$ | $\frac{y_2 - y_1}{x_2 - x_1}$ |
| Parallel lines | same slope |
| Perpendicular lines | $m_1 m_2 = -1$, so $m_2 = -\frac{1}{m_1}$ |
| Horizontal / vertical line | $0$ / undefined |

*In words: get $y$ alone; the number multiplying $x$ is the slope.*

*Example:* $5x - 5y = 7$ gives $5y = 5x - 7$, so $y = x - \frac{7}{5}$ and the slope is $\mathbf{1}$.

#### Spot it

- **A function inside another function** ($(3x^2 + 1)^5$, $\sin(x^2)$, $e^{3x}$, $\ln(x^2 + 1)$) → chain rule. Always multiply by the derivative of the inside.
- **Two different functions of $x$ multiplied** ($x^2 e^x$, $x\sin x$, $x^2\ln x$) → product rule $u'v + uv'$.
- **A fraction with $x$ on top and bottom** ($\frac{x}{x + 1}$) → quotient rule, or rewrite with a negative power and use the chain rule.
- **"Slope of the line" with $ax + by = c$, two points, or "parallel/perpendicular"** → no calculus. Solve for $y$, use rise over run, or the negative reciprocal.

#### Worked example

**Example 1. Chain rule: $f(x) = (3x^2 + 1)^5$. Find $f'(1)$.**

**Step 1 — Split into outside and inside.** Outside: $u^5$, with inside $u = 3x^2 + 1$.

**Step 2 — Differentiate each.** Outside: $5u^4$. Inside: $u' = 6x$.

**Step 3 — Multiply.**

$$
f'(x) = 5(3x^2 + 1)^4 \cdot 6x = 30x(3x^2 + 1)^4
$$

**Step 4 — Plug in $x = 1$.** Inside: $3 \cdot 1 + 1 = 4$, and $4^4 = 256$. So $f'(1) = 30 \cdot 1 \cdot 256 = 7680$. **Answer: $7680$.**

**Example 2. Product rule: $g(x) = x^2 e^x$. Find $g'(1)$.**

**Step 1 — Name the two factors.** $u = x^2$, $u' = 2x$. $v = e^x$, $v' = e^x$.

**Step 2 — Apply $u'v + uv'$.** $g'(x) = 2x e^x + x^2 e^x = e^x(x^2 + 2x)$.

**Step 3 — Plug in $x = 1$.** $e^1(1 + 2) = 3e$. **Answer: $3e \approx 8.155$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The most common mistake is forgetting the inner derivative: $\frac{d}{dx}\sin(x^2) = 2x\cos(x^2)$, not $\cos(x^2)$.
- $\frac{d}{dx}\cos x = -\sin x$. The minus sign is easy to drop.
- $(uv)'$ is not $u'v'$. Use $u'v + uv'$.
- Quotient rule: the top is $u'v - uv'$ ($u'$ first). Getting the order wrong flips the sign.
- $\frac{d}{dx}\ln(g(x)) = \frac{g'(x)}{g(x)}$. For example, $\frac{d}{dx}\ln(x^2 + 1) = \frac{2x}{x^2 + 1}$.
- $\frac{d}{dx}e^x = e^x$, but $\frac{d}{dx}x^n = n x^{n-1}$. Do not apply the power rule to $e^x$.
- Slope of $ax + by = c$ is $-\frac{a}{b}$. Watch the sign: $5x - 5y = 7$ has slope $+1$, but $5x + 5y = 7$ has slope $-1$.

</div>

#### Quick self-check

1. *Exam level.* $\frac{d}{dx}\ln(x^2 + 1)$ at $x = 1$?

<details><summary>Show answer</summary>

**Step 1 — Chain rule.** Outside $\ln u$ gives $\frac{1}{u}$, inside gives $2x$, so the derivative is $\frac{2x}{x^2 + 1}$.

**Step 2 — Plug in $x = 1$.** $\frac{2}{1 + 1} = \mathbf{1}$.

</details>

2. *Exam level.* $\frac{d}{dx}(x \sin x)$ at $x = \pi$?

<details><summary>Show answer</summary>

**Step 1 — Product rule.** $\sin x + x\cos x$.

**Step 2 — Plug in $x = \pi$.** $\sin\pi + \pi\cos\pi = 0 + \pi \cdot (-1) = \mathbf{-\pi}$.

</details>

3. *Warm-up.* What is the slope of $2x + 4y = 9$?

<details><summary>Show answer</summary>

**Step 1 — Solve for $y$.** $4y = -2x + 9$, so $y = -\frac{1}{2}x + \frac{9}{4}$.

**Step 2 — Read the slope.** $\mathbf{-\tfrac{1}{2}}$. (Shortcut: $-\frac{a}{b} = -\frac{2}{4}$.)

</details>

4. *Warm-up.* $\frac{d}{dx}e^{3x}$?

<details><summary>Show answer</summary>

Outside $e^u$ gives $e^u$. Inside $u = 3x$ gives $3$. So the answer is $\mathbf{3e^{3x}}$.

</details>

5. *Exam level.* $h(x) = \frac{x}{x + 1}$. What is $h'(1)$? Options: $\tfrac{1}{4}$, $\tfrac{1}{2}$, $1$, $-\tfrac{1}{4}$.

<details><summary>Show answer</summary>

**Step 1 — Name the parts.** Top $u = x$, $u' = 1$. Bottom $v = x + 1$, $v' = 1$.

**Step 2 — Quotient rule.** $h'(x) = \frac{1 \cdot (x + 1) - x \cdot 1}{(x + 1)^2} = \frac{1}{(x + 1)^2}$.

**Step 3 — Plug in $x = 1$.** $\frac{1}{2^2} = \mathbf{\tfrac{1}{4}}$. *Trap: the order $uv' - u'v$ gives $-\tfrac{1}{4}$; forgetting to square the bottom gives $\tfrac{1}{2}$.*

</details>

### Optimization in one variable

#### In 30 seconds

Picture walking over a hill. At the very top the ground is flat: the slope is zero. Same at the bottom of a valley. So to find a smooth maximum or minimum, solve $f'(x) = 0$. Those $x$ values are the critical points.

Then ask which kind each one is. $f''$ tells you how the curve bends: bending down like a cap ($f'' < 0$) is a top, bending up like a cup ($f'' > 0$) is a bottom.

In a word problem, first use the constraint to write the quantity as a function of one variable.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Relative extrema, critical points and the first derivative test](https://www.youtube.com/watch?v=V239IIoGVT8) · The Organic Chemistry Tutor
- [First and second derivative tests](https://www.youtube.com/watch?v=qJAsizkOIRk) · Linda Green

</div>

#### Rules and formulas

| Step | What to do |
| --- | --- |
| 1 | Find $f'(x)$ and solve $f'(x) = 0$ |
| 2 | Compute $f''(x)$ at each critical point |
| $f'' < 0$ | Local maximum (curve bends down) |
| $f'' > 0$ | Local minimum (curve bends up) |
| $f'' = 0$ | Test fails. Check the sign of $f'$ on each side. |
| Closed interval $[a, b]$ | Also check $f(a)$ and $f(b)$. The global max or min may be at an endpoint. |

*In words: flat slope finds the candidates; the bend ($f''$) or the endpoints decide which one wins.*

#### Spot it

- **"Largest", "smallest", "maximise" or "minimise" with a formula given** → solve $f'(x) = 0$, then classify each point with $f''$.
- **A word problem with a fixed total** (fence length, fixed sum) → use the constraint to write the quantity in one variable before differentiating.
- **"On the interval $[a, b]$"** → also evaluate $f$ at both endpoints. The answer is the biggest (or smallest) of all the values.
- **A plain quadratic $ax^2 + bx + c$** → skip calculus. The vertex is at $x = -\frac{b}{2a}$.

#### Worked example

**Example 1. Fence word problem: you have 40 m of fence for a rectangle. What is the largest area?**

**Step 1 — Use the constraint to remove one variable.** Sides $x$ and $y$. Perimeter $2x + 2y = 40$, so $y = 20 - x$.

**Step 2 — Write the area in one variable.** $A(x) = x(20 - x) = 20x - x^2$.

**Step 3 — Set the slope to zero.** $A'(x) = 20 - 2x = 0$, so $x = 10$.

**Step 4 — Check it is a max.** $A''(x) = -2 < 0$ (bends down), so yes.

**Step 5 — Finish.** $y = 20 - 10 = 10$, so the best shape is a $10 \times 10$ square. **Answer: $100\ \text{m}^2$.**

**Example 2. Classify the critical points of $f(x) = x^3 - 3x^2 + 1$.**

**Step 1 — Find where the slope is zero.** $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0$, so $x = 0$ or $x = 2$.

**Step 2 — Second derivative.** $f''(x) = 6x - 6$.

**Step 3 — Classify $x = 0$.** $f''(0) = -6 < 0$, so a local max, with $f(0) = 1$.

**Step 4 — Classify $x = 2$.** $f''(2) = 12 - 6 = 6 > 0$, so a local min, with $f(2) = 8 - 12 + 1 = -3$. **Answer: local max at $x = 0$ (value $1$), local min at $x = 2$ (value $-3$).**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Fence against a wall (only 3 sides fenced): $2x + y = 40$ gives $A = x(40 - 2x)$, so $x = 10$, $y = 20$ and $A = 200$, not $100$.
- Fixed perimeter: the best rectangle is a square. Fixed sum $a + b$: the product $ab$ is largest when $a = b$.
- $f'' = 0$ tells you nothing. For $x^4$ at $0$ it is a minimum, for $x^3$ it is neither.
- Read the question: "the $x$ where the max occurs" and "the max value" are different options.
- For a parabola $ax^2 + bx + c$, the vertex is at $x = -\frac{b}{2a}$. A max if $a < 0$, a min if $a > 0$.

</div>

#### Quick self-check

1. *Warm-up.* Minimum value of $f(x) = x^2 - 6x + 10$?

<details><summary>Show answer</summary>

**Step 1 — Slope zero.** $f'(x) = 2x - 6 = 0$ gives $x = 3$.

**Step 2 — Check.** $f'' = 2 > 0$, so it is a minimum.

**Step 3 — Value.** $f(3) = 9 - 18 + 10 = \mathbf{1}$.

</details>

2. *Exam level.* Two positive numbers add to 10. What is the largest possible product?

<details><summary>Show answer</summary>

**Step 1 — One variable.** $P(x) = x(10 - x)$.

**Step 2 — Slope zero.** $P' = 10 - 2x = 0$ gives $x = 5$. $P'' = -2 < 0$, so a max.

**Step 3 — Value.** $P = 5 \cdot 5 = \mathbf{25}$.

</details>

3. *Warm-up.* For $f(x) = x^4$, what does the second-derivative test say at $x = 0$?

<details><summary>Show answer</summary>

$f' = 4x^3 = 0$ at $x = 0$. $f'' = 12x^2 = 0$ there, so the **test is inconclusive**. Look at the slope instead: $f' < 0$ to the left and $f' > 0$ to the right (down, then up), so $x = 0$ is in fact a minimum.

</details>

4. *Exam level.* What is the largest value of $f(x) = x^3 - 3x$ on the interval $[0, 2]$? Options: $-2$, $0$, $2$, $1$.

<details><summary>Show answer</summary>

**Step 1 — Critical points.** $f'(x) = 3x^2 - 3 = 0$ gives $x = \pm 1$. Only $x = 1$ is inside $[0, 2]$.

**Step 2 — Value there.** $f(1) = 1 - 3 = -2$. Since $f''(1) = 6 > 0$, this is a minimum, not a maximum.

**Step 3 — Endpoints.** $f(0) = 0$ and $f(2) = 8 - 6 = 2$.

**Step 4 — Compare.** The largest of $-2$, $0$, $2$ is $\mathbf{2}$, at the endpoint $x = 2$. *Trap: answering $-2$ just because it came from $f' = 0$.*

</details>

### Multivariable calculus and gradient descent

#### In 30 seconds

Now $f$ depends on several inputs, like height on a map depending on east ($x$) and north ($y$).

- A **partial derivative** $\frac{\partial f}{\partial x}$ is the slope if you walk only east: treat every other variable as a fixed number. The curly $\partial$ just means "partial".
- The **gradient** $\nabla f$ (say "grad f") lists all the partials as a vector. It points uphill, in the steepest direction.
- **Gradient descent** steps the opposite way, downhill, to make a loss smaller.
- The **Hessian** is the table of second partials. It says whether a flat point is a bottom, a top or a saddle.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Partial derivatives](https://www.youtube.com/watch?v=1CMDS4-PKKQ) · Khan Academy
- [The gradient](https://www.youtube.com/watch?v=U7HQ_G_N6vo) · Khan Academy
- [Gradient descent, step by step](https://www.youtube.com/watch?v=sDv4f4s2SB8) · StatQuest

</div>

#### Rules and formulas

Gradient (one entry per variable):

$$
\nabla f = \left( \frac{\partial f}{\partial x},\ \frac{\partial f}{\partial y} \right)
$$

*In words: the slope in each direction, collected into one arrow that points uphill.*

A critical point (flat spot) is where $\nabla f = (0, 0)$.

Hessian and its determinant (write $f_{xx}$ for $\frac{\partial^2 f}{\partial x^2}$, $f_{xy}$ for the mixed partial):

$$
H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}, \qquad D = f_{xx} f_{yy} - f_{xy}^2
$$

*In words: $D$ is "diagonal product minus the off-diagonal squared".*

| $D$ and $f_{xx}$ | Verdict |
| --- | --- |
| $D > 0$, $f_{xx} > 0$ | Local minimum |
| $D > 0$, $f_{xx} < 0$ | Local maximum |
| $D < 0$ | Saddle point |
| $D = 0$ | Test inconclusive |

Gradient descent update ($\eta$, "eta", is the learning rate, the step size):

$$
w \leftarrow w - \eta \, \nabla L(w)
$$

*In words: new weights = old weights minus a small step in the uphill direction, which means a step downhill.* In ML, the derivative is taken **with respect to the weights (parameters)**, not the inputs.

#### Spot it

- **"Partial derivative" or "gradient" of a formula in $x$ and $y$** → differentiate one variable at a time with the others frozen. The answer is a vector, in the order $(x, y)$.
- **"Learning rate", "one step" or "update"** → compute the gradient at the current point, then $w - \eta\nabla L$. Subtract, never add.
- **"Critical point", "saddle", "minimum or maximum" with two variables** → set both partials to $0$, then use $D = f_{xx}f_{yy} - f_{xy}^2$.
- **"With respect to what does gradient descent differentiate?"** → the model's parameters (weights), not the inputs or the data.

#### Worked example

**Example 1. Gradient: $f(x, y) = x^2 y + 3y^2$. Find $\nabla f$ at $(1, 2)$.**

**Step 1 — $\frac{\partial f}{\partial x}$, with $y$ frozen.** $x^2 y \to 2xy$, and $3y^2$ has no $x$, so it gives $0$. Result: $2xy$.

**Step 2 — $\frac{\partial f}{\partial y}$, with $x$ frozen.** $x^2 y \to x^2$, and $3y^2 \to 6y$. Result: $x^2 + 6y$.

**Step 3 — Plug in $(1, 2)$.** $2 \cdot 1 \cdot 2 = 4$ and $1 + 12 = 13$. **Answer: $\nabla f(1, 2) = (4, 13)$.**

**Example 2. One gradient-descent step: $L(w_1, w_2) = w_1^2 + 3w_2^2$, start at $w = (2, 1)$, $\eta = 0.1$.**

**Step 1 — Gradient.** $\nabla L = (2w_1,\ 6w_2)$.

**Step 2 — At $(2, 1)$.** $\nabla L = (4, 6)$.

**Step 3 — Scale by $\eta$.** $0.1 \cdot (4, 6) = (0.4, 0.6)$.

**Step 4 — Subtract.** New $w = (2 - 0.4,\ 1 - 0.6) = (1.6, 0.4)$.

**Step 5 — Check the loss fell.** $L$ went from $4 + 3 = 7$ to $2.56 + 3 \cdot 0.16 = 2.56 + 0.48 = 3.04$. It fell, as it should. **Answer: $w = (1.6, 0.4)$.**

**Example 3. Hessian test: find and classify the critical point of $f(x, y) = x^2 + xy + y^2 - 3x$.**

**Step 1 — Partials.** $f_x = 2x + y - 3$ and $f_y = x + 2y$.

**Step 2 — Set both to 0.** From $f_y = 0$: $x = -2y$. Substitute into $f_x = 0$: $-4y + y - 3 = 0$, so $y = -1$ and $x = 2$.

**Step 3 — Second partials.** $f_{xx} = 2$, $f_{yy} = 2$, $f_{xy} = 1$, so $D = 2 \cdot 2 - 1^2 = 3 > 0$.

**Step 4 — Verdict.** $D > 0$ and $f_{xx} > 0$, so it is a minimum. Its value is $f(2, -1) = 4 - 2 + 1 - 6 = -3$. **Answer: a local minimum at $(2, -1)$, value $-3$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Sign: descent subtracts the gradient. $w + \eta\nabla L$ climbs the loss (that is gradient ascent).
- Too large an $\eta$ can overshoot and diverge. Too small an $\eta$ makes progress slow.
- In $D$, square the mixed partial: $f_{xy}^2$, not $2f_{xy}$.
- When taking $\frac{\partial}{\partial x}$, a term with only $y$ (like $3y^2$) differentiates to $0$.
- The gradient is a vector with one entry per variable. An option that is a single number is wrong.

</div>

#### Quick self-check

1. *Warm-up.* $\frac{\partial}{\partial y}\left(x^3 y^2\right)$?

<details><summary>Show answer</summary>

Treat $x^3$ as a constant: $x^3 \cdot 2y = \mathbf{2x^3 y}$.

</details>

2. *Exam level.* Classify the critical point of $f(x, y) = x^2 - y^2$ at $(0, 0)$.

<details><summary>Show answer</summary>

**Step 1 — Second partials.** $f_{xx} = 2$, $f_{yy} = -2$, $f_{xy} = 0$.

**Step 2 — $D$.** $D = (2)(-2) - 0^2 = -4 < 0$, so it is a **saddle point** (up in $x$, down in $y$).

</details>

3. *Exam level.* $L(w) = (w - 3)^2$, $w = 0$, $\eta = 0.25$. What is $w$ after one step?

<details><summary>Show answer</summary>

**Step 1 — Slope.** $L'(w) = 2(w - 3)$, so $L'(0) = -6$.

**Step 2 — Update.** $w \leftarrow 0 - 0.25 \cdot (-6) = 0 + 1.5 = \mathbf{1.5}$. It moved toward the minimum at $3$.

</details>

### Basic integrals

#### In 30 seconds

Integration is differentiation run backwards, and it measures area under a curve. If speed is the derivative of distance, the integral of speed gives distance travelled.

- The symbol $\int$ is a stretched S, for "sum". $dx$ says $x$ is the variable.
- An **indefinite** integral $\int f(x)\,dx$ asks "which function has derivative $f$?". There are many (shifted up or down), so add $+\,C$.
- A **definite** integral $\int_a^b f(x)\,dx$ is a number: the signed area between the curve and the $x$-axis from $a$ to $b$.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Integration and the fundamental theorem of calculus](https://www.youtube.com/watch?v=rfG8ce4nNh0) · 3Blue1Brown

</div>

#### Rules and formulas

| Integral | Result |
| --- | --- |
| $\int x^n\,dx$ ($n \neq -1$) | $\frac{x^{n+1}}{n+1} + C$ |
| $\int \frac{1}{x}\,dx$ | $\ln\lvert x\rvert + C$ |
| $\int e^x\,dx$ | $e^x + C$ |
| $\int e^{kx}\,dx$ | $\frac{e^{kx}}{k} + C$ |
| $\int \sin x\,dx$ | $-\cos x + C$ |
| $\int \cos x\,dx$ | $\sin x + C$ |
| $\int (af + bg)\,dx$ | $a\int f\,dx + b\int g\,dx$ |
| $\int_a^b f(x)\,dx$ | $F(b) - F(a)$ |

The key rule for definite integrals:

$$
\int_a^b f(x)\,dx = F(b) - F(a), \quad \text{where } F' = f
$$

*In words: find any function $F$ whose derivative is $f$, then take "value at the top end minus value at the bottom end".*

The power rule for integrals:

$$
\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \quad (n \neq -1)
$$

*In words: raise the power by one, then divide by the new power.*

#### Spot it

- **Numbers on the $\int$ sign ($\int_a^b$)** → definite integral. The answer is a number, $F(b) - F(a)$, with no $+\,C$.
- **No numbers on the $\int$ sign** → indefinite integral. The answer is a function plus $C$.
- **"Area under the curve" or "total distance from a speed"** → a definite integral between the two given points.
- **$\frac{1}{x}$, $e^{kx}$, $\sin$ or $\cos$ inside** → use their own table rows ($\ln\lvert x\rvert$, divide by $k$, watch the signs), not the power rule.

#### Worked example

**Example 1. Find $\displaystyle \int_0^2 (3x^2 + 2x)\,dx$.**

**Step 1 — Antiderivative (raise the power by 1, divide by it).** $3 \cdot \frac{x^3}{3} + 2 \cdot \frac{x^2}{2} = x^3 + x^2$.

**Step 2 — Top end, $x = 2$.** $8 + 4 = 12$.

**Step 3 — Bottom end, $x = 0$.** $0$.

**Step 4 — Subtract.** $12 - 0 = 12$. **Answer: $12$.**

**Example 2. Find $\displaystyle \int_1^e \frac{1}{x}\,dx$ and $\displaystyle \int_0^1 e^x\,dx$.**

**Step 1 — First integral.** $\int \frac{1}{x}\,dx = \ln x$. Then $\ln e - \ln 1 = 1 - 0 = 1$.

**Step 2 — Second integral.** $\int e^x\,dx = e^x$. Then $e^1 - e^0 = e - 1$. *Why not $e$: $e^0 = 1$, not $0$.* **Answer: $1$ and $e - 1 \approx 1.718$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Do not forget to divide by the new power: $\int x^2\,dx = \frac{x^3}{3}$, not $x^3$.
- $\int \frac{1}{x}\,dx$ is $\ln\lvert x\rvert$, not $\frac{x^0}{0}$. The power rule fails at $n = -1$.
- Always subtract $F(a)$, even when $a$ is not $0$. Example: $e^0 = 1$, not $0$.
- Area below the $x$-axis counts as negative in a definite integral.
- Check your answer by differentiating it. You should get back the integrand.

</div>

#### Quick self-check

1. *Warm-up.* $\int (4x^3 - 2)\,dx$?

<details><summary>Show answer</summary>

$4 \cdot \frac{x^4}{4} - 2x + C = \mathbf{x^4 - 2x + C}$.

</details>

2. *Warm-up.* $\displaystyle \int_0^\pi \sin x\,dx$?

<details><summary>Show answer</summary>

**Step 1 — Antiderivative.** $-\cos x$.

**Step 2 — Top minus bottom.** $-\cos\pi - (-\cos 0) = -(-1) + 1 = \mathbf{2}$.

</details>

3. *Exam level.* $\displaystyle \int_1^4 \sqrt{x}\,dx$?

<details><summary>Show answer</summary>

**Step 1 — Rewrite as a power.** $\sqrt{x} = x^{1/2}$.

**Step 2 — Antiderivative.** $\frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}$.

**Step 3 — Top end, $x = 4$.** $4^{3/2} = 8$, so $\frac{2}{3} \cdot 8 = \frac{16}{3}$.

**Step 4 — Bottom end, $x = 1$.** $\frac{2}{3}$.

**Step 5 — Subtract.** $\frac{16}{3} - \frac{2}{3} = \mathbf{\tfrac{14}{3}} \approx 4.667$.

</details>

### Trigonometry

#### In 30 seconds

Picture a point walking around a circle of radius 1. Its angle is $\theta$ ("theta"). $\cos\theta$ is how far right it is, and $\sin\theta$ is how high it is.

**Radians** measure angles by the distance walked along that circle. A full turn is $2\pi$ (about 6.28), so half a turn, $180^\circ$, is $\pi$.

Know the exact values at $0, \tfrac{\pi}{6}, \tfrac{\pi}{4}, \tfrac{\pi}{3}, \tfrac{\pi}{2}, \pi$, and the sign of each function in each quadrant. When a system has unknowns like $\sin\alpha$, $\cos\beta$, $\tan\gamma$, rename them as plain letters, solve the linear system, then turn each value back into an angle.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Unit circle trigonometry: sin, cos, tan, radians and degrees](https://www.youtube.com/watch?v=V5ArB_GFGYQ) · The Organic Chemistry Tutor

</div>

#### Rules and formulas

- $\pi \text{ rad} = 180^\circ$. Degrees to radians: multiply by $\frac{\pi}{180}$. Radians to degrees: multiply by $\frac{180}{\pi}$.

*In words: half a turn is $\pi$, so $\frac{\text{degrees}}{180}$ tells you how many $\pi$'s the angle is.*

$30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $180^\circ = \pi$, $270^\circ = \frac{3\pi}{2}$, $360^\circ = 2\pi$.

| $\theta$ | $0$ | $\frac{\pi}{6}$ ($30^\circ$) | $\frac{\pi}{4}$ ($45^\circ$) | $\frac{\pi}{3}$ ($60^\circ$) | $\frac{\pi}{2}$ ($90^\circ$) | $\pi$ ($180^\circ$) |
| --- | --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $0$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ |
| $\tan\theta$ | $0$ | $\frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | undefined | $0$ |

The core identity:

$$
\sin^2\theta + \cos^2\theta = 1, \qquad \tan\theta = \frac{\sin\theta}{\cos\theta}
$$

*In words: the point $(\cos\theta, \sin\theta)$ is on a circle of radius 1, so by Pythagoras its coordinates squared add to 1.*

- Right triangle, **SOH-CAH-TOA**: $\sin = \frac{\text{opposite}}{\text{hypotenuse}}$, $\cos = \frac{\text{adjacent}}{\text{hypotenuse}}$, $\tan = \frac{\text{opposite}}{\text{adjacent}}$.
- Unit circle: the point at angle $\theta$ is $(\cos\theta, \sin\theta)$. Signs by quadrant:

| Quadrant | Angles | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- | --- |
| I | $0$ to $\frac{\pi}{2}$ | + | + | + |
| II | $\frac{\pi}{2}$ to $\pi$ | + | − | − |
| III | $\pi$ to $\frac{3\pi}{2}$ | − | − | + |
| IV | $\frac{3\pi}{2}$ to $2\pi$ | − | + | − |

- Memory aid: "All Students Take Calculus" (All, Sin, Tan, Cos are positive in I, II, III, IV).
- Range: $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$. $\tan$ can be any real number.
- Angles past $\frac{\pi}{2}$: find the **reference angle** (the distance to the nearest $0$ or $\pi$ on the $x$-axis), read its value from the table, then attach the quadrant's sign.

#### Spot it

- **A linear system whose unknowns are $\sin\alpha$, $\cos\beta$, $\tan\gamma$** → rename them $x, y, z$, solve, then read the angles from the table. With options given, plugging them in is often faster.
- **An angle in degrees, options in multiples of $\pi$** → multiply by $\frac{\pi}{180}$ and simplify the fraction.
- **One trig value plus a quadrant** → $\sin^2\theta + \cos^2\theta = 1$ for the size, then the quadrant for the sign.
- **An angle like $\frac{2\pi}{3}$, $\frac{5\pi}{4}$ or $240^\circ$** → reference angle from the table, then the sign from "All Students Take Calculus".

#### Worked example

**Example 1. Sample-style system: solve for angles in $[0, \tfrac{\pi}{2}]$.**

$$
\begin{aligned}
2\sin\alpha + \cos\beta + \tan\gamma &= 2 \\
2\sin\alpha - \cos\beta + 2\tan\gamma &= 3 \\
4\sin\alpha + 3\cos\beta - \tan\gamma &= 1
\end{aligned}
$$

**Step 1 — Rename the unknowns.** Let $x = \sin\alpha$, $y = \cos\beta$, $z = \tan\gamma$. *Why: now it is an ordinary linear system.*

$$
2x + y + z = 2, \qquad 2x - y + 2z = 3, \qquad 4x + 3y - z = 1
$$

**Step 2 — Eliminate $x$ (equation 2 minus equation 1).** $-2y + z = 1$, so $z = 1 + 2y$.

**Step 3 — Eliminate $x$ again (equation 3 minus 2 × equation 1).** $(4x - 4x) + (3y - 2y) + (-z - 2z) = 1 - 4$, so $y - 3z = -3$.

**Step 4 — Substitute $z = 1 + 2y$.** $y - 3 - 6y = -3$, so $-5y = 0$ and $y = 0$.

**Step 5 — Back-substitute.** $z = 1$. From equation 1: $2x + 0 + 1 = 2$, so $x = \frac{1}{2}$.

**Step 6 — Turn values back into angles (use the table).** $\sin\alpha = \frac{1}{2}$ gives $\alpha = \frac{\pi}{6}$. $\cos\beta = 0$ gives $\beta = \frac{\pi}{2}$. $\tan\gamma = 1$ gives $\gamma = \frac{\pi}{4}$.

**Step 7 — Check equation 3.** $4 \cdot \frac{1}{2} + 3 \cdot 0 - 1 = 2 - 1 = 1$. Correct. **Answer: $\alpha = \tfrac{\pi}{6}$, $\beta = \tfrac{\pi}{2}$, $\gamma = \tfrac{\pi}{4}$.**

**Example 2. Identity and quadrant: $\sin\theta = \frac{3}{5}$ and $\theta$ is in quadrant II. Find $\cos\theta$ and $\tan\theta$.**

**Step 1 — Use $\sin^2 + \cos^2 = 1$.** $\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, so $\cos\theta = \pm\frac{4}{5}$.

**Step 2 — Pick the sign.** In quadrant II, $\cos$ is negative: $\cos\theta = -\frac{4}{5}$.

**Step 3 — Divide.** $\tan\theta = \frac{3/5}{-4/5} = -\frac{3}{4}$. **Answer: $\cos\theta = -\tfrac{4}{5}$, $\tan\theta = -\tfrac{3}{4}$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- On a multiple-choice question, plugging each option's angles into the equations is often faster than solving.
- If solving gives $\sin\alpha = 2$ or $\cos\beta = -1.5$, there is no real angle. Recheck your arithmetic.
- $\cos\beta = -1$ means $\beta = \pi$, and $\tan\gamma = 0$ means $\gamma = 0$ (or $\pi$). These values appear in the public sample.
- Calculator in degree mode while the question uses radians (or the reverse) is a classic slip. Know the table by heart instead.
- $\sin$ and $\cos$ swap between $\frac{\pi}{6}$ and $\frac{\pi}{3}$. Remember that $\sin$ rises from $0$ to $1$ as the angle goes from $0$ to $\frac{\pi}{2}$.
- $\sin^2\theta$ means $(\sin\theta)^2$, not $\sin(\theta^2)$.

</div>

#### Quick self-check

1. *Exam level.* Convert $240^\circ$ to radians, and find $\sin 240^\circ$.

<details><summary>Show answer</summary>

**Step 1 — Convert.** $240 \cdot \frac{\pi}{180} = \mathbf{\tfrac{4\pi}{3}}$.

**Step 2 — Locate.** $\frac{4\pi}{3} = \pi + \frac{\pi}{3}$, in quadrant III, where $\sin$ is negative.

**Step 3 — Value.** $\sin 240^\circ = -\sin 60^\circ = \mathbf{-\tfrac{\sqrt{3}}{2}}$.

</details>

2. *Warm-up.* $\cos\left(\frac{2\pi}{3}\right)$?

<details><summary>Show answer</summary>

$\frac{2\pi}{3} = \pi - \frac{\pi}{3}$, in quadrant II, where $\cos$ is negative. So $\cos\frac{2\pi}{3} = -\cos\frac{\pi}{3} = \mathbf{-\tfrac{1}{2}}$.

</details>

3. *Exam level.* $\tan\theta = 1$ and $\theta$ is in quadrant III (between $\pi$ and $\frac{3\pi}{2}$). Find $\theta$ and $\sin\theta$.

<details><summary>Show answer</summary>

**Step 1 — Reference angle.** $\tan = 1$ at $\frac{\pi}{4}$.

**Step 2 — Move to quadrant III.** $\theta = \pi + \frac{\pi}{4} = \mathbf{\tfrac{5\pi}{4}}$.

**Step 3 — Sign.** $\sin$ is negative in quadrant III, so $\sin\theta = \mathbf{-\tfrac{\sqrt{2}}{2}}$.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Write the derivative table, the integral table and the exact-value trig table from memory, then check them against this lesson.
1. Redo every worked example on paper without looking, then do the quick self-checks again.
1. Make up two "unknowns are $\sin\alpha$, $\cos\beta$, $\tan\gamma$" systems with nice answers (values like $0$, $\frac{1}{2}$, $1$, $-1$), swap them with a friend or solve them a day later.
1. Practise: take the [Calculus & trig quiz](#/quiz/Calculus%20%26%20trig) under a timer.

</div>

### Additional resources

- [Khan Academy: Calculus 1](https://www.khanacademy.org/math/calculus-1) has short videos and practice on limits, derivatives and optimization.
- [3Blue1Brown: Essence of Calculus](https://www.3blue1brown.com/topics/calculus) builds visual intuition for derivatives, the chain rule and integrals.
- [Paul's Online Math Notes](https://tutorial.math.lamar.edu/) has clear notes and worked problems for Calculus I–III, including partial derivatives and the Hessian test.
