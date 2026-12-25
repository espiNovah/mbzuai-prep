### Introduction

This lesson covers the smaller topics: OOP in Python, logic and some CS theory. Each one is quick to learn, which makes these cheap marks. Machine learning now has its own lesson: see [Machine Learning Basics](#/lessons/ml-basics). The CS-theory and systems items (complexity classes, databases, OS and architecture) are based on test-taker reports and are lower priority than math and programming.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- OOP in Python: the four pillars, attribute lookup, overriding, `super()` and the MRO.
- Propositional logic: truth tables, implication and the standard equivalences.
- Quantifiers: ∀, ∃ and how to negate them.
- Complexity classes: P, NP, NP-complete and NP-hard.
- Database basics: keys, weak entities, a simple JOIN and normalization.
- OS and architecture basics: processes and threads, CPU vs GPU, the memory hierarchy and deadlock.

Machine learning (regression, gradient descent, fitting and evaluation) is in its own lesson, [Machine Learning Basics](#/lessons/ml-basics).

### OOP in Python

#### In 30 seconds

**Encapsulation** bundles data and methods into one object. **Inheritance** lets a subclass reuse a parent class. **Polymorphism** means one interface with many implementations. **Abstraction** hides the details behind a simple interface. Python looks up an attribute on the **instance** first, then the **class**, then the parents in **MRO** order (method resolution order).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Classes and instances](https://www.youtube.com/watch?v=ZDa-Z5JzLYM) · Corey Schafer
- [Inheritance: creating subclasses](https://www.youtube.com/watch?v=RSl87lqOXDE) · Corey Schafer

</div>

#### Rules and formulas

| Idea | Rule |
| --- | --- |
| Attribute lookup | instance `__dict__` → class → parents in `Cls.__mro__` order → `AttributeError` |
| Overriding | A subclass method with the same name replaces the parent's |
| `super().m()` | Calls `m` on the **next class in the MRO of the object's type**, which is not always the direct parent |
| MRO for `class D(B, C)` | D, then B, then C, then their shared parents, then `object`. Each class comes before its parents, and the left-to-right base order is kept |
| Class attribute | Defined in the class body. One copy, shared by every instance |
| Instance attribute | `self.x = ...` creates it on one object and **shadows** a class attribute with the same name |
| `obj.x += 1` | Reads the class value, then writes a **new instance attribute**. The class value is unchanged |
| `obj.lst.append(...)` | Mutates the **shared** class list. No new attribute is created |

#### Spot it

- **Code with `super()` and a class that has two parents** → write the MRO of the object's class first (`class D(B, C)` gives D, B, C, A, object), then follow `super()` along that list, not up to the direct parent.
- **A method whose body never calls `super()`** → the chain stops there. Later classes in the MRO do not run.
- **`obj.x = …` or `obj.x += 1` next to `Cls.x = …`** → shadowing question. Track which objects have their own `x` and which still read the class value.
- **A class-level list or dict changed through one instance (`.append`, `[k] = v`)** → shared mutation. Every instance without its own copy sees the change.

#### Worked example

**Example 1. Attribute lookup and shadowing. What do the `print` lines show?**

```python
class Animal:
    sound = "..."
    legs = 4
    def speak(self):
        return self.sound

class Dog(Animal):
    sound = "Woof"

d = Dog()
d.name = "Rex"
print(d.name, d.sound, d.legs)   # Rex Woof 4
print(d.speak())                 # Woof
d.sound = "Grr"                  # instance attribute shadows Dog.sound
print(d.speak(), Dog.sound)      # Grr Woof
del d.sound                      # remove the shadow
print(d.speak())                 # Woof
```

**Step 1 — Instance first.** `d.name` is found on the instance: `Rex`.

**Step 2 — Then the class.** `d.sound` is not on the instance. It is found on `Dog`, so it is `"Woof"`.

**Step 3 — Then the parents.** `d.legs` is not on the instance or on `Dog`. It is found on `Animal`, so it is `4`.

**Step 4 — Inherited method, own data.** `speak` is found on `Animal`, but `self.sound` is looked up from `d`, so it returns `"Woof"`.

**Step 5 — Shadow, then remove it.** After `d.sound = "Grr"`, the instance attribute wins, while `Dog.sound` is still `"Woof"`. After `del d.sound`, the lookup reaches `Dog` again. **Answer: `Rex Woof 4`, `Woof`, `Grr Woof`, `Woof`.**

**Example 2. Diamond MRO with `super()` chaining. B and C both inherit A, and `class D(B, C)`. What is `D().who()`?**

```python
class A:
    def who(self): return "A"
class B(A):
    def who(self): return "B" + super().who()
class C(A):
    def who(self): return "C" + super().who()
class D(B, C):
    def who(self): return "D" + super().who()

print([k.__name__ for k in D.__mro__])  # ['D', 'B', 'C', 'A', 'object']
print(D().who())                         # DBCA
```

**Step 1 — Write the MRO.** D → B → C → A → object. A appears **once**, after both B and C.

**Step 2 — Start in D.** `D.who` returns `"D" + super().who()`. The next class after D is B.

**Step 3 — B's `super()` goes to C.** `B.who` returns `"B" + super().who()`. The object is a D, so the next class after B in **D's** MRO is **C**, not A.

**Step 4 — Then A.** `C.who` returns `"C" + super().who()`, and the next class is A, which returns `"A"`.

**Step 5 — Join the pieces.** `"D" + "B" + "C" + "A"`. **Answer: `DBCA`.**

**Example 3. The shared mutable class attribute. What does the last line print?**

```python
class Team:
    members = []      # one list, shared by all instances
    size = 0

t1, t2 = Team(), Team()
t1.members.append("x")   # mutates the shared list
t1.size += 1             # creates t1.size = 1; Team.size stays 0
print(t2.members, t1.size, t2.size, Team.size)  # ['x'] 1 0 0
```

**Step 1 — `append` mutates.** `t1.members` finds the class list and changes it in place. No new attribute is made, so `t2.members` is the same list: `['x']`.

**Step 2 — `+=` on an int rebinds.** `t1.size += 1` reads `Team.size` (0), then writes `t1.size = 1` on the instance. `t2.size` and `Team.size` stay 0. **Answer: `['x'] 1 0 0`.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- In a diamond, `super()` in B goes to **C**, not A, when the object is a D. Write out the MRO before you trace the calls.
- A method that does **not** call `super()` stops the chain, so the classes after it in the MRO never run.
- `Cls.x = v` changes the value for every instance **without** its own `x`. `obj.x = v` changes only `obj`.
- `obj.x += 1` on a class integer creates an instance attribute. `obj.lst.append()` on a class list changes it for everyone.
- `class D(B, C)` and `class D(C, B)` give different MROs: D, B, C, A and D, C, B, A.
- A subclass without its own `__init__` inherits the parent's `__init__`.

</div>

#### Quick self-check

1. *Warm-up.* `class X: def f(self): return "X"` and `class Y(X): pass`. What does `Y().f()` return?

<details><summary>Show answer</summary>

`"X"`. Y has no `f`, so the lookup moves to its parent X.

</details>

2. *Warm-up.* `class P: n = 1`, then `p = P(); p.n = 7; P.n = 3`. What are `p.n` and `P().n`?

<details><summary>Show answer</summary>

`7` and `3`. `p` has its own `n` that shadows the class attribute. A new instance has no `n` of its own, so it reads `P.n`, which is now 3.

</details>

3. *Exam level.* Using the A, B, C classes from Example 2, `class E(C, B): pass`. What does `E().who()` return?

<details><summary>Show answer</summary>

**Step 1 — MRO.** E, C, B, A, object. The base order (C, B) is kept.

**Step 2 — First `who`.** E has no `who`, so C's runs and returns `"C" + super().who()`.

**Step 3 — Follow the chain.** The next class after C in E's MRO is B, which adds `"B"`, then A adds `"A"`. **Answer: `CBA`.**

</details>

### Propositional logic

#### In 30 seconds

Use ¬ (not), ∧ (and), ∨ (or), → (implies) and ↔ (if and only if). p → q is false **only** when p is true and q is false. Two formulas are equivalent if they have the same truth table. A **tautology** is true in every row. With n variables, the truth table has **2ⁿ rows**.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Propositional logic truth tables](https://www.youtube.com/watch?v=YW0lm5axxcQ) · TrevTutor
- [Logical equivalence with truth tables](https://www.youtube.com/watch?v=D72f9azH2UI) · GVSUmath

</div>

#### Rules and formulas

| Name | Equivalence |
| --- | --- |
| Implication | p → q ≡ ¬p ∨ q |
| Contrapositive | p → q ≡ ¬q → ¬p |
| Converse / inverse | q → p ≡ ¬p → ¬q, and these are **not** equivalent to p → q |
| Negated implication | ¬(p → q) ≡ p ∧ ¬q |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q, and ¬(p ∨ q) ≡ ¬p ∧ ¬q |
| Double negation | ¬¬p ≡ p |
| Biconditional | p ↔ q ≡ (p → q) ∧ (q → p) |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r), and p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |

*In words:* "p → q" says "p never happens without q", which is the same as "either p is false or q is true". Its contrapositive says the same thing, but the converse and the inverse do not.

#### Spot it

- **"Which is equivalent to …"** → rewrite each side with p → q ≡ ¬p ∨ q and De Morgan, or hunt for one row where the two sides differ.
- **"Which is a tautology" / "always true"** → for each option of the form A → B, try to make A true and B false. The option where that is impossible is the answer.
- **English with "only if", "unless" or "necessary/sufficient"** → translate first. "p only if q" and "q is necessary for p" both mean p → q. "p unless q" means ¬q → p.
- **"How many rows make it true/false"** → count the false rows of the main connective (often fewer), then subtract from 2ⁿ if needed.

#### Worked example

**Example 1. Build the truth table for p → q.**

**Step 1 — Count the rows.** 2 variables, so 2² = 4 rows.

**Step 2 — Fill in the column.** p → q is false only when p = T and q = F.

| p | q | p → q |
| --- | --- | --- |
| T | T | T |
| T | F | **F** |
| F | T | T |
| F | F | T |

**Step 3 — Read the column.** Only one row is false. **Answer: p → q is F only when p = T and q = F.**

**Example 2. Is (p ∧ q) → p a tautology?**

**Step 1 — Build the table.**

| p | q | p ∧ q | (p ∧ q) → p |
| --- | --- | --- | --- |
| T | T | T | T → T = T |
| T | F | F | F → T = T |
| F | T | F | F → F = T |
| F | F | F | F → F = T |

**Step 2 — Read the last column.** Every row is T. **Answer: yes, it is a tautology.**

**Step 3 — Shortcut check.** A false row would need p ∧ q = T and p = F at once, which is impossible. This is faster than the table on the exam.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- A false premise makes the implication **true** ("vacuously true").
- "If it rains, the ground is wet" does not give "if the ground is wet, it rained". That is the converse, which is not equivalent.
- To test a claimed equivalence, find one row where the two sides differ. One counterexample is enough to rule it out.
- To test for a tautology of the form A → B, try to make A true and B false. If you can't, it is a tautology.
- "p only if q" means p → q. "p if q" means q → p.
- 3 variables give 8 rows, and 4 variables give 16.

</div>

#### Quick self-check

1. *Warm-up.* When is p → q false?

<details><summary>Show answer</summary>

Only when p = T and q = F.

</details>

2. *Warm-up.* Is p → (p ∧ q) a tautology?

<details><summary>Show answer</summary>

No. With p = T and q = F, the premise is T and p ∧ q is F, so the implication is F.

</details>

3. *Warm-up.* Simplify ¬(p → q).

<details><summary>Show answer</summary>

p → q ≡ ¬p ∨ q, so ¬(¬p ∨ q) ≡ p ∧ ¬q by De Morgan.

</details>

4. *Exam level.* In how many of the 8 rows of its truth table is (p ∨ q) → r **false**?

<details><summary>Show answer</summary>

**Step 1 — When is an implication false?** Only when the premise is T and the conclusion is F. So we need p ∨ q = T and r = F.

**Step 2 — Count the premise.** p ∨ q is T in 3 of the 4 (p, q) combinations. Only p = q = F makes it F.

**Step 3 — Fix r.** r = F is one choice, so 3 × 1 = 3 rows. **Answer: 3** (and it is true in the other 5).

</details>

### Quantifiers

#### In 30 seconds

∀x P(x) means "P holds for **every** x". ∃x P(x) means "P holds for **at least one** x". To negate a quantified statement, flip each quantifier (∀ ↔ ∃) and push the ¬ inward.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Universal and existential quantifiers](https://www.youtube.com/watch?v=GJpezCUMOxA) · Dr. Trefor Bazett
- [Negating universal and existential quantifiers](https://www.youtube.com/watch?v=q1rKFGSiZE8) · Dr. Trefor Bazett

</div>

#### Rules and formulas

| Statement | Negation |
| --- | --- |
| ∀x P(x) | ∃x ¬P(x) |
| ∃x P(x) | ∀x ¬P(x) |
| ∀x ∃y P(x, y) | ∃x ∀y ¬P(x, y) |
| ∀x (P(x) → Q(x)) | ∃x (P(x) ∧ ¬Q(x)) |

- The order of mixed quantifiers matters. ∀x ∃y (x < y) is true over the integers, because every number has a bigger one. ∃y ∀x (x < y) is false, because no integer is bigger than all integers.
- To disprove a ∀ statement, one counterexample is enough. To prove an ∃ statement, one example is enough.

*In words:* to deny "all", show one that fails. To deny "some", say none work.

#### Spot it

- **"The negation of …" with ∀/∃ in front** → keep the variables in the same order, flip every symbol (∀ ↔ ∃), and push ¬ to the inside.
- **An English sentence with "every", "all", "some" or "no"** → formalise it in symbols first, then negate. Options that say "none" for a negated "all" are the classic trap.
- **A → inside the quantifier** → the negation will contain ∧ ¬ (P(x) ∧ ¬Q(x)), never another →.
- **"Is it true over the integers?" with mixed ∀ and ∃** → read left to right. "∀x ∃y" lets y depend on x. "∃y ∀x" needs one y that works for all x.

#### Worked example

**Example 1. Negate "Every student passed some exam."**

**Step 1 — Formalise.** ∀s ∃e Passed(s, e).

**Step 2 — Push ¬ past ∀.** ∀ becomes ∃: ∃s ¬∃e Passed(s, e).

**Step 3 — Push ¬ past ∃.** ∃ becomes ∀: ∃s ∀e ¬Passed(s, e).

**Step 4 — Back to English.** **Answer: "Some student passed no exam."** It is **not** "No student passed any exam" (∀s ∀e ¬Passed(s, e)). That statement is too strong.

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- The negation of "all are X" is "**some** are not X", not "none are X".
- The negation of "some are X" is "**none** are X", that is, "all are not X".
- When you negate an implication inside a ∀, the → becomes ∧ ¬, so the answer has the form ∃x (P(x) ∧ ¬Q(x)).
- Don't swap ∀ and ∃ positions when you negate. Keep the order and only flip each symbol.

</div>

#### Quick self-check

1. *Warm-up.* Negate "All birds can fly."

<details><summary>Show answer</summary>

¬∀x Fly(x) ≡ ∃x ¬Fly(x). In English: "Some bird cannot fly."

</details>

2. *Warm-up.* Negate ∃x ∀y (x ≤ y).

<details><summary>Show answer</summary>

∀x ∃y ¬(x ≤ y) ≡ ∀x ∃y (x > y). In English: "For every x there is a y smaller than it."

</details>

3. *Warm-up.* Is ∀x ∃y (y = x + 1) true over the integers? Is ∃y ∀x (y = x + 1)?

<details><summary>Show answer</summary>

The first is true: for each x, pick y = x + 1. The second is false: one y cannot equal x + 1 for every x.

</details>

4. *Exam level.* Which is the negation of ∀x (P(x) → ∃y Q(x, y))?

<details><summary>Show answer</summary>

**Step 1 — Flip the outer ∀.** ∃x ¬(P(x) → ∃y Q(x, y)).

**Step 2 — Negate the implication.** ¬(A → B) ≡ A ∧ ¬B, so ∃x (P(x) ∧ ¬∃y Q(x, y)).

**Step 3 — Flip the inner ∃.** **Answer: ∃x (P(x) ∧ ∀y ¬Q(x, y)).** In words: some x has P but is linked by Q to nothing.

</details>

### Complexity classes

#### In 30 seconds

**P** is the set of problems you can **solve** in polynomial time. **NP** is the set of problems where a proposed answer (a certificate) can be **verified** in polynomial time. **NP-hard** problems are at least as hard as every problem in NP. **NP-complete** problems are both in NP and NP-hard. Whether P = NP is an **open** problem.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [P vs. NP and the computational complexity zoo](https://www.youtube.com/watch?v=YX40hbAHx3s) · hackerdashery

</div>

#### Rules and formulas

| Class | Meaning | Examples |
| --- | --- | --- |
| P | Solvable in polynomial time | Sorting, shortest path (Dijkstra), searching |
| NP | A yes-answer can be verified in polynomial time | Everything in P, plus the problems below |
| NP-complete | In NP and NP-hard | SAT (and 3-SAT), TSP decision ("is there a tour ≤ k?"), subset sum, vertex cover, graph colouring |
| NP-hard | Every NP problem reduces to it, and it need not be in NP | All the NP-complete problems, TSP optimisation, the halting problem |

- P ⊆ NP, and NP-complete = NP ∩ NP-hard.
- To show that X is NP-hard, reduce a known NP-complete problem **to** X.
- If **any** NP-complete problem is in P, then P = NP.

*In words:* P is "easy to solve", NP is "easy to check". NP-hard means "at least as hard as everything in NP", and NP-complete means "NP-hard and still easy to check".

#### Spot it

- **"Can be verified / checked in polynomial time"** → that is the definition of NP, not of P and not of NP-hard.
- **"Problem X reduces to Y" or "we reduce SAT to X"** → hardness flows in the direction of the arrow. If a known NP-complete problem reduces **to** X, then X is NP-hard.
- **Options with "proved", "non-polynomial" or "all NP-hard problems are in NP"** → these are the standard false statements. P vs NP is open, and NP means nondeterministic polynomial.
- **A named problem (sorting, shortest path, SAT, TSP, halting)** → place it from memory: P, NP-complete, or NP-hard but not in NP.

#### Worked example

**Example 1. Subset sum: verifying vs solving. Is there a subset of {3, 34, 4, 12, 5, 2} that sums to 9?**

**Step 1 — Verify.** Someone hands you the certificate {4, 5}. Add 4 + 5 = 9 and check that both numbers are in the set. That takes O(n) time, which is polynomial, so the problem is in NP.

**Step 2 — Solve.** Without a certificate, brute force tries all 2⁶ = 64 subsets. In general that takes O(2ⁿ) time, and no polynomial algorithm is known.

**Step 3 — Classify.** Subset sum is NP-complete, so a polynomial algorithm for it would prove P = NP. **Answer: yes ({4, 5}, or {3, 4, 2}), and the problem is in NP and NP-complete.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- NP stands for "**nondeterministic** polynomial", not "non-polynomial". Every problem in P is also in NP.
- P ≠ NP has **not** been proved. Choose "open" or "unknown" if that option is offered.
- Not every NP-hard problem is in NP. The halting problem is NP-hard but undecidable.
- Reductions go **from** the known hard problem **to** the new one.
- Sorting is in P, at O(n log n). Don't confuse it with the hard problems.

</div>

#### Quick self-check

1. *Warm-up.* Is every problem in P also in NP?

<details><summary>Show answer</summary>

Yes. If you can solve a problem in polynomial time, you can verify an answer by solving it, so P ⊆ NP.

</details>

2. *Warm-up.* What must be true for a problem to be NP-complete?

<details><summary>Show answer</summary>

It must be in NP (verifiable in polynomial time) **and** NP-hard (every NP problem reduces to it).

</details>

3. *Warm-up.* Someone finds a polynomial-time algorithm for 3-SAT. What follows?

<details><summary>Show answer</summary>

P = NP. 3-SAT is NP-complete, so every NP problem reduces to it.

</details>

4. *Exam level.* A new problem X has two facts: a proposed answer can be checked in polynomial time, and 3-SAT reduces to X in polynomial time. What is the most precise class for X?

<details><summary>Show answer</summary>

**Step 1 — First fact.** Checking in polynomial time puts X in NP.

**Step 2 — Second fact.** A known NP-complete problem reduces **to** X, so X is at least as hard as 3-SAT. That makes X NP-hard.

**Step 3 — Combine.** In NP and NP-hard. **Answer: NP-complete.** (It is not known to be in P, since that would need P = NP.)

</details>

### Database basics

#### In 30 seconds

A **key** identifies rows. A **foreign key** links a row to a row in another table. In a one-to-many relationship, the foreign key goes on the "many" side. A **weak entity** cannot be identified by its own attributes. It needs the key of its owner entity plus its own partial key.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [SQL joins explained](https://www.youtube.com/watch?v=9yeOJ0ZMUYw) · Socratica
- [Database normalization: 1NF, 2NF, 3NF](https://www.youtube.com/watch?v=GFQaEYEc8_8) · Decomplexify

</div>

#### Rules and formulas

| Term | Meaning |
| --- | --- |
| Super key | Any set of columns that uniquely identifies a row |
| Candidate key | A **minimal** super key, so no column can be removed. A table can have several |
| Primary key | The candidate key you choose. It is unique and never NULL |
| Foreign key | A column that references another table's primary key. Its values can repeat and can be NULL |
| Weak entity | Has no key of its own. It is identified by the owner's key plus a partial key, for example (order_id, line_no) for an order line |
| One-to-many | One customer has many orders. The FK `customer_id` goes in the orders table |
| Many-to-many | Needs a junction table with two FKs, for example `enrollments(student_id, course_id)` |
| Normalization | Split tables to remove redundancy and update anomalies. 1NF has atomic values, 2NF has no partial dependency on part of a key, and 3NF has no transitive dependency |

#### Spot it

- **"Uniquely identifies" + "minimal"** → candidate key. Without "minimal" it is only a super key. "The one we chose" is the primary key.
- **"One … has many …"** → the foreign key goes in the "many" table. "Many … to many …" → a junction table with two foreign keys.
- **"Cannot be identified without its owner", or a key like (owner_id, number)** → weak entity with a partial key.
- **A JOIN query and "how many rows"** → list the matching pairs by hand. Inner join drops unmatched rows. LEFT JOIN keeps every left row, padding with NULL.

#### Worked example

**Example 1. Which rows does this query return?** `students(id PK, name)` contains (1, Amina), (2, Bilal) and (3, Chen).
`enrollments(student_id FK → students.id, course, grade)` contains (1, ML, 90), (1, CV, 85) and (2, ML, 72).

```sql
SELECT s.name, e.grade
FROM students s
JOIN enrollments e ON s.id = e.student_id
WHERE e.course = 'ML';
```

**Step 1 — Join.** The JOIN pairs each enrollment with its student: (Amina, ML, 90), (Amina, CV, 85) and (Bilal, ML, 72). Chen has no enrollment, so the inner join drops Chen.

**Step 2 — Filter.** WHERE keeps only the ML rows.

**Step 3 — Project.** Keep the name and grade columns. **Answer: Amina 90 and Bilal 72.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- A primary key is unique and never NULL. A foreign key can repeat, and it can be NULL unless the schema forbids it.
- A candidate key is **minimal**. A super key does not have to be.
- A weak entity depends on its owner for identification, and it is drawn with a double rectangle in ER diagrams.
- An inner JOIN drops unmatched rows. A LEFT JOIN keeps every row of the left table and fills the gaps with NULL.
- WHERE filters rows **before** grouping. HAVING filters groups **after** GROUP BY.

</div>

#### Quick self-check

1. *Warm-up.* In "one department has many employees", which table holds the foreign key?

<details><summary>Show answer</summary>

The employees table holds `dept_id`, which references departments. The FK goes on the "many" side.

</details>

2. *Warm-up.* A `room` table is identified by (building_id, room_no), and room_no alone repeats across buildings. What kind of entity is a room?

<details><summary>Show answer</summary>

A weak entity. room_no is a partial key, and the owner's key building_id is needed to identify a room.

</details>

3. *Warm-up.* With the tables above, how many rows does `SELECT * FROM students s JOIN enrollments e ON s.id = e.student_id` return?

<details><summary>Show answer</summary>

3. There is one row per matching enrollment: Amina twice and Bilal once.

</details>

4. *Exam level.* With the same tables, how many rows does `SELECT s.name, e.course FROM students s LEFT JOIN enrollments e ON s.id = e.student_id` return, and what is Chen's course?

<details><summary>Show answer</summary>

**Step 1 — Matched rows.** As in the inner join: Amina twice and Bilal once, so 3 rows.

**Step 2 — Unmatched left rows.** A LEFT JOIN keeps every student. Chen has no enrollment, so Chen appears once with NULL in the enrollment columns.

**Step 3 — Total.** 3 + 1. **Answer: 4 rows, and Chen's course is NULL.**

</details>

### OS and architecture basics

#### In 30 seconds

A **process** is a running program with its own memory space. A **thread** is a unit of execution inside a process, and threads in the same process share its memory. A **CPU** has a few powerful cores that are good at varied, sequential, branch-heavy work. A **GPU** has thousands of simple cores that run the same operation on lots of data at once, which is ideal for matrix operations in deep learning. Memory is **faster but smaller** the closer it is to the CPU.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Process vs threads](https://www.youtube.com/watch?v=ITc09gOrqZk) · Gate Smashers
- [Deadlock in operating systems](https://www.youtube.com/watch?v=onkWXaXAgbY) · GeeksforGeeks

</div>

#### Rules and formulas

| Topic | Key facts |
| --- | --- |
| Process vs thread | Processes are isolated: separate address spaces, slower to create and switch, and they communicate through IPC. Threads share the heap and globals but each has its own stack and registers. They are cheaper, but they need locks to avoid race conditions |
| CPU vs GPU | A CPU has few strong cores, low latency and large caches. A GPU has many simple cores and high parallel throughput, so it suits matrix multiplication |
| Memory hierarchy (fastest and smallest first) | Registers → L1 cache → L2 → L3 → RAM → SSD → HDD |
| Rough latencies | Register < 1 ns, L1 about 1 ns, L3 about 10–40 ns, RAM about 100 ns, SSD about 100 µs, HDD about 10 ms |
| Average memory access time | AMAT = hit time + miss rate × miss penalty |
| Deadlock: all four conditions are needed | Mutual exclusion, hold and wait, no preemption, circular wait. Break any one to prevent deadlock |

*In words (AMAT):* every access pays the hit time, and only the missed fraction also pays the penalty.

#### Spot it

- **"Shares memory" vs "isolated address space"** → threads share, processes don't. "Own stack" is true for each thread.
- **"Why GPU for deep learning / matrix multiply"** → many simple cores in parallel. Reject options about faster clocks or bigger per-core caches.
- **Hit time, miss rate and miss penalty given** → AMAT = hit + miss rate × penalty. For two cache levels, the L1 miss penalty is itself an AMAT for L2.
- **Two threads each holding one lock and waiting for the other** → deadlock. The fix that breaks circular wait is one global lock order.

#### Worked example

**Example 1. Deadlock trace. Thread 1 locks A and then wants B. Thread 2 locks B and then wants A. What happens, and how do you fix it?**

**Step 1 — Run it.** T1 acquires A. T2 acquires B.

**Step 2 — Wait.** T1 waits for B, which T2 holds. T2 waits for A, which T1 holds.

**Step 3 — Check the four conditions.** The locks are exclusive, each thread holds one lock and waits for another, a lock cannot be taken away, and the waiting forms a cycle T1 → T2 → T1. All four hold, so this is a deadlock.

**Step 4 — Fix.** Make every thread acquire the locks in the same global order (A, then B). That breaks the circular wait. **Answer: deadlock, fixed by lock ordering.**

**Example 2. AMAT. The L1 hit time is 1 ns, the miss rate is 5% and the miss penalty is 100 ns. What is the AMAT?**

**Step 1 — Missed fraction's extra cost.** 0.05 × 100 = 5 ns.

**Step 2 — Add the hit time.** 1 + 5. **Answer: 6 ns.**

<div class="lesson-note lesson-note--warning" markdown="1">

#### Exam traps and shortcuts

- Threads share memory, but each thread has its **own stack**.
- Clock speed per core is not why a GPU is fast. It is fast because of its many parallel cores. GPU cores are individually slower than CPU cores.
- Registers are faster than L1, which is faster than RAM. RAM is **volatile**, so its contents are lost on power-off. An SSD is not volatile.
- A deadlock needs **all four** conditions. Breaking one, such as circular wait through lock ordering, prevents it.
- A context switch between threads is cheaper than one between processes.

</div>

#### Quick self-check

1. *Warm-up.* Order these from fastest to slowest: RAM, L2 cache, SSD, registers.

<details><summary>Show answer</summary>

Registers → L2 cache → RAM → SSD.

</details>

2. *Warm-up.* Two threads in the same process both update a global counter without a lock. What can go wrong?

<details><summary>Show answer</summary>

A race condition. The threads share memory, so interleaved read-modify-write steps can lose updates.

</details>

3. *Warm-up.* Why is matrix multiplication faster on a GPU?

<details><summary>Show answer</summary>

Each output element is an independent dot product, so thousands of simple GPU cores can compute them in parallel.

</details>

4. *Exam level.* L1 has a hit time of 1 ns and a miss rate of 10%. L2 has a hit time of 10 ns and a (local) miss rate of 20%. RAM takes 100 ns. What is the AMAT?

<details><summary>Show answer</summary>

**Step 1 — L2's own AMAT.** This is the L1 miss penalty: 10 + 0.2 × 100 = 30 ns.

**Step 2 — L1 AMAT.** 1 + 0.1 × 30 = 1 + 3.

**Step 3 — Result.** **Answer: 4 ns.** A common wrong answer is 1 + 0.1 × 10 + 0.2 × 100 = 22 ns, which charges every access for RAM misses.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Write out the MRO and the `super()` output for `class D(B, C)` and `class D(C, B)` by hand, then check them in Python with `D.__mro__`.
1. Build truth tables for p → q, ¬q → ¬p and q → p, and confirm which two are equivalent.
1. Negate three ∀/∃ statements in English and in symbols.
1. Compute a two-level AMAT by hand (L1: 2 ns hit, 5% miss; L2: 12 ns hit, 25% miss; RAM: 100 ns). You should get 3.85 ns.
1. Write one sentence each on P, NP, NP-complete, NP-hard, primary key, foreign key, weak entity, process, thread and the memory hierarchy.
1. Practise: take the [OOP, logic & CS quiz](#/quiz/OOP%2C%20logic%20%26%20CS) under a timer.

</div>

### Additional resources

- [The Python classes tutorial](https://docs.python.org/3/tutorial/classes.html) is the official guide to classes, inheritance and multiple inheritance.
- [The Python 2.3 MRO paper](https://docs.python.org/3/howto/mro.html) explains how the method resolution order is computed.
- [Harvard CS50](https://cs50.harvard.edu/x/) is a free introductory course that covers SQL, memory and the computing basics.
- [Open Logic Project](https://openlogicproject.org/) offers free textbooks on propositional and first-order logic.
