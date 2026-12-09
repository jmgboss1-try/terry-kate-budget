import { Redis } from '@upstash/redis';

// 저장소 접속 정보: Vercel 연동 이름이 바뀌어도 찾도록
// UPSTASH_REDIS_REST_URL / KV_REST_API_URL / <접두사>_KV_REST_API_URL (예: TK_KV_REST_API_URL) 모두 지원
const env = process.env;
const pick = (names) => {
  for (const n of names) if (env[n] && env[n].trim()) return env[n].trim();
  const k = Object.keys(env).find(k => names.some(n => k.endsWith('_' + n)) && env[k] && env[k].trim());
  return k ? env[k].trim() : '';
};
const url = pick(['UPSTASH_REDIS_REST_URL', 'KV_REST_API_URL']).replace(/^["']|["']$/g, '').replace(/\/+$/, '');
const token = pick(['UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_TOKEN']).replace(/^["']|["']$/g, '');
const redis = url && token ? new Redis({ url, token }) : null;

const ALLOWED = ['txns', 'cats', 'pays'];
const PFX = 'tk:';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (!redis) return res.status(503).json({ error: 'storage not configured' });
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
    console.error('[storage]', err.message);
    res.status(500).json({ error: err.message });
  }
}
