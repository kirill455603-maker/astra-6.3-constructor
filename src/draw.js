// All staging uses 360 × 640 logical units. Poses are evaluated from the frame clock.
export const ink = '#281d28',
  ivory = '#fff9e9',
  tau = 2 * Math.PI
export const { sin, cos, PI } = Math
export const mix = (a, b, t) => a + (b - a) * t
export const clamp = (t) => Math.max(0, Math.min(1, t))
export function ease(t, a = 0, b = 1) {
  const u = clamp((t - a) / (b - a))
  return u * u * (3 - 2 * u)
}
export const pop = (t) => 1 - Math.exp(-7 * t) * cos(12 * t)
export let c
export function begin(ctx) {
  c = ctx
  c.setTransform(2, 0, 0, 2, 0, 0)
  c.lineCap = c.lineJoin = 'round'
}
export function at(x, y, angle = 0, s = 1, sy = s) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(s, sy)
}
export function end() {
  c.restore()
}
const paths = new Map()
function paint(p, fill, w, line) {
  if (fill) {
    c.fillStyle = fill
    c.fill(p)
  }
  if (w > 0) {
    c.lineWidth = w
    c.strokeStyle = line
    c.stroke(p)
  }
}
export function path(d, fill, w = 2, line = ink) {
  if (!paths.has(d)) paths.set(d, new Path2D(d))
  paint(paths.get(d), fill, w, line)
}
export function oval(x, y, rx, ry, fill, w = 0, line = ink, angle = 0) {
  const p = new Path2D()
  p.ellipse(x, y, rx, ry, angle, 0, tau)
  paint(p, fill, w, line)
}
export function stroke(points, color, w) {
  c.beginPath()
  c.moveTo(...points[0])
  for (const [x, y] of points.slice(1)) c.lineTo(x, y)
  c.strokeStyle = color
  c.lineWidth = w
  c.stroke()
}
export function light(x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, color.slice(0, 7) + '00')
  oval(x, y, r, r, g)
}
export function shade(y, h, top, bottom) {
  const g = c.createLinearGradient(0, y, 0, y + h)
  g.addColorStop(0, top)
  g.addColorStop(1, bottom)
  return g
}
export function sparkle(x, y, r, a = 0, color = '#fff9a5') {
  at(x, y, a, r / 10)
  path('M0 -13 Q1 -1 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-1 -1 0 -13', color, 0)
  end()
}
