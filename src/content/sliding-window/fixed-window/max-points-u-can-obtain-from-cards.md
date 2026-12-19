---
title: "Maximum Points You Can Obtain from Cards"
difficulty: "Medium"
time: "O(K)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/"
  youtube: "https://youtu.be/pBWCOCS636U"
  article: "https://takeuforward.org/data-structure/maximum-points-you-can-obtain-from-cards/"
---

### Problem Statement

There are several cards arranged in a row, and each card has an associated number of points. The points are given in the integer array `cardPoints`.

In one step, you can take one card from the beginning or from the end of the row. You have to take exactly `k` cards.

Your score is the sum of the points of the cards you have taken.

Given the integer array `cardPoints` and the integer `k`, return the maximum score you can obtain.

**Example 1:**
```text
Input: cardPoints = [1,2,3,4,5,6,1], k = 3
Output: 12
Explanation: After the first step, your score will always be 1. However, choosing the rightmost card first will maximize your total score. The optimal strategy is to take the three cards on the right, giving a final score of 1 + 6 + 5 = 12.
```

**Example 2:**
```text
Input: cardPoints = [2,2,2], k = 2
Output: 4
```

**Example 3:**
```text
Input: cardPoints = [9,7,7,9,7,7,9], k = 7
Output: 55
```

**Constraints:**
- `1 <= cardPoints.length <= 10^5`
- `1 <= cardPoints[i] <= 10^4`
- `1 <= k <= cardPoints.length`

---

### Intuition

Picking `k` cards from the left and right ends is equivalent to leaving a contiguous subarray of `n - k` cards in the middle, or directly sliding from picking `k` cards from the left to picking `0` from the left and `k` from the right:

1. Start by summing the first `k` cards on the left: `lSum`. Set `ans = lSum`.
2. In each step `i` from `k - 1` down to `0`, drop `cardPoints[i]` from `lSum` and add `cardPoints[rIdx]` to `rSum` (where `rIdx` starts at `n - 1` and moves left).
3. Update `ans = max(ans, lSum + rSum)`.

---

### Code

```cpp
class Solution {
public:
    int maxScore(vector<int>& cardPoints, int k) {
        int n = cardPoints.size();
        int lSum = 0;

        for (int i = 0; i < k; i++) {
            lSum += cardPoints[i];
        }

        int ans = lSum;
        int rSum = 0;
        int rIdx = n - 1;

        for (int i = k - 1; i >= 0; i--) {
            lSum -= cardPoints[i];
            rSum += cardPoints[rIdx];
            rIdx--;
            ans = max(ans, lSum + rSum);
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(K)` since we compute the initial left sum of `k` elements and slide `k` steps.
- **Space Complexity:** `O(1)` auxiliary space.
