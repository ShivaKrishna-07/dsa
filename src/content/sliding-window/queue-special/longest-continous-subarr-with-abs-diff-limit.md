---
title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit"
difficulty: "Medium"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/"
  youtube: "https://www.youtube.com/results?search_query=longest+continuous+subarray+with+absolute+diff+less+than+or+equal+to+limit"
---

### Problem Statement

Given an array of integers `nums` and an integer `limit`, return the size of the longest **non-empty** subarray such that the absolute difference between any two elements of this subarray is less than or equal to `limit`.

**Example 1:**
```text
Input: nums = [8,2,4,7], limit = 4
Output: 2
Explanation: All subarrays are: 
[8] with maximum absolute diff |8-8| = 0 <= 4.
[8,2] with maximum absolute diff |8-2| = 6 > 4. 
[2,4] with maximum absolute diff |2-4| = 2 <= 4.
[2,4,7] with maximum absolute diff |2-7| = 5 > 4.
[4,7] with maximum absolute diff |4-7| = 3 <= 4.
[7] with maximum absolute diff |7-7| = 0 <= 4. 
Therefore, the size of the longest subarray is 2.
```

**Example 2:**
```text
Input: nums = [10,1,2,4,7,2], limit = 5
Output: 4
Explanation: The subarray [2,4,7,2] is the longest since the maximum absolute diff is |2-7| = 5 <= 5.
```

**Example 3:**
```text
Input: nums = [4,2,2,2,4,4,2,2], limit = 0
Output: 3
```

**Constraints:**
- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
- `0 <= limit <= 10^9`

---

### Intuition

The maximum absolute difference between any two elements in a subarray is simply `max(window) - min(window)`.

To check `max(window) - min(window) <= limit` in `O(1)` per step, we maintain two monotonic deques storing indices for window `[i..j]`:
- `maxDq` (decreasing): `maxDq.front()` holds the maximum element's index in `[i..j]`.
- `minDq` (increasing): `minDq.front()` holds the minimum element's index in `[i..j]`.

Whenever `nums[maxDq.front()] - nums[minDq.front()] > limit`, we advance `i` and pop any front index from `maxDq` or `minDq` that equals `i` before incrementing `i`.

---

### Code

```cpp
class Solution {
public:
    int longestSubarray(vector<int>& nums, int limit) {
        int n = nums.size();
        deque<int> maxDq;
        deque<int> minDq;
        int i = 0;
        int j = 0;
        int maxi = 0;

        while (j < n) {
            while (!maxDq.empty() && nums[maxDq.back()] <= nums[j]) {
                maxDq.pop_back();
            }
            while (!minDq.empty() && nums[minDq.back()] >= nums[j]) {
                minDq.pop_back();
            }

            maxDq.push_back(j);
            minDq.push_back(j);

            // Shrink from left until max - min inside window is within limit
            while (i < n && nums[maxDq.front()] - nums[minDq.front()] > limit) {
                if (maxDq.front() == i) {
                    maxDq.pop_front();
                }
                if (minDq.front() == i) {
                    minDq.pop_front();
                }
                i++;
            }

            maxi = max(maxi, j - i + 1);
            j++;
        }

        return maxi;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each index is pushed and popped from each deque at most once.
- **Space Complexity:** `O(N)` in the worst case for the two monotonic deques.
