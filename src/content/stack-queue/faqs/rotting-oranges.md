---
title: "Rotting Oranges"
difficulty: "Medium"
time: "O(M * N)"
space: "O(M * N)"
platforms:
  leetcode: "https://leetcode.com/problems/rotting-oranges/"
  youtube: "https://www.youtube.com/watch?v=yf3oUhkvqA0"
  article: "https://takeuforward.org/data-structure/rotten-oranges-min-time-to-rot-all-oranges-bfs/"
---

### Problem Statement

You are given an `m x n` grid where each cell can have one of three values:
- `0` representing an empty cell,
- `1` representing a fresh orange, or
- `2` representing a rotten orange.

Every minute, any fresh orange that is **4-directionally adjacent** to a rotten orange becomes rotten.

Return the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return `-1`.

**Example 1:**
```text
Input: grid = [[2,1,1],[1,1,0],[0,1,1]]
Output: 4
Explanation:
Minute 0: Rotten oranges at [0,0].
Minute 1: Oranges at [0,1] and [1,0] rot.
Minute 2: Oranges at [0,2] and [1,1] rot.
Minute 3: Orange at [2,1] rots.
Minute 4: Orange at [2,2] rots.
Total 4 minutes.
```

**Example 2:**
```text
Input: grid = [[2,1,1],[0,1,1],[1,0,1]]
Output: -1
Explanation: The orange in the bottom left corner (row 2, column 0) is never rotten, because rotting only happens 4-directionally.
```

**Example 3:**
```text
Input: grid = [[0,2]]
Output: 0
Explanation: Since there are already no fresh oranges at minute 0, the answer is just 0.
```

**Constraints:**
- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 10`
- `grid[i][j]` is `0`, `1`, or `2`.

---

### Intuition

Rotting spreads simultaneously outwards in 4 directions from all initially rotten oranges. Because each step takes exactly 1 unit of time, this is an unweighted shortest-path problem naturally modeled with **Multi-Source Breadth-First Search (BFS)** using a queue.

1. **Initial Push:** Identify all initially rotten oranges (`grid[r][c] == 2`) and push them into the queue. Simultaneously count all fresh oranges (`grid[r][c] == 1`).
2. **Layer-by-Layer Traversal:** Process the queue level by level (where each level represents 1 minute). For each popped cell, check its 4 cardinal neighbors. If a neighbor is fresh, convert it to rotten, decrement the fresh count, and enqueue its coordinates.
3. **Termination:** When the queue is exhausted, return the elapsed minutes if `fresh == 0`, otherwise return `-1`.

---

### Code

```cpp
class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int m = grid.size();
        int n = grid[0].size();
        queue<pair<int, int>> q;
        int fresh = 0;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 2) {
                    q.push({i, j});
                } else if (grid[i][j] == 1) {
                    fresh++;
                }
            }
        }

        if (fresh == 0) {
            return 0;
        }

        int mins = 0;
        int dirs[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

        // Multi-source BFS layer by layer
        while (!q.empty()) {
            int sz = q.size();
            bool rotted = false;

            for (int k = 0; k < sz; k++) {
                int r = q.front().first;
                int c = q.front().second;
                q.pop();

                for (auto& d : dirs) {
                    int nr = r + d[0];
                    int nc = c + d[1];

                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        q.push({nr, nc});
                        fresh--;
                        rotted = true;
                    }
                }
            }

            if (rotted) {
                mins++;
            }
        }

        return fresh == 0 ? mins : -1;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(M * N)` because every cell is visited and pushed/popped from the queue at most once.
- **Space Complexity:** `O(M * N)` in the worst case to store cell coordinates inside the BFS queue.
