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

Picking `k` cards from the left and right ends is equivalent to leaving a contiguous subarray of `n - k` cards in the middle. To maximize the score of the `k` picked cards, we minimize the sum of the middle window of size `winSize = n - k`:

1. Compute `total` sum of `cardPoints`. If `winSize == 0`, return `total`.
2. Slide a fixed window `[i..j]` of size `winSize` across `cardPoints` to find the minimum window sum `mini`.
3. Return `total - mini`.

---

### Code

```cpp
class Solution {
public:
    int maxScore(vector<int>& cardPoints, int k) {
        int n = cardPoints.size();
        int total = 0;
        for (int x : cardPoints) {
            total += x;
        }

        int winSize = n - k;
        if (winSize == 0) {
            return total;
        }

        int i = 0;
        int j = 0;
        int sum = 0;
        int mini = INT_MAX;

        while (j < n) {
            sum += cardPoints[j];

            if (j - i + 1 == winSize) {
                mini = min(mini, sum);
                sum -= cardPoints[i];
                i++;
            }

            j++;
        }

        return total - mini;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(K)` since we compute the initial left sum of `k` elements and slide `k` steps.
- **Space Complexity:** `O(1)` auxiliary space.
