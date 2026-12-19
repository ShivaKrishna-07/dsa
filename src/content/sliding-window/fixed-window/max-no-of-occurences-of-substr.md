---
title: "Maximum Number of Occurrences of a Substring"
difficulty: "Medium"
time: "O(N * minSize)"
space: "O(N * minSize)"
platforms:
  leetcode: "https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/"
  youtube: "https://www.youtube.com/results?search_query=maximum+number+of+occurrences+of+a+substring+leetcode+1297"
---

### Problem Statement

Given a string `s`, return the maximum number of occurrences of any substring under the following rules:
- The number of unique characters in the substring must be less than or equal to `maxLetters`.
- The substring size must be between `minSize` and `maxSize` inclusive.

**Example 1:**
```text
Input: s = "aababcaab", minSize = 2, maxLetters = 2, maxSize = 3
Output: 2
Explanation: Substring "aab" has 2 occurrences in the original string.
It satisfies the conditions, 2 unique letters and size 3 (between 2 and 3).
```

**Example 2:**
```text
Input: s = "aaaa", minSize = 1, maxLetters = 3, maxSize = 3
Output: 4
Explanation: Substring "a" occurs 4 times.
```

**Constraints:**
- `1 <= s.length <= 10^5`
- `1 <= maxLetters <= 26`
- `1 <= minSize <= maxSize <= min(26, s.length)`
- `s` consists of only lowercase English letters.

---

### Intuition

Notice a key observation: if a valid substring of length `L > minSize` occurs `c` times, then its prefix of length `minSize` also occurs **at least** `c` times and has **at most** as many unique characters (so it is also valid).

Therefore, we never need to check lengths larger than `minSize` (`maxSize` is irrelevant). We only run a fixed-size sliding window of length `minSize`:
1. Track character frequencies and the number of `distinct` characters in the current window.
2. When the window size reaches `minSize` and `distinct <= maxLetters`, increment the frequency of `s.substr(l, minSize)` in a hash map and update `ans`.

---

### Code

```cpp
class Solution {
public:
    int maxFreq(string s, int maxLetters, int minSize, int maxSize) {
        int n = s.size();
        unordered_map<string, int> freq;
        int cnt[26] = {0};
        int distinct = 0;
        int l = 0;
        int ans = 0;

        for (int r = 0; r < n; r++) {
            if (cnt[s[r] - 'a']++ == 0) {
                distinct++;
            }

            if (r - l + 1 > minSize) {
                if (--cnt[s[l] - 'a'] == 0) {
                    distinct--;
                }
                l++;
            }

            // Shorter valid substrings always occur at least as often as longer ones
            if (r - l + 1 == minSize && distinct <= maxLetters) {
                string sub = s.substr(l, minSize);
                ans = max(ans, ++freq[sub]);
            }
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N * minSize)` where `N` is the length of `s`, due to extracting and hashing substrings of length `minSize`.
- **Space Complexity:** `O(N * minSize)` in the worst case to store distinct substrings in the hash map.
