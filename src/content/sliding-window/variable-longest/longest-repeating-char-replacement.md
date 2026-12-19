---
title: "Longest Repeating Character Replacement"
difficulty: "Medium"
time: "O(N)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/longest-repeating-character-replacement/"
  youtube: "https://youtu.be/_eNhaDCr6P0"
  article: "https://takeuforward.org/data-structure/longest-repeating-character-replacement/"
---

### Problem Statement

You are given a string `s` and an integer `k`. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most `k` times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.

**Example 1:**
```text
Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with two 'B's or vice versa.
```

**Example 2:**
```text
Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
The substring "BBBB" has the longest repeating letters, which is 4.
```

**Constraints:**
- `1 <= s.length <= 10^5`
- `s` consists of only uppercase English letters.
- `0 <= k <= s.length`

---

### Intuition

For any window `[i..j]`, the minimum replacements needed to make all characters identical is `(j - i + 1) - maxFreq`, where `maxFreq` is the frequency of the most common character in the window.

We expand `j` and update `maxFreq`. Whenever `(j - i + 1) - maxFreq > k`, the window is invalid, so we shrink `i` by 1. Since we only care about finding a *longer* valid window than we have seen so far, `maxFreq` never needs to be decremented when shrinking `i`.

---

### Code

```cpp
class Solution {
public:
    int characterReplacement(string s, int k) {
        int freq[26] = {0};
        int n = s.size();
        int i = 0;
        int j = 0;
        int maxFreq = 0;
        int maxi = 0;

        while (j < n) {
            freq[s[j] - 'A']++;
            maxFreq = max(maxFreq, freq[s[j] - 'A']);

            while (i < n && (j - i + 1) - maxFreq > k) {
                freq[s[i] - 'A']--;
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

- **Time Complexity:** `O(N)` where `N` is the length of `s`.
- **Space Complexity:** `O(1)` using a fixed 26-element frequency array.
