---
title: "Minimum Window Subsequence"
difficulty: "Hard"
time: "O(N * M)"
space: "O(1)"
platforms:
  gfg: "https://practice.geeksforgeeks.org/problems/minimum-window-subsequence/1"
  youtube: "https://www.youtube.com/results?search_query=minimum+window+subsequence+striver"
  article: "https://takeuforward.org/data-structure/minimum-window-subsequence/"
---

### Problem Statement

Given strings `str1` and `str2`, find the minimum contiguous substring `W` of `str1` so that `str2` is a **subsequence** of `W`.

If there is no such window in `str1` that covers all characters in `str2`, return the empty string `""`. If there are multiple such minimum-length windows, return the one with the left-most starting index.

**Example 1:**
```text
Input: str1 = "geeksforgeeks", str2 = "eksrg"
Output: "eksforg"
Explanation: "eksforg" satisfies all required characters in order and has the minimum length 7.
```

**Example 2:**
```text
Input: str1 = "abcdebdde", str2 = "bde"
Output: "bcde"
Explanation: "bcde" and "bdde" both contain "bde" as a subsequence with length 4, and "bcde" appears first.
```

**Constraints:**
- `1 <= str1.length <= 10^4`
- `1 <= str2.length <= 100`

---

### Intuition

Unlike Minimum Window Substring, order matters here because `str2` must appear as a **subsequence** of the window.

We use a two-pointer forward-and-backward scan:
1. **Forward pass:** Advance `i` in `str1` and `j` in `str2` until all characters of `str2` are matched (`j == m`). The current `i` is the end of a valid window.
2. **Backward pass:** From `end = i`, match `str2` in reverse (`j = m - 1` down to `0`) by moving `i` backwards. This finds the **tightest possible start** for the window ending at `end`, minimizing its length.
3. Update `minLen` and `start` if `end - i + 1 < minLen`.
4. Resume the forward search from `i + 1` with `j = 0` so no shorter or earlier window starting after `i` is missed.

---

### Code

```cpp
class Solution {
public:
    string minWindow(string str1, string str2) {
        int n = str1.size();
        int m = str2.size();
        int i = 0;
        int j = 0;
        int minLen = INT_MAX;
        int start = -1;

        while (i < n) {
            if (str1[i] == str2[j]) {
                j++;
            }

            if (j == m) {
                int end = i;
                j = m - 1;

                // Walk backwards to find the tightest left boundary for this end
                while (j >= 0) {
                    if (str1[i] == str2[j]) {
                        j--;
                    }
                    i--;
                }
                i++;

                if (end - i + 1 < minLen) {
                    minLen = end - i + 1;
                    start = i;
                }

                // Restart search right after the found window's start
                j = 0;
            }

            i++;
        }

        return start == -1 ? "" : str1.substr(start, minLen);
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N * M)` in the worst case where `N = str1.length()` and `M = str2.length()`, though in practice it is much faster.
- **Space Complexity:** `O(1)` auxiliary space.
