import {
  createIcons,
  CircleHelp,
  Clapperboard,
  Sparkles,
  Trash2,
  ListVideo,
  ChevronRight,
  WandSparkles,
  Download,
  ScanEye,
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
} from 'lucide'
import street from '../assets/street.webp'
import town from '../assets/town.webp'
import { examples, roles, actions, places, items, plan, FPS, FRAMES } from './story.js'
import { audioBuffer } from './audio.js'
import { draw } from './scene.js'
import { render } from './export.js'

const $ = (id) => document.getElementById(id)
const icons = {
  CircleHelp,
  Clapperboard,
  Sparkles,
  Trash2,
  ListVideo,
  ChevronRight,
  WandSparkles,
  Download,
  ScanEye,
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
}
const refresh = () => createIcons({ icons })
const story = $('story'),
  ctx = $('frame').getContext('2d', { alpha: false }),
  movie = $('movie')
const time = (f) => '0:' + String(Math.floor(f / FPS)).padStart(2, '0')
const art = [street, town].map((url) => {
  const img = new Image()
  img.src = url
  return img
})
let beats = [],
  frame = 0,
  cloud = false,
  busy = false,
  url,
  buffer,
  ac,
  source,
  playing = false,
  muted = false,
  request,
  startTime
function show(f) {
  frame = f
  $('seek').value = f
  $('elapsed').textContent = time(f)
  if (beats.length) draw(ctx, art, beats, f)
  else ctx.clearRect(0, 0, 720, 1280)
}
function playback(active) {
  playing = active
  $('play').innerHTML = active ? '<i data-lucide="pause"></i>' : '<i data-lucide="play"></i>'
  $('overlay').hidden = active || cloud || !beats.length || !!url
  refresh()
}
function pause() {
  cancelAnimationFrame(request)
  source?.stop()
  source = null
  playback(false)
}
function tick() {
  const f = Math.floor((ac.currentTime - startTime) * FPS)
  if (f >= FRAMES) {
    pause()
    show(0)
    return
  }
  show(Math.max(0, f))
  request = requestAnimationFrame(tick)
}
function play() {
  if (!beats.length || cloud) return
  if (playing) {
    pause()
    return
  }
  ac ??= new AudioContext()
  ac.resume()
  buffer ??= audioBuffer(beats)
  source = ac.createBufferSource()
  source.buffer = buffer
  if (!muted) source.connect(ac.destination)
  if (frame >= FRAMES - 1) frame = 0
  startTime = ac.currentTime - frame / FPS
  source.start(0, frame / FPS)
  playback(true)
  tick()
}
function update() {
  movie.pause()
  movie.removeAttribute('src')
  if (url) URL.revokeObjectURL(url)
  url = null
  $('download').hidden = movie.hidden = true
  $('make').hidden = false
  $('make').querySelector('span').textContent = cloud ? 'Создать MP4 в Gemini' : 'Создать MP4'
  $('label').textContent = cloud ? 'Gemini Omni' : 'Предпросмотр'
  $('frame').hidden = $('controls').hidden = $('beatsButton').hidden = cloud
  $('cloudNote').hidden = $('cloudSettings').hidden = !cloud
  $('local').setAttribute('aria-pressed', !cloud)
  $('cloud').setAttribute('aria-pressed', cloud)
  $('count').textContent = story.value.length + ' / 1500'
  for (const [i, el] of [...$('examples').children].entries())
    el.classList.toggle('selected', Object.values(examples)[i] === story.value)
  $('error').textContent = ''
  beats = []
  if (!cloud && story.value.trim()) {
    try {
      beats = plan(story.value)
      if (beats.every((b) => b.action === 'wait'))
        throw Error('Не удалось подобрать действия. Загляните в подсказку «Как это работает».')
    } catch (error) {
      $('error').textContent = error.message
    }
  }
  $('empty').hidden = !!beats.length
  $('frame').hidden = $('controls').hidden = !beats.length
  $('summary').textContent = beats.length ? 'Сцены · ' + beats.length : 'Нет сцен'
  $('beatsButton').disabled = !beats.length
  $('make').disabled = !story.value.trim() || !!$('error').textContent
  buffer = null
  pause()
  show(0)
}
function selectExample(text) {
  story.value = text
  update()
}
function dialog(help) {
  $('guide').hidden = !help
  $('modalTitle').textContent = help ? 'Как это работает' : 'Сцены по сюжету'
  $('list').replaceChildren()
  if (!help)
    for (const b of beats) {
      const button = document.createElement('button')
      const stamp = document.createElement('time'),
        line = document.createElement('span'),
        sub = document.createElement('small')
      stamp.textContent = time(b.start)
      line.textContent = [roles[b.actor], actions[b.action], items[b.prop]].filter(Boolean).join(' · ')
      sub.textContent = [places[b.place], roles[b.friend === b.actor ? b.hero : b.friend], b.line]
        .filter(Boolean)
        .join(' · ')
      line.append(sub)
      button.append(stamp, line)
      button.onclick = () => {
        pause()
        show(b.start)
        $('dialog').close()
        $('screen').scrollIntoView({ block: 'nearest' })
      }
      $('list').append(button)
    }
  $('dialog').showModal()
}
async function make() {
  if (busy) return
  pause()
  busy = true
  const controls = [story, $('key'), $('make'), $('clear'), $('cloud'), $('local'), ...$('examples').children]
  controls.forEach((el) => (el.disabled = true))
  $('error').textContent = ''
  const progress = (text) => ($('make').querySelector('span').textContent = text)
  progress('Подготовка…')
  try {
    if (!cloud) buffer ??= audioBuffer(beats)
    const result = await render({
      art,
      beats,
      buffer,
      story: story.value,
      key: cloud ? $('key').value : undefined,
      progress,
    })
    pause()
    url = URL.createObjectURL(result)
    movie.src = $('download').href = url
    $('empty').hidden = true
    movie.hidden = $('download').hidden = false
    $('frame').hidden =
      $('overlay').hidden =
      $('controls').hidden =
      $('make').hidden =
      $('cloudNote').hidden =
        true
    $('label').textContent = 'Готовый ролик'
    $('download').focus()
    $('beatsButton').hidden = true
  } catch (error) {
    $('error').textContent = error.message
    progress('Повторить экспорт')
  } finally {
    busy = false
    controls.forEach((el) => (el.disabled = false))
  }
}
async function init() {
  refresh()
  await Promise.all(art.map((img) => img.decode()))
  const tmp = document.createElement('canvas')
  tmp.width = 720
  tmp.height = 1280
  Object.entries(examples).forEach(([name, text], i) => {
    const button = document.createElement('button'),
      thumb = document.createElement('canvas')
    thumb.width = 336
    thumb.height = 200
    draw(tmp.getContext('2d'), art, plan(text), [385, 111, 135, 25][i])
    thumb.getContext('2d').drawImage(tmp, 0, [425, 240, 345, 460][i], 720, 428, 0, 0, 336, 200)
    button.append(thumb, name)
    button.onclick = () => selectExample(text)
    $('examples').append(button)
  })
  for (const [name, data] of Object.entries({
    Герои: roles,
    Локации: places,
    Предметы: items,
    Действия: actions,
  })) {
    const p = document.createElement('p'),
      strong = document.createElement('b')
    strong.textContent = name + '. '
    p.append(strong, Object.values(data).join(', '))
    $('vocabulary').append(p)
  }
  story.oninput = update
  $('clear').onclick = () => {
    selectExample('')
    story.focus()
  }
  $('local').onclick = () => {
    cloud = false
    update()
  }
  $('cloud').onclick = () => {
    cloud = true
    update()
  }
  $('frame').onclick = $('play').onclick = $('overlay').onclick = play
  $('seek').oninput = (e) => {
    pause()
    show(+e.target.value)
  }
  $('sound').onclick = () => {
    muted = !muted
    if (source) muted ? source.disconnect() : source.connect(ac.destination)
    $('sound').innerHTML = muted ? '<i data-lucide="volume-x"></i>' : '<i data-lucide="volume-2"></i>'
    refresh()
  }
  $('help').onclick = () => dialog(true)
  $('beatsButton').onclick = () => dialog(false)
  $('close').onclick = () => $('dialog').close()
  $('make').onclick = make
  selectExample(examples['Хитрый план'])
}
init().catch((e) => ($('error').textContent = e.message))
