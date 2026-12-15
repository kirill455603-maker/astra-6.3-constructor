import { FPS, SECONDS } from './story.js'

export const rate = 48000
// Deterministic PCM synthesis: the preview and the encoder use the same samples.
export function score(beats) {
  const out = new Float32Array(rate * SECONDS)
  let seed = 217
  function sound(at, len, from, to, volume, kind = 'bell') {
    let phase = 0,
      noise = 0
    const n = Math.floor(len * rate),
      start = Math.round(at * rate)
    for (let i = 0; i < n && start + i < out.length; i++) {
      const u = i / n,
        freq = from + (to - from) * u
      phase += (Math.PI * 2 * freq) / rate
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      noise += (seed / 2147483648 - 1 - noise) * Math.min(0.99, (freq / rate) * 6)
      const wave =
        kind === 'noise'
          ? noise * 2
          : Math.sin(phase) + 0.26 * Math.sin(2.003 * phase) + 0.11 * Math.sin(3.99 * phase)
      const env = kind === 'bell' ? Math.exp(-5 * u) : Math.sin(Math.PI * u) ** 0.7
      out[start + i] += volume * wave * env * Math.min(1, i / 155, (n - i) / 450)
    }
  }
  function note(t, f, v = 0.15, l = 0.63) {
    sound(t, l, f, f, v)
  }
  function melody(t, notes, gap = 0.17, v = 0.15) {
    notes.forEach((f, i) => note(t + gap * i, f, v))
  }
  for (const b of beats) {
    const t = b.start / FPS,
      d = (b.end - b.start) / FPS
    if (b.place === 'snow') sound(t, d, 360, 600, 0.028, 'noise')
    const whoosh = (p = 0.2) => sound(t + d * p, 0.3, 140, 1700, 0.12, 'noise')
    const thud = (p) => {
      sound(t + d * p, 0.15, 144, 42, 0.35)
      sound(t + d * p, 0.14, 2200, 140, 0.19, 'noise')
    }
    switch (b.action) {
      case 'cold':
        for (let i = 0; i < d * 8; i++) sound(t + i / 8, 0.075, 2500, 170, 0.15, 'noise')
        for (let i = 0; i < 8; i++) note(t + d * 0.62 + i * d * 0.045, 670 + (i % 2) * 245, 0.1, 0.11)
        break
      case 'idea':
        note(t + 0.07, 1568, 0.32, 1.3)
        note(t + 0.07, 2349, 0.17, 1)
        break
      case 'walk':
      case 'run':
        for (let i = 0, n = b.action === 'walk' ? 6 : 8; i < n; i++) thud((i + 0.25) / n)
        break
      case 'slap':
        whoosh(0.15)
        thud(0.4)
        sound(t + d * 0.4, 0.15, 6500, 1100, 0.38, 'noise')
        break
      case 'angry':
        sound(t, 0.47, 98, 152, 0.24, 'voice')
        sound(t, 0.53, 500, 1650, 0.15, 'noise')
        break
      case 'car':
        thud(0.02)
        for (let i = 0; i < Math.floor(d / 0.5); i++) {
          sound(t + i * 0.5, 0.26, 580, 1050, 0.135, 'voice')
          sound(t + i * 0.5 + 0.25, 0.26, 1050, 580, 0.13, 'voice')
        }
        break
      case 'jump':
      case 'fall':
        sound(t + 0.06, d * 0.45, 300, 1390, 0.13, 'voice')
        thud(b.action === 'fall' ? 0.48 : 0.83)
        if (!b.land) melody(t + d * 0.46, [784, 988, 1175, 1568], 0.105)
        break
      case 'sleep':
        melody(t, [262, 330, 392, 494, 587, 784], 0.14, 0.12)
        sound(t + 0.4, d * 0.5, 520, 260, 0.07, 'noise')
        break
      case 'give':
        whoosh(0.32)
        melody(t + d * 0.63, [523, 659, 784, 1047], 0.11)
        break
      case 'see':
      case 'shock':
        sound(t, 0.23, 245, 701, 0.17, 'voice')
        note(t + 0.18, 930)
        break
      case 'joy':
      case 'dance':
      case 'smile':
        melody(t, [392, 523, 659, 784, 659, 1047], 0.15)
        break
      case 'sad':
        melody(t, [330, 294, 247, 196], 0.35)
        break
      case 'eat':
        for (let i = 0; i < 3; i++) sound(t + i * 0.38, 0.24, 4000, 700, 0.15, 'noise')
        break
      case 'find':
        melody(t + d * 0.46, [659, 880, 1319], 0.12)
        break
      default:
        note(t, 392, 0.08)
    }
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * 1.3) * Math.min(1, (out.length - i) / 3200)
  return out
}
export function audioBuffer(beats) {
  const buffer = new AudioBuffer({ sampleRate: rate, length: rate * SECONDS, numberOfChannels: 1 })
  buffer.copyToChannel(score(beats), 0)
  return buffer
}
