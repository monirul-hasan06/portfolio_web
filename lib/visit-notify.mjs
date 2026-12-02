const RESEND_URL = 'https://api.resend.com/emails';

export const ALLOWED_HOSTS = new Set([
  'me-at-portfolio-web.vercel.app',
  'monirul-hasan-mithu.pages.dev',
  'localhost',
  '127.0.0.1'
]);

function headerValue(headers, name) {
  if (typeof headers.get === 'function') return headers.get(name) || '';
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name.toLowerCase());
  const value = key ? headers[key] : '';
  return Array.isArray(value) ? value[0] || '' : String(value || '');
}

export function isAllowedOrigin(headers, siteHostEnv) {
  const hosts = new Set(ALLOWED_HOSTS);
  if (siteHostEnv) {
    hosts.add(siteHostEnv.replace(/^https?:\/\//, '').split('/')[0]);
  }
  const origin = headerValue(headers, 'origin');
  const referer = headerValue(headers, 'referer');
  const host = headerValue(headers, 'host');
  if (host && [...hosts].some((allowed) => host === allowed || host.endsWith(`.${allowed}`))) return true;
  const source = origin || referer;
  if (!source) return false;
  try {
    const { hostname } = new URL(source);
    return [...hosts].some((allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}

function clientIp(headers) {
  const forwarded = headerValue(headers, 'x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

export function formatVisitEmail(event, payload, headers) {
  const country =
    headerValue(headers, 'x-vercel-ip-country') ||
    headerValue(headers, 'cf-ipcountry') ||
    'unknown';
  const lines = [
    `Event: ${event}`,
    `Time (UTC): ${new Date().toISOString()}`,
    `IP: ${clientIp(headers)}`,
    `Country: ${country}`,
    `Page: ${payload.href || '—'}`,
    `Referrer: ${payload.referrer || 'direct / hidden'}`,
    `Language: ${payload.lang || '—'}`,
    `Screen: ${payload.screen || '—'}`,
    `Timezone: ${payload.tz || '—'}`,
    `User-Agent: ${headerValue(headers, 'user-agent') || '—'}`
  ];
  if (payload.project) lines.push(`Project: ${payload.project}`);
  if (payload.photo) lines.push(`Photo: ${payload.photo}`);
  return lines.join('\n');
}

export async function processVisitNotification({ method, headers, body, env }) {
  if (method !== 'POST') return { status: 405 };

  if (!isAllowedOrigin(headers, env.SITE_HOST)) return { status: 204 };

  const apiKey = env.RESEND_API_KEY;
  const from = env.RESEND_FROM;
  const to = env.NOTIFY_EMAIL || 'monirul.hasan513@gmail.com';

  let parsed = body;
  if (typeof body === 'string') {
    try {
      parsed = JSON.parse(body);
    } catch {
      return { status: 400 };
    }
  }
  if (!parsed || typeof parsed !== 'object') parsed = {};

  const ua = headerValue(headers, 'user-agent');
  if (/bot|crawl|spider|slurp|preview|headless|uptime/i.test(ua)) return { status: 204 };

  const event = typeof parsed.event === 'string' ? parsed.event.slice(0, 48) : 'page_view';
  const payload = {
    href: String(parsed.href || '').slice(0, 500),
    referrer: String(parsed.referrer || '').slice(0, 500),
    lang: String(parsed.lang || '').slice(0, 32),
    screen: String(parsed.screen || '').slice(0, 32),
    tz: String(parsed.tz || '').slice(0, 64),
    project: parsed.project ? String(parsed.project).slice(0, 80) : '',
    photo: parsed.photo ? String(parsed.photo).slice(0, 80) : ''
  };

  if (!apiKey || !from) return { status: 204 };

  const subject = `Portfolio · ${event}${payload.project ? ` · ${payload.project}` : ''}`;
  let text = formatVisitEmail(event, payload, headers);
  if (parsed.contact_name || parsed.contact_email) {
    text += `\nContact name: ${String(parsed.contact_name || '—').slice(0, 120)}`;
    text += `\nContact email: ${String(parsed.contact_email || '—').slice(0, 120)}`;
  }

  try {
    const mail = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to: [to], subject, text })
    });
    if (!mail.ok) {
      const detail = await mail.text();
      console.error('[visit] Resend failed', mail.status, detail.slice(0, 500));
    }
  } catch (error) {
    console.error('[visit] Resend request error', error?.message || error);
  }

  return { status: 204 };
}