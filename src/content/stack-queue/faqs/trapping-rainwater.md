---
title: "Trapping Rainwater"
difficulty: "Hard"
time: "O(N)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/trapping-rain-water/"
  youtube: "https://youtu.be/1_5VuquLbXg"
  article: "https://takeuforward.org/data-structure-and-algorithm/trapping-rain-water"
---

### Problem Statement

Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.

**Example 1:**
```text
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
Explanation: The elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are trapped.
```

**Example 2:**
```text
Input: height = [4,2,0,3,2,5]
Output: 9
```

**Constraints:**
- `n == height.length`
- `1 <= n <= 2 * 10^4`
- `0 <= height[i] <= 10^5`

---

### Intuition

The amount of water that can be trapped above any bar `i` is determined by the formula:
`water[i] = max(0, min(maxLeft, maxRight) - height[i])`

Using a **Two-Pointer** approach, we can compute the answer in a single pass without extra arrays:
- Maintain pointers `left = 0` and `right = n - 1` along with running maximums `leftMax` and `rightMax`.
- If `height[left] <= height[right]`, the bottleneck for the left side is guaranteed to be `leftMax` (since `height[right]` ensures a right wall at least as tall as `height[left]`).
  - If `height[left] >= leftMax`, update `leftMax`.
  - Else, add `leftMax - height[left]` to `res`.
  - Advance `left++`.
- Otherwise, the bottleneck for the right side is guaranteed to be `rightMax`:
  - If `height[right] >= rightMax`, update `rightMax`.
  - Else, add `rightMax - height[right]` to `res`.
  - Advance `right--`.

---

### Code

```cpp
class Solution {
public:
    int trap(vector<int>& height) {
        int n = height.size();
        int left = 0;
        int right = n - 1;
        int leftMax = 0;
        int rightMax = 0;
        int res = 0;

        while (left <= right) {
            if (height[left] <= height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    res += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    res += rightMax - height[right];
                }
                right--;
            }
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the length of `height`. Each index is visited at most once.
- **Space Complexity:** `O(1)` as only pointer and running maximum variables are stored.
