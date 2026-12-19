---
title: "Longest Substring Without Repeating Characters"
difficulty: "Medium"
time: "O(N)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  youtube: "https://youtu.be/-zSxTJkcdAo"
  article: "https://takeuforward.org/data-structure/length-of-longest-substring-without-any-repeating-character/"
---

### Problem Statement

Given a string `s`, find the length of the **longest substring** without repeating characters.

**Example 1:**
```text
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.
```

**Example 2:**
```text
Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
```

**Example 3:**
```text
Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
```

**Constraints:**
- `0 <= s.length <= 5 * 10^4`
- `s` consists of English letters, digits, symbols and spaces.

---

### Intuition

We maintain a window `[l..r]` with all unique characters by storing each character's last seen index in an array `last[256]` initialized to `-1`.

When visiting character `s[r]`:
- If `last[s[r]] >= l`, `s[r]` already appeared inside the current window, so we jump `l` directly to `last[s[r]] + 1`.
- Update `last[s[r]] = r` and maximize `ans = max(ans, r - l + 1)`.

---

### Code

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> last(256, -1);
        int n = s.size();
        int l = 0;
        int ans = 0;

        for (int r = 0; r < n; r++) {
            if (last[s[r]] >= l) {
                l = last[s[r]] + 1;
            }
            last[s[r]] = r;
            ans = max(ans, r - l + 1);
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the length of `s`, with each character processed once.
- **Space Complexity:** `O(1)` because the `last` array has a fixed size of 256 ASCII characters.
