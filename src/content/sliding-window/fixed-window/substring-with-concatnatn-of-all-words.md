---
title: "Substring with Concatenation of All Words"
difficulty: "Hard"
time: "O(N * wordLen)"
space: "O(M * wordLen)"
platforms:
  leetcode: "https://leetcode.com/problems/substring-with-concatenation-of-all-words/"
  youtube: "https://www.youtube.com/results?search_query=substring+with+concatenation+of+all+words+leetcode+30"
---

### Problem Statement

You are given a string `s` and an array of strings `words`. All the strings of `words` are of **the same length**.

A **concatenated string** is a string that exactly contains all the strings of any permutation of `words` concatenated.

Return an array of the starting indices of all the concatenated substrings in `s`. You can return the answer in **any order**.

**Example 1:**
```text
Input: s = "barfoothefoobarman", words = ["foo","bar"]
Output: [0,9]
Explanation:
The substring starting at 0 is "barfoo". It is the concatenation of ["bar","foo"] which is a permutation of words.
The substring starting at 9 is "foobar". It is the concatenation of ["foo","bar"] which is a permutation of words.
```

**Example 2:**
```text
Input: s = "wordgoodgoodgoodbestword", words = ["word","good","best","word"]
Output: []
```

**Example 3:**
```text
Input: s = "barfoofoobarthefoobarman", words = ["bar","foo","the"]
Output: [6,9,12]
```

**Constraints:**
- `1 <= s.length <= 10^4`
- `1 <= words.length <= 5000`
- `1 <= words[i].length <= 30`
- `s` and `words[i]` consist of lowercase English letters.

---

### Intuition

Because every word has the exact same length `wLen`, we can treat `s` as a sequence of word-sized chunks. There are only `wLen` possible starting alignments (`offset` from `0` to `wLen - 1`).

For each `offset`, we slide a word-aligned window of step `wLen`:
- Extract the next chunk `w = s.substr(r, wLen)`.
- If `w` is not in `need`, reset the window (`seen.clear()`, `cnt = 0`, `l = r + wLen`).
- If `w` is in `need`, add it to `seen` and increment `cnt`.
- If `seen[w] > need[w]`, shrink from `l` by `wLen` steps until the excess occurrence of `w` is removed.
- Whenever `cnt == totalWords`, record `l`, then advance `l` by one word to continue sliding.

---

### Code

```cpp
class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        int n = s.size();
        int m = words.size();
        int wLen = words[0].size();
        if (n < m * wLen) {
            return {};
        }

        unordered_map<string, int> need;
        for (const string& w : words) {
            need[w]++;
        }

        vector<int> res;

        // Run a word-aligned sliding window for each possible modulo offset
        for (int offset = 0; offset < wLen; offset++) {
            unordered_map<string, int> seen;
            int i = offset;
            int j = offset;
            int cnt = 0;

            while (j + wLen <= n) {
                string w = s.substr(j, wLen);

                if (need.find(w) == need.end()) {
                    seen.clear();
                    cnt = 0;
                    j += wLen;
                    i = j;
                    continue;
                }

                seen[w]++;
                cnt++;

                // Shrink left until word count no longer exceeds required frequency
                while (seen[w] > need[w]) {
                    string leftW = s.substr(i, wLen);
                    seen[leftW]--;
                    cnt--;
                    i += wLen;
                }

                if (cnt == m) {
                    res.push_back(i);
                    string leftW = s.substr(i, wLen);
                    seen[leftW]--;
                    cnt--;
                    i += wLen;
                }

                j += wLen;
            }
        }

        return res;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N * wLen)` where `N = s.length()` and `wLen = words[0].length()`, because each of the `wLen` passes scans `N / wLen` substrings of length `wLen`.
- **Space Complexity:** `O(M * wLen)` where `M = words.length()` to store the frequency maps.
