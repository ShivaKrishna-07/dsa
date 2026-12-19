---
title: "First Negative Integer in Every Window of Size K"
difficulty: "Medium"
time: "O(N)"
space: "O(K)"
platforms:
  gfg: "https://practice.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1"
  youtube: "https://www.youtube.com/results?search_query=first+negative+integer+in+every+window+of+size+k"
  article: "https://takeuforward.org/data-structure/first-negative-number-in-every-window-of-size-k/"
---

### Problem Statement

Given an array `arr` of integers and a positive integer `k`, find the first negative integer for each and every window (contiguous subarray) of size `k`.

If a window does not contain a negative integer, then return `0` for that window.

**Example 1:**
```text
Input: arr = [-8, 2, 3, -6, 10], k = 2
Output: [-8, 0, -6, -6]
Explanation:
Window [-8, 2] -> first negative is -8
Window [2, 3]  -> no negative, so 0
Window [3, -6] -> first negative is -6
Window [-6, 10] -> first negative is -6
```

**Example 2:**
```text
Input: arr = [12, -1, -7, 8, -15, 30, 16, 28], k = 3
Output: [-1, -1, -7, -15, -15, 0]
```

**Constraints:**
- `1 <= arr.size() <= 10^6`
- `-10^5 <= arr[i] <= 10^5`
- `1 <= k <= arr.size()`

---

### Intuition

As the fixed-size window `[l..r]` slides forward, we only care about the negative numbers currently inside it in left-to-right order.

We can store the **indices** of negative numbers in a `deque`:
1. When `arr[r] < 0`, push `r` to the back of the deque.
2. Once the window reaches size `k` (`r - l + 1 == k`):
   - If the deque is empty, there are no negative numbers in the window, so record `0`.
   - Otherwise, the front of the deque is the first negative number's index; record `arr[dq.front()]`.
   - Before sliding `l` forward, if `dq.front() == l`, pop it from the front since it is leaving the window.

---

### Code

```cpp
class Solution {
public:
    vector<int> firstNegInt(vector<int>& arr, int k) {
        int n = arr.size();
        deque<int> dq;
        vector<int> res;
        int i = 0;
        int j = 0;

        while (j < n) {
            if (arr[j] < 0) {
                dq.push_back(j);
            }

            if (j - i + 1 == k) {
                if (dq.empty()) {
                    res.push_back(0);
                } else {
                    res.push_back(arr[dq.front()]);
                    if (dq.front() == i) {
                        dq.pop_front();
                    }
                }
                i++;
            }

            j++;
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each index is pushed and popped from the deque at most once.
- **Space Complexity:** `O(K)` auxiliary space for the deque storing at most `k` negative indices.
