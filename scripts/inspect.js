import { mkdirSync, writeFileSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { execFileSync } from 'node:child_process'
const [, , source, dir] = process.argv
if (!source || !dir) throw Error('npm run inspect -- INPUT.mp4 NEW_FOLDER')
const input = resolve(source)
const meta = JSON.parse(
  execFileSync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'stream=codec_type,width,height,avg_frame_rate,duration,nb_frames',
    '-of',
    'json',
    input,
  ]),
)
mkdirSync(dir)
const log = execFileSync(
  'ffmpeg',
  [
    '-v',
    'error',
    '-progress',
    'pipe:1',
    '-i',
    input,
    '-an',
    '-vf',
    'fps=30,scale=96:170:force_original_aspect_ratio=decrease,pad=96:170:(ow-iw)/2:(oh-ih)/2,setsar=1,tile=10x6',
    '-q:v',
    '2',
    join(dir, 'sheet-%04d.jpg'),
  ],
  { encoding: 'utf8' },
)
const sheets = readdirSync(dir)
  .filter((p) => p.endsWith('.jpg'))
  .sort()
const count = Number(
  log
    .match(/frame=(\d+)/g)
    ?.at(-1)
    ?.split('=')[1],
)
if (!count || count !== sheets.length) throw Error('Не удалось собрать листы.')
const index = {
  ...meta,
  grid: '10x6',
  fps: 30,
  sheets: sheets.map((file, i) => ({ file, start: i * 2, firstFrame: i * 60 })),
}
writeFileSync(join(dir, 'index.json'), JSON.stringify(index, null, 2))
console.log(
  meta.streams,
  sheets.length + ' листов по 2 секунды, последний лист может содержать пустые ячейки.',
)
