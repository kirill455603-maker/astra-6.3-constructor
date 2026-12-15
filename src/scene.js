import {
  begin,
  c,
  at,
  end,
  oval,
  path,
  stroke,
  ink,
  ivory,
  sin,
  cos,
  PI,
  mix,
  clamp,
  ease,
  pop,
  light,
  sparkle,
} from './draw.js'
import { actor, animal } from './actor.js'
import { car, prop, bulb } from './props.js'
import { FPS } from './story.js'

const views = {
  snow: [0, 0, 0, 0.32],
  bakery: [0, 1, 0, 0.47],
  park: [1, 0, 0, 0.54],
  home: [1, 1, 0, 0.42],
  jail: [1, 0, 1, 0.6],
  town: [1, 1, 1, 0.58],
}
function backdrop(art, place, pan) {
  const [id, col, row, center] = views[place],
    h = id ? 512 : 1024
  const w = ((h - 6) * 9) / 16,
    left = clamp(center + pan * (id ? 0.27 : 0.64))
  c.drawImage(art[id], 768 * col + 3 + (762 - w) * left, h * row + 3, w, h - 6, 0, 0, 360, 640)
  c.fillStyle = '#1213311e'
  c.fillRect(0, 0, 360, 640)
}
function snow(t, near) {
  for (let i = 0; i < (near ? 45 : 175); i++) {
    const r = 1 + sin(7 * i) * 0.68 + (near ? 1 : 0)
    const x = (600 + 457.7 * i + 16 * cos(t * 1.6 + i) - t * r * 7) % 400
    const y = (i * 101.3 + t * (52 + 29 * r)) % 680
    oval(x - 20, y - 20, r, r, near ? '#fffafaad' : '#f5fcffd4')
    if (near) oval(x - 20, y - 20, r * 1.65, r * 1.65, '#ffffff33')
  }
}
function stars(x, y, t, k) {
  for (let i = 0; i < 9; i++) {
    const a = 2.4 * i + t
    sparkle(x + cos(a) * 86, y + sin(a) * 40, (6 + 4 * sin(8 * t + i)) * k, a)
  }
}
function impact(x, y, s) {
  at(x, y, 0.1, s)
  path(
    'M-61 -17 L-26 -21 L-34 -61 L-8 -31 L12 -67 L21 -26 L64 -39 L40 -4 L61 10 L28 16 L42 58 L5 32 L-22 60 L-23 23 L-68 23 L-37 -4Z',
    '#ffdc28',
    3,
  )
  sparkle(0, 0, 32, 0.5, 'white')
  end()
}
function mattress() {
  at(180, 495)
  path('M-150 -36 H148 V36 H132 V-9 H-132 V36 H-150Z', '#5a3934', 3)
  path('M-157 -29 Q-169 -82 -137 -85 H141 Q168 -80 155 -30Z', ivory, 3)
  path('M-157 -77 Q-29 -92 52 -83 Q61 -56 49 -17 Q-49 -7 -161 -16Z', '#517d9a', 2)
  path('M-159 -28 Q-71 -20 51 -28 M-159 -34 Q-76 -28 50 -34', null, 2, '#90bcc5')
  oval(97, -85, 63, 19, ivory, 2)
  end()
}
function meal(b, u, t) {
  const arriving = b.action === 'give'
  const sit = arriving ? ease(u, 0.61, 1) : 1
  const slide = arriving ? ease(u, 0.18, 0.81) : 1
  mattress()
  at(116 + 90 * sit, 389 + 31 * sit, 0, 1, 1)
  // Rotate about the hips as the sleeper sits up.
  at(0, 0, (1 - sit) * 1.5)
  actor(b.hero, 0, 82, 0.94, 1, sit < 0.15 ? 'sleep' : arriving ? 'shock' : b.action, t, u, 0, 1)
  end()
  end()
  if (arriving && u < 0.65) bubbles(271, 311, t)
  const x = mix(-91, 133, slide)
  oval(x, 573, 91, 16, '#1f162977')
  at(x, 554)
  path('M-67 -16 H67 L87 10 L76 21 H-76 L-87 10Z', '#9a9290', 3)
  path('M-63 -10 H63 L76 8 H-76Z', '#564b50')
  prop('food', 0, -11, 1.3, t)
  end()
  if (!arriving) stars(x, 522, t, sin(PI * u))
  if (arriving && b.place === 'jail') {
    at(-152 + 147 * (ease(u, 0, 0.2) - ease(u, 0.63, 0.94)), 0)
    for (let i = 0; i < 5; i++)
      stroke(
        [
          [17 + i * 29, 0],
          [17 + i * 29, 337],
        ],
        '#242235',
        11,
      )
    path('M0 307 H150 V640 H0Z M15 470 V594 H137 V470Z', '#29283a', 5)
    path('M12 468 H139 V477 H12Z M6 320 H142', '#6e6770', 2)
    for (let i = 0; i < 5; i++) oval(17 + i * 29, 337, 4, 4, '#696575', 1)
    end()
  }
}
function bubbles(x, y, t) {
  for (let i = 0; i < 3; i++) {
    const f = (t * 0.7 + i / 3) % 1
    at(x + 25 * f, y - 69 * f, -0.2, 0.45 + f)
    c.globalAlpha = sin(f * PI)
    path('M-8 -10 H9 L-7 9 H10', null, 4, ink)
    end()
  }
}
export function draw(ctx, art, beats, frame) {
  begin(ctx)
  const index = beats.findIndex((b) => b.end > frame)
  const b = beats[index],
    prev = beats[index - 1],
    next = beats[index + 1]
  const { place, action: a, hero, friend, prop: item, held, start, end: stop } = b
  const u = (frame - start) / (stop - start),
    t = frame / FPS
  const second = friend && b.actor === friend,
    duo = !!friend,
    pet = animal(friend)
  const moving = a === 'walk' || a === 'run',
    travel = moving && next && next.place !== place
  const rest = a === 'sleep' || b.land
  const pan = (rest || b.bedside) && place === 'jail' ? -2.4 : moving ? 2 * u - 1 : a === 'car' ? u : 0
  backdrop(art, place, pan)
  if (place === 'snow') snow(t, false)
  if (b.bedside) {
    meal(b, u, t)
    return
  }
  if (a === 'car') {
    car(
      mix(134, 375, ease(u, 0.26, 1)),
      526 - 129 * u,
      1.05 - 0.84 * ease(u, 0.24, 1),
      t,
      friend === 'police' || hero === 'police',
    )
    if (place === 'snow') snow(t, true)
    return
  }
  const later = next?.action === 'idea' ? beats[index + 2] : next
  if (!duo && later?.place === place && later.friend === 'police' && later.action === 'walk') {
    oval(290, 366, 33, 6, '#28122944')
    actor('police', 290, 366, 0.47, -1, 'wait', t + 0.32, u)
  }
  const bounce = clamp(sin(PI * ease(u, 0.09, 0.91)))
  const jump = a === 'jump' ? bounce * 124 : a === 'joy' ? 22 * Math.abs(sin(t * 8)) : 0
  const hit = a === 'slap' ? ease(u, 0.24, 0.41) - ease(u, 0.47, 0.77) : 0
  const landing = b.land ? ease(u, 0.24, 0.87) : a === 'sleep' ? 1 : 0
  const enter = prev && prev.place !== place && !moving && !rest ? ease(u, 0, 0.24) : 1
  const x1 = moving && !second ? mix(travel ? -17 : 48, travel ? 434 : duo ? 92 : 183, u) : duo ? 92 : 158
  const x = mix(x1 - 49 * (1 - enter) + 35 * hit, 39, landing)
  const y = mix(524, 387, landing) - (second && !b.both ? 0 : jump)
  const s = mix(duo ? 1.03 : 1.26, 0.94, landing)
  const fx = duo ? (moving && !travel ? mix(second ? 400 : 337, 265, u) : 265) + hit * 22 : 405
  const fy = 522 - (second || b.both ? jump : 0)
  const fs = pet ? 0.64 : 1.06
  const left = b.both || !second,
    right = b.both || second
  const reply =
    hit > 0.3
      ? 'shock'
      : a === 'angry'
        ? 'shock'
        : a === 'give' && u > 0.45
          ? 'smile'
          : a === 'joy' || a === 'jump'
            ? 'smile'
            : 'wait'
  // Camera pushes in on reactions. Movement, light and gestures use the same timeline as the foley.
  const zoom = 1 + (moving || rest ? 0 : (duo ? 0.047 : 0.106) * ease(u))
  at(180, 338, 0, zoom)
  c.translate(-180, -338)
  if (rest) mattress()
  if (!rest) oval(x, 524, 72 * s - jump * 0.22, 11 * s, '#28122950')
  if (duo) oval(fx, 523, 69 * fs, 10 * fs, '#28122950')
  const fall = a === 'fall' ? ease(u, 0.14, 0.53) * 1.48 : 0
  const pose = landing > 0.65 ? 'sleep' : enter < 0.99 ? 'walk' : left ? a : reply
  const handover = ease(u, 0.3, 0.76)
  const giver = b.incoming ? 1 - handover : handover
  const stretch = a === 'give' ? 1 - 0.62 * giver : a === 'slap' ? hit : held || a === 'eat' ? 1 : 0
  const otherHand =
    duo &&
    actor(
      friend,
      fx,
      fy,
      fs,
      -1,
      right ? a : reply,
      t + 0.3,
      u,
      a === 'give' ? 0.38 + 0.62 * giver : 0,
      pet ? -1 : 0,
      -hit * 0.26,
    )
  const mainHand = actor(
    hero,
    x - (fall ? 90 : 0),
    y,
    s,
    1,
    pose,
    t,
    enter < 0.99 ? enter : u,
    stretch,
    pet || a === 'find' ? 1 : a === 'idea' ? -0.8 : 0,
    landing * 1.5 + fall,
  )
  if (a === 'cold') {
    for (let i = 0; i < 3; i++) {
      const v = (t * 1.4 + i * 0.06) % 1
      oval(
        x + 43 + 72 * v,
        y - 196 * s - 41 * v,
        5 + 16 * v,
        4 + 12 * v,
        'rgba(250,254,255,' + 0.48 * sin(v * PI) + ')',
      )
    }
  }
  if (a === 'idea')
    bulb(second ? fx : x + 30, second ? fy - fs * 355 : y - s * 344, pop(u * 3) * clamp((1 - u) * 7), t)
  if (a === 'shock' || a === 'see') {
    const cx = second ? fx : x,
      cy = second ? fy - fs * 304 : y - s * 304
    at(cx, cy, 0, pop(u * 2))
    for (let i = -1; i <= 1; i++)
      stroke(
        [
          [i * 16, -4],
          [i * 26, i === 0 ? -33 : -23],
        ],
        '#ffe46d',
        5,
      )
    end()
  }
  if (a === 'slap' && u > 0.36 && u < 0.6) impact(x + 86, y - 211, sin(((u - 0.36) * PI) / 0.24))
  if (a === 'jump' || a === 'joy' || a === 'dance' || a === 'fall') {
    if (left) stars(x + landing * 190, y - (landing > 0.5 ? 65 : 276) * s, t, bounce)
    if (right) stars(fx, fy - 263 * fs, t, bounce)
  }
  if (landing > 0.7) bubbles(271, 311, t)
  end()
  const [handX, wristY] = mainHand,
    handY = wristY - 12
  if (a === 'give') {
    const [targetX, targetY] = otherHand || [430, 479]
    const v = ease(u, 0.4, 0.66),
      p = b.incoming ? 1 - v : v
    prop(item, mix(handX, targetX, p), mix(handY, targetY - 12, p) - 14 * sin(PI * p), 0.87, t)
    if (v > 0.95)
      stars(b.incoming ? handX : targetX, b.incoming ? handY : targetY, t, sin(PI * ease(u, 0.7, 1)))
  } else if (a === 'find' && item) {
    const v = ease(u, 0.22, 0.33)
    const [px, py] = second ? otherHand : mainHand
    const sx = mix(second ? fx - 65 : x + 60, px, v),
      sy = mix(499, py - 6, v)
    prop(item, sx, sy, 0.9, t)
    stars(sx, sy, t, 1 - v)
  } else if (a === 'eat') prop(item, x + 37, y - 181 * s, 1 - u, t)
  else if (held && !rest) prop(held, handX, handY, 0.9, t)
  if (place === 'snow') snow(t, true)
}
