const test = require('node:test');
const assert = require('node:assert');
const { checkWrite, readExpectedKey, validValue, HEADER } = require('../lib/writeAuth');

test('비밀번호가 설정되지 않으면 저장을 막는다 (503)', () => {
  assert.deepStrictEqual(checkWrite('', 'anything'), { ok: false, status: 503, error: 'write key not configured' });
  assert.strictEqual(readExpectedKey({}), '');
  assert.strictEqual(readExpectedKey({ BUDGET_WRITE_KEY: '   ' }), '');
});

test('비밀번호가 없거나 틀리면 401', () => {
  assert.strictEqual(checkWrite('s3cret', undefined).status, 401);
  assert.strictEqual(checkWrite('s3cret', '').status, 401);
  assert.strictEqual(checkWrite('s3cret', 's3cre').status, 401);
  assert.strictEqual(checkWrite('s3cret', 's3cret-extra').status, 401);
  assert.strictEqual(checkWrite('s3cret', ['s3cret']).status, 401);
});

test('맞는 비밀번호면 통과 (앞뒤 공백·따옴표 무시)', () => {
  assert.deepStrictEqual(checkWrite('s3cret', 's3cret'), { ok: true });
  assert.deepStrictEqual(checkWrite('s3cret', ' s3cret '), { ok: true });
  assert.strictEqual(readExpectedKey({ BUDGET_WRITE_KEY: '"s3cret"' }), 's3cret');
  // 화면은 encodeURIComponent로 보냄 — 한글·기호 비밀번호도 맞아야 함
  assert.deepStrictEqual(checkWrite('우리집 가계부!', encodeURIComponent('우리집 가계부!')), { ok: true });
  assert.deepStrictEqual(checkWrite('a%b', encodeURIComponent('a%b')), { ok: true });
  assert.strictEqual(checkWrite('우리집', encodeURIComponent('남의집')).status, 401);
});

test('헤더 이름은 소문자 (Node가 헤더를 소문자로 바꿈)', () => {
  assert.strictEqual(HEADER, HEADER.toLowerCase());
});

test('저장 값 모양 확인', () => {
  assert.strictEqual(validValue('txns', []), true);
  assert.strictEqual(validValue('txns', [{ date: '2026-12-01', type: '지출', amount: 1000, user: '나' }]), true);
  assert.strictEqual(validValue('txns', 'oops'), false);
  assert.strictEqual(validValue('txns', null), false);
  assert.strictEqual(validValue('pays', ['현금']), true);
  assert.strictEqual(validValue('cats', { 수입: ['급여'] }), true);
  assert.strictEqual(validValue('cats', []), false);
  assert.strictEqual(validValue('other', []), false);
});
