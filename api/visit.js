let processVisitNotification;

module.exports = async (req, res) => {
  if (!processVisitNotification) {
    ({ processVisitNotification } = await import('../lib/visit-notify.mjs'));
  }

  const body = req.body;
  const serializedBody =
    typeof body === 'string' || body === undefined ? body : JSON.stringify(body);

  const { status } = await processVisitNotification({
    method: req.method,
    headers: req.headers,
    body: serializedBody,
    env: process.env
  });

  res.status(status).end();
};