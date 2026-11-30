---
title: "Sliding Window Maximum"
difficulty: "Hard"
time: "O(N)"
space: "O(K)"
platforms:
  leetcode: "https://leetcode.com/problems/sliding-window-maximum/"
  youtube: "https://www.youtube.com/watch?v=CZQGRp93K4k"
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

To find the maximum in each sliding window in linear time, we can maintain a **Monotonic Deque** (double-ended queue) storing indices.

1. **Window Expiry:** Elements with indices `<= i - k` fall out of the current window and are popped from the front.
2. **Monotonicity:** Any element in the deque that is less than or equal to `nums[i]` can never be the maximum in the current or future windows because `nums[i]` is both newer and greater. Hence, we pop them from the back.
3. **Current Maximum:** After inserting index `i`, the front of the deque always holds the index of the maximum element for the current window (for `i >= k - 1`).

---

### Code

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        int n = nums.size();
        deque<int> dq;
        vector<int> res;

        for (int i = 0; i < n; i++) {
            // Remove indices that are outside the current window
            if (!dq.empty() && dq.front() <= i - k) {
                dq.pop_front();
            }

            // Maintain decreasing order in deque
            while (!dq.empty() && nums[dq.back()] <= nums[i]) {
                dq.pop_back();
            }

            dq.push_back(i);

            // Record maximum once window reaches size k
            if (i >= k - 1) {
                res.push_back(nums[dq.front()]);
            }
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each element index is pushed and popped from the deque at most once.
- **Space Complexity:** `O(K)` auxiliary space for the deque storing at most `k` indices.
