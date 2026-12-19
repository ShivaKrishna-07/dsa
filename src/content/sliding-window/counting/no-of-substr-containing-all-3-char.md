---
title: "Number of Substrings Containing All Three Characters"
difficulty: "Medium"
time: "O(N)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/"
  youtube: "https://youtu.be/ts13fL4i9r8"
  article: "https://takeuforward.org/data-structure/number-of-substrings-containing-all-three-characters/"
---

### Problem Statement

Given a string `s` consisting only of characters `a`, `b` and `c`.

Return the number of substrings containing **at least** one occurrence of all these characters `a`, `b` and `c`.

**Example 1:**
```text
Input: s = "abcabc"
Output: 10
Explanation: The substrings containing at least one occurrence of the characters a, b and c are "abc", "abca", "abcab", "abcabc", "bca", "bcab", "bcabc", "cab", "cabc" and "abc" (again).
```

**Example 2:**
```text
Input: s = "aaacb"
Output: 3
Explanation: The substrings containing at least one occurrence of the characters a, b and c are "aaacb", "aacb" and "acb".
```

**Example 3:**
```text
Input: s = "abc"
Output: 1
```

**Constraints:**
- `3 <= s.length <= 5 * 10^4`
- `s` only consists of `a`, `b` or `c` characters.

---

### Intuition

For every index `i` (treated as the right endpoint of a substring), we want to know how many valid substrings end at `i`.

Track the last seen index of `'a'`, `'b'`, and `'c'` in `last[3]` (initialized to `-1`):
- At index `i`, update `last[s[i] - 'a'] = i`.
- Let `minIdx = min({last[0], last[1], last[2]})`.
- If `minIdx != -1`, then the shortest valid window ending at `i` starts at `minIdx`, and every starting index `0, 1, ..., minIdx` also forms a valid substring ending at `i`.
- Therefore, `minIdx + 1` valid substrings end at `i`.

---

### Code

```cpp
class Solution {
public:
    int numberOfSubstrings(string s) {
        int last[3] = {-1, -1, -1};
        int n = s.size();
        int ans = 0;

        for (int i = 0; i < n; i++) {
            last[s[i] - 'a'] = i;
            int minIdx = min({last[0], last[1], last[2]});
            if (minIdx != -1) {
                ans += minIdx + 1;
            }
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the length of `s`.
- **Space Complexity:** `O(1)` using a fixed 3-element array.
