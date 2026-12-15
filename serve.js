import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const app = await readFile('Astra.html')
const port = Number(process.env.PORT || 3000)
createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end(app)
}).listen(port, '0.0.0.0', () => console.log('Astra · http://localhost:' + port))
