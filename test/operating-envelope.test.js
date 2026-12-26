import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequest } from '../functions/operating-envelope.js';

const latest = 'https://github.com/wnbotoo/sailens-app/releases/latest';
const platform = 'wnbotoo/sailens-android';
const request = (query = '', method = 'GET') =>
  onRequest({ request: new Request(`https://sailens.com/operating-envelope/${query}`, { method }) });

function manifest(commit) {
  return {
    applicationId: 'com.sailens',
    channel: 'github',
    source: { repository: 'wnbotoo/sailens-app', platformRepository: platform, platformCommit: commit },
  };
}

test('the same link follows each published platform pin and selects a translated document', async (t) => {
  let pin = 'a'.repeat(40);
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(manifest(pin)));
  for (const [query, suffix, method] of [
    ['', '', 'GET'],
    ['?lang=zh', '.zh-CN', 'GET'],
    ['?lang=ja', '', 'HEAD'],
    ['?lang=../../other', '', 'GET'],
    ['', '', 'GET'],
  ]) {
    const res = await request(query, method);
    assert.equal(fetch.mock.calls.at(-1).arguments[0], `${latest}/download/release-manifest.json`);
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('location'),
      `https://github.com/${platform}/blob/${pin}/docs/guidance-operating-envelope${suffix}.md`);
    pin = 'b'.repeat(40);
  }
});

test('missing or invalid release data goes to the public release notes', async (t) => {
  const good = manifest('1'.repeat(40));
  const fetch = t.mock.method(globalThis, 'fetch');
  for (const reply of [
    () => Promise.reject(new DOMException('Timeout', 'TimeoutError')),
    () => new Response(null, { status: 404 }),
    () => new Response('not JSON'),
    () => Response.json({}),
    () => Response.json({ ...good, applicationId: 'com.sailens.reference' }),
    () => Response.json({ ...good, channel: 'debug' }),
    () => Response.json({ ...good, source: { ...good.source, repository: 'other/repo' } }),
    () => Response.json({ ...good, source: { ...good.source, platformRepository: 'other/repo' } }),
    () => Response.json(manifest('main')),
    () => Response.json(manifest('../another/document')),
    () => Response.json(manifest(['a'.repeat(40)])),
  ]) {
    fetch.mock.mockImplementationOnce(reply);
    const res = await request('?lang=zh');
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('location'), latest);
  }
  assert.equal((await request('', 'POST')).status, 405);
});
