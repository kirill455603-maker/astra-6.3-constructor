import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createCanvas, loadImage, Path2D } from '@napi-rs/canvas'
import { draw } from '../src/scene.js'
import { examples, plan } from '../src/story.js'

test('Example frames are seekable out of order without stale transforms or state', async () => {
  globalThis.Path2D = Path2D
  const images = await Promise.all(['street', 'town'].map((n) => loadImage('assets/' + n + '.webp')))
  const canvas = createCanvas(720, 1280)
  const ctx = canvas.getContext('2d')
  for (const story of Object.values(examples)) {
    const beats = plan(story)
    draw(ctx, images, beats, 0)
    const first = Buffer.from(canvas.data())
    for (const beat of beats) {
      draw(ctx, images, beats, Math.floor((beat.start + beat.end) / 2))
      draw(ctx, images, beats, beat.end - 1)
    }
    assert.ok(!first.equals(canvas.data()))
    draw(ctx, images, beats, 0)
    assert.ok(first.equals(canvas.data()))
  }
})
