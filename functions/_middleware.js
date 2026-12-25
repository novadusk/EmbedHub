/**
 * EmbedHub Optional Cloudflare Pages Edge Auth Middleware
 * Protect your self-hosted EmbedHub instance with a single APP_PASSWORD secret.
 *
 * When env.APP_PASSWORD is NOT set (e.g., public demo or local dev), requests pass through.
 */
const COOKIE_NAME = 'embedhub_auth';
const MAX_AGE_SEC = 60 * 60 * 24 * 90; // 90 days
const PUBLIC_PREFIXES = ['/icons/', '/__auth/login', '/__auth/logout'];
const PUBLIC_EXACT = new Set(['/manifest.webmanifest', '/favicon.ico']);

const enc = new TextEncoder();

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function signToken(secret, expiresAt) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(`embedhub-v1:${expiresAt}`));
  const sigHex = [...new Uint8Array(sigBuf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${expiresAt}.${sigHex}`;
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyCookie(request, secret) {
  const rawCookie = request.headers.get('Cookie') || '';
  const m = rawCookie.match(/(?:^|;\s*)embedhub_auth=([^;]+)/);
  if (!m) return false;
  let val = '';
  try { val = decodeURIComponent(m[1]); } catch { return false; }
  const dot = val.indexOf('.');
  if (dot <= 0) return false;
  const expStr = val.slice(0, dot);
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = await signToken(secret, expStr);
  return timingSafeEqual(val, expected);
}

function loginPage(errorMsg = '', nextPath = '/') {
  const safeNext = nextPath.startsWith('/') && !nextPath.startsWith('//') ? nextPath : '/';
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>登录 · EmbedHub 私有工作台</title>
<style>
  :root{color-scheme:light dark;--bg:#fcfbf8;--card:#ffffff;--ink:#1d2320;--dim:#64748b;--border:#e3e4dc;--accent:#2c5b45;--err:#b43c3c}
  @media(prefers-color-scheme:dark){:root{--bg:#131715;--card:#1b201d;--ink:#edf2ef;--dim:#94a39b;--border:#2c3530;--accent:#68a586;--err:#f87171}}
  *{box-sizing:border-box}
  body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:20px;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",system-ui,sans-serif}
  .card{width:100%;max-width:360px;background:var(--card);border:1px solid var(--border);border-radius:18px;padding:28px 24px;box-shadow:0 12px 36px rgba(0,0,0,.06)}
  .brand{display:flex;align-items:center;gap:12px;margin-bottom:18px}
  .logo{width:38px;height:38px;border-radius:11px;background:#2c5b45;color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px}
  h1{margin:0;font-size:18px;font-weight:650;letter-spacing:-.02em}
  .sub{margin:2px 0 0;font-size:12.5px;color:var(--dim)}
  label{display:block;font-size:13px;font-weight:550;margin-bottom:7px}
  input[type=password]{width:100%;height:42px;border:1px solid var(--border);border-radius:10px;padding:0 12px;background:var(--bg);color:var(--ink);font:inherit;outline:none}
  input[type=password]:focus{border-color:var(--accent)}
  button{width:100%;height:42px;margin-top:14px;border:0;border-radius:10px;background:var(--accent);color:#fff;font:600 14.5px inherit;cursor:pointer}
  button:hover{opacity:.92}
  .err{margin:10px 0 0;font-size:13px;color:var(--err)}
  .tip{margin:16px 0 0;font-size:12px;color:var(--dim);text-align:center}
</style>
</head>
<body>
  <form class="card" method="POST" action="/__auth/login">
    <div class="brand">
      <div class="logo">E</div>
      <div>
        <h1>EmbedHub</h1>
        <p class="sub">私有学习工作台 · 已开启口令保护</p>
      </div>
    </div>
    <input type="hidden" name="next" value="${escapeHtml(safeNext)}">
    <label for="pw">访问口令</label>
    <input id="pw" name="password" type="password" autocomplete="current-password" placeholder="请输入访问口令" required autofocus>
    <button type="submit">进入工作台</button>
    ${errorMsg ? `<p class="err">${escapeHtml(errorMsg)}</p>` : ''}
    <p class="tip">登录状态保持 90 天 · 支持添加到主屏幕</p>
  </form>
</body>
</html>`;
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const secret = env.APP_PASSWORD;
  if (!secret) return next();

  const url = new URL(request.url);
  const path = url.pathname;

  if (path === '/__auth/logout') {
    return new Response(null, {
      status: 302,
      headers: {
        Location: '/__auth/login',
        'Set-Cookie': `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
        'Cache-Control': 'no-store',
      },
    });
  }

  if (path === '/__auth/login') {
    if (request.method === 'POST') {
      const form = await request.formData();
      const pw = String(form.get('password') || '');
      const nextUrl = String(form.get('next') || '/');
      const safeNext = nextUrl.startsWith('/') && !nextUrl.startsWith('//') ? nextUrl : '/';
      if (timingSafeEqual(pw, secret)) {
        const exp = String(Date.now() + MAX_AGE_SEC * 1000);
        const token = await signToken(secret, exp);
        return new Response(null, {
          status: 302,
          headers: {
            Location: safeNext,
            'Set-Cookie': `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${MAX_AGE_SEC}; HttpOnly; Secure; SameSite=Lax`,
            'Cache-Control': 'no-store',
          },
        });
      }
      return new Response(loginPage('口令不正确，请重试。', safeNext), {
        status: 401,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    return new Response(loginPage('', url.searchParams.get('next') || '/'), {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  if (PUBLIC_EXACT.has(path) || PUBLIC_PREFIXES.some((p) => path.startsWith(p))) {
    return next();
  }

  if (await verifyCookie(request, secret)) return next();

  if (path.startsWith('/api/')) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  return new Response(loginPage('', path + url.search), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
