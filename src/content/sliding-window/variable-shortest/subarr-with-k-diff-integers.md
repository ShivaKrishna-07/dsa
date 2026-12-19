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

Directly counting subarrays with *exact* `k` distinct elements in one sliding window is tricky because shrinking `i` might drop valid subarrays when duplicates exist.

Instead, we use the inclusion-exclusion identity:
`exact(k) = atMost(k) - atMost(k - 1)`

For `find(nums, k)` (subarrays with at most `k` distinct elements):
- Expand `j` and increment `mp[nums[j]]++`.
- While `i < n && mp.size() > k`, decrement `mp[nums[i]]` (erasing when `0`) and increment `i++`.
- If `mp.size() <= k`, every subarray ending at `j` and starting anywhere in `[i..j]` is valid, so add `j - i + 1` to `ans`.
- Advance `j++`.

---

### Code

```cpp
class Solution {
private:
    int find(vector<int>& nums, int k) {
        if (k == 0) {
            return 0;
        }

        int n = nums.size();
        int ans = 0;
        unordered_map<int, int> mp;
        int i = 0;
        int j = 0;

        while (j < n) {
            mp[nums[j]]++;

            while (i < n && mp.size() > k) {
                mp[nums[i]]--;
                if (mp[nums[i]] == 0) {
                    mp.erase(nums[i]);
                }
                i++;
            }

            // All subarrays ending at j with start in [i..j] are valid
            if (mp.size() <= k) {
                ans += j - i + 1;
            }
            j++;
        }

        return ans;
    }

public:
    int subarraysWithKDistinct(vector<int>& nums, int k) {
        return find(nums, k) - find(nums, k - 1);
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` since `atMost` makes two linear passes over `nums`.
- **Space Complexity:** `O(N)` in the worst case for the frequency map.
