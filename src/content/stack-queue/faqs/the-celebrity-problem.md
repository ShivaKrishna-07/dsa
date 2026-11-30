---
title: "The Celebrity Problem"
difficulty: "Medium"
time: "O(N)"
space: "O(1)"
platforms:
  gfg: "https://practice.geeksforgeeks.org/problems/the-celebrity-problem/1"
  youtube: "https://www.youtube.com/results?search_query=the+celebrity+problem+striver"
  article: "https://takeuforward.org/data-structure/celebrity-problem/"
---

### Problem Statement

A celebrity is a person who is known to all but does not know anyone at a party. A party of `n` people is represented by an `n x n` square matrix `mat` where:
- `mat[i][j] = 1` means person `i` knows person `j`.
- `mat[i][j] = 0` means person `i` does not know person `j`.

Find if there is any celebrity in the party. If a celebrity exists, return their `0`-based index; otherwise, return `-1`.

Note: `mat[i][i] = 0` since a person knowing themselves is not considered.

**Example 1:**
```text
Input: mat = [[0,1,0],[0,0,0],[0,1,0]]
Output: 1
Explanation: 
Person 0 knows person 1.
Person 2 knows person 1.
Person 1 knows neither 0 nor 2.
Thus, person 1 is the celebrity.
```

**Example 2:**
```text
Input: mat = [[0,1],[1,0]]
Output: -1
Explanation: Both people know each other, so no celebrity exists.
```

**Constraints:**
- `1 <= n <= 3000`
- `mat[i][j]` is either `0` or `1`
- `mat[i][i] = 0`

---

### Intuition

A celebrity has two strict conditions:
1. They know nobody (their row in `mat` has all `0`s).
2. Everyone knows them (their column in `mat` has all `1`s except the diagonal).

Instead of an `O(N^2)` check for each person, we can eliminate non-celebrities using two pointers (`top = 0`, `down = n - 1`):
- If `mat[top][down] == 1`: `top` knows `down`, so `top` cannot be a celebrity. Increment `top`.
- If `mat[top][down] == 0`: `top` does not know `down`, so `down` cannot be a celebrity. Decrement `down`.

After `N - 1` comparisons, exactly one candidate remains. We then perform a single linear verification pass to confirm if this candidate satisfies both conditions.

---

### Code

```cpp
class Solution {
public:
    int celebrity(vector<vector<int>>& mat) {
        int n = mat.size();
        int top = 0;
        int down = n - 1;

        // Eliminate candidates until only one remains
        while (top < down) {
            if (mat[top][down] == 1) {
                top++;
            } else {
                down--;
            }
        }

        int cand = top;

        // Verify the candidate knows nobody and is known by everyone
        for (int i = 0; i < n; i++) {
            if (i == cand) {
                continue;
            }
            if (mat[cand][i] == 1 || mat[i][cand] == 0) {
                return -1;
            }
        }

        return cand;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because we eliminate one candidate in each of the `N - 1` steps and perform a single verification pass of `2N` checks.
- **Space Complexity:** `O(1)` as only pointers and index variables are maintained.
