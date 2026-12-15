export const FPS = 30,
  SECONDS = 20,
  FRAMES = SECONDS * FPS
export const examples = {
  'Добрый пекарь':
    'На заснеженной улице мёрзнет бродяга. Вдруг его осеняет идея! Он бежит в пекарню. Пекарь удивляется и дарит ему горячий хлеб. На улице бродяга делится хлебом с котёнком. Оба прыгают от счастья!',
  'Хитрый план':
    'Бродяга дрожит на морозе. У него появляется хитрая идея! Он подходит к полицейскому и даёт ему пощёчину. Полицейский злится и увозит его в машине. В камере бродяга улыбается. Он прыгает на кровать и засыпает. Ему приносят горячий ужин. Бродяга радуется!',
  Находка:
    'В парке девушка грустит. Она находит кошелёк и удивляется. Девушка бежит по городу. Она отдаёт кошелёк дедушке. Дедушка дарит ей цветок. Девушка счастлива!',
  Сюрприз:
    'В городе парень замечает щенка. Он придумывает план. Парень бежит домой. Он вручает щенку подарок. Щенок прыгает от радости!',
}
export const places = {
  snow: 'Зимняя улица',
  bakery: 'Пекарня',
  park: 'Парк',
  home: 'Дом',
  jail: 'Камера',
  town: 'Город',
}
export const roles = {
  wanderer: 'Бродяга',
  boy: 'Парень',
  girl: 'Девушка',
  elder: 'Дедушка',
  police: 'Полицейский',
  baker: 'Пекарь',
  cat: 'Котёнок',
  dog: 'Щенок',
}
export const items = {
  bread: 'Хлеб',
  food: 'Ужин',
  flower: 'Цветок',
  gift: 'Подарок',
  coin: 'Монета',
  wallet: 'Кошелёк',
  heart: 'Сердце',
  fish: 'Рыба',
  key: 'Ключ',
  apple: 'Яблоко',
}
export const actions = {
  cold: 'Мёрзнет',
  idea: 'Идея',
  walk: 'Идёт',
  run: 'Бежит',
  slap: 'Пощёчина',
  angry: 'Злится',
  car: 'Поездка',
  sad: 'Грустит',
  shock: 'Удивление',
  smile: 'Улыбка',
  joy: 'Радость',
  jump: 'Прыжок',
  sleep: 'Сон',
  give: 'Передача',
  find: 'Находка',
  see: 'Встреча',
  fall: 'Падение',
  eat: 'Ест',
  dance: 'Танец',
  wait: 'Пауза',
}
const cast = {
  police: /полицей|полиц[аия]|коп(?:а|у|ом)?(?![а-я])|охранник|страж|police|officer/,
  baker: /пекар[ьяюе]|булочни|повар|baker|chef/,
  elder: /дед|старик|старич|grandpa/,
  cat: /(?<![а-я])кот(?!ор)[иеяауо]|кош[кч]|кошеч|кот(?![а-я])|kitten|cat\b/,
  dog: /щен|пес(?![а-я])|(?<![а-я])пс[ау]|собак|dog|puppy/,
  girl: /дев|женщин|дочка|мама|бабуш|girl|woman/,
  wanderer: /бедня|бедн[ыоя]|нищ|бомж|бездомн|бродяг|homeless|tramp/,
  boy: /мальч|пар[не]|мужчин|человек|геро[йяю]|юнош|boy|man\b/,
}
const scenery = {
  jail: /камер[еау]|тюр[ье]|за решет|jail|prison/,
  park: /парк|лесу|лесн|полян|park/,
  home: /(?<![а-я])дом(ой|[аоу])?(?![а-я])|квартир|комнат|камин|гостин|home|house/,
  bakery: /пекарн|булочн[уао]|кафе|ресторан|bakery|cafe/,
  snow: /снег|снеж|зим|мороз|мерз|замерз|холод|snow|freez|winter|cold/,
  town: /город|рын[ко]|площад|магазин|town|market|city/,
}
const props = {
  bread: /хлеб|батон|булк|булочк|багет|круассан|bread/,
  food: /ужин|обед|куриц|(?<![а-я])ед[ауой](?![а-я])|завтрак|суп|food|meal|dinner/,
  flower: /цвет[оык]|букет|роз[ауы]|flower/,
  gift: /подар[ок]|короб|gift|present/,
  wallet: /кошел[ье]|бумажник|wallet/,
  coin: /монет|деньг|рубл|золот|coin|money/,
  heart: /сердц|любов|heart/,
  fish: /рыб|fish/,
  key: /ключ|key/,
  apple: /яблок|apple/,
}
const moves = {
  cold: /мерз|дрож|морозит|зноб|холодно|freez|shiver|cold/,
  idea: /осен|иде[яиюй]|придум|план|догад|додум|эврика|лампоч|idea|plan/,
  run: /беж|бег|помч|мчится|спеш|ринул|run|rush/,
  walk: /идет|идут|подход|шага|приход|направ|пош[её]л|заш[её]л|вход|walk|approach/,
  slap: /пощеч|оплеух|шлеп|удар|врезал|slap/,
  angry: /зл[ои]|сердит|рассер|ярост|гнев|angry|furious/,
  car: /машин|ув[ое]з|отв[ое]з|везет|арест|авто|уезж|car\b|drive|arrest/,
  sad: /груст|пла[кч]|рыда|печал|голод|расстро|sad|cry|hungry/,
  shock: /удив|испуг|шок|ахнул|обалд|поражен|shock|surpris/,
  give: /дарит|дарят|подарил|подарит|отда|отдал|переда|дает|(?<![а-я])дал(?![а-я])|вруча|делит|подел|угост|угоща|принос|принес|кормит|give|share|bring/,
  find: /нахо[дт]|наш[еел]|нашла|нашли|подним|подобр|ловит|получ|find|pick/,
  jump: /прыг|скач|jump/,
  sleep: /спит|засып|засну|уснул|уснет|ложит|(?<![а-я])лег(?![а-я])|дрем|sleep|nap/,
  fall: /упа[лд]|пада|спотк|поскольз|fall/,
  eat: /(?<![а-я])ест(?![а-я])|куша|съе|жует|лаком|eat/,
  dance: /танц|пляш|danc/,
  joy: /рад[уо]|счаст|восторг|лику|сме[еёяю]|happy|celebrat/,
  smile: /улыб|усмех|smil/,
  see: /видит|увид|заме[тч]|встре|смотр|see|meet/,
}
const matches = (rules, text) =>
  Object.keys(rules)
    .map((key) => [key, text.search(rules[key])])
    .filter(([, i]) => i >= 0)
    .sort((a, b) => a[1] - b[1])
    .map(([key]) => key)
// Frame weights for the reference gag. Other sequences scale proportionally to 20 s.
const duration = {
  cold: 93,
  idea: 24,
  walk: 31,
  run: 60,
  slap: 25,
  angry: 34,
  car: 93,
  smile: 71,
  jump: 49,
  sleep: 60,
  give: 52,
  joy: 68,
}
const transit = (a) => a === 'walk' || a === 'run'
export function plan(raw) {
  const story = raw.toLowerCase().replaceAll('ё', 'е').trim()
  if (!story) throw Error('Введите сюжет.')
  if (story.length > 1500) throw Error('Сократите сюжет до 1500 символов.')
  const parts = story
    .split(/[.!?;…\n]+/)
    .map((x) => x.trim())
    .filter(Boolean)
  if (!parts.length) throw Error('Напишите сюжет словами.')
  const hero = matches(cast, parts[0])[0] || 'boy'
  let place = matches(scenery, parts[0])[0] || 'town'
  let friend = null,
    held,
    lastStreet = place === 'snow' ? 'snow' : 'town'
  const beats = []
  for (const sentence of parts) {
    let actor = hero
    for (const clause of sentence
      .split(/\s+(?:и|а|но|затем|потом|and|then)\s+|[,—]+/)
      .map((x) => x.trim())
      .filter(Boolean)) {
      const people = matches(cast, clause)
      const other = people.find((p) => p !== hero)
      const movesHere = matches(moves, clause)
      const location = matches(scenery, clause)[0] || (/улиц|street/.test(clause) && lastStreet)
      const item = matches(props, clause)[0]
      if (people[0] === hero || /^(он|она) /.test(clause)) actor = hero
      else if (other && people[0] === other) {
        const subjectAt = clause.search(cast[other])
        if (
          subjectAt === 0 ||
          (movesHere.length &&
            subjectAt < clause.search(moves[movesHere[0]]) &&
            !/(^| )(с|к|у|для|от|за|на|про) $/.test(clause.slice(0, subjectAt)))
        )
          actor = other
      }
      if (location && location !== place && !transit(movesHere[0])) friend = null
      if (other) friend = other
      if (!movesHere.length) movesHere.push(item ? 'find' : other ? 'see' : 'wait')
      if (movesHere.includes('slap')) movesHere.splice(0, movesHere.length, 'slap')
      if (movesHere.includes('car')) movesHere.splice(0, movesHere.length, 'car')
      if (movesHere.includes('jump') && movesHere.includes('joy'))
        movesHere.splice(movesHere.indexOf('joy'), 1)
      for (const action of movesHere) {
        const travel = transit(action) && location && location !== place
        if (location && !travel) place = location
        if (place === 'snow' || place === 'town') lastStreet = place
        if (action === 'car' && /арест/.test(clause) && hero !== 'police') friend ||= 'police'
        const incoming =
          action === 'give' && (actor !== hero || /(?<![а-я])(ему|ей)(?![а-я])|принос|принес/.test(clause))
        const prop = item || held || (action === 'eat' ? 'food' : action === 'give' ? 'gift' : null)
        const both = /оба|вместе|они |both/.test(clause)
        beats.push({
          action,
          place,
          hero,
          friend,
          actor: actor === friend ? actor : hero,
          both,
          incoming,
          held,
          prop,
          line: clause,
          weight: duration[action] || 51,
        })
        if (action === 'give') held = incoming ? prop : null
        if (action === 'find') held = prop
        if (action === 'eat') held = null
        if (travel) {
          place = location
          friend = null
        }
      }
    }
  }
  if (!beats.length) throw Error('Напишите сюжет словами.')
  if (beats.length > 18) throw Error('Для 20 секунд оставьте до 18 действий.')
  // Stage a destination character during the approach, so they don't pop in on contact.
  for (let i = beats.length - 2; i >= 0; i--) {
    const b = beats[i],
      next = beats[i + 1]
    if (b.place === next.place && !b.friend && transit(b.action)) b.friend = next.friend
    if (b.action === 'jump' && next.action === 'sleep') b.land = true
  }
  for (let i = 1; i < beats.length; i++) {
    const b = beats[i],
      last = beats[i - 1]
    if (b.friend || b.place !== last.place) continue
    b.bedside =
      (last.action === 'sleep' && b.incoming && b.prop === 'food') ||
      (!!last.bedside && ['joy', 'smile', 'shock'].includes(b.action))
  }
  const total = beats.reduce((s, b) => s + b.weight, 0)
  let t = 0
  for (const b of beats) {
    b.start = Math.round((t * FRAMES) / total)
    t += b.weight
    b.end = Math.round((t * FRAMES) / total)
  }
  return beats
}
