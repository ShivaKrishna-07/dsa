---
title: "Find All Anagrams in a String"
difficulty: "Medium"
time: "O(N)"
space: "O(1)"
platforms:
  leetcode: "https://leetcode.com/problems/find-all-anagrams-in-a-string/"
  youtube: "https://www.youtube.com/results?search_query=find+all+anagrams+in+a+string+leetcode+438"
---

### Problem Statement

Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`. You may return the answer in any order.

**Example 1:**
```text
Input: s = "cbaebabacd", p = "abc"
Output: [0,6]
Explanation:
The substring with start index = 0 is "cba", which is an anagram of "abc".
The substring with start index = 6 is "bac", which is an anagram of "abc".
```

**Example 2:**
```text
Input: s = "abab", p = "ab"
Output: [0,1,2]
Explanation:
The substring with start index = 0 is "ab", which is an anagram of "ab".
The substring with start index = 1 is "ba", which is an anagram of "ab".
The substring with start index = 2 is "ab", which is an anagram of "ab".
```

**Constraints:**
- `1 <= s.length, p.length <= 3 * 10^4`
- `s` and `p` consist of lowercase English letters.

---

### Intuition

An anagram of `p` has the exact same length `k = p.size()` and identical character frequencies for all 26 lowercase letters.

We maintain two frequency arrays of size 26: `need` for `p` and `win` for the current window in `s`. As we slide the right pointer `r`:
1. Add `s[r]` to `win`.
2. If the window exceeds length `k`, remove `s[l]` from `win` and increment `l`.
3. Whenever `r - l + 1 == k` and `win == need`, `l` is the starting index of an anagram.

---

### Code

```cpp
class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        int n = s.size();
        int k = p.size();
        if (n < k) {
            return {};
        }

        vector<int> need(26, 0);
        vector<int> win(26, 0);
        for (char c : p) {
            need[c - 'a']++;
        }

        vector<int> res;
        int i = 0;
        int j = 0;

        while (j < n) {
            win[s[j] - 'a']++;

            if (j - i + 1 == k) {
                if (win == need) {
                    res.push_back(i);
                }
                win[s[i] - 'a']--;
                i++;
            }

            j++;
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` where `N = s.length()`. Comparing two 26-element vectors takes `O(26) = O(1)` per step.
- **Space Complexity:** `O(1)` auxiliary space for the fixed-size frequency arrays.
