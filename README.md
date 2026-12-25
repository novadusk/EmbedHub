<div align="center">

<img src="icons/icon-192.png" width="76" height="76" alt="EmbedHub Logo">

# EmbedHub · 嵌入式学习与面试工作台

**先用图解看懂数据怎么走，再合上答案亲口讲一遍。**

开源、离线优先、可安装成跨端 PWA App。零注册、零广告、零隐私上传——打开即用，也支持 3 分钟免费自部署成带口令锁与跨设备同步的私人工作台。

![Version](https://img.shields.io/badge/version-v1.1.0-2c5b45?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-Installable-3b82f6?style=flat-square)
![Privacy](https://img.shields.io/badge/privacy-offline--first-10b981?style=flat-square)
![Cloudflare](https://img.shields.io/badge/self--host-Cloudflare%20Pages%20%2B%20KV-f38020?style=flat-square)

[在线体验](https://novadusk.github.io/EmbedHub/) · [算法双模式刷题](https://novadusk.github.io/EmbedHub/#algo/1) · [按公司面试复盘](https://novadusk.github.io/EmbedHub/#reviews) · [下载离线版 ZIP](https://github.com/novadusk/EmbedHub/archive/refs/heads/main.zip) · [3 分钟自部署云同步](docs/CLOUDFLARE_DEPLOY.md)

</div>

[![EmbedHub 首页：专注模式、微进度侧边栏与快速检索](docs/screenshots/study-home.png)](https://novadusk.github.io/EmbedHub/)

---

## 为什么做 EmbedHub？

准备嵌入式 Linux / 驱动 / BSP / MCU 面试时，资料通常散落在文档、题库、代码片段、面经和 PDF 里。EmbedHub 把它们收拢进一个干净的**单文件核心工作台**里，并且提供**纯脱敏示例模板**——你不需要看别人繁杂的私人资料，只需导入自己的 Markdown 题库、算法笔记和复盘记录，就能搭出属于自己的复习中枢。

> **隐私与公开说明**：本仓库不包含任何个人简历、真实面试录音/转写、真实公司私密面经或私有项目源码。所有内置内容均为最小化通用示例（6 节图解课程、6 道配套题、6 张追问闪卡、3 道原创算法示例题、1 个「示例公司 A」复盘模板），供体验完整工作流后自由替换为你的个人内容。

---

## 两种用法，任选一种

| 用法 | 适合谁 | 需要部署吗 | 跨设备同步 | 费用 |
| :--- | :--- | :---: | :---: | :---: |
| **1. 直接打开即用**（[GitHub Pages](https://novadusk.github.io/EmbedHub/) 或下载 ZIP） | 想立刻开始复习、刷题、导入本地 `.md` 题库 | **不需要** | 手动导出/导入 JSON | **¥0** |
| **2. 自部署私人云同步版**（[Cloudflare Pages + KV](docs/CLOUDFLARE_DEPLOY.md)） | 想要**手机 ↔ 电脑自动同步** + **专属口令锁** | 点几步部署到你自己的账号 | **支持**（`/api/sync`） | **¥0**（免费额度） |

### 装成手机 / 电脑 App（PWA）
- **iPhone（Safari）**：打开在线版或自部署网址 → 点底部「分享」→「添加到主屏幕」。
- **Android / Desktop（Chrome / Edge）**：地址栏右侧点「安装应用」，即可独立窗口无地址栏运行。
- 手机窄屏自动切换为**底部 5 格导航栏**（首页 / 图解 / 题库 / 算法 / 复盘），单手切换更顺手。

---

## 核心功能一览（v1.1.0）

| 模块 | 能做什么 |
| :--- | :--- |
| **交互图解课程** | 内置 **6 节**分步动画课程（C/C++ 链接、智能指针、寄存器访问、硬中断与工作队列、DMA-BUF、流式 DMA 映射），支持点选节点与自动播放。 |
| **八股练习与挖空背诵** | 导入 UTF-8 Markdown 题库（`#` 章 / `##` 节 / `###` 题），`★` 标重点、`**加粗**` 自动变挖空；支持间隔复习与键盘快捷键（`J/K/D/R/C`）。 |
| **算法双模式刷题**（`v1.1.0` 新增） | 左侧题目列表 + 右侧「思路与讲解 / 参考代码 / 我的笔记」切换，支持难度/状态筛选（未开始 / 待二刷 / 已 AC）与一键导入/导出 `.md` 刷题集。 |
| **多公司面试复盘本**（`v1.1.0` 升级） | 按**公司自动折叠分组**，标注轮次（一面/二面/三面/HR面/综合复盘）与掌握状态；支持搜索、筛选与 **3D 翻卡复习**，手机端筛选项可折叠。 |
| **随堂自测 & 3D 闪卡** | 每轮随机抽 5 道到期/待复习题先口述再自评；3D 翻转闪卡支持 `Space` 翻面、`←/→` 切题与熟练度记录。 |
| **专注模式 & 跨端体验**（`v1.1.0` 新增） | 顶栏按钮或按 **`F`** 一键收起侧栏进入专注阅读；侧栏实时显示图解/题库/算法微进度；内置番茄钟、白噪音与学习时长统计。 |
| **外观与字体** | 右上角 **Aa** 切换 GPT / Claude / Antigravity / 经典纸张 4 种阅读风格，支持浅色/深色/跟随系统；优先调用本机安装的 `iA Writer` / `Fira Code` 等宽字体（不捆绑分发第三方字体）。 |
| **本地 PDF 简历预览** | 仅在浏览器内存中预览你选择的本地简历 PDF，全程不会上传到任何服务器，也不打包进备份 JSON。 |
| **自主版本更新** | 在「资料与工具 → 版本与更新」查看更新说明、推迟 24h 提醒或跳过单版；在线版校验 SHA-256 后安全切换。 |

---

## 界面预览

<table>
  <tr>
    <td width="64%" align="center">
      <b>算法双模式刷题（#algo）</b><br>
      <img src="docs/screenshots/algo-dual.png" alt="算法双模式刷题视图">
    </td>
    <td width="36%" align="center">
      <b>移动端底部导航栏</b><br>
      <img src="docs/screenshots/mobile-tabbar.png" alt="移动端类小程序底部导航栏" width="280">
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>多公司折叠面试复盘（#reviews）</b><br>
      <img src="docs/screenshots/interview-companies.png" alt="按公司分组的面试复盘目录">
    </td>
    <td align="center">
      <b>分步交互图解（#visual/4）</b><br>
      <img src="docs/screenshots/study-lab.png" alt="硬中断与工作队列交互图解">
    </td>
  </tr>
</table>

---

## 导入你自己的内容

所有数据模板都放在 [`docs/`](docs/) 目录下，复制修改即可：

### 1. 导入八股题库（[完整示例](docs/example-bank.md)）
打开「练习题库 → 导入 `.md` 题库」：

```markdown
# 我的嵌入式面试题库

# Linux 驱动

## 传感器调试

### 1. 应用没读到数据，能断定传感器坏了吗？ ★

**先找出数据在哪一步停了。** 把设备状态、驱动日志和应用返回值按时间对齐。
```

### 2. 导入算法刷题集（[完整示例](docs/example-algo.md)）
打开「算法刷题 → 导入 `.md` 刷题集」：

````markdown
# 我的算法刷题集

## 1. 两数之和 [简单] [哈希表]

### 思路
遍历数组时用哈希表记录「值 → 下标」，时间复杂度 O(n)。

### 代码
```cpp
// 粘贴你的 C++ / C 代码
```

### 笔记
先查表再插入，避免重复使用同一元素。
````

### 3. 整理多公司面试复盘（[字段示例](docs/example-interview.md)）
直接在「面试复盘 → 新增复盘记录」中填写**公司、轮次、问题、当时回答与复盘答案**，数据自动保存在浏览器本地（或同步至你自部署的 Cloudflare KV）。

---

## 自部署私人云同步（可选，免费额度）

仓库内置开箱即用的 Cloudflare Pages 边缘中间件与 KV 同步接口：

- [`functions/_middleware.js`](functions/_middleware.js)：单口令边缘拦截（`APP_PASSWORD` Secret + 90 天 HMAC Cookie），未登录时页面与同步接口均返回 `401`。
- [`functions/api/sync.js`](functions/api/sync.js)：`GET / POST /api/sync` 双向同步，含 2 MB 体积限制与空快照防误覆盖保护。
- [`wrangler.toml.example`](wrangler.toml.example)：配置模板（真实 `wrangler.toml` 已被 `.gitignore` 忽略，防止误提交 KV ID）。

完整部署步骤请看：**[docs/CLOUDFLARE_DEPLOY.md](docs/CLOUDFLARE_DEPLOY.md)**。

> 官方 GitHub Pages 演示站遵循「零后端请求」原则，不会主动访问 `/api/sync`。只有当你自行部署到非 `*.github.io` 域名并打开「备份 → 云端同步」时才会启用同步。

---

## 快捷键速查

| 快捷键 | 作用 |
| :--- | :--- |
| `⌘ K` / `Ctrl K` | 全局极速搜索题目、图解与笔记 |
| `F` | 切换专注模式（隐藏/显示侧栏） |
| `?` | 打开快捷键速查弹窗 |
| `J` / `K` | 题库中上下定位题目 |
| `Enter` / `Space` | 题库展开答案 / 闪卡翻面 |
| `D` / `R` | 标记已掌握 / 待复习 |
| `C` | 切换挖空背诵模式 |
| `←` / `→` | 闪卡与复盘切题 |

---

## 数据安全与隐私承诺

- **纯本地优先**：笔记、题库、算法进度、复盘与时长默认写入当前浏览器 `localStorage`，不连接任何统计或追踪服务。
- **备份兼容性**：支持一键导出/恢复 JSON 全量备份（兼容旧版 v1.0.0 / v3 / v4 备份）。JSON 可能包含你的个人笔记，**请勿提交到公开仓库**。
- **在线更新透明性**：版本检查仅读取公开的 `version.json` 并校验 SHA-256，不会上传任何个人数据。

---

## 路线图

- [x] 单文件离线工作台 + Markdown 题库导入 + 交互图解
- [x] 自主版本更新提醒（SHA-256 校验、延后提醒、跳过单版）
- [x] PWA 可安装 App + 移动端底部 5 格导航栏 + 专注模式
- [x] 算法双模式刷题视图 + 多公司折叠面试复盘本
- [x] 可选 Cloudflare Pages + KV 私人云同步与口令墙模板
- [ ] 轻量版微信小程序（规划中，面向碎片时间刷八股与闪卡）

---

## 维护者发布更新

在仓库根目录执行（会自动更新 `index.html` 的版本号与 `version.json` 的 SHA-256 校验值）：

```bash
python3 tools/release.py 1.1.1 "简短公开更新说明 1" "简短公开更新说明 2"
python3 tools/release.py --check
```

发现问题或有功能建议？欢迎提 [Issue](https://github.com/novadusk/EmbedHub/issues)（请仅附浏览器版本、复现步骤和最小脱敏示例，勿包含真实简历或完整个人备份）。
