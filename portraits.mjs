// Convert approved local originals to the three sizes used by the profile cards.
// Usage: node portraits.mjs /path/to/rahul.png /path/to/himani.png
import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { doctors } from './content.mjs'

const files = process.argv.slice(2).map(file => resolve(file))
if (files.length !== doctors.length || !files.every(existsSync)) {
  throw Error('Provide the original portraits in order: Rahul, then Himani.')
}
const sources = files.map(file => {
  const [width, height] = execFileSync('identify', ['-format', '%w %h', file], {encoding:'utf8'}).split(' ').map(Number)
  if (width < 960 || Math.abs(width / height - .8) > .01) {
    throw Error('Expected a 4:5 portrait at least 960 pixels wide. Check ' + file)
  }
  return file
})
for (const [index, source] of sources.entries()) {
  const [, , , slug] = doctors[index]
  for (const width of [360, 720, 960]) {
    const dest = 'dist/assets/' + slug + '-' + width + '.webp'
    execFileSync('convert', [source, '-auto-orient', '-colorspace', 'sRGB', '-filter', 'Lanczos',
      '-resize', width + 'x', '-strip', '-quality', '88', '-define', 'webp:method=6',
      '-define', 'webp:use-sharp-yuv=true', dest])
    console.log(dest, Math.round(statSync(dest).size / 1024) + ' KiB')
  }
}
