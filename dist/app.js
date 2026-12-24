const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = () => reduced.matches ? 'instant' : 'smooth'

const menu = $('.menu')
const serviceNav = $('.nav-services')
const treatments = $('button',serviceNav)
let closeDelay
function expand(button, value) {
  if (button === treatments) clearTimeout(closeDelay)
  button.setAttribute('aria-expanded', String(value))
  if (button === menu) $('#nav').classList.toggle('open', value)
  else $('#categories').hidden = !value
}
for (const button of [menu, treatments]) {
  button.onclick = () => expand(button, button.getAttribute('aria-expanded') !== 'true')
}
// Treat the trigger and its dropdown as one hover target. Touch users tap the chevron.
serviceNav.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') expand(treatments, true)
})
serviceNav.addEventListener('pointerleave', event => {
  if (event.pointerType !== 'mouse') return
  closeDelay = setTimeout(() => {
    if (!serviceNav.querySelector(':focus-visible')) expand(treatments, false)
  }, 160)
})
serviceNav.addEventListener('focusout', event => {
  if (!serviceNav.contains(event.relatedTarget)) expand(treatments, false)
})
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-services') || e.target.closest('a')) expand(treatments, false)
  if (!e.target.closest('header') || e.target.closest('a')) expand(menu, false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (!$('#categories').hidden) {
    expand(treatments, false)
    treatments.focus()
  } else if ($('#nav').classList.contains('open')) {
    expand(menu, false)
    menu.focus()
  }
})

if ($('.hero')) {
  const slides = [
    ['Your Smile,','Our Priority.','Explore Our Services','#services'],
    ['Little Smiles,','Gentle Care.','Child Dentistry','/services/pediatric-dentistry/'],
    ['Healthy Teeth,','Lasting Smiles.','Restorative Care','/services/#c1']
  ]
  const dots = $$('.dots button')
  const images = $$('.hero-art')
  const summaries = $$('.summaries p')
  const slideDuration = 4000
  let current = 0
  let timer
  const hero = $('.hero')
  let hovering = false

  function schedule() {
    clearTimeout(timer)
    const reading = hovering || hero.querySelector(':focus-visible') || $('.hero .actions').contains(document.activeElement)
    $('.intro').setAttribute('aria-live', reading || reduced.matches ? 'polite' : 'off')
    if (reduced.matches || document.hidden || reading || $('#booking')?.open) return
    timer = setTimeout(() => showSlide((current + 1) % slides.length), slideDuration)
  }
  function showSlide(index) {
    current = index
    const [title, accent, label, href] = slides[index]
    $('.intro h1').firstChild.textContent = title
    $('.intro em').textContent = accent
    $('.explore').textContent = label
    $('.explore').href = href
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', String(i === index))
      images[i].setAttribute('aria-hidden', String(i !== index))
      summaries[i].setAttribute('aria-hidden', String(i !== index))
    })
    if (!reduced.matches) {
      $('.intro').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300})
    }
    schedule()
  }
  dots.forEach((button, index) => button.onclick = () => showSlide(index))
  reduced.addEventListener('change', schedule)
  document.addEventListener('visibilitychange', schedule)
  hero.addEventListener('focusin', schedule)
  hero.addEventListener('focusout', () => queueMicrotask(schedule))
  // Hold the current slide while someone is choosing a link or a slide.
  const controls = $('.hero-controls')
  for (const area of [$('.hero .actions'), controls]) {
    area.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') {
        hovering = true
        schedule()
      }
    })
    area.addEventListener('pointerleave', () => {
      hovering = false
      schedule()
    })
  }
  $('#booking').addEventListener('close', schedule)
  schedule()
}
$$('[data-slider]').forEach(section => {
  const track = $('.track',section)
  const [prev,next] = $$('button',section)
  function update() {
    prev.disabled = track.scrollLeft < 2
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
  }
  for (const b of [prev,next]) {
    b.onclick = () => track.scrollBy({left:Number(b.dataset.step)*(track.children[1].offsetLeft-track.children[0].offsetLeft),behavior:motion()})
  }
  track.addEventListener('scroll',update,{passive:true})
  new ResizeObserver(update).observe(track)
  update()
})
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(items => items.forEach(item => {
    if(item.isIntersecting) {
      item.target.classList.remove('wait')
      observer.unobserve(item.target)
    }
  }),{rootMargin:'60px'})
  $$('.reveal').forEach(item => {
    if (item.getBoundingClientRect().top > innerHeight) item.classList.add('wait')
    observer.observe(item)
  })
}
$$('dialog').forEach(dialog => {
  $('.close',dialog).onclick = () => dialog.close()
  dialog.onclick = event => {
    if(event.target === dialog && !dialog.matches(':hover')) dialog.close()
  }
})
const form = $('#appointment')
const select = $('select',form)
const booking = $('#booking')
function service(key) {
  if ([...select.options].some(o => o.value === key)) select.value = key
}
service(new URLSearchParams(location.search).get('service'))
if(booking) $$('[data-book]').forEach(a => a.onclick = e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  if (a.dataset.book) service(a.dataset.book)
  booking.showModal()
  $('input',form).focus()
})
const phone = form.elements.phone
phone.addEventListener('input',() => phone.setCustomValidity(''))
form.onsubmit = event => {
  event.preventDefault()
  const digits = phone.value.replace(/\D/g,'')
  if(!/^[0-9]{7,15}$/.test(digits)){
    phone.setCustomValidity('Enter a phone number with 7 to 15 digits.')
    phone.reportValidity()
    return
  }
  const data = new FormData(form)
  const message = [
    'Hello Vinayak Dental Care, I would like to request an appointment.',
    'Name: '+data.get('fullName').trim(),
    'Phone: '+phone.value.trim(),
    'Service: '+select.selectedOptions[0].textContent,
    data.get('email') && 'Email: '+data.get('email'),
    data.get('message').trim()
  ].filter(Boolean).join('\n')
  window.open(form.action+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
  $('.sent',form).hidden = false
}
if ($('.catalog')) {
  const buttons = $$('[data-filter]')
  function filter() {
    const key = buttons.find(b => b.dataset.filter === location.hash.slice(1))?.dataset.filter || 'all'
    $$('.group').forEach(group => group.hidden = key !== 'all' && group.id !== key)
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === key)))
  }
  buttons.forEach(b => b.onclick = () => {
    history.pushState(null,'','#'+b.dataset.filter)
    filter()
  })
  window.addEventListener('hashchange',filter)
  filter()
}
const viewer = $('#viewer')
if (viewer) {
  let current = 0
  const items = $$('.gallery img')
  function show(index) {
    current = (index+items.length)%items.length
    const image = items[current].cloneNode()
    const caption = document.createElement('figcaption')
    caption.textContent = image.alt
    $('figure',viewer).replaceChildren(image,caption)
    if(!viewer.open) viewer.showModal()
  }
  items.forEach((img,i) => img.parentNode.onclick = () => show(i))
  $$('[data-step]',viewer).forEach(b => b.onclick = () => show(current + Number(b.dataset.step)))
  viewer.onkeydown = e => {
    if(e.key === 'ArrowLeft') show(current-1)
    if(e.key === 'ArrowRight') show(current+1)
  }
}
