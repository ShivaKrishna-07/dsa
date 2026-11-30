---
title: "Largest Rectangle in a Histogram"
difficulty: "Hard"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/largest-rectangle-in-histogram/"
  youtube: "https://youtu.be/Bzat9vgD0fs"
  article: "https://takeuforward.org/data-structure-and-algorithm/largest-rectangle-in-histogram"
---

### Problem Statement

Given an array of integers `heights` representing the histogram's bar height where the width of each bar is `1`, return the area of the largest rectangle in the histogram.

**Example 1:**
```text
Input: heights = [2,1,5,6,2,3]
Output: 10
Explanation: The above is a histogram where width of each bar is 1.
The largest rectangle is shown in the red area, which has an area = 10 units (height = 5, width = 2).
```

**Example 2:**
```text
Input: heights = [2,4]
Output: 4
```

**Constraints:**
- `1 <= heights.length <= 10^5`
- `0 <= heights[i] <= 10^4`

---

### Intuition

For every bar, if we treat its height as the height of the rectangle, it can extend leftwards until it hits a bar strictly shorter than itself, and rightwards until it hits a bar strictly shorter than itself.

Using a **Monotonic Increasing Stack** storing indices:
- When the current bar `heights[i]` is smaller than the bar at the top of the stack, the bar at the top cannot extend any further to the right.
- We pop that bar `idx`. Its height is `h = heights[idx]`.
- Its right boundary is `i` (the current index), and its left boundary is the new top of the stack (the nearest smaller element to its left).
- The width is `st.empty() ? i : i - st.top() - 1`.
- The area with height `h` is `h * w`.
- By running the loop up to index `n` with virtual height `0`, we ensure all remaining bars in the stack are resolved at the end.

---

### Code

```cpp
class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = heights.size();
        stack<int> st;
        int maxArea = 0;

        for (int i = 0; i <= n; i++) {
            int curr = (i == n) ? 0 : heights[i];

            // Resolve bars taller than current height
            while (!st.empty() && curr < heights[st.top()]) {
                int h = heights[st.top()];
                st.pop();
                int w = st.empty() ? i : i - st.top() - 1;
                maxArea = max(maxArea, h * w);
            }

            st.push(i);
        }

        return maxArea;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each bar index is pushed onto and popped from the stack at most once.
- **Space Complexity:** `O(N)` for the monotonic stack storing at most `N` bar indices.
