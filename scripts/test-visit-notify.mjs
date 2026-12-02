import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadEnvFile(name) {
  const path = resolve(root, name);
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile('.env.local');
loadEnvFile('.env');

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>';
const to = process.env.NOTIFY_EMAIL || 'dev.get.in.touch@gmail.com';
const siteUrl = process.env.SITE_URL || 'https://me-at-portfolio-web.vercel.app';

if (!apiKey) {
  console.error('Missing RESEND_API_KEY. Copy .env.example → .env.local and set your Resend API key.');
  process.exit(1);
}

async function sendResendTest() {
  const text = [
    'Event: visit_test',
    `Time (UTC): ${new Date().toISOString()}`,
    'This is a manual test from scripts/test-visit-notify.mjs.',
    'If you received this, Resend + NOTIFY_EMAIL are configured correctly.',
    `Site: ${siteUrl}`
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: 'Portfolio · visit_test · setup check',
      text
    })
  });

  const body = await response.text();
  if (!response.ok) {
    console.error('Resend API error:', response.status, body);
    process.exit(1);
  }
  console.log('Resend test email sent to', to);
  try {
    console.log('Response:', JSON.parse(body));
  } catch {
    console.log('Response:', body);
  }
}

async function pingLiveApi() {
  const payload = {
    event: 'visit_test',
    href: siteUrl,
    referrer: 'scripts/test-visit-notify.mjs',
    lang: 'en',
    screen: 'test',
    tz: 'UTC'
  };

  const response = await fetch(`${siteUrl}/api/visit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Origin: siteUrl,
      Referer: `${siteUrl}/`
    },
    body: JSON.stringify(payload)
  });

  console.log('Live POST /api/visit →', response.status, response.statusText || '');
  if (response.status === 204) {
    console.log('Server accepted the visit ping. Check Gmail for "Portfolio · visit_test" (needs Vercel env vars).');
  }
}

await sendResendTest();
await pingLiveApi();