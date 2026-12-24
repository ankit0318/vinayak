import {clinicPhotos} from './gallery-photos.mjs'
import {readFileSync, existsSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {clinic, gallery, treatments, doctors, biographies, portraitWidths} from './content.mjs'
const urls=[...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set(),descs=new Set(), linked=new Set()
assert.equal(urls.length,31)
for (const [asset,limit] of [['logo.svg',3072],['favicon.svg',1024]]) {
 const svg=readFileSync('dist/assets/'+asset)
 assert.ok(svg.length < limit,asset)
 assert.doesNotMatch(svg.toString(), /<image|data:image/)
}
for(const url of urls){
 const html=readFileSync('dist'+new URL(url).pathname+'index.html','utf8')
 const footer=html.split('<footer>')[1].split('</footer>')[0]
 assert.ok(footer.includes('href="'+clinic.instagram+'" target="_blank" rel="noopener noreferrer"'),url)
 assert.ok(footer.includes('</svg>Instagram</a>'),url)
 if (new URL(url).pathname==='/about-us/') {
   const intro = html.match(/<section class="banner about-banner">([\s\S]*?)<\/section>/)[1]
   assert.match(intro, /<p>We started our dental clinic[\s\S]*?<img src="\/assets\/vinayak-entrance-960.webp"/)
   for (const width of [640,960,1280]) {
     const image = '/assets/vinayak-entrance-'+width+'.webp'
     assert.ok(intro.includes(image+' '+width+'w') && existsSync('dist'+image), image)
   }
 } else {
   assert.ok(!html.includes('/assets/vinayak-entrance-'),url)
 }
 if (new URL(url).pathname==='/gallery/') {
   const main=html.split('<main id="main">')[1].split('</main>')[0]
   assert.equal((main.match(/<img /g)||[]).length,clinicPhotos.length)
   assert.doesNotMatch(main,/illustrations|dental equipment and techniques/i)
   assert.ok(html.includes('src="/gallery/viewer.js"'))
   const tiles = [...html.matchAll(/data-full="([^"]+)".*?(<img [^>]+>)/g)]
   assert.deepEqual(tiles.map(tile=>tile[1]),clinicPhotos.map(([id])=>'/gallery/photos/'+id+'.webp'))
   for (const [,full,img] of tiles) {
     assert.ok(existsSync('dist'+full),full)
     assert.ok(img.includes('loading="lazy"') && img.includes(full.replace('.webp','-thumb.webp')))
     assert.ok(!html.includes('src="'+full+'"'))
   }
 } else {
   assert.doesNotMatch(html,/\/gallery\/(?:photos\/|viewer\.js)/)
 }
 assert.equal((html.match(/<h1>/g)||[]).length,1,url)
 assert.ok(html.includes('rel="canonical" href="'+url+'"'))
 assert.ok(!html.includes('2025'))
 assert.equal(html.split('src="/assets/logo.svg?v=2"').length-1,2,url)
 assert.ok(html.includes('rel="icon" type="image/svg+xml" sizes="any" href="/assets/favicon.svg"'))
 assert.ok(html.includes('rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png"'))
 assert.ok(html.includes('rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png"'))
 assert.ok(html.includes('<span class="tagline">A complete oral care center</span>'))
 const menu=html.match(/<div id="categories" hidden>([\s\S]*?)<\/nav>/)[1]
 assert.match(menu, /href="\/services\/dental-implants\/">Dental Implants<\/a>/)
 assert.match(menu, /href="\/services\/root-canal-treatment\/">Root Canal Treatment<\/a>/)
 assert.ok(html.includes('<option value="mouth-ulcer-treatment">Mouth Ulcer Treatment</option>'))
 titles.add(html.match(/<title>(.*?)<\/title>/)[1])
 descs.add(html.match(/<meta name="description" content="([^"]+)"/)[1])
 const graph=JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])['@graph']
 assert.equal(graph[0].foundingDate,'2022')
 assert.equal(graph[0].telephone,clinic.phone)
 assert.deepEqual(graph[0].sameAs,['https://www.instagram.com/vinayakdental_care'])
 assert.equal(graph[0].logo,clinic.url+'/assets/logo.svg?v=2')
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
assert.match(home, /Dr\. Himani Kaushik<\/h3><p>Co-Founder &amp; Dentist<\/p>/)
assert.ok(readFileSync('dist/about-us/index.html','utf8').includes('We started our dental clinic in Bhiwani to make affordable, personalised quality dental care accessible to local families.'))
assert.ok(home.includes('<h3>Comprehensive oral care from childhood</h3>'))
for (const html of [home,readFileSync('dist/reviews/index.html','utf8')]) {
  const captions = [...html.matchAll(/<figcaption><span class="review-initials" aria-hidden="true">([A-Z]+)<\/span>([^<]+)<\/figcaption>/g)]
  assert.deepEqual(captions.map(m=>m.slice(1)),[
    ['AS','Ankit Sharma'],['MS','Mamta Sharma'],['MK','Mukesh Kumar'],['SS','Sushila Sharma']
  ])
}
const serviceGrid=home.match(/<section id="services"[^>]*>([\s\S]*?)<\/section>/)[1]
assert.doesNotMatch(serviceGrid,/data-slider|class="track"/)
const cards = [...serviceGrid.matchAll(/<a class="feature" href="([^"]+)"><img src="([^"]+)"[^>]*loading="lazy" alt="[^"]+"><h3>([^<]+)<\/h3><\/a>/g)]
assert.deepEqual(cards.map(card=>card[3]), [
  'Pediatric Dentistry','Root Canal Treatment','Braces and clear Aligners','Dental Implants',
  'Crowns &amp; Bridges','Dentures','Dental Fillings','Full Mouth Rehabilitation',
  'Wisdom Tooth Extraction','Dental Veneers and Smile Makeover'
])
assert.equal(new Set(cards.map(card=>card[2])).size,10)
assert.equal(cards[2][2],'/assets/braces-and-clear-aligners.webp')
assert.match(serviceGrid,/href="\/services\/">All services<\/a>/)
const catalog=readFileSync('dist/services/index.html','utf8')
const serviceList=catalog.split('class="wrap section catalog"')[1].split('</main>')[0]
for (const id of [
  'laser-gum-treatment', 'root-canal-treatment', 'wisdom-tooth-extraction',
  'minor-oral-surgery', 'dental-trauma-management', 'mouth-ulcer-treatment'
]) {
  const src='/assets/'+id+'.webp'
  const detail=readFileSync('dist/services/'+id+'/index.html','utf8')
  assert.ok(serviceList.includes('href="/services/'+id+'/"><img src="'+src+'"'),id)
  assert.ok(detail.includes('<img src="'+src+'"'),id)
  assert.ok(detail.includes('property="og:image" content="'+clinic.url+src+'"'),id)
  assert.ok(detail.includes('alt="'+gallery[id]+'"') && gallery[id],id)
  if (id==='root-canal-treatment' || id==='wisdom-tooth-extraction') {
    assert.ok(cards.some(card=>card[1]==='/services/'+id+'/' && card[2]===src),id)
  }
}
assert.ok(serviceList.includes('<h3>Mouth Ulcer Treatment</h3>'))
for (const key of Object.keys(treatments)) assert.ok(serviceList.includes(`href="/services/${key}/"`))
for (const [i,keys] of [[2,['braces','clear-aligners']],[9,['dental-veneers','smile-makeover']]]) {
  const id=cards[i][1].split('#')[1]
  const section=catalog.split(`id="${id}"`)[1].split('</section>')[0]
  assert.ok(section.includes('src="'+cards[i][2]+'"'))
  for(const key of keys) assert.ok(section.includes(`href="/services/${key}/"`))
}
assert.doesNotMatch(home,/Pause slideshow|class="rotation"/)
assert.ok(home.includes('<span class="hero-tagline">A complete oral care center</span>'))
assert.match(home, /class="hero-text"[\s\S]*?class="actions"><a [^>]*data-book=""/)
assert.ok(home.includes(clinic.street+', <span class="city">Bhiwani, Haryana'))
console.log('Passed: ordered treatment photos, combined services, full catalog, hero location and controls.')

for (const file of ['dist/index.html', 'dist/about-us/index.html']) {
  const html = readFileSync(file,'utf8')
  const team = html.match(/<section [^>]*id="dentists">([\s\S]*?)<\/section>/)[1]
  assert.doesNotMatch(team,/work includes root canal treatment/)
  assert.equal((team.match(/class="doctor"/g)||[]).length,2)
  const portraits = [...team.matchAll(/<img [^>]+>/g)]
  assert.equal(portraits.length, doctors.length)
  for (const [index, [img]] of portraits.entries()) {
    const [name, , , slug] = doctors[index]
    const profile = biographies[slug]
    if (file === 'dist/about-us/index.html') {
      const card = team.split(`id="${slug}">`)[1].split('</article>')[0]
      assert.ok(card.includes(img))
      for (const text of profile.paragraphs) assert.ok(card.includes(text))
      if (profile.degrees) assert.ok(card.includes(profile.degrees))
      if (profile.subtitle) assert.ok(card.includes(profile.subtitle))
    } else {
      const card=team.split('href="/about-us/#'+slug+'"')[1].split('</a>')[0]
      assert.ok(card.includes(img) && card.includes('<h3>'+name+'</h3>'),slug)
      for (const text of profile.paragraphs) assert.ok(!team.includes(text))
    }
    assert.ok(img.includes(`alt="${name}"`))
    assert.ok(img.includes(`src="/assets/${slug}-768.webp"`))
    assert.match(img,/loading="lazy"/)
    const versions = img.match(/srcset="([^"]+)"/)[1].split(', ')
    assert.deepEqual(versions, portraitWidths.map(w => `/assets/${slug}-${w}.webp ${w}w`))
    for (const version of versions) assert.ok(existsSync('dist'+version.split(' ')[0]))
  }
}
console.log('Passed: homepage and About Us team sections.')
