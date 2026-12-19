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

Since all elements are positive, maximizing the sum of a unique-element subarray fits a standard variable-size sliding window `[i..j]`:
1. Maintain a frequency map `mp` of elements in `[i..j]` and their running `sum`.
2. Expand `j` by incrementing `mp[nums[j]]++` and adding `nums[j]` to `sum`.
3. While `mp[nums[j]] > 1`, shrink from `i` by decrementing `mp[nums[i]]`, subtracting `nums[i]` from `sum`, and advancing `i++`.
4. Update `maxi = max(maxi, sum)` and advance `j++`.

---

### Code

```cpp
class Solution {
public:
    int maximumUniqueSubarray(vector<int>& nums) {
        unordered_map<int, int> mp;
        int n = nums.size();
        int i = 0;
        int j = 0;
        int sum = 0;
        int maxi = 0;

        while (j < n) {
            mp[nums[j]]++;
            sum += nums[j];

            while (i < n && mp[nums[j]] > 1) {
                mp[nums[i]]--;
                sum -= nums[i];
                i++;
            }

            maxi = max(maxi, sum);
            j++;
        }

        return maxi;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each element is inserted into and erased from the set at most once.
- **Space Complexity:** `O(N)` for storing unique elements of the current window in `seen`.
