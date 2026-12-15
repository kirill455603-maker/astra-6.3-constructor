import {
  Output,
  BufferTarget,
  Mp4OutputFormat,
  CanvasSource,
  AudioBufferSource,
  canEncodeAudio,
  canEncodeVideo,
  Input,
  BufferSource,
  MP4,
  CanvasSink,
} from 'mediabunny'
import { registerAacEncoder } from '@mediabunny/aac-encoder'
import { FPS, FRAMES, SECONDS } from './story.js'
import { draw } from './scene.js'
import { rate } from './audio.js'
import { generate } from './omni.js'

async function open(bytes) {
  const input = new Input({ source: new BufferSource(bytes), formats: [MP4] })
  const track = await input.getPrimaryVideoTrack()
  if (!track) throw Error('В ответе Gemini нет видеодорожки.')
  return {
    input,
    track,
    bytes,
    duration: await track.computeDuration(),
    start: await track.getFirstTimestamp(),
  }
}

// An extension may contain the entire movie or just the appended clip.
async function cloudSource(story, key, progress) {
  const clips = await Promise.all((await generate(story, key, progress)).map(open))
  const parts = clips[1].duration > 15 ? [clips[1]] : clips
  const buffer = new AudioBuffer({ length: rate * SECONDS, sampleRate: rate, numberOfChannels: 2 })
  const decoder = new OfflineAudioContext(2, rate * SECONDS, rate)
  const length = SECONDS / parts.length
  for (const [index, part] of parts.entries()) {
    if (Math.abs(part.duration - length) > 0.55) throw Error('Неожиданная длительность ответа Gemini.')
    const pcm = await decoder.decodeAudioData(part.bytes.slice().buffer)
    for (let ch = 0; ch < 2; ch++)
      buffer.copyToChannel(
        pcm.getChannelData(ch % pcm.numberOfChannels).subarray(0, rate * length),
        ch,
        index * rate * length,
      )
  }
  async function* frames() {
    for (const { track, duration, start } of parts) {
      const sink = new CanvasSink(track, { width: 720, height: 1280, fit: 'cover', poolSize: 2 })
      const times = Array.from({ length: FPS * length }, (_, i) =>
        Math.max(start, Math.min(duration - 0.001, i / FPS)),
      )
      for await (const sample of sink.canvasesAtTimestamps(times)) {
        if (!sample) throw Error('Не удалось декодировать кадр Gemini.')
        yield sample.canvas
      }
    }
  }
  return { buffer, frames: frames(), close: () => clips.forEach((clip) => clip.input.dispose()) }
}

export async function render({ beats, art, buffer, story, key, progress }) {
  if (
    !globalThis.VideoEncoder ||
    !(await canEncodeVideo('avc', { width: 720, height: 1280, bitrate: 4800000 }))
  )
    throw Error('Для H.264 откройте файл в актуальном Chrome или Edge с поддержкой WebCodecs.')
  if (!(await canEncodeAudio('aac'))) registerAacEncoder()
  const canvas = document.createElement('canvas')
  canvas.width = 720
  canvas.height = 1280
  const ctx = canvas.getContext('2d', { alpha: false })
  const output = new Output({ format: new Mp4OutputFormat(), target: new BufferTarget() })
  const video = new CanvasSource(canvas, { codec: 'avc', bitrate: 4800000, keyFrameInterval: 1 })
  const audio = new AudioBufferSource({ codec: 'aac', bitrate: 128000 })
  output.addVideoTrack(video, { frameRate: FPS })
  output.addAudioTrack(audio)
  const cloud = key !== undefined ? await cloudSource(story, key, progress) : null
  try {
    await output.start()
    await audio.add(cloud?.buffer ?? buffer)
    audio.close()
    for (let f = 0; f < FRAMES; f++) {
      if (cloud) ctx.drawImage((await cloud.frames.next()).value, 0, 0)
      else draw(ctx, art, beats, f)
      await video.add(f / FPS, 1 / FPS)
      if (f % 6 === 0) progress('Экспорт · ' + Math.floor((f * 100) / FRAMES) + '%')
    }
    video.close()
    await output.finalize()
    return new Blob([output.target.buffer], { type: 'video/mp4' })
  } finally {
    cloud?.close()
  }
}
