---
title: "Maximum Rectangles"
difficulty: "Hard"
time: "O(R * C)"
space: "O(C)"
platforms:
  leetcode: "https://leetcode.com/problems/maximal-rectangle/"
  youtube: "https://youtu.be/tOylVCugy9k"
  article: "https://takeuforward.org/data-structure/maximum-size-rectangle-sub-matrix-with-all-1s/"
---

### Problem Statement

Given a `rows x cols` binary `matrix` filled with `0`'s and `1`'s, find the largest rectangle containing only `1`'s and return its area.

**Example 1:**
```text
Input: matrix = [
  ["1","0","1","0","0"],
  ["1","0","1","1","1"],
  ["1","1","1","1","1"],
  ["1","0","0","1","0"]
]
Output: 6
Explanation: The maximal rectangle is shown in the middle with 6 ones (height 2, width 3 or height 3, width 2).
```

**Example 2:**
```text
Input: matrix = [["0"]]
Output: 0
```

**Example 3:**
```text
Input: matrix = [["1"]]
Output: 1
```

**Constraints:**
- `rows == matrix.length`
- `cols == matrix[i].length`
- `1 <= row, cols <= 200`
- `matrix[i][j]` is `'0'` or `'1'`.

---

### Intuition

We can reduce this 2D problem to the 1D **Largest Rectangle in a Histogram** problem row by row:
- Maintain an array `heights` of size `cols`.
- For each row `r`:
  - If `matrix[r][c] == '1'`, increment `heights[c] += 1` (accumulating consecutive vertical 1s).
  - If `matrix[r][c] == '0'`, reset `heights[c] = 0` (the histogram bar is broken).
- Run the monotonic stack histogram algorithm on `heights` to find the largest rectangle that has its base on row `r`.
- The maximum area across all rows is the global maximum rectangle area.

---

### Code

```cpp
class Solution {
private:
    int maxHistogram(vector<int>& heights) {
        int n = heights.size();
        stack<int> st;
        int maxArea = 0;

        for (int i = 0; i <= n; i++) {
            int curr = (i == n) ? 0 : heights[i];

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

public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        if (matrix.empty() || matrix[0].empty()) {
            return 0;
        }

        int rows = matrix.size();
        int cols = matrix[0].size();
        vector<int> heights(cols, 0);
        int maxArea = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (matrix[r][c] == '1') {
                    heights[c]++;
                } else {
                    heights[c] = 0;
                }
            }

            maxArea = max(maxArea, maxHistogram(heights));
        }

        return maxArea;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(R * C)` where `R` is the number of rows and `C` is the number of columns. For each of the `R` rows, we update `heights` and run the linear `O(C)` histogram algorithm.
- **Space Complexity:** `O(C)` for the 1D `heights` array and the monotonic stack.
