---
title: "LRU Cache"
difficulty: "Medium"
time: "O(1)"
space: "O(Capacity)"
platforms:
  leetcode: "https://leetcode.com/problems/lru-cache/"
  youtube: "https://www.youtube.com/watch?v=z9bJUPxzFOw"
  article: "https://takeuforward.org/data-structure/lru-cache-implementation/"
---

### Problem Statement

Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the `LRUCache` class:
- `LRUCache(int capacity)` Initialize the LRU cache with positive size `capacity`.
- `int get(int key)` Return the value of the `key` if the key exists, otherwise return `-1`.
- `void put(int key, int value)` Update the value of the `key` if the `key` exists. Otherwise, add the `key-value` pair to the cache. If the number of keys exceeds the `capacity` from this operation, **evict** the least recently used key.

The functions `get` and `put` must each run in `O(1)` average time complexity.

**Example 1:**
```text
Input:
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
Output:
[null, null, null, 1, null, -1, null, -1, 3, 4]

Explanation:
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // cache is {1=1}
lRUCache.put(2, 2); // cache is {1=1, 2=2}
lRUCache.get(1);    // return 1
lRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}
lRUCache.get(2);    // returns -1 (not found)
lRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}
lRUCache.get(1);    // return -1 (not found)
lRUCache.get(3);    // return 3
lRUCache.get(4);    // return 4
```

**Constraints:**
- `1 <= capacity <= 3000`
- `0 <= key <= 10^4`
- `0 <= value <= 10^5`
- At most `2 * 10^5` calls will be made to `get` and `put`.

---

### Intuition

To support both `get` and `put` in `O(1)` time:
1. **Doubly Linked List (DLL):** We maintain nodes ordered by recency between pseudo-nodes `head` and `tail`.
   - The node directly following `head` is the **Most Recently Used (MRU)**.
   - The node directly preceding `tail` is the **Least Recently Used (LRU)**.
   - Detaching a node and moving it to the front takes `O(1)`.
2. **Hash Map (`unordered_map<int, Node*>`):** Maps each `key` to its node in the DLL, enabling `O(1)` lookups.

When accessing a key (`get` or update via `put`), we move its node to the front. When inserting into a full cache, we pop the node before `tail`, erase its key from the hash map, and insert the new node at the front.

---

### Code

```cpp
class LRUCache {
private:
    struct Node {
        int key;
        int val;
        Node* prev;
        Node* next;
        Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int cap;
    unordered_map<int, Node*> mp;
    Node* head;
    Node* tail;

    void addNode(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }

    void removeNode(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void moveToHead(Node* node) {
        removeNode(node);
        addNode(node);
    }

    Node* popTail() {
        Node* res = tail->prev;
        removeNode(res);
        return res;
    }

public:
    LRUCache(int capacity) {
        cap = capacity;
        head = new Node(-1, -1);
        tail = new Node(-1, -1);
        head->next = tail;
        tail->prev = head;
    }

    int get(int key) {
        if (mp.find(key) == mp.end()) {
            return -1;
        }

        Node* node = mp[key];
        moveToHead(node);
        return node->val;
    }

    void put(int key, int value) {
        if (mp.find(key) != mp.end()) {
            Node* node = mp[key];
            node->val = value;
            moveToHead(node);
            return;
        }

        // Evict least recently used item if cache is full
        if (mp.size() == cap) {
            Node* lru = popTail();
            mp.erase(lru->key);
            delete lru;
        }

        Node* node = new Node(key, value);
        addNode(node);
        mp[key] = node;
    }
};
```

---

### Complexity Analysis

- **Time Complexity:** `O(1)` for both `get` and `put` operations.
- **Space Complexity:** `O(Capacity)` to store up to `capacity` nodes in the hash map and doubly linked list.
