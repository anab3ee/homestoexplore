const search = document.querySelector('#search');

search.addEventListener('submit', (event) => {
  event.preventDefault();
  window.location.assign(search.querySelector('#area').value);
});
