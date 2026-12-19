---
title: "Minimum Window Substring"
difficulty: "Hard"
time: "O(N + M)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/minimum-window-substring/"
  youtube: "https://youtu.be/WJaij9ffI1Y"
  article: "https://takeuforward.org/data-structure/minimum-window-substring/"
---

### Problem Statement

Given two strings `s` and `t` of lengths `m` and `n` respectively, return the **minimum window substring** of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `""`.

The testcases will be generated such that the answer is **unique**.

**Example 1:**
```text
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
Explanation: The minimum window substring "BANC" includes 'A', 'B', and 'C' from string t.
```

**Example 2:**
```text
Input: s = "a", t = "a"
Output: "a"
Explanation: The entire string s is the minimum window.
```

**Example 3:**
```text
Input: s = "a", t = "aa"
Output: ""
Explanation: Both 'a's from t must be included in the window.
Since the largest window of s only has one 'a', return empty string.
```

**Constraints:**
- `m == s.length`
- `n == t.length`
- `1 <= m, n <= 10^5`
- `s` and `t` consist of uppercase and lowercase English letters.

---

### Intuition

We track how many characters from `t` are still needed using a frequency array `need[128]` and a counter `rem = t.size()`.

1. Expand `r`: if `need[s[r]] > 0`, decrement `rem` (we satisfied one required character). Always decrement `need[s[r]]`.
2. While `rem == 0`, the current window `[l..r]` contains all characters of `t`:
   - Update `minLen` and `startIdx` if `r - l + 1 < minLen`.
   - Shrink from `l`: increment `need[s[l]]`. If `need[s[l]] > 0`, a required character just left the window, so increment `rem`.
   - Advance `l++`.

---

### Code

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        int n = s.size();
        int m = t.size();
        if (n < m) {
            return "";
        }

        int need[128] = {0};
        for (char c : t) {
            need[c]++;
        }

        int l = 0;
        int rem = m;
        int minLen = INT_MAX;
        int start = 0;

        for (int r = 0; r < n; r++) {
            // Only characters still required by t reduce the remaining count
            if (need[s[r]] > 0) {
                rem--;
            }
            need[s[r]]--;

            while (rem == 0) {
                if (r - l + 1 < minLen) {
                    minLen = r - l + 1;
                    start = l;
                }

                need[s[l]]++;
                // Positive need after restoring means a mandatory character was evicted
                if (need[s[l]] > 0) {
                    rem++;
                }
                l++;
            }
        }

        return minLen == INT_MAX ? "" : s.substr(start, minLen);
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N + M)` where `N = s.length()` and `M = t.length()`. Both pointers `l` and `r` traverse `s` at most once.
- **Space Complexity:** `O(1)` using a fixed-size 128-character ASCII array.
