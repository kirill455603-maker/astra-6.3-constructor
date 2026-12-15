import test from 'node:test'
import assert from 'node:assert/strict'
import { generate } from '../src/omni.js'

test('Omni requests exactly one setup and one extension, with the right context', async (t) => {
  const requests = []
  t.mock.method(globalThis, 'fetch', async (url, settings) => {
    const data = JSON.parse(settings.body)
    requests.push(data)
    assert.equal(url, 'https://generativelanguage.googleapis.com/v1beta/interactions')
    assert.ok(!settings.body.includes('my-test-key'))
    assert.match(data.input, /В небе робот/)
    assert.equal(settings.headers['x-goog-api-key'], 'my-test-key')
    assert.equal(data.response_format.aspect_ratio, '9:16')
    assert.equal(data.response_format.duration, '10s')
    return Response.json({
      id: 'job-' + requests.length,
      steps: [{ type: 'model_output', content: [{ type: 'video', data: 'AAEC' }] }],
    })
  })
  const parts = await generate('В небе робот', 'my-test-key', () => {})
  assert.equal(parts.length, 2)
  assert.equal(requests.length, 2)
  assert.equal(requests[1].previous_interaction_id, 'job-1')
  assert.equal(requests[1].generation_config.video_config.task, 'extend')
  assert.deepEqual([...parts[0]], [0, 1, 2])
})
test('Prevent paid calls without key and do not retry an error', async (t) => {
  const api = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 429 }))
  await assert.rejects(
    generate('В небе робот', ' ', () => {}),
    /ключ/,
  )
  assert.equal(api.mock.calls.length, 0)
  await assert.rejects(
    generate('В небе робот', 'fixture', () => {}),
    /429/,
  )
  assert.equal(api.mock.calls.length, 1)
})
