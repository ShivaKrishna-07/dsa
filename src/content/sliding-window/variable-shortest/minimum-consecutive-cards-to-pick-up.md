---
title: "Minimum Consecutive Cards to Pick Up"
difficulty: "Medium"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/"
  youtube: "https://www.youtube.com/results?search_query=minimum+consecutive+cards+to+pick+up+leetcode+2260"
---

### Problem Statement

You are given an integer array `cards` where `cards[i]` represents the **value** of the `i-th` card. A pair of cards are **matching** if the cards have the **same** value.

Return the **minimum** number of **consecutive** cards you have to pick up to have a pair of **matching** cards among the picked cards. If it is impossible to have matching cards, return `-1`.

**Example 1:**
```text
Input: cards = [3,4,2,3,4,7]
Output: 4
Explanation: We can pick up the cards [3,4,2,3] which contain a matching pair of cards with value 3. Note that picking up the cards [4,2,3,4] is also optimal.
```

**Example 2:**
```text
Input: cards = [1,0,5,3]
Output: -1
Explanation: There is no way to pick up a set of consecutive cards that contain a pair of matching cards.
```

**Constraints:**
- `1 <= cards.length <= 10^5`
- `0 <= cards[i] <= 10^6`

---

### Intuition

We slide a window `[i..j]` using a frequency map `mp`:
- Expand `j` by incrementing `mp[cards[j]]++`.
- While `mp[cards[j]] > 1`, the window `[i..j]` contains a matching pair (`cards[j]`), so we update `mini = min(mini, j - i + 1)` and shrink from `i` (`mp[cards[i]]--`, `i++`) to find the shortest possible window ending at `j`.
- Advance `j++`. If no matching pair was ever found, return `-1`.

---

### Code

```cpp
class Solution {
public:
    int minimumCardPickup(vector<int>& cards) {
        int n = cards.size();
        unordered_map<int, int> mp;
        int i = 0;
        int j = 0;
        int mini = INT_MAX;

        while (j < n) {
            mp[cards[j]]++;

            while (i < n && mp[cards[j]] > 1) {
                mini = min(mini, j - i + 1);
                mp[cards[i]]--;
                i++;
            }

            j++;
        }

        return mini == INT_MAX ? -1 : mini;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the number of cards.
- **Space Complexity:** `O(N)` in the worst case to store the last seen index of each distinct card value.
