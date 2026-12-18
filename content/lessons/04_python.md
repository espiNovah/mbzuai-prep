### Introduction

The programming questions ask you to read short code and predict what it does. You will not run anything, so the skill is careful tracing and knowing the few behaviours of Python that catch people out.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Operators and division.
- Loops, ranges and off-by-one errors.
- Slicing, mutability and aliasing.
- Functions: default arguments, scope and recursion.

### Operators

```python
7 // 2    # 3    floor division
-7 // 2   # -4   floors toward negative infinity
7 / 2     # 3.5  always a float
7 % 3     # 1
-7 % 3    # 2    the result takes the sign of the divisor
2 ** 3    # 8
```

### Loops and ranges

- `range(a, b, step)` includes `a` and **excludes** `b`. `range(1, 10, 3)` gives 1, 4, 7.
- A nested loop `for i in range(n): for j in range(i)` runs 0 + 1 + … + (n − 1) = n(n − 1)/2 times.
- For a `while` loop, check three things: is the condition true at the start, does the counter change, and does the `break` come before or after the work?

```python
counter, total = 1, 0
while True:
    total += counter          # do the work first
    if counter == 100:
        break                 # then check
    counter += 1
print(total)                  # 5050
```

### Slicing, mutability and aliasing

- `s[1:4]` takes indexes 1, 2 and 3. `s[::-1]` reverses the sequence. `s[-1]` is the last item.
- Lists, dicts and sets are mutable. Strings, tuples and ints are immutable.
- `b = a` makes both names point at the **same** list. Use `a.copy()` or `a[:]` to get a copy.

### Functions and recursion

```python
def f(x, lst=[]):   # the default list is created ONCE
    lst.append(x)
    return lst

f(1)
print(f(2))         # [1, 2]
```

- Every recursion needs a base case. Without one, Python raises a `RecursionError`.
- Trace recursion by writing out each call: f(7) = 7 · f(5) = 7 · 5 · f(3) and so on.
- A prime check only needs divisors up to √n.

```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
```

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Open a Python shell and run every snippet in this lesson. Change one value and predict the result before you run it again.
1. Do 30 Python-output questions from [GeeksforGeeks Python quizzes](https://www.geeksforgeeks.org/python-quizzes/).
1. Practise: take the [Python quiz](#/quiz/Python) under a timer.

</div>

### Knowledge check

- [What does `-7 // 2` return?](#operators)
- [Why does `f(2)` return `[1, 2]`?](#functions-and-recursion)
- [How many times does a loop over `range(1, 10, 3)` run?](#loops-and-ranges)

### Additional resources

- [The Python tutorial](https://docs.python.org/3/tutorial/) is the official reference for these behaviours.
- [Python Tutor](https://pythontutor.com/) steps through code line by line and shows what each variable holds.
