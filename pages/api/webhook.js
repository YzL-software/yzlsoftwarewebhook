export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Only POST allowed' });
  }
  const body = req.body;
  // Basit doğrulama (opsiyonel)
  const secret = process.env.WEBHOOK_SECRET;
  if (secret && req.headers['x-webhook-secret'] !== secret) {
    return res.status(401).json({ error: 'Invalid secret header' });
  }

  global.webhookData = global.webhookData || [];
  global.webhookData.unshift({
    id: Date.now().toString(),
    time: new Date().toISOString(),
    body
  });
  // limit
  if (global.webhookData.length > 200) global.webhookData.length = 200;

  console.log('Received webhook:', body);
  res.status(200).json({ ok: true });
}
