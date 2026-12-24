import {clinicPhotos} from './gallery-photos.mjs'
import {mkdirSync,writeFileSync,existsSync} from 'node:fs'
import {clinic as c, doctors, biographies, portraitWidths, reviews, categories, gallery, treatments as t, articles} from './content.mjs'
const icons={
 instagram:'<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none"/>',
 pin:'<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5v6l4 2"/>',
 phone:'<path d="M6.5 3h-3C2 3 2 5 2.6 7.5a19 19 0 0 0 14 14c2.5.5 4.5.4 4.5-1.4v-3a1.7 1.7 0 0 0-1.3-1.7l-3.8-1a2 2 0 0 0-2 .6l-1.5 1.5a18 18 0 0 1-5-5L9 10a2 2 0 0 0 .6-2l-1-3.7A2 2 0 0 0 6.5 3Z"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4M16.5 3v4M3 10h18m-13 5 2.5 2.5 5-5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 wa:'<path d="M21.8 12a9.7 9.7 0 0 1-14.3 8.6L2 22l1.5-5.3A9.8 9.8 0 1 1 21.8 12Z"/><path fill="currentColor" stroke="none" d="M8 6.8c-.4 0-1.6 1.1-1.6 2.6 0 2.5 3.7 7.5 8.3 8.1 1.6.2 3-1.1 3-2.5 0-.4-2.8-1.9-3.2-1.7l-1.3 1.5c-1.2-.6-3.2-2.1-3.7-3.5l1.1-1.5c.1-.3-.9-2.8-1.2-3Z"/>',
 check:'<path d="m4 12 5 5 11-11"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>'
}
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const photo=(id,loading='lazy')=>`<img src="/assets/${id}.webp" width="414" height="414" loading="${loading}" alt="${gallery[id]}">`
const logo=`<a href="/" class="logo" aria-label="Vinayak Dental Care home"><img src="/assets/logo.svg?v=2" alt="" width="140" height="202"><span>Vinayak<small>DENTAL CARE</small></span></a>`
const nav={'':'Home','about-us':'About Us',services:'Services',reviews:'Reviews',gallery:'Gallery',blog:'Blog','contact-us':'Contact Us'}
const link=k=>k?'/'+k+'/':'/'
const service=k=>link('services/'+k)
const guide=i=>link('blog/'+articles[i][0])
const entry=Object.entries(t)
const wa='https://wa.me/'+c.phone.slice(1)
const ext='target="_blank" rel="noopener noreferrer"'
const phone=`<a class="tel" href="tel:${c.phone}">+91 97294 39951</a>`
const book=(k='')=>`<a href="/contact-us/${k?'?service='+k:''}#appointment" class="btn" data-book="${k}">${icon('calendar')}Book Appointment</a>`
const hours='Mon – Sat &nbsp; 9 AM – 7 PM<br>Sunday &nbsp;&nbsp;&nbsp; 10 AM – 5 PM'
const heading=(eyebrow,h)=>`<div class="section-title"><span class="label">${eyebrow}</span><h2>${h}</h2></div>`
const mark=(k,title,description)=>`<div class="info-item"><span class="symbol">${icon(k)}</span><div><h3>${title}</h3>${description}</div></div>`
const serviceMenu = `<div id="categories" hidden>
  <div class="direct-care">${['dental-implants','root-canal-treatment'].map(key=>`<a href="${service(key)}">${t[key][1]}</a>`).join('')}</div>
  ${categories.map((name,i)=>`<a href="/services/#c${i}">${esc(name)}</a>`).join('')}
</div>`
const tagline='A complete oral care center'
const header=active=>`<a class="skip" href="#main">Skip to content</a><header><div class="wrap header"><div class="brand">${logo}<span class="tagline">${tagline}</span></div><nav id="nav" aria-label="Main">${Object.entries(nav).map(([k,v])=>{
 const a=`<a href="${link(k)}" ${k===active?'aria-current="page"':''}>${v}</a>`
 return k==='services'?`<div class="nav-services">${a}<button aria-label="Treatment menu" aria-controls="categories" aria-expanded="false">${icon('down')}</button>${serviceMenu}</div>`:a
}).join('')}</nav><div class="top-actions">${book()}<button class="menu" aria-label="Toggle navigation" aria-controls="nav" aria-expanded="false">${icon('menu')}${icon('close')}</button></div></div></header>`
const footer=`<footer><div class="wrap"><div class="foot-row">${logo}<div>${phone}<br><a href="mailto:${c.email}">${c.email}</a><br><a class="instagram" href="${esc(c.instagram)}" ${ext}>${icon('instagram')}Instagram</a></div><div>${hours}</div></div><div class="foot-row"><span>© ${new Date().getFullYear()} Vinayak Dental Care, Bhiwani</span><div class="foot-links">${Object.entries(nav).slice(1).map(([k,v])=>`<a href="${link(k)}">${v}</a>`).join('')}</div></div></div></footer>`
const appointment=`<form id="appointment" action="${wa}" method="get" ${ext}>
<h2 id="booking-title">Book an appointment</h2><p>Send a request on WhatsApp. Our team will confirm your visit.</p>
<div class="fields"><label>Full name<input name="fullName" autocomplete="name" required maxlength="70" pattern=".*\\S.*"></label>
<label>Phone number<input name="phone" type="tel" autocomplete="tel" required maxlength="19" pattern="[+0-9 ()\\-]{7,19}"></label>
<label>Email address (optional)<input name="email" type="email" autocomplete="email" maxlength="120"></label>
<label>Service interested in<select name="service"><option value="">General check-up</option>${entry.map(([k,v])=>`<option value="${k}">${v[1]}</option>`).join('')}</select>${icon('down')}</label></div>
<label>Message (optional)<textarea name="message" rows="3" maxlength="360" placeholder="Preferred day or time"></textarea></label>
<small>Please leave out medical records and sensitive information. You’ll review your message before sending it.</small>
<button class="btn" type="submit">${icon('wa')}Continue to WhatsApp</button>
<p class="sent" hidden>Send your message in WhatsApp to complete your request. You can also call ${phone}.</p></form>`
const cta=`<section class="wrap cta reveal"><h2>Ready to plan <em>your visit?</em></h2>${book()}</section>`
const business={'@type':['Dentist','Organization'],'@id':c.url+'/#clinic',name:c.name,url:c.url,sameAs:[c.instagram.split('?')[0]],logo:c.url+'/assets/logo.svg?v=2',telephone:c.phone,email:c.email,foundingDate:'2022',address:{'@type':'PostalAddress',streetAddress:c.street,addressLocality:'Bhiwani',addressRegion:'Haryana',addressCountry:'IN'},areaServed:'Bhiwani, Haryana',hasMap:c.maps,openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'09:00',closes:'19:00'},{'@type':'OpeningHoursSpecification',dayOfWeek:'Sunday',opens:'10:00',closes:'17:00'}],employee:doctors.map(([name,jobTitle])=>({'@type':'Person',name,jobTitle}))}
const pages=[]
function page(path,title,desc,content,schema=[],image='family-dentistry'){
 const [active,sub]=path.split('/'),url=c.url+link(path),contact=active==='contact-us'
 const crumbs=[['Home',''],...(path?[[nav[active],active]]:[]),...(sub?[[title.split(' | ')[0],path]]:[])]
 const graph=[business,{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,k],i)=>({'@type':'ListItem',position:i+1,name,item:c.url+link(k)}))},...schema]
 const dir='dist'+link(path)
 mkdirSync(dir,{recursive:true})
 pages.push(url)
 writeFileSync(dir+'index.html',`<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#ffffff">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${c.url}/assets/${image}.webp"><meta property="og:type" content="${active==='blog'&&sub?'article':'website'}">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="icon" type="image/svg+xml" sizes="any" href="/assets/favicon.svg">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/assets/dm-sans.woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
${c.searchConsole?`<meta name="google-site-verification" content="${esc(c.searchConsole)}">`:''}
${/^G-[A-Z0-9]+$/.test(c.ga4)?`<script async src="https://www.googletagmanager.com/gtag/js?id=${c.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${c.ga4}',{allow_google_signals:false,allow_ad_personalization_signals:false})</script>`:''}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script><script src="/app.js" defer></script></head>
<body>${header(active)}<main id="main">${content}${contact?'':cta}</main>${footer}
${contact?'':`<dialog id="booking" aria-labelledby="booking-title"><button class="close" aria-label="Close">${icon('close')}</button>${appointment}</dialog>`}
<a class="whatsapp" href="${wa}" aria-label="Chat with Vinayak Dental Care on WhatsApp" ${ext}>${icon('wa')}</a>
</body></html>`)
}
const portraitsReady = doctors.every(([, , , slug]) =>
  portraitWidths.every(w => existsSync(`dist/assets/${slug}-${w}.webp`)))
const doctorCard = ([name, role, initials, slug], detailed) => {
  const srcset = portraitWidths.map(w => `/assets/${slug}-${w}.webp ${w}w`).join(', ')
  const portrait = portraitsReady
    ? `<img src="/assets/${slug}-768.webp" srcset="${srcset}"
        sizes="${detailed ? '(max-width: 730px) min(76vw, 300px), min(31vw, 360px)' : '(max-width: 510px) min(89vw, 384px), (max-width: 900px) 42vw, 384px'}"
        width="768" height="960" loading="lazy" decoding="async" alt="${name}">`
    : `<span aria-hidden="true">${initials}</span>`
  if (!detailed) return `<a class="doctor" href="/about-us/#${slug}" aria-label="View profile of ${name}">
    ${portrait}<div><h3>${name}</h3><p>${esc(role)}</p><strong class="profile-link">View profile ${icon('right')}</strong></div>
  </a>`
  const bio = biographies[slug]
  return `<article class="doctor" id="${slug}">
    ${portrait}
    <div class="bio-copy">
      <h3>${name}${bio.degrees ? `, <small>${bio.degrees}</small>` : ''}</h3>
      <p class="bio-role">${esc(bio.subtitle ?? role)}</p>
      ${bio.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('\n')}
    </div>
  </article>`
}
const team = (detailed = false) => `<section class="wrap section reveal${detailed?' biographies':portraitsReady?' portraits':''}" id="dentists">
${heading('Our dental team','Meet your <em>dentists</em>')}
<div class="${detailed?'profiles':'pair'}">${doctors.map(doctor=>doctorCard(doctor,detailed)).join('')}</div></section>`
const review=([name,body])=>{
  const initials = name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase()
  return `<figure class="review"><blockquote>${esc(body)}</blockquote><figcaption><span class="review-initials" aria-hidden="true">${esc(initials)}</span>${esc(name)}</figcaption></figure>`
}
const controls=label=>`<div class="controls"><button aria-label="Previous ${label}" data-step="-1">${icon('left')}</button><button aria-label="Next ${label}" data-step="1">${icon('right')}</button></div>`
const why=`<section class="tint"><div class="wrap section split reveal"><div class="framed">${photo('brushing')}</div><div>${heading('Why Vinayak Dental Care','Care for the <em>whole family</em>')}${[
 ['A plan that fits you','Our dentists explain your options, costs and next steps before you decide.'],
 ['Comfort at every visit','We use modern dental technology and work at your pace, with time for questions and breaks.'],
 ['Comprehensive oral care from childhood','Gentle check-ups and hands-on brushing guidance help children build habits that last.']
].map(([title,body])=>`<div class="reason">${icon('check')}<div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}</div></div></section>`
const hero=`<section class="hero" aria-label="Featured care">
<div class="hero-art"><img fetchpriority="high" width="1817" height="866" src="/assets/family-dentistry.webp" alt="Woman smiling in the sunshine"></div>
<div class="hero-art other" aria-hidden="true"><img width="414" height="414" fetchpriority="low" src="/assets/child.webp" alt="A child smiling with her toothbrush"></div>
<div class="hero-art other" aria-hidden="true"><img width="414" height="414" fetchpriority="low" src="/assets/adult.webp" alt="Man smiling outdoors"></div>
<div class="wrap hero-inner">
<div class="hero-text"><span class="hero-tagline">${tagline}</span>
<span class="label hero-label">${icon('pin')}<span>${c.street}, <span class="city">Bhiwani, Haryana</span></span></span>
<div aria-live="off" aria-atomic="true" class="intro"><h1>Your Smile,<br><em>Our Priority.</em><span class="sr"> – Vinayak Dental Care in Bhiwani</span></h1>
<div class="summaries">
<p>Gentle, modern dentistry for the whole family at Vinayak Dental Care in Bhiwani.</p>
<p aria-hidden="true">Help your child feel at ease with friendly check-ups and practical advice for healthy teeth.</p>
<p aria-hidden="true">Explore your options for repairing damaged teeth and replacing missing ones.</p></div></div>
<div class="actions">${book()}<a class="btn outline explore" href="#services">Explore Our Services</a></div>
<div class="hero-controls"><div class="dots">${['Family dentistry','Child dentistry','Restorative dentistry'].map((x,i)=>`<button aria-label="Show ${x}" aria-pressed="${i===0}"></button>`).join('')}</div>
</div></div></div></section>
<section class="wrap info" aria-label="Clinic details">
${mark('pin','Our Location',`${c.street}, Bhiwani, Haryana<br><a ${ext} href="${c.maps}">Get directions</a>`)}
${mark('clock','Clinic Hours',hours)}
${mark('phone','Call Us',`${phone}<br><a href="mailto:${c.email}">${c.email}</a>`)}
</section>`
const combinedCare = {
  'clear-aligners': {
    name: 'Braces and clear Aligners',
    image: 'braces-and-clear-aligners',
    options: ['braces', 'clear-aligners'],
    description: 'Compare fixed braces and removable trays for straightening teeth.'
  },
  'dental-veneers': {
    name: 'Dental Veneers and Smile Makeover',
    options: ['dental-veneers', 'smile-makeover'],
    description: 'Explore changes to tooth shape, colour and the overall balance of your smile.'
  }
}
const features = [
  'pediatric-dentistry', 'root-canal-treatment', 'clear-aligners', 'dental-implants',
  'crowns-and-bridges', 'dentures', 'dental-fillings', 'full-mouth-rehabilitation',
  'wisdom-tooth-extraction', 'dental-veneers'
]
function featureCard(key) {
  const [category,name,img] = t[key]
  const combined = combinedCare[key]
  const href = combined ? `/services/#c${category}` : service(key)
  return `<a class="feature" href="${href}">${photo(combined?.image ?? img)}<h3>${esc(combined?.name ?? name)}</h3></a>`
}
const services=`<section id="services" class="wrap section reveal">
${heading('Our services','Explore our <em>treatments</em>')}
<div class="featured-care">${features.map(featureCard).join('')}</div>
<div class="all-services"><a class="btn outline" href="/services/">All services</a></div>
</section>`
page('','Vinayak Dental Care | Family Dentist in Bhiwani, Haryana','Visit Vinayak Dental Care in Bhiwani for family and child dentistry, root canal treatment, implants and clear aligners. Open seven days a week.',hero+services+why+team()+
`<section class="tint"><div class="wrap section reveal" data-slider><div class="row">${heading('Patient reviews','In their <em>own words</em>')}${controls('review')}</div><div class="track">${reviews.map(review).join('')}</div><a class="text-link" href="/reviews/">All patient reviews</a></div></section>`)
const banner=(label,title,body)=>`<section class="banner"><div class="wrap"><span class="label">${label}</span><h1>${title}</h1><p>${body}</p></div></section>`
const aboutLabel='About us · Since 2022'
const aboutTitle='Vinayak <em>Dental Care</em>'
const aboutCopy='We started our dental clinic in Bhiwani to make affordable, personalised quality dental care accessible to local families.'
const entranceWidths=[640,960,1280]
const entrancePath=w=>`/assets/vinayak-entrance-${w}.webp`
const aboutBanner=entranceWidths.every(w=>existsSync('dist'+entrancePath(w)))
  ? `<section class="banner about-banner"><div class="wrap">
    <div><span class="label">${aboutLabel}</span><h1>${aboutTitle}</h1><p>${aboutCopy}</p></div>
    <img src="${entrancePath(960)}" srcset="${entranceWidths.map(w=>entrancePath(w)+' '+w+'w').join(', ')}"
      sizes="(max-width: 730px) 89vw, min(41vw, 610px)" width="1280" height="960" fetchpriority="high"
      alt="Vinayak Dental Hospital entrance in Bhiwani with signs in English and Hindi">
  </div></section>`
  : banner(aboutLabel,aboutTitle,aboutCopy)
page('about-us','About Our Dentists in Bhiwani | Vinayak Dental Care','Meet Dr. Rahul Vashisth and Dr. Himani Kaushik at Vinayak Dental Care, serving families in Bhiwani, Haryana since 2022.',
aboutBanner+team(true)+
`<section class="tint"><div class="wrap section pair"><div><h2>Our mission</h2><p>Provide compassionate dental and facial care with modern technology, ethical decisions and a focus on comfort, safety and lasting oral health.</p></div><div><h2>Our vision</h2><p>Become a trusted centre for dentistry and facial aesthetics in Bhiwani through clinical expertise, innovation and a commitment to patient satisfaction.</p></div></div></section>
<section class="wrap section reveal">${heading('Our values','What guides <em>our care</em>')}<div class="grid">${[['Ethics','Honest advice, clear prices and treatment decisions made together.'],['Esthetics','Natural-looking results designed around your smile and facial features.'],['Excellence','Continuous learning, modern techniques and attention to the quality of every treatment.']].map(([v,p])=>`<div><h3>${v}</h3><p>${p}</p></div>`).join('')}</div></section>`)
const schemaFor=k=>({'@type':'Service',name:t[k][1],description:t[k][3],url:c.url+service(k),areaServed:'Bhiwani, Haryana',provider:{'@id':business['@id']}})
function catalogGroup(category,index) {
  const [primary, pair] = Object.entries(combinedCare).find(([key])=>t[key][0]===index) ?? []
  const combinedCard = pair ? `<article class="treatment combined-care">
    ${photo(pair.image ?? t[primary][2])}<div><h3>${pair.name}</h3><p>${pair.description}</p>
    <div class="care-options">${pair.options.map(k=>`<a href="${service(k)}">${t[k][1]}</a>`).join('')}</div></div>
  </article>` : ''
  const individualCards = entry.filter(([k,v])=>v[0]===index && !pair?.options.includes(k))
    .map(([k,v])=>`<a class="treatment" href="${service(k)}">${photo(v[2])}<div><h3>${esc(v[1])}</h3><p>${v[3]}</p></div>${icon('right')}</a>`).join('')
  return `<section class="group" id="c${index}"><h2>${category}</h2><div class="pair">${combinedCard}${individualCards}</div></section>`
}
page('services','Dental Treatments in Bhiwani | Vinayak Dental Care','Explore pediatric dentistry, restorative care, orthodontics, cosmetic dentistry and oral surgery at our Bhiwani dental clinic.',
banner('Our services','Dental care <em>in Bhiwani</em>','Choose a category to find out what to expect and how to prepare.')+
`<section class="wrap section catalog"><div class="filters"><button data-filter="all" aria-pressed="true">All services</button>${categories.map((x,i)=>`<button data-filter="c${i}" aria-pressed="false">${x}</button>`).join('')}</div>
${categories.map(catalogGroup).join('')}</section>`,entry.map(([k])=>schemaFor(k)))
for(const [k,[i,name,img,intro,details,prep,related]] of entry){
 page('services/'+k,name+' in Bhiwani | Vinayak Dental Care',intro+' Learn about '+name.toLowerCase()+' at Vinayak Dental Care in Bhiwani.',
 `<section class="wrap section detail"><div><a class="label" href="/services/#c${i}">${categories[i]}</a><h1>${name} <em>in Bhiwani</em></h1><p class="lead">${intro}</p>
 <h2>What to expect</h2><p>${details}</p><h2>${k==='dental-trauma-management'?'Immediate care':'Before your visit'}</h2><p>${prep}</p>
 <div class="actions">${book(k)}${phone}</div><a href="${guide(related)}" class="text-link">${articles[related][1]}</a></div>${photo(img,'eager')}</section>`,[schemaFor(k)],img)
}
page('reviews','Patient Reviews | Vinayak Dental Care Bhiwani','Read patient experiences with dental cleaning, root canal treatment and care for tooth pain in Bhiwani at Vinayak Dental Care.',
banner('Patient reviews','In their <em>own words</em>','Google review excerpts shared by patients of Vinayak Dental Care.')+`<section class="wrap section"><div class="pair quotes">${reviews.map(review).join('')}</div><a class="text-link" href="${c.reviews}" ${ext}>Find our reviews on Google</a></section>`)
const clinicTiles = clinicPhotos.map(([id,caption])=>{
  const url='/gallery/photos/'+id
  const thumb=existsSync('dist'+url+'-thumb.webp'), full=existsSync('dist'+url+'.webp')
  if(!thumb || !full) throw Error('Missing gallery image size for '+id)
  return `<button type="button" data-full="${url}.webp" aria-label="Enlarge image: ${esc(caption)}"><img loading="lazy" decoding="async" src="${url}-thumb.webp" alt="${esc(caption)}"></button>`
}).join('')
page('gallery','Dental Care Gallery | Vinayak Dental Care Bhiwani',
  'Browse the Vinayak Dental Care gallery for a look at the dentists, reception and treatment rooms in Bhiwani.',
  banner('Gallery','Inside <em>Vinayak Dental Care</em>','An illustrated look at our dental team, reception and treatment rooms in Bhiwani.')+
  `<div class="wrap section grid gallery clinic-photos">${clinicTiles}</div>
  <dialog id="viewer" aria-label="Gallery image"><button class="close" aria-label="Close">${icon('close')}</button><figure aria-live="polite"></figure>${controls('image')}</dialog>
  <script defer src="/gallery/viewer.js"></script>`)
page('blog','Dental Health Guides for Families | Vinayak Dental Care','Dental health articles from Bhiwani on caring for children’s teeth, preventing decay, keeping gums healthy and understanding common treatments.',
banner('The dental blog','Healthy smile <em>guides</em>','Practical answers to common questions about your family’s teeth.')+
`<div class="wrap section grid articles">${articles.map(([k,title,img,topic],i)=>`<a href="${guide(i)}">${photo(img)}<span class="label">${topic}</span><h2>${title}</h2></a>`).join('')}</div>`)
articles.forEach(([k,title,img,topic,related,intro,...sections],i)=>{
 page('blog/'+k,title+' | Vinayak Dental Care',intro.split('. ')[0]+'. Read our dental care guide for families in Bhiwani.',
 `<article class="wrap section detail"><div><a class="label" href="/blog/">Blog · ${topic}</a><h1>${title}</h1><p class="lead">${intro}</p>${[0,2,4].map(n=>`<h2>${sections[n]}</h2><p>${sections[n+1]}</p>`).join('')}<small>General information from Vinayak Dental Care. See a dentist for advice specific to you.</small><a class="text-link" href="${service(related)}">${t[related][1]} in Bhiwani</a></div>${photo(img,'eager')}</article>`,
 [{'@type':'Article',headline:title,image:c.url+'/assets/'+img+'.webp',author:{'@type':'Organization',name:c.name,url:c.url},publisher:{'@id':business['@id']},mainEntityOfPage:c.url+guide(i)}],img)
})
page('contact-us','Book a Dentist Appointment in Bhiwani | Vinayak Dental Care','Call +91 97294 39951 or request an appointment via WhatsApp. Vinayak Dental Care in Bhiwani is open Mon–Sat 9 am–7 pm and Sunday 10 am–5 pm.',
`<div class="wrap section contact"><section><span class="label">Contact us</span><h1>Plan <em>your visit</em></h1>
${mark('phone','Call or message',phone+`<br><a href="${wa}" ${ext}>Chat on WhatsApp</a>`)}
${mark('mail','Email us',`<a href="mailto:${c.email}">${c.email}</a>`)}
${mark('clock','Clinic hours',hours)}
${mark('pin','Bhiwani, Haryana, India',`${c.street}<br><a href="${c.maps}" ${ext}>Find us on Google Maps</a>`)}
</section>${appointment}</div><div class="wrap"><iframe title="Vinayak Dental Care on Google Maps" src="https://maps.google.com/maps?q=Vinayak%20dental%20hospital%20bhiwani&amp;t=m&amp;z=17&amp;output=embed" loading="lazy" allowfullscreen></iframe></div>`)
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+c.url+'/sitemap.xml\n')
console.log(pages.length+' pages generated')
