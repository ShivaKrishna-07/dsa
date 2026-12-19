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

We slide a window `[i..j]` using a frequency map `mp` for `'a'`, `'b'`, and `'c'`:
1. Expand `j` by incrementing `mp[s[j]]++`.
2. While `mp.size() == 3`, the window `[i..j]` contains all three characters. Every substring starting at `i` and ending at `j, j + 1, ..., n - 1` is also valid, so we add `n - j` to `ans`.
3. Shrink from `i` (`mp[s[i]]--`, erasing if `0`, and `i++`) to count for the next starting position.
4. Advance `j++`.

---

### Code

```cpp
class Solution {
public:
    int numberOfSubstrings(string s) {
        int n = s.size();
        unordered_map<char, int> mp;
        int i = 0;
        int j = 0;
        int ans = 0;

        while (j < n) {
            mp[s[j]]++;

            while (mp.size() == 3) {
                ans += n - j;
                mp[s[i]]--;
                if (mp[s[i]] == 0) {
                    mp.erase(s[i]);
                }
                i++;
            }

            j++;
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N` is the length of `s`.
- **Space Complexity:** `O(1)` using a fixed 3-element array.
