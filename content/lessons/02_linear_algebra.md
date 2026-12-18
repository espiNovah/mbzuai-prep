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

A vector is a list of numbers, such as an arrow from the origin. The dot product measures how much two vectors point the same way. From it you get lengths, angles, and projections (the "shadow" of one vector on another). Orthonormal matrices are rotations and reflections: they never stretch anything.

#### Rules and formulas

| Idea | Formula |
| --- | --- |
| Dot product | u · v = u₁v₁ + u₂v₂ + … + uₙvₙ |
| Length (norm) | ‖u‖ = √(u · u) |
| Angle | cos θ = (u · v) / (‖u‖ ‖v‖) |
| Orthogonal (perpendicular) | u · v = 0 |
| Scalar projection of u onto v | (u · v) / ‖v‖ (a number: signed length of the shadow) |
| Vector projection of u onto v | ((u · v) / (v · v)) · v (a vector along v) |
| Unit vector | v / ‖v‖ |
| Orthonormal matrix Q | columns are unit length and mutually orthogonal: QᵀQ = I |
| Consequences | Q⁻¹ = Qᵀ, ‖Qx‖ = ‖x‖, det Q = ±1 |

- u · v > 0 means the angle is acute, = 0 means 90°, < 0 means obtuse.
- Projecting onto v gives the same answer for v and any multiple of v.

#### Worked example

**Angle and projection.** Let u = (1, 2) and v = (3, 1).

1. u · v = 1·3 + 2·1 = 5.
2. ‖u‖ = √(1 + 4) = √5. ‖v‖ = √(9 + 1) = √10.
3. cos θ = 5 / (√5 · √10) = 5 / √50 = 5 / (5√2) = 1/√2, so θ = 45°.
4. Scalar projection of u onto v = 5 / √10 = √10 / 2 ≈ 1.58.
5. Vector projection of u onto v = (5 / 10) · (3, 1) = (1.5, 0.5).
6. Check: u − (1.5, 0.5) = (−0.5, 1.5), and (−0.5, 1.5) · (3, 1) = −1.5 + 1.5 = 0. The leftover part is perpendicular to v, as it should be.

**Orthonormal check.** Q = (1/√2) · [[1, −1], [1, 1]].

1. Column 1 = (1/√2)(1, 1), length √(1/2 + 1/2) = 1. Column 2 = (1/√2)(−1, 1), length 1.
2. Column 1 · column 2 = (1/2)(−1 + 1) = 0.
3. So QᵀQ = I and Q⁻¹ = Qᵀ = (1/√2) · [[1, 1], [−1, 1]]. (Q is a 45° rotation.)

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Vector projection divides by **v · v = ‖v‖²**, not ‖v‖. Scalar projection divides by ‖v‖. Options usually include both.
- "Projection of u onto v" uses v in the denominator, not u. Swapping them is a classic distractor.
- Orthogonal means u · v = 0. Check it in your head before anything else.
- An orthogonal matrix needs unit-length columns too. [[1, 1], [−1, 1]] has orthogonal columns but is not orthogonal (QᵀQ = 2I).
- For an orthogonal Q, never compute the inverse by hand: just transpose.

</div>

#### Quick self-check

1. Are (2, −1, 3) and (1, 5, 1) orthogonal?

<details><summary>Show answer</summary>

Yes. (2)(1) + (−1)(5) + (3)(1) = 2 − 5 + 3 = 0.

</details>

2. Find the vector projection of u = (3, 4) onto v = (1, 1).

<details><summary>Show answer</summary>

u · v = 7, v · v = 2. Projection = (7/2)(1, 1) = (3.5, 3.5).

</details>

3. Q is orthogonal and ‖x‖ = 5. What is ‖Qx‖?

<details><summary>Show answer</summary>

5. Orthogonal matrices preserve lengths: ‖Qx‖² = xᵀQᵀQx = xᵀx = 25.

</details>

### Matrix shapes and products

#### In 30 seconds

Most "which product is defined?" questions are answered by the shapes alone. Entry (i, j) of AB is the dot product of row i of A with column j of B. Order matters: AB and BA are usually different, and one may not even exist.

#### Rules and formulas

| Rule | Detail |
| --- | --- |
| Shapes | (m×n)(n×p) = (m×p). Inner sizes must match |
| Entry | (AB)ᵢⱼ = row i of A · column j of B |
| Not commutative | AB ≠ BA in general |
| Transpose | (Aᵀ)ᵢⱼ = Aⱼᵢ, and (AB)ᵀ = BᵀAᵀ |
| Inverse of a product | (AB)⁻¹ = B⁻¹A⁻¹ |
| Vectors (n×1) | uᵀv is 1×1 (a number), uvᵀ is n×n (rank 1) |
| Identity | AI = IA = A |

#### Worked example

A = [[1, 2, 0], [0, 1, 3]] (2×3) and B = [[1, 0], [2, 1], [0, 4]] (3×2).

1. Shapes: (2×3)(3×2) = 2×2, so AB exists. BA is (3×2)(2×3) = 3×3.
2. (AB)₁₁ = row 1 · col 1 = 1·1 + 2·2 + 0·0 = 5.
3. (AB)₁₂ = row 1 · col 2 = 1·0 + 2·1 + 0·4 = 2.
4. (AB)₂₁ = row 2 · col 1 = 0·1 + 1·2 + 3·0 = 2.
5. (AB)₂₂ = row 2 · col 2 = 0·0 + 1·1 + 3·4 = 13.
6. AB = [[5, 2], [2, 13]].

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Check shapes first. If an option has the wrong shape, eliminate it without computing.
- (AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹: the order reverses. "AᵀBᵀ" is the trap.
- If the question asks for one entry, compute only that row-times-column.
- AᵀA is always square and symmetric, whatever the shape of A.

</div>

#### Quick self-check

1. A is 3×2 and B is 3×4. What is the shape of AᵀB?

<details><summary>Show answer</summary>

Aᵀ is 2×3, so (2×3)(3×4) = 2×4.

</details>

2. Simplify (ABC)ᵀ.

<details><summary>Show answer</summary>

CᵀBᵀAᵀ. Reverse the order and transpose each factor.

</details>

3. u = (1, 2) and v = (3, 4) as column vectors. What are uᵀv and uvᵀ?

<details><summary>Show answer</summary>

uᵀv = 1·3 + 2·4 = 11 (a number). uvᵀ = [[3, 4], [6, 8]] (a 2×2 matrix).

</details>

### Determinants

#### In 30 seconds

The determinant is one number that tells you how a matrix scales area (2D) or volume (3D). If det = 0, the matrix squashes space flat, so it has no inverse. A negative determinant means orientation is flipped (a mirror image).

#### Rules and formulas

| Rule | Detail |
| --- | --- |
| 2×2 | det [[a, b], [c, d]] = ad − bc |
| 3×3 cofactor expansion (row 1) | a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁) |
| Sign pattern | [[+, −, +], [−, +, −], [+, −, +]] |
| Triangular or diagonal | det = product of the diagonal |
| Product | det(AB) = det A · det B |
| Transpose, inverse | det(Aᵀ) = det A, det(A⁻¹) = 1 / det A |
| Scaling | det(cA) = cⁿ · det A for an n×n matrix |
| Row swap | flips the sign |
| Add a multiple of one row to another | det unchanged |
| Multiply one row by c | det multiplied by c |
| Zero row, or two equal / proportional rows | det = 0 |

#### Worked example

**3×3 by cofactor expansion.** A = [[2, 1, 3], [0, 4, 1], [1, 2, 1]].

1. Expand along row 1 with signs +, −, +.
2. First term: +2 · det [[4, 1], [2, 1]] = 2 · (4·1 − 1·2) = 2 · 2 = 4.
3. Second term: −1 · det [[0, 1], [1, 1]] = −1 · (0·1 − 1·1) = −1 · (−1) = 1.
4. Third term: +3 · det [[0, 4], [1, 2]] = 3 · (0·2 − 4·1) = 3 · (−4) = −12.
5. det A = 4 + 1 − 12 = −7.

Tip: expanding along column 1 is just as valid, and it has a zero: 2·(4 − 2) − 0 + 1·(1·1 − 3·4) = 4 − 11 = −7. Same answer.

**Properties.** A is 3×3 with det A = 2.

1. det(2A) = 2³ · 2 = 16 (not 4).
2. det(A⁻¹) = 1/2.
3. det(AᵀA) = 2 · 2 = 4.
4. Swap two rows of A: det becomes −2.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **det(cA) = cⁿ det A.** The most common trap. For 3×3, det(2A) = 8 det A.
- det(A + B) ≠ det A + det B. There is no rule for sums.
- Forgetting the minus sign on the middle cofactor is the most common 3×3 error. Distractors often equal the answer with that sign flipped.
- Expand along the row or column with the most zeros.
- Spot proportional rows or columns first: if you see one, det = 0 and you are done.

</div>

#### Quick self-check

1. det [[2, 5, 7], [0, 3, 1], [0, 0, −1]] = ?

<details><summary>Show answer</summary>

Upper triangular, so multiply the diagonal: 2 · 3 · (−1) = −6.

</details>

2. A is 2×2 with det A = 4. Find det(3A).

<details><summary>Show answer</summary>

3² · 4 = 36.

</details>

3. A and B are 3×3 with det A = 2 and det B = 5. Find det(AᵀB⁻¹).

<details><summary>Show answer</summary>

det(Aᵀ) · det(B⁻¹) = 2 · (1/5) = 2/5.

</details>

### Solving linear systems and inverses

#### In 30 seconds

A linear system Ax = b is solved by Gaussian elimination: use row operations to make zeros below each pivot, then back-substitute. Going further to reduced row echelon form (RREF) gives each unknown directly. A system has exactly 0, 1 or infinitely many solutions, and the final rows tell you which.

#### Rules and formulas

| Allowed row operation | Effect |
| --- | --- |
| Swap two rows | Same solutions |
| Multiply a row by c ≠ 0 | Same solutions |
| Add a multiple of one row to another | Same solutions |

| What you see after elimination | Number of solutions |
| --- | --- |
| A row [0 0 … 0 \| c] with c ≠ 0 | 0 (inconsistent) |
| A pivot in every column of A, no bad row | exactly 1 |
| Fewer pivots than unknowns, no bad row | ∞ (free variables = unknowns − pivots) |

- Square A: unique solution ⇔ det A ≠ 0 ⇔ A is invertible.
- 2×2 inverse: [[a, b], [c, d]]⁻¹ = (1 / (ad − bc)) · [[d, −b], [−c, a]]. Swap the diagonal, negate the off-diagonal, divide by det.
- RREF: each pivot is 1, and it is the only non-zero entry in its column.

#### Worked example

**Gaussian elimination.** Solve x + 2y + z = 8, 2x + y − z = 1, x − y + 2z = 5.

1. Augmented matrix: [[1, 2, 1 | 8], [2, 1, −1 | 1], [1, −1, 2 | 5]].
2. R2 ← R2 − 2R1: [0, −3, −3 | −15].
3. R3 ← R3 − R1: [0, −3, 1 | −3].
4. R2 ← R2 ÷ (−3): [0, 1, 1 | 5].
5. R3 ← R3 + 3R2: [0, 0, 4 | 12], so z = 3.
6. From R2: y + z = 5, so y = 2.
7. From R1: x + 2(2) + 3 = 8, so x = 1.
8. Check in equation 3: 1 − 2 + 6 = 5. Correct. Solution (1, 2, 3).

**2×2 inverse.** A = [[3, 1], [5, 2]].

1. det A = 3·2 − 1·5 = 1.
2. A⁻¹ = (1/1) · [[2, −1], [−5, 3]] = [[2, −1], [−5, 3]].
3. Check: A · A⁻¹ = [[6 − 5, −3 + 3], [10 − 10, −5 + 6]] = [[1, 0], [0, 1]].

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **Plug the options in.** Substituting the four options into the equations is often faster than elimination. One equation usually kills two or three options.
- **Disguised systems.** If the unknowns are sin α, cos β or tan γ, set x = sin α, y = cos β and so on, solve the linear system, then read off the angles. Example: sin α + cos β = 3/2 and sin α − cos β = 1/2 give sin α = 1, cos β = 1/2, so α = 90°, β = 60°.
- Two equations with proportional left sides: if the right sides are in the same ratio, ∞ solutions; otherwise, 0. Example: x + 2y = 3 and 2x + 4y = 6 has ∞; 2x + 4y = 7 has none.
- In the 2×2 inverse, the diagonal is **swapped** and the off-diagonal is **negated**, not the other way round. Always check one entry of AA⁻¹.
- A homogeneous system Ax = 0 always has x = 0, so it never has 0 solutions.

</div>

#### Quick self-check

1. How many solutions does x + y = 3, 2x + 2y = 7 have?

<details><summary>Show answer</summary>

None. Doubling the first gives 2x + 2y = 6, which contradicts 7. Elimination leaves [0 0 | 1].

</details>

2. Find the inverse of [[2, 1], [3, 2]].

<details><summary>Show answer</summary>

det = 4 − 3 = 1. Inverse = [[2, −1], [−3, 2]].

</details>

3. For which k does x + ky = 1, 2x + 4y = 3 have exactly one solution?

<details><summary>Show answer</summary>

det [[1, k], [2, 4]] = 4 − 2k ≠ 0, so k ≠ 2. (At k = 2 the system has no solution, because 2 · 1 ≠ 3.)

</details>

### Rank, column space and nullspace

#### In 30 seconds

Rank counts the truly independent directions in a matrix. The column space is everything Ax can reach. The nullspace is every x that A sends to zero. Rank–Nullity says these trade off: each column is either a pivot (adds to rank) or a free variable (adds a nullspace direction).

#### Rules and formulas

| Term | Meaning |
| --- | --- |
| Rank | number of pivots after elimination = independent rows = independent columns |
| Column space | span of the columns, all possible Ax. Its dimension is the rank |
| Nullspace | all x with Ax = 0. Its dimension is the nullity |
| **Rank–Nullity** | **rank + nullity = number of columns n** |
| Rank bound | rank ≤ min(m, n) for an m×n matrix |
| Square n×n | invertible ⇔ rank = n ⇔ nullity = 0 ⇔ det ≠ 0 |
| Rank of a product | rank(AB) ≤ min(rank A, rank B) |
| Outer product | uvᵀ with u, v ≠ 0 has rank 1 |

- Ax = b has a solution exactly when b is in the column space.

#### Worked example

Find the rank and nullspace of A = [[1, 2, 1], [2, 5, 3], [3, 7, 4]].

1. R2 ← R2 − 2R1: [0, 1, 1].
2. R3 ← R3 − 3R1: [0, 1, 1].
3. R3 ← R3 − R2: [0, 0, 0].
4. Two non-zero rows, so rank = 2. (Shortcut: row 3 = row 1 + row 2.)
5. Rank–Nullity: nullity = 3 − 2 = 1.
6. RREF: R1 ← R1 − 2R2 gives [1, 0, −1]. So x − z = 0 and y + z = 0.
7. Let z = t. Then x = t, y = −t. Nullspace = all multiples of (1, −1, 1).
8. Check: A(1, −1, 1) = (1 − 2 + 1, 2 − 5 + 3, 3 − 7 + 4) = (0, 0, 0).

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Nullity = **columns** − rank, not rows − rank. For a 5×7 matrix of rank 4, nullity is 7 − 4 = 3.
- Before eliminating, look for a row (or column) that is a multiple or sum of others. That alone often gives the rank.
- For a square matrix, det ≠ 0 means full rank immediately.
- Rank never exceeds the smaller dimension: a 3×5 matrix has rank at most 3.
- Row operations change the column space but not the nullspace or the rank.

</div>

#### Quick self-check

1. A is 4×6 with rank 3. What is the dimension of its nullspace?

<details><summary>Show answer</summary>

6 − 3 = 3.

</details>

2. A 5×5 matrix has nullity 0. Is it invertible?

<details><summary>Show answer</summary>

Yes. Rank = 5 − 0 = 5, which is full rank, so det ≠ 0.

</details>

3. What is the rank of uvᵀ for u = (1, 2, 3) and v = (4, 5)?

<details><summary>Show answer</summary>

1. Every row is a multiple of vᵀ: the rows are 1·(4, 5), 2·(4, 5), 3·(4, 5).

</details>

### Linear transformations and change of basis

#### In 30 seconds

A matrix is a function that moves vectors. Its columns tell you exactly where the basis vectors land: column 1 is where (1, 0) goes, column 2 is where (0, 1) goes. Change of basis rewrites the same transformation in a different coordinate system, which can make it much simpler.

#### Rules and formulas

| Transformation (2D) | Matrix |
| --- | --- |
| Rotate anticlockwise by θ | [[cos θ, −sin θ], [sin θ, cos θ]] |
| Rotate by 90° | [[0, −1], [1, 0]], so (x, y) → (−y, x) |
| Rotate by 180° | −I, so (x, y) → (−x, −y) |
| Reflect in the x-axis | [[1, 0], [0, −1]] |
| Reflect in the y-axis | [[−1, 0], [0, 1]] |
| Reflect in the line y = x | [[0, 1], [1, 0]] |
| Scale by a in x and b in y | [[a, 0], [0, b]] |

| Fact | Detail |
| --- | --- |
| Columns | column j = image of the j-th basis vector eⱼ |
| Area factor | \|det A\| (rotation: det = 1, reflection: det = −1) |
| Composition | "do B then A" is the matrix AB (rightmost acts first) |
| Coordinates | if B has the new basis vectors as columns, x = B·[x]_B and [x]_B = B⁻¹x |
| Same map in the new basis | A' = B⁻¹AB |

#### Worked example

**Rotation.** Rotate (2, 1) by 90° anticlockwise.

1. R(90°) = [[cos 90°, −sin 90°], [sin 90°, cos 90°]] = [[0, −1], [1, 0]].
2. R(2, 1) = (0·2 − 1·1, 1·2 + 0·1) = (−1, 2).
3. Check: (2, 1) · (−1, 2) = 0, and both have length √5. A 90° turn, as expected.

**Change of basis.** A = [[3, 1], [0, 2]]. New basis b₁ = (1, 0), b₂ = (1, −1), so B = [[1, 1], [0, −1]].

1. det B = −1, so B⁻¹ = (1/−1) · [[−1, −1], [0, 1]] = [[1, 1], [0, −1]].
2. AB = [[3·1 + 1·0, 3·1 + 1·(−1)], [0·1 + 2·0, 0·1 + 2·(−1)]] = [[3, 2], [0, −2]].
3. B⁻¹(AB) = [[1·3 + 1·0, 1·2 + 1·(−2)], [0·3 + (−1)·0, 0·2 + (−1)(−2)]] = [[3, 0], [0, 2]].
4. In this basis the map just stretches b₁ by 3 and b₂ by 2. (These b's are eigenvectors of A; see the next sections.)
5. Coordinates: the vector with new coordinates [2, 3] is x = 2(1, 0) + 3(1, −1) = (5, −3).

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The rotation matrix has −sin θ in the **top-right** for anticlockwise rotation. Clockwise by θ is the transpose.
- To find the matrix of a described map, just ask "where do (1, 0) and (0, 1) go?" and write those as columns.
- Rotations keep lengths and have det = 1. Reflections keep lengths and have det = −1. Use this to eliminate options.
- In A' = B⁻¹AB, B holds the **new** basis vectors as columns. A' and A have the same trace, determinant and eigenvalues (they are "similar").
- "Apply A then B" is BA, not AB.

</div>

#### Quick self-check

1. A linear map sends (1, 0) to (2, 1) and (0, 1) to (0, 3). What is its matrix, and its area scale factor?

<details><summary>Show answer</summary>

[[2, 0], [1, 3]] (images as columns). det = 6, so areas are multiplied by 6.

</details>

2. Where does rotation by 180° send (4, −1)?

<details><summary>Show answer</summary>

R(180°) = [[−1, 0], [0, −1]], so (−4, 1).

</details>

3. A has trace 5 and det 6. What are the trace and det of B⁻¹AB?

<details><summary>Show answer</summary>

Also 5 and 6. Similar matrices share trace, determinant and eigenvalues.

</details>

### Eigenvalues and eigenvectors

#### In 30 seconds

An eigenvector is a direction that a matrix only stretches, never turns: Av = λv. The stretch factor λ is the eigenvalue. They describe the "natural axes" of a transformation, and they power PCA, Markov chains and PageRank.

#### Rules and formulas

| Rule | Detail |
| --- | --- |
| Definition | Av = λv with v ≠ 0 |
| Eigenvalues | solve det(A − λI) = 0 |
| Eigenvectors | for each λ, solve (A − λI)v = 0 |
| 2×2 shortcut | λ² − (trace)λ + det = 0 |
| Sum and product | trace = sum of eigenvalues, det = product of eigenvalues |
| Powers | Aᵏ has eigenvalues λᵏ (same eigenvectors) |
| Inverse | A⁻¹ has eigenvalues 1/λ (needs every λ ≠ 0) |
| Shift | A + cI has eigenvalues λ + c |
| Scale | cA has eigenvalues cλ |
| Triangular or diagonal | eigenvalues = diagonal entries |
| Singular matrix | det = 0 ⇔ 0 is an eigenvalue |

#### Worked example

Find the eigenvalues and eigenvectors of A = [[4, 1], [2, 3]].

1. trace = 4 + 3 = 7. det = 4·3 − 1·2 = 10.
2. λ² − 7λ + 10 = 0, which factors as (λ − 5)(λ − 2) = 0. So λ = 5 or λ = 2.
3. Check: 5 + 2 = 7 = trace and 5 · 2 = 10 = det.
4. λ = 5: A − 5I = [[−1, 1], [2, −2]]. Row 1 says −x + y = 0, so y = x. Eigenvector (1, 1).
5. Check: A(1, 1) = (4 + 1, 2 + 3) = (5, 5) = 5(1, 1).
6. λ = 2: A − 2I = [[2, 1], [2, 1]]. Row 1 says 2x + y = 0, so y = −2x. Eigenvector (1, −2).
7. Check: A(1, −2) = (4 − 2, 2 − 6) = (2, −4) = 2(1, −2).

Follow-ups for the same A: A² has eigenvalues 25 and 4. A⁻¹ has 1/5 and 1/2. A + 3I has 8 and 5.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- **Test options instead of solving.** To check if v is an eigenvector, compute Av and see if it is a multiple of v. One multiplication per option.
- For a 2×2, find two numbers with sum = trace and product = det. No quadratic formula needed if they are integers.
- Eigenvectors are only defined up to scale: (1, 1) and (−3, −3) are the same answer.
- Row operations change eigenvalues. Never row-reduce A before finding them.
- Eigenvalues of A + B are not the sums of eigenvalues in general. Only A + cI shifts cleanly.

</div>

#### Quick self-check

1. Eigenvalues of [[5, 0, 0], [2, 3, 0], [1, 4, −1]]?

<details><summary>Show answer</summary>

Lower triangular, so the diagonal: 5, 3, −1.

</details>

2. A is 2×2 with eigenvalues 2 and 3. Find the eigenvalues of A⁻¹ + I and det(A³).

<details><summary>Show answer</summary>

A⁻¹ + I: 1/2 + 1 = 3/2 and 1/3 + 1 = 4/3. det(A³) = (2 · 3)³ = 216.

</details>

3. Is (1, −1) an eigenvector of [[1, 2], [2, 1]]? If so, for which λ?

<details><summary>Show answer</summary>

[[1, 2], [2, 1]](1, −1) = (1 − 2, 2 − 1) = (−1, 1) = −1 · (1, −1). Yes, with λ = −1.

</details>

### Diagonalisation and special matrices

#### In 30 seconds

If an n×n matrix has n independent eigenvectors, you can write A = PDP⁻¹, where P holds the eigenvectors and D holds the eigenvalues. Then powers are easy: Aᵏ = PDᵏP⁻¹. Many named matrices (symmetric, orthogonal, nilpotent and so on) come with ready-made eigenvalue facts that answer MCQs instantly.

#### Rules and formulas

| Rule | Detail |
| --- | --- |
| Diagonalisation | A = PDP⁻¹, columns of P = eigenvectors, D = diag(eigenvalues) in the same order |
| Powers | Aᵏ = PDᵏP⁻¹ |
| When possible | n independent eigenvectors. Guaranteed if all n eigenvalues are distinct |
| When it can fail | a repeated eigenvalue with too few eigenvectors, e.g. [[1, 1], [0, 1]] |

| Special matrix | Definition | Key facts |
| --- | --- | --- |
| Symmetric | A = Aᵀ | real eigenvalues, orthogonal eigenvectors, always diagonalisable: A = QDQᵀ |
| Hermitian | A = Aᴴ (conjugate transpose) | complex version of symmetric: diagonal is real, eigenvalues are real |
| Orthogonal | QᵀQ = I | Q⁻¹ = Qᵀ, det = ±1, \|λ\| = 1, preserves lengths |
| Nilpotent | Aᵏ = 0 for some k | all eigenvalues 0, so trace = 0 and det = 0. Not diagonalisable unless A = 0 |
| Idempotent | A² = A (projection) | eigenvalues 0 or 1, rank = trace |
| Positive definite | symmetric, xᵀAx > 0 for all x ≠ 0 | all eigenvalues > 0, det > 0, invertible |

- 2×2 symmetric test for positive definite: a > 0 and det > 0.

#### Worked example

**Using A = PDP⁻¹.** A = [[4, 1], [2, 3]] from the last section. Eigenvalues 5 and 2 with eigenvectors (1, 1) and (1, −2).

1. P = [[1, 1], [1, −2]], D = diag(5, 2).
2. det P = 1·(−2) − 1·1 = −3. P⁻¹ = (1/−3) · [[−2, −1], [−1, 1]] = (1/3) · [[2, 1], [1, −1]].
3. A² = PD²P⁻¹ with D² = diag(25, 4).
4. PD² = [[25, 4], [25, −8]] (multiply column 1 by 25, column 2 by 4).
5. PD²P⁻¹ = (1/3) · [[25·2 + 4·1, 25·1 + 4·(−1)], [25·2 + (−8)·1, 25·1 + (−8)(−1)]] = (1/3) · [[54, 21], [42, 33]] = [[18, 7], [14, 11]].
6. Check directly: A² = [[16 + 2, 4 + 3], [8 + 6, 2 + 9]] = [[18, 7], [14, 11]].

**Hermitian matrix.** H = [[2, 1 − i], [1 + i, 3]].

1. Hᴴ: transpose, then conjugate. Entry (1, 2) becomes conj(1 + i) = 1 − i. So Hᴴ = H. Hermitian.
2. trace = 5. det = 2·3 − (1 − i)(1 + i) = 6 − (1 + 1) = 4.
3. λ² − 5λ + 4 = 0, so λ = 1 or 4. Both real, as promised.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The order of eigenvalues in D must match the order of eigenvectors in P.
- Repeated eigenvalues do not automatically mean "not diagonalisable": I is diagonal already. Check the number of independent eigenvectors.
- For trace(Aᵏ) or det(Aᵏ), skip P entirely: use Σλᵏ and (Πλ)ᵏ.
- Nilpotent ⇒ every eigenvalue is 0 ⇒ det = trace = 0, and I + N has every eigenvalue 1, so det(I + N) = 1.
- Hermitian needs conjugation. A complex symmetric matrix (A = Aᵀ, no conjugate) does not have to have real eigenvalues.
- A symmetric matrix with a negative or zero diagonal entry cannot be positive definite.

</div>

#### Quick self-check

1. Is [[1, 1], [0, 1]] diagonalisable?

<details><summary>Show answer</summary>

No. λ = 1 twice, but A − I = [[0, 1], [0, 0]] gives only one eigenvector direction, (1, 0). Two are needed.

</details>

2. N is a nilpotent 3×3 matrix. Find det(I + N) and trace(N).

<details><summary>Show answer</summary>

All eigenvalues of N are 0, so I + N has eigenvalues 1, 1, 1. det(I + N) = 1 and trace(N) = 0.

</details>

3. Which is positive definite: [[2, 1], [1, 2]] or [[1, 2], [2, 1]]?

<details><summary>Show answer</summary>

[[2, 1], [1, 2]]: a = 2 > 0 and det = 3 > 0 (eigenvalues 1 and 3). The other has det = 1 − 4 = −3 < 0 (eigenvalues 3 and −1).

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
