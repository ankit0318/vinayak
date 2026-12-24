import {readFileSync, existsSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {clinic, treatments, doctors, portraitWidths} from './content.mjs'
const urls=[...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set(),descs=new Set(), linked=new Set()
assert.equal(urls.length,30)
for(const url of urls){
 const html=readFileSync('dist'+new URL(url).pathname+'index.html','utf8')
 assert.equal((html.match(/<h1>/g)||[]).length,1,url)
 assert.ok(html.includes('rel="canonical" href="'+url+'"'))
 assert.ok(!html.includes('2025'))
 titles.add(html.match(/<title>(.*?)<\/title>/)[1])
 descs.add(html.match(/<meta name="description" content="([^"]+)"/)[1])
 const graph=JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@graph']
 assert.equal(graph[0].foundingDate,'2022')
 assert.equal(graph[0].telephone,clinic.phone)
 assert.equal(graph[1]['@type'],'BreadcrumbList')
 if(url.match(/services\/.+\//)) assert.equal(graph[2]['@type'],'Service')
 if(url.match(/blog\/.+\//)) assert.equal(graph[2]['@type'],'Article')
 assert.ok(!html.includes('aggregateRating'))
 for(const [,dest] of html.matchAll(/(?:src|href)="([/#][^"]*)"/g)){
  const {pathname:p,hash}=new URL(dest,url)
  const file='dist'+p+(p.endsWith('/')?'index.html':'')
  assert.ok(existsSync(file),file)
  if(p.endsWith('/')) linked.add(clinic.url+p)
  if(hash) assert.ok(readFileSync(file,'utf8').includes('id="'+hash.slice(1)+'"'),file+hash)
 }
}
assert.equal(titles.size,urls.length)
assert.equal(descs.size,urls.length)
assert.deepEqual(linked,new Set(urls))
console.log('Passed: '+urls.length+' unique pages, metadata, internal links, assets, fragments, JSON-LD, sitemap coverage.')

const home=readFileSync('dist/index.html','utf8')
const serviceGrid=home.match(/<section id="services"[^>]*>([\s\S]*?)<\/section>/)[1]
assert.doesNotMatch(serviceGrid,/data-slider|class="track"|View all services/)
const paths=[...serviceGrid.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
assert.deepEqual(paths.sort(),Object.keys(treatments).map(k=>'/services/'+k+'/').sort())
assert.doesNotMatch(home,/Pause slideshow|class="rotation"/)
assert.ok(home.includes(clinic.street+', <span class="city">Bhiwani, Haryana'))
console.log('Passed: full homepage service list, hero location and controls.')

for (const file of ['dist/index.html', 'dist/about-us/index.html']) {
  const html = readFileSync(file,'utf8')
  const team = html.match(/<section [^>]*id="dentists">([\s\S]*?)<\/section>/)[1]
  assert.doesNotMatch(team,/work includes root canal treatment/)
  assert.equal((team.match(/class="doctor"/g)||[]).length,2)
  const portraits = [...team.matchAll(/<img [^>]+>/g)]
  assert.equal(portraits.length, doctors.length)
  for (const [index, [img]] of portraits.entries()) {
    const [name, , , slug] = doctors[index]
    assert.ok(img.includes(`alt="${name}"`))
    assert.ok(img.includes(`src="/assets/${slug}-768.webp"`))
    assert.match(img,/loading="lazy"/)
    const versions = img.match(/srcset="([^"]+)"/)[1].split(', ')
    assert.deepEqual(versions, portraitWidths.map(w => `/assets/${slug}-${w}.webp ${w}w`))
    for (const version of versions) assert.ok(existsSync('dist'+version.split(' ')[0]))
  }
}
console.log('Passed: homepage and About Us team sections.')
