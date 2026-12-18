### Introduction

These three topics are small but quick to learn, which makes them cheap marks. The official samples include two ML questions even though the CS topic list does not name ML, so prepare it anyway.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- The OOP ideas, and how they look in Python.
- Propositional logic equivalences.
- The basic ML ideas that appear in the samples.

### Object-oriented programming

- **Encapsulation** bundles data and methods. **Inheritance** lets a subclass reuse a parent class. **Polymorphism** means one interface with many implementations. **Abstraction** hides the details.
- A subclass method with the same name **overrides** the parent's. `super().method()` calls the parent's version.
- A class attribute is shared by all instances. An instance attribute set in `__init__` belongs to one object.

```python
class Counter:
    count = 0                 # class attribute
    def __init__(self):
        Counter.count += 1

a, b = Counter(), Counter()
print(Counter.count)          # 2
```

### Logic

- **De Morgan's laws:** ¬(p ∧ q) ≡ ¬p ∨ ¬q, and ¬(p ∨ q) ≡ ¬p ∧ ¬q.
- p → q is false **only** when p is true and q is false. It is equivalent to ¬p ∨ q.
- The **contrapositive** ¬q → ¬p is equivalent to p → q. The converse q → p is **not** equivalent.
- n variables give 2ⁿ rows in a truth table.

### Basic machine learning

- **Linear regression** predicts a continuous value. **Logistic regression** predicts a class probability.
- **Gradient descent** updates the weights by w ← w − η · ∂L/∂w, where the derivative is with respect to the **weights**.
- A learning rate that is too large overshoots or diverges. One that is too small is slow.
- **Overfitting** means high training accuracy and low test accuracy. Regularisation, more data, a simpler model or early stopping help.
- **Underfitting** means both accuracies are low.

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Read the first modules of [Google's Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course): linear regression, logistic regression and overfitting.
1. Practise: take the [OOP, logic & ML quiz](#/quiz/OOP%2C%20logic%20%26%20ML) under a timer.

</div>

### Knowledge check

- [Which statement is equivalent to p → q?](#logic)
- [What is the derivative taken with respect to in gradient descent?](#basic-machine-learning)
- [What does `super()` do?](#object-oriented-programming)

### Additional resources

- [The Python classes tutorial](https://docs.python.org/3/tutorial/classes.html) is the official guide to classes.
