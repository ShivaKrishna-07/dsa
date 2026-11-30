---
title: "Number of Greater Elements to the Right"
difficulty: "Medium"
time: "O(Q * N)"
space: "O(1)"
platforms:
  gfg: "https://practice.geeksforgeeks.org/problems/number-of-nges-to-the-right/1"
  youtube: "https://www.youtube.com/results?search_query=number+of+greater+elements+to+the+right+striver"
  article: "https://takeuforward.org/data-structure/count-of-greater-elements-to-the-right/"
---

### Problem Statement

Given an array of `N` integers and `Q` queries of indices, for each query determine the count of elements strictly greater than the element at the given index that lie to its right.

Return an array containing the answer for each query.

**Example 1:**
```text
Input: 
N = 8, arr = [3, 4, 2, 7, 5, 8, 10, 6]
queries = 2, indices = [0, 5]
Output: 
[6, 1]
Explanation: 
For index 0 (value 3), the greater elements to its right are 4, 7, 5, 8, 10, 6 (total 6).
For index 5 (value 8), the only greater element to its right is 10 (total 1).
```

**Example 2:**
```text
Input: 
N = 4, arr = [1, 2, 3, 4]
queries = 2, indices = [0, 3]
Output: 
[3, 0]
Explanation: 
For index 0 (value 1), greater elements are 2, 3, 4 (total 3).
For index 3 (value 4), there are no elements to its right (total 0).
```

**Constraints:**
- `1 <= N <= 10^4`
- `1 <= arr[i] <= 10^5`
- `1 <= queries <= 100`
- `0 <= indices[i] <= N - 1`

---

### Intuition

Unlike the standard "Next Greater Element" problem (which asks for the nearest greater element), here we must count **all** elements to the right that are strictly greater than `arr[idx]`.

For each query index `idx`:
- We iterate through all elements from index `idx + 1` up to `N - 1`.
- If `arr[j] > arr[idx]`, increment the count.
- Given `queries <= 100` and `N <= 10^4`, a direct rightwards scan runs in `O(Q * N)` operations, well within typical execution time limits.

---

### Code

```cpp
class Solution {
public:
    vector<int> count_NGEs(int n, vector<int>& arr, int queries, vector<int>& indices) {
        vector<int> ans;

        for (int idx : indices) {
            int cnt = 0;
            int val = arr[idx];

            // Count strictly greater elements to the right
            for (int j = idx + 1; j < n; j++) {
                if (arr[j] > val) {
                    cnt++;
                }
            }

            ans.push_back(cnt);
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(Q * N)` where `Q` is the number of queries and `N` is the length of `arr`.
- **Space Complexity:** `O(1)` auxiliary space beyond the returned result vector.
