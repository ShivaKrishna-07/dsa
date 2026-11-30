---
title: "LFU Cache"
difficulty: "Hard"
time: "O(1)"
space: "O(Capacity)"
platforms:
  leetcode: "https://leetcode.com/problems/lfu-cache/"
  youtube: "https://www.youtube.com/watch?v=0PSB9y8ehbk"
  article: "https://takeuforward.org/data-structures/implement-lfu-cache-greedy-approach"
---

### Problem Statement

Design and implement a data structure for a **Least Frequently Used (LFU)** cache.

Implement the `LFUCache` class:
- `LFUCache(int capacity)` Initializes the object with the `capacity` of the data structure.
- `int get(int key)` Gets the value of the `key` if the `key` exists in the cache. Otherwise, returns `-1`.
- `void put(int key, int value)` Update the value of the `key` if present, or inserts the `key` if not already present. When the cache reaches its `capacity`, it should invalidate and remove the **least frequently used** key before inserting a new item. For this problem, when there is a **tie** (i.e., two or more keys with the same frequency), the **least recently used** key would be invalidated.

To determine the least frequently used key, a use counter is maintained for each key in the cache. The key with the smallest use counter is the least frequently used key.

The functions `get` and `put` must each run in `O(1)` average time complexity.

**Example 1:**
```text
Input:
["LFUCache", "put", "put", "get", "put", "get", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]
Output:
[null, null, null, 1, null, -1, 3, null, -1, 3, 4]

Explanation:
// cnt(x) = use counter for key x
// set(x,y) = store key x with value y
LFUCache lfu = new LFUCache(2);
lfu.put(1, 1);   // cache=[1,_], cnt(1)=1
lfu.put(2, 2);   // cache=[2,1], cnt(2)=1, cnt(1)=1
lfu.get(1);      // return 1; cache=[1,2], cnt(1)=2, cnt(2)=1
lfu.put(3, 3);   // 2 is the LFU key (cnt=1), evict 2. cache=[3,1], cnt(3)=1, cnt(1)=2
lfu.get(2);      // returns -1 (not found)
lfu.get(3);      // return 3; cache=[3,1], cnt(3)=2, cnt(1)=2
lfu.put(4, 4);   // Both 1 and 3 have cnt=2, but 1 is LRU, evict 1. cache=[4,3], cnt(4)=1, cnt(3)=2
lfu.get(1);      // return -1 (not found)
lfu.get(3);      // return 3; cache=[3,4], cnt(3)=3, cnt(4)=1
lfu.get(4);      // return 4; cache=[4,3], cnt(4)=2, cnt(3)=3
```

**Constraints:**
- `1 <= capacity <= 10^4`
- `0 <= key <= 10^5`
- `0 <= value <= 10^9`
- At most `2 * 10^5` calls will be made to `get` and `put`.

---

### Intuition

To support `O(1)` operations while tracking frequency and recency:
1. **`keyNode` Map (`unordered_map<int, Node*>`):** Maps each `key` to its node containing `(key, val, cnt)`.
2. **`freqList` Map (`unordered_map<int, List*>`):** Maps each frequency `cnt` to a **Doubly Linked List** of nodes sharing that exact frequency. Inside each frequency list, nodes are ordered by recency (head is most recent, tail is least recent).
3. **`minFreq` Tracker:** Tracks the current global minimum frequency across all keys in the cache.

When a node's frequency increments (via `get` or updating `put`):
- Remove the node from `freqList[node->cnt]`.
- If that frequency list was `minFreq` and is now empty, increment `minFreq`.
- Increment `node->cnt` and insert into `freqList[node->cnt]`.

When evicting at full capacity:
- The target is the least recently used node in `freqList[minFreq]` (its tail).
- Pop that tail, remove it from `keyNode`, and insert the new key with frequency `1` and `minFreq = 1`.

---

### Code

```cpp
class LFUCache {
private:
    struct Node {
        int key;
        int val;
        int cnt;
        Node* prev;
        Node* next;
        Node(int k, int v) : key(k), val(v), cnt(1), prev(nullptr), next(nullptr) {}
    };

    struct List {
        int sz;
        Node* head;
        Node* tail;

        List() {
            sz = 0;
            head = new Node(-1, -1);
            tail = new Node(-1, -1);
            head->next = tail;
            tail->prev = head;
        }

        void addFront(Node* node) {
            node->next = head->next;
            node->prev = head;
            head->next->prev = node;
            head->next = node;
            sz++;
        }

        void remove(Node* node) {
            node->prev->next = node->next;
            node->next->prev = node->prev;
            sz--;
        }

        Node* popTail() {
            if (sz == 0) {
                return nullptr;
            }
            Node* lru = tail->prev;
            remove(lru);
            return lru;
        }
    };

    int cap;
    int minFreq;
    unordered_map<int, Node*> keyNode;
    unordered_map<int, List*> freqList;

    void updateFreq(Node* node) {
        int oldFreq = node->cnt;
        freqList[oldFreq]->remove(node);

        // If minFreq list becomes empty, update minFreq
        if (oldFreq == minFreq && freqList[oldFreq]->sz == 0) {
            minFreq++;
        }

        node->cnt++;
        if (freqList.find(node->cnt) == freqList.end()) {
            freqList[node->cnt] = new List();
        }
        freqList[node->cnt]->addFront(node);
    }

public:
    LFUCache(int capacity) {
        cap = capacity;
        minFreq = 0;
    }

    int get(int key) {
        if (keyNode.find(key) == keyNode.end()) {
            return -1;
        }

        Node* node = keyNode[key];
        updateFreq(node);
        return node->val;
    }

    void put(int key, int value) {
        if (cap == 0) {
            return;
        }

        if (keyNode.find(key) != keyNode.end()) {
            Node* node = keyNode[key];
            node->val = value;
            updateFreq(node);
            return;
        }

        // Evict least frequently used (and least recently used) node if full
        if (keyNode.size() == cap) {
            List* list = freqList[minFreq];
            Node* lru = list->popTail();
            keyNode.erase(lru->key);
            delete lru;
        }

        minFreq = 1;
        Node* node = new Node(key, value);
        if (freqList.find(1) == freqList.end()) {
            freqList[1] = new List();
        }
        freqList[1]->addFront(node);
        keyNode[key] = node;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(1)` for both `get` and `put` operations.
- **Space Complexity:** `O(Capacity)` to store up to `capacity` nodes across hash maps and doubly linked lists.
