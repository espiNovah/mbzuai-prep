### Introduction

The programming questions show you a short piece of Python and ask what it prints. You cannot run anything in the exam, so the skill is careful tracing: keep a small table of every variable, update it line by line, and know the handful of Python behaviours that catch people out. This lesson covers everything the exam needs from an introductory Python course, so you do not need any videos.

How to use it: read each "Rules and formulas" part, then cover the output of each worked example and trace it yourself before you look. Finish each subtopic with its self-check questions.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Operators and division: `/`, `//`, `%` with negative numbers, `**`, and precedence.
- Loops and ranges: off-by-one errors, nested loop counts, `while` loops, and `break`, `continue` and `else`.
- Strings: indexing, slicing, the common methods, `ord`/`chr` and f-strings.
- Lists and mutation traps: `append` vs `extend`, `pop`, `remove`, `sort()` vs `sorted()`, aliasing and copies.
- Dictionaries, tuples and sets: counting with `get`, sorting by value, unpacking and set operations.
- Functions, scope and recursion: LEGB, `global`, mutable default arguments, base cases and prime checks.
- Truthiness, comparison and errors: falsy values, `is` vs `==`, short-circuit `and`/`or`, and `try`/`except`/`finally`.
- Binary and bitwise operators: `bin`, `int(s, 2)`, `& | ^ ~ << >>`, and the `n & (n - 1)` trick.

### Operators and division

#### In 30 seconds

`/` always gives a float. `//` is floor division: it rounds **down** toward minus infinity, not toward zero. `%` gives the remainder, and the result takes the sign of the **divisor** (the right-hand number). `**` is power. It binds tighter than a unary minus and groups right to left.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Integers and floats](https://www.youtube.com/watch?v=khKv-8q7YmY) · Corey Schafer

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `7 / 2` | `3.5` | `/` always returns a float |
| `10 / 5` | `2.0` | still a float, even when exact |
| `7 // 2` | `3` | floor of 3.5 |
| `-7 // 2` | `-4` | floor of −3.5 is −4, not −3 |
| `7.0 // 2` | `3.0` | `//` with a float gives a float |
| `7 % 3` | `1` | 7 = 2·3 + 1 |
| `-7 % 3` | `2` | sign follows the divisor (3): −7 = (−3)·3 + 2 |
| `7 % -3` | `-2` | sign follows the divisor (−3) |
| `2 ** 3` | `8` | power |
| `2 ** 3 ** 2` | `512` | right to left: 2 ** 9 |
| `-2 ** 2` | `-4` | means −(2 ** 2) |
| `2 + 3 * 4` | `14` | `*` before `+` |
| `int(-3.7)` | `-3` | `int()` cuts toward zero, unlike `//` |
| `round(2.5)` | `2` | rounds halves to the even number |
| `True + True` | `2` | `True` is 1, `False` is 0 |

- **Precedence**, highest first: `**` → unary `-` and `~` → `*  /  //  %` → `+  -` → shifts `<<  >>` → bitwise `&` → `^` → `|` → comparisons (`<`, `==`, `in`, `is`) → `not` → `and` → `or`.
- **Identity:** `a == (a // b) * b + a % b` is always true. Use it to find `%` once you know `//`.
- **int vs float:** `int op int` gives an int for `+ - * // % **` (with a non-negative power). Any float in the operation gives a float.

#### Spot it

- **A negative number next to `//` or `%`** → floor toward minus infinity, then get `%` from `a - (a // b) * b`. The options will include the "round toward zero" answer as a trap.
- **A `/` anywhere in the printed expression** → the result is a float. Prefer options that show `.0` (for example `2.0`, not `2`).
- **A minus sign or a chain of `**`** (`-3 ** 2`, `2 ** 3 ** 2`) → do `**` first and group right to left. The minus applies afterwards.
- **A long expression with no brackets** → add the brackets yourself using the precedence ladder, then evaluate left to right within each level.

#### Worked example

**Example 1. Floor division and `%` with a negative divisor, then powers.**

```python
a = 17
b = -5
q = a // b
r = a % b
print(q, r, q * b + r)
print(2 ** 3 ** 2, (2 ** 3) ** 2, -3 ** 2)
```

**Step 1 — Floor-divide.** 17 / −5 = −3.4. The floor of −3.4 is −4 (one step further from zero), so `q = -4`.

**Step 2 — Remainder from the identity.** r = 17 − (−4)(−5) = 17 − 20 = −3. It is negative because the divisor is negative.

**Step 3 — Check.** `q * b + r` = 20 − 3 = 17, which is `a`, so the identity holds.

**Step 4 — Powers.** `2 ** 3 ** 2` groups right to left: 2 ** 9 = 512. `(2 ** 3) ** 2` = 8 ** 2 = 64. `-3 ** 2` means −(3 ** 2) = −9. **Answer: the two lines below.**

```text
-4 -3 17
512 64 -9
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `//` with a negative number goes **down**: `-7 // 2` is `-4`. Most wrong options say `-3`.
- `%` takes the sign of the right-hand number. With a positive divisor the result is never negative.
- `/` never returns an int, so `print(10 / 5)` shows `2.0`.
- `-x ** 2` is negative for any `x`. Write `(-x) ** 2` to square a negative.
- `0.1 + 0.2 == 0.3` is `False` because of floating-point rounding.
- Shortcut: work out `//` first, then get `%` from `a - (a // b) * b`.

</div>

#### Quick self-check

**Q1.** *Warm-up.* What does this print?

```python
print(-9 // 4, -9 % 4)
```

<details><summary>Show answer</summary>

```text
-3 3
```

−9 / 4 = −2.25, whose floor is −3. Then −9 − (−3)(4) = −9 + 12 = 3.

</details>

**Q2.** *Warm-up.* What does this print?

```python
print(2 ** -1, 10 // 3.0)
```

<details><summary>Show answer</summary>

```text
0.5 3.0
```

A negative power gives a float. `//` with a float operand gives a float.

</details>

**Q3.** *Exam level.* What does this print?

```python
print(1 + 2 * 3 ** 2 // 4)
```

<details><summary>Show answer</summary>

```text
5
```

1. `**` first: `3 ** 2` = 9.
2. `*` and `//` share a level, so go left to right: `2 * 9` = 18, then `18 // 4` = 4.
3. `+` last: 1 + 4 = 5.

</details>

**Q4.** *Exam level.* What does this print?

```python
print(-17 // 5, -17 % 5, 17 // -5 * -5)
```

<details><summary>Show answer</summary>

```text
-4 3 20
```

1. −17 / 5 = −3.4, whose floor is −4.
2. `%` from the identity: −17 − (−4)(5) = −17 + 20 = 3. The divisor is positive, so the result is too.
3. `//` and `*` share a level, left to right: `17 // -5` = −4 (floor of −3.4), then −4 · −5 = 20.

</details>

### Loops and ranges

#### In 30 seconds

`range(a, b, step)` starts at `a` and stops **before** `b`. A `for` loop runs once per value. A `while` loop runs as long as its condition is true, so check whether the counter changes and whether the work happens before or after the `break`. `break` leaves the innermost loop, `continue` jumps to the next pass, and a loop's `else` block runs only if the loop finished **without** a `break`.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Loops and iterations: for and while loops](https://www.youtube.com/watch?v=6iF8Xb7Z3wQ) · Corey Schafer

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `list(range(5))` | `[0, 1, 2, 3, 4]` | starts at 0, excludes 5 |
| `list(range(2, 6))` | `[2, 3, 4, 5]` | excludes 6 |
| `list(range(1, 10, 3))` | `[1, 4, 7]` | 10 is never reached |
| `list(range(10, 0, -3))` | `[10, 7, 4, 1]` | counts down, excludes 0 |
| `list(range(5, 1))` | `[]` | start ≥ stop with a positive step: empty |
| `len(range(0, 10, 3))` | `4` | 0, 3, 6, 9 |
| `sum(range(1, 101))` | `5050` | 1 + … + 100 = 100·101/2 |

- **Count of values** in `range(a, b, s)` with s > 0 and a < b: ⌈(b − a) / s⌉.
- **Nested loop counts** (outer `i in range(n)`):

| Inner loop | Runs in total | n = 4 |
| --- | --- | --- |
| `j in range(n)` | n² | 16 |
| `j in range(i)` | 0 + 1 + … + (n − 1) = n(n − 1)/2 | 6 |
| `j in range(i + 1)` | 1 + 2 + … + n = n(n + 1)/2 | 10 |
| `j in range(i, n)` | n + (n − 1) + … + 1 = n(n + 1)/2 | 10 |

- **While-loop checklist:** (1) Is the condition true at the start? If not, the body never runs. (2) Does the counter change every pass? If not, the loop never ends. (3) Does the work come before or after the `break` or the increment? That decides whether the last value is counted.
- After a `for` loop ends, the loop variable keeps its **last** value.
- **Pseudocode:** some questions are not real Python. `mod(i, 3)` means `i % 3`. `while (true) … end while` is `while True:`, and `end if` just closes the `if`. `//` may start a comment there, not mean floor division. Trace it exactly like Python.

#### Spot it

- **"How many times does … run?" or a sum over a `range`** → write the values out (`1, 4, 7`). The stop is never included. For nested loops whose inner range depends on `i`, add up the inner count for each `i`.
- **`while True` with a `break`, and options like 4950 vs 5050** → apply the while-loop checklist. The order of add, check and increment decides whether the last value is counted.
- **A `while x != k` condition, or "Infinite loop" among the options** → check that the counter can land on the exit value exactly. A step that jumps over it never stops.
- **An `else:` lined up under `for` or `while`** → it is a loop `else`. It runs only if no `break` happened.
- **`mod(...)`, `end while`, `end if`** → pseudocode. Trace it with a table, as for Python.

#### Worked example

**Example 1. A `while` loop with `continue` and `break`.**

```python
i = 0
total = 0
while i < 10:
    i += 1
    if i % 3 == 0:
        continue
    if i == 8:
        break
    total += i
print(i, total)
```

**Step 1 — Note the order inside the loop.** Increment first, then skip multiples of 3, then stop at 8, and only then add.

**Step 2 — Trace pass by pass.**

| Pass | `i` after `+= 1` | Action | `total` |
| --- | --- | --- | --- |
| 1 | 1 | add | 1 |
| 2 | 2 | add | 3 |
| 3 | 3 | `continue` (skip) | 3 |
| 4 | 4 | add | 7 |
| 5 | 5 | add | 12 |
| 6 | 6 | `continue` (skip) | 12 |
| 7 | 7 | add | 19 |
| 8 | 8 | `break` before adding | 19 |

**Step 3 — Read the final values.** The loop ends by `break` with `i = 8` and `total = 19`. **Answer: `8 19`.**

**Example 2. A nested loop count and a loop `else`.**

```python
count = 0
for i in range(4):
    for j in range(i):
        count += 1
for n in [3, 5, 7]:
    if n % 2 == 0:
        print("found", n)
        break
else:
    print("no even number")
print(count)
```

**Step 1 — Count the inner passes.** `range(i)` has `i` values.

| `i` | Inner `range(i)` | Inner passes | `count` after |
| --- | --- | --- | --- |
| 0 | empty | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 2 | 0, 1 | 2 | 3 |
| 3 | 0, 1, 2 | 3 | 6 |

This matches n(n − 1)/2 = 4·3/2 = 6.

**Step 2 — The search loop.** No number in `[3, 5, 7]` is even, so `break` never runs and the `else` block runs.

**Step 3 — Order of output.** The `else` prints before the final `print(count)`. **Answer: the two lines below.**

```text
no even number
6
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Off-by-one: `range(1, 10)` stops at 9. To include `n`, write `range(1, n + 1)`.
- Order matters in `while True` loops. "Add, then check `== 100`, then increment" gives 1 + … + 100 = **5050**. "Check, then add" stops before adding 100 and gives **4950**.
- `while c >= 100:` with `c = 1` never runs at all, so the total stays 0.
- `break` in an inner loop only leaves the inner loop. The outer loop carries on.
- The `else` on a loop means "no break happened". It is not "the condition was false once".
- Changing the loop variable inside a `for` loop (`i += 5`) does not skip values. The next pass takes the next value from the range.
- A `while i != 10` loop whose counter jumps over 10 (for example 1, 3, 5, …, 9, 11) never stops. Look for "Infinite loop" among the options.

</div>

#### Quick self-check

**Q1.** *Exam level.* What does this print?

```python
counter, total = 1, 0
while True:
    if counter == 100:
        break
    total += counter
    counter += 1
print(total)
```

<details><summary>Show answer</summary>

```text
4950
```

1. Each pass checks `counter == 100` **before** adding.
2. When `counter` reaches 100, the loop breaks, so 100 is never added.
3. The total is 1 + … + 99 = 99·100/2 = 4950.

</details>

**Q2.** *Warm-up.* What does this print?

```python
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)
```

<details><summary>Show answer</summary>

```text
0 0
1 0
2 0
```

`break` stops only the inner loop, so each outer pass prints `j = 0` and then breaks.

</details>

**Q3.** *Warm-up.* What does this print?

```python
for x in range(2, 5):
    pass
print(x, len(range(10, 0, -2)))
```

<details><summary>Show answer</summary>

```text
4 5
```

`x` keeps its last value, 4. The second range is 10, 8, 6, 4, 2, which is 5 values.

</details>

**Q4.** *Exam level.* This is pseudocode, where `mod` is the remainder. What does it print?

```text
i = 20
s = 0
while (true)
    s = s + mod(i, 4)
    i = i - 6
    if i < 0
        break
    end if
end while
print(s)
```

<details><summary>Show answer</summary>

```text
4
```

| i before | mod(i, 4) | s | i after |
| --- | --- | --- | --- |
| 20 | 0 | 0 | 14 |
| 14 | 2 | 2 | 8 |
| 8 | 0 | 2 | 2 |
| 2 | 2 | 4 | −4, so break |

</details>

### Strings

#### In 30 seconds

A string is an **immutable** sequence of characters. Indexing starts at 0, and negative indexes count from the end. A slice `s[start:stop:step]` excludes `stop` and never raises an error. Every string method returns a **new** string, so the original never changes. `find` returns −1 when the text is missing. `in` tests for a substring.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Strings: working with textual data](https://www.youtube.com/watch?v=k9TUPpGqYTo) · Corey Schafer

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `"python"[0]` | `'p'` | first character |
| `"python"[-1]` | `'n'` | last character |
| `"python"[1:4]` | `'yth'` | indexes 1, 2 and 3 |
| `"python"[:2]` | `'py'` | from the start |
| `"python"[::-1]` | `'nohtyp'` | reversed |
| `"python"[::2]` | `'pto'` | every second character |
| `"python"[10:]` | `''` | slices out of range give an empty string, not an error |
| `"banana".find("an")` | `1` | first match |
| `"banana".find("x")` | `-1` | missing (`.index` would raise `ValueError`) |
| `"banana".count("a")` | `3` | non-overlapping count |
| `"a,b,,c".split(",")` | `['a', 'b', '', 'c']` | empty piece between two commas |
| `"  hi  there ".split()` | `['hi', 'there']` | no argument: split on any whitespace and drop empties |
| `"  hi  ".strip()` | `'hi'` | removes whitespace at both ends only |
| `"-".join(["a", "b", "c"])` | `'a-b-c'` | separator goes between the items |
| `"Hi".upper() + "Hi".lower()` | `'HIhi'` | new strings |
| `"aaa".replace("a", "b", 2)` | `'bba'` | third argument limits the replacements |
| `"ell" in "hello"` | `True` | substring test |
| `ord("A"), ord("a"), chr(98)` | `(65, 97, 'b')` | character codes |
| `"ab" * 3` | `'ababab'` | repetition |
| `"10" + "5"` | `'105'` | joins text, no arithmetic |
| `f"{7 / 2:.2f}"` | `'3.50'` | two decimal places |
| `f"{5:03d}"` | `'005'` | pad with zeros to width 3 |

- `len(s)` counts characters. The valid indexes are `0` to `len(s) - 1`, and `s[len(s)]` raises `IndexError`.
- `s[0] = "J"` raises `TypeError`, because strings are immutable. Build a new string instead: `"J" + s[1:]`.
- `"10" + 5` raises `TypeError`. Convert first with `int("10")` or `str(5)`.

#### Spot it

- **Square brackets with colons after a string** → a slice. Number the characters from 0 under the string, stop before `stop`, and a negative step walks backwards. Slices never raise an error.
- **`find`, `index` or `count` in the code** → `find` gives −1 when missing, `index` raises `ValueError`, and a second argument is the index to start searching from.
- **A method called on its own line (`s.upper()`)** → nothing is assigned, so `s` is unchanged.
- **`split` in the code** → check the argument. `split(",")` keeps empty pieces, while `split()` with no argument drops them.

#### Worked example

**Example 1. Strip, split, find and join.**

```python
s = "  Data,Science,AI  "
t = s.strip()
parts = t.split(",")
first = parts[0].upper()
pos = t.find("AI")
out = "-".join(p[0] for p in parts)
print(first, pos, out, len(parts))
```

**Step 1 — Clean and split.** `t = 'Data,Science,AI'` (outer spaces removed). `parts = ['Data', 'Science', 'AI']`, three pieces.

**Step 2 — Upper-case a copy.** `first = 'DATA'`. It is a new string, and `parts[0]` is unchanged.

**Step 3 — Find the index.** In `t`, `Data,` uses indexes 0–4 and `Science,` uses 5–12, so `AI` starts at 13.

**Step 4 — Join first letters.** `out = 'D-S-A'`, the first letter of each part joined with `-`. **Answer: `DATA 13 D-S-A 3`.**

**Example 2. Immutability and character codes.**

```python
word = "cat"
word.upper()
print(word)
shifted = ""
for ch in word:
    shifted += chr(ord(ch) + 1)
print(shifted, f"{len(word)} letters")
```

**Step 1 — The lone method call.** `word.upper()` makes a new string that is thrown away, so `word` is still `'cat'`.

**Step 2 — Shift each character by one code.**

| `ch` | `ord(ch)` | `+ 1` | `chr` | `shifted` |
| --- | --- | --- | --- | --- |
| `c` | 99 | 100 | `d` | `'d'` |
| `a` | 97 | 98 | `b` | `'db'` |
| `t` | 116 | 117 | `u` | `'dbu'` |

**Step 3 — The f-string.** `f"{len(word)} letters"` becomes `'3 letters'`. **Answer: the two lines below.**

```text
cat
dbu 3 letters
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Calling a method without assigning the result does nothing: `s.upper()` on its own leaves `s` unchanged.
- `find` returns −1 for "missing". Because −1 is also a valid index, `s[s.find("z")]` gives the **last** character instead of an error.
- `split(",")` keeps empty pieces, but `split()` with no argument drops them.
- `strip()` only touches the two ends, never the middle.
- Slice length is `stop - start` (for step 1), so `s[2:5]` has 3 characters.
- `"Z" < "a"` is `True`: every uppercase letter (65–90) comes before every lowercase letter (97–122).

</div>

#### Quick self-check

**Q1.** *Warm-up.* What does this print?

```python
s = "mississippi"
print(s.find("ss"), s.find("ss", 3), s.find("z"))
```

<details><summary>Show answer</summary>

```text
2 5 -1
```

The first "ss" is at index 2. Searching from index 3, the next one starts at 5. "z" is missing, so −1.

</details>

**Q2.** *Warm-up.* What does this print?

```python
print("a b  c".split(" "))
```

<details><summary>Show answer</summary>

```text
['a', 'b', '', 'c']
```

With an explicit `" "` separator, the two spaces in a row leave an empty string between them.

</details>

**Q3.** *Warm-up.* What does this print?

```python
s = "hello"
t = s.replace("l", "L")
print(s, t, s[1:-1])
```

<details><summary>Show answer</summary>

```text
hello heLLo ell
```

`replace` returns a new string and `s` is unchanged. `s[1:-1]` drops the first and last characters.

</details>

**Q4.** *Exam level.* What does this print?

```python
s = "Machine Learning"
words = s.lower().split()
print(words[1][::-1][:3], s.count("n"), s.find("e", 7))
```

<details><summary>Show answer</summary>

```text
gni 3 9
```

1. `words = ['machine', 'learning']`. Reversing `'learning'` gives `'gninrael'`, and its first 3 characters are `'gni'`.
2. `s` itself was never changed. It has one "n" in "Machine" and two in "Learning", so the count is 3.
3. Index 7 is the space and index 8 is "L", so the first "e" from index 7 onwards is at 9.

</details>

### Lists and mutation traps

#### In 30 seconds

A list is **mutable**: methods change it in place and most of them return `None`. `b = a` does not copy anything. Both names point at the same list, so a change through one name shows through the other. `a[:]`, `a.copy()` and `list(a)` make a **shallow** copy (a new outer list holding the same inner objects). `copy.deepcopy(a)` copies everything, including inner lists.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Lists, tuples and sets](https://www.youtube.com/watch?v=W8KRzm-HUcc) · Corey Schafer

</div>

#### Rules and formulas

| Call | What happens | Returns |
| --- | --- | --- |
| `a.append(x)` | adds `x` as **one** item, even if `x` is a list | `None` |
| `a.extend(it)` | adds **each** item of `it` | `None` |
| `a.insert(i, x)` | puts `x` at index `i` and shifts the rest right | `None` |
| `a.pop()` | removes the last item | the removed item |
| `a.pop(i)` | removes the item at index `i` | the removed item |
| `a.remove(x)` | removes the **first** `x`; `ValueError` if it is missing | `None` |
| `a.sort()` | sorts in place | `None` |
| `sorted(a)` | leaves `a` alone | a new sorted list |
| `a.reverse()` / `a[::-1]` | reverses in place / makes a reversed copy | `None` / a new list |
| `a.index(x)`, `a.count(x)` | first position of `x` / number of `x` | int |
| `a + b` | builds a new list | a new list |
| `a += b` | extends `a` in place, so aliases see the change | – |
| `[0] * 3` | `[0, 0, 0]` | a new list |
| `[[0] * 3] * 3` | three references to the **same** inner list | – |

- **Aliasing:** `b = a` gives one list with two names. `a = a + [x]` rebinds `a` to a new list, so `b` keeps the old one. `a += [x]` and `a.append(x)` change the shared list.
- **Safe 2-D grid:** `[[0] * 3 for _ in range(3)]` builds three separate rows.
- **List comprehension:** `[expr for x in seq if cond]`. For example, `[x * x for x in range(5) if x % 2 == 0]` gives `[0, 4, 16]`.

#### Spot it

- **`b = a`, then a change through one of the names** → aliasing. Ask: was the list changed in place (`append`, `+=`, `b[0] = …`) or was a name rebound (`a = a + […]`)? Only in-place changes show through both names.
- **The result of a list method is assigned or printed** (`x = nums.sort()`) → most list methods return `None`. Only `pop` returns an item.
- **`append` next to `extend`, or `remove` next to `pop`** → `append` adds 1 item and `extend` adds each item. `remove` takes a value and `pop` takes an index.
- **`[[…] * n] * m`, or a `[:]` copy of a nested list** → the inner lists are shared, so one change shows in every row or copy.

#### Worked example

**Example 1. A chain of list methods.**

```python
a = [3, 1, 2]
a.append([4, 5])
a.extend([6, 7])
a.insert(0, 9)
x = a.pop()
y = a.pop(1)
a.remove(2)
print(a, x, y)
```

**Step 1 — Track `a` line by line.**

| Line | `a` after the line | Other |
| --- | --- | --- |
| `a = [3, 1, 2]` | `[3, 1, 2]` | |
| `append([4, 5])` | `[3, 1, 2, [4, 5]]` | one new item |
| `extend([6, 7])` | `[3, 1, 2, [4, 5], 6, 7]` | two new items |
| `insert(0, 9)` | `[9, 3, 1, 2, [4, 5], 6, 7]` | |
| `x = a.pop()` | `[9, 3, 1, 2, [4, 5], 6]` | `x = 7` |
| `y = a.pop(1)` | `[9, 1, 2, [4, 5], 6]` | `y = 3` |
| `remove(2)` | `[9, 1, [4, 5], 6]` | removes the value 2, not index 2 |

**Step 2 — Print.** **Answer: `[9, 1, [4, 5], 6] 7 3`.**

**Example 2. Shared rows, `sort()` and copies.**

```python
import copy
grid = [[0] * 2] * 3
grid[0][0] = 1
nums = [3, 1, 2]
result = nums.sort()
outer = [[1, 2], [3]]
shallow = outer[:]
deep = copy.deepcopy(outer)
outer[0].append(99)
print(grid)
print(result, nums)
print(shallow, deep)
```

**Step 1 — The grid.** `[[0] * 2] * 3` holds the same row three times, so setting `grid[0][0]` changes every row: `[[1, 0], [1, 0], [1, 0]]`.

**Step 2 — `sort()`.** It sorts `nums` in place to `[1, 2, 3]` and returns `None`, so `result` is `None`.

**Step 3 — Copies.** `shallow` is a new outer list, but it shares the inner `[1, 2]`, so it shows the 99: `[[1, 2, 99], [3]]`. `deep` is fully independent: `[[1, 2], [3]]`. **Answer: the three lines below.**

```text
[[1, 0], [1, 0], [1, 0]]
None [1, 2, 3]
[[1, 2, 99], [3]] [[1, 2], [3]]
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `nums = nums.sort()` sets `nums` to `None`. Use `nums.sort()` on its own line, or `nums = sorted(nums)`.
- `append([4, 5])` raises the length by 1. `extend([4, 5])` raises it by 2.
- `remove(x)` removes a **value** (only its first occurrence). `pop(i)` removes an **index**.
- `[[0] * n] * m` copies the reference to one row, so changing one cell changes the whole column.
- Look for `b = a` followed by a change through `b`. The answer almost always shows the change in `a` too.
- `a[:]` is a shallow copy: changes to nested lists still show through.

</div>

#### Quick self-check

**Q1.** *Exam level.* What does this print?

```python
a = [1, 2]
b = a
a = a + [3]
print(a, b)
```

<details><summary>Show answer</summary>

```text
[1, 2, 3] [1, 2]
```

1. `b = a` makes `b` a second name for the list `[1, 2]`.
2. `a + [3]` builds a **new** list, and `a = …` rebinds only the name `a`.
3. `b` still points at the original `[1, 2]`. (With `a += [3]`, both would show `[1, 2, 3]`.)

</details>

**Q2.** *Warm-up.* What does this print?

```python
nums = [5, 2, 8]
nums = nums.sort()
print(nums)
```

<details><summary>Show answer</summary>

```text
None
```

`.sort()` sorts in place and returns `None`, and that `None` is assigned back to `nums`.

</details>

**Q3.** *Warm-up.* What does this print?

```python
a = [1, 2, 3, 2, 1]
a.remove(2)
x = a.pop()
print(a, x)
```

<details><summary>Show answer</summary>

```text
[1, 3, 2] 1
```

`remove(2)` deletes only the first 2, leaving `[1, 3, 2, 1]`. Then `pop()` removes and returns the last 1.

</details>

**Q4.** *Exam level.* What does this print?

```python
a = [1, 2]
b = a
a += [3]
c = a[:]
c.append(4)
grid = [[0] * 2] * 2
grid[1][0] = a[-1]
print(b, c, grid)
```

<details><summary>Show answer</summary>

```text
[1, 2, 3] [1, 2, 3, 4] [[3, 0], [3, 0]]
```

1. `a += [3]` extends the shared list in place, so `b` also shows `[1, 2, 3]`.
2. `c = a[:]` is a copy, so appending 4 changes only `c`.
3. Both rows of `grid` are the same list, so setting `grid[1][0] = 3` shows in both rows.

</details>

### Dictionaries, tuples and sets

#### In 30 seconds

A **dict** maps unique keys to values. `d[k]` raises `KeyError` for a missing key, but `d.get(k, default)` does not. Dicts keep their insertion order. A **tuple** is an immutable list, and unpacking lets you write `a, b = b, a`. A **set** holds unique items with no order, which makes it ideal for removing duplicates and for `|` (union), `&` (intersection), `-` (difference) and `^` (symmetric difference).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Dictionaries: working with key-value pairs](https://www.youtube.com/watch?v=daefaLgNkw0) · Corey Schafer
- [Lists, tuples and sets](https://www.youtube.com/watch?v=W8KRzm-HUcc) · Corey Schafer

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `{"a": 1}.get("b", 0)` | `0` | the default for a missing key |
| `{"a": 1}.get("b")` | `None` | the default default is `None` |
| `{"a": 1, "a": 2}` | `{'a': 2}` | duplicate key: the last value wins |
| `3 in {"a": 3}` | `False` | `in` checks **keys**, not values |
| `list({"x": 1, "y": 2}.items())` | `[('x', 1), ('y', 2)]` | (key, value) pairs |
| `list({"x": 1, "y": 2}.values())` | `[1, 2]` | values only |
| `type((1))` | `<class 'int'>` | brackets alone do not make a tuple |
| `type((1,))` | `<class 'tuple'>` | the comma makes the tuple |
| `type({})` | `<class 'dict'>` | an empty set is `set()` |
| `{1, 2, 3} \| {3, 4}` | `{1, 2, 3, 4}` | union |
| `{1, 2, 3} & {2, 3, 4}` | `{2, 3}` | intersection |
| `{1, 2, 3} - {2, 3, 4}` | `{1}` | in the left set only |
| `{1, 2, 3} ^ {2, 3, 4}` | `{1, 4}` | in exactly one of the two |
| `sorted(set([3, 1, 3, 2, 1]))` | `[1, 2, 3]` | dedupe, then sort |
| `list(dict.fromkeys([3, 1, 3, 2]))` | `[3, 1, 2]` | dedupe that keeps the first-seen order |

- **Frequency count pattern:** `counts[w] = counts.get(w, 0) + 1`.
- **Sort by value, largest first:** `sorted(d.items(), key=lambda kv: kv[1], reverse=True)`. Python's sort is stable, so ties keep their original order.
- `sorted(d)` sorts the **keys**. `sorted(d, key=d.get)` sorts the keys by their values.
- **Unpacking:** `a, b = b, a` evaluates the whole right side first, then assigns. `first, *rest = [1, 2, 3]` gives `first = 1` and `rest = [2, 3]`.
- Keys and set items must be immutable (hashable): ints, strings and tuples work, but lists do not (`TypeError`).

#### Spot it

- **A loop with `d.get(k, 0) + 1`** → a frequency count. Keep a running table of the dict. Keys stay in first-seen order.
- **`sorted(d.items(), key=lambda kv: kv[1], …)`** → sort the pairs by value. Ties keep their insertion order. Plain `sorted(d)` sorts only the keys.
- **`a, b = b, a + b`** → compute the whole right side with the old values, then assign. Compare it with two separate lines, which use the new `a`.
- **`&`, `|`, `-` or `^` between sets, or `x in d`** → set operations. `in` on a dict searches the keys only, and `{}` is an empty dict, not a set.

#### Worked example

**Example 1. Count words, then rank them.**

```python
words = "to be or not to be".split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
top = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)
print(top[0], top[:2])
```

**Step 1 — Build the counts.**

| `w` | `counts.get(w, 0)` | `counts` after |
| --- | --- | --- |
| `to` | 0 | `{'to': 1}` |
| `be` | 0 | `{'to': 1, 'be': 1}` |
| `or` | 0 | `{'to': 1, 'be': 1, 'or': 1}` |
| `not` | 0 | `{'to': 1, 'be': 1, 'or': 1, 'not': 1}` |
| `to` | 1 | `{'to': 2, 'be': 1, 'or': 1, 'not': 1}` |
| `be` | 1 | `{'to': 2, 'be': 2, 'or': 1, 'not': 1}` |

**Step 2 — Sort by count, largest first.** This gives `[('to', 2), ('be', 2), ('or', 1), ('not', 1)]`. The tie between `to` and `be` keeps the insertion order.

**Step 3 — Index and slice.** `top[0]` is `('to', 2)` and `top[:2]` is the first two pairs. **Answer: the two lines below.**

```text
{'to': 2, 'be': 2, 'or': 1, 'not': 1}
('to', 2) [('to', 2), ('be', 2)]
```

**Example 2. Unpacking and sets.**

```python
a, b = 1, 2
a, b = b, a + b
first, *rest = (10, 20, 30)
print(a, b, first, rest)
seen = set()
for x in [3, 1, 3, 2, 1]:
    seen.add(x)
print(len(seen), {1, 2} | {2, 5}, {1, 2} ^ {2, 5})
```

**Step 1 — Swap-style assignment.** Starting from a = 1, b = 2, the right side `b, a + b` is (2, 3), computed before any assignment. So a = 2 and b = 3.

**Step 2 — Star unpacking.** `first = 10`, and `rest = [20, 30]` (a list, even though the source is a tuple).

**Step 3 — Sets.** `seen` ends as `{1, 2, 3}` because duplicates are ignored, so `len(seen)` is 3. The union is `{1, 2, 5}`, and the symmetric difference drops the shared 2: `{1, 5}`. **Answer: the two lines below.**

```text
2 3 10 [20, 30]
3 {1, 2, 5} {1, 5}
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `d["missing"]` raises `KeyError`, while `d.get("missing")` returns `None`. Watch which one the code uses.
- `x in d` searches the keys. Use `x in d.values()` to search the values.
- `a, b = b, a + b` is **not** the same as `a = b` followed by `b = a + b`. The second version uses the new `a`.
- `(5)` is just 5, and `(5,)` is a one-item tuple. Tuples cannot change: `t[0] = 1` raises `TypeError`.
- Sets have no order and no indexing: `s[0]` raises `TypeError`. `len(set(x))` counts the distinct items.
- `{}` is an empty dict, not an empty set.

</div>

#### Quick self-check

**Q1.** *Warm-up.* What does this print?

```python
d = {}
for ch in "banana":
    d[ch] = d.get(ch, 0) + 1
print(d)
```

<details><summary>Show answer</summary>

```text
{'b': 1, 'a': 3, 'n': 2}
```

The keys appear in first-seen order: b, then a, then n. "a" appears 3 times and "n" twice.

</details>

**Q2.** *Warm-up.* What does this print?

```python
d = {"b": 2, "a": 3, "c": 1}
print(sorted(d), sorted(d, key=d.get))
```

<details><summary>Show answer</summary>

```text
['a', 'b', 'c'] ['c', 'b', 'a']
```

`sorted(d)` sorts the keys alphabetically. `key=d.get` sorts the keys by value: 1, 2, 3.

</details>

**Q3.** *Exam level.* What does this print?

```python
t = (1, 2, 3)
t2 = t + (4,)
print(len(t2), {1, 2, 3} - {3, 4}, 2 in {"a": 2})
```

<details><summary>Show answer</summary>

```text
4 {1, 2} False
```

1. Adding tuples builds a new 4-item tuple, so the length is 4.
2. Set difference keeps only the items in the left set: `{1, 2}`.
3. `in` on a dict checks the keys, and 2 is a value, not a key, so the result is `False`.

</details>

**Q4.** *Exam level.* What does this print?

```python
a, b = 0, 1
for _ in range(5):
    a, b = b, a + b
x, y = 0, 1
for _ in range(5):
    x = y
    y = x + y
print(a, y)
```

<details><summary>Show answer</summary>

```text
5 32
```

1. The tuple assignment uses the old values each pass: (a, b) goes (1, 1), (1, 2), (2, 3), (3, 5), (5, 8). So `a` is 5, a Fibonacci number.
2. In the second loop, `x = y` runs first, so `y = x + y` is really `y + y`. `y` doubles each pass: 2, 4, 8, 16, 32.
3. The output is `5 32`.

</details>

### Functions, scope and recursion

#### In 30 seconds

Python looks up a name in this order: **L**ocal, **E**nclosing function, **G**lobal, **B**uilt-in (LEGB). If a function **assigns** to a name anywhere in its body, that name is local for the whole function, unless it is declared `global`. A default argument is created **once**, when the function is defined, so a mutable default such as `[]` is shared between calls. A recursive function needs a base case and must move toward it on every call. Otherwise Python raises `RecursionError`.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Functions](https://www.youtube.com/watch?v=9Os0o3wzS_I) · Corey Schafer
- [Variable scope: the LEGB rule](https://www.youtube.com/watch?v=QVdf0LgmICw) · Corey Schafer
- [Mutable default arguments](https://www.youtube.com/watch?v=1PTx3-mAO1E) · Python Morsels

</div>

#### Rules and formulas

- **Reading** a global inside a function works without `global`.
- **Assigning** to a name makes it local. `x += 1` on a global with no `global x` raises `UnboundLocalError`.
- `global x` makes assignments change the module-level `x`. `nonlocal x` does the same for the enclosing function's `x`.
- A function with no `return`, or a bare `return`, returns `None`.
- **Mutable default:** `def f(x, lst=[])` shares one list across calls. The safe pattern is `def f(x, lst=None): if lst is None: lst = []`.
- **Recursion template:** base case first, then a call on a smaller input. Python's default depth limit is about 1000 calls.
- **Trace recursion** by expanding the calls: f(7) = 7 · f(5) = 7 · 5 · f(3) = 7 · 5 · 3 · f(1) = 105.
- **Prime check:** test divisors only up to √n, because any factor larger than √n pairs with one smaller than √n. The loop condition is `i * i <= n`.

#### Spot it

- **A global name that is assigned inside a function** → it is local there unless the function says `global`. `x += 1` without `global x` raises `UnboundLocalError`.
- **A default argument that is a list or dict (`lst=[]`)** → it is created once and shared, so each call adds to the previous calls' items.
- **A function that calls itself** → first find the base case, then expand the calls in a table and multiply or add back up. If some input never reaches the base case, the answer is `RecursionError`.
- **"Which divisors must you test?" or a `while i * i <= n` loop** → it is a prime check, and testing up to √n is enough.

#### Worked example

**Example 1. Scope and a mutable default.**

```python
x = 10
def show():
    return x
def change():
    global x
    x = 20
def local_only():
    x = 99
    return x
def add(item, bucket=[]):
    bucket.append(item)
    return bucket
print(show(), local_only(), x)
change()
print(show(), x)
add(1)
print(add(2), add(3, []))
```

**Step 1 — First line.** `show()` reads the global, 10. `local_only()` makes its own local `x`, so it returns 99 and the global stays 10.

**Step 2 — After `change()`.** `global x` lets `change` set the module-level `x` to 20, so `show()` and `x` both give 20.

**Step 3 — The shared default.** `add(1)` puts 1 into the one default list. `add(2)` adds to the same list and returns `[1, 2]`. `add(3, [])` gets a fresh list, so it returns `[3]` and the default stays `[1, 2]`. **Answer: the three lines below.**

```text
10 99 10
20 20
[1, 2] [3]
```

**Example 2. Expanding a recursion, and a prime check.**

```python
def f(n):
    if n <= 1:
        return 1
    return n * f(n - 2)

def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

print(f(7), [n for n in range(10, 20) if is_prime(n)])
```

**Step 1 — Expand the calls down to the base case.**

| Call | Waits for | Returns |
| --- | --- | --- |
| `f(7)` | 7 · f(5) | 7 · 15 = 105 |
| `f(5)` | 5 · f(3) | 5 · 3 = 15 |
| `f(3)` | 3 · f(1) | 3 · 1 = 3 |
| `f(1)` | base case | 1 |

**Step 2 — Test the primes.** For `is_prime(15)`, `i` takes 2 and then 3. Since 3 · 3 = 9 ≤ 15 and 15 % 3 == 0, it returns `False`. For `is_prime(17)`, `i` goes 2, 3, 4 and stops at 5 (25 > 17) without finding a divisor, so it returns `True`.

**Step 3 — Collect.** Between 10 and 19 the primes are 11, 13, 17 and 19. **Answer: `105 [11, 13, 17, 19]`.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `def f(x, lst=[])`: calling `f(1)` and then `f(2)` returns `[1, 2]`, not `[2]`.
- `def fact(n): return n * fact(n - 1)` has no base case, so it raises `RecursionError`. It does not return 0 or 120.
- A step of `n - 2` with a base case of `n == 0` never ends for odd `n`. Check that every path reaches the base case.
- A function that prints but does not return gives `None`, so `print(f())` shows its own output followed by `None`.
- Arguments are evaluated left to right, so in `print(f(), x, g(), x)` each `x` shows its value at that moment.

</div>

#### Quick self-check

**Q1.** *Exam level.* What does this print?

```python
count = 0
def bump():
    count += 1
try:
    bump()
except UnboundLocalError:
    print("error")
print(count)
```

<details><summary>Show answer</summary>

```text
error
0
```

1. `count += 1` assigns to `count`, so `count` is local inside `bump`.
2. The local `count` is read before it has a value, which raises `UnboundLocalError`, and the `except` prints "error".
3. The global `count` was never touched, so it is still 0.

</details>

**Q2.** *Exam level.* What does this print?

```python
def g(n):
    if n == 0:
        return 0
    return n % 10 + g(n // 10)
print(g(4096))
```

<details><summary>Show answer</summary>

```text
19
```

1. `n % 10` takes the last digit, and `n // 10` drops it.
2. The calls go g(4096) → g(409) → g(40) → g(4) → g(0) = 0.
3. Adding back up: 6 + 9 + 0 + 4 + 0 = 19. The function sums the digits.

</details>

**Q3.** *Warm-up.* What does this print?

```python
def countdown(n):
    if n == 0:
        return "done"
    return countdown(n - 1)
def no_base(n):
    return no_base(n - 1)
try:
    print(countdown(3))
    no_base(3)
except RecursionError:
    print("RecursionError")
```

<details><summary>Show answer</summary>

```text
done
RecursionError
```

`countdown` reaches its base case after 3 calls. `no_base` has no base case and goes past the depth limit.

</details>

### Truthiness, comparison and errors

#### In 30 seconds

These values count as **false**: `False`, `None`, `0`, `0.0`, `""`, `[]`, `()`, `{}` and `set()`. Everything else counts as true, including `"0"`, `" "` and `[0]`. `==` compares values, while `is` checks whether two names point at the same object. `and` and `or` return one of their **operands**, not always `True` or `False`, and they stop as soon as the answer is known. In a `try` block, the first exception jumps to the first matching `except`. `else` runs only when no exception happened, and `finally` always runs.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Conditionals and booleans](https://www.youtube.com/watch?v=DZwmZ8Usvnk) · Corey Schafer
- [Try/except blocks for error handling](https://www.youtube.com/watch?v=NIWwJbo-9_8) · Corey Schafer

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `bool(0), bool(""), bool([]), bool(None)` | `(False, False, False, False)` | empty or zero values are falsy |
| `bool("0"), bool([0]), bool(" ")` | `(True, True, True)` | non-empty values are truthy |
| `0 or "x"` | `'x'` | `or` returns the first truthy operand, or the last one |
| `"a" and "b"` | `'b'` | `and` returns the first falsy operand, or the last one |
| `[] and 5` | `[]` | stops at the falsy `[]` |
| `None or 0` | `0` | both are falsy, so the last one is returned |
| `not ""` | `True` | `not` always returns a bool |
| `1 < 3 > 2` | `True` | chained: `1 < 3 and 3 > 2` |
| `"10" < "9"` | `True` | strings compare character by character |
| `None == False` | `False` | different values |

| Code | Raises |
| --- | --- |
| `1 / 0`, `5 % 0`, `5 // 0` | `ZeroDivisionError` |
| `[1, 2][5]` | `IndexError` (slices never raise) |
| `{"a": 1}["b"]` | `KeyError` |
| `"a" + 1`, `len(5)`, `(1, 2)[0] = 3` | `TypeError` |
| `int("x")`, `[1].remove(9)` | `ValueError` |
| using an undefined name | `NameError` |
| `[].push(1)` | `AttributeError` |

**Syntax errors happen before anything runs.** Python reads (parses) the whole file first. If the code is not valid Python, it stops with a `SyntaxError` and **no line runs, not even a `print` at the top**. A `try`/`except` in the same file cannot catch it. The other errors above are runtime errors: the lines before them do run.

| Code | Why it is a `SyntaxError` |
| --- | --- |
| `if x > 1` (no colon) | `if`, `for`, `while`, `def`, `class`, `try` and `else` lines must end with `:` |
| `if x = 1:` | `=` assigns. Comparison is `==` |
| `print("hi"` | unclosed bracket |
| `print "hi"` | Python 2 style. `print` is a function in Python 3 |
| `5 = x` | you can only assign to a name, not to a value |
| `def f(a=1, b):` | a parameter without a default cannot follow one with a default |
| `else:` with no matching `if` | a branch keyword must follow its partner |
| a line indented more than the block expects | `IndentationError`, a kind of `SyntaxError` |

- **Flow:** `try` → (on error) the first matching `except` → `finally`. With no error: `try` → `else` → `finally`. The rest of the `try` block after the failing line is skipped.
- An `except` clause that does not match lets the error go up to the caller. Order matters: a broad `except Exception` listed first catches everything.

#### Spot it

- **`and` or `or` between values that are not `True`/`False`** → the result is one of the operands. `or` returns the first truthy one and `and` the first falsy one, and the rest is never evaluated.
- **`is` next to `==` on lists or other objects** → `==` compares contents. `is` is `True` only for the very same object, such as an alias or `None`.
- **`try` with several `except` clauses, `else` or `finally`** → name the exact exception the failing line raises. Skip the rest of `try`, run the first matching `except`, and `finally` always runs last.
- **Options like "Nothing prints" or "SyntaxError"** → before tracing, scan every line for a missing colon, an unclosed bracket or `=` used as `==`. A syntax error means no output at all.

#### Worked example

**Example 1. Identity and short-circuiting.**

```python
a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b, a is c)
def loud(v):
    print("eval", v)
    return v
r = loud(0) and loud(1)
s = loud(0) or loud(2) or loud(3)
print(r, s)
name = "" or "guest"
print(name)
```

**Step 1 — `==` vs `is`.** `a == b` is `True` (same values). `a is b` is `False` (two separate lists). `a is c` is `True` (one list, two names).

**Step 2 — `and` stops early.** `loud(0)` prints `eval 0` and returns 0, which is falsy, so `loud(1)` never runs and `r = 0`.

**Step 3 — `or` stops at the first truthy value.** `loud(0)` prints `eval 0` again. `loud(2)` prints `eval 2` and returns 2, which is truthy, so `loud(3)` never runs and `s = 2`.

**Step 4 — Default with `or`.** `""` is falsy, so `name` is `'guest'`. **Answer: the six lines below.**

```text
True False True
eval 0
eval 0
eval 2
0 2
guest
```

**Example 2. `try`, `except`, `else` and `finally` inside a function.**

```python
def safe_div(a, b):
    try:
        result = a // b
        print("computed")
    except ZeroDivisionError:
        print("div by zero")
        return None
    else:
        print("no error")
        return result
    finally:
        print("finally")

print(safe_div(7, 2))
print(safe_div(1, 0))
```

**Step 1 — Trace each call's path.**

| Call | Path | Printed inside | Returned |
| --- | --- | --- | --- |
| `safe_div(7, 2)` | try → else → finally | computed, no error, finally | 3 |
| `safe_div(1, 0)` | try (fails at `//`) → except → finally | div by zero, finally | `None` |

**Step 2 — When does the outer `print` run?** `finally` runs **before** the function hands back its return value, so "finally" appears before the returned value is printed. **Answer: the seven lines below.**

```text
computed
no error
finally
3
div by zero
finally
None
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `x or default` returns `x` itself when `x` is truthy, not `True`. `print(3 or 5)` shows `3`.
- Short-circuiting hides errors: `0 and 1/0` returns `0` and never divides.
- `is` is for `None` (`x is None`). For values, use `==`. Two equal lists are `==` but not `is`.
- After an exception, the rest of the `try` block is skipped. Lines printed before the error still appear.
- `finally` runs even when `try` or `except` hits a `return`.
- `"0"` and `[0]` are truthy. Only empty or zero values are falsy.
- If any line has a syntax error, the output is only the error. Earlier `print` lines show nothing. With a runtime error, the earlier lines do print.

</div>

#### Quick self-check

**Q1.** *Exam level.* What does this print?

```python
print(0 or [] or "end", 3 and 0 and 5)
```

<details><summary>Show answer</summary>

```text
end 0
```

1. `or` skips the falsy `0` and `[]` and returns the first truthy operand, `"end"`.
2. `and` passes the truthy 3 and stops at the first falsy value, 0. The 5 is never looked at.

</details>

**Q2.** *Exam level.* What does this print?

```python
try:
    d = {"a": 1}
    print(d["b"])
    print("after")
except IndexError:
    print("index")
except KeyError:
    print("key")
finally:
    print("done")
```

<details><summary>Show answer</summary>

```text
key
done
```

1. `d["b"]` is a missing dict key, which raises `KeyError`, not `IndexError`.
2. The rest of the `try` block is skipped, so `"after"` never prints.
3. The `KeyError` clause prints "key", and `finally` always prints "done".

</details>

**Q3.** *Warm-up.* What does this print?

```python
x = None
print(x is None, x == 0, bool([0]), not [])
```

<details><summary>Show answer</summary>

```text
True False True True
```

`None` is not equal to 0. `[0]` is a non-empty list, so it is truthy. `[]` is falsy, so `not []` is `True`.

</details>

**Q4.** *Exam level.* What happens when you run this file?

```python
print("start")
x = 3
if x > 2
    print("big")
```

<details><summary>Show answer</summary>

Nothing is printed. Python reports a `SyntaxError` for the missing colon after `if x > 2`. The file never starts running, so `"start"` does not appear either.

</details>

### Binary and bitwise

#### In 30 seconds

Integers are stored in binary. `bin(n)` shows the bits with a `0b` prefix, and `int("101", 2)` reads a binary string. The bitwise operators work on one bit position at a time: `&` (both 1), `|` (either 1), `^` (exactly one 1). `~n` equals −n − 1. `<<` shifts left (multiply by 2 for each place) and `>>` shifts right (floor-divide by 2 for each place).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Python's bitwise operations](https://www.youtube.com/watch?v=5J4rWJHwLSE) · Reuven Lerner

</div>

#### Rules and formulas

| Expression | Result | Why |
| --- | --- | --- |
| `bin(5)` | `'0b101'` | 4 + 1 |
| `bin(10)[2:]` | `'1010'` | strip the `0b` prefix |
| `int("101", 2)` | `5` | read in base 2 |
| `int("ff", 16)` | `255` | read in base 16 |
| `0b1010` | `10` | binary literal |
| `5 & 3` | `1` | 101 & 011 = 001 |
| `5 \| 3` | `7` | 101 \| 011 = 111 |
| `5 ^ 3` | `6` | 101 ^ 011 = 110 |
| `5 ^ 5` | `0` | x ^ x = 0 |
| `~5` | `-6` | ~n = −n − 1 |
| `1 << 4` | `16` | 1 · 2⁴ |
| `20 >> 2` | `5` | 20 // 4 |
| `-8 >> 1` | `-4` | floor division by 2 |
| `12 & 11` | `8` | n & (n − 1) clears the lowest 1 bit: 1100 → 1000 |
| `16 & 15 == 0` | `True` | in Python, `&` binds tighter than `==` |
| `bin(7).count("1")` | `3` | number of 1 bits |
| `format(5, "08b")` | `'00000101'` | padded binary |

- `x << k` = x · 2ᵏ and `x >> k` = x // 2ᵏ.
- `n & (n - 1) == 0` (with n > 0) is true exactly when n is a power of two.
- `n & 1` is 1 for odd n and 0 for even n.
- `x & -x` keeps only the lowest set bit.
- Arithmetic binds tighter than shifts, and shifts bind tighter than `&`: `13 & 13 - 1` is `13 & 12`, and `1 << 2 + 1` is `1 << 3`.

#### Spot it

- **`&`, `|` or `^` between two integers** → write both numbers in binary, line up the columns and combine bit by bit. `^` is XOR, not power.
- **`~n` in the code** → use ~n = −n − 1 directly. There is no need to think about bit patterns.
- **`<<` or `>>`** → multiply or floor-divide by 2 for each place. Do any `+` or `-` next to the shift first.
- **`n & (n - 1)` in a loop or tested against 0** → it clears the lowest 1 bit. In a loop it counts the 1 bits, and `== 0` tests for a power of two.

#### Worked example

**Example 1. The basic operators on 5 and 3.**

```python
a, b = 5, 3
print(bin(a), bin(b))
print(a & b, a | b, a ^ b, ~a)
print(1 << 4, 40 >> 3, int("101", 2))
```

**Step 1 — Write the bits.** `a` = 101 and `b` = 011. `bin` drops leading zeros, so it shows `0b101` and `0b11`.

**Step 2 — Combine column by column.**

| Operation | Bits | Decimal |
| --- | --- | --- |
| `a & b` | 001 | 1 |
| `a \| b` | 111 | 7 |
| `a ^ b` | 110 | 6 |
| `~a` | −5 − 1 | −6 |

**Step 3 — Shifts and parsing.** `1 << 4` = 10000 = 16. `40 >> 3` = 101000 → 101 = 5 (that is, 40 // 8). `int("101", 2)` = 5. **Answer: the three lines below.**

```text
0b101 0b11
1 7 6 -6
16 5 5
```

**Example 2. Counting 1 bits and testing powers of two.**

```python
def count_ones(n):
    count = 0
    while n:
        n = n & (n - 1)
        count += 1
    return count

def is_power_of_two(n):
    return n > 0 and n & (n - 1) == 0

print(count_ones(13), is_power_of_two(16), is_power_of_two(12))
```

**Step 1 — Trace `count_ones(13)`.** Each pass clears the lowest 1 bit.

| Pass | `n` (bits) | `n - 1` | `n & (n - 1)` | `count` |
| --- | --- | --- | --- | --- |
| 1 | 1101 (13) | 1100 | 1100 (12) | 1 |
| 2 | 1100 (12) | 1011 | 1000 (8) | 2 |
| 3 | 1000 (8) | 0111 | 0000 (0) | 3 |

**Step 2 — Power-of-two tests.** 16 & 15 = 10000 & 01111 = 0, so 16 is a power of two. 12 & 11 = 8 ≠ 0, so 12 is not. **Answer: `3 True False`.**

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- `~5` is `-6`, not `2` or `-5`. Remember ~n = −n − 1.
- `^` is XOR, not power. `2 ^ 3` is 1, but `2 ** 3` is 8.
- `bin()` returns a **string** that starts with `0b`, so `len(bin(5))` is 5, not 3.
- `&`/`|` are bitwise, while `and`/`or` are logical: `5 & 3` is 1, but `5 and 3` is 3.
- Shortcut: line the numbers up in binary, one column per bit, and work through the columns.

</div>

#### Quick self-check

**Q1.** *Warm-up.* What does this print?

```python
print(6 & 5, 6 | 5, 6 ^ 5)
```

<details><summary>Show answer</summary>

```text
4 7 3
```

110 & 101 = 100 (4), 110 | 101 = 111 (7) and 110 ^ 101 = 011 (3).

</details>

**Q2.** *Warm-up.* What does this print?

```python
print(~0, ~-3, 3 << 2)
```

<details><summary>Show answer</summary>

```text
-1 2 12
```

~0 = −1 and ~(−3) = 3 − 1 = 2. `3 << 2` = 3 · 4 = 12.

</details>

**Q3.** *Exam level.* What does this print?

```python
x = 0b1011
print(x, x >> 1, bin(x ^ 0b1111))
```

<details><summary>Show answer</summary>

```text
11 5 0b100
```

1. 1011 is 8 + 2 + 1 = 11.
2. Shifting right drops the last bit: 101, which is 5.
3. XOR with 1111 flips all four bits: 0100. `bin` drops the leading zero and shows `0b100`.

</details>

**Q4.** *Exam level.* What does this print?

```python
print(13 & 13 - 1, 1 << 2 + 1)
```

<details><summary>Show answer</summary>

```text
12 8
```

1. `-` binds tighter than `&`, so the first value is `13 & 12`: 1101 & 1100 = 1100, which is 12.
2. `+` binds tighter than `<<`, so the second value is `1 << 3` = 8.

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. For each subtopic, cover the output of the worked examples and write your own trace table before you check it.
1. Paste any snippet you got wrong into [Python Tutor](https://pythontutor.com/) and step through it line by line until the result makes sense.
1. Write out from memory: the falsy values, the list methods that return `None`, and the results of `-7 // 2`, `-7 % 3` and `~5`.
1. Write three small programs without help: a word-frequency counter using `get`, a prime check that stops at √n, and a recursive digit sum. Run them to check them.
1. Practise: take the [Python quiz](#/quiz/Python) under a timer.

</div>

### Additional resources

- [Python for Everybody (py4e.com)](https://www.py4e.com/) is a free textbook and set of exercises for the same material as this lesson (chapters 1–10).
- [Python Tutor](https://pythontutor.com/) steps through code and draws every variable and list, which makes aliasing and recursion easy to see.
- [The official Python tutorial](https://docs.python.org/3/tutorial/) is the reference for how these features behave, especially sections 3–5 (numbers, strings, lists, control flow and data structures).
