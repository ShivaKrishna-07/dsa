---
title: "Sliding Window Maximum"
difficulty: "Hard"
time: "O(N)"
space: "O(K)"
platforms:
  leetcode: "https://leetcode.com/problems/sliding-window-maximum/"
  youtube: "https://youtu.be/NwBvene4Imo"
  article: "https://takeuforward.org/data-structure/sliding-window-maximum/"
---

### Problem Statement

You are given an array of integers `nums`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. You can only see the `k` numbers in the window. Each time the sliding window moves right by one position.

Return the max sliding window.

**Example 1:**
```text
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
Explanation: 
Window position                Max
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
```

**Example 2:**
```text
Input: nums = [1], k = 1
Output: [1]
```

**Constraints:**
- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `1 <= k <= nums.length`

---

### Intuition

To get the maximum in every window of size `k` in `O(N)` time, we maintain a **Monotonic Decreasing Deque** of indices:
1. Remove any front index `<= r - k` because it has fallen out of the current window.
2. Pop all indices from the back whose values are `<= nums[r]` since they can never be the maximum while `nums[r]` is in the window.
3. Push `r` to the back.
4. Once `r >= k - 1`, `nums[dq.front()]` is the maximum for the current window.

---

### Code

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        int n = nums.size();
        deque<int> dq;
        vector<int> res;

        for (int r = 0; r < n; r++) {
            if (!dq.empty() && dq.front() <= r - k) {
                dq.pop_front();
            }

            // Discard smaller elements from back as they are dominated by nums[r]
            while (!dq.empty() && nums[dq.back()] <= nums[r]) {
                dq.pop_back();
            }

            dq.push_back(r);

            if (r >= k - 1) {
                res.push_back(nums[dq.front()]);
            }
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each index enters and leaves the deque at most once.
- **Space Complexity:** `O(K)` auxiliary space for the deque.
