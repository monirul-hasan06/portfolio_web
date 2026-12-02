const RESEND_URL = 'https://api.resend.com/emails';

const ALLOWED_HOSTS = new Set([
  'me-at-portfolio-web.vercel.app',
  'localhost',
  '127.0.0.1'
]);

function clientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length) return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
}

function isAllowedOrigin(req) {
  const extra = process.env.SITE_HOST;
  if (extra) ALLOWED_HOSTS.add(extra.replace(/^https?:\/\//, '').split('/')[0]);
  const origin = req.headers.origin || '';
  const referer = req.headers.referer || '';
  const host = req.headers.host || '';
  if (host && [...ALLOWED_HOSTS].some((allowed) => host === allowed || host.endsWith(`.${allowed}`))) return true;
  const source = origin || referer;
  if (!source) return false;
  try {
    const { hostname } = new URL(source);
    return [...ALLOWED_HOSTS].some((allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}

function formatEmail(event, payload, req) {
  const country = req.headers['x-vercel-ip-country'] || req.headers['cf-ipcountry'] || 'unknown';
  const ip = clientIp(req);
  const lines = [
    `Event: ${event}`,
    `Time (UTC): ${new Date().toISOString()}`,
    `IP: ${ip}`,
    `Country: ${country}`,
    `Page: ${payload.href || '—'}`,
    `Referrer: ${payload.referrer || 'direct / hidden'}`,
    `Language: ${payload.lang || '—'}`,
    `Screen: ${payload.screen || '—'}`,
    `Timezone: ${payload.tz || '—'}`,
    `User-Agent: ${req.headers['user-agent'] || '—'}`
  ];
  if (payload.project) lines.push(`Project: ${payload.project}`);
  if (payload.photo) lines.push(`Photo: ${payload.photo}`);
  return lines.join('\n');
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).end();
    return;
  }

  if (!isAllowedOrigin(req)) {
    res.status(204).end();
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.NOTIFY_EMAIL || 'monirul.hasan513@gmail.com';

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).end();
      return;
    }
  }

  const ua = String(req.headers['user-agent'] || '');
  if (/bot|crawl|spider|slurp|preview|headless|uptime/i.test(ua)) {
    res.status(204).end();
    return;
  }

  const event = typeof body?.event === 'string' ? body.event.slice(0, 48) : 'page_view';
  const payload = {
    href: String(body?.href || '').slice(0, 500),
    referrer: String(body?.referrer || '').slice(0, 500),
    lang: String(body?.lang || '').slice(0, 32),
    screen: String(body?.screen || '').slice(0, 32),
    tz: String(body?.tz || '').slice(0, 64),
    project: body?.project ? String(body.project).slice(0, 80) : '',
    photo: body?.photo ? String(body.photo).slice(0, 80) : ''
  };

  if (!apiKey || !from) {
    res.status(204).end();
    return;
  }

  const subject = `Portfolio · ${event}${payload.project ? ` · ${payload.project}` : ''}`;
  let text = formatEmail(event, payload, req);
  if (body?.contact_name || body?.contact_email) {
    text += `\nContact name: ${String(body.contact_name || '—').slice(0, 120)}`;
    text += `\nContact email: ${String(body.contact_email || '—').slice(0, 120)}`;
  }

  try {
    const mail = await fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text
      })
    });
    if (!mail.ok) {
      const detail = await mail.text();
      console.error('[visit] Resend failed', mail.status, detail.slice(0, 500));
    }
  } catch (error) {
    console.error('[visit] Resend request error', error?.message || error);
  }

  res.status(204).end();
};