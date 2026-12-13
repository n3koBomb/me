import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './index.js';

test('serves an asset with its content type and security headers', async () => {
  const request = new Request('https://portfolio.example/styles.css');
  const env = { ASSETS: { fetch: async (received) => {
    assert.equal(received, request);
    return new Response('body { margin: 0; }', { headers: { 'Content-Type': 'text/css', ETag: 'test' } });
  } } };
  const response = await worker.fetch(request, env);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'body { margin: 0; }');
  assert.equal(response.headers.get('Content-Type'), 'text/css');
  assert.equal(response.headers.get('ETag'), 'test');
  assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.match(response.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
});

test('preserves the custom 404 response instead of returning the homepage', async () => {
  const env = { ASSETS: { fetch: async () => new Response('Not found', { status: 404 }) } };
  const response = await worker.fetch(new Request('https://portfolio.example/missing'), env);
  assert.equal(response.status, 404);
  assert.equal(await response.text(), 'Not found');
});

test('HEAD has no response body and retains asset headers', async () => {
  const env = { ASSETS: { fetch: async () => new Response('Hello', { headers: { 'Content-Type': 'text/html' } }) } };
  const response = await worker.fetch(new Request('https://portfolio.example/', { method: 'HEAD' }), env);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '');
  assert.equal(response.headers.get('Content-Type'), 'text/html');
});

test('rejects write methods without calling the asset binding', async () => {
  const env = { ASSETS: { fetch: async () => assert.fail('must not fetch assets') } };
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    const response = await worker.fetch(new Request('https://portfolio.example/', { method }), env);
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('Allow'), 'GET, HEAD');
  }
});
