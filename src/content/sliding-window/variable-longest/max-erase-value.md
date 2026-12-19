---
title: "Maximum Erasure Value"
difficulty: "Medium"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/maximum-erasure-value/"
  youtube: "https://www.youtube.com/results?search_query=maximum+erasure+value+leetcode+1695"
---

### Problem Statement

You are given an array of positive integers `nums` and want to erase a subarray containing **unique elements**. The **score** you get by erasing the subarray is equal to the **sum** of its elements.

Return the **maximum score** you can get by erasing **exactly one** subarray.

**Example 1:**
```text
Input: nums = [4,2,4,5,6]
Output: 17
Explanation: The optimal subarray here is [2,4,5,6].
```

**Example 2:**
```text
Input: nums = [5,2,1,2,5,2,1,2,5]
Output: 8
Explanation: The optimal subarray here is [5,2,1] or [1,2,5].
```

**Constraints:**
- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^4`

---

### Intuition

Since all elements are positive, maximizing the sum of a unique-element subarray fits a standard variable-size sliding window:
1. Maintain a hash set `seen` of elements currently in `[l..r]` and their running `sum`.
2. Before adding `nums[r]`, while `nums[r]` is already in `seen`, remove `nums[l]` from `seen`, subtract `nums[l]` from `sum`, and increment `l`.
3. Insert `nums[r]`, add it to `sum`, and update `ans = max(ans, sum)`.

---

### Code

```cpp
class Solution {
public:
    int maximumUniqueSubarray(vector<int>& nums) {
        unordered_set<int> seen;
        int n = nums.size();
        int l = 0;
        int sum = 0;
        int ans = 0;

        for (int r = 0; r < n; r++) {
            while (seen.count(nums[r])) {
                seen.erase(nums[l]);
                sum -= nums[l];
                l++;
            }

            seen.insert(nums[r]);
            sum += nums[r];
            ans = max(ans, sum);
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each element is inserted into and erased from the set at most once.
- **Space Complexity:** `O(N)` for storing unique elements of the current window in `seen`.
