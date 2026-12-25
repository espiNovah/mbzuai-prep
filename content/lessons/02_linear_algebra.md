### Introduction

Linear algebra is probably about a quarter of the exam. Every question is a quick hand calculation on small vectors and 2×2 or 3×3 matrices. This lesson covers everything in the Coursera "Mathematics for Machine Learning: Linear Algebra" course (Modules 1–5), so you do not need the videos. Aim for fast, reliable recall of the rules, not proofs.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Vectors: dot product, angles, projections and orthonormal matrices.
- Matrix shapes, products and transposes.
- Determinants of 2×2 and 3×3 matrices, and their properties.
- Solving linear systems by elimination, counting solutions, and 2×2 inverses.
- Rank, column space, nullspace and the Rank–Nullity theorem.
- Linear transformations (rotation, reflection, scaling) and change of basis.
- Eigenvalues and eigenvectors, with the trace and determinant shortcuts.
- Diagonalisation and special matrices (symmetric, Hermitian, orthogonal, nilpotent, idempotent, positive definite).

### Vectors, angles and projections

#### In 30 seconds

Think of a vector as an arrow: $(3, 1)$ means "go 3 right, 1 up". The **dot product** asks one question: how much do two arrows point the same way? Positive means roughly the same way, zero means at right angles, negative means roughly opposite. From that one number you get lengths, angles and **projections** (the "shadow" one arrow casts on another). Orthonormal matrices are pure rotations or mirror flips: they turn things but never stretch them.

Symbols: $\lVert v \rVert$ (read "norm of $v$") is the **length** of $v$. $\theta$ is the angle between two arrows. $Q^{\top}$ ("$Q$ transpose") is $Q$ with its rows turned into columns. $I$ is the identity matrix (1s on the diagonal, 0s elsewhere); it leaves every vector unchanged.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Vectors](https://www.youtube.com/watch?v=fNk_zzaMoSs) · 3Blue1Brown
- [Dot products and duality](https://www.youtube.com/watch?v=LyGKycYT2v0) · 3Blue1Brown

</div>

#### Rules and formulas

**Dot product**

$$
u \cdot v = u_1v_1 + u_2v_2 + \dots + u_nv_n
$$

*In words: pair up the entries, multiply each pair, add the results.*

**Length (norm)**

$$
\lVert u \rVert = \sqrt{u \cdot u} = \sqrt{u_1^2 + u_2^2 + \dots + u_n^2}
$$

*In words: Pythagoras. Square each entry, add them, take the square root.*

**Angle**

$$
\cos\theta = \frac{u \cdot v}{\lVert u \rVert \, \lVert v \rVert}
$$

*In words: the angle depends on how much the vectors overlap, divided by their lengths.*

**Projection of $u$ onto $v$**

$$
\text{scalar: } \frac{u \cdot v}{\lVert v \rVert} \qquad\qquad \text{vector: } \frac{u \cdot v}{v \cdot v}\, v
$$

*In words: the scalar projection is the signed length of $u$'s shadow on $v$ (a number). The vector projection is that shadow as an arrow pointing along $v$.*

| Idea | Formula |
| --- | --- |
| Orthogonal (perpendicular) | $u \cdot v = 0$ |
| Unit vector (length 1, same direction) | $v / \lVert v \rVert$ |
| Orthonormal matrix $Q$ | columns have length 1 and are mutually perpendicular: $Q^{\top}Q = I$ |
| Consequences | $Q^{-1} = Q^{\top}$, $\lVert Qx \rVert = \lVert x \rVert$, $\det Q = \pm 1$ |

- $u \cdot v > 0$ means the angle is acute, $= 0$ means $90^\circ$, $< 0$ means obtuse.
- Projecting onto $v$ gives the same answer for $v$ and any multiple of $v$.

#### Spot it

- **"Perpendicular", "orthogonal" or "at right angles"** → compute only the dot product. 0 means yes; anything else means no.
- **"Projection of $u$ onto $v$", with options that mix $\sqrt{\ }$ and plain fractions** → first decide: a number (scalar, divide by $\lVert v \rVert$) or an arrow (vector, divide by $v \cdot v$, then times $v$).
- **"Angle between"** → $\cos\theta = \dfrac{u \cdot v}{\lVert u \rVert\,\lVert v \rVert}$. Expect a friendly angle ($30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$); if you get an ugly cosine, recheck the arithmetic.
- **A matrix with $\tfrac{1}{\sqrt2}$-type entries and a question about $Q^{-1}$ or $\lVert Qx \rVert$** → test for orthonormal columns. If they pass, the inverse is the transpose and lengths do not change.

#### Worked example

**Example 1. Angle and projection. Let $u = (1, 2)$ and $v = (3, 1)$.**

**Step 1 — Dot product.** $u \cdot v = 1 \cdot 3 + 2 \cdot 1 = 3 + 2 = 5$.

**Step 2 — Lengths.** $\lVert u \rVert = \sqrt{1^2 + 2^2} = \sqrt{1 + 4} = \sqrt5$ and $\lVert v \rVert = \sqrt{3^2 + 1^2} = \sqrt{9 + 1} = \sqrt{10}$.

**Step 3 — Angle.**

$$
\cos\theta = \frac{5}{\sqrt5 \cdot \sqrt{10}} = \frac{5}{\sqrt{50}} = \frac{5}{5\sqrt2} = \frac{1}{\sqrt2} \quad\Rightarrow\quad \theta = 45^\circ
$$

**Step 4 — Scalar projection.** Divide by the length of $v$: $\dfrac{5}{\sqrt{10}} = \dfrac{\sqrt{10}}{2} \approx 1.58$.

**Step 5 — Vector projection.** Divide by $v \cdot v = 10$, then multiply by $v$: $\dfrac{5}{10}(3, 1) = (1.5,\ 0.5)$.

**Step 6 — Check.** The leftover part is $u - (1.5, 0.5) = (-0.5,\ 1.5)$, and $(-0.5, 1.5) \cdot (3, 1) = -1.5 + 1.5 = 0$. *Why check this:* the leftover part of $u$ must be perpendicular to $v$, so a dot product of 0 confirms the projection. **Answer: $\theta = 45^\circ$, scalar projection $\tfrac{\sqrt{10}}{2} \approx 1.58$, vector projection $(1.5,\ 0.5)$.**

**Example 2. Is $Q$ orthonormal, and what is $Q^{-1}$?**

$$
Q = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}
$$

**Step 1 — Column lengths.** Column 1 is $\tfrac{1}{\sqrt2}(1, 1)$, length $\sqrt{\tfrac12 + \tfrac12} = 1$. Column 2 is $\tfrac{1}{\sqrt2}(-1, 1)$, length 1 as well.

**Step 2 — Columns perpendicular.** Column 1 $\cdot$ column 2 $= \tfrac12(-1 + 1) = 0$. Yes.

**Step 3 — Conclude.** So $Q^{\top}Q = I$, and the inverse is just the transpose (Q is a $45^\circ$ rotation):

$$
Q^{-1} = Q^{\top} = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}
$$

**Answer: yes, $Q$ is orthonormal, and $Q^{-1}$ is the transpose shown above.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Vector projection divides by **$v \cdot v = \lVert v \rVert^2$**, not $\lVert v \rVert$. Scalar projection divides by $\lVert v \rVert$. Options usually include both.
- "Projection of $u$ onto $v$" uses $v$ in the denominator, not $u$. Swapping them is a classic distractor.
- Orthogonal means $u \cdot v = 0$. Check it in your head before anything else.
- An orthogonal matrix needs unit-length columns too. $\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$ has perpendicular columns but is not orthogonal ($Q^{\top}Q = 2I$).
- For an orthogonal $Q$, never compute the inverse by hand: just transpose.

</div>

#### Quick self-check

1. *Warm-up.* Are $(2, -1, 3)$ and $(1, 5, 1)$ orthogonal?

<details><summary>Show answer</summary>

Yes. **Step 1 — Dot product:** $(2)(1) + (-1)(5) + (3)(1) = 2 - 5 + 3 = 0$. **Step 2:** a dot product of 0 means perpendicular.

</details>

2. *Exam level.* Find the vector projection of $u = (3, 4)$ onto $v = (1, 1)$.

<details><summary>Show answer</summary>

**Step 1:** $u \cdot v = 3 + 4 = 7$. **Step 2:** $v \cdot v = 1 + 1 = 2$. **Step 3:** projection $= \tfrac72(1, 1) = (3.5,\ 3.5)$.

</details>

3. *Warm-up.* $Q$ is orthogonal and $\lVert x \rVert = 5$. What is $\lVert Qx \rVert$?

<details><summary>Show answer</summary>

$\lVert Qx \rVert = 5$. Orthogonal matrices only rotate or reflect, so lengths do not change: $\lVert Qx \rVert^2 = x^{\top}Q^{\top}Qx = x^{\top}x = 25$.

</details>

4. *Exam level.* What is the angle between $u = (1, 0, 1)$ and $v = (0, 1, 1)$? Options: $30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$.

<details><summary>Show answer</summary>

**Step 1 — Dot product:** $1 \cdot 0 + 0 \cdot 1 + 1 \cdot 1 = 1$. **Step 2 — Lengths:** both are $\sqrt{1 + 0 + 1} = \sqrt2$. **Step 3 — Cosine:** $\cos\theta = \dfrac{1}{\sqrt2 \cdot \sqrt2} = \dfrac12$, so $\theta = 60^\circ$. **Answer: $60^\circ$.** ($45^\circ$ comes from dividing by $\sqrt2$ only once.)

</details>

### Matrix shapes and products

#### In 30 seconds

A matrix is a grid of numbers; "$m \times n$" means $m$ rows and $n$ columns. Most "which product is defined?" questions are answered by the shapes alone, like checking that two puzzle pieces fit. Each entry of $AB$ is one dot product: a row of $A$ against a column of $B$. Order matters: $AB$ and $BA$ are usually different, and one may not even exist.

Symbols: $A^{\top}$ (transpose) flips $A$ over its diagonal, so row 1 becomes column 1. $A^{-1}$ (inverse) is the matrix that undoes $A$: $AA^{-1} = I$. $(AB)_{ij}$ means the entry in row $i$, column $j$ of $AB$.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Matrix multiplication as composition](https://www.youtube.com/watch?v=XkY2DOUCWMU) · 3Blue1Brown

</div>

#### Rules and formulas

$$
(m \times \underline{n})\,(\underline{n} \times p) = (m \times p)
$$

*In words: the inner sizes must match; the outer sizes give the shape of the answer.*

$$
(AB)_{ij} = (\text{row } i \text{ of } A) \cdot (\text{column } j \text{ of } B)
$$

*In words: to fill one box of the answer, walk along a row of $A$ and down a column of $B$, multiplying and adding.*

| Rule | Detail |
| --- | --- |
| Not commutative | $AB \neq BA$ in general |
| Transpose | $(A^{\top})_{ij} = A_{ji}$, and $(AB)^{\top} = B^{\top}A^{\top}$ |
| Inverse of a product | $(AB)^{-1} = B^{-1}A^{-1}$ |
| Vectors ($n \times 1$) | $u^{\top}v$ is $1 \times 1$ (a number), $uv^{\top}$ is $n \times n$ (rank 1) |
| Identity | $AI = IA = A$ |

#### Spot it

- **"Which product is (not) possible / defined?"** → write the shapes side by side and compare only the two inner numbers. No arithmetic needed.
- **"What is the shape of …?"** → transpose first if there is a $^{\top}$ (it swaps $m \times n$ to $n \times m$), then read the outer numbers.
- **"Find entry $(i, j)$ of $AB$"** → compute only row $i$ of $A$ times column $j$ of $B$. Never build the whole product.
- **$(AB)^{\top}$ or $(AB)^{-1}$ among the options** → the order reverses: $B^{\top}A^{\top}$, $B^{-1}A^{-1}$.

#### Worked example

**Example 1. Multiply $A$ (2×3) by $B$ (3×2).**

$$
A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \end{bmatrix} \ (2 \times 3), \qquad B = \begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 0 & 4 \end{bmatrix} \ (3 \times 2)
$$

**Step 1 — Shapes.** $(2 \times 3)(3 \times 2) = 2 \times 2$, so $AB$ exists. $BA$ is $(3 \times 2)(2 \times 3) = 3 \times 3$.

**Step 2 — Entry (1, 1).** Row 1 of $A$ $\cdot$ column 1 of $B$ $= 1 \cdot 1 + 2 \cdot 2 + 0 \cdot 0 = 5$.

**Step 3 — Entry (1, 2).** Row 1 $\cdot$ column 2 $= 1 \cdot 0 + 2 \cdot 1 + 0 \cdot 4 = 2$.

**Step 4 — Entry (2, 1).** Row 2 $\cdot$ column 1 $= 0 \cdot 1 + 1 \cdot 2 + 3 \cdot 0 = 2$.

**Step 5 — Entry (2, 2).** Row 2 $\cdot$ column 2 $= 0 \cdot 0 + 1 \cdot 1 + 3 \cdot 4 = 13$.

**Step 6 — Assemble.**

$$
AB = \begin{bmatrix} 5 & 2 \\ 2 & 13 \end{bmatrix}
$$

**Answer: $AB$ is the 2×2 matrix above; $BA$ would be 3×3.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Check shapes first. If an option has the wrong shape, eliminate it without computing.
- "Which product is **not** possible?" Write the shapes side by side and compare only the two inner numbers. $(2 \times 2)(3 \times 3)$ fails because $2 \neq 3$. A square matrix can still be the wrong size.
- $(AB)^{\top} = B^{\top}A^{\top}$ and $(AB)^{-1} = B^{-1}A^{-1}$: the order reverses (like taking off socks and shoes). "$A^{\top}B^{\top}$" is the trap.
- If the question asks for one entry, compute only that row-times-column.
- $A^{\top}A$ is always square and symmetric, whatever the shape of $A$.

</div>

#### Quick self-check

1. *Warm-up.* $A$ is $3 \times 2$ and $B$ is $3 \times 4$. What is the shape of $A^{\top}B$?

<details><summary>Show answer</summary>

**Step 1:** $A^{\top}$ is $2 \times 3$. **Step 2:** $(2 \times 3)(3 \times 4)$: inner 3s match, so the answer is $2 \times 4$.

</details>

2. *Warm-up.* Simplify $(ABC)^{\top}$.

<details><summary>Show answer</summary>

$C^{\top}B^{\top}A^{\top}$. Reverse the order and transpose each factor.

</details>

3. *Warm-up.* $u = (1, 2)$ and $v = (3, 4)$ as column vectors. What are $u^{\top}v$ and $uv^{\top}$?

<details><summary>Show answer</summary>

$u^{\top}v = 1 \cdot 3 + 2 \cdot 4 = 11$ (a number). For $uv^{\top}$, row $i$ is $u_i$ times $(3, 4)$:

$$
uv^{\top} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}\begin{bmatrix} 3 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 4 \\ 6 & 8 \end{bmatrix}
$$

</details>

4. *Exam level.* $A = \begin{bmatrix} 1 & 0 & 2 \\ -1 & 3 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1 \\ 0 & 3 \\ 1 & -1 \end{bmatrix}$. What is entry $(2, 1)$ of $(AB)^{\top}$?

<details><summary>Show answer</summary>

**Step 1 — Undo the transpose:** entry $(2, 1)$ of $(AB)^{\top}$ is entry $(1, 2)$ of $AB$. **Step 2 — One row times one column:** row 1 of $A$ $\cdot$ column 2 of $B$ $= 1 \cdot 1 + 0 \cdot 3 + 2 \cdot (-1) = -1$. **Answer: $-1$.** (Forgetting the transpose gives entry $(2, 1)$ of $AB$, which is $-2 + 0 + 2 = 0$.)

</details>

### Determinants

#### In 30 seconds

Picture a unit square being pushed through the matrix. The **determinant** ($\det$) is one number that says how much its area (or volume, in 3D) gets multiplied. $\det = 3$: areas triple. $\det = 0$: space is squashed flat, information is lost, so the matrix has no inverse. A negative determinant means the picture is also flipped, like a mirror image.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [The determinant](https://www.youtube.com/watch?v=Ip3X9LOh2dk) · 3Blue1Brown

</div>

#### Rules and formulas

**2×2**

$$
\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc
$$

*In words: main diagonal product minus the other diagonal product.*

**3×3 (cofactor expansion along row 1)**

$$
\det A = a_{11}\begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} - a_{12}\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} + a_{13}\begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}
$$

*In words: for each entry of row 1, cover its row and column, take the 2×2 determinant of what is left, multiply by the entry, and use the signs $+,\ -,\ +$.*

The signs follow a checkerboard: $\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$

| Rule | Detail |
| --- | --- |
| Triangular or diagonal | $\det$ = product of the diagonal |
| Product | $\det(AB) = \det A \cdot \det B$ |
| Transpose, inverse | $\det(A^{\top}) = \det A$, $\det(A^{-1}) = 1/\det A$ |
| Scaling | $\det(cA) = c^n \det A$ for an $n \times n$ matrix (each of the $n$ rows gets a factor $c$) |
| Row swap | flips the sign |
| Add a multiple of one row to another | $\det$ unchanged |
| Multiply one row by $c$ | $\det$ multiplied by $c$ |
| Zero row, or two equal / proportional rows | $\det = 0$ |

#### Spot it

- **A 2×2 or 3×3 full of numbers, "find det"** → first scan for shortcuts: triangular (multiply the diagonal), a zero row, or proportional rows ($\det = 0$). Otherwise expand along the row or column with the most zeros.
- **"$\det A = d$; find $\det(cA)$, $\det(A^{-1})$, $\det(A^{\top})$ or $\det(AB)$"** → no entries are needed; use the property table. Watch the size $n$ in $c^n$.
- **"For which $k$ is the matrix singular / not invertible?"** → set $\det = 0$ and solve for $k$.
- **"Area (or volume) scale factor"** → that is $\lvert \det \rvert$.

#### Worked example

**Example 1. Find $\det A$ by cofactor expansion.**

$$
A = \begin{bmatrix} 2 & 1 & 3 \\ 0 & 4 & 1 \\ 1 & 2 & 1 \end{bmatrix}
$$

**Step 1 — Plan.** Expand along row 1 (entries 2, 1, 3) with signs $+,\ -,\ +$.

**Step 2 — First term.** Cover row 1 and column 1: $+2 \cdot \begin{vmatrix} 4 & 1 \\ 2 & 1 \end{vmatrix} = 2 \cdot (4 \cdot 1 - 1 \cdot 2) = 2 \cdot 2 = 4$.

**Step 3 — Second term (minus sign!).** Cover row 1 and column 2: $-1 \cdot \begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} = -1 \cdot (0 \cdot 1 - 1 \cdot 1) = -1 \cdot (-1) = 1$.

**Step 4 — Third term.** Cover row 1 and column 3: $+3 \cdot \begin{vmatrix} 0 & 4 \\ 1 & 2 \end{vmatrix} = 3 \cdot (0 \cdot 2 - 4 \cdot 1) = 3 \cdot (-4) = -12$.

**Step 5 — Add.** $\det A = 4 + 1 - 12 = -7$. **Answer: $\det A = -7$.**

Tip: expanding along column 1 is just as valid, and it has a zero: $2 \cdot (4 - 2) - 0 + 1 \cdot (1 \cdot 1 - 3 \cdot 4) = 4 - 11 = -7$. Same answer.

**Example 2. Properties. $A$ is 3×3 with $\det A = 2$.**

**Step 1 — Scale.** $\det(2A) = 2^3 \cdot 2 = 16$ (not 4). *Why:* all 3 rows are doubled, so the factor is $2 \cdot 2 \cdot 2$.

**Step 2 — Inverse.** $\det(A^{-1}) = \tfrac12$.

**Step 3 — Product.** $\det(A^{\top}A) = 2 \cdot 2 = 4$.

**Step 4 — Row swap.** Swapping two rows of $A$ flips the sign: $\det$ becomes $-2$. **Answer: $16$, $\tfrac12$, $4$ and $-2$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **$\det(cA) = c^n \det A$.** The most common trap. For 3×3, $\det(2A) = 8 \det A$.
- $\det(A + B) \neq \det A + \det B$. There is no rule for sums.
- Forgetting the minus sign on the middle cofactor is the most common 3×3 error. Distractors often equal the answer with that sign flipped.
- Expand along the row or column with the most zeros.
- Spot proportional rows or columns first: if you see one, $\det = 0$ and you are done.

</div>

#### Quick self-check

1. *Warm-up.* $\det\begin{bmatrix} 2 & 5 & 7 \\ 0 & 3 & 1 \\ 0 & 0 & -1 \end{bmatrix} = ?$

<details><summary>Show answer</summary>

Everything below the diagonal is 0 (upper triangular), so multiply the diagonal: $2 \cdot 3 \cdot (-1) = -6$.

</details>

2. *Warm-up.* $A$ is 2×2 with $\det A = 4$. Find $\det(3A)$.

<details><summary>Show answer</summary>

$n = 2$, so $\det(3A) = 3^2 \cdot 4 = 9 \cdot 4 = 36$.

</details>

3. *Exam level.* $A$ and $B$ are 3×3 with $\det A = 2$ and $\det B = 5$. Find $\det(A^{\top}B^{-1})$.

<details><summary>Show answer</summary>

**Step 1 — Split the product:** $\det(A^{\top}) \cdot \det(B^{-1})$. **Step 2 — Use the rules:** $2 \cdot \tfrac15 = \tfrac25$.

</details>

4. *Exam level.* $A$ is 3×3 with $\det A = 3$. Find $\det(2A^{-1}A^{\top})$. Options: $2$, $6$, $8$, $24$.

<details><summary>Show answer</summary>

**Step 1 — Pull out the scalar:** the matrix is 3×3, so the 2 becomes $2^3 = 8$. **Step 2 — Split the product:** $\det(A^{-1}) \cdot \det(A^{\top}) = \tfrac13 \cdot 3 = 1$. **Step 3 — Combine:** $8 \cdot 1 = 8$. **Answer: 8.** (Using $2$ instead of $2^3$ gives 2.)

</details>

### Solving linear systems and inverses

#### In 30 seconds

A linear system $Ax = b$ is just several equations at once, written as a matrix ($A$ holds the coefficients, $x$ the unknowns, $b$ the right-hand sides). **Gaussian elimination** is the school method of "subtract equations to cancel a variable", done tidily: make zeros below each **pivot** (the first non-zero number in a row), then solve from the bottom up (back-substitution). Going further to reduced row echelon form (RREF) gives each unknown directly. A system always has 0, 1 or infinitely many solutions, and the final rows tell you which.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Inverse matrices, column space and null space](https://www.youtube.com/watch?v=uQhTuRlWMxw) · 3Blue1Brown

</div>

#### Rules and formulas

| Allowed row operation | Effect |
| --- | --- |
| Swap two rows | Same solutions |
| Multiply a row by $c \neq 0$ | Same solutions |
| Add a multiple of one row to another | Same solutions |

| What you see after elimination | Number of solutions |
| --- | --- |
| A row $[\,0 \ 0 \ \cdots \ 0 \mid c\,]$ with $c \neq 0$ (it says $0 = c$) | 0 (inconsistent) |
| A pivot in every column of $A$, no bad row | exactly 1 |
| Fewer pivots than unknowns, no bad row | $\infty$ (free variables = unknowns − pivots) |

- Square $A$: unique solution $\iff \det A \neq 0 \iff A$ is invertible.
- RREF: each pivot is 1, and it is the only non-zero entry in its column.

**2×2 inverse**

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

*In words: swap the two diagonal entries, flip the signs of the other two, divide everything by the determinant.*

#### Spot it

- **"Solve …" and the options are four candidate solutions** → plug the options into the equations. One equation usually removes most of them.
- **"How many solutions?" or "for which $k$ is there a unique / no / infinitely many solution(s)?"** → for a square system, start with $\det$: non-zero means exactly one. If $\det = 0$, eliminate and look at the last row ($0 = c$ means none, $0 = 0$ means infinitely many).
- **Unknowns hidden inside $\sin$, $\cos$, $\tan$, $e^x$ or $\log$** → rename them as $x, y, z$, solve the ordinary system, then convert back.
- **"Inverse of a 2×2"** → $\det$ first (0 means no inverse), then swap, negate, divide. Check one entry of $AA^{-1}$.

#### Worked example

**Example 1. Gaussian elimination. Solve $x + 2y + z = 8$, $\ 2x + y - z = 1$, $\ x - y + 2z = 5$.**

**Step 1 — Write the augmented matrix.** Coefficients, then a bar, then the right-hand sides:

$$
\left[\begin{array}{ccc|c} 1 & 2 & 1 & 8 \\ 2 & 1 & -1 & 1 \\ 1 & -1 & 2 & 5 \end{array}\right]
$$

**Step 2 — Clear $x$ from row 2.** $R_2 \leftarrow R_2 - 2R_1$: $[\,0,\ -3,\ -3 \mid -15\,]$.

**Step 3 — Clear $x$ from row 3.** $R_3 \leftarrow R_3 - R_1$: $[\,0,\ -3,\ 1 \mid -3\,]$.

**Step 4 — Tidy row 2.** $R_2 \leftarrow R_2 \div (-3)$: $[\,0,\ 1,\ 1 \mid 5\,]$.

**Step 5 — Clear $y$ from row 3.** $R_3 \leftarrow R_3 + 3R_2$: $[\,0,\ 0,\ 4 \mid 12\,]$, so $4z = 12$ and $z = 3$.

**Step 6 — Back-substitute into row 2.** $y + z = 5$, so $y = 5 - 3 = 2$.

**Step 7 — Back-substitute into row 1.** $x + 2(2) + 3 = 8$, so $x = 8 - 7 = 1$.

**Step 8 — Check in equation 3.** $1 - 2 + 6 = 5$. Correct. **Answer: $(x, y, z) = (1, 2, 3)$.**

**Example 2. 2×2 inverse. Invert $A = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$.**

**Step 1 — Determinant.** $\det A = 3 \cdot 2 - 1 \cdot 5 = 6 - 5 = 1$.

**Step 2 — Swap, negate, divide.**

$$
A^{-1} = \frac11\begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}
$$

**Step 3 — Check.** Confirm that $AA^{-1} = I$:

$$
AA^{-1} = \begin{bmatrix} 6 - 5 & -3 + 3 \\ 10 - 10 & -5 + 6 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
$$

**Answer: $A^{-1} = \begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **Plug the options in.** Substituting the four options into the equations is often faster than elimination. One equation usually kills two or three options.
- **Disguised systems.** If the unknowns are $\sin\alpha$, $\cos\beta$ or $\tan\gamma$, rename them $x = \sin\alpha$, $y = \cos\beta$ and so on, solve the ordinary linear system, then read off the angles. Example: $\sin\alpha + \cos\beta = \tfrac32$ and $\sin\alpha - \cos\beta = \tfrac12$. Adding gives $2\sin\alpha = 2$, so $\sin\alpha = 1$ and $\cos\beta = \tfrac12$, so $\alpha = 90^\circ$, $\beta = 60^\circ$.
- Two equations with proportional left sides: if the right sides are in the same ratio, $\infty$ solutions; otherwise, 0. Example: $x + 2y = 3$ and $2x + 4y = 6$ has $\infty$; $2x + 4y = 7$ has none.
- In the 2×2 inverse, the diagonal is **swapped** and the off-diagonal is **negated**, not the other way round. Always check one entry of $AA^{-1}$.
- A homogeneous system $Ax = 0$ (all right sides zero) always has $x = 0$, so it never has 0 solutions.

</div>

#### Quick self-check

1. *Warm-up.* How many solutions does $x + y = 3$, $2x + 2y = 7$ have?

<details><summary>Show answer</summary>

None. **Step 1:** doubling the first equation gives $2x + 2y = 6$. **Step 2:** that contradicts $2x + 2y = 7$ (it would mean $6 = 7$). Elimination leaves the bad row $[\,0 \ 0 \mid 1\,]$.

</details>

2. *Warm-up.* Find the inverse of $\begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}$.

<details><summary>Show answer</summary>

**Step 1:** $\det = 2 \cdot 2 - 1 \cdot 3 = 4 - 3 = 1$. **Step 2 — swap, negate, divide by 1:**

$$
\begin{bmatrix} 2 & -1 \\ -3 & 2 \end{bmatrix}
$$

</details>

3. *Exam level.* For which $k$ does $x + ky = 1$, $2x + 4y = 3$ have exactly one solution?

<details><summary>Show answer</summary>

**Step 1:** exactly one solution needs $\det \neq 0$: $\begin{vmatrix} 1 & k \\ 2 & 4 \end{vmatrix} = 4 - 2k$. **Step 2:** $4 - 2k \neq 0$, so $k \neq 2$. (At $k = 2$ the system has no solution, because $2 \cdot 1 \neq 3$.)

</details>

### Rank, column space and nullspace

#### In 30 seconds

Imagine each column of a matrix as a direction you are allowed to travel. **Rank** counts how many of those directions are genuinely new (not just combinations of the others). The **column space** is every place you can reach, i.e. every possible $Ax$. The **nullspace** is every input $x$ that $A$ squashes to zero; its size is the **nullity**. Rank–Nullity says these trade off: each column is either a pivot (adds to rank) or a free variable (adds a nullspace direction).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Linear combinations, span and basis vectors](https://www.youtube.com/watch?v=k7RM-ot2NWY) · 3Blue1Brown
- [Inverse matrices, column space and null space](https://www.youtube.com/watch?v=uQhTuRlWMxw) · 3Blue1Brown

</div>

#### Rules and formulas

$$
\text{rank} + \text{nullity} = n \ (\text{number of columns})
$$

*In words: every column either brings a new direction (rank) or is "wasted" and lets some non-zero input go to zero (nullity).*

| Term | Meaning |
| --- | --- |
| Rank | number of pivots after elimination = independent rows = independent columns |
| Column space | span of the columns (all their combinations), all possible $Ax$. Its dimension is the rank |
| Nullspace | all $x$ with $Ax = 0$. Its dimension is the nullity |
| Rank bound | $\text{rank} \le \min(m, n)$ for an $m \times n$ matrix |
| Square $n \times n$ | invertible $\iff$ rank $= n$ $\iff$ nullity $= 0$ $\iff \det \neq 0$ |
| Rank of a product | $\text{rank}(AB) \le \min(\text{rank } A, \text{rank } B)$ |
| $AB = I_m$ with $A$ $m \times n$, $B$ $n \times m$ | $\text{rank } A = \text{rank } B = m$, which needs $n \ge m$ |
| Outer product | $uv^{\top}$ with $u, v \neq 0$ has rank 1 |

- $Ax = b$ has a solution exactly when $b$ is in the column space.

**What a matrix does to independence**

| Map | Independent vectors $v_1, \dots, v_k$ | Dependent vectors |
| --- | --- | --- |
| Any $A$ | may become dependent | **stay dependent**: if $c_1v_1 + \dots + c_kv_k = 0$, then $c_1Av_1 + \dots + c_kAv_k = 0$ with the same weights |
| Invertible $A$ ($\det \neq 0$) | **stay independent** | stay dependent |
| Singular $A$ ($\det = 0$) | can become dependent: anything in the nullspace is sent to $0$ | stay dependent |

*In words: a matrix can never create independence. An invertible matrix keeps it, because you could undo the map with $A^{-1}$. A singular matrix squashes some direction to zero and can lose it.*

#### Spot it

- **"Rank of" a small matrix** → look for a row that is a multiple or a sum of other rows first. Only eliminate and count pivots if nothing jumps out.
- **"Dimension of the nullspace", "nullity" or "number of free variables", given the size and rank** → columns − rank. Ignore the number of rows.
- **"$AB = I$", "can $AB$ be the identity?" or "rank of $AB$"** → use $\text{rank}(AB) \le \min(\text{rank } A, \text{rank } B) \le$ the smallest dimension involved.
- **"Are $Av_1, \dots, Av_k$ independent?"** → check whether the $v_i$ are independent and whether $A$ is invertible ($\det \neq 0$).

#### Worked example

**Example 1. Find the rank and nullspace of $A$.**

$$
A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 3 \\ 3 & 7 & 4 \end{bmatrix}
$$

**Step 1 — Eliminate below the first pivot.** $R_2 \leftarrow R_2 - 2R_1$ gives $[0, 1, 1]$. $R_3 \leftarrow R_3 - 3R_1$ gives $[0, 1, 1]$.

**Step 2 — Eliminate below the second pivot.** $R_3 \leftarrow R_3 - R_2$ gives $[0, 0, 0]$.

**Step 3 — Count pivots.** Two non-zero rows, so rank $= 2$. (Shortcut: row 3 = row 1 + row 2, so only two rows are independent.)

**Step 4 — Rank–Nullity.** nullity $= 3 - 2 = 1$, so the nullspace is a single line.

**Step 5 — RREF.** $R_1 \leftarrow R_1 - 2R_2$ gives $[1, 0, -1]$. The rows now say $x - z = 0$ and $y + z = 0$.

**Step 6 — Solve with a free variable.** $z$ has no pivot, so let $z = t$. Then $x = t$, $y = -t$. Nullspace = all multiples of $(1, -1, 1)$.

**Step 7 — Check.** $A(1, -1, 1) = (1 - 2 + 1,\ 2 - 5 + 3,\ 3 - 7 + 4) = (0, 0, 0)$. **Answer: rank 2; nullspace = all multiples of $(1, -1, 1)$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Nullity = **columns** − rank, not rows − rank. For a 5×7 matrix of rank 4, nullity is $7 - 4 = 3$.
- Before eliminating, look for a row (or column) that is a multiple or sum of others. That alone often gives the rank.
- For a square matrix, $\det \neq 0$ means full rank immediately.
- Rank never exceeds the smaller dimension: a 3×5 matrix has rank at most 3.
- If $AB = I_m$, then $m = \text{rank}(AB) \le \min(\text{rank } A, \text{rank } B)$, and neither rank can be above $m$. So both ranks are exactly $m$, not $n$.
- Row operations change the column space but not the nullspace or the rank.
- "Are $Av_1, \dots, Av_k$ independent?" Check $\det A$ first. Non-zero and the $v_i$ independent means yes. If the $v_i$ are already dependent, the answer is no whatever $A$ is.

</div>

#### Quick self-check

1. *Warm-up.* $A$ is 4×6 with rank 3. What is the dimension of its nullspace?

<details><summary>Show answer</summary>

Use columns: $6 - 3 = 3$.

</details>

2. *Warm-up.* A 5×5 matrix has nullity 0. Is it invertible?

<details><summary>Show answer</summary>

Yes. Rank $= 5 - 0 = 5$, which is full rank, so $\det \neq 0$.

</details>

3. *Warm-up.* What is the rank of $uv^{\top}$ for $u = (1, 2, 3)$ and $v = (4, 5)$?

<details><summary>Show answer</summary>

Rank 1. Every row is a multiple of $v^{\top}$: the rows are $1 \cdot (4, 5)$, $2 \cdot (4, 5)$, $3 \cdot (4, 5)$, so there is only one independent direction.

</details>

4. *Exam level.* $v_1 = (1, 0)$ and $v_2 = (0, 1)$ are independent. For $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$, are $Av_1$ and $Av_2$ independent?

<details><summary>Show answer</summary>

No. **Step 1 — Multiply:** $Av_1 = (1, 2)$ and $Av_2 = (2, 4) = 2 \cdot (1, 2)$. **Step 2 — Explain:** $\det A = 4 - 4 = 0$, and a singular matrix can turn independent vectors into dependent ones.

</details>

5. *Exam level.* $A$ is $2 \times 5$, $B$ is $5 \times 2$ and $AB = I_2$. What are $\text{rank } A$ and $\text{rank } B$?

<details><summary>Show answer</summary>

Both are 2. **Step 1:** $\text{rank}(AB) = \text{rank}(I_2) = 2$, and that is at most each rank. **Step 2:** no rank can exceed the smaller dimension, 2. So both are exactly 2 (not 5).

</details>

### Linear transformations and change of basis

#### In 30 seconds

A matrix is a machine that moves every vector: it can rotate, flip, stretch or shear the whole plane. You only need to know where two arrows land. Column 1 is where $(1, 0)$ goes, and column 2 is where $(0, 1)$ goes; everything else follows. **Change of basis** describes the same movement using different reference arrows (a new "grid"), which can make it much simpler.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Linear transformations and matrices](https://www.youtube.com/watch?v=kYB8IZa5AuE) · 3Blue1Brown
- [Change of basis](https://www.youtube.com/watch?v=P2LTAUO1TdA) · 3Blue1Brown

</div>

#### Rules and formulas

**Rotation anticlockwise by $\theta$**

$$
R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}
$$

*In words: column 1 is where $(1, 0)$ lands after turning by $\theta$; column 2 is where $(0, 1)$ lands. The minus sign sits top-right.*

| Transformation (2D) | Matrix |
| --- | --- |
| Rotate by $90^\circ$ | $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, so $(x, y) \to (-y, x)$ |
| Rotate by $180^\circ$ | $-I$, so $(x, y) \to (-x, -y)$ |
| Reflect in the $x$-axis | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| Reflect in the $y$-axis | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| Reflect in the line $y = x$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ |
| Scale by $a$ in $x$ and $b$ in $y$ | $\begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$ |

| Fact | Detail |
| --- | --- |
| Columns | column $j$ = image of the $j$-th basis vector $e_j$ |
| Area factor | $\lvert \det A \rvert$ (rotation: $\det = 1$, reflection: $\det = -1$) |
| Composition | "do $B$ then $A$" is the matrix $AB$ (rightmost acts first) |
| Coordinates | if $B$ has the new basis vectors as columns, $x = B[x]_B$ and $[x]_B = B^{-1}x$ |

**Same map in the new basis**

$$
A' = B^{-1}AB
$$

*In words: translate from new coordinates to old ($B$), apply the map ($A$), translate back ($B^{-1}$). Read right to left.*

#### Spot it

- **"Rotate / reflect / scale the vector …"** → use the standard matrix from the table, or a shortcut such as $90^\circ$ anticlockwise: $(x, y) \to (-y, x)$.
- **"The map sends $(1, 0)$ to … and $(0, 1)$ to …; find its matrix"** → write the two images as columns, in that order.
- **"Apply $A$, then $B$" or "first …, then …"** → the matrix is $BA$: the first map sits on the right.
- **"$B^{-1}AB$", "similar matrices" or "in the new basis"** → trace, determinant and eigenvalues stay the same. For coordinates use $x = B[x]_B$.

#### Worked example

**Example 1. Rotate $(2, 1)$ by $90^\circ$ anticlockwise.**

**Step 1 — Build the matrix.** $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, so $R(90^\circ) = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.

**Step 2 — Multiply.** $R\,(2, 1) = (0 \cdot 2 - 1 \cdot 1,\ 1 \cdot 2 + 0 \cdot 1) = (-1, 2)$.

**Step 3 — Check.** $(2, 1) \cdot (-1, 2) = 0$ (perpendicular), and both have length $\sqrt5$. A $90^\circ$ turn, as expected. **Answer: $(-1, 2)$.**

**Example 2. Change of basis. $A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$ and the new basis is $b_1 = (1, 0)$, $b_2 = (1, -1)$, so $B = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}$ (the new vectors as columns).**

**Step 1 — Invert $B$.** $\det B = 1 \cdot (-1) - 1 \cdot 0 = -1$, so

$$
B^{-1} = \frac{1}{-1}\begin{bmatrix} -1 & -1 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}
$$

**Step 2 — Compute $AB$.**

$$
AB = \begin{bmatrix} 3 \cdot 1 + 1 \cdot 0 & 3 \cdot 1 + 1 \cdot (-1) \\ 0 \cdot 1 + 2 \cdot 0 & 0 \cdot 1 + 2 \cdot (-1) \end{bmatrix} = \begin{bmatrix} 3 & 2 \\ 0 & -2 \end{bmatrix}
$$

**Step 3 — Compute $B^{-1}(AB)$.**

$$
B^{-1}(AB) = \begin{bmatrix} 1 \cdot 3 + 1 \cdot 0 & 1 \cdot 2 + 1 \cdot (-2) \\ 0 \cdot 3 + (-1) \cdot 0 & 0 \cdot 2 + (-1)(-2) \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}
$$

**Step 4 — Interpret.** In this basis the map just stretches $b_1$ by 3 and $b_2$ by 2. (These $b$'s are eigenvectors of $A$; see the next sections.)

**Step 5 — Coordinates.** The vector with new coordinates $[2, 3]$ is $x = 2(1, 0) + 3(1, -1) = (2, 0) + (3, -3) = (5, -3)$. **Answer: $A' = \operatorname{diag}(3, 2)$, and new coordinates $[2, 3]$ mean $x = (5, -3)$.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The rotation matrix has $-\sin\theta$ in the **top-right** for anticlockwise rotation. Clockwise by $\theta$ is the transpose.
- To find the matrix of a described map, just ask "where do $(1, 0)$ and $(0, 1)$ go?" and write those as columns.
- Rotations keep lengths and have $\det = 1$. Reflections keep lengths and have $\det = -1$. Use this to eliminate options.
- In $A' = B^{-1}AB$, $B$ holds the **new** basis vectors as columns. $A'$ and $A$ have the same trace, determinant and eigenvalues (they are "similar").
- "Apply $A$ then $B$" is $BA$, not $AB$.

</div>

#### Quick self-check

1. *Exam level.* A linear map sends $(1, 0)$ to $(2, 1)$ and $(0, 1)$ to $(0, 3)$. What is its matrix, and its area scale factor?

<details><summary>Show answer</summary>

**Step 1 — Images as columns:** $\begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$. **Step 2 — Determinant:** $2 \cdot 3 - 0 \cdot 1 = 6$, so areas are multiplied by 6.

</details>

2. *Warm-up.* Where does rotation by $180^\circ$ send $(4, -1)$?

<details><summary>Show answer</summary>

$R(180^\circ) = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$ flips both signs, so $(-4, 1)$.

</details>

3. *Warm-up.* $A$ has trace 5 and det 6. What are the trace and det of $B^{-1}AB$?

<details><summary>Show answer</summary>

Also 5 and 6. Similar matrices are the same map in different coordinates, so they share trace, determinant and eigenvalues.

</details>

4. *Exam level.* First reflect $(1, 2)$ in the line $y = x$, then rotate the result $90^\circ$ anticlockwise. Where does it end up?

<details><summary>Show answer</summary>

**Step 1 — Reflect in $y = x$:** swap the coordinates, $(1, 2) \to (2, 1)$. **Step 2 — Rotate $90^\circ$:** $(x, y) \to (-y, x)$, so $(2, 1) \to (-1, 2)$. **Step 3 — Check with matrices:** "reflect, then rotate" is $RS = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ (a reflection in the $y$-axis), and it sends $(1, 2)$ to $(-1, 2)$. **Answer: $(-1, 2)$.** (Doing the steps in the wrong order gives $(-2, 1) \to (1, -2)$.)

</details>

### Eigenvalues and eigenvectors

#### In 30 seconds

Most arrows get knocked off their line when a matrix acts on them. An **eigenvector** is a special arrow that stays on its own line: the matrix only stretches or shrinks it (or flips it backwards). The stretch factor is the **eigenvalue**, written $\lambda$ ("lambda"). They describe the "natural axes" of a transformation, and they power PCA, Markov chains and PageRank.

Two helpers: the **trace** is the sum of the diagonal entries; the **characteristic equation** $\det(A - \lambda I) = 0$ is how you find $\lambda$.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Eigenvectors and eigenvalues](https://www.youtube.com/watch?v=PFDu9oVAE-g) · 3Blue1Brown

</div>

#### Rules and formulas

$$
Av = \lambda v, \qquad v \neq 0
$$

*In words: multiplying by $A$ gives the same result as just scaling $v$ by the number $\lambda$.*

$$
\det(A - \lambda I) = 0 \qquad 2 \times 2 \text{ shortcut: } \lambda^2 - (\text{trace})\,\lambda + \det = 0
$$

*In words: $\lambda$ is an eigenvalue exactly when $A - \lambda I$ squashes something to zero, i.e. its determinant is 0. For 2×2 you only need the trace and det.*

| Rule | Detail |
| --- | --- |
| Eigenvectors | for each $\lambda$, solve $(A - \lambda I)v = 0$ |
| Sum and product | trace = sum of eigenvalues, $\det$ = product of eigenvalues |
| Powers | $A^k$ has eigenvalues $\lambda^k$ (same eigenvectors) |
| Inverse | $A^{-1}$ has eigenvalues $1/\lambda$ (needs every $\lambda \neq 0$) |
| Shift | $A + cI$ has eigenvalues $\lambda + c$ |
| Scale | $cA$ has eigenvalues $c\lambda$ |
| Triangular or diagonal | eigenvalues = diagonal entries |
| Singular matrix | $\det = 0 \iff 0$ is an eigenvalue |

*In words: whatever you do to $A$ (power, invert, shift, scale), do the same to each eigenvalue.*

#### Spot it

- **"Eigenvalues of" a 2×2 with numbers** → trace and det, then find two numbers with that sum and product.
- **"Which vector is an eigenvector?" with four vectors as options** → multiply $A$ by each option and see which comes back as a multiple of itself. No characteristic equation needed.
- **"$A$ has eigenvalues …; find the eigenvalues of $A^2$, $A^{-1}$, $A + cI$ or $cA$"** → apply that operation to each eigenvalue. For $\det$ or trace, multiply or add the results.
- **A triangular or diagonal matrix** → the eigenvalues are the diagonal entries. Do not expand anything.

#### Worked example

**Example 1. Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$.**

**Step 1 — Trace and det.** trace $= 4 + 3 = 7$. $\det = 4 \cdot 3 - 1 \cdot 2 = 12 - 2 = 10$.

**Step 2 — Solve the 2×2 shortcut.**

$$
\lambda^2 - 7\lambda + 10 = 0 \;\Rightarrow\; (\lambda - 5)(\lambda - 2) = 0 \;\Rightarrow\; \lambda = 5 \text{ or } \lambda = 2
$$

*Why it factors fast:* you need two numbers with sum 7 and product 10.

**Step 3 — Check.** $5 + 2 = 7$ = trace and $5 \cdot 2 = 10$ = det.

**Step 4 — Eigenvector for $\lambda = 5$.** $A - 5I = \begin{bmatrix} -1 & 1 \\ 2 & -2 \end{bmatrix}$. Row 1 says $-x + y = 0$, so $y = x$. Eigenvector $(1, 1)$.

**Step 5 — Check.** $A(1, 1) = (4 + 1,\ 2 + 3) = (5, 5) = 5(1, 1)$.

**Step 6 — Eigenvector for $\lambda = 2$.** $A - 2I = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix}$. Row 1 says $2x + y = 0$, so $y = -2x$. Eigenvector $(1, -2)$.

**Step 7 — Check.** $A(1, -2) = (4 - 2,\ 2 - 6) = (2, -4) = 2(1, -2)$. **Answer: $\lambda = 5$ with eigenvector $(1, 1)$, and $\lambda = 2$ with eigenvector $(1, -2)$.**

Follow-ups for the same $A$: $A^2$ has eigenvalues $5^2 = 25$ and $2^2 = 4$. $A^{-1}$ has $\tfrac15$ and $\tfrac12$. $A + 3I$ has $8$ and $5$.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **Test options instead of solving.** To check if $v$ is an eigenvector, compute $Av$ and see if it is a multiple of $v$. One multiplication per option.
- For a 2×2, find two numbers with sum = trace and product = det. No quadratic formula needed if they are integers.
- Eigenvectors are only defined up to scale: $(1, 1)$ and $(-3, -3)$ are the same answer.
- Row operations change eigenvalues. Never row-reduce $A$ before finding them.
- Eigenvalues of $A + B$ are not the sums of eigenvalues in general. Only $A + cI$ shifts cleanly.

</div>

#### Quick self-check

1. *Warm-up.* Eigenvalues of $\begin{bmatrix} 5 & 0 & 0 \\ 2 & 3 & 0 \\ 1 & 4 & -1 \end{bmatrix}$?

<details><summary>Show answer</summary>

Everything above the diagonal is 0 (lower triangular), so read the diagonal: $5,\ 3,\ -1$.

</details>

2. *Exam level.* $A$ is 2×2 with eigenvalues 2 and 3. Find the eigenvalues of $A^{-1} + I$ and $\det(A^3)$.

<details><summary>Show answer</summary>

**Step 1 — $A^{-1} + I$:** invert each eigenvalue, then add 1: $\tfrac12 + 1 = \tfrac32$ and $\tfrac13 + 1 = \tfrac43$. **Step 2 — $\det(A^3)$:** $\det A = 2 \cdot 3 = 6$, so $\det(A^3) = 6^3 = 216$.

</details>

3. *Exam level.* Is $(1, -1)$ an eigenvector of $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$? If so, for which $\lambda$?

<details><summary>Show answer</summary>

**Step 1 — Multiply:** $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 1 - 2 \\ 2 - 1 \end{bmatrix} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$. **Step 2 — Compare:** $(-1, 1) = -1 \cdot (1, -1)$. Yes, with $\lambda = -1$.

</details>

### Diagonalisation and special matrices

#### In 30 seconds

If you describe a matrix using its eigenvectors as the "grid", it becomes as simple as possible: just stretching along each axis. That is **diagonalisation**: $A = PDP^{-1}$, where $P$ holds the eigenvectors as columns and $D$ is a diagonal matrix of the eigenvalues. It needs $n$ independent eigenvectors for an $n \times n$ matrix. Then powers are easy, because you only raise the diagonal numbers to the power. Many named matrices (symmetric, orthogonal, nilpotent and so on) come with ready-made eigenvalue facts that answer MCQs instantly.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Diagonalization and powers of A](https://www.youtube.com/watch?v=13r9QY6cmjc) · MIT OpenCourseWare, Gilbert Strang

</div>

#### Rules and formulas

$$
A = PDP^{-1} \qquad\Rightarrow\qquad A^k = PD^kP^{-1}
$$

*In words: switch to eigenvector coordinates ($P^{-1}$), stretch by the eigenvalues ($D$), switch back ($P$). Doing it $k$ times only stretches $k$ times, so $D^k$ just raises each diagonal entry to the power $k$.*

| Rule | Detail |
| --- | --- |
| Building $P$ and $D$ | columns of $P$ = eigenvectors, $D = \operatorname{diag}(\text{eigenvalues})$ in the same order |
| When possible | $n$ independent eigenvectors. Guaranteed if all $n$ eigenvalues are distinct |
| When it can fail | a repeated eigenvalue with too few eigenvectors, e.g. $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ |

| Special matrix | Definition | Key facts |
| --- | --- | --- |
| Symmetric | $A = A^{\top}$ | real eigenvalues, orthogonal eigenvectors, always diagonalisable: $A = QDQ^{\top}$ |
| Hermitian | $A = A^{H}$ (conjugate transpose: transpose, then flip the sign of every $i$) | complex version of symmetric: diagonal is real, eigenvalues are real |
| Orthogonal | $Q^{\top}Q = I$ | $Q^{-1} = Q^{\top}$, $\det = \pm 1$, $\lvert\lambda\rvert = 1$, preserves lengths |
| Nilpotent | $A^k = 0$ for some $k$ | all eigenvalues 0, so trace = 0 and det = 0. Not diagonalisable unless $A = 0$ |
| Idempotent | $A^2 = A$ (projection) | eigenvalues 0 or 1, rank = trace |
| Positive definite | symmetric, $x^{\top}Ax > 0$ for all $x \neq 0$ | all eigenvalues $> 0$, $\det > 0$, invertible |

- 2×2 symmetric test for positive definite: top-left entry $a > 0$ and $\det > 0$.

#### Spot it

- **"$\text{trace}(A^k)$", "$\det(A^k)$" or "$A = PDP^{-1}$ with $D$ given"** → power the eigenvalues, then add (trace) or multiply (det). You never need $P$.
- **"Is $A$ diagonalisable?"** → distinct eigenvalues means yes. A repeated eigenvalue means count the independent eigenvectors; symmetric means always yes.
- **A named matrix (nilpotent, idempotent, orthogonal, symmetric) and "which statement must be true?"** → recall its eigenvalue fact from the table: nilpotent all 0, idempotent 0 or 1, orthogonal $\lvert\lambda\rvert = 1$, symmetric real.
- **"Positive definite?" for a 2×2 symmetric matrix** → top-left entry $> 0$ and $\det > 0$.

#### Worked example

**Example 1. Use $A = PDP^{-1}$ to find $A^2$ for $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$ (from the last section: eigenvalues 5 and 2, eigenvectors $(1, 1)$ and $(1, -2)$).**

**Step 1 — Build $P$ and $D$.** Use the same order in both:

$$
P = \begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix}, \qquad D = \begin{bmatrix} 5 & 0 \\ 0 & 2 \end{bmatrix}
$$

**Step 2 — Invert $P$.** $\det P = 1 \cdot (-2) - 1 \cdot 1 = -3$, so

$$
P^{-1} = \frac{1}{-3}\begin{bmatrix} -2 & -1 \\ -1 & 1 \end{bmatrix} = \frac13\begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}
$$

**Step 3 — Square $D$.** $A^2 = PD^2P^{-1}$ with $D^2 = \operatorname{diag}(25, 4)$.

**Step 4 — Compute $PD^2$.** Multiply column 1 of $P$ by 25 and column 2 by 4: $PD^2 = \begin{bmatrix} 25 & 4 \\ 25 & -8 \end{bmatrix}$.

**Step 5 — Multiply by $P^{-1}$.**

$$
PD^2P^{-1} = \frac13\begin{bmatrix} 25 \cdot 2 + 4 \cdot 1 & 25 \cdot 1 + 4 \cdot (-1) \\ 25 \cdot 2 + (-8) \cdot 1 & 25 \cdot 1 + (-8)(-1) \end{bmatrix} = \frac13\begin{bmatrix} 54 & 21 \\ 42 & 33 \end{bmatrix} = \begin{bmatrix} 18 & 7 \\ 14 & 11 \end{bmatrix}
$$

**Step 6 — Check directly.**

$$
A^2 = \begin{bmatrix} 16 + 2 & 4 + 3 \\ 8 + 6 & 2 + 9 \end{bmatrix} = \begin{bmatrix} 18 & 7 \\ 14 & 11 \end{bmatrix}
$$

**Answer: $A^2 = \begin{bmatrix} 18 & 7 \\ 14 & 11 \end{bmatrix}$.**

**Example 2. Hermitian matrix. Check $H = \begin{bmatrix} 2 & 1 - i \\ 1 + i & 3 \end{bmatrix}$ and find its eigenvalues.**

**Step 1 — Hermitian test.** $H^{H}$: transpose, then conjugate. Entry $(1, 2)$ becomes $\overline{1 + i} = 1 - i$, which matches. So $H^{H} = H$. Hermitian.

**Step 2 — Trace and det.** trace $= 2 + 3 = 5$. $\det = 2 \cdot 3 - (1 - i)(1 + i) = 6 - (1 + 1) = 4$. *Why $(1 - i)(1 + i) = 2$:* it is $1 - i^2 = 1 - (-1)$.

**Step 3 — Eigenvalues.** $\lambda^2 - 5\lambda + 4 = 0$, so $(\lambda - 1)(\lambda - 4) = 0$ and $\lambda = 1$ or $4$. Both real, as promised. **Answer: $H$ is Hermitian, with eigenvalues 1 and 4.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The order of eigenvalues in $D$ must match the order of eigenvectors in $P$.
- Repeated eigenvalues do not automatically mean "not diagonalisable": $I$ is diagonal already. Check the number of independent eigenvectors.
- For $\text{trace}(A^k)$ or $\det(A^k)$, skip $P$ entirely: use $\sum \lambda^k$ (add the powered eigenvalues) and $\left(\prod \lambda\right)^k$ (multiply them, then power).
- Nilpotent $\Rightarrow$ every eigenvalue is 0 $\Rightarrow$ $\det = \text{trace} = 0$, and $I + N$ has every eigenvalue 1, so $\det(I + N) = 1$.
- Hermitian needs conjugation. A complex symmetric matrix ($A = A^{\top}$, no conjugate) does not have to have real eigenvalues.
- A symmetric matrix with a negative or zero diagonal entry cannot be positive definite.

</div>

#### Quick self-check

1. *Exam level.* Is $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ diagonalisable?

<details><summary>Show answer</summary>

No. **Step 1:** it is triangular, so $\lambda = 1$ twice. **Step 2:** $A - I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ says $y = 0$, giving only one eigenvector direction, $(1, 0)$. Two are needed.

</details>

2. *Warm-up.* $N$ is a nilpotent 3×3 matrix. Find $\det(I + N)$ and $\text{trace}(N)$.

<details><summary>Show answer</summary>

All eigenvalues of $N$ are 0, so $I + N$ has eigenvalues $1, 1, 1$. $\det(I + N) = 1 \cdot 1 \cdot 1 = 1$ and $\text{trace}(N) = 0 + 0 + 0 = 0$.

</details>

3. *Exam level.* Which is positive definite: $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ or $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$?

<details><summary>Show answer</summary>

$\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$: $a = 2 > 0$ and $\det = 4 - 1 = 3 > 0$ (eigenvalues 1 and 3). The other has $\det = 1 - 4 = -3 < 0$ (eigenvalues 3 and $-1$), so it fails.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Optional: watch [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra), chapters 1–7, 9 and 13–14, at 1.5× speed.
1. Optional: skim [Mathematics for Machine Learning](https://mml-book.github.io/), chapters 2–4, for anything above that still feels shaky.
1. Redo every worked example on paper without looking, then check your answers.
1. Practise: take the [Linear algebra quiz](#/quiz/Linear%20algebra) under a timer.

</div>

### Additional resources

- [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) gives the geometric intuition.
- [Mathematics for Machine Learning](https://mml-book.github.io/) (free book), chapters 2–4, is a compact reference.
- [Coursera: Mathematics for Machine Learning: Linear Algebra](https://www.coursera.org/learn/linear-algebra-machine-learning) is the course this lesson replaces (free to audit).
- [Khan Academy: Linear algebra](https://www.khanacademy.org/math/linear-algebra) offers extra drills.
