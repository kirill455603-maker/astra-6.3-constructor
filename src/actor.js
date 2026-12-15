import { c, at, end, oval, path, stroke, shade, ink, ivory, sin, cos, PI, ease, mix, clamp } from './draw.js'

const palette = {
  wanderer: ['#796556', '#463d41', '#d34a2c'],
  boy: ['#468db1', '#254368', '#ffc34b'],
  girl: ['#ce4667', '#81264f', '#ffca53'],
  elder: ['#779488', '#344744', '#9b3933'],
  baker: ['#fff8df', '#ba9275', '#cb472d'],
  police: ['#384e72', '#182338', '#daa64a'],
  cat: ['#ffac4f', '#b75a24', '#38b5ac'],
  dog: ['#bf7648', '#834327', '#eb4942'],
}
export const animal = (role) => role === 'cat' || role === 'dog'
const skin = '#ffc895'
function eyes(mood, t, u, look) {
  const closed = mood === 'sleep' || mood === 'joy' || mood === 'jump' || mood === 'dance'
  const frown = mood === 'angry' || mood === 'idea'
  const sad = mood === 'sad' || mood === 'cold'
  const wow = mood === 'shock' || mood === 'see'
  const blink = Math.min(1, Math.abs(((t + 0.9) % 2.68) - 1.34) * 16)
  for (const i of [-1, 1]) {
    at(14 + i * 18, -4)
    if (closed || blink < 0.13) {
      path(mood === 'sleep' ? 'M-12 0 Q0 11 12 -2' : 'M-12 0 Q0 -15 12 0', null, 3)
    } else {
      at(0, 0, 0, 1, blink)
      oval(0, 0, 17, wow ? 24 : 21, '#fffdf5', 1.8)
      const x = 6 + sin(t * 3),
        y = look * 8 + sin(t * 2) * 2
      oval(x, y, wow ? 4 : 7, wow ? 6 : 11, ink)
      oval(x + 2, y - 4, 2.4, 2.6, 'white')
      end()
    }
    at(-1, -23 - (wow ? 7 : 0) - 2 * sin(t * 4), i * (frown ? -0.58 : sad ? 0.47 : -0.12), i, 1)
    path('M-16 2 Q-6 -8 12 -2 Q15 -1 14 2 Q4 -1 -12 6 Q-16 7 -16 2', ink, 1)
    end()
    end()
  }
  if (mood === 'sad') {
    oval(-9, 18 + 30 * (t % 1), 3.7, 6, '#9bdeff', 1, '#476887')
    oval(-10, 16 + 30 * (t % 1), 1.2, 1.8, 'white')
  }
  at(13, 25, 0, 1, 1 + 0.08 * sin(t * 12))
  if (wow || mood === 'eat') oval(3, 3, 7, 5 + Math.abs(sin(t * 7)) * 5, '#551e2a', 2)
  else if (sad || mood === 'angry') {
    path('M-15 7 Q-11 -7 8 -4 Q20 -3 17 7 Q6 2 -7 7 Q-16 11 -15 7', ivory, 2)
    path('M-13 3 L-6 2 L-2 4 L3 0 L6 2 L13 1', null, 1)
  } else if (mood === 'idea') {
    path('M-24 -5 Q-11 5 20 -4 Q13 14 -6 13 Q-19 10 -24 -5', ivory)
    path('M-20 1 Q-6 10 16 1 M-10 1 L-9 10 M0 1 V11 M10 0 V7', null, 0.9)
  } else if ((closed && mood !== 'sleep') || mood === 'smile' || (mood === 'give' && u > 0.55)) {
    path('M-24 -6 Q-8 2 21 -5 Q12 16 -4 15 Q-16 12 -24 -6', '#602431')
    path('M-21 -4 Q-2 2 18 -4 L14 1 Q0 7 -17 1', ivory, 0)
    path('M-12 10 Q-4 4 5 11 Q-3 17 -12 10', '#ff8380', 0)
    path('M-27 -3 Q-26 -8 -21 -8', null, 1.6)
  } else path('M-15 -1 Q-5 10 13 -2', null, 2.5)
  end()
}
function hat(role, a, b) {
  if (role === 'baker') {
    path(
      'M-47 -40 C-86 -52 -64 -92 -38 -81 Q-21 -115 2 -89 C19 -115 54 -94 51 -76 C82 -74 72 -37 48 -40 L48 -29 L-49 -26Z',
      shade(-100, 75, 'white', '#e2c6ac'),
    )
    path('M-49 -43 Q0 -56 49 -46 L48 -30 Q4 -39 -49 -25Z', ivory)
    path('M-27 -64 L-21 -48 M24 -68 L18 -52', null, 1.5, '#b3a493')
  } else if (role === 'police') {
    path('M-48 -31 Q-81 -59 -38 -65 L10 -78 Q24 -81 58 -62 Q72 -53 49 -37Z', a, 2.6)
    path('M-48 -27 L-45 -43 Q3 -52 47 -47 L54 -32Z', b)
    path('M-34 -31 C10 -39 87 -42 62 -28 Q51 -21 -34 -31', '#17202b')
    path('M5 -57 L19 -64 L33 -59 Q37 -41 22 -36 Q6 -40 5 -57', '#ffc843', 1.8)
    oval(20, -51, 6, 6, '#fff1a7', 1)
  } else if (role === 'wanderer' || role === 'boy') {
    path('M-55 -17 Q-69 -52 -47 -68 Q-24 -92 20 -73 Q46 -66 49 -30Z', shade(-79, 57, a, b), 2.6)
    path(
      'M-42 -47 Q-43 -67 -20 -74 M-21 -51 Q-17 -68 -8 -75 M2 -55 Q3 -71 0 -75 M24 -52 Q25 -61 14 -70',
      null,
      1.4,
      b,
    )
    path('M-56 -38 Q-8 -61 51 -49 Q61 -44 58 -24 Q-7 -35 -57 -10 Q-66 -21 -56 -38', shade(-49, 40, a, b), 2.5)
    for (let i = -5; i < 6; i++)
      stroke(
        [
          [i * 9 - 1, -44 + 0.006 * (i * 9 - 20) ** 2],
          [i * 9 + 2, -32 + 0.006 * (i * 9 - 20) ** 2],
        ],
        '#291c293d',
        2,
      )
    if (role === 'wanderer') {
      path('M-35 -41 L-17 -46 L-11 -29 L-29 -22Z', '#a78b63', 1.3)
      path('M-35 -35 L-30 -36 M-25 -45 L-23 -40 M-17 -32 L-11 -34 M-24 -29 L-22 -24', null, 1.5)
    } else oval(-20, -79, 14, 13, '#ffc34b', 2)
  }
}
function head(role, mood, t, u, look, [a, b]) {
  const pet = animal(role),
    old = role === 'elder',
    girl = role === 'girl'
  const hair = old ? '#e1dfdd' : girl ? '#883624' : '#50312a'
  if (pet) {
    if (role === 'cat') path('M-54 2 Q-65 -20 -57 -63 L-10 -40 L17 -39 L52 -63 Q61 -42 49 -5Z', a, 2.6)
    else for (const i of [-1, 1]) oval(50 * i, -21, 18, 38, '#62372e', 2.4, ink, -i * 0.45)
  } else {
    if (girl) oval(-53, -35, 31, 34, hair, 2.4)
    path('M-47 27 Q-69 27 -61 4 Q-72 -18 -49 -44 Q-25 -62 12 -53 Q38 -59 47 -32 L-8 6 L-36 37Z', hair, 2.5)
  }
  path(
    'M-48 -3 C-48 -57 39 -71 50 -17 Q51 -1 55 12 C60 32 35 51 9 50 Q-31 50 -44 22Z',
    shade(-36, 80, pet ? a : '#ffe0b0', pet ? b : '#ed976e'),
    2.7,
  )
  if (pet) {
    oval(8, 24, 38, 25, '#ffebc1')
    path('M-35 -31 L-25 -14 L-20 -33 L-13 -21 L-8 -38', '#9b452e', 0)
    path('M-17 17 L-55 12 M-19 21 L-55 26 M42 16 L68 9 M43 21 L69 25', null, 1.5)
  } else {
    oval(-44, 6, 14, 16, skin, 2.4)
    path('M-51 8 Q-49 -5 -39 8 L-44 12', null, 1.8, '#9c5342')
    path(
      'M-47 -6 Q-57 -44 -14 -55 Q23 -70 41 -52 L54 -34 Q33 -31 14 -41 L19 -33 L-23 -26 L-20 -33 L-38 -6Z',
      hair,
      2,
    )
    oval(-24, 17, 11, 6, '#e76a5777', 0)
    for (let i = 0; i < 3; i++) oval(-28 + 5 * i, 15 + (i % 2) * 4, 1.3, 1.3, '#9a4935')
    if (role === 'wanderer' || old) {
      path(
        'M-33 11 Q-22 31 0 19 Q33 14 42 23 L53 17 Q48 48 10 50 Q-31 49 -33 11',
        old ? hair : '#51333348',
        0,
      )
      for (let j = 0; j < 12; j++) {
        const v = j * 0.2
        stroke(
          [
            [9 - 32 * cos(v), 21 + 21 * sin(v)],
            [10 - 33 * cos(v), 25 + 20 * sin(v)],
          ],
          '#34232688',
          1.1,
        )
      }
    }
  }
  eyes(mood, t, u, look)
  if (pet) oval(18, 12, 7, 5, ink)
  else {
    if (old || role === 'police' || role === 'baker')
      path('M15 12 Q1 6 -8 16 L-18 17 Q-8 31 15 19 Q29 28 43 18 Q32 19 29 13Z', hair, 1.6)
    path('M14 6 Q27 0 30 10 Q33 18 19 17 Q11 17 10 12', '#ef906a', 1.8)
    oval(23, 8, 4, 2, '#ffd3a1')
    hat(role, a, b)
  }
}
function boot(x, y, rot) {
  at(x, y, rot)
  path('M-9 -16 L7 -16 L9 -10 Q24 -17 28 -5 L28 0 L-10 0Z', '#603d33', 2.6)
  path('M-10 -4 Q9 -2 28 -5 L28 0 L-10 0Z', '#362732', 1.5)
  path('M8 -10 L11 -7 M13 -11 L15 -8', null, 1.6, '#ddb088')
  end()
}
function sleeve(side, color, mode, t, u, walk, phase, reach, pet) {
  // Shoulder, elbow and wrist targets. The elbow is solved from the two segment lengths.
  const x = side * 28,
    y = -151
  let tx = x + side * 12 - side * walk * 51 * sin(phase),
    ty = y + 69 - walk * 23 * Math.abs(sin(phase))
  if (mode === 'cold') {
    tx = side * -25
    ty = -144 + 3 * sin(47 * t)
  }
  if (mode === 'idea' && side > 0) {
    tx = 67
    ty = -188
  }
  if (mode === 'angry' || mode === 'shock') {
    tx = side * 63
    ty = mode === 'angry' ? -99 : -173
  }
  if (['joy', 'jump', 'dance'].includes(mode)) {
    tx = side * (78 + 6 * sin(12 * t))
    ty = -193 + 14 * sin(t * 9 + side)
  }
  if (mode === 'sleep') {
    tx = side * 10
    ty = -124
  }
  if (mode === 'slap' && side > 0) {
    tx = mix(15, 102, reach)
    ty = -205 + 35 * ease(u, 0.47, 0.7)
  }
  if (reach > 0 && mode !== 'slap' && side > 0) {
    tx = mix(tx, 82, reach)
    ty = mix(ty, -139, reach)
  }
  if (mode === 'find' && side > 0) {
    const lift = ease(u, 0.36, 0.83)
    tx = mix(38, 88, lift)
    ty = -82 - 57 * lift
  }
  const dx = tx - x,
    dy = ty - y,
    d = Math.hypot(dx, dy)
  const h = Math.sqrt(Math.max(0, 37 * 37 - (d * d) / 4)) / Math.max(1, d)
  const ex = x + dx / 2 + dy * h * side,
    ey = y + dy / 2 + Math.abs(dx) * h
  const arm = [
    [x, y],
    [ex, ey],
    [tx, ty],
  ]
  stroke(arm, ink, 22)
  stroke(arm, color, 17)
  stroke(
    [
      [ex - 1, ey - 4],
      [tx - 2, ty - 3],
    ],
    '#ffffff26',
    3,
  )
  // Track the wrist through the complete pose, including crouch, lean and camera.
  const transform = c.getTransform()
  const wrist = [
    (transform.a * tx + transform.c * ty + transform.e) / 2,
    (transform.b * tx + transform.d * ty + transform.f) / 2,
  ]
  at(tx, ty, Math.atan2(ty - ey, tx - ex) - PI / 2)
  path('M-9 -11 H9 V-3 H-9Z', color, 1.6)
  const glove = pet ? '#ffe9bd' : skin
  path('M-7 0 Q3 -6 9 1 Q14 14 5 15 Q-8 18 -10 8 Q-17 -2 -7 0', glove, 2.2)
  path('M-6 1 L-5 6 M-3 11 L-2 15 M3 11 L4 14', null, 1.2, '#884e3a')
  end()
  return wrist
}
export function actor(role, x, y, s, dir, mode, t, u, reach = 0, look = 0, angle = 0) {
  const colors = palette[role],
    [a, b, trim] = colors,
    pet = animal(role)
  const walk = mode === 'walk' || mode === 'run' ? 1 : 0,
    run = mode === 'run'
  const phase = u * PI * (run ? 8 : 6)
  const bob = sin(t * 4) * 2 - 9 * walk * Math.abs(sin(phase))
  const crouch =
    (mode === 'cold' ? 15 : mode === 'sad' ? 9 : 0) +
    (mode === 'find' ? 52 * (ease(u, 0, 0.32) - ease(u, 0.36, 0.83)) : 0)
  const dance = mode === 'dance' || mode === 'joy'
  at(x + (mode === 'cold' ? 2.4 * sin(t * 56) : 0), y, angle, s * dir, s)
  for (const side of [-1, 1]) {
    const f = side * sin(phase) * walk
    const lift = walk * Math.max(0, side * cos(phase)) * (run ? 51 : 31)
    const knee = side * 16 + f * 30 + lift * 0.74 + crouch * 0.85
    const foot = side * 18 + f * (run ? 61 : 46)
    const leg = [
      [side * 14, -89 + crouch + bob],
      [knee, -52 - lift * 0.56 + crouch * 0.5],
      [foot, -10 - lift],
    ]
    stroke(leg, ink, 18)
    stroke(leg, side === 1 ? '#434057' : '#302e41', 13)
    boot(foot, -lift, walk * f * -0.26)
  }
  at(0, -90 + bob + crouch, walk * (run ? 0.25 : 0.09) + crouch * 0.008 + (dance ? 0.15 * sin(t * 9) : 0))
  c.translate(0, 90)
  if (pet) {
    at(-25, -99, 0.22 * sin(t * 6))
    path('M0 5 Q-57 43 -61 -24 Q-58 -39 -48 -25 Q-45 16 -4 -9Z', a, 2.5)
    end()
  }
  sleeve(-1, b, mode, t, u, walk, phase, reach, pet)
  path(
    'M-19 -175 Q-39 -170 -36 -139 L-43 -74 Q-21 -68 0 -75 L6 -85 L13 -73 L45 -77 Q33 -121 35 -157 L23 -174Z',
    shade(-162, 99, a, b),
    2.8,
  )
  path('M-36 -142 Q-21 -83 26 -82 L19 -77 L13 -75 L6 -85 L0 -75 Q-21 -69 -41 -76Z', '#27152440', 0)
  path('M7 -158 L6 -85 M-32 -106 L-13 -112 L-11 -106 L-30 -100Z', null, 1.5)
  for (let i = 0; i < 3; i++) oval(14, -133 + 18 * i, 2.8, 2.8, '#e8b265', 1.3)
  if (role === 'police') path('M-36 -98 H38 L41 -88 H-38Z', ink)
  if (role === 'wanderer') path('M-20 -94 L-8 -97 L-6 -85 L-19 -82Z', '#ab7950', 1.4)
  at(-15, -160, -0.14 + 0.09 * sin(t * 5) + walk * 0.68)
  path('M-11 0 H10 L7 45 L3 40 L0 46 L-9 43Z', trim, 2)
  path('M-9 28 L7 31 M-8 34 L5 37', null, 2.8, '#ffcf8377')
  end()
  path('M-34 -177 Q-2 -164 35 -175 L37 -156 Q0 -144 -36 -159Z', trim, 2.4)
  path('M-31 -164 Q0 -153 30 -161', null, 2, '#291c2944')
  at(
    0,
    -213 + 2 * sin(t * 4),
    0.036 * sin(t * 5) + (mode === 'sad' ? 0.13 : mode === 'idea' ? -0.12 : 0),
    pet ? 1.19 : 1,
  )
  head(role, mode, t, u, look, colors)
  end()
  const wrist = sleeve(1, a, mode, t, u, walk, phase, reach, pet)
  end()
  end()
  return wrist
}
