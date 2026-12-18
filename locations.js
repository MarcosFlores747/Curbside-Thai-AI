// Google’s shared maps work as supplied. For Maps Embed API v1, use a
// browser key restricted to this site and the Maps Embed API.
const mapsEmbedKey = ''
const map = document.querySelector('#truck-map')
const stops = document.querySelectorAll('.route a')
const directions = document.querySelector('#directions-link')
const mapAddress = document.querySelector('#map-address')

function showStop(stop) {
  const street = stop.querySelector('strong').textContent
  const address = street + ', Charlotte, NC 28202'
  const query = encodeURIComponent(address)
  const url = mapsEmbedKey
    ? 'https://www.google.com/maps/embed/v1/place?key=' + encodeURIComponent(mapsEmbedKey) + '&q=' + query
    : stop.href

  if (map.src !== url) map.src = url
  map.title = 'Google Maps showing ' + address
  mapAddress.textContent = street
  directions.href = 'https://www.google.com/maps/dir/?api=1&destination=' + query
  directions.setAttribute('aria-label', 'Get directions to ' + street + ' in Google Maps')

  for (const item of stops) item.removeAttribute('aria-current')
  stop.setAttribute('aria-current', 'location')
}

for (const stop of stops) {
  stop.addEventListener('click', event => {
    event.preventDefault()
    showStop(stop)
    if (map.getBoundingClientRect().top > window.innerHeight - 180) {
      map.scrollIntoView({ block: 'center' })
    }
  })
}

showStop(stops[0])
document.querySelector('.map-actions').hidden = false
