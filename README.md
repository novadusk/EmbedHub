<div align="center">

# EmbedHub · 嵌入式学习手册

**纯前端离线 · 零隐私依赖 · 高颜值护眼交互学习工作台**

> 🚀 **在线体验（GitHub Pages）**：[https://novadusk.github.io/EmbedHub/](https://novadusk.github.io/EmbedHub/)  
> 💡 日常自用开源中——不用折腾环境，也可直接让 AI Agent 帮你一键部署并导入自己的资料与 `.md` 题库；如果好用欢迎点亮 **Star** 或提 **PR** 一起完善！

[![Pure HTML](https://img.shields.io/badge/Single%20HTML-Pure%20Frontend-2c5b45?style=flat-square)](#)
[![Zero Backend](https://img.shields.io/badge/Zero%20Backend-LocalStorage-4e5953?style=flat-square)](#)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-b4691e?style=flat-square)](https://novadusk.github.io/EmbedHub/)

<br>

![浅色宣纸首页](docs/screenshots/01-home-light.png)

</div>

---

## ✨ 为什么做这个项目？

很多技术笔记或刷题网页要么 UI 像后台管理系统一样冰冷刺眼，要么动效喧宾夺主、或者强依赖云端账号。**EmbedHub** 是一个专为**长时间阅读与刷题**打造的离线单文件工作台——无需任何后端与数据库，打开即用，所有笔记、题库、闪卡与学习进度完全保存在你自己的浏览器本地。

### 新版项目目录与阅读外观

展开左侧项目就能看到课程。新建笔记时，标题可以写成「第一课 · 从传感器到应用层」「第 02 课 · I²C 调试」或「10. 综合复盘」。侧栏和笔记目录会按课号排列，未编号的笔记排在后面。排序保留原有笔记索引。已有本地数据的用户会继续看到自己的笔记。

右上角 **Aa** 可选择 GPT、Claude、Antigravity 风格或经典纸张，支持浅色、深色和跟随系统。以上为独立设计的近似风格。公开版优先使用本机已安装的字体，缺少时使用系统字体。示例内容仅供演示，不含个人对话或简历。

### 核心功能一览

- **经典纸张主题的护眼阅读与动效外观**
  - **4 款浅色护眼纸底**：宣纸米白 / 极简纯白 / 护眼羊皮 / 豆沙护眼绿
  - **2 款深色夜间皮肤**：深夜墨绿 / **暖灯炭黑（Warm Charcoal）**
  - **3 档背景动效**：PCB 脉冲电路画布（支持指针微光感应）/ 晨雾流光 / 纯粹纸感
  - 正文字体（现代无衬线 / 精装宋体）、字号与行距实时预览调节
- **可自定义 & 导入的 Markdown 题库**
  - 默认内置 **6 道精选示范题**，可直接体验 **C/C++ 语法高亮**（带语言标与一键复制）、**点击挖空背诵**、**遗忘曲线应回炉筛选** 与 **全键盘 `J/K/Enter/D/R/C/?` 刷题**
  - 支持在网页内 **`+ 新增题目`**、**一键导入你自己的 `.md` 题库**，也可导出标准模板 `.md`
- **3D 追问闪卡 & 面试复盘本**
  - 支持 CSS 3D 翻卡演练（`Space` 翻面、`← / →` 切题）+ **「秒答 / 模糊 / 再练」** 三档熟练度自评
  - 支持随时新建个人项目笔记、自定义 60s/90s 口述演练稿与面试复盘记录本
- **沉浸自习工具箱**
  - 点左上角的侧栏按钮展开或收起项目目录，窄屏使用抽屉导航
  - 侧栏内置 **番茄钟（`25m / 45m / 15m / 正计时`）** 与 **离线 Web Audio 白噪音（棕噪 / 细雨）**
  - 划词高亮标亮摘录、**本地浏览器简历 PDF 对比预览（零上传）**、**全量 JSON 一键备份与恢复**

---

## 📸 实机界面预览

| 暖灯炭黑夜读（PCB 暖金流光） | 代码高亮与挖空背诵模式 |
| :---: | :---: |
| ![暖灯炭黑首页](docs/screenshots/02-home-warm-dark.png) | ![语法高亮与挖空背诵](docs/screenshots/03-bank-cloze-code.png) |

| 3D 追问闪卡与三档自评 | 护眼纸底与动效外观设置 |
| :---: | :---: |
| ![3D 追问闪卡](docs/screenshots/04-flashcard-3d.png) | ![外观与排版设置](docs/screenshots/05-appearance-modal.png) |

---

## 🚀 方法 A：1 分钟免费部署到 GitHub Pages（推荐）

本项目为**纯静态网页**，直接把本仓库推上 GitHub 即可免费拥有自己的在线学习网址（电脑 / iPad / 手机均可使用）：

### 1. 网页端拖拽上传（零命令行）
1. 登录 GitHub，点击右上角 `+` -> **New repository**，新建一个 **Public** 仓库（例如 `embedded-learning-hub`）。
2. 将本目录中的 `index.html`、`README.md` 和 `docs/` 文件夹一并上传到仓库根目录并 Commit。
3. 打开仓库 **Settings -> Pages**，在 **Build and deployment** 下：
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main` 与 `/ (root)`，点击 **Save**。
4. 等待约 1 分钟刷新页面，即可获得 `https://<你的用户名>.github.io/<仓库名>/` 在线链接！

### 2. 或使用 Git 命令行推送
```bash
git init
git add index.html README.md docs
git commit -m "init: EmbedHub offline study workspace"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```
然后再按上面第 3 步开启 `Pages` 即可。

---

## 📝 导入自己的 Markdown 题库格式

在题库页点击 **「导入 .md 题库」**，支持标准三级标题结构（标题末尾带 `★` 会自动识别为高频重点）：

```markdown
# 第一章 章节标题

## 1.1 小节名称

### 1. 你的面试问题标题 ★
**核心结论：第一段加粗文字会自动渲染为口述要点总结框。**

这里是详细原理展开与代码示例：
```c
int example_init(void) { return 0; }
```
```

---

## 🔒 隐私与数据说明

- 本项目**不包含任何个人隐私数据、统计埋点或第三方追踪脚本**。
- 所有刷题进度、个人名片、自定义项目笔记、闪卡、高亮摘录及导入的 `.md` 题库，均仅存储在访客**自己浏览器的 `localStorage`** 中。
- 「我的简历」本地预览仅在浏览器内存中读取并渲染，**绝不向任何网络接口上传文件**。
