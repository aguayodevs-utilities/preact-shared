import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { HttpError, httpGet } from '../src/helpers/httpGet.ts';

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const stubFetch = (body, status = 200) => {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response(body, { status });
  };
  return calls;
};

test('returns the parsed JSON body', async () => {
  stubFetch('{"user":{"name":"ana"}}');
  assert.deepEqual(await httpGet('/session'), { user: { name: 'ana' } });
});

test('passes credentials through and asks for JSON', async () => {
  const calls = stubFetch('{}');
  await httpGet('/session', { credentials: 'include' });
  assert.equal(calls[0].init.credentials, 'include');
  assert.match(calls[0].init.headers.Accept, /application\/json/);
});

test('rejects on a non-2xx status', async () => {
  stubFetch('{"error":"nope"}', 401);
  await assert.rejects(httpGet('/session'), (error) => error instanceof HttpError && error.status === 401);
});

test('rejects when the body is not JSON', async () => {
  stubFetch('<html>login</html>');
  await assert.rejects(httpGet('/session'), SyntaxError);
});
