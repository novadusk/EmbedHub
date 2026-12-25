# 自部署私人云同步版（Cloudflare Pages + KV，免费额度）

如果你希望**只给自己用**，并且实现：
- **专属口令锁**（边缘拦截，未登录无法查看任何页面、PDF 和同步接口）；
- **手机 ↔ 电脑跨端同步**（学习进度、笔记、题库、算法刷题状态、面试复盘自动通过 Cloudflare KV 同步）；
- **全程 ¥0**（Cloudflare Pages 免费 + KV 免费额度每天 1,000 次写入，个人复习绰绰有余）。

仓库已内置完整的边缘鉴权与同步代码：
- [`functions/_middleware.js`](../functions/_middleware.js) —— `APP_PASSWORD` 边缘口令墙（90 天 HMAC Cookie）
- [`functions/api/sync.js`](../functions/api/sync.js) —— `/api/sync` 双向同步接口（带 2 MB 上限与空快照防误覆盖保护）
- [`wrangler.toml.example`](../wrangler.toml.example) —— 配置文件模板

## 3 分钟部署步骤

### 1. Fork 或下载本仓库
不要把你的个人简历、真实面经或真实 KV ID 提交回公开仓库。

### 2. 登录 Wrangler 并创建 KV 命名空间
需要本机安装 Node.js：

```bash
cp wrangler.toml.example wrangler.toml
npx wrangler login
npx wrangler kv namespace create WORKBENCH_SYNC
```

把命令输出的 `id` 填入你本地的 `wrangler.toml`（取消 `[[kv_namespaces]]` 注释，并确保不要把真实 ID push 到公开分支）。

### 3. 创建 Pages 项目并设置访问口令

```bash
npx wrangler pages project create embedhub-personal --production-branch main
npx wrangler pages secret put APP_PASSWORD --project-name embedhub-personal
```

### 4. 部署上线

```bash
npx wrangler pages deploy . --project-name embedhub-personal --branch main
```

部署完成后打开 `https://embedhub-personal.pages.dev/`：
1. 输入你设置的 `APP_PASSWORD` 登录；
2. 点击顶部「备份」按钮，在「**云端同步（自部署）**」区域点击「上传到云端 / 从云端拉取」，或开启「自动同步」开关；
3. 手机 Safari / Chrome 打开同一网址并「添加到主屏幕」，即可全屏跨端使用。

## 常见问题

- **为什么 GitHub Pages 版没有云端同步？**
  GitHub Pages 是纯静态托管，没有服务端接口。官方演示站遵循「零请求、纯本地隐私优先」原则，不会主动发起 `/api/sync` 请求。
- **为什么同步后另一端等了几秒才看到？**
  Cloudflare KV 属于最终一致性存储，跨地区刷新一般需要几秒到 1 分钟生效。
- **安全提醒**：请务必在部署前设置 `APP_PASSWORD`；未设置该环境变量时，中间件默认放行（仅适合本地调试或纯公开示例）。
