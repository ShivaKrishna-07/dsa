---
title: "Subarrays with K Different Integers"
difficulty: "Hard"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/subarrays-with-k-different-integers/"
  youtube: "https://youtu.be/7wYGbV_LsX4"
  article: "https://takeuforward.org/data-structure/subarrays-with-k-different-integers/"
---

### Problem Statement

Given an integer array `nums` and an integer `k`, return the number of **good subarrays** of `nums`.

A **good array** is an array where the number of different integers in that array is **exactly** `k`.

- For example, `[1,2,3,1,2]` has `3` different integers: `1`, `2`, and `3`.

**Example 1:**
```text
Input: nums = [1,2,1,2,3], k = 2
Output: 7
Explanation: Subarrays formed with exactly 2 different integers: [1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2]
```

**Example 2:**
```text
Input: nums = [1,2,1,3,4], k = 3
Output: 3
Explanation: Subarrays formed with exactly 3 different integers: [1,2,1,3], [2,1,3], [1,3,4].
```

**Constraints:**
- `1 <= nums.length <= 2 * 10^4`
- `1 <= nums[i], k <= nums.length`

---

### Intuition

Directly counting subarrays with *exact* `k` distinct elements in one sliding window is tricky because shrinking `l` might drop valid subarrays when duplicates exist.

Instead, we use the inclusion-exclusion identity:
`exact(k) = atMost(k) - atMost(k - 1)`

For `atMost(k)`:
- Expand `r` and increment `freq[nums[r]]`.
- While the number of distinct elements exceeds `k`, decrement `freq[nums[l]]` (erasing when `0`) and increment `l`.
- Once valid, every subarray ending at `r` and starting anywhere in `[l..r]` has at most `k` distinct integers, so add `(r - l + 1)` to the count.

---

### Code

```cpp
class Solution {
private:
    int atMost(vector<int>& nums, int k) {
        if (k == 0) {
            return 0;
        }

        unordered_map<int, int> freq;
        int n = nums.size();
        int l = 0;
        int ans = 0;

        for (int r = 0; r < n; r++) {
            freq[nums[r]]++;

            while (freq.size() > k) {
                freq[nums[l]]--;
                if (freq[nums[l]] == 0) {
                    freq.erase(nums[l]);
                }
                l++;
            }

            // All subarrays ending at r with start in [l..r] are valid
            ans += r - l + 1;
        }

        return ans;
    }

public:
    int subarraysWithKDistinct(vector<int>& nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` since `atMost` makes two linear passes over `nums`.
- **Space Complexity:** `O(N)` in the worst case for the frequency map.
