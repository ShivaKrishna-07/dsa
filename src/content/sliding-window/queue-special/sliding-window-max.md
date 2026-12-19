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

To get the maximum in every window of size `k` in `O(N)` time, we maintain a **Monotonic Decreasing Deque** of indices using window `[i..j]`:
1. Pop all indices from the back whose values are `<= nums[j]` since they can never be the maximum while `nums[j]` is in the window, then push `j`.
2. Once `j - i + 1 == k`:
   - `nums[dq.front()]` is the maximum for the current window.
   - If `dq.front() == i`, pop it from the front as `i` leaves the window, then increment `i++`.
3. Advance `j++`.

---

### Code

```cpp
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        int n = nums.size();
        deque<int> dq;
        vector<int> res;
        int i = 0;
        int j = 0;

        while (j < n) {
            // Discard smaller elements from back as they are dominated by nums[j]
            while (!dq.empty() && nums[dq.back()] <= nums[j]) {
                dq.pop_back();
            }

            dq.push_back(j);

            if (j - i + 1 == k) {
                res.push_back(nums[dq.front()]);
                if (dq.front() == i) {
                    dq.pop_front();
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

- **Time Complexity:** `O(N)` because each index enters and leaves the deque at most once.
- **Space Complexity:** `O(K)` auxiliary space for the deque.
