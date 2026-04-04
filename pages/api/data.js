import { Redis } from '@upstash/redis';
const redis = Redis.fromEnv();
const ALLOWED = ['txns', 'cats', 'pays'];
const PFX = 'tk:';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    if (req.method === 'GET') {
      const { key } = req.query;
      if (!ALLOWED.includes(key)) return res.status(400).json({ error: 'invalid key' });
      const data = await redis.get(PFX + key);
      return res.status(200).json({ data: data || null });
    }
    if (req.method === 'POST') {
      const { key, value } = req.body;
      if (!ALLOWED.includes(key)) return res.status(400).json({ error: 'invalid key' });
      await redis.set(PFX + key, value);
      return res.status(200).json({ ok: true });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
