# 面试复盘记录模板

EmbedHub 的「面试复盘」支持**按公司自动分组折叠**、标注轮次（一面 / 二面 / HR面 / 综合复盘）和掌握状态（待复习 / 已掌握），并支持 3D 翻卡复习。

你可以直接在页面里点「新增复盘记录」录入，或者按以下 JSON 字段整理后放在备份的 `reviews` 数组中导入：

```json
[
  {
    "company": "示例公司 A",
    "round": "一面",
    "status": "todo",
    "q": "字符设备驱动中 open 和 ioctl 的调用路径是怎样的？",
    "a": "面试时只提到了 file_operations，漏了用户态 syscall 到 VFS 的分发过程。",
    "ref": "用户态 open/ioctl → syscall 陷入内核 → VFS 查 inode 绑定的 cdev → 分发至驱动注册的 file_operations 回调。"
  }
]
```

> 隐私提示：真实面试记录可能包含公司名称、项目细节或个人评价，请仅保存在浏览器本地或你的私有云同步实例中，切勿提交到公开仓库。
