---
title: "Online Stock Span"
difficulty: "Medium"
time: "O(1) amortized"
space: "O(N)"
platforms:
  leetcode: "https://leetcode.com/problems/online-stock-span/"
  youtube: "https://www.youtube.com/results?search_query=online+stock+span+striver"
  article: "https://takeuforward.org/data-structures/stock-span-problem"
---

### Problem Statement

Design an algorithm that collects daily price quotes for some stock and returns the **span** of that stock's price for the current day.

The **span** of the stock's price in one day is the maximum number of consecutive days (starting from that day and going backward) for which the stock price was less than or equal to the price of that day.

- For example, if the prices of the stock in the last four days is `[7,2,1,2]` and the price of the stock today is `2`, then the span of today is `4` because starting from today, the price of the stock was less than or equal to `2` for `4` consecutive days.
- Also, if the prices of the stock in the last four days is `[7,34,1,2]` and the price of the stock today is `8`, then the span of today is `3` because starting from today, the price of the stock was less than or equal to `8` for `3` consecutive days.

Implement the `StockSpanner` class:
- `StockSpanner()` Initializes the object of the class.
- `int next(int price)` Returns the span of the stock's price given that today's price is `price`.

**Example 1:**
```text
Input:
["StockSpanner", "next", "next", "next", "next", "next", "next", "next"]
[[], [100], [80], [60], [70], [60], [75], [85]]
Output:
[null, 1, 1, 1, 2, 1, 4, 6]

Explanation:
StockSpanner stockSpanner = new StockSpanner();
stockSpanner.next(100); // return 1
stockSpanner.next(80);  // return 1
stockSpanner.next(60);  // return 1
stockSpanner.next(70);  // return 2
stockSpanner.next(60);  // return 1
stockSpanner.next(75);  // return 4, because the last 4 prices (including today's price of 75) were <= 75.
stockSpanner.next(85);  // return 6
```

**Constraints:**
- `1 <= price <= 10^5`
- At most `10^4` calls will be made to `next`.

---

### Intuition

We need to count how many consecutive days prior to and including today had prices `<= price`. This corresponds to finding the previous greater element.

Instead of scanning backwards each day (which could take quadratic time), we maintain a **Monotonic Decreasing Stack** of pairs: `(price, span)`.
- If the current price is greater than or equal to the top price in the stack, the current price dominates that past price and can subsume its entire span.
- We pop that element and add its span to today's `span`.
- Repeating this until the stack is empty or has a strictly greater price leaves us with the exact span for today.
- Finally, we push `(price, span)` onto the stack.

---

### Code

```cpp
class StockSpanner {
private:
    stack<pair<int, int>> st;

public:
    StockSpanner() {
    }

    int next(int price) {
        int span = 1;

        // Merge spans of previously seen prices that are <= current price
        while (!st.empty() && st.top().first <= price) {
            span += st.top().second;
            st.pop();
        }

        st.push({price, span});
        return span;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(1)` amortized per `next` call. Each price is pushed once and popped at most once across all calls.
- **Space Complexity:** `O(N)` where `N` is the number of calls to `next`, stored in the monotonic stack.
