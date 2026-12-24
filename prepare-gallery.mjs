import {execFileSync} from 'node:child_process'
import {mkdirSync, statSync} from 'node:fs'
import {resolve} from 'node:path'
import {clinicPhotos} from './gallery-photos.mjs'

const originals = process.argv.slice(2).map(file=>resolve(file))
if (originals.length !== clinicPhotos.length || !originals.every(file=>statSync(file).isFile())) {
  throw Error('Provide the six original files in the order listed in gallery-photos.mjs.')
}

const dest = 'dist/gallery/photos'
mkdirSync(dest,{recursive:true})
for (const [i,[id]] of clinicPhotos.entries()) {
  for (const [suffix,box,quality] of [['-thumb','512x512>',78],['','1440x1280>',84]]) {
    const file = dest+'/'+id+suffix+'.webp'
    execFileSync('convert',[originals[i]+'[0]', '-auto-orient','-colorspace','sRGB',
      '-filter','Lanczos','-resize',box,'-strip','-quality',String(quality),
      '-define','webp:method=6','-define','webp:use-sharp-yuv=true',file])
    console.log(file, statSync(file).size, 'bytes')
  }
}
