/**
 * EmbedHub Optional Cloudflare Pages Function: /api/sync
 * Syncs browser localStorage study progress across devices using KV binding `WORKBENCH_SYNC`.
 */
const KV_KEY = 'embedhub:progress:v1';
const MAX_BYTES = 2 * 1024 * 1024; // 2 MB safety guard

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestGet({ env }) {
  const kv = env.WORKBENCH_SYNC;
  if (!kv) {
    return jsonRes({ ok: false, error: 'KV binding WORKBENCH_SYNC is not configured.' }, 503);
  }
  const raw = await kv.get(KV_KEY, 'text');
  if (!raw) {
    return jsonRes({ ok: true, updatedAt: 0, device: '', data: {} });
  }
  try {
    const parsed = JSON.parse(raw);
    return jsonRes({
      ok: true,
      updatedAt: Number(parsed.updatedAt) || 0,
      device: String(parsed.device || ''),
      data: parsed.data && typeof parsed.data === 'object' ? parsed.data : {},
    });
  } catch {
    return jsonRes({ ok: true, updatedAt: 0, device: '', data: {} });
  }
}

export async function onRequestPost({ request, env }) {
  const kv = env.WORKBENCH_SYNC;
  if (!kv) {
    return jsonRes({ ok: false, error: 'KV binding WORKBENCH_SYNC is not configured.' }, 503);
  }
  const text = await request.text();
  if (text.length > MAX_BYTES) {
    return jsonRes({ ok: false, error: 'Payload too large (max 2MB).' }, 413);
  }
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return jsonRes({ ok: false, error: 'Invalid JSON.' }, 400);
  }

  const incoming = body && typeof body.data === 'object' && body.data !== null ? body.data : null;
  if (!incoming || Array.isArray(incoming)) {
    return jsonRes({ ok: false, error: 'Missing data object.' }, 400);
  }

  const incomingKeys = Object.keys(incoming);
  const force = Boolean(body.force);

  // Guard against a fresh empty browser accidentally wiping cloud progress
  if (!force && incomingKeys.length === 0) {
    const existingRaw = await kv.get(KV_KEY, 'text');
    if (existingRaw) {
      try {
        const existing = JSON.parse(existingRaw);
        const existingCount = existing?.data ? Object.keys(existing.data).length : 0;
        if (existingCount >= 3) {
          return jsonRes(
            { ok: false, error: 'Refused to overwrite non-empty cloud data with empty snapshot.', existingCount },
            409
          );
        }
      } catch {}
    }
  }

  const updatedAt = Math.max(Date.now(), Number(body.updatedAt) || 0);
  const record = {
    updatedAt,
    device: String(body.device || 'unknown').slice(0, 64),
    data: incoming,
  };
  await kv.put(KV_KEY, JSON.stringify(record));
  return jsonRes({ ok: true, updatedAt, keyCount: incomingKeys.length });
}
