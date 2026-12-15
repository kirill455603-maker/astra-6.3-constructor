import { at, end, oval, path, stroke, shade, ink, ivory, sin, cos, PI, light, sparkle } from './draw.js'

export function bulb(x, y, s, t) {
  at(x, y, 0.09 * sin(t * 8), s)
  light(0, 0, 81, '#ffe733ee')
  for (let i = 0; i < 8; i++) {
    at(0, 0, (PI * i) / 4)
    stroke(
      [
        [0, -32],
        [0, -41 - 5 * sin(t * 11 + i)],
      ],
      '#fff589',
      3,
    )
    end()
  }
  path(
    'M-9 22 Q-9 15 -18 6 C-41 -41 41 -41 18 6 Q9 15 9 22Z',
    shade(-18, 37, '#ffffea', '#ffda30'),
    2.1,
    '#a06119',
  )
  path('M-4 23 L-10 -2 Q-6 -9 -3 -1 Q0 -11 4 -1 Q8 -8 10 -2 L4 23', null, 1.5, '#da8217')
  path('M-10 20 L10 20 L8 32 Q0 40 -8 32Z', '#afb1bf')
  path('M-8 26 L9 24 M-8 31 L9 29', null, 1.5)
  sparkle(-11, -13, 7)
  end()
}
export function prop(name, x, y, s, t) {
  at(x, y, 0.05 * sin(5 * t), s)
  const gold = '#ffc448',
    red = '#f04737'
  if (name === 'food' || name === 'bread') {
    if (name === 'bread') {
      at(0, 0, -0.25)
      path('M-41 4 C-40 -26 39 -30 42 1 C43 19 -44 30 -41 4', shade(-19, 38, '#ffe39d', '#c45a18'), 2.6)
      path(
        'M-31 -8 Q-31 -1 -18 4 L-24 -13 M-10 -16 Q-10 -5 5 0 L-2 -18 M12 -18 Q13 -7 27 -3 L20 -16',
        '#af481e',
        0,
      )
      path('M-31 9 Q-15 17 26 6', null, 2, '#efaa43')
      end()
    } else {
      oval(0, 10, 49, 12, ivory, 2)
      oval(0, 10, 40, 7, '#c6bba0', 1)
      oval(0, -2, 32, 18, '#c26224', 2)
      for (let j = 0; j < 2; j++) {
        at(10 - 16 * j, 0, -0.6)
        path('M10 0 H33 C42 -8 44 0 40 2 Q42 13 33 6 H8Z', ivory, 1.5)
        oval(4, 3, 18, 10, '#dc7427', 1.8)
        end()
      }
      for (let j = 0; j < 6; j++) oval(-32 + j * 5, 9 + sin(j * 3) * 4, 4, 4, '#8fb233', 1)
    }
    for (let i = -1; i <= 1; i++) {
      at(17 * i + sin(t * 5 + i) * 3, -25 - 6 * sin(t * 5 + i))
      path('M0 0 C-11 -16 13 -15 0 -29', null, 3.8, '#fff9e887')
      end()
    }
  } else if (name === 'gift') {
    path('M-28 -18 H28 V25 H-28Z', '#dc3435', 2.4)
    path('M-32 -25 H32 V-11 H-32Z', red)
    path('M-6 25 V-25 C-52 -38 -14 -59 0 -25 C12 -60 49 -38 6 -25 V25Z', gold)
  } else if (name === 'flower') {
    path(
      'M-8 31 Q5 1 -2 -15 M-5 20 Q-26 20 -25 5 Q-11 5 -5 20 M-1 10 Q5 -8 19 -6 Q16 10 -1 10',
      '#78bf49',
      3,
      '#294632',
    )
    for (let j = 0; j < 7; j++) oval(16 * cos(j * 0.9), -19 + 15 * sin(j * 0.9), 10, 10, '#f65073', 1.6)
    oval(0, -19, 10, 10, gold, 2)
  } else if (name === 'heart') path('M0 26 C-64 -14 -16 -46 0 -19 C16 -46 64 -14 0 26', red)
  else if (name === 'key') {
    path('M-10 5 H32 V21 H23 V15 H17 V21 H11 V14 H-10Z', gold)
    oval(-16, 9, 16, 16, gold, 2)
    oval(-16, 9, 7, 7, '#85482a', 1)
  } else if (name === 'apple') {
    path('M0 -21 Q-1 -39 15 -36 Q13 -22 0 -21', '#82b144')
    path('M0 -19 C-47 -42 -25 32 0 22 C25 32 47 -42 0 -19', red, 2.4)
    oval(-12, -7, 4, 7, '#ffffffaa')
  } else if (name === 'fish') {
    path('M-19 0 L-40 -18 V19Z M-21 0 Q0 -35 36 0 Q0 32 -21 0', '#63bad2')
    oval(19, -4, 4, 4, ink)
  } else if (name === 'wallet') {
    path('M-21 -12 L-12 -33 L28 -16 L23 -7Z', '#94bf75')
    path('M-32 -18 H32 V21 H-32Z', '#984828', 2.6)
    path('M31 -7 H11 V7 H31Z', '#713320')
    oval(17, 0, 3, 3, gold)
  } else {
    oval(0, 0, 23, 23, gold, 2.5)
    oval(0, 0, 18, 18, '#f5a829', 2, '#fff08c')
    sparkle(0, 0, 13, 0.4)
    sparkle(14, -16, 10)
  }
  end()
}
export function car(x, y, s, t, police) {
  at(x, y, 0, s)
  oval(0, 0, 160, 20, '#21183255')
  for (const i of [-1, 1]) {
    at(91 * i, -24, 18 * t)
    oval(0, 0, 33, 33, ink, 2)
    oval(0, 0, 19, 19, '#9daccc', 3)
    for (let j = 0; j < 4; j++) oval(11 * cos(1.57 * j), 11 * sin(1.57 * j), 3, 3, ink)
    end()
  }
  at(0, 2 * sin(22 * t))
  path(
    'M-143 -30 L-150 -73 L-110 -86 L-82 -135 Q-37 -153 37 -137 L83 -91 Q135 -89 145 -69 L148 -30 H130 Q106 -93 58 -32 H-55 Q-86 -94 -129 -30Z',
    police ? ivory : '#df4938',
    3,
  )
  path(
    'M-95 -89 L-75 -126 L-26 -131 V-89Z M-18 -131 L32 -128 L67 -89 H-18Z',
    shade(-130, 47, '#466287', '#addff1'),
    3,
  )
  path('M-142 -64 H137 L128 -50 H-142Z', police ? '#2a3956' : '#fca03d')
  if (police) {
    path('M-26 -74 L-7 -82 L14 -74 Q18 -53 -6 -41 Q-28 -50 -26 -74', '#ec9c2a')
    sparkle(-6, -62, 12)
    path('M-52 -144 V-158 H12 V-144Z', '#354159')
    for (const i of [-1, 1]) {
      const col = i > 0 ? '#29baff' : '#ff3434'
      oval(-20 + i * 14, -152, 14, 7, col)
      if (sin(t * 22) * i > 0) {
        light(-20 + i * 14, -152, 73, col + 'ff')
        sparkle(-20 + i * 14, -152, 15)
      }
    }
  }
  oval(136, -65, 11, 9, '#fffa8a', 2)
  end()
  end()
}
