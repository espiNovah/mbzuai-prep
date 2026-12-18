### Introduction

The data structures and algorithms questions mostly test complexity and behaviour: what each operation costs, which structure fits a job, and what a sort or traversal produces. Memorising the table below covers most of them.

### Lesson overview

This section contains a general overview of topics that you will learn in this lesson.

- The cost of operations on the core data structures.
- Sorting and searching.
- Trees, graphs and traversals.
- Recurrences and dynamic programming.

### Complexity cheat sheet

| Structure | Access | Search | Insert | Delete |
| --- | --- | --- | --- | --- |
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked list | O(n) | O(n) | O(1) at the head | O(1) given the node |
| Stack / queue | – | O(n) | O(1) push / enqueue | O(1) pop / dequeue |
| Hash table | – | O(1) avg, O(n) worst | O(1) avg | O(1) avg |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) |
| Unbalanced BST | O(n) worst | O(n) worst | O(n) worst | O(n) worst |
| Binary heap | O(1) for the min/max | O(n) | O(log n) | O(log n) |

### Sorting and searching

| Algorithm | Best | Average | Worst | Stable |
| --- | --- | --- | --- | --- |
| Bubble / insertion | O(n) | O(n²) | O(n²) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | No |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | Yes |
| Quicksort | O(n log n) | O(n log n) | O(n²) | No |
| Heap sort | O(n log n) | O(n log n) | O(n log n) | No |

- Binary search needs **sorted** input and takes O(log n) time: about 10 steps for 1,000 items, and 20 for 1,000,000.
- Linear search in an array or linked list takes n comparisons in the worst case.

### Trees and graphs

- **Stack = LIFO**, **queue = FIFO**.
- BFS uses a queue and finds shortest paths in unweighted graphs. DFS uses a stack, or recursion.
- In a BST, **inorder** traversal (left, node, right) visits the keys in sorted order. Preorder is node, left, right. Postorder is left, right, node.
- A binary tree of height h has at most 2^(h+1) − 1 nodes.

### Recurrences and dynamic programming

- T(n) = 2T(n/2) + n → O(n log n) (merge sort).
- T(n) = T(n/2) + 1 → O(log n) (binary search).
- T(n) = T(n − 1) + n → O(n²).
- T(n) = 2T(n − 1) + 1 → O(2ⁿ).
- Naive recursive Fibonacci takes O(2ⁿ). Memoisation or a bottom-up loop brings it to O(n).

### Assignment

<div class="lesson-content__panel" markdown="1">

1. Memorise the [Big-O cheat sheet](https://www.bigocheatsheet.com/), then rewrite both tables above from memory.
1. Step through the sorts, a BST, a heap, BFS and DFS on [VisuAlgo](https://visualgo.net/).
1. Practise: take the [DSA quiz](#/quiz/DSA) under a timer.

</div>

### Knowledge check

- [Which sorts are O(n log n) in the worst case?](#sorting-and-searching)
- [Which traversal of a BST gives sorted output?](#trees-and-graphs)
- [What does T(n) = 2T(n/2) + n solve to?](#recurrences-and-dynamic-programming)

### Additional resources

- [GeeksforGeeks data structure quizzes](https://www.geeksforgeeks.org/quizzes/) for timed MCQ practice.
