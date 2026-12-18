### Introduction

Calculus and trigonometry are not a listed exam section, but they show up inside other questions. One public sample is a linear system whose unknowns are sin α, cos β and tan γ, and the basic-ML sample asks what gradient descent differentiates. This lesson gives you the hand-calculation toolkit for both.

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

A limit asks what value f(x) approaches as x gets close to a point (or grows without bound). First try plugging the point in. If you get a number, that is the answer. If you get 0/0, simplify (factor and cancel) or use L'Hôpital. As x → ∞, only the highest powers matter.

#### Rules and formulas

| Situation | What to do | Result |
| --- | --- | --- |
| x → ∞, fraction of polynomials | Divide top and bottom by the highest power of x | Same degree: ratio of leading coefficients. Top lower: 0. Top higher: ±∞ |
| Plug in gives 0/0 | Factor and cancel the common factor | Then plug in |
| lim sin x / x as x → 0 | Special limit (x in radians) | 1 |
| lim sin(kx) / x as x → 0 | Write as k · sin(kx)/(kx) | k |
| lim (1 + 1/n)ⁿ as n → ∞ | Definition of e | e ≈ 2.718 |
| lim (1 + a/n)ⁿ as n → ∞ | Generalisation | eᵃ |
| L'Hôpital (0/0 or ∞/∞ only) | lim f/g = lim f′/g′ | Differentiate top and bottom separately |

#### Worked example

**Example 1.** lim (3x² + 5x) / (6x² − 1) as x → ∞.

1. Divide top and bottom by x²: (3 + 5/x) / (6 − 1/x²).
2. As x → ∞, 5/x → 0 and 1/x² → 0.
3. The limit is 3/6 = **1/2**.

**Example 2.** lim (x² − 4) / (x − 2) as x → 2.

1. Plugging in gives (4 − 4)/(2 − 2) = 0/0, so simplify.
2. Factor the top: x² − 4 = (x − 2)(x + 2).
3. Cancel (x − 2): the expression becomes x + 2.
4. Plug in x = 2: 2 + 2 = **4**.
5. Check with L'Hôpital: derivative of the top is 2x, of the bottom is 1, so the limit is 2·2/1 = 4.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- sin x / x → 1 only as x → 0. As x → ∞ it goes to 0.
- sin(5x)/(2x) is not 1. Rewrite as (5/2) · sin(5x)/(5x), so the limit is 5/2.
- Use L'Hôpital only on 0/0 or ∞/∞. Differentiate top and bottom separately, not with the quotient rule.
- (1 + 1/n)ⁿ → e, not 1. "1 to the power ∞" is not 1.
- Same-degree shortcut: just read the leading coefficients.

</div>

#### Quick self-check

1. lim sin(3x) / x as x → 0?

<details><summary>Show answer</summary>

sin(3x)/x = 3 · sin(3x)/(3x). The second factor → 1, so the limit is **3**.

</details>

2. lim (1 + 2/n)ⁿ as n → ∞?

<details><summary>Show answer</summary>

Use (1 + a/n)ⁿ → eᵃ with a = 2. The limit is **e²** ≈ 7.389.

</details>

3. lim (x² − x − 6) / (x − 3) as x → 3?

<details><summary>Show answer</summary>

Plug in: (9 − 3 − 6)/0 = 0/0. Factor: x² − x − 6 = (x − 3)(x + 2). Cancel to get x + 2, then plug in: 3 + 2 = **5**.

</details>

### Derivatives

#### In 30 seconds

The derivative f′(x) is the slope of f at x, the rate of change. Learn the table below by heart. Most exam derivatives are one rule from the table plus the chain rule: differentiate the outside, keep the inside, then multiply by the derivative of the inside.

#### Rules and formulas

| Function | Derivative |
| --- | --- |
| c (constant) | 0 |
| xⁿ | n·xⁿ⁻¹ |
| eˣ | eˣ |
| eᵏˣ | k·eᵏˣ |
| ln x | 1/x |
| sin x | cos x |
| cos x | −sin x |
| tan x | 1/cos²x = sec²x |
| Product u·v | u′v + uv′ |
| Quotient u/v | (u′v − uv′) / v² |
| Chain f(g(x)) | f′(g(x)) · g′(x) |
| Sigmoid σ(x) = 1/(1 + e⁻ˣ) | σ(x)(1 − σ(x)) |

#### Worked example

**Example 1 (chain rule).** f(x) = (3x² + 1)⁵. Find f′(1).

1. Outside: u⁵ with u = 3x² + 1. Its derivative is 5u⁴.
2. Inside: u = 3x² + 1, so u′ = 6x.
3. Multiply: f′(x) = 5(3x² + 1)⁴ · 6x = 30x(3x² + 1)⁴.
4. At x = 1: 3·1 + 1 = 4, and 4⁴ = 256.
5. f′(1) = 30 · 1 · 256 = **7680**.

**Example 2 (product rule).** g(x) = x²·eˣ. Find g′(1).

1. u = x², u′ = 2x. v = eˣ, v′ = eˣ.
2. g′(x) = 2x·eˣ + x²·eˣ = eˣ(x² + 2x).
3. At x = 1: e¹(1 + 2) = **3e** ≈ 8.155.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The most common mistake is forgetting the inner derivative: d/dx sin(x²) = 2x·cos(x²), not cos(x²).
- d/dx cos x = −sin x. The minus sign is easy to drop.
- (uv)′ is not u′v′. Use u′v + uv′.
- Quotient rule: the top is u′v − uv′ (u′ first). Getting the order wrong flips the sign.
- d/dx ln(g(x)) = g′(x)/g(x). For example, d/dx ln(x² + 1) = 2x/(x² + 1).
- d/dx eˣ = eˣ, but d/dx xⁿ = n·xⁿ⁻¹. Do not apply the power rule to eˣ.

</div>

#### Quick self-check

1. d/dx ln(x² + 1) at x = 1?

<details><summary>Show answer</summary>

Chain rule: 2x/(x² + 1). At x = 1: 2/(1 + 1) = **1**.

</details>

2. d/dx (x·sin x) at x = π?

<details><summary>Show answer</summary>

Product rule: sin x + x·cos x. At x = π: sin π + π·cos π = 0 + π·(−1) = **−π**.

</details>

3. d/dx e³ˣ?

<details><summary>Show answer</summary>

Outside eᵘ gives eᵘ. Inside u = 3x gives 3. So the answer is **3e³ˣ**.

</details>

### Optimization in one variable

#### In 30 seconds

At a smooth maximum or minimum the slope is zero. Solve f′(x) = 0 to find the critical points, then use the sign of f″ to classify each one. In a word problem, first write the quantity as a function of one variable, using the constraint.

#### Rules and formulas

| Step | What to do |
| --- | --- |
| 1 | Find f′(x) and solve f′(x) = 0 |
| 2 | Compute f″(x) at each critical point |
| f″ < 0 | Local maximum (curve bends down) |
| f″ > 0 | Local minimum (curve bends up) |
| f″ = 0 | Test fails. Check the sign of f′ on each side. |
| Closed interval [a, b] | Also check f(a) and f(b). The global max or min may be at an endpoint. |

#### Worked example

**Example 1 (fence word problem).** You have 40 m of fence for a rectangle. What is the largest area?

1. Let the sides be x and y. The perimeter is 2x + 2y = 40, so y = 20 − x.
2. Area: A(x) = x(20 − x) = 20x − x².
3. A′(x) = 20 − 2x. Set it to 0: x = 10.
4. A″(x) = −2 < 0, so this is a maximum.
5. y = 20 − 10 = 10. The best shape is a 10 × 10 square, with A = **100 m²**.

**Example 2 (classify critical points).** f(x) = x³ − 3x² + 1.

1. f′(x) = 3x² − 6x = 3x(x − 2). Critical points: x = 0 and x = 2.
2. f″(x) = 6x − 6.
3. At x = 0: f″(0) = −6 < 0, so this is a local max. f(0) = 1.
4. At x = 2: f″(2) = 12 − 6 = 6 > 0, so this is a local min. f(2) = 8 − 12 + 1 = −3.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Fence against a wall (only 3 sides fenced): 2x + y = 40 gives A = x(40 − 2x), so x = 10, y = 20 and A = 200, not 100.
- Fixed perimeter: the best rectangle is a square. Fixed sum a + b: the product ab is largest when a = b.
- f″ = 0 tells you nothing. For x⁴ at 0 it is a minimum, for x³ it is neither.
- Read the question: "the x where the max occurs" and "the max value" are different options.
- For a parabola ax² + bx + c, the vertex is at x = −b/(2a). A max if a < 0, a min if a > 0.

</div>

#### Quick self-check

1. Minimum value of f(x) = x² − 6x + 10?

<details><summary>Show answer</summary>

f′(x) = 2x − 6 = 0 gives x = 3. f″ = 2 > 0, so it is a minimum. f(3) = 9 − 18 + 10 = **1**.

</details>

2. Two positive numbers add to 10. What is the largest possible product?

<details><summary>Show answer</summary>

P(x) = x(10 − x). P′ = 10 − 2x = 0 gives x = 5. P″ = −2 < 0, so it is a max. P = 5 · 5 = **25**.

</details>

3. For f(x) = x⁴, what does the second-derivative test say at x = 0?

<details><summary>Show answer</summary>

f′ = 4x³ = 0 at x = 0. f″ = 12x² = 0 there, so the **test is inconclusive**. f′ < 0 to the left and f′ > 0 to the right, so x = 0 is in fact a minimum.

</details>

### Multivariable calculus and gradient descent

#### In 30 seconds

A partial derivative ∂f/∂x treats every other variable as a constant. The gradient ∇f collects all the partials into a vector that points uphill, in the direction of steepest increase. Gradient descent steps the opposite way to reduce a loss. The Hessian (the matrix of second partials) classifies critical points.

#### Rules and formulas

- Partial: ∂f/∂x means differentiate in x and treat y as a number.
- Gradient: ∇f = (∂f/∂x, ∂f/∂y).
- Critical point: ∇f = (0, 0).
- Hessian H = [[fxx, fxy], [fxy, fyy]]. Then D = fxx·fyy − fxy² (the determinant of H).

| D and fxx | Verdict |
| --- | --- |
| D > 0, fxx > 0 | Local minimum |
| D > 0, fxx < 0 | Local maximum |
| D < 0 | Saddle point |
| D = 0 | Test inconclusive |

- Gradient descent: **w ← w − η∇L(w)**, where η is the learning rate. In ML, the derivative is taken **with respect to the weights (parameters)**, not the inputs.

#### Worked example

**Example 1 (gradient).** f(x, y) = x²y + 3y². Find ∇f at (1, 2).

1. ∂f/∂x: y is a constant, so ∂f/∂x = 2xy.
2. ∂f/∂y: x is a constant, so ∂f/∂y = x² + 6y.
3. At (1, 2): ∂f/∂x = 2·1·2 = 4, and ∂f/∂y = 1 + 12 = 13.
4. ∇f(1, 2) = **(4, 13)**.

**Example 2 (one gradient-descent step).** L(w₁, w₂) = w₁² + 3w₂². Start at w = (2, 1), with η = 0.1.

1. ∇L = (2w₁, 6w₂).
2. At (2, 1): ∇L = (4, 6).
3. η∇L = 0.1 · (4, 6) = (0.4, 0.6).
4. New w = (2 − 0.4, 1 − 0.6) = **(1.6, 0.4)**.
5. Check: L went from 4 + 3 = 7 to 2.56 + 3·0.16 = 2.56 + 0.48 = 3.04. The loss fell, as it should.

**Example 3 (Hessian test).** f(x, y) = x² + xy + y² − 3x.

1. fx = 2x + y − 3 and fy = x + 2y.
2. Set both to 0. The second gives x = −2y. Substitute into the first: −4y + y − 3 = 0, so y = −1 and x = 2.
3. fxx = 2, fyy = 2, fxy = 1, so D = 2·2 − 1² = 3 > 0. Since fxx > 0, this is a **minimum**.
4. f(2, −1) = 4 − 2 + 1 − 6 = −3.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Sign: descent subtracts the gradient. w + η∇L climbs the loss (that is gradient ascent).
- Too large an η can overshoot and diverge. Too small an η makes progress slow.
- In D, square the mixed partial: fxy², not 2fxy.
- When taking ∂/∂x, a term with only y (like 3y²) differentiates to 0.
- The gradient is a vector with one entry per variable. An option that is a single number is wrong.

</div>

#### Quick self-check

1. ∂/∂y of x³y²?

<details><summary>Show answer</summary>

Treat x³ as a constant: x³ · 2y = **2x³y**.

</details>

2. Classify the critical point of f(x, y) = x² − y² at (0, 0).

<details><summary>Show answer</summary>

fxx = 2, fyy = −2, fxy = 0. D = (2)(−2) − 0² = −4 < 0, so it is a **saddle point**.

</details>

3. L(w) = (w − 3)², w = 0, η = 0.25. What is w after one step?

<details><summary>Show answer</summary>

L′(w) = 2(w − 3), so L′(0) = −6. The new w = 0 − 0.25·(−6) = 0 + 1.5 = **1.5**. It moved toward the minimum at 3.

</details>

### Basic integrals

#### In 30 seconds

Integration reverses differentiation. An indefinite integral is a family of functions, so add + C. A definite integral ∫ₐᵇ f(x) dx is a number: the signed area between the curve and the x-axis from a to b. Find an antiderivative F, then compute F(b) − F(a).

#### Rules and formulas

| Integral | Result |
| --- | --- |
| ∫ xⁿ dx (n ≠ −1) | xⁿ⁺¹/(n + 1) + C |
| ∫ 1/x dx | ln \|x\| + C |
| ∫ eˣ dx | eˣ + C |
| ∫ eᵏˣ dx | eᵏˣ/k + C |
| ∫ sin x dx | −cos x + C |
| ∫ cos x dx | sin x + C |
| ∫ (af + bg) dx | a∫f dx + b∫g dx |
| ∫ₐᵇ f(x) dx | F(b) − F(a) |

#### Worked example

**Example 1.** ∫ from 0 to 2 of (3x² + 2x) dx.

1. Antiderivative: 3·x³/3 + 2·x²/2 = x³ + x².
2. At x = 2: 8 + 4 = 12.
3. At x = 0: 0.
4. Result: 12 − 0 = **12**.

**Example 2.** ∫ from 1 to e of (1/x) dx, and ∫ from 0 to 1 of eˣ dx.

1. ∫ 1/x dx = ln x. Then ln e − ln 1 = 1 − 0 = **1**.
2. ∫ eˣ dx = eˣ. Then e¹ − e⁰ = **e − 1** ≈ 1.718.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Do not forget to divide by the new power: ∫ x² dx = x³/3, not x³.
- ∫ 1/x dx is ln |x|, not x⁰/0. The power rule fails at n = −1.
- Always subtract F(a), even when a is not 0. Example: e⁰ = 1, not 0.
- Area below the x-axis counts as negative in a definite integral.
- Check your answer by differentiating it. You should get back the integrand.

</div>

#### Quick self-check

1. ∫ (4x³ − 2) dx?

<details><summary>Show answer</summary>

4·x⁴/4 − 2x + C = **x⁴ − 2x + C**.

</details>

2. ∫ from 0 to π of sin x dx?

<details><summary>Show answer</summary>

Antiderivative: −cos x. Then −cos π − (−cos 0) = −(−1) + 1 = **2**.

</details>

3. ∫ from 1 to 4 of √x dx?

<details><summary>Show answer</summary>

√x = x^(1/2), so the antiderivative is x^(3/2) / (3/2) = (2/3)x^(3/2). At 4: (2/3)·8 = 16/3. At 1: 2/3. The result is 16/3 − 2/3 = **14/3** ≈ 4.667.

</details>

### Trigonometry

#### In 30 seconds

Work in radians: π rad = 180°. Know the exact values at 0, π/6, π/4, π/3, π/2 and π, and know the sign of each function in each quadrant. When a system has unknowns like sin α, cos β and tan γ, substitute plain letters, solve the linear system, then turn each value back into an angle.

#### Rules and formulas

- Degrees → radians: multiply by π/180. Radians → degrees: multiply by 180/π.
- 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 270° = 3π/2, 360° = 2π.

| θ | 0 | π/6 (30°) | π/4 (45°) | π/3 (60°) | π/2 (90°) | π (180°) |
| --- | --- | --- | --- | --- | --- | --- |
| sin θ | 0 | 1/2 | √2/2 | √3/2 | 1 | 0 |
| cos θ | 1 | √3/2 | √2/2 | 1/2 | 0 | −1 |
| tan θ | 0 | 1/√3 = √3/3 | 1 | √3 | undefined | 0 |

- Identity: sin²θ + cos²θ = 1. Also tan θ = sin θ / cos θ.
- Right triangle, **SOH-CAH-TOA**: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.
- Unit circle: the point at angle θ is (cos θ, sin θ). Signs by quadrant:

| Quadrant | Angles | sin | cos | tan |
| --- | --- | --- | --- | --- |
| I | 0 to π/2 | + | + | + |
| II | π/2 to π | + | − | − |
| III | π to 3π/2 | − | − | + |
| IV | 3π/2 to 2π | − | + | − |

- Memory aid: "All Students Take Calculus" (All, Sin, Tan, Cos are positive in I, II, III, IV).
- Range: −1 ≤ sin θ ≤ 1 and −1 ≤ cos θ ≤ 1. tan can be any real number.

#### Worked example

**Example 1 (sample-style system).** Solve 2 sin α + cos β + tan γ = 2, 2 sin α − cos β + 2 tan γ = 3 and 4 sin α + 3 cos β − tan γ = 1, for angles in [0, π/2].

1. Substitute x = sin α, y = cos β and z = tan γ: 2x + y + z = 2, 2x − y + 2z = 3 and 4x + 3y − z = 1.
2. Equation 2 minus equation 1: −2y + z = 1, so z = 1 + 2y.
3. Equation 3 minus 2 × equation 1: (4x − 4x) + (3y − 2y) + (−z − 2z) = 1 − 4, so y − 3z = −3.
4. Substitute z = 1 + 2y: y − 3 − 6y = −3, so −5y = 0 and y = 0.
5. Then z = 1, and from equation 1: 2x + 0 + 1 = 2, so x = 1/2.
6. Turn back into angles: sin α = 1/2 gives **α = π/6**. cos β = 0 gives **β = π/2**. tan γ = 1 gives **γ = π/4**.
7. Check equation 3: 4·(1/2) + 3·0 − 1 = 2 − 1 = 1. Correct.

**Example 2 (identity and quadrant).** sin θ = 3/5 and θ is in quadrant II. Find cos θ and tan θ.

1. cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25, so cos θ = ±4/5.
2. Quadrant II means cos is negative: cos θ = −4/5.
3. tan θ = sin θ / cos θ = (3/5)/(−4/5) = **−3/4**.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- On a multiple-choice question, plugging each option's angles into the equations is often faster than solving.
- If solving gives sin α = 2 or cos β = −1.5, there is no real angle. Recheck your arithmetic.
- cos β = −1 means β = π, and tan γ = 0 means γ = 0 (or π). These values appear in the public sample.
- Calculator in degree mode while the question uses radians (or the reverse) is a classic slip. Know the table by heart instead.
- sin and cos swap between π/6 and π/3. Remember that sin rises from 0 to 1 as the angle goes from 0 to π/2.
- sin²θ means (sin θ)², not sin(θ²).

</div>

#### Quick self-check

1. Convert 240° to radians, and find sin 240°.

<details><summary>Show answer</summary>

240 · π/180 = **4π/3**. That is π + π/3, in quadrant III, where sin is negative. sin 240° = −sin 60° = **−√3/2**.

</details>

2. cos(2π/3)?

<details><summary>Show answer</summary>

2π/3 = π − π/3, in quadrant II, where cos is negative. cos(2π/3) = −cos(π/3) = **−1/2**.

</details>

3. tan θ = 1 and θ is in quadrant III (between π and 3π/2). Find θ and sin θ.

<details><summary>Show answer</summary>

The reference angle is π/4, so θ = π + π/4 = **5π/4**. sin is negative in quadrant III, so sin θ = **−√2/2**.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Write the derivative table, the integral table and the exact-value trig table from memory, then check them against this lesson.
1. Redo every worked example on paper without looking, then do the quick self-checks again.
1. Make up two "unknowns are sin α, cos β, tan γ" systems with nice answers (values like 0, 1/2, 1, −1), swap them with a friend or solve them a day later.
1. Practise: take the [Calculus & trig quiz](#/quiz/Calculus%20%26%20trig) under a timer.

</div>

### Additional resources

- [Khan Academy: Calculus 1](https://www.khanacademy.org/math/calculus-1) has short videos and practice on limits, derivatives and optimization.
- [3Blue1Brown: Essence of Calculus](https://www.3blue1brown.com/topics/calculus) builds visual intuition for derivatives, the chain rule and integrals.
- [Paul's Online Math Notes](https://tutorial.math.lamar.edu/) has clear notes and worked problems for Calculus I–III, including partial derivatives and the Hessian test.
