const stops = document.querySelectorAll('[data-area]');
const frame = document.querySelector('#community-map');
const listings = document.querySelector('#map-listings');
const guide = document.querySelector('#map-guide');

function selectCommunity(stop) {
  const { area, location, listings: listingUrl } = stop.dataset;
  const name = stop.textContent;
  const params = new URLSearchParams({ q: location, z: '13', output: 'embed' });
  frame.title = `Map of ${name}`;
  frame.src = `https://maps.google.com/maps?${params}`;
  listings.href = listingUrl;
  listings.textContent = `Browse homes for sale in ${name}`;
  guide.href = `/communities/${area}/`;
  guide.textContent = `Read the ${name} guide`;

  for (const link of stops) link.removeAttribute('aria-current');
  stop.setAttribute('aria-current', 'location');
}

for (const stop of stops) {
  stop.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', stop.href);
    selectCommunity(stop);
  });
}

const area = new URLSearchParams(window.location.search).get('area');
const initialStop = Array.from(stops).find((stop) => stop.dataset.area === area);
if (initialStop) selectCommunity(initialStop);
