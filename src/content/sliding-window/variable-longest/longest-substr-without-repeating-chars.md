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

We maintain a window `[i..j]` containing only unique characters using a frequency map `mp`:

1. Expand `j` by incrementing `mp[s[j]]++`.
2. While `mp[s[j]] > 1`, `s[j]` is a duplicate inside the window, so shrink from `i` by decrementing `mp[s[i]]` (erasing when `0`) and incrementing `i++`.
3. Update `maxi = max(maxi, j - i + 1)` and advance `j++`.

---

### Code

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int n = s.size();
        unordered_map<char, int> mp;
        int i = 0;
        int j = 0;
        int maxi = 0;

        while (j < n) {
            mp[s[j]]++;

            while (i < n && mp[s[j]] > 1) {
                mp[s[i]]--;
                if (mp[s[i]] == 0) {
                    mp.erase(s[i]);
                }
                i++;
            }

            maxi = max(maxi, j - i + 1);
            j++;
        }

        return maxi;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the length of `s`, because both `i` and `j` traverse `s` at most once.
- **Space Complexity:** `O(min(N, M))` where `M` is the character set size for the frequency map.
