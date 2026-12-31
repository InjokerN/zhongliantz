/**
 * 众联九州官网 · 表单转企业微信 Webhook 中转接口 (Cloudflare Workers)
 *
 * 环境变量（Cloudflare Worker Secrets / Variables）：
 *   - WECOM_WEBHOOK (Secret, 必填): 企业微信群机器人 Webhook 完整地址
 *   - ALLOWED_ORIGINS (可选): 额外允许的来源域名，逗号分隔
 */

const DEFAULT_ORIGINS = [
  'http://csytjh.com',
  'https://csytjh.com',
  'http://www.csytjh.com',
  'https://www.csytjh.com',
];

const MAX_BODY_BYTES = 16_384;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_HITS = 3;
const rateBuckets = new Map();

function getAllowedOrigins(env) {
  const extra = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return new Set([...DEFAULT_ORIGINS, ...extra]);
}

function corsHeaders(origin, allowed) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
  if (origin && allowed.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function jsonResp(body, status, headers) {
  return new Response(JSON.stringify(body), { status, headers });
}

function cleanText(val, maxLen) {
  return String(val ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function escapeMdInline(s) {
  return String(s ?? '').replace(/([`*_~<>])/g, '\\$1');
}

function checkRateLimit(ip) {
  const now = Date.now();
  const prev = rateBuckets.get(ip) || [];
  const kept = prev.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (kept.length >= RATE_MAX_HITS) {
    rateBuckets.set(ip, kept);
    return false;
  }
  kept.push(now);
  rateBuckets.set(ip, kept);
  if (rateBuckets.size > 500) {
    for (const [k, list] of rateBuckets.entries()) {
      if (!list.some((ts) => now - ts < RATE_WINDOW_MS)) {
        rateBuckets.delete(k);
      }
    }
  }
  return true;
}

function formatBeijingTime() {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value || '00';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

async function readBoundedText(request, maxBytes) {
  const declared = Number(request.headers.get('Content-Length') || '0');
  if (Number.isFinite(declared) && declared > maxBytes) {
    throw new Error('PAYLOAD_TOO_LARGE');
  }
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder('utf-8').decode(merged);
}

async function parsePayload(request) {
  const ct = (request.headers.get('Content-Type') || '').toLowerCase();
  const text = await readBoundedText(request, MAX_BODY_BYTES);
  if (!text) return {};
  if (ct.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(text).entries());
  }
  return JSON.parse(text);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = getAllowedOrigins(env);
    const headers = corsHeaders(origin, allowed);

    if (request.method === 'OPTIONS') {
      if (!origin || !allowed.has(origin)) {
        return new Response(null, { status: 403, headers });
      }
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST') {
      return jsonResp({ ok: false, error: '仅支持 POST 方式提交' }, 405, headers);
    }

    if (origin && !allowed.has(origin)) {
      return jsonResp({ ok: false, error: '非法请求来源' }, 403, headers);
    }

    let raw;
    try {
      raw = await parsePayload(request);
    } catch (err) {
      if (err && err.message === 'PAYLOAD_TOO_LARGE') {
        return jsonResp({ ok: false, error: '提交内容过长，请精简后再试' }, 413, headers);
      }
      return jsonResp({ ok: false, error: '请求格式无效' }, 400, headers);
    }

    // 蜜罐字段：机器人自动填写时静默丢弃
    if (cleanText(raw.website, 100)) {
      console.log(JSON.stringify({ event: 'honeypot_dropped' }));
      return jsonResp({ ok: true }, 200, headers);
    }

    const topic = cleanText(raw.topic, 60) || '业务咨询';
    const person = cleanText(raw.person, 40);
    const method = cleanText(raw.method, 100);
    const message = cleanText(raw.message, 1500);
    const pageUrl = cleanText(raw.pageUrl, 300);

    if (!message) {
      return jsonResp({ ok: false, error: '请填写需求描述' }, 400, headers);
    }

    const ip =
      request.headers.get('CF-Connecting-IP') ||
      (request.headers.get('X-Forwarded-For') || '').split(',')[0].trim() ||
      'unknown';

    if (!checkRateLimit(ip)) {
      console.log(JSON.stringify({ event: 'rate_limited', ip }));
      return jsonResp({ ok: false, error: '提交过于频繁，请 1 分钟后再试' }, 429, headers);
    }

    const webhook = (env.WECOM_WEBHOOK || '').trim();
    if (!webhook.startsWith('https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=')) {
      console.error(JSON.stringify({ event: 'missing_webhook_secret' }));
      return jsonResp(
        { ok: false, error: '通知通道尚未配置，请复制需求单或通过邮箱联系' },
        503,
        headers,
      );
    }

    const lines = [
      '## 众联九州官网 · 新业务咨询',
      `> **咨询类型**：<font color="info">${escapeMdInline(topic)}</font>`,
      `> **联系人**：${person ? escapeMdInline(person) : '未填写'}`,
      `> **联系方式**：${method ? escapeMdInline(method) : '未填写'}`,
      `> **提交时间**：${formatBeijingTime()}`,
    ];
    if (pageUrl) {
      lines.push(`> **来源页面**：${escapeMdInline(pageUrl)}`);
    }
    lines.push(`> **访客 IP**：${ip}`);
    lines.push('');
    lines.push('**需求描述：**');
    lines.push(message.replace(/^>/gm, '＞'));

    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          msgtype: 'markdown',
          markdown: { content: lines.join('\n') },
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.errcode === 0) {
        console.log(JSON.stringify({ event: 'inquiry_delivered', topic, hasPerson: Boolean(person), hasMethod: Boolean(method) }));
        return jsonResp({ ok: true }, 200, headers);
      }
      console.error(JSON.stringify({ event: 'wecom_rejected', status: res.status, errcode: data?.errcode ?? null }));
      return jsonResp(
        { ok: false, error: '企业微信通知暂时异常，请稍后重试或复制需求单联系我们' },
        502,
        headers,
      );
    } catch {
      console.error(JSON.stringify({ event: 'wecom_network_error' }));
      return jsonResp(
        { ok: false, error: '网络连接异常，请稍后重试或复制需求单联系我们' },
        502,
        headers,
      );
    }
  },
};
