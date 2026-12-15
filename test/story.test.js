import test from 'node:test'
import assert from 'node:assert/strict'
import { examples, plan, FRAMES } from '../src/story.js'
import { score } from '../src/audio.js'
test('Each example covers 600 contiguous frames with a soundtrack', () => {
  for (const s of Object.values(examples)) {
    const beats = plan(s)
    let stop = 0
    for (const b of beats) {
      assert.equal(b.start, stop)
      assert.ok(b.end > b.start)
      assert.notEqual(b.action, 'wait')
      stop = b.end
    }
    assert.equal(stop, FRAMES)
    const pcm = score(beats)
    assert.equal(pcm.length, 960000)
    assert.ok(pcm.some((x) => x > 0.1))
    assert.ok(pcm.every((x) => Math.abs(x) <= 1))
  }
})
test('Wallet is not a cat, and the recipient is the grandfather', () => {
  const beats = plan('В парке девушка находит кошелёк и отдаёт его дедушке.')
  assert.deepEqual(
    beats.map((x) => x.action),
    ['find', 'give'],
  )
  assert.equal(beats[0].friend, null)
  assert.equal(beats[1].friend, 'elder')
  assert.equal(beats[1].prop, 'wallet')
  assert.equal(beats[1].incoming, false)
})
test('No accidental sleep or invented actions', () => {
  assert.equal(plan('На заснеженной улице мёрзнет бродяга.')[0].action, 'cold')
  assert.throws(() => plan('   '))
  assert.throws(() => plan('Герой бежит. '.repeat(19)))
  assert.equal(plan('Космонавт телепортируется.')[0].action, 'wait')
})
test('A trip in the last clause still reaches its destination', () => {
  assert.equal(plan('Парень бежит домой.').at(-1).place, 'home')
})
test('Reference timing uses the actual 30 fps cuts', () => {
  const beats = plan(examples['Хитрый план'])
  assert.deepEqual(
    beats.map((b) => b.start),
    [0, 93, 117, 148, 173, 207, 300, 371, 420, 480, 532],
  )
})
test('Keep incidental words out of the cast and the scene', () => {
  const [b] = plan('Девушка рядом с которой танцует парень.')
  assert.equal(b.place, 'town')
  assert.equal(b.friend, 'boy')
  assert.equal(plan('На улице мальчик ест яблоко.')[0].action, 'eat')
  assert.equal(plan('Бродяга видит мост и крест.').at(-1).action, 'wait')
})
test('Handle a recipient even when a sentence starts with ему', () => {
  const b = plan('Бродяга спит. Ему приносят горячий ужин.').at(-1)
  assert.equal(b.prop, 'food')
  assert.equal(b.incoming, true)
})
test('Keep the reaction and the food delivery at the bedside', () => {
  const beats = plan(examples['Хитрый план'])
  assert.deepEqual(
    beats.filter((b) => b.bedside).map((b) => b.action),
    ['give', 'joy'],
  )
  assert.ok(!plan(examples['Добрый пекарь']).some((b) => b.bedside))
})
test('Keep an established speaker for the rest of the sentence', () => {
  const beats = plan('Бродяга грустит. Пекарь подходит и дарит ему хлеб.')
  assert.equal(beats[2].actor, 'baker')
  assert.equal(beats[2].incoming, true)
})
test('Detect a short plot without losing the protagonist to adjacent words', () => {
  const beats = plan('Девочка идёт рядом с котёнком. Вдруг пекарь дарит ей яблоко. Она ест яблоко.')
  assert.equal(beats[0].hero, 'girl')
  assert.equal(beats[0].friend, 'cat')
  assert.equal(beats[1].actor, 'baker')
  assert.equal(beats[1].incoming, true)
  assert.equal(beats.at(-1).action, 'eat')
})
test('Avoid accidentally turning a city story into a police ride', () => {
  const b = plan('Парень едет по городу в машине.')[0]
  assert.equal(b.friend, null)
})
