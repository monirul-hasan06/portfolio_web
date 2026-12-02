import { processVisitNotification } from '../../lib/visit-notify.mjs';

export async function onRequest(context) {
  const { request, env } = context;
  let body;
  try {
    const text = await request.text();
    body = text || '{}';
  } catch {
    body = '{}';
  }

  const { status } = await processVisitNotification({
    method: request.method,
    headers: request.headers,
    body,
    env
  });

  if (status === 405) return new Response(null, { status: 405 });
  if (status === 400) return new Response(null, { status: 400 });
  return new Response(null, { status: 204 });
}