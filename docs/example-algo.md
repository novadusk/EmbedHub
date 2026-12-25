# 我的算法刷题集

使用 `## ` 定义一道题，可在标题后标注 `[简单]` / `[中等]` / `[困难]` 和分类标签（如 `[数组]`）。正文里支持 `### 思路`、`### 代码`、`### 笔记` 三个分段。

## 1. 两数之和 [简单] [哈希表]

### 思路
遍历数组时用哈希表记录「值 → 下标」。对当前元素 `nums[i]`，若 `target - nums[i]` 已在表中，直接返回两个下标。时间复杂度 `O(n)`，空间复杂度 `O(n)`。

### 代码
```cpp
#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); ++i) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}
```

### 笔记
注意不能重复使用同一个元素，因此**先查表再插入**。

## 2. 有效的括号 [简单] [栈]

### 思路
用栈匹配左括号与右括号：遇到左括号入栈；遇到右括号时检查栈是否非空且栈顶匹配。最终栈必须为空。

### 代码
```cpp
#include <stack>
#include <string>
using namespace std;

bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') ||
                (c == ']' && t != '[') ||
                (c == '}' && t != '{')) return false;
        }
    }
    return st.empty();
}
```

### 笔记
嵌入式笔试常追问：如果内存受限且只有 `()` 一种括号，可以只用一个计数器 `depth` 实现 `O(1)` 空间。
