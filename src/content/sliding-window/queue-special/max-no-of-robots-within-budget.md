---
title: "Maximum Number of Robots Within Budget"
difficulty: "Hard"
time: "O(N)"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/maximum-number-of-robots-within-budget/"
  youtube: "https://www.youtube.com/results?search_query=maximum+number+of+robots+within+budget+leetcode+2398"
---

### Problem Statement

You have `n` robots. You are given two **0-indexed** integer arrays, `chargeTimes` and `runningCosts`, both of length `n`. The `i-th` robot costs `chargeTimes[i]` units to charge and costs `runningCosts[i]` units to run. You are also given an integer `budget`.

The **total cost** of running `k` chosen robots is equal to `max(chargeTimes) + k * sum(runningCosts)`, where `max(chargeTimes)` is the largest charge cost among the `k` robots and `sum(runningCosts)` is the sum of running costs among the `k` robots.

Return the **maximum** number of **consecutive** robots you can run such that the total cost **does not exceed** `budget`.

**Example 1:**
```text
Input: chargeTimes = [3,6,1,3,4], runningCosts = [2,1,3,4,5], budget = 25
Output: 3
Explanation: 
It is possible to run all individual and consecutive pairs of robots within budget.
To obtain answer 3, consider the first 3 robots. The total cost will be max(3,6,1) + 3 * sum(2,1,3) = 6 + 3 * 6 = 24 which is less than 25.
It can be shown that it is not possible to run more than 3 consecutive robots within budget, so we return 3.
```

**Example 2:**
```text
Input: chargeTimes = [11,12,19], runningCosts = [10,8,7], budget = 19
Output: 0
Explanation: No robot can be run that does not exceed the budget, so we return 0.
```

**Constraints:**
- `chargeTimes.length == runningCosts.length == n`
- `1 <= n <= 5 * 10^4`
- `1 <= chargeTimes[i], runningCosts[i] <= 10^5`
- `1 <= budget <= 10^15`

---

### Intuition

For any contiguous window `[l..r]` of length `k = r - l + 1`, the cost is:
`cost = max(chargeTimes[l..r]) + (r - l + 1) * sum(runningCosts[l..r])`

Because `chargeTimes` and `runningCosts` are positive, expanding the window can only increase both `max(chargeTimes)` and `(r - l + 1) * sum(runningCosts)`. This monotonicity allows a sliding window with a **Monotonic Decreasing Deque** `dq` to track `max(chargeTimes)` in `O(1)` amortized time:
1. Push `r` into `dq` (popping smaller charge times from the back) and add `runningCosts[r]` to `runSum`.
2. While the window is non-empty and `chargeTimes[dq.front()] + (r - l + 1) * runSum > budget`:
   - Subtract `runningCosts[l]` from `runSum`.
   - If `dq.front() == l`, pop `dq.front()`.
   - Increment `l`.
3. Update `ans = max(ans, r - l + 1)`.

---

### Code

```cpp
class Solution {
public:
    int maximumRobots(vector<int>& chargeTimes, vector<int>& runningCosts, long long budget) {
        int n = chargeTimes.size();
        deque<int> dq;
        long long runSum = 0;
        int l = 0;
        int ans = 0;

        for (int r = 0; r < n; r++) {
            while (!dq.empty() && chargeTimes[dq.back()] <= chargeTimes[r]) {
                dq.pop_back();
            }
            dq.push_back(r);
            runSum += runningCosts[r];

            // Shrink window until total cost fits within budget
            while (l <= r && chargeTimes[dq.front()] + (long long)(r - l + 1) * runSum > budget) {
                runSum -= runningCosts[l];
                if (dq.front() == l) {
                    dq.pop_front();
                }
                l++;
            }

            ans = max(ans, r - l + 1);
        }

        return ans;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(N)` because each robot index enters and leaves the deque and window at most once.
- **Space Complexity:** `O(N)` in the worst case for the monotonic deque.
