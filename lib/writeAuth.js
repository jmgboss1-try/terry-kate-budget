// 저장(POST) 요청 확인용 — 서버에만 있는 비밀번호(BUDGET_WRITE_KEY)와 비교한다.
// 비밀번호가 설정되지 않았으면 저장을 모두 막는다(안전한 쪽으로 실패).
const crypto = require('crypto');

const HEADER = 'x-budget-key';

function readExpectedKey(env) {
  const v = (env && env.BUDGET_WRITE_KEY) || '';
  return v.trim().replace(/^["']|["']$/g, '');
}

// 길이가 달라도 비교 시간이 같도록 해시끼리 비교
function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

// 결과: { ok: true } 또는 { ok: false, status, error }
function checkWrite(expected, provided) {
  if (!expected) return { ok: false, status: 503, error: 'write key not configured' };
  // 화면에서는 한글 비밀번호도 보낼 수 있게 encodeURIComponent로 보낸다
  let given = typeof provided === 'string' ? provided : '';
  try { given = decodeURIComponent(given); } catch { /* 그대로 비교 */ }
  given = given.trim();
  if (!given || !safeEqual(given, expected)) return { ok: false, status: 401, error: 'unauthorized' };
  return { ok: true };
}

// 저장할 값의 모양 확인: 내역·결제수단은 배열, 카테고리는 객체
function validValue(key, value) {
  if (key === 'txns' || key === 'pays') return Array.isArray(value);
  if (key === 'cats') return !!value && typeof value === 'object' && !Array.isArray(value);
  return false;
}

module.exports = { HEADER, readExpectedKey, checkWrite, validValue };
