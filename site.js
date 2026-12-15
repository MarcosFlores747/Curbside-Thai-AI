// The link grid and all content also work without scripting.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
const fine = matchMedia('(hover: hover) and (pointer: fine)')
for (const tile of document.querySelectorAll('.tile')) {
  let frame
  function reset() {
    cancelAnimationFrame(frame)
    for (const property of ['--x', '--y', '--rx', '--ry']) tile.style.removeProperty(property)
  }
  tile.addEventListener('pointermove', (event) => {
    if (reduceMotion.matches || !fine.matches || event.pointerType === 'touch') return
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const box = tile.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = (event.clientY - box.top) / box.height
      tile.style.setProperty('--x', x * 100 + '%')
      tile.style.setProperty('--y', y * 100 + '%')
      tile.style.setProperty('--rx', (0.5 - y) * 7 + 'deg')
      tile.style.setProperty('--ry', (x - 0.5) * 7 + 'deg')
    })
  })
  tile.addEventListener('pointerleave', reset)
  tile.addEventListener('pointercancel', reset)
  reduceMotion.addEventListener('change', reset)
  window.addEventListener('pagehide', reset)
}

const links = document.querySelector('#links')
if (links) {
  const button = document.querySelector('.sections button')
  const small = matchMedia('(max-width:45rem)')
  function display(open) {
    button.hidden = !small.matches
    button.setAttribute('aria-expanded', String(open))
    links.hidden = small.matches && !open
  }
  display(false)
  small.addEventListener('change', () => display(false))
  button.addEventListener('click', () => display(links.hidden))
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && small.matches && !links.hidden) {
      display(false)
      button.focus()
    }
  })
}
const form = document.querySelector('#inquiry')
if (form) {
  form.hidden = false
  form.closest('details').hidden = false
  const now = new Date()
  form.elements.date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10)
  const draft = document.querySelector('#draft')
  form.addEventListener('input', () => {
    draft.hidden = true
  })
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const fields = new FormData(form)
    const body = [
      'Hello Curbside Thai,',
      '',
      `Are you available to cater an event on ${fields.get('date')} in ${fields.get('venue').trim()} for ${fields.get('guests')} guests?`,
      '',
      'Please send me your menu options and pricing. Thank you!',
    ].join('\r\n')
    draft.querySelector('textarea').value = body
    draft.querySelector('.text-link').href =
      'mailto:curbside.thai@example.com?subject=Catering%20inquiry&body=' + encodeURIComponent(body)
    draft.hidden = false
    draft.querySelector('h3').focus()
  })
}
