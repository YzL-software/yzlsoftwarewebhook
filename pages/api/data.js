export default function handler(req, res) {
  global.webhookData = global.webhookData || [];
  res.status(200).json(global.webhookData);
}
