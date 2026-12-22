### Introduction

The data structures and algorithms questions test two things: what an operation **costs** (Big-O), and what an algorithm **produces** (the array after one pass, the order a traversal visits nodes, what a short piece of code prints). Learn the two cheat-sheet tables for the first kind. For the second kind, practise tracing by hand, writing the state down after every step. The worked examples below show you how.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- Big-O: counting loop iterations and reading the complexity cheat sheet.
- Stacks and queues: LIFO and FIFO traces, and checking balanced brackets.
- Linked lists in Python: traversal, inserting and deleting nodes.
- Hash tables: average O(1), collisions and the O(n) worst case.
- Sorting: bubble, insertion and merge sort traces, stability, and quicksort's worst case.
- Binary search: tracing low, mid and high.
- Trees: BST insertion, the four traversal orders and binary heaps.
- Graphs: BFS and DFS visit orders.
- Recursion, recurrences and dynamic programming.

### Complexity and Big-O

#### In 30 seconds

Big-O describes how the running time grows as the input size n grows. Count how many times the innermost line runs, keep the fastest-growing term, and drop the constants: 3n² + 5n + 7 is O(n²). The common orders, from fastest to slowest, are O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Big-O notation in 5 minutes](https://www.youtube.com/watch?v=__vX2sjlpXU) · Michael Sambol
- [Big O notation](https://www.youtube.com/watch?v=v4cd1O4zkGw) · HackerRank

</div>

#### Rules and formulas

| Structure | Access | Search | Insert | Delete |
| --- | --- | --- | --- | --- |
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked list | O(n) | O(n) | O(1) at the head | O(1) given the node |
| Stack / queue | – | O(n) | O(1) push / enqueue | O(1) pop / dequeue |
| Hash table | – | O(1) avg, O(n) worst | O(1) avg | O(1) avg |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) |
| Unbalanced BST | O(n) worst | O(n) worst | O(n) worst | O(n) worst |
| Binary heap | O(1) for the min/max | O(n) | O(log n) | O(log n) |

| Loop pattern | Iterations | Big-O |
| --- | --- | --- |
| `for i in range(n)` | n | O(n) |
| Two nested loops, each over `range(n)` | n² | O(n²) |
| `for i in range(n): for j in range(i, n)` | n + (n − 1) + … + 1 = n(n + 1)/2 | O(n²) |
| `i = 1; while i < n: i *= 2` | ⌈log₂ n⌉ | O(log n) |
| Two loops one **after** the other | n + n | O(n) |

#### Worked example

```python
n = 4
count = 0
for i in range(n):
    for j in range(i, n):
        count += 1
print(count)

i, steps = 1, 0
while i < 16:
    i *= 2
    steps += 1
print(steps)
```

| i | j values | Inner runs | count after |
| --- | --- | --- | --- |
| 0 | 0, 1, 2, 3 | 4 | 4 |
| 1 | 1, 2, 3 | 3 | 7 |
| 2 | 2, 3 | 2 | 9 |
| 3 | 3 | 1 | 10 |

So 4 + 3 + 2 + 1 = 10 = 4 · 5 / 2. In the second loop, i takes the values 1 → 2 → 4 → 8 → 16, which is 4 doublings, so steps = 4 = log₂ 16.

Printed output:

```
10
4
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Drop the constants and the lower-order terms: O(2n + 100) = O(n), and O(n² + n log n) = O(n²).
- Loops that come one after the other **add**. Loops nested inside each other **multiply**.
- A loop that halves or doubles its variable is O(log n). The base of the logarithm does not matter in Big-O.
- "Insert into a linked list is O(1)" only holds when you already have the node. Finding the position first costs O(n).

</div>

#### Quick self-check

1. What is the Big-O of 5n³ + 2n² + 1000?

<details><summary>Show answer</summary>

O(n³). Keep the fastest-growing term and drop the constant 5.

</details>

2. How many times does the body of `for i in range(n): for j in range(n):` run when n = 5?

<details><summary>Show answer</summary>

5 × 5 = 25 times, which is O(n²).

</details>

3. What is the complexity of `while n > 1: n = n // 2`?

<details><summary>Show answer</summary>

O(log n). n halves on every iteration, so it takes about log₂ n steps to reach 1.

</details>

### Stacks and queues

#### In 30 seconds

A **stack** is LIFO (last in, first out): push and pop happen at the same end, like a pile of plates. A **queue** is FIFO (first in, first out): you enqueue at the back and dequeue from the front, like a line at a till. All four operations are O(1). Stacks are used for function calls, undo and bracket matching. Queues are used for BFS and scheduling.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Stacks and queues](https://www.youtube.com/watch?v=wjI1WNcIntg) · HackerRank

</div>

#### Rules and formulas

| | Stack | Queue |
| --- | --- | --- |
| Order | LIFO | FIFO |
| Add | `push(x)`: `s.append(x)` | `enqueue(x)`: `q.append(x)` |
| Remove | `pop()`: `s.pop()` | `dequeue()`: `q.popleft()` (`collections.deque`) |
| Cost | O(1) | O(1) |
| Used by | DFS, recursion, undo, brackets | BFS, printer jobs, scheduling |

- `list.pop(0)` works as a dequeue but costs O(n). Use `deque.popleft()` instead.
- **Balanced brackets:** scan left to right. Push each opening bracket. On a closing bracket, the stack must be non-empty and its top must be the matching opener, which you then pop. The string is balanced only if the stack is empty at the end.
- **Peak stack depth:** the largest number of items on the stack at any moment. For brackets it equals the deepest nesting. Keep a running count, +1 on an opener and −1 on a closer, and note its maximum.

#### Worked example

Check `{[()]}` and then `([)]`.

| Char | Action | Stack (top on the right) |
| --- | --- | --- |
| `{` | push | `{` |
| `[` | push | `{ [` |
| `(` | push | `{ [ (` |
| `)` | top is `(`, so pop | `{ [` |
| `]` | top is `[`, so pop | `{` |
| `}` | top is `{`, so pop | empty |

The stack is empty at the end, so the string is **balanced**.

| Char | Action | Stack |
| --- | --- | --- |
| `(` | push | `(` |
| `[` | push | `( [` |
| `)` | top is `[`, not `(` | **mismatch** |

So `([)]` is **not balanced**, even though it has the same number of each bracket.

**Peak depth of `(()(()))`.** The running count after each character is 1, 2, 1, 2, 3, 2, 1, 0. The maximum is **3**, and the count ends at 0, so the string is also balanced. (In `{[()]}` above, the peak is 3 as well.)

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- When an exam trace mixes pushes and pops, write the stack out after every operation. Don't try to do it in your head.
- Counting brackets is not enough. `([)]` has matching counts but is unbalanced. Order matters.
- A queue can be built from two stacks, and a stack from two queues. Both are classic MCQ facts.
- Recursion uses an implicit stack (the call stack), so a recursive DFS is a stack-based DFS.
- Peak depth is not the total number of pushes. `()()()` has 3 pushes but a peak depth of 1.

</div>

#### Quick self-check

1. Push a, b, c, then pop twice, then push d. What is on top of the stack?

<details><summary>Show answer</summary>

d. After the two pops (c, then b) only a is left. Pushing d puts it on top, so the stack is a, d.

</details>

2. Enqueue 5, 6, 7, then dequeue once, then enqueue 8. What does the queue hold, from front to back?

<details><summary>Show answer</summary>

6, 7, 8. The dequeue removes 5 from the front, and 8 joins at the back.

</details>

3. Is `(()` balanced?

<details><summary>Show answer</summary>

No. After the scan, one `(` is still on the stack, and the stack must be empty at the end.

</details>

4. While checking `([]{()})`, what is the largest size the stack reaches?

<details><summary>Show answer</summary>

3. The running count is 1, 2, 1, 2, 3, 2, 1, 0. The peak comes at `(` inside `{ }`, when the stack holds `( { (`.

</details>

### Linked lists in Python

#### In 30 seconds

A singly linked list is a chain of nodes. Each node holds a value and a reference `next` to the following node, and the last node's `next` is `None`. You only keep a reference to the `head`. Inserting at the head is O(1). Reaching the k-th node, or searching for a value, means walking from the head, which takes **n** steps in the worst case.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Linked lists](https://www.youtube.com/watch?v=njTh_OwMljA) · HackerRank

</div>

#### Rules and formulas

| Operation | How | Cost |
| --- | --- | --- |
| Traverse | `node = head; while node: ...; node = node.next` | O(n) |
| Insert at head | `head = Node(x, head)` | O(1) |
| Insert after node `p` | `p.next = Node(x, p.next)` | O(1) given `p` |
| Delete the head | `head = head.next` | O(1) |
| Delete by value | find `prev` with `prev.next.val == x`, then `prev.next = prev.next.next` | O(n) |
| Search | walk until found or `None` | O(n), n comparisons worst |

When inserting after `p`, the order matters: the new node must point at `p.next` **before** `p.next` is changed. `Node(x, p.next)` handles this in one step.

#### Worked example

Predict every printed line before reading the trace.

```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def show(head):
    out = []
    node = head
    while node:
        out.append(str(node.val))
        node = node.next
    print(" -> ".join(out))

def delete(head, target):
    if head is not None and head.val == target:
        return head.next                 # deleting the head
    prev = head
    while prev is not None and prev.next is not None and prev.next.val != target:
        prev = prev.next
    if prev is not None and prev.next is not None:
        prev.next = prev.next.next       # unlink the node
    return head

head = Node(1, Node(2, Node(3)))
show(head)
head = Node(0, head)              # insert at head
show(head)
two = head.next.next              # the node holding 2
two.next = Node(9, two.next)      # insert 9 after 2
show(head)
head = delete(head, 2)
show(head)
head = delete(head, 0)
show(head)
```

| Step | What happens | List afterwards |
| --- | --- | --- |
| 1 | Build three nodes | 1 → 2 → 3 |
| 2 | New node 0 points at the old head, and becomes the head | 0 → 1 → 2 → 3 |
| 3 | `head.next.next` is node 2. The new node 9 points at 3, and then 2 points at 9 | 0 → 1 → 2 → 9 → 3 |
| 4 | `delete(head, 2)`: `prev` walks 0 → 1, where `prev.next.val == 2`. Set 1.next = 9 | 0 → 1 → 9 → 3 |
| 5 | `delete(head, 0)`: the head matches, so return `head.next` | 1 → 9 → 3 |

Printed output:

```
1 -> 2 -> 3
0 -> 1 -> 2 -> 3
0 -> 1 -> 2 -> 9 -> 3
0 -> 1 -> 9 -> 3
1 -> 9 -> 3
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- Writing `p.next = Node(x)` and then `Node(x).next = old` loses the rest of the list. Always link the new node first.
- The `head = ...` reassignment matters. `delete(head, 0)` without `head =` would leave `head` pointing at the deleted node.
- `while node:` visits every node. `while node.next:` stops at the **last** node, which is the pattern for appending at the tail.
- Searching takes **n** comparisons in the worst case (the value is last or missing). Binary search does not help, because there is no O(1) random access.
- Deleting a node takes O(1) **only if** you already hold the previous node, or in a doubly linked list.

</div>

#### Quick self-check

1. Starting with `head = None`, run `for v in [1, 2, 3]: head = Node(v, head)`. What does `show(head)` print?

<details><summary>Show answer</summary>

`3 -> 2 -> 1`. Each insert goes at the head, so the last value inserted comes first.

</details>

2. With the list 1 → 9 → 3, what does `head.next = head.next.next` do?

<details><summary>Show answer</summary>

It deletes 9. The list becomes 1 → 3.

</details>

3. How many comparisons does searching a 50-node linked list take in the worst case?

<details><summary>Show answer</summary>

50. The value might be in the last node, or missing, so every node gets checked.

</details>

### Hash tables

#### In 30 seconds

A hash table stores keys in an array of buckets. A hash function maps each key to a bucket index, so insert, lookup and delete take **O(1) on average**. A **collision** happens when two keys land in the same bucket. Collisions are handled by **chaining** (each bucket holds a list) or by **open addressing** (probe for the next free slot). If every key collides, a lookup scans all n keys: **O(n) worst case**. Python's `dict` and `set` are hash tables.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Hash tables](https://www.youtube.com/watch?v=shs0KM3wKv8) · HackerRank

</div>

#### Rules and formulas

| Item | Value |
| --- | --- |
| Lookup / insert / delete | O(1) average, O(n) worst |
| Load factor α | n / m (keys ÷ buckets). Average chain length is α |
| Chaining | the bucket holds a list of keys that collided |
| Linear probing | if slot h is full, try h + 1, h + 2, … (wrapping round) |
| Resize | when α gets too large, double m and rehash: O(n) once, but O(1) amortised |
| Ordered operations | min, max and sorted order are **not** efficient. Use a BST or heap for those |

#### Worked example

Use the hash function h(k) = k mod 7 and insert 10, 17, 24, 5.

| Key | k mod 7 | Chaining: bucket contents | Linear probing: slot used |
| --- | --- | --- | --- |
| 10 | 3 | [3]: 10 | 3 |
| 17 | 3 | [3]: 10, 17 | 3 is taken, so 4 |
| 24 | 3 | [3]: 10, 17, 24 | 3 and 4 are taken, so 5 |
| 5 | 5 | [5]: 5 | 5 is taken, so 6 |

With chaining, looking up 24 compares against 10, then 17, then 24: 3 comparisons. That is the start of the O(n) worst case, where every key shares one bucket.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- "O(1)" for a hash table always means **average**. If the question asks for the worst case, the answer is O(n).
- A hash table does not keep keys in sorted order. "Find the minimum key" is O(n).
- Keys must be hashable (immutable) in Python: a tuple can be a dict key, but a list cannot.
- A good hash function spreads the keys out uniformly. A constant hash function turns the table into a linked list.

</div>

#### Quick self-check

1. With h(k) = k mod 5 and chaining, which of the keys 3, 8, 13, 4 share a bucket?

<details><summary>Show answer</summary>

3, 8 and 13 all go to bucket 3. Key 4 goes to bucket 4.

</details>

2. What is the worst-case lookup cost in a hash table with n keys?

<details><summary>Show answer</summary>

O(n), when every key collides into the same bucket.

</details>

3. A table has 20 keys in 10 buckets, with chaining. What is the load factor?

<details><summary>Show answer</summary>

α = 20 / 10 = 2, so the average chain length is 2.

</details>

### Sorting

#### In 30 seconds

**Bubble sort** compares neighbours and swaps them, so after pass k the k largest values are in their final places at the end. **Insertion sort** grows a sorted prefix: pass i inserts element i into the prefix. **Merge sort** splits the array in half, sorts each half recursively and merges them, which is always O(n log n) and needs O(n) extra space. **Quicksort** partitions around a pivot: O(n log n) on average, but O(n²) when the pivots are always the smallest or largest value. A sort is **stable** if equal keys keep their original relative order.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Bubble sort in 2 minutes](https://www.youtube.com/watch?v=xli_FI7CuzA) · Michael Sambol
- [Insertion sort in 2 minutes](https://www.youtube.com/watch?v=JU767SDMDvA) · Michael Sambol
- [Merge sort in 3 minutes](https://www.youtube.com/watch?v=4VqmGXwpLqc) · Michael Sambol

</div>

#### Rules and formulas

| Algorithm | Best | Average | Worst | Stable |
| --- | --- | --- | --- | --- |
| Bubble / insertion | O(n) | O(n²) | O(n²) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | No |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | Yes |
| Quicksort | O(n log n) | O(n log n) | O(n²) | No |
| Heap sort | O(n log n) | O(n log n) | O(n log n) | No |

- The O(n) best case for bubble sort needs the early-exit check ("stop if a pass makes no swaps"). Insertion sort is O(n) on already sorted input.
- Quicksort's worst case: a sorted (or reverse-sorted) array with the first or last element as pivot. Each partition removes only one element, giving n + (n − 1) + … = O(n²).
- Comparison sorts cannot beat O(n log n) in the worst case. Counting sort and radix sort avoid comparisons.

#### Worked example

**Bubble sort** on [5, 2, 4, 1, 3]. Each row is the array after a full pass. **Bold** values are in their final place.

| Pass | Swaps in this pass | Array after the pass |
| --- | --- | --- |
| 1 | 5↔2, 5↔4, 5↔1, 5↔3 | [2, 4, 1, 3, **5**] |
| 2 | 4↔1, 4↔3 | [2, 1, 3, **4**, **5**] |
| 3 | 2↔1 | [1, 2, **3**, **4**, **5**] |
| 4 | none, so stop early | [1, 2, 3, 4, 5] |

**Insertion sort** on [5, 2, 4, 1, 3]. Pass i inserts the element at index i into the sorted prefix to its left.

| Pass | Insert | Array after the pass (sorted prefix in bold) |
| --- | --- | --- |
| 1 | 2 | [**2, 5**, 4, 1, 3] |
| 2 | 4 | [**2, 4, 5**, 1, 3] |
| 3 | 1 | [**1, 2, 4, 5**, 3] |
| 4 | 3 | [**1, 2, 3, 4, 5**] |

Notice the difference: after 1 pass, bubble sort has the **maximum at the end**, while insertion sort has the **first two elements sorted**.

**Merge sort** on [38, 27, 43, 3, 9, 82, 10], splitting at `mid = len // 2`:

```
split:            [38, 27, 43, 3, 9, 82, 10]
                 /                          \
          [38, 27, 43]                 [3, 9, 82, 10]
          /         \                  /           \
       [38]      [27, 43]          [3, 9]        [82, 10]
                 /     \           /    \        /     \
               [27]   [43]       [3]    [9]    [82]   [10]

merge:   [27] + [43]            -> [27, 43]
         [38] + [27, 43]        -> [27, 38, 43]
         [3]  + [9]             -> [3, 9]
         [82] + [10]            -> [10, 82]
         [3, 9] + [10, 82]      -> [3, 9, 10, 82]
         [27, 38, 43] + [3, 9, 10, 82] -> [3, 9, 10, 27, 38, 43, 82]
```

There are about log₂ n levels of splitting, and each level does O(n) merging work, so the total is O(n log n).

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- "Array after one pass of bubble sort": the largest value bubbles to the end, and everything else moves left by at most one place. Scan the options for the one that ends in the maximum.
- "After k passes of insertion sort": the first k + 1 elements are sorted **among themselves**, and the rest are untouched. These are not necessarily the k + 1 smallest values.
- After k passes of selection sort, the first k positions hold the k smallest values.
- Merge sort is O(n log n) even on sorted input, and is **not** in-place: it needs O(n) extra memory.
- Quicksort's worst case is O(n²). Its average case and its practical speed are why it's used anyway.

</div>

#### Quick self-check

1. Show [4, 3, 2, 1] after one pass of bubble sort.

<details><summary>Show answer</summary>

[3, 2, 1, 4]. The swaps are 4↔3, then 4↔2, then 4↔1.

</details>

2. Show [3, 1, 2, 5, 4] after two passes of insertion sort.

<details><summary>Show answer</summary>

Pass 1 inserts 1, giving [1, 3, 2, 5, 4]. Pass 2 inserts 2, giving [1, 2, 3, 5, 4].

</details>

3. Is merge sort stable, and what is its best-case time?

<details><summary>Show answer</summary>

It is stable, because the merge takes from the left half when keys are equal. Its best case is still O(n log n).

</details>

### Binary search

#### In 30 seconds

Binary search finds a value in a **sorted** array by comparing it with the middle element and throwing away half of the range each time. It needs at most about ⌊log₂ n⌋ + 1 comparisons, so it is O(log n). On unsorted data it gives wrong answers.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Binary search in 4 minutes](https://www.youtube.com/watch?v=fDKIpRe8GW4) · Michael Sambol

</div>

#### Rules and formulas

| Item | Rule |
| --- | --- |
| Requirement | sorted input, with O(1) random access (an array, not a linked list) |
| mid | `(low + high) // 2` |
| `a[mid] < target` | `low = mid + 1` |
| `a[mid] > target` | `high = mid - 1` |
| Stop | found, or `low > high` (not present) |
| Comparisons | ≈ log₂ n: 1,000 → 10, 1,000,000 → 20, 10⁹ → 30 |

#### Worked example

Search for 23 in `a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (indexes 0–9).

| Step | low | high | mid | a[mid] | Decision |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 9 | 4 | 16 | 16 < 23, so low = 5 |
| 2 | 5 | 9 | 7 | 56 | 56 > 23, so high = 6 |
| 3 | 5 | 6 | 5 | 23 | found at index 5 |

That took 3 comparisons. Searching for 40, which is missing, continues: low = 6, high = 6, mid = 6, a[6] = 38 < 40, so low = 7. Now low > high, so the search stops after 4 comparisons and reports "not found".

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- If the question does not say the array is sorted, binary search is not valid.
- Use powers of two: 2¹⁰ ≈ 1,000 and 2²⁰ ≈ 1,000,000. Doubling n adds only **one** comparison.
- Binary search on a linked list is still O(n), because finding the middle means walking to it.
- Off-by-one errors: with `while low <= high`, you must update `low = mid + 1` and `high = mid - 1`, or the loop can run forever.

</div>

#### Quick self-check

1. Searching `a` above for 91, what is the sequence of mid indexes?

<details><summary>Show answer</summary>

4 (16), then 7 (56), then 8 (72), then 9 (91). That is 4 comparisons.

</details>

2. About how many comparisons does binary search need on 1,000,000 sorted items?

<details><summary>Show answer</summary>

About 20, since 2²⁰ ≈ 1,048,576.

</details>

3. Can you binary search [9, 2, 7, 4]?

<details><summary>Show answer</summary>

No. It isn't sorted, so throwing away half the range could discard the target. Sort it first (O(n log n)) or use linear search.

</details>

### Trees and traversals

#### In 30 seconds

In a **binary search tree** (BST), every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. Insert by walking down from the root, going left or right, until you find an empty spot. The four traversals are **preorder** (node, left, right), **inorder** (left, node, right), **postorder** (left, right, node) and **level order** (top to bottom, row by row, using a queue). Inorder on a BST gives the keys in sorted order. A **binary heap** is a complete tree in which every parent is ≤ its children (in a min-heap). It is stored in an array.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Trees](https://www.youtube.com/watch?v=oSWTXtMglKE) · HackerRank
- [Binary tree traversals: preorder, inorder, postorder and level order](https://www.youtube.com/watch?v=OXy4pLq_XZs) · Logic Lambda

</div>

#### Rules and formulas

| Traversal | Order | Memory trick |
| --- | --- | --- |
| Preorder | Node, Left, Right | root comes **first** |
| Inorder | Left, Node, Right | BST gives **sorted** order |
| Postorder | Left, Right, Node | root comes **last** |
| Level order | row by row, left to right | BFS with a queue |

| Fact | Value |
| --- | --- |
| BST search / insert | O(h): O(log n) if balanced, O(n) if it degenerates into a chain (for example, after inserting sorted keys) |
| Maximum nodes in a binary tree of height h | 2^(h+1) − 1 |
| Heap stored in an array (0-based) | children of i are 2i + 1 and 2i + 2. The parent is (i − 1) // 2 |
| Heap push / pop | O(log n) (sift up / sift down). Peeking at the min is O(1). Building a heap is O(n) |

#### Worked example

Insert 50, 30, 70, 20, 40, 80 into an empty BST:

| Insert | Path | Placed as |
| --- | --- | --- |
| 50 | – | root |
| 30 | 30 < 50, go left | left child of 50 |
| 70 | 70 > 50, go right | right child of 50 |
| 20 | < 50, then < 30 | left child of 30 |
| 40 | < 50, then > 30 | right child of 30 |
| 80 | > 50, then > 70 | right child of 70 |

```
        50
       /  \
     30    70
    /  \     \
  20    40    80
```

| Traversal | Result |
| --- | --- |
| Preorder | 50, 30, 20, 40, 70, 80 |
| Inorder | 20, 30, 40, 50, 70, 80 |
| Postorder | 20, 40, 30, 80, 70, 50 |
| Level order | 50, 30, 70, 20, 40, 80 |

**Min-heap pushes** of 5, 3, 8, 1, shown as the array after each push:

| Push | Sift-up swaps | Heap array |
| --- | --- | --- |
| 5 | – | [5] |
| 3 | 3 < 5, swap | [3, 5] |
| 8 | 8 > 3, no swap | [3, 5, 8] |
| 1 | 1 < 5, swap, then 1 < 3, swap | [1, 3, 8, 5] |

Popping the minimum returns 1 and leaves [3, 5, 8].

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The first element of a preorder is the root. The last element of a postorder is the root. Use this to eliminate options quickly.
- Inorder is sorted **only for a BST**. For a general binary tree it is just left, node, right.
- Inserting sorted keys into a plain BST builds a chain of height n − 1, so searches become O(n).
- A heap is **not** sorted. Only the root is guaranteed to be the min (or max). Searching a heap is O(n).

</div>

#### Quick self-check

1. Insert 8, 3, 10, 1, 6 into an empty BST. What is the preorder?

<details><summary>Show answer</summary>

8, 3, 1, 6, 10. The root is 8, with 3 (children 1 and 6) on the left and 10 on the right.

</details>

2. What is the postorder of the same tree?

<details><summary>Show answer</summary>

1, 6, 3, 10, 8. The root, 8, comes last.

</details>

3. In a 0-based heap array, what are the indexes of the children of index 2?

<details><summary>Show answer</summary>

2·2 + 1 = 5 and 2·2 + 2 = 6.

</details>

### Graphs: BFS and DFS

#### In 30 seconds

**Breadth-first search (BFS)** uses a **queue** and visits nodes in rings: first the start node, then all nodes 1 edge away, then 2 edges away, and so on. That is why BFS finds **shortest paths in unweighted graphs**. **Depth-first search (DFS)** uses a **stack**, or recursion, and goes as deep as possible before backtracking. Both run in O(V + E) with adjacency lists. When the question says "visit neighbours in ascending order", follow that rule exactly.


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [Graph search, DFS and BFS](https://www.youtube.com/watch?v=zaBhtODEL0w) · HackerRank
- [Dijkstra's algorithm](https://www.youtube.com/watch?v=GazC3A4OQTE) · Computerphile
- [Bellman–Ford in 5 minutes](https://www.youtube.com/watch?v=obWXjtg0L64) · Michael Sambol

</div>

#### Rules and formulas

| | BFS | DFS |
| --- | --- | --- |
| Structure | queue (FIFO) | stack (LIFO) or recursion |
| Marks visited | when **enqueued** | when **popped** (or on the recursive call) |
| Good for | shortest path (unweighted), levels | cycles, topological sort, connected components |
| Time | O(V + E) | O(V + E) |

- Iterative DFS that matches the recursive order: pop a node; if it has already been visited, skip it; otherwise visit it and push its unvisited neighbours in **descending** order, so the smallest is popped next.
- Weighted shortest paths need Dijkstra (no negative weights), not BFS.
- **Dijkstra** repeatedly takes the unvisited node with the smallest known distance and **finalises** it. That is safe only if no edge is negative: a later path can never come back cheaper. With a negative edge it can, so the finalised distance may be wrong. Use **Bellman–Ford** (O(VE)) instead. If there is a negative **cycle**, no shortest path exists.

#### Worked example

This is an undirected graph with neighbours listed in ascending order. Start at A.

```
A: B, C
B: A, D, E
C: A, F
D: B
E: B, F
F: C, E
```

**BFS** (queue, front on the left):

| Step | Dequeue | Newly enqueued | Queue after |
| --- | --- | --- | --- |
| 0 | – | A | [A] |
| 1 | A | B, C | [B, C] |
| 2 | B | D, E | [C, D, E] |
| 3 | C | F | [D, E, F] |
| 4 | D | – | [E, F] |
| 5 | E | – (F already queued) | [F] |
| 6 | F | – | [] |

BFS order: **A, B, C, D, E, F**. The distances from A are B, C = 1; D, E, F = 2.

**DFS** (stack, top on the right):

| Step | Pop | Visit? | Push (descending) | Stack after |
| --- | --- | --- | --- | --- |
| 0 | – | – | A | [A] |
| 1 | A | visit A | C, B | [C, B] |
| 2 | B | visit B | E, D | [C, E, D] |
| 3 | D | visit D | – | [C, E] |
| 4 | E | visit E | F | [C, F] |
| 5 | F | visit F | C | [C, C] |
| 6 | C | visit C | – | [C] |
| 7 | C | already visited, skip | – | [] |

DFS order: **A, B, D, E, F, C**. A recursive DFS gives the same order: A → B → D, back to B → E → F → C.

**Why Dijkstra fails with a negative edge.** This is a directed graph: A → B costs 2, A → C costs 5 and C → B costs −4. Start at A.

| Step | Take (smallest distance) | Finalised | Distances after |
| --- | --- | --- | --- |
| 1 | A (0) | A | B = 2, C = 5 |
| 2 | B (2) | A, B | B = 2, C = 5 |
| 3 | C (5) | A, B, C | C → B would give 5 − 4 = 1, but B is already final |

Dijkstra reports **B = 2**. The true shortest path is A → C → B, which costs 5 − 4 = **1**.

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- BFS gives the fewest **edges**, not the least total **weight**.
- In DFS, the order you push neighbours decides the visit order. To visit the smallest first, push them in descending order.
- Don't visit a node twice. Keep a visited set, especially in graphs with cycles (A–B–E–F–C–A above is a cycle).
- Check the options for the start node first. Every BFS or DFS order must begin with it.
- Dijkstra needs non-negative weights. A negative edge can make it finalise a node too early, so it may return a wrong distance. That is different from never finishing.

</div>

#### Quick self-check

1. In the graph above, what is the BFS order starting from F?

<details><summary>Show answer</summary>

F, C, E, A, B, D. The queue goes [F] → [C, E] → [E, A] → [A, B] → [B] → [D].

</details>

2. What is the DFS order starting from F (neighbours in ascending order)?

<details><summary>Show answer</summary>

F, C, A, B, D, E. The search goes F → C → A → B → D, backtracks to B, then visits E.

</details>

3. How many edges are on the shortest path from D to F?

<details><summary>Show answer</summary>

3: D–B–E–F. BFS from D reaches B at distance 1, A and E at distance 2, and C and F at distance 3.

</details>

### Recursion, recurrences and dynamic programming

#### In 30 seconds

A recursive function needs a **base case** and a step that moves towards it. Its running time is a **recurrence** such as T(n) = 2T(n/2) + n. Solve divide-and-conquer recurrences with the Master theorem. **Dynamic programming** (DP) speeds up recursion when the subproblems overlap: store each answer the first time you compute it (memoisation, top-down) or fill a table (bottom-up). Naive Fibonacci is O(2ⁿ). Memoised Fibonacci is O(n).


<div class="lesson-note lesson-note--tip" markdown="1">

**▶ Watch**

- [What is dynamic programming and how to use it](https://www.youtube.com/watch?v=vYquumk4nWw) · CS Dojo

</div>

#### Rules and formulas

**Master theorem** for T(n) = a·T(n/b) + f(n). Compare f(n) with n^(log_b a):

| Case | Condition | Result | Example |
| --- | --- | --- | --- |
| 1 | f(n) grows slower than n^(log_b a) | O(n^(log_b a)) | T(n) = 4T(n/2) + n → O(n²) |
| 2 | f(n) = Θ(n^(log_b a)) | O(n^(log_b a) · log n) | T(n) = 2T(n/2) + n → O(n log n) |
| 3 | f(n) grows faster than n^(log_b a) | O(f(n)) | T(n) = 2T(n/2) + n² → O(n²) |

| Recurrence | Solution | Typical algorithm |
| --- | --- | --- |
| T(n) = T(n/2) + 1 | O(log n) | binary search |
| T(n) = 2T(n/2) + 1 | O(n) | tree traversal |
| T(n) = 2T(n/2) + n | O(n log n) | merge sort |
| T(n) = T(n − 1) + 1 | O(n) | linear recursion |
| T(n) = T(n − 1) + n | O(n²) | quicksort worst case, selection sort |
| T(n) = 2T(n − 1) + 1 | O(2ⁿ) | Towers of Hanoi |

#### Worked example

```python
calls = 0
def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(5), calls)

memo = {}
def fib_memo(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib_memo(5), sorted(memo.items()))
```

| n | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| fib(n) | 0 | 1 | 1 | 2 | 3 | 5 |
| Naive calls made by fib(n) | 1 | 1 | 3 | 5 | 9 | 15 |

The naive call count obeys C(n) = C(n − 1) + C(n − 2) + 1, which grows exponentially. With the memo, each of fib(2) … fib(5) is computed once and every repeat is a dictionary lookup, so the work is O(n).

Printed output:

```
5 15
5 [(2, 1), (3, 2), (4, 3), (5, 5)]
```

#### Exam traps and shortcuts

<div class="lesson-note lesson-note--warning" markdown="1">

- The Master theorem only applies to the form aT(n/b) + f(n). For T(n − 1) recurrences, unroll them: T(n − 1) + n sums to n(n + 1)/2, which is O(n²).
- DP needs **overlapping subproblems** and **optimal substructure**. Merge sort's subproblems don't overlap, so it is divide and conquer, not DP.
- Memoised Fibonacci uses O(n) time and O(n) space. The bottom-up version with two variables uses O(1) space.
- A missing base case causes `RecursionError` in Python. The default limit is about 1,000 frames.

</div>

#### Quick self-check

1. Solve T(n) = 4T(n/2) + n².

<details><summary>Show answer</summary>

n^(log₂ 4) = n², which equals f(n), so this is case 2: O(n² log n).

</details>

2. How many calls does the naive `fib(6)` make, counting the first call?

<details><summary>Show answer</summary>

25. C(6) = C(5) + C(4) + 1 = 15 + 9 + 1.

</details>

3. Solve T(n) = T(n/2) + n.

<details><summary>Show answer</summary>

Here n^(log₂ 1) = n⁰ = 1, and f(n) = n grows faster, so this is case 3: O(n). (Also, n + n/2 + n/4 + … ≤ 2n.)

</details>

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Rewrite the complexity cheat sheet and the sorting table from memory, then check them against the [Big-O cheat sheet](https://www.bigocheatsheet.com/).
1. Trace bubble sort and insertion sort by hand on [6, 1, 5, 3, 2], writing the array after every pass. Then check your answers in Python.
1. Type out the linked-list example, predict each line, and run it. Then add a function that inserts at the tail.
1. Draw the BST for the keys 15, 10, 20, 8, 12, 25 and write all four traversals. Check them on [VisuAlgo](https://visualgo.net/en/bst).
1. Make up a 6-node graph, and write the BFS and DFS orders from one node with the queue or stack after every step. Check on [VisuAlgo](https://visualgo.net/en/dfsbfs).
1. Practise: take the [DSA quiz](#/quiz/DSA) under a timer.

</div>

### Additional resources

- [Big-O cheat sheet](https://www.bigocheatsheet.com/): every complexity in this lesson on one page.
- [VisuAlgo](https://visualgo.net/): step-by-step animations of the sorts, BSTs, heaps, hash tables, BFS and DFS.
- [GeeksforGeeks data structures](https://www.geeksforgeeks.org/data-structures/) and [GeeksforGeeks quizzes](https://www.geeksforgeeks.org/quizzes/): explanations plus timed MCQ practice.
