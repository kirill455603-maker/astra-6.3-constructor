import { createCanvas, loadImage } from '@napi-rs/canvas'
import { access, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawn, execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { draw } from '../src/scene.js'
import { score, rate } from '../src/audio.js'
import { plan, FPS, FRAMES, items, actions, places, roles } from '../src/story.js'
import { Path2D } from '@napi-rs/canvas'
globalThis.Path2D = Path2D

const [file, ...words] = process.argv.slice(2)
if (!file || !words.length) throw Error('npm run render -- OUTPUT.mp4 "Сюжет"')
const beats = plan(words.join(' '))
console.table(
  beats.map((b) => ({
    frame: b.start,
    scene: places[b.place],
    actor: roles[b.actor],
    action: actions[b.action],
    other: roles[b.actor === b.hero ? b.friend : b.hero] || '—',
    prop: items[b.prop] || '—',
    line: b.line,
  })),
)
if (file === '--plan') process.exit(0)
if (beats.every((b) => b.action === 'wait'))
  throw Error('Сюжет не распознан. Уточните действия или используйте Gemini.')
const out = resolve(file)
if (!out.toLowerCase().endsWith('.mp4')) throw Error('Укажите файл .mp4')
if (
  await access(out).then(
    () => true,
    () => false,
  )
)
  throw Error('Этот файл уже существует. Выберите другое имя.')
const art = await Promise.all(['street', 'town'].map((n) => loadImage('assets/' + n + '.webp')))
const temp = await mkdtemp(join(tmpdir(), 'astra-'))
try {
  const pcm = join(temp, 'score.f32')
  await writeFile(pcm, Buffer.from(score(beats).buffer))
  const canvas = createCanvas(720, 1280)
  const ctx = canvas.getContext('2d')
  const ff = spawn(
    'ffmpeg',
    [
      '-v',
      'error',
      '-nostdin',
      '-n',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      '-s',
      '720x1280',
      '-r',
      String(FPS),
      '-i',
      'pipe:0',
      '-f',
      'f32le',
      '-ar',
      String(rate),
      '-ac',
      '1',
      '-i',
      pcm,
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '17',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-movflags',
      '+faststart',
      out,
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  )
  const done = once(ff, 'close')
  try {
    for (let i = 0; i < FRAMES; i++) {
      draw(ctx, art, beats, i)
      if (!ff.stdin.write(canvas.data())) await once(ff.stdin, 'drain')
    }
  } finally {
    ff.stdin.end()
  }
  if ((await done)[0] !== 0) throw Error('Ошибка FFmpeg')
  const { streams } = JSON.parse(
    execFileSync('ffprobe', [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_name,width,height,avg_frame_rate,nb_frames',
      '-of',
      'json',
      out,
    ]),
  )
  if (
    !streams.some(
      (s) =>
        s.codec_name === 'h264' &&
        s.width === 720 &&
        s.height === 1280 &&
        s.avg_frame_rate === '30/1' &&
        Number(s.nb_frames) === FRAMES,
    ) ||
    !streams.some((s) => s.codec_name === 'aac')
  )
    throw Error('Проверка MP4 не прошла.')
  console.log(out, '720 × 1280 · 30 fps · H.264 + AAC · 600 кадров')
} finally {
  await rm(temp, { recursive: true, force: true })
}
