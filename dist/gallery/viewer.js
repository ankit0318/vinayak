const viewer = $('#viewer')
if (viewer) {
  let current = 0
  const items = $$('.gallery img')
  function show(index) {
    current = (index+items.length)%items.length
    const thumb = items[current]
    const full = thumb.parentNode.dataset.full
    const image = new Image()
    image.alt = thumb.alt
    image.src = full || thumb.src
    viewer.classList.toggle('large', Boolean(full))
    if(full) image.onerror = () => {
      image.onerror = null
      image.src = thumb.src
    }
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
