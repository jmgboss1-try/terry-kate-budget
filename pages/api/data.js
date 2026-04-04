import { kv } from '@vercel/kv';

const KEYS = {
  txns: 'tk:txns',
  cats: 'tk:cats',
  pays: 'tk:pays',
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    if (req.method === 'GET') {
      const { key } = req.query;
      if (!key || !KEYS[key]) return res.status(400).json({ error: 'invalid key' });
      const data = await kv.get(KEYS[key]);
      return res.status(200).json({ data: data || null });
    }

    if (req.method === 'POST') {
      const { key, value } = req.body;
      if (!key || !KEYS[key]) return res.status(400).json({ error: 'invalid key' });
      await kv.set(KEYS[key], value);
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
