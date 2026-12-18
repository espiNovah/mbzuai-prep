### Introduction

Linear algebra is probably about a quarter of the exam. The questions take quick hand calculations on 2×2 and 3×3 matrices, so the goal is fast, reliable recall of the rules below, not proofs.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Matrix shapes, products and transposes.
- Determinants, inverses and rank.
- Eigenvalues, and the trace and determinant shortcuts.
- Solving linear systems quickly, including disguised ones.

### Shapes and products

- An (m×n) matrix times an (n×p) matrix gives an (m×p) matrix. The inner sizes must match.
- AB ≠ BA in general. (AB)ᵀ = BᵀAᵀ, and (AB)⁻¹ = B⁻¹A⁻¹.
- The dot product u · v = Σ uᵢvᵢ. Two vectors are orthogonal when u · v = 0. The norm is ‖u‖ = √(u · u).

### Determinants and inverses

- For a 2×2 matrix: det [[a, b], [c, d]] = ad − bc.
- The inverse of a 2×2 matrix is (1 / (ad − bc)) · [[d, −b], [−c, a]]. It exists only when det ≠ 0.
- det(AB) = det A · det B. det(Aᵀ) = det A. det(A⁻¹) = 1 / det A.
- For an n×n matrix, **det(cA) = cⁿ · det A**. This is a favourite trap.
- Swapping two rows flips the sign. A row of zeros, or two equal rows, gives det = 0.

### Rank and independence

- The rank is the number of linearly independent rows, which is the same as the number of independent columns.
- If one row is a multiple of another, the rank drops. A square matrix is invertible exactly when it has full rank, which is exactly when det ≠ 0.

### Eigenvalues

- Av = λv. Find λ from det(A − λI) = 0.
- Shortcuts: **trace = sum of the eigenvalues** and **det = product of the eigenvalues**. For a 2×2, these two facts alone give the answer.
- Aᵏ has eigenvalues λᵏ, A⁻¹ has 1/λ, and A + cI has λ + c.
- A triangular matrix has its eigenvalues on the diagonal. A symmetric matrix has real eigenvalues.

### Solving systems fast

<div class="lesson-note lesson-note--tip" markdown="1">

#### Plug the options in

On a multiple-choice exam, substituting the four options into the equations is usually faster than elimination. If the unknowns are sin α, cos β or tan γ, set x = sin α and so on, solve the linear system, then read off the angles.

</div>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Watch [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra), chapters 1–7 and 13–14, at 1.5× speed.
1. Practise: take the [Linear algebra quiz](#/quiz/Linear%20algebra) under a timer. Redo every miss by hand.

</div>

### Knowledge check

- [What is det(2A) for a 3×3 matrix A with det A = 2?](#determinants-and-inverses)
- [How do you get both eigenvalues of a 2×2 matrix without solving a quadratic?](#eigenvalues)
- [When is a square matrix invertible?](#rank-and-independence)

### Additional resources

- [Mathematics for Machine Learning, chapter 2–4](https://mml-book.github.io/) is a compact reference.
- [Khan Academy: Linear algebra](https://www.khanacademy.org/math/linear-algebra) offers drills.
