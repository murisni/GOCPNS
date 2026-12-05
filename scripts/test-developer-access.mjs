import assert from 'node:assert/strict';
import worker from '../worker/worker.js';

const kv = new Map();
const origin = 'https://study.example.test';
const owner = 'private_owner';
const pin = '123456';
const oldProgress = { cpns_lesson_v1: { lesson: { at: 1, done: { 0: true } } } };
const privateContent = { version: 1, topics: [{ id: 'example-private-topic' }] };
const env = {
  ALLOWED_ORIGIN: origin,
  AKUN: {
    async get(key, type) {
      const value = kv.get(key);
      return type === 'json' && value ? JSON.parse(value) : value ?? null;
    },
    async put(key, value, options) {
      if (key.startsWith('dev-session:')) assert.equal(options.expirationTtl, 30 * 86400);
      kv.set(key, value);
    },
    async delete(key) { kv.delete(key); }
  }
};
kv.set('developer:content', JSON.stringify(privateContent));

async function request(action, params, from = origin) {
  const response = await worker.fetch(new Request('https://worker.example.test', {
    method: 'POST',
    headers: { Origin: from, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, username: owner, ...params })
  }), env);
  assert.match(response.headers.get('Cache-Control'), /no-store/);
  return { status: response.status, body: await response.json() };
}

const existing = await request('register', { pin, data: oldProgress });
assert.equal(existing.status, 200);
env.DEVELOPER_USERNAME = owner;
env.DEVELOPER_ACCESS_KEY = 'fixture-key-for-developer-testing-only';
const credentials = { pin, accessKey: env.DEVELOPER_ACCESS_KEY };
assert.equal((await request('login', { pin })).status, 403);
assert.equal((await request('register', { pin })).status, 403);
assert.equal((await request('push', { token: existing.body.token, data: {} })).status, 401);
assert.equal((await request('developer_login', { pin, role: 'Developer' })).status, 401);
assert.equal((await request('developer_login', { ...credentials, pin: '654321' })).status, 401);
assert.equal((await request('developer_login', credentials, 'https://other.example.test')).status, 403);

const signedIn = await request('developer_login', credentials);
assert.equal(signedIn.status, 200);
assert.deepEqual(signedIn.body.data, oldProgress);
const token = signedIn.body.token;
const authorized = await request('developer_content', { token });
assert.equal(authorized.status, 200);
assert.equal(authorized.body.role, 'Developer');
assert.deepEqual(authorized.body.content, privateContent);
for (const [params, from] of [
  [{ role: 'Developer', token: existing.body.token }, origin],
  [{ token, username: 'another_name' }, origin],
  [{ token }, 'https://other.example.test']
]) {
  const rejected = await request('developer_content', params, from);
  assert.ok([401, 403].includes(rejected.status));
  assert.equal(rejected.body.content, undefined);
}

const newProgress = {
  ...oldProgress,
  cpns_hots_v1: { v: 1, cats: {} },
  cpns_account_drafts_v1: { cpns_exam_draft_v1: { at: 2, value: { idx: 4 } } }
};
assert.equal((await request('push', { token, data: { ...newProgress, role: 'Developer' } })).status, 200);
const otherDevice = await request('developer_login', credentials);
assert.deepEqual(otherDevice.body.data, newProgress);
assert.equal((await request('developer_logout', { token })).status, 200);
assert.equal((await request('developer_content', { token })).status, 401);
env.DEVELOPER_ACCESS_KEY += '-rotated';
assert.equal((await request('developer_content', { token: otherDevice.body.token })).status, 401);

const normal = await request('register', { username: 'regular_user', pin, data: oldProgress });
assert.equal(normal.status, 200);
assert.deepEqual((await request('login', { username: 'regular_user', pin })).body.data, oldProgress);
console.log('Developer access, legacy progress, new device, session revocation and regular account passed.');
