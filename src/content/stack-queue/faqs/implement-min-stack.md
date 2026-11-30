---
title: "Implement Min Stack"
difficulty: "Medium"
time: "O(1)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/min-stack/"
  youtube: "https://youtu.be/NdDIaH91P0g"
  article: "https://takeuforward.org/data-structure/implement-min-stack-2/"
---

### Problem Statement

Design a stack that supports `push`, `pop`, `top`, and retrieving the minimum element in constant time.

Implement the `MinStack` class:
- `MinStack()` initializes the stack object.
- `void push(int val)` pushes the element `val` onto the stack.
- `void pop()` removes the element on the top of the stack.
- `int top()` gets the top element of the stack.
- `int getMin()` retrieves the minimum element in the stack.

You must implement a solution with `O(1)` time complexity for each function.

**Example 1:**
```text
Input:
["MinStack","push","push","push","getMin","pop","top","getMin"]
[[],[-2],[0],[-3],[],[],[],[]]

Output:
[null,null,null,null,-3,null,0,-2]

Explanation:
MinStack minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
minStack.getMin(); // return -3
minStack.pop();
minStack.top();    // return 0
minStack.getMin(); // return -2
```

**Constraints:**
- `-2^31 <= val <= 2^31 - 1`
- Methods `pop`, `top` and `getMin` operations will always be called on non-empty stacks.
- At most `3 * 10^4` calls will be made to `push`, `pop`, `top`, and `getMin`.

---

### Intuition

To retrieve the minimum element in `O(1)` without maintaining an auxiliary second stack, we can encode previous minimum values directly into the stack when a new minimum arrives:
- When a value `val` strictly less than the current `minVal` is pushed, we push the modified value `2 * val - minVal` onto the stack and update `minVal = val`. Notice that `2 * val - minVal < val`, which flags this entry as an encoded minimum.
- When popping, if the top element is smaller than `minVal`, it means the current minimum is being removed. We decode the previous minimum using `prevMin = 2 * minVal - top`.
- When checking `top()`, if the stored value is less than `minVal`, the actual value pushed was `minVal`.

---

### Code

```cpp
class MinStack {
private:
    stack<long long> st;
    long long minVal;

public:
    MinStack() {
    }

    void push(int val) {
        long long x = val;
        if (st.empty()) {
            minVal = x;
            st.push(x);
            return;
        }

        if (x < minVal) {
            // Encode previous minimum into the stack
            st.push(2 * x - minVal);
            minVal = x;
        } else {
            st.push(x);
        }
    }

    void pop() {
        if (st.empty()) {
            return;
        }

        long long topVal = st.top();
        st.pop();

        // Restore previous minimum if current minimum was popped
        if (topVal < minVal) {
            minVal = 2 * minVal - topVal;
        }
    }

    int top() {
        long long topVal = st.top();
        return topVal < minVal ? minVal : topVal;
    }

    int getMin() {
        return minVal;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(1)` for all operations (`push`, `pop`, `top`, `getMin`).
- **Space Complexity:** `O(1)` auxiliary space beyond the standard stack storage.
