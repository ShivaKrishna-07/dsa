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

We track the required character counts from `t` using a frequency map `mp` and a matched character counter `cnt = 0`.

1. Expand `j`: if `mp[s[j]] > 0`, increment `cnt++` (we satisfied one required character). Always decrement `mp[s[j]]--`.
2. While `cnt == t.size()`, the current window `[i..j]` contains all characters of `t`:
   - Update `minLen` and `sIdx` if `j - i + 1 < minLen`.
   - Shrink from `i`: increment `mp[s[i]]++`. If `mp[s[i]] > 0`, a required character just left the window, so decrement `cnt--`.
   - Advance `i++`.
3. Advance `j++`.

---

### Code

```cpp
class Solution {
public:
    string minWindow(string s, string t) {
        int n = s.size();
        unordered_map<char, int> mp;
        for (char ch : t) {
            mp[ch]++;
        }

        int i = 0;
        int j = 0;
        int cnt = 0;
        int sIdx = -1;
        int minLen = INT_MAX;

        while (j < n) {
            // Only characters still required by t increase the matched count
            if (mp[s[j]] > 0) {
                cnt++;
            }
            mp[s[j]]--;

            while (cnt == t.size()) {
                if (j - i + 1 < minLen) {
                    minLen = j - i + 1;
                    sIdx = i;
                }

                mp[s[i]]++;
                // Positive count after restoring means a mandatory character was evicted
                if (mp[s[i]] > 0) {
                    cnt--;
                }
                i++;
            }

            j++;
        }

        return sIdx == -1 ? "" : s.substr(sIdx, minLen);
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N + M)` where `N = s.length()` and `M = t.length()`. Both pointers `l` and `r` traverse `s` at most once.
- **Space Complexity:** `O(1)` using a fixed-size 128-character ASCII array.
